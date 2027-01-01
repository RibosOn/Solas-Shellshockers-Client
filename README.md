# Solas Shellshockers Client (`v2.0.0` — Full Release · Clean Edition, No Account Switcher)

**Author:** Lanrad

A native **Rust Multi-Engine (Thorium AVX2 / Brave / Chrome / Edge / WebView2)** desktop launcher and modular fair-play client for **Shell Shockers** — powered by **Solas HyperCore v2** (Lazy WebGL2 state commit, 8-band Hi-Z depth clearing, BVH map culling, Smart 3.9ms Canvas Presentation Heartbeat, and **5,200+ uncapped FPS / ~100x fewer presentation stalls**), **Precision Customizable FPS Limiters** (live Uncapped / Custom `15–2000 FPS` / Display Hz / Menu & Background caps with Hybrid Sleep+Spin & Accumulator pacing), a redesigned **3-column Right-Shift (`R-Shift`) Studio** with **83 fair-play mods**, draggable PvP HUD overlays (*Keystrokes*, *CPS*, *FPS & Frametime Graph*, *Multi-Kill*, *Clock*, *Memory/Battery*, *Server Pill*, *Ammo Bar*), **Visual HUD Editor**, **Valorant/CS2 Crosshair & Sensitivity Converters**, **Fullbright**, **Auto-GG**, **Nick Hider**, **Game Fixes & Chat Enhancer**, **Account Guard**, **Theme Studio (12 Presets)**, built-in **Tampermonkey `GM_*` / `@require` Userscript Engine with Function & Call-Site Anti-Cheat**, **Lanrad's Stats Mod v3.0**, **Friends Chat** (`credits to saad`), **Loadout Saver** (`IR / quackshot`), **Motion Blur**, **Skin Visualizer**, and **Spotify Player**.

> **Is this an account stealer? No.** Read the full audit: [SECURITY-AND-TRANSPARENCY.md](SECURITY-AND-TRANSPARENCY.md) (every network call listed, how to verify it yourself).

## Instant Downloads (`v2.0.0` — Full Release)

**Mac preview** · [Clean](downloads/Solas-Client-Clean-No-Account-Switcher/Solas-Client-macOS.zip) · [Normal](downloads/Solas-Client-Normal-Version/Solas-Client-macOS.zip)

If Solas bounces in the Dock and exits, use one of the standalone Mac ZIPs above. The original v2.0.0 downloads below still contain the older launcher. Unzip the Mac preview, quit any running copy of Solas, and replace `Solas Client.app` in Applications. Your settings and userscripts stay in `~/Library/Application Support/SolasClient/`.

| Edition | Browse Folder (Instant Files) | Direct 1-Click ZIP |
| :--- | :--- | :--- |
| **Clean Edition (Recommended — No Account Switcher)** | [downloads/Solas-Client-Clean-No-Account-Switcher/](downloads/Solas-Client-Clean-No-Account-Switcher/) | [Solas-Client-v2.0.0-Clean-No-Account-Switcher.zip](https://github.com/RibosOn/Solas-Shellshockers-Client/raw/main/downloads/Solas-Client-v2.0.0-Clean-No-Account-Switcher.zip) |
| **Normal Edition (Full — Includes Account Switcher)** | [downloads/Solas-Client-Normal-Version/](downloads/Solas-Client-Normal-Version/) | [Solas-Client-v2.0.0-Normal-Version.zip](https://github.com/RibosOn/Solas-Shellshockers-Client/raw/main/downloads/Solas-Client-v2.0.0-Normal-Version.zip) |

- **Optional Portable Thorium AVX2 Runtime (5,200+ FPS Drop-In)**: Download [`Solas-Thorium-AVX2-Runtime-Win64.zip`](https://github.com/RibosOn/Solas-Shellshockers-Client/releases/tag/v2.0.0) from the GitHub Release and extract its `runtime/` folder next to `solasclient.exe` (or install Thorium AVX2 system-wide). Without it, Solas automatically uses your fastest installed browser (**Thorium AVX2 → Brave → Chrome → Edge → WebView2**).
- **GitHub Releases & Changelog**: [Release `v2.0.0`](https://github.com/RibosOn/Solas-Shellshockers-Client/releases/tag/v2.0.0) · [CHANGELOG.md](CHANGELOG.md)
- **Live Website**: [solas-client.solasshellshockers.workers.dev](https://solas-client.solasshellshockers.workers.dev)
- **Versioning**: `v1.x.x` = Beta Pre-Release · `v2.x.x+` = Full Release.

## Highlights
- **Native Rust Multi-Engine Launcher (`solasclient.exe`) & HyperCore v2**:
  - Automatically picks the fastest available engine (**Thorium AVX2 → Brave → Chrome via loopback CDP → Edge → WebView2**) and lets you switch engines anytime from **Right-Shift → Performance**.
  - Launches in clean borderless `--app` mode with MV3 `world: "MAIN"` `document_start` injection, discrete-GPU preference pinning, Win32 process-tree priority + Windows 11 EcoQoS/timer throttle opt-out, 1ms timer precision (`timeBeginPeriod(1)`), and zero legacy FPS-degrading D3D11 flags.
  - **WebGL2 HyperCore v2 Engine**: Lazy WebGL2 state commit, 8-band NVIDIA D3D11 Hi-Z depth clearing, BVH frustum-culled map drawing (`WEBGL_multi_draw`), Smart 3.9ms Canvas Presentation Heartbeat (~100x fewer canvas stalls), and zero-stutter HUD/UI containment.
  - **Precision Customizable FPS Limiters**: Live zero-restart switching between **Uncapped Turbo**, **1-Click Presets (`60–1000 FPS`)**, **Custom Exact Target (`15–2000 FPS`)**, **Display Hz**, separate **Menu / Lobby** and **Background** caps, and **Hybrid Sleep+Spin** vs **Accumulator** pacing with GPU `fenceSync` reuse.
  - **Resolution & DPI Adaptive**: Automatically scales the launcher window and in-game Solas GUI/overlays to match your monitor resolution (720p laptops through 1440p/4K and 21:9/32:9 ultrawide displays), persists user resizes safely, and includes a **Fit Window to Screen** control.
  - Silently loads `solascore.user.js` + any drop-in `.user.js` files inside `userscripts/` at `document-start`.
- **Right-Shift (`ShiftRight`) Minimalist GUI** *(every mod has an ON/OFF toggle & custom Keybind)*:
  - **Combat**: Custom Crosshair Pro (smooth pointer-capture sliders, arms, dot/plus/static, presets, **Valorant / CS2 / Solas code import & copy**), Per-Weapon Crosshair, Hide Dot on Shotgun, Hide Sniper Scope Lines (removes `#maskmiddle` scope lines while keeping the black outer circle, using a lightweight `#scopeBorder` observer with zero global `:has()` stutter), and Quick Zoom & FOV Lock (`60°–90°`).
  - **World**: Skin Visualizer (visual-only), Motion Blur (`F8` toggle, `M` menu, trails, directional smear, presets, auto perf scaling), World Atmosphere & Shaders (Crisp, Synthwave, Comic, CRT, Cyberpunk), Particle & Splat Toggles, and Legacy Weapon Sounds.
  - **HUD & Stats (Lanrad's Stats Mod v3.0 Basis)**: Live K/D/KDR & Team Tracker (with Rust Worker backup), Draggable Live Leaderboard, 2-Team Match Report PNG Export, Discord Live Rich Embed + `gameFeed.txt` Sync, Streaming Layouts, **ShellShockers Replay Mod** (by Lanrad, credits: DANDE's ShellClips — max 1080p 60 FPS instant replays & full-session MP4/MKV export to Downloads), **Visual HUD Layout Editor** (drag & resize all 6 widgets), **Hide HUD (Screenshot Mode)**, **Pinned Pause Stats & Personal Records**, **Hide Other Players' Names**, pause/respawn auto-centering, Frametime `ms`, Session Timer, Pause Volume/FOV Sliders, and HUD Element Hider & Scaler.
  - **Automation**: **Browser Auto-Launcher** (OFF by default — detects Shell Shockers opened in Chrome/Edge/Brave/Firefox/Opera and prompts or auto-launches the Solas app with `solasclient://` protocol support), **Shell Shockers Game Fixes** (Chick'n Winner recovery, 1-click crack, Early Respawn Guard, Chat While Dead, Blank Egg & Double-Leave Fix), **Quick Quit & Quick Team Switch**, **Rejoin Last Match Button** (5-minute home screen shortcut), **Chat Enhancer** (Long Chat History, timestamps, `@player` autocomplete & chime, cooldown countdown, clickable game/friend/crosshair codes, Copy Chat Log), Auto-Pick Best Server, Auto-Record Stats, `?STATS` & `?SAVE` Chat Commands, Quick Private Map Creator, 1-Click Castle Teams Lobby, Auto-Fullscreen.
  - **Fun**: Item Popup Redeemer (auto-closes GUI & shows immediate visual reward popup with Single/Multi ID, Smart Randomizer, Rare Sets), **Valorant Kill Sounds & Banners** (5 Web Audio synth packs, 15 Valorant skin packs, custom audio file upload, & beat-synced glowing kill banners), and Comic Kill Popups.
  - **Shell Helper**: Item Organizer & Loadout Folders, **Inventory Favorites & Collection Counter** (star buttons, filter/sort favorites first, collection progress card), **Loadout Saver** (`saveLoadout` preset manager — **Credits: IR / quackshot**), Population Records & Mirror Switcher.
  - **Friends**: Custom **Friends Chat** tab with direct messaging over `wss://188.245.41.10`, unread badges, notification chime, and draggable chat panel (**credits to saad**).
  - **Spotify**: **Spotify Music Link & Player** — connect your Spotify account in a persistent companion window, link any `open.spotify.com` track/album/playlist/URI, use the floating in-game mini-player (compact bar or tracklist, auto-hides during pointer lock), quick presets, saved bookmarks, and **In-Game Media Hotkeys** (`F7`/`F8`/`F9` native Prev/Play-Pause/Next).
  - **Themes**: 12 curated presets (*Solas Midnight* default, *Solas Frost*, *Solas Eclipse*, *Obsidian*, *Graphite Ice*, *Vanta Rose*, *Emerald Sage*, *Amber Carbon*, *Frosted Glass*, *Cyber Neon*, *Midnight Sapphire*, *Crimson Eclipse*), drag-and-drop **Theme & Wallpaper Uploader** (`.css`, `.json`, `.png`/`.jpg`/`.webp`, URL/raw CSS), live **Corner Radius (`0–24px`), Glass Blur (`0–32px`), Menu Opacity (`35–100%`), Wallpaper Opacity (`5–100%`)** & color customizer with **Reset Tweaks**, and `.solas.json` export.
  - **Userscripts (TM Core + Anti-Cheat)**: Full `==UserScript==` parser & `GM_*` / `GM.*` runtime (`@require`, `@resource`, `GM_addElement`, `GM_openInTab`, `GM_download`, `GM_addValueChangeListener`, inline source editor via `GM.updateCode`) with paste/drag-and-drop/upload install, live **Verify Anti-Cheat** scanner, per-script toggles, keybinds, and built-in **Solas Function & Call-Site Anti-Cheat** blocking aimbot/ESP/wallhack/exploit functions without false positives on comments or CSS.
  - **Performance**: **HyperCore FPS Limiter & Engine Studio** (ON by default — Uncapped Turbo, live `15–2000 FPS` custom targets, separate Menu/Background caps, Hybrid Sleep+Spin & Accumulator pacing, Smart 3.9ms Canvas Heartbeat, 8-band Hi-Z depth clearing, & multi-engine switcher), **Built-In In-Game AdBlocker** (ON by default), **Account Guard** (blocks unauthorized Firebase email/password changes with timed unlock), **In-App Auto-Updater & Old-Version Auto-Cleanup** (1-click SHA-256-verified update), **Faster Map Drawing & Faster Screen Clearing**, **No Egg Shadows**, **3D Resolution & Ultrawide Scaler** (Auto Smart HiDPI + 21:9/32:9 HUD safe-zone), **Playtime FPS, Ping & Map Analytics**, **Display & Resolution Scaling**, **RAM & Background GPU Optimizer**, Disable AA, High-Perf GPU, BAWK 3D Audio CPU Optimizer, Live FPS & GPU Diagnostic Check, plus a bottom-right **Feedback** button (with built-in slur filter).

## Build & Run
```powershell
# 1. Bundle solascore.user.js
node scripts/bundle-core.mjs

# 2. Run automated verification suite
node scripts/verify-core.mjs

# 3. Build native Rust launcher
cargo build --release

# 4. Verify & launch
.\target\release\solasclient.exe --self-test
.\target\release\solasclient.exe
```

You can also install `solascore.user.js` directly in Tampermonkey if playing in a regular browser.

## macOS & Linux Versions
- **macOS — UNRELEASED (Not Yet Fully Released)**: The native macOS `.app` / `.zip` build is currently **unreleased** and still in development. Mac users should use Tampermonkey + [`solascore.user.js`](solascore.user.js) in Chrome or Brave until the full macOS desktop release is ready. *(Experimental build files are in [`macos/`](macos/) and [`Instructions/macOS-Instructions.txt`](Instructions/macOS-Instructions.txt).)*
- **Linux (`Solas-Client-Ubuntu.zip`, `Solas-Client-Debian.zip`, `Solas-Client-Arch.zip`)**: Pick the archive for your distro, run its `install-*.sh` script, and launch `./solasclient`. See `Instructions/HOW-TO-LAUNCH-ALL-OS.txt` (or root `HOW-TO-LAUNCH.txt`).

*Not associated with BWD, made by @drag_los on discord.

Made by Lanrad.
