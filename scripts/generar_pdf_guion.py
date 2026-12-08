#!/usr/bin/env python3
"""
Genera los 5 PDFs imprimibles completos del Guión de Locución de las DOS Visitas Guiadas VR
extraídos LITERALMENTE (palabra por palabra) de `guided_tour.js` + `tour_i18n.js`:

  - Català     -> Guion_Visita_Guiada_Can_Batllo_ca.pdf
  - Castellano -> Guion_Visita_Guiada_Can_Batllo_es.pdf (y Guion_Visita_Guiada_Can_Batllo.pdf)
  - Euskara    -> Guion_Visita_Guiada_Can_Batllo_eu.pdf
  - Galego     -> Guion_Visita_Guiada_Can_Batllo_gl.pdf
  - English    -> Guion_Visita_Guiada_Can_Batllo_en.pdf

También guarda copia de cada idioma en `docs/04_Guion_Locucion_Visita_Guiada_VR_<lang>.pdf`
y la copia por defecto `docs/04_Guion_Locucion_Visita_Guiada_VR.pdf`.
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
I18N_JS = os.path.join(BASE_DIR, "web_publica", "vr", "tour_i18n.js")
WEB_DOCS_DIR = os.path.join(BASE_DIR, "web_publica", "assets", "docs")
DOCS_DIR = os.path.join(BASE_DIR, "docs")

PDF_UI = {
    "ca": {
        "lang_label": "Català",
        "cover_kicker": "PATRIMONI INDUSTRIAL DE BARCELONA · LA BORDETA (SANTS-MONTJUÏC)",
        "cover_title": "Guió Oficial de les Dues Visites Guiades VR",
        "cover_sub": "Can Batlló: Fàbrica Tèxtil Original (1912)  +  Recuperació de l'11J (2011) i Usos Actuals",
        "cover_note1": "Text literal exacte locutat per Mestre Joan i Laia a https://canbatllo.netlify.app/vr/visita.html",
        "cover_note2": "Edició en Català · També disponible en Castellano, Euskara, Galego i English",
        "how_title": "COM SEGUIR LES VISITES EN REALITAT VIRTUAL (PC I META QUEST WEBXR)",
        "how_lines": [
            "• En entrar al visor VR tries idioma (Català, Castellano, Euskara, Galego o English), ruta (1912 o Avui/11J) i guia.",
            "• Els guies caminen davant teu pels carrers reals de 1912 i creuen portes obertes (prem [G] per avançar).",
            "• Controls: [WASD] caminar · [V] 1a/3a Pers. · [O] Aèria · [E] Portó · [T] Raigs X · [N] Nit · [B]/[C] Panells.",
        ],
        "r1_pill": "RUTA 1 · 12 PARADES",
        "r1_short": "Fàbrica Tèxtil de 1912",
        "r2_pill": "RUTA 2 · 10 PARADES",
        "r2_short": "Can Batlló Avui i l'11J (2011)",
        "r1_kicker": "RUTA 1 · IMMERSIÓ HISTÒRICA A SOBRINOS DE JUAN BATLLÓ (1880–1912)",
        "r1_title": "Fàbrica Tèxtil Original de 1912 (12 Parades)",
        "r1_sub": "Recorregut a peu pels Carrers dels 5 Continents, telers, blanqueig, calderes, voltes catalanes, sheds i Canal de la Infanta",
        "r1_run": "RUTA 1 · Fàbrica Tèxtil Original de Can Batlló (1880–1912) · Guió literal de locució VR (Català)",
        "r2_kicker": "RUTA 2 · RECUPERACIÓ VEÏNAL DE L'11 DE JUNY DE 2011 I USOS ACTUALS",
        "r2_title": "Can Batlló Avui i l'11J de 2011 (10 Parades)",
        "r2_sub": "Àrea de Joc (Antic Bloc 12), Bloc 11 (Bar, Biblioteca i Ala Sud), Fundació Salvador Seguí, BLOC4BCN, EMAV, futur Arxiu i Parc",
        "r2_run": "RUTA 2 · Can Batlló Avui i Recuperació de l'11 de Juny de 2011 · Guió literal de locució VR (Català)",
        "intro_box_hdr": "SALUTACIÓ INICIAL DELS GUIES A LA PARADA 1 (S'INSEREIX A L'INICI DE LA LOCUCIÓ)",
        "intro_placeholder": "[Salutació inicial del guia escollit: Joan o Laia]",
        "gate_open": "Portó: Obert",
        "gate_closed": "Portó: Tancat",
        "xray": "Mode Raigs X [T]",
        "night": "Torn de Nit [N]",
        "footer_left": "Can Batlló (La Bordeta, Barcelona) · Guió literal de locució VR (Català) · https://canbatllo.netlify.app",
        "footer_page": "Pàgina {p} de {t}",
    },
    "es": {
        "lang_label": "Castellano",
        "cover_kicker": "PATRIMONIO INDUSTRIAL DE BARCELONA · LA BORDETA (SANTS-MONTJUÏC)",
        "cover_title": "Guión Oficial de las Dos Visitas Guiadas VR",
        "cover_sub": "Can Batlló: Fábrica Textil Original (1912)  +  Recuperación del 11J (2011) y Usos Actuales",
        "cover_note1": "Texto literal exacto locutado por Maestro Joan y Laia en https://canbatllo.netlify.app/vr/visita.html",
        "cover_note2": "Edición en Castellano · También disponible en Català, Euskara, Galego y English",
        "how_title": "CÓMO SEGUIR LAS VISITAS EN REALIDAD VIRTUAL (PC Y META QUEST WEBXR)",
        "how_lines": [
            "• Al entrar al visor VR eliges idioma (Català, Castellano, Euskara, Galego o English), ruta (1912 u Hoy/11J) y guía.",
            "• Los guías caminan delante de ti por las calles reales de 1912 y cruzan puertas abiertas (pulsa [G] para avanzar).",
            "• Controles: [WASD] caminar · [V] 1ª/3ª Pers. · [O] Aérea · [E] Portón · [T] Rayos X · [N] Noche · [B]/[C] Paneles.",
        ],
        "r1_pill": "RUTA 1 · 12 PARADAS",
        "r1_short": "Fábrica Textil de 1912",
        "r2_pill": "RUTA 2 · 10 PARADAS",
        "r2_short": "Can Batlló Hoy y el 11J (2011)",
        "r1_kicker": "RUTA 1 · INMERSIÓN HISTÓRICA EN SOBRINOS DE JUAN BATLLÓ (1880–1912)",
        "r1_title": "Fábrica Textil Original de 1912 (12 Paradas)",
        "r1_sub": "Recorrido a pie por las Calles de los 5 Continentes, telares, blanqueo, calderas, voltes catalanes, sheds y Canal de la Infanta",
        "r1_run": "RUTA 1 · Fábrica Textil Original de Can Batlló (1880–1912) · Guión literal de locución VR (Castellano)",
        "r2_kicker": "RUTA 2 · RECUPERACIÓN VECINAL DEL 11 DE JUNIO DE 2011 Y USOS ACTUALES",
        "r2_title": "Can Batlló Hoy y el 11J de 2011 (10 Paradas)",
        "r2_sub": "Zona de Juego (Antic Bloc 12), Bloc 11 (Bar, Biblioteca y Ala Sur), Fundació Salvador Seguí, BLOC4BCN, EMAV, futuro Arxiu y Parc",
        "r2_run": "RUTA 2 · Can Batlló Hoy y Recuperación del 11 de Junio de 2011 · Guión literal de locución VR (Castellano)",
        "intro_box_hdr": "SALUDO INICIAL DE LOS GUÍAS EN LA PARADA 1 (SE INSERTA AL INICIO DE LA LOCUCIÓN)",
        "intro_placeholder": "[Saludo inicial del guía elegido: Joan o Laia]",
        "gate_open": "Portón: Abierto",
        "gate_closed": "Portón: Cerrado",
        "xray": "Modo Rayos X [T]",
        "night": "Turno de Noche [N]",
        "footer_left": "Can Batlló (La Bordeta, Barcelona) · Guión literal de locución VR (Castellano) · https://canbatllo.netlify.app",
        "footer_page": "Página {p} de {t}",
    },
    "eu": {
        "lang_label": "Euskara",
        "cover_kicker": "BARTZELONAKO INDUSTRIA-ONDAREA · LA BORDETA (SANTS-MONTJUÏC)",
        "cover_title": "Bi VR Bisita Gidatuen Gidoi Ofiziala",
        "cover_sub": "Can Batlló: 1912ko Ehungintza-Fabrika  +  2011ko Ekainaren 11 eta Egungo Erabilerak",
        "cover_note1": "Joan Maisuak eta Laiak https://canbatllo.netlify.app/vr/visita.html gunean irakurritako testu literala",
        "cover_note2": "Euskarazko edizioa · Català, Castellano, Galego eta English hizkuntzetan ere eskuragarri",
        "how_title": "NOLA JARRAITU BISITAK ERREALITATE BIRTUALEAN (PC ETA META QUEST WEBXR)",
        "how_lines": [
            "• VR ikustailean sartzean hizkuntza (Català, Castellano, Euskara, Galego edo English), ibilbidea eta gidaria aukeratzen dituzu.",
            "• Gidariak zure aurretik oinez doaz 1912ko kale errealetan eta ate irekietatik (sakatu [G] aurrera egiteko).",
            "• Kontrolak: [WASD] ibili · [V] 1./3. Perts. · [O] Airekoa · [E] Atetzarra · [T] X Izpiak · [N] Gaua · [B]/[C] Panelak.",
        ],
        "r1_pill": "1. IBILBIDEA · 12 GELDIALDI",
        "r1_short": "1912ko Ehungintza-Fabrika",
        "r2_pill": "2. IBILBIDEA · 10 GELDIALDI",
        "r2_short": "Can Batlló Gaur eta 2011ko 11J",
        "r1_kicker": "1. IBILBIDEA · MURGILTZE HISTORIKOA SOBRINOS DE JUAN BATLLÓ FABRIKAN (1880–1912)",
        "r1_title": "1912ko Jatorrizko Ehungintza-Fabrika (12 Geldialdi)",
        "r1_sub": "Oinezko ibilbidea 5 Kontinenteetako Kaleetan, ehungailuetan, zuritzean, galdaretan, kataluniar gangetan, sheds-etan eta Infantaren Ubidean",
        "r1_run": "1. IBILBIDEA · Can Batllóko Jatorrizko Fabrika (1880–1912) · VR lokuzio-gidoi literala (Euskara)",
        "r2_kicker": "2. IBILBIDEA · 2011KO EKAINAREN 11KO AUZO-BERRESKURAPENA ETA EGUNGO ERABILERAK",
        "r2_title": "Can Batlló Gaur eta 2011ko 11J (10 Geldialdi)",
        "r2_sub": "Jolas-gunea (Antzinako Bloc 12), Bloc 11 (Taberna, Liburutegia eta Hego Hegala), Fundació Salvador Seguí, BLOC4BCN, EMAV, Artxiboa eta Parkea",
        "r2_run": "2. IBILBIDEA · Can Batlló Gaur eta 2011ko Ekainaren 11 · VR lokuzio-gidoi literala (Euskara)",
        "intro_box_hdr": "GIDARIEN HASIERAKO AGURRA 1. GELDIALDIA HASITA (LOKUZIOAREN HASIERAN TXERTATZEN DA)",
        "intro_placeholder": "[Aukeratutako gidariaren agurra: Joan edo Laia]",
        "gate_open": "Atetzarra: Irekita",
        "gate_closed": "Atetzarra: Itxita",
        "xray": "X Izpi Modua [T]",
        "night": "Gaueko Txanda [N]",
        "footer_left": "Can Batlló (La Bordeta, Bartzelona) · VR lokuzio-gidoi literala (Euskara) · https://canbatllo.netlify.app",
        "footer_page": "{p}. orrialdea / {t}",
    },
    "gl": {
        "lang_label": "Galego",
        "cover_kicker": "PATRIMONIO INDUSTRIAL DE BARCELONA · LA BORDETA (SANTS-MONTJUÏC)",
        "cover_title": "Guión Oficial das Dúas Visitas Guiadas VR",
        "cover_sub": "Can Batlló: Fábrica Téxtil Orixinal (1912)  +  Recuperación do 11X (2011) e Usos Actuais",
        "cover_note1": "Texto literal exacto locutado por Mestre Joan e Laia en https://canbatllo.netlify.app/vr/visita.html",
        "cover_note2": "Edición en Galego · Tamén dispoñible en Català, Castellano, Euskara e English",
        "how_title": "COMO SEGUIR AS VISITAS EN REALIDADE VIRTUAL (PC E META QUEST WEBXR)",
        "how_lines": [
            "• Ao entrar no visor VR escolles idioma (Català, Castellano, Euskara, Galego ou English), ruta (1912 ou Hoxe/11X) e guía.",
            "• Os guías camiñan diante túa polas rúas reais de 1912 e cruzan portas abertas (preme [G] para avanzar).",
            "• Controis: [WASD] camiñar · [V] 1ª/3ª Pers. · [O] Aérea · [E] Portón · [T] Raios X · [N] Noite · [B]/[C] Paneis.",
        ],
        "r1_pill": "RUTA 1 · 12 PARADAS",
        "r1_short": "Fábrica Téxtil de 1912",
        "r2_pill": "RUTA 2 · 10 PARADAS",
        "r2_short": "Can Batlló Hoxe e o 11X (2011)",
        "r1_kicker": "RUTA 1 · INMERSIÓN HISTÓRICA EN SOBRINOS DE JUAN BATLLÓ (1880–1912)",
        "r1_title": "Fábrica Téxtil Orixinal de 1912 (12 Paradas)",
        "r1_sub": "Percorrido a pé polas Rúas dos 5 Continentes, teares, branqueo, caldeiras, bóvedas catalás, sheds e Canle da Infanta",
        "r1_run": "RUTA 1 · Fábrica Téxtil Orixinal de Can Batlló (1880–1912) · Guión literal de locución VR (Galego)",
        "r2_kicker": "RUTA 2 · RECUPERACIÓN VECIÑAL DO 11 DE XUÑO DE 2011 E USOS ACTUAIS",
        "r2_title": "Can Batlló Hoxe e o 11X de 2011 (10 Paradas)",
        "r2_sub": "Área de Xogo (Antigo Bloc 12), Bloc 11 (Bar, Biblioteca e Á Sur), Fundació Salvador Seguí, BLOC4BCN, EMAV, futuro Arquivo e Parque",
        "r2_run": "RUTA 2 · Can Batlló Hoxe e Recuperación do 11 de Xuño de 2011 · Guión literal de locución VR (Galego)",
        "intro_box_hdr": "SAÚDO INICIAL DOS GUÍAS NA PARADA 1 (INSÍRESE AO INICIO DA LOCUCIÓN)",
        "intro_placeholder": "[Saúdo inicial do guía escollido: Joan ou Laia]",
        "gate_open": "Portón: Aberto",
        "gate_closed": "Portón: Pechado",
        "xray": "Modo Raios X [T]",
        "night": "Quenda de Noite [N]",
        "footer_left": "Can Batlló (La Bordeta, Barcelona) · Guión literal de locución VR (Galego) · https://canbatllo.netlify.app",
        "footer_page": "Páxina {p} de {t}",
    },
    "en": {
        "lang_label": "English",
        "cover_kicker": "BARCELONA INDUSTRIAL HERITAGE · LA BORDETA (SANTS-MONTJUÏC)",
        "cover_title": "Official Script of Both VR Guided Tours",
        "cover_sub": "Can Batlló: Original 1912 Textile Factory  +  11 June 2011 Takeover & Today's Uses",
        "cover_note1": "Exact verbatim voice script narrated by Master Joan and Laia at https://canbatllo.netlify.app/vr/visita.html",
        "cover_note2": "English Edition · Also available in Català, Castellano, Euskara and Galego",
        "how_title": "HOW TO FOLLOW THE TOURS IN VIRTUAL REALITY (DESKTOP & META QUEST WEBXR)",
        "how_lines": [
            "• Upon entering the VR viewer choose language (Català, Castellano, Euskara, Galego or English), route and guide.",
            "• Guides walk ahead of you along the real 1912 streets and through open doorways (press [G] to advance).",
            "• Controls: [WASD] walk · [V] 1st/3rd Pers. · [O] Aerial · [E] Gate · [T] X-Ray · [N] Night · [B]/[C] Panels.",
        ],
        "r1_pill": "ROUTE 1 · 12 STOPS",
        "r1_short": "1912 Textile Factory",
        "r2_pill": "ROUTE 2 · 10 STOPS",
        "r2_short": "Can Batlló Today & 11J (2011)",
        "r1_kicker": "ROUTE 1 · HISTORICAL IMMERSION IN SOBRINOS DE JUAN BATLLÓ (1880–1912)",
        "r1_title": "Original 1912 Textile Factory (12 Stops)",
        "r1_sub": "Walking tour through the Streets of the 5 Continents, looms, bleaching, boilers, Catalan vaults, sheds and Canal de la Infanta",
        "r1_run": "ROUTE 1 · Original Can Batlló Textile Factory (1880–1912) · Verbatim VR Narration Script (English)",
        "r2_kicker": "ROUTE 2 · 11 JUNE 2011 NEIGHBOURHOOD TAKEOVER & PRESENT-DAY USES",
        "r2_title": "Can Batlló Today & 11 June 2011 (10 Stops)",
        "r2_sub": "Playground (Former Bloc 12), Bloc 11 (Bar, Library & South Wing), Fundació Salvador Seguí, BLOC4BCN, EMAV, future Archive & Park",
        "r2_run": "ROUTE 2 · Can Batlló Today & 11 June 2011 Takeover · Verbatim VR Narration Script (English)",
        "intro_box_hdr": "GUIDE OPENING GREETING AT STOP 1 (SPOKEN AT THE START OF THE NARRATION)",
        "intro_placeholder": "[Opening greeting from chosen guide: Joan or Laia]",
        "gate_open": "Gate: Open",
        "gate_closed": "Gate: Closed",
        "xray": "X-Ray Mode [T]",
        "night": "Night Shift [N]",
        "footer_left": "Can Batlló (La Bordeta, Barcelona) · Verbatim VR Narration Script (English) · https://canbatllo.netlify.app",
        "footer_page": "Page {p} of {t}",
    },
}


def load_all_languages_data():
    """Carga GUIDES, TOUR_STOPS, TOUR_STOPS_ACTUAL (es) + GUIDE_I18N y STOP_TRANSLATIONS (ca, eu, gl, en)."""
    node_code = r"""
import fs from 'fs';
import { GUIDE_I18N, STOP_TRANSLATIONS } from './web_publica/vr/tour_i18n.js';

const src = fs.readFileSync(process.argv[1], 'utf8');
const cutIdx = src.indexOf('function createGuideAvatar');
const dataOnly = src
  .slice(0, cutIdx)
  .replace(/import[\s\S]*?;\n/g, '')
  .replace(/export const /g, 'const ')
  + '\nreturn { GUIDES, TOUR_STOPS, TOUR_STOPS_ACTUAL };';
const base = (new Function(dataOnly))();

const out = {};
for (const lang of ['ca', 'es', 'eu', 'gl', 'en']) {
  const guides = {};
  for (const gk of ['joan', 'laia']) {
    guides[gk] = { ...base.GUIDES[gk], ...(GUIDE_I18N[lang]?.[gk] || {}) };
  }
  const mapStop = (st) => {
    const tr = STOP_TRANSLATIONS[lang]?.[st.id];
    return tr ? { ...st, badge: tr.badge, title: tr.title, keyFacts: tr.keyFacts, speech: tr.speech } : st;
  };
  out[lang] = {
    GUIDES: guides,
    TOUR_STOPS: base.TOUR_STOPS.map(mapStop),
    TOUR_STOPS_ACTUAL: base.TOUR_STOPS_ACTUAL.map(mapStop),
  };
}
console.log(JSON.stringify(out));
"""
    res = subprocess.run(
        ["node", "--input-type=module", "-e", node_code, GUIDED_JS],
        cwd=BASE_DIR,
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
    ax.text(14, 287.5, title_text, color="#F8FAFC", fontsize=8.6, fontweight="bold", va="center")


def draw_footer(ax, page_num, total_pages, ui):
    ax.plot([14, 196], [13.5, 13.5], color="#DFD6C8", linewidth=0.7)
    ax.text(14, 8.5, ui["footer_left"], color="#6B7280", fontsize=7.4, ha="left", va="center")
    ax.text(196, 8.5, ui["footer_page"].format(p=page_num, t=total_pages),
            color="#374151", fontsize=7.8, fontweight="bold", ha="right", va="center")


def format_scene_tags(stop, ui):
    tags = [ui["gate_open"] if stop.get("openMainGate") else ui["gate_closed"]]
    if stop.get("openRoofs"):
        tags.append(ui["xray"])
    if stop.get("nightMode"):
        tags.append(ui["night"])
    return "  ·  ".join(tags)


def measure_stop_card(stop, is_first, ui):
    speech = stop["speech"]
    if is_first:
        speech = speech.replace("__INTRO__", ui["intro_placeholder"])
    speech_lines = textwrap.wrap(f"«{speech}»", width=90)
    fact_lines = []
    for f in stop.get("keyFacts", []):
        fact_lines.extend(textwrap.wrap(f, width=90))
    h = 16.8 + len(fact_lines) * 3.85 + 4.5 + len(speech_lines) * 4.35 + 4.5
    return h, fact_lines, speech_lines


def draw_stop_card(ax, y_top, idx_num, stop, fact_lines, speech_lines, accent_hex, badge_bg, soft_bg, ui):
    h, _, _ = measure_stop_card(stop, idx_num == 1, ui)
    ax.add_patch(FancyBboxPatch(
        (14, y_top - h), 182, h,
        boxstyle="round,pad=0.8,rounding_size=2.6",
        facecolor="#FFFFFF", edgecolor="#DDD4C5", linewidth=0.95,
    ))
    ax.add_patch(FancyBboxPatch(
        (14.2, y_top - h + 0.5), 2.0, h - 1.0,
        boxstyle="round,pad=0.0,rounding_size=1.0",
        facecolor=accent_hex, edgecolor="none",
    ))
    ax.add_patch(FancyBboxPatch(
        (19.5, y_top - 10.2), 10.5, 7.6,
        boxstyle="round,pad=0.25,rounding_size=1.6",
        facecolor=accent_hex, edgecolor="none",
    ))
    ax.text(24.75, y_top - 6.4, f"{idx_num:02d}", color="#FFFFFF", fontsize=9.5, fontweight="bold", ha="center", va="center")
    ax.text(33, y_top - 4.7, stop["badge"].upper(), color=accent_hex, fontsize=7.5, fontweight="bold", va="center")
    ax.text(192.5, y_top - 4.7, format_scene_tags(stop, ui), color="#64748B", fontsize=7.0, ha="right", va="center")
    title_fs = 10.4 if len(stop["title"]) <= 60 else 9.5
    ax.text(33, y_top - 10.2, stop["title"], color="#111827", fontsize=title_fs, fontweight="bold", va="center")

    facts_h = len(fact_lines) * 3.85 + 2.4
    facts_top = y_top - 14.8
    ax.add_patch(FancyBboxPatch(
        (19.5, facts_top - facts_h), 173, facts_h,
        boxstyle="round,pad=0.3,rounding_size=1.6",
        facecolor=soft_bg, edgecolor=badge_bg, linewidth=0.65,
    ))
    fy = facts_top - 3.0
    for fl in fact_lines:
        ax.text(22.0, fy, fl, color="#1E293B", fontsize=7.75, va="center")
        fy -= 3.85

    sy = facts_top - facts_h - 4.5
    for sl in speech_lines:
        ax.text(20.0, sy, sl, color="#1F2937", fontsize=8.5, va="center")
        sy -= 4.35

    return h


def draw_intro_box(ax, y_top, guides, is_actual, accent_hex, soft_bg, ui):
    joan = guides["joan"]
    laia = guides["laia"]
    j_title = joan["panelTitleActual"] if is_actual else joan["panelTitle"]
    j_txt = joan["welcomeIntroActual"] if is_actual else joan["welcomeIntro"]
    l_title = laia["panelTitleActual"] if is_actual else laia["panelTitle"]
    l_txt = laia["welcomeIntroActual"] if is_actual else laia["welcomeIntro"]

    j_lines = textwrap.wrap(f"«{j_txt}»", width=86)
    l_lines = textwrap.wrap(f"«{l_txt}»", width=86)
    h = 12.0 + (4.5 + len(j_lines) * 4.1) + 4.0 + (4.5 + len(l_lines) * 4.1) + 3.5

    ax.add_patch(FancyBboxPatch(
        (14, y_top - h), 182, h,
        boxstyle="round,pad=0.8,rounding_size=2.6",
        facecolor=soft_bg, edgecolor=accent_hex, linewidth=1.0,
    ))
    ax.text(19, y_top - 5.2, ui["intro_box_hdr"], color=accent_hex, fontsize=7.6, fontweight="bold", va="center")

    cy = y_top - 11.2
    ax.text(19, cy, f"• {j_title}:", color="#111827", fontsize=8.3, fontweight="bold", va="center")
    cy -= 4.3
    for ln in j_lines:
        ax.text(22, cy, ln, color="#334155", fontsize=8.1, style="italic", va="center")
        cy -= 4.1

    cy -= 2.2
    ax.text(19, cy, f"• {l_title}:", color="#111827", fontsize=8.3, fontweight="bold", va="center")
    cy -= 4.3
    for ln in l_lines:
        ax.text(22, cy, ln, color="#334155", fontsize=8.1, style="italic", va="center")
        cy -= 4.1

    return h


def build_route_pages(route_cfg, guides, ui):
    pages = []
    stops = route_cfg["stops"]
    accent = route_cfg["accent"]
    badge_bg = route_cfg["badge_bg"]
    soft_bg = route_cfg["soft_bg"]
    is_actual = route_cfg["is_actual"]

    fig, ax = new_page()
    ax.add_patch(Rectangle((0, 250), 210, 47, facecolor=route_cfg["banner_bg"], edgecolor="none"))
    ax.add_patch(Rectangle((0, 248.8), 210, 1.2, facecolor=accent, edgecolor="none"))
    ax.text(16, 287.5, route_cfg["kicker"], color=route_cfg["kicker_col"], fontsize=8.0, fontweight="bold")
    ax.text(16, 274.0, route_cfg["title"], color="#FFFFFF", fontsize=15.6, fontweight="bold")
    sub_lines = textwrap.wrap(route_cfg["subtitle"], width=92)
    for k, sl in enumerate(sub_lines[:2]):
        ax.text(16, 263.5 - k * 4.8, sl, color="#E2E8F0", fontsize=8.2)

    y = 242.5
    intro_h = draw_intro_box(ax, y, guides, is_actual, accent, soft_bg, ui)
    y -= (intro_h + 6.5)

    for idx_num, stop in enumerate(stops, start=1):
        card_h, fact_lines, speech_lines = measure_stop_card(stop, idx_num == 1, ui)
        if y - card_h < 18.0:
            pages.append((fig, ax))
            fig, ax = new_page()
            draw_header_bar(ax, route_cfg["running_header"], accent, route_cfg["banner_bg"])
            y = 272.0
        draw_stop_card(ax, y, idx_num, stop, fact_lines, speech_lines, accent, badge_bg, soft_bg, ui)
        y -= (card_h + 6.0)

    pages.append((fig, ax))
    return pages


def build_cover_page(data, ui):
    fig, ax = new_page()
    ax.add_patch(Rectangle((0, 232), 210, 65, facecolor="#0F172A", edgecolor="none"))
    ax.add_patch(Rectangle((0, 230.5), 210, 1.5, facecolor="#F59E0B", edgecolor="none"))
    ax.text(16, 282, ui["cover_kicker"], color="#FDE68A", fontsize=8.4, fontweight="bold")
    ax.text(16, 265, ui["cover_title"], color="#FFFFFF", fontsize=19.5, fontweight="bold")
    ax.text(16, 253, ui["cover_sub"], color="#CBD5E1", fontsize=9.8, fontweight="bold")
    ax.text(16, 243.5, ui["cover_note1"], color="#94A3B8", fontsize=7.9)
    ax.text(16, 237.8, ui["cover_note2"], color="#94A3B8", fontsize=7.9)

    ax.add_patch(FancyBboxPatch(
        (14, 198), 182, 26.5,
        boxstyle="round,pad=0.8,rounding_size=2.6",
        facecolor="#FFFFFF", edgecolor="#DDD4C5", linewidth=0.95,
    ))
    ax.text(19, 220.0, ui["how_title"], color="#A64B38", fontsize=8.0, fontweight="bold", va="center")
    cy = 213.6
    for ln in ui["how_lines"]:
        ax.text(19, cy, ln, color="#334155", fontsize=7.45, va="center")
        cy -= 4.8

    # Columna izquierda: Ruta 1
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
    ax.text(18.5, 185.5, ui["r1_pill"], color="#FDE68A", fontsize=7.8, fontweight="bold", va="center")
    ax.text(18.5, 178.5, ui["r1_short"], color="#FFFFFF", fontsize=11.2, fontweight="bold", va="center")

    y1 = 167.5
    for i, st in enumerate(data["TOUR_STOPS"], start=1):
        t_lines = textwrap.wrap(st["title"], width=41)
        ax.text(18.2, y1, f"{i:02d}.", color="#A64B38", fontsize=8.0, fontweight="bold", va="top")
        for k, tl in enumerate(t_lines[:2]):
            ax.text(24.5, y1 - k * 3.55, tl, color="#1F2937", fontsize=7.65, fontweight="bold" if k == 0 else "normal", va="top")
        y1 -= (6.2 + (len(t_lines[:2]) - 1) * 3.55 + 1.85)

    # Columna derecha: Ruta 2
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
    ax.text(112.0, 185.5, ui["r2_pill"], color="#A7F3D0", fontsize=7.8, fontweight="bold", va="center")
    ax.text(112.0, 178.5, ui["r2_short"], color="#FFFFFF", fontsize=10.8, fontweight="bold", va="center")

    y2 = 167.5
    for i, st in enumerate(data["TOUR_STOPS_ACTUAL"], start=1):
        t_lines = textwrap.wrap(st["title"], width=41)
        ax.text(111.7, y2, f"{i:02d}.", color="#047857", fontsize=8.0, fontweight="bold", va="top")
        for k, tl in enumerate(t_lines[:2]):
            ax.text(118.0, y2 - k * 3.65, tl, color="#1F2937", fontsize=7.75, fontweight="bold" if k == 0 else "normal", va="top")
        y2 -= (7.6 + (len(t_lines[:2]) - 1) * 3.65 + 2.35)

    return [(fig, ax)]


def generate_pdf_for_lang(lang, data):
    ui = PDF_UI[lang]
    route1_cfg = {
        "is_actual": False,
        "stops": data["TOUR_STOPS"],
        "banner_bg": "#181E2B",
        "accent": "#A64B38",
        "badge_bg": "#E8D2C5",
        "soft_bg": "#FDF7F4",
        "kicker": ui["r1_kicker"],
        "kicker_col": "#FDE68A",
        "title": ui["r1_title"],
        "subtitle": ui["r1_sub"],
        "running_header": ui["r1_run"],
    }
    route2_cfg = {
        "is_actual": True,
        "stops": data["TOUR_STOPS_ACTUAL"],
        "banner_bg": "#06362C",
        "accent": "#047857",
        "badge_bg": "#A7F3D0",
        "soft_bg": "#F2FBF7",
        "kicker": ui["r2_kicker"],
        "kicker_col": "#6EE7B7",
        "title": ui["r2_title"],
        "subtitle": ui["r2_sub"],
        "running_header": ui["r2_run"],
    }

    all_pages = []
    all_pages.extend(build_cover_page(data, ui))
    all_pages.extend(build_route_pages(route1_cfg, data["GUIDES"], ui))
    all_pages.extend(build_route_pages(route2_cfg, data["GUIDES"], ui))

    out_web = os.path.join(WEB_DOCS_DIR, f"Guion_Visita_Guiada_Can_Batllo_{lang}.pdf")
    out_doc = os.path.join(DOCS_DIR, f"04_Guion_Locucion_Visita_Guiada_VR_{lang}.pdf")

    total_pages = len(all_pages)
    with PdfPages(out_web) as pdf:
        for idx, (fig, ax) in enumerate(all_pages, start=1):
            draw_footer(ax, idx, total_pages, ui)
            pdf.savefig(fig)
            plt.close(fig)

    shutil.copy2(out_web, out_doc)
    if lang == "es":
        shutil.copy2(out_web, os.path.join(WEB_DOCS_DIR, "Guion_Visita_Guiada_Can_Batllo.pdf"))
        shutil.copy2(out_web, os.path.join(DOCS_DIR, "04_Guion_Locucion_Visita_Guiada_VR.pdf"))
    print(f"  ✓ [{lang.upper()}] {ui['lang_label']:10s} -> {total_pages} páginas ({os.path.basename(out_web)})")


def main():
    os.makedirs(WEB_DOCS_DIR, exist_ok=True)
    os.makedirs(DOCS_DIR, exist_ok=True)

    all_data = load_all_languages_data()
    print("Generando guiones PDF completos (2 rutas · 22 paradas literales) en los 5 idiomas:")
    for lang in ["ca", "es", "eu", "gl", "en"]:
        generate_pdf_for_lang(lang, all_data[lang])


if __name__ == "__main__":
    main()
