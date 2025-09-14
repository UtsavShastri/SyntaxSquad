#!/usr/bin/env python3
"""
Simple launcher for a local HTTP server on port 8000 that opens
the default browser automatically. Double‑click friendly for Windows/macOS.

Usage (optional):
  python serve.py [--port 8000]
"""
import argparse
import contextlib
import http.server
import os
import socket
import socketserver
import sys
import threading
import time
import webbrowser
import mimetypes


def is_port_in_use(port: int) -> bool:
    with contextlib.closing(socket.socket(socket.AF_INET, socket.SOCK_STREAM)) as s:
        s.settimeout(0.2)
        return s.connect_ex(("127.0.0.1", port)) == 0


def main():
    parser = argparse.ArgumentParser(description="Serve CropBot locally")
    parser.add_argument("--port", type=int, default=8000, help="Port to listen on")
    args = parser.parse_args()

    # Ensure correct MIME for JS
    mimetypes.add_type("text/javascript", ".js")
    mimetypes.add_type("text/css", ".css")

    root = os.path.dirname(os.path.abspath(__file__))
    os.chdir(root)

    if is_port_in_use(args.port):
        print(f"Port {args.port} already in use. Opening browser...")
        webbrowser.open(f"http://127.0.0.1:{args.port}")
        return 0

    Handler = http.server.SimpleHTTPRequestHandler

    class ThreadingHTTPServer(socketserver.ThreadingMixIn, http.server.HTTPServer):
        daemon_threads = True

    try:
        httpd = ThreadingHTTPServer(("127.0.0.1", args.port), Handler)
    except OSError as e:
        print(f"Failed to bind to 127.0.0.1:{args.port}: {e}")
        return 1

    url = f"http://127.0.0.1:{args.port}"
    print(f"Serving {root} at {url}")

    # Open browser a moment after server starts
    threading.Timer(0.5, lambda: webbrowser.open(url)).start()

    try:
        httpd.serve_forever()
    except KeyboardInterrupt:
        print("\nShutting down...")
    finally:
        httpd.server_close()
    return 0


if __name__ == "__main__":
    sys.exit(main())

