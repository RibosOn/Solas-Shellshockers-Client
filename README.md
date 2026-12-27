# Solas Shellshockers Client (`v1.7.2` — Clean Edition, No Account Switcher)

**Author:** Lanrad

A native **Rust (WebView2)** desktop launcher and modular client for **Shell Shockers** — featuring a redesigned **Right-Shift (`R-Shift`) Mod Menu** with 3-column mod tiles, draggable HUD overlays (*Keystrokes*, *CPS*, *FPS & Frametime Graph*, *Multi-Kill*, *Clock*, *Memory/Battery*, *Server Pill*, *Ammo Bar*), **Zero-Lag Laptop-Safe FPS Uncapper** (1ms timer precision, hybrid-GPU hints, adaptive anti-lag pacing), **Visual HUD Editor**, **Valorant/CS2 Crosshair & Sensitivity Converters**, **Fullbright**, **Auto-GG**, **Nick Hider**, **Game Fixes & Chat Enhancer**, **Account Guard**, **Theme Studio (12 Presets incl. Solas Midnight/Frost/Eclipse)**, an [isolated userscript manager](USERSCRIPTS.md) for compatible Tampermonkey-style overlays and themes, **Lanrad's Stats Mod v3.0**, **Friends Chat** (`credits to saad`), **Loadout Saver** (`IR / quackshot`), **Motion Blur**, **Skin Visualizer**, and **FPS/GPU/Audio Optimizations** (FPS automatically capped to your monitor refresh rate by default: 60Hz = 60 FPS, 144Hz = 144 FPS, 240Hz = 240 FPS, etc.).

> **Is this an account stealer? No.** Read the full audit: [SECURITY-AND-TRANSPARENCY.md](SECURITY-AND-TRANSPARENCY.md) (every network call listed, how to verify it yourself).

## Instant Downloads (`v1.7.2` — Beta Pre-Release)

| Edition | Browse Folder (Instant Files) | Direct 1-Click ZIP |
| :--- | :--- | :--- |
| **Clean Edition (Recommended — No Account Switcher)** | [downloads/Solas-Client-Clean-No-Account-Switcher/](downloads/Solas-Client-Clean-No-Account-Switcher/) | [Solas-Client-v1.7.2-Clean-No-Account-Switcher.zip](https://github.com/RibosOn/Solas-Shellshockers-Client/raw/main/downloads/Solas-Client-v1.7.2-Clean-No-Account-Switcher.zip) |
| **Normal Edition (Full — Includes Account Switcher)** | [downloads/Solas-Client-Normal-Version/](downloads/Solas-Client-Normal-Version/) | [Solas-Client-v1.7.2-Normal-Version.zip](https://github.com/RibosOn/Solas-Shellshockers-Client/raw/main/downloads/Solas-Client-v1.7.2-Normal-Version.zip) |

- **GitHub Releases & Changelog**: [Release `v1.7.2`](https://github.com/RibosOn/Solas-Shellshockers-Client/releases/tag/v1.7.2) · [CHANGELOG.md](CHANGELOG.md)
- **Versioning**: `v1.x.x` = Beta Pre-Release (`1.2.x` minor updates, `1.x.0` slightly major updates) · `v2.x.x+` = Full Release.

## Highlights
- **Native Rust WebView2 Launcher (`solasclient.exe`)**:
  - Launches `https://shellshock.io/` (or any mirror via `--url <url>`) with hardware GPU rasterization, zero-copy compositing, process-limit & V8 memory caps (`--renderer-process-limit=3`, `--js-flags=--max-old-space-size=768`), Windows working-set RAM trimming, and FPS automatically capped to your monitor's refresh rate by default (`60Hz = 60 FPS`, `144Hz = 144 FPS`, `240Hz = 240 FPS`; `--disable-frame-rate-limit` / `--disable-gpu-vsync` are added only when **Uncap FPS** is turned on in **Performance** and the client is restarted).
  - **Resolution & DPI Adaptive**: Automatically scales the launcher window and in-game Solas GUI/overlays to match your monitor resolution (720p laptops through 1440p/4K and 21:9/32:9 ultrawide displays), persists user resizes safely, and includes a **Fit Window to Screen** control.
  - Optional `--edge-app` mode to launch Microsoft Edge in borderless app mode.
  - Loads `solascore.user.js` on supported HTTPS game pages. Files in `userscripts/` are offered for review and stay inactive until you approve them.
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
  - **[Userscripts](USERSCRIPTS.md)** lets you paste or import a `.user.js` file, review its scope and grants, and run it in a separate overlay. Try **Load example** for a badge with a persistent counter and a menu command. Scripts requiring game internals or privileged browser extension APIs are unsupported.
  - **Performance**: **Built-In In-Game AdBlocker** (ON by default), **Account Guard** (blocks unauthorized Firebase email/password changes with timed unlock), **In-App Auto-Updater & Old-Version Auto-Cleanup** (1-click in-app update + auto-replaces/cleans previous installs cleanly), **Uncap FPS & Frame Pacer** (OFF / automatically matched to monitor refresh rate by default), **3D Resolution & Ultrawide Scaler** (Auto Smart HiDPI + 21:9/32:9 HUD safe-zone), **Playtime FPS, Ping & Map Analytics**, **Display & Resolution Scaling**, **RAM & Background GPU Optimizer** (0% background GPU + instant working-set trim), Disable AA, High-Perf GPU, BAWK 3D Audio CPU Optimizer, Live FPS & GPU Diagnostic Check, plus a bottom-right **Feedback** button (with built-in slur filter).

## Try the development build

Open **Right Shift → Userscripts → Load example → Install & enable** on `https://shellshock.io/`. Close the menu with Right Shift to see the badge. For your own script, choose a file or paste the complete source and select **Review script**. See the [compatibility and testing guide](USERSCRIPTS.md).

The development build uses its own `SolasClientDev` profile and leaves the normal install, browser auto-launcher and release updater alone. The existing release downloads are unchanged.

## Build & Run

From the project root with Node.js 22+ and Rust stable on Windows, run the following commands.

```powershell
node scripts/bundle-core.mjs
node scripts/verify-core.mjs
cargo test --locked
cargo build --locked --release --features dev-client --target-dir target/dev-client
.\target\dev-client\release\solasclient.exe --self-test
.\target\dev-client\release\solasclient.exe
```

A debug build (`cargo build`) also uses the development profile. The ordinary `cargo build --release` command still builds the standard profile. See [verification steps](USERSCRIPTS.md#verification) for the browser and native fixtures.

You can also install `solascore.user.js` directly in Tampermonkey if playing in a regular browser.

## macOS & Linux Versions
- **macOS — UNRELEASED (Not Yet Fully Released)**: The native macOS `.app` / `.zip` build is currently **unreleased** and still in development. Mac users should use Tampermonkey + [`solascore.user.js`](solascore.user.js) in Chrome or Brave until the full macOS desktop release is ready. *(Experimental build files are in [`macos/`](macos/) and [`Instructions/macOS-Instructions.txt`](Instructions/macOS-Instructions.txt).)*
- **Linux (`Solas-Client-Ubuntu.zip`, `Solas-Client-Debian.zip`, `Solas-Client-Arch.zip`)**: Pick the archive for your distro, run its `install-*.sh` script, and launch `./solasclient`. See `Instructions/HOW-TO-LAUNCH-ALL-OS.txt` (or root `HOW-TO-LAUNCH.txt`).

*Not associated with BWD, made by @drag_los on discord.

Made by Lanrad.
