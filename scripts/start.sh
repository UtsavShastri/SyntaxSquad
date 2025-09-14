#!/usr/bin/env bash
set -euo pipefail

PORT="8000"
SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
ROOT_DIR="$(cd "$SCRIPT_DIR/.." && pwd)"
cd "$ROOT_DIR"

echo "CropBot local server"
echo "Project: $ROOT_DIR"

# Detect an existing listener on $PORT
if command -v lsof >/dev/null 2>&1; then
  if lsof -iTCP:"$PORT" -sTCP:LISTEN -Pn >/dev/null 2>&1; then
    echo "Port $PORT already in use. Opening browser..."
    if command -v xdg-open >/dev/null 2>&1; then xdg-open "http://127.0.0.1:$PORT"; elif command -v open >/dev/null 2>&1; then open "http://127.0.0.1:$PORT"; else printf "Open http://127.0.0.1:%s in your browser\n" "$PORT"; fi
    exit 0
  fi
fi

# Find python
PY=python3
if ! command -v "$PY" >/dev/null 2>&1; then
  if command -v python >/dev/null 2>&1; then PY=python; else PY=""; fi
fi

if [ -z "$PY" ]; then
  echo "Python not found. Opening index.html directly (some features may require a local server)."
  if command -v xdg-open >/dev/null 2>&1; then xdg-open "$ROOT_DIR/index.html"; elif command -v open >/dev/null 2>&1; then open "$ROOT_DIR/index.html"; else printf "Open %s/index.html in your browser\n" "$ROOT_DIR"; fi
  exit 0
fi

echo "Starting server on http://127.0.0.1:$PORT ..."
"$PY" -m http.server "$PORT" --bind 127.0.0.1 >/dev/null 2>&1 &
PID=$!
sleep 0.6

if command -v xdg-open >/dev/null 2>&1; then xdg-open "http://127.0.0.1:$PORT"; elif command -v open >/dev/null 2>&1; then open "http://127.0.0.1:$PORT"; else printf "Open http://127.0.0.1:%s in your browser\n" "$PORT"; fi

echo "Server PID: $PID"
echo "Press Ctrl+C to stop."
wait $PID || true

