#!/usr/bin/env bash
set -euo pipefail
# Optional native Rust build for Arch Linux / Manjaro / EndeavourOS
# Dependencies: sudo pacman -S --needed base-devel pkgconf gtk3 webkit2gtk-4.1 rust
echo "[Solas Client] To build native Rust binary, run from source repo:"
echo "  sudo pacman -S --needed base-devel pkgconf gtk3 webkit2gtk-4.1 rust"
echo "  cargo build --release"
