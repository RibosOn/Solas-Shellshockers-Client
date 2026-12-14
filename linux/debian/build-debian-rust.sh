#!/usr/bin/env bash
set -euo pipefail
# Optional native Rust build for Debian (11 / 12 / 13+)
# Dependencies: sudo apt-get update && sudo apt-get install -y build-essential pkg-config libgtk-3-dev libwebkit2gtk-4.1-dev libjavascriptcoregtk-4.1-dev
echo "[Solas Client] To build native Rust binary, run from source repo:"
echo "  sudo apt-get update && sudo apt-get install -y build-essential pkg-config libgtk-3-dev libwebkit2gtk-4.1-dev libjavascriptcoregtk-4.1-dev"
echo "  cargo build --release"
