#!/usr/bin/env bash
set -euo pipefail
echo "[Solas Client] Installing Debian dependencies (GTK3 + WebKit2GTK)..."
sudo apt-get update
if apt-cache show gir1.2-webkit2-4.1 >/dev/null 2>&1; then
  WEBKIT_PKG="gir1.2-webkit2-4.1"
else
  WEBKIT_PKG="gir1.2-webkit2-4.0"
fi
sudo apt-get install -y python3 python3-gi gir1.2-gtk-3.0 "$WEBKIT_PKG"

SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
chmod +x "$SCRIPT_DIR/solasclient" "$SCRIPT_DIR/resources/solas-linux-host.py" "$SCRIPT_DIR/build-debian-rust.sh"
mkdir -p "$HOME/.local/share/applications" "$HOME/.local/share/icons/hicolor/256x256/apps"
cp "$SCRIPT_DIR/resources/solas.png" "$HOME/.local/share/icons/hicolor/256x256/apps/solas-client.png"
sed "s|__SOLAS_DIR__|$SCRIPT_DIR|g" "$SCRIPT_DIR/Solas-Client.desktop" > "$HOME/.local/share/applications/solas-client.desktop"
chmod +x "$HOME/.local/share/applications/solas-client.desktop"
echo "[Solas Client] Debian setup complete! Run ./solasclient or launch Solas Client from your app menu."
