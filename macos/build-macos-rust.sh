#!/usr/bin/env bash
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
APP_DIR="$ROOT/macos/Solas Client.app"
RESOURCES_DIR="$APP_DIR/Contents/Resources"
MACOS_DIR="$APP_DIR/Contents/MacOS"

echo "[solas-macos] Updating solascore.user.js..."
if command -v node >/dev/null 2>&1; then
  node "$ROOT/scripts/bundle-core.mjs"
fi

mkdir -p "$RESOURCES_DIR/userscripts" "$MACOS_DIR"
cp "$ROOT/solascore.user.js" "$RESOURCES_DIR/solascore.user.js"
cp "$ROOT/solas_photobooth.html" "$RESOURCES_DIR/solas_photobooth.html"
cp "$ROOT/userscripts/README.txt" "$RESOURCES_DIR/userscripts/README.txt"
chmod +x "$MACOS_DIR/solasclient"

echo "[solas-macos] Compiling Universal macOS Rust binary (arm64 + x86_64)..."
rustup target add aarch64-apple-darwin x86_64-apple-darwin
cargo build --release --manifest-path "$ROOT/Cargo.toml" --target aarch64-apple-darwin
cargo build --release --manifest-path "$ROOT/Cargo.toml" --target x86_64-apple-darwin

lipo -create \
  "$ROOT/target/aarch64-apple-darwin/release/solasclient" \
  "$ROOT/target/x86_64-apple-darwin/release/solasclient" \
  -output "$MACOS_DIR/solasclient-rust"
chmod +x "$MACOS_DIR/solasclient-rust"

echo "[solas-macos] Ad-hoc codesigning Solas Client.app..."
codesign --force --deep --sign - "$APP_DIR"

echo "[solas-macos] Creating Solas-Client-macOS.dmg..."
STAGE="$(mktemp -d)"
cp -R "$APP_DIR" "$STAGE/"
ln -s /Applications "$STAGE/Applications"
hdiutil create -volname "Solas Client" -srcfolder "$STAGE" -ov -format UDZO "$ROOT/Solas-Client-macOS.dmg"
rm -rf "$STAGE"

echo "[solas-macos] Done! Built $ROOT/Solas-Client-macOS.dmg"
