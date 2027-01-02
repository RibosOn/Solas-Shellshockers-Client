# Solas Client: Complete Security, Privacy & Line-by-Line Transparency Report

**Short answer: Solas Client is not an account stealer, infostealer, keylogger, spyware, or cheat client.** On game load, Solas sends **zero** account IDs, **zero** player names, **zero** device IDs, and **zero** WebSocket/chat connections to any third-party or developer server. In this **Normal Edition**, the single optional feature that accepts user-typed login details is **Account & Email Switcher** (which talks strictly to Google's official `identitytoolkit.googleapis.com` Firebase login API — see Section 5). If you want zero credential-handling code anywhere in the build, use the **Clean Edition** on the `main` branch. Zero raw Discord webhook credentials exist anywhere in the client code or compiled binaries.

Because gamers and security reviewers should **never** rely on trust alone, this report documents **every single suspicious-looking line, Windows API call, Registry write, subprocess spawn, localhost port, WebSocket/fetch hook, Base64 string, dynamic code call, and external domain** across the entire codebase (`src/main.rs`, `src/browser_host.rs`, `src-js/*.js`, `linux/`, and `macos/`) — with **exact file paths and line numbers** — so anyone can inspect or independently verify every claim.

## Contents

1. [What the App Is & Dependency Audit](#1-what-the-app-is--dependency-audit)
2. [Complete List of Every External Network Destination](#2-complete-list-of-every-external-network-destination)
3. [Line-by-Line Audit of Every "Suspicious" Native Rust / OS Call](#3-line-by-line-audit-of-every-suspicious-native-rust--os-call)
4. [Line-by-Line Audit of Every "Suspicious" JavaScript Hook & Pattern](#4-line-by-line-audit-of-every-suspicious-javascript-hook--pattern)
5. [Credential, Auth & Privacy Guarantees](#5-credential-auth--privacy-guarantees)
6. [Everything Stored Locally on Your Computer](#6-everything-stored-locally-on-your-computer)
7. [Common Accusations & Concerns Answered Honestly](#7-common-accusations--concerns-answered-honestly)
8. [How to Audit & Build It Yourself (Do Not Trust Binaries)](#8-how-to-audit--build-it-yourself-do-not-trust-binaries)
9. [Honest Limitations & Community Credits](#9-honest-limitations--community-credits)

---

## 1. What the App Is & Dependency Audit

Solas Client is a standalone, statically-linked native Rust desktop launcher (`solasclient.exe`, compiled with `+crt-static` in `.cargo/config.toml` so it requires **zero** Visual C++ Redistributable DLLs) that launches **https://shellshock.io/** inside the fastest available Chromium engine (**Thorium AVX2**, **Brave**, **Google Chrome**, or **Microsoft Edge** in borderless `--app` mode, with automatic fallback down to **Microsoft WebView2**) and injects one unminified JavaScript bundle (`solascore.user.js`, bundled from **17** public modules).

### `Cargo.toml` contains zero external HTTP/networking crates
| Crate | Purpose |
|---|---|
| `tao` | Window creation (WebView2 fallback mode) |
| `wry` | Embeds Microsoft WebView2 (fallback mode) |
| `serde` / `serde_json` | Reads/writes local JSON config and authenticated loopback IPC |

There is **no `reqwest`, `hyper`, `ureq`, `curl`, or external socket library** in the Rust binary. The only networking in Rust is `std::net::{TcpListener, TcpStream}` in `src/browser_host.rs`, which binds **strictly to `127.0.0.1` (localhost loopback)** and cannot accept connections from your LAN or the internet.

---

## 2. Complete List of Every External Network Destination

Every single external URL/host referenced anywhere in `src/` or `src-js/` is listed below. If a host is not in this table, Solas does not contact it.

| Destination | Source File & Line | Trigger | Data Sent | Purpose |
|---|---|---|---|---|
| `shellshock.io` (+ official mirrors) | `src/main.rs:L580`, `09-mods-shell-helper.js:L695` | Always | Normal game traffic | The game itself |
| `https://identitytoolkit.googleapis.com` *(Normal Edition only)* | `src-js/09-mods-shell-helper.js:L527` | **Only** if you open **Account & Email Switcher** and click a button | The email/password you manually type into that panel | Google's official Firebase Authentication API (same service Shell Shockers uses to sign in / update email or password — never stored or sent anywhere else) |
| `https://solas-feedback.solasshellshockers.workers.dev/api/feedback` | `src-js/10-gui-right-shift.js:L3852, L4069` | **Only** when you press **Send Feedback** | Username you typed, category, message, platform/window size, one-line avg FPS/ping/map summary | Cloudflare Worker feedback proxy (validates, rate-limits, filters slurs, and forwards to developer Discord server-side using an encrypted secret; **zero raw Discord webhook URLs exist in the client**) |
| User-pasted Discord webhook URL | `src-js/06-mods-hud-stats.js:L172, L196, L253` | **Only** if you paste your own webhook URL in HUD & Stats | Match K/D embeds or `gameFeed.txt` you explicitly share | Optional sharing to your own Discord server |
| `https://api.github.com/repos/RibosOn/Solas-Shellshockers-Client/releases` & `https://github.com/RibosOn/Solas-Shellshockers-Client/releases/download/` | `src-js/10-gui-right-shift.js:L1148–1149, L1255`; `src/main.rs:L722, L834–970` | Auto-Updater check / clicking **Update & Relaunch Now** | Standard read-only HTTPS GET | Checks for new releases and downloads official release ZIP + `SHA256SUMS.txt` (SHA-256 verified before extraction) |
| `https://raw.githubusercontent.com/Virojet/Shell-Shockers-Valorant-Kill-Sounds/7e7305c5...` & matching `cdn.jsdelivr.net` mirror | `src-js/08-mods-fun.js:L775–776, L806` | **Only** if you enable **Valorant Kill Sounds & Banners** (OFF by default) | Standard read-only file GET | Fetches static audio/banner assets from a **hash-pinned** public GitHub commit |
| `https://raw.githubusercontent.com/InfiniteSmasher/The-MegaMod/3e0a59fb.../sfx/legacy/` | `src-js/01-engine-patches.js:L1435` | **Only** if you enable **Legacy Weapon Sounds** (OFF by default) | Standard read-only file GET | Fetches legacy weapon `.mp3` files from a **hash-pinned** public GitHub commit |
| `https://x.yolkbot.xyz` | `src-js/09-mods-shell-helper.js:L5, L93`; `src-js/08-mods-fun.js:L36–39` | **Only** when opening **Item Organizer** or **Item Popup Redeemer** | Standard read-only file GET | Static item catalog JSON & item thumbnail PNGs |
| `https://berrybroscrypto.com/images/healthgain.mp3` & `lowhealth.mp3` + `https://use.typekit.net/ega2xty.css` | `src-js/09-mods-shell-helper.js:L580, L640, L644` | **Only** if you enable **Health-Bar Mod** (OFF by default, credits: `flygOn LiTe`) | Standard read-only audio/font GET | Original sound/font assets from flygOn LiTe's Greasy Fork Health-Bar Mod (see Section 4.10 — zero crypto code) |
| `https://open.spotify.com` & `https://accounts.spotify.com` | `src-js/09c-mods-spotify.js:L222, L259`; `src/main.rs:L69–70, L93, L1991, L2342–2347` | **Only** if you open the **Spotify** tab or click **Link Spotify Account** | Track/playlist URL you paste, or your own direct Spotify login inside the Spotify window | Official Spotify embed + oEmbed metadata lookup (Solas never reads Spotify credentials or cookies) |
| User-provided Theme URL / Userscript `@require` URL | `src-js/10-gui-right-shift.js:L2914`; `src-js/02-userscript-runtime.js:L432, L620, L680` | **Only** when you manually load a theme URL or install a custom `.user.js` script | Whatever URL you entered | Custom Theme URL loader & Tampermonkey `GM_xmlhttpRequest` / `@require` runtime |

**Explicitly NOT present anywhere in the codebase:**
- Zero `abacus.jasoncameron.dev` or external install trackers (`scripts/verify-core.mjs:L49` fails the build if reintroduced).
- Zero `document.cookie` access and zero `navigator.sendBeacon` calls.
- Zero `navigator.clipboard.readText()` calls (clipboard usage is strictly write-only on user-clicked Copy buttons).
- Zero raw or encoded `discord.com/api/webhooks/...` strings (`scripts/verify-core.mjs:L47–48` fails the build if either plaintext or reversed/Base64 segments appear).
- Zero custom chat / friend-relay features, zero third-party chat WebSocket connections (`wsCalls.length === 0` on load), and zero occurrences of `188.245.41.10`, legacy Friends Chat, or chat relay/proxy modules anywhere in `src-js/` or built bundles (`scripts/verify-core.mjs:L50–82, L347, L778–786` fails the build if reintroduced).

---

## 3. Line-by-Line Audit of Every "Suspicious" Native Rust / OS Call

Antivirus heuristics, reverse-engineering tools (Process Monitor, Pestudio, VirusTotal), and skeptical reviewers routinely flag the Win32 APIs and shell commands below. Here is **every single one**, its exact file/line, why it looks suspicious, and what it actually does:

### 3.1 Spawning `powershell.exe` & `Get-FileHash` (In-App Auto-Updater)
- **Exact lines:** `src/main.rs:L721–728, L830–975`
- **Why people flag it:** An unsigned `.exe` spawning `powershell.exe` is one of the #1 antivirus heuristic alerts and drama targets.
- **What it actually does:**
  - Runs **only** when the user explicitly clicks **Update & Relaunch Now** in Right-Shift → Performance.
  - Strictly validates the download URL in Rust (`is_valid_release_zip_url`, `L721–728`) so it **must** begin with `https://github.com/RibosOn/Solas-Shellshockers-Client/releases/download/`, end with `.zip`, be `< 260` chars, and contain only safe ASCII characters (preventing command injection or arbitrary URLs).
  - Runs in a **visible PowerShell console window** (no `-WindowStyle Hidden`, no `CREATE_NO_WINDOW`) so the user can watch every step live.
  - Downloads `SHA256SUMS.txt` from the exact same GitHub Release, computes `(Get-FileHash -Path $zipFile -Algorithm SHA256)` (`L936`), and **aborts without extracting** if the hash does not match.

### 3.2 Native Instance Handoff & Deleting Old Folders
- **Exact lines:** `src/main.rs` (`handoff_and_cleanup_old_version`, `terminate_previous_solas_instance`, `is_dev_checkout`)
- **Why people flag it:** Terminating a previous process handle (`OpenProcess` + `QueryFullProcessImageNameW` + `TerminateProcess`) and calling `fs::remove_dir_all` looks destructive out of context.
- **What it actually does:**
  - Verifies via `QueryFullProcessImageNameW` that the prior PID recorded in `%LOCALAPPDATA%\SolasClient\install.json` is genuinely an older `solasclient.exe` (never killing a recycled PID belonging to any other app) before cleanly releasing the profile lock during upgrades.
  - File cleanup is skipped entirely in dev checkouts (`is_dev_checkout` checks `.git` / `Cargo.toml`), only runs when a strictly newer semver supersedes a previously recorded Solas install directory, and deletes **only** a hardcoded allowlist of Solas filenames (`solasclient.exe`, `solascore.user.js`, `WebView2Loader.dll`, `solas.ico`, `Instructions`, `userscripts/README.txt`).

### 3.3 Windows Registry Writes (`CurrentVersion\Run`, `Software\Classes\solasclient`, `DirectX\UserGpuPreferences`)
- **Exact lines:**
  - `src/main.rs:L200–227, L1300–1383` (`RegCreateKeyExW`, `RegSetValueExW`, `RegDeleteTreeW`, `RegDeleteValueW`)
  - `src/browser_host.rs:L369–383` (`Software\Microsoft\DirectX\UserGpuPreferences`)
- **Why people flag it:** `HKCU\Software\Microsoft\Windows\CurrentVersion\Run` is a textbook malware startup persistence key; `Software\Classes\` registers a custom URI scheme.
- **What it actually does:**
  - `HKCU\Software\Classes\solasclient` and `HKCU\Software\Microsoft\Windows\CurrentVersion\Run\SolasBrowserWatcher` are **strictly OFF by default**. They are written **only** if the user manually enables **Browser Auto-Launcher** (and separately toggles *Run Watcher on Windows Startup*) inside **Right-Shift → Automation**.
  - Turning **Browser Auto-Launcher** OFF immediately calls `RegDeleteTreeW` (`L1360`) and `RegDeleteValueW` (`L1383`) to remove both keys cleanly.
  - `HKCU\Software\Microsoft\DirectX\UserGpuPreferences` (`browser_host.rs:L374`) writes Windows' standard per-app Graphics Settings string (`GpuPreference=2;`) strictly for the launched browser binary path so Optimus/hybrid laptops run Shell Shockers on the discrete GPU instead of integrated graphics.

### 3.4 Window Title & Process Enumeration (`EnumWindows`, `GetWindowTextW`, `OpenProcess`, `QueryFullProcessImageNameW`)
- **Exact lines:** `src/main.rs:L168–173, L334–345, L1535–1691` (`run_browser_watcher`)
- **Why people flag it:** Enumerating every open window title (`EnumWindows` + `GetWindowTextW`) and querying process executable names (`QueryFullProcessImageNameW`) looks like screen/activity spying.
- **What it actually does:**
  - **Completely OFF by default** (`if !load_config(&config_path).browser_detector_enabled { return; }`, `L1614`).
  - Only runs if the user explicitly turns ON **Browser Auto-Launcher**.
  - Checks strictly in memory whether a visible top-level window title starts with `"Shell Shockers"` / `"shellshock.io"` / `"Play Shell Shockers"` (`L1530–1532`) AND belongs to a mainstream browser executable (Chrome/Edge/Brave/Firefox/Opera/Vivaldi/Arc) so it can prompt to open Solas instead.
  - **Never** logs, stores to disk, or sends any window title, URL, or process name anywhere.

### 3.5 Synthetic Keypress API (`keybd_event`)
- **Exact lines:** `src/main.rs:L333, L370–371`; `src/browser_host.rs:L344, L528–529` (macOS `osascript` `L382`, Linux `playerctl` `L392`)
- **Why people flag it:** `keybd_event` is an OS input-injection API often associated with macros, keyloggers, or aim/trigger bots.
- **What it actually does:**
  - Only ever emits the three Windows virtual media-control keys (`VK_MEDIA_PLAY_PAUSE = 0xB3`, `VK_MEDIA_NEXT_TRACK = 0xB0`, `VK_MEDIA_PREV_TRACK = 0xB1`) in response to the user clicking Play/Pause/Next/Prev in the **Spotify** tab or pressing their configured Spotify media shortcut.
  - It **cannot** send mouse clicks, WASD, firing, or arbitrary characters.

### 3.6 Process Priority, Timer Resolution & Working-Set Memory APIs
- **Exact lines:** `src/main.rs:L179–185, L234, L244, L455–480, L551`; `src/browser_host.rs:L305–314, L437–462` (`SetPriorityClass`, `SetProcessInformation`, `SetProcessWorkingSetSize`, `timeBeginPeriod(1)`, `NvOptimusEnablement`, `AmdPowerXpressRequestHighPerformance`)
- **Why people flag it:** Opening handles to child processes (`OpenProcess`) and manipulating OS scheduling/memory triggers static binary analysis flags.
- **What it actually does:**
  - Applies ONLY to `solasclient.exe` and the browser process tree spawned by Solas itself.
  - Elevates priority to High/Above-Normal, disables Windows 11 EcoQoS throttling (`PROCESS_POWER_THROTTLING_IGNORE_TIMER_RESOLUTION` / `EXECUTION_SPEED`), enables 1ms timer resolution (automatically restored via RAII `Drop` on exit), and trims working-set RAM only when the user clicks Trim RAM or the hidden-tab watchdog fires.

### 3.7 Loopback HTTP IPC Server (`127.0.0.1`), Verified CDP (`--remote-debugging-port`), & MV3 Extension (`--load-extension`)
- **Exact lines:** `src/browser_host.rs` (loopback `/boot` & `/ipc` server, RFC 6455 WebSocket CDP client, `Runtime.addBinding("__solasNativeIpc")`, and MV3 ISOLATED bridge + background service worker)
- **Why people flag it:** Opening a local TCP server (`TcpListener`), passing `--remote-debugging-port` to Chrome/Edge, opening a loopback WebSocket to CDP, and loading a local extension via `--load-extension` sound like browser hijacking if read without context.
- **What it actually does:**
  - **Strict localhost binding:** Every `TcpListener::bind("127.0.0.1:0")` binds exclusively to an ephemeral port on `127.0.0.1` (unreachable from outside your PC).
  - **Per-session cryptographic token:** Every HTTP IPC call to `http://127.0.0.1:<port>/ipc` requires a random `X-Solas-Token` header generated per launch via Win32 `BCryptGenRandom`, blocking random websites from calling Solas IPC commands.
  - **Zero browser permission popups:** On Chrome and Edge, Solas serves a minimal local `/boot` redirect page so `--app` opens a true borderless window, injects `solascore.user.js` via verified loopback CDP (`Page.addScriptToEvaluateOnNewDocument`, guarded to skip Google/Microsoft/Apple/Twitch/Steam OAuth pages), and bridges native IPC via `Runtime.addBinding("__solasNativeIpc")` so pages never trigger browser Local Network Access popups. On Thorium/Brave (and Edge MV3 fallback), the MV3 extension routes IPC cleanly through a background service worker (`host_permissions: ["http://127.0.0.1/*"]`).
  - **Isolated profile only:** Everything runs strictly inside Solas's isolated `%LOCALAPPDATA%\SolasClient\profiles\<engine>\` directory. Solas **never** attaches to, reads, or modifies your personal Chrome/Edge/Brave profile, passwords, cookies, or extensions.
  - **Domain-locked extension:** `%LOCALAPPDATA%\SolasClient\solas-ext\manifest.json` restricts content-script injection exclusively to Shell Shockers domains.

### 3.8 `SPOTIFY_BRIDGE_JS` Injected Into the Spotify Companion Window
- **Exact lines:** `src/main.rs:L50–93, L1991, L2340–2386`; `src/browser_host.rs:L917–922`
- **Why people flag it:** Injecting JavaScript into a window that can navigate to `https://accounts.spotify.com/` raises immediate credential-phishing alarms.
- **What it actually does:**
  - Read all 35 lines (`src/main.rs:L50–85`): it creates a small floating top bar with three buttons (**Browse**, **Log In**, **Send to HUD** / **Sync & Close**).
  - Clicking **Send to HUD** validates `location.href` against `/https:\/\/open\.spotify\.com\/(?:intl-[a-z-]+\/)?(?:track|playlist|album|artist|episode|show)\/[A-Za-z0-9]{22}/i` (`L73`) and sends only that public Spotify track/playlist URL + document title to the main window.
  - It **never** reads `<input>` fields, forms, passwords, cookies, `localStorage`, or network traffic on `accounts.spotify.com`.

### 3.9 `GetUserDefaultLocaleName` (Dev Build Only)
- **Exact lines:** `src/main.rs:L193, L293`
- **Why people flag it:** Querying OS locale info.
- **What it actually does:** Present only when compiled with `--features dev-client` (`SolasDev.exe`); reads only the local OS language tag (e.g. `en-US`, `es-MX`) into memory so the dev-only **Language** tab can auto-select your preferred UI language locally. Never transmitted over the network.

### 3.10 Linux & macOS Host Subprocesses
- **Exact lines:** `linux/common/solas-linux-host.py:L7, L244–267`; `macos/Solas Client.app/Contents/Resources/solas-macos-host.jxa:L76, L255–261`
- **What they actually do:** Only spawn the detected browser binary, open the local `userscripts/` folder (`xdg-open` / `/usr/bin/open`), or save/delete `.user.js` files with `sanitize_filename` strictly inside the Solas support directory.

---

## 4. Line-by-Line Audit of Every "Suspicious" JavaScript Hook & Pattern

If someone opens `solascore.user.js` and runs `Ctrl+F` for scary keywords (`firebase`, `sessionId`, `WebSocket`, `fetch`, `eval`, `Function`, `Base64`, `updatePassword`, `crypto`, `inventory`, `Worker`), **every single hit** is explained below:

### 4.1 `WebSocket.prototype.send` Hook Reading `firebaseId` & `sessionId` (HIGHEST-SCRUTINY TARGET)
- **Exact lines:** `src-js/01-engine-patches.js:L1651–1714` and `src-js/09-mods-shell-helper.js:L314–375`
- **Why people will definitely target this:** Anyone searching `solascore.user.js` for `firebaseId`, `sessionId`, or `WebSocket.prototype.send` will see `captureAuthAndLoadout` and `window.firebase.auth().currentUser.uid` and may accuse the client of session theft!
- **Exact verified behavior:**
  - This exists **solely** to power the **Loadout Saver** mod (credits: `IR / quackshot`). Shell Shockers' official `saveLoadout` WebSocket command requires the player's current `firebaseId` (the public Firebase user UID, **not** an auth `idToken`, refresh token, email, or password) and active WebSocket `sessionId`.
  - **Private closure isolation:** `__solasSvcPrivate` (`{ ws, firebaseId, sessionId }`) is a **lexical private constant** inside Solas's top-level closure — it is **never** exposed on `window` (`window.__shLoadoutAuth`, `window.__shServicesWs`, and `window.__shLoadoutSaver.readLiveAuth` are all `undefined`, enforced automatically by `scripts/verify-core.mjs`), so third-party userscripts cannot read them either. It explicitly ignores any raw IPv4 WebSocket (`01-engine-patches.js:L1699–1700`), is **never** written to `localStorage`, `IndexedDB`, cookies, or disk, and is **never** passed to `fetch`, `XMLHttpRequest`, IPC, or the Feedback proxy.
  - The **only** consumer in the entire repository is `equipSavedLoadout()` (`09-mods-shell-helper.js:L342–368`), which sends `{ cmd: "saveLoadout", firebaseId, save: true, loadout, sessionId }` **directly back over Shell Shockers' own game services socket** when the user clicks Equip.

### 4.2 `updateEmail`, `verifyBeforeUpdateEmail`, `updatePassword` References (Account Guard)
- **Exact lines:** `src-js/07b-mods-qol-suite.js:L1212–1350` (`L1216`)
- **Why people flag it:** Grepping for `updatePassword` or `updateEmail` immediately hits line 1216.
- **What it actually does:** The exact **opposite** of credential tampering — **Account Guard** (ON by default) intercepts those Firebase methods to **block** malicious third-party userscripts from changing your email or password without an explicit user confirmation dialog.

### 4.3 `firebaseID` Regex in Replay Mod
- **Exact lines:** `src-js/08b-mods-replay.js:L801`
- **Why people flag it:** Grepping for `firebaseID` hits line 801.
- **What it actually does:** It is a DOM **exclusion rule** (`return null`) preventing the local HUD video recorder from accidentally capturing your `#firebaseID` element onto exported gameplay clips.

### 4.4 `window.fetch` & `XMLHttpRequest.prototype.open/send` Wrappers
- **Exact lines:** `src-js/01-engine-patches.js:L405–427`
- **Why people flag it:** Monkey-patching global `fetch` and `XMLHttpRequest` is commonly used by token stealers to sniff network requests.
- **What it actually does:** Used **only** by the Built-In AdBlocker (`adblock-enabled`) to short-circuit requests matching a hardcoded list of ad-network domains (DoubleClick, Google AdSense, AIPTag, etc.) with an empty `204` response. Non-ad requests pass straight through untouched; request headers, cookies, auth tokens, and bodies are never inspected, cloned, logged, or redirected.

### 4.5 `HTMLElement.prototype.appendChild` Script Interceptor (`__shPatches`) & `this.inventory` (`Skin Visualizer`)
- **Exact lines:** `src-js/01-engine-patches.js:L830–930, L1114–1117`; `src-js/05-mods-world.js:L34–49`
- **Why people flag it:** Intercepting `<script>` tags and patching `shellshock.js` in memory is how both fair-play clients and cheat clients hook the game. Additionally, `skin-visualizer` patches the local `this.inventory` check.
- **What it actually does:**
  - Intercepts ONLY Shell Shockers' `/js/shellshock.js` bundle (`GAME_URL` regex) to apply documented fair-play hooks (HUD/kill-feed events, legacy sounds, scope state, and visual-only Skin Visualizer).
  - **Skin Visualizer** (`05-mods-world.js:L34–49`) is **OFF by default**, strictly **client-side / visual-only** in the local equip screen, and does not grant items on Shell Shockers servers or modify shop/purchase packets.
  - Zero aimbot, ESP, wallhack, silent-aim, hitbox scaling, anti-bloom, or gameplay packet tampering hooks exist (enforced on every build by `scripts/verify-core.mjs`).

### 4.6 `window.Worker`, `OffscreenCanvas.prototype.getContext` & `requestAnimationFrame` Wrappers (HyperCore v2 & Motion Blur)
- **Exact lines:** `src-js/01-engine-patches.js:L541–735, L1119–1419`; `src-js/01b-hypercore-gl.js:L1871–2505`; `src-js/05b-mods-motion-blur.js:L8–13`
- **Why people flag it:** Wrapping `window.Worker` and patching `rust/worker.js` + WebGL2 prototypes looks intrusive.
- **What it actually does:** Injects `src-js/01b-hypercore-gl.js` into Shell Shockers' Rust/WASM Web Worker solely for bit-exact WebGL2 performance optimizations (lazy GL state commit, 8-band Hi-Z depth clearing, BVH map culling, `powerPreference: "high-performance"`, `preserveDrawingBuffer` when Motion Blur is enabled, Smart Canvas Presentation Heartbeat, and live customizable FPS limiters). Contains zero network calls and zero gameplay/aim/ESP modifications.

### 4.7 `new Function(...)`, `GM_xmlhttpRequest` & Disk Userscript IPC (`02-userscript-runtime.js`)
- **Exact lines:** `src-js/02-userscript-runtime.js:L432, L587–680, L798, L920–996`
- **Why people flag it:** `new Function(...)` executes dynamic JavaScript strings, `GM_xmlhttpRequest` performs arbitrary fetches, and IPC `save_userscript_file` / `delete_userscript_file` writes/deletes files on disk.
- **What it actually does:**
  - This is Solas's built-in Tampermonkey-compatible userscript manager. It **never** executes remote code on its own — it runs **only** `.user.js` scripts that the user explicitly pastes, uploads, or places in `%LOCALAPPDATA%\SolasClient\userscripts\`.
  - Every script is scanned first by Solas's tokenizer-based Function & Call-Site Anti-Cheat (`extractExecutableCode`) before execution.
  - `save_userscript_file` / `delete_userscript_file` run `sanitize_filename` in Rust (`src/main.rs:L2206, L2212`) to strip path separators and block directory traversal outside `userscripts/`.

### 4.8 Base64 Blob (`SLUR_RULES_B64`) & `decodeB64Utf8` in `10-gui-right-shift.js`
- **Exact lines:** `src-js/10-gui-right-shift.js:L3852–3877, L4069`
- **Why people flag it:** Any long Base64 string in a client script is immediately assumed to be an obfuscated webhook, stealer payload, or backdoor!
- **What it actually is:**
  - **The old encoded Discord webhook (`FEEDBACK_WH_SEG_A` / `FEEDBACK_WH_SEG_B`) has been completely deleted** from the client. Feedback now POSTs plain JSON to `https://solas-feedback.solasshellshockers.workers.dev/api/feedback` (open DevTools → Network tab to confirm).
  - The **only** Base64 string left in `10-gui-right-shift.js` is `SLUR_RULES_B64` (`L3853`), which decodes directly to a plain JSON word list (`{ "sub": [...], "word": [...] }`) used strictly to block slurs/hate speech before a feedback message is sent. Anyone can verify its exact contents in 1 second by running `atob(...)` in any browser console.
  - The only other `atob`/`btoa` calls in the entire codebase are in `04-mods-combat.js:L488, L498` (encoding/decoding shareable `SOLAS-CH-...` crosshair codes) and `02-userscript-runtime.js:L582` (`GM_getResourceURL` data URI helper).

### 4.9 Custom Chat & Friend-Relay Features — Completely Removed (Zero Third-Party Chat WebSockets)
- **Exact verification lines:** `scripts/verify-core.mjs:L50–82, L347, L778–786`
- **Why people check for chat WebSockets:** Third-party Shell Shockers chat scripts that connect to raw IP relays (`188.245.41.10`) expose a player's IP address and account identifiers to external third-party servers.
- **Current verified state of Solas Client:**
  - **NO custom chat or friend-relay feature exists in Solas Client.** All custom chat / friend-messaging code and sidebar tabs have been completely removed from both Normal (`17` modules, `10` sections) and Dev (`18` modules, `11` sections) builds.
  - **ZERO third-party chat WebSocket connections:** Solas opens **zero** `WebSocket` connections of its own on load or during use (`wsCalls.length === 0`, enforced automatically by `scripts/verify-core.mjs:L347, L785`).
  - **Zero remnants enforced on every build:** `scripts/verify-core.mjs:L50–82, L778–786` fails the build if `188.245.41.10`, legacy Friends Chat (`sh-friends-chat`, `#shell-chat-panel`, `shellchat-position`, `friend-chat-unread`, `shellchat-unread-total`, `__shOpenFriendChat`), or any custom chat controller/proxy tokens appear anywhere in `src-js/` or the built bundles (`solascore.user.js` / `solascore.dev.user.js`).
  - **Built-in game match chat QoL only:** The remaining chat mods (`chat-enhancer`, `hideChat`, `?STATS`) operate strictly locally inside Shell Shockers' own built-in in-match chat DOM and never open any external connection.

### 4.10 `berrybroscrypto.com` Domain & `use.typekit.net` (Health-Bar Mod)
- **Exact lines:** `src-js/09-mods-shell-helper.js:L580, L640, L644`
- **Why people flag it:** Seeing the word **`crypto`** in a URL (`https://berrybroscrypto.com/images/healthgain.mp3` and `lowhealth.mp3`) immediately triggers crypto-miner / wallet-drainer accusations!
- **What it actually is:** Two static `.mp3` sound effects hosted by the original author of **Health-Bar Mod** (`flygOn LiTe`, Greasy Fork). The mod is **OFF by default**, loads zero JavaScript from that domain (strictly `<audio>` elements), and only requests those `.mp3` files if the user manually toggles **Health-Bar Mod** ON.

### 4.11 Blob Web Workers, `navigator.getBattery()`, & `navigator.clipboard.writeText`
- **Exact lines:**
  - Replay Blob Workers: `src-js/08b-mods-replay.js:L1097–1098, L1524, L1675` (`SolasReplayMod`, `SolasReplayMKV`, `SolasReplayExport`) — local-only WebCodecs video encoding and MKV/MP4 remuxing into `IndexedDB` / Downloads. Zero network requests.
  - Battery API: `src-js/01-engine-patches.js:L216–218` (`navigator.getBattery()`) — local-only AC/battery check for laptop thermal/FPS pacing and the optional Memory & Battery HUD pill. Never transmitted.
  - Clipboard API: `01-engine-patches.js:L9–10`, `02-userscript-runtime.js:L593–594`, `04-mods-combat.js:L620–621`, `07b-mods-qol-suite.js:L915–916`, `09-mods-shell-helper.js:L462`, `10-gui-right-shift.js:L966, L3792` — strictly **write-only** (`writeText`) triggered when you click a Copy button (crosshair code, loadout JSON, lobby code, profile backup, telemetry). There are **zero** `clipboard.readText()` calls anywhere in Solas.

---

## 5. Credential, Auth & Privacy Guarantees

- **Optional Account & Email Switcher (Normal Edition only — `src-js/09-mods-shell-helper.js`):**
  - This is the **only** feature in Normal Edition that touches user-entered email/password inputs. Nothing runs unless you open **Right-Shift → Shell Helper → Account & Email Switcher**, check the safety confirmation box, enter your credentials, and press a button.
  - Sends credentials strictly over HTTPS to Google's official Firebase API (`https://identitytoolkit.googleapis.com`) or calls `firebase.auth().currentUser.linkWithPopup(...)`. Never reads the game's own login form, never stores passwords or `idToken` on disk, and never sends them anywhere else.
  - If you prefer zero credential-handling code in your build, download the **Clean Edition** (`main` branch), where `sh-account-switcher` is completely absent.
- **Account Guard ON by default:** Actively blocks external userscripts from calling Firebase `updateEmail`, `verifyBeforeUpdateEmail`, or `updatePassword` (`07b-mods-qol-suite.js:L1216`).
- **Feedback Proxy Isolation:** The raw Discord feedback webhook URL does not exist anywhere in `solasclient.exe`, `solascore.user.js`, `src/`, or `src-js/`. It lives exclusively as an encrypted Cloudflare Worker Secret (`DISCORD_WEBHOOK_URL`) on `solas-feedback.solasshellshockers.workers.dev`.

---

## 6. Everything Stored Locally on Your Computer

| Location | Contents |
|---|---|
| `%LOCALAPPDATA%\SolasClient\config.json` *(or `SolasClientDev\` in dev builds)* | Window size, start URL, selected browser engine (`auto`/`thorium`/`brave`/`chrome`/`edge`/`webview2`), FPS-uncap flag, RAM limit, and opt-in Browser Auto-Launcher toggles (all OFF by default). No credentials. |
| `%LOCALAPPDATA%\SolasClient\install.json` & `last-launch.log` | Current version/PID/install path for clean upgrade handoff, plus local startup diagnostics (browser engine selected, CDP/MV3 handshake status; never uploaded). |
| `HKCU\Software\Classes\solasclient` & `HKCU\...\Run\SolasBrowserWatcher` *(OFF by default)* | Only written if you enable **Browser Auto-Launcher** (and optionally *Run Watcher on Windows Startup*); deleted immediately when turned OFF. |
| `HKCU\Software\Microsoft\DirectX\UserGpuPreferences` | Windows Graphics Settings discrete-GPU preference (`GpuPreference=2;`) for the launched browser executable only. |
| `%LOCALAPPDATA%\SolasClient\profiles\<engine>\` & `profile\` | Isolated browser profile holding Shell Shockers' own login session/cookies (just like Chrome/Edge). Solas never reads it. |
| `%LOCALAPPDATA%\SolasClient\solas-ext\` | Generated 4-file MV3 extension (`manifest.json`, `solas-boot.js`, `solas-bridge.js`, `solas-bg.js`) restricted strictly to Shell Shockers domains and `127.0.0.1` IPC. |
| `%LOCALAPPDATA%\SolasClient\userscripts\` | `.user.js` scripts you install yourself. |
| Browser `localStorage` (inside isolated profile) | Mod toggles, keybinds, crosshair profiles, themes, telemetry averages, replay settings, cached feedback username, dev language preference. **No passwords, `idToken`, or `sessionId`.** |
| Browser `IndexedDB` (`ssReplayMod`) | Local replay clips & recordings saved strictly on your PC until deleted or exported to Downloads. Never uploaded. |

---

## 7. Common Accusations & Concerns Answered Honestly

- **"Why did Windows Defender / SmartScreen / VirusTotal flag `solasclient.exe`?"**
  The `.exe` is **unsigned** (EV code-signing certificates cost hundreds of dollars/year) and contains legitimate Win32 calls (`powershell.exe` for the SHA-256-verified updater, `OpenProcess`/`TerminateProcess` for old-version handoff, `RegSetValueExW` for optional protocol/GPU preference, `keybd_event` for Spotify media keys). Unsigned binaries with those imports routinely trigger generic AV heuristics. You do not need to trust our `.exe` — build it yourself from this source in 3 commands (Section 8) and compare SHA-256 hashes.
- **"Does Solas send my account ID, in-game name, device ID, or IP to a chat server when the game loads?"**
  **No.** Solas Client has **no custom chat or friend-relay feature at all** and makes **zero** third-party chat WebSocket connections (`wsCalls.length === 0`). All custom chat and legacy Friends Chat code has been completely removed from the codebase (`17` modules in Normal builds / `18` in Dev builds), and `scripts/verify-core.mjs` automatically fails the build if any custom chat relay, raw chat IP (`188.245.41.10`), or legacy Friends Chat code is ever reintroduced.
- **"I saw `firebaseId` and `sessionId` in `solascore.user.js` — is it stealing my account?"**
  No. See **Section 4.1**: `01-engine-patches.js:L1651–1714` keeps them strictly in a **private closure** in volatile RAM (never exposed on `window`, never saved to disk, never sent to any external server) solely for **Loadout Saver** (`09-mods-shell-helper.js:L314–368`) so clicking Equip can send Shell Shockers' own `saveLoadout` packet over Shell Shockers' own WebSocket.
- **"Why is there a Base64 string in `10-gui-right-shift.js`?"**
  See **Section 4.8**: `SLUR_RULES_B64` is strictly a JSON list of slurs for the feedback form filter, encoded only so slurs aren't printed verbatim in source files. Decode it with `atob(...)` in any console to inspect every word. The old Discord webhook is completely gone from the client.
- **"Why is `berrybroscrypto.com` in the code? Is it a crypto miner?"**
  No. See **Section 4.10**: it is two `.mp3` audio files (`healthgain.mp3`, `lowhealth.mp3`) from flygOn LiTe's Health-Bar Mod (OFF by default). Zero JavaScript or WebAssembly is loaded from it.
- **"Does it log my keystrokes or spy on my browser tabs?"**
  No. Key listeners (`03-mod-registry.js`) only match your configured hotkeys locally. Browser window scanning (`main.rs:L1535–1691`) is **OFF by default**, only checks if a browser window title matches Shell Shockers when you explicitly opt in to **Browser Auto-Launcher**, and never stores or transmits any window title.
- **"Can using Solas get my Shell Shockers account banned?"**
  Solas includes zero cheats (aimbot, ESP, wallhack, anti-bloom, hitbox, packet exploits are banned and verified absent by `scripts/verify-core.mjs`, and the userscript runtime blocks cheat scripts). **However**, any third-party client or userscript that modifies the game page carries some general risk under a game's Terms of Service — including visual-only mods like **Skin Visualizer** (OFF by default). Weigh that risk yourself; it is completely separate from account security.

---

## 8. How to Audit & Build It Yourself (Do Not Trust Binaries)

### A. Independently audit every sensitive API in the repo
```powershell
cd Solas-Shellshockers-Client
# 1. Every JS network, storage, eval/Function, WebSocket, and auth reference
Select-String -Path src-js\*.js -Pattern 'fetch\(|XMLHttpRequest|WebSocket|new Function|\beval\b|sendBeacon|document\.cookie|clipboard|firebase|sessionId|idToken|atob\(|btoa\('
# 2. Every Rust Win32, Registry, process, shell, and TCP/URL reference
Select-String -Path src\*.rs -Pattern 'Command::new|powershell|taskkill|RegSet|RegCreate|EnumWindows|keybd_event|TcpListener|TcpStream|http://|https://'
# 3. Verify zero external HTTP crates in Cargo.toml
Get-Content Cargo.toml
```

### B. Watch live network traffic
Run Solas with **Wireshark**, **Fiddler**, or **Windows Resource Monitor (Network tab)** open. Log in and play. You should see only Shell Shockers servers (plus optional third-party hosts in Section 2 **only** when you explicitly enable/trigger those mods). You should see **zero** `discord.com/api/webhooks` requests even when pressing **Send Feedback** (only `solas-feedback.solasshellshockers.workers.dev/api/feedback`), and **zero** third-party chat WebSocket connections (Solas has no custom chat or friend-relay feature).

### C. Build & run the automated security test suite yourself
```powershell
node scripts/bundle-core.mjs
node scripts/verify-core.mjs
# (Optional dev build verification)
node scripts/bundle-core.mjs --dev
node scripts/verify-core.mjs --dev
cargo build --release
```
`scripts/verify-core.mjs` automatically fails the build if plaintext or encoded Discord webhooks, external install trackers, cheat strings, or Clean-Edition account-switcher code appear.

---

## 9. Honest Limitations & Community Credits

### Honest Limitations
- **This report cannot prove a negative to a determined skeptic** — instead, it exposes every sensitive line in full so anyone can verify the exact source and compile their own `.exe`.
- **Third-party static hosts:** Optional mods fetch from external hosts listed in Section 2. The Valorant kill-sound pack and Legacy Weapon Sounds are **commit-hash pinned** (cannot be silently swapped); `x.yolkbot.xyz` and `berrybroscrypto.com` (OFF by default) are external third-party hosts not controlled by Solas.
- **Custom Userscripts:** The Userscripts tab executes `.user.js` code **you** choose to install. Solas blocks known cheat signatures, but just like Tampermonkey, never install a third-party script you haven't read or trusted.
- **Unsigned binaries:** Because `solasclient.exe` / `SolasDev.exe` are unsigned, Windows SmartScreen will display an "unknown publisher" notice until built locally or signed.
- **Old webhook rotation note:** Prior public releases (`v2.0.0` and earlier) contained an encoded feedback webhook URL in public git history; rotating that Discord webhook URL inside Discord and updating the Cloudflare Worker secret permanently invalidates the old URL.

### Verified Community Script Credits
- **IR / quackshot** — *Loadout Saver* (`09-mods-shell-helper.js`: `saveLoadout` preset saving, import/export, 1-click equip)
- **Seq** — *Replay Mod* (`08b-mods-replay.js`, MIT: video playback, instant replay capture & MP4/MKV export engine)
- **kaam** — *Motion Blur* (`05b-mods-motion-blur.js`: customizable frame trails, directional smear & presets)
- **flygOn LiTe** — *Health-Bar Mod* (`09-mods-shell-helper.js`: animated SVG health bar & audio FX)
- **InfiniteSmasher** — *The-MegaMod* (`01-engine-patches.js` / `05-mods-world.js`: hash-pinned legacy weapon SFX)
- **wish?** — *Shell Shockers | Change Crosshair* & *All in One* (`04-mods-combat.js` / `01-engine-patches.js`: crosshair options & early patch patterns)
- **Virojet** — *Shell-Shockers-Valorant-Kill-Sounds* (`08-mods-fun.js`: hash-pinned Valorant kill-sound & banner packs)
- **xthonk / yolkbot** — *Yolkbot Asset CDN* (`x.yolkbot.xyz`: item catalog thumbnails in Item Organizer & Popup Redeemer)
- **@thekingmanyt** — *Old Scrambler Crosshair* (`04-mods-combat.js`: Shotgun/Scrambler crosshair-hiding rules)
- **Alex313031 (Thorium)** — *Thorium AVX2* (optional portable Chromium runtime)

If you spot any line in the codebase that contradicts this report, open an issue on GitHub — a discrepancy is a bug in either the code or this report and will be fixed immediately.

*Not associated with BWD, made by @drag_los on discord. Made by Lanrad.*
