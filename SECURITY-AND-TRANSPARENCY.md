# Solas Client: Security & Transparency Report

**Short answer: Solas Client is not an account stealer.** It has no code that reads your login credentials in the background, no code that sends your Shell Shockers account anywhere, and no server run by the author that receives data from it.

You should not just take that on trust, so this document covers:

1. [What the app is](#1-what-the-app-is)
2. [Every place the app talks to the internet](#2-every-network-destination-complete-list)
3. [The one feature that handles passwords, and exactly what it does](#3-the-one-feature-that-touches-passwords-account--email-switcher)
4. [What data is stored on your computer](#4-what-is-stored-on-your-computer)
5. [Things people reasonably worry about](#5-common-concerns-answered-honestly)
6. [How to verify all of this yourself](#6-how-to-verify-this-yourself-do-not-trust-me)
7. [Honest limitations](#7-honest-limitations)

The audit below was done by searching the actual source (`src/main.rs`, `src/browser_host.rs`, and `src-js/*.js`) for every use of `fetch`, `XMLHttpRequest`, `WebSocket`, `sendBeacon`, `document.cookie`, tokens and passwords. Every result is accounted for.

---

## 1. What the app is

Solas Client is a lightweight native Rust launcher (`solasclient.exe`) that opens **https://shellshock.io/** in the fastest available Chromium engine (**Thorium AVX2**, **Brave**, **Google Chrome**, or **Microsoft Edge** in clean `--app` mode, with **Microsoft WebView2** as a built-in fallback). It injects one unminified JavaScript file (`solascore.user.js`) that adds the Right Shift menu, HyperCore v2 WebGL2 & FPS limiter controls, crosshair options, themes, and similar fair-play tools.

It does not replace the game's login. You sign in on the real Shell Shockers page, exactly as in a browser.

### The Rust program cannot send your data anywhere
`Cargo.toml` lists only four dependencies:

| Dependency | Purpose |
|---|---|
| `tao` | window creation (WebView2 fallback mode) |
| `wry` | embeds Microsoft WebView2 (fallback mode) |
| `serde` / `serde_json` | reads and writes a local settings file & local IPC JSON |

There is **no external HTTP client crate** (no `reqwest`, `hyper`, `ureq`, etc.). In `src/browser_host.rs`, standard-library `TcpListener` / `TcpStream` binds **strictly to `127.0.0.1` loopback** for two local-only purposes: (1) an authenticated local IPC bridge protected by a random per-session `X-Solas-Token` header so in-game buttons (fullscreen, RAM trim, engine switch, settings save) talk to the local Rust launcher, and (2) local Chrome DevTools Protocol (`Page.addScriptToEvaluateOnNewDocument`) injection when launching Google Chrome. `src/main.rs` contains only `https://shellshock.io/` and (when you click **Link Spotify Account**) whitelisted `accounts.spotify.com` / `open.spotify.com` URLs. The launcher never connects to any external author server and never reads your credentials or cookies.

---

## 2. Every network destination (complete list)

These are all the external addresses the client code contacts.

| Destination | When | What is sent | Why |
|---|---|---|---|
| `shellshock.io` (and the game's own mirrors) | Always | Normal game traffic | The game itself |
| `identitytoolkit.googleapis.com` (Google/Firebase) | **Only** if you open the Account & Email Switcher and press a button | The email/password **you typed into that panel** | See section 3. Same Google login API the game uses |
| `discord.com/api/webhooks/...` | **Only** when you press **Send** in the Feedback box | Username you typed, your message, category, window size, platform, and your average FPS / ping / map-time numbers | Feedback to the developer. See section 5 |
| Discord webhook **you** paste in HUD & Stats | Only if you set one up yourself | Match K/D tables you chose to share | Optional stats sharing to your own Discord |
| `raw.githubusercontent.com` / `cdn.jsdelivr.net` | Only if you select a Valorant kill-sound pack | Nothing but a normal file request | Downloads the sound/banner files from a **pinned** commit of a public repo |
| `x.yolkbot.xyz` | Only when you open the Item Organizer | Nothing but a normal file request | Item catalog metadata & thumbnails |
| `wss://188.245.41.10` | When Friends Chat (credits to saad) is active | Your player ID, display name, and chat messages you send to friends | Third-party Friends Chat relay server (credits to saad) |
| `raw.githubusercontent.com` (MegaMod) | Only if you turn on "Legacy Sounds" | Normal file request | Old weapon sound files |
| `open.spotify.com` / `accounts.spotify.com` | **Only** if you turn on the **Spotify** mod or click **Link Spotify Account** | Track/playlist URL you pasted or your own direct Spotify login inside WebView2 | Official Spotify embed player & persistent Spotify session (Solas never reads your Spotify password or cookies) |
| `api.github.com` / `github.com/RibosOn/Solas-Shellshockers-Client` | When **In-App Auto-Updater** checks releases or you click **Update & Relaunch Now** | Public read-only release metadata lookup (and downloads the official ZIP + `SHA256SUMS.txt` strictly from `RibosOn/Solas-Shellshockers-Client/releases/download/`, verifying SHA-256 in a visible updater window before extracting) | Built-in SHA-256-verified 1-click updates & automatic old-version cleanup |

**Not in the list:**
- No server operated by the author receives data automatically.
- No analytics, ad network or "phone home" check. The `abacus.jasoncameron.dev` install counter in the original Valorant sound script was deliberately removed, and the build test fails if it reappears.
- Nothing is sent at startup. Every outbound item above is either user-triggered or a plain file download.

The only code that reads a login token, `idToken`, is in the Account Switcher (section 3). Nothing else reads it.

---

## 3. The one feature that touches passwords: Account & Email Switcher

Of everything in the client, this is the only feature that handles credentials, so it needs to be stated plainly.

**What it is:** an optional panel (Right Shift ▸ Shell Helper ▸ Account & Email Switcher) that lets you change your email or password, or link a Google account, using the same Firebase API the game's own site uses.

**What it does, step by step (`src-js/09-mods-shell-helper.js`):**
1. Nothing happens until **you** type an email and password into the panel's boxes and press a button.
2. It sends them over HTTPS to `https://identitytoolkit.googleapis.com`, Google's official login service. This is the same service the game uses to log you in.
3. Google's response (a token) is used immediately for the next step of that same action (for example, "update email") and then discarded. It is not saved or written to disk.
4. The "Link Google" button calls the game's own `firebase.auth().currentUser.linkWithPopup(...)`, which opens Google's normal sign-in popup.

**What it does not do:**
- It never runs unless you press the button.
- It does not read the password box of the game's real login form.
- It does not send credentials to any address except Google's.
- It does not store the password or token.

**If you do not trust it, do not use it.** It is not required for anything else. If you never open that panel, no credential-handling code runs. The panel also shows a warning not to reuse emails across accounts, because the original author of that tool noted it can cause account conflicts.

In addition, **Account Guard (v1.5.1)** is enabled by default in **Performance** to block unauthorized external scripts from calling Firebase `updateEmail`, `verifyBeforeUpdateEmail`, or `updatePassword` on your active session without an explicit temporary unlock confirmation.

---

## 4. What is stored on your computer

| Location | Contents |
|---|---|
| `%LOCALAPPDATA%\SolasClient\config.json` | Window size, start URL, selected browser engine (`auto`/`thorium`/`brave`/`chrome`/`edge`/`webview2`), FPS-uncap flag, and opt-in Browser Auto-Launcher toggles (all OFF by default). No credentials |
| `HKCU\Software\Classes\solasclient` & `HKCU\...\Run\SolasBrowserWatcher` *(Windows, OFF by default)* | Only written if you explicitly enable **Browser Auto-Launcher** (and optionally *Run Watcher on Windows Startup*) in **Automation**; deleted immediately when turned OFF |
| `%LOCALAPPDATA%\SolasClient\profiles\<engine>\` & `profile\` | Isolated browser profiles for Thorium/Brave/Chrome/Edge or WebView2. **This holds the game's own login session, as any browser would.** Solas does not read it |
| `%LOCALAPPDATA%\SolasClient\solas-ext\` | Generated local MV3 extension (`manifest.json` + `solas-boot.js`) loaded by Thorium/Brave/Edge to inject `solascore.user.js` on Shell Shockers domains only |
| `%LOCALAPPDATA%\SolasClient\userscripts\` | Userscripts you install |
| Browser storage (`localStorage` in that profile) | Mod toggles, keybinds, crosshair profiles, theme, telemetry averages, replay settings, cached feedback username. **No passwords or tokens** |
| Browser `IndexedDB` (`ssReplayMod`) | Local replays & full-session recordings saved only on your device until you delete them or export MP4/MKV to your Downloads folder (never uploaded) |

Telemetry (average FPS, ping, play time per map) is stored locally and leaves your computer only if **you** press Send in the feedback box, where it is attached as a summary line.

---

## 5. Common concerns, answered honestly

**"Why is the feedback webhook URL encoded in the code? Isn't that hiding something?"**
It is encoded (split and Base64) for a mundane reason: Discord automatically revokes any webhook URL it finds in plain text in a public GitHub repo, which would silently break the feedback button. It is not secret from anyone who looks. It is in `src-js/10-gui-right-shift.js` (`resolveFeedbackEndpoint`), and decoding it takes seconds. A webhook can only **post messages into one Discord channel**. It cannot read anything and gives no access to any account. The feedback form sends only what is shown in the box and a one-line telemetry summary. You can read exactly what is sent in `src-js/10-gui-right-shift.js` under "Discord Feedback Widget".

**"Does it log my keystrokes?"**
No. It listens for key presses only to match **your own configured hotkeys** (for example Right Shift to open the menu). It does not record or transmit them. Key handling is in `src-js/03-mod-registry.js`.

**"Can it read my cookies or localStorage and send them out?"**
The code contains no `document.cookie` access and no `navigator.sendBeacon`. The only outbound calls are those listed in section 2.

**"It's a closed-source `.exe`."**
It is not closed. The full source for the launcher (`src/main.rs`), the injected script (`src-js/`) and the build scripts is in this repository, and the JavaScript is bundled unminified into `solascore.user.js`, so you can read it. You can build the `.exe` yourself (section 6).

**"Windows Defender / SmartScreen warned me."**
The `.exe` is **not code-signed** (code-signing certificates cost money), so Windows shows an "unknown publisher" warning for any small unsigned program. An antivirus warning on an unsigned app is not proof of malice, but it is a reason to verify rather than trust. Section 6 shows how.

**"The Valorant sounds / Item Organizer load from outside websites."**
Yes. Those are static files (audio, images) fetched from public hosts listed in section 2. The kill-sound files come from a commit **pinned by hash**, so the files cannot be silently swapped later.

**"Does it have cheats? Could it get my account banned?"**
It has none. The build includes an automated check that fails if code like inventory-bypass or aimbot strings is added. Solas v1.6.0 also includes a function & call-site runtime Userscript Anti-Cheat scanner (stripping comments and CSS first to prevent false positives) that blocks cheat scripts (aimbot, ESP, wallhack, anti-bloom, hitbox scaling, WASM/Worker aim hooks, packet exploits) from being added or run. Any client that modifies the page carries some risk under a game's terms of service, and that risk is yours to weigh. It is separate from account theft.

---

## 6. How to verify this yourself (do not trust me)

**A. Read the code.** These commands show every network call in the source:
```powershell
cd "Solas Shellshockers Client"
Select-String -Path src-js\*.js -Pattern 'fetch\(|XMLHttpRequest|WebSocket\(|sendBeacon|document\.cookie'
Select-String -Path src\*.rs -Pattern 'http|reqwest|TcpStream|TcpListener'
Get-Content Cargo.toml
```
Compare the results with section 2.

**B. Watch the network.** Run the client with Wireshark, Fiddler, or Windows Resource Monitor (Network tab) open. Log in and play. You should see only the game's servers. You should see **no** Discord connection until you press Send in the feedback box, and **no** Google identity connection unless you use the Account Switcher.

**C. Test with a throwaway account.** Log in with a disposable account first and watch the traffic.

**D. Build it yourself instead of trusting the `.exe`:**
```powershell
node scripts/bundle-core.mjs
node scripts/verify-core.mjs
cargo build --release
```
`scripts/verify-core.mjs` is the project's automated safety test. Among other things it asserts there is no plain-text webhook, no external install-tracker, and no cheat-related strings.

**E. Scan it.** Upload `solasclient.exe` to VirusTotal and compare the hash with the one you built.

**F. Change your password if you are still unsure.** That makes any past exposure moot, whatever program you used.

---

## 7. Honest limitations

I would rather state these than have them found later:

- **This document cannot prove a negative to a skeptic.** What it can do is point you at the evidence: a short list of dependencies, a short list of network calls, open source, and a way to build and monitor it yourself.
- **You are trusting the third-party hosts** in section 2 (GitHub, jsDelivr, the Item Organizer catalog host, and the Friends Chat relay) to serve harmless static files. The Valorant files are hash-pinned; the others are not.
- **The Userscripts feature runs whatever scripts you install.** Solas itself does not steal anything, but a malicious `.user.js` you install yourself could. Only install scripts you have read or trust. That is true of Tampermonkey too.
- **The `.exe` is unsigned.** Windows will warn about it.
- **The Account Switcher does handle passwords** (section 3). It sends them only to Google, but if you are uncomfortable typing a password into any third-party tool, do not use it.
- **Third-party code** (Friends Chat (credits to saad), Loadout Saver (credits to IR / quackshot), Valorant sound engine, ShellClips replay engine, stats logic) is adapted from other authors' public projects, credited in the source.

If you find something that contradicts this document, please open an issue on the GitHub repository. A discrepancy would be a bug in the code or in this document, and either one should be fixed.

*Not associated with BWD, made by @drag_los on discord. Made by Lanrad.*
