#!/usr/bin/env python3
"""
Generador Arquitectónico 3D 1:1 de la Fábrica Original de Can Batlló (1880–1912)
"Sobrinos de Juan Batlló · Fábrica de Hilados, Tejidos y Estampados de Algodón"
Barrio de La Bordeta (Sants-Montjuïc, Barcelona)

Basado fielmente en documentación primaria del "Inventari de Can Batlló" (LaCol / Secretariat d'Entitats
de Sants, Hostafrancs i la Bordeta, 2013):
  - Plano histórico Planta Baja 1912 a escala 1:500 (Calles de los 5 Continentes, vía férrea y horts)
  - Fotografía aérea histórica (años 1930) y fotografías interiores (1896)
  - Levantamiento de naves (Bloc 8 Nau Central, Bloc 11, Bloc 4 Dents de Serra, Gran Via #55,
    Chimenea de 35 m, Calderas, Torre de Agua, Portería C/ Constitució y Canal de la Infanta)

Genera:
  1) documentacion/vr_origen/fabrica_can_batllo.glb  (modelo GLB 2.0 escala real 1:1 para Three.js / WebXR)
  2) web_publica/vr/assets/fabrica_can_batllo.glb    (copia lista para la visita VR en navegador y Meta Quest)
  3) documentacion/vr_origen/coordenadas_vr.json     (coordenadas exactas de edificios, puertas y paradas)
  4) Renders arquitectónicos 3D en web_publica/assets/img/ (vista aérea, corte abierto y fachada/chimenea)
  5) API Python reutilizable por scripts/generar_3mf_canbatllo.py para impresión 3D multicolor (Bambu Lab P1S)
"""

import json
import math
import os
import shutil
import struct
from collections import defaultdict
import numpy as np

os.environ.setdefault("MPLCONFIGDIR", "/tmp/mpl_canbatllo")

BASE_DIR = "/home/bernat/Escriptori/canbatllo"
OUT_VR_ORIGIN = os.path.join(BASE_DIR, "documentacion", "vr_origen")
OUT_WEB_VR = os.path.join(BASE_DIR, "web_publica", "vr", "assets")
OUT_WEB_IMG = os.path.join(BASE_DIR, "web_publica", "assets", "img")

# Dimensiones del recinto modelado (metros reales): 200 m (E-O) x 140 m (N-S)
SITE_W = 200.0
SITE_D = 140.0
CENTER_X = SITE_W * 0.5  # 100.0
CENTER_Y = SITE_D * 0.5  # 70.0

# Paleta de 8 materiales PBR + filamentos PLA Bambu Lab AMS
# slot: (nombre, hex, rgb, roughness, metalness, alpha)
MATERIALS = {
    1: ("Ladrillo_Catalan",  "#A64B38", (166,  75,  56), 0.86, 0.02, 1.00),
    2: ("Teja_Pizarra",      "#3B3E42", ( 59,  62,  66), 0.80, 0.08, 1.00),
    3: ("Piedra_Montjuic",   "#C9B99F", (201, 185, 159), 0.88, 0.02, 1.00),
    4: ("Blanco_Encalado",   "#ECE8DF", (236, 232, 223), 0.85, 0.02, 1.00),
    5: ("Hierro_Forjado",    "#242930", ( 36,  41,  48), 0.42, 0.72, 1.00),
    6: ("Pavimento_Adoquin", "#8E887E", (142, 136, 126), 0.92, 0.02, 1.00),
    7: ("Azul_Vidrio_Agua",  "#3A7FA8", ( 58, 127, 168), 0.18, 0.15, 0.88),
    8: ("Verde_Horts",       "#3F704D", ( 63, 112,  77), 0.90, 0.00, 1.00),
}


# =============================================================================
# Primitivas geométricas sólidas (coordenadas CAD en metros: X=E, Y=N, Z=arriba)
# =============================================================================

def box_tris(x0, y0, z0, x1, y1, z1):
    """Caja sólida cerrada (12 triángulos con normales salientes CCW)."""
    if x1 < x0:
        x0, x1 = x1, x0
    if y1 < y0:
        y0, y1 = y1, y0
    if z1 < z0:
        z0, z1 = z1, z0
    if (x1 - x0) < 1e-5 or (y1 - y0) < 1e-5 or (z1 - z0) < 1e-5:
        return np.empty((0, 3, 3), dtype=np.float64)
    v = np.array([
        [x0, y0, z0], [x1, y0, z0], [x1, y1, z0], [x0, y1, z0],
        [x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1],
    ], dtype=np.float64)
    idx = [
        (0, 3, 2), (0, 2, 1),  # -Z
        (4, 5, 6), (4, 6, 7),  # +Z
        (0, 1, 5), (0, 5, 4),  # -Y
        (2, 3, 7), (2, 7, 6),  # +Y
        (0, 4, 7), (0, 7, 3),  # -X
        (1, 2, 6), (1, 6, 5),  # +X
    ]
    return v[np.array(idx)]


def prism_xy_tris(poly_xy, z0, z1):
    """Prisma extruido verticalmente desde un polígono convexo/simple CCW en XY."""
    pts = np.asarray(poly_xy, dtype=np.float64)
    n = len(pts)
    if n < 3 or (z1 - z0) < 1e-5:
        return np.empty((0, 3, 3), dtype=np.float64)
    # Asegurar orientación CCW
    area = 0.5 * sum(pts[i, 0] * pts[(i + 1) % n, 1] - pts[(i + 1) % n, 0] * pts[i, 1] for i in range(n))
    if area < 0:
        pts = pts[::-1]
    cx, cy = pts.mean(axis=0)
    tris = []
    for i in range(n):
        j = (i + 1) % n
        x0, y0 = pts[i]
        x1, y1 = pts[j]
        # Cara lateral
        tris.append([[x0, y0, z0], [x1, y1, z0], [x1, y1, z1]])
        tris.append([[x0, y0, z0], [x1, y1, z1], [x0, y0, z1]])
        # Tapa superior (+Z) y base (-Z)
        tris.append([[cx, cy, z1], [x0, y0, z1], [x1, y1, z1]])
        tris.append([[cx, cy, z0], [x1, y1, z0], [x0, y0, z0]])
    return np.array(tris, dtype=np.float64)


def frustum_tris(cx, cy, z0, z1, r0, r1, segs=16):
    """Tronco de cono / cilindro vertical cerrado con normales salientes."""
    ang = np.linspace(0.0, 2.0 * math.pi, segs, endpoint=False)
    b = np.column_stack([cx + r0 * np.cos(ang), cy + r0 * np.sin(ang), np.full(segs, z0)])
    t = np.column_stack([cx + r1 * np.cos(ang), cy + r1 * np.sin(ang), np.full(segs, z1)])
    cb = np.array([cx, cy, z0])
    ct = np.array([cx, cy, z1])
    tris = []
    for i in range(segs):
        j = (i + 1) % segs
        tris.append([b[i], b[j], t[j]])
        tris.append([b[i], t[j], t[i]])
        if r1 > 1e-4:
            tris.append([ct, t[i], t[j]])
        if r0 > 1e-4:
            tris.append([cb, b[j], b[i]])
    return np.array(tris, dtype=np.float64)


def gable_prism_x(x0, x1, y0, y1, z_base, z_ridge):
    """Prisma triangular de cubierta a dos aguas con cumbrera paralela al eje X."""
    ym = 0.5 * (y0 + y1)
    v = np.array([
        [x0, y0, z_base], [x0, y1, z_base], [x0, ym, z_ridge],
        [x1, y0, z_base], [x1, y1, z_base], [x1, ym, z_ridge],
    ], dtype=np.float64)
    idx = [
        (0, 2, 1),              # hastial -X
        (3, 4, 5),              # hastial +X
        (0, 1, 4), (0, 4, 3),   # base -Z
        (0, 3, 5), (0, 5, 2),   # faldón -Y
        (1, 2, 5), (1, 5, 4),   # faldón +Y
    ]
    return v[np.array(idx)]


def gable_prism_y(x0, x1, y0, y1, z_base, z_ridge):
    """Prisma triangular de cubierta a dos aguas con cumbrera paralela al eje Y."""
    xm = 0.5 * (x0 + x1)
    v = np.array([
        [x0, y0, z_base], [x1, y0, z_base], [xm, y0, z_ridge],
        [x0, y1, z_base], [x1, y1, z_base], [xm, y1, z_ridge],
    ], dtype=np.float64)
    idx = [
        (0, 1, 2),              # hastial -Y
        (3, 5, 4),              # hastial +Y
        (0, 3, 4), (0, 4, 1),   # base -Z
        (0, 2, 5), (0, 5, 3),   # faldón -X
        (1, 4, 5), (1, 5, 2),   # faldón +X
    ]
    return v[np.array(idx)]


def shed_wedge_y(x0, x1, y0, y1, z_base, z_y0, z_y1):
    """Prisma de cubierta a un agua (pendiente en Y): z_y0 en y0, z_y1 en y1."""
    v = np.array([
        [x0, y0, z_base], [x1, y0, z_base], [x1, y1, z_base], [x0, y1, z_base],
        [x0, y0, z_y0],   [x1, y0, z_y0],   [x1, y1, z_y1],   [x0, y1, z_y1],
    ], dtype=np.float64)
    idx = [
        (0, 3, 2), (0, 2, 1),   # base
        (4, 5, 6), (4, 6, 7),   # techo inclinado
        (0, 1, 5), (0, 5, 4),   # cara -Y
        (2, 3, 7), (2, 7, 6),   # cara +Y
        (0, 4, 7), (0, 7, 3),   # cara -X
        (1, 2, 6), (1, 6, 5),   # cara +X
    ]
    return v[np.array(idx)]


def sawtooth_wedge_x(x0, x1, y0, y1, z_base, z_peak_at_x1=True, z_peak=8.2):
    """Diente de sierra con acristalamiento orientado hacia +X o +Y (aquí pendiente en X)."""
    if z_peak_at_x1:
        z_x0, z_x1 = z_base + 0.35, z_peak
    else:
        z_x0, z_x1 = z_peak, z_base + 0.35
    v = np.array([
        [x0, y0, z_base], [x1, y0, z_base], [x1, y1, z_base], [x0, y1, z_base],
        [x0, y0, z_x0],   [x1, y0, z_x1],   [x1, y1, z_x1],   [x0, y1, z_x0],
    ], dtype=np.float64)
    idx = [
        (0, 3, 2), (0, 2, 1),
        (4, 5, 6), (4, 6, 7),
        (0, 1, 5), (0, 5, 4),
        (2, 3, 7), (2, 7, 6),
        (0, 4, 7), (0, 7, 3),
        (1, 2, 6), (1, 6, 5),
    ]
    return v[np.array(idx)]


def pitched_roof_shell_x(x0, x1, y0, y1, z_eave, z_ridge, thick=0.45, overhang=0.35):
    """Cubierta a dos aguas con volumen sólido (dos faldones + caballete) para eje X."""
    ym = 0.5 * (y0 + y1)
    y0o, y1o = y0 - overhang, y1 + overhang
    x0o, x1o = x0 - overhang, x1 + overhang
    # Faldón sur (y0o -> ym) y faldón norte (ym -> y1o) como prismas sólidos de espesor thick
    def slab(ya, za, yb, zb):
        dy = yb - ya
        dz = zb - za
        L = math.hypot(dy, dz)
        ny, nz = -dz / L * thick, dy / L * thick
        if nz < 0:
            ny, nz = -ny, -nz
        v = np.array([
            [x0o, ya, za], [x1o, ya, za], [x1o, yb, zb], [x0o, yb, zb],
            [x0o, ya + ny, za + nz], [x1o, ya + ny, za + nz],
            [x1o, yb + ny, zb + nz], [x0o, yb + ny, zb + nz],
        ], dtype=np.float64)
        idx = [
            (0, 3, 2), (0, 2, 1),
            (4, 5, 6), (4, 6, 7),
            (0, 1, 5), (0, 5, 4),
            (2, 3, 7), (2, 7, 6),
            (0, 4, 7), (0, 7, 3),
            (1, 2, 6), (1, 6, 5),
        ]
        return v[np.array(idx)]
    s1 = slab(y0o, z_eave - 0.12, ym, z_ridge)
    s2 = slab(ym, z_ridge, y1o, z_eave - 0.12)
    ridge = box_tris(x0o, ym - 0.25, z_ridge - 0.1, x1o, ym + 0.25, z_ridge + thick + 0.15)
    return np.concatenate([s1, s2, ridge], axis=0)


def pitched_roof_shell_y(x0, x1, y0, y1, z_eave, z_ridge, thick=0.45, overhang=0.35):
    """Cubierta a dos aguas sólida con cumbrera paralela al eje Y."""
    xm = 0.5 * (x0 + x1)
    x0o, x1o = x0 - overhang, x1 + overhang
    y0o, y1o = y0 - overhang, y1 + overhang
    def slab(xa, za, xb, zb):
        dx = xb - xa
        dz = zb - za
        L = math.hypot(dx, dz)
        nx, nz = -dz / L * thick, dx / L * thick
        if nz < 0:
            nx, nz = -nx, -nz
        v = np.array([
            [xa, y0o, za], [xb, y0o, zb], [xb, y1o, zb], [xa, y1o, za],
            [xa + nx, y0o, za + nz], [xb + nx, y0o, zb + nz],
            [xb + nx, y1o, zb + nz], [xa + nx, y1o, za + nz],
        ], dtype=np.float64)
        idx = [
            (0, 3, 2), (0, 2, 1),
            (4, 5, 6), (4, 6, 7),
            (0, 1, 5), (0, 5, 4),
            (2, 3, 7), (2, 7, 6),
            (0, 4, 7), (0, 7, 3),
            (1, 2, 6), (1, 6, 5),
        ]
        return v[np.array(idx)]
    s1 = slab(x0o, z_eave - 0.12, xm, z_ridge)
    s2 = slab(xm, z_ridge, x1o, z_eave - 0.12)
    ridge = box_tris(xm - 0.25, y0o, z_ridge - 0.1, xm + 0.25, y1o, z_ridge + thick + 0.15)
    return np.concatenate([s1, s2, ridge], axis=0)


# =============================================================================
# Acumulador de escena por nodo lógico y material
# =============================================================================

class SceneBuilder:
    def __init__(self):
        # nodes[node_name][mat_id] -> list of (N, 3, 3) arrays
        self.nodes = defaultdict(lambda: defaultdict(list))

    def add(self, node, mat, tris):
        if tris is not None and len(tris) > 0:
            self.nodes[node][mat].append(tris)

    def box(self, node, mat, x0, y0, z0, x1, y1, z1):
        self.add(node, mat, box_tris(x0, y0, z0, x1, y1, z1))

    def frustum(self, node, mat, cx, cy, z0, z1, r0, r1, segs=16):
        self.add(node, mat, frustum_tris(cx, cy, z0, z1, r0, r1, segs))

    def wall_with_bays_x(self, node, x0, x1, y_mid, thick, z0, z1,
                         floors=3, n_bays=12, door_bays=None,
                         pilaster_dir=1, include_glass=True,
                         plinth_h=1.1):
        """
        Construye un muro longitudinal (paralelo a X) de ladrillo catalán con:
          - Zócalo de piedra de Montjuïc
          - Pilastras exteriores de ladrillo entre crujías
          - Ventanales rehundidos por planta con alféizar de piedra, carpintería metálica y vidrio
          - Puertas abiertas en los índices de `door_bays` (planta baja)
          - Cornisas horizontales de ladrillo/piedra
        """
        door_bays = set(door_bays or [])
        y_a = y_mid - thick * 0.5
        y_b = y_mid + thick * 0.5
        L = x1 - x0
        bay_w = L / n_bays
        floor_h = (z1 - z0) / floors

        # Zócalo continuo (salvo en puertas)
        for i in range(n_bays):
            bx0 = x0 + i * bay_w
            bx1 = bx0 + bay_w
            if i not in door_bays:
                self.box(node, 3, bx0, y_a - 0.08, z0, bx1, y_b + 0.08, z0 + plinth_h)
            else:
                # Jambas de piedra en puerta
                self.box(node, 3, bx0, y_a - 0.1, z0, bx0 + 0.75, y_b + 0.1, z0 + plinth_h)
                self.box(node, 3, bx1 - 0.75, y_a - 0.1, z0, bx1, y_b + 0.1, z0 + plinth_h)

        # Pilastras verticales de ladrillo
        p_w = max(0.55, bay_w * 0.14)
        for i in range(n_bays + 1):
            px = x0 + i * bay_w
            px0 = max(x0, px - p_w * 0.5)
            px1 = min(x1, px + p_w * 0.5)
            py0 = y_a - (0.28 if pilaster_dir < 0 else 0.04)
            py1 = y_b + (0.28 if pilaster_dir > 0 else 0.04)
            self.box(node, 1, px0, py0, z0 + plinth_h, px1, py1, z1)

        # Cornisa superior escalonada y líneas de imposta entre plantas
        cy0 = y_a - (0.34 if pilaster_dir < 0 else 0.06)
        cy1 = y_b + (0.34 if pilaster_dir > 0 else 0.06)
        self.box(node, 1, x0 - 0.15, cy0, z1 - 0.55, x1 + 0.15, cy1, z1 - 0.18)
        self.box(node, 3, x0 - 0.22, cy0 - 0.06, z1 - 0.18, x1 + 0.22, cy1 + 0.06, z1 + 0.12)
        for fl in range(1, floors):
            zf = z0 + fl * floor_h
            self.box(node, 3, x0 - 0.05, y_a - 0.16, zf - 0.16, x1 + 0.05, y_b + 0.16, zf + 0.10)

        # Cada crujía x planta: machones, antepecho, dintel y ventana rehundida
        for i in range(n_bays):
            bx0 = x0 + i * bay_w
            bx1 = bx0 + bay_w
            margin = max(0.65, bay_w * 0.18)
            wx0, wx1 = bx0 + margin, bx1 - margin
            for fl in range(floors):
                fz0 = z0 + fl * floor_h
                fz1 = fz0 + floor_h
                if fl == 0 and i in door_bays:
                    # Portalón abierto de planta baja (altura 3.85 m)
                    dz1 = min(fz1 - 0.35, z0 + 3.95)
                    self.box(node, 1, bx0, y_a, fz0, wx0, y_b, fz1)
                    self.box(node, 1, wx1, y_a, fz0, bx1, y_b, fz1)
                    self.box(node, 1, wx0, y_a, dz1, wx1, y_b, fz1)
                    # Dintel de piedra sobre el portalón
                    self.box(node, 3, wx0 - 0.2, y_a - 0.12, dz1 - 0.25, wx1 + 0.2, y_b + 0.12, dz1 + 0.22)
                    continue

                sill_z = fz0 + (plinth_h if fl == 0 else 0.85)
                head_z = fz1 - 0.65
                # Antepecho, dintel y jambas
                self.box(node, 1, bx0, y_a, fz0, bx1, y_b, sill_z)
                self.box(node, 1, bx0, y_a, head_z, bx1, y_b, fz1)
                self.box(node, 1, bx0, y_a, sill_z, wx0, y_b, head_z)
                self.box(node, 1, wx1, y_a, sill_z, bx1, y_b, head_z)
                # Alféizar de piedra
                self.box(node, 3, wx0 - 0.12, y_a - 0.14, sill_z - 0.12, wx1 + 0.12, y_b + 0.14, sill_z + 0.12)
                # Arco rebajado sugerido (dintel de ladrillo sobresaliente en esquina)
                self.box(node, 1, wx0 - 0.08, y_a - 0.10, head_z - 0.16, wx1 + 0.08, y_b + 0.10, head_z + 0.18)
                # Vidrio y carpintería metálica rehundida
                if include_glass and (wx1 - wx0) > 0.6:
                    self.box(node, 7, wx0 + 0.06, y_mid - 0.06, sill_z + 0.08, wx1 - 0.06, y_mid + 0.06, head_z - 0.06)
                    # Parteluz vertical y travesaño de hierro forjado
                    xm = 0.5 * (wx0 + wx1)
                    zm = 0.5 * (sill_z + head_z)
                    self.box(node, 5, xm - 0.06, y_mid - 0.10, sill_z + 0.06, xm + 0.06, y_mid + 0.10, head_z - 0.04)
                    self.box(node, 5, wx0 + 0.04, y_mid - 0.10, zm - 0.06, wx1 - 0.04, y_mid + 0.10, zm + 0.06)

    def wall_with_bays_y(self, node, y0, y1, x_mid, thick, z0, z1,
                         floors=3, n_bays=4, door_bays=None,
                         pilaster_dir=1, include_glass=True,
                         plinth_h=1.1):
        """Muro transversal (paralelo a Y) con pilastras, zócalo, ventanas rehundidas y puertas."""
        door_bays = set(door_bays or [])
        x_a = x_mid - thick * 0.5
        x_b = x_mid + thick * 0.5
        L = y1 - y0
        bay_w = L / n_bays
        floor_h = (z1 - z0) / floors

        for i in range(n_bays):
            by0 = y0 + i * bay_w
            by1 = by0 + bay_w
            if i not in door_bays:
                self.box(node, 3, x_a - 0.08, by0, z0, x_b + 0.08, by1, z0 + plinth_h)
            else:
                self.box(node, 3, x_a - 0.1, by0, z0, x_b + 0.1, by0 + 0.7, z0 + plinth_h)
                self.box(node, 3, x_a - 0.1, by1 - 0.7, z0, x_b + 0.1, by1, z0 + plinth_h)

        p_w = max(0.55, bay_w * 0.14)
        for i in range(n_bays + 1):
            py = y0 + i * bay_w
            py0 = max(y0, py - p_w * 0.5)
            py1 = min(y1, py + p_w * 0.5)
            px0 = x_a - (0.28 if pilaster_dir < 0 else 0.04)
            px1 = x_b + (0.28 if pilaster_dir > 0 else 0.04)
            self.box(node, 1, px0, py0, z0 + plinth_h, px1, py1, z1)

        cx0 = x_a - (0.34 if pilaster_dir < 0 else 0.06)
        cx1 = x_b + (0.34 if pilaster_dir > 0 else 0.06)
        self.box(node, 1, cx0, y0 - 0.15, z1 - 0.55, cx1, y1 + 0.15, z1 - 0.18)
        self.box(node, 3, cx0 - 0.06, y0 - 0.22, z1 - 0.18, cx1 + 0.06, y1 + 0.22, z1 + 0.12)
        for fl in range(1, floors):
            zf = z0 + fl * floor_h
            self.box(node, 3, x_a - 0.16, y0 - 0.05, zf - 0.16, x_b + 0.16, y1 + 0.05, zf + 0.10)

        for i in range(n_bays):
            by0 = y0 + i * bay_w
            by1 = by0 + bay_w
            margin = max(0.65, bay_w * 0.18)
            wy0, wy1 = by0 + margin, by1 - margin
            for fl in range(floors):
                fz0 = z0 + fl * floor_h
                fz1 = fz0 + floor_h
                if fl == 0 and i in door_bays:
                    dz1 = min(fz1 - 0.35, z0 + 3.95)
                    self.box(node, 1, x_a, by0, fz0, x_b, wy0, fz1)
                    self.box(node, 1, x_a, wy1, fz0, x_b, by1, fz1)
                    self.box(node, 1, x_a, wy0, dz1, x_b, wy1, fz1)
                    self.box(node, 3, x_a - 0.12, wy0 - 0.2, dz1 - 0.25, x_b + 0.12, wy1 + 0.2, dz1 + 0.22)
                    continue

                sill_z = fz0 + (plinth_h if fl == 0 else 0.85)
                head_z = fz1 - 0.65
                self.box(node, 1, x_a, by0, fz0, x_b, by1, sill_z)
                self.box(node, 1, x_a, by0, head_z, x_b, by1, fz1)
                self.box(node, 1, x_a, by0, sill_z, x_b, wy0, head_z)
                self.box(node, 1, x_a, wy1, sill_z, x_b, by1, head_z)
                self.box(node, 3, x_a - 0.14, wy0 - 0.12, sill_z - 0.12, x_b + 0.14, wy1 + 0.12, sill_z + 0.12)
                self.box(node, 1, x_a - 0.10, wy0 - 0.08, head_z - 0.16, x_b + 0.10, wy1 + 0.08, head_z + 0.18)
                if include_glass and (wy1 - wy0) > 0.6:
                    self.box(node, 7, x_mid - 0.06, wy0 + 0.06, sill_z + 0.08, x_mid + 0.06, wy1 - 0.06, head_z - 0.06)
                    ym = 0.5 * (wy0 + wy1)
                    zm = 0.5 * (sill_z + head_z)
                    self.box(node, 5, x_mid - 0.10, ym - 0.06, sill_z + 0.06, x_mid + 0.10, ym + 0.06, head_z - 0.04)
                    self.box(node, 5, x_mid - 0.10, wy0 + 0.04, zm - 0.06, x_mid + 0.10, wy1 - 0.04, zm + 0.06)


# =============================================================================
# Construcción completa de la Fábrica Original de Can Batlló (1880–1912)
# =============================================================================

def build_can_batllo_scene(for_3d_print=False):
    """
    Construye el conjunto arquitectónico histórico completo de Can Batlló (200 x 140 m).
    Devuelve un SceneBuilder con nodos diferenciados (estructuras, cubiertas desmontables,
    puertas practicables, chimenea y maquinaria textil interior).
    """
    sb = SceneBuilder()
    base_z = -2.2 if for_3d_print else -0.4

    # -------------------------------------------------------------------------
    # 1. TERRENO, CALLES DE LOS 5 CONTINENTES, VÍA FÉRREA, CANAL Y HORTS
    # -------------------------------------------------------------------------
    N_TERR = "Terreno_y_Calles"
    # Losa base general del recinto (pavimento adoquinado / tierra)
    sb.box(N_TERR, 6, 0.0, 0.0, base_z, SITE_W, SITE_D, 0.0)

    # Franja exterior de Carrer de la Constitució (Oeste) y Gran Via (Este)
    sb.box(N_TERR, 3, 0.0, 0.0, 0.0, 4.2, SITE_D, 0.18)
    sb.box(N_TERR, 3, 195.8, 0.0, 0.0, SITE_W, SITE_D, 0.18)

    # Canal de la Infanta (1820) al Sur (Y = 3.5..8.5) — clave para el agua de calderas y tintes
    sb.box(N_TERR, 3, 4.2, 2.5, 0.0, 195.8, 3.8, 0.55)   # muro sur del canal
    sb.box(N_TERR, 3, 4.2, 8.2, 0.0, 195.8, 9.5, 0.55)   # muro norte del canal
    sb.box(N_TERR, 7, 4.2, 3.8, 0.0, 195.8, 8.2, 0.32)   # lámina de agua azul
    # Dos puentes de piedra sobre el Canal de la Infanta
    for px in (54.0, 134.0):
        sb.box(N_TERR, 3, px - 3.0, 2.2, 0.35, px + 3.0, 9.8, 0.85)
        sb.box(N_TERR, 1, px - 3.0, 2.2, 0.85, px - 2.5, 9.8, 1.65)
        sb.box(N_TERR, 1, px + 2.5, 2.2, 0.85, px + 3.0, 9.8, 1.65)

    # Horts de Can Batlló (terrenos de cultivo de Can Mangala — hoy Parc de Can Batlló!)
    sb.box(N_TERR, 8, 18.0, 10.2, 0.0, 188.0, 22.0, 0.22)
    for gx in range(24, 184, 14):
        # Caminos de tierra entre parcelas de huertos
        sb.box(N_TERR, 3, gx - 0.6, 10.2, 0.0, gx + 0.6, 22.0, 0.28)
        # Árboles frutales / cipreses estilizados a lo largo del Paseo
        tx, ty = gx + 6.0, 16.0
        sb.frustum(N_TERR, 1, tx, ty, 0.2, 2.2, 0.28, 0.20, segs=8)
        sb.frustum(N_TERR, 8, tx, ty, 2.0, 5.4, 1.65, 0.45, segs=10)

    # Aceras estrechas de piedra bordeando las Calles de los 5 Continentes (proporción real 1912!)
    # Calle de Europa (Y: 92..98 = 6 m), Calle de América (Y: 39.5..46 = 6.5 m)
    sb.box(N_TERR, 3, 35.0, 92.0, 0.0, 149.0, 92.7, 0.14)
    sb.box(N_TERR, 3, 35.0, 97.3, 0.0, 149.0, 98.0, 0.14)
    sb.box(N_TERR, 3, 35.0, 45.3, 0.0, 149.0, 46.0, 0.14)
    sb.box(N_TERR, 3, 35.0, 39.5, 0.0, 115.0, 40.2, 0.14)

    # Vía férrea interior de vagonetas (en VR se construye en alta definición en surface_materials.js;
    # en impresión 3D se integra en relieve sólido SIN salir por C/ Constitució y con pasillo interior 12'!)
    if for_3d_print:
        rail_z = 0.14
        for ry in (94.5, 95.5, 42.3, 43.3):
            sb.box(N_TERR, 5, 31.1, ry - 0.10, 0.0, 152.9, ry + 0.10, rail_z)
        for rx in (31.1, 32.1, 151.9, 152.9):
            sb.box(N_TERR, 5, rx - 0.10, 42.3, 0.0, rx + 0.10, 95.5, rail_z)
        for ry in (68.6, 69.6):
            sb.box(N_TERR, 5, 6.8, ry - 0.10, 0.0, 31.6, ry + 0.10, rail_z)
        for rx in (6.3, 7.3):
            sb.box(N_TERR, 5, rx - 0.10, 69.1, 0.0, rx + 0.10, 114.0, rail_z)

    # -------------------------------------------------------------------------
    # 2. MURO PERIMETRAL HISTÓRICO (2,45 m - ordenanza Sants 1878) Y PORTÓN
    # -------------------------------------------------------------------------
    N_MURO = "Muro_Perimetral"
    wall_h = 2.65
    # Muro Oeste (Carrer de la Constitució, X = 4.5) con abertura ajustada al ancho real de C/ África (Y = 65.8..72.4)
    sb.box(N_MURO, 1, 4.2, 10.0, 0.0, 4.9, 65.8, wall_h)
    sb.box(N_MURO, 3, 4.1, 10.0, wall_h, 5.0, 65.8, wall_h + 0.22)
    sb.box(N_MURO, 1, 4.2, 72.4, 0.0, 4.9, 136.0, wall_h)
    sb.box(N_MURO, 3, 4.1, 72.4, wall_h, 5.0, 136.0, wall_h + 0.22)
    # Pilastras del muro oeste
    for py in list(range(12, 64, 8)) + list(range(76, 136, 8)):
        sb.box(N_MURO, 1, 3.95, py - 0.45, 0.0, 5.15, py + 0.45, wall_h + 0.35)
        sb.box(N_MURO, 3, 3.85, py - 0.52, wall_h + 0.35, 5.25, py + 0.52, wall_h + 0.55)

    # Pilares monumentales de la Entrada Principal (C/ Constitució -> Calle de África)
    for py in (65.2, 73.0):
        sb.box(N_MURO, 3, 3.6, py - 0.8, 0.0, 5.6, py + 0.8, 1.3)
        sb.box(N_MURO, 1, 3.8, py - 0.68, 1.3, 5.4, py + 0.68, 5.2)
        sb.box(N_MURO, 3, 3.5, py - 0.85, 5.2, 5.7, py + 0.85, 5.75)
    # Arco / Cartel superior de hierro forjado "SOBRINOS DE JUAN BATLLÓ · 1880"
    sb.box(N_MURO, 5, 4.3, 65.2, 5.4, 4.9, 73.0, 6.2)
    sb.box(N_MURO, 4, 4.2, 66.2, 5.55, 5.0, 72.0, 6.08)

    # Hojas practicables del Portón Principal (nodos separados para animación [E] en VR)
    for name, gy0, gy1 in [("Puerta_Principal_Izq", 66.0, 69.0), ("Puerta_Principal_Der", 69.2, 72.2)]:
        sb.box(name, 5, 4.45, gy0, 0.15, 4.75, gy1, 0.55)
        sb.box(name, 5, 4.45, gy0, 3.65, 4.75, gy1, 4.05)
        sb.box(name, 5, 4.45, gy0, 1.80, 4.75, gy1, 2.05)
        # Barrotes verticales
        n_bars = 8
        for k in range(n_bars + 1):
            by = gy0 + k * (gy1 - gy0) / n_bars
            sb.box(name, 5, 4.48, by - 0.06, 0.15, 4.72, by + 0.06, 4.25)

    # Muro Norte (Y = 135.5) y Muro Este (Gran Via / Ferrocarril Magòria, X = 195.2)
    # con ÚNICA salida ferroviaria histórica abierta en el Patio Noreste (Y = 102.5..109.5)
    sb.box(N_MURO, 1, 4.2, 135.2, 0.0, 195.8, 136.0, wall_h)
    sb.box(N_MURO, 3, 4.2, 135.1, wall_h, 195.8, 136.1, wall_h + 0.22)
    for px in range(12, 194, 12):
        sb.box(N_MURO, 1, px - 0.45, 134.95, 0.0, px + 0.45, 136.25, wall_h + 0.32)

    # Tramos del Muro Este: ÚNICA salida ferroviaria histórica en el Patio Noreste (Y = 102.5..109.5,
    # plano 1912 pág. 38) conectando con el Camino de Hierro exterior (línea de la Magòria)
    for ey0, ey1 in [(10.0, 102.5), (109.5, 136.0)]:
        sb.box(N_MURO, 1, 195.0, ey0, 0.0, 195.8, ey1, wall_h)
        sb.box(N_MURO, 3, 194.9, ey0, wall_h, 195.9, ey1, wall_h + 0.22)
    for py in list(range(14, 100, 12)) + list(range(115, 134, 8)):
        sb.box(N_MURO, 1, 194.75, py - 0.45, 0.0, 196.05, py + 0.45, wall_h + 0.32)
    # Pilares monumentales de ladrillo + dintel metálico en la puerta ferroviaria Noreste
    gy0, gy1 = 102.5, 109.5
    for py in (gy0 - 0.4, gy1 + 0.4):
        sb.box(N_MURO, 3, 194.4, py - 0.85, 0.0, 196.4, py + 0.85, 1.1)
        sb.box(N_MURO, 1, 194.6, py - 0.72, 1.1, 196.2, py + 0.72, 5.4)
        sb.box(N_MURO, 3, 194.3, py - 0.90, 5.4, 196.5, py + 0.90, 5.85)
    sb.box(N_MURO, 5, 195.0, gy0 - 0.4, 5.25, 195.8, gy1 + 0.4, 5.95)

    # -------------------------------------------------------------------------
    # 3. LA GRAN NAU CENTRAL — BLOC 8 (Filatures i Teixits de 1880)
    #    X: 35..149 (114 m), Cuerpo Central Y: 55..83 (28 m, 3 plantas, 12.6 m + techo 18.6 m)
    #    Alas Norte (Y: 83..92) y Sur (Y: 46..55) de planta baja (5.2 m) — calles perimetrales estrechas reales!
    # -------------------------------------------------------------------------
    N_B8 = "Nau_Central_Bloc8_Estructura"
    N_B8_ROOF = "Nau_Central_Bloc8_Techo"

    # Solera interior de la Gran Nau Central
    sb.box(N_B8, 6, 35.0, 46.0, 0.0, 149.0, 92.0, 0.24)

    # Muros del Cuerpo Central de 3 plantas (X: 35..149, Y: 55..83, Z: 0.24..12.6)
    sb.wall_with_bays_x(N_B8, 35.0, 149.0, 55.4, 0.80, 0.24, 12.6,
                        floors=3, n_bays=17, door_bays={3, 7, 8, 13}, pilaster_dir=-1)
    sb.wall_with_bays_x(N_B8, 35.0, 149.0, 82.6, 0.80, 0.24, 12.6,
                        floors=3, n_bays=17, door_bays={3, 7, 8, 13}, pilaster_dir=+1)
    # Hastiales Oeste (X=35.4, puerta monumental a Calle de Oceanía) y Este (X=148.6, a Calle de Asia)
    sb.wall_with_bays_y(N_B8, 55.0, 83.0, 35.4, 0.85, 0.24, 12.6,
                        floors=3, n_bays=4, door_bays={1, 2}, pilaster_dir=-1)
    sb.wall_with_bays_y(N_B8, 55.0, 83.0, 148.6, 0.85, 0.24, 12.6,
                        floors=3, n_bays=4, door_bays={1, 2}, pilaster_dir=+1)

    # Frontones triangulares escalonados de ladrillo en extremos Oeste y Este (exacto foto Sant Medir)
    for gx, gdir in ((35.4, -1), (148.6, +1)):
        sb.add(N_B8, 1, gable_prism_x(gx - 0.42, gx + 0.42, 55.0, 83.0, 12.6, 16.4))
        sb.box(N_B8, 1, gx - 0.55, 66.5, 15.8, gx + 0.55, 71.5, 17.6)
        sb.box(N_B8, 3, gx - 0.65, 66.2, 17.6, gx + 0.65, 71.8, 18.0)
        sb.box(N_B8, 3, gx - 0.55, 67.8, 13.7, gx + 0.55, 70.2, 15.9)
        sb.box(N_B8, 7, gx - 0.60, 68.2, 14.0, gx + 0.60, 69.8, 15.6)

    # Alas laterales Norte (Calle de Europa, Y=92) y Sur (Calle de América, Y=46), 1 planta (Z: 0.24..5.2)
    sb.wall_with_bays_x(N_B8, 35.0, 141.0, 91.6, 0.72, 0.24, 5.2,
                        floors=1, n_bays=16, door_bays={7}, pilaster_dir=+1)
    sb.wall_with_bays_x(N_B8, 35.0, 149.0, 46.4, 0.72, 0.24, 5.2,
                        floors=1, n_bays=17, door_bays={7, 8}, pilaster_dir=-1)
    sb.wall_with_bays_y(N_B8, 46.0, 55.0, 35.4, 0.72, 0.24, 5.2, floors=1, n_bays=1, pilaster_dir=-1)
    sb.wall_with_bays_y(N_B8, 83.0, 92.0, 35.4, 0.72, 0.24, 5.2, floors=1, n_bays=1, pilaster_dir=-1)
    sb.wall_with_bays_y(N_B8, 46.0, 55.0, 148.6, 0.72, 0.24, 5.2, floors=1, n_bays=1, pilaster_dir=+1)

    # Cubiertas inclinadas de las alas laterales (integradas en estructura baja)
    sb.add(N_B8, 2, shed_wedge_y(35.0, 141.0, 82.8, 92.2, 5.15, 6.45, 5.25))
    sb.add(N_B8, 2, shed_wedge_y(35.0, 149.0, 45.8, 55.2, 5.15, 5.25, 6.45))

    # Torre de Escalera y Depósito Auxiliar (esquina NE del Bloc 8, visible en foto aérea 1930)
    sb.wall_with_bays_x(N_B8, 141.0, 149.0, 91.6, 0.75, 0.24, 15.8, floors=3, n_bays=1, pilaster_dir=+1)
    sb.wall_with_bays_y(N_B8, 83.0, 92.0, 148.6, 0.75, 0.24, 15.8, floors=3, n_bays=1, pilaster_dir=+1)
    sb.wall_with_bays_y(N_B8, 83.0, 92.0, 141.4, 0.75, 0.24, 15.8, floors=3, n_bays=1, pilaster_dir=-1)
    sb.box(N_B8, 3, 140.6, 82.8, 15.8, 149.4, 92.4, 16.4)
    sb.box(N_B8, 2, 141.2, 83.4, 16.4, 148.8, 91.8, 17.0)

    # Interior de la Gran Nau Central: doble columnata de hierro fundido + pasarelas laterales
    for cx in np.linspace(43.0, 141.0, 15):
        for cy in (63.2, 74.8):
            sb.frustum(N_B8, 5, cx, cy, 0.24, 12.2, 0.26, 0.22, segs=10)
            sb.box(N_B8, 5, cx - 0.36, cy - 0.36, 0.24, cx + 0.36, cy + 0.36, 0.65)
            sb.box(N_B8, 5, cx - 0.36, cy - 0.36, 4.15, cx + 0.36, cy + 0.36, 4.50)
            sb.box(N_B8, 5, cx - 0.36, cy - 0.36, 8.20, cx + 0.36, cy + 0.36, 8.55)
    for cy in (63.2, 74.8):
        sb.box(N_B8, 5, 36.0, cy - 0.22, 4.25, 148.0, cy + 0.22, 4.65)
        sb.box(N_B8, 5, 36.0, cy - 0.22, 8.30, 148.0, cy + 0.22, 8.70)
    sb.box(N_B8, 4, 36.2, 55.8, 4.25, 147.8, 62.6, 4.55)
    sb.box(N_B8, 4, 36.2, 75.4, 4.25, 147.8, 82.2, 4.55)
    sb.box(N_B8, 5, 36.2, 62.4, 4.55, 147.8, 62.6, 5.55)
    sb.box(N_B8, 5, 36.2, 75.4, 4.55, 147.8, 75.6, 5.55)

    if for_3d_print:
        for lx in np.linspace(45.0, 137.0, 12):
            for ly in (60.0, 66.2, 71.8, 78.0):
                sb.box(N_B8, 5, lx - 1.9, ly - 0.9, 0.24, lx + 1.9, ly + 0.9, 1.45)
                sb.box(N_B8, 4, lx - 1.6, ly - 0.55, 1.35, lx + 1.6, ly + 0.55, 1.75)
                sb.box(N_B8, 5, lx - 1.8, ly - 0.18, 1.75, lx + 1.8, ly + 0.18, 2.35)

    # Techo desmontable de la Gran Nau Central (dos aguas + gran linterna/claraboya cenital continua)
    sb.add(N_B8_ROOF, 2, pitched_roof_shell_x(35.0, 149.0, 55.0, 83.0, 12.6, 16.4, thick=0.55, overhang=0.45))
    sb.box(N_B8_ROOF, 5, 39.0, 66.8, 15.8, 145.0, 71.2, 16.4)
    sb.box(N_B8_ROOF, 7, 39.6, 67.0, 16.4, 144.4, 71.0, 17.7)
    sb.add(N_B8_ROOF, 2, pitched_roof_shell_x(39.0, 145.0, 66.8, 71.2, 17.7, 18.6, thick=0.35, overhang=0.35))
    for tx in np.linspace(43.0, 141.0, 15):
        sb.box(N_B8_ROOF, 5, tx - 0.16, 55.8, 12.35, tx + 0.16, 82.2, 12.65)
        sb.box(N_B8_ROOF, 5, tx - 0.14, 68.85, 12.65, tx + 0.14, 69.15, 16.1)

    # -------------------------------------------------------------------------
    # 4. LA XEMENEIA OCTOGONAL DE 35 M (b) Y CENTRAL DE VAPOR / CALDERAS (Calle de América)
    #    Plano 1912: la chimenea (b) sobresale en la plaza al final de Calle de América (X=140.2, Y=39.2),
    #    obligando a la vía ferroviaria a trazar una curva en S para esquivarla hacia Calle de Asia!
    # -------------------------------------------------------------------------
    N_CHIM = "Xemeneia_y_Calderas"
    N_CALD_ROOF = "Calderas_Techo"

    cx, cy = 141.5, 39.2
    # Basa y pedestal octogonal de ladrillo visto y piedra (segs=8, fiel al símbolo octogonal 'b' del plano 1912!)
    sb.frustum(N_CHIM, 3, cx, cy, 0.0, 1.3, 2.65, 2.55, segs=8)
    sb.frustum(N_CHIM, 1, cx, cy, 1.3, 5.6, 2.38, 2.20, segs=8)
    sb.frustum(N_CHIM, 3, cx, cy, 5.6, 6.25, 2.48, 2.48, segs=8)
    # Galería de humos de ladrillo conectando Calderas (X=135.5, Y=34..37.5) con la Chimenea (b)
    sb.box(N_CHIM, 1, 135.0, 34.5, 0.0, 139.8, 38.2, 2.4)
    # Fuste troncocónico de ladrillo visto hasta 35,0 m de altura!
    sb.frustum(N_CHIM, 1, cx, cy, 6.25, 33.4, 1.88, 0.96, segs=16)
    # Zunchos metálicos de refuerzo cada ~6 m
    for zr in (11.5, 17.5, 23.5, 29.0):
        t = (zr - 6.25) / (33.4 - 6.25)
        rr = 1.88 * (1.0 - t) + 0.96 * t + 0.08
        sb.frustum(N_CHIM, 5, cx, cy, zr - 0.18, zr + 0.18, rr, rr, segs=16)
    # Corona escalonada monumental en ladrillo y piedra (Z: 33.4..35.0 m)
    sb.frustum(N_CHIM, 1, cx, cy, 33.4, 34.0, 1.00, 1.32, segs=16)
    sb.frustum(N_CHIM, 3, cx, cy, 34.0, 34.55, 1.38, 1.38, segs=16)
    sb.frustum(N_CHIM, 1, cx, cy, 34.55, 35.0, 1.18, 1.12, segs=16)

    # Nave de Calderas y Máquina de Vapor (X: 117.5..135.5, Y: 24.5..37.5, Z: 0..7.6 m)
    sb.box(N_CHIM, 6, 117.5, 24.5, 0.0, 135.5, 37.5, 0.24)
    sb.wall_with_bays_x(N_CHIM, 117.5, 135.5, 37.1, 0.72, 0.24, 7.6, floors=1, n_bays=3, door_bays={1}, pilaster_dir=+1)
    sb.wall_with_bays_x(N_CHIM, 117.5, 135.5, 24.9, 0.72, 0.24, 7.6, floors=1, n_bays=3, pilaster_dir=-1)
    sb.wall_with_bays_y(N_CHIM, 24.5, 37.5, 117.9, 0.72, 0.24, 7.6, floors=1, n_bays=2, pilaster_dir=-1)
    sb.wall_with_bays_y(N_CHIM, 24.5, 37.5, 135.1, 0.72, 0.24, 7.6, floors=1, n_bays=2, pilaster_dir=+1)
    sb.add(N_CHIM, 1, gable_prism_x(117.5, 118.3, 24.5, 37.5, 7.6, 10.2))
    sb.add(N_CHIM, 1, gable_prism_x(134.7, 135.5, 24.5, 37.5, 7.6, 10.2))

    if for_3d_print:
        for by in (28.1, 32.7):
            sb.box(N_CHIM, 1, 120.5, by - 1.5, 0.24, 131.0, by + 1.5, 1.55)
            sb.box(N_CHIM, 5, 120.9, by - 1.25, 1.55, 130.5, by + 1.25, 3.65)
            sb.frustum(N_CHIM, 5, 125.7, by, 3.65, 4.75, 0.65, 0.60, segs=12)
        sb.box(N_CHIM, 3, 131.7, 27.0, 0.24, 134.3, 35.0, 1.1)
        sb.box(N_CHIM, 5, 132.3, 28.5, 1.1, 133.7, 33.5, 4.4)

    # Techo desmontable de la Sala de Calderas
    sb.add(N_CALD_ROOF, 2, pitched_roof_shell_x(117.5, 135.5, 24.5, 37.5, 7.6, 10.2, thick=0.45, overhang=0.4))
    sb.box(N_CALD_ROOF, 5, 120.5, 30.1, 10.0, 132.5, 31.9, 11.1)

    # -------------------------------------------------------------------------
    # 5. GRAN NAU DE GRAN VIA — BLOC 7 / EMAV (#55 plano 1912)
    #    X: 155.8..190.2 (34.4 m = 2 naves gemelas de 17.2 m), Y: 36..102 (66 m) — Calle de Asia estrecha (6.8 m)!
    # -------------------------------------------------------------------------
    N_GV = "Nau_GranVia_Estampats_Estructura"
    N_GV_ROOF = "Nau_GranVia_Estampats_Techo"

    sb.box(N_GV, 6, 155.8, 36.0, 0.0, 190.2, 102.0, 0.24)
    sb.wall_with_bays_y(N_GV, 36.0, 102.0, 156.2, 0.78, 0.24, 9.0,
                        floors=2, n_bays=10, door_bays={4, 5}, pilaster_dir=-1)
    sb.wall_with_bays_y(N_GV, 36.0, 102.0, 189.8, 0.78, 0.24, 9.0,
                        floors=2, n_bays=10, pilaster_dir=+1)
    sb.wall_with_bays_x(N_GV, 155.8, 190.2, 36.4, 0.78, 0.24, 9.0, floors=2, n_bays=6, pilaster_dir=-1)
    sb.wall_with_bays_x(N_GV, 155.8, 190.2, 101.6, 0.78, 0.24, 9.0, floors=2, n_bays=6, pilaster_dir=+1)
    for gy in (36.4, 101.6):
        sb.add(N_GV, 1, gable_prism_y(155.8, 173.0, gy - 0.39, gy + 0.39, 9.0, 12.6))
        sb.add(N_GV, 1, gable_prism_y(173.0, 190.2, gy - 0.39, gy + 0.39, 9.0, 12.6))
        for ox in (164.4, 181.6):
            sb.box(N_GV, 3, ox - 1.1, gy - 0.5, 10.1, ox + 1.1, gy + 0.5, 11.9)
            sb.box(N_GV, 7, ox - 0.8, gy - 0.55, 10.4, ox + 0.8, gy + 0.55, 11.6)
    # Retícula modular de 3 hileras de columnas de fundición (plano 1912 #55 y planta baja actual EMAV)
    # Espaciadas en Y = 45, 55, 65, 75, 85, 95 (GL z = +25, +15, +5, -5, -15, -25) para enmarcar cada prensa!
    for cy_col in (45.0, 55.0, 65.0, 75.0, 85.0, 95.0):
        sb.frustum(N_GV, 5, 173.0, cy_col, 0.24, 8.9, 0.26, 0.22, segs=10)
        for cx_lat in (164.4, 181.6):
            sb.frustum(N_GV, 5, cx_lat, cy_col, 0.24, 4.65, 0.22, 0.19, segs=10)
    if for_3d_print:
        for my in np.linspace(44.0, 92.0, 7):
            for mx in (164.5, 181.5):
                sb.box(N_GV, 5, mx - 3.2, my - 1.3, 0.24, mx + 3.2, my + 1.3, 1.35)
                sb.box(N_GV, 4, mx - 2.8, my - 0.9, 1.35, mx + 2.8, my + 0.9, 1.85)

    # Cubierta gemela desmontable de la Nau de Gran Via (#55 plano 1912 · sin la torre posterior a 1930 de la actual EMAV)
    sb.add(N_GV_ROOF, 2, pitched_roof_shell_y(155.8, 173.0, 36.0, 102.0, 9.0, 12.6, thick=0.45, overhang=0.4))
    sb.add(N_GV_ROOF, 2, pitched_roof_shell_y(173.0, 190.2, 36.0, 102.0, 9.0, 12.6, thick=0.45, overhang=0.4))
    # Cerchas estructurales base en cubierta para impresión 3D (en VR se enriquecen con encavallades Polonceau y voltes catalanes)
    for ty_tr in (45.0, 55.0, 65.0, 75.0, 85.0, 95.0):
        for x0_tr, x1_tr in ((156.4, 172.8), (173.2, 189.6)):
            xm_tr = 0.5 * (x0_tr + x1_tr)
            sb.box(N_GV_ROOF, 5, x0_tr, ty_tr - 0.14, 8.85, x1_tr, ty_tr + 0.14, 9.10)
            sb.box(N_GV_ROOF, 5, xm_tr - 0.12, ty_tr - 0.12, 9.10, xm_tr + 0.12, ty_tr + 0.12, 12.35)

    # -------------------------------------------------------------------------
    # 6. BLOC 2 (Nau Nord #8–11 · 1902) Y BLOC 4 (Sheds Dents de Serra #63)
    #    Al norte de la Calle de Europa — con el Huerto / Patio (11''') abierto entre ambos!
    # -------------------------------------------------------------------------
    N_B11 = "Bloc11_Nave_Comunitaria_Estructura"
    N_B11_ROOF = "Bloc11_Nave_Comunitaria_Techo"

    # Bloc 2 (#8–11): X: 35..84 (49 m), Y: 98..118 (20 m) — Calle de Europa estrecha (6,0 m)!
    sb.box(N_B11, 6, 35.0, 98.0, 0.0, 84.0, 118.0, 0.24)
    sb.wall_with_bays_x(N_B11, 35.0, 84.0, 98.4, 0.75, 0.24, 8.6,
                        floors=2, n_bays=8, door_bays={3, 4}, pilaster_dir=-1)
    sb.wall_with_bays_x(N_B11, 35.0, 84.0, 117.6, 0.75, 0.24, 8.6, floors=2, n_bays=8, pilaster_dir=+1)
    sb.wall_with_bays_y(N_B11, 98.0, 118.0, 35.4, 0.75, 0.24, 8.6, floors=2, n_bays=3, pilaster_dir=-1)
    sb.wall_with_bays_y(N_B11, 98.0, 118.0, 83.6, 0.75, 0.24, 8.6, floors=2, n_bays=3, door_bays={1}, pilaster_dir=+1)
    sb.add(N_B11, 1, gable_prism_x(35.0, 35.8, 98.0, 118.0, 8.6, 12.0))
    sb.add(N_B11, 1, gable_prism_x(83.2, 84.0, 98.0, 118.0, 8.6, 12.0))
    for cx_b11 in np.linspace(42.0, 77.0, 6):
        sb.frustum(N_B11, 5, cx_b11, 108.0, 0.24, 8.5, 0.24, 0.20, segs=10)
    sb.add(N_B11_ROOF, 2, pitched_roof_shell_x(35.0, 84.0, 98.0, 118.0, 8.6, 12.0, thick=0.45, overhang=0.4))

    # Bloc 4 — Naves en Dientes de Sierra (Sawtooth Weaving Sheds, X: 94..149, Y: 98..125.5)
    N_B4 = "Bloc4_Naves_Sheds_Estructura"
    N_B4_ROOF = "Bloc4_Naves_Sheds_Techo"

    sb.box(N_B4, 6, 94.0, 98.0, 0.0, 149.0, 125.5, 0.24)
    sb.wall_with_bays_x(N_B4, 94.0, 149.0, 98.4, 0.70, 0.24, 5.4,
                        floors=1, n_bays=8, door_bays={3, 4}, pilaster_dir=-1)
    sb.wall_with_bays_x(N_B4, 94.0, 149.0, 125.1, 0.70, 0.24, 5.4, floors=1, n_bays=8, pilaster_dir=+1)
    sb.wall_with_bays_y(N_B4, 98.0, 125.5, 94.4, 0.70, 0.24, 5.4, floors=1, n_bays=4, pilaster_dir=-1)
    sb.wall_with_bays_y(N_B4, 98.0, 125.5, 148.6, 0.70, 0.24, 5.4, floors=1, n_bays=4, pilaster_dir=+1)
    n_sheds = 6
    shed_w = (149.0 - 94.0) / n_sheds
    for s in range(n_sheds):
        sx0 = 94.0 + s * shed_w
        sx1 = sx0 + shed_w
        if s > 0:
            for cy_s in (105.0, 112.0, 119.0):
                sb.frustum(N_B4, 5, sx0, cy_s, 0.24, 5.4, 0.20, 0.18, segs=8)
        sb.add(N_B4_ROOF, 1, sawtooth_wedge_x(sx0, sx1, 98.0, 98.7, 5.4, True, 8.2))
        sb.add(N_B4_ROOF, 1, sawtooth_wedge_x(sx0, sx1, 124.8, 125.5, 5.4, True, 8.2))
        sb.add(N_B4_ROOF, 2, sawtooth_wedge_x(sx0, sx1 - 0.35, 98.3, 125.2, 5.4, True, 8.2))
        sb.box(N_B4_ROOF, 7, sx1 - 0.38, 98.8, 5.5, sx1 - 0.04, 124.7, 8.05)
        sb.box(N_B4_ROOF, 5, sx1 - 0.42, 98.6, 8.0, sx1 + 0.04, 124.9, 8.28)
        if for_3d_print:
            for ly in (105.0, 112.0, 119.0):
                sb.box(N_B4, 5, sx0 + 2.2, ly - 1.3, 0.24, sx1 - 2.2, ly + 1.3, 1.35)
                sb.box(N_B4, 4, sx0 + 2.6, ly - 0.9, 1.35, sx1 - 2.6, ly + 0.9, 1.72)

    # -------------------------------------------------------------------------
    # 7. NAVES SUR — BLOC 9 (Blanqueo, Tintes #22–31, entre Bloc 8 y Parc/Horts!)
    # -------------------------------------------------------------------------
    N_SUR = "Naves_Sur_Blanqueo_Estructura"
    N_SUR_ROOF = "Naves_Sur_Blanqueo_Techo"

    # Cuerpo principal de Blanqueo y Tintes (#22–30) frente a Calle de América estrecha (Y: 27.5..39.5 = 12 m)
    sb.box(N_SUR, 6, 35.0, 23.0, 0.0, 115.0, 39.5, 0.24)
    sb.wall_with_bays_x(N_SUR, 35.0, 115.0, 39.1, 0.70, 0.24, 6.4,
                        floors=1, n_bays=12, door_bays={4, 5}, pilaster_dir=+1)
    sb.wall_with_bays_x(N_SUR, 35.0, 115.0, 27.9, 0.70, 0.24, 6.4, floors=1, n_bays=12, pilaster_dir=-1)
    sb.wall_with_bays_y(N_SUR, 27.5, 39.5, 35.4, 0.70, 0.24, 6.4, floors=1, n_bays=2, pilaster_dir=-1)
    sb.wall_with_bays_y(N_SUR, 27.5, 39.5, 114.6, 0.70, 0.24, 6.4, floors=1, n_bays=2, pilaster_dir=+1)
    sb.add(N_SUR, 1, gable_prism_x(35.0, 35.8, 27.5, 39.5, 6.4, 9.0))
    sb.add(N_SUR, 1, gable_prism_x(114.2, 115.0, 27.5, 39.5, 6.4, 9.0))
    # Segundo cuerpo lateral adosado hacia el Paseo / Horts (#23–31: X: 35..115, Y: 23.0..27.5)
    sb.wall_with_bays_x(N_SUR, 35.0, 115.0, 23.3, 0.62, 0.24, 4.6, floors=1, n_bays=12, pilaster_dir=-1)
    sb.wall_with_bays_y(N_SUR, 23.0, 27.5, 35.3, 0.62, 0.24, 4.6, floors=1, n_bays=1, pilaster_dir=-1)
    sb.wall_with_bays_y(N_SUR, 23.0, 27.5, 114.7, 0.62, 0.24, 4.6, floors=1, n_bays=1, pilaster_dir=+1)
    sb.add(N_SUR, 2, shed_wedge_y(35.0, 115.0, 22.8, 27.5, 4.55, 4.65, 5.85))
    # Pilas de blanqueo y tinas de tinte con agua azul en el interior
    for bx in np.linspace(43.0, 107.0, 8):
        sb.box(N_SUR, 3, bx - 2.6, 30.2, 0.24, bx + 2.6, 36.6, 1.35)
        sb.box(N_SUR, 7, bx - 2.2, 30.6, 1.15, bx + 2.2, 36.2, 1.48)
    sb.add(N_SUR_ROOF, 2, pitched_roof_shell_x(35.0, 115.0, 27.5, 39.5, 6.4, 9.0, thick=0.42, overhang=0.38))

    # Naves anexas Sureste (#54 / k / #55 del plano 1912) adosadas directamente al testero Sur de la Nave de Gran Via (#55)!
    sb.box(N_SUR, 6, 152.0, 27.5, 0.0, 190.0, 36.0, 0.24)
    sb.wall_with_bays_x(N_SUR, 152.0, 190.0, 35.6, 0.64, 0.24, 5.2, floors=1, n_bays=6, door_bays={2}, pilaster_dir=+1)
    sb.wall_with_bays_x(N_SUR, 152.0, 190.0, 27.8, 0.64, 0.24, 5.2, floors=1, n_bays=6, pilaster_dir=-1)
    sb.wall_with_bays_y(N_SUR, 27.5, 36.0, 152.3, 0.64, 0.24, 5.2, floors=1, n_bays=1, pilaster_dir=-1)
    sb.wall_with_bays_y(N_SUR, 27.5, 36.0, 189.7, 0.64, 0.24, 5.2, floors=1, n_bays=1, pilaster_dir=+1)
    sb.add(N_SUR, 1, gable_prism_x(152.0, 152.7, 27.5, 36.0, 5.2, 7.2))
    sb.add(N_SUR, 1, gable_prism_x(189.3, 190.0, 27.5, 36.0, 5.2, 7.2))
    sb.add(N_SUR_ROOF, 2, pitched_roof_shell_x(152.0, 190.0, 27.5, 36.0, 5.2, 7.2, thick=0.38, overhang=0.35))

    # Subestación Eléctrica de Ladrillo (X: 156..167, Y: 110..121) y Torre del Depósito de Agua (X=178, Y=116.5)
    sb.box(N_SUR, 6, 155.0, 109.0, 0.0, 186.0, 123.0, 0.22)
    sb.wall_with_bays_x(N_SUR, 156.0, 167.0, 110.4, 0.65, 0.22, 9.6, floors=2, n_bays=2, pilaster_dir=-1)
    sb.wall_with_bays_x(N_SUR, 156.0, 167.0, 120.6, 0.65, 0.22, 9.6, floors=2, n_bays=2, pilaster_dir=+1)
    sb.wall_with_bays_y(N_SUR, 110.0, 121.0, 156.4, 0.65, 0.22, 9.6, floors=2, n_bays=2, pilaster_dir=-1)
    sb.wall_with_bays_y(N_SUR, 110.0, 121.0, 166.6, 0.65, 0.22, 9.6, floors=2, n_bays=2, pilaster_dir=+1)
    sb.box(N_SUR, 2, 156.2, 110.2, 9.6, 166.8, 120.8, 10.1)

    # Torre cilíndrica del Depósito de Agua sobre 6 pilares de hormigón/piedra
    wtx, wty = 178.0, 116.5
    sb.frustum(N_SUR, 3, wtx, wty, 0.22, 0.85, 5.2, 5.0, segs=12)
    for k in range(6):
        ang = k * math.pi / 3.0
        px = wtx + 3.6 * math.cos(ang)
        py = wty + 3.6 * math.sin(ang)
        sb.box(N_SUR, 3, px - 0.48, py - 0.48, 0.85, px + 0.48, py + 0.48, 8.6)
        ang2 = (k + 1) * math.pi / 3.0
        px2 = wtx + 3.6 * math.cos(ang2)
        py2 = wty + 3.6 * math.sin(ang2)
        sb.box(N_SUR, 3, min(px, px2) - 0.22, min(py, py2) - 0.22, 4.4, max(px, px2) + 0.22, max(py, py2) + 0.22, 4.95)
    sb.frustum(N_SUR, 5, wtx, wty, 0.85, 8.6, 0.55, 0.55, segs=10)
    sb.frustum(N_SUR, 3, wtx, wty, 8.6, 14.0, 4.55, 4.65, segs=18)
    sb.frustum(N_SUR, 2, wtx, wty, 14.0, 15.2, 4.85, 0.65, segs=18)

    # -------------------------------------------------------------------------
    # 8. FRENTE C/ CONSTITUCIÓ, ESQUINA CONSTITUCIÓ/PARCERISA (#15–21) Y
    #    NAVES LATERALES DE C/ MOSSÈN AMADEU OLLER (#1–7, BLOC 12, #56–62)
    # -------------------------------------------------------------------------
    N_PORT = "Porteria_y_Almacen_Oeste_Estructura"
    N_PORT_ROOF = "Porteria_y_Almacen_Oeste_Techo"

    # Portería y Edificio de Dirección (Sur de Calle de África estrecha, #15–17: X: 7..28.2, Y: 44..66.2)
    sb.box(N_PORT, 6, 7.0, 44.0, 0.0, 28.2, 66.2, 0.24)
    sb.wall_with_bays_x(N_PORT, 7.0, 28.2, 65.8, 0.72, 0.24, 8.6, floors=2, n_bays=3, door_bays={1}, pilaster_dir=+1)
    sb.wall_with_bays_x(N_PORT, 7.0, 28.2, 44.4, 0.72, 0.24, 8.6, floors=2, n_bays=3, pilaster_dir=-1)
    sb.wall_with_bays_y(N_PORT, 44.0, 66.2, 7.4, 0.72, 0.24, 8.6, floors=2, n_bays=3, pilaster_dir=-1)
    sb.wall_with_bays_y(N_PORT, 44.0, 66.2, 27.8, 0.72, 0.24, 8.6, floors=2, n_bays=3, pilaster_dir=+1)
    sb.add(N_PORT, 1, gable_prism_y(7.0, 28.2, 44.0, 44.8, 8.6, 11.6))
    sb.add(N_PORT, 1, gable_prism_y(7.0, 28.2, 65.4, 66.2, 8.6, 11.6))
    sb.add(N_PORT_ROOF, 2, pitched_roof_shell_y(7.0, 28.2, 44.0, 66.2, 8.6, 11.6, thick=0.42, overhang=0.4))

    # ESQUINA C/ CONSTITUCIÓ × C/ PARCERISA (Naves #18–21 del plano 1912)
    sb.box(N_PORT, 6, 7.0, 23.5, 0.0, 35.0, 42.5, 0.24)
    sb.wall_with_bays_x(N_PORT, 7.0, 28.2, 42.1, 0.70, 0.24, 8.2, floors=2, n_bays=3, door_bays={1}, pilaster_dir=+1)
    sb.wall_with_bays_x(N_PORT, 7.0, 28.2, 23.9, 0.70, 0.24, 8.2, floors=2, n_bays=3, pilaster_dir=-1)
    sb.wall_with_bays_y(N_PORT, 23.5, 42.5, 7.4, 0.70, 0.24, 8.2, floors=2, n_bays=3, pilaster_dir=-1)
    sb.wall_with_bays_y(N_PORT, 23.5, 42.5, 27.8, 0.70, 0.24, 8.2, floors=2, n_bays=3, pilaster_dir=+1)
    sb.add(N_PORT, 1, gable_prism_y(7.0, 28.2, 23.5, 24.3, 8.2, 11.0))
    sb.add(N_PORT, 1, gable_prism_y(7.0, 28.2, 41.7, 42.5, 8.2, 11.0))
    sb.add(N_PORT_ROOF, 2, pitched_roof_shell_y(7.0, 28.2, 23.5, 42.5, 8.2, 11.0, thick=0.42, overhang=0.38))
    # Pabellón de enlace en esquina hacia las naves de Parcerisa (X: 28.2..35.0, Y: 23.5..38.0, 1 planta)
    sb.wall_with_bays_x(N_PORT, 28.2, 35.0, 37.6, 0.65, 0.24, 5.4, floors=1, n_bays=2, pilaster_dir=+1)
    sb.wall_with_bays_x(N_PORT, 28.2, 35.0, 23.9, 0.65, 0.24, 5.4, floors=1, n_bays=2, pilaster_dir=-1)
    sb.wall_with_bays_y(N_PORT, 23.5, 38.0, 34.6, 0.65, 0.24, 5.4, floors=1, n_bays=2, pilaster_dir=+1)
    sb.add(N_PORT, 1, gable_prism_x(34.3, 35.0, 23.5, 38.0, 5.4, 7.6))
    sb.add(N_PORT_ROOF, 2, pitched_roof_shell_x(28.2, 35.0, 23.5, 38.0, 5.4, 7.6, thick=0.38, overhang=0.35))
    # Pabellón esquina extrema junto al Canal de la Infanta (#11 sur del plano 1912: X: 7..16.5, Y: 14.5..22.5)
    sb.box(N_PORT, 6, 7.0, 14.5, 0.0, 16.5, 22.5, 0.24)
    sb.wall_with_bays_x(N_PORT, 7.0, 16.5, 22.2, 0.60, 0.24, 4.8, floors=1, n_bays=2, pilaster_dir=+1)
    sb.wall_with_bays_x(N_PORT, 7.0, 16.5, 14.8, 0.60, 0.24, 4.8, floors=1, n_bays=2, pilaster_dir=-1)
    sb.wall_with_bays_y(N_PORT, 14.5, 22.5, 7.3, 0.60, 0.24, 4.8, floors=1, n_bays=1, pilaster_dir=-1)
    sb.wall_with_bays_y(N_PORT, 14.5, 22.5, 16.2, 0.60, 0.24, 4.8, floors=1, n_bays=1, pilaster_dir=+1)
    sb.add(N_PORT, 1, gable_prism_x(7.0, 7.6, 14.5, 22.5, 4.8, 6.6))
    sb.add(N_PORT, 1, gable_prism_x(15.9, 16.5, 14.5, 22.5, 4.8, 6.6))
    sb.add(N_PORT_ROOF, 2, pitched_roof_shell_x(7.0, 16.5, 14.5, 22.5, 4.8, 6.6, thick=0.36, overhang=0.3))

    # BLOC 11 REAL — Almacén de Algodón y Espai Comunitari (#62: X: 9.0..28.2, Y: 72.0..118.0, 2 plantas)
    # Deja el pasillo ferroviario interior '12'' (X: 4.6..9.0 = 4,4 m) y C/ África estrecha (Y: 66.2..72.0 = 5,8 m)!
    sb.box(N_PORT, 6, 9.0, 72.0, 0.0, 28.2, 118.0, 0.24)
    sb.wall_with_bays_x(N_PORT, 9.0, 28.2, 72.4, 0.72, 0.24, 8.6, floors=2, n_bays=3, door_bays={1}, pilaster_dir=-1)
    sb.wall_with_bays_x(N_PORT, 9.0, 28.2, 117.6, 0.72, 0.24, 8.6, floors=2, n_bays=3, pilaster_dir=+1)
    sb.wall_with_bays_y(N_PORT, 72.0, 118.0, 9.4, 0.72, 0.24, 8.6, floors=2, n_bays=6, door_bays={1, 4}, pilaster_dir=-1)
    sb.wall_with_bays_y(N_PORT, 72.0, 118.0, 27.8, 0.72, 0.24, 8.6, floors=2, n_bays=6, door_bays={2}, pilaster_dir=+1)
    sb.add(N_PORT, 1, gable_prism_y(9.0, 28.2, 72.0, 72.8, 8.6, 11.6))
    sb.add(N_PORT, 1, gable_prism_y(9.0, 28.2, 117.2, 118.0, 8.6, 11.6))
    sb.add(N_PORT_ROOF, 2, pitched_roof_shell_y(9.0, 28.2, 72.0, 118.0, 8.6, 11.6, thick=0.42, overhang=0.4))
    # Pequeña caseta / muelle interior #12'' al final del pasillo ferroviario 12' (esquina NO de #62)
    sb.box(N_PORT, 1, 5.0, 114.8, 0.0, 8.6, 117.6, 3.6)
    sb.box(N_PORT, 2, 4.9, 114.6, 3.6, 8.8, 117.8, 4.0)

    # NAVES LATERALES DE C/ MOSSÈN AMADEU OLLER Y CALLE DE LA VIRGEN DEL ROSARIO (Plano 1912: #1–7, #62, #56–60)
    # Divididas interiormente en pequeñas naves/talleres con paredes medianeras de ladrillo (exacto al plano 1912!)
    N_AMADEU = "Naves_Amadeu_Oller_Bloc12_Estructura"
    N_AMADEU_ROOF = "Naves_Amadeu_Oller_Bloc12_Techo"

    def add_partition_y(node, px, y0, y1, z0, z1, thick=0.38, door_y=None, door_w=1.8, door_h=2.7):
        ht = thick * 0.5
        if door_y is None:
            sb.box(node, 1, px - ht, y0, z0, px + ht, y1, z1)
        else:
            dy0, dy1 = door_y - door_w * 0.5, door_y + door_w * 0.5
            if dy0 > y0 + 0.1:
                sb.box(node, 1, px - ht, y0, z0, px + ht, dy0, z1)
            if dy1 < y1 - 0.1:
                sb.box(node, 1, px - ht, dy1, z0, px + ht, y1, z1)
            sb.box(node, 1, px - ht, dy0, z0 + door_h, px + ht, dy1, z1)
            sb.box(node, 3, px - ht - 0.04, dy0 - 0.12, z0 + door_h, px + ht + 0.04, dy1 + 0.12, z0 + door_h + 0.24)

    # 1) Esquina Constitució × Mossèn Amadeu Oller (#1–6: X: 7..35, Y: 124..134.5, 5 estancias compartimentadas)
    sb.box(N_AMADEU, 6, 7.0, 124.0, 0.0, 35.0, 134.5, 0.24)
    sb.wall_with_bays_x(N_AMADEU, 7.0, 35.0, 124.4, 0.65, 0.24, 7.6, floors=2, n_bays=5, door_bays={0, 2, 4}, pilaster_dir=-1)
    sb.wall_with_bays_x(N_AMADEU, 7.0, 35.0, 134.1, 0.65, 0.24, 7.6, floors=2, n_bays=5, pilaster_dir=+1)
    sb.wall_with_bays_y(N_AMADEU, 124.0, 134.5, 7.4, 0.65, 0.24, 7.6, floors=2, n_bays=2, pilaster_dir=-1)
    sb.wall_with_bays_y(N_AMADEU, 124.0, 134.5, 34.6, 0.65, 0.24, 7.6, floors=2, n_bays=2, pilaster_dir=+1)
    for px in (12.6, 18.2, 23.8, 29.4):
        add_partition_y(N_AMADEU, px, 124.7, 133.8, 0.24, 7.55, thick=0.40, door_y=128.8)
    sb.box(N_AMADEU, 1, 7.7, 128.6, 0.24, 18.0, 129.0, 4.2)  # tabique interior #2/#2'/#3
    sb.add(N_AMADEU, 1, gable_prism_x(7.0, 7.7, 124.0, 134.5, 7.6, 10.0))
    sb.add(N_AMADEU, 1, gable_prism_x(34.3, 35.0, 124.0, 134.5, 7.6, 10.0))
    sb.add(N_AMADEU_ROOF, 2, pitched_roof_shell_x(7.0, 35.0, 124.0, 134.5, 7.6, 10.0, thick=0.40, overhang=0.35))

    # 2) Naves paralelas a C/ Mossèn Amadeu Oller (#7, #7': X: 38..90, Y: 125.5..134.5, 5 talleres compartimentados)
    sb.box(N_AMADEU, 6, 38.0, 125.5, 0.0, 90.0, 134.5, 0.24)
    sb.wall_with_bays_x(N_AMADEU, 38.0, 90.0, 125.9, 0.65, 0.24, 6.2, floors=1, n_bays=8, door_bays={1, 3, 5, 7}, pilaster_dir=-1)
    sb.wall_with_bays_x(N_AMADEU, 38.0, 90.0, 134.1, 0.65, 0.24, 6.2, floors=1, n_bays=8, pilaster_dir=+1)
    sb.wall_with_bays_y(N_AMADEU, 125.5, 134.5, 38.4, 0.65, 0.24, 6.2, floors=1, n_bays=1, pilaster_dir=-1)
    sb.wall_with_bays_y(N_AMADEU, 125.5, 134.5, 89.6, 0.65, 0.24, 6.2, floors=1, n_bays=1, pilaster_dir=+1)
    for px in (48.0, 58.5, 69.0, 79.5):
        add_partition_y(N_AMADEU, px, 126.2, 133.8, 0.24, 6.15, thick=0.40, door_y=129.6)
    sb.add(N_AMADEU, 1, gable_prism_x(38.0, 38.7, 125.5, 134.5, 6.2, 8.6))
    sb.add(N_AMADEU, 1, gable_prism_x(89.3, 90.0, 125.5, 134.5, 6.2, 8.6))
    sb.add(N_AMADEU_ROOF, 2, pitched_roof_shell_x(38.0, 90.0, 125.5, 134.5, 6.2, 8.6, thick=0.40, overhang=0.35))

    # 3) Nave lateral norte #62 detrás de los Sheds (X: 94..148, Y: 128..134.5, 6 celdas de almacén)
    sb.box(N_AMADEU, 6, 94.0, 128.0, 0.0, 148.0, 134.5, 0.24)
    sb.wall_with_bays_x(N_AMADEU, 94.0, 148.0, 128.3, 0.60, 0.24, 5.2, floors=1, n_bays=8, door_bays={1, 4, 6}, pilaster_dir=-1)
    sb.wall_with_bays_x(N_AMADEU, 94.0, 148.0, 134.2, 0.60, 0.24, 5.2, floors=1, n_bays=8, pilaster_dir=+1)
    sb.wall_with_bays_y(N_AMADEU, 128.0, 134.5, 94.3, 0.60, 0.24, 5.2, floors=1, n_bays=1, pilaster_dir=-1)
    sb.wall_with_bays_y(N_AMADEU, 128.0, 134.5, 147.7, 0.60, 0.24, 5.2, floors=1, n_bays=1, pilaster_dir=+1)
    for px in (103.0, 112.0, 121.0, 130.0, 139.0):
        add_partition_y(N_AMADEU, px, 128.6, 133.9, 0.24, 5.15, thick=0.36, door_y=131.0)
    sb.add(N_AMADEU, 1, gable_prism_x(94.0, 94.6, 128.0, 134.5, 5.2, 7.0))
    sb.add(N_AMADEU, 1, gable_prism_x(147.4, 148.0, 128.0, 134.5, 5.2, 7.0))
    sb.add(N_AMADEU_ROOF, 2, pitched_roof_shell_x(94.0, 148.0, 128.0, 134.5, 5.2, 7.0, thick=0.36, overhang=0.32))

    # 4) Cuartel de naves #56–60 en esquina Mossèn Amadeu Oller × Gran Via (X: 152..192, Y: 124.5..134.5, 5 naves #56..#60)
    sb.box(N_AMADEU, 6, 152.0, 124.5, 0.0, 192.0, 134.5, 0.24)
    sb.wall_with_bays_x(N_AMADEU, 152.0, 192.0, 124.9, 0.64, 0.24, 6.4, floors=1, n_bays=6, door_bays={0, 2, 4}, pilaster_dir=-1)
    sb.wall_with_bays_x(N_AMADEU, 152.0, 192.0, 134.1, 0.64, 0.24, 6.4, floors=1, n_bays=6, pilaster_dir=+1)
    sb.wall_with_bays_y(N_AMADEU, 124.5, 134.5, 152.4, 0.64, 0.24, 6.4, floors=1, n_bays=2, pilaster_dir=-1)
    sb.wall_with_bays_y(N_AMADEU, 124.5, 134.5, 191.6, 0.64, 0.24, 6.4, floors=1, n_bays=2, pilaster_dir=+1)
    for px in (160.0, 168.0, 176.0, 184.0):
        add_partition_y(N_AMADEU, px, 125.2, 133.8, 0.24, 6.35, thick=0.40, door_y=129.0)
    sb.add(N_AMADEU, 1, gable_prism_x(152.0, 152.7, 124.5, 134.5, 6.4, 8.8))
    sb.add(N_AMADEU, 1, gable_prism_x(191.3, 192.0, 124.5, 134.5, 6.4, 8.8))
    sb.add(N_AMADEU_ROOF, 2, pitched_roof_shell_x(152.0, 192.0, 124.5, 134.5, 6.4, 8.8, thick=0.40, overhang=0.35))

    # Paredes interiores también en la esquina SO (#18–21: #18, #19, #20', #20)
    sb.box(N_PORT, 1, 18.2, 24.2, 0.24, 18.6, 41.8, 7.8)
    sb.box(N_PORT, 1, 7.7, 30.2, 0.24, 27.5, 30.6, 7.8)
    sb.box(N_PORT, 1, 18.6, 36.0, 0.24, 27.5, 36.4, 7.8)

    # Pasarela cubierta elevada de hierro y ladrillo cruzando Calle de Oceanía estrecha (X: 28.0..35.2, Y: 57..60)
    sb.box(N_PORT, 5, 28.0, 57.2, 4.8, 35.2, 60.2, 5.25)
    sb.box(N_PORT, 1, 28.0, 57.2, 5.25, 35.2, 57.55, 6.2)
    sb.box(N_PORT, 1, 28.0, 59.85, 5.25, 35.2, 60.2, 6.2)
    sb.box(N_PORT, 7, 28.4, 57.3, 6.2, 34.8, 60.1, 7.3)
    sb.box(N_PORT, 2, 27.8, 57.0, 7.3, 35.4, 60.4, 7.75)

    # Dos pasarelas cubiertas elevadas (#65 del plano 1912) cruzando Calle de Asia estrecha (X: 148.8..156.0)!
    for py_br in (56.5, 76.0):
        sb.box(N_PORT, 5, 148.8, py_br - 1.35, 4.9, 156.0, py_br + 1.35, 5.3)
        sb.box(N_PORT, 1, 148.8, py_br - 1.35, 5.3, 156.0, py_br - 1.05, 6.15)
        sb.box(N_PORT, 1, 148.8, py_br + 1.05, 5.3, 156.0, py_br + 1.35, 6.15)
        sb.box(N_PORT, 7, 149.2, py_br - 1.25, 6.15, 155.6, py_br + 1.25, 7.2)
        sb.box(N_PORT, 2, 148.6, py_br - 1.50, 7.2, 156.2, py_br + 1.50, 7.6)

    return sb


# =============================================================================
# Conversión CAD (Z-up) -> GLB 2.0 (Y-up centrado en 0,0,0) y escritura binaria
# =============================================================================

def cad_to_glb_coords(tris):
    """(X, Y, Z) [0..200, 0..140, Z-up] -> (X-100, Z, -(Y-70)) [Y-up, det=+1, conserva winding]."""
    out = np.empty_like(tris, dtype=np.float32)
    out[:, :, 0] = (tris[:, :, 0] - CENTER_X).astype(np.float32)
    out[:, :, 1] = tris[:, :, 2].astype(np.float32)
    out[:, :, 2] = -(tris[:, :, 1] - CENTER_Y).astype(np.float32)
    return out


def compute_face_normals(tris):
    e1 = tris[:, 1] - tris[:, 0]
    e2 = tris[:, 2] - tris[:, 0]
    cr = np.cross(e1, e2)
    lens = np.linalg.norm(cr, axis=1)
    valid = lens > 1e-7
    tris = tris[valid]
    nrm = cr[valid] / lens[valid, None]
    return tris.astype(np.float32), nrm.astype(np.float32)


def compute_box_uvs(tris_gl, nrms_gl):
    """Proyección UV triplanar en metros reales (1 unidad UV = 1 metro) según normal dominante."""
    an = np.abs(nrms_gl)
    dom = np.argmax(an, axis=1)  # 0=X, 1=Y(up), 2=Z
    # Expandir por vértice (N, 3, 3) -> (N*3, 3)
    pts = tris_gl.reshape(-1, 3)
    dom_v = np.repeat(dom, 3)
    uv = np.empty((len(pts), 2), dtype=np.float32)
    m_x = dom_v == 0
    m_y = dom_v == 1
    m_z = dom_v == 2
    # Paredes normales a X -> proyectar (Z, Y)
    uv[m_x, 0] = pts[m_x, 2]
    uv[m_x, 1] = pts[m_x, 1]
    # Suelos / techos normales a Y -> proyectar (X, Z)
    uv[m_y, 0] = pts[m_y, 0]
    uv[m_y, 1] = pts[m_y, 2]
    # Paredes normales a Z -> proyectar (X, Y)
    uv[m_z, 0] = pts[m_z, 0]
    uv[m_z, 1] = pts[m_z, 1]
    return uv


def export_glb(sb, out_path):
    """Exporta la escena completa a un archivo binario glTF 2.0 (.glb) con nodos y materiales PBR."""
    os.makedirs(os.path.dirname(out_path), exist_ok=True)
    bin_chunks = []
    byte_offset = 0
    buffer_views = []
    accessors = []
    meshes = []
    nodes = []

    def append_bytes(raw: bytes):
        nonlocal byte_offset
        pad = (4 - (len(raw) % 4)) % 4
        if pad:
            raw = raw + b"\x00" * pad
        bv_idx = len(buffer_views)
        buffer_views.append({
            "buffer": 0,
            "byteOffset": byte_offset,
            "byteLength": len(raw),
            "target": 34962,  # ARRAY_BUFFER
        })
        bin_chunks.append(raw)
        byte_offset += len(raw)
        return bv_idx

    # Materiales PBR (índices 0..7 corresponden a slots 1..8)
    gltf_materials = []
    for slot in range(1, 9):
        name, _hx, (r, g, b), rough, metal, alpha = MATERIALS[slot]
        # Conversión aproximada sRGB -> Linear para glTF PBR
        rgb_lin = [(c / 255.0) ** 2.2 for c in (r, g, b)]
        mat_def = {
            "name": name,
            "pbrMetallicRoughness": {
                "baseColorFactor": [rgb_lin[0], rgb_lin[1], rgb_lin[2], alpha],
                "metallicFactor": metal,
                "roughnessFactor": rough,
            },
            "doubleSided": True,
        }
        if alpha < 0.99:
            mat_def["alphaMode"] = "BLEND"
        gltf_materials.append(mat_def)

    total_tris = 0
    node_stats = {}

    for node_name, mat_dict in sb.nodes.items():
        primitives = []
        node_tris = 0
        for slot, arr_list in sorted(mat_dict.items()):
            if not arr_list:
                continue
            tris_cad = np.concatenate(arr_list, axis=0)
            tris_gl = cad_to_glb_coords(tris_cad)
            tris_gl, nrms_gl = compute_face_normals(tris_gl)
            if len(tris_gl) == 0:
                continue
            nt = len(tris_gl)
            total_tris += nt
            node_tris += nt

            pos = tris_gl.reshape(-1, 3).astype("<f4")
            nrm = np.repeat(nrms_gl[:, None, :], 3, axis=1).reshape(-1, 3).astype("<f4")
            uv = compute_box_uvs(tris_gl, nrms_gl).astype("<f4")
            pmin = pos.min(axis=0).tolist()
            pmax = pos.max(axis=0).tolist()

            bv_pos = append_bytes(pos.tobytes())
            acc_pos = len(accessors)
            accessors.append({
                "bufferView": bv_pos,
                "componentType": 5126,  # FLOAT
                "count": len(pos),
                "type": "VEC3",
                "min": pmin,
                "max": pmax,
            })

            bv_nrm = append_bytes(nrm.tobytes())
            acc_nrm = len(accessors)
            accessors.append({
                "bufferView": bv_nrm,
                "componentType": 5126,
                "count": len(nrm),
                "type": "VEC3",
            })

            bv_uv = append_bytes(uv.tobytes())
            acc_uv = len(accessors)
            accessors.append({
                "bufferView": bv_uv,
                "componentType": 5126,
                "count": len(uv),
                "type": "VEC2",
            })

            primitives.append({
                "attributes": {"POSITION": acc_pos, "NORMAL": acc_nrm, "TEXCOORD_0": acc_uv},
                "material": slot - 1,
                "mode": 4,  # TRIANGLES
            })

        if primitives:
            mesh_idx = len(meshes)
            meshes.append({"name": node_name, "primitives": primitives})
            nodes.append({"name": node_name, "mesh": mesh_idx})
            node_stats[node_name] = node_tris

    bin_data = b"".join(bin_chunks)
    gltf = {
        "asset": {
            "version": "2.0",
            "generator": "Can Batllo 1880-1912 Architectural Generator (Python/NumPy)",
            "copyright": "Proyecto Patrimonial Can Batllo - Basado en Inventari de Can Batllo (2013)",
        },
        "scene": 0,
        "scenes": [{"name": "Fabrica_Can_Batllo_1880_1912", "nodes": list(range(len(nodes)))}],
        "nodes": nodes,
        "meshes": meshes,
        "materials": gltf_materials,
        "accessors": accessors,
        "bufferViews": buffer_views,
        "buffers": [{"byteLength": len(bin_data)}],
    }

    json_bytes = json.dumps(gltf, separators=(",", ":")).encode("utf-8")
    jpad = (4 - (len(json_bytes) % 4)) % 4
    if jpad:
        json_bytes += b" " * jpad

    total_len = 12 + 8 + len(json_bytes) + 8 + len(bin_data)
    with open(out_path, "wb") as f:
        f.write(struct.pack("<4sII", b"glTF", 2, total_len))
        f.write(struct.pack("<I4s", len(json_bytes), b"JSON"))
        f.write(json_bytes)
        f.write(struct.pack("<I4s", len(bin_data), b"BIN\x00"))
        f.write(bin_data)

    return total_tris, len(bin_data), node_stats


# =============================================================================
# Renders arquitectónicos 3D del modelo real (matplotlib 3D) para la web
# =============================================================================

def render_architectural_views(sb):
    """Genera 3 vistas 3D reales del modelo arquitectónico para la web pública."""
    import matplotlib
    matplotlib.use("Agg")
    import matplotlib.pyplot as plt
    from mpl_toolkits.mplot3d.art3d import Poly3DCollection

    os.makedirs(OUT_WEB_IMG, exist_ok=True)
    light_dir = np.array([-0.45, -0.55, 0.70])
    light_dir /= np.linalg.norm(light_dir)

    def render_one(out_name, elev, azim, title, subtitle, hide_roofs=False,
                   xlim=(0, 200), ylim=(0, 140), zlim=(0, 38), bg="#eaf0f7", zoom=0.72):
        # Rasterizador software con Z-buffer real por píxel (0 artefactos de painter's algorithm!)
        W, H = 1600, 960
        zbuf = np.full((H, W), -1e18, dtype=np.float32)
        bg_hex = bg.lstrip("#")
        bg_rgb = np.array([int(bg_hex[i:i+2], 16) for i in (0, 2, 4)], dtype=np.uint8)
        img = np.broadcast_to(bg_rgb, (H, W, 3)).copy()
        # Degradado suave de cielo
        grad = np.linspace(0.92, 1.04, H, dtype=np.float32)[:, None, None]
        img = np.clip(img.astype(np.float32) * grad, 0, 255).astype(np.uint8)

        # Cámara ortográfica limpia orientada por (elev, azim)
        el = math.radians(elev)
        az = math.radians(azim)
        fwd = np.array([-math.cos(el) * math.cos(az), -math.cos(el) * math.sin(az), -math.sin(el)], dtype=np.float64)
        up0 = np.array([0.0, 0.0, 1.0], dtype=np.float64)
        right = np.cross(fwd, up0)
        right /= np.linalg.norm(right)
        up = np.cross(right, fwd)
        up /= np.linalg.norm(up)

        cx = 0.5 * (xlim[0] + xlim[1])
        cy = 0.5 * (ylim[0] + ylim[1])
        cz = 8.0
        center = np.array([cx, cy, cz], dtype=np.float64)

        all_tris = []
        all_cols = []
        all_mats = []
        all_nrms = []
        clay_nodes = {
            "Bloc11_Nave_Comunitaria_Techo",
            "Naves_Sur_Blanqueo_Techo",
            "Porteria_y_Almacen_Oeste_Techo",
            "Naves_Amadeu_Oller_Bloc12_Techo",
            "Calderas_Techo",
        }
        # Paleta fotorrealista para el render (ladrillo catalán envejecido, teja árabe, fibrocemento, asfalto, vidrio oscuro)
        render_rgb = {
            1: np.array([154.0,  92.0,  68.0]),  # Ladrillo catalán envejecido
            2: np.array([115.0, 109.0, 100.0]),  # Cubierta industrial ondulada gris-ocre
            3: np.array([184.0, 172.0, 152.0]),  # Piedra Montjuïc / revoco
            4: np.array([228.0, 222.0, 209.0]),  # Blanco encalado
            5: np.array([ 46.0,  51.0,  58.0]),  # Hierro fundido
            6: np.array([112.0, 108.0, 101.0]),  # Asfalto / adoquín desgastado
            7: np.array([ 72.0,  94.0, 110.0]),  # Ventanal industrial oscuro
            8: np.array([ 66.0, 100.0,  64.0]),  # Horts de Can Mangala
            9: np.array([142.0,  86.0,  62.0]),  # Teja árabe catalana
            10: np.array([ 52.0, 104.0, 126.0]), # Agua del Canal de la Infanta
        }
        for node_name, mat_dict in sb.nodes.items():
            if hide_roofs and node_name.endswith("_Techo"):
                continue
            for slot, arr_list in mat_dict.items():
                if not arr_list:
                    continue
                tris = np.concatenate(arr_list, axis=0)
                e1 = tris[:, 1] - tris[:, 0]
                e2 = tris[:, 2] - tris[:, 0]
                cr = np.cross(e1, e2)
                lens = np.linalg.norm(cr, axis=1)
                valid = lens > 1e-6
                tris = tris[valid]
                nrms = cr[valid] / lens[valid, None]
                facing = (nrms @ (-fwd)) > -0.02
                tris = tris[facing]
                nrms = nrms[facing]
                if len(tris) == 0:
                    continue
                eff_slot = slot
                if slot == 2 and node_name in clay_nodes:
                    eff_slot = 9
                elif slot == 7 and node_name == "Terreno_y_Calles":
                    eff_slot = 10
                ndotl = np.clip(nrms @ light_dir, 0.0, 1.0)
                sky_fill = 0.5 + 0.5 * nrms[:, 2]
                shade = 0.36 + 0.50 * ndotl + 0.16 * sky_fill
                base_rgb = render_rgb[eff_slot]
                cols = np.clip(base_rgb[None, :] * shade[:, None], 0, 255).astype(np.float32)
                all_tris.append(tris)
                all_cols.append(cols)
                all_mats.append(np.full(len(tris), eff_slot, dtype=np.int32))
                all_nrms.append(nrms.astype(np.float32))

        tris_cat = np.concatenate(all_tris, axis=0)
        cols_cat = np.concatenate(all_cols, axis=0)
        mats_cat = np.concatenate(all_mats, axis=0)
        nrms_cat = np.concatenate(all_nrms, axis=0)

        # Proyectar vértices
        rel = tris_cat - center[None, None, :]
        u = np.einsum("ijk,k->ij", rel, right)
        v = np.einsum("ijk,k->ij", rel, up)
        depth = np.einsum("ijk,k->ij", rel, -fwd)

        u_span = (u.max() - u.min())
        v_span = (v.max() - v.min())
        scale = min((W * 0.88) / max(u_span, 1.0), (H * 0.78) / max(v_span, 1.0)) * (1.0 / zoom)
        u_mid = 0.5 * (u.min() + u.max())
        v_mid = 0.5 * (v.min() + v.max())
        sx = (u - u_mid) * scale + W * 0.5
        sy = H * 0.54 - (v - v_mid) * scale

        x_min = np.maximum(0, np.floor(sx.min(axis=1)).astype(np.int32))
        x_max = np.minimum(W - 1, np.ceil(sx.max(axis=1)).astype(np.int32))
        y_min = np.maximum(0, np.floor(sy.min(axis=1)).astype(np.int32))
        y_max = np.minimum(H - 1, np.ceil(sy.max(axis=1)).astype(np.int32))

        x0, x1, x2 = sx[:, 0], sx[:, 1], sx[:, 2]
        y0, y1, y2 = sy[:, 0], sy[:, 1], sy[:, 2]
        z0, z1, z2 = depth[:, 0], depth[:, 1], depth[:, 2]
        wx0, wx1, wx2 = tris_cat[:, 0, 0], tris_cat[:, 1, 0], tris_cat[:, 2, 0]
        wy0, wy1, wy2 = tris_cat[:, 0, 1], tris_cat[:, 1, 1], tris_cat[:, 2, 1]
        wz0, wz1, wz2 = tris_cat[:, 0, 2], tris_cat[:, 1, 2], tris_cat[:, 2, 2]
        denom = (y1 - y2) * (x0 - x2) + (x2 - x1) * (y0 - y2)
        ok = (np.abs(denom) > 1e-4) & (x_max >= x_min) & (y_max >= y_min)

        for i in np.nonzero(ok)[0]:
            xmin_i, xmax_i = x_min[i], x_max[i]
            ymin_i, ymax_i = y_min[i], y_max[i]
            inv_d = 1.0 / denom[i]
            xs = np.arange(xmin_i, xmax_i + 1, dtype=np.float32)[None, :] + 0.5
            ys = np.arange(ymin_i, ymax_i + 1, dtype=np.float32)[:, None] + 0.5
            w0 = ((y1[i] - y2[i]) * (xs - x2[i]) + (x2[i] - x1[i]) * (ys - y2[i])) * inv_d
            w1 = ((y2[i] - y0[i]) * (xs - x2[i]) + (x0[i] - x2[i]) * (ys - y2[i])) * inv_d
            w2 = 1.0 - w0 - w1
            m = (w0 >= -1e-4) & (w1 >= -1e-4) & (w2 >= -1e-4)
            if not np.any(m):
                continue
            zz = (w0 * z0[i] + w1 * z1[i] + w2 * z2[i]).astype(np.float32)
            sub_z = zbuf[ymin_i:ymax_i + 1, xmin_i:xmax_i + 1]
            upd = m & (zz > sub_z)
            if not np.any(upd):
                continue
            sub_z[upd] = zz[upd]

            # Texturizado procedural por píxel en coordenadas reales de mundo (ladrillo, teja, ondulado, calle)
            w0u, w1u, w2u = w0[upd], w1[upd], w2[upd]
            px = w0u * wx0[i] + w1u * wx1[i] + w2u * wx2[i]
            py = w0u * wy0[i] + w1u * wy1[i] + w2u * wy2[i]
            pz = w0u * wz0[i] + w1u * wz1[i] + w2u * wz2[i]
            mat_i = mats_cat[i]
            base_c = cols_cat[i]

            if mat_i == 1:  # Ladrillo catalán: hiladas + variación por ladrillo + pátina
                coord_h = px + py
                row = np.floor(pz * 3.8)
                col_b = np.floor(coord_h * 1.8 + (row % 2) * 0.5)
                hsh = np.sin(row * 12.9898 + col_b * 78.233) * 43758.5453
                var = (hsh - np.floor(hsh)) - 0.5
                mortar = ((pz * 3.8 - row) < 0.14) | (((coord_h * 1.8 + (row % 2) * 0.5) - col_b) < 0.08)
                fac = 1.0 + var * 0.28 + 0.06 * np.sin(coord_h * 0.35)
                c = base_c[None, :] * fac[:, None]
                c[mortar] = c[mortar] * 0.72 + np.array([38.0, 35.0, 30.0])
            elif mat_i == 9:  # Teja árabe acanalada con variación cálida
                rib = 0.86 + 0.22 * np.sin((px + py) * 5.2)
                lap = np.where(((px * 0.9 + py * 0.9) % 1.0) < 0.12, 0.80, 1.0)
                c = base_c[None, :] * (rib * lap)[:, None]
            elif mat_i == 2:  # Cubierta industrial ondulada envejecida
                rib = 0.90 + 0.14 * np.sin((px + py) * 4.5)
                pat = 1.0 + 0.10 * np.sin(px * 0.22) * np.cos(py * 0.25)
                c = base_c[None, :] * (rib * pat)[:, None]
            elif mat_i == 6:  # Asfalto y adoquín desgastado
                gr = np.sin(px * 2.7 + py * 3.1) * np.cos(px * 1.1 - py * 2.3)
                patch = 0.92 + 0.12 * np.sin(px * 0.14) * np.cos(py * 0.16) + 0.05 * gr
                c = base_c[None, :] * patch[:, None]
            elif mat_i == 7:  # Ventanal industrial con cuadrícula oscura
                grid = (((px + py) * 1.4) % 1.0 < 0.14) | ((pz * 1.4) % 1.0 < 0.14)
                c = np.broadcast_to(base_c, (len(px), 3)).copy()
                c[grid] *= 0.42
            elif mat_i == 8:  # Horts con surcos
                fur = 0.86 + 0.18 * np.sin(py * 2.4) + 0.08 * np.cos(px * 1.7)
                c = base_c[None, :] * fur[:, None]
            else:
                c = np.broadcast_to(base_c, (len(px), 3))

            img[ymin_i:ymax_i + 1, xmin_i:xmax_i + 1][upd] = np.clip(c, 0, 255).astype(np.uint8)

        # Composición editorial final con rótulos nítidos
        fig = plt.figure(figsize=(12.0, 7.2), dpi=140)
        ax = fig.add_axes([0.0, 0.0, 1.0, 1.0])
        ax.imshow(img)
        ax.set_axis_off()
        fig.text(0.025, 0.94, title, fontsize=14.0, fontweight="bold", color="#171c24", family="DejaVu Sans")
        fig.text(0.025, 0.903, subtitle, fontsize=9.4, color="#4b5563", family="DejaVu Sans")
        fig.text(0.975, 0.022, "Reconstrucción 3D Can Batlló (1880–1912) · Escala 1:1 · 200 × 140 m",
                 fontsize=8.5, color="#374151", ha="right", family="DejaVu Sans")

        out_path = os.path.join(OUT_WEB_IMG, out_name)
        fig.savefig(out_path, dpi=140)
        plt.close(fig)
        print(f"  Render Z-buffer guardado: {out_name} ({len(tris_cat):,} triángulos)")

    # 1. Vista aérea 3/4 histórica (desde el sureste, análoga a la foto aérea de 1930!)
    render_one(
        "render_aerea_3d.jpg",
        elev=28, azim=-48, zoom=0.92,
        title="Fábrica Original de Can Batlló (1880–1912) · Vista Aérea 3D",
        subtitle="Nau Central (Bloc 8), Chimenea de 35 m, Nave de Gran Via, Bloc 11, Sheds (Bloc 4), Canal de la Infanta y Horts",
        hide_roofs=False,
    )

    # 2. Vista en corte abierto (sin cubiertas: interior de telares, calderas y estampación)
    render_one(
        "render_corte_interior_3d.jpg",
        elev=36, azim=-58, zoom=0.90,
        title="Modo Rayos X / Cubiertas Desmontables · Interior de Producción Textil",
        subtitle="Columnatas de hierro fundido, hileras de telares de algodón, calderas de vapor y mesas de estampación (1883)",
        hide_roofs=True,
    )

    # 3. Perspectiva baja de la Chimenea de 35 m, Calle de América y Nau Central
    render_one(
        "render_fachada_chimenea_3d.jpg",
        elev=16, azim=-36, zoom=0.84,
        title="Calle de América, Chimenea de 35 m y Gran Nau Central",
        subtitle="Ladrillo visto catalán, arcos rebajados, zócalos de Montjuïc y cubierta con linterna cenital",
        hide_roofs=False,
        xlim=(35, 195), ylim=(10, 125), zlim=(0, 38),
        bg="#f3ede4",
    )


def export_vr_coordinates():
    """Guarda el manifiesto de coordenadas 1:1 (GLB Y-up) para el visor WebXR."""
    os.makedirs(OUT_VR_ORIGIN, exist_ok=True)
    # Recordar: x_gl = X - 100, y_gl = Z, z_gl = -(Y - 70)
    def pt(x, y, z=0.0):
        return [round(x - CENTER_X, 2), round(z, 2), round(-(y - CENTER_Y), 2)]

    meta = {
        "nombre": "Fábrica Textil de Can Batlló (Sobrinos de Juan Batlló, 1880–1912)",
        "dimensiones_m": {"ancho_eo": SITE_W, "largo_ns": SITE_D, "altura_chimenea": 35.0},
        "conversion": "x_gl = X - 100, y_gl = Z, z_gl = -(Y - 70)",
        "puerta_principal_pivotes": {
            "izq": pt(4.6, 66.0, 0.0),
            "der": pt(4.6, 72.2, 0.0),
        },
        "edificios": {
            "nau_central_bloc8": {"centro": pt(92.0, 69.0, 0.0), "tam_m": [114, 46, 18.6]},
            "xemeneia_35m":      {"centro": pt(141.5, 39.2, 0.0), "altura_m": 35.0},
            "calderas":          {"centro": pt(126.5, 31.0, 0.0), "tam_m": [18, 13, 11.1]},
            "nau_granvia_bloc7": {"centro": pt(173.0, 69.0, 0.0), "tam_m": [34.4, 66, 12.6]},
            "bloc11_comunitari": {"centro": pt(18.6, 95.0, 0.0), "tam_m": [19.2, 46, 11.6]},
            "bloc2_nau_nord":    {"centro": pt(59.5, 108.0, 0.0), "tam_m": [49, 20, 12.0]},
            "bloc4_sheds":       {"centro": pt(121.5, 111.75, 0.0), "tam_m": [55, 27.5, 8.2]},
            "blanqueo_sur_b9":   {"centro": pt(75.0, 31.25, 0.0), "tam_m": [80, 16.5, 9.0]},
            "torre_agua":        {"centro": pt(178.0, 116.5, 0.0), "altura_m": 15.2},
            "porteria_b12":      {"centro": pt(17.6, 55.1, 0.0), "tam_m": [21.2, 22.2, 11.6]},
            "canal_infanta":     {"centro": pt(100.0, 6.0, 0.0), "ancho_m": 4.4},
        },
        "paradas_vr": [
            {"id": "entrada_constitucio", "pos": pt(-6.0, 69.0, 0.0), "guia": pt(1.5, 69.0, 0.0)},
            {"id": "calle_africa_porteria", "pos": pt(18.0, 69.0, 0.0), "guia": pt(24.0, 69.0, 0.0)},
            {"id": "calle_oceania_pasarela", "pos": pt(33.0, 66.0, 0.0), "guia": pt(35.5, 68.0, 0.0)},
            {"id": "nau_central_telares", "pos": pt(56.0, 68.0, 0.24), "guia": pt(61.0, 68.0, 0.24)},
            {"id": "nau_central_obreras", "pos": pt(98.0, 68.0, 0.24), "guia": pt(103.5, 68.0, 0.24)},
            {"id": "calle_america_chimenea", "pos": pt(127.0, 41.0, 0.0), "guia": pt(131.5, 38.0, 0.0)},
            {"id": "nau_granvia_estampats", "pos": pt(164.0, 68.0, 0.24), "guia": pt(169.0, 68.0, 0.24)},
            {"id": "bloc4_dents_de_serra", "pos": pt(116.0, 93.0, 0.0), "guia": pt(119.0, 97.5, 0.0)},
            {"id": "bloc11_recuperacio", "pos": pt(63.0, 93.0, 0.0), "guia": pt(63.0, 97.5, 0.0)},
            {"id": "canal_infanta_horts", "pos": pt(54.0, 14.0, 0.25), "guia": pt(54.0, 9.2, 0.85)},
        ],
    }
    out_json = os.path.join(OUT_VR_ORIGIN, "coordenadas_vr.json")
    with open(out_json, "w", encoding="utf-8") as f:
        json.dump(meta, f, indent=2, ensure_ascii=False)
    print(f"  Coordenadas VR guardadas en: {out_json}")
    return meta


def main():
    print("Construyendo modelo arquitectónico 1:1 de Can Batlló (1880–1912)...")
    sb = build_can_batllo_scene(for_3d_print=False)

    os.makedirs(OUT_VR_ORIGIN, exist_ok=True)
    os.makedirs(OUT_WEB_VR, exist_ok=True)
    glb_origin = os.path.join(OUT_VR_ORIGIN, "fabrica_can_batllo.glb")
    glb_web = os.path.join(OUT_WEB_VR, "fabrica_can_batllo.glb")

    ntris, nbytes, stats = export_glb(sb, glb_origin)
    shutil.copy2(glb_origin, glb_web)
    print(f"  GLB exportado: {glb_origin} ({ntris:,} triángulos, {os.path.getsize(glb_origin)/1024:.1f} KB)")
    for k, v in stats.items():
        print(f"    - {k:38s}: {v:6,d} triángulos")

    export_vr_coordinates()
    print("Generando vistas arquitectónicas 3D del modelo...")
    render_architectural_views(sb)
    print("✅ Modelo 3D GLB y renders generados con éxito.")


if __name__ == "__main__":
    main()
