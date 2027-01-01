#!/usr/bin/env bash
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
APP_SRC="$ROOT/macos/Solas Client.app"

echo "[solas-macos] Bundling and verifying Solas Core..."
if command -v node >/dev/null 2>&1; then
  node "$ROOT/scripts/bundle-core.mjs"
  node "$ROOT/scripts/verify-core.mjs"
fi

echo "[solas-macos] Compiling Universal macOS Rust binary (arm64 + x86_64)..."
export CARGO_ENCODED_RUSTFLAGS="$(printf '%s\x1f%s' "--remap-path-prefix=$HOME=/user" "--remap-path-prefix=$ROOT=/solas")"
rustup target add aarch64-apple-darwin x86_64-apple-darwin
cargo build --release --manifest-path "$ROOT/Cargo.toml" --target aarch64-apple-darwin
cargo build --release --manifest-path "$ROOT/Cargo.toml" --target x86_64-apple-darwin

STAGE_ZIP="$(mktemp -d)"
STAGE_DMG="$(mktemp -d)"
trap 'rm -rf "$STAGE_ZIP" "$STAGE_DMG"' EXIT

STAGE_APP="$STAGE_ZIP/Solas Client.app"
mkdir -p "$STAGE_APP/Contents/MacOS" "$STAGE_APP/Contents/Resources/userscripts"

cp "$APP_SRC/Contents/Info.plist" "$STAGE_APP/Contents/Info.plist"
cp "$APP_SRC/Contents/Resources/AppIcon.icns" "$STAGE_APP/Contents/Resources/AppIcon.icns"
cp "$ROOT/userscripts/README.txt" "$STAGE_APP/Contents/Resources/userscripts/README.txt"

# Place Universal Mach-O binary directly at CFBundleExecutable ("solasclient")
# (NO zsh script / NO osascript so LaunchServices check-in & codesigning succeed cleanly)
lipo -create \
  "$ROOT/target/aarch64-apple-darwin/release/solasclient" \
  "$ROOT/target/x86_64-apple-darwin/release/solasclient" \
  -output "$STAGE_APP/Contents/MacOS/solasclient"
chmod 755 "$STAGE_APP/Contents/MacOS/solasclient"

echo "[solas-macos] Verifying Universal architectures & self-test..."
lipo -info "$STAGE_APP/Contents/MacOS/solasclient"
"$STAGE_APP/Contents/MacOS/solasclient" --self-test

echo "[solas-macos] Ad-hoc codesigning & strict verification..."
codesign --force --deep --sign - "$STAGE_APP"
codesign --verify --deep --strict --verbose=2 "$STAGE_APP"

cp "$ROOT/macos/README-macOS.md" "$STAGE_ZIP/README-macOS.md"
if [[ -f "$ROOT/Instructions/macOS-Instructions.txt" ]]; then
  cp "$ROOT/Instructions/macOS-Instructions.txt" "$STAGE_ZIP/HOW-TO-LAUNCH-MACOS.txt"
fi

echo "[solas-macos] Creating Solas-Client-macOS.zip via ditto..."
rm -f "$ROOT/Solas-Client-macOS.zip"
ditto -c -k --sequesterRsrc "$STAGE_ZIP" "$ROOT/Solas-Client-macOS.zip"

echo "[solas-macos] Creating Solas-Client-macOS.dmg via hdiutil..."
cp -R "$STAGE_APP" "$STAGE_DMG/Solas Client.app"
ln -s /Applications "$STAGE_DMG/Applications"
if [[ -f "$ROOT/Instructions/macOS-Instructions.txt" ]]; then
  cp "$ROOT/Instructions/macOS-Instructions.txt" "$STAGE_DMG/HOW-TO-LAUNCH-MACOS.txt"
fi
rm -f "$ROOT/Solas-Client-macOS.dmg"
hdiutil create -volname "Solas Client" -srcfolder "$STAGE_DMG" -ov -format UDZO "$ROOT/Solas-Client-macOS.dmg"

echo "[solas-macos] Done! Built Solas-Client-macOS.zip & Solas-Client-macOS.dmg"
