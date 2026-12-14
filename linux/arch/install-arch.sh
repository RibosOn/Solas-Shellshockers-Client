#!/usr/bin/env bash
set -euo pipefail
echo "[Solas Client] Installing Arch Linux dependencies (GTK3 + WebKit2GTK)..."
sudo pacman -S --needed --noconfirm python python-gobject gtk3 webkit2gtk-4.1

SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
chmod +x "$SCRIPT_DIR/solasclient" "$SCRIPT_DIR/resources/solas-linux-host.py" "$SCRIPT_DIR/build-arch-rust.sh"
mkdir -p "$HOME/.local/share/applications" "$HOME/.local/share/icons/hicolor/256x256/apps"
cp "$SCRIPT_DIR/resources/solas.png" "$HOME/.local/share/icons/hicolor/256x256/apps/solas-client.png"
sed "s|__SOLAS_DIR__|$SCRIPT_DIR|g" "$SCRIPT_DIR/Solas-Client.desktop" > "$HOME/.local/share/applications/solas-client.desktop"
chmod +x "$HOME/.local/share/applications/solas-client.desktop"
echo "[Solas Client] Arch Linux setup complete! Run ./solasclient or build native package via PKGBUILD."
