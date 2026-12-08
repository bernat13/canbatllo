#!/usr/bin/env python3
"""
Genera el PDF imprimible completo del Guión de Locución de las DOS Visitas Guiadas VR
extraído LITERALMENTE (palabra por palabra) de `web_publica/vr/guided_tour.js`:

  - RUTA 1: Fábrica Textil Original de Can Batlló (1880–1912 · 12 Paradas)
  - RUTA 2: Can Batlló Hoy y la Recuperación del 11 de Junio de 2011 (10 Paradas)

Incluye introducciones literales de Maestro Joan y Laia, los 3 datos clave de cada
parada, indicaciones escénicas (Portón, Rayos X, Noche) y el texto exacto de la voz.

Guarda copias idénticas en:
  - web_publica/assets/docs/Guion_Visita_Guiada_Can_Batllo.pdf
  - docs/04_Guion_Locucion_Visita_Guiada_VR.pdf
"""

import json
import os
import shutil
import subprocess
import textwrap

os.environ.setdefault("MPLCONFIGDIR", "/tmp/mpl_canbatllo")

import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
from matplotlib.backends.backend_pdf import PdfPages
from matplotlib.patches import FancyBboxPatch, Rectangle

matplotlib.rcParams["pdf.fonttype"] = 42
matplotlib.rcParams["ps.fonttype"] = 42

BASE_DIR = "/home/bernat/Escriptori/canbatllo"
GUIDED_JS = os.path.join(BASE_DIR, "web_publica", "vr", "guided_tour.js")
OUT_WEB = os.path.join(BASE_DIR, "web_publica", "assets", "docs", "Guion_Visita_Guiada_Can_Batllo.pdf")
OUT_DOC = os.path.join(BASE_DIR, "docs", "04_Guion_Locucion_Visita_Guiada_VR.pdf")


def load_exact_vr_tours():
    """Carga GUIDES, TOUR_STOPS y TOUR_STOPS_ACTUAL directamente desde guided_tour.js."""
    node_code = r"""
import fs from 'fs';
const src = fs.readFileSync(process.argv[1], 'utf8');
// Extraemos solo los datos puros (GUIDES, TOUR_STOPS, TOUR_STOPS_ACTUAL) sin depender de Three.js
const cutIdx = src.indexOf('function createGuideAvatar');
const dataOnly = src
  .slice(0, cutIdx)
  .replace(/import[\s\S]*?;\n/g, '')
  .replace(/export const /g, 'const ')
  + '\nconsole.log(JSON.stringify({ GUIDES, TOUR_STOPS, TOUR_STOPS_ACTUAL }));';
const fn = new Function(dataOnly);
fn();
"""
    res = subprocess.run(
        ["node", "--input-type=module", "-e", node_code, GUIDED_JS],
        capture_output=True,
        text=True,
        check=True,
    )
    return json.loads(res.stdout)


def new_page():
    fig = plt.figure(figsize=(210 / 25.4, 297 / 25.4))
    ax = fig.add_axes([0, 0, 1, 1])
    ax.set_xlim(0, 210)
    ax.set_ylim(0, 297)
    ax.axis("off")
    ax.add_patch(Rectangle((0, 0), 210, 297, facecolor="#FAF7F2", edgecolor="none"))
    return fig, ax


def draw_header_bar(ax, title_text, accent_hex, bg_hex="#121824"):
    ax.add_patch(Rectangle((0, 281), 210, 16, facecolor=bg_hex, edgecolor="none"))
    ax.add_patch(Rectangle((0, 280.2), 210, 0.8, facecolor=accent_hex, edgecolor="none"))
    ax.text(14, 287.5, title_text, color="#F8FAFC", fontsize=9.0, fontweight="bold", va="center")


def draw_footer(ax, page_num, total_pages):
    ax.plot([14, 196], [13.5, 13.5], color="#DFD6C8", linewidth=0.7)
    ax.text(
        14, 8.5,
        "Can Batlló (La Bordeta, Barcelona) · Guión literal de locución VR · https://canbatllo.netlify.app",
        color="#6B7280", fontsize=7.6, ha="left", va="center",
    )
    ax.text(
        196, 8.5,
        f"Página {page_num} de {total_pages}",
        color="#374151", fontsize=7.8, fontweight="bold", ha="right", va="center",
    )


def format_scene_tags(stop):
    tags = []
    tags.append("Portón: Abierto" if stop.get("openMainGate") else "Portón: Cerrado")
    if stop.get("openRoofs"):
        tags.append("Modo Rayos X [T]")
    if stop.get("nightMode"):
        tags.append("Turno de Noche [N]")
    return "  ·  ".join(tags)


def measure_stop_card(stop, is_first):
    speech = stop["speech"]
    if is_first:
        speech = speech.replace("__INTRO__", "[Saludo inicial del guía elegido: Joan o Laia]")
    speech_lines = textwrap.wrap(f"«{speech}»", width=92)
    fact_lines = []
    for f in stop.get("keyFacts", []):
        fact_lines.extend(textwrap.wrap(f, width=92))
    # Altura exacta: cabecera (15.5) + datos clave + separador (3.5) + texto locución + padding inferior (4.5)
    h = 16.5 + len(fact_lines) * 3.85 + 4.5 + len(speech_lines) * 4.35 + 4.5
    return h, fact_lines, speech_lines


def draw_stop_card(ax, y_top, idx_num, stop, fact_lines, speech_lines, accent_hex, badge_bg, soft_bg):
    h, _, _ = measure_stop_card(stop, idx_num == 1)
    # Contenedor principal
    ax.add_patch(FancyBboxPatch(
        (14, y_top - h), 182, h,
        boxstyle="round,pad=0.8,rounding_size=2.6",
        facecolor="#FFFFFF", edgecolor="#DDD4C5", linewidth=0.95,
    ))
    # Franja izquierda de acento
    ax.add_patch(FancyBboxPatch(
        (14.2, y_top - h + 0.5), 2.0, h - 1.0,
        boxstyle="round,pad=0.0,rounding_size=1.0",
        facecolor=accent_hex, edgecolor="none",
    ))
    # Pastilla de número
    ax.add_patch(FancyBboxPatch(
        (19.5, y_top - 10.2), 10.5, 7.6,
        boxstyle="round,pad=0.25,rounding_size=1.6",
        facecolor=accent_hex, edgecolor="none",
    ))
    ax.text(24.75, y_top - 6.4, f"{idx_num:02d}", color="#FFFFFF", fontsize=9.5, fontweight="bold", ha="center", va="center")

    # Badge + indicaciones escénicas
    ax.text(33, y_top - 4.7, stop["badge"].upper(), color=accent_hex, fontsize=7.6, fontweight="bold", va="center")
    ax.text(192.5, y_top - 4.7, format_scene_tags(stop), color="#64748B", fontsize=7.0, ha="right", va="center")

    # Título de parada
    ax.text(33, y_top - 10.2, stop["title"], color="#111827", fontsize=10.6, fontweight="bold", va="center")

    # Caja suave con los 3 datos clave (cartel 3D del guía)
    facts_h = len(fact_lines) * 3.85 + 2.4
    facts_top = y_top - 14.8
    ax.add_patch(FancyBboxPatch(
        (19.5, facts_top - facts_h), 173, facts_h,
        boxstyle="round,pad=0.3,rounding_size=1.6",
        facecolor=soft_bg, edgecolor=badge_bg, linewidth=0.65,
    ))
    fy = facts_top - 3.0
    for fl in fact_lines:
        ax.text(22.0, fy, fl, color="#1E293B", fontsize=7.8, va="center")
        fy -= 3.85

    # Texto literal exacto que lee la voz
    sy = facts_top - facts_h - 4.5
    for sl in speech_lines:
        ax.text(20.0, sy, sl, color="#1F2937", fontsize=8.55, va="center")
        sy -= 4.35

    return h


def draw_intro_box(ax, y_top, guides, is_actual, accent_hex, soft_bg):
    joan = guides["joan"]
    laia = guides["laia"]
    j_title = joan["panelTitleActual"] if is_actual else joan["panelTitle"]
    j_txt = joan["welcomeIntroActual"] if is_actual else joan["welcomeIntro"]
    l_title = laia["panelTitleActual"] if is_actual else laia["panelTitle"]
    l_txt = laia["welcomeIntroActual"] if is_actual else laia["welcomeIntro"]

    j_lines = textwrap.wrap(f"«{j_txt}»", width=88)
    l_lines = textwrap.wrap(f"«{l_txt}»", width=88)
    h = 12.0 + (4.5 + len(j_lines) * 4.1) + 4.0 + (4.5 + len(l_lines) * 4.1) + 3.5

    ax.add_patch(FancyBboxPatch(
        (14, y_top - h), 182, h,
        boxstyle="round,pad=0.8,rounding_size=2.6",
        facecolor=soft_bg, edgecolor=accent_hex, linewidth=1.0,
    ))
    ax.text(19, y_top - 5.2, "SALUDO INICIAL DE LOS GUÍAS EN LA PARADA 1 (SE INSERTA AL INICIO DE LA LOCUCIÓN)",
            color=accent_hex, fontsize=7.8, fontweight="bold", va="center")

    cy = y_top - 11.2
    ax.text(19, cy, f"• {j_title}:", color="#111827", fontsize=8.4, fontweight="bold", va="center")
    cy -= 4.3
    for ln in j_lines:
        ax.text(22, cy, ln, color="#334155", fontsize=8.2, style="italic", va="center")
        cy -= 4.1

    cy -= 2.2
    ax.text(19, cy, f"• {l_title}:", color="#111827", fontsize=8.4, fontweight="bold", va="center")
    cy -= 4.3
    for ln in l_lines:
        ax.text(22, cy, ln, color="#334155", fontsize=8.2, style="italic", va="center")
        cy -= 4.1

    return h


def build_route_pages(route_cfg, guides):
    """Construye la lista de páginas (fig, ax) para una ruta con paginación dinámica limpia."""
    pages = []
    stops = route_cfg["stops"]
    accent = route_cfg["accent"]
    badge_bg = route_cfg["badge_bg"]
    soft_bg = route_cfg["soft_bg"]
    is_actual = route_cfg["is_actual"]

    # Primera página de la sección con banner grande + saludo inicial de Joan y Laia
    fig, ax = new_page()
    ax.add_patch(Rectangle((0, 250), 210, 47, facecolor=route_cfg["banner_bg"], edgecolor="none"))
    ax.add_patch(Rectangle((0, 248.8), 210, 1.2, facecolor=accent, edgecolor="none"))
    ax.text(16, 287.5, route_cfg["kicker"], color=route_cfg["kicker_col"], fontsize=8.3, fontweight="bold")
    ax.text(16, 274.0, route_cfg["title"], color="#FFFFFF", fontsize=16.0, fontweight="bold")
    sub_lines = textwrap.wrap(route_cfg["subtitle"], width=94)
    for k, sl in enumerate(sub_lines[:2]):
        ax.text(16, 263.5 - k * 4.8, sl, color="#E2E8F0", fontsize=8.3)

    y = 242.5
    intro_h = draw_intro_box(ax, y, guides, is_actual, accent, soft_bg)
    y -= (intro_h + 6.5)

    for idx_num, stop in enumerate(stops, start=1):
        card_h, fact_lines, speech_lines = measure_stop_card(stop, idx_num == 1)
        if y - card_h < 18.0:
            pages.append((fig, ax))
            fig, ax = new_page()
            draw_header_bar(ax, route_cfg["running_header"], accent, route_cfg["banner_bg"])
            y = 272.0
        draw_stop_card(ax, y, idx_num, stop, fact_lines, speech_lines, accent, badge_bg, soft_bg)
        y -= (card_h + 6.0)

    pages.append((fig, ax))
    return pages


def build_cover_page(data):
    """Página 1: Portada completa con índice de las 2 rutas (22 paradas) y controles VR."""
    fig, ax = new_page()

    # Cabecera oscura monumental
    ax.add_patch(Rectangle((0, 232), 210, 65, facecolor="#0F172A", edgecolor="none"))
    ax.add_patch(Rectangle((0, 230.5), 210, 1.5, facecolor="#F59E0B", edgecolor="none"))
    ax.text(16, 282, "PATRIMONIO INDUSTRIAL DE BARCELONA · LA BORDETA (SANTS-MONTJUÏC)",
            color="#FDE68A", fontsize=8.5, fontweight="bold")
    ax.text(16, 265, "Guión Oficial de las Dos Visitas Guiadas VR",
            color="#FFFFFF", fontsize=20, fontweight="bold")
    ax.text(16, 253, "Can Batlló: Fábrica Textil Original (1912)  +  Recuperación del 11J (2011) y Usos Actuales",
            color="#CBD5E1", fontsize=10.0, fontweight="bold")
    ax.text(16, 243.5, "Texto literal exacto locutado por Maestro Joan y Laia en https://canbatllo.netlify.app/vr/visita.html",
            color="#94A3B8", fontsize=8.0)
    ax.text(16, 237.8, "Disponible en el visor VR en 5 idiomas: Català · Castellano · Euskara · Galego · English",
            color="#94A3B8", fontsize=8.0)

    # Caja de resumen y controles VR
    ax.add_patch(FancyBboxPatch(
        (14, 198), 182, 26.5,
        boxstyle="round,pad=0.8,rounding_size=2.6",
        facecolor="#FFFFFF", edgecolor="#DDD4C5", linewidth=0.95,
    ))
    ax.text(19, 220.0, "CÓMO SEGUIR LAS VISITAS EN REALIDAD VIRTUAL (PC Y META QUEST WEBXR)",
            color="#A64B38", fontsize=8.1, fontweight="bold", va="center")
    ctrl_lines = [
        "• Al entrar al visor VR eliges idioma (Català, Castellano, Euskara, Galego o English), ruta (1912 u Hoy/11J) y guía.",
        "• Los guías caminan delante de ti por las calles reales de 1912 y cruzan puertas abiertas (pulsa [G] para avanzar).",
        "• Controles: [WASD] caminar · [V] 1ª/3ª Pers. · [O] Aérea · [E] Portón · [T] Rayos X · [N] Noche · [B]/[C] Paneles.",
    ]
    cy = 213.6
    for ln in ctrl_lines:
        ax.text(19, cy, ln, color="#334155", fontsize=7.55, va="center")
        cy -= 4.8

    # Dos columnas de índice: Ruta 1 (12 paradas) y Ruta 2 (10 paradas)
    # Columna izquierda: Ruta 1912
    ax.add_patch(FancyBboxPatch(
        (14, 21), 88.5, 170,
        boxstyle="round,pad=0.8,rounding_size=2.6",
        facecolor="#FFFFFF", edgecolor="#E6C9B8", linewidth=1.1,
    ))
    ax.add_patch(FancyBboxPatch(
        (14, 174), 88.5, 17,
        boxstyle="round,pad=0.8,rounding_size=2.6",
        facecolor="#A64B38", edgecolor="none",
    ))
    ax.text(18.5, 185.5, "RUTA 1 · 12 PARADAS", color="#FDE68A", fontsize=7.8, fontweight="bold", va="center")
    ax.text(18.5, 178.5, "Fábrica Textil de 1912", color="#FFFFFF", fontsize=11.5, fontweight="bold", va="center")

    y1 = 167.5
    for i, st in enumerate(data["TOUR_STOPS"], start=1):
        t_lines = textwrap.wrap(st["title"], width=41)
        ax.text(18.2, y1, f"{i:02d}.", color="#A64B38", fontsize=8.0, fontweight="bold", va="top")
        for k, tl in enumerate(t_lines[:2]):
            ax.text(24.5, y1 - k * 3.55, tl, color="#1F2937", fontsize=7.7, fontweight="bold" if k == 0 else "normal", va="top")
        y1 -= (6.2 + (len(t_lines[:2]) - 1) * 3.55 + 1.85)

    # Columna derecha: Ruta Hoy y 11J
    ax.add_patch(FancyBboxPatch(
        (107.5, 21), 88.5, 170,
        boxstyle="round,pad=0.8,rounding_size=2.6",
        facecolor="#FFFFFF", edgecolor="#A7F3D0", linewidth=1.1,
    ))
    ax.add_patch(FancyBboxPatch(
        (107.5, 174), 88.5, 17,
        boxstyle="round,pad=0.8,rounding_size=2.6",
        facecolor="#047857", edgecolor="none",
    ))
    ax.text(112.0, 185.5, "RUTA 2 · 10 PARADAS", color="#A7F3D0", fontsize=7.8, fontweight="bold", va="center")
    ax.text(112.0, 178.5, "Can Batlló Hoy y el 11J (2011)", color="#FFFFFF", fontsize=11.0, fontweight="bold", va="center")

    y2 = 167.5
    for i, st in enumerate(data["TOUR_STOPS_ACTUAL"], start=1):
        t_lines = textwrap.wrap(st["title"], width=41)
        ax.text(111.7, y2, f"{i:02d}.", color="#047857", fontsize=8.0, fontweight="bold", va="top")
        for k, tl in enumerate(t_lines[:2]):
            ax.text(118.0, y2 - k * 3.65, tl, color="#1F2937", fontsize=7.8, fontweight="bold" if k == 0 else "normal", va="top")
        y2 -= (7.6 + (len(t_lines[:2]) - 1) * 3.65 + 2.35)

    return [(fig, ax)]


def main():
    os.makedirs(os.path.dirname(OUT_WEB), exist_ok=True)
    os.makedirs(os.path.dirname(OUT_DOC), exist_ok=True)

    data = load_exact_vr_tours()

    route1_cfg = {
        "is_actual": False,
        "stops": data["TOUR_STOPS"],
        "banner_bg": "#181E2B",
        "accent": "#A64B38",
        "badge_bg": "#E8D2C5",
        "soft_bg": "#FDF7F4",
        "kicker": "RUTA 1 · INMERSIÓN HISTÓRICA EN SOBRINOS DE JUAN BATLLÓ (1880–1912)",
        "kicker_col": "#FDE68A",
        "title": "Fábrica Textil Original de 1912 (12 Paradas)",
        "subtitle": "Recorrido a pie por las Calles de los 5 Continentes, telares, blanqueo, calderas, voltes catalanes, sheds y Canal de la Infanta",
        "running_header": "RUTA 1 · Fábrica Textil Original de Can Batlló (1880–1912) · Guión literal de locución VR",
    }

    route2_cfg = {
        "is_actual": True,
        "stops": data["TOUR_STOPS_ACTUAL"],
        "banner_bg": "#06362C",
        "accent": "#047857",
        "badge_bg": "#A7F3D0",
        "soft_bg": "#F2FBF7",
        "kicker": "RUTA 2 · RECUPERACIÓN VECINAL DEL 11 DE JUNIO DE 2011 Y USOS ACTUALES",
        "kicker_col": "#6EE7B7",
        "title": "Can Batlló Hoy y el 11J de 2011 (10 Paradas)",
        "subtitle": "Zona de Juego (Antic Bloc 12), Bloc 11 (Bar, Biblioteca y Ala Sur), Fundació Salvador Seguí, BLOC4BCN, EMAV, futuro Arxiu y Parc",
        "running_header": "RUTA 2 · Can Batlló Hoy y Recuperación del 11 de Junio de 2011 · Guión literal de locución VR",
    }

    all_pages = []
    all_pages.extend(build_cover_page(data))
    all_pages.extend(build_route_pages(route1_cfg, data["GUIDES"]))
    all_pages.extend(build_route_pages(route2_cfg, data["GUIDES"]))

    total_pages = len(all_pages)
    with PdfPages(OUT_WEB) as pdf:
        for idx, (fig, ax) in enumerate(all_pages, start=1):
            draw_footer(ax, idx, total_pages)
            pdf.savefig(fig)
            plt.close(fig)

    shutil.copy2(OUT_WEB, OUT_DOC)
    print(f"✅ PDF completo generado ({total_pages} páginas · 12 + 10 = 22 paradas literales):")
    print(f"  - {OUT_WEB}")
    print(f"  - {OUT_DOC}")


if __name__ == "__main__":
    main()
