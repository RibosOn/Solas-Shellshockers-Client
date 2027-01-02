# Changelog

## Versioning Scheme
- **`v1.x.x` — Beta Pre-Release**
  - `1.2.x`: Minor updates, fixes, packaging, and small tweaks.
  - `1.x.0`: Slightly major beta updates and feature milestones.
- **`v2.x.x+` — Full Release**
  - Major full-release milestones.

---

## `v2.0.1` — Full Release Hotfix (Windows Launch Fixes & Privacy Update)
- **Fixes Windows launch crashes**: Now works out of the box on clean Windows 10/11 PCs without needing Visual C++ Redistributable (`VCRUNTIME140.dll`).
- **Cleaner Chrome & Edge app windows with zero popups**: Launches straight into a clean borderless game window on Chrome and Edge with zero browser permission popups and automatic fallback (**Thorium → Brave → Chrome → Edge → WebView2**) if a browser is unavailable or blocked.
- **Removes custom Chat feature**: Completely removed custom Chat and all third-party chat connections (zero chat WebSockets on startup or in-game).
- **More private Feedback & Loadouts**: In-app Feedback now sends through Solas's secure proxy with no webhook exposed in the client, and loadout session details stay strictly private in memory.
- **Updated Transparency Report & Credits**: Updated full line-by-line transparency documentation and community credits (**Seq** for Replay Mod).

## `v2.0.0` — Full Release (HyperCore v2 Engine, Thorium AVX2 Native Host & Precision FPS Limiters)
- **Multi-Engine Native Chromium Host (`src/browser_host.rs`, `src/main.rs`)**:
  - Upgraded the native Rust launcher to auto-detect and host the fastest available browser engine in priority order: **Thorium AVX2** (bundled portable `runtime/thorium/` or system install) → **Brave** → **Google Chrome** (pure std-Rust loopback CDP `document_start` injection) → **Microsoft Edge** → **Edge WebView2** fallback, with a live engine switcher inside **Right-Shift → Performance**.
  - Launches in clean borderless `--app` mode with native MV3 `world: "MAIN"` `document_start` injection, stripped legacy FPS-degrading D3D11 flags, automatic discrete-GPU registry pinning (`DirectX\UserGpuPreferences`), Win32 process-tree `HIGH_PRIORITY_CLASS` + Windows 11 timer/EcoQoS throttle opt-out, 1ms Windows timer precision (`timeBeginPeriod(1)`), and authenticated `127.0.0.1` loopback IPC (`X-Solas-Token`).
  - Verified up to **5,263+ average / 5,787 peak uncapped render FPS** with **3,333 p99 / 1,470 mean 1% lows** and **~100x fewer canvas presentation stalls** on Shell Shockers.
- **Solas WebGL2 HyperCore v2 Engine (`src-js/01b-hypercore-gl.js`, `src-js/01-engine-patches.js`)**:
  - **Lazy WebGL2 State Commit**: Defers and deduplicates `useProgram`, `uniform*`, `bindFramebuffer`, `viewport`, `cullFace`, `activeTexture`, cached `isContextLost()`, and lazy 1024×1024 shadow FBO clears to eliminate redundant driver calls per frame with bit-exact visuals.
  - **8-Band NVIDIA D3D11 Hi-Z Depth Clearing**: Tuned split-depth clearing (`depthBands = 8`, selectable `1 / 8 / 16`) alongside spatial BVH frustum-culled map drawing (`WEBGL_multi_draw`) and optional **No Egg Shadows** (`no-egg-shadows`) performance toggle.
  - **Smart Canvas Presentation Heartbeat (`maxBlitGapMs = 3.9 ms`)**: Guarantees steady canvas presentation cadence during extreme uncapped framerates, cutting frame-presentation gaps >4.69 ms by ~100x while preserving peak throughput and silky 1% / 0.1% lows.
- **Precision Customizable FPS Limiter Studio (`src-js/10-gui-right-shift.js`, `src-js/01b-hypercore-gl.js`)**:
  - Live, zero-restart FPS controls under **Right-Shift → Performance → HyperCore FPS Limiter & Engine Studio**: **Uncapped Turbo (`0`)**, **1-Click Presets** (`60 / 120 / 144 / 165 / 240 / 300 / 360 / 480 / 500 / 1000`), **Custom Exact Input** (`15–2000 FPS`), **Display Hz Sync**, plus independent **Menu / Lobby FPS Cap** and **Background / Minimized FPS Cap**.
  - Selectable frame pacing methods (**Hybrid Sleep+Spin** for ultra-tight frametimes or **Accumulator / Zero-Spin** for cool laptops) with GPU `fenceSync` reuse to avoid duplicate fences.
- **Zero-Stutter UI & In-Match Telemetry (`src-js/03-mod-registry.js`, `src-js/06-mods-hud-stats.js`, `src-js/08c-mods-hud-pack.js`, `src-js/09d-mods-friends.js`, `src-js/10-gui-right-shift.js`)**:
  - Eliminated worker `Float32Array.sort()` spikes during matches, disabled the closed Right-Shift GUI stylesheet while pointer-locked, added CSS `contain: layout style` isolation on HUD overlays, and replaced heavy `MutationObserver` subtree scans with lightweight polling.
- **Optional Portable Thorium AVX2 Runtime (`Solas-Thorium-AVX2-Runtime-Win64.zip`)**:
  - Lightweight Clean and Normal ZIPs stay ~2 MB for fast downloads and 1-click SHA-256-verified in-app auto-updates, while an optional drop-in **Thorium AVX2 Runtime** archive is attached directly on GitHub Releases for instant portable 5,200+ FPS without installing anything system-wide.

## `v1.7.2` — Beta Pre-Release (Browser Auto-Launcher Mod & Security Hardening)
- **New Mod — Browser Auto-Launcher (`browser-app-launcher`, Automation — OFF by default)**:
  - Opt-in native Win32 browser watcher (`--browser-watcher`) and `solasclient://` URI protocol handler (`--protocol`) that detect when you open Shell Shockers in Chrome, Edge, Brave, Firefox, Opera, Vivaldi, or Arc while Solas is closed and prompt (or auto-launch immediately if enabled) to open the Solas Client app instead.
  - Also includes a browser-mode floating launch banner (`#solas-browser-handoff`) when running `solascore.user.js` in Tampermonkey, with 1-click **Launch Solas App**, **Dismiss**, and **Turn Off** controls.
  - Turning the mod OFF immediately stops the watcher and cleanly removes `HKCU\Software\Classes\solasclient` and any optional `HKCU\...\Run\SolasBrowserWatcher` startup entry.
- **Security & Transparency Hardening (`src/main.rs`, `src-js/10-gui-right-shift.js`)**:
  - **SmartScreen Kept Enabled**: Removed `msSmartScreenProtection` from WebView2's `--disable-features` flag so Microsoft Edge SmartScreen stays active inside the embedded browser.
  - **SHA-256 Verified Visible Updater**: Removed `-WindowStyle Hidden` / `CREATE_NO_WINDOW` from the updater and added mandatory SHA-256 checksum verification (`Get-FileHash -Algorithm SHA256`) cross-checked against each release's `SHA256SUMS.txt` and GitHub Releases API `asset.digest` before extracting any update.
  - **Pure-Rust Relaunch**: Replaced PowerShell relaunch waiting with native Win32 `--wait-pid` handling (`OpenProcess` + `WaitForSingleObject`).

## `v1.7.1` — Beta Pre-Release (Minor Bug Fix: GUI Layout & Branding Polish)
- **Fixed Right-Shift Mod Tile Button Overlap & Game CSS Bleed (`src-js/10-gui-right-shift.js`, `src-js/08c-mods-hud-pack.js`)**:
  - Fixed the `OPTIONS` button overlapping the `ENABLED` / `DISABLED` toggle bar inside 3-column mod tiles (`.sh-gear:not(.sh-tile-opt-btn)` rule scoping).
  - Scoped `#sh-client-root` and `.solas-lhud` inline typography resets so Shell Shockers' global `span`/`b`/`strong` stylesheet can no longer inflate menu titles, telemetry readouts, or theme labels.
  - Cleaned up sidebar group labels (`UTILITY` for Shell Helper) and unified all Solas HUD, preset, and module naming (`Solas Midnight`, `Solas Frost`, `Solas Eclipse`, `Keystrokes HUD`, `Toggle Auto-Run`).

## `v1.7.0` — Beta Pre-Release (3-Column UI Redesign, Laptop-Safe FPS Uncapper & 18 New Mods)
- **3-Column Mod Tile UI Redesign (`src-js/10-gui-right-shift.js`, `src-js/09b-mods-themes.js`, `src-js/01-engine-patches.js`)**:
  - Redesigned the Right-Shift menu with 3-column responsive mod tiles (`repeat(auto-fill, minmax(236px, 1fr))` with `content-visibility: auto` isolation), category emblems, full-width tactile **`ENABLED` / `DISABLED`** toggle bars, side-by-side **`OPTIONS`** panels, topbar **`HUD`** quick-editor button, **1-Click Hardware Quick Profiles** inside the Profile Manager, and a redesigned boot splash.
  - Added 3 new dark-glass theme presets (*Solas Midnight* as the new default, *Solas Frost*, and *Solas Eclipse* — **12 curated presets total**).
- **Zero-Lag Laptop-Safe FPS Uncapper (`src/main.rs`, `src-js/01-engine-patches.js`)**:
  - Exported Windows hybrid-GPU preference symbols (`NvOptimusEnablement` & `AmdPowerXpressRequestHighPerformance`) so Optimus/Switchable laptops automatically launch on the discrete GPU.
  - Added 1ms Windows high-precision timer resolution (`winmm::timeBeginPeriod(1)` with RAII cleanup) and disabled Windows 11 `IGNORE_TIMER_RESOLUTION` + `EXECUTION_SPEED` throttling and `CalculateNativeWinOcclusion` throttling so laptops never hit 15.6ms timer cliffs or false occlusion FPS drops.
  - Added native laptop & battery power detection (`GetSystemPowerStatus` + live `navigator.getBattery()` updates) with **Adaptive Anti-Saturation Pacing** (measures rolling worker frame work time `ewmaWorkMs` so laptop iGPUs never queue up input lag), **Auto Laptop Menu FPS Cooldown** (keeps fans quiet in lobbies), and a 1-click **Apply Native Uncap & Relaunch** button (`relaunch_client` IPC).
- **18 New Fair-Play HUD & QoL Mods (`src-js/08c-mods-hud-pack.js`)**:
  - **PvP HUD Suite (All Draggable with Shared HUD Editor)**: *Keystrokes HUD* (WASD, LMB/RMB + live CPS, Spacebar, Chroma), *CPS Counter HUD*, *FPS & Frametime Sparkline Graph* (FPS, 1% Low, ms), *Multi-Kill & Life Counter* (Double-to-Godlike banner + Life Kills & KPM), *Clock & Session Timer*, *Memory & Battery HUD*, *Server, Map & Lobby Pill* (1-click Copy Lobby Code), *Crosshair Ammo Bar*, and *Nick Hider (Streamer Privacy)*.
  - **Combat & World Clarity**: *Custom Kill & Hit Marker*, *Toggle Auto-Run*, *Low-HP Screen Vignette & Heartbeat Cue*, *Sensitivity & DPI Converter* (Valorant/CS2/Apex/Overwatch/Fortnite -> Shell Shockers `cm/360` + 1-click apply), and *Fullbright & Map Clarity* (4 presets).
  - **QoL, Utility & Laptop Performance**: *Auto-GG & Quick Chat Macros*, *Audio Focus & Quick Mute* (auto-mute when minimized + live slider), *Lobby & Mirror Bookmarks*, and *Laptop Power & Thermal Optimizer* (1-click *Laptop Smooth Uncap*, *Laptop Battery Quiet*, *Ultra-Low Potato FPS*, and *Desktop Max Uncap* profiles + iGPU Low-Blur mode).

## `v1.6.0` — Beta Pre-Release (UI Redesign, Function & Call-Site Anti-Cheat, Full Userscript Runtime & Mod Fixes)
- **Tactical Glass & Carbon UI Redesign (`src-js/10-gui-right-shift.js`, `src-js/03-mod-registry.js`, `src-js/01-engine-patches.js`)**:
  - Redesigned the Right-Shift studio shell with ambient top radial accent glow, accessible `:focus-visible` outlines, standardized `scrollbar-width: thin` + `scrollbar-color` (with WebKit fallback), custom checkboxes/color inputs, CSS-zoom-aware smooth range sliders (`attachSmoothSlider` & `enhanceAnyCustomPanelSliders`), redesigned `#solas-boot-splash`, frosted left-accent toast cards (queuing early `document-start` toasts until `DOMContentLoaded`), and a redesigned top-left active-modules arraylist HUD.
  - Added a live **topbar telemetry strip** (`#sh-top-tele`: live `FPS`, `PING`, `DISP Hz`, and `ON` count), `/` and `Ctrl+K` quick search focus with `Esc` clear/close, sidebar footer with active theme readout & Collapse/Themes shortcuts, section filter chips (`All`, `Enabled`, `Pinned`, `Bound`) with pinned-first sorting, per-module **Pin** buttons, and drawer **Reset Defaults** footers.
  - Added an inline **Solas Profile Manager** modal (`#sh-profile-modal`) supporting paste import, `.json` file upload, backup download, and Reset All.
- **3 New Theme Presets & Reset Controls (`src-js/09b-mods-themes.js`)**: Added *Cyber Neon*, *Midnight Sapphire*, and *Crimson Eclipse* (9 presets total, *Obsidian* default preserved) plus a **Reset Tweaks** button (`#solas-reset-custom`).
- **Function & Call-Site Anti-Cheat (`src-js/02-userscript-runtime.js`)**:
  - Added multi-header `parseAllMetas()` scanning (preventing multi-header concatenation bypasses) and a single-pass JS tokenizer `extractExecutableCode()` that strips `//` & `/*...*/` comments and CSS/HTML blobs before scanning.
  - Zero false positives on legitimate themes/HUD/UI scripts mentioning cheat terms in comments or CSS, while continuing to block aimbot, silent-aim, triggerbot, ESP/wallhack, anti-bloom, hitbox scaling, WASM aim export hooks, Worker look injection, and binary packet tampering with detailed category warnings.
- **Upgraded Tampermonkey/GM Userscript Runtime (`src-js/02-userscript-runtime.js`, `src-js/01-engine-patches.js`)**:
  - Added `@require` and `@resource` parsing with fetch + `localStorage`/memory caching (synchronous fast-path when cached or no external deps), `GM_addElement` / `GM.addElement`, `GM_getResourceText` / `GM_getResourceURL`, `GM_openInTab` / `GM.openInTab`, `GM_download` / `GM.download`, `GM_addValueChangeListener` / `GM_removeValueChangeListener`, live inline source editing via `GM.updateCode`, and an early `document-start` `document.body` proxy so scripts appending before `<body>` mounts don't crash.
  - Added **Verify Anti-Cheat** live scanner button (`#sh-gm-scan`), drag-and-drop `.user.js` install, status/`@require` badges, Re-Run button, and inline code editor inside the Userscripts tab.
  - Chained `holdGameScript` `put()` through `HTMLElement.prototype.appendChild` when re-inserting held inline scripts so theme scripts hooking `appendChild` receive the game bundle cleanly.
- **Automation & Clipboard Reliability (`src-js/07-mods-automation.js`, `src-js/01-engine-patches.js`)**:
  - Fixed `?STATS` & `?SAVE` chat commands to target Shell Shockers' live `#chatIn` / `#chatOut` selectors (invoking `extern.startChat()` and avoiding self-reply loops).
  - Updated *Quick Private Map Creator* & *Quick Castle Teams Lobby* to auto-open the Create Private Game dialog from the home screen when closed.
  - Added universal `window.__shCopyText` with offscreen `<textarea>` `execCommand("copy")` fallback.

## `v1.5.5` — Beta Pre-Release (Health-Bar Mod)
- **Added Health-Bar Mod (`sh-health-bar`)**: Added an optional animated SVG health bar replacement with low-health and heal sound FX to the Shell Helper / Utility section (OFF by default, scoped CSS/SVG with clean enable/disable teardown). Credits: `flygOn LiTe`.

## `v1.5.4` — Beta Pre-Release (High-FPS Freeze Fixes, Faster Map Drawing & Faster Screen Clearing)
- **Faster Map Drawing (`fast-map-drawing`)**: Added spatial chunking, frustum culling, nearest-first draw ordering, and `WEBGL_multi_draw` support in the Rust WebGL2 worker so only visible parts of the map are drawn each frame with identical visuals.
- **Faster Screen Clearing (`fast-screen-clearing`)**: Added NVIDIA Direct3D11 screen-clearing optimizations in the Rust WebGL2 worker that skip redundant color/depth clears and `READ_FRAMEBUFFER` invalidations via split depth ranges (`0.125–1` / `0–0.125`) after skybox frames.
- **Eliminated Main-Thread `MessageChannel` Spinning (`src-js/01-engine-patches.js`)**: Removed the 0ms `MessageChannel` spin loop from main-thread `requestAnimationFrame`. Shell Shockers' Rust/WASM 3D engine renders inside its Web Worker, so main-thread UI, Motion Blur, and Replay loops now stay smoothly synchronized with native `requestAnimationFrame` instead of starving the event loop at high FPS. Fixed hidden-tab timer ID collisions in `cancelAnimationFrame`.
- **Freeze-Safe Rust Worker Frame Scheduler & Backpressure (`src-js/01-engine-patches.js`)**: Replaced the single-slot `MessageChannel.port1.onmessage` handler with a FIFO queue so concurrent `engine.wake()` / frame calls can never drop a render callback and halt the loop. When WebView2 native uncapping (`--disable-frame-rate-limit`) or driver VSync bypass is active, the worker delegates directly to compositor-paced `requestAnimationFrame`; otherwise uncapped mode applies a safe 360 FPS soft ceiling, cooperative yields, and main-thread `__shAck` backpressure fallback so the GPU command buffer cannot stall and freeze the window.
- **Worker Frame JSON Deduplication & Context Recovery (`src-js/01-engine-patches.js`)**: Deduplicated identical `msg[4]` HUD and `msg[5]` roster payloads to stop redundant `JSON.parse()` spikes on the main thread every frame, ensured `engine.setVisible` always restores visibility on focus/unhide, and added `webglcontextlost` / `webglcontextrestored` recovery listeners.
- **Motion Blur & Replay Native rAF (`src-js/05b-mods-motion-blur.js`, `src-js/08b-mods-replay.js`)**: Routed Motion Blur and Replay frame loops through `__shNativeRAF`, skipped synchronous `getImageData()` GPU readbacks during locked gameplay, and throttled menu opacity checks to 500ms.
- **Removed Mid-Match RAM Working-Set Trim Stalls (`src/main.rs`, `src-js/10-gui-right-shift.js`)**: Removed the blind 8-second startup working-set trim and automatic trim inside `apply_ram_limit()`, raised the default WebView2 V8 heap ceiling from 768 MB to half of system RAM (`1024–4096 MB`), and switched the RAM watchdog to a 30s interval that never trims mid-match (only once when hidden or above 92% heap). Exposed `nativeUncapActive` from Rust into the JS bootstrap.

## `v1.5.3` — Beta Pre-Release (Full Inventory Display Fix)
- **Fixed Full Inventory Visibility Bug (`src-js/01-engine-patches.js`)**: Fixed a braceless `for`-loop bug in the `skin-visualizer` patch where inserting a separate `if` statement pushed Shell Shockers' real `this.inventory[i].id` ownership check outside the loop, causing owned items not to appear when **Skin Visualizer** was OFF. Now keeps the check inside a single `if` statement and returns `!!window.__shSkinVisualizer` as the fallback (also handling empty inventories cleanly when Skin Visualizer is ON).
- **Live Inventory Refresh (`skin-visualizer`)**: Toggling Skin Visualizer ON or OFF now refreshes the active inventory grid immediately.
- **Hardened Inventory Favorites Hook (`inventory-favorites`)**: Wrapped the `populateItemGrid` filter/sort logic in `try/catch` and safely checked `vueData.equipMode` so it can never break or hide inventory items.

## `v1.5.2` — Beta Pre-Release (Theme Builder Sliders Fix)
- **Fixed Theme Builder Corner Radius, Glass Blur, Menu Opacity & Wallpaper Opacity Sliders**:
  - Wired `--solas-blur` directly into `#sh-client-root`, `#sh-client-shell`, `#sh-hint-pill`, `#sh-feedback-btn`, and `#sh-feedback-modal` `backdrop-filter` rules (previously hardcoded to `blur(7px)` / missing on the shell).
  - Wired `--solas-radius` across all menu elements (`.sh-card`, `.sh-subpanel`, `.solas-preset-btn`, `.solas-dropzone`, `.sh-btn`, `.sh-input`, `.sh-search`, `.sh-tab`, and `.sh-fb-panel`) with expanded `0–24px` range.
  - Added **Menu Opacity (`35–100%`)** slider applying real-time alpha transparency to `--solas-bg` and `--solas-sidebar` so **Glass Blur** and background translucency are immediately visible on every preset and custom color.
  - Fixed live label readouts (`Corner Radius (Xpx)`, `Glass Blur (Xpx)`, `Menu Opacity (X%)`, `Wallpaper Opacity (X%)`) to update on every drag frame instead of staying frozen.
  - Fixed falsy `0px` snapping bug (`parseInt(...) || 18`) and `Number(undefined) ?? 0.35` (`NaN`) bug.
  - Added `.solas-has-wallpaper` translucent sidebar/card overrides and dynamic home-screen scrim alpha so uploaded wallpapers remain clearly visible and respond smoothly to **Wallpaper Opacity**.

## `v1.5.1` — Beta Pre-Release (Visual HUD Editor, Valorant/CS2 Crosshairs, Game Fixes, Chat Enhancer, Rejoin, Inventory Favorites & Account Guard)
- **Visual HUD Layout Editor & Streamer Privacy (`hud-customizer`)**: Drag-and-drop 2:1 layout editor to reposition and resize all 6 core HUD widgets (`FPS/Ping`, `Kill Feed`, `Health`, `Weapon/Ammo`, `Team Score`, `Coop Status`), plus **Hide Other Players' Names** blur toggle and pause/respawn auto-centering.
- **Hide HUD (Screenshot Mode) (`hud-hide-hotkey`)**: Toggle all in-game HUD overlays on/off with a hotkey for clean screenshots and cinematics.
- **Pinned Pause Stats & Personal Records (`pinned-pause-stats`)**: Live K/D/KDR card pinned to the pause menu with per-map Personal Records saved locally (10+ kills required for best KDR).
- **Valorant, CS2 & Solas Crosshair Code Import (`custom-crosshair`)**: Paste Valorant (`0;P;...`), CS2 (`CSGO-...` / `CS...` share codes with checksum validation), or Solas (`SOLAS-CH-...`) codes directly in Custom Crosshair Pro, or copy your current crosshair code.
- **Frame-Jitter Fix for Scoped Crosshair (`hide-scope-lines`)**: Replaced global `body:has()` rules with a lightweight `#scopeBorder` attribute observer.
- **Shell Shockers Game Fixes (`game-fixes`)**: Chick'n Winner recovery fix, 1-click egg crack, Early Respawn Guard, Chat While Dead (Enter), and Blank Egg / double-leave fix.
- **Quick Quit & Quick Team Switch (`quick-match-actions`)**: Optional skip-confirmation actions for leaving matches or switching teams.
- **Rejoin Last Match Button (`rejoin-last-game`)**: Home-screen Rejoin shortcut shown for 5 minutes after leaving or disconnecting from a match.
- **Chat Enhancer (`chat-enhancer`)**: Single-observer pipeline adding Long Chat History, pause-menu timestamps, `@player` autocomplete & chime with background tab title unread count, chat cooldown bar, clickable game/friend/crosshair codes, and Copy Chat Log.
- **Inventory Favorites & Collection Counter (`inventory-favorites`)**: Star favorite items, filter to favorites or sort them first, and inspect a live collection completion breakdown.
- **Account Guard (`account-guard`)**: Blocks unauthorized Firebase email and password changes from external scripts, with optional timed unlock.

## `v1.5.0` — Beta Pre-Release (Friends Chat, Loadout Saver, Anti-Cheat, Motion Blur, Skin Visualizer & GUI Rework)
- **Removed Custom Photobooth & 3D Models**: Removed `solas_photobooth.html`, `src-js/photobooth/`, and the in-game Photobooth replacer across Windows, Linux, and macOS builds for a leaner, faster client.
- **Redeemed Items Popup Fixed (`troll-redeemer`)**: Automatically closes the Solas GUI before showing redeemed items and includes a guaranteed visual reward popup fallback (`#sh-redeem-popup`) so redeemed items always pop up immediately.
- **Removed Streak System Completely**: Removed the remaining `streak` reactive atmosphere preset and kill-streak tracking.
- **Added Skin Visualizer (`skin-visualizer`)**: Replaces Toggle Skin Visibility in **World** with visual-only skin previewing.
- **Added Motion Blur (`motion-blur`)**: Added customizable motion blur with frame trails, directional mouse smear, presets, backup/restore, auto performance scaling, and hotkeys (`F8` toggle, `M` menu), wired into WebGL & Rust worker `preserveDrawingBuffer`.
- **Added Loadout Saver (`sh-loadout-saver`)**: Save, import, copy, and equip Shell Shockers loadouts via `saveLoadout` (`Credits: IR / quackshot`).
- **Added Custom Friends Tab (`sh-friends-chat`)**: Direct friend messaging integrated in a new **Friends** tab (`credits to saad`).
- **Added Userscript Anti-Cheat**: Scans pasted, uploaded, and disk `.user.js` scripts for aimbot/ESP/wallhack/anti-bloom/WASM/packet cheat signatures (such as Shellhax, LibertyMutualV2, StateFarm Client V3) and blocks them with clear warning banners and toasts.
- **Fixed Hide Sniper Scope Lines (`hide-scope-lines`)**: Replaces the `#maskmiddle` scope graphic with a clean black circular cutout so crosshair lines inside the lens are genuinely removed while keeping the black outer circle intact.
- **Fixed Range Slider Dragging & Reworked GUI**: Added custom pointer-capture smooth range sliders (`attachSmoothSlider`), isolated mouse/pointer events inside `#sh-client-shell`, preserved scroll position across re-renders, added GPU-accelerated open animation, and reduced blur overdraw for smoother performance.

## `v1.4.0` — Beta Pre-Release (In-App Auto-Updater & Old-Version Auto-Cleanup)
- **Built-In In-App Auto-Updater (`auto-updater` + `install_update`)**: Solas Client checks GitHub Releases automatically, surfaces an **Update** pill in the topbar & **Performance** tab, downloads the matching Clean or Normal `.zip` directly from GitHub Releases, replaces your old client files in-place cleanly, and relaunches automatically (preserving `%LOCALAPPDATA%\SolasClient\` settings, login, and userscripts).
- **Automatic Old-Version Process Handoff & Cleanup**: Launching a newer Solas Client cleanly stops any lingering older `solasclient.exe` / WebView2 processes holding the profile lock, removes previous unpacked release folders automatically once superseded by a newer semver, and includes an automatic `profile-vX.Y.Z` WebView2 fallback so having old downloads on disk never blocks launching again.

## `v1.3.3` — Beta Pre-Release (Crosshair Slider Fix & UI Cleanup)
- **Fixed Crosshair Pro Slider Dragging (`R.setValue`)**: Dispatched `sh:mod-value-changed` instead of rebuilding the entire Right-Shift GUI DOM on every `oninput` tick so sliders (`Arm Length`, `Arm Width`, `Arm Gap`, `Arm Scale`, `Arm Opacity`, etc.) drag smoothly without losing focus or mouse capture.
- **Removed Killstreak Style Rank & Hit Synth HUD (`killstreak-combo-hud`)**: Removed the streak HUD overlay and rank system from Combat.
- **Removed Toggle Skin Visibility (`skin-visibility`)**: Removed the Toggle Skin Visibility mod from World.

## `v1.3.2` — Beta Pre-Release (Minor Update: Accurate Hide Sniper Scope Lines)
- **Fixed "Hide Sniper Scope Lines" (`hide-scope-lines`)**: No longer fades or removes the black outer scope circle (`#scopeBorder`). Now tracks live `solas-scoped` state from the Rust renderer HUD frames to genuinely hide scope crosshair lines (`#crosshairContainer` / `.crosshair`) and the Tri-Hard/AUG red-dot (`#redDotReticle`) while scoped, with per-setting toggles for Crosshair Lines, Red-Dot, and Center Dot.

## `v1.3.1` — Beta Pre-Release (Spotify Popup White-Screen Fix & No-Login Browse)
- **Fixed Spotify Companion Window White Screen (`src/main.rs`)**: Matched WebView2 `AdditionalBrowserArguments` across the main client and Spotify companion window (`ERROR_INVALID_STATE` fix), increased `--renderer-process-limit=4`, kept the window hidden until WebView initialization succeeds (with dark background & system browser fallback), and routed Spotify embed "Log in" popups straight into the companion window.
- **Browse & Search Spotify Without Logging In**: Added **Browse Spotify (No Login)** and **Search Spotify** directly in the **Spotify** tab, expanded public presets to 10 curated playlists, and added an in-window **Send to HUD** + **Sync & Close** floating bar inside the Spotify companion window.

## `v1.3.0` — Beta Pre-Release (Minor-Major Update: Spotify Music Link & Player)
- **New `Spotify` Studio Tab (`spotify-player`)**: Link any `open.spotify.com` track, album, playlist, artist, or `spotify:` URI directly inside Solas Client, save personal bookmarks, or launch 1-click gaming playlists (*Lo-Fi Beats*, *Power Gaming*, *Phonk*, *Today's Top Hits*, *Beast Mode*).
- **Native Persistent Spotify Account Window (`open_spotify_window`)**: Connect your Spotify account cleanly inside Solas Client's persistent WebView2 profile so full playback carries straight into the in-game embed (`0` credentials read by Solas).
- **Floating In-Game Mini-Player (`#solas-spotify-hud`)**: Dark minimalist corner overlay with compact `80px` bar or `352px` tracklist, opacity slider, and automatic HUD chrome hiding while pointer-locked so music keeps playing mid-match.
- **Native Media Key Controls (`spotify-media-keys`)**: Default `F7` (Previous), `F8` (Play/Pause), and `F9` (Next) OS-level media hotkeys + quick buttons inside the GUI.

## `v1.2.1` — Beta Pre-Release (Direct GitHub Downloads & Automated Changelog)
- **Instant GitHub Download Folders & ZIPs**: Attached both ready-to-run edition folders (`downloads/Solas-Client-Clean-No-Account-Switcher/` and `downloads/Solas-Client-Normal-Version/`) plus 1-click ZIP archives directly in the repository for instant access.
- **Automated Semantic Versioning & Discord Changelog Integration**: Added `scripts/bump-version.mjs`, `scripts/notify-changelog.mjs`, and `.github/workflows/discord-changelog.yml` so every release bumps versions consistently and dispatches formatted changelog embeds to Discord.
- **Rebuilt & Verified Packages**: Rebuilt Windows (`solasclient.exe --self-test` v1.2.1), `solascore.user.js`, Linux (`Ubuntu`/`Debian`/`Arch`), and macOS bundles for both Clean and Normal editions.

## `v1.2.0` — Beta Pre-Release
- Migrated all Shell Shockers rendering hooks from Babylon.js to the native Rust/WASM OffscreenCanvas renderer (`#rustCanvas` + `rust/worker.js` bridge).
- Added native **Max RAM Allocation Limiter** (`300 MB` – system maximum RAM) with live `SetProcessWorkingSetSize` trimming and `--js-flags=--max-old-space-size`.
- Added strict lazy-loading 3D Photobooth thumbnails with WebGL teardown on deselect to minimize idle GPU/RAM usage.
- Preserved automatic monitor refresh-rate FPS capping (`60Hz = 60 FPS`, `144Hz = 144 FPS`, `240Hz = 240 FPS`).
- Published both Clean Edition (No Account Switcher) and Normal Edition.
