// 08c-mods-hud-pack.js — Solas PvP HUD, Combat Clarity, Utility & Laptop QoL Mod Pack

(function () {
  "use strict";
  const R = window.ShellHelperRegistry;
  if (!R) return;

  const POS_KEY = "solas-hud-pos-v1";
  let savedPositions = window.__shLSJson ? (window.__shLSJson(POS_KEY, {}) || {}) : {};
  const widgets = new Map(); // id -> { el, defPos }
  let hudEditMode = false;
  let sharedCssEl = null;

  function savePositions() {
    if (window.__shLSWrite) window.__shLSWrite(POS_KEY, JSON.stringify(savedPositions), "solas.hud.pos");
  }

  function isEditable(el) {
    if (!el || el.nodeType !== 1) return false;
    if (el.isContentEditable) return true;
    return /^(INPUT|TEXTAREA|SELECT)$/i.test(el.tagName || "");
  }

  function setScopedStyle(id, css) {
    const p = document.head || document.documentElement;
    if (!p) return;
    let s = document.getElementById(id);
    if (!css) {
      if (s) s.remove();
      return;
    }
    if (!s) {
      s = document.createElement("style");
      s.id = id;
      p.appendChild(s);
    }
    if (s.textContent !== css) s.textContent = css;
  }

  function ensureSharedHudCss() {
    if (sharedCssEl && sharedCssEl.isConnected) return;
    const p = document.head || document.documentElement;
    if (!p) return;
    sharedCssEl = document.createElement("style");
    sharedCssEl.id = "solas-hud-pack-css";
    sharedCssEl.textContent = `
      @keyframes solasHudChroma {
        0% { color: #38bdf8; border-color: rgba(56, 189, 248, 0.55); }
        33% { color: #a78bfa; border-color: rgba(167, 139, 250, 0.55); }
        66% { color: #34d399; border-color: rgba(52, 211, 153, 0.55); }
        100% { color: #38bdf8; border-color: rgba(56, 189, 248, 0.55); }
      }
      .solas-lhud {
        position: fixed;
        z-index: 2147482900;
        pointer-events: auto;
        user-select: none;
        font-family: "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif !important;
        font-size: 12px !important;
        line-height: 1.25 !important;
        text-shadow: none !important;
        color: #f1f5f9;
        background: rgba(10, 14, 22, var(--lhud-bg-op, 0.84));
        border: 1px solid rgba(148, 163, 184, 0.22);
        border-top: 2px solid var(--solas-accent, #38bdf8);
        border-radius: 9px;
        box-shadow: 0 6px 18px rgba(0, 0, 0, 0.42), inset 0 1px 0 rgba(255, 255, 255, 0.06);
        cursor: grab;
        transition: border-color 0.14s ease, box-shadow 0.14s ease;
        contain: layout style;
      }
      .solas-lhud :where(span, b, strong, em, a) {
        font-size: inherit !important;
        line-height: inherit !important;
        text-shadow: none !important;
      }
      .solas-lhud:active { cursor: grabbing; }
      .solas-lhud.chroma {
        animation: solasHudChroma 5s linear infinite;
      }
      @media (prefers-reduced-motion: reduce) {
        .solas-lhud.chroma { animation: none; }
      }
      .solas-lhud.edit-highlight {
        outline: 1.5px dashed var(--solas-accent, #38bdf8);
        outline-offset: 3px;
        box-shadow: 0 0 0 4px rgba(56, 189, 248, 0.14), 0 10px 28px rgba(0, 0, 0, 0.55);
      }
      body.solas-hud-hidden .solas-lhud,
      body.solas-hud-hidden #solas-ammo-bar-wrap,
      body.solas-hud-hidden #solas-multikill-banner {
        display: none !important;
      }
      .solas-lhud-mono {
        font-family: "JetBrains Mono", "Cascadia Code", Consolas, monospace !important;
      }
      .solas-ks-grid {
        display: grid;
        grid-template-columns: repeat(3, 38px);
        gap: 4px;
        padding: 6px;
      }
      .solas-ks-key {
        height: 36px;
        border-radius: 6px;
        background: rgba(15, 23, 42, 0.75);
        border: 1px solid rgba(255, 255, 255, 0.12);
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        font-weight: 800 !important;
        font-size: 12px !important;
        line-height: 1.1 !important;
        color: #e2e8f0;
        transition: background 65ms ease, color 65ms ease, transform 65ms ease, border-color 65ms ease;
      }
      .solas-ks-key small {
        font-size: 8.5px !important;
        font-weight: 600 !important;
        line-height: 1.1 !important;
        opacity: 0.78;
      }
      .solas-ks-key.down {
        background: var(--solas-accent, #38bdf8);
        color: var(--solas-accent-ink, #04131c);
        border-color: rgba(255, 255, 255, 0.5);
        transform: scale(0.95);
        box-shadow: 0 0 14px rgba(56, 189, 248, 0.45);
      }
      .solas-ks-mouse {
        grid-column: span 3;
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 4px;
      }
      .solas-ks-space {
        grid-column: span 3;
        height: 24px;
      }
      .solas-ks-space-bar {
        width: 44px;
        height: 3px;
        border-radius: 99px;
        background: currentColor;
        opacity: 0.85;
      }
      #solas-hud-edit-bar {
        position: fixed;
        top: 14px;
        left: 50%;
        transform: translateX(-50%);
        z-index: 2147483644;
        display: flex;
        align-items: center;
        gap: 10px;
        padding: 8px 14px;
        border-radius: 999px;
        background: rgba(10, 14, 22, 0.94);
        border: 1px solid var(--solas-accent, #38bdf8);
        color: #f8fafc;
        font-family: "Inter", system-ui, sans-serif;
        font-size: 12px;
        font-weight: 600;
        box-shadow: 0 16px 40px rgba(0, 0, 0, 0.65);
        backdrop-filter: blur(16px);
      }
      #solas-hud-edit-bar button {
        height: 24px;
        padding: 0 10px;
        border-radius: 999px;
        border: 1px solid rgba(255, 255, 255, 0.16);
        background: rgba(255, 255, 255, 0.08);
        color: #f8fafc;
        font-size: 11px;
        font-weight: 600;
        cursor: pointer;
      }
      #solas-hud-edit-bar button.primary {
        background: var(--solas-accent, #38bdf8);
        border-color: var(--solas-accent, #38bdf8);
        color: var(--solas-accent-ink, #04131c);
      }
    `;
    p.appendChild(sharedCssEl);
  }

  function applyWidgetPosition(id, el, defPos) {
    const pos = savedPositions[id] || defPos || { x: 18, y: 120 };
    const vw = Number(window.innerWidth) || 1920;
    const vh = Number(window.innerHeight) || 1080;
    const x = Math.max(6, Math.min(vw - 80, Number(pos.x) || 0));
    const y = Math.max(6, Math.min(vh - 40, Number(pos.y) || 0));
    el.style.left = x + "px";
    el.style.top = y + "px";
    el.style.right = "auto";
    el.style.bottom = "auto";
  }

  function mountDraggableWidget(id, defPos, extraClass) {
    if (!document.body) return null;
    ensureSharedHudCss();
    let el = document.getElementById("solas-lhud-" + id);
    if (!el) {
      el = document.createElement("div");
      el.id = "solas-lhud-" + id;
      el.className = "solas-lhud" + (extraClass ? " " + extraClass : "") + (hudEditMode ? " edit-highlight" : "");
      el.setAttribute("data-lhud-id", id);
      applyWidgetPosition(id, el, defPos);

      let dragging = false;
      let ox = 0;
      let oy = 0;
      el.addEventListener("pointerdown", (e) => {
        if (e.button !== undefined && e.button !== 0) return;
        if (e.target && e.target.tagName === "BUTTON") return;
        dragging = true;
        const r = el.getBoundingClientRect ? el.getBoundingClientRect() : { left: 0, top: 0 };
        ox = (e.clientX || 0) - r.left;
        oy = (e.clientY || 0) - r.top;
        try { if (typeof el.setPointerCapture === "function") el.setPointerCapture(e.pointerId); } catch (_) {}
        e.stopPropagation();
      });
      el.addEventListener("pointermove", (e) => {
        if (!dragging) return;
        const vw = Number(window.innerWidth) || 1920;
        const vh = Number(window.innerHeight) || 1080;
        const nx = Math.max(6, Math.min(vw - 60, Math.round((e.clientX || 0) - ox)));
        const ny = Math.max(6, Math.min(vh - 30, Math.round((e.clientY || 0) - oy)));
        el.style.left = nx + "px";
        el.style.top = ny + "px";
        savedPositions[id] = { x: nx, y: ny };
      });
      const finish = (e) => {
        if (!dragging) return;
        dragging = false;
        try { if (typeof el.releasePointerCapture === "function") el.releasePointerCapture(e.pointerId); } catch (_) {}
        savePositions();
      };
      el.addEventListener("pointerup", finish);
      el.addEventListener("pointercancel", finish);
      document.body.appendChild(el);
    }
    widgets.set(id, { el, defPos });
    return el;
  }

  function unmountWidget(id) {
    const rec = widgets.get(id);
    if (rec && rec.el) rec.el.remove();
    const existing = document.getElementById("solas-lhud-" + id);
    if (existing) existing.remove();
    widgets.delete(id);
  }

  function setHudEditMode(on) {
    hudEditMode = !!on;
    widgets.forEach(({ el }) => {
      if (el && el.classList) el.classList.toggle("edit-highlight", hudEditMode);
    });
    let bar = document.getElementById("solas-hud-edit-bar");
    if (hudEditMode && document.body) {
      ensureSharedHudCss();
      if (typeof window.__shCloseGui === "function") window.__shCloseGui();
      if (!bar) {
        bar = document.createElement("div");
        bar.id = "solas-hud-edit-bar";
        bar.innerHTML = `<span>SOLAS HUD EDITOR — Drag any Solas HUD widget to reposition</span><button type="button" id="solas-lhud-reset-all">Reset Positions</button><button type="button" class="primary" id="solas-lhud-done">Done</button>`;
        document.body.appendChild(bar);
        bar.querySelector("#solas-lhud-reset-all").onclick = () => {
          savedPositions = {};
          savePositions();
          widgets.forEach(({ el, defPos }, wid) => applyWidgetPosition(wid, el, defPos));
          if (window.__shToast) window.__shToast("Reset all Solas HUD widget positions.", { type: "ok" });
        };
        bar.querySelector("#solas-lhud-done").onclick = () => {
          setHudEditMode(false);
          if (typeof window.__shToggleGui === "function") window.__shToggleGui();
        };
      }
    } else if (bar) {
      bar.remove();
    }
  }

  window.SolasHudPack = {
    isEditMode: () => hudEditMode,
    setEditMode: setHudEditMode,
    resetPositions() {
      savedPositions = {};
      savePositions();
      widgets.forEach(({ el, defPos }, wid) => applyWidgetPosition(wid, el, defPos));
    },
    getMountedIds: () => Array.from(widgets.keys())
  };

  window.addEventListener("resize", () => {
    widgets.forEach(({ el, defPos }, wid) => applyWidgetPosition(wid, el, defPos));
  });

  // Shared 1-second click timestamps for Keystrokes & CPS Counter
  const lmbClicks = [];
  const rmbClicks = [];
  let peakLmbCps = 0;
  let peakRmbCps = 0;
  let cpsConsumers = 0;

  function pruneClicks(now) {
    const cutoff = now - 1000;
    while (lmbClicks.length && lmbClicks[0] < cutoff) lmbClicks.shift();
    while (rmbClicks.length && rmbClicks[0] < cutoff) rmbClicks.shift();
  }

  function currentCps() {
    const now = performance.now();
    pruneClicks(now);
    const l = lmbClicks.length;
    const r = rmbClicks.length;
    if (l > peakLmbCps) peakLmbCps = l;
    if (r > peakRmbCps) peakRmbCps = r;
    return { l, r, peakL: peakLmbCps, peakR: peakRmbCps };
  }

  document.addEventListener("mousedown", (e) => {
    if (!cpsConsumers) return;
    const now = performance.now();
    if (e.button === 0) lmbClicks.push(now);
    else if (e.button === 2) rmbClicks.push(now);
  }, true);

  // ===========================================================================
  // 1. Keystrokes HUD (hud_stats)
  // ===========================================================================
  let ksEl = null;
  let ksTimer = null;
  const ksDown = new Set();

  function syncKeystrokesVisual() {
    if (!ksEl) return;
    const mod = R.getMod("solas-keystrokes");
    if (!mod) return;
    const v = mod.values || {};
    ksEl.style.setProperty("--lhud-bg-op", String(Number(v.bgOpacity ?? 0.78)));
    ksEl.style.transform = `scale(${Number(v.scale) || 1})`;
    ksEl.style.transformOrigin = "top left";
    if (ksEl.classList) ksEl.classList.toggle("chroma", !!v.chroma);
    const c = currentCps();
    const setK = (id, down) => {
      const k = ksEl.querySelector("#sk-" + id);
      if (k && k.classList) k.classList.toggle("down", !!down);
    };
    setK("w", ksDown.has("KeyW"));
    setK("a", ksDown.has("KeyA"));
    setK("s", ksDown.has("KeyS"));
    setK("d", ksDown.has("KeyD"));
    setK("sp", ksDown.has("Space"));
    setK("lmb", ksDown.has("Mouse0"));
    setK("rmb", ksDown.has("Mouse2"));
    const lLbl = ksEl.querySelector("#sk-lmb-cps");
    const rLbl = ksEl.querySelector("#sk-rmb-cps");
    if (lLbl) lLbl.textContent = v.showCps !== false ? `${c.l} CPS` : "";
    if (rLbl) rLbl.textContent = v.showCps !== false ? `${c.r} CPS` : "";
  }

  function onKsKeyDown(e) {
    if (!ksEl || isEditable(e.target)) return;
    if (e.code === "KeyW" || e.code === "KeyA" || e.code === "KeyS" || e.code === "KeyD" || e.code === "Space") {
      ksDown.add(e.code);
      syncKeystrokesVisual();
    }
  }
  function onKsKeyUp(e) {
    if (!ksEl) return;
    if (ksDown.delete(e.code)) syncKeystrokesVisual();
  }
  function onKsMouseDown(e) {
    if (!ksEl) return;
    if (e.button === 0) ksDown.add("Mouse0");
    if (e.button === 2) ksDown.add("Mouse2");
    syncKeystrokesVisual();
  }
  function onKsMouseUp(e) {
    if (!ksEl) return;
    if (e.button === 0) ksDown.delete("Mouse0");
    if (e.button === 2) ksDown.delete("Mouse2");
    syncKeystrokesVisual();
  }

  R.registerMod({
    id: "solas-keystrokes",
    section: "hud_stats",
    name: "Keystrokes HUD",
    description: "Draggable WASD, LMB/RMB (with live CPS), and Spacebar press display.",
    defaultEnabled: false,
    defaultBind: "",
    settings: [
      { key: "showCps", label: "Show Live CPS on LMB / RMB", type: "bool", def: true },
      { key: "chroma", label: "Chroma Accent Cycle", type: "bool", def: false },
      { key: "scale", label: "Widget Scale", type: "range", min: 0.7, max: 1.5, step: 0.05, def: 1 },
      { key: "bgOpacity", label: "Background Opacity", type: "range", min: 0.2, max: 1, step: 0.05, def: 0.78 }
    ],
    onEnable() {
      cpsConsumers++;
      ksEl = mountDraggableWidget("keystrokes", { x: 18, y: 140 });
      if (!ksEl) return;
      ksEl.innerHTML = `
        <div class="solas-ks-grid">
          <div></div><div class="solas-ks-key" id="sk-w">W</div><div></div>
          <div class="solas-ks-key" id="sk-a">A</div><div class="solas-ks-key" id="sk-s">S</div><div class="solas-ks-key" id="sk-d">D</div>
          <div class="solas-ks-mouse">
            <div class="solas-ks-key" id="sk-lmb"><span>LMB</span><small id="sk-lmb-cps" class="solas-lhud-mono">0 CPS</small></div>
            <div class="solas-ks-key" id="sk-rmb"><span>RMB</span><small id="sk-rmb-cps" class="solas-lhud-mono">0 CPS</small></div>
          </div>
          <div class="solas-ks-key solas-ks-space" id="sk-sp"><span class="solas-ks-space-bar"></span></div>
        </div>
      `;
      document.addEventListener("keydown", onKsKeyDown, true);
      document.addEventListener("keyup", onKsKeyUp, true);
      document.addEventListener("mousedown", onKsMouseDown, true);
      document.addEventListener("mouseup", onKsMouseUp, true);
      syncKeystrokesVisual();
      if (!window.__SH_VERIFY_MODE__ && !ksTimer) ksTimer = setInterval(syncKeystrokesVisual, 120);
    },
    onDisable() {
      cpsConsumers = Math.max(0, cpsConsumers - 1);
      document.removeEventListener("keydown", onKsKeyDown, true);
      document.removeEventListener("keyup", onKsKeyUp, true);
      document.removeEventListener("mousedown", onKsMouseDown, true);
      document.removeEventListener("mouseup", onKsMouseUp, true);
      if (ksTimer) { clearInterval(ksTimer); ksTimer = null; }
      ksDown.clear();
      unmountWidget("keystrokes");
      ksEl = null;
    },
    onSettingChange: syncKeystrokesVisual
  });

  // ===========================================================================
  // 2. CPS Counter HUD (hud_stats)
  // ===========================================================================
  let cpsEl = null;
  let cpsTimer = null;

  function renderCpsHud() {
    if (!cpsEl) return;
    const mod = R.getMod("solas-cps-counter");
    const v = (mod && mod.values) || {};
    const c = currentCps();
    cpsEl.style.setProperty("--lhud-bg-op", String(Number(v.bgOpacity ?? 0.78)));
    if (cpsEl.classList) cpsEl.classList.toggle("chroma", !!v.chroma);
    const peakTxt = v.showPeak !== false ? ` <span style="opacity:0.6;font-size:10px;">(Peak ${c.peakL})</span>` : "";
    cpsEl.innerHTML = `<div class="solas-lhud-mono" style="padding:6px 11px;font-size:12px;font-weight:700;white-space:nowrap;">${c.l} | ${c.r} <span style="color:var(--solas-accent,#38bdf8);">CPS</span>${peakTxt}</div>`;
  }

  R.registerMod({
    id: "solas-cps-counter",
    section: "hud_stats",
    name: "CPS Counter HUD",
    description: "Draggable Left & Right click-per-second counter with session peak tracker.",
    defaultEnabled: false,
    defaultBind: "",
    settings: [
      { key: "showPeak", label: "Show Session Peak CPS", type: "bool", def: true },
      { key: "chroma", label: "Chroma Border & Accent", type: "bool", def: false },
      { key: "bgOpacity", label: "Background Opacity", type: "range", min: 0.2, max: 1, step: 0.05, def: 0.78 }
    ],
    onEnable() {
      cpsConsumers++;
      cpsEl = mountDraggableWidget("cps", { x: 18, y: 292 });
      renderCpsHud();
      if (!window.__SH_VERIFY_MODE__ && !cpsTimer) cpsTimer = setInterval(renderCpsHud, 120);
    },
    onDisable() {
      cpsConsumers = Math.max(0, cpsConsumers - 1);
      if (cpsTimer) { clearInterval(cpsTimer); cpsTimer = null; }
      unmountWidget("cps");
      cpsEl = null;
    },
    onSettingChange: renderCpsHud
  });

  // ===========================================================================
  // 3. Live FPS & Frametime Sparkline Graph (hud_stats)
  // ===========================================================================
  let fgEl = null;
  let fgTimer = null;

  function renderFpsGraph() {
    if (!fgEl) return;
    const mod = R.getMod("solas-fps-graph");
    const v = (mod && mod.values) || {};
    fgEl.style.setProperty("--lhud-bg-op", String(Number(v.bgOpacity ?? 0.8)));
    const fm = window.__shFrameMetrics;
    const st = fm ? fm.getStats() : { fps: 0, onePctLow: 0, avgMs: 0 };
    const wt = window.__shPerfState && window.__shPerfState.workerTelemetry;
    const liveFps = (wt && wt.fps > 0) ? wt.fps : ((window.__shState && window.__shState.liveFps > 0) ? window.__shState.liveFps : st.fps);
    const low1Val = (wt && wt.low1 > 0) ? wt.low1 : st.onePctLow;
    const avgMsVal = (wt && wt.avgMs > 0) ? wt.avgMs : st.avgMs;
    const low1 = low1Val > 0 ? Math.round(low1Val) : "--";
    const msTxt = avgMsVal > 0 ? avgMsVal.toFixed(avgMsVal < 1 ? 2 : 1) + "ms" : "--";
    const head = fgEl.querySelector("#solas-fg-head");
    if (head) {
      head.innerHTML = `<span style="color:var(--solas-accent,#38bdf8);font-weight:800;">${liveFps > 0 ? Math.round(liveFps) : "--"} FPS</span><span style="opacity:0.75;">1% ${low1}</span><span style="opacity:0.75;">${msTxt}</span>`;
    }
    const cvs = fgEl.querySelector("#solas-fg-canvas");
    if (!cvs || typeof cvs.getContext !== "function" || !fm) return;
    const ctx = cvs.getContext("2d");
    if (!ctx) return;
    const W = cvs.width;
    const H = cvs.height;
    ctx.clearRect(0, 0, W, H);
    const n = fm.getCount();
    if (n < 2) return;
    const ring = fm.ring;
    const len = fm.len;
    const start = (fm.getIndex() - n + len) % len;
    const maxMs = 34;
    ctx.beginPath();
    for (let i = 0; i < n; i++) {
      const dt = ring[(start + i) % len];
      const x = (i / Math.max(1, len - 1)) * W;
      const y = H - Math.max(2, Math.min(H - 2, (dt / maxMs) * (H - 4)));
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.strokeStyle = st.avgMs <= 8 ? "#34d399" : st.avgMs <= 16.8 ? "#38bdf8" : "#f59e0b";
    ctx.lineWidth = 1.6;
    ctx.stroke();
  }

  R.registerMod({
    id: "solas-fps-graph",
    section: "hud_stats",
    name: "FPS & Frametime Graph",
    description: "Real-time sparkline showing live FPS, 1% Low FPS, and frametime stability (ms) for tuning laptop uncapping.",
    defaultEnabled: false,
    defaultBind: "",
    settings: [
      { key: "bgOpacity", label: "Background Opacity", type: "range", min: 0.25, max: 1, step: 0.05, def: 0.8 }
    ],
    onEnable() {
      fgEl = mountDraggableWidget("fps-graph", { x: 18, y: 340 });
      if (!fgEl) return;
      fgEl.innerHTML = `
        <div style="padding:7px 9px;width:196px;">
          <div id="solas-fg-head" class="solas-lhud-mono" style="display:flex;justify-content:space-between;gap:6px;font-size:10.5px;margin-bottom:5px;"></div>
          <canvas id="solas-fg-canvas" width="178" height="36" style="display:block;width:178px;height:36px;border-radius:4px;background:rgba(0,0,0,0.35);"></canvas>
        </div>
      `;
      renderFpsGraph();
      if (window.__shPerfState) {
        window.__shPerfState.telemetryDetailed = true;
        window.__shSyncRustWorker && window.__shSyncRustWorker();
      }
      if (!window.__SH_VERIFY_MODE__ && !fgTimer) fgTimer = setInterval(renderFpsGraph, 250);
    },
    onDisable() {
      if (fgTimer) { clearInterval(fgTimer); fgTimer = null; }
      if (window.__shPerfState) {
        window.__shPerfState.telemetryDetailed = !!(window.__shIsGuiOpen && window.__shIsGuiOpen());
        window.__shSyncRustWorker && window.__shSyncRustWorker();
      }
      unmountWidget("fps-graph");
      fgEl = null;
    },
    onSettingChange: renderFpsGraph
  });

  // ===========================================================================
  // 4. Multi-Kill Banner & Life Counter (hud_stats)
  // ===========================================================================
  let mkEl = null;
  let mkBanner = null;
  let mkOffKill = null;
  let mkLifeKills = 0;
  let mkRapidCount = 0;
  let mkLastKillAt = 0;
  let mkMatchKills = 0;
  let mkStartedAt = Date.now();
  let mkHideTimer = null;

  const MK_TIERS = ["", "", "DOUBLE KILL", "TRIPLE KILL", "QUADRA KILL", "UNSTOPPABLE", "GODLIKE"];

  function updateMkPill() {
    if (!mkEl) return;
    const mins = Math.max(0.25, (Date.now() - mkStartedAt) / 60000);
    const kpm = (mkMatchKills / mins).toFixed(1);
    mkEl.innerHTML = `<div class="solas-lhud-mono" style="padding:6px 11px;font-size:11.5px;font-weight:700;display:flex;gap:10px;white-space:nowrap;"><span>LIFE <b style="color:var(--solas-accent,#38bdf8);">${mkLifeKills}</b></span><span style="opacity:0.75;">KPM <b>${kpm}</b></span></div>`;
  }

  function flashMkBanner(label) {
    if (!document.body) return;
    if (!mkBanner || !mkBanner.isConnected) {
      mkBanner = document.createElement("div");
      mkBanner.id = "solas-multikill-banner";
      mkBanner.style.cssText = "position:fixed;top:14%;left:50%;transform:translateX(-50%);z-index:2147483100;pointer-events:none;padding:7px 20px;border-radius:999px;background:rgba(10,14,22,0.88);border:1px solid var(--solas-accent,#38bdf8);color:#f8fafc;font-family:'Inter',system-ui,sans-serif;font-size:15px;font-weight:900;letter-spacing:0.16em;box-shadow:0 12px 34px rgba(0,0,0,0.55),0 0 22px rgba(56,189,248,0.28);opacity:0;transition:opacity 0.16s ease,transform 0.16s ease;";
      document.body.appendChild(mkBanner);
    }
    mkBanner.textContent = label;
    mkBanner.style.opacity = "1";
    mkBanner.style.transform = "translateX(-50%) scale(1)";
    if (mkHideTimer) clearTimeout(mkHideTimer);
    mkHideTimer = setTimeout(() => {
      if (mkBanner) {
        mkBanner.style.opacity = "0";
        mkBanner.style.transform = "translateX(-50%) scale(0.95)";
      }
    }, 1800);
  }

  R.registerMod({
    id: "solas-multikill-feed",
    section: "hud_stats",
    name: "Multi-Kill & Life Counter",
    description: "Displays rapid multi-kill callout banners (Double to Godlike) plus a draggable Current Life Kills & KPM pill.",
    defaultEnabled: false,
    defaultBind: "",
    settings: [
      { key: "windowSec", label: "Multi-Kill Chain Window (sec)", type: "range", min: 3, max: 10, step: 1, def: 5 },
      { key: "showBanner", label: "Show Top Multi-Kill Banner", type: "bool", def: true }
    ],
    onEnable() {
      mkStartedAt = Date.now();
      mkEl = mountDraggableWidget("multikill", { x: 18, y: 416 });
      updateMkPill();
      if (!mkOffKill && typeof window.__shOnKillEvent === "function") {
        mkOffKill = window.__shOnKillEvent((killer, victim) => {
          const mod = R.getMod("solas-multikill-feed");
          if (!mod || !mod.enabled) return;
          if (victim && victim.isMe) {
            mkLifeKills = 0;
            mkRapidCount = 0;
            updateMkPill();
            return;
          }
          if (killer && killer.isMe && (!victim || !victim.isMe)) {
            const now = Date.now();
            const winMs = (Number(mod.values.windowSec) || 5) * 1000;
            mkLifeKills++;
            mkMatchKills++;
            mkRapidCount = (now - mkLastKillAt <= winMs) ? (mkRapidCount + 1) : 1;
            mkLastKillAt = now;
            updateMkPill();
            if (mod.values.showBanner !== false && mkRapidCount >= 2) {
              flashMkBanner(MK_TIERS[Math.min(MK_TIERS.length - 1, mkRapidCount)] || `${mkRapidCount}x MULTI-KILL`);
            }
          }
        });
      }
    },
    onDisable() {
      if (mkOffKill) { mkOffKill(); mkOffKill = null; }
      if (mkHideTimer) { clearTimeout(mkHideTimer); mkHideTimer = null; }
      if (mkBanner) { mkBanner.remove(); mkBanner = null; }
      unmountWidget("multikill");
      mkEl = null;
    }
  });

  // ===========================================================================
  // 5. Real-Time Clock & Session Timer HUD (hud_stats)
  // ===========================================================================
  let clkEl = null;
  let clkTimer = null;
  const clkBootAt = Date.now();

  function renderClockHud() {
    if (!clkEl) return;
    const mod = R.getMod("solas-clock-hud");
    const v = (mod && mod.values) || {};
    const d = new Date();
    let h = d.getHours();
    let suffix = "";
    if (!v.use24h) {
      suffix = h >= 12 ? " PM" : " AM";
      h = h % 12 || 12;
    }
    const pad = (n) => String(n).padStart(2, "0");
    const timeStr = `${v.use24h ? pad(h) : h}:${pad(d.getMinutes())}${v.showSeconds ? ":" + pad(d.getSeconds()) : ""}${suffix}`;
    let sessHtml = "";
    if (v.showSession !== false) {
      const s = Math.floor((Date.now() - clkBootAt) / 1000);
      const sm = Math.floor(s / 60);
      sessHtml = `<span style="opacity:0.65;margin-left:8px;">${Math.floor(sm / 60) > 0 ? Math.floor(sm / 60) + "h " : ""}${sm % 60}m</span>`;
    }
    clkEl.style.setProperty("--lhud-bg-op", String(Number(v.bgOpacity ?? 0.78)));
    clkEl.innerHTML = `<div class="solas-lhud-mono" style="padding:6px 11px;font-size:11.5px;font-weight:700;white-space:nowrap;">${timeStr}${sessHtml}</div>`;
  }

  R.registerMod({
    id: "solas-clock-hud",
    section: "hud_stats",
    name: "Clock & Session Timer",
    description: "Draggable real-time clock with optional seconds and play-session elapsed timer.",
    defaultEnabled: false,
    defaultBind: "",
    settings: [
      { key: "use24h", label: "24-Hour Format", type: "bool", def: false },
      { key: "showSeconds", label: "Show Seconds", type: "bool", def: false },
      { key: "showSession", label: "Show Session Elapsed Time", type: "bool", def: true },
      { key: "bgOpacity", label: "Background Opacity", type: "range", min: 0.2, max: 1, step: 0.05, def: 0.78 }
    ],
    onEnable() {
      clkEl = mountDraggableWidget("clock", { x: 18, y: 460 });
      renderClockHud();
      if (!window.__SH_VERIFY_MODE__ && !clkTimer) clkTimer = setInterval(renderClockHud, 1000);
    },
    onDisable() {
      if (clkTimer) { clearInterval(clkTimer); clkTimer = null; }
      unmountWidget("clock");
      clkEl = null;
    },
    onSettingChange: renderClockHud
  });

  // ===========================================================================
  // 6. Memory, Refresh & Battery Status HUD (hud_stats)
  // ===========================================================================
  let memEl = null;
  let memTimer = null;

  function renderMemHud() {
    if (!memEl) return;
    const S = window.__shPerfState || {};
    const pm = typeof performance !== "undefined" && performance.memory;
    const usedMb = pm ? Math.round(pm.usedJSHeapSize / (1024 * 1024)) : 0;
    const limMb = Number(S.maxRamMb) || 2048;
    const pct = usedMb > 0 ? Math.min(100, Math.round((usedMb / limMb) * 100)) : 0;
    const hz = window.__shEffectiveMonitorHz ? window.__shEffectiveMonitorHz() : 0;
    const pwr = S.isLaptop
      ? (S.onBattery ? `BAT ${S.batteryPct <= 100 ? S.batteryPct + "%" : ""}` : `AC ${S.batteryPct <= 100 ? S.batteryPct + "%" : ""}`)
      : "AC";
    memEl.innerHTML = `<div class="solas-lhud-mono" style="padding:6px 11px;font-size:11px;font-weight:700;display:flex;gap:9px;white-space:nowrap;"><span>MEM <b style="color:var(--solas-accent,#38bdf8);">${usedMb > 0 ? usedMb + "MB (" + pct + "%)" : "OK"}</b></span><span style="opacity:0.75;">${hz >= 30 ? hz + "Hz" : "VSync"}</span><span style="opacity:0.75;">${pwr.trim()}</span></div>`;
  }

  R.registerMod({
    id: "solas-memory-hud",
    section: "hud_stats",
    name: "Memory & Battery HUD",
    description: "Compact memory usage pill paired with display Hz and laptop AC/Battery power state.",
    defaultEnabled: false,
    defaultBind: "",
    onEnable() {
      memEl = mountDraggableWidget("memory", { x: 18, y: 504 });
      renderMemHud();
      if (!window.__SH_VERIFY_MODE__ && !memTimer) memTimer = setInterval(renderMemHud, 2000);
    },
    onDisable() {
      if (memTimer) { clearInterval(memTimer); memTimer = null; }
      unmountWidget("memory");
      memEl = null;
    }
  });

  // ===========================================================================
  // 7. Server, Map & Lobby Pill HUD (hud_stats)
  // ===========================================================================
  let srvEl = null;
  let srvTimer = null;

  function currentLobbyCode() {
    try {
      return String((window.vueData && window.vueData.game && window.vueData.game.shareLinkPopup && window.vueData.game.shareLinkPopup.code) || "").trim();
    } catch (_) {
      return "";
    }
  }

  function renderServerHud() {
    if (!srvEl) return;
    const st = window.__shState || {};
    const map = st.mapName || "Lobby";
    const players = Array.isArray(st.players) ? st.players.filter(Boolean).length : 0;
    const host = (typeof location !== "undefined" && location.hostname) ? location.hostname.replace(/^www\./, "") : "shellshock.io";
    const code = currentLobbyCode();
    srvEl.innerHTML = `
      <div class="solas-lhud-mono" style="padding:6px 11px;font-size:11px;font-weight:700;display:flex;align-items:center;gap:8px;white-space:nowrap;">
        <span style="color:var(--solas-accent,#38bdf8);">${map}</span>
        <span style="opacity:0.7;">${host}</span>
        ${players > 0 ? `<span style="opacity:0.85;">${players}P</span>` : ""}
        ${code ? `<button type="button" id="solas-srv-copy" style="padding:1px 6px;border-radius:4px;border:1px solid rgba(255,255,255,0.2);background:rgba(255,255,255,0.08);color:#fff;font-size:10px;cursor:pointer;">Copy Code</button>` : ""}
      </div>
    `;
    const btn = srvEl.querySelector("#solas-srv-copy");
    if (btn) {
      btn.onclick = () => {
        if (window.__shCopyText) window.__shCopyText(code);
        if (window.__shToast) window.__shToast("Copied lobby code: " + code, { type: "ok" });
      };
    }
  }

  R.registerMod({
    id: "solas-server-hud",
    section: "hud_stats",
    name: "Server, Map & Lobby Pill",
    description: "Server Address widget showing active Map, Mirror, Player Count, and 1-click Copy Lobby Code.",
    defaultEnabled: false,
    defaultBind: "",
    onEnable() {
      srvEl = mountDraggableWidget("server", { x: 18, y: 548 });
      renderServerHud();
      if (!window.__SH_VERIFY_MODE__ && !srvTimer) srvTimer = setInterval(renderServerHud, 1500);
    },
    onDisable() {
      if (srvTimer) { clearInterval(srvTimer); srvTimer = null; }
      unmountWidget("server");
      srvEl = null;
    }
  });

  // ===========================================================================
  // 8. Crosshair Ammo & Reload Progress Bar (hud_stats)
  // ===========================================================================
  let ammoWrap = null;
  let ammoTimer = null;
  let ammoOffWep = null;
  let ammoMaxSeen = 30;

  function renderAmmoBar() {
    if (!ammoWrap) return;
    const mod = R.getMod("solas-ammo-bar");
    const v = (mod && mod.values) || {};
    const ammoEl = document.getElementById("ammo");
    const inMatch = !!(document.pointerLockElement || (window.__shState && window.__shState.inPlay));
    if (!ammoEl || !inMatch) {
      ammoWrap.style.display = "none";
      return;
    }
    const raw = String(ammoEl.textContent || "").trim();
    const m = /(\d+)\s*\/\s*(\d+)/.exec(raw) || /(\d+)/.exec(raw);
    if (!m) {
      ammoWrap.style.display = "none";
      return;
    }
    const cur = parseInt(m[1], 10);
    if (cur > ammoMaxSeen) ammoMaxSeen = cur;
    const cap = Math.max(1, cur > 0 ? ammoMaxSeen : ammoMaxSeen);
    const pct = Math.max(0, Math.min(100, (cur / cap) * 100));
    ammoWrap.style.display = "block";
    ammoWrap.style.top = `calc(50% + ${Number(v.offsetY) || 34}px)`;
    ammoWrap.style.width = `${Number(v.widthPx) || 74}px`;
    const fill = ammoWrap.querySelector("#solas-ammo-fill");
    if (fill) {
      fill.style.width = pct.toFixed(1) + "%";
      fill.style.background = cur === 0 ? "#ef4444" : pct <= 30 ? "#f59e0b" : "var(--solas-accent, #38bdf8)";
    }
  }

  R.registerMod({
    id: "solas-ammo-bar",
    section: "hud_stats",
    name: "Crosshair Ammo Bar",
    description: "Sleek centered ammo progress bar beneath your crosshair that turns amber on low magazine and crimson when empty.",
    defaultEnabled: false,
    defaultBind: "",
    settings: [
      { key: "widthPx", label: "Bar Width (px)", type: "range", min: 44, max: 140, step: 4, def: 74 },
      { key: "offsetY", label: "Vertical Offset Below Center (px)", type: "range", min: 18, max: 90, step: 2, def: 34 }
    ],
    onEnable() {
      if (!document.body) return;
      ammoMaxSeen = 30;
      ammoWrap = document.getElementById("solas-ammo-bar-wrap");
      if (!ammoWrap) {
        ammoWrap = document.createElement("div");
        ammoWrap.id = "solas-ammo-bar-wrap";
        ammoWrap.style.cssText = "position:fixed;left:50%;transform:translateX(-50%);z-index:2147482850;height:4px;border-radius:99px;background:rgba(10,14,22,0.72);border:1px solid rgba(255,255,255,0.18);overflow:hidden;pointer-events:none;display:none;";
        ammoWrap.innerHTML = `<div id="solas-ammo-fill" style="height:100%;width:100%;border-radius:99px;transition:width 80ms linear,background 120ms ease;"></div>`;
        document.body.appendChild(ammoWrap);
      }
      if (!ammoOffWep && typeof window.__shOnWeaponChange === "function") {
        ammoOffWep = window.__shOnWeaponChange(() => { ammoMaxSeen = 1; });
      }
      renderAmmoBar();
      if (!window.__SH_VERIFY_MODE__ && !ammoTimer) ammoTimer = setInterval(renderAmmoBar, 80);
    },
    onDisable() {
      if (ammoOffWep) { ammoOffWep(); ammoOffWep = null; }
      if (ammoTimer) { clearInterval(ammoTimer); ammoTimer = null; }
      if (ammoWrap) { ammoWrap.remove(); ammoWrap = null; }
    },
    onSettingChange: renderAmmoBar
  });

  // ===========================================================================
  // 9. Custom Hit & Kill Marker (combat)
  // ===========================================================================
  let hmEl = null;
  let hmOffKill = null;
  let hmHideTimer = null;

  function flashHitMarker(isKill) {
    const mod = R.getMod("solas-hitmarker");
    if (!mod || !mod.enabled || !document.body) return;
    const v = mod.values || {};
    const sz = Number(v.size) || 22;
    const th = Number(v.thickness) || 2.4;
    const col = isKill ? (v.killColor || "#f43f5e") : (v.hitColor || "#38bdf8");
    if (!hmEl || !hmEl.isConnected) {
      hmEl = document.createElement("div");
      hmEl.id = "solas-hitmarker";
      hmEl.style.cssText = "position:fixed;left:50%;top:50%;transform:translate(-50%,-50%);z-index:2147483050;pointer-events:none;opacity:0;transition:opacity 90ms ease,transform 90ms ease;";
      document.body.appendChild(hmEl);
    }
    const g = 4;
    const c = sz / 2;
    hmEl.innerHTML = `<svg width="${sz}" height="${sz}" viewBox="0 0 ${sz} ${sz}" fill="none" aria-hidden="true"><line x1="2" y1="2" x2="${c - g}" y2="${c - g}" stroke="${col}" stroke-width="${th}" stroke-linecap="round"/><line x1="${sz - 2}" y1="2" x2="${c + g}" y2="${c - g}" stroke="${col}" stroke-width="${th}" stroke-linecap="round"/><line x1="2" y1="${sz - 2}" x2="${c - g}" y2="${c + g}" stroke="${col}" stroke-width="${th}" stroke-linecap="round"/><line x1="${sz - 2}" y1="${sz - 2}" x2="${c + g}" y2="${c + g}" stroke="${col}" stroke-width="${th}" stroke-linecap="round"/></svg>`;
    hmEl.style.opacity = "1";
    hmEl.style.transform = `translate(-50%,-50%) scale(${isKill ? 1.18 : 1})`;
    if (hmHideTimer) clearTimeout(hmHideTimer);
    hmHideTimer = setTimeout(() => {
      if (hmEl) {
        hmEl.style.opacity = "0";
        hmEl.style.transform = "translate(-50%,-50%) scale(0.88)";
      }
    }, Number(v.durationMs) || 180);
  }

  R.registerMod({
    id: "solas-hitmarker",
    section: "combat",
    name: "Custom Kill & Hit Marker",
    description: "Crisp center-screen SVG X marker flashing on eliminations with customizable color, size, thickness, and duration.",
    defaultEnabled: false,
    defaultBind: "",
    settings: [
      { key: "killColor", label: "Kill Marker Color", type: "color", def: "#f43f5e" },
      { key: "hitColor", label: "Accent Color", type: "color", def: "#38bdf8" },
      { key: "size", label: "Marker Size (px)", type: "range", min: 14, max: 42, step: 2, def: 24 },
      { key: "thickness", label: "Line Thickness", type: "range", min: 1.5, max: 4.5, step: 0.5, def: 2.5 },
      { key: "durationMs", label: "Flash Duration (ms)", type: "range", min: 80, max: 450, step: 20, def: 180 }
    ],
    onEnable() {
      if (!hmOffKill && typeof window.__shOnKillEvent === "function") {
        hmOffKill = window.__shOnKillEvent((killer, victim) => {
          if (killer && killer.isMe && (!victim || !victim.isMe)) flashHitMarker(true);
        });
      }
    },
    onDisable() {
      if (hmOffKill) { hmOffKill(); hmOffKill = null; }
      if (hmHideTimer) { clearTimeout(hmHideTimer); hmHideTimer = null; }
      if (hmEl) { hmEl.remove(); hmEl = null; }
    },
    renderCustomPanel(container) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "sh-btn sh-btn-sm";
      btn.textContent = "Preview Kill Marker";
      btn.onclick = () => flashHitMarker(true);
      container.appendChild(btn);
    }
  });

  // ===========================================================================
  // 10. Toggle ADS / Auto-Run (combat comfort mod)
  // ===========================================================================
  let tsEl = null;
  let tsAutoRun = false;

  function releaseAutoRun() {
    if (!tsAutoRun) return;
    tsAutoRun = false;
    try {
      window.dispatchEvent(new KeyboardEvent("keyup", { key: "w", code: "KeyW", bubbles: true }));
    } catch (_) {}
    renderToggleSprintHud();
  }

  function renderToggleSprintHud() {
    if (!tsEl) return;
    const mod = R.getMod("solas-toggle-sprint");
    const v = (mod && mod.values) || {};
    const status = tsAutoRun ? "Auto-Run: ON" : "Auto-Run: Standby";
    const keyLbl = R.formatKeyCode(v.runKey || "KeyR");
    tsEl.innerHTML = `<div class="solas-lhud-mono" style="padding:5px 10px;font-size:11px;font-weight:700;white-space:nowrap;">[<span style="color:${tsAutoRun ? "#34d399" : "var(--solas-accent,#38bdf8)"};">${status}</span> · ${keyLbl}]</div>`;
  }

  function onTsKeyDown(e) {
    const mod = R.getMod("solas-toggle-sprint");
    if (!mod || !mod.enabled) return;
    if (e.repeat || isEditable(e.target) || (window.__shIsGuiOpen && window.__shIsGuiOpen())) return;
    if (e.code === "Escape" || e.code === "KeyS") {
      releaseAutoRun();
      return;
    }
    const trigger = (mod.values && mod.values.runKey) || "KeyR";
    if (e.code === trigger && document.pointerLockElement) {
      tsAutoRun = !tsAutoRun;
      try {
        window.dispatchEvent(new KeyboardEvent(tsAutoRun ? "keydown" : "keyup", { key: "w", code: "KeyW", bubbles: true }));
      } catch (_) {}
      renderToggleSprintHud();
    }
  }

  R.registerMod({
    id: "solas-toggle-sprint",
    section: "combat",
    name: "Toggle Auto-Run",
    description: "Comfort movement mod: press a hotkey once to hold forward movement (W); auto-releases on S, Esc, or menu.",
    defaultEnabled: false,
    defaultBind: "",
    settings: [
      { key: "runKey", label: "Auto-Run Toggle Key", type: "select", def: "KeyC", options: [
        { v: "KeyC", l: "C" }, { v: "KeyV", l: "V" }, { v: "KeyX", l: "X" }, { v: "CapsLock", l: "CapsLock" }, { v: "KeyN", l: "N" }
      ] }
    ],
    onEnable() {
      tsEl = mountDraggableWidget("togglesprint", { x: 18, y: 592 });
      document.addEventListener("keydown", onTsKeyDown, false);
      document.addEventListener("pointerlockchange", releaseAutoRun);
      renderToggleSprintHud();
    },
    onDisable() {
      releaseAutoRun();
      document.removeEventListener("keydown", onTsKeyDown, false);
      document.removeEventListener("pointerlockchange", releaseAutoRun);
      unmountWidget("togglesprint");
      tsEl = null;
    },
    onSettingChange: renderToggleSprintHud
  });

  // ===========================================================================
  // 11. Low-HP Edge Vignette & Audio Cue (combat)
  // ===========================================================================
  let lowHpEl = null;
  let lowHpTimer = null;
  let lastBeepAt = 0;

  function playLowHpPulse() {
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      const ctx = window.__shLowHpCtx || (window.__shLowHpCtx = new AC());
      if (ctx.state === "suspended") return;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(110, now);
      osc.frequency.exponentialRampToValueAtTime(62, now + 0.14);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(0.11, now + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.16);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.17);
    } catch (_) {}
  }

  function tickLowHp() {
    if (!lowHpEl) return;
    const mod = R.getMod("solas-low-hp-alert");
    if (!mod || !mod.enabled) return;
    const v = mod.values || {};
    const hpNode = document.getElementById("healthHp");
    const inPlay = !!(document.pointerLockElement || (window.__shState && window.__shState.inPlay));
    const hp = hpNode ? Number(hpNode.textContent) : 100;
    const thresh = Number(v.threshold) || 35;
    if (!inPlay || !Number.isFinite(hp) || hp <= 0 || hp > thresh) {
      lowHpEl.style.opacity = "0";
      return;
    }
    const severity = Math.max(0.2, Math.min(1, (thresh - hp + 8) / thresh));
    lowHpEl.style.opacity = String((severity * (Number(v.intensity) || 0.7)).toFixed(2));
    if (v.audioCue && Date.now() - lastBeepAt > 1200) {
      lastBeepAt = Date.now();
      playLowHpPulse();
    }
  }

  R.registerMod({
    id: "solas-low-hp-alert",
    section: "combat",
    name: "Low-HP Screen Vignette",
    description: "Subtle crimson peripheral edge glow and optional gentle pulse cue when your egg drops below your HP threshold.",
    defaultEnabled: false,
    defaultBind: "",
    settings: [
      { key: "threshold", label: "Trigger Below HP", type: "range", min: 15, max: 60, step: 5, def: 35 },
      { key: "intensity", label: "Vignette Intensity", type: "range", min: 0.2, max: 1, step: 0.05, def: 0.65 },
      { key: "audioCue", label: "Low-HP Heartbeat Cue", type: "bool", def: false }
    ],
    onEnable() {
      if (!document.body) return;
      lowHpEl = document.getElementById("solas-low-hp-vignette");
      if (!lowHpEl) {
        lowHpEl = document.createElement("div");
        lowHpEl.id = "solas-low-hp-vignette";
        lowHpEl.style.cssText = "position:fixed;inset:0;z-index:2147482800;pointer-events:none;opacity:0;transition:opacity 180ms ease;box-shadow:inset 0 0 110px 24px rgba(239,68,68,0.72);";
        document.body.appendChild(lowHpEl);
      }
      tickLowHp();
      if (!window.__SH_VERIFY_MODE__ && !lowHpTimer) lowHpTimer = setInterval(tickLowHp, 180);
    },
    onDisable() {
      if (lowHpTimer) { clearInterval(lowHpTimer); lowHpTimer = null; }
      if (lowHpEl) { lowHpEl.remove(); lowHpEl = null; }
    },
    onSettingChange: tickLowHp
  });

  // ===========================================================================
  // 12. Sensitivity & DPI Converter (combat)
  // ===========================================================================
  const SENS_YAW = {
    valorant: 0.07,
    cs2: 0.022,
    apex: 0.022,
    overwatch: 0.0066,
    fortnite: 0.005555
  };

  function calcSensConversion(game, sens, dpi) {
    const yaw = SENS_YAW[game] || 0.07;
    const s = Math.max(0.001, Number(sens) || 0.4);
    const d = Math.max(100, Number(dpi) || 800);
    const degPerCount = s * yaw;
    const counts360 = 360 / degPerCount;
    const in360 = counts360 / d;
    const cm360 = in360 * 2.54;
    // Shell Shockers calibrated mapping (~0.022 baseline multiplier scaled to 0.05..1.0 game slider)
    const ssSens = Math.max(0.05, Math.min(1.0, +(14.5 / cm360).toFixed(3)));
    return { cm360: +cm360.toFixed(1), in360: +in360.toFixed(1), edpi: Math.round(s * d), ssSens };
  }

  function refreshSensPanel(mod) {
    const v = (mod && mod.values) || {};
    const res = calcSensConversion(v.sourceGame || "valorant", v.sourceSens, v.dpi);
    const set = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = String(val); };
    set("solas-sens-cm", res.cm360);
    set("solas-sens-in", res.in360);
    set("solas-sens-edpi", res.edpi);
    set("solas-sens-ss", res.ssSens);
    const btn = document.getElementById("solas-apply-sens");
    if (btn) btn.textContent = `Apply ${res.ssSens} to Game Settings`;
    return res;
  }

  R.registerMod({
    id: "solas-sens-calc",
    section: "combat",
    name: "Sensitivity & DPI Converter",
    description: "Convert your Valorant, CS2, Apex, Overwatch, or Fortnite mouse sensitivity into cm/360 and apply it to Shell Shockers.",
    defaultEnabled: false,
    defaultBind: "",
    showInArray: false,
    settings: [
      { key: "sourceGame", label: "Source Game", type: "select", def: "valorant", options: [
        { v: "valorant", l: "Valorant" },
        { v: "cs2", l: "CS2 / Source" },
        { v: "apex", l: "Apex Legends" },
        { v: "overwatch", l: "Overwatch 2" },
        { v: "fortnite", l: "Fortnite (%)" }
      ] },
      { key: "sourceSens", label: "Source Sensitivity", type: "text", def: "0.35" },
      { key: "dpi", label: "Mouse DPI", type: "range", min: 200, max: 3200, step: 50, def: 800 }
    ],
    onSettingChange(_k, _v, _vals, mod) {
      refreshSensPanel(mod);
    },
    renderCustomPanel(container, mod) {
      const box = document.createElement("div");
      box.className = "sh-subpanel";
      const v = mod.values || {};
      const res = calcSensConversion(v.sourceGame || "valorant", v.sourceSens, v.dpi);
      box.innerHTML = `
        <div class="solas-lhud-mono" style="display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin-bottom:8px;text-align:center;">
          <div style="padding:6px;border-radius:6px;background:rgba(255,255,255,0.04);"><div style="font-size:9.5px;color:var(--solas-muted);">cm / 360</div><strong id="solas-sens-cm" style="color:var(--solas-accent);">${res.cm360}</strong></div>
          <div style="padding:6px;border-radius:6px;background:rgba(255,255,255,0.04);"><div style="font-size:9.5px;color:var(--solas-muted);">in / 360</div><strong id="solas-sens-in">${res.in360}</strong></div>
          <div style="padding:6px;border-radius:6px;background:rgba(255,255,255,0.04);"><div style="font-size:9.5px;color:var(--solas-muted);">eDPI</div><strong id="solas-sens-edpi">${res.edpi}</strong></div>
          <div style="padding:6px;border-radius:6px;background:rgba(255,255,255,0.04);"><div style="font-size:9.5px;color:var(--solas-muted);">Shell Sens</div><strong id="solas-sens-ss" style="color:#34d399;">${res.ssSens}</strong></div>
        </div>
        <button type="button" class="sh-btn sh-btn-sm sh-btn-gold" id="solas-apply-sens">Apply ${res.ssSens} to Game Settings</button>
      `;
      container.appendChild(box);
      box.querySelector("#solas-apply-sens").onclick = () => {
        const live = refreshSensPanel(mod);
        try {
          if (window.vueData && window.vueData.settings) {
            window.vueData.settings.mouseSpeed = live.ssSens;
          }
          if (window.extern && typeof window.extern.setMouseSpeed === "function") {
            window.extern.setMouseSpeed(live.ssSens);
          }
          if (window.__shToast) window.__shToast(`Applied Shell Shockers sensitivity: ${live.ssSens} (${live.cm360} cm/360)`, { type: "ok" });
        } catch (_) {}
      };
    }
  });

  // ===========================================================================
  // 13. Fullbright & Map Clarity (world)
  // ===========================================================================
  function applyFullbright() {
    const mod = R.getMod("solas-fullbright");
    if (!mod || !mod.enabled) {
      setScopedStyle("solas-fullbright-css", "");
      return;
    }
    const v = mod.values || {};
    const b = Number(v.brightness) || 1.18;
    const c = Number(v.contrast) || 1.06;
    const s = Number(v.saturate) || 1.12;
    const warm = Number(v.warmth) || 0;
    const filter = `brightness(${b}) contrast(${c}) saturate(${s})` + (warm > 0 ? ` sepia(${(warm / 100).toFixed(2)})` : "");
    setScopedStyle("solas-fullbright-css", `#rustCanvas, #canvas { filter: ${filter} !important; }`);
  }

  R.registerMod({
    id: "solas-fullbright",
    section: "world",
    name: "Fullbright & Map Clarity",
    description: "Lifts dark corners and boosts map color clarity with zero FPS penalty.",
    defaultEnabled: false,
    defaultBind: "",
    settings: [
      { key: "brightness", label: "Brightness", type: "range", min: 0.85, max: 1.55, step: 0.02, def: 1.18 },
      { key: "contrast", label: "Contrast", type: "range", min: 0.85, max: 1.4, step: 0.02, def: 1.06 },
      { key: "saturate", label: "Color Vibrance", type: "range", min: 0.6, max: 1.8, step: 0.04, def: 1.12 },
      { key: "warmth", label: "Eye-Care Warm Tint (%)", type: "range", min: 0, max: 35, step: 1, def: 0 }
    ],
    onEnable: applyFullbright,
    onDisable: () => setScopedStyle("solas-fullbright-css", ""),
    onSettingChange: applyFullbright,
    renderCustomPanel(container, mod) {
      const presets = [
        ["Solas Clear", { brightness: 1.22, contrast: 1.06, saturate: 1.12, warmth: 0 }],
        ["Competitive Vibrance", { brightness: 1.12, contrast: 1.12, saturate: 1.42, warmth: 0 }],
        ["High Contrast", { brightness: 1.16, contrast: 1.24, saturate: 1.16, warmth: 0 }],
        ["Eye-Care Warm", { brightness: 1.04, contrast: 1.02, saturate: 1.0, warmth: 18 }]
      ];
      const row = document.createElement("div");
      row.style.cssText = "display:flex;flex-wrap:wrap;gap:6px;";
      presets.forEach(([lbl, cfg]) => {
        const b = document.createElement("button");
        b.type = "button";
        b.className = "sh-btn sh-btn-xs";
        b.textContent = lbl;
        b.onclick = () => {
          Object.keys(cfg).forEach((k) => R.setValue(mod.id, k, cfg[k]));
          applyFullbright();
        };
        row.appendChild(b);
      });
      container.appendChild(row);
    }
  });

  // ===========================================================================
  // 14. Auto-GG & Quick Chat Macros (automation)
  // ===========================================================================
  let lastMacroSentAt = 0;

  function sendQuickChatMessage(text) {
    const clean = String(text || "").trim().slice(0, 80);
    if (!clean) return false;
    const now = Date.now();
    if (now - lastMacroSentAt < 2000) return false;
    try {
      if (window.extern && typeof window.extern.startChat === "function") window.extern.startChat();
      const inp = document.getElementById("chatIn") || document.getElementById("chatInput");
      if (!inp) return false;
      inp.value = clean;
      inp.dispatchEvent(new Event("input", { bubbles: true }));
      inp.dispatchEvent(new KeyboardEvent("keydown", { key: "Enter", code: "Enter", keyCode: 13, which: 13, bubbles: true }));
      lastMacroSentAt = now;
      if (window.__shToast) window.__shToast(`Sent chat: "${clean}"`, { ms: 1500 });
      return true;
    } catch (_) {
      return false;
    }
  }

  function onMacroKeyDown(e) {
    const mod = R.getMod("solas-auto-gg");
    if (!mod || !mod.enabled || e.repeat || isEditable(e.target) || (window.__shIsGuiOpen && window.__shIsGuiOpen())) return;
    const v = mod.values || {};
    if (e.code === "Numpad1" || (e.altKey && e.code === "Digit1")) { e.preventDefault(); sendQuickChatMessage(v.macro1 || "GG!"); }
    else if (e.code === "Numpad2" || (e.altKey && e.code === "Digit2")) { e.preventDefault(); sendQuickChatMessage(v.macro2 || "glhf!"); }
    else if (e.code === "Numpad3" || (e.altKey && e.code === "Digit3")) { e.preventDefault(); sendQuickChatMessage(v.macro3 || "Nice shot!"); }
    else if (e.code === "Numpad4" || (e.altKey && e.code === "Digit4")) { e.preventDefault(); sendQuickChatMessage(v.macro4 || "Wait for me!"); }
  }

  R.registerMod({
    id: "solas-auto-gg",
    section: "automation",
    name: "Auto-GG & Quick Chat Macros",
    description: "Automatic end-of-match GG & fair-play Quick Chat macros (Alt+1..4 or Numpad 1..4) with built-in anti-spam cooldown.",
    defaultEnabled: false,
    defaultBind: "",
    settings: [
      { key: "macro1", label: "Slot 1 (Alt+1 / Num1)", type: "text", def: "GG!" },
      { key: "macro2", label: "Slot 2 (Alt+2 / Num2)", type: "text", def: "glhf!" },
      { key: "macro3", label: "Slot 3 (Alt+3 / Num3)", type: "text", def: "Nice shot!" },
      { key: "macro4", label: "Slot 4 (Alt+4 / Num4)", type: "text", def: "Good game everyone!" }
    ],
    onEnable() {
      document.addEventListener("keydown", onMacroKeyDown, false);
    },
    onDisable() {
      document.removeEventListener("keydown", onMacroKeyDown, false);
    },
    renderCustomPanel(container, mod) {
      const row = document.createElement("div");
      row.style.cssText = "display:flex;flex-wrap:wrap;gap:6px;";
      ["macro1", "macro2", "macro3", "macro4"].forEach((k, idx) => {
        const b = document.createElement("button");
        b.type = "button";
        b.className = "sh-btn sh-btn-xs";
        b.textContent = `Send #${idx + 1}`;
        b.onclick = () => sendQuickChatMessage((mod.values && mod.values[k]) || "GG!");
        row.appendChild(b);
      });
      container.appendChild(row);
    }
  });

  // ===========================================================================
  // 15. Nick Hider / Streamer Privacy (hud_stats)
  // ===========================================================================
  let nickTimer = null;

  function applyNickHider() {
    const mod = R.getMod("solas-nick-hider");
    if (!mod || !mod.enabled) return;
    const realName = (window.__shState && window.__shState.myName) || "";
    const alias = String((mod.values && mod.values.alias) || "SolasPlayer").trim() || "SolasPlayer";
    if (!realName || realName === alias) return;
    try {
      const targets = document.querySelectorAll("#playerNameInput, .player-name, #leaderboard .name, #kill-death-box, #chatOut .chat-player-name");
      targets.forEach((el) => {
        if (!el || el.tagName === "INPUT") return;
        if (el.textContent && el.textContent.includes(realName)) {
          if (!el.dataset.solasRealNick) el.dataset.solasRealNick = el.textContent;
          el.textContent = el.textContent.split(realName).join(alias);
        }
      });
    } catch (_) {}
  }

  function restoreNickHider() {
    try {
      document.querySelectorAll("[data-solas-real-nick]").forEach((el) => {
        if (el.dataset && el.dataset.solasRealNick) {
          el.textContent = el.dataset.solasRealNick;
          delete el.dataset.solasRealNick;
        }
      });
    } catch (_) {}
  }

  R.registerMod({
    id: "solas-nick-hider",
    section: "hud_stats",
    name: "Nick Hider (Streamer Privacy)",
    description: "Streamer privacy mode: masks your own username across menus, leaderboard, and chat with a custom alias.",
    defaultEnabled: false,
    defaultBind: "",
    settings: [
      { key: "alias", label: "Display Alias", type: "text", def: "SolasPlayer" }
    ],
    onEnable() {
      applyNickHider();
      if (!window.__SH_VERIFY_MODE__ && !nickTimer) nickTimer = setInterval(applyNickHider, 900);
    },
    onDisable() {
      if (nickTimer) { clearInterval(nickTimer); nickTimer = null; }
      restoreNickHider();
    },
    onSettingChange() {
      restoreNickHider();
      applyNickHider();
    }
  });

  // ===========================================================================
  // 16. Audio Focus & Quick Mute Mixer (shell_helper)
  // ===========================================================================
  let mixerMuted = false;
  let mixerSavedVol = null;

  function applyAudioMixerVolume() {
    const mod = R.getMod("solas-audio-mixer");
    if (!mod || !mod.enabled) return;
    const B = window.BAWK;
    if (!B) return;
    const v = mod.values || {};
    const autoBgMute = !!(v.autoMuteBlur && document.hidden);
    const effMuted = mixerMuted || autoBgMute;
    try {
      const targetVol = effMuted ? 0 : Math.max(0, Math.min(1, (Number(v.masterPct) || 100) / 100));
      if (B.masterGain && B.masterGain.gain) B.masterGain.gain.value = targetVol;
      else if (typeof B.setVolume === "function") B.setVolume(targetVol);
    } catch (_) {}
  }

  function onMixerVisibility() {
    applyAudioMixerVolume();
  }

  R.registerMod({
    id: "solas-audio-mixer",
    section: "shell_helper",
    name: "Audio Focus & Quick Mute",
    description: "Quick master mute toggle, automatic mute when alt-tabbed/minimized, and smooth live master audio slider.",
    defaultEnabled: false,
    defaultBind: "",
    settings: [
      { key: "autoMuteBlur", label: "Auto-Mute When Minimized / Background", type: "bool", def: true },
      { key: "masterPct", label: "Master Audio Level (%)", type: "range", min: 0, max: 100, step: 5, def: 100 }
    ],
    onEnable() {
      const B = window.BAWK;
      if (B && B.masterGain && B.masterGain.gain && mixerSavedVol === null) {
        mixerSavedVol = B.masterGain.gain.value;
      }
      document.addEventListener("visibilitychange", onMixerVisibility);
      applyAudioMixerVolume();
    },
    onDisable() {
      mixerMuted = false;
      document.removeEventListener("visibilitychange", onMixerVisibility);
      const B = window.BAWK;
      try {
        if (B && B.masterGain && B.masterGain.gain && mixerSavedVol !== null) {
          B.masterGain.gain.value = mixerSavedVol;
        }
      } catch (_) {}
    },
    onSettingChange: applyAudioMixerVolume,
    renderCustomPanel(container) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "sh-btn sh-btn-sm" + (mixerMuted ? " sh-btn-gold" : "");
      btn.textContent = mixerMuted ? "Unmute Game Audio" : "Mute Game Audio Now";
      btn.onclick = () => {
        mixerMuted = !mixerMuted;
        applyAudioMixerVolume();
        btn.textContent = mixerMuted ? "Unmute Game Audio" : "Mute Game Audio Now";
        btn.classList.toggle("sh-btn-gold", mixerMuted);
      };
      container.appendChild(btn);
    }
  });

  // ===========================================================================
  // 17. Lobby & Mirror Bookmarks (shell_helper)
  // ===========================================================================
  const BM_KEY = "solas-lobby-bookmarks-v1";
  function loadBookmarks() {
    const arr = window.__shLSJson ? window.__shLSJson(BM_KEY, []) : [];
    return Array.isArray(arr) ? arr : [];
  }
  function saveBookmarks(arr) {
    if (window.__shLSWrite) window.__shLSWrite(BM_KEY, JSON.stringify(arr), "solas.bookmarks");
  }

  R.registerMod({
    id: "solas-lobby-bookmarks",
    section: "shell_helper",
    name: "Lobby & Mirror Bookmarks",
    description: "Save favorite private lobby codes and Shell Shockers mirrors with custom names for 1-click joining and copying.",
    defaultEnabled: true,
    defaultBind: "",
    showInArray: false,
    renderCustomPanel(container) {
      const box = document.createElement("div");
      box.className = "sh-subpanel";
      box.style.cssText = "display:flex;flex-direction:column;gap:8px;";

      const addRow = document.createElement("div");
      addRow.style.cssText = "display:flex;gap:6px;flex-wrap:wrap;";
      addRow.innerHTML = `<input class="sh-input" id="solas-bm-label" placeholder="Label (e.g. Scrims)" style="flex:1;min-width:110px;"><input class="sh-input" id="solas-bm-target" placeholder="Lobby code (xxxx-xxxx-xxxx) or https://..." style="flex:1.4;min-width:150px;"><button type="button" class="sh-btn sh-btn-sm sh-btn-gold" id="solas-bm-add">Save</button><button type="button" class="sh-btn sh-btn-sm" id="solas-bm-cur">Save Current</button>`;
      const listEl = document.createElement("div");
      listEl.style.cssText = "display:flex;flex-direction:column;gap:5px;";

      function paint() {
        const items = loadBookmarks();
        listEl.innerHTML = "";
        if (!items.length) {
          listEl.innerHTML = `<div style="font-size:11px;color:var(--solas-muted);">No saved lobbies or mirrors yet.</div>`;
          return;
        }
        items.forEach((it, idx) => {
          const r = document.createElement("div");
          r.style.cssText = "display:flex;align-items:center;justify-content:space-between;gap:6px;padding:5px 8px;border-radius:6px;background:rgba(255,255,255,0.04);border:1px solid var(--solas-border);";
          r.innerHTML = `<div style="min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;"><strong style="font-size:11.5px;">${String(it.label).replace(/</g, "&lt;")}</strong> <span class="solas-lhud-mono" style="font-size:10.5px;color:var(--solas-muted);">${String(it.target).replace(/</g, "&lt;")}</span></div><div style="display:flex;gap:4px;"><button type="button" class="sh-btn sh-btn-xs sh-btn-gold" data-act="go">Open</button><button type="button" class="sh-btn sh-btn-xs" data-act="copy">Copy</button><button type="button" class="sh-btn sh-btn-xs" data-act="del">X</button></div>`;
          r.querySelector('[data-act="go"]').onclick = () => {
            if (/^https?:\/\//i.test(it.target)) {
              if (window.__SH_NATIVE_CLIENT__ && window.ipc) window.ipc.postMessage(JSON.stringify({ cmd: "navigate", url: it.target }));
              else location.href = it.target;
            } else {
              if (window.__shCopyText) window.__shCopyText(it.target);
              if (window.__shToast) window.__shToast("Copied code " + it.target + " — paste into Join Game!", { type: "ok" });
            }
          };
          r.querySelector('[data-act="copy"]').onclick = () => {
            if (window.__shCopyText) window.__shCopyText(it.target);
            if (window.__shToast) window.__shToast("Copied: " + it.target, { type: "ok" });
          };
          r.querySelector('[data-act="del"]').onclick = () => {
            const next = loadBookmarks();
            next.splice(idx, 1);
            saveBookmarks(next);
            paint();
          };
          listEl.appendChild(r);
        });
      }

      addRow.querySelector("#solas-bm-add").onclick = () => {
        const lbl = (addRow.querySelector("#solas-bm-label").value || "").trim() || "Bookmark";
        const tgt = (addRow.querySelector("#solas-bm-target").value || "").trim();
        if (!tgt) return;
        const next = loadBookmarks();
        next.unshift({ label: lbl.slice(0, 32), target: tgt.slice(0, 120) });
        saveBookmarks(next.slice(0, 20));
        addRow.querySelector("#solas-bm-label").value = "";
        addRow.querySelector("#solas-bm-target").value = "";
        paint();
      };
      addRow.querySelector("#solas-bm-cur").onclick = () => {
        const code = currentLobbyCode();
        const tgt = code || (typeof location !== "undefined" ? location.origin : "https://shellshock.io/");
        const lbl = code ? ((window.__shState && window.__shState.mapName) || "Current Lobby") : (typeof location !== "undefined" ? location.hostname : "Mirror");
        const next = loadBookmarks();
        next.unshift({ label: lbl.slice(0, 32), target: tgt });
        saveBookmarks(next.slice(0, 20));
        paint();
        if (window.__shToast) window.__shToast("Saved bookmark: " + lbl, { type: "ok" });
      };

      box.append(addRow, listEl);
      container.appendChild(box);
      paint();
    }
  });

  // ===========================================================================
  // 18. Laptop Power & Thermal Optimizer (performance)
  // ===========================================================================
  function applyLaptopOptimizer() {
    const mod = R.getMod("laptop-optimizer");
    const S = window.__shPerfState;
    if (!mod || !mod.enabled) {
      setScopedStyle("solas-low-blur-igpu-css", "");
      return;
    }
    const v = mod.values || {};
    S.laptopLowLatency = v.lowLatency !== false;
    S.laptopMenuCap = v.menuCooldown !== false;
    if (v.reduceMenuBlur) {
      setScopedStyle("solas-low-blur-igpu-css", "#sh-client-root, #sh-client-shell, .solas-lhud, #sh-hint-pill, #sh-feedback-btn { backdrop-filter: none !important; }");
    } else {
      setScopedStyle("solas-low-blur-igpu-css", "");
    }
    window.__shSyncRustWorker && window.__shSyncRustWorker();
  }

  function applyHardwareProfile(profileId) {
    const S = window.__shPerfState;
    if (profileId === "laptop_smooth") {
      R.setEnabled("uncap-fps", true, true);
      R.setValue("uncap-fps", "fpsMode", "uncapped");
      R.setValue("uncap-fps", "targetFps", 0);
      R.setValue("uncap-fps", "menuFps", 60);
      R.setEnabled("render-scale", true, true);
      R.setValue("render-scale", "scalePct", 85);
      R.setEnabled("fast-map-drawing", true, true);
      R.setEnabled("fast-screen-clearing", true, true);
      R.setEnabled("disable-aa", true, true);
      R.setValue("laptop-optimizer", "lowLatency", true);
      R.setValue("laptop-optimizer", "menuCooldown", true);
      R.setValue("laptop-optimizer", "reduceMenuBlur", true);
    } else if (profileId === "laptop_battery") {
      R.setEnabled("uncap-fps", true, true);
      R.setValue("uncap-fps", "fpsMode", "custom");
      R.setValue("uncap-fps", "targetFps", 60);
      R.setValue("uncap-fps", "pacingMethod", "accumulator");
      R.setValue("uncap-fps", "defaultFpsCap", 60);
      R.setValue("uncap-fps", "menuFps", 45);
      R.setEnabled("render-scale", true, true);
      R.setValue("render-scale", "scalePct", 75);
      R.setEnabled("disable-aa", true, true);
      R.setEnabled("motion-blur", false, true);
      R.setValue("laptop-optimizer", "reduceMenuBlur", true);
    } else if (profileId === "potato_max_fps") {
      R.setEnabled("uncap-fps", true, true);
      R.setValue("uncap-fps", "fpsMode", "uncapped");
      R.setValue("uncap-fps", "targetFps", 0);
      R.setValue("uncap-fps", "menuFps", 60);
      R.setEnabled("render-scale", true, true);
      R.setValue("render-scale", "scalePct", 65);
      R.setEnabled("disable-aa", true, true);
      R.setEnabled("no-egg-shadows", true, true);
      R.setEnabled("fast-map-drawing", true, true);
      R.setEnabled("fast-screen-clearing", true, true);
      R.setEnabled("motion-blur", false, true);
      R.setValue("laptop-optimizer", "reduceMenuBlur", true);
    } else if (profileId === "desktop_max") {
      R.setEnabled("uncap-fps", true, true);
      R.setValue("uncap-fps", "fpsMode", "uncapped");
      R.setValue("uncap-fps", "targetFps", 0);
      R.setValue("uncap-fps", "menuFps", 0);
      R.setValue("uncap-fps", "maxBlitGapMs", "3.9");
      R.setValue("uncap-fps", "depthBands", "8");
      R.setEnabled("render-scale", true, true);
      R.setValue("render-scale", "scalePct", 100);
      R.setEnabled("disable-aa", false, true);
      R.setEnabled("no-egg-shadows", false, true);
      R.setEnabled("fast-map-drawing", true, true);
      R.setEnabled("fast-screen-clearing", true, true);
      R.setValue("laptop-optimizer", "reduceMenuBlur", false);
    }
    S.laptopLowLatency = R.getValue("laptop-optimizer", "lowLatency", true) !== false;
    applyLaptopOptimizer();
    window.__shSyncRustWorker && window.__shSyncRustWorker();
    if (window.__shToast) window.__shToast(`Applied performance profile: ${profileId.replace(/_/g, " ")}`, { type: "ok" });
  }

  window.SolasHardwareProfiles = { apply: applyHardwareProfile };

  R.registerMod({
    id: "laptop-optimizer",
    section: "performance",
    name: "Laptop Power & Thermal Optimizer",
    description: "Eliminates laptop FPS uncap lag via adaptive GPU headroom pacing, lobby cooldown caps, iGPU low-blur mode, and 1-click hardware profiles.",
    defaultEnabled: true,
    defaultBind: "",
    showInArray: false,
    settings: [
      { key: "lowLatency", label: "Adaptive Anti-Saturation Pacing (Zero Input Lag)", type: "bool", def: true },
      { key: "menuCooldown", label: "Auto Menu FPS Cap on Laptops (Cool Thermals)", type: "bool", def: true },
      { key: "reduceMenuBlur", label: "Reduce Menu Glass Blur (iGPU FPS Boost)", type: "bool", def: false }
    ],
    onEnable: applyLaptopOptimizer,
    onDisable: () => setScopedStyle("solas-low-blur-igpu-css", ""),
    onSettingChange: applyLaptopOptimizer,
    renderCustomPanel(container) {
      const box = document.createElement("div");
      box.className = "sh-subpanel";
      const S = window.__shPerfState || {};
      const fm = window.__shFrameMetrics ? window.__shFrameMetrics.getStats() : { avgMs: 0, onePctLow: 0 };
      const hwLabel = S.isLaptop
        ? (S.onBattery ? `Laptop (On Battery${S.batteryPct <= 100 ? " " + S.batteryPct + "%" : ""})` : `Laptop (AC Power${S.batteryPct <= 100 ? " " + S.batteryPct + "%" : ""})`)
        : "Desktop / AC Power";
      const health = fm.avgMs <= 0 ? "Measuring..." : fm.avgMs <= 9 ? "Silky Smooth" : fm.avgMs <= 17 ? "Balanced" : "Heavy Load (Try 80% Render Scale)";
      box.innerHTML = `
        <div class="solas-lhud-mono" style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:6px;font-size:11px;margin-bottom:8px;color:var(--solas-muted);">
          <span>Hardware: <b style="color:var(--solas-accent);">${hwLabel}</b></span>
          <span>Pacing: <b style="color:#34d399;">${health}</b></span>
        </div>
        <div style="font-size:11px;color:var(--solas-muted);margin-bottom:7px;">1-Click Performance Profiles:</div>
        <div style="display:flex;flex-wrap:wrap;gap:6px;">
          <button type="button" class="sh-btn sh-btn-xs sh-btn-gold" data-hw="laptop_smooth">Laptop Smooth Uncap</button>
          <button type="button" class="sh-btn sh-btn-xs" data-hw="laptop_battery">Laptop Battery Quiet</button>
          <button type="button" class="sh-btn sh-btn-xs" data-hw="potato_max_fps">Ultra-Low Potato FPS</button>
          <button type="button" class="sh-btn sh-btn-xs" data-hw="desktop_max">Desktop Max Uncap</button>
        </div>
      `;
      container.appendChild(box);
      box.querySelectorAll("[data-hw]").forEach((btn) => {
        btn.onclick = () => applyHardwareProfile(btn.getAttribute("data-hw"));
      });
    }
  });
})();
