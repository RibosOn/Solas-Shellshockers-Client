// 10-gui-right-shift.js — Performance Section, Solas Minimalist Right-Shift GUI & Theme Uploader Studio

(function () {
  const R = window.ShellHelperRegistry;
  const GM = window.ShellHelperGM;
  const T = window.SolasThemes;

  // ---------------------------------------------------------------------------
  // 1. Performance & Client Section Mods
  // ---------------------------------------------------------------------------
  function syncNativeUncap(on) {
    if (window.__SH_NATIVE_CLIENT__ && window.ipc && typeof window.ipc.postMessage === "function") {
      try {
        window.ipc.postMessage(JSON.stringify({ cmd: "set_uncap_fps", enabled: !!on }));
      } catch (_) {}
    }
  }

  R.registerMod({
    id: "builtin-adblock",
    section: "performance",
    name: "Built-In In-Game AdBlocker",
    description: "Blocks banner & video ads cleanly at network/DOM level and centers menus with 0 ad RAM.",
    defaultEnabled: true,
    defaultBind: "",
    showInArray: false,
    onEnable() {
      window.__shPerfState.adblock = true;
      window.__shApplyAdBlock && window.__shApplyAdBlock(true);
    },
    onDisable() {
      window.__shPerfState.adblock = false;
      window.__shApplyAdBlock && window.__shApplyAdBlock(false);
    }
  });

  R.registerMod({
    id: "uncap-fps",
    section: "performance",
    name: "Uncap FPS & Frame Pacer",
    description: "Off by default (FPS automatically caps to your monitor's refresh rate, e.g. 60Hz = 60 FPS, 144Hz = 144 FPS, 240Hz = 240 FPS). Turn on to uncap using native compositor uncapping (relaunch for --disable-frame-rate-limit) with automatic freeze-prevention backpressure.",
    defaultEnabled: false,
    defaultBind: "",
    settings: [
      { key: "defaultFpsCap", label: "Capped Limit When Off (0 = Auto Monitor Hz)", type: "range", min: 0, max: 360, step: 15, def: 0 },
      { key: "targetFps", label: "Uncapped Target FPS (0 = Unlimited)", type: "range", min: 0, max: 500, step: 10, def: 0 },
      { key: "menuFps", label: "Menu FPS Cap (0 = Same)", type: "range", min: 0, max: 240, step: 15, def: 0 }
    ],
    onEnable(vals) {
      window.__shPerfState.uncapFps = true;
      window.__shPerfState.defaultFpsCap = Math.max(0, Math.min(360, Number(vals && vals.defaultFpsCap) || 0));
      window.__shPerfState.targetFps = Number(vals && vals.targetFps) || 0;
      window.__shPerfState.menuFps = Number(vals && vals.menuFps) || 0;
      window.__shSyncRustWorker && window.__shSyncRustWorker();
      syncNativeUncap(true);
    },
    onDisable(vals) {
      const capVal = (vals && vals.defaultFpsCap !== undefined)
        ? vals.defaultFpsCap
        : (R.getMod("uncap-fps") && R.getMod("uncap-fps").values && R.getMod("uncap-fps").values.defaultFpsCap);
      window.__shPerfState.uncapFps = false;
      window.__shPerfState.defaultFpsCap = Math.max(0, Math.min(360, Number(capVal) || 0));
      window.__shSyncRustWorker && window.__shSyncRustWorker();
      syncNativeUncap(false);
    },
    onSettingChange(k, v) {
      if (k === "defaultFpsCap") {
        window.__shPerfState.defaultFpsCap = Math.max(0, Math.min(360, Number(v) || 0));
        window.__shSyncRustWorker && window.__shSyncRustWorker();
        return;
      }
      window.__shPerfState[k] = Number(v) || 0;
      window.__shSyncRustWorker && window.__shSyncRustWorker();
    },
    renderCustomPanel(container, mod) {
      const info = document.createElement("div");
      info.className = "sh-subpanel";
      const hz = window.__shEffectiveMonitorHz ? window.__shEffectiveMonitorHz() : 0;
      const man = Math.max(0, Math.min(360, Number(mod.values && mod.values.defaultFpsCap) || 0));
      const modeText = mod.enabled
        ? (window.__shPerfState.targetFps > 0 ? `Uncapped (Target ${window.__shPerfState.targetFps} FPS, freeze-safe)` : (window.__shPerfState.nativeUncapActive ? "Uncapped (Native compositor)" : "Uncapped (Soft-capped w/ backpressure; relaunch for native)"))
        : (man >= 30 ? `Capped (${man} FPS manual override)` : `Auto Monitor Refresh Rate (${hz >= 30 ? hz + " Hz / " + hz + " FPS" : "Hardware VSync"})`);
      info.innerHTML = `<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;font-size:11.5px;color:var(--solas-muted);"><span>Detected Display Refresh</span><strong style="font-family:'JetBrains Mono',monospace;color:var(--solas-accent);">${hz >= 30 ? hz + " Hz" : "Measuring VSync..."}</strong></div><div style="margin-top:4px;font-size:11px;color:var(--solas-muted);">Active Cap: <span style="color:var(--solas-text);">${modeText}</span></div>`;
      container.appendChild(info);
    }
  });

  R.registerMod({
    id: "render-scale",
    section: "performance",
    name: "3D Resolution & Ultrawide Scaler",
    description: "Lowers GPU load with native Rust/WASM 3D resolution scaling & Auto Smart HiDPI, plus Ultrawide 21:9/32:9 HUD centering.",
    defaultEnabled: true,
    defaultBind: "",
    settings: [
      { key: "scalePct", label: "3D Render Resolution (% — 0 = Auto Low-GPU HiDPI)", type: "range", min: 0, max: 100, step: 5, def: 0 },
      { key: "ultrawideHud", label: "Ultrawide 21:9 / 32:9 Centered HUD Safe-Zone", type: "bool", def: true }
    ],
    onEnable(vals) {
      window.__shPerfState.renderScaleEnabled = true;
      window.__shPerfState.renderScalePct = Number(vals.scalePct) || 0;
      window.__shPerfState.ultrawideHud = vals.ultrawideHud !== false;
      window.__shApplyRenderScale && window.__shApplyRenderScale();
    },
    onDisable() {
      window.__shPerfState.renderScaleEnabled = false;
      window.__shApplyRenderScale && window.__shApplyRenderScale();
    },
    onSettingChange(k, v) {
      if (k === "scalePct") window.__shPerfState.renderScalePct = Number(v) || 0;
      if (k === "ultrawideHud") window.__shPerfState.ultrawideHud = !!v;
      window.__shApplyRenderScale && window.__shApplyRenderScale();
    }
  });

  R.registerMod({
    id: "fast-map-drawing",
    section: "performance",
    name: "Faster Map Drawing",
    description: "Draws only visible map sections nearest-first using spatial chunking and frustum culling to boost FPS with identical visuals.",
    defaultEnabled: true,
    defaultBind: "",
    onEnable() {
      window.__shPerfState.fastMap = true;
      window.__shSyncRustWorker && window.__shSyncRustWorker();
    },
    onDisable() {
      window.__shPerfState.fastMap = false;
      window.__shSyncRustWorker && window.__shSyncRustWorker();
    }
  });

  R.registerMod({
    id: "fast-screen-clearing",
    section: "performance",
    name: "Faster Screen Clearing",
    description: "Skips redundant color/depth clears and framebuffer invalidations on NVIDIA Direct3D11 GPUs for higher FPS with no visual change.",
    defaultEnabled: true,
    defaultBind: "",
    onEnable() {
      window.__shPerfState.fastClear = true;
      window.__shSyncRustWorker && window.__shSyncRustWorker();
    },
    onDisable() {
      window.__shPerfState.fastClear = false;
      window.__shSyncRustWorker && window.__shSyncRustWorker();
    }
  });

  const MAX_SYS_RAM_MB = Math.max(1024, Number(window.__shTotalRamMb) || 8192);
  const DEFAULT_RAM_MB = Math.min(MAX_SYS_RAM_MB, Math.max(300, Number(window.__shPerfState.maxRamMb) || 2048));
  let ramWatchdogId = null;

  function formatRamMb(mb) {
    const n = Math.round(Number(mb) || 300);
    return n >= 1024 ? `${(n / 1024).toFixed(1)} GB (${n} MB)` : `${n} MB`;
  }

  function applyRamLimit(mb, forceTrim) {
    const clamped = Math.max(300, Math.min(MAX_SYS_RAM_MB, Math.round(Number(mb) || DEFAULT_RAM_MB)));
    window.__shPerfState.maxRamMb = clamped;
    if (window.__SH_NATIVE_CLIENT__ && window.ipc && typeof window.ipc.postMessage === "function") {
      try { window.ipc.postMessage(JSON.stringify({ cmd: "set_ram_limit", ram_limit_mb: clamped })); } catch (_) {}
    }
    const pm = typeof performance !== "undefined" && performance.memory;
    const heapOver = !!(pm && pm.usedJSHeapSize > clamped * 1024 * 1024 * 0.85);
    if (forceTrim || heapOver) {
      if (window.__shClearThumbCaches) window.__shClearThumbCaches();
      if (window.__SH_NATIVE_CLIENT__ && window.ipc && typeof window.ipc.postMessage === "function") {
        try { window.ipc.postMessage(JSON.stringify({ cmd: "trim_ram" })); } catch (_) {}
      }
    }
    const label = typeof document !== "undefined" ? document.getElementById("sh-ram-cap-lbl") : null;
    if (label) label.textContent = `${formatRamMb(clamped)} / ${formatRamMb(MAX_SYS_RAM_MB)} Max`;
    return clamped;
  }

  let trimmedWhileHidden = false;
  function startRamWatchdog() {
    if (ramWatchdogId) return;
    ramWatchdogId = setInterval(() => {
      const m = R.getMod("ram-optimizer");
      if (!m || !m.enabled) return;
      if (!document.hidden) trimmedWhileHidden = false;
      if (document.pointerLockElement) return;
      const clamped = Math.max(300, Math.min(MAX_SYS_RAM_MB, Math.round(Number(window.__shPerfState.maxRamMb) || DEFAULT_RAM_MB)));
      const pm = typeof performance !== "undefined" && performance.memory;
      const heapHigh = !!(pm && pm.usedJSHeapSize > clamped * 1024 * 1024 * 0.92);
      const shouldTrimHidden = !!(document.hidden && !trimmedWhileHidden);
      if (shouldTrimHidden || heapHigh) {
        if (shouldTrimHidden) trimmedWhileHidden = true;
        if (window.__shClearThumbCaches) window.__shClearThumbCaches();
        if (window.__SH_NATIVE_CLIENT__ && window.ipc && typeof window.ipc.postMessage === "function") {
          try { window.ipc.postMessage(JSON.stringify({ cmd: "trim_ram" })); } catch (_) {}
        }
      }
    }, 30000);
  }

  function stopRamWatchdog() {
    if (ramWatchdogId) {
      clearInterval(ramWatchdogId);
      ramWatchdogId = null;
    }
  }

  window.SolasRamLimiter = {
    minMb: 300,
    getMaxSystemMb: () => MAX_SYS_RAM_MB,
    getLimitMb: () => window.__shPerfState.maxRamMb,
    setLimitMb(mb) {
      const c = applyRamLimit(mb, false);
      R.setValue("ram-optimizer", "maxRamMb", c);
      return c;
    }
  };

  R.registerMod({
    id: "ram-optimizer",
    section: "performance",
    name: "RAM & Background GPU Optimizer",
    description: "Caps maximum RAM allocation (300 MB up to your PC's max RAM), drops GPU to ~0% when minimized, and trims working-set memory.",
    defaultEnabled: true,
    defaultBind: "",
    showInArray: false,
    settings: [
      { key: "maxRamMb", label: "Max RAM Allocation (300 MB - System Max)", type: "range", min: 300, max: MAX_SYS_RAM_MB, step: 64, def: DEFAULT_RAM_MB }
    ],
    onEnable(vals) {
      window.__shPerfState.bgGpuSaver = true;
      window.__shSyncRustWorker && window.__shSyncRustWorker();
      applyRamLimit((vals && vals.maxRamMb) || window.__shPerfState.maxRamMb || DEFAULT_RAM_MB, false);
      startRamWatchdog();
    },
    onDisable() {
      window.__shPerfState.bgGpuSaver = false;
      window.__shSyncRustWorker && window.__shSyncRustWorker();
      stopRamWatchdog();
    },
    onSettingChange(k, v) {
      if (k === "maxRamMb") applyRamLimit(v, false);
    },
    renderCustomPanel(container, mod) {
      const box = document.createElement("div");
      box.className = "sh-subpanel";
      const curLim = Math.max(300, Math.min(MAX_SYS_RAM_MB, Number((mod.values && mod.values.maxRamMb) || window.__shPerfState.maxRamMb) || DEFAULT_RAM_MB));
      const presets = [300, 1024, 2048, 4096, 8192, MAX_SYS_RAM_MB].filter((v, i, arr) => v >= 300 && v <= MAX_SYS_RAM_MB && arr.indexOf(v) === i);
      box.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;font-size:11.5px;margin-bottom:6px;flex-wrap:wrap;">
          <span style="color:var(--solas-muted);">RAM Allocation Limiter</span>
          <strong id="sh-ram-cap-lbl" style="font-family:'JetBrains Mono',monospace;color:var(--solas-accent);">${formatRamMb(curLim)} / ${formatRamMb(MAX_SYS_RAM_MB)} Max</strong>
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:5px;margin-bottom:8px;" id="sh-ram-presets">
          ${presets.map((p) => `<button type="button" class="sh-btn sh-btn-xs" data-ram-preset="${p}">${p === MAX_SYS_RAM_MB ? "Max" : (p >= 1024 ? (p / 1024).toFixed(0) + " GB" : p + " MB")}</button>`).join("")}
        </div>
        <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
          <span style="font-size:11px;color:var(--solas-muted);">Working-set trim applies live; V8 heap flag applies on relaunch.</span>
          <button type="button" class="sh-btn sh-btn-sm sh-btn-gold" id="sh-trim-ram-btn">Optimize / Trim RAM Now</button>
        </div>
      `;
      container.appendChild(box);
      box.querySelectorAll("[data-ram-preset]").forEach((btn) => {
        btn.onclick = () => {
          const val = window.SolasRamLimiter.setLimitMb(Number(btn.getAttribute("data-ram-preset")));
          const sl = container.querySelector('input[type="range"]');
          if (sl) sl.value = String(val);
        };
      });
      box.querySelector("#sh-trim-ram-btn").onclick = () => {
        if (window.__shClearThumbCaches) window.__shClearThumbCaches();
        if (window.__SH_NATIVE_CLIENT__ && window.ipc && typeof window.ipc.postMessage === "function") {
          try { window.ipc.postMessage(JSON.stringify({ cmd: "trim_ram" })); } catch (_) {}
        }
        if (window.__shToast) window.__shToast("Memory caches cleared & RAM trimmed.", { type: "ok" });
      };
    }
  });

  // ---------------------------------------------------------------------------
  // 1b. Playtime FPS, Ping & Map Analytics Mod (Performance Section)
  // ---------------------------------------------------------------------------
  const TELEMETRY_KEY = "solas-playtime-telemetry-v1";
  function loadTelemetryStore() {
    const d = window.__shLSJson ? window.__shLSJson(TELEMETRY_KEY, null) : null;
    if (d && typeof d === "object") {
      return {
        totalPlayMs: Number(d.totalPlayMs) || 0,
        fpsSum: Number(d.fpsSum) || 0,
        fpsSamples: Number(d.fpsSamples) || 0,
        pingSum: Number(d.pingSum) || 0,
        pingSamples: Number(d.pingSamples) || 0,
        maps: d.maps && typeof d.maps === "object" ? d.maps : {}
      };
    }
    return { totalPlayMs: 0, fpsSum: 0, fpsSamples: 0, pingSum: 0, pingSamples: 0, maps: {} };
  }

  let telemetry = loadTelemetryStore();
  let telemetryTimer = null;
  let telemetryRafId = 0;
  let telemetryRafFrames = 0;
  let telemetryRafWindowStart = 0;
  let lastTickAt = 0;
  let lastSavedAt = 0;
  let activeMapSession = { mapName: "", lastActiveAt: 0 };
  let telemetryHudEl = null;

  function saveTelemetry() {
    lastSavedAt = Date.now();
    if (window.__shLSWrite) {
      window.__shLSWrite(TELEMETRY_KEY, JSON.stringify(telemetry), "perf.telemetry");
    }
  }

  function fmtTelemetryTime(ms) {
    const s = Math.max(0, Math.floor((Number(ms) || 0) / 1000));
    const h = Math.floor(s / 3600);
    const m = Math.floor((s % 3600) / 60);
    const sec = s % 60;
    const pad = (n) => String(n).padStart(2, "0");
    return h > 0 ? `${h}:${pad(m)}:${pad(sec)}` : `${pad(m)}:${pad(sec)}`;
  }

  function detectActiveMatchAndMap() {
    const gs = typeof document !== "undefined" ? document.getElementById("game_screen") : null;
    const gsVisible = !!(gs && (!gs.classList || !gs.classList.contains("hidden")) && (!gs.style || gs.style.display !== "none"));
    const inGame = !!(
      (typeof document !== "undefined" && document.pointerLockElement) ||
      (window.extern && window.extern.inGame) ||
      gsVisible
    );

    let mapName = "";
    if (inGame) {
      if (window.__shState && typeof window.__shState.mapName === "string" && window.__shState.mapName.trim()) {
        mapName = window.__shState.mapName.trim();
      }
      if (!mapName && window.vueApp) {
        try {
          const vd = window.vueApp.$data || window.vueApp;
          if (vd && vd.game && vd.game.map && typeof vd.game.map.name === "string" && vd.game.map.name.trim()) {
            mapName = vd.game.map.name.trim();
          } else if (vd && Array.isArray(vd.maps) && typeof window.mapIdx === "number" && vd.maps[window.mapIdx]) {
            const mn = vd.maps[window.mapIdx].name;
            if (typeof mn === "string" && mn.trim()) mapName = mn.trim();
          }
        } catch (_) {}
      }
      if (!mapName && typeof document !== "undefined" && document.querySelector) {
        try {
          const el = document.querySelector("#pausePopupWrap .map-name, #mapName, #mapText");
          const t = el && el.textContent ? el.textContent.trim() : "";
          if (t) mapName = t;
        } catch (_) {}
      }
      if (!mapName) mapName = "Unknown Map";
    }
    return { inGame, mapName };
  }

  function sampleLiveFps(now) {
    const S = window.__shState;
    if (S && S.liveFps > 0 && now - S.lastFpsAt < 2500) return S.liveFps;
    if (typeof document !== "undefined") {
      const el = document.getElementById("FPS");
      if (el) {
        const v = parseFloat(el.textContent || "");
        if (v > 0 && v < 5000) {
          return window.__shPerfState && window.__shPerfState.showMs ? (1000 / v) : v;
        }
      }
    }
    const elapsed = now - telemetryRafWindowStart;
    if (elapsed >= 350 && telemetryRafFrames > 0) {
      const measured = (telemetryRafFrames * 1000) / elapsed;
      telemetryRafFrames = 0;
      telemetryRafWindowStart = now;
      if (measured > 0 && measured < 5000) return measured;
    }
    telemetryRafFrames = 0;
    telemetryRafWindowStart = now;
    return 0;
  }

  function sampleLivePing(inGame) {
    if (typeof document !== "undefined") {
      const el = document.getElementById("ping") || document.getElementById("PING");
      if (el) {
        const v = parseFloat(el.textContent || "");
        if (v > 0 && v < 5000) return v;
      }
      if (!inGame && document.querySelector) {
        const sel = document.querySelector("#regionSelect, select.region_select, .server-select select");
        const opt = sel && sel.options && sel.selectedIndex >= 0 ? sel.options[sel.selectedIndex] : null;
        const m = opt && opt.textContent ? /(\d+)\s*ms/i.exec(opt.textContent) : null;
        if (m) {
          const p = parseInt(m[1], 10);
          if (p > 0 && p < 5000) return p;
        }
      }
    }
    return 0;
  }

  function recordTelemetrySlice({ fps = 0, ping = 0, mapName = "", dtMs = 1000, inGame = true, forceNewSession = null } = {}) {
    const now = Date.now();
    const safeDt = Math.max(0, Math.min(300000, Number(dtMs) || 0));
    if (safeDt > 0) telemetry.totalPlayMs += safeDt;
    if (fps > 0 && fps < 5000) {
      telemetry.fpsSum += fps;
      telemetry.fpsSamples += 1;
    }
    if (ping > 0 && ping < 5000) {
      telemetry.pingSum += ping;
      telemetry.pingSamples += 1;
    }
    if (inGame && mapName) {
      const mEntry = (telemetry.maps[mapName] = telemetry.maps[mapName] || { totalMs: 0, sessions: 0, lastSeenAt: now });
      const timedOut = now - activeMapSession.lastActiveAt > 8000;
      const shouldStartNew =
        forceNewSession === true ||
        (forceNewSession !== false && (activeMapSession.mapName !== mapName || timedOut || mEntry.sessions === 0));
      if (shouldStartNew) mEntry.sessions += 1;
      mEntry.totalMs += safeDt;
      mEntry.lastSeenAt = now;
      activeMapSession = { mapName, lastActiveAt: now };
    }
  }

  function renderTelemetryMiniHud() {
    if (typeof document === "undefined" || !document.body) return;
    const mod = R.getMod("playtime-telemetry");
    const show = !!(mod && mod.enabled && mod.values && mod.values.showMiniHud);
    if (!show) {
      if (telemetryHudEl) telemetryHudEl.style.display = "none";
      return;
    }
    if (!telemetryHudEl || !telemetryHudEl.isConnected) {
      telemetryHudEl = document.createElement("div");
      telemetryHudEl.id = "sh-telemetry-hud";
      telemetryHudEl.style.cssText = "position:fixed;bottom:12px;left:12px;z-index:2147482999;padding:5px 10px;border-radius:8px;background:var(--solas-bg,rgba(11,11,13,0.86));border:1px solid var(--solas-border-hi,rgba(255,255,255,0.14));color:var(--solas-text,#ededf0);font-family:'JetBrains Mono',Consolas,monospace;font-size:10.5px;pointer-events:none;backdrop-filter:blur(10px);";
      document.body.appendChild(telemetryHudEl);
    }
    const sum = getTelemetrySummary();
    telemetryHudEl.style.display = "block";
    telemetryHudEl.textContent = `AVG FPS ${sum.avgFps != null ? sum.avgFps.toFixed(0) : "--"}  |  AVG PING ${sum.avgPing != null ? Math.round(sum.avgPing) + "ms" : "--"}  |  AVG MAP ${sum.overallAvgMapMs ? fmtTelemetryTime(sum.overallAvgMapMs) : "--:--"}`;
  }

  function tickTelemetry() {
    const mod = R.getMod("playtime-telemetry");
    if (!mod || !mod.enabled || (typeof document !== "undefined" && document.hidden)) {
      lastTickAt = 0;
      return;
    }
    const now = Date.now();
    const dt = lastTickAt > 0 ? Math.min(2500, Math.max(0, now - lastTickAt)) : 1000;
    lastTickAt = now;

    const { inGame, mapName } = detectActiveMatchAndMap();
    if (mod.values && mod.values.inMatchOnly && !inGame) return;

    const fps = sampleLiveFps(now);
    const ping = sampleLivePing(inGame);
    recordTelemetrySlice({ fps, ping, mapName, dtMs: dt, inGame });

    if (now - lastSavedAt >= 10000) saveTelemetry();
    renderTelemetryMiniHud();

    const box = typeof document !== "undefined" ? document.getElementById("sh-telemetry-summary") : null;
    if (box && guiOpen) renderTelemetryBox(box);
  }

  function startTelemetryLoop() {
    stopTelemetryLoop();
    lastTickAt = Date.now();
    telemetryRafFrames = 0;
    telemetryRafWindowStart = Date.now();

    const rafFn = (window.__shNativeRAF && window.__shNativeRAF.request) || window.requestAnimationFrame;
    const step = () => {
      const m = R.getMod("playtime-telemetry");
      if (!m || !m.enabled) {
        telemetryRafId = 0;
        return;
      }
      telemetryRafFrames++;
      if (typeof rafFn === "function") telemetryRafId = rafFn(step);
    };
    if (typeof rafFn === "function") telemetryRafId = rafFn(step);
    telemetryTimer = setInterval(tickTelemetry, 1000);
    renderTelemetryMiniHud();
  }

  function stopTelemetryLoop() {
    if (telemetryTimer) {
      clearInterval(telemetryTimer);
      telemetryTimer = null;
    }
    const cancelFn = (window.__shNativeRAF && window.__shNativeRAF.cancel) || window.cancelAnimationFrame;
    if (telemetryRafId && typeof cancelFn === "function") {
      try { cancelFn(telemetryRafId); } catch (_) {}
      telemetryRafId = 0;
    }
    lastTickAt = 0;
    renderTelemetryMiniHud();
  }

  function getTelemetrySummary() {
    const avgFps = telemetry.fpsSamples > 0 ? telemetry.fpsSum / telemetry.fpsSamples : null;
    const avgPing = telemetry.pingSamples > 0 ? telemetry.pingSum / telemetry.pingSamples : null;
    const mapsOut = {};
    let totalMapMs = 0;
    let totalMapSessions = 0;
    Object.entries(telemetry.maps || {}).forEach(([name, entry]) => {
      const tot = Number(entry.totalMs) || 0;
      const sess = Math.max(1, Number(entry.sessions) || 1);
      totalMapMs += tot;
      totalMapSessions += sess;
      mapsOut[name] = {
        totalMs: tot,
        sessions: sess,
        avgMs: tot / sess
      };
    });
    return {
      totalPlayMs: telemetry.totalPlayMs,
      avgFps,
      fpsSamples: telemetry.fpsSamples,
      avgPing,
      pingSamples: telemetry.pingSamples,
      overallAvgMapMs: totalMapSessions > 0 ? totalMapMs / totalMapSessions : 0,
      maps: mapsOut
    };
  }

  function renderTelemetryBox(box) {
    const sum = getTelemetrySummary();
    const mapEntries = Object.entries(sum.maps).sort((a, b) => b[1].totalMs - a[1].totalMs);
    const fpsStr = sum.avgFps != null ? sum.avgFps.toFixed(1) : "--";
    const pingStr = sum.avgPing != null ? `${Math.round(sum.avgPing)} ms` : "--";
    const avgMapStr = sum.overallAvgMapMs > 0 ? fmtTelemetryTime(sum.overallAvgMapMs) : "--:--";
    box.innerHTML = `
      <div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;margin-bottom:8px;">
        <div style="padding:7px 8px;border-radius:6px;background:rgba(255,255,255,0.03);border:1px solid var(--solas-border);">
          <div style="font-size:10px;color:var(--solas-muted);">Avg FPS</div>
          <div style="font-size:14px;font-weight:700;color:var(--solas-accent);font-family:'JetBrains Mono',monospace;">${fpsStr}</div>
        </div>
        <div style="padding:7px 8px;border-radius:6px;background:rgba(255,255,255,0.03);border:1px solid var(--solas-border);">
          <div style="font-size:10px;color:var(--solas-muted);">Avg Ping</div>
          <div style="font-size:14px;font-weight:700;color:var(--solas-accent);font-family:'JetBrains Mono',monospace;">${pingStr}</div>
        </div>
        <div style="padding:7px 8px;border-radius:6px;background:rgba(255,255,255,0.03);border:1px solid var(--solas-border);">
          <div style="font-size:10px;color:var(--solas-muted);">Avg Time / Map</div>
          <div style="font-size:14px;font-weight:700;color:var(--solas-accent);font-family:'JetBrains Mono',monospace;">${avgMapStr}</div>
        </div>
      </div>
      <div style="font-size:10.5px;color:var(--solas-muted);margin-bottom:6px;">Session Play Time Recorded: <b style="color:var(--solas-text);">${fmtTelemetryTime(sum.totalPlayMs)}</b></div>
      <div style="max-height:120px;overflow-y:auto;display:flex;flex-direction:column;gap:4px;margin-bottom:8px;">
        ${mapEntries.length
          ? mapEntries.map(([name, m]) => `
            <div style="display:flex;justify-content:space-between;align-items:center;font-size:11px;padding:4px 7px;border-radius:5px;background:rgba(0,0,0,0.22);">
              <span style="color:var(--solas-text);font-weight:600;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${name}</span>
              <span style="color:var(--solas-muted);font-family:'JetBrains Mono',monospace;">Avg ${fmtTelemetryTime(m.avgMs)} · ${m.sessions}x (${fmtTelemetryTime(m.totalMs)})</span>
            </div>
          `).join("")
          : `<div style="font-size:11px;color:var(--solas-dim);padding:4px 0;">Join a match to record per-map average play time.</div>`}
      </div>
    `;
  }

  window.SolasTelemetry = {
    getSummary: getTelemetrySummary,
    fmtDuration: fmtTelemetryTime,
    recordSampleForTest: (opts) => {
      recordTelemetrySlice({
        fps: opts && opts.fps,
        ping: opts && opts.ping,
        mapName: (opts && opts.mapName) || "",
        dtMs: (opts && opts.dtMs) || 1000,
        inGame: opts && opts.inGame !== undefined ? !!opts.inGame : true,
        forceNewSession: opts && opts.newSession !== undefined ? !!opts.newSession : null
      });
      return getTelemetrySummary();
    },
    reset: () => {
      telemetry = { totalPlayMs: 0, fpsSum: 0, fpsSamples: 0, pingSum: 0, pingSamples: 0, maps: {} };
      activeMapSession = { mapName: "", lastActiveAt: 0 };
      saveTelemetry();
      renderTelemetryMiniHud();
      return getTelemetrySummary();
    }
  };

  window.addEventListener("pagehide", saveTelemetry);

  R.registerMod({
    id: "playtime-telemetry",
    section: "performance",
    name: "Playtime FPS, Ping & Map Analytics",
    description: "Records average FPS, average Ping, and average play time per map across your sessions.",
    defaultEnabled: true,
    defaultBind: "",
    showInArray: false,
    settings: [
      { key: "inMatchOnly", label: "Record FPS & Ping Only During Matches", type: "bool", def: false },
      { key: "showMiniHud", label: "Show Compact Corner Avg Readout", type: "bool", def: false }
    ],
    onEnable() { startTelemetryLoop(); },
    onDisable() { saveTelemetry(); stopTelemetryLoop(); },
    onSettingChange() { renderTelemetryMiniHud(); },
    renderCustomPanel(container) {
      const wrap = document.createElement("div");
      wrap.className = "sh-subpanel";
      const summaryDiv = document.createElement("div");
      summaryDiv.id = "sh-telemetry-summary";
      renderTelemetryBox(summaryDiv);
      wrap.appendChild(summaryDiv);

      const actRow = document.createElement("div");
      actRow.style.cssText = "display:flex;gap:6px;flex-wrap:wrap;";
      const copyBtn = document.createElement("button");
      copyBtn.type = "button";
      copyBtn.className = "sh-btn sh-btn-sm sh-btn-gold";
      copyBtn.textContent = "Copy Report";
      copyBtn.onclick = () => {
        const s = getTelemetrySummary();
        const lines = [
          `Solas Playtime Telemetry`,
          `Play Time: ${fmtTelemetryTime(s.totalPlayMs)}`,
          `Avg FPS: ${s.avgFps != null ? s.avgFps.toFixed(1) : "N/A"} (${s.fpsSamples} samples)`,
          `Avg Ping: ${s.avgPing != null ? Math.round(s.avgPing) + " ms" : "N/A"} (${s.pingSamples} samples)`,
          `Avg Map Time: ${s.overallAvgMapMs ? fmtTelemetryTime(s.overallAvgMapMs) : "N/A"}`
        ];
        Object.entries(s.maps).forEach(([n, m]) => {
          lines.push(`- ${n}: Avg ${fmtTelemetryTime(m.avgMs)} (${m.sessions} match(es), Total ${fmtTelemetryTime(m.totalMs)})`);
        });
        const txt = lines.join("\n");
        if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).catch(() => {});
        if (window.__shToast) window.__shToast("Telemetry report copied to clipboard.", { type: "ok" });
      };

      const resetBtn = document.createElement("button");
      resetBtn.type = "button";
      resetBtn.className = "sh-btn sh-btn-sm";
      resetBtn.textContent = "Reset Stats";
      resetBtn.onclick = () => {
        window.SolasTelemetry.reset();
        renderTelemetryBox(summaryDiv);
        if (window.__shToast) window.__shToast("Playtime telemetry reset.", { type: "ok" });
      };

      actRow.append(copyBtn, resetBtn);
      wrap.appendChild(actRow);
      container.appendChild(wrap);
    }
  });

  R.registerMod({
    id: "disable-aa",
    section: "performance",
    name: "Disable Anti-Aliasing",
    description: "Forces WebGL2 antialias:false on the Rust renderer and minimizes AA overhead.",
    defaultEnabled: false,
    defaultBind: "",
    onEnable() {
      window.__shPerfState.disableAA = true;
      window.__shSyncRustWorker && window.__shSyncRustWorker();
    },
    onDisable() {
      window.__shPerfState.disableAA = false;
      window.__shSyncRustWorker && window.__shSyncRustWorker();
    }
  });

  R.registerMod({
    id: "gpu-high-perf",
    section: "performance",
    name: "High-Performance Discrete GPU",
    description: "Requests powerPreference: high-performance on all WebGL/OffscreenCanvas contexts.",
    defaultEnabled: true,
    defaultBind: "",
    onEnable() {
      window.__shPerfState.gpuHighPerf = true;
      window.__shSyncRustWorker && window.__shSyncRustWorker();
    },
    onDisable() {
      window.__shPerfState.gpuHighPerf = false;
      window.__shSyncRustWorker && window.__shSyncRustWorker();
    }
  });

  R.registerMod({
    id: "audio-optimizer",
    section: "performance",
    name: "BAWK 3D Audio CPU Optimizer",
    description: "Skips redundant micro-distance spatial panner updates & throttles distant channels.",
    defaultEnabled: true,
    defaultBind: "",
    onEnable() { window.__shPerfState.audioOptimizer = true; },
    onDisable() { window.__shPerfState.audioOptimizer = false; }
  });

  R.registerMod({
    id: "active-mods-hud",
    section: "performance",
    name: "Active Mods HUD Overlay",
    description: "Shows subtle top-left list of enabled modules while in-match.",
    defaultEnabled: true,
    defaultBind: "",
    showInArray: false,
    onEnable() { R.setUiConfig("activeHud", true); },
    onDisable() { R.setUiConfig("activeHud", false); }
  });

  R.registerMod({
    id: "fps-diagnostic",
    section: "performance",
    name: "FPS & GPU Diagnostic Check",
    description: "Measures live frame rate, detects GPU renderer, AA state & WebView environment.",
    kind: "action",
    defaultBind: "",
    onEnable: async () => {
      if (window.__shToast) window.__shToast("Running 1s FPS & GPU check...");
      const rep = await window.__shFpsDiagnostic();
      const box = document.getElementById("sh-fps-diag-out");
      const text = `FPS: ${rep.fps}  |  Engine: ${rep.engine}  |  GPU: ${rep.renderer}  |  AA: ${rep.aa}  |  Uncap: ${rep.uncapFps ? "ON" : "OFF"}  |  Host: ${rep.nativeClient ? "Solas Desktop" : "Browser"}`;
      if (box) box.textContent = text;
      if (window.__shToast) window.__shToast(text, { type: "ok", ms: 6000 });
    },
    renderCustomPanel(container) {
      const out = document.createElement("div");
      out.id = "sh-fps-diag-out";
      out.className = "sh-subpanel";
      out.style.cssText = "font-size:11.5px;color:var(--solas-muted);font-family:'JetBrains Mono',Consolas,monospace;";
      out.textContent = "Click Run above to benchmark live FPS & GPU renderer.";
      container.appendChild(out);
    }
  });

  if (window.__SH_NATIVE_CLIENT__) {
    const isMac = /mac/i.test(String(window.__SH_NATIVE_CLIENT__.platform || navigator.platform || ""));
    const fsLabel = isMac ? "Toggle Fullscreen (Cmd+Ctrl+F)" : "Borderless Fullscreen (F11)";
    const appLabel = isMac ? "Launch Chrome / Brave App-Mode" : "Launch Edge App-Mode";
    R.registerMod({
      id: "rust-client-controls",
      section: "performance",
      name: "Solas Native Client Controls",
      description: isMac
        ? "Native macOS Fullscreen, userscripts folder, Chrome/Brave App-Mode & quick reload."
        : "Borderless Fullscreen, userscripts folder, Edge App-Mode & quick reload.",
      defaultEnabled: true,
      defaultBind: "",
      showInArray: false,
      renderCustomPanel(container) {
        const box = document.createElement("div");
        box.className = "sh-subpanel";
        box.style.cssText = "display:flex;flex-wrap:wrap;gap:6px;";
        box.innerHTML = `
          <button type="button" class="sh-btn sh-btn-sm sh-btn-gold" data-cmd="toggle_fullscreen">${fsLabel}</button>
          <button type="button" class="sh-btn sh-btn-sm" data-cmd="fit_screen">Fit Window to Screen</button>
          <button type="button" class="sh-btn sh-btn-sm" data-cmd="open_userscripts_folder">Open userscripts/ Folder</button>
          <button type="button" class="sh-btn sh-btn-sm" data-cmd="launch_browser_app">${appLabel}</button>
          <button type="button" class="sh-btn sh-btn-sm" data-cmd="reload">Reload Game</button>
        `;
        container.appendChild(box);
        box.querySelectorAll("button[data-cmd]").forEach((btn) => {
          btn.onclick = () => {
            if (window.ipc && typeof window.ipc.postMessage === "function") {
              window.ipc.postMessage(JSON.stringify({ cmd: btn.dataset.cmd }));
            }
          };
        });
      }
    });
  }

  // ---------------------------------------------------------------------------
  // 1c. Built-In In-App Auto-Updater & Old-Version Handoff
  // ---------------------------------------------------------------------------
  const RELEASES_API = "https://api.github.com/repos/RibosOn/Solas-Shellshockers-Client/releases?per_page=5";
  const DOWNLOAD_PREFIX = "https://github.com/RibosOn/Solas-Shellshockers-Client/releases/download/";
  const updState = { checked: false, checking: false, latest: null, statusText: "", statusErr: false };

  function compareSemver(a, b) {
    const pa = String(a || "").replace(/^v/i, "").split(".").map((n) => parseInt(n, 10) || 0);
    const pb = String(b || "").replace(/^v/i, "").split(".").map((n) => parseInt(n, 10) || 0);
    for (let i = 0; i < 3; i++) {
      if ((pa[i] || 0) !== (pb[i] || 0)) return (pa[i] || 0) - (pb[i] || 0);
    }
    return 0;
  }

  function detectEdition() {
    if (window.__SH_NATIVE_CLIENT__ && window.__SH_NATIVE_CLIENT__.edition) return window.__SH_NATIVE_CLIENT__.edition;
    return R.getBySection("shell_helper").some((m) => /account/i.test(m.name)) ? "normal" : "clean";
  }

  function pickReleaseAsset(releases, edition) {
    if (!Array.isArray(releases)) return null;
    const suffix = edition === "normal" ? "Normal-Version.zip" : "Clean-No-Account-Switcher.zip";
    let best = null;
    for (const rel of releases) {
      if (!rel || rel.draft) continue;
      const ver = String(rel.tag_name || "").replace(/^v/i, "").trim();
      if (!/^\d+\.\d+\.\d+$/.test(ver)) continue;
      if (best && compareSemver(ver, best.version) <= 0) continue;
      const assets = Array.isArray(rel.assets) ? rel.assets : [];
      const match = assets.find((a) => a && typeof a.browser_download_url === "string"
        && a.browser_download_url.startsWith(DOWNLOAD_PREFIX)
        && a.browser_download_url.endsWith(".zip")
        && String(a.name || "").endsWith(suffix))
        || assets.find((a) => a && typeof a.browser_download_url === "string"
          && a.browser_download_url.startsWith(DOWNLOAD_PREFIX)
          && a.browser_download_url.endsWith(".zip"));
      best = {
        version: ver,
        tag: rel.tag_name,
        htmlUrl: String(rel.html_url || "https://github.com/RibosOn/Solas-Shellshockers-Client/releases"),
        downloadUrl: match ? match.browser_download_url : "",
        name: match ? String(match.name || "") : "",
        notes: String(rel.body || "").slice(0, 600)
      };
    }
    return best;
  }

  function syncUpdaterUi() {
    const curVer = String(window.SH_VERSION || "1.4.0");
    const avail = !!(updState.latest && compareSemver(updState.latest.version, curVer) > 0);
    const topBtn = typeof document !== "undefined" ? document.getElementById("sh-top-update-btn") : null;
    if (topBtn) {
      topBtn.style.display = avail ? "inline-flex" : "none";
      topBtn.textContent = avail ? `Update v${updState.latest.version}` : "Update";
    }
    const statusEl = typeof document !== "undefined" ? document.getElementById("sh-upd-status") : null;
    if (statusEl) {
      statusEl.textContent = updState.statusText || (avail
        ? `Update available: v${updState.latest.version} (you have v${curVer})`
        : `Up to date (v${curVer})`);
      statusEl.style.color = updState.statusErr ? "#f87171" : (avail ? "var(--solas-accent)" : "var(--solas-muted)");
    }
    const instBtn = typeof document !== "undefined" ? document.getElementById("sh-upd-install-btn") : null;
    if (instBtn) {
      instBtn.disabled = !avail && !(updState.latest && updState.latest.downloadUrl);
      instBtn.textContent = avail ? `Update to v${updState.latest.version} & Relaunch` : "Reinstall / Update Now";
    }
  }

  function triggerNativeUpdate(url, version) {
    const cleanUrl = String(url || "").trim();
    if (!cleanUrl.startsWith(DOWNLOAD_PREFIX) || !cleanUrl.endsWith(".zip")) {
      updState.statusText = "Blocked invalid update URL.";
      updState.statusErr = true;
      syncUpdaterUi();
      return false;
    }
    if (window.__SH_NATIVE_CLIENT__ && window.ipc && typeof window.ipc.postMessage === "function") {
      try {
        updState.statusText = `Downloading v${version || "latest"} and restarting...`;
        updState.statusErr = false;
        syncUpdaterUi();
        window.ipc.postMessage(JSON.stringify({ cmd: "install_update", url: cleanUrl, version: String(version || "") }));
        return true;
      } catch (_) {}
    }
    const fallbackUrl = (updState.latest && updState.latest.htmlUrl) || "https://github.com/RibosOn/Solas-Shellshockers-Client/releases/latest";
    if (typeof window.open === "function") window.open(fallbackUrl, "_blank", "noopener");
    return false;
  }

  async function checkForUpdates(manual) {
    if (updState.checking) return updState.latest;
    updState.checking = true;
    updState.statusErr = false;
    updState.statusText = "Checking GitHub Releases...";
    syncUpdaterUi();
    try {
      const res = await fetch(RELEASES_API);
      if (!res || !res.ok) throw new Error(`HTTP ${(res && res.status) || 0}`);
      const list = await res.json();
      const picked = pickReleaseAsset(list, detectEdition());
      updState.latest = picked;
      updState.checked = true;
      const curVer = String(window.SH_VERSION || "1.4.0");
      const avail = !!(picked && compareSemver(picked.version, curVer) > 0);
      updState.statusText = avail
        ? `Update available: v${picked.version} (${detectEdition()} edition)`
        : `You are running the latest version (v${curVer}).`;
      if (avail && !manual && !document.pointerLockElement && window.__shToast) {
        window.__shToast(`Solas Client v${picked.version} available — press Right Shift to update.`, { type: "ok", ms: 4200 });
      }
      return picked;
    } catch (e) {
      updState.statusErr = !!manual;
      updState.statusText = manual ? `Update check failed: ${(e && e.message) || e}` : "Up to date / offline.";
      return null;
    } finally {
      updState.checking = false;
      syncUpdaterUi();
    }
  }

  window.SolasUpdater = {
    compareSemver,
    detectEdition,
    pickReleaseAsset,
    checkForUpdates,
    triggerNativeUpdate,
    getLatest: () => updState.latest,
    onNativeStatus(msg, isErr) {
      updState.statusText = String(msg || "");
      updState.statusErr = !!isErr;
      syncUpdaterUi();
      if (window.__shToast && !document.pointerLockElement) {
        window.__shToast(updState.statusText, { type: isErr ? "err" : "ok", ms: 3200 });
      }
    }
  };

  let autoCheckScheduled = false;
  R.registerMod({
    id: "auto-updater",
    section: "performance",
    name: "In-App Auto-Updater",
    description: "Checks GitHub Releases for new versions, installs updates in-place & automatically cleans up old-version locks.",
    defaultEnabled: true,
    defaultBind: "",
    showInArray: false,
    onEnable() {
      if (!autoCheckScheduled && typeof window !== "undefined" && !window.__SH_VERIFY_MODE__) {
        autoCheckScheduled = true;
        setTimeout(() => {
          const m = R.getMod("auto-updater");
          if (m && m.enabled) checkForUpdates(false);
        }, 4000);
      }
    },
    renderCustomPanel(container) {
      const box = document.createElement("div");
      box.className = "sh-subpanel";
      box.style.cssText = "display:flex;flex-direction:column;gap:8px;";
      const st = document.createElement("div");
      st.id = "sh-upd-status";
      st.style.cssText = "font-size:11.5px;color:var(--solas-muted);font-family:'JetBrains Mono',Consolas,monospace;";
      const row = document.createElement("div");
      row.style.cssText = "display:flex;flex-wrap:wrap;gap:6px;";
      const chkBtn = document.createElement("button");
      chkBtn.type = "button";
      chkBtn.className = "sh-btn sh-btn-sm";
      chkBtn.textContent = "Check for Updates";
      chkBtn.onclick = () => checkForUpdates(true);
      const instBtn = document.createElement("button");
      instBtn.id = "sh-upd-install-btn";
      instBtn.type = "button";
      instBtn.className = "sh-btn sh-btn-sm sh-btn-gold";
      instBtn.textContent = "Update & Relaunch Now";
      instBtn.onclick = async () => {
        const latest = updState.latest || (await checkForUpdates(true));
        if (latest && latest.downloadUrl) triggerNativeUpdate(latest.downloadUrl, latest.version);
      };
      const relBtn = document.createElement("button");
      relBtn.type = "button";
      relBtn.className = "sh-btn sh-btn-sm";
      relBtn.textContent = "Open Releases";
      relBtn.onclick = () => window.open("https://github.com/RibosOn/Solas-Shellshockers-Client/releases", "_blank", "noopener");
      row.append(chkBtn, instBtn, relBtn);
      box.append(st, row);
      container.appendChild(box);
      syncUpdaterUi();
    }
  });

  function computeAutoUiScale(vw, vh) {
    const w = Math.max(320, Number(vw) || 1536);
    const h = Math.max(240, Number(vh) || 864);
    const effW = Math.min(w, h * (16 / 9));
    const ratio = Math.min(effW / 1536, h / 864);
    const raw = Math.pow(ratio, 0.42);
    return Math.round(Math.max(0.85, Math.min(1.32, raw)) * 100) / 100;
  }

  let resReadoutEl = null;

  function computeGuiMetrics() {
    const vw = Math.max(
      320,
      Number(window.innerWidth) ||
        Number(document.documentElement && document.documentElement.clientWidth) ||
        Number(window.screen && window.screen.availWidth) ||
        1536
    );
    const vh = Math.max(
      240,
      Number(window.innerHeight) ||
        Number(document.documentElement && document.documentElement.clientHeight) ||
        Number(window.screen && window.screen.availHeight) ||
        864
    );
    const dpr = Number(window.devicePixelRatio) || 1;
    const scalerMod = R.getMod("ui-resolution-scaler");
    let scale = 1;
    let isAuto = false;
    if (!scalerMod || scalerMod.enabled) {
      const pct = scalerMod && scalerMod.values ? Number(scalerMod.values.uiScalePct) || 0 : 0;
      if (pct > 0) {
        scale = Math.max(0.75, Math.min(1.4, pct / 100));
      } else {
        scale = computeAutoUiScale(vw, vh);
        isAuto = true;
      }
    }
    const availW = Math.floor(vw * 0.94);
    const availH = Math.floor(vh * 0.90);
    const isUltrawide = vw / vh >= 2.0;
    const targetLocalW = isUltrawide ? 1280 : vw >= 2000 ? 1180 : 1060;
    const targetLocalH = vh >= 1120 ? 760 : 700;
    const localW = Math.max(300, Math.min(targetLocalW, Math.floor(availW / scale)));
    const localH = Math.max(240, Math.min(targetLocalH, Math.floor(availH / scale)));
    return { vw, vh, dpr, scale, isAuto, isUltrawide, localW, localH };
  }

  function applyGuiResolution() {
    const m = computeGuiMetrics();
    const docStyle = document.documentElement && document.documentElement.style;
    if (docStyle && typeof docStyle.setProperty === "function") {
      docStyle.setProperty("--solas-ui-scale", String(m.scale));
    }
    const shell = rootEl ? rootEl.querySelector("#sh-client-shell") : document.getElementById("sh-client-shell");
    if (shell) {
      shell.style.width = m.localW + "px";
      shell.style.height = m.localH + "px";
      shell.style.zoom = String(m.scale);
      if (shell.classList && typeof shell.classList.toggle === "function") {
        shell.classList.toggle("sh-compact", m.localW <= 860);
        shell.classList.toggle("sh-mini", m.localW <= 660);
        shell.classList.toggle("sh-short", m.localH <= 580);
        shell.classList.toggle("sh-wide", m.localW >= 1140);
        shell.classList.toggle("sh-ultrawide", m.isUltrawide && m.localW >= 1180);
      }
    }
    const readout = resReadoutEl && resReadoutEl.isConnected ? resReadoutEl : document.getElementById("sh-res-readout");
    if (readout) {
      readout.textContent = `Viewport: ${m.vw}x${m.vh}  |  DPR: ${m.dpr.toFixed(2).replace(/\.00$/, "")}x  |  UI Scale: ${Math.round(m.scale * 100)}% (${m.isAuto ? "Auto" : "Manual"})`;
    }
    return m;
  }

  window.SolasResolution = {
    computeAutoUiScale,
    applyGuiResolution,
    getMetrics: computeGuiMetrics
  };

  R.registerMod({
    id: "ui-resolution-scaler",
    section: "performance",
    name: "Display & Resolution Scaling",
    description: "Automatically adapts Solas GUI, overlays & game viewport to your screen resolution and DPI.",
    defaultEnabled: true,
    defaultBind: "",
    showInArray: false,
    settings: [
      { key: "uiScalePct", label: "GUI Scale (% — 0 = Auto Screen Fit)", type: "range", min: 0, max: 140, step: 5, def: 0 },
      { key: "autoCanvasSync", label: "Auto-Sync Game Canvas on Resize / DPI Change", type: "bool", def: true }
    ],
    onEnable() {
      applyGuiResolution();
    },
    onDisable() {
      applyGuiResolution();
    },
    onSettingChange() {
      applyGuiResolution();
    },
    renderCustomPanel(container, mod) {
      const box = document.createElement("div");
      box.className = "sh-subpanel";
      box.style.cssText = "display:flex;flex-direction:column;gap:8px;";
      const m = computeGuiMetrics();
      const readout = document.createElement("div");
      readout.id = "sh-res-readout";
      readout.style.cssText = "font-size:11.5px;color:var(--solas-muted);font-family:'JetBrains Mono',Consolas,monospace;";
      readout.textContent = `Viewport: ${m.vw}x${m.vh}  |  DPR: ${m.dpr.toFixed(2).replace(/\.00$/, "")}x  |  UI Scale: ${Math.round(m.scale * 100)}% (${m.isAuto ? "Auto" : "Manual"})`;
      resReadoutEl = readout;
      box.appendChild(readout);

      const row = document.createElement("div");
      row.style.cssText = "display:flex;flex-wrap:wrap;gap:6px;";
      const autoBtn = document.createElement("button");
      autoBtn.type = "button";
      autoBtn.className = "sh-btn sh-btn-sm sh-btn-gold";
      autoBtn.textContent = "Auto Scale";
      autoBtn.onclick = () => {
        R.setValue(mod.id, "uiScalePct", 0);
        renderContent();
        applyGuiResolution();
      };
      row.appendChild(autoBtn);

      if (window.__SH_NATIVE_CLIENT__) {
        const fitBtn = document.createElement("button");
        fitBtn.type = "button";
        fitBtn.className = "sh-btn sh-btn-sm";
        fitBtn.textContent = "Fit Window to Screen";
        fitBtn.onclick = () => {
          if (window.ipc && typeof window.ipc.postMessage === "function") {
            window.ipc.postMessage(JSON.stringify({ cmd: "fit_screen" }));
          }
        };
        row.appendChild(fitBtn);
      }
      box.appendChild(row);
      container.appendChild(box);
    }
  });

  // ---------------------------------------------------------------------------
  // 2. Monochrome 1.5px Stroke SVG Icon Dictionary (Zero Emojis)
  // ---------------------------------------------------------------------------
  const svgIcon = (inner, size = 14) =>
    `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${inner}</svg>`;

  const SOLAS_ICONS = {
    logo: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 2L14.4 9.6L22 12L14.4 14.4L12 22L9.6 14.4L2 12L9.6 9.6L12 2Z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>`,
    combat: svgIcon('<circle cx="12" cy="12" r="7"/><line x1="12" y1="2" x2="12" y2="6"/><line x1="12" y1="18" x2="12" y2="22"/><line x1="2" y1="12" x2="6" y2="12"/><line x1="18" y1="12" x2="22" y2="12"/>'),
    world: svgIcon('<circle cx="12" cy="12" r="9"/><path d="M3.6 9h16.8M3.6 15h16.8"/><ellipse cx="12" cy="12" rx="4" ry="9"/>'),
    hud_stats: svgIcon('<line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/>'),
    automation: svgIcon('<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>'),
    fun: svgIcon('<path d="M12 3l1.9 5.8H20l-4.9 3.6 1.9 5.8L12 14.6 7 18.2l1.9-5.8L4 8.8h6.1z"/>'),
    shell_helper: svgIcon('<path d="M12 3c-4 0-7 5.5-7 10a7 7 0 0 0 14 0c0-4.5-3-10-7-10z"/>'),
    friends: svgIcon('<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>'),
    spotify: svgIcon('<circle cx="12" cy="12" r="9"/><path d="M7.5 9.8c3-1 6.5-.8 9.2.6"/><path d="M8.3 13c2.4-.7 5.2-.5 7.4.6"/><path d="M9.1 16c1.8-.5 3.9-.3 5.5.5"/>'),
    themes: svgIcon('<circle cx="13.5" cy="6.5" r="1.5"/><circle cx="17.5" cy="10.5" r="1.5"/><circle cx="8.5" cy="7.5" r="1.5"/><circle cx="6.5" cy="12.5" r="1.5"/><path d="M12 2a10 10 0 0 0-1 19.95 1.8 1.8 0 0 0 1.8-1.8v-.7a1.8 1.8 0 0 1 1.8-1.8h2.2A5.2 5.2 0 0 0 22 12.4 10.4 10.4 0 0 0 12 2z"/>'),
    userscripts: svgIcon('<polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>'),
    performance: svgIcon('<path d="M12 13l4-4"/><path d="M3.34 19a10 10 0 1 1 17.32 0"/>'),
    search: svgIcon('<circle cx="11" cy="11" r="7"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>', 13),
    sliders: svgIcon('<line x1="4" y1="21" x2="4" y2="14"/><line x1="4" y1="10" x2="4" y2="3"/><line x1="12" y1="21" x2="12" y2="12"/><line x1="12" y1="8" x2="12" y2="3"/><line x1="20" y1="21" x2="20" y2="16"/><line x1="20" y1="12" x2="20" y2="3"/><line x1="1" y1="14" x2="7" y2="14"/><line x1="9" y1="8" x2="15" y2="8"/><line x1="17" y1="16" x2="23" y2="16"/>', 13),
    trash: svgIcon('<polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/>', 13),
    upload: svgIcon('<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/>', 16),
    download: svgIcon('<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>', 13),
    close: svgIcon('<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>', 13),
    feedback: svgIcon('<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>', 12)
  };

  // ---------------------------------------------------------------------------
  // 3. Sleek Solas Client Right-Shift GUI Overlay
  // ---------------------------------------------------------------------------
  let guiOpen = false;
  let activeSection = "combat";
  let searchQuery = "";
  const expandedCards = new Set();
  const editingCssIds = new Set();
  let lastAnticheatWarning = null;
  let rootEl = null;
  let pillEl = null;
  let styleEl = null;

  // Smooth pointer-driven range slider helper (works cleanly inside zoomed/scaled WebView2 containers)
  function updateRangeFill(rng) {
    const min = Number(rng.min);
    const max = Number(rng.max);
    const val = Number(rng.value);
    const lo = Number.isFinite(min) ? min : 0;
    const hi = Number.isFinite(max) && max > lo ? max : 100;
    const pct = Math.max(0, Math.min(100, ((val - lo) / (hi - lo)) * 100));
    rng.style.setProperty("--solas-pct", pct.toFixed(2) + "%");
  }

  function attachSmoothSlider(rng, onLive, onCommit) {
    rng.classList.add("sh-range");
    updateRangeFill(rng);
    let dragging = false;
    let pendingVal = null;
    let rafId = null;

    function computeFromClientX(clientX) {
      const rect = rng.getBoundingClientRect ? rng.getBoundingClientRect() : null;
      if (!rect || !rect.width) return null;
      const min = Number.isFinite(Number(rng.min)) ? Number(rng.min) : 0;
      const max = Number.isFinite(Number(rng.max)) ? Number(rng.max) : 100;
      const step = Number(rng.step) > 0 ? Number(rng.step) : 1;
      const ratio = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
      let next = min + ratio * (max - min);
      next = Math.round((next - min) / step) * step + min;
      next = Math.max(min, Math.min(max, next));
      const decimals = (String(step).split(".")[1] || "").length;
      return Number(next.toFixed(decimals));
    }

    function flush() {
      rafId = null;
      if (pendingVal === null) return;
      const v = pendingVal;
      pendingVal = null;
      if (onLive) onLive(v);
    }

    function schedule(v) {
      pendingVal = v;
      rng.value = String(v);
      updateRangeFill(rng);
      if (rafId === null) {
        if (typeof requestAnimationFrame === "function") rafId = requestAnimationFrame(flush);
        else flush();
      }
    }

    rng.addEventListener("pointerdown", (e) => {
      if (e.button !== undefined && e.button !== 0) return;
      e.stopPropagation();
      dragging = true;
      try { if (typeof rng.setPointerCapture === "function") rng.setPointerCapture(e.pointerId); } catch (_) {}
      const v = computeFromClientX(e.clientX);
      if (v !== null) schedule(v);
      e.preventDefault();
    });

    rng.addEventListener("pointermove", (e) => {
      if (!dragging) return;
      e.stopPropagation();
      const v = computeFromClientX(e.clientX);
      if (v !== null) schedule(v);
    });

    const endDrag = (e) => {
      if (!dragging) return;
      dragging = false;
      e.stopPropagation();
      try { if (typeof rng.releasePointerCapture === "function") rng.releasePointerCapture(e.pointerId); } catch (_) {}
      const v = computeFromClientX(e.clientX);
      if (v !== null) {
        rng.value = String(v);
        updateRangeFill(rng);
        pendingVal = null;
        if (onLive) onLive(v);
        if (onCommit) onCommit(v);
      } else {
        flush();
        if (onCommit) onCommit(Number(rng.value));
      }
    };
    rng.addEventListener("pointerup", endDrag);
    rng.addEventListener("pointercancel", endDrag);

    rng.oninput = () => {
      const v = Number(rng.value);
      updateRangeFill(rng);
      if (onLive) onLive(v);
    };
    rng.onchange = () => {
      const v = Number(rng.value);
      updateRangeFill(rng);
      if (onLive) onLive(v);
      if (onCommit) onCommit(v);
    };
  }

  const CSS = `
    #sh-client-root {
      position: fixed; inset: 0; z-index: 2147483640;
      display: none; align-items: center; justify-content: center;
      background: rgba(5, 6, 10, 0.62);
      backdrop-filter: blur(var(--solas-blur, 18px));
      font-family: "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", system-ui, sans-serif !important;
      font-size: 13px !important; line-height: 1.35 !important; letter-spacing: normal !important;
      text-transform: none !important; text-align: left !important;
      color: var(--solas-text, #ededf0);
      -webkit-font-smoothing: antialiased;
    }
    @keyframes solasShellIn {
      from { opacity: 0; transform: translate3d(0, 6px, 0) scale(0.985); }
      to { opacity: 1; transform: translate3d(0, 0, 0) scale(1); }
    }
    #sh-client-root *, #sh-client-root :is(div, span, p, h1, h2, h3, button, input, select, textarea, label, aside, section, code) {
      box-sizing: border-box !important;
      font-family: "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", system-ui, sans-serif !important;
      letter-spacing: normal;
      text-shadow: none !important;
      text-transform: none;
    }
    #sh-client-root :is(.sh-badge, .sh-status-dot, .sh-group-lbl, .sh-tab-cnt, .sh-bind, code, #sh-res-readout, #sh-fps-diag-out) {
      font-family: "JetBrains Mono", "Cascadia Code", Consolas, monospace !important;
    }
    #sh-client-shell {
      position: relative;
      width: min(1060px, 94vw);
      height: min(700px, 90vh);
      max-width: 96vw;
      max-height: 94vh;
      border-radius: var(--solas-radius, 10px);
      border: 1px solid var(--solas-border-hi, rgba(255, 255, 255, 0.11));
      background: var(--solas-bg, #0d0e12);
      backdrop-filter: blur(var(--solas-blur, 18px));
      box-shadow: 0 28px 80px rgba(0, 0, 0, 0.68), inset 0 1px 0 rgba(255, 255, 255, 0.05);
      display: flex; flex-direction: column; overflow: hidden;
      contain: layout style;
      will-change: transform, opacity;
      animation: solasShellIn 150ms cubic-bezier(0.16, 1, 0.3, 1);
    }
    @supports not (zoom: 1) {
      #sh-client-shell {
        transform: scale(var(--solas-ui-scale, 1));
        transform-origin: center center;
      }
    }
    #solas-shell-wallpaper {
      position: absolute; inset: 0; z-index: 0; pointer-events: none;
      background-size: cover; background-position: center;
      display: none;
    }
    #sh-client-shell.solas-has-wallpaper .sh-sidebar { background: rgba(10, 12, 16, 0.56); }
    #sh-client-shell.solas-has-wallpaper .sh-card { background: rgba(16, 18, 24, 0.62); }
    #sh-client-shell.solas-has-wallpaper .sh-subpanel,
    #sh-client-shell.solas-has-wallpaper .solas-preset-btn { background: rgba(14, 16, 22, 0.58); }
    .sh-topbar, .sh-main { position: relative; z-index: 1; }
    .sh-topbar {
      height: 48px; flex: none;
      display: flex; align-items: center; gap: 10px;
      padding: 0 14px;
      background: rgba(255, 255, 255, 0.015);
      border-bottom: 1px solid var(--solas-border, rgba(255, 255, 255, 0.08));
    }
    .sh-brand {
      display: flex; align-items: center; gap: 8px;
      color: var(--solas-text, #ededf0);
      font-size: 12.5px !important; font-weight: 600 !important; line-height: 1.2 !important;
      letter-spacing: 0.16em !important; text-transform: uppercase !important;
      white-space: nowrap !important;
    }
    .sh-brand svg { color: var(--solas-accent, #ededf0); }
    .sh-badge {
      font-family: "JetBrains Mono", "Cascadia Code", Consolas, monospace;
      font-size: 10px; font-weight: 500; letter-spacing: 0.02em;
      padding: 2px 6px; border-radius: 5px;
      background: rgba(255, 255, 255, 0.04);
      border: 1px solid var(--solas-border, rgba(255, 255, 255, 0.08));
      color: var(--solas-muted, #9a9aa6);
      text-transform: none;
    }
    .sh-status-dot {
      display: inline-flex; align-items: center; gap: 5px;
      font-family: "JetBrains Mono", Consolas, monospace;
      font-size: 10px; color: var(--solas-muted, #9a9aa6);
    }
    .sh-status-dot::before {
      content: ""; width: 6px; height: 6px; border-radius: 50%;
      background: var(--solas-accent, #ededf0);
    }
    .sh-search-wrap {
      position: relative; flex: 1; max-width: 260px; margin-left: auto;
      display: flex; align-items: center;
    }
    .sh-search-wrap svg {
      position: absolute; left: 9px; color: var(--solas-dim, #5e5e69); pointer-events: none;
    }
    .sh-search {
      width: 100%; height: 28px;
      background: rgba(0, 0, 0, 0.28);
      border: 1px solid var(--solas-border, rgba(255, 255, 255, 0.08));
      border-radius: calc(var(--solas-radius, 10px) * 0.6); padding: 0 10px 0 28px;
      color: var(--solas-text, #ededf0); font-size: 12px; outline: none;
      transition: border-color 0.14s ease;
    }
    .sh-search::placeholder { color: var(--solas-dim, #5e5e69); }
    .sh-search:focus { border-color: var(--solas-border-hi, rgba(255, 255, 255, 0.2)); }
    .sh-main { flex: 1; display: flex; min-height: 0; }
    .sh-sidebar {
      width: 192px; flex: none; padding: 10px 8px;
      border-right: 1px solid var(--solas-border, rgba(255, 255, 255, 0.08));
      background: var(--solas-sidebar, #0e0e11);
      display: flex; flex-direction: column; gap: 2px; overflow-y: auto;
    }
    .sh-group-lbl {
      padding: 8px 10px 4px !important; margin: 0 !important;
      font-family: "JetBrains Mono", Consolas, monospace !important;
      font-size: 9.5px !important; font-weight: 600 !important; line-height: 1.2 !important;
      letter-spacing: 0.09em !important;
      color: var(--solas-dim, #5e5e69); text-transform: uppercase !important;
    }
    .sh-group-lbl:first-child { padding-top: 2px !important; }
    .sh-tab {
      position: relative; display: flex !important; align-items: center !important; gap: 9px !important;
      height: 32px !important; min-height: 32px !important; padding: 0 10px !important; margin: 0 !important;
      border-radius: calc(var(--solas-radius, 10px) * 0.6) !important; border: 1px solid transparent !important;
      background: transparent; color: var(--solas-muted, #9a9aa6);
      font-size: 12.5px !important; font-weight: 500 !important; line-height: 1.2 !important;
      cursor: pointer; text-align: left !important; white-space: nowrap !important;
      width: 100% !important; min-width: 0 !important; box-shadow: none !important;
      transition: background 0.12s ease, color 0.12s ease;
    }
    .sh-tab > span {
      font-size: 12.5px !important; line-height: 1.2 !important;
      white-space: nowrap !important; overflow: hidden !important; text-overflow: ellipsis !important;
    }
    .sh-tab:hover { background: rgba(255, 255, 255, 0.035); color: var(--solas-text, #ededf0); }
    .sh-tab.active {
      background: var(--solas-accent-soft, rgba(255, 255, 255, 0.08));
      color: var(--solas-text, #ededf0); font-weight: 600 !important;
    }
    .sh-tab.active::before {
      content: ""; position: absolute; left: 0; top: 6px; bottom: 6px; width: 2px;
      border-radius: 2px; background: var(--solas-accent, #ededf0);
    }
    .sh-tab.active svg { color: var(--solas-accent, #ededf0); }
    .sh-tab-cnt {
      margin-left: auto !important; flex: none !important;
      font-family: "JetBrains Mono", Consolas, monospace !important;
      font-size: 10px !important; line-height: 1 !important; color: var(--solas-dim, #5e5e69);
    }
    .sh-tab.active .sh-tab-cnt { color: var(--solas-muted, #9a9aa6); }
    .sh-content {
      flex: 1; padding: 16px 20px; overflow-y: auto;
      display: flex; flex-direction: column; gap: 12px;
      overscroll-behavior: contain;
    }
    .sh-sec-head {
      display: flex; align-items: baseline; justify-content: space-between;
      padding-bottom: 10px;
      border-bottom: 1px solid var(--solas-border, rgba(255, 255, 255, 0.08));
    }
    .sh-sec-head h2 { margin: 0 !important; padding: 0 !important; font-size: 15px !important; font-weight: 600 !important; line-height: 1.25 !important; letter-spacing: -0.01em !important; color: var(--solas-text, #ededf0); text-transform: none !important; }
    .sh-sec-head span { font-size: 11.5px !important; line-height: 1.3 !important; color: var(--solas-muted, #9a9aa6); }
    .sh-grid {
      display: grid; grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 9px; align-content: start;
    }
    .sh-card {
      border-radius: max(0px, calc(var(--solas-radius, 10px) - 2px));
      border: 1px solid var(--solas-border, rgba(255, 255, 255, 0.07));
      background: var(--solas-surface, #14151a);
      padding: 11px 13px;
      transition: border-color 110ms ease, background 110ms ease;
      contain: layout style;
    }
    .sh-card:hover { background: var(--solas-surface-hover, #191b22); border-color: rgba(255, 255, 255, 0.13); }
    .sh-card.on {
      background: var(--solas-surface-on, #181a21);
      border-color: var(--solas-border-hi, rgba(255, 255, 255, 0.18));
    }
    #sh-client-root input[type="range"] {
      -webkit-appearance: none !important; appearance: none !important;
      width: 148px; height: 18px; margin: 0; padding: 0;
      background: transparent !important; border: none !important; outline: none !important;
      cursor: pointer !important; touch-action: none !important; user-select: none !important;
      --solas-pct: 50%;
    }
    #sh-client-root input[type="range"]::-webkit-slider-runnable-track {
      height: 5px; border-radius: 999px;
      background: linear-gradient(90deg, var(--solas-accent, #f59e0b) var(--solas-pct), rgba(255,255,255,0.16) var(--solas-pct));
    }
    #sh-client-root input[type="range"]::-webkit-slider-thumb {
      -webkit-appearance: none !important; appearance: none !important;
      width: 14px; height: 14px; margin-top: -4.5px; border-radius: 50%;
      background: #ffffff; border: 2px solid var(--solas-accent, #f59e0b);
      box-shadow: 0 1px 6px rgba(0, 0, 0, 0.55);
      transition: transform 90ms ease;
    }
    #sh-client-root input[type="range"]:hover::-webkit-slider-thumb,
    #sh-client-root input[type="range"]:active::-webkit-slider-thumb {
      transform: scale(1.16);
    }
    #sh-client-root input[type="range"]::-moz-range-track {
      height: 5px; border-radius: 999px; background: rgba(255,255,255,0.16);
    }
    #sh-client-root input[type="range"]::-moz-range-thumb {
      width: 14px; height: 14px; border-radius: 50%;
      background: #ffffff; border: 2px solid var(--solas-accent, #f59e0b);
      box-shadow: 0 1px 6px rgba(0, 0, 0, 0.55);
    }
    .sh-anticheat-alert {
      border-radius: 8px;
      border: 1px solid rgba(248, 113, 113, 0.65);
      background: rgba(153, 27, 27, 0.24);
      color: #fecaca;
      padding: 10px 12px;
      font-size: 12px; line-height: 1.45;
    }
    .sh-anticheat-alert b { color: #fca5a5; }
    .sh-card.span-2 { grid-column: 1 / -1; }
    .sh-card-row { display: flex; align-items: center; gap: 8px; }
    .sh-card-info { flex: 1; min-width: 0; }
    .sh-card-title { font-size: 13px !important; font-weight: 600 !important; line-height: 1.3 !important; color: var(--solas-text, #ededf0); letter-spacing: -0.01em !important; }
    .sh-card-desc { font-size: 11px !important; line-height: 1.38 !important; color: var(--solas-muted, #9a9aa6); margin-top: 2px !important; }
    .sh-bind {
      height: 22px; min-width: 34px; padding: 0 7px; border-radius: 5px;
      border: 1px solid var(--solas-border, rgba(255, 255, 255, 0.1));
      background: rgba(255, 255, 255, 0.025);
      color: var(--solas-muted, #9a9aa6);
      font-family: "JetBrains Mono", Consolas, monospace;
      font-size: 10px; font-weight: 500; cursor: pointer;
      display: inline-flex; align-items: center; justify-content: center;
      transition: border-color 0.12s, color 0.12s;
    }
    .sh-bind:hover { border-color: var(--solas-border-hi); color: var(--solas-text); }
    .sh-bind.recording { border-color: var(--solas-accent); color: var(--solas-accent); }
    .sh-gear {
      width: 24px; height: 24px; border-radius: 5px;
      border: 1px solid transparent; background: transparent;
      color: var(--solas-muted, #9a9aa6); cursor: pointer;
      display: inline-flex; align-items: center; justify-content: center;
    }
    .sh-gear:hover { background: rgba(255, 255, 255, 0.06); color: var(--solas-text, #ededf0); border-color: var(--solas-border); }
    .sh-switch { position: relative; width: 32px; height: 18px; flex: none; }
    .sh-switch input { opacity: 0; width: 0; height: 0; position: absolute; }
    .sh-slider {
      position: absolute; inset: 0; border-radius: 999px;
      background: rgba(255, 255, 255, 0.08);
      border: 1px solid var(--solas-border, rgba(255, 255, 255, 0.1));
      cursor: pointer; transition: background 0.16s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.16s;
    }
    .sh-slider::before {
      content: ""; position: absolute; width: 12px; height: 12px; left: 2px; top: 2px;
      border-radius: 50%; background: var(--solas-muted, #9a9aa6);
      transition: transform 0.16s cubic-bezier(0.16, 1, 0.3, 1), background 0.16s;
    }
    .sh-switch input:checked + .sh-slider {
      background: var(--solas-accent, #ededf0);
      border-color: var(--solas-accent, #ededf0);
    }
    .sh-switch input:checked + .sh-slider::before {
      transform: translateX(14px);
      background: var(--solas-accent-ink, #09090b);
    }
    .sh-drawer {
      margin-top: 10px; padding-top: 10px;
      border-top: 1px solid var(--solas-border, rgba(255, 255, 255, 0.08));
      display: flex; flex-direction: column; gap: 8px;
    }
    .sh-setting-row { display: flex; align-items: center; justify-content: space-between; gap: 10px; font-size: 12px; color: var(--solas-muted, #9a9aa6); }
    .sh-input {
      background: rgba(0, 0, 0, 0.32);
      border: 1px solid var(--solas-border, rgba(255, 255, 255, 0.1));
      border-radius: calc(var(--solas-radius, 10px) * 0.6); padding: 5px 8px;
      color: var(--solas-text, #ededf0); font-size: 12px; outline: none;
    }
    .sh-input:focus { border-color: var(--solas-border-hi, rgba(255, 255, 255, 0.25)); }
    .sh-btn {
      height: 28px; padding: 0 11px; border-radius: calc(var(--solas-radius, 10px) * 0.6);
      border: 1px solid var(--solas-border, rgba(255, 255, 255, 0.1));
      background: rgba(255, 255, 255, 0.04);
      color: var(--solas-text, #ededf0);
      font-size: 11.5px; font-weight: 500; cursor: pointer;
      display: inline-flex; align-items: center; justify-content: center; gap: 6px;
      transition: background 0.12s, border-color 0.12s;
    }
    .sh-btn:hover { background: rgba(255, 255, 255, 0.09); border-color: var(--solas-border-hi); }
    .sh-btn-sm { height: 25px; padding: 0 9px; font-size: 11px; }
    .sh-btn-xs { height: 22px; padding: 0 7px; font-size: 10.5px; }
    .sh-btn-gold {
      background: var(--solas-accent, #ededf0);
      border-color: var(--solas-accent, #ededf0);
      color: var(--solas-accent-ink, #09090b);
      font-weight: 600;
    }
    .sh-btn-gold:hover { filter: brightness(0.92); background: var(--solas-accent, #ededf0); }
    .sh-subpanel {
      background: rgba(0, 0, 0, 0.24);
      border: 1px solid var(--solas-border, rgba(255, 255, 255, 0.08));
      border-radius: max(0px, calc(var(--solas-radius, 10px) - 3px)); padding: 10px;
    }
    .solas-preset-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 8px; }
    .solas-preset-btn {
      display: flex; align-items: center; gap: 9px; padding: 9px 10px;
      border-radius: max(0px, calc(var(--solas-radius, 10px) - 3px)); border: 1px solid var(--solas-border);
      background: var(--solas-surface); color: var(--solas-text);
      font-size: 12px; font-weight: 500; cursor: pointer; text-align: left;
    }
    .solas-preset-btn:hover { background: var(--solas-surface-hover); }
    .solas-preset-btn.active { border-color: var(--solas-accent); background: var(--solas-accent-soft); }
    .solas-swatch { width: 18px; height: 18px; border-radius: 5px; border: 1px solid rgba(255,255,255,0.2); flex: none; }
    .solas-dropzone {
      border: 1px dashed var(--solas-border-hi, rgba(255,255,255,0.2));
      border-radius: max(0px, calc(var(--solas-radius, 10px) - 3px)); padding: 16px; text-align: center; cursor: pointer;
      background: rgba(255,255,255,0.015); color: var(--solas-muted);
      font-size: 12px; display: flex; flex-direction: column; align-items: center; gap: 6px;
      transition: border-color 0.14s, background 0.14s;
    }
    .solas-dropzone:hover, .solas-dropzone.drag {
      border-color: var(--solas-accent); background: var(--solas-accent-soft); color: var(--solas-text);
    }
    #sh-corner-dock {
      position: fixed; bottom: 12px; right: 12px; z-index: 2147483000;
      display: flex; align-items: center; gap: 6px;
    }
    #sh-feedback-btn, #sh-hint-pill {
      height: 26px !important; padding: 0 10px !important; border-radius: 999px !important;
      background: var(--solas-bg, rgba(11, 11, 13, 0.88)) !important;
      border: 1px solid var(--solas-border-hi, rgba(255, 255, 255, 0.14)) !important;
      color: var(--solas-muted, #9a9aa6) !important;
      font-family: "JetBrains Mono", Consolas, monospace !important;
      font-size: 10.5px !important; font-weight: 500 !important; letter-spacing: 0.05em !important;
      line-height: 1 !important; text-transform: uppercase !important;
      display: inline-flex !important; align-items: center !important; gap: 6px !important;
      cursor: pointer; backdrop-filter: blur(var(--solas-blur, 10px));
      transition: color 0.12s, border-color 0.12s;
    }
    #sh-feedback-btn:hover, #sh-hint-pill:hover {
      color: var(--solas-text, #ededf0) !important;
      border-color: var(--solas-accent, #ededf0) !important;
    }
    #sh-hint-pill b { color: var(--solas-accent, #ededf0); font-weight: 600 !important; }
    #sh-feedback-modal {
      position: fixed; inset: 0; z-index: 2147483645;
      display: none; align-items: center; justify-content: center; padding: 16px;
      background: rgba(4, 4, 7, 0.62); backdrop-filter: blur(var(--solas-blur, 6px));
      font-family: "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", system-ui, sans-serif !important;
    }
    #sh-feedback-modal *, #sh-feedback-modal :is(div, span, h3, label, input, select, textarea, button) {
      box-sizing: border-box !important;
      font-family: "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", system-ui, sans-serif !important;
      letter-spacing: normal; text-shadow: none !important; text-transform: none;
    }
    .sh-fb-panel {
      width: min(440px, 94vw);
      background: var(--solas-bg, #0b0b0d);
      border: 1px solid var(--solas-border-hi, rgba(255, 255, 255, 0.16));
      border-radius: var(--solas-radius, 10px);
      box-shadow: 0 24px 64px rgba(0, 0, 0, 0.72);
      color: var(--solas-text, #ededf0);
      padding: 16px; display: flex; flex-direction: column; gap: 10px;
    }
    .sh-fb-head {
      display: flex; align-items: center; justify-content: space-between;
      padding-bottom: 8px; border-bottom: 1px solid var(--solas-border, rgba(255, 255, 255, 0.08));
    }
    .sh-fb-head h3 { margin: 0 !important; font-size: 14px !important; font-weight: 600 !important; color: var(--solas-text, #ededf0); }
    .sh-fb-lbl { font-size: 11.5px !important; font-weight: 500 !important; color: var(--solas-muted, #9a9aa6); margin-bottom: 4px; display: block; }
    .sh-fb-status { font-size: 11.5px !important; min-height: 16px; color: var(--solas-muted, #9a9aa6); }
    .sh-fb-status.err { color: #f87171 !important; }
    .sh-fb-status.ok { color: #4ade80 !important; }
    .sh-content::-webkit-scrollbar, .sh-sidebar::-webkit-scrollbar { width: 5px; }
    .sh-content::-webkit-scrollbar-thumb, .sh-sidebar::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.12); border-radius: 999px; }
    .solas-color-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(130px, 1fr)); gap: 8px; margin-bottom: 10px; }
    .solas-slider-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 10px; }

    #sh-client-shell.sh-wide .sh-sidebar { width: 208px; }
    #sh-client-shell.sh-wide .sh-content { padding: 18px 22px; }
    #sh-client-shell.sh-ultrawide .sh-grid { grid-template-columns: repeat(3, minmax(0, 1fr)); }

    #sh-client-shell.sh-compact .sh-grid { grid-template-columns: 1fr; }
    #sh-client-shell.sh-compact .sh-sidebar { width: 152px; padding: 8px 6px; }
    #sh-client-shell.sh-compact .solas-preset-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
    #sh-client-shell.sh-compact .sh-search-wrap { max-width: 190px; }

    #sh-client-shell.sh-mini .sh-topbar { height: 42px; padding: 0 10px; gap: 6px; }
    #sh-client-shell.sh-mini .sh-status-dot,
    #sh-client-shell.sh-mini .sh-sec-head span { display: none; }
    #sh-client-shell.sh-mini .sh-sidebar { width: 122px; }
    #sh-client-shell.sh-mini .sh-tab { font-size: 11.5px; padding: 0 7px; gap: 6px; }
    #sh-client-shell.sh-mini .sh-tab-cnt { display: none; }
    #sh-client-shell.sh-mini .sh-content { padding: 10px 12px; }
    #sh-client-shell.sh-mini .solas-preset-grid { grid-template-columns: 1fr; }

    #sh-client-shell.sh-short .sh-topbar { height: 40px; }
    #sh-client-shell.sh-short .sh-tab { height: 27px; }
    #sh-client-shell.sh-short .sh-content { padding: 10px 14px; gap: 8px; }

    @media (max-width: 860px) {
      #sh-client-shell .sh-grid { grid-template-columns: 1fr; }
      #sh-client-shell .sh-sidebar { width: 152px; padding: 8px 6px; }
      #sh-client-shell .solas-preset-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
      #sh-client-shell .sh-search-wrap { max-width: 190px; }
    }
    @media (max-width: 640px) {
      #sh-client-shell .sh-topbar { height: 42px; padding: 0 10px; gap: 6px; }
      #sh-client-shell .sh-status-dot,
      #sh-client-shell .sh-sec-head span { display: none; }
      #sh-client-shell .sh-sidebar { width: 122px; }
      #sh-client-shell .sh-tab { font-size: 11.5px; padding: 0 7px; gap: 6px; }
      #sh-client-shell .sh-tab-cnt { display: none; }
      #sh-client-shell .sh-content { padding: 10px 12px; }
      #sh-client-shell .solas-preset-grid { grid-template-columns: 1fr; }
    }
    @media (max-height: 600px) {
      #sh-client-shell { height: 94vh; }
      #sh-client-shell .sh-topbar { height: 40px; }
      #sh-client-shell .sh-tab { height: 27px; }
      #sh-client-shell .sh-content { padding: 10px 14px; gap: 8px; }
    }
  `;

  function ensureGuiStyles() {
    if (styleEl && styleEl.isConnected) return;
    const p = document.head || document.documentElement;
    if (!p) return;
    styleEl = document.createElement("style");
    styleEl.id = "sh-client-gui-css";
    styleEl.textContent = CSS;
    p.appendChild(styleEl);
  }

  function renderModCard(mod) {
    const card = document.createElement("div");
    const hasDrawer = (Array.isArray(mod.settings) && mod.settings.length > 0) || typeof mod.renderCustomPanel === "function";
    const autoExpand = (mod.section === "shell_helper" && !searchQuery) || (mod.section === "friends" && !searchQuery) || (mod.section === "spotify" && !searchQuery && mod.id === "spotify-player") || (mod.section === "fun" && mod.id === "troll-redeemer");
    const isExpanded = expandedCards.has(mod.id) || autoExpand;
    const spanFull = isExpanded || mod.section === "shell_helper" || mod.section === "friends" || mod.section === "spotify" || mod.id === "troll-redeemer";

    card.className = "sh-card" + (mod.enabled ? " on" : "") + (spanFull ? " span-2" : "");
    card.setAttribute("data-mod-id", mod.id);

    const row = document.createElement("div");
    row.className = "sh-card-row";

    const info = document.createElement("div");
    info.className = "sh-card-info";
    info.innerHTML = `<div class="sh-card-title">${mod.name}</div><div class="sh-card-desc">${mod.description}</div>`;
    row.appendChild(info);

    const bindBtn = document.createElement("button");
    bindBtn.type = "button";
    bindBtn.className = "sh-bind";
    bindBtn.textContent = mod.bind ? R.formatKeyCode(mod.bind) : "—";
    bindBtn.title = "Click to bind hotkey (Esc/Backspace to clear)";
    bindBtn.onclick = () => {
      bindBtn.textContent = "...";
      bindBtn.classList.add("recording");
      R.startBindCapture((code) => {
        R.setBind(mod.id, code);
        renderContent();
      });
    };
    row.appendChild(bindBtn);

    if (hasDrawer) {
      const gear = document.createElement("button");
      gear.type = "button";
      gear.className = "sh-gear";
      gear.innerHTML = SOLAS_ICONS.sliders;
      gear.title = "Configure settings";
      gear.onclick = () => {
        if (expandedCards.has(mod.id)) expandedCards.delete(mod.id);
        else expandedCards.add(mod.id);
        renderContent();
      };
      row.appendChild(gear);
    }

    if (mod.kind === "action") {
      const actBtn = document.createElement("button");
      actBtn.type = "button";
      actBtn.className = "sh-btn sh-btn-xs sh-btn-gold";
      actBtn.textContent = "Run";
      actBtn.onclick = () => R.setEnabled(mod.id, true);
      row.appendChild(actBtn);
    } else {
      const sw = document.createElement("label");
      sw.className = "sh-switch";
      sw.innerHTML = `<input type="checkbox" ${mod.enabled ? "checked" : ""}><span class="sh-slider"></span>`;
      sw.querySelector("input").onchange = (e) => {
        const next = e.target.checked;
        card.classList.toggle("on", next);
        R.setEnabled(mod.id, next, true);
      };
      row.appendChild(sw);
    }

    card.appendChild(row);

    if (hasDrawer && isExpanded) {
      const drawer = document.createElement("div");
      drawer.className = "sh-drawer";
      (mod.settings || []).forEach((s) => {
        const sr = document.createElement("div");
        sr.className = "sh-setting-row";
        const val = mod.values[s.key] ?? s.def;
        sr.innerHTML = `<span>${s.label}</span>`;
        if (s.type === "bool") {
          const inp = document.createElement("input");
          inp.type = "checkbox";
          inp.checked = !!val;
          inp.onchange = () => R.setValue(mod.id, s.key, inp.checked);
          sr.appendChild(inp);
        } else if (s.type === "range") {
          const box = document.createElement("div");
          box.style.cssText = "display:flex;align-items:center;gap:8px;";
          const rng = document.createElement("input");
          rng.type = "range";
          rng.min = s.min; rng.max = s.max; rng.step = s.step; rng.value = val;
          const lbl = document.createElement("span");
          lbl.style.cssText = "min-width:38px;text-align:right;font-family:'JetBrains Mono',monospace;font-size:11px;color:var(--solas-accent);";
          lbl.textContent = String(val);
          attachSmoothSlider(
            rng,
            (v) => { lbl.textContent = String(v); R.setValue(mod.id, s.key, v); },
            (v) => { lbl.textContent = String(v); R.setValue(mod.id, s.key, v); }
          );
          box.append(rng, lbl);
          sr.appendChild(box);
        } else if (s.type === "color") {
          const inp = document.createElement("input");
          inp.type = "color";
          inp.value = val;
          inp.onchange = () => R.setValue(mod.id, s.key, inp.value);
          sr.appendChild(inp);
        } else if (s.type === "select") {
          const sel = document.createElement("select");
          sel.className = "sh-input";
          sel.innerHTML = (s.options || []).map((o) => `<option value="${o.v}">${o.l}</option>`).join("");
          sel.value = val;
          sel.onchange = () => R.setValue(mod.id, s.key, sel.value);
          sr.appendChild(sel);
        } else {
          const inp = document.createElement("input");
          inp.className = "sh-input";
          inp.type = "text";
          inp.value = String(val || "");
          inp.style.width = "210px";
          inp.onchange = () => R.setValue(mod.id, s.key, inp.value);
          sr.appendChild(inp);
        }
        drawer.appendChild(sr);
      });
      if (typeof mod.renderCustomPanel === "function") {
        try { mod.renderCustomPanel(drawer, mod); } catch (e) { window.__shErr("gui.panel." + mod.id, e); }
      }
      card.appendChild(drawer);
    }

    return card;
  }

  function renderThemesSection(container) {
    if (!T) return;
    const st = T.getState();

    // 1. Minimalist Presets
    const presetCard = document.createElement("div");
    presetCard.className = "sh-card span-2";
    presetCard.innerHTML = `
      <div class="sh-card-title" style="margin-bottom:8px;">Client Presets</div>
      <div class="solas-preset-grid">
        ${Object.entries(T.PRESETS).map(([id, p]) => `
          <button type="button" class="solas-preset-btn ${st.preset === id ? "active" : ""}" data-preset="${id}">
            <span class="solas-swatch" style="background:linear-gradient(135deg, ${p.vars.bg} 50%, ${p.vars.accent} 50%);"></span>
            <span>${p.name}</span>
          </button>
        `).join("")}
      </div>
    `;
    presetCard.querySelectorAll("[data-preset]").forEach((btn) => {
      btn.onclick = () => {
        T.applyPreset(btn.dataset.preset);
        renderContent();
      };
    });
    container.appendChild(presetCard);

    // 2. Multi-Format Theme & Wallpaper Uploader
    const uploadCard = document.createElement("div");
    uploadCard.className = "sh-card span-2";
    uploadCard.innerHTML = `
      <div class="sh-card-title" style="margin-bottom:4px;">Theme & Wallpaper Uploader</div>
      <div class="sh-card-desc" style="margin-bottom:10px;">Upload Shell Shockers <code>.css</code> stylesheets, Solas <code>.json</code> theme packages, or <code>.png/.jpg/.webp</code> background wallpapers.</div>
      <div class="solas-dropzone" id="solas-dropzone">
        ${SOLAS_ICONS.upload}
        <div><b style="color:var(--solas-text);">Drop .css, .json, or image files here</b> or click to browse</div>
        <input type="file" id="solas-file-input" accept=".css,.json,image/*" multiple style="display:none;">
      </div>
      <div style="display:flex;gap:6px;margin-top:10px;flex-wrap:wrap;">
        <input id="solas-url-inp" class="sh-input" placeholder="Import .css or .json from URL..." style="flex:1;min-width:180px;">
        <button type="button" class="sh-btn" id="solas-url-btn">Fetch URL</button>
      </div>
      <div style="margin-top:10px;">
        <div style="display:flex;gap:6px;margin-bottom:6px;">
          <input id="solas-raw-name" class="sh-input" placeholder="Custom CSS Theme Name" style="width:200px;">
          <button type="button" class="sh-btn sh-btn-gold" id="solas-raw-add">Add CSS Theme</button>
        </div>
        <textarea id="solas-raw-css" class="sh-input" rows="3" style="width:100%;font-family:'JetBrains Mono',Consolas,monospace;" placeholder="/* Paste custom CSS stylesheet here */"></textarea>
      </div>
    `;
    container.appendChild(uploadCard);

    const dropzone = uploadCard.querySelector("#solas-dropzone");
    const fileInput = uploadCard.querySelector("#solas-file-input");

    function handleFiles(files) {
      Array.from(files || []).forEach((file) => {
        const name = file.name || "theme";
        if (/^image\//i.test(file.type) || /\.(png|jpe?g|webp|gif)$/i.test(name)) {
          const reader = new FileReader();
          reader.onload = () => {
            T.setWallpaper(reader.result);
            if (window.__shToast) window.__shToast(`Wallpaper applied: ${name}`, { type: "ok" });
            renderContent();
          };
          reader.readAsDataURL(file);
        } else {
          const reader = new FileReader();
          reader.onload = () => {
            const text = String(reader.result || "");
            if (/\.json$/i.test(name)) {
              try {
                T.importJsonTheme(text, name.replace(/\.json$/i, ""));
                if (window.__shToast) window.__shToast(`Imported theme: ${name}`, { type: "ok" });
              } catch (err) {
                if (window.__shToast) window.__shToast(`Invalid JSON theme: ${err.message}`, { type: "err" });
              }
            } else {
              T.addCssTheme(name.replace(/\.css$/i, ""), text, true);
              if (window.__shToast) window.__shToast(`Uploaded & enabled CSS: ${name}`, { type: "ok" });
            }
            renderContent();
          };
          reader.readAsText(file);
        }
      });
    }

    dropzone.onclick = () => fileInput.click();
    fileInput.onchange = () => handleFiles(fileInput.files);
    dropzone.addEventListener("dragover", (e) => { e.preventDefault(); dropzone.classList.add("drag"); });
    dropzone.addEventListener("dragleave", () => dropzone.classList.remove("drag"));
    dropzone.addEventListener("drop", (e) => {
      e.preventDefault();
      dropzone.classList.remove("drag");
      if (e.dataTransfer && e.dataTransfer.files) handleFiles(e.dataTransfer.files);
    });

    uploadCard.querySelector("#solas-url-btn").onclick = async () => {
      const url = uploadCard.querySelector("#solas-url-inp").value.trim();
      if (!url) return;
      try {
        const res = await fetch(url);
        if (!res.ok) throw new Error("HTTP " + res.status);
        const text = await res.text();
        const seg = url.split("/").pop().split("?")[0] || "URL Theme";
        if (/\.json$/i.test(seg) || text.trim().startsWith("{")) {
          T.importJsonTheme(text, seg);
        } else {
          T.addCssTheme(seg.replace(/\.css$/i, ""), text, true);
        }
        uploadCard.querySelector("#solas-url-inp").value = "";
        if (window.__shToast) window.__shToast(`Loaded theme from URL`, { type: "ok" });
        renderContent();
      } catch (err) {
        if (window.__shToast) window.__shToast(`Failed to fetch theme: ${err.message}`, { type: "err" });
      }
    };

    uploadCard.querySelector("#solas-raw-add").onclick = () => {
      const css = uploadCard.querySelector("#solas-raw-css").value;
      if (!css.trim()) return;
      const name = uploadCard.querySelector("#solas-raw-name").value.trim() || "Custom Stylesheet";
      T.addCssTheme(name, css, true);
      uploadCard.querySelector("#solas-raw-css").value = "";
      uploadCard.querySelector("#solas-raw-name").value = "";
      if (window.__shToast) window.__shToast(`Added theme: ${name}`, { type: "ok" });
      renderContent();
    };

    // 3. Live Customizer, Wallpaper Controls & Export
    const customCard = document.createElement("div");
    customCard.className = "sh-card span-2";
    const parsePx = (raw, fb) => { const n = parseInt(raw, 10); return Number.isFinite(n) ? n : fb; };
    const blurNum = parsePx(st.vars.blur, 18);
    const radNum = parsePx(st.vars.radius, 10);
    const bgOpPct = Math.round((Number.isFinite(Number(st.bgOpacity)) ? Number(st.bgOpacity) : 1) * 100);
    const wpPct = Math.round((Number.isFinite(Number(st.wallpaperOpacity)) ? Number(st.wallpaperOpacity) : 0.35) * 100);
    customCard.innerHTML = `
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:8px;">
        <div class="sh-card-title">Live Customizer & Wallpaper</div>
        <button type="button" class="sh-btn sh-btn-sm sh-btn-gold" id="solas-export-theme">${SOLAS_ICONS.download} Export .solas.json</button>
      </div>
      <div class="solas-color-grid">
        <label class="sh-setting-row"><span>Accent</span><input type="color" data-cvar="accent" value="${/^#/.test(st.vars.accent) ? st.vars.accent : "#ededf0"}"></label>
        <label class="sh-setting-row"><span>Background</span><input type="color" data-cvar="bg" value="${/^#/.test(st.vars.bg) ? st.vars.bg : "#0b0b0d"}"></label>
        <label class="sh-setting-row"><span>Surface</span><input type="color" data-cvar="surface" value="${/^#/.test(st.vars.surface) ? st.vars.surface : "#141418"}"></label>
        <label class="sh-setting-row"><span>Text</span><input type="color" data-cvar="text" value="${/^#/.test(st.vars.text) ? st.vars.text : "#ededf0"}"></label>
      </div>
      <div class="solas-slider-grid">
        <div class="sh-setting-row"><span id="solas-rad-lbl">Corner Radius (${radNum}px)</span><input id="solas-rad-rng" type="range" min="0" max="24" step="1" value="${radNum}"></div>
        <div class="sh-setting-row"><span id="solas-blur-lbl">Glass Blur (${blurNum}px)</span><input id="solas-blur-rng" type="range" min="0" max="32" step="1" value="${blurNum}"></div>
        <div class="sh-setting-row"><span id="solas-bgop-lbl">Menu Opacity (${bgOpPct}%)</span><input id="solas-bgop-rng" type="range" min="35" max="100" step="1" value="${bgOpPct}"></div>
        <div class="sh-setting-row"><span id="solas-wpop-lbl">Wallpaper Opacity (${wpPct}%)${st.hasWallpaper ? "" : " — upload image above"}</span><input id="solas-wpop-rng" type="range" min="5" max="100" step="1" value="${wpPct}"></div>
        <div class="sh-setting-row">
          <span>Apply Wallpaper to Home Menu</span>
          <div style="display:flex;align-items:center;gap:6px;">
            <input type="checkbox" id="solas-wp-home" ${st.homeWallpaper ? "checked" : ""}>
            ${st.hasWallpaper ? `<button type="button" class="sh-btn sh-btn-xs" id="solas-wp-clear">Clear Image</button>` : ""}
          </div>
        </div>
      </div>
    `;
    customCard.querySelectorAll("[data-cvar]").forEach((inp) => {
      inp.oninput = () => T.setCustomVar(inp.dataset.cvar, inp.value);
    });
    const radLbl = customCard.querySelector("#solas-rad-lbl");
    const blurLbl = customCard.querySelector("#solas-blur-lbl");
    const bgOpLbl = customCard.querySelector("#solas-bgop-lbl");
    const wpOpLbl = customCard.querySelector("#solas-wpop-lbl");
    attachSmoothSlider(customCard.querySelector("#solas-rad-rng"), (v) => {
      T.setCustomVar("radius", v + "px");
      if (radLbl) radLbl.textContent = `Corner Radius (${v}px)`;
    });
    attachSmoothSlider(customCard.querySelector("#solas-blur-rng"), (v) => {
      T.setCustomVar("blur", v + "px");
      if (blurLbl) blurLbl.textContent = `Glass Blur (${v}px)`;
    });
    attachSmoothSlider(customCard.querySelector("#solas-bgop-rng"), (v) => {
      T.setBgOpacity(Number(v) / 100);
      if (bgOpLbl) bgOpLbl.textContent = `Menu Opacity (${v}%)`;
    });
    attachSmoothSlider(customCard.querySelector("#solas-wpop-rng"), (v) => {
      T.setWallpaperOpts({ opacity: Number(v) / 100 });
      if (wpOpLbl) wpOpLbl.textContent = `Wallpaper Opacity (${v}%)${T.getState().hasWallpaper ? "" : " — upload image above"}`;
    });
    customCard.querySelector("#solas-wp-home").onchange = function () { T.setWallpaperOpts({ homeWallpaper: this.checked }); };
    const clrBtn = customCard.querySelector("#solas-wp-clear");
    if (clrBtn) clrBtn.onclick = () => { T.setWallpaper(""); renderContent(); };
    customCard.querySelector("#solas-export-theme").onclick = () => {
      const data = T.exportThemePackage();
      const url = URL.createObjectURL(new Blob([data], { type: "application/json" }));
      const a = document.createElement("a");
      a.href = url;
      a.download = `solas-theme-${st.preset}.solas.json`;
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      if (window.__shToast) window.__shToast("Exported Solas theme package!", { type: "ok" });
    };
    container.appendChild(customCard);

    // 4. Uploaded CSS Themes List
    if (st.uploadedThemes.length) {
      st.uploadedThemes.forEach((item) => {
        const card = document.createElement("div");
        card.className = "sh-card span-2" + (item.enabled ? " on" : "");
        const row = document.createElement("div");
        row.className = "sh-card-row";
        row.innerHTML = `
          <div class="sh-card-info">
            <div class="sh-card-title">${item.name} <span class="sh-badge" style="margin-left:4px;">CSS</span></div>
            <div class="sh-card-desc">${item.css.length} chars</div>
          </div>
        `;
        const editBtn = document.createElement("button");
        editBtn.type = "button";
        editBtn.className = "sh-gear";
        editBtn.innerHTML = SOLAS_ICONS.sliders;
        editBtn.title = "Edit CSS";
        editBtn.onclick = () => {
          if (editingCssIds.has(item.id)) editingCssIds.delete(item.id);
          else editingCssIds.add(item.id);
          renderContent();
        };

        const dlBtn = document.createElement("button");
        dlBtn.type = "button";
        dlBtn.className = "sh-gear";
        dlBtn.innerHTML = SOLAS_ICONS.download;
        dlBtn.title = "Download .css";
        dlBtn.onclick = () => {
          const url = URL.createObjectURL(new Blob([item.css], { type: "text/css" }));
          const a = document.createElement("a");
          a.href = url;
          a.download = `${item.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}.css`;
          a.click();
        };

        const delBtn = document.createElement("button");
        delBtn.type = "button";
        delBtn.className = "sh-gear";
        delBtn.innerHTML = SOLAS_ICONS.trash;
        delBtn.title = "Delete theme";
        delBtn.onclick = () => { T.removeCssTheme(item.id); renderContent(); };

        const sw = document.createElement("label");
        sw.className = "sh-switch";
        sw.innerHTML = `<input type="checkbox" ${item.enabled ? "checked" : ""}><span class="sh-slider"></span>`;
        sw.querySelector("input").onchange = (e) => { T.toggleCssTheme(item.id, e.target.checked); renderContent(); };

        row.append(editBtn, dlBtn, delBtn, sw);
        card.appendChild(row);

        if (editingCssIds.has(item.id)) {
          const drawer = document.createElement("div");
          drawer.className = "sh-drawer";
          drawer.innerHTML = `
            <textarea class="sh-input" rows="5" style="width:100%;font-family:'JetBrains Mono',Consolas,monospace;">${item.css.replace(/</g, "&lt;")}</textarea>
            <div style="display:flex;justify-content:flex-end;">
              <button type="button" class="sh-btn sh-btn-sm sh-btn-gold">Save CSS Changes</button>
            </div>
          `;
          drawer.querySelector("button").onclick = () => {
            T.updateCssTheme(item.id, drawer.querySelector("textarea").value);
            if (window.__shToast) window.__shToast("Updated theme CSS", { type: "ok" });
          };
          card.appendChild(drawer);
        }
        container.appendChild(card);
      });
    }
  }

  function renderUserscriptsSection(container) {
    const blockedDisk = typeof GM.getBlockedScripts === "function" ? GM.getBlockedScripts() : [];
    if (lastAnticheatWarning || blockedDisk.length) {
      const alertCard = document.createElement("div");
      alertCard.className = "sh-card span-2 sh-anticheat-alert";
      const items = [];
      if (lastAnticheatWarning) items.push(lastAnticheatWarning);
      for (const b of blockedDisk) {
        if (!items.some((x) => x.name === b.name)) items.push(b);
      }
      alertCard.innerHTML = `
        <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:10px;">
          <div>
            <b>Solas Anti-Cheat Warning</b> — The following script(s) cannot be added because cheat/exploit signatures were detected:
            <ul style="margin:6px 0 0 18px;padding:0;">
              ${items.map((it) => `<li><b>${String(it.name).replace(/</g, "&lt;")}</b> — ${String((it.reasons || []).join("; ")).replace(/</g, "&lt;")}</li>`).join("")}
            </ul>
          </div>
          ${lastAnticheatWarning ? `<button type="button" class="sh-btn sh-btn-xs" id="sh-ac-dismiss">Dismiss</button>` : ""}
        </div>
      `;
      const disBtn = alertCard.querySelector("#sh-ac-dismiss");
      if (disBtn) disBtn.onclick = () => { lastAnticheatWarning = null; renderContent(); };
      container.appendChild(alertCard);
    }

    const installer = document.createElement("div");
    installer.className = "sh-card span-2 on";
    installer.innerHTML = `
      <div class="sh-card-title" style="margin-bottom:4px;">Tampermonkey Core Runtime (GM_* Engine)</div>
      <div class="sh-card-desc" style="margin-bottom:8px;">Paste any <code>==UserScript==</code> below, upload a <code>.user.js</code> file, or drop files in <code>userscripts/</code>. Protected by <b>Solas Anti-Cheat</b> (blocks aimbots, ESP, wallhacks, anti-bloom, and packet/WASM cheats).</div>
      <textarea id="sh-gm-code" class="sh-input" rows="5" style="width:100%;font-family:'JetBrains Mono',Consolas,monospace;margin-bottom:8px;" placeholder="// ==UserScript==&#10;// @name Custom Script&#10;// @match *://*.shellshock.io/*&#10;// ==/UserScript=="></textarea>
      <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;">
        <button type="button" class="sh-btn sh-btn-gold" id="sh-gm-install">Install & Run Script</button>
        <button type="button" class="sh-btn" id="sh-gm-upload">Upload .user.js</button>
        <input type="file" id="sh-gm-file" accept=".js,.user.js,text/javascript" style="display:none;">
        <button type="button" class="sh-btn" id="sh-gm-sample">Load Sample Script</button>
      </div>
    `;
    container.appendChild(installer);

    function handleInstall(code, filename) {
      if (!code || !code.trim()) return;
      const res = GM.install(code, { saveToDisk: !!window.__SH_NATIVE_CLIENT__, filename });
      if (res && res.blocked) {
        lastAnticheatWarning = { name: res.name, reasons: res.reasons };
        renderContent();
        return;
      }
      lastAnticheatWarning = null;
      installer.querySelector("#sh-gm-code").value = "";
      if (window.__shToast) window.__shToast(`Installed userscript: ${res.meta.name}`, { type: "ok" });
      renderContent();
    }

    installer.querySelector("#sh-gm-sample").onclick = () => {
      installer.querySelector("#sh-gm-code").value =
        `// ==UserScript==\n// @name         Solas Demo Script\n// @version      1.0\n// @description  Verifies GM_addStyle, GM_setValue, and GM_registerMenuCommand.\n// @match        *://*.shellshock.io/*\n// ==/UserScript==\nconst n = (GM_getValue("runs", 0) || 0) + 1;\nGM_setValue("runs", n);\nGM_addStyle("#sh-demo-badge{position:fixed;bottom:14px;left:14px;z-index:99999;background:#0b0b0d;color:#ededf0;padding:5px 10px;border-radius:6px;font:500 11px monospace;border:1px solid rgba(255,255,255,0.16);}");\nGM_registerMenuCommand("Ping Demo Script", () => GM_notification("Demo ran " + n + " time(s)"));`;
    };
    installer.querySelector("#sh-gm-install").onclick = () => {
      handleInstall(installer.querySelector("#sh-gm-code").value);
    };
    const fileInp = installer.querySelector("#sh-gm-file");
    installer.querySelector("#sh-gm-upload").onclick = () => fileInp.click();
    fileInp.onchange = () => {
      const f = fileInp.files && fileInp.files[0];
      if (!f) return;
      const reader = new FileReader();
      reader.onload = () => handleInstall(String(reader.result || ""), f.name);
      reader.readAsText(f);
      fileInp.value = "";
    };

    const scripts = GM.list();
    if (!scripts.length) {
      const empty = document.createElement("div");
      empty.className = "sh-card span-2";
      empty.innerHTML = `<div class="sh-card-desc">No custom userscripts installed yet.</div>`;
      container.appendChild(empty);
      return;
    }

    scripts.forEach((s) => {
      const card = document.createElement("div");
      card.className = "sh-card span-2" + (s.enabled ? " on" : "");
      const row = document.createElement("div");
      row.className = "sh-card-row";
      row.innerHTML = `
        <div class="sh-card-info">
          <div class="sh-card-title">${s.meta.name} <span class="sh-badge" style="margin-left:4px;">v${s.meta.version}</span></div>
          <div class="sh-card-desc">${s.meta.description || s.filename}</div>
        </div>
      `;
      const bindBtn = document.createElement("button");
      bindBtn.type = "button";
      bindBtn.className = "sh-bind";
      bindBtn.textContent = s.bind ? R.formatKeyCode(s.bind) : "—";
      bindBtn.onclick = () => {
        bindBtn.textContent = "...";
        bindBtn.classList.add("recording");
        R.startBindCapture((code) => { GM.setBind(s.id, code); renderContent(); });
      };
      const delBtn = document.createElement("button");
      delBtn.type = "button";
      delBtn.className = "sh-gear";
      delBtn.innerHTML = SOLAS_ICONS.trash;
      delBtn.title = "Uninstall userscript";
      delBtn.onclick = () => { GM.remove(s.id); renderContent(); };

      const sw = document.createElement("label");
      sw.className = "sh-switch";
      sw.innerHTML = `<input type="checkbox" ${s.enabled ? "checked" : ""}><span class="sh-slider"></span>`;
      sw.querySelector("input").onchange = (e) => { GM.setEnabled(s.id, e.target.checked); renderContent(); };

      row.append(bindBtn, delBtn, sw);
      card.appendChild(row);

      const cmds = GM.getMenuCommands(s.id);
      if (cmds.length) {
        const bar = document.createElement("div");
        bar.className = "sh-drawer";
        bar.style.flexDirection = "row";
        bar.style.flexWrap = "wrap";
        cmds.forEach((c) => {
          const b = document.createElement("button");
          b.type = "button";
          b.className = "sh-btn sh-btn-sm";
          b.textContent = c.caption;
          b.onclick = () => { try { c.fn(); } catch (err) { window.__shErr("gm.cmd", err); } };
          bar.appendChild(b);
        });
        card.appendChild(bar);
      }
      container.appendChild(card);
    });
  }

  function renderSidebar() {
    if (!rootEl) return;
    const sb = rootEl.querySelector(".sh-sidebar");
    if (!sb) return;
    sb.innerHTML = "";
    let lastGroup = "";
    R.SECTIONS.forEach((sec) => {
      if (sec.group && sec.group !== lastGroup) {
        lastGroup = sec.group;
        const grp = document.createElement("div");
        grp.className = "sh-group-lbl";
        grp.textContent = sec.group;
        sb.appendChild(grp);
      }
      const list = R.getBySection(sec.id);
      const onCount = sec.id === "userscripts"
        ? GM.list().filter((s) => s.enabled).length
        : sec.id === "themes"
        ? (T ? T.getState().uploadedThemes.filter((t) => t.enabled).length : 0)
        : list.filter((m) => m.enabled && m.kind !== "action").length;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "sh-tab" + (activeSection === sec.id && !searchQuery ? " active" : "");
      btn.setAttribute("data-section-tab", sec.id);
      btn.innerHTML = `${SOLAS_ICONS[sec.id] || ""}<span>${sec.label}</span><span class="sh-tab-cnt">${onCount}</span>`;
      btn.onclick = () => {
        activeSection = sec.id;
        searchQuery = "";
        const sInp = rootEl.querySelector(".sh-search");
        if (sInp) sInp.value = "";
        renderSidebar();
        renderContent();
      };
      sb.appendChild(btn);
    });
  }

  function renderContent() {
    if (!rootEl) return;
    const ct = rootEl.querySelector(".sh-content");
    if (!ct) return;
    const prevScroll = ct.scrollTop || 0;
    ct.innerHTML = "";

    const q = searchQuery.trim().toLowerCase();
    if (q) {
      const head = document.createElement("div");
      head.className = "sh-sec-head";
      head.innerHTML = `<h2>Search</h2><span>Matching "${searchQuery}"</span>`;
      ct.appendChild(head);
      const grid = document.createElement("div");
      grid.className = "sh-grid";
      R.getMods()
        .filter((m) => (`${m.name} ${m.description} ${m.section}`).toLowerCase().includes(q))
        .forEach((m) => grid.appendChild(renderModCard(m)));
      ct.appendChild(grid);
      ct.scrollTop = prevScroll;
      return;
    }

    const sec = R.SECTIONS.find((s) => s.id === activeSection) || R.SECTIONS[0];
    const head = document.createElement("div");
    head.className = "sh-sec-head";
    head.innerHTML = `<h2>${sec.label}</h2><span>${sec.desc}</span>`;
    ct.appendChild(head);

    const grid = document.createElement("div");
    grid.className = "sh-grid";
    ct.appendChild(grid);

    if (sec.id === "themes") {
      renderThemesSection(grid);
      ct.scrollTop = prevScroll;
      return;
    }
    if (sec.id === "userscripts") {
      renderUserscriptsSection(grid);
      ct.scrollTop = prevScroll;
      return;
    }

    R.getBySection(sec.id).forEach((m) => grid.appendChild(renderModCard(m)));
    ct.scrollTop = prevScroll;
  }

  function ensureGuiMounted() {
    if (!document.body) return;
    ensureGuiStyles();
    if (!rootEl || !rootEl.isConnected) {
      rootEl = document.createElement("div");
      rootEl.id = "sh-client-root";
      const nativeLabel = window.__SH_NATIVE_CLIENT__ ? "Native" : "Browser";
      rootEl.innerHTML = `
        <div id="sh-client-shell">
          <div id="solas-shell-wallpaper"></div>
          <div class="sh-topbar">
            <div class="sh-brand">${SOLAS_ICONS.logo} SOLAS <span class="sh-badge">v${window.SH_VERSION || "1.0"}</span></div>
            <span class="sh-status-dot">${nativeLabel}</span>
            <div class="sh-search-wrap">
              ${SOLAS_ICONS.search}
              <input class="sh-search" type="search" placeholder="Filter modules...">
            </div>
            <button type="button" class="sh-btn sh-btn-sm sh-btn-gold" id="sh-top-update-btn" style="display:none;">Update</button>
            <button type="button" class="sh-btn sh-btn-sm" id="sh-top-fb-btn">${SOLAS_ICONS.feedback} Feedback</button>
            <button type="button" class="sh-btn sh-btn-sm" id="sh-export-btn">Export</button>
            <button type="button" class="sh-btn sh-btn-sm" id="sh-import-btn">Import</button>
            <button type="button" class="sh-btn sh-btn-sm" id="sh-close-btn">${SOLAS_ICONS.close} R-SHIFT</button>
          </div>
          <div class="sh-main">
            <aside class="sh-sidebar"></aside>
            <section class="sh-content"></section>
          </div>
        </div>
      `;
      document.body.appendChild(rootEl);
      if (T) T.syncWallpaperDom();

      rootEl.addEventListener("mousedown", (e) => {
        if (e.target === rootEl) setGuiOpen(false);
      });
      const shellEl = rootEl.querySelector("#sh-client-shell");
      if (shellEl) {
        ["mousedown", "pointerdown", "mousemove", "pointermove", "mouseup", "pointerup", "wheel"].forEach((evt) => {
          shellEl.addEventListener(evt, (e) => e.stopPropagation());
        });
      }
      rootEl.querySelector("#sh-close-btn").onclick = () => setGuiOpen(false);
      rootEl.querySelector("#sh-top-update-btn").onclick = () => {
        if (updState.latest && updState.latest.downloadUrl) {
          triggerNativeUpdate(updState.latest.downloadUrl, updState.latest.version);
        } else {
          activeSection = "performance";
          expandedCards.add("auto-updater");
          renderSidebar();
          renderContent();
        }
      };
      rootEl.querySelector("#sh-top-fb-btn").onclick = () => {
        setGuiOpen(false);
        openFeedbackModal();
      };
      rootEl.querySelector(".sh-search").addEventListener("input", (e) => {
        searchQuery = e.target.value;
        renderSidebar();
        renderContent();
      });
      rootEl.querySelector("#sh-export-btn").onclick = () => {
        const json = R.exportJson();
        if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(json).catch(() => {});
        if (window.__shToast) window.__shToast("Solas profile copied to clipboard.", { type: "ok" });
      };
      rootEl.querySelector("#sh-import-btn").onclick = () => {
        const txt = prompt("Paste exported Solas JSON profile:");
        if (!txt) return;
        try {
          R.importJson(txt);
          renderSidebar();
          renderContent();
          if (window.__shToast) window.__shToast("Profile imported.", { type: "ok" });
        } catch (err) {
          if (window.__shToast) window.__shToast("Invalid profile JSON: " + err.message, { type: "err" });
        }
      };
    }

    if (!dockEl || !dockEl.isConnected) {
      dockEl = document.createElement("div");
      dockEl.id = "sh-corner-dock";

      fbBtnEl = document.createElement("button");
      fbBtnEl.id = "sh-feedback-btn";
      fbBtnEl.type = "button";
      fbBtnEl.innerHTML = `${SOLAS_ICONS.feedback} <span>FEEDBACK</span>`;
      fbBtnEl.onclick = () => openFeedbackModal();

      pillEl = document.createElement("button");
      pillEl.id = "sh-hint-pill";
      pillEl.type = "button";
      pillEl.innerHTML = `SOLAS <b>·</b> R-SHIFT`;
      pillEl.onclick = () => setGuiOpen(true);

      dockEl.append(fbBtnEl, pillEl);
      document.body.appendChild(dockEl);
    }
    applyGuiResolution();
  }

  // ---------------------------------------------------------------------------
  // 4. Discord Feedback Widget & Multi-Layer Slur Filter
  // ---------------------------------------------------------------------------
  const FEEDBACK_WH_SEG_A = "VUZtbkUzai8wMDQ5NTQ5NTU0MzA2OTgxODUxL3Nrb29oYmV3L2lwYS9tb2MuZHJvY3NpZC8vOnNwdHRo";
  const FEEDBACK_WH_SEG_B = "RWZvN1d6YURES3UyUTQ2SnhJSXNtLWRqVnlrdk1Lc0otOUxCOElXX0VhVllac0EtakZVN0l2LTRtWGg3RA==";
  const SLUR_RULES_B64 = "eyJzdWIiOiBbIm5pZ2dlciIsICJuaWdnYSIsICJuaWdndWgiLCAibmlnZ2F6IiwgIm5pZ2xldCIsICJmYWdnb3QiLCAiZmFnb3QiLCAiZmFnZ2V0IiwgImZhZ2dpdCIsICJ0cmFubnkiLCAidHJhbm5pZXMiLCAicmV0YXJkIiwgInJldGFyZGVkIiwgInJldGFyZHMiLCAid2V0YmFjayIsICJyYWdoZWFkIiwgInRvd2VsaGVhZCIsICJzYW5kbmlnZyIsICJzaGVtYWxlIiwgInNoZW1hbGVzIl0sICJ3b3JkIjogWyJuaWciLCAibmlncyIsICJmYWciLCAiZmFncyIsICJraWtlIiwgImtpa2VzIiwgImNoaW5rIiwgImNoaW5rcyIsICJzcGljIiwgInNwaWNzIiwgInNwaWNrIiwgInNwaWNrcyIsICJjb29uIiwgImNvb25zIiwgImJlYW5lciIsICJiZWFuZXJzIiwgImdvb2siLCAiZ29va3MiLCAiZHlrZSIsICJkeWtlcyJdfQ==";

  function decodeB64Utf8(b64) {
    const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
    const clean = String(b64 || "").replace(/[^A-Za-z0-9+/=]/g, "");
    let bits = 0, val = 0, out = "";
    for (let i = 0; i < clean.length; i++) {
      const ch = clean[i];
      if (ch === "=") break;
      const idx = alphabet.indexOf(ch);
      if (idx < 0) continue;
      val = (val << 6) | idx;
      bits += 6;
      if (bits >= 8) {
        bits -= 8;
        out += String.fromCharCode((val >> bits) & 0xff);
      }
    }
    return out;
  }

  function resolveFeedbackEndpoint() {
    const rev = (s) => decodeB64Utf8(s).split("").reverse().join("");
    return rev(FEEDBACK_WH_SEG_A) + rev(FEEDBACK_WH_SEG_B);
  }

  let SLUR_RULES = { sub: [], word: [] };
  try {
    SLUR_RULES = JSON.parse(decodeB64Utf8(SLUR_RULES_B64));
  } catch (_) {}

  function normalizeForSlurCheck(input, oneChar) {
    let s = String(input || "")
      .replace(/[\u200B-\u200F\u202A-\u202E\u2060-\u206F\uFEFF]/g, "")
      .normalize("NFKD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase();
    s = s
      .replace(/0/g, "o")
      .replace(/3/g, "e")
      .replace(/[4@]/g, "a")
      .replace(/[5$]/g, "s")
      .replace(/[7+]/g, "t")
      .replace(/8/g, "b")
      .replace(/[1|!]/g, oneChar);
    // Collapse separated single-letter evasions like "n.i.g..." or "f a g"
    s = s.replace(/\b(?:[a-z][\s._\-*]+){2,}[a-z]\b/g, (m) => m.replace(/[\s._\-*]+/g, ""));
    return s;
  }

  function containsSlur(input) {
    if (!input) return false;
    const variants = [];
    for (const ch of ["i", "l"]) {
      const norm = normalizeForSlurCheck(input, ch);
      const sq2 = norm.replace(/(.)\1{2,}/g, "$1$1");
      const sq1 = norm.replace(/(.)\1+/g, "$1");
      variants.push(norm, sq2, sq1);
      variants.push(norm.replace(/[^a-z0-9]/g, ""));
      variants.push(sq2.replace(/[^a-z0-9]/g, ""));
      variants.push(sq1.replace(/[^a-z0-9]/g, ""));
    }
    for (const v of variants) {
      for (let i = 0; i < SLUR_RULES.sub.length; i++) {
        if (v.includes(SLUR_RULES.sub[i])) return true;
      }
    }
    for (const norm of [normalizeForSlurCheck(input, "i"), normalizeForSlurCheck(input, "l")]) {
      const wordForms = [norm, norm.replace(/(.)\1{2,}/g, "$1$1"), norm.replace(/(.)\1+/g, "$1")];
      for (const wf of wordForms) {
        const tokens = wf.split(/[^a-z0-9]+/).filter(Boolean);
        for (let i = 0; i < tokens.length; i++) {
          if (SLUR_RULES.word.includes(tokens[i])) return true;
        }
      }
    }
    return false;
  }

  function sanitizeDiscordText(txt) {
    return String(txt || "")
      .replace(/@everyone/gi, "[everyone]")
      .replace(/@here/gi, "[here]")
      .replace(/<@&\d+>/g, "[role]")
      .trim();
  }

  window.SolasSlurFilter = { containsSlur, sanitizeDiscordText };

  let dockEl = null;
  let fbBtnEl = null;
  let fbModalEl = null;
  let lastFeedbackSentAt = 0;

  function syncDockVisibility() {
    if (!dockEl) return;
    const fbOpen = !!(fbModalEl && fbModalEl.style.display === "flex");
    dockEl.style.display = guiOpen || fbOpen || (typeof document !== "undefined" && document.pointerLockElement) ? "none" : "flex";
  }

  function closeFeedbackModal() {
    if (fbModalEl) fbModalEl.style.display = "none";
    syncDockVisibility();
  }

  function openFeedbackModal() {
    if (!document.body) return;
    ensureGuiStyles();
    if (!fbModalEl || !fbModalEl.isConnected) {
      fbModalEl = document.createElement("div");
      fbModalEl.id = "sh-feedback-modal";
      fbModalEl.innerHTML = `
        <div class="sh-fb-panel">
          <div class="sh-fb-head">
            <h3>Solas Client Feedback</h3>
            <button type="button" class="sh-btn sh-btn-xs" id="sh-fb-close">${SOLAS_ICONS.close}</button>
          </div>
          <div>
            <label class="sh-fb-lbl" for="sh-fb-username">Username</label>
            <input id="sh-fb-username" class="sh-input" maxlength="40" placeholder="Your in-game name or Discord @username" style="width:100%;">
          </div>
          <div>
            <label class="sh-fb-lbl" for="sh-fb-type">Category</label>
            <select id="sh-fb-type" class="sh-input" style="width:100%;">
              <option value="Suggestion / Feedback">Suggestion / Feedback</option>
              <option value="Bug Report">Bug Report</option>
              <option value="Performance / GPU">Performance / GPU</option>
            </select>
          </div>
          <div>
            <label class="sh-fb-lbl" for="sh-fb-message">Feedback Message</label>
            <textarea id="sh-fb-message" class="sh-input" rows="4" maxlength="1000" placeholder="Share suggestions, bugs, or ideas..." style="width:100%;resize:vertical;"></textarea>
          </div>
          <div id="sh-fb-status" class="sh-fb-status"></div>
          <div style="display:flex;justify-content:flex-end;gap:8px;">
            <button type="button" class="sh-btn sh-btn-sm" id="sh-fb-cancel">Cancel</button>
            <button type="button" class="sh-btn sh-btn-sm sh-btn-gold" id="sh-fb-submit">Send Feedback</button>
          </div>
        </div>
      `;
      document.body.appendChild(fbModalEl);

      fbModalEl.addEventListener("mousedown", (e) => {
        if (e.target === fbModalEl) closeFeedbackModal();
      });
      fbModalEl.querySelector("#sh-fb-close").onclick = closeFeedbackModal;
      fbModalEl.querySelector("#sh-fb-cancel").onclick = closeFeedbackModal;

      ["keydown", "keyup", "keypress"].forEach((evName) => {
        fbModalEl.addEventListener(evName, (e) => {
          if (evName === "keydown" && e.key === "Escape") {
            closeFeedbackModal();
            return;
          }
          e.stopPropagation();
        });
      });

      fbModalEl.querySelector("#sh-fb-submit").onclick = async () => {
        const userEl = fbModalEl.querySelector("#sh-fb-username");
        const typeEl = fbModalEl.querySelector("#sh-fb-type");
        const msgEl = fbModalEl.querySelector("#sh-fb-message");
        const statusEl = fbModalEl.querySelector("#sh-fb-status");
        const submitBtn = fbModalEl.querySelector("#sh-fb-submit");

        const rawUser = (userEl.value || "").trim();
        const rawMsg = (msgEl.value || "").trim();
        const cat = typeEl.value || "Suggestion / Feedback";

        statusEl.className = "sh-fb-status";
        if (!rawUser) {
          statusEl.className = "sh-fb-status err";
          statusEl.textContent = "Please enter your username before sending.";
          return;
        }
        if (rawMsg.length < 3) {
          statusEl.className = "sh-fb-status err";
          statusEl.textContent = "Please write at least a short feedback message.";
          return;
        }
        if (containsSlur(rawUser) || containsSlur(rawMsg)) {
          statusEl.className = "sh-fb-status err";
          statusEl.textContent = "Feedback blocked: slurs and hate speech are not allowed.";
          if (window.__shToast) window.__shToast("Feedback blocked: slurs are not allowed.", { type: "err" });
          return;
        }
        const now = Date.now();
        if (now - lastFeedbackSentAt < 25000) {
          const left = Math.ceil((25000 - (now - lastFeedbackSentAt)) / 1000);
          statusEl.className = "sh-fb-status err";
          statusEl.textContent = `Please wait ${left}s before sending another message.`;
          return;
        }

        const cleanUser = sanitizeDiscordText(rawUser).slice(0, 40);
        const cleanMsg = sanitizeDiscordText(rawMsg).slice(0, 1000);
        window.__shLSWrite("solas-fb-username", cleanUser, "fb.user");

        const m = computeGuiMetrics();
        const tSum = window.SolasTelemetry ? window.SolasTelemetry.getSummary() : null;
        const telemetryLine = tSum
          ? `Avg FPS: ${tSum.avgFps != null ? tSum.avgFps.toFixed(1) : "--"} | Avg Ping: ${tSum.avgPing != null ? Math.round(tSum.avgPing) + "ms" : "--"} | Avg Map: ${tSum.overallAvgMapMs ? fmtTelemetryTime(tSum.overallAvgMapMs) : "--"}`
          : "N/A";
        const hostLabel = window.__SH_NATIVE_CLIENT__ ? `Solas Native (${window.__SH_NATIVE_CLIENT__.platform || "desktop"})` : "Browser";

        const payload = {
          allowed_mentions: { parse: [] },
          embeds: [{
            title: `Solas Client Feedback — ${cat}`,
            description: cleanMsg,
            color: 0xf59e0b,
            fields: [
              { name: "Username", value: cleanUser, inline: true },
              { name: "Host", value: `${hostLabel} · ${m.vw}x${m.vh}`, inline: true },
              { name: "Playtime Telemetry", value: telemetryLine, inline: false }
            ],
            footer: { text: "Solas Client Feedback System" },
            timestamp: new Date().toISOString()
          }]
        };

        submitBtn.disabled = true;
        statusEl.textContent = "Sending feedback...";
        try {
          const res = await fetch(resolveFeedbackEndpoint(), {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload)
          });
          if (!res.ok) throw new Error(`HTTP ${res.status}`);
          lastFeedbackSentAt = Date.now();
          msgEl.value = "";
          statusEl.className = "sh-fb-status ok";
          statusEl.textContent = "Feedback sent! Thank you for helping improve Solas Client.";
          if (window.__shToast) window.__shToast("Feedback sent to Discord!", { type: "ok" });
          setTimeout(closeFeedbackModal, 900);
        } catch (err) {
          statusEl.className = "sh-fb-status err";
          statusEl.textContent = `Could not send feedback (${err && err.message ? err.message : "network error"}).`;
        } finally {
          submitBtn.disabled = false;
        }
      };
    }

    if (document.pointerLockElement && document.exitPointerLock) {
      try { document.exitPointerLock(); } catch (_) {}
    }
    const savedUser = window.__shLSRead("solas-fb-username", "") || (window.__shState && window.__shState.myName) || "";
    const uInp = fbModalEl.querySelector("#sh-fb-username");
    if (uInp && !uInp.value && savedUser) uInp.value = savedUser;
    const stEl = fbModalEl.querySelector("#sh-fb-status");
    if (stEl) { stEl.className = "sh-fb-status"; stEl.textContent = ""; }
    fbModalEl.style.display = "flex";
    syncDockVisibility();
  }

  window.__shOpenFeedback = openFeedbackModal;

  function setGuiOpen(next) {
    ensureGuiMounted();
    guiOpen = !!next;
    if (!rootEl) return;
    if (guiOpen && document.pointerLockElement && document.exitPointerLock) {
      try { document.exitPointerLock(); } catch (_) {}
    }
    rootEl.style.display = guiOpen ? "flex" : "none";
    syncDockVisibility();
    if (guiOpen) {
      applyGuiResolution();
      syncUpdaterUi();
      renderSidebar();
      renderContent();
    } else {
      R.cancelBindCapture();
    }
  }

  let resizeTimer = null;
  function handleViewportResize() {
    if (resizeTimer) clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      resizeTimer = null;
      applyGuiResolution();
      document.dispatchEvent(new Event("solas:resolution-change"));
      const scalerMod = R.getMod("ui-resolution-scaler");
      if (!scalerMod || (scalerMod.enabled && scalerMod.values.autoCanvasSync !== false)) {
        if (window.__shSyncCanvasResolution) window.__shSyncCanvasResolution();
      }
    }, 40);
  }
  window.addEventListener("resize", handleViewportResize);

  window.__shToggleGui = () => setGuiOpen(!guiOpen);
  window.__shCloseGui = () => setGuiOpen(false);
  window.__shIsGuiOpen = () => guiOpen;
  document.addEventListener("sh:mods-changed", () => { if (guiOpen) { applyGuiResolution(); renderSidebar(); renderContent(); } });
  document.addEventListener("sh:userscripts-updated", () => { if (guiOpen) { renderSidebar(); renderContent(); } });
  document.addEventListener("solas:theme-changed", () => { if (guiOpen) { renderSidebar(); } });
  document.addEventListener("pointerlockchange", syncDockVisibility);

  applyGuiResolution();
  if (document.body) ensureGuiMounted();
  else document.addEventListener("DOMContentLoaded", ensureGuiMounted, { once: true });
})();
