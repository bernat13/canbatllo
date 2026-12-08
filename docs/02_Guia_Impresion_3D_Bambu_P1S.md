# Guía de Impresión 3D Multicolor — Fábrica Original de Can Batlló (Bambu Lab P1S + AMS)

Todos los archivos de `impresion_3d/` se generan de forma reproducible desde el modelo paramétrico 1:1 ejecutando:

```bash
python3 scripts/generar_3mf_canbatllo.py
```

## 1. Dos escalas listas para imprimir

### A) Maqueta Compacta de Escritorio — Escala 1:1000 (`20,0 × 14,0 cm`)
- **Ubicación:** `impresion_3d/05_maqueta_compacta_demo/`
- Cabe **entera en una sola placa** de Bambu Lab P1S (256 × 256 mm).
- Incluye dos variantes:
  - `CanBatllo_1_1000_Completa_Cerrada_multicolor.3mf` (1 sola placa).
  - `CanBatllo_1_1000_Abierta_con_Tejados_2placas.3mf` (Placa 1: recinto abierto con telares, calderas y chimenea; Placa 2: cubiertas desmontables).

### B) Maqueta Expositora Modular — Escala 1:200 (`100,0 × 70,0 cm`)
- **Despiece:** Rejilla limpia de **5 × 4 = 20 placas** de exactamente **200 × 175 mm** cada una (ver `impresion_3d/plano_placas_bambu_p1s.png`).
- **Carpetas:**
  - `01_version_cerrada_placas/`: 20 placas cerradas (`STL` RGB555 + `3MF` 8 colores + subcarpeta `_por_colores/`).
  - `02_version_abierta_sin_techo/`: 8 placas centrales (`F2..F3 × C2..C5`) sin tejados, mostrando el interior de telares, columnas de hierro fundido, calderas y mesas de estampación.
  - `03_tejados_desmontables_y_chimenea/`: Cubiertas desmontables divididas en tramos ≤ 200 mm + **Chimenea de 35 m suelta** (175 mm de altura) + **Telar Histórico de Algodón a escala 1:50**.
  - `04_proyectos_bambu_3mf/`: Proyectos multiplaca nativos de Bambu Studio 2.8 listos para abrir con doble clic.

## 2. Paleta de 8 colores PLA (Bambu Lab AMS)

| Slot | Material / Color | Hex | Elementos arquitectónicos | Filamento equivalente |
|---|---|---|---|---|
| 1 | Ladrillo Catalán | `#A64B38` | Fachadas, pilastras, chimenea, muro 2,45 m | PLA Matte Terracotta |
| 2 | Teja / Pizarra | `#3B3E42` | Cubiertas a dos aguas y dientes de sierra | PLA Matte Charcoal |
| 3 | Piedra Montjuïc | `#C9B99F` | Zócalos, cornisas, puentes y torre de agua | PLA Matte Desert Tan |
| 4 | Blanco Encalado | `#ECE8DF` | Galerías interiores y paños de algodón | PLA Matte Ivory White |
| 5 | Hierro Forjado | `#242930` | Columnas, telares, calderas, vía férrea, portón | PLA Basic Black |
| 6 | Pavimento Adoquín | `#8E887E` | Base y Calles de los 5 Continentes | PLA Matte Ash Grey |
| 7 | Azul Vidrio / Agua | `#3A7FA8` | Canal de la Infanta, lucernarios y ventanales | PLA Basic Blue Grey |
| 8 | Verde Horts | `#3F704D` | Horts de Can Mangala y arbolado | PLA Matte Dark Green |

> **Con 1 solo AMS (4 bobinas):** En Bambu Studio puedes reasignar los slots 5–8 a tus 4 colores principales (Terracotta, Charcoal, Ivory White y Ash Grey) en un clic sin tocar el modelo.

## 3. Parámetros recomendados en Bambu Studio
- **Impresora:** Bambu Lab P1S · Boquilla 0,4 mm · Placa Textured PEI
- **Altura de capa:** 0,20 mm (escala 1:200) / 0,16 mm (escala 1:1000)
- **Generador de paredes:** `Arachne` (conserva finos parteluces y pilastras)
- **Relleno:** 15 % `Gyroid`
- **Soportes:** Árbol automático (`tree(auto)`) solo sobre placa de impresión
- **Brim:** Exterior 4 mm para evitar alabeo en esquinas de las placas 200 × 175 mm
