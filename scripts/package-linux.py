import os
import py_compile
import shutil
import stat
import subprocess
import sys
import zipfile
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
LINUX_DIR = ROOT / "linux"
COMMON_HOST = LINUX_DIR / "common" / "solas-linux-host.py"

DISTROS = [
    {
        "id": "ubuntu",
        "label": "Ubuntu (22.04 / 24.04+)",
        "zip_name": "Solas-Client-Ubuntu.zip",
        "install_script": "install-ubuntu.sh",
        "rust_script": "build-ubuntu-rust.sh",
        "txt_name": "HOW-TO-LAUNCH-UBUNTU.txt",
        "install_body": """#!/usr/bin/env bash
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
""",
        "rust_deps_cmd": "sudo apt-get update && sudo apt-get install -y build-essential pkg-config libgtk-3-dev libwebkit2gtk-4.1-dev libjavascriptcoregtk-4.1-dev libsoup-3.0-dev",
        "txt_body": """================================================================================
SOLAS CLIENT — UBUNTU LAUNCH INSTRUCTIONS
*Not associated with BWD, made by @drag_los on discord.
================================================================================

1. Extract "Solas-Client-Ubuntu.zip":
   unzip Solas-Client-Ubuntu.zip -d ~/SolasClient
   cd ~/SolasClient

2. Make executable & install Ubuntu runtime packages:
   chmod +x install-ubuntu.sh solasclient build-ubuntu-rust.sh
   ./install-ubuntu.sh

3. Launch Solas Client:
   ./solasclient
   (Or launch "Solas Client" from your Ubuntu application grid.)

4. Press RIGHT SHIFT anytime in-game to open the Solas mod menu!
   Optional: Run ./build-ubuntu-rust.sh if you have Rust installed and want a
   native compiled binary instead of the lightweight GTK/WebKit2 wrapper.
================================================================================
""",
    },
    {
        "id": "debian",
        "label": "Debian (11 / 12 / 13+)",
        "zip_name": "Solas-Client-Debian.zip",
        "install_script": "install-debian.sh",
        "rust_script": "build-debian-rust.sh",
        "txt_name": "HOW-TO-LAUNCH-DEBIAN.txt",
        "install_body": """#!/usr/bin/env bash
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
""",
        "rust_deps_cmd": "sudo apt-get update && sudo apt-get install -y build-essential pkg-config libgtk-3-dev libwebkit2gtk-4.1-dev libjavascriptcoregtk-4.1-dev",
        "txt_body": """================================================================================
SOLAS CLIENT — DEBIAN LAUNCH INSTRUCTIONS (Debian 11 / 12 / 13+)
*Not associated with BWD, made by @drag_los on discord.
================================================================================

1. Extract "Solas-Client-Debian.zip":
   unzip Solas-Client-Debian.zip -d ~/SolasClient
   cd ~/SolasClient

2. Make executable & install Debian runtime packages:
   chmod +x install-debian.sh solasclient build-debian-rust.sh
   ./install-debian.sh

3. Launch Solas Client:
   ./solasclient
   (Or launch "Solas Client" from your desktop applications menu.)

4. Press RIGHT SHIFT anytime in-game to open the Solas mod menu!
================================================================================
""",
    },
    {
        "id": "arch",
        "label": "Arch Linux / Manjaro / EndeavourOS",
        "zip_name": "Solas-Client-Arch.zip",
        "install_script": "install-arch.sh",
        "rust_script": "build-arch-rust.sh",
        "txt_name": "HOW-TO-LAUNCH-ARCH.txt",
        "install_body": """#!/usr/bin/env bash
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
""",
        "rust_deps_cmd": "sudo pacman -S --needed base-devel pkgconf gtk3 webkit2gtk-4.1 rust",
        "txt_body": """================================================================================
SOLAS CLIENT — ARCH LINUX LAUNCH INSTRUCTIONS (Arch / Manjaro / EndeavourOS)
*Not associated with BWD, made by @drag_los on discord.
================================================================================

1. Extract "Solas-Client-Arch.zip":
   unzip Solas-Client-Arch.zip -d ~/SolasClient
   cd ~/SolasClient

2. Install Arch runtime packages & register launcher:
   chmod +x install-arch.sh solasclient build-arch-rust.sh
   ./install-arch.sh

3. Launch Solas Client:
   ./solasclient
   (Optional Arch package / native Rust build: run ./build-arch-rust.sh or makepkg -si)

4. Press RIGHT SHIFT anytime in-game to open the Solas mod menu!
================================================================================
""",
    },
]

LAUNCHER_SH = """#!/usr/bin/env bash
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
RESOURCES_DIR="$SCRIPT_DIR/resources"
XDG_DATA="${XDG_DATA_HOME:-$HOME/.local/share}"
APP_SUPPORT="$XDG_DATA/SolasClient"
USERSCRIPTS_DIR="$APP_SUPPORT/userscripts"
mkdir -p "$USERSCRIPTS_DIR"

RUST_BIN="$SCRIPT_DIR/solasclient-rust"
CORE_JS="$RESOURCES_DIR/solascore.user.js"
HOST_PY="$RESOURCES_DIR/solas-linux-host.py"

for arg in "$@"; do
  if [[ "$arg" == "--self-test" || "$arg" == "--version" ]]; then
    if [[ -x "$RUST_BIN" ]]; then
      exec "$RUST_BIN" "$@"
    fi
    echo "Solas Client v1.2.0 (linux)"
    echo "Core Mod present: $([[ -f "$CORE_JS" ]] && echo true || echo false)"
    echo "Host runtime present: $([[ -f "$HOST_PY" ]] && echo true || echo false)"
    exit 0
  fi
done

if [[ -x "$RUST_BIN" ]]; then
  exec "$RUST_BIN" "$@"
fi

TARGET_URL="https://shellshock.io/"
BROWSER_APP=0
args=("$@")
i=0
while [[ $i -lt $# ]]; do
  if [[ "${args[$i]}" == "--url" && $((i + 1)) -lt $# ]]; then
    TARGET_URL="${args[$((i + 1))]}"
    i=$((i + 2))
  elif [[ "${args[$i]}" == "--browser-app" || "${args[$i]}" == "--edge-app" ]]; then
    BROWSER_APP=1
    i=$((i + 1))
  else
    i=$((i + 1))
  fi
done

if [[ "$BROWSER_APP" -eq 1 ]]; then
  UNCAP_ARGS=()
  CFG_FILE="$APP_SUPPORT/config.json"
  if [[ -f "$CFG_FILE" ]] && grep -Eq '"uncap(_fps|Fps)"[[:space:]]*:[[:space:]]*true' "$CFG_FILE"; then
    UNCAP_ARGS=(--disable-frame-rate-limit --disable-gpu-vsync)
  fi
  for BIN in google-chrome google-chrome-stable brave brave-browser chromium chromium-browser microsoft-edge; do
    if command -v "$BIN" >/dev/null 2>&1; then
      exec "$BIN" --app="$TARGET_URL" "${UNCAP_ARGS[@]}" --enable-gpu-rasterization --enable-zero-copy --ignore-gpu-blocklist
    fi
  done
  echo "No Chromium browser (Chrome/Brave/Chromium/Edge) found on PATH." >&2
  exit 1
fi

export SOLAS_RESOURCES_DIR="$RESOURCES_DIR"
export SOLAS_SUPPORT_DIR="$APP_SUPPORT"
export SOLAS_START_URL="$TARGET_URL"

exec python3 "$HOST_PY"
"""

DESKTOP_TEMPLATE = """[Desktop Entry]
Type=Application
Name=Solas Client
Comment=Solas Client for Shell Shockers (Not associated with BWD, made by @drag_los on discord.)
Exec=__SOLAS_DIR__/solasclient
Icon=solas-client
Terminal=false
Categories=Game;ActionGame;
StartupNotify=true
"""

ARCH_PKGBUILD = """pkgname=solas-client
pkgver=1.2.0
pkgrel=1
pkgdesc="Solas Client for Shell Shockers (GTK3 + WebKit2GTK runtime)"
arch=('x86_64' 'aarch64')
license=('MIT')
depends=('python' 'python-gobject' 'gtk3' 'webkit2gtk-4.1')

package() {
  install -dm755 "$pkgdir/opt/solas-client/resources/userscripts"
  install -Dm755 "$startdir/solasclient" "$pkgdir/opt/solas-client/solasclient"
  install -Dm755 "$startdir/resources/solas-linux-host.py" "$pkgdir/opt/solas-client/resources/solas-linux-host.py"
  install -Dm644 "$startdir/resources/solascore.user.js" "$pkgdir/opt/solas-client/resources/solascore.user.js"
  install -Dm644 "$startdir/resources/solas_photobooth.html" "$pkgdir/opt/solas-client/resources/solas_photobooth.html"
  install -Dm644 "$startdir/resources/solas.png" "$pkgdir/opt/solas-client/resources/solas.png"
  install -Dm644 "$startdir/resources/solas.png" "$pkgdir/usr/share/icons/hicolor/256x256/apps/solas-client.png"
  install -dm755 "$pkgdir/usr/bin"
  ln -s /opt/solas-client/solasclient "$pkgdir/usr/bin/solasclient"
  install -Dm644 <(sed "s|__SOLAS_DIR__|/opt/solas-client|g" "$startdir/Solas-Client.desktop") "$pkgdir/usr/share/applications/solas-client.desktop"
}
"""


def write_lf(path: Path, text: str) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_bytes(text.replace("\r\n", "\n").encode("utf-8"))


def add_unix_dir(zf: zipfile.ZipFile, arc_dir: str) -> None:
    zi = zipfile.ZipInfo(arc_dir.rstrip("/") + "/")
    zi.create_system = 3
    zi.external_attr = (stat.S_IFDIR | 0o755) << 16
    zf.writestr(zi, b"")


def add_unix_file(zf: zipfile.ZipFile, fp: Path, arc_name: str, executable: bool) -> None:
    mode = 0o755 if executable else 0o644
    zi = zipfile.ZipInfo(arc_name)
    zi.create_system = 3
    zi.external_attr = (stat.S_IFREG | mode) << 16
    zi.compress_type = zipfile.ZIP_DEFLATED
    zf.writestr(zi, fp.read_bytes())


def main() -> None:
    # Syntax-check Python Linux host runtime
    py_compile.compile(str(COMMON_HOST), doraise=True)
    COMMON_HOST.write_bytes(COMMON_HOST.read_bytes().replace(b"\r\n", b"\n"))

    required_res = [
        ("solascore.user.js", ROOT / "solascore.user.js"),
        ("solas_photobooth.html", ROOT / "solas_photobooth.html"),
        ("solas.png", ROOT / "assets" / "solas.png"),
        ("userscripts/README.txt", ROOT / "userscripts" / "README.txt"),
    ]
    for name, p in required_res:
        if not p.is_file():
            raise FileNotFoundError(f"Missing required resource for Linux packaging: {p}")

    for d in DISTROS:
        ddir = LINUX_DIR / d["id"]
        res_dir = ddir / "resources"
        (res_dir / "userscripts").mkdir(parents=True, exist_ok=True)

        for rel, src in required_res:
            (res_dir / rel).write_bytes(src.read_bytes())
        (res_dir / "solas-linux-host.py").write_bytes(COMMON_HOST.read_bytes())

        write_lf(ddir / "solasclient", LAUNCHER_SH)
        write_lf(ddir / d["install_script"], d["install_body"])
        rust_sh = f"""#!/usr/bin/env bash
set -euo pipefail
# Optional native Rust build for {d['label']}
# Dependencies: {d['rust_deps_cmd']}
echo "[Solas Client] To build native Rust binary, run from source repo:"
echo "  {d['rust_deps_cmd']}"
echo "  cargo build --release"
"""
        write_lf(ddir / d["rust_script"], rust_sh)
        write_lf(ddir / "Solas-Client.desktop", DESKTOP_TEMPLATE)
        write_lf(ddir / d["txt_name"], d["txt_body"])
        if d["id"] == "arch":
            write_lf(ddir / "PKGBUILD", ARCH_PKGBUILD)

        zip_out = ROOT / d["zip_name"]
        if zip_out.exists():
            zip_out.unlink()
        exec_names = {"solasclient", d["install_script"], d["rust_script"], "solas-linux-host.py"}
        with zipfile.ZipFile(zip_out, "w", compression=zipfile.ZIP_DEFLATED) as zf:
            added_dirs = set()
            for dirpath, dirnames, filenames in os.walk(ddir):
                dirnames.sort()
                filenames.sort()
                rel_dir = Path(dirpath).relative_to(ddir).as_posix()
                if rel_dir != "." and rel_dir not in added_dirs:
                    add_unix_dir(zf, rel_dir)
                    added_dirs.add(rel_dir)
                for fn in filenames:
                    fp = Path(dirpath) / fn
                    arc = fn if rel_dir == "." else f"{rel_dir}/{fn}"
                    add_unix_file(zf, fp, arc, executable=(fn in exec_names))

        with zipfile.ZipFile(zip_out, "r") as zf:
            infos = {i.filename: i for i in zf.infolist()}
            assert "solasclient" in infos
            assert ((infos["solasclient"].external_attr >> 16) & 0o777) == 0o755
            assert b"\r" not in zf.read("solasclient")
            assert d["install_script"] in infos
            assert ((infos[d["install_script"]].external_attr >> 16) & 0o777) == 0o755
            assert "resources/solascore.user.js" in infos
            assert zf.read("resources/solascore.user.js") == (ROOT / "solascore.user.js").read_bytes()

        print(f"[package-linux] Built & verified {d['zip_name']} ({zip_out.stat().st_size} bytes)")


if __name__ == "__main__":
    main()
