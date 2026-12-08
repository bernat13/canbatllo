#!/usr/bin/env python3
"""
Servidor local para el Portal Histórico, 3D y VR de Can Batlló (1880–1912).
Uso:
  python3 web_publica/iniciar_servidor_publico.py          -> HTTP en http://localhost:8080
  python3 web_publica/iniciar_servidor_publico.py --https  -> HTTPS en https://<tu-ip>:8443 (para Meta Quest WebXR)
"""

import argparse
import http.server
import os
import socket
import ssl
import subprocess
import sys

DIR = os.path.dirname(os.path.abspath(__file__))


def get_local_ip():
    try:
        s = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
        s.connect(("8.8.8.8", 80))
        ip = s.getsockname()[0]
        s.close()
        return ip
    except Exception:
        return "127.0.0.1"


def ensure_self_signed_cert(cert_dir):
    cert = os.path.join(cert_dir, "canbatllo_cert.pem")
    key = os.path.join(cert_dir, "canbatllo_key.pem")
    if not (os.path.exists(cert) and os.path.exists(key)):
        subprocess.run([
            "openssl", "req", "-x509", "-newkey", "rsa:2048",
            "-keyout", key, "-out", cert,
            "-days", "365", "-nodes",
            "-subj", "/CN=CanBatlloVR"
        ], check=True)
    return cert, key


def main():
    parser = argparse.ArgumentParser(description="Servidor local para el portal Can Batlló 3D & VR")
    parser.add_argument("--port", type=int, default=8080)
    parser.add_argument("--https", action="store_true", help="Activar HTTPS autofirmado para Meta Quest WebXR en red local")
    args = parser.parse_args()

    os.chdir(DIR)
    handler = http.server.SimpleHTTPRequestHandler
    handler.extensions_map.update({
        ".glb": "model/gltf-binary",
        ".js": "application/javascript",
        ".mjs": "application/javascript",
        ".svg": "image/svg+xml",
    })

    port = 8443 if (args.https and args.port == 8080) else args.port
    httpd = http.server.ThreadingHTTPServer(("0.0.0.0", port), handler)
    ip = get_local_ip()

    if args.https:
        cert, key = ensure_self_signed_cert("/tmp")
        ctx = ssl.SSLContext(ssl.PROTOCOL_TLS_SERVER)
        ctx.load_cert_chain(certfile=cert, keyfile=key)
        httpd.socket = ctx.wrap_socket(httpd.socket, server_side=True)
        print(f"\n✅ Portal Can Batlló + Visita VR (HTTPS para Meta Quest) en:")
        print(f"   PC local:   https://localhost:{port}")
        print(f"   Meta Quest: https://{ip}:{port}\n")
    else:
        print(f"\n✅ Portal Can Batlló + Visita VR listo en: http://localhost:{port}\n")

    try:
        httpd.serve_forever()
    except KeyboardInterrupt:
        print("\nServidor detenido.")
        sys.exit(0)


if __name__ == "__main__":
    main()
