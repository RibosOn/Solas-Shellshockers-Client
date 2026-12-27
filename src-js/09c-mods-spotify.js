// 09c-mods-spotify.js — Spotify Music Link, Persistent WebView Session & In-Game Mini-Player

(function () {
  const R = window.ShellHelperRegistry;
  if (!R) return;

  const STORE_KEY = "solas-spotify-v1";
  const LOGIN_URL = "https://accounts.spotify.com/en/login?continue=https%3A%2F%2Fopen.spotify.com%2F";
  const BROWSE_URL = "https://open.spotify.com/search";
  const ALLOWED_ACTIONS = new Set(["play_pause", "next", "prev", "vol_up", "vol_down"]);

  const PRESETS = [
    { title: "Lo-Fi Beats", type: "playlist", id: "37i9dQZF1DWWQRwui0ExPn", url: "https://open.spotify.com/playlist/37i9dQZF1DWWQRwui0ExPn" },
    { title: "Power Gaming", type: "playlist", id: "37i9dQZF1DX6taq20FeuKj", url: "https://open.spotify.com/playlist/37i9dQZF1DX6taq20FeuKj" },
    { title: "Phonk", type: "playlist", id: "37i9dQZF1DWWY64wDtewQt", url: "https://open.spotify.com/playlist/37i9dQZF1DWWY64wDtewQt" },
    { title: "Today's Top Hits", type: "playlist", id: "37i9dQZF1DXcBWIGoYBM5M", url: "https://open.spotify.com/playlist/37i9dQZF1DXcBWIGoYBM5M" },
    { title: "Beast Mode", type: "playlist", id: "37i9dQZF1DX76Wlfdnj7AP", url: "https://open.spotify.com/playlist/37i9dQZF1DX76Wlfdnj7AP" },
    { title: "RapCaviar", type: "playlist", id: "37i9dQZF1DX0XUsuxWHRQd", url: "https://open.spotify.com/playlist/37i9dQZF1DX0XUsuxWHRQd" },
    { title: "Chill Hits", type: "playlist", id: "37i9dQZF1DX4WYpdgoIcn6", url: "https://open.spotify.com/playlist/37i9dQZF1DX4WYpdgoIcn6" },
    { title: "Rock Classics", type: "playlist", id: "37i9dQZF1DWXRqgorJj26U", url: "https://open.spotify.com/playlist/37i9dQZF1DWXRqgorJj26U" },
    { title: "Synthwave", type: "playlist", id: "37i9dQZF1DXdLEN7aqioXM", url: "https://open.spotify.com/playlist/37i9dQZF1DXdLEN7aqioXM" },
    { title: "Anime Now", type: "playlist", id: "37i9dQZF1DWT8aqnwgZh92", url: "https://open.spotify.com/playlist/37i9dQZF1DWT8aqnwgZh92" }
  ];

  const KEY_OPTS = [
    { v: "", l: "Disabled" },
    { v: "F6", l: "F6" },
    { v: "F7", l: "F7" },
    { v: "F8", l: "F8" },
    { v: "F9", l: "F9" },
    { v: "F10", l: "F10" },
    { v: "BracketLeft", l: "[" },
    { v: "BracketRight", l: "]" },
    { v: "Minus", l: "-" },
    { v: "Equal", l: "=" }
  ];

  function escHtml(s) {
    return String(s || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function parseSpotifyUrl(raw) {
    const s = String(raw || "").trim();
    if (!s) return null;
    let m = s.match(/^spotify:(track|playlist|album|artist|episode|show):([A-Za-z0-9]{22})$/i);
    if (m) {
      const type = m[1].toLowerCase();
      const id = m[2];
      return { type, id, canonicalUrl: `https://open.spotify.com/${type}/${id}` };
    }
    m = s.match(/^https:\/\/open\.spotify\.com\/(?:intl-[a-z-]+\/)?(track|playlist|album|artist|episode|show)\/([A-Za-z0-9]{22})(?:[?#].*)?$/i);
    if (m) {
      const type = m[1].toLowerCase();
      const id = m[2];
      return { type, id, canonicalUrl: `https://open.spotify.com/${type}/${id}` };
    }
    return null;
  }

  function buildEmbedUrl(parsed, darkTheme) {
    if (!parsed || !parsed.type || !parsed.id) return "";
    return `https://open.spotify.com/embed/${parsed.type}/${parsed.id}?utm_source=generator&theme=${darkTheme !== false ? 0 : 1}`;
  }

  function defaultState() {
    return {
      activeUrl: PRESETS[0].url,
      activeTitle: PRESETS[0].title,
      collapsed: false,
      linkedHint: false,
      bookmarks: PRESETS.slice(0, 3).map((p) => ({ url: p.url, title: p.title, type: p.type, id: p.id }))
    };
  }

  function loadState() {
    const raw = window.__shLSJson ? window.__shLSJson(STORE_KEY, null) : null;
    if (!raw || typeof raw !== "object") return defaultState();
    const parsed = parseSpotifyUrl(raw.activeUrl) || parseSpotifyUrl(PRESETS[0].url);
    const bookmarks = Array.isArray(raw.bookmarks)
      ? raw.bookmarks.filter((b) => b && parseSpotifyUrl(b.url)).slice(0, 40)
      : defaultState().bookmarks;
    return {
      activeUrl: parsed.canonicalUrl,
      activeTitle: String(raw.activeTitle || `${parsed.type} (${parsed.id.slice(0, 6)})`).slice(0, 120),
      collapsed: !!raw.collapsed,
      linkedHint: !!raw.linkedHint,
      bookmarks
    };
  }

  let state = loadState();
  function saveState() {
    if (window.__shLSWrite) window.__shLSWrite(STORE_KEY, JSON.stringify(state), "spotify.save");
  }

  let hudStyleEl = null;
  let hudEl = null;
  let iframeEl = null;
  let statusEl = null;
  let bookmarksBoxEl = null;
  let pointerListenerInstalled = false;
  let mediaKeyListenerInstalled = false;

  function playerVals() {
    const mod = R.getMod("spotify-player");
    const v = (mod && mod.values) || {};
    return {
      hudOverlay: v.hudOverlay !== false,
      hudPos: v.hudPos || "bottom-left",
      compact: v.compact !== false,
      hudOpacity: Number(v.hudOpacity) || 95,
      hideWhenLocked: v.hideWhenLocked !== false,
      darkTheme: v.darkTheme !== false
    };
  }

  function ensureHudStyles() {
    if (hudStyleEl && hudStyleEl.isConnected) return;
    const p = document.head || document.documentElement;
    if (!p) return;
    hudStyleEl = document.createElement("style");
    hudStyleEl.id = "solas-spotify-css";
    hudStyleEl.textContent = `
      #solas-spotify-hud {
        position: fixed; z-index: 2147483580; width: 320px;
        border-radius: 10px; border: 1px solid rgba(255,255,255,0.12);
        background: rgba(13, 13, 17, 0.94); color: #ededf0;
        box-shadow: 0 18px 46px rgba(0,0,0,0.62); overflow: hidden;
        font-family: "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
        transition: opacity 0.16s ease;
      }
      #solas-spotify-hud.sp-hidden { opacity: 0 !important; pointer-events: none !important; }
      #solas-spotify-hud[data-pos="bottom-left"] { left: 16px; bottom: 16px; }
      #solas-spotify-hud[data-pos="bottom-right"] { right: 16px; bottom: 56px; }
      #solas-spotify-hud[data-pos="top-left"] { left: 16px; top: 56px; }
      #solas-spotify-hud[data-pos="top-right"] { right: 16px; top: 56px; }
      .sp-hud-bar {
        display: flex; align-items: center; gap: 6px; padding: 6px 8px;
        background: rgba(255,255,255,0.03); border-bottom: 1px solid rgba(255,255,255,0.08);
      }
      .sp-dot { width: 8px; height: 8px; border-radius: 50%; background: #1db954; flex: none; }
      .sp-hud-title {
        flex: 1; min-width: 0; font-size: 11.5px; font-weight: 600;
        white-space: nowrap; overflow: hidden; text-overflow: ellipsis; color: #ededf0;
      }
      .sp-hbtn {
        height: 22px; padding: 0 7px; border-radius: 5px;
        border: 1px solid rgba(255,255,255,0.1); background: rgba(255,255,255,0.04);
        color: #d4d4dc; font-size: 10.5px; font-weight: 600; cursor: pointer;
      }
      .sp-hbtn:hover { background: rgba(29,185,84,0.18); border-color: rgba(29,185,84,0.5); color: #ffffff; }
      #solas-spotify-iframe { width: 100%; border: 0; display: block; background: #0d0d11; }
      .sp-presets-row, .sp-actions-row { display: flex; flex-wrap: wrap; gap: 6px; }
      .sp-bm-list { display: flex; flex-direction: column; gap: 5px; max-height: 170px; overflow-y: auto; }
      .sp-bm-row {
        display: flex; align-items: center; gap: 6px; padding: 6px 8px;
        border-radius: 7px; border: 1px solid var(--solas-border, rgba(255,255,255,0.08));
        background: rgba(255,255,255,0.02);
      }
      .sp-bm-name {
        flex: 1; min-width: 0; font-size: 12px; color: var(--solas-text, #ededf0);
        white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
      }
      .sp-status-txt { font-size: 11px; color: var(--solas-muted, #9a9aa6); }
    `;
    p.appendChild(hudStyleEl);
  }

  function syncHudVisibility() {
    if (!hudEl) return;
    const v = playerVals();
    const lockedHidden = !!(v.hideWhenLocked && document.pointerLockElement);
    const hideChrome = !v.hudOverlay || lockedHidden;
    if (hudEl.classList) hudEl.classList.toggle("sp-hidden", hideChrome);
    hudEl.setAttribute("data-pos", v.hudPos);
    hudEl.style.opacity = hideChrome ? "0" : String(Math.max(0.35, Math.min(1, v.hudOpacity / 100)));
    if (iframeEl) {
      iframeEl.style.display = state.collapsed ? "none" : "block";
      iframeEl.height = v.compact ? "80" : "352";
    }
  }

  function updateStatusText() {
    if (!statusEl || !statusEl.isConnected) return;
    const parsed = parseSpotifyUrl(state.activeUrl);
    const sess = state.linkedHint ? "Spotify session linked" : "Preview/Public until logged in";
    statusEl.textContent = `Active: ${state.activeTitle} (${parsed ? parsed.type : "playlist"}) | ${sess}`;
  }

  function refreshEmbed() {
    const parsed = parseSpotifyUrl(state.activeUrl) || parseSpotifyUrl(PRESETS[0].url);
    const v = playerVals();
    const src = buildEmbedUrl(parsed, v.darkTheme);
    if (iframeEl && src) iframeEl.src = src;
    const tEl = hudEl && hudEl.querySelector(".sp-hud-title");
    if (tEl) tEl.textContent = state.activeTitle || "Solas Spotify";
    updateStatusText();
    syncHudVisibility();
  }

  function mountHud() {
    const p = document.body || document.documentElement;
    if (!p) return;
    ensureHudStyles();
    if (!hudEl || !hudEl.isConnected) {
      hudEl = document.createElement("div");
      hudEl.id = "solas-spotify-hud";
      hudEl.innerHTML = `
        <div class="sp-hud-bar">
          <span class="sp-dot"></span>
          <span class="sp-hud-title">${escHtml(state.activeTitle)}</span>
          <button type="button" class="sp-hbtn" data-sp-act="prev" title="Previous track">Prev</button>
          <button type="button" class="sp-hbtn" data-sp-act="play_pause" title="Play / Pause">Play</button>
          <button type="button" class="sp-hbtn" data-sp-act="next" title="Next track">Next</button>
          <button type="button" class="sp-hbtn" data-sp-ui="collapse">${state.collapsed ? "Show" : "Hide"}</button>
          <button type="button" class="sp-hbtn" data-sp-ui="open">Open</button>
        </div>
        <iframe id="solas-spotify-iframe" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy"></iframe>
      `;
      p.appendChild(hudEl);
      iframeEl = hudEl.querySelector("#solas-spotify-iframe");
      hudEl.querySelectorAll("[data-sp-act]").forEach((btn) => {
        btn.onclick = () => sendMediaKey(btn.getAttribute("data-sp-act"));
      });
      const colBtn = hudEl.querySelector('[data-sp-ui="collapse"]');
      if (colBtn) {
        colBtn.onclick = () => {
          state.collapsed = !state.collapsed;
          colBtn.textContent = state.collapsed ? "Show" : "Hide";
          saveState();
          syncHudVisibility();
        };
      }
      const openBtn = hudEl.querySelector('[data-sp-ui="open"]');
      if (openBtn) openBtn.onclick = () => openSpotifyLogin(state.activeUrl || "https://open.spotify.com/");
    }
    if (!pointerListenerInstalled) {
      pointerListenerInstalled = true;
      document.addEventListener("pointerlockchange", syncHudVisibility);
    }
    refreshEmbed();
  }

  function unmountHud() {
    if (hudEl) {
      if (typeof hudEl.remove === "function") hudEl.remove();
      else if (hudEl.parentNode && typeof hudEl.parentNode.removeChild === "function") hudEl.parentNode.removeChild(hudEl);
    }
    hudEl = null;
    iframeEl = null;
  }

  async function fetchSpotifyMeta(canonicalUrl) {
    try {
      const res = await fetch(`https://open.spotify.com/oembed?url=${encodeURIComponent(canonicalUrl)}`);
      if (res && res.ok) {
        const j = await res.json();
        if (j && j.title) return String(j.title).slice(0, 120);
      }
    } catch (_) {}
    return "";
  }

  function setActiveUrl(rawUrl, explicitTitle) {
    const parsed = parseSpotifyUrl(rawUrl);
    if (!parsed) return null;
    state.activeUrl = parsed.canonicalUrl;
    state.activeTitle = String(explicitTitle || `${parsed.type.toUpperCase()} ${parsed.id.slice(0, 8)}`).slice(0, 120);
    saveState();
    const mod = R.getMod("spotify-player");
    if (mod && mod.enabled) mountHud();
    else updateStatusText();
    if (!explicitTitle) {
      fetchSpotifyMeta(parsed.canonicalUrl).then((t) => {
        if (t && state.activeUrl === parsed.canonicalUrl) {
          state.activeTitle = t;
          saveState();
          refreshEmbed();
          renderBookmarksBox();
        }
      });
    }
    return { ...parsed, title: state.activeTitle };
  }

  function addBookmark(rawUrl, explicitTitle) {
    const parsed = parseSpotifyUrl(rawUrl);
    if (!parsed) return null;
    const title = String(explicitTitle || `${parsed.type.toUpperCase()} ${parsed.id.slice(0, 8)}`).slice(0, 120);
    const existing = state.bookmarks.find((b) => b.url === parsed.canonicalUrl);
    if (!existing) {
      state.bookmarks.unshift({ url: parsed.canonicalUrl, title, type: parsed.type, id: parsed.id });
      if (state.bookmarks.length > 40) state.bookmarks.length = 40;
      saveState();
    }
    if (!explicitTitle) {
      fetchSpotifyMeta(parsed.canonicalUrl).then((t) => {
        if (t) {
          const item = state.bookmarks.find((b) => b.url === parsed.canonicalUrl);
          if (item) { item.title = t; saveState(); renderBookmarksBox(); }
        }
      });
    }
    return parsed;
  }

  function removeBookmark(url) {
    const before = state.bookmarks.length;
    state.bookmarks = state.bookmarks.filter((b) => b.url !== url);
    if (state.bookmarks.length !== before) { saveState(); return true; }
    return false;
  }

  function openSpotifyLogin(rawUrl) {
    const u = String(rawUrl || "").trim();
    const safeUrl = (u.startsWith("https://accounts.spotify.com/") || u.startsWith("https://open.spotify.com/"))
      ? u
      : LOGIN_URL;
    if (window.__SH_NATIVE_CLIENT__ && solasHost.ipc && typeof solasHost.ipc.postMessage === "function") {
      try {
        solasHost.ipc.postMessage(JSON.stringify({ cmd: "open_spotify_window", url: safeUrl }));
        return true;
      } catch (_) {}
    }
    if (typeof window.open === "function") {
      window.open(safeUrl, "_blank", "noopener,width=520,height=720");
      return true;
    }
    return false;
  }

  function sendMediaKey(action) {
    if (!ALLOWED_ACTIONS.has(action)) return false;
    if (window.__SH_NATIVE_CLIENT__ && solasHost.ipc && typeof solasHost.ipc.postMessage === "function") {
      try {
        solasHost.ipc.postMessage(JSON.stringify({ cmd: "spotify_media_key", action }));
        return true;
      } catch (_) {}
    }
    if (window.__shToast && !document.pointerLockElement) {
      window.__shToast("Media hotkeys work in the native desktop client; use the player bar in browser mode.", { ms: 2400 });
    }
    return false;
  }

  function openSpotifyBrowse() {
    return openSpotifyLogin(BROWSE_URL);
  }

  function searchSpotify(query) {
    const q = String(query || "").trim();
    return openSpotifyLogin(q ? `${BROWSE_URL}/${encodeURIComponent(q)}` : BROWSE_URL);
  }

  function cleanPickedTitle(rawTitle) {
    return String(rawTitle || "")
      .replace(/\s*\|\s*Spotify.*$/i, "")
      .replace(/\s*-\s*song and lyrics by\s+/i, " — ")
      .trim()
      .slice(0, 120);
  }

  function receivePickedUrl(rawUrl, rawTitle) {
    const cleanTitle = cleanPickedTitle(rawTitle);
    const parsed = setActiveUrl(rawUrl, cleanTitle || undefined);
    if (!parsed) return null;
    addBookmark(parsed.canonicalUrl, cleanTitle || parsed.title);
    const mod = R.getMod("spotify-player");
    if (mod && !mod.enabled) R.setEnabled("spotify-player", true, true);
    const inp = typeof document !== "undefined" ? document.getElementById("sh-sp-url-inp") : null;
    if (inp) inp.value = parsed.canonicalUrl;
    renderBookmarksBox();
    if (window.__shToast && !document.pointerLockElement) {
      window.__shToast(`Loaded from Spotify: ${parsed.title}`, { type: "ok", ms: 2200 });
    }
    return parsed;
  }

  function onAuthWindowClosed() {
    state.linkedHint = true;
    saveState();
    const mod = R.getMod("spotify-player");
    if (mod && mod.enabled) refreshEmbed();
    else updateStatusText();
    if (window.__shToast && !document.pointerLockElement) {
      window.__shToast("Spotify session synced.", { type: "ok", ms: 2000 });
    }
  }

  function renderBookmarksBox() {
    if (!bookmarksBoxEl || !bookmarksBoxEl.isConnected) return;
    bookmarksBoxEl.innerHTML = "";
    if (!state.bookmarks.length) {
      const empty = document.createElement("div");
      empty.className = "sp-status-txt";
      empty.textContent = "No saved links yet. Paste any open.spotify.com link above.";
      bookmarksBoxEl.appendChild(empty);
      return;
    }
    state.bookmarks.forEach((b) => {
      const row = document.createElement("div");
      row.className = "sp-bm-row";
      row.innerHTML = `<span class="sp-bm-name">${escHtml(b.title)}</span><span class="sh-badge">${escHtml(b.type)}</span>`;
      const playBtn = document.createElement("button");
      playBtn.type = "button";
      playBtn.className = "sh-btn sh-btn-xs sh-btn-gold";
      playBtn.textContent = "Load";
      playBtn.onclick = () => {
        setActiveUrl(b.url, b.title);
        if (!R.getMod("spotify-player").enabled) R.setEnabled("spotify-player", true, true);
      };
      const delBtn = document.createElement("button");
      delBtn.type = "button";
      delBtn.className = "sh-btn sh-btn-xs";
      delBtn.textContent = "Remove";
      delBtn.onclick = () => { removeBookmark(b.url); renderBookmarksBox(); };
      row.append(playBtn, delBtn);
      bookmarksBoxEl.appendChild(row);
    });
  }

  function installMediaKeyListener() {
    if (mediaKeyListenerInstalled) return;
    mediaKeyListenerInstalled = true;
    document.addEventListener("keydown", (e) => {
      const mod = R.getMod("spotify-media-keys");
      if (!mod || !mod.enabled) return;
      const ae = document.activeElement;
      if (ae && (ae.tagName === "INPUT" || ae.tagName === "TEXTAREA" || ae.tagName === "SELECT" || ae.isContentEditable)) return;
      const v = mod.values || {};
      if (v.prevKey && e.code === v.prevKey) { e.preventDefault(); sendMediaKey("prev"); }
      else if (v.playPauseKey && e.code === v.playPauseKey) { e.preventDefault(); sendMediaKey("play_pause"); }
      else if (v.nextKey && e.code === v.nextKey) { e.preventDefault(); sendMediaKey("next"); }
    });
  }

  R.registerMod({
    id: "spotify-player",
    section: "spotify",
    name: "Spotify Music Link & Player",
    description: "Connect your Spotify account and stream any linked track, album, or playlist directly inside Solas Client.",
    defaultEnabled: false,
    defaultBind: "",
    settings: [
      { key: "hudOverlay", label: "Show Floating Mini-Player Overlay", type: "bool", def: true },
      {
        key: "hudPos", label: "Overlay Corner Position", type: "select", def: "bottom-left",
        options: [
          { v: "bottom-left", l: "Bottom Left" },
          { v: "bottom-right", l: "Bottom Right" },
          { v: "top-left", l: "Top Left" },
          { v: "top-right", l: "Top Right" }
        ]
      },
      { key: "compact", label: "Compact 80px Player Bar (Off = 352px Tracklist)", type: "bool", def: true },
      { key: "hudOpacity", label: "Overlay Opacity (%)", type: "range", min: 40, max: 100, step: 5, def: 95 },
      { key: "hideWhenLocked", label: "Auto-Hide Chrome During Pointer Lock", type: "bool", def: true },
      { key: "darkTheme", label: "Dark Spotify Embed Theme", type: "bool", def: true }
    ],
    onEnable() { mountHud(); },
    onDisable() { unmountHud(); },
    onSettingChange(k) {
      if (k === "darkTheme") refreshEmbed();
      else syncHudVisibility();
    },
    renderCustomPanel(container) {
      ensureHudStyles();
      const box = document.createElement("div");
      box.className = "sh-subpanel";
      box.style.cssText = "display:flex;flex-direction:column;gap:9px;";

      statusEl = document.createElement("div");
      statusEl.className = "sp-status-txt";
      updateStatusText();
      box.appendChild(statusEl);

      const authRow = document.createElement("div");
      authRow.className = "sp-actions-row";
      const linkAccBtn = document.createElement("button");
      linkAccBtn.type = "button";
      linkAccBtn.className = "sh-btn sh-btn-sm sh-btn-gold";
      linkAccBtn.textContent = state.linkedHint ? "Spotify Account" : "Log In to Spotify";
      linkAccBtn.onclick = () => openSpotifyLogin(LOGIN_URL);

      const browseBtn = document.createElement("button");
      browseBtn.type = "button";
      browseBtn.className = "sh-btn sh-btn-sm";
      browseBtn.textContent = "Browse Spotify (No Login)";
      browseBtn.onclick = () => openSpotifyBrowse();

      const openWebBtn = document.createElement("button");
      openWebBtn.type = "button";
      openWebBtn.className = "sh-btn sh-btn-sm";
      openWebBtn.textContent = "Open Current";
      openWebBtn.onclick = () => openSpotifyLogin(state.activeUrl);

      const refBtn = document.createElement("button");
      refBtn.type = "button";
      refBtn.className = "sh-btn sh-btn-sm";
      refBtn.textContent = "Refresh Embed";
      refBtn.onclick = () => refreshEmbed();
      authRow.append(linkAccBtn, browseBtn, openWebBtn, refBtn);
      box.appendChild(authRow);

      const searchRow = document.createElement("div");
      searchRow.style.cssText = "display:flex;gap:6px;flex-wrap:wrap;align-items:center;";
      const searchInp = document.createElement("input");
      searchInp.type = "text";
      searchInp.className = "sh-input";
      searchInp.placeholder = "Search Spotify songs, artists, or playlists (no login needed)...";
      searchInp.style.cssText = "flex:1;min-width:220px;";
      const searchBtn = document.createElement("button");
      searchBtn.type = "button";
      searchBtn.className = "sh-btn sh-btn-sm";
      searchBtn.textContent = "Search";
      searchBtn.onclick = () => searchSpotify(searchInp.value);
      searchRow.append(searchInp, searchBtn);
      box.appendChild(searchRow);

      const urlRow = document.createElement("div");
      urlRow.style.cssText = "display:flex;gap:6px;flex-wrap:wrap;align-items:center;";
      const urlInp = document.createElement("input");
      urlInp.id = "sh-sp-url-inp";
      urlInp.type = "text";
      urlInp.className = "sh-input";
      urlInp.placeholder = "Paste https://open.spotify.com/playlist/... or spotify:track:...";
      urlInp.value = state.activeUrl;
      urlInp.style.cssText = "flex:1;min-width:220px;";

      const loadBtn = document.createElement("button");
      loadBtn.type = "button";
      loadBtn.className = "sh-btn sh-btn-sm sh-btn-gold";
      loadBtn.textContent = "Load Link";
      loadBtn.onclick = () => {
        const res = setActiveUrl(urlInp.value);
        if (!res) {
          if (window.__shToast) window.__shToast("Enter a valid open.spotify.com or spotify: link.", { type: "err" });
          return;
        }
        if (!R.getMod("spotify-player").enabled) R.setEnabled("spotify-player", true, true);
        if (window.__shToast) window.__shToast("Loaded Spotify link.", { type: "ok" });
      };

      const saveBtn = document.createElement("button");
      saveBtn.type = "button";
      saveBtn.className = "sh-btn sh-btn-sm";
      saveBtn.textContent = "Save Bookmark";
      saveBtn.onclick = () => {
        const res = addBookmark(urlInp.value);
        if (!res) {
          if (window.__shToast) window.__shToast("Enter a valid Spotify link first.", { type: "err" });
          return;
        }
        renderBookmarksBox();
      };
      urlRow.append(urlInp, loadBtn, saveBtn);
      box.appendChild(urlRow);

      const ctrlRow = document.createElement("div");
      ctrlRow.className = "sp-actions-row";
      [
        ["prev", "Previous Track"],
        ["play_pause", "Play / Pause"],
        ["next", "Next Track"],
        ["vol_down", "Vol -"],
        ["vol_up", "Vol +"]
      ].forEach(([act, lbl]) => {
        const b = document.createElement("button");
        b.type = "button";
        b.className = "sh-btn sh-btn-xs";
        b.textContent = lbl;
        b.onclick = () => sendMediaKey(act);
        ctrlRow.appendChild(b);
      });
      box.appendChild(ctrlRow);

      const preRow = document.createElement("div");
      preRow.className = "sp-presets-row";
      PRESETS.forEach((p) => {
        const b = document.createElement("button");
        b.type = "button";
        b.className = "sh-btn sh-btn-xs";
        b.textContent = p.title;
        b.onclick = () => {
          urlInp.value = p.url;
          setActiveUrl(p.url, p.title);
          if (!R.getMod("spotify-player").enabled) R.setEnabled("spotify-player", true, true);
        };
        preRow.appendChild(b);
      });
      box.appendChild(preRow);

      bookmarksBoxEl = document.createElement("div");
      bookmarksBoxEl.className = "sp-bm-list";
      renderBookmarksBox();
      box.appendChild(bookmarksBoxEl);

      container.appendChild(box);
    }
  });

  R.registerMod({
    id: "spotify-media-keys",
    section: "spotify",
    name: "Spotify In-Game Media Hotkeys",
    description: "Bind Prev / Play-Pause / Next hotkeys to control Spotify natively without leaving Shell Shockers.",
    defaultEnabled: false,
    defaultBind: "",
    settings: [
      { key: "prevKey", label: "Previous Track Hotkey", type: "select", def: "F7", options: KEY_OPTS },
      { key: "playPauseKey", label: "Play / Pause Hotkey", type: "select", def: "F8", options: KEY_OPTS },
      { key: "nextKey", label: "Next Track Hotkey", type: "select", def: "F9", options: KEY_OPTS }
    ],
    onEnable() { installMediaKeyListener(); }
  });

  window.SolasSpotify = {
    parseSpotifyUrl,
    buildEmbedUrl,
    getState: () => ({ ...state, bookmarks: state.bookmarks.map((b) => ({ ...b })) }),
    setActiveUrl,
    addBookmark,
    removeBookmark,
    openSpotifyLogin,
    openSpotifyBrowse,
    searchSpotify,
    receivePickedUrl,
    sendMediaKey,
    refreshEmbed,
    onAuthWindowClosed,
    PRESETS: PRESETS.map((p) => ({ ...p }))
  };
})();
