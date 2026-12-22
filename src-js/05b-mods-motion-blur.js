// 05b-mods-motion-blur.js — Customizable Motion Blur

(function () {
  "use strict";

  const R = window.ShellHelperRegistry;

  const _getContext = HTMLCanvasElement.prototype.getContext;
  HTMLCanvasElement.prototype.getContext = function (type, attrs) {
    if (typeof type === "string" && type.indexOf("webgl") === 0 && window.__shPerfState && window.__shPerfState.motionBlur) {
      attrs = Object.assign({}, attrs || {}, { preserveDrawingBuffer: true });
    }
    return _getContext.call(this, type, attrs);
  };

  const STORE = "mb_settings_v1";
  const PRESET_STORE = "mb_custom_presets_v1";

  const DEFAULTS = {
    enabled: false,
    toggleKey: "F8",
    menuKey: "KeyM",
    trailStrength: 0.55,
    intensity: 1,
    smearStrength: 0.6,
    smearSamples: 6,
    maxSmearPx: 60,
    horizontalWeight: 1,
    verticalWeight: 1,
    invertSmear: false,
    motionOnly: true,
    motionThreshold: 2,
    motionRamp: 12,
    mouseGain: 1,
    velocitySmoothing: 0.25,
    fadeSpeed: 0.12,
    lockedOnly: false,
    resolutionScale: 0.75,
    autoPerformance: true,
    minResolutionScale: 0.4,
    perfThresholdMs: 22,
    skipTransparent: true,
    gameplayOnly: true
  };

  const PRESETS = {
    Off:          { trailStrength: 0, smearStrength: 0 },
    Subtle:       { trailStrength: 0.3, smearStrength: 0.25, smearSamples: 4, intensity: 0.8 },
    Cinematic:    { trailStrength: 0.6, smearStrength: 0.6, smearSamples: 6, maxSmearPx: 60, intensity: 1 },
    Extreme:      { trailStrength: 0.85, smearStrength: 1.2, smearSamples: 10, maxSmearPx: 120, intensity: 1 },
    "Ghost only": { trailStrength: 0.8, smearStrength: 0 },
    "Smear only": { trailStrength: 0, smearStrength: 1, smearSamples: 8 }
  };

  const CONTROLS = {
    Blur: [
      { key: "trailStrength", label: "Trail strength", min: 0, max: 0.95, step: 0.01 },
      { key: "intensity", label: "Overlay opacity", min: 0, max: 1, step: 0.01 }
    ],
    Smear: [
      { key: "smearStrength", label: "Smear strength", min: 0, max: 3, step: 0.05 },
      { key: "smearSamples", label: "Smear samples", min: 1, max: 16, step: 1 },
      { key: "maxSmearPx", label: "Max smear (px)", min: 0, max: 300, step: 1 },
      { key: "horizontalWeight", label: "Horizontal weight", min: 0, max: 3, step: 0.05 },
      { key: "verticalWeight", label: "Vertical weight", min: 0, max: 3, step: 0.05 },
      { key: "invertSmear", label: "Invert smear direction", type: "bool" }
    ],
    Motion: [
      { key: "mouseGain", label: "Mouse gain", min: 0, max: 5, step: 0.05 },
      { key: "velocitySmoothing", label: "Velocity smoothing", min: 0.02, max: 1, step: 0.01 },
      { key: "motionOnly", label: "Only blur while moving", type: "bool" },
      { key: "motionThreshold", label: "Motion threshold (px/frame)", min: 0, max: 50, step: 0.5 },
      { key: "motionRamp", label: "Full-blur ramp (px/frame)", min: 0.5, max: 100, step: 0.5 },
      { key: "fadeSpeed", label: "Fade speed", min: 0.01, max: 1, step: 0.01 },
      { key: "lockedOnly", label: "Only when pointer is locked", type: "bool" }
    ],
    Output: [
      { key: "enabled", label: "Motion blur enabled", type: "bool" },
      { key: "resolutionScale", label: "Blur resolution", min: 0.2, max: 1, step: 0.05 },
      { key: "autoPerformance", label: "Auto-lower resolution when slow", type: "bool" },
      { key: "minResolutionScale", label: "Min auto resolution", min: 0.1, max: 1, step: 0.05 },
      { key: "perfThresholdMs", label: "Slow-frame threshold (ms)", min: 10, max: 50, step: 1 },
      { key: "skipTransparent", label: "Skip blur on transparent canvas (menus)", type: "bool" },
      { key: "gameplayOnly", label: "Only blur in gameplay (off in menus)", type: "bool" }
    ]
  };

  const TAB_NAMES = [...Object.keys(CONTROLS), "Keys", "Presets"];

  function loadKey(k, fallback) {
    try {
      const raw = localStorage.getItem(k);
      return raw == null ? fallback : JSON.parse(raw);
    } catch (_) {
      return fallback;
    }
  }
  function saveKey(k, v) {
    try {
      localStorage.setItem(k, JSON.stringify(v));
    } catch (_) {}
  }

  const saved = loadKey(STORE, {});
  if (saved.menuKey === "F9") saved.menuKey = "KeyM";
  const cfg = Object.assign({}, DEFAULTS, saved);
  if (R) {
    const regMod = R.getMod("motion-blur");
    if (regMod) cfg.enabled = !!regMod.enabled;
  }
  let customPresets = loadKey(PRESET_STORE, {});

  function syncPerfFlag() {
    if (window.__shPerfState) window.__shPerfState.motionBlur = !!cfg.enabled;
    if (window.__shSyncRustWorker) window.__shSyncRustWorker();
  }
  syncPerfFlag();

  const persist = () => {
    saveKey(STORE, cfg);
    syncPerfFlag();
  };

  const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
  const fmt = (v) => (typeof v === "number" ? (Number.isInteger(v) ? String(v) : v.toFixed(2)) : String(v));

  let canvas = null;
  let overlay = null;
  let octx = null;
  let work = null;
  let wctx = null;

  let runScale = cfg.resolutionScale;
  let pendingDX = 0, pendingDY = 0;
  let vx = 0, vy = 0;
  let speed = 0;
  let motionLevel = 0;
  let lastNow = performance.now();
  let frameMs = 16.7;
  let wasEnabled = cfg.enabled;
  let perfCooldown = 0;
  let lastStatus = 0;
  let overlayTimer = null;

  let opaqueCache = true;
  let lastOpaqueCheckAt = 0;
  const PW = 48, PH = 27;
  let probe = null;
  let pctx = null;

  const reqFrame = (cb) => ((window.__shNativeRAF && window.__shNativeRAF.request) || window.requestAnimationFrame)(cb);

  let panel = null;
  let statusEl = null;
  let currentTab = "Blur";
  let syncers = [];
  let listeningKey = null;
  let flashMsg = "";
  let flashUntil = 0;
  let rafId = null;

  function flash(msg) {
    flashMsg = msg;
    flashUntil = performance.now() + 1500;
  }

  const isMenuOpen = () => !!(panel && panel.classList.contains("open"));

  document.addEventListener("mousemove", (e) => {
    if (!cfg.enabled || isMenuOpen()) return;
    pendingDX += e.movementX || 0;
    pendingDY += e.movementY || 0;
  }, { passive: true });

  function findGameCanvas() {
    let best = null, bestArea = 0;
    const list = document.querySelectorAll("canvas");
    for (const c of list) {
      if (c.dataset && c.dataset.mbOverlay) continue;
      const r = c.getBoundingClientRect();
      const area = r.width * r.height;
      if (area > bestArea && c.width > 0 && c.height > 0) {
        best = c;
        bestArea = area;
      }
    }
    return best;
  }

  function attach(c) {
    if (overlay) overlay.remove();
    canvas = c;
    overlay = document.createElement("canvas");
    overlay.dataset.mbOverlay = "1";
    overlay.style.position = "fixed";
    overlay.style.pointerEvents = "none";
    overlay.style.visibility = "hidden";
    const z = parseInt(getComputedStyle(c).zIndex, 10);
    overlay.style.zIndex = Number.isNaN(z) ? 0 : z;
    c.insertAdjacentElement("afterend", overlay);
    octx = overlay.getContext("2d");
    work = document.createElement("canvas");
    wctx = work.getContext("2d");
    wasEnabled = false;
  }

  function ensureOverlay() {
    if (!cfg.enabled) return;
    const c = findGameCanvas();
    if (!c) return;
    if (c === canvas && overlay && overlay.isConnected) return;
    attach(c);
  }

  function canvasOpaque(now) {
    if (document.pointerLockElement) return true;
    const t = typeof now === "number" ? now : performance.now();
    if (lastOpaqueCheckAt > 0 && (t - lastOpaqueCheckAt) < 500) return opaqueCache;
    lastOpaqueCheckAt = t;
    try {
      if (!probe) {
        probe = document.createElement("canvas");
        probe.width = PW;
        probe.height = PH;
        pctx = probe.getContext("2d", { willReadFrequently: true });
      }
      if (!pctx) return true;
      pctx.clearRect(0, 0, PW, PH);
      pctx.drawImage(canvas, 0, 0, PW, PH);
      const d = pctx.getImageData(0, 0, PW, PH).data;
      let clear = 0;
      for (let i = 3; i < d.length; i += 4) {
        if (d[i] < 250) clear++;
      }
      opaqueCache = clear === 0;
    } catch (_) {
      opaqueCache = true;
    }
    return opaqueCache;
  }

  function adaptResolution() {
    if (!cfg.autoPerformance) {
      runScale = cfg.resolutionScale;
      return;
    }
    runScale = Math.min(runScale, cfg.resolutionScale);
    if (--perfCooldown > 0) return;
    perfCooldown = 45;
    const minS = Math.min(cfg.minResolutionScale, cfg.resolutionScale);
    if (frameMs > cfg.perfThresholdMs && runScale > minS) {
      runScale = Math.max(minS, +(runScale - 0.05).toFixed(2));
    } else if (frameMs < cfg.perfThresholdMs * 0.7 && runScale < cfg.resolutionScale) {
      runScale = Math.min(cfg.resolutionScale, +(runScale + 0.05).toFixed(2));
    }
  }

  function tick(now) {
    rafId = null;
    if (!cfg.enabled && !isMenuOpen()) {
      if (overlay) overlay.style.visibility = "hidden";
      wasEnabled = false;
      pendingDX = 0;
      pendingDY = 0;
      return;
    }
    rafId = reqFrame(tick);

    const dt = clamp(now - lastNow, 0, 250);
    lastNow = now;
    frameMs += (dt - frameMs) * 0.05;

    const dx = pendingDX, dy = pendingDY;
    pendingDX = 0;
    pendingDY = 0;

    updateStatus(now);

    if (!cfg.enabled || !canvas || !overlay || !overlay.isConnected || !octx) {
      if (overlay) overlay.style.visibility = "hidden";
      wasEnabled = false;
      return;
    }
    if (!wasEnabled) {
      wasEnabled = true;
      octx.clearRect(0, 0, overlay.width, overlay.height);
    }

    const rect = canvas.getBoundingClientRect();
    if (rect.width < 2 || rect.height < 2 || canvas.width < 2) {
      overlay.style.visibility = "hidden";
      return;
    }

    adaptResolution();

    const w = Math.max(2, Math.round(canvas.width * runScale));
    const h = Math.max(2, Math.round(canvas.height * runScale));
    if (overlay.width !== w || overlay.height !== h) {
      overlay.width = w;
      overlay.height = h;
      work.width = w;
      work.height = h;
    }

    const st = overlay.style;
    st.left = rect.left + "px";
    st.top = rect.top + "px";
    st.width = rect.width + "px";
    st.height = rect.height + "px";
    st.opacity = String(cfg.intensity);

    const sm = clamp(cfg.velocitySmoothing, 0.01, 1);
    vx += (dx * cfg.mouseGain - vx) * sm;
    vy += (dy * cfg.mouseGain - vy) * sm;
    speed = Math.hypot(vx, vy);

    let target = 1;
    if (cfg.motionOnly) {
      target = clamp((speed - cfg.motionThreshold) / Math.max(0.01, cfg.motionRamp), 0, 1);
    }
    if (cfg.lockedOnly && !document.pointerLockElement) target = 0;
    motionLevel += (target - motionLevel) * clamp(cfg.fadeSpeed, 0.01, 1);

    if (cfg.gameplayOnly && !document.pointerLockElement) {
      motionLevel = 0;
      vx = 0;
      vy = 0;
      st.visibility = "hidden";
      octx.clearRect(0, 0, overlay.width, overlay.height);
      return;
    }

    if (cfg.skipTransparent && !canvasOpaque(now)) {
      st.visibility = "hidden";
      octx.clearRect(0, 0, overlay.width, overlay.height);
      return;
    }

    const visible = motionLevel > 0.003;
    st.visibility = visible ? "visible" : "hidden";
    if (!visible) return;

    const k = w / Math.max(1, rect.width);
    const amp = cfg.smearStrength * motionLevel * k;
    const lim = cfg.maxSmearPx * k;
    const flip = cfg.invertSmear ? -1 : 1;
    const ox = clamp(vx * amp * cfg.horizontalWeight, -lim, lim) * flip;
    const oy = clamp(vy * amp * cfg.verticalWeight, -lim, lim) * flip;

    wctx.globalAlpha = 1;
    wctx.drawImage(canvas, 0, 0, w, h);
    const n = clamp(Math.round(cfg.smearSamples), 1, 16);
    if (n > 1 && (Math.abs(ox) > 0.5 || Math.abs(oy) > 0.5)) {
      for (let i = 1; i < n; i++) {
        const t = i / (n - 1);
        wctx.globalAlpha = 1 / (i + 1);
        wctx.drawImage(canvas, ox * t, oy * t, w, h);
      }
      wctx.globalAlpha = 1;
    }

    const trail = clamp(1 - cfg.trailStrength * motionLevel, 0.02, 1);
    octx.globalAlpha = trail;
    octx.drawImage(work, 0, 0);
    octx.globalAlpha = 1;
  }

  function ensureLoop() {
    if ((cfg.enabled || isMenuOpen()) && rafId === null && (typeof window.requestAnimationFrame === "function" || (window.__shNativeRAF && window.__shNativeRAF.request))) {
      lastNow = performance.now();
      rafId = reqFrame(tick);
    }
    if (cfg.enabled && !overlayTimer) {
      ensureOverlay();
      overlayTimer = setInterval(ensureOverlay, 500);
    } else if (!cfg.enabled && overlayTimer) {
      clearInterval(overlayTimer);
      overlayTimer = null;
    }
  }

  const CSS = `
    #mb-panel{position:fixed;top:60px;right:20px;width:340px;max-height:80vh;background:#14161c;color:#e7e9ee;
      font:13px/1.35 system-ui,Segoe UI,Roboto,sans-serif;border:1px solid #3a3f4b;border-radius:10px;
      box-shadow:0 10px 40px rgba(0,0,0,.55);z-index:2147483647;display:none;flex-direction:column;overflow:hidden}
    #mb-panel.open{display:flex}
    #mb-head{padding:10px 12px;background:#1d2030;cursor:move;display:flex;justify-content:space-between;
      align-items:center;font-weight:600;user-select:none}
    #mb-head button{background:none;border:0;color:#aab;cursor:pointer;font-size:18px;line-height:1}
    #mb-tabs{display:flex;flex-wrap:wrap;gap:4px;padding:6px;background:#181b24}
    .mb-tab{background:#222736;color:#aab;border:0;border-radius:5px;padding:4px 8px;cursor:pointer;font:inherit}
    .mb-tab.active{background:#3b6cf0;color:#fff}
    #mb-body{padding:8px 12px 12px;overflow:auto;flex:1}
    .mb-row{margin:9px 0}
    .mb-row label{display:flex;justify-content:space-between;align-items:center;gap:8px}
    .mb-row input[type=range]{width:100%;accent-color:#3b6cf0}
    .mb-val{color:#8fb0ff;font-variant-numeric:tabular-nums}
    .mb-btn{background:#2a3044;color:#e7e9ee;border:1px solid #3d4560;border-radius:6px;padding:5px 9px;
      cursor:pointer;margin:3px 3px 3px 0;font:inherit}
    .mb-btn:hover{background:#343c55}
    .mb-btn.danger{color:#ff8a8a}
    .mb-sub{margin:12px 0 4px;color:#8a92a6;font-size:11px;text-transform:uppercase;letter-spacing:.04em}
    .mb-note{color:#8a92a6;font-size:11px;margin-top:8px}
    #mb-status{font-size:11px;color:#8a92a6;padding:6px 12px;border-top:1px solid #2a2e3a;font-variant-numeric:tabular-nums}
    #mb-panel textarea{width:100%;height:110px;box-sizing:border-box;background:#0e1016;color:#cfd6e6;
      border:1px solid #333a4d;border-radius:6px;font:11px/1.3 monospace;padding:6px}
  `;

  function makeControl(def) {
    const row = document.createElement("div");
    row.className = "mb-row";
    if (def.type === "bool") {
      row.innerHTML = `<label><span>${def.label}</span><input type="checkbox"></label>`;
      const inp = row.querySelector("input");
      inp.addEventListener("input", () => {
        cfg[def.key] = inp.checked;
        persist();
        if (def.key === "enabled" && R) R.setEnabled("motion-blur", cfg.enabled, true);
        ensureLoop();
      });
      syncers.push(() => { inp.checked = !!cfg[def.key]; });
    } else {
      row.innerHTML = `<label><span>${def.label}</span><span class="mb-val"></span></label>
        <input type="range" min="${def.min}" max="${def.max}" step="${def.step}">`;
      const inp = row.querySelector("input");
      const val = row.querySelector(".mb-val");
      inp.addEventListener("input", () => {
        cfg[def.key] = Number(inp.value);
        persist();
        val.textContent = fmt(cfg[def.key]);
      });
      syncers.push(() => {
        inp.value = cfg[def.key];
        val.textContent = fmt(cfg[def.key]);
      });
    }
    return row;
  }

  function makeKeysTab() {
    const wrap = document.createElement("div");
    [["toggleKey", "Toggle motion blur"], ["menuKey", "Open / close menu"]].forEach(([key, label]) => {
      const row = document.createElement("div");
      row.className = "mb-row";
      row.innerHTML = `<label><span>${label}</span></label>`;
      const btn = document.createElement("button");
      btn.className = "mb-btn";
      btn.textContent = listeningKey === key ? "Press a key… (Esc cancels)" : cfg[key].replace(/^Key/, "");
      btn.addEventListener("click", () => { listeningKey = key; renderTab(); });
      row.appendChild(btn);
      wrap.appendChild(row);
    });
    const note = document.createElement("div");
    note.className = "mb-note";
    note.textContent = "Hotkeys are ignored while typing in a text box.";
    wrap.appendChild(note);
    return wrap;
  }

  function applyPreset(p) {
    Object.assign(cfg, p);
    persist();
    renderTab();
    flash("Preset applied");
  }

  function importSettings(obj) {
    Object.keys(obj).forEach((k) => {
      if (k in DEFAULTS) cfg[k] = obj[k];
    });
    persist();
    ensureLoop();
  }

  function makePresetsTab() {
    const wrap = document.createElement("div");
    const addBtn = (text, fn, cls) => {
      const b = document.createElement("button");
      b.className = "mb-btn" + (cls ? " " + cls : "");
      b.textContent = text;
      b.addEventListener("click", fn);
      wrap.appendChild(b);
    };
    const heading = (t) => {
      const d = document.createElement("div");
      d.className = "mb-sub";
      d.textContent = t;
      wrap.appendChild(d);
    };

    heading("Built-in presets");
    Object.keys(PRESETS).forEach((name) => addBtn(name, () => applyPreset(PRESETS[name])));

    heading("Your presets");
    const names = Object.keys(customPresets);
    if (!names.length) {
      const n = document.createElement("div");
      n.className = "mb-note";
      n.textContent = "None saved yet.";
      wrap.appendChild(n);
    }
    names.forEach((name) => {
      addBtn(name, () => applyPreset(customPresets[name]));
      addBtn("×", () => {
        delete customPresets[name];
        saveKey(PRESET_STORE, customPresets);
        renderTab();
      }, "danger");
    });
    addBtn("Save current as preset", () => {
      const name = (prompt("Name for this preset?") || "").trim();
      if (!name) return;
      const { enabled, toggleKey, menuKey, ...rest } = cfg;
      customPresets[name] = rest;
      saveKey(PRESET_STORE, customPresets);
      renderTab();
      flash('Saved "' + name + '"');
    });

    heading("Backup / restore");
    const ta = document.createElement("textarea");
    ta.value = JSON.stringify(cfg, null, 2);
    wrap.appendChild(ta);
    addBtn("Refresh export", () => { ta.value = JSON.stringify(cfg, null, 2); });
    addBtn("Import from box", () => {
      try {
        importSettings(JSON.parse(ta.value));
        renderTab();
        flash("Imported");
      } catch (_) {
        flash("Invalid JSON");
      }
    });
    addBtn("Reset to defaults", () => {
      if (!confirm("Reset all motion blur settings to defaults?")) return;
      Object.assign(cfg, DEFAULTS);
      persist();
      renderTab();
      flash("Defaults restored");
    }, "danger");

    return wrap;
  }

  function renderTab() {
    if (!panel) return;
    syncers = [];
    panel.querySelectorAll(".mb-tab").forEach((b) => {
      b.classList.toggle("active", b.dataset.tab === currentTab);
    });
    const body = panel.querySelector("#mb-body");
    body.innerHTML = "";
    if (CONTROLS[currentTab]) {
      CONTROLS[currentTab].forEach((def) => body.appendChild(makeControl(def)));
    } else if (currentTab === "Keys") {
      body.appendChild(makeKeysTab());
    } else {
      body.appendChild(makePresetsTab());
    }
    syncMenu();
  }

  function syncMenu() {
    syncers.forEach((fn) => fn());
  }

  function buildMenu() {
    if (panel || !document.body) return;
    const style = document.createElement("style");
    style.id = "mb-panel-css";
    style.textContent = CSS;
    (document.head || document.documentElement).appendChild(style);

    panel = document.createElement("div");
    panel.id = "mb-panel";
    panel.innerHTML = `
      <div id="mb-head"><span>Motion Blur</span><button id="mb-close" title="Close">×</button></div>
      <div id="mb-tabs"></div>
      <div id="mb-body"></div>
      <div id="mb-status"></div>`;
    document.body.appendChild(panel);

    const tabs = panel.querySelector("#mb-tabs");
    TAB_NAMES.forEach((name) => {
      const b = document.createElement("button");
      b.className = "mb-tab";
      b.dataset.tab = name;
      b.textContent = name;
      b.addEventListener("click", () => {
        currentTab = name;
        renderTab();
      });
      tabs.appendChild(b);
    });

    panel.querySelector("#mb-close").addEventListener("click", () => toggleMenu(false));
    statusEl = panel.querySelector("#mb-status");

    const head = panel.querySelector("#mb-head");
    let drag = null;
    head.addEventListener("mousedown", (e) => {
      if (e.target.tagName === "BUTTON") return;
      drag = { x: e.clientX - panel.offsetLeft, y: e.clientY - panel.offsetTop };
    });
    document.addEventListener("mousemove", (e) => {
      if (!drag) return;
      panel.style.left = (e.clientX - drag.x) + "px";
      panel.style.top = (e.clientY - drag.y) + "px";
      panel.style.right = "auto";
    });
    document.addEventListener("mouseup", () => { drag = null; });
  }

  function toggleMenu(force) {
    if (!panel) buildMenu();
    if (!panel) return;
    const open = typeof force === "boolean" ? force : !panel.classList.contains("open");
    panel.classList.toggle("open", open);
    if (open) {
      if (document.pointerLockElement && document.exitPointerLock) {
        try { document.exitPointerLock(); } catch (_) {}
      }
      renderTab();
      ensureLoop();
    }
  }

  function updateStatus(now) {
    if (!statusEl || !isMenuOpen() || now - lastStatus < 250) return;
    lastStatus = now;
    if (flashUntil > performance.now()) {
      statusEl.textContent = flashMsg;
      return;
    }
    const fps = frameMs > 0 ? (1000 / frameMs).toFixed(0) : "-";
    statusEl.textContent =
      `${fps} fps · blur res ${runScale.toFixed(2)} · speed ${speed.toFixed(1)} px/frame · blur ${(motionLevel * 100).toFixed(0)}%`;
  }

  function isTyping(t) {
    return !!t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.tagName === "SELECT" || t.isContentEditable);
  }

  document.addEventListener("keydown", (e) => {
    if (listeningKey) {
      e.preventDefault();
      e.stopPropagation();
      if (e.code !== "Escape") {
        cfg[listeningKey] = e.code;
        persist();
      }
      listeningKey = null;
      renderTab();
      return;
    }
    if (isTyping(e.target)) return;

    if (e.code === cfg.toggleKey) {
      cfg.enabled = !cfg.enabled;
      persist();
      if (R) R.setEnabled("motion-blur", cfg.enabled, true);
      ensureLoop();
      syncMenu();
      flash(cfg.enabled ? "Motion blur ON" : "Motion blur OFF");
    } else if (e.code === cfg.menuKey) {
      toggleMenu();
    } else if (e.code === "Escape" && isMenuOpen()) {
      toggleMenu(false);
    }
  }, true);

  function init() {
    buildMenu();
    ensureLoop();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();

  window.__shMotionBlur = {
    toggleMenu,
    applyPreset: (name) => {
      if (PRESETS[name]) applyPreset(PRESETS[name]);
    },
    setEnabled: (on) => {
      cfg.enabled = !!on;
      persist();
      ensureLoop();
      syncMenu();
    },
    getConfig: () => Object.assign({}, cfg)
  };

  if (R) {
    R.registerMod({
      id: "motion-blur",
      section: "world",
      name: "Motion Blur",
      description: "Customizable motion blur with frame trails, mouse-driven directional smear, auto performance scaling, and presets (F8 toggle, M menu).",
      defaultEnabled: false,
      defaultBind: "",
      onEnable() {
        cfg.enabled = true;
        persist();
        ensureLoop();
        syncMenu();
      },
      onDisable() {
        cfg.enabled = false;
        persist();
        ensureLoop();
        syncMenu();
      },
      renderCustomPanel(container) {
        const wrap = document.createElement("div");
        wrap.className = "sh-subpanel";
        wrap.innerHTML = `
          <div style="display:flex;flex-wrap:wrap;gap:5px;margin-bottom:8px;" id="sh-mb-presets"></div>
          <div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap;">
            <button type="button" class="sh-btn sh-btn-sm sh-btn-gold" id="sh-mb-open">Open Motion Blur Menu (M)</button>
            <span style="font-size:11px;color:var(--solas-muted);">F8 toggles on/off · Rebind keys inside menu</span>
          </div>
        `;
        container.appendChild(wrap);
        const pBox = wrap.querySelector("#sh-mb-presets");
        Object.keys(PRESETS).filter((n) => n !== "Off").forEach((name) => {
          const btn = document.createElement("button");
          btn.type = "button";
          btn.className = "sh-btn sh-btn-xs";
          btn.textContent = name;
          btn.onclick = () => {
            applyPreset(PRESETS[name]);
            if (window.__shToast) window.__shToast(`Motion Blur preset: ${name}`, { type: "ok" });
          };
          pBox.appendChild(btn);
        });
        wrap.querySelector("#sh-mb-open").onclick = () => {
          if (typeof window.__shCloseGui === "function") window.__shCloseGui();
          toggleMenu(true);
        };
      }
    });
  }
})();
