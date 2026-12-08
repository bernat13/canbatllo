#!/usr/bin/env python3
"""
Genera el PDF imprimible del Guión de Locución de la Visita Guiada VR
("Fábrica Original de Can Batlló · 1880–1912 · La Bordeta, Barcelona").

Guarda copias idénticas en:
  - web_publica/assets/docs/Guion_Visita_Guiada_Can_Batllo.pdf
  - docs/04_Guion_Locucion_Visita_Guiada_VR.pdf
"""

import os
import shutil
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
OUT_WEB = os.path.join(BASE_DIR, "web_publica", "assets", "docs", "Guion_Visita_Guiada_Can_Batllo.pdf")
OUT_DOC = os.path.join(BASE_DIR, "docs", "04_Guion_Locucion_Visita_Guiada_VR.pdf")

STOPS = [
    ("01", "PARADA 01 · 1878–1880", "Portón de C/ Constitución: Nace Sobrinos de Juan Batlló",
     "«Estamos ante el portón de hierro de la Calle de la Constitución. En enero de 1878, Joan Batlló compró aquí la finca agrícola de Can Mangala. El ingeniero Juan Antonio Molinero firmó el proyecto en marzo de 1878, rodeando el recinto con este muro de ladrillo de 2,45 metros. En 1880 la fábrica abrió sus puertas.»"),
    ("02", "PARADA 02 · CALLES DE LOS 5 CONTINENTES", "Calle de África, Calle de Oceanía y Red de Vagonetas (1912)",
     "«Cruzamos la estrecha Calle de África —entre Portería y el Gran Almacén de Algodón— hasta la Calle de Oceanía, bajo la pasarela elevada. Para evitar chispas junto al algodón, dentro no entran locomotoras de carbón: los vagones los arrastran caballos de tiro y los obreros empujan vagonetas a mano hasta el pasillo interior detrás del almacén.»"),
    ("03", "PARADA 03 · GRAN NAVE CENTRAL (#45–53)", "Interior de la Gran Nave Central de Hilados y Tejidos",
     "«Entramos en el corazón de Sobrinos de Juan Batlló: la Gran Nave Central de Hilados y Tejidos (1880). Observad las hileras de telares mecánicos Lancashire: las correas de cuero bajan desde los embarrados giratorios del techo, mientras los lizos suben y bajan y las lanzaderas cruzan la urdimbre entre columnas de hierro fundido.»"),
    ("04", "PARADA 04 · GRAN NAVE CENTRAL (RAYOS X)", "Las Tejedoras de La Bordeta, Galerías y Linterna Cenital",
     "«Hemos levantado las cubiertas en modo Rayos X para ver toda la sala de telares y sus galerías superiores. Las mujeres y jóvenes de La Bordeta y Sants atienden varios telares en jornadas de 65 horas semanales. En la cumbrera, la linterna acristalada aporta luz natural y evacúa el calor y la borra de algodón.»"),
    ("05", "PARADA 05 · NAVES SUR (#22–31)", "Naves de Blanqueo y Tintes: El Ciclo del Agua",
     "«Cruzamos la Calle de América para entrar en las Naves Sur de Blanqueo y Tintes. Nada más salir de los telares, el algodón crudo llega a estas ocho pilas de piedra alimentadas con agua del Canal de la Infanta para el lavado jabonoso y los baños de tinte añil.»"),
    ("06", "PARADA 06 · CASA DE CALDERAS (NOCHE)", "Sala de Calderas, Máquina Corliss y Chimenea Octogonal (b)",
     "«Entramos en la Casa de Calderas en turno de noche. Los fogoneros alimentan las dos calderas Lancashire de carbón. El vapor acciona el pistón y el volante de 4 metros que mueve los embarrados y la dinamo, enviando el humo a la chimenea octogonal de 35 metros rodeada por la curva en S de las vías.»"),
    ("07", "PARADA 07 · NAVE DE ESTAMPADOS (#55 · 1883)", "Nave de Estampación y Aprestos: Volta Catalana y Cerchas",
     "«Estamos en la nave gemela de Estampación y Aprestos (1883) junto a la Calle de Asia. Levantad la vista para ver sus bóvedas catalanas de ladrillo en planta baja y las cerchas Polonceau de madera y hierro arriba. Esta sección obtuvo la Medalla de Plata en la Exposición Universal de 1888.»"),
    ("08", "PARADA 08 · PATIO NORESTE (1912)", "Torre del Agua, Subestación y Paso al Camino de Hierro",
     "«Salimos al Patio Noreste junto a la Torre del Depósito de Agua, la subestación eléctrica y los almacenes 56 a 60. Frente a nosotros se abre el único paso ferroviario del muro este hacia el Camino de Hierro de la Magòria, recién inaugurado en 1912.»"),
    ("09", "PARADA 09 · NAVES EN SHEDS (#63)", "Nave de Tejeduría en Dientes de Sierra (Sheds)",
     "«Entramos en la nave de cubiertas en dientes de sierra (sheds) al norte de la Calle de Europa. Los lucernarios inclinados al norte permiten trabajar todo el día con luz natural uniforme y sin deslumbramientos sobre los hilos del algodón.»"),
    ("10", "PARADA 10 · GRAN ALMACÉN DE ALGODÓN (#62)", "Almacén de Algodón, Clasificación y Pasillo Ferroviario 12'",
     "«Entramos en el Gran Almacén de Algodón y Expedición (#62), entre la Calle de África y la Calle de Oceanía. Aquí se apilan las balas de algodón llegadas del puerto y se doblan las piezas acabadas. Detrás de su muro oeste discurre el pasillo interior 12' de vagonetas a mano.»"),
    ("11", "PARADA 11 · CALLE DE EUROPA Y TALLERES NORTE", "Calle de Europa, Nave de Repaso (#8–11) y Virgen del Rosario",
     "«Salimos a la estrecha Calle de Europa. A nuestra derecha se alza la Nave de Repaso y Clasificación (1902), y más al norte, a lo largo de la Calle de la Virgen del Rosario, se alinean los pequeños talleres compartimentados de carpintería, forja, reparación de telares y recambios.»"),
    ("12", "PARADA 12 · PASEO SUR Y CANAL DE LA INFANTA", "Paseo Sur, Horts de Can Mangala y Canal de la Infanta (1820)",
     "«Terminamos nuestro recorrido por la fábrica de 1912 junto al Paseo Sur, los huertos de Can Mangala y el Canal de la Infanta (1820). Sin esta agua no habrían existido las calderas ni el blanqueo. Explora libremente las calles de 1912, levanta los tejados con T o activa la orientación actual con C.»"),
]


def new_page():
    fig = plt.figure(figsize=(210 / 25.4, 297 / 25.4))
    ax = fig.add_axes([0, 0, 1, 1])
    ax.set_xlim(0, 210)
    ax.set_ylim(0, 297)
    ax.axis("off")
    ax.add_patch(Rectangle((0, 0), 210, 297, facecolor="#FAF7F2", edgecolor="none"))
    return fig, ax


def main():
    os.makedirs(os.path.dirname(OUT_WEB), exist_ok=True)
    os.makedirs(os.path.dirname(OUT_DOC), exist_ok=True)

    with PdfPages(OUT_WEB) as pdf:
        # 12 paradas repartidas limpiamente en 3 páginas (3 + 4 + 5 -> mejor 4 páginas: 3 + 3 + 3 + 3!)
        chunks = [STOPS[0:3], STOPS[3:6], STOPS[6:9], STOPS[9:12]]
        total_p = len(chunks)
        for page_idx, group in enumerate(chunks, start=1):
            fig, ax = new_page()
            if page_idx == 1:
                ax.add_patch(Rectangle((0, 250), 210, 47, facecolor="#121824", edgecolor="none"))
                ax.text(16, 282, "PATRIMONIO INDUSTRIAL DE BARCELONA · LA BORDETA", color="#FDE68A", fontsize=8.5, fontweight="bold")
                ax.text(16, 269, "Guión de la Visita Guiada VR: Can Batlló (1880–1912)", color="#FFFFFF", fontsize=17, fontweight="bold")
                ax.text(16, 258, "Guías: Maestro Joan (Encargado de Telares) y Laia (Arquitecta e Historiadora) · 12 Paradas (Todas las Naves)",
                        color="#CBD5E1", fontsize=9.2)
                y = 238.0
            else:
                ax.add_patch(Rectangle((0, 281), 210, 16, facecolor="#121824", edgecolor="none"))
                ax.text(16, 287, f"Guión de Visita Guiada VR · Fábrica Original de Can Batlló (1880–1912) · Pág. {page_idx}/{total_p}",
                        color="#FDE68A", fontsize=9, fontweight="bold")
                y = 270.0

            for num, badge, title, body in group:
                lines = textwrap.wrap(body, width=88)
                card_h = 22.0 + len(lines) * 4.7
                ax.add_patch(FancyBboxPatch((14, y - card_h), 182, card_h, boxstyle="round,pad=1.2,rounding_size=3",
                                            facecolor="#FFFFFF", edgecolor="#DFD6C8", linewidth=1.0))
                ax.add_patch(FancyBboxPatch((18, y - 9.5), 11, 7.5, boxstyle="round,pad=0.3,rounding_size=1.8",
                                            facecolor="#A64B38", edgecolor="none"))
                ax.text(23.5, y - 5.8, num, color="#FFFFFF", fontsize=9.5, fontweight="bold", ha="center", va="center")
                ax.text(32, y - 4.8, badge, color="#A64B38", fontsize=8, fontweight="bold")
                ax.text(32, y - 10.2, title, color="#171C24", fontsize=11, fontweight="bold")
                ty = y - 16.5
                for ln in lines:
                    ax.text(19, ty, ln, color="#374151", fontsize=8.8)
                    ty -= 4.7
                y -= (card_h + 7.5)

            ax.text(105, 8.5, f"Fábrica Original de Can Batlló · Basado en Inventari de Can Batlló (LaCol, 2013) · Página {page_idx} de {total_p}",
                    color="#6B7280", fontsize=7.8, ha="center")
            pdf.savefig(fig)
            plt.close(fig)

    shutil.copy2(OUT_WEB, OUT_DOC)
    print(f"✅ PDF del guión generado en:\n  - {OUT_WEB}\n  - {OUT_DOC}")


if __name__ == "__main__":
    main()
