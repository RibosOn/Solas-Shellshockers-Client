# Solas Client for macOS (`v1.0.0`)

> **Status: UNRELEASED (Not Yet Fully Released)**
> The native macOS desktop build is currently unreleased / in development. Until it is finalized, Mac users are recommended to run [`solascore.user.js`](../solascore.user.js) in Chrome or Brave via Tampermonkey.

## Quick Start (Experimental / Preview)
1. Unzip **`Solas-Client-macOS.zip`** and drag **`Solas Client.app`** into your **`/Applications`** folder.
2. **First-time Gatekeeper note** *(since the app isn't Apple-notarized)*:
   Right-click **`Solas Client.app`** -> **Open**, or run once in Terminal:
   ```bash
   xattr -cr "/Applications/Solas Client.app"
   ```
3. Double-click **`Solas Client.app`** and press **Right Shift** in-game to open the Solas mod menu!

## Tips for Best macOS Performance
- **VSync Default & ProMotion 120Hz+**: Starts capped to your display's VSync for low RAM/GPU usage. Enable **Uncap FPS** in **Performance** and restart to unlock ProMotion 120Hz+ inside `Solas Client.app`.
- **Fast Launch & Lazy 3D Photobooth**: Photobooth 3D models only load on-demand when selected, cutting startup lag and memory footprint significantly.
- **Chrome / Brave App-Mode**: Open the **Performance** tab -> **Launch Chrome / Brave App-Mode** (or run `"/Applications/Solas Client.app/Contents/MacOS/solasclient" --browser-app`) for raw Chromium pointer-lock and uncapped FPS.
- **Drop-in Userscripts**: Put any `.user.js` files in `~/Library/Application Support/SolasClient/userscripts/` (or click **Open userscripts/ Folder** in Performance), or install them directly in the **Userscripts** tab.
- **Optional Universal Native Rust Binary**: If you have Xcode Command Line Tools + Rust installed on your Mac, run `./macos/build-macos-rust.sh` to compile a native Universal (`arm64` + `x86_64`) Rust binary and `.dmg` installer.

Made by Lanrad.
