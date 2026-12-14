#!/usr/bin/env bash
set -euo pipefail
echo "[Solas Client] Installing Ubuntu dependencies (GTK3 + WebKit2GTK)..."
sudo apt-get update
sudo apt-get install -y python3 python3-gi gir1.2-gtk-3.0 gir1.2-webkit2-4.1

SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
chmod +x "$SCRIPT_DIR/solasclient" "$SCRIPT_DIR/resources/solas-linux-host.py" "$SCRIPT_DIR/build-ubuntu-rust.sh"
mkdir -p "$HOME/.local/share/applications" "$HOME/.local/share/icons/hicolor/256x256/apps"
cp "$SCRIPT_DIR/resources/solas.png" "$HOME/.local/share/icons/hicolor/256x256/apps/solas-client.png"
sed "s|__SOLAS_DIR__|$SCRIPT_DIR|g" "$SCRIPT_DIR/Solas-Client.desktop" > "$HOME/.local/share/applications/solas-client.desktop"
chmod +x "$HOME/.local/share/applications/solas-client.desktop"
echo "[Solas Client] Ubuntu setup complete! Run ./solasclient or launch Solas Client from your app menu."
