#!/usr/bin/env python3
"""
Generador Maestro de Impresión 3D Multicolor para Can Batlló (1880–1912)
Optimizado para Bambu Lab P1S + AMS (8 colores PLA reales) y cualquier impresora FDM.

Genera dos escalas complementarias directamente desde el modelo 1:1 (generar_canbatllo_3d.py):
  A) Maqueta Expositora Modular 1:200 (100,0 x 70,0 cm en 20 placas de 200 x 175 mm)
     - 01_version_cerrada_placas/           (20 placas: STL RGB555 + 3MF 8 colores + STL por color)
     - 02_version_abierta_sin_techo/        (8 placas centrales abiertas con telares, calderas y estampación)
     - 03_tejados_desmontables_y_chimenea/  (cubiertas desmontables + Chimenea 35 m + Torre de Agua + Telar 1:50)
     - 04_proyectos_bambu_3mf/              (proyectos multiplaca nativos Bambu Studio 2.8)
  B) Maqueta Compacta de Escritorio 1:1000 (200 x 140 mm — ¡1 sola placa Bambu P1S!)
     - 05_maqueta_compacta_demo/            (versión cerrada 1 placa + versión abierta con tejados desmontables)

Además genera:
  - impresion_3d/plano_placas_bambu_p1s.png  (+ copia en web_publica/assets/img/plano_placas.png)
  - impresion_3d/manifiesto_piezas.json
"""

import glob
import json
import math
import os
import shutil
import struct
import sys
import uuid
import zipfile
from collections import defaultdict
import numpy as np

os.environ.setdefault("MPLCONFIGDIR", "/tmp/mpl_canbatllo")

BASE_DIR = "/home/bernat/Escriptori/canbatllo"
sys.path.insert(0, os.path.join(BASE_DIR, "scripts"))
import generar_canbatllo_3d as cb3d

OUT_3D = os.path.join(BASE_DIR, "impresion_3d")
OUT_WEB_IMG = os.path.join(BASE_DIR, "web_publica", "assets", "img")

# Escala principal de mesa expositora: 1:200 (200 m -> 1000 mm, 140 m -> 700 mm)
SCALE_TABLE = 200.0
MM_PER_M_TABLE = 1000.0 / SCALE_TABLE  # 5.0 mm por metro

# Escala compacta demo en 1 placa P1S: 1:1000 (200 m -> 200 mm, 140 m -> 140 mm)
SCALE_DEMO = 1000.0
MM_PER_M_DEMO = 1000.0 / SCALE_DEMO    # 1.0 mm por metro

# Rejilla 5 columnas x 4 filas a escala 1:200 -> 20 placas de 200 x 175 mm
# Todas las placas caben cómodamente en Bambu Lab P1S (256x256 mm) evitando zona de cortador
X_CUTS_MM = [0.0, 200.0, 400.0, 600.0, 800.0, 1000.0]
Y_CUTS_MM = [0.0, 175.0, 350.0, 525.0, 700.0]

# Placas centrales con edificios interiores visitables/abiertos (F2..F4 x C2..C5)
OPEN_PLATES = {
    (2, 2), (2, 3), (2, 4), (2, 5),
    (3, 2), (3, 3), (3, 4), (3, 5),
}

SAFE_PLATE_XY = (138.0, 118.0)

SLOT_INFO = {
    slot: (data[0], data[1], data[2])
    for slot, data in cb3d.MATERIALS.items()
}

_CACHED_PS = None


# =============================================================================
# Utilidades geométricas (recorte exacto Sutherland-Hodgman, STL RGB555, 3MF)
# =============================================================================

def compute_normals(tris):
    if len(tris) == 0:
        return np.empty((0, 3, 3), dtype=np.float32), np.empty((0, 3), dtype=np.float32)
    e1 = tris[:, 1] - tris[:, 0]
    e2 = tris[:, 2] - tris[:, 0]
    cr = np.cross(e1, e2)
    lens = np.linalg.norm(cr, axis=1)
    valid = lens > 1e-7
    tris = tris[valid]
    nrm = cr[valid] / lens[valid, None]
    return tris.astype(np.float32), nrm.astype(np.float32)


def clip_triangles_halfspace(tris, axis, value, keep_greater=True):
    """Recorte exacto vectorizado de triángulos 3D contra un plano ortogonal."""
    if len(tris) == 0:
        return tris
    vals = tris[:, :, axis]
    d = (vals - value) if keep_greater else (value - vals)
    inside = d >= -1e-6
    cnt = inside.sum(axis=1)

    out_chunks = []
    if np.any(cnt == 3):
        out_chunks.append(tris[cnt == 3])

    # 1 vértice dentro, 2 fuera -> 1 triángulo
    m1 = cnt == 1
    if np.any(m1):
        t1 = tris[m1]
        d1 = d[m1]
        in1 = inside[m1]
        idx_in = np.argmax(in1, axis=1)
        idx_o1 = (idx_in + 1) % 3
        idx_o2 = (idx_in + 2) % 3
        rows = np.arange(len(t1))
        v_in = t1[rows, idx_in]
        v_o1 = t1[rows, idx_o1]
        v_o2 = t1[rows, idx_o2]
        din = d1[rows, idx_in]
        do1 = d1[rows, idx_o1]
        do2 = d1[rows, idx_o2]
        a1 = np.clip(din / np.where(np.abs(din - do1) > 1e-12, din - do1, 1.0), 0.0, 1.0)[:, None]
        a2 = np.clip(din / np.where(np.abs(din - do2) > 1e-12, din - do2, 1.0), 0.0, 1.0)[:, None]
        p1 = v_in + a1 * (v_o1 - v_in)
        p2 = v_in + a2 * (v_o2 - v_in)
        out_chunks.append(np.stack([v_in, p1, p2], axis=1))

    # 2 vértices dentro, 1 fuera -> 2 triángulos
    m2 = cnt == 2
    if np.any(m2):
        t2 = tris[m2]
        d2 = d[m2]
        in2 = inside[m2]
        idx_out = np.argmin(in2, axis=1)
        idx_i1 = (idx_out + 1) % 3
        idx_i2 = (idx_out + 2) % 3
        rows = np.arange(len(t2))
        v_out = t2[rows, idx_out]
        v_i1 = t2[rows, idx_i1]
        v_i2 = t2[rows, idx_i2]
        dout = d2[rows, idx_out]
        di1 = d2[rows, idx_i1]
        di2 = d2[rows, idx_i2]
        a1 = np.clip(di1 / np.where(np.abs(di1 - dout) > 1e-12, di1 - dout, 1.0), 0.0, 1.0)[:, None]
        a2 = np.clip(di2 / np.where(np.abs(di2 - dout) > 1e-12, di2 - dout, 1.0), 0.0, 1.0)[:, None]
        p1 = v_i1 + a1 * (v_out - v_i1)
        p2 = v_i2 + a2 * (v_out - v_i2)
        out_chunks.append(np.stack([v_i1, v_i2, p2], axis=1))
        out_chunks.append(np.stack([v_i1, p2, p1], axis=1))

    if not out_chunks:
        return np.empty((0, 3, 3), dtype=np.float64)
    return np.concatenate(out_chunks, axis=0)


def clip_box_xy(tris, x0, x1, y0, y1):
    t = clip_triangles_halfspace(tris, 0, x0, True)
    t = clip_triangles_halfspace(t, 0, x1, False)
    t = clip_triangles_halfspace(t, 1, y0, True)
    t = clip_triangles_halfspace(t, 1, y1, False)
    return t


def rgb_to_stl_attr(r, g, b):
    return 0x8000 | ((r >> 3) << 10) | ((g >> 3) << 5) | (b >> 3)


def write_binary_stl(path, tris, header_text="Can Batllo 1880-1912 - Patrimonio Industrial"):
    os.makedirs(os.path.dirname(path), exist_ok=True)
    tris, nrms = compute_normals(tris)
    n = len(tris)
    dtype = np.dtype([("normal", "<f4", 3), ("v", "<f4", (3, 3)), ("attr", "<u2")])
    out = np.zeros(n, dtype=dtype)
    out["normal"] = nrms
    out["v"] = tris
    out["attr"] = 0
    hdr = header_text.encode("ascii", errors="ignore")[:80].ljust(80, b" ")
    with open(path, "wb") as f:
        f.write(hdr)
        f.write(struct.pack("<I", n))
        f.write(out.tobytes())
    return n


def write_colored_binary_stl(path, parts, header_text="Can Batllo Multicolor 8 PLA"):
    os.makedirs(os.path.dirname(path), exist_ok=True)
    all_t, all_n, all_a = [], [], []
    for p in parts:
        tris, nrms = compute_normals(p["tris"])
        if len(tris) == 0:
            continue
        r, g, b = SLOT_INFO[p["extruder"]][2]
        attr = rgb_to_stl_attr(r, g, b)
        all_t.append(tris)
        all_n.append(nrms)
        all_a.append(np.full(len(tris), attr, dtype="<u2"))
    if not all_t:
        return 0
    tris_c = np.concatenate(all_t, axis=0)
    nrms_c = np.concatenate(all_n, axis=0)
    attr_c = np.concatenate(all_a, axis=0)
    n = len(tris_c)
    dtype = np.dtype([("normal", "<f4", 3), ("v", "<f4", (3, 3)), ("attr", "<u2")])
    out = np.zeros(n, dtype=dtype)
    out["normal"] = nrms_c
    out["v"] = tris_c
    out["attr"] = attr_c
    hdr = header_text.encode("ascii", errors="ignore")[:80].ljust(80, b" ")
    with open(path, "wb") as f:
        f.write(hdr)
        f.write(struct.pack("<I", n))
        f.write(out.tobytes())
    return n


def _mesh_xml_block(obj_id, tris, obj_uuid):
    """Genera el bloque <object id=...> XML deduplicando vértices para 3MF compacto."""
    tris, _ = compute_normals(tris)
    if len(tris) == 0:
        return None, 0
    pts = np.round(tris.reshape(-1, 3), 3)
    uniq, inv = np.unique(pts, axis=0, return_inverse=True)
    faces = inv.reshape(-1, 3)
    # Eliminar triángulos que colapsaron tras redondeo
    keep = (faces[:, 0] != faces[:, 1]) & (faces[:, 1] != faces[:, 2]) & (faces[:, 2] != faces[:, 0])
    faces = faces[keep]
    if len(faces) == 0:
        return None, 0

    v_lines = [f'     <vertex x="{x:.3f}" y="{y:.3f}" z="{z:.3f}"/>' for x, y, z in uniq]
    t_lines = [f'     <triangle v1="{a}" v2="{b}" v3="{c}"/>' for a, b, c in faces]
    blk = (
        f'  <object id="{obj_id}" p:UUID="{obj_uuid}" type="model">\n'
        f'   <mesh>\n'
        f'    <vertices>\n' + "\n".join(v_lines) + '\n    </vertices>\n'
        f'    <triangles>\n' + "\n".join(t_lines) + '\n    </triangles>\n'
        f'   </mesh>\n'
        f'  </object>'
    )
    return blk, len(faces)


def load_bambu_p1s_8color_settings():
    global _CACHED_PS
    if _CACHED_PS is not None:
        return _CACHED_PS
    tpl = glob.glob("/var/lib/flatpak/app/com.bambulab.BambuStudio/**/auto_pa_line_single.3mf", recursive=True)
    ps = {}
    if tpl:
        try:
            with zipfile.ZipFile(tpl[0]) as zf:
                ps = json.loads(zf.read("Metadata/project_settings.config").decode("utf-8"))
        except Exception:
            ps = {}

    colors_8 = [SLOT_INFO[i][1] for i in range(1, 9)]
    flush_mat = ["0" if i == j else "240" for i in range(8) for j in range(8)]
    ps.update({
        "version": "02.08.02.61",
        "from": "project",
        "printer_settings_id": "Bambu Lab P1S 0.4 nozzle",
        "printer_model": "Bambu Lab P1S",
        "printer_variant": "0.4",
        "print_settings_id": "0.20mm Standard @BBL X1C",
        "curr_bed_type": "Textured PEI Plate",
        "printable_area": ["0x0", "256x0", "256x256", "0x256"],
        "printable_height": "256",
        "wall_generator": "arachne",
        "detect_thin_wall": "1",
        "sparse_infill_density": "15%",
        "sparse_infill_pattern": "gyroid",
        "brim_type": "outer_only",
        "brim_width": "4",
        "enable_support": "1",
        "support_type": "tree(auto)",
        "support_on_build_plate_only": "1",
        "support_threshold_angle": "30",
        "filament_settings_id": ["Bambu PLA Basic @BBL P1S 0.4 nozzle"] * 8,
        "filament_colour": colors_8,
        "default_filament_colour": colors_8,
        "filament_type": ["PLA"] * 8,
        "filament_ids": ["GFA00"] * 8,
        "flush_volumes_matrix": flush_mat,
        "flush_volumes_vector": ["140"] * 16,
    })
    _CACHED_PS = json.dumps(ps, indent=4)
    return _CACHED_PS


def write_bambu_3mf_8color(path, plates):
    """Escribe proyecto .3mf nativo de Bambu Studio 2.8 con 8 colores PLA asignados."""
    os.makedirs(os.path.dirname(path), exist_ok=True)
    root_resources, root_build, model_rels = [], [], []
    model_settings_objs, model_settings_plates, assemble_items, cut_info_items = [], [], [], []
    object_files = {}
    next_global_id = 1
    obj_file_counter = 0
    identify_counter = 100

    n_plates = len(plates)
    plate_cols = max(1, math.ceil(math.sqrt(n_plates)))
    step_mm = 256.0 * 1.2  # 307.2 mm

    for plate_idx, (plate_name, plate_objs) in enumerate(plates, start=1):
        plate_instances = []
        p_col = (plate_idx - 1) % plate_cols
        p_row = (plate_idx - 1) // plate_cols
        plate_offset_x = p_col * step_mm
        plate_offset_y = -p_row * step_mm

        for obj_spec in plate_objs:
            valid_parts = [p for p in obj_spec["parts"] if len(p["tris"]) > 0]
            if not valid_parts:
                continue

            all_v = np.concatenate([p["tris"].reshape(-1, 3) for p in valid_parts], axis=0)
            cx = 0.5 * (all_v[:, 0].min() + all_v[:, 0].max())
            cy = 0.5 * (all_v[:, 1].min() + all_v[:, 1].max())
            zmin = all_v[:, 2].min()
            zmax = all_v[:, 2].max()
            z_half = 0.5 * (zmax - zmin)

            sub_blocks, part_meta = [], []
            total_faces = 0
            vol_idx = 0
            for p in valid_parts:
                t_local = p["tris"].copy()
                t_local[:, :, 0] -= cx
                t_local[:, :, 1] -= cy
                t_local[:, :, 2] -= (zmin + z_half)
                part_id = next_global_id
                puuid = str(uuid.uuid4())
                blk, fcnt = _mesh_xml_block(part_id, t_local, puuid)
                if blk is None:
                    continue
                next_global_id += 1
                sub_blocks.append(blk)
                part_meta.append((part_id, p["name"], int(p["extruder"]), fcnt, puuid, vol_idx))
                total_faces += fcnt
                vol_idx += 1

            if not part_meta:
                continue

            root_id = next_global_id
            next_global_id += 1
            obj_file_counter += 1
            obj_filename = f"object_{obj_file_counter}.model"
            obj_path = f"/3D/Objects/{obj_filename}"
            obj_uuid = str(uuid.uuid4())

            object_files[obj_filename] = (
                '<?xml version="1.0" encoding="UTF-8"?>\n'
                '<model unit="millimeter" xml:lang="en-US" '
                'xmlns="http://schemas.microsoft.com/3dmanufacturing/core/2015/02" '
                'xmlns:BambuStudio="http://schemas.bambulab.com/package/2021" '
                'xmlns:p="http://schemas.microsoft.com/3dmanufacturing/production/2015/06" '
                'requiredextensions="p">\n'
                ' <metadata name="BambuStudio:3mfVersion">1</metadata>\n'
                ' <resources>\n' + "\n".join(sub_blocks) + '\n </resources>\n</model>\n'
            )
            model_rels.append(
                f' <Relationship Target="{obj_path}" Id="rel-{obj_file_counter}" '
                f'Type="http://schemas.microsoft.com/3dmanufacturing/2013/01/3dmodel"/>'
            )

            comp_lines = [f'  <object id="{root_id}" p:UUID="{obj_uuid}" type="model">', '   <components>']
            for pid_, _, _, _, puuid, _ in part_meta:
                comp_lines.append(
                    f'    <component p:path="{obj_path}" objectid="{pid_}" '
                    f'p:UUID="{puuid}" transform="1 0 0 0 1 0 0 0 1 0 0 0"/>'
                )
            comp_lines.extend(['   </components>', '  </object>'])
            root_resources.append("\n".join(comp_lines))

            px, py = obj_spec.get("pos_xy", SAFE_PLATE_XY)
            tx, ty, tz = px + plate_offset_x, py + plate_offset_y, z_half
            root_build.append(
                f'  <item objectid="{root_id}" p:UUID="{uuid.uuid4()}" '
                f'transform="1 0 0 0 1 0 0 0 1 {tx:.3f} {ty:.3f} {tz:.3f}" printable="1"/>'
            )

            ms_lines = [
                f'  <object id="{root_id}">',
                f'    <metadata key="name" value="{obj_spec["name"]}"/>',
                f'    <metadata key="extruder" value="{part_meta[0][2]}"/>',
                f'    <metadata face_count="{total_faces}"/>',
            ]
            for pid_, pname, ext, fcnt, _, vidx in part_meta:
                ms_lines.extend([
                    f'    <part id="{pid_}" subtype="normal_part">',
                    f'      <metadata key="name" value="{pname}"/>',
                    f'      <metadata key="extruder" value="{ext}"/>',
                    '      <metadata key="matrix" value="1 0 0 0 0 1 0 0 0 0 1 0 0 0 0 1"/>',
                    '      <metadata key="source_file" value="CanBatllo_1880_1912"/>',
                    f'      <metadata key="source_object_id" value="{obj_file_counter - 1}"/>',
                    f'      <metadata key="source_volume_id" value="{vidx}"/>',
                    '      <metadata key="source_offset_x" value="0"/>',
                    '      <metadata key="source_offset_y" value="0"/>',
                    '      <metadata key="source_offset_z" value="0"/>',
                    f'      <mesh_stat face_count="{fcnt}" edges_fixed="0" degenerate_facets="0" facets_removed="0" facets_reversed="0" backwards_edges="0"/>',
                    '    </part>',
                ])
            ms_lines.append('  </object>')
            model_settings_objs.append("\n".join(ms_lines))

            identify_counter += 1
            plate_instances.append(
                f'    <model_instance>\n'
                f'      <metadata key="object_id" value="{root_id}"/>\n'
                f'      <metadata key="instance_id" value="0"/>\n'
                f'      <metadata key="identify_id" value="{identify_counter}"/>\n'
                f'    </model_instance>'
            )
            assemble_items.append(
                f'   <assemble_item object_id="{root_id}" instance_id="0" '
                f'transform="1 0 0 0 1 0 0 0 1 {tx:.3f} {ty:.3f} {tz:.3f}" offset="0 0 0" />'
            )
            cut_info_items.append(
                f' <object id="{root_id}">\n  <cut_id id="0" check_sum="1" connectors_cnt="0"/>\n </object>'
            )

        if plate_instances:
            model_settings_plates.append(
                f'  <plate>\n'
                f'    <metadata key="plater_id" value="{plate_idx}"/>\n'
                f'    <metadata key="plater_name" value="{plate_name}"/>\n'
                f'    <metadata key="locked" value="false"/>\n'
                f'    <metadata key="filament_map_mode" value="Auto For Flush"/>\n'
                + "\n".join(plate_instances) + '\n  </plate>'
            )

    root_model_xml = (
        '<?xml version="1.0" encoding="UTF-8"?>\n'
        '<model unit="millimeter" xml:lang="en-US" '
        'xmlns="http://schemas.microsoft.com/3dmanufacturing/core/2015/02" '
        'xmlns:BambuStudio="http://schemas.bambulab.com/package/2021" '
        'xmlns:p="http://schemas.microsoft.com/3dmanufacturing/production/2015/06" '
        'requiredextensions="p">\n'
        ' <metadata name="Application">BambuStudio-02.08.02.61</metadata>\n'
        ' <metadata name="BambuStudio:3mfVersion">1</metadata>\n'
        ' <metadata name="Title">Fabrica Original de Can Batllo (1880-1912) - 8 Colores PLA</metadata>\n'
        ' <metadata name="Designer">Proyecto Patrimonio Industrial Can Batllo (La Bordeta, Barcelona)</metadata>\n'
        ' <metadata name="License">CC BY-NC-SA 4.0</metadata>\n'
        ' <resources>\n' + "\n".join(root_resources) + '\n </resources>\n'
        f' <build p:UUID="{uuid.uuid4()}">\n' + "\n".join(root_build) + '\n </build>\n</model>\n'
    )
    model_settings_xml = (
        '<?xml version="1.0" encoding="UTF-8"?>\n<config>\n'
        + "\n".join(model_settings_objs) + "\n"
        + "\n".join(model_settings_plates) + '\n  <assemble>\n'
        + "\n".join(assemble_items) + '\n  </assemble>\n</config>\n'
    )
    slice_info_xml = (
        '<?xml version="1.0" encoding="UTF-8"?>\n<config>\n  <header>\n'
        '    <header_item key="X-BBL-Client-Type" value="slicer"/>\n'
        '    <header_item key="X-BBL-Client-Version" value="02.08.02.61"/>\n'
        '  </header>\n</config>\n'
    )
    cut_info_xml = '<?xml version="1.0" encoding="utf-8"?>\n<objects>\n' + "\n".join(cut_info_items) + '\n</objects>\n'
    content_types = (
        '<?xml version="1.0" encoding="UTF-8"?>\n'
        '<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">\n'
        ' <Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>\n'
        ' <Default Extension="model" ContentType="application/vnd.ms-package.3dmanufacturing-3dmodel+xml"/>\n'
        ' <Default Extension="png" ContentType="image/png"/>\n'
        ' <Default Extension="gcode" ContentType="text/x.gcode"/>\n'
        '</Types>\n'
    )
    top_rels = (
        '<?xml version="1.0" encoding="UTF-8"?>\n'
        '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">\n'
        ' <Relationship Target="/3D/3dmodel.model" Id="rel-1" Type="http://schemas.microsoft.com/3dmanufacturing/2013/01/3dmodel"/>\n'
        '</Relationships>\n'
    )
    model_rels_xml = (
        '<?xml version="1.0" encoding="UTF-8"?>\n'
        '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">\n'
        + "\n".join(model_rels) + '\n</Relationships>\n'
    )

    with zipfile.ZipFile(path, "w", compression=zipfile.ZIP_DEFLATED, compresslevel=6) as zf:
        zf.writestr("[Content_Types].xml", content_types)
        zf.writestr("_rels/.rels", top_rels)
        zf.writestr("3D/3dmodel.model", root_model_xml)
        zf.writestr("3D/_rels/3dmodel.model.rels", model_rels_xml)
        for fn, xml_body in object_files.items():
            zf.writestr(f"3D/Objects/{fn}", xml_body)
        zf.writestr("Metadata/project_settings.config", load_bambu_p1s_8color_settings())
        zf.writestr("Metadata/model_settings.config", model_settings_xml)
        zf.writestr("Metadata/slice_info.config", slice_info_xml)
        zf.writestr("Metadata/cut_information.xml", cut_info_xml)


def export_tile_bundle(out_dir, prefix, parts, pos_xy=None):
    """Exporta STL RGB555 + 3MF multicolor 8 PLA + carpeta por_colores/ con origen compartido."""
    valid = [p for p in parts if len(p["tris"]) > 0]
    if not valid:
        return None
    all_v = np.concatenate([p["tris"].reshape(-1, 3) for p in valid], axis=0)
    cx = 0.5 * (all_v[:, 0].min() + all_v[:, 0].max())
    cy = 0.5 * (all_v[:, 1].min() + all_v[:, 1].max())
    z0 = all_v[:, 2].min()
    dims = all_v.max(axis=0) - all_v.min(axis=0)

    centered = []
    for p in valid:
        t = p["tris"].copy()
        t[:, :, 0] -= cx
        t[:, :, 1] -= cy
        t[:, :, 2] -= z0
        centered.append({**p, "tris": t})

    stl_path = os.path.join(out_dir, f"{prefix}.stl")
    n_tris = write_colored_binary_stl(stl_path, centered)

    mf_path = os.path.join(out_dir, f"{prefix}_multicolor.3mf")
    write_bambu_3mf_8color(mf_path, [(prefix, [{"name": prefix, "parts": centered, "pos_xy": pos_xy or SAFE_PLATE_XY}])])

    cdir = os.path.join(out_dir, f"{prefix}_por_colores")
    os.makedirs(cdir, exist_ok=True)
    colors_used = []
    for p in centered:
        slot = p["extruder"]
        cname = SLOT_INFO[slot][0]
        colors_used.append(cname)
        write_binary_stl(os.path.join(cdir, f"{prefix}_{slot:02d}_{cname}.stl"), p["tris"])

    # Estimación realista de volumen / gramos PLA (15% infill + 2 perímetros + purgas AMS)
    vol_cm3 = (dims[0] * dims[1] * max(dims[2], 3.0)) / 1000.0 * 0.14
    grams = round(max(12.0, vol_cm3 * 1.24 + len(colors_used) * 4.5), 1)
    hours = round(max(0.6, grams / 26.0 + len(colors_used) * 0.12), 2)

    return {
        "pieza": prefix,
        "triangulos": int(n_tris),
        "dims_mm": [round(float(d), 1) for d in dims],
        "colores": colors_used,
        "gramos_pla_est": grams,
        "horas_est": hours,
        "centered_parts": centered,
    }


def collect_parts_by_slot(sb, scale_mm, include_roofs=True, only_nodes=None, exclude_nodes=None):
    """Agrupa triángulos escalados a mm por slot PLA 1..8."""
    by_slot = defaultdict(list)
    for node_name, mat_dict in sb.nodes.items():
        if only_nodes is not None and node_name not in only_nodes:
            continue
        if exclude_nodes is not None and node_name in exclude_nodes:
            continue
        if (not include_roofs) and node_name.endswith("_Techo"):
            continue
        for slot, arr_list in mat_dict.items():
            if not arr_list:
                continue
            tris = np.concatenate(arr_list, axis=0) * scale_mm
            by_slot[slot].append(tris)

    parts = []
    for slot in sorted(by_slot.keys()):
        tris = np.concatenate(by_slot[slot], axis=0)
        if len(tris) > 0:
            parts.append({"name": f"{slot:02d}_{SLOT_INFO[slot][0]}", "extruder": slot, "tris": tris})
    return parts


def build_hero_loom_1_50():
    """Modelo detallado de 1 Telar Mecánico de Algodón de Can Batlló a escala 1:50 para aula."""
    # Dimensiones en mm (escala 1:50 de un telar real de 3.2 x 1.6 x 2.1 m -> 64 x 32 x 42 mm)
    parts = defaultdict(list)
    def addb(slot, x0, y0, z0, x1, y1, z1):
        parts[slot].append(cb3d.box_tris(x0, y0, z0, x1, y1, z1))
    # Peana adoquinada
    addb(6, 0, 0, 0, 76, 44, 3.0)
    # Bastidor lateral de hierro fundido (dos pórticos)
    for x in (6.0, 66.0):
        addb(5, x, 6, 3, x + 4, 38, 9)
        addb(5, x, 8, 9, x + 4, 14, 38)
        addb(5, x, 30, 9, x + 4, 36, 38)
        addb(5, x, 8, 34, x + 4, 36, 40)
    # Travesaños longitudinales y puente batán
    addb(5, 6, 10, 12, 70, 14, 16)
    addb(5, 6, 30, 12, 70, 34, 16)
    addb(5, 6, 20, 36, 70, 24, 41)
    # Plegador de urdimbre y tela blanca de algodón en curso
    addb(4, 10, 14, 16, 66, 30, 22)
    addb(3, 10, 11, 22, 66, 17, 27)   # rodillo de madera/piedra
    addb(4, 10, 17, 22, 66, 28, 25)   # paño tensado de algodón
    addb(1, 10, 28, 21, 66, 33, 27)   # rodillo recogedor frontal
    return [{"name": f"{s:02d}_{SLOT_INFO[s][0]}", "extruder": s, "tris": np.concatenate(v, axis=0)}
            for s, v in sorted(parts.items())]


def generate_plate_map_png(out_png):
    """Genera el plano visual en color de las 20 placas (5x4) para Bambu Lab P1S."""
    import matplotlib
    matplotlib.use("Agg")
    import matplotlib.pyplot as plt
    from matplotlib.patches import Rectangle, Circle

    fig, ax = plt.subplots(figsize=(13.5, 9.5), dpi=160)
    fig.patch.set_facecolor("#faf7f2")
    ax.set_facecolor("#eae3d7")

    # Canal de la Infanta y Horts (en mm 1:200)
    ax.add_patch(Rectangle((20, 18), 960, 26, facecolor="#3A7FA8", edgecolor="#8b7d6b", lw=1.2, label="Canal de la Infanta"))
    ax.add_patch(Rectangle((40, 50), 900, 46, facecolor="#3F704D", alpha=0.82, edgecolor="#285035", lw=1.0))

    # Edificios principales + naves laterales (Constitució/Parcerisa y Mossèn Amadeu Oller) a escala 1:200
    buildings = [
        (35,  97,  100,  95, "#9c4331", "BLOC 1–3\nConstitució/\nParcerisa"),
        (135, 97,   47,  75, "#9c4331", "#21"),
        (35,  52,   48,  40, "#a64b38", "#11"),
        (35, 200,  100, 110, "#A64B38", "Portería y\nDirección\n(#15–17)"),
        (35, 380,  100, 210, "#A64B38", "BLOC 4 / 2\nAlmacén\nC/ Const. 19"),
        (35, 620,  140,  52, "#9c4331", "Naves #1–6 (Amadeu Oller)"),
        (190, 240, 540, 200, "#8c3525", "BLOC 8 · GRAN NAU CENTRAL (BCIL)\nFilatures i Teixits (3 plantas · Techo desmontable)"),
        (190, 500, 250, 110, "#A64B38", "BLOC 11\nEspai Comunitari"),
        (190, 627, 260,  45, "#9c4331", "BLOC 12 · Naves Mossèn Amadeu Oller (#7)"),
        (460, 500, 270, 130, "#4c5b69", "BLOC 4 · SHEDS\nDents de Serra (6 crujías)"),
        (470, 640, 270,  32, "#9c4331", "Nave Norte #62 (Amadeu Oller)"),
        (760, 622, 200,  50, "#9c4331", "Naves #56–60 (NE)"),
        (190,  95, 380,  80, "#b35942", "Naves Sur · C/ Parcerisa (#22–31 Blanqueo y Tintes)"),
        (590, 110,  90,  65, "#555c66", "Calderas\nVapor"),
        (735,  96, 220,  36, "#9c4331", "Naves SE #54–55k (Parcerisa)"),
        (790, 180, 160, 330, "#963f2e", "NAU GRAN VIA\n(#55 · Estampats\ny Aprestos)"),
        (780, 550,  55,  55, "#A64B38", "Subest."),
    ]
    for x, y, w, h, col, lbl in buildings:
        ax.add_patch(Rectangle((x, y), w, h, facecolor=col, edgecolor="#1c1917", lw=1.2, alpha=0.92))
        fs = 7.0 if h < 55 else 8.1
        ax.text(x + w / 2, y + h / 2, lbl, color="#fff", fontsize=fs, fontweight="bold", ha="center", va="center")

    # Chimenea de 35 m y Torre de Agua
    ax.add_patch(Circle((706, 154), 15, facecolor="#c4451f", edgecolor="#111", lw=1.8))
    ax.text(706, 128, "Xemeneia 35 m", color="#7c2d12", fontsize=8.2, fontweight="bold", ha="center")
    ax.add_patch(Circle((890, 582), 23, facecolor="#C9B99F", edgecolor="#111", lw=1.5))
    ax.text(890, 582, "Torre\nAgua", color="#1c1917", fontsize=7.5, fontweight="bold", ha="center", va="center")

    # Calles de los 5 Continentes
    ax.text(460, 468, "CALLE DE EUROPA (Carrer 11 de Juny)", color="#1f2937", fontsize=8.2, fontweight="bold", ha="center")
    ax.text(460, 206, "CALLE DE AMÉRICA", color="#1f2937", fontsize=8.2, fontweight="bold", ha="center")
    ax.text(162, 340, "C. Oceanía", color="#1f2937", fontsize=7.6, fontweight="bold", rotation=90, ha="center", va="center")
    ax.text(756, 340, "C. Asia", color="#1f2937", fontsize=7.6, fontweight="bold", rotation=90, ha="center", va="center")
    ax.text(110, 345, "C. África →", color="#1f2937", fontsize=8.0, fontweight="bold", ha="center")
    ax.text(490, 31, "CANAL DE LA INFANTA (1820)", color="#ffffff", fontsize=8.2, fontweight="bold", ha="center", va="center")
    ax.text(490, 72, "HORTS DE CAN BATLLÓ (Can Mangala)", color="#ecfdf5", fontsize=8.0, fontweight="bold", ha="center", va="center")

    # Rejilla de 20 placas (5x4)
    for r in range(4):
        for c in range(5):
            x0, x1 = X_CUTS_MM[c], X_CUTS_MM[c + 1]
            y0, y1 = Y_CUTS_MM[r], Y_CUTS_MM[r + 1]
            is_open = (r + 1, c + 1) in OPEN_PLATES
            ec = "#ea580c" if is_open else "#1e3a8a"
            lw = 2.4 if is_open else 1.2
            ls = "-" if is_open else "--"
            ax.add_patch(Rectangle((x0, y0), x1 - x0, y1 - y0, facecolor="none", edgecolor=ec, lw=lw, linestyle=ls))
            tag = f"F{r+1}_C{c+1}" + (" ★ ABIERTA" if is_open else "")
            bg_c = "#ea580c" if is_open else "#1e293b"
            ax.text(x0 + 8, y1 - 14, tag, color="#fff", fontsize=7.5, fontweight="bold",
                    bbox=dict(boxstyle="round,pad=0.22", facecolor=bg_c, edgecolor="none", alpha=0.88))

    ax.set_xlim(-15, 1015)
    ax.set_ylim(-15, 715)
    ax.set_aspect("equal")
    ax.set_xlabel("Eje Oeste → Este: C/ de la Constitució a Gran Via / Magòria (mm a escala 1:200 · Total 100,0 cm)", fontsize=9.5, fontweight="bold")
    ax.set_ylabel("Eje Sur → Norte: C/ Parcerisa a C/ Mossèn Amadeu Oller (mm a escala 1:200 · 70,0 cm)", fontsize=9.5, fontweight="bold")
    ax.set_title("Despiece Modular 5×4 (20 placas de 200 × 175 mm) · Bambu Lab P1S + AMS · Escala 1:200\n"
                 "Naranja ★ = 8 placas con versión ABIERTA + cubiertas desmontables para ver telares y calderas",
                 fontsize=11.5, fontweight="bold", pad=12, color="#171c24")

    plt.tight_layout()
    os.makedirs(os.path.dirname(out_png), exist_ok=True)
    fig.savefig(out_png, dpi=160, facecolor="#faf7f2")
    plt.close(fig)
    os.makedirs(OUT_WEB_IMG, exist_ok=True)
    shutil.copy2(out_png, os.path.join(OUT_WEB_IMG, "plano_placas.png"))
    print(f"  Plano de placas guardado en: {out_png}")


def main():
    print("Generando suite completa de impresión 3D multicolor (Bambu Lab P1S + AMS)...")
    sb = cb3d.build_can_batllo_scene(for_3d_print=True)

    d_cerr = os.path.join(OUT_3D, "01_version_cerrada_placas")
    d_abie = os.path.join(OUT_3D, "02_version_abierta_sin_techo")
    d_teja = os.path.join(OUT_3D, "03_tejados_desmontables_y_chimenea")
    d_proy = os.path.join(OUT_3D, "04_proyectos_bambu_3mf")
    d_demo = os.path.join(OUT_3D, "05_maqueta_compacta_demo")
    for d in (d_cerr, d_abie, d_teja, d_proy, d_demo):
        os.makedirs(d, exist_ok=True)

    manifest = {
        "proyecto": "Fábrica Original de Can Batlló (1880–1912) · Impresión 3D Multicolor",
        "impresora_objetivo": "Bambu Lab P1S + AMS (256 × 256 × 256 mm)",
        "escala_mesa_grande": "1:200 (100,0 × 70,0 × 17,5 cm · 20 placas 5×4)",
        "escala_compacta_demo": "1:1000 (20,0 × 14,0 × 3,7 cm · 1 sola placa)",
        "paleta_pla_8_colores": {str(k): {"nombre": v[0], "hex": v[1]} for k, v in SLOT_INFO.items()},
        "placas_cerradas": [],
        "placas_abiertas": [],
        "tejados_y_especiales": [],
        "maqueta_compacta_demo": [],
    }

    # --- A) Escala 1:200 (5x4 = 20 placas cerradas + 8 placas abiertas) ---
    parts_closed_200 = collect_parts_by_slot(sb, MM_PER_M_TABLE, include_roofs=True)
    parts_open_200 = collect_parts_by_slot(sb, MM_PER_M_TABLE, include_roofs=False)

    multi_closed_plates = []
    multi_open_plates = []

    print("  [1/5] Exportando 20 placas cerradas 1:200...")
    for r in range(4):
        for c in range(5):
            x0, x1 = X_CUTS_MM[c], X_CUTS_MM[c + 1]
            y0, y1 = Y_CUTS_MM[r], Y_CUTS_MM[r + 1]
            pname = f"cerrada_F{r+1}_C{c+1}"
            tile_parts = []
            for p in parts_closed_200:
                ct = clip_box_xy(p["tris"], x0, x1, y0, y1)
                if len(ct) > 0:
                    tile_parts.append({**p, "tris": ct})
            info = export_tile_bundle(d_cerr, pname, tile_parts)
            if info:
                multi_closed_plates.append((pname, [{"name": pname, "parts": info.pop("centered_parts"), "pos_xy": SAFE_PLATE_XY}]))
                manifest["placas_cerradas"].append(info)

    print("  [2/5] Exportando 8 placas centrales ABIERTAS (sin techo) 1:200...")
    for r, c in sorted(OPEN_PLATES):
        x0, x1 = X_CUTS_MM[c - 1], X_CUTS_MM[c]
        y0, y1 = Y_CUTS_MM[r - 1], Y_CUTS_MM[r]
        pname = f"abierta_F{r}_C{c}"
        tile_parts = []
        for p in parts_open_200:
            ct = clip_box_xy(p["tris"], x0, x1, y0, y1)
            if len(ct) > 0:
                tile_parts.append({**p, "tris": ct})
        info = export_tile_bundle(d_abie, pname, tile_parts)
        if info:
            multi_open_plates.append((pname, [{"name": pname, "parts": info.pop("centered_parts"), "pos_xy": SAFE_PLATE_XY}]))
            manifest["placas_abiertas"].append(info)

    # --- B) Tejados desmontables + Chimenea 35 m suelta + Telar 1:50 ---
    print("  [3/5] Exportando tejados desmontables 1:200, Chimenea 35 m y Telar 1:50...")
    multi_roof_plates = []

    # Techo Nau Central (540 mm largo -> 3 tramos limpios de 180 mm cada uno para P1S!)
    b8_roof = collect_parts_by_slot(sb, MM_PER_M_TABLE, include_roofs=True, only_nodes={"Nau_Central_Bloc8_Techo"})
    for idx, (tx0, tx1) in enumerate([(185.0, 370.0), (370.0, 550.0), (550.0, 735.0)], start=1):
        sub = [{**p, "tris": clip_box_xy(p["tris"], tx0, tx1, 270.0, 410.0)} for p in b8_roof]
        sub = [p for p in sub if len(p["tris"]) > 0]
        name = f"tejado_NauCentral_Bloc8_tramo{idx}"
        info = export_tile_bundle(d_teja, name, sub)
        if info:
            multi_roof_plates.append((name, [{"name": name, "parts": info.pop("centered_parts"), "pos_xy": SAFE_PLATE_XY}]))
            manifest["tejados_y_especiales"].append(info)

    # Resto de tejados desmontables (caben enteros o en 2 tramos <= 200 mm)
    other_roofs = [
        ("tejado_Bloc11_tramo1", {"Bloc11_Nave_Comunitaria_Techo"}, (185.0, 320.0, 490.0, 620.0)),
        ("tejado_Bloc11_tramo2", {"Bloc11_Nave_Comunitaria_Techo"}, (320.0, 450.0, 490.0, 620.0)),
        ("tejado_Bloc4_Sheds_tramo1", {"Bloc4_Naves_Sheds_Techo"}, (455.0, 595.0, 495.0, 635.0)),
        ("tejado_Bloc4_Sheds_tramo2", {"Bloc4_Naves_Sheds_Techo"}, (595.0, 735.0, 495.0, 635.0)),
        ("tejado_NauGranVia_tramo1", {"Nau_GranVia_Estampats_Techo"}, (785.0, 955.0, 175.0, 345.0)),
        ("tejado_NauGranVia_tramo2", {"Nau_GranVia_Estampats_Techo"}, (785.0, 955.0, 345.0, 515.0)),
        ("tejado_Calderas_Vapor", {"Calderas_Techo"}, (585.0, 685.0, 105.0, 180.0)),
    ]
    for name, nodeset, (rx0, rx1, ry0, ry1) in other_roofs:
        rp = collect_parts_by_slot(sb, MM_PER_M_TABLE, include_roofs=True, only_nodes=nodeset)
        sub = [{**p, "tris": clip_box_xy(p["tris"], rx0, rx1, ry0, ry1)} for p in rp]
        sub = [p for p in sub if len(p["tris"]) > 0]
        info = export_tile_bundle(d_teja, name, sub)
        if info:
            multi_roof_plates.append((name, [{"name": name, "parts": info.pop("centered_parts"), "pos_xy": SAFE_PLATE_XY}]))
            manifest["tejados_y_especiales"].append(info)

    # Chimenea 35 m suelta a escala 1:200 (175 mm de altura!)
    chim_all = collect_parts_by_slot(sb, MM_PER_M_TABLE, include_roofs=False, only_nodes={"Xemeneia_y_Calderas"})
    chim_only = [{**p, "tris": clip_box_xy(p["tris"], 690.0, 725.0, 138.0, 172.0)} for p in chim_all]
    chim_only = [p for p in chim_only if len(p["tris"]) > 0]
    info = export_tile_bundle(d_teja, "xemeneia_35m_escala_1_200", chim_only)
    if info:
        multi_roof_plates.append(("Chimenea_35m_1_200", [{"name": "Xemeneia_35m", "parts": info.pop("centered_parts"), "pos_xy": SAFE_PLATE_XY}]))
        manifest["tejados_y_especiales"].append(info)

    # Telar mecánico de algodón histórico a escala ampliada 1:50 para explicación en aula
    loom_parts = build_hero_loom_1_50()
    info = export_tile_bundle(d_teja, "telar_historico_algodon_1_50", loom_parts)
    if info:
        multi_roof_plates.append(("Telar_Algodon_1_50", [{"name": "Telar_1_50", "parts": info.pop("centered_parts"), "pos_xy": SAFE_PLATE_XY}]))
        manifest["tejados_y_especiales"].append(info)

    # --- C) Proyectos multiplaca Bambu Studio .3mf ---
    print("  [4/5] Generando proyectos multiplaca .3mf para Bambu Studio...")
    write_bambu_3mf_8color(os.path.join(d_proy, "01_CanBatllo_1_200_Cerrada_20placas.3mf"), multi_closed_plates)
    write_bambu_3mf_8color(os.path.join(d_proy, "02_CanBatllo_1_200_Abierta_8placas.3mf"), multi_open_plates)
    write_bambu_3mf_8color(os.path.join(d_proy, "03_CanBatllo_1_200_Tejados_Chimenea_y_Telar.3mf"), multi_roof_plates)

    # --- D) Maqueta Compacta Demo 1:1000 (200 x 140 mm — 1 sola placa Bambu P1S!) ---
    print("  [5/5] Generando Maqueta Compacta Demo 1:1000 (200 x 140 mm, 1 placa P1S)...")
    demo_closed = collect_parts_by_slot(sb, MM_PER_M_DEMO, include_roofs=True)
    demo_open = collect_parts_by_slot(sb, MM_PER_M_DEMO, include_roofs=False)
    demo_roofs = collect_parts_by_slot(sb, MM_PER_M_DEMO, include_roofs=True, only_nodes={
        "Nau_Central_Bloc8_Techo", "Bloc11_Nave_Comunitaria_Techo",
        "Bloc4_Naves_Sheds_Techo", "Nau_GranVia_Estampats_Techo",
        "Calderas_Techo", "Naves_Sur_Blanqueo_Techo",
        "Porteria_y_Almacen_Oeste_Techo", "Naves_Amadeu_Oller_Bloc12_Techo",
    })

    i_dc = export_tile_bundle(d_demo, "CanBatllo_1_1000_Completa_Cerrada", demo_closed)
    if i_dc:
        i_dc.pop("centered_parts", None)
        manifest["maqueta_compacta_demo"].append(i_dc)

    i_do = export_tile_bundle(d_demo, "CanBatllo_1_1000_Base_Abierta", demo_open)
    i_dr = export_tile_bundle(d_demo, "CanBatllo_1_1000_Tejados_Desmontables", demo_roofs)
    if i_do and i_dr:
        p_open = i_do.pop("centered_parts")
        p_roof = i_dr.pop("centered_parts")
        manifest["maqueta_compacta_demo"].extend([i_do, i_dr])
        write_bambu_3mf_8color(
            os.path.join(d_demo, "CanBatllo_1_1000_Abierta_con_Tejados_2placas.3mf"),
            [
                ("Placa1_Fabrica_Abierta_1_1000", [{"name": "CanBatllo_Base_Abierta", "parts": p_open, "pos_xy": SAFE_PLATE_XY}]),
                ("Placa2_Tejados_Desmontables_1_1000", [{"name": "CanBatllo_Tejados", "parts": p_roof, "pos_xy": SAFE_PLATE_XY}]),
            ],
        )

    # Totales estimados del manifiesto
    manifest["resumen"] = {
        "total_placas_1_200_cerrada": len(manifest["placas_cerradas"]),
        "total_placas_1_200_abierta": len(manifest["placas_abiertas"]),
        "total_tejados_y_especiales": len(manifest["tejados_y_especiales"]),
        "gramos_pla_1_200_cerrada": round(sum(p["gramos_pla_est"] for p in manifest["placas_cerradas"]), 1),
        "horas_1_200_cerrada": round(sum(p["horas_est"] for p in manifest["placas_cerradas"]), 1),
        "gramos_pla_1_1000_demo": manifest["maqueta_compacta_demo"][0]["gramos_pla_est"] if manifest["maqueta_compacta_demo"] else 0,
    }

    with open(os.path.join(OUT_3D, "manifiesto_piezas.json"), "w", encoding="utf-8") as f:
        json.dump(manifest, f, indent=2, ensure_ascii=False)

    generate_plate_map_png(os.path.join(OUT_3D, "plano_placas_bambu_p1s.png"))
    print("✅ Suite de impresión 3D multicolor generada con éxito en:", OUT_3D)


if __name__ == "__main__":
    main()
