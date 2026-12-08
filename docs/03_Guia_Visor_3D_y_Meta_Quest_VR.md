# Guía del Visor 3D y Realidad Virtual (PC + Meta Quest WebXR)

## 1. Inicio rápido en ordenador (HTTP)
```bash
python3 web_publica/iniciar_servidor_publico.py
```
Abre en tu navegador:
- Portal completo: `http://localhost:8080`
- Directo a la Visita VR: `http://localhost:8080/vr/visita.html`

## 2. Inicio en gafas Meta Quest en red local (HTTPS obligatorio para WebXR)
Los navegadores de Meta Quest requieren HTTPS para activar el botón `ENTER VR`:
```bash
python3 web_publica/iniciar_servidor_publico.py --https
```
1. Anota la dirección `https://<tu-ip>:8443` que imprime la consola.
2. En el navegador de las **Meta Quest**, abre `https://<tu-ip>:8443/vr/visita.html` y acepta el certificado autofirmado local.
3. Pulsa **ENTER VR** en el panel derecho.

## 3. Publicación gratuita en Internet con HTTPS automático (Netlify / Cloudflare Pages)
- **Cloudflare Pages:** Conecta tu repositorio Git y configura `Build output directory = web_publica` (sin comando de build).
- **Netlify:** Incluye `netlify.toml` preconfigurado (`publish = "web_publica"` y cabeceras `Permissions-Policy: xr-spatial-tracking=(self)`).

## 4. Controles dentro de la Visita Virtual
| Acción | Ordenador (Teclado/Ratón) | Meta Quest (Mandos) |
|---|---|---|
| Caminar | `W A S D` o Flechas (`Shift` correr) | Joystick izquierdo |
| Mirar / Girar | Arrastrar ratón | Mover cabeza / Joystick derecho |
| Siguiente parada guiada | `G` o botón *Siguiente* | Gatillo principal |
| Cambiar 1ª / 3ª Persona | `V` | Automático en 1ª Persona VR |
| Vista Aérea Orbital | `O` | — |
| Abrir / Cerrar Portón C/ Constitució | `E` | Botón en panel |
| Levantar Tejados (Modo Rayos X) | `T` | Botón en panel |
| Turno de Noche (iluminación fabril) | `N` | Botón en panel |
| Mostrar / Ocultar tarjeta del guía | `H` | Panel 3D flotante sobre el guía |
