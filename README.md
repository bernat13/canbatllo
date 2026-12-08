# Proyecto Histórico, Modelado 3D y Realidad Virtual: Fábrica Original de Can Batlló (1880–1912)
**Barrio de La Bordeta · Distrito de Sants-Montjuïc (Barcelona)**

Proyecto de patrimonio industrial centrado en la **historia social y arquitectónica**, la **reconstrucción 3D fiel a escala 1:1**, la **visita guiada en Realidad Virtual (PC + Meta Quest WebXR)** y la **impresión 3D multicolor (Bambu Lab P1S + AMS)** de la antigua fábrica textil de **Joan Batlló / Sobrinos de Juan Batlló** (1880–1964).

Basado en documentación primaria del *Inventari de Can Batlló. Teixint una història col·lectiva* (LaCol / Secretariat d'Entitats de Sants, Hostafrancs i la Bordeta, 2013) —incluyendo el **plano histórico Planta Baja de 1912 a escala 1:500**, fotografías interiores de 1896 y vista aérea de los años 30— junto al Mapa Topogràfic Municipal 3D del Barri 16 (Open Data BCN).

---

## Estructura del proyecto

```text
canbatllo/
├── README.md                                        # Índice maestro y guía rápida
├── netlify.toml                                     # Publica SOLO `web_publica/` con HTTPS/WebXR
├── Riera-de-Magoria-2-Inventari-de-Can-Batllo-WEB.pdf  # Fuente histórica principal (182 págs.)
├── Barri_16_MTM_DWG/                                # Modelo urbano 3D oficial DWG (Barri 16)
├── documentacion/vr_origen/                         # Modelo maestro .glb 1:1 + coordenadas_vr.json
├── docs/                                            # Dossier histórico, guía 3D P1S, guía VR y guión PDF
├── impresion_3d/                                    # Suite completa Bambu Lab P1S + AMS (8 colores PLA)
│   ├── plano_placas_bambu_p1s.png                   # Plano visual 5×4 (100 × 70 cm a escala 1:200)
│   ├── manifiesto_piezas.json                       # Inventario de triángulos, gramos PLA y tiempos
│   ├── 01_version_cerrada_placas/                   # 20 placas cerradas 1:200 (STL + 3MF + por colores)
│   ├── 02_version_abierta_sin_techo/                # 8 placas centrales abiertas con telares y calderas
│   ├── 03_tejados_desmontables_y_chimenea/          # Tejados encajables + Chimenea 35 m + Telar 1:50
│   ├── 04_proyectos_bambu_3mf/                      # Proyectos multiplaca .3mf para Bambu Studio 2.8
│   └── 05_maqueta_compacta_demo/                    # Maqueta 1:1000 (20 × 14 cm) en 1 sola placa P1S
├── scripts/
│   ├── generar_canbatllo_3d.py                      # Reconstrucción 1:1 -> .glb + coordenadas + renders 3D
│   ├── generar_3mf_canbatllo.py                     # Regenera todos los STL y proyectos .3mf (1:200 y 1:1000)
│   └── generar_pdf_guion.py                         # Regenera el PDF imprimible del guión de visita VR
└── web_publica/                                     # Portal estático listo para Netlify / Cloudflare Pages
    ├── index.html, historia.html, realidad-virtual.html,
    │   maqueta-3d.html, tests.html, ruta-memoria.html
    ├── assets/img/                                  # Fotos de archivo (1896–2013), plano 1912 y renders 3D
    ├── assets/docs/Guion_Visita_Guiada_Can_Batllo.pdf
    └── vr/                                          # Visita Guiada 3D & Meta Quest WebXR (10 paradas)
        ├── visita.html, viewer3d.js, guided_tour.js, textile_machinery.js, workers.js
        └── assets/fabrica_can_batllo.glb            # Modelo arquitectónico 1:1 (61.544 triángulos)
```

---

## Comandos habituales en local

```bash
# 1. Abrir la web y la Visita Guiada 3D en local (http://localhost:8080):
python3 web_publica/iniciar_servidor_publico.py

# 2. Abrir en HTTPS local para gafas Meta Quest WebXR (https://<tu-ip>:8443):
python3 web_publica/iniciar_servidor_publico.py --https

# 3. Regenerar el modelo 3D 1:1 (.glb) y los renders arquitectónicos:
python3 scripts/generar_canbatllo_3d.py

# 4. Regenerar todos los STL y proyectos .3mf de Bambu Studio (1:200 y 1:1000):
python3 scripts/generar_3mf_canbatllo.py

# 5. Regenerar el PDF imprimible del guión de locución:
python3 scripts/generar_pdf_guion.py
```
