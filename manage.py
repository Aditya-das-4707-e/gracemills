#!/usr/bin/env python3
"""
Serve the Grace Mills site (in the frontend/ folder) on localhost.

Usage:
    python manage.py            # http://localhost:8000
    python manage.py --port 3000

No pip installs needed - uses only Python's standard library.
Stop the server with Ctrl+C.
"""

import argparse
import functools
import http.server
import webbrowser
from pathlib import Path

# Serve the frontend/ folder next to this file, wherever you run it from.
FRONTEND_DIR = Path(__file__).resolve().parent / "frontend"


def main():
    parser = argparse.ArgumentParser(description="Serve the frontend on localhost.")
    parser.add_argument("--host", default="127.0.0.1", help="Host (default: 127.0.0.1)")
    parser.add_argument("--port", type=int, default=8000, help="Port (default: 8000)")
    parser.add_argument("--no-open", action="store_true", help="Don't auto-open the browser")
    args = parser.parse_args()

    if not (FRONTEND_DIR / "index.html").exists():
        raise SystemExit(f"Error: {FRONTEND_DIR / 'index.html'} not found.")

    handler = functools.partial(http.server.SimpleHTTPRequestHandler, directory=FRONTEND_DIR)
    server = http.server.ThreadingHTTPServer((args.host, args.port), handler)

    url = f"http://localhost:{args.port}/"
    print(f"Serving frontend/ at {url}", flush=True)
    print("Press Ctrl+C to stop.", flush=True)
    if not args.no_open:
        try:
            webbrowser.open(url)
        except Exception:
            pass  # headless / no browser - just open the URL manually

    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nStopped.")
    finally:
        server.server_close()


if __name__ == "__main__":
    main()
