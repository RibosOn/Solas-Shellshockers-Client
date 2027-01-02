// 10-gui-right-shift.js — Performance Section, Solas Minimalist Right-Shift GUI & Theme Uploader Studio

(function () {
  const R = window.ShellHelperRegistry;
  const GM = window.ShellHelperGM;
  const T = window.SolasThemes;
  const IS_DEV_LANG = typeof __SOLAS_DEV_BUILD__ !== "undefined" && __SOLAS_DEV_BUILD__ && !!window.SolasI18n;
  const tr = (key, fallback, params) => (window.SolasI18n ? window.SolasI18n.t(key, params, fallback) : fallback);
  const trSecLabel = (sec) => tr("sec_" + sec.id, sec.label);
  const trSecDesc = (sec) => tr("sec_" + sec.id + "_desc", sec.desc);
  const trGroup = (grp) => tr("grp_" + String(grp || "").toLowerCase(), grp);

  if (IS_DEV_LANG && typeof R.registerSection === "function") {
    R.registerSection(
      {
        id: "language",
        group: "STUDIO",
        label: "Language",
        desc: "Automatic system language detection & top 20 global languages"
      },
      "userscripts"
    );
  }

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

  function syncFpsLimiterState(mod, syncNative) {
    const m = mod || R.getMod("uncap-fps");
    const vals = (m && m.values) || {};
    const S = window.__shPerfState;
    const defCap = Math.max(0, Math.min(360, Math.round(Number(vals.defaultFpsCap) || 0)));
    const target = Math.max(0, Math.min(2000, Math.round(Number(vals.targetFps) || 0)));
    const menuRaw = Number(vals.menuFps);
    const menuCap = Number.isFinite(menuRaw) ? Math.max(-1, Math.min(2000, Math.round(menuRaw))) : 0;
    const bgRaw = Number(vals.bgFps);
    const bgCap = Number.isFinite(bgRaw) ? Math.max(0, Math.min(240, Math.round(bgRaw))) : 2;
    const pacing = vals.pacingMethod === "accumulator" || vals.pacingMethod === "raf" ? vals.pacingMethod : "hybrid";
    const gapRaw = Number(vals.maxBlitGapMs);
    const maxGap = Number.isFinite(gapRaw) ? gapRaw : 3.9;
    const bandsRaw = Number(vals.depthBands);
    const bands = bandsRaw === 1 || bandsRaw === 16 ? bandsRaw : 8;
    const reqMode = String(vals.fpsMode || "uncapped");

    S.defaultFpsCap = defCap;
    S.targetFps = target;
    S.menuFps = menuCap;
    S.bgFps = bgCap;
    S.pacingMethod = pacing;
    S.maxBlitGapMs = maxGap;
    S.depthBands = bands;
    S.steadyFrames = !!vals.steadyFrames;
    S.laptopLowLatency = vals.laptopLowLatency !== false;
    S.laptopMenuCap = !!vals.laptopMenuCap;

    if (m && m.enabled) {
      S.uncapFps = reqMode !== "display";
      if (reqMode === "custom" || reqMode === "display" || reqMode === "controlled" || reqMode === "uncapped") {
        S.fpsMode = reqMode;
      } else {
        S.fpsMode = target >= 15 ? "custom" : "uncapped";
      }
    } else {
      S.uncapFps = false;
      S.fpsMode = "display";
    }
    window.__shSyncRustWorker && window.__shSyncRustWorker();
    if (syncNative) syncNativeUncap(!!(m && m.enabled && S.fpsMode !== "display"));
    refreshHyperCorePanelLive();
  }

  function refreshHyperCorePanelLive() {
    if (typeof document === "undefined" || !guiOpen) return;
    const S = window.__shPerfState;
    const m = R.getMod("uncap-fps");
    const wt = S.workerTelemetry;
    const bar = document.getElementById("sh-hc-telemetry-bar");
    if (bar) {
      const fpsTxt = wt && wt.fps > 0 ? String(wt.fps) : (window.__shState && window.__shState.liveFps > 0 ? String(Math.round(window.__shState.liveFps)) : "--");
      const low1Txt = wt && wt.low1 > 0 ? String(wt.low1) : "--";
      const low01Txt = wt && wt.low01 > 0 ? String(wt.low01) : "--";
      const msTxt = wt && wt.avgMs > 0 ? wt.avgMs.toFixed(2) + "ms" : "--";
      const gapTxt = wt && wt.avgBlitGapMs > 0 ? wt.avgBlitGapMs.toFixed(2) + "ms" : "--";
      const depthTxt = wt && wt.depth ? "Q" + wt.depth : "Q2";
      const savedTxt = wt && wt.glSaved > 0 ? (wt.glSaved > 9999 ? (wt.glSaved / 1000).toFixed(1) + "k" : String(wt.glSaved)) : "0";
      bar.innerHTML = `
        <div class="sh-hc-stat"><span>${tr("hc_render_fps", "RENDER FPS")}</span><b>${fpsTxt}</b></div>
        <div class="sh-hc-stat"><span>${tr("hc_low1", "1% LOW")}</span><b>${low1Txt}</b></div>
        <div class="sh-hc-stat"><span>${tr("hc_low01", "0.1% LOW")}</span><b>${low01Txt}</b></div>
        <div class="sh-hc-stat"><span>${tr("hc_frame", "FRAME")}</span><b>${msTxt}</b></div>
        <div class="sh-hc-stat"><span>${tr("hc_canvas_gap", "CANVAS GAP")}</span><b>${gapTxt}</b></div>
        <div class="sh-hc-stat"><span>${tr("hc_gl_saved", "GL SAVED")}</span><b>${savedTxt} (${depthTxt})</b></div>
      `;
    }
    const modeLbl = document.getElementById("sh-hc-active-lbl");
    if (modeLbl && m) {
      const hz = window.__shEffectiveMonitorHz ? window.__shEffectiveMonitorHz() : 0;
      const effMode = m.enabled ? S.fpsMode : "display";
      let desc = "";
      if (effMode === "uncapped" && S.targetFps === 0) desc = `${tr("hc_mode_uncapped", "Uncapped Turbo")} (${tr("hc_unlimited", "Unlimited")}, ${S.depthBands}-Band Hi-Z, ${S.maxBlitGapMs > 0 ? S.maxBlitGapMs + "ms" : "VSync"})`;
      else if (effMode === "custom" || (effMode === "uncapped" && S.targetFps >= 15)) desc = `${tr("hc_mode_custom", "Custom FPS Cap")} (${S.targetFps} FPS · ${S.pacingMethod.toUpperCase()})`;
      else if (effMode === "controlled") desc = `${tr("hc_mode_controlled", "Controlled Low-Latency")} (1-Frame Queue${S.targetFps >= 15 ? ", " + S.targetFps + " FPS" : ""})`;
      else desc = S.defaultFpsCap >= 30 ? `${tr("hc_mode_custom", "Custom FPS Cap")} (${S.defaultFpsCap} FPS)` : `${tr("hc_mode_display", "Display Sync")} (${hz >= 30 ? hz + " Hz" : "VSync"}${S.steadyFrames ? " + Steady" : ""})`;
      const menuStr = S.menuFps < 0 ? tr("hc_unlimited", "Unlimited") : S.menuFps >= 15 ? S.menuFps + " FPS" : tr("hc_display_hz", "Display Hz");
      const bgStr = S.bgFps > 0 ? S.bgFps + " FPS" : tr("hc_unthrottled", "Unthrottled");
      modeLbl.textContent = `${desc}  |  ${tr("hc_mode_menu", "Menu")}: ${menuStr}  |  ${tr("hc_mode_bg", "BG")}: ${bgStr}`;
    }
    const customInp = document.getElementById("sh-fps-custom-inp");
    if (customInp && document.activeElement !== customInp) {
      customInp.value = String(S.targetFps || 0);
    }
    document.querySelectorAll("[data-fps-preset]").forEach((btn) => {
      const p = Number(btn.getAttribute("data-fps-preset"));
      const isAct = m && m.enabled && ((p === 0 && S.fpsMode === "uncapped" && S.targetFps === 0) || (p > 0 && S.fpsMode === "custom" && S.targetFps === p));
      btn.classList.toggle("sh-btn-gold", !!isAct);
    });
    document.querySelectorAll("[data-menu-preset]").forEach((btn) => {
      const p = Number(btn.getAttribute("data-menu-preset"));
      btn.classList.toggle("sh-btn-gold", Number(S.menuFps) === p);
    });
  }

  document.addEventListener("solas:telemetry", refreshHyperCorePanelLive);

  window.SolasFpsLimiter = {
    PRESETS: [0, 60, 120, 144, 165, 240, 300, 360, 480, 500, 1000],
    MENU_PRESETS: [0, 30, 60, 90, 120, 144, 240, -1],
    getState() {
      const S = window.__shPerfState;
      const m = R.getMod("uncap-fps");
      return {
        enabled: !!(m && m.enabled),
        fpsMode: S.fpsMode,
        targetFps: S.targetFps,
        menuFps: S.menuFps,
        bgFps: S.bgFps,
        pacingMethod: S.pacingMethod,
        maxBlitGapMs: S.maxBlitGapMs,
        depthBands: S.depthBands,
        steadyFrames: S.steadyFrames,
        defaultFpsCap: S.defaultFpsCap,
        telemetry: S.workerTelemetry,
        engine: (window.__SH_NATIVE_CLIENT__ && window.__SH_NATIVE_CLIENT__.engineName) || "Browser"
      };
    },
    setMode(mode) {
      const valid = ["uncapped", "custom", "display", "controlled"].includes(mode) ? mode : "uncapped";
      if (!R.getMod("uncap-fps").enabled && valid !== "display") R.setEnabled("uncap-fps", true, true);
      R.setValue("uncap-fps", "fpsMode", valid);
      if (valid === "uncapped") R.setValue("uncap-fps", "targetFps", 0);
      syncFpsLimiterState(R.getMod("uncap-fps"), true);
      return this.getState();
    },
    setInGameCap(fps) {
      const n = Math.max(0, Math.min(2000, Math.round(Number(fps) || 0)));
      if (!R.getMod("uncap-fps").enabled) R.setEnabled("uncap-fps", true, true);
      if (n === 0) {
        R.setValue("uncap-fps", "fpsMode", "uncapped");
        R.setValue("uncap-fps", "targetFps", 0);
      } else {
        const clamped = Math.max(15, n);
        R.setValue("uncap-fps", "fpsMode", "custom");
        R.setValue("uncap-fps", "targetFps", clamped);
      }
      syncFpsLimiterState(R.getMod("uncap-fps"), true);
      return this.getState();
    },
    setMenuCap(fps) {
      const raw = Math.round(Number(fps) || 0);
      const val = raw < 0 ? -1 : raw === 0 ? 0 : Math.max(15, Math.min(2000, raw));
      R.setValue("uncap-fps", "menuFps", val);
      syncFpsLimiterState(R.getMod("uncap-fps"), false);
      return this.getState();
    },
    setBgCap(fps) {
      const val = Math.max(0, Math.min(240, Math.round(Number(fps) || 0)));
      R.setValue("uncap-fps", "bgFps", String(val));
      syncFpsLimiterState(R.getMod("uncap-fps"), false);
      return this.getState();
    },
    setPacing(method) {
      const valid = method === "accumulator" || method === "raf" ? method : "hybrid";
      R.setValue("uncap-fps", "pacingMethod", valid);
      syncFpsLimiterState(R.getMod("uncap-fps"), false);
      return this.getState();
    },
    setPresentCadence(ms) {
      const n = Number(ms);
      const val = Number.isFinite(n) ? String(n) : "3.9";
      R.setValue("uncap-fps", "maxBlitGapMs", val);
      syncFpsLimiterState(R.getMod("uncap-fps"), false);
      return this.getState();
    },
    setDepthBands(bands) {
      const b = Number(bands);
      const val = (b === 1 || b === 16) ? String(b) : "8";
      R.setValue("uncap-fps", "depthBands", val);
      syncFpsLimiterState(R.getMod("uncap-fps"), false);
      return this.getState();
    }
  };

  R.registerMod({
    id: "uncap-fps",
    section: "performance",
    name: "HyperCore FPS Limiter & Engine Studio",
    description: "Zero-overhead uncapped WebGL2 turbo engine with 1-click & custom exact FPS limiters (In-Game, Menu, Background), selectable frame-pacing methods, smart canvas cadence, and fast browser engine switcher.",
    defaultEnabled: true,
    defaultBind: "",
    settings: [
      {
        key: "fpsMode",
        label: "In-Game FPS Limiter Mode",
        type: "select",
        options: [
          { v: "uncapped", l: "Uncapped Turbo (Unlimited FPS, Zero Limiter Cost)" },
          { v: "custom", l: "Custom FPS Limit (Exact Target Cap)" },
          { v: "controlled", l: "Controlled Low-Latency (1-Frame GPU Queue)" },
          { v: "display", l: "Display Sync (Monitor Refresh / VSync)" }
        ],
        def: "uncapped"
      },
      { key: "targetFps", label: "In-Game FPS Limit (0 = Unlimited, up to 2000 via Custom Input)", type: "range", min: 0, max: 1000, step: 5, def: 0 },
      { key: "menuFps", label: "Menu / Lobby FPS Cap (0 = Display Hz, -1 = Uncapped)", type: "range", min: -1, max: 360, step: 15, def: 0 },
      {
        key: "bgFps",
        label: "Background / Minimized FPS Cap",
        type: "select",
        options: [
          { v: "2", l: "2 FPS (Eco ~0% GPU)" },
          { v: "15", l: "15 FPS (Low Power)" },
          { v: "30", l: "30 FPS" },
          { v: "60", l: "60 FPS" },
          { v: "0", l: "Unthrottled" }
        ],
        def: "2"
      },
      {
        key: "pacingMethod",
        label: "Frame Pacing Method (Custom Caps)",
        type: "select",
        options: [
          { v: "hybrid", l: "Hybrid Sleep + Spin (Exact Target, Min Latency)" },
          { v: "accumulator", l: "Drift-Free Accumulator (Low CPU, Zero Spin)" },
          { v: "raf", l: "Display rAF / VSync Paced" }
        ],
        def: "hybrid"
      },
      {
        key: "maxBlitGapMs",
        label: "Canvas Presentation Cadence",
        type: "select",
        options: [
          { v: "3.9", l: "Smart Heartbeat 3.9 ms (Max FPS + Ultra-Low Gaps)" },
          { v: "3.2", l: "Tight Heartbeat 3.2 ms" },
          { v: "2", l: "Ultra-Responsive 2.0 ms" },
          { v: "0", l: "Refresh-Sync Classic (Present on VSync)" },
          { v: "-1", l: "Present Every Rendered Frame" }
        ],
        def: "3.9"
      },
      {
        key: "depthBands",
        label: "NVIDIA D3D11 Depth Clear Bands",
        type: "select",
        options: [
          { v: "8", l: "8-Band Hi-Z Optimal (Fastest)" },
          { v: "16", l: "16-Band Extended" },
          { v: "1", l: "1-Band Standard" }
        ],
        def: "8"
      },
      { key: "steadyFrames", label: "Steady Frames Anti-Judder (Display Sync Mode)", type: "bool", def: false },
      { key: "defaultFpsCap", label: "Fallback Cap When Limiter Off (0 = Display Hz)", type: "range", min: 0, max: 360, step: 15, def: 0 }
    ],
    onEnable() {
      syncFpsLimiterState(R.getMod("uncap-fps"), true);
    },
    onDisable() {
      syncFpsLimiterState(R.getMod("uncap-fps"), true);
    },
    onSettingChange(k, v) {
      const m = R.getMod("uncap-fps");
      if (k === "targetFps") {
        const n = Math.max(0, Math.min(2000, Math.round(Number(v) || 0)));
        if (m && m.values) {
          m.values.targetFps = n;
          if (n >= 15 && m.values.fpsMode === "uncapped") m.values.fpsMode = "custom";
          else if (n === 0 && m.values.fpsMode === "custom") m.values.fpsMode = "uncapped";
        }
      } else if (k === "fpsMode" && v === "uncapped" && m && m.values) {
        m.values.targetFps = 0;
      }
      syncFpsLimiterState(m, k === "fpsMode");
    },
    renderCustomPanel(container, mod) {
      const info = document.createElement("div");
      info.className = "sh-subpanel";
      const S = window.__shPerfState;
      const nat = window.__SH_NATIVE_CLIENT__;
      const hz = window.__shEffectiveMonitorHz ? window.__shEffectiveMonitorHz() : 0;
      const engineName = (nat && nat.engineName) || "Browser";
      const gpuShort = (S.workerTelemetry && S.workerTelemetry.gpu)
        ? String(S.workerTelemetry.gpu).replace(/^ANGLE\s*\([^,]+,\s*/i, "").replace(/\s*Direct3D.*$/i, "").slice(0, 42)
        : "Detecting GPU...";
      const inGamePresets = window.SolasFpsLimiter.PRESETS;
      const menuPresets = window.SolasFpsLimiter.MENU_PRESETS;
      const availEngines = (nat && Array.isArray(nat.availableEngines) && nat.availableEngines.length)
        ? nat.availableEngines
        : null;
      const activeEngineId = (nat && nat.engine) || "auto";

      info.innerHTML = `
        <div id="sh-hc-telemetry-bar" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(88px,1fr));gap:6px;margin-bottom:10px;"></div>
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;font-size:11px;color:var(--solas-muted);flex-wrap:wrap;margin-bottom:6px;">
          <span>${tr("hc_engine", "Engine")}: <strong style="font-family:'JetBrains Mono',monospace;color:var(--solas-accent);">${engineName}</strong></span>
          <span>${tr("hc_display", "Display")}: <strong style="font-family:'JetBrains Mono',monospace;color:var(--solas-text);">${hz >= 30 ? hz + " Hz" : "VSync"}</strong></span>
          <span>${tr("hc_gpu", "GPU")}: <strong style="font-family:'JetBrains Mono',monospace;color:var(--solas-text);">${gpuShort}</strong></span>
        </div>
        <div id="sh-hc-active-lbl" style="font-size:11px;color:var(--solas-text);margin-bottom:9px;padding:6px 8px;border-radius:6px;background:rgba(255,255,255,0.03);border:1px solid var(--solas-border);"></div>
        <div style="font-size:10.5px;font-weight:600;color:var(--solas-muted);margin-bottom:5px;text-transform:uppercase;letter-spacing:0.06em;">${tr("hc_ingame_presets", "In-Game FPS Limit Presets & Exact Target (Instant, Zero Restart)")}</div>
        <div style="display:flex;flex-wrap:wrap;gap:5px;margin-bottom:8px;">
          ${inGamePresets.map((p) => `<button type="button" class="sh-btn sh-btn-xs" data-fps-preset="${p}">${p === 0 ? tr("hc_unlimited", "Unlimited") : p}</button>`).join("")}
        </div>
        <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin-bottom:10px;">
          <span style="font-size:11px;color:var(--solas-muted);">${tr("hc_custom_fps", "Custom FPS (0 = Unlimited, 15-2000):")}</span>
          <input type="number" id="sh-fps-custom-inp" class="sh-input" min="0" max="2000" step="1" value="${S.targetFps || 0}" style="width:90px;height:26px;font-family:'JetBrains Mono',monospace;">
          <button type="button" class="sh-btn sh-btn-xs sh-btn-gold" id="sh-fps-custom-apply">${tr("hc_apply_limit", "Apply Limit")}</button>
        </div>
        <div style="font-size:10.5px;font-weight:600;color:var(--solas-muted);margin-bottom:5px;text-transform:uppercase;letter-spacing:0.06em;">${tr("hc_menu_presets", "Menu / Lobby FPS Cap Presets")}</div>
        <div style="display:flex;flex-wrap:wrap;gap:5px;margin-bottom:${availEngines ? "10px" : "2px"};">
          ${menuPresets.map((p) => `<button type="button" class="sh-btn sh-btn-xs" data-menu-preset="${p}">${p === 0 ? tr("hc_display_hz", "Display Hz") : p < 0 ? tr("hc_unlimited", "Unlimited") : p}</button>`).join("")}
        </div>
        ${availEngines ? `
          <div style="padding-top:9px;border-top:1px solid var(--solas-border);display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
            <span style="font-size:11px;color:var(--solas-muted);">${tr("hc_browser_engine", "Desktop Browser Engine:")}</span>
            <select id="sh-hc-engine-sel" class="sh-input" style="height:26px;font-size:11px;">
              <option value="auto" ${activeEngineId === "auto" ? "selected" : ""}>${tr("hc_auto_fastest", "Auto (Fastest Detected)")}</option>
              ${availEngines.map((eng) => `<option value="${eng.id}" ${activeEngineId === eng.id ? "selected" : ""}>${eng.name}${eng.available ? "" : " (Not Installed)"}</option>`).join("")}
            </select>
            <button type="button" class="sh-btn sh-btn-xs sh-btn-gold" id="sh-hc-engine-relaunch">${tr("hc_switch_relaunch", "Switch & Relaunch")}</button>
          </div>
        ` : ""}
      `;
      container.appendChild(info);

      info.querySelectorAll("[data-fps-preset]").forEach((btn) => {
        btn.onclick = () => {
          const val = Number(btn.getAttribute("data-fps-preset"));
          window.SolasFpsLimiter.setInGameCap(val);
          renderContent();
        };
      });

      const applyCustom = () => {
        const inp = info.querySelector("#sh-fps-custom-inp");
        if (!inp) return;
        const raw = Math.round(Number(inp.value) || 0);
        if (raw > 0 && raw < 15) {
          if (window.__shToast) window.__shToast("Enter 0 for Unlimited or 15-2000 for a custom FPS cap.", { type: "warn" });
          return;
        }
        window.SolasFpsLimiter.setInGameCap(raw);
        if (window.__shToast) {
          window.__shToast(raw === 0 ? "FPS Limiter: Uncapped Turbo (Unlimited)" : `FPS Limiter: Locked to ${Math.min(2000, raw)} FPS`, { type: "ok" });
        }
        renderContent();
      };
      const applyBtn = info.querySelector("#sh-fps-custom-apply");
      if (applyBtn) applyBtn.onclick = applyCustom;
      const customInp = info.querySelector("#sh-fps-custom-inp");
      if (customInp) {
        customInp.addEventListener("keydown", (e) => {
          if (e.key === "Enter") { e.preventDefault(); applyCustom(); }
        });
      }

      info.querySelectorAll("[data-menu-preset]").forEach((btn) => {
        btn.onclick = () => {
          window.SolasFpsLimiter.setMenuCap(Number(btn.getAttribute("data-menu-preset")));
          renderContent();
        };
      });

      const engBtn = info.querySelector("#sh-hc-engine-relaunch");
      const engSel = info.querySelector("#sh-hc-engine-sel");
      if (engBtn && engSel) {
        engBtn.onclick = () => {
          const chosen = engSel.value || "auto";
          if (window.ipc && typeof window.ipc.postMessage === "function") {
            window.ipc.postMessage(JSON.stringify({ cmd: "relaunch_client", engine: chosen, enabled: !!mod.enabled }));
          }
        };
      }

      refreshHyperCorePanelLive();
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
          <span style="color:var(--solas-muted);">${tr("ram_title", "RAM Allocation Limiter")}</span>
          <strong id="sh-ram-cap-lbl" style="font-family:'JetBrains Mono',monospace;color:var(--solas-accent);">${formatRamMb(curLim)} / ${formatRamMb(MAX_SYS_RAM_MB)} Max</strong>
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:5px;margin-bottom:8px;" id="sh-ram-presets">
          ${presets.map((p) => `<button type="button" class="sh-btn sh-btn-xs" data-ram-preset="${p}">${p === MAX_SYS_RAM_MB ? "Max" : (p >= 1024 ? (p / 1024).toFixed(0) + " GB" : p + " MB")}</button>`).join("")}
        </div>
        <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
          <span style="font-size:11px;color:var(--solas-muted);">Working-set trim applies live; V8 heap flag applies on relaunch.</span>
          <button type="button" class="sh-btn sh-btn-sm sh-btn-gold" id="sh-trim-ram-btn">${tr("ram_trim_now", "Optimize / Trim RAM Now")}</button>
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
        if (window.__shToast) window.__shToast(tr("toast_ram_trimmed", "Memory caches cleared & RAM trimmed."), { type: "ok" });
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
  let telemetryDirty = false;
  let lastTickAt = 0;
  let lastSavedAt = 0;
  let activeMapSession = { mapName: "", lastActiveAt: 0 };
  let telemetryHudEl = null;

  function saveTelemetry() {
    telemetryDirty = false;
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
    const wt = window.__shPerfState && window.__shPerfState.workerTelemetry;
    if (wt && wt.fps > 0 && wt.fps < 100000) return wt.fps;
    const S = window.__shState;
    if (S && S.liveFps > 0 && S.liveFps < 100000 && now - S.lastFpsAt < 2500) return S.liveFps;
    if (typeof document !== "undefined") {
      const el = document.getElementById("FPS");
      if (el) {
        const v = parseFloat(el.textContent || "");
        if (v > 0 && v < 100000) {
          return window.__shPerfState && window.__shPerfState.showMs ? (1000 / v) : v;
        }
      }
    }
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
    if (fps > 0 && fps < 100000) {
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
      telemetryHudEl.style.cssText = "position:fixed;bottom:12px;left:12px;z-index:2147482999;padding:5px 10px;border-radius:8px;background:rgba(11,11,13,0.92);border:1px solid var(--solas-border-hi,rgba(255,255,255,0.14));color:var(--solas-text,#ededf0);font-family:'JetBrains Mono',Consolas,monospace;font-size:10.5px;pointer-events:none;contain:layout style;";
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

    const locked = !!(typeof document !== "undefined" && document.pointerLockElement);
    const showMini = !!(mod.values && mod.values.showMiniHud);
    if (locked && !showMini && !guiOpen) {
      const fps = sampleLiveFps(now);
      const mapName = (window.__shState && window.__shState.mapName) || "";
      recordTelemetrySlice({ fps, ping: 0, mapName, dtMs: dt, inGame: true });
      telemetryDirty = true;
      return;
    }

    const { inGame, mapName } = detectActiveMatchAndMap();
    if (mod.values && mod.values.inMatchOnly && !inGame) return;

    const fps = sampleLiveFps(now);
    const ping = sampleLivePing(inGame);
    recordTelemetrySlice({ fps, ping, mapName, dtMs: dt, inGame });

    telemetryDirty = true;
    if (now - lastSavedAt >= 15000 && !(typeof document !== "undefined" && document.pointerLockElement)) saveTelemetry();
    renderTelemetryMiniHud();

    const box = typeof document !== "undefined" ? document.getElementById("sh-telemetry-summary") : null;
    if (box && guiOpen) renderTelemetryBox(box);
  }

  function startTelemetryLoop() {
    stopTelemetryLoop();
    lastTickAt = Date.now();
    telemetryTimer = setInterval(tickTelemetry, 1000);
    renderTelemetryMiniHud();
  }

  function stopTelemetryLoop() {
    if (telemetryTimer) {
      clearInterval(telemetryTimer);
      telemetryTimer = null;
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
          <div style="font-size:10px;color:var(--solas-muted);">${tr("tele_avg_fps", "Avg FPS")}</div>
          <div style="font-size:14px;font-weight:700;color:var(--solas-accent);font-family:'JetBrains Mono',monospace;">${fpsStr}</div>
        </div>
        <div style="padding:7px 8px;border-radius:6px;background:rgba(255,255,255,0.03);border:1px solid var(--solas-border);">
          <div style="font-size:10px;color:var(--solas-muted);">${tr("tele_avg_ping", "Avg Ping")}</div>
          <div style="font-size:14px;font-weight:700;color:var(--solas-accent);font-family:'JetBrains Mono',monospace;">${pingStr}</div>
        </div>
        <div style="padding:7px 8px;border-radius:6px;background:rgba(255,255,255,0.03);border:1px solid var(--solas-border);">
          <div style="font-size:10px;color:var(--solas-muted);">${tr("tele_avg_map", "Avg Time / Map")}</div>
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
  if (typeof document !== "undefined") {
    document.addEventListener("pointerlockchange", () => {
      if (!document.pointerLockElement && telemetryDirty) saveTelemetry();
    });
  }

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
      copyBtn.textContent = tr("tele_copy_report", "Copy Report");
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
        if (window.__shCopyText) window.__shCopyText(txt);
        else if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).catch(() => {});
        if (window.__shToast) window.__shToast("Telemetry report copied to clipboard.", { type: "ok" });
      };

      const resetBtn = document.createElement("button");
      resetBtn.type = "button";
      resetBtn.className = "sh-btn sh-btn-sm";
      resetBtn.textContent = tr("tele_reset_stats", "Reset Stats");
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
    name: "Anti-Aliasing Override (MSAA)",
    description: "Overrides WebGL2 MSAA renderbuffer sample count (Off or 2x MSAA) for extra GPU headroom; leave off for default 4x MSAA.",
    defaultEnabled: false,
    defaultBind: "",
    settings: [
      {
        key: "aaMode",
        label: "MSAA Level When Enabled",
        type: "select",
        options: [
          { v: "off", l: "Off (Max GPU FPS)" },
          { v: "2x", l: "2x MSAA (Balanced)" }
        ],
        def: "off"
      }
    ],
    onEnable(vals) {
      const mode = vals && vals.aaMode === "2x" ? "2x" : "off";
      window.__shPerfState.disableAA = mode === "off";
      window.__shPerfState.aaMode = mode;
      window.__shSyncRustWorker && window.__shSyncRustWorker();
    },
    onDisable() {
      window.__shPerfState.disableAA = false;
      window.__shPerfState.aaMode = "4x";
      window.__shSyncRustWorker && window.__shSyncRustWorker();
    },
    onSettingChange(k, v) {
      if (k === "aaMode") {
        const mode = v === "2x" ? "2x" : "off";
        window.__shPerfState.disableAA = mode === "off";
        window.__shPerfState.aaMode = mode;
        window.__shSyncRustWorker && window.__shSyncRustWorker();
      }
    }
  });

  R.registerMod({
    id: "no-egg-shadows",
    section: "performance",
    name: "Disable Egg Shadows",
    description: "Skips dynamic egg shadow-map rendering passes to maximize FPS on integrated GPUs.",
    defaultEnabled: false,
    defaultBind: "",
    onEnable() {
      window.__shPerfState.noEggShadows = true;
      window.__shSyncRustWorker && window.__shSyncRustWorker();
    },
    onDisable() {
      window.__shPerfState.noEggShadows = false;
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
      const digestRaw = match && typeof match.digest === "string" ? match.digest.trim() : "";
      const shaMatch = /^sha256:([a-f0-9]{64})$/i.exec(digestRaw);
      best = {
        version: ver,
        tag: rel.tag_name,
        htmlUrl: String(rel.html_url || "https://github.com/RibosOn/Solas-Shellshockers-Client/releases"),
        downloadUrl: match ? match.browser_download_url : "",
        sha256: shaMatch ? shaMatch[1].toLowerCase() : "",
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
      topBtn.textContent = avail ? `${tr("btn_update", "Update")} v${updState.latest.version}` : tr("btn_update", "Update");
    }
    const statusEl = typeof document !== "undefined" ? document.getElementById("sh-upd-status") : null;
    if (statusEl) {
      statusEl.textContent = updState.statusText || (avail
        ? `${tr("btn_update", "Update")}: v${updState.latest.version} (v${curVer})`
        : tr("upd_up_to_date", `Up to date (v${curVer})`, { ver: curVer }));
      statusEl.style.color = updState.statusErr ? "#f87171" : (avail ? "var(--solas-accent)" : "var(--solas-muted)");
    }
    const instBtn = typeof document !== "undefined" ? document.getElementById("sh-upd-install-btn") : null;
    if (instBtn) {
      instBtn.disabled = !avail && !(updState.latest && updState.latest.downloadUrl);
      instBtn.textContent = avail ? `${tr("btn_update", "Update")} v${updState.latest.version}` : tr("upd_install_now", "Update & Relaunch Now");
    }
  }

  function triggerNativeUpdate(url, version, sha256) {
    const cleanUrl = String(url || "").trim();
    if (!cleanUrl.startsWith(DOWNLOAD_PREFIX) || !cleanUrl.endsWith(".zip")) {
      updState.statusText = "Blocked invalid update URL.";
      updState.statusErr = true;
      syncUpdaterUi();
      return false;
    }
    const cleanSha = String(sha256 || (updState.latest && updState.latest.sha256) || "").trim().toLowerCase();
    if (window.__SH_NATIVE_CLIENT__ && window.ipc && typeof window.ipc.postMessage === "function") {
      try {
        updState.statusText = `Launching verified updater for v${version || "latest"}...`;
        updState.statusErr = false;
        syncUpdaterUi();
        window.ipc.postMessage(JSON.stringify({
          cmd: "install_update",
          url: cleanUrl,
          version: String(version || ""),
          sha256: /^[a-f0-9]{64}$/.test(cleanSha) ? cleanSha : ""
        }));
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
      chkBtn.textContent = tr("upd_check", "Check for Updates");
      chkBtn.onclick = () => checkForUpdates(true);
      const instBtn = document.createElement("button");
      instBtn.id = "sh-upd-install-btn";
      instBtn.type = "button";
      instBtn.className = "sh-btn sh-btn-sm sh-btn-gold";
      instBtn.textContent = tr("upd_install_now", "Update & Relaunch Now");
      instBtn.onclick = async () => {
        const latest = updState.latest || (await checkForUpdates(true));
        if (latest && latest.downloadUrl) triggerNativeUpdate(latest.downloadUrl, latest.version, latest.sha256);
      };
      const relBtn = document.createElement("button");
      relBtn.type = "button";
      relBtn.className = "sh-btn sh-btn-sm";
      relBtn.textContent = tr("upd_open_releases", "Open Releases");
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
      autoBtn.textContent = tr("res_auto_scale", "Auto Scale");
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
        fitBtn.textContent = tr("res_fit_window", "Fit Window to Screen");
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
  // 2. Monochrome 1.65px Stroke SVG Icon Dictionary (Zero Emojis, Self-Closing Children)
  // ---------------------------------------------------------------------------
  const svgIcon = (inner, size = 14) =>
    `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${inner}</svg>`;

  const SOLAS_ICONS = {
    logo: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M15.4 4.2A8.2 8.2 0 1 0 19.8 16.4A6.4 6.4 0 1 1 15.4 4.2Z" fill="currentColor"/><path d="M17.2 6.6L18 8.8L20.2 9.6L18 10.4L17.2 12.6L16.4 10.4L14.2 9.6L16.4 8.8L17.2 6.6Z" fill="currentColor"/></svg>`,
    hudEdit: svgIcon('<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="5" rx="1.5"/><rect x="14" y="12" width="7" height="9" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/>', 13),
    combat: svgIcon('<circle cx="12" cy="12" r="7"/><line x1="12" y1="2" x2="12" y2="6"/><line x1="12" y1="18" x2="12" y2="22"/><line x1="2" y1="12" x2="6" y2="12"/><line x1="18" y1="12" x2="22" y2="12"/>'),
    world: svgIcon('<circle cx="12" cy="12" r="9"/><path d="M3.6 9h16.8M3.6 15h16.8"/><ellipse cx="12" cy="12" rx="4" ry="9"/>'),
    hud_stats: svgIcon('<line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/>'),
    automation: svgIcon('<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>'),
    fun: svgIcon('<path d="M12 3l1.9 5.8H20l-4.9 3.6 1.9 5.8L12 14.6 7 18.2l1.9-5.8L4 8.8h6.1z"/>'),
    shell_helper: svgIcon('<path d="M12 3c-4 0-7 5.5-7 10a7 7 0 0 0 14 0c0-4.5-3-10-7-10z"/>'),
    spotify: svgIcon('<circle cx="12" cy="12" r="9"/><path d="M7.5 9.8c3-1 6.5-.8 9.2.6"/><path d="M8.3 13c2.4-.7 5.2-.5 7.4.6"/><path d="M9.1 16c1.8-.5 3.9-.3 5.5.5"/>'),
    themes: svgIcon('<circle cx="13.5" cy="6.5" r="1.5"/><circle cx="17.5" cy="10.5" r="1.5"/><circle cx="8.5" cy="7.5" r="1.5"/><circle cx="6.5" cy="12.5" r="1.5"/><path d="M12 2a10 10 0 0 0-1 19.95 1.8 1.8 0 0 0 1.8-1.8v-.7a1.8 1.8 0 0 1 1.8-1.8h2.2A5.2 5.2 0 0 0 22 12.4 10.4 10.4 0 0 0 12 2z"/>'),
    userscripts: svgIcon('<polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>'),
    language: svgIcon('<circle cx="12" cy="12" r="9"/><line x1="3" y1="12" x2="21" y2="12"/><path d="M12 3a14.5 14.5 0 0 1 0 18"/><path d="M12 3a14.5 14.5 0 0 0 0 18"/>'),
    performance: svgIcon('<path d="M12 13l4-4"/><path d="M3.34 19a10 10 0 1 1 17.32 0"/>'),
    search: svgIcon('<circle cx="11" cy="11" r="7"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>', 13),
    sliders: svgIcon('<line x1="4" y1="21" x2="4" y2="14"/><line x1="4" y1="10" x2="4" y2="3"/><line x1="12" y1="21" x2="12" y2="12"/><line x1="12" y1="8" x2="12" y2="3"/><line x1="20" y1="21" x2="20" y2="16"/><line x1="20" y1="12" x2="20" y2="3"/><line x1="1" y1="14" x2="7" y2="14"/><line x1="9" y1="8" x2="15" y2="8"/><line x1="17" y1="16" x2="23" y2="16"/>', 13),
    trash: svgIcon('<polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/>', 13),
    upload: svgIcon('<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/>', 16),
    download: svgIcon('<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>', 13),
    close: svgIcon('<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>', 13),
    feedback: svgIcon('<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>', 12),
    pin: svgIcon('<path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/>', 12),
    edit: svgIcon('<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/>', 12),
    play: svgIcon('<polygon points="6 4 20 12 6 20 6 4"/>', 11),
    shield: svgIcon('<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>', 12),
    reset: svgIcon('<polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"/>', 11)
  };

  // ---------------------------------------------------------------------------
  // 3. Solas Studio v1.6 — Redesigned Right-Shift GUI Overlay
  // ---------------------------------------------------------------------------
  let guiOpen = false;
  let activeSection = "combat";
  let searchQuery = "";
  let activeFilter = "all"; // "all" | "enabled" | "pinned" | "bound"
  const expandedCards = new Set();
  const editingCssIds = new Set();
  const editingScriptIds = new Set();
  let lastAnticheatWarning = null;
  let lastScanCleanVerdict = null;
  let rootEl = null;
  let pillEl = null;
  let styleEl = null;
  let profileModalEl = null;
  let topTeleTimer = null;

  // Smooth zoom-safe pointer-driven range slider helper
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
    if (!rng || rng.__solasSmoothAttached) {
      if (rng) updateRangeFill(rng);
      return;
    }
    rng.__solasSmoothAttached = true;
    rng.classList.add("sh-range");
    updateRangeFill(rng);
    let dragging = false;
    let pendingVal = null;
    let rafId = null;

    function computeFromClientX(clientX) {
      const rect = rng.getBoundingClientRect ? rng.getBoundingClientRect() : null;
      if (!rect || !rect.width) return null;
      const shell = document.getElementById("sh-client-shell");
      const z = shell && shell.style ? (parseFloat(shell.style.zoom) || 1) : 1;
      const ow = Number(rng.offsetWidth) || rect.width;
      const rectIsScaled = z === 1 || Math.abs(rect.width - ow * z) <= Math.abs(rect.width - ow);
      const effX = rectIsScaled ? clientX : clientX / z;
      const min = Number.isFinite(Number(rng.min)) ? Number(rng.min) : 0;
      const max = Number.isFinite(Number(rng.max)) ? Number(rng.max) : 100;
      const step = Number(rng.step) > 0 ? Number(rng.step) : 1;
      const ratio = Math.max(0, Math.min(1, (effX - rect.left) / rect.width));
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

  function enhanceAnyCustomPanelSliders(root) {
    if (!root || !root.querySelectorAll) return;
    root.querySelectorAll("input").forEach((inp) => {
      if (inp.type === "range" && !inp.__solasSmoothAttached) {
        const prevInput = inp.oninput;
        const prevChange = inp.onchange;
        attachSmoothSlider(
          inp,
          () => {
            if (typeof prevInput === "function") prevInput.call(inp);
            inp.dispatchEvent(new Event("input"));
          },
          () => {
            if (typeof prevChange === "function") prevChange.call(inp);
            inp.dispatchEvent(new Event("change"));
          }
        );
      }
    });
  }

  const CSS = `
    #sh-client-root {
      position: fixed; inset: 0; z-index: 2147483640;
      display: none; align-items: center; justify-content: center;
      background: radial-gradient(circle at 50% 35%, rgba(8, 11, 18, 0.56) 0%, rgba(4, 5, 9, 0.74) 100%);
      backdrop-filter: blur(var(--solas-blur, 18px));
      color-scheme: dark;
      accent-color: var(--solas-accent, #ededf0);
      font-family: "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", system-ui, sans-serif !important;
      font-size: 13px !important; line-height: 1.38 !important; letter-spacing: normal !important;
      text-transform: none !important; text-align: left !important;
      color: var(--solas-text, #ededf0);
      -webkit-font-smoothing: antialiased;
      overscroll-behavior: contain;
    }
    @keyframes solasShellIn {
      from { opacity: 0; transform: translate3d(0, 8px, 0) scale(0.982); }
      to { opacity: 1; transform: translate3d(0, 0, 0) scale(1); }
    }
    @keyframes solasPulseBind {
      0%, 100% { box-shadow: 0 0 0 0 var(--solas-accent-soft, rgba(255, 255, 255, 0.18)); }
      50% { box-shadow: 0 0 0 3px var(--solas-accent-soft, rgba(255, 255, 255, 0.28)); }
    }
    #sh-client-root *, #sh-client-root :is(div, span, p, h1, h2, h3, button, input, select, textarea, label, aside, section, code, b, strong, small, em, a) {
      box-sizing: border-box !important;
      font-family: "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", system-ui, sans-serif !important;
      letter-spacing: normal;
      text-shadow: none !important;
      text-transform: none;
    }
    #sh-client-root :where(span, b, strong, small, em, a, code) {
      font-size: inherit !important;
      line-height: inherit !important;
    }
    #sh-client-root :is(.sh-badge, .sh-status-dot, .sh-tele-pill, .sh-group-lbl, .sh-tab-cnt, .sh-bind, .sh-kbd-hint, code, #sh-res-readout, #sh-fps-diag-out) {
      font-family: "JetBrains Mono", "Cascadia Code", Consolas, monospace !important;
    }
    #sh-client-shell {
      position: relative;
      width: min(1090px, 94vw);
      height: min(720px, 90vh);
      max-width: 96vw;
      max-height: 94vh;
      border-radius: var(--solas-radius, 11px);
      border: 1px solid var(--solas-border-hi, rgba(255, 255, 255, 0.14));
      background: var(--solas-bg, #0b0b0d);
      backdrop-filter: blur(var(--solas-blur, 18px));
      box-shadow: 0 32px 96px rgba(0, 0, 0, 0.76), 0 0 0 1px rgba(0, 0, 0, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.08);
      display: flex; flex-direction: column; overflow: hidden;
      contain: layout style;
      will-change: transform, opacity;
    }
    #sh-client-shell::before {
      content: "";
      position: absolute; top: 0; left: 0; right: 0; height: 140px;
      pointer-events: none; z-index: 0;
      background: radial-gradient(62% 110px at 22% 0%, var(--solas-accent-soft, rgba(255, 255, 255, 0.08)), transparent 78%);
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
    #sh-client-shell.solas-has-wallpaper .sh-sidebar { background: rgba(9, 11, 16, 0.58); }
    #sh-client-shell.solas-has-wallpaper .sh-card { background: rgba(15, 18, 25, 0.64); }
    #sh-client-shell.solas-has-wallpaper .sh-subpanel,
    #sh-client-shell.solas-has-wallpaper .solas-preset-btn { background: rgba(12, 15, 21, 0.60); }
    .sh-topbar, .sh-main { position: relative; z-index: 1; }

    /* Top Command Bar */
    .sh-topbar {
      height: 52px; flex: none;
      display: flex; align-items: center; gap: 8px;
      padding: 0 15px;
      background: linear-gradient(180deg, rgba(255, 255, 255, 0.032) 0%, rgba(255, 255, 255, 0.008) 100%);
      border-bottom: 1px solid var(--solas-border, rgba(255, 255, 255, 0.08));
    }
    .sh-brand {
      display: flex; align-items: center; gap: 8px;
      color: var(--solas-text, #ededf0);
      font-size: 13px !important; font-weight: 700 !important; line-height: 1.2 !important;
      letter-spacing: 0.17em !important; text-transform: uppercase !important;
      white-space: nowrap !important;
    }
    .sh-brand-mark {
      width: 26px; height: 26px; border-radius: 7px;
      display: inline-flex; align-items: center; justify-content: center;
      background: var(--solas-accent-soft, rgba(255, 255, 255, 0.09));
      border: 1px solid var(--solas-border-hi, rgba(255, 255, 255, 0.18));
      color: var(--solas-accent, #ededf0);
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.25);
    }
    #sh-client-root .sh-badge {
      font-size: 10px !important; font-weight: 600 !important; line-height: 1.2 !important; letter-spacing: 0.02em;
      padding: 2px 6px; border-radius: 5px;
      background: rgba(255, 255, 255, 0.05);
      border: 1px solid var(--solas-border, rgba(255, 255, 255, 0.1));
      color: var(--solas-muted, #9a9aa6);
      text-transform: none;
    }
    #sh-client-root .sh-status-dot {
      display: inline-flex; align-items: center; gap: 5px;
      padding: 3px 8px; border-radius: 999px;
      background: rgba(255, 255, 255, 0.03);
      border: 1px solid var(--solas-border, rgba(255, 255, 255, 0.08));
      font-size: 10px !important; line-height: 1.2 !important; color: var(--solas-muted, #9a9aa6);
      white-space: nowrap;
    }
    .sh-status-dot::before {
      content: ""; width: 6px; height: 6px; border-radius: 50%;
      background: #34d399;
      box-shadow: 0 0 8px rgba(52, 211, 153, 0.7);
    }
    .sh-tele-strip {
      display: inline-flex; align-items: center; gap: 5px;
      margin-left: 2px; flex: none;
    }
    #sh-client-root .sh-tele-pill {
      display: inline-flex; align-items: center; gap: 4px;
      height: 24px; padding: 0 7px; border-radius: 6px;
      background: rgba(0, 0, 0, 0.26);
      border: 1px solid var(--solas-border, rgba(255, 255, 255, 0.07));
      font-size: 10.5px !important; line-height: 1 !important; color: var(--solas-muted, #9a9aa6);
      white-space: nowrap;
    }
    #sh-client-root .sh-tele-pill b {
      color: var(--solas-accent, #ededf0);
      font-weight: 700 !important;
      font-size: 10.5px !important;
    }
    .sh-search-wrap {
      position: relative; flex: 1 1 155px; min-width: 140px; max-width: 235px; margin-left: auto;
      display: flex; align-items: center;
    }
    .sh-search-wrap > svg {
      position: absolute; left: 9px; color: var(--solas-dim, #5e5e69); pointer-events: none;
    }
    .sh-search {
      width: 100%; height: 29px !important;
      background: rgba(0, 0, 0, 0.34);
      border: 1px solid var(--solas-border, rgba(255, 255, 255, 0.09));
      border-radius: calc(var(--solas-radius, 10px) * 0.65); padding: 0 30px 0 28px !important;
      color: var(--solas-text, #ededf0); font-size: 12px !important; line-height: 1.2 !important; outline: none;
      transition: border-color 0.14s ease, background 0.14s ease, box-shadow 0.14s ease;
    }
    .sh-search::placeholder { color: var(--solas-dim, #5e5e69); }
    .sh-search:focus {
      background: rgba(0, 0, 0, 0.5);
      border-color: var(--solas-accent, rgba(255, 255, 255, 0.35));
      box-shadow: 0 0 0 2px var(--solas-accent-soft, rgba(255, 255, 255, 0.1));
    }
    #sh-client-root .sh-kbd-hint {
      position: absolute; right: 7px;
      padding: 1px 5px; border-radius: 4px;
      background: rgba(255, 255, 255, 0.05);
      border: 1px solid var(--solas-border, rgba(255, 255, 255, 0.09));
      color: var(--solas-dim, #5e5e69);
      font-size: 9.5px !important; line-height: 1.2 !important; pointer-events: none;
    }
    .sh-search:focus + .sh-kbd-hint { display: none; }

    /* Main Split Layout & Modern Scrollbars */
    .sh-main { flex: 1; display: flex; min-height: 0; }
    .sh-sidebar, .sh-content {
      --solas-sb-thumb: rgba(255, 255, 255, 0.2);
      --solas-sb-track: transparent;
      scrollbar-width: thin;
      scrollbar-color: var(--solas-sb-thumb) var(--solas-sb-track);
    }
    @supports not (scrollbar-color: auto) {
      .sh-sidebar, .sh-content { scrollbar-width: auto; }
      .sh-content::-webkit-scrollbar, .sh-sidebar::-webkit-scrollbar { width: 6px; height: 6px; }
      .sh-content::-webkit-scrollbar-thumb, .sh-sidebar::-webkit-scrollbar-thumb { background: var(--solas-sb-thumb); border-radius: 999px; }
      .sh-content::-webkit-scrollbar-track, .sh-sidebar::-webkit-scrollbar-track { background: var(--solas-sb-track); }
    }

    /* Sidebar Navigation */
    .sh-sidebar {
      width: 202px; flex: none; padding: 10px 9px;
      border-right: 1px solid var(--solas-border, rgba(255, 255, 255, 0.08));
      background: var(--solas-sidebar, #0e0e11);
      display: flex; flex-direction: column; gap: 2px; overflow-y: auto;
    }
    .sh-group-lbl {
      padding: 10px 10px 4px !important; margin: 0 !important;
      font-size: 9.5px !important; font-weight: 700 !important; line-height: 1.2 !important;
      letter-spacing: 0.11em !important;
      color: var(--solas-dim, #5e5e69); text-transform: uppercase !important;
    }
    .sh-group-lbl:first-child { padding-top: 2px !important; }
    .sh-tab {
      position: relative; display: flex !important; align-items: center !important; gap: 9px !important;
      height: 33px !important; min-height: 33px !important; padding: 0 10px !important; margin: 0 !important;
      border-radius: calc(var(--solas-radius, 10px) * 0.65) !important; border: 1px solid transparent !important;
      background: transparent; color: var(--solas-muted, #9a9aa6);
      font-size: 12.5px !important; font-weight: 500 !important; line-height: 1.2 !important;
      cursor: pointer; text-align: left !important; white-space: nowrap !important;
      width: 100% !important; min-width: 0 !important; box-shadow: none !important;
      transition: background 0.13s ease, color 0.13s ease, border-color 0.13s ease;
    }
    .sh-tab > span {
      font-size: 12.5px !important; line-height: 1.2 !important;
      white-space: nowrap !important; overflow: hidden !important; text-overflow: ellipsis !important;
    }
    .sh-tab:hover { background: rgba(255, 255, 255, 0.042); color: var(--solas-text, #ededf0); }
    .sh-tab:focus-visible { outline: 2px solid var(--solas-accent, #ededf0); outline-offset: -2px; }
    .sh-tab.active {
      background: var(--solas-accent-soft, rgba(255, 255, 255, 0.09));
      border-color: var(--solas-border-hi, rgba(255, 255, 255, 0.16)) !important;
      color: var(--solas-text, #ededf0); font-weight: 600 !important;
      box-shadow: 0 4px 14px rgba(0, 0, 0, 0.22) !important;
    }
    .sh-tab.active::before {
      content: ""; position: absolute; left: 0; top: 6px; bottom: 6px; width: 2.5px;
      border-radius: 3px; background: var(--solas-accent, #ededf0);
      box-shadow: 0 0 8px var(--solas-accent, #ededf0);
    }
    .sh-tab.active svg { color: var(--solas-accent, #ededf0); }
    #sh-client-root .sh-tab-cnt {
      margin-left: auto !important; flex: none !important;
      padding: 1px 6px !important; border-radius: 999px !important;
      background: rgba(255, 255, 255, 0.04);
      font-size: 10px !important; line-height: 1.25 !important; color: var(--solas-dim, #5e5e69);
    }
    .sh-tab.active .sh-tab-cnt {
      background: var(--solas-accent-soft, rgba(255, 255, 255, 0.14));
      color: var(--solas-accent, #ededf0);
      font-weight: 600 !important;
    }
    .sh-sidebar-foot {
      margin-top: auto; padding: 10px 6px 2px;
      border-top: 1px solid var(--solas-border, rgba(255, 255, 255, 0.07));
      display: flex; flex-direction: column; gap: 6px;
    }
    .sh-sidebar-meta {
      display: flex; align-items: center; justify-content: space-between; gap: 6px;
      font-size: 11px !important; line-height: 1.3 !important; color: var(--solas-muted, #9a9aa6); padding: 0 4px;
      white-space: nowrap;
    }
    .sh-sidebar-meta strong {
      overflow: hidden; text-overflow: ellipsis; max-width: 112px;
      font-size: 11px !important;
    }

    /* Content Area, Header & Filter Chips */
    .sh-content {
      flex: 1; padding: 16px 20px 20px; overflow-y: auto;
      display: flex; flex-direction: column; gap: 12px;
      overscroll-behavior: contain;
    }
    .sh-sec-head {
      display: flex; align-items: center; justify-content: space-between; gap: 12px; flex-wrap: wrap;
      padding-bottom: 11px;
      border-bottom: 1px solid var(--solas-border, rgba(255, 255, 255, 0.08));
    }
    .sh-sec-titles { display: flex; flex-direction: column; gap: 2px; min-width: 0; }
    .sh-sec-head h2 { margin: 0 !important; padding: 0 !important; font-size: 16px !important; font-weight: 700 !important; line-height: 1.25 !important; letter-spacing: -0.015em !important; color: var(--solas-text, #ededf0); text-transform: none !important; }
    .sh-sec-head span { font-size: 11.5px !important; line-height: 1.35 !important; color: var(--solas-muted, #9a9aa6); }
    .sh-filter-bar {
      display: inline-flex; align-items: center; gap: 4px;
      padding: 3px; border-radius: calc(var(--solas-radius, 10px) * 0.7);
      background: rgba(0, 0, 0, 0.28);
      border: 1px solid var(--solas-border, rgba(255, 255, 255, 0.08));
    }
    .sh-chip {
      height: 23px !important; padding: 0 9px !important; border-radius: calc(var(--solas-radius, 10px) * 0.5);
      border: 1px solid transparent; background: transparent;
      color: var(--solas-muted, #9a9aa6); font-size: 11px !important; font-weight: 500 !important; line-height: 1 !important;
      cursor: pointer; transition: background 0.12s, color 0.12s;
    }
    .sh-chip:hover { color: var(--solas-text, #ededf0); background: rgba(255, 255, 255, 0.04); }
    .sh-chip.active {
      background: var(--solas-accent-soft, rgba(255, 255, 255, 0.12));
      border-color: var(--solas-border-hi, rgba(255, 255, 255, 0.2));
      color: var(--solas-text, #ededf0); font-weight: 600;
    }

    /* Solas 3-Column Mod Grid & Elevated Tiles */
    .sh-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(236px, 1fr));
      gap: 11px; align-content: start;
    }
    .sh-card {
      position: relative;
      display: flex; flex-direction: column; gap: 10px;
      min-width: 0 !important;
      border-radius: max(0px, calc(var(--solas-radius, 12px) - 1px));
      border: 1px solid var(--solas-border, rgba(148, 163, 184, 0.14));
      background: linear-gradient(180deg, rgba(255, 255, 255, 0.03) 0%, rgba(0, 0, 0, 0.08) 100%), var(--solas-surface, rgba(20, 27, 42, 0.78));
      padding: 13px 14px;
      box-shadow: 0 6px 20px rgba(0, 0, 0, 0.24), inset 0 1px 0 rgba(255, 255, 255, 0.05);
      transition: border-color 140ms ease, background 140ms ease, box-shadow 140ms ease, transform 140ms ease;
      content-visibility: auto;
      contain-intrinsic-size: auto 240px auto 156px;
    }
    @supports not (content-visibility: auto) {
      .sh-card { contain: layout style paint; }
    }
    @media (prefers-reduced-motion: no-preference) {
      #sh-client-shell { animation: solasShellIn 165ms cubic-bezier(0.16, 1, 0.3, 1); }
      .sh-card:not(.span-2):hover { transform: translateY(-1.5px); }
    }
    @media (prefers-reduced-motion: reduce) {
      #sh-client-shell { animation: none; }
      .sh-card:hover { transform: none; }
    }
    .sh-card:hover {
      background: linear-gradient(180deg, rgba(255, 255, 255, 0.055) 0%, rgba(0, 0, 0, 0.06) 100%), var(--solas-surface-hover, rgba(28, 38, 58, 0.88));
      border-color: var(--solas-border-hi, rgba(56, 189, 248, 0.38));
      box-shadow: 0 10px 26px rgba(0, 0, 0, 0.34), inset 0 1px 0 rgba(255, 255, 255, 0.08);
    }
    .sh-card.on {
      background: linear-gradient(180deg, var(--solas-accent-soft, rgba(56, 189, 248, 0.14)) 0%, rgba(0, 0, 0, 0.08) 70%), var(--solas-surface-on, rgba(18, 34, 52, 0.88));
      border-color: var(--solas-border-hi, rgba(56, 189, 248, 0.44));
      box-shadow: 0 8px 24px rgba(0, 0, 0, 0.32), inset 0 1px 0 rgba(255, 255, 255, 0.09);
    }
    .sh-card.pinned {
      border-color: var(--solas-border-hi, rgba(56, 189, 248, 0.48));
    }
    .sh-tile-top {
      display: flex; align-items: center; justify-content: space-between; gap: 6px;
    }
    .sh-tile-emblem {
      width: 34px; height: 34px; border-radius: 9px; flex: none;
      display: inline-flex; align-items: center; justify-content: center;
      background: rgba(0, 0, 0, 0.32);
      border: 1px solid var(--solas-border, rgba(148, 163, 184, 0.16));
      color: var(--solas-muted, #94a3b8);
      transition: background 140ms ease, color 140ms ease, border-color 140ms ease, box-shadow 140ms ease;
    }
    .sh-card.on .sh-tile-emblem {
      background: var(--solas-accent-soft, rgba(56, 189, 248, 0.18));
      border-color: var(--solas-accent, #38bdf8);
      color: var(--solas-accent, #38bdf8);
      box-shadow: 0 0 16px var(--solas-accent-soft, rgba(56, 189, 248, 0.25));
    }
    .sh-tile-tools {
      display: inline-flex; align-items: center; gap: 4px;
    }
    .sh-tile-body {
      flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 3px;
    }
    .sh-card:not(.span-2) .sh-card-desc {
      display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical;
      line-clamp: 2; overflow: clip;
    }
    .sh-tile-actions {
      display: flex !important; align-items: center !important; gap: 7px !important;
      width: 100% !important; min-width: 0 !important;
      margin-top: auto; padding-top: 2px;
    }
    #sh-client-root .sh-tile-toggle {
      position: relative; flex: 1 1 0 !important; min-width: 0 !important;
      width: auto !important; height: 30px !important; padding: 0 10px !important; margin: 0 !important;
      border-radius: 7px !important;
      border: 1px solid rgba(248, 113, 113, 0.30) !important;
      background: rgba(127, 29, 29, 0.24) !important;
      color: #fca5a5 !important;
      font-family: "JetBrains Mono", Consolas, monospace !important;
      font-size: 10.5px !important; font-weight: 800 !important; line-height: 1 !important;
      letter-spacing: 0.10em !important; text-transform: uppercase !important;
      display: inline-flex !important; align-items: center !important; justify-content: center !important; gap: 6px !important;
      white-space: nowrap !important; overflow: hidden !important;
      cursor: pointer; user-select: none;
      transition: background 140ms ease, border-color 140ms ease, color 140ms ease, box-shadow 140ms ease;
    }
    #sh-client-root .sh-tile-toggle:hover {
      background: rgba(153, 27, 27, 0.36) !important;
      border-color: rgba(248, 113, 113, 0.50) !important;
    }
    #sh-client-root .sh-tile-toggle input {
      position: absolute; opacity: 0; width: 0; height: 0; pointer-events: none;
    }
    #sh-client-root .sh-tile-toggle:has(input:focus-visible) {
      outline: 2px solid var(--solas-accent, #38bdf8); outline-offset: 2px;
    }
    #sh-client-root .sh-tile-toggle.is-on {
      background: rgba(16, 185, 129, 0.20) !important;
      border-color: rgba(52, 211, 153, 0.52) !important;
      color: #6ee7b7 !important;
      box-shadow: 0 0 14px rgba(16, 185, 129, 0.16);
    }
    #sh-client-root .sh-tile-toggle.is-on:hover {
      background: rgba(16, 185, 129, 0.30) !important;
      border-color: rgba(52, 211, 153, 0.72) !important;
    }
    #sh-client-root .sh-tile-opt-btn {
      width: auto !important; min-width: 0 !important; height: 30px !important;
      padding: 0 10px !important; margin: 0 !important; border-radius: 7px !important;
      border: 1px solid var(--solas-border, rgba(148, 163, 184, 0.20)) !important;
      background: rgba(255, 255, 255, 0.05) !important;
      color: var(--solas-muted, #94a3b8) !important;
      font-family: "JetBrains Mono", Consolas, monospace !important;
      font-size: 10px !important; font-weight: 700 !important; line-height: 1 !important;
      letter-spacing: 0.06em !important; text-transform: uppercase !important;
      display: inline-flex !important; align-items: center !important; justify-content: center !important; gap: 5px !important;
      white-space: nowrap !important; overflow: hidden !important;
      cursor: pointer; flex: none !important;
      transition: background 120ms ease, color 120ms ease, border-color 120ms ease;
    }
    #sh-client-root .sh-tile-opt-btn:hover, #sh-client-root .sh-tile-opt-btn.open {
      background: var(--solas-accent-soft, rgba(56, 189, 248, 0.16)) !important;
      border-color: var(--solas-border-hi, rgba(56, 189, 248, 0.44)) !important;
      color: var(--solas-accent, #38bdf8) !important;
    }

    /* Brand-Consistent Range Sliders, Checkboxes & Form Inputs */
    #sh-client-root input[type="range"] {
      -webkit-appearance: none !important; appearance: none !important;
      width: 152px; height: 22px; margin: 0; padding: 0;
      background: transparent !important; border: none !important; outline: none !important;
      cursor: pointer !important; touch-action: none !important; user-select: none !important;
      --solas-pct: 50%;
    }
    #sh-client-root input[type="range"]:focus-visible {
      outline: 2px solid var(--solas-accent, #ededf0) !important;
      outline-offset: 3px !important;
      border-radius: 6px;
    }
    #sh-client-root input[type="range"]::-webkit-slider-runnable-track {
      height: 6px; border-radius: 999px;
      background: linear-gradient(to right, var(--solas-accent, #f59e0b) var(--solas-pct), rgba(255, 255, 255, 0.16) var(--solas-pct));
    }
    #sh-client-root input[type="range"]::-webkit-slider-thumb {
      -webkit-appearance: none !important; appearance: none !important;
      width: 15px; height: 15px; margin-top: -4.5px; border-radius: 50%;
      background: #ffffff; border: 2.5px solid var(--solas-accent, #f59e0b);
      box-shadow: 0 2px 7px rgba(0, 0, 0, 0.6);
      transition: transform 100ms ease, box-shadow 100ms ease;
    }
    #sh-client-root input[type="range"]:hover::-webkit-slider-thumb,
    #sh-client-root input[type="range"]:active::-webkit-slider-thumb {
      transform: scale(1.18);
      box-shadow: 0 0 0 4px var(--solas-accent-soft, rgba(255, 255, 255, 0.16)), 0 2px 8px rgba(0, 0, 0, 0.7);
    }
    #sh-client-root input[type="range"]::-moz-range-track {
      height: 6px; border-radius: 999px; background: rgba(255, 255, 255, 0.16);
    }
    #sh-client-root input[type="range"]::-moz-range-progress {
      height: 6px; border-radius: 999px; background: var(--solas-accent, #f59e0b);
    }
    #sh-client-root input[type="range"]::-moz-range-thumb {
      width: 15px; height: 15px; border-radius: 50%;
      background: #ffffff; border: 2.5px solid var(--solas-accent, #f59e0b);
      box-shadow: 0 2px 7px rgba(0, 0, 0, 0.6);
    }
    #sh-client-root input[type="checkbox"]:not(.sh-sw-inp) {
      -webkit-appearance: none !important; appearance: none !important;
      width: 17px; height: 17px; margin: 0; border-radius: 5px;
      border: 1.5px solid var(--solas-border-hi, rgba(255, 255, 255, 0.24));
      background: rgba(0, 0, 0, 0.35); cursor: pointer;
      display: inline-grid; place-content: center; flex: none;
      transition: background 0.13s ease, border-color 0.13s ease;
    }
    #sh-client-root input[type="checkbox"]:not(.sh-sw-inp)::before {
      content: ""; width: 9px; height: 5px;
      border-left: 2px solid var(--solas-accent-ink, #09090b);
      border-bottom: 2px solid var(--solas-accent-ink, #09090b);
      transform: rotate(-45deg) scale(0);
      transition: transform 0.12s cubic-bezier(0.16, 1, 0.3, 1);
    }
    #sh-client-root input[type="checkbox"]:not(.sh-sw-inp):checked {
      background: var(--solas-accent, #ededf0);
      border-color: var(--solas-accent, #ededf0);
    }
    #sh-client-root input[type="checkbox"]:not(.sh-sw-inp):checked::before {
      transform: rotate(-45deg) scale(1);
    }
    #sh-client-root input[type="checkbox"]:not(.sh-sw-inp):focus-visible {
      outline: 2px solid var(--solas-accent, #ededf0); outline-offset: 2px;
    }
    #sh-client-root input[type="color"] {
      -webkit-appearance: none !important; appearance: none !important;
      width: 34px; height: 24px; padding: 2px; border-radius: 6px;
      border: 1px solid var(--solas-border-hi, rgba(255, 255, 255, 0.2));
      background: rgba(0, 0, 0, 0.35); cursor: pointer;
    }
    #sh-client-root input[type="color"]::-webkit-color-swatch-wrapper { padding: 0; }
    #sh-client-root input[type="color"]::-webkit-color-swatch { border: none; border-radius: 4px; }

    /* Alerts & Verdicts */
    .sh-anticheat-alert {
      border-radius: calc(var(--solas-radius, 10px) * 0.85);
      border: 1px solid rgba(248, 113, 113, 0.6);
      border-left: 3px solid #f87171;
      background: rgba(127, 29, 29, 0.24);
      color: #fecaca;
      padding: 11px 13px;
      font-size: 12px; line-height: 1.45;
    }
    .sh-anticheat-alert b { color: #fca5a5; }
    .sh-anticheat-ok {
      border-radius: calc(var(--solas-radius, 10px) * 0.85);
      border: 1px solid rgba(52, 211, 153, 0.45);
      border-left: 3px solid #34d399;
      background: rgba(6, 78, 59, 0.22);
      color: #d1fae5;
      padding: 10px 13px;
      font-size: 12px; line-height: 1.45;
    }

    /* Card Controls */
    .sh-card.span-2 { grid-column: 1 / -1; }
    .sh-card-row { display: flex; align-items: center; gap: 7px; }
    .sh-card-info { flex: 1; min-width: 0; }
    .sh-card-title { font-size: 13px !important; font-weight: 600 !important; line-height: 1.3 !important; color: var(--solas-text, #ededf0); letter-spacing: -0.01em !important; display: flex; align-items: center; gap: 6px; flex-wrap: wrap; }
    .sh-card-desc { font-size: 11.2px !important; line-height: 1.4 !important; color: var(--solas-muted, #9a9aa6); margin-top: 2px !important; }
    .sh-bind {
      height: 23px !important; min-width: 34px; padding: 0 7px !important; border-radius: 5px;
      border: 1px solid var(--solas-border, rgba(255, 255, 255, 0.1));
      background: rgba(0, 0, 0, 0.26);
      color: var(--solas-muted, #9a9aa6);
      font-size: 10px !important; font-weight: 600 !important; line-height: 1 !important; cursor: pointer;
      display: inline-flex; align-items: center; justify-content: center;
      transition: border-color 0.12s, color 0.12s, background 0.12s;
    }
    .sh-bind:hover { border-color: var(--solas-border-hi); color: var(--solas-text); background: rgba(255, 255, 255, 0.05); }
    .sh-bind.bound { color: var(--solas-accent, #ededf0); border-color: var(--solas-border-hi); }
    .sh-bind.recording { border-color: var(--solas-accent); color: var(--solas-accent); animation: solasPulseBind 1s infinite; }
    .sh-gear:not(.sh-tile-opt-btn), .sh-pin {
      width: 25px !important; height: 25px !important; padding: 0 !important; border-radius: 6px;
      border: 1px solid transparent; background: transparent;
      color: var(--solas-dim, #5e5e69); cursor: pointer; flex: none;
      display: inline-flex; align-items: center; justify-content: center;
      transition: background 0.12s, color 0.12s, border-color 0.12s;
    }
    .sh-gear:not(.sh-tile-opt-btn) { color: var(--solas-muted, #9a9aa6); }
    .sh-gear:not(.sh-tile-opt-btn):hover, .sh-pin:hover { background: rgba(255, 255, 255, 0.065); color: var(--solas-text, #ededf0); border-color: var(--solas-border); }
    .sh-gear:not(.sh-tile-opt-btn).open, .sh-pin.active {
      background: var(--solas-accent-soft, rgba(255, 255, 255, 0.12));
      color: var(--solas-accent, #ededf0);
      border-color: var(--solas-border-hi, rgba(255, 255, 255, 0.2));
    }
    .sh-pin.active svg { fill: currentColor; }

    /* Accessible Switch */
    .sh-switch { position: relative; width: 34px; height: 19px; flex: none; }
    .sh-switch input { opacity: 0; width: 0; height: 0; position: absolute; }
    .sh-slider {
      position: absolute; inset: 0; border-radius: 999px;
      background: rgba(255, 255, 255, 0.08);
      border: 1px solid var(--solas-border, rgba(255, 255, 255, 0.12));
      cursor: pointer; transition: background 0.16s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.16s;
    }
    .sh-slider::before {
      content: ""; position: absolute; width: 13px; height: 13px; left: 2px; top: 2px;
      border-radius: 50%; background: var(--solas-muted, #9a9aa6);
      transition: transform 0.16s cubic-bezier(0.16, 1, 0.3, 1), background 0.16s;
    }
    .sh-switch input:focus-visible + .sh-slider {
      outline: 2px solid var(--solas-accent, #ededf0);
      outline-offset: 2px;
    }
    .sh-switch input:checked + .sh-slider {
      background: var(--solas-accent, #ededf0);
      border-color: var(--solas-accent, #ededf0);
    }
    .sh-switch input:checked + .sh-slider::before {
      transform: translateX(15px);
      background: var(--solas-accent-ink, #09090b);
    }

    /* Drawers, Inputs, Buttons & Subpanels */
    .sh-drawer {
      margin-top: 11px; padding-top: 11px;
      border-top: 1px solid var(--solas-border, rgba(255, 255, 255, 0.08));
      display: flex; flex-direction: column; gap: 8px;
    }
    .sh-drawer-foot {
      display: flex; align-items: center; justify-content: flex-end; gap: 6px;
      padding-top: 4px;
    }
    .sh-setting-row {
      display: flex; align-items: center; justify-content: space-between; gap: 10px;
      font-size: 12px !important; line-height: 1.35 !important; color: var(--solas-muted, #9a9aa6);
      padding: 2px 0;
    }
    #sh-client-root .sh-val-pill {
      min-width: 42px; padding: 2px 6px; border-radius: 5px;
      background: rgba(0, 0, 0, 0.32);
      border: 1px solid var(--solas-border, rgba(255, 255, 255, 0.08));
      text-align: center; font-family: "JetBrains Mono", Consolas, monospace !important;
      font-size: 10.5px !important; font-weight: 600 !important; line-height: 1.2 !important; color: var(--solas-accent, #ededf0);
    }
    .sh-input {
      background: rgba(0, 0, 0, 0.36);
      border: 1px solid var(--solas-border, rgba(255, 255, 255, 0.11));
      border-radius: calc(var(--solas-radius, 10px) * 0.6); padding: 5px 9px;
      color: var(--solas-text, #ededf0); font-size: 12px !important; line-height: 1.3 !important; outline: none;
      transition: border-color 0.13s ease, box-shadow 0.13s ease;
    }
    .sh-input:focus {
      border-color: var(--solas-accent, rgba(255, 255, 255, 0.32));
      box-shadow: 0 0 0 2px var(--solas-accent-soft, rgba(255, 255, 255, 0.1));
    }
    .sh-btn {
      height: 28px !important; padding: 0 11px !important; border-radius: calc(var(--solas-radius, 10px) * 0.6);
      border: 1px solid var(--solas-border, rgba(255, 255, 255, 0.11));
      background: rgba(255, 255, 255, 0.045);
      color: var(--solas-text, #ededf0);
      font-size: 11.5px !important; font-weight: 500 !important; line-height: 1 !important; cursor: pointer; white-space: nowrap;
      display: inline-flex; align-items: center; justify-content: center; gap: 6px;
      transition: background 0.12s, border-color 0.12s, transform 0.08s;
    }
    .sh-btn:hover { background: rgba(255, 255, 255, 0.095); border-color: var(--solas-border-hi); }
    .sh-btn:active { transform: translateY(0.5px); }
    .sh-btn:focus-visible { outline: 2px solid var(--solas-accent, #ededf0); outline-offset: 2px; }
    .sh-btn-sm { height: 26px !important; padding: 0 9px !important; font-size: 11px !important; }
    .sh-btn-xs { height: 23px !important; padding: 0 7px !important; font-size: 10.5px !important; }
    .sh-btn-gold {
      background: var(--solas-accent, #ededf0);
      border-color: var(--solas-accent, #ededf0);
      color: var(--solas-accent-ink, #09090b);
      font-weight: 600;
      box-shadow: 0 4px 14px rgba(0, 0, 0, 0.25);
    }
    .sh-btn-gold:hover { filter: brightness(0.93); background: var(--solas-accent, #ededf0); }
    .sh-subpanel {
      background: rgba(0, 0, 0, 0.26);
      border: 1px solid var(--solas-border, rgba(255, 255, 255, 0.08));
      border-radius: max(0px, calc(var(--solas-radius, 10px) - 2px)); padding: 11px;
    }
    .sh-hc-stat {
      padding: 6px 8px;
      border-radius: 6px;
      background: rgba(255, 255, 255, 0.03);
      border: 1px solid var(--solas-border, rgba(255, 255, 255, 0.08));
      display: flex;
      flex-direction: column;
      gap: 2px;
    }
    .sh-hc-stat span {
      font-size: 9px !important;
      color: var(--solas-muted, #9a9aa6);
      letter-spacing: 0.06em;
    }
    .sh-hc-stat b {
      font-family: "JetBrains Mono", "Cascadia Code", Consolas, monospace !important;
      font-size: 13px !important;
      font-weight: 700 !important;
      color: var(--solas-accent, #ededf0);
    }

    /* Theme Studio Cards */
    .solas-preset-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 8px; }
    .solas-preset-btn {
      display: flex; align-items: center; gap: 10px; padding: 9px 11px;
      border-radius: max(0px, calc(var(--solas-radius, 10px) - 2px)); border: 1px solid var(--solas-border);
      background: var(--solas-surface); color: var(--solas-text);
      font-size: 12px; font-weight: 500; cursor: pointer; text-align: left;
      transition: border-color 0.12s, background 0.12s, transform 0.1s;
    }
    .solas-preset-btn:hover { background: var(--solas-surface-hover); border-color: rgba(255, 255, 255, 0.16); }
    .solas-preset-btn.active {
      border-color: var(--solas-accent);
      background: var(--solas-accent-soft);
      box-shadow: inset 0 0 0 1px var(--solas-accent);
    }
    .solas-swatch { width: 20px; height: 20px; border-radius: 6px; border: 1px solid rgba(255, 255, 255, 0.22); flex: none; box-shadow: 0 2px 6px rgba(0, 0, 0, 0.35); }
    .solas-dropzone {
      border: 1.5px dashed var(--solas-border-hi, rgba(255, 255, 255, 0.22));
      border-radius: max(0px, calc(var(--solas-radius, 10px) - 2px)); padding: 18px; text-align: center; cursor: pointer;
      background: rgba(255, 255, 255, 0.018); color: var(--solas-muted);
      font-size: 12px; display: flex; flex-direction: column; align-items: center; gap: 6px;
      transition: border-color 0.14s, background 0.14s;
    }
    .solas-dropzone:hover, .solas-dropzone.drag {
      border-color: var(--solas-accent); background: var(--solas-accent-soft); color: var(--solas-text);
    }

    /* Corner Dock & Modals */
    #sh-corner-dock {
      position: fixed; bottom: 12px; right: 12px; z-index: 2147483000;
      display: flex; align-items: center; gap: 6px;
    }
    #sh-feedback-btn, #sh-hint-pill {
      height: 28px !important; padding: 0 11px !important; border-radius: 999px !important;
      background: var(--solas-bg, rgba(10, 11, 15, 0.9)) !important;
      border: 1px solid var(--solas-border-hi, rgba(255, 255, 255, 0.16)) !important;
      color: var(--solas-muted, #9a9aa6) !important;
      font-family: "JetBrains Mono", Consolas, monospace !important;
      font-size: 10.5px !important; font-weight: 600 !important; letter-spacing: 0.05em !important;
      line-height: 1 !important; text-transform: uppercase !important;
      display: inline-flex !important; align-items: center !important; gap: 6px !important;
      cursor: pointer; backdrop-filter: blur(var(--solas-blur, 12px));
      box-shadow: 0 8px 24px rgba(0, 0, 0, 0.44);
      transition: color 0.14s, border-color 0.14s, transform 0.1s;
    }
    #sh-feedback-btn:hover, #sh-hint-pill:hover {
      color: var(--solas-text, #ededf0) !important;
      border-color: var(--solas-accent, #ededf0) !important;
      transform: translateY(-1px);
    }
    #sh-hint-pill b { color: var(--solas-accent, #ededf0); font-weight: 700 !important; }
    #sh-feedback-btn span, #sh-hint-pill span, #sh-hint-pill b { font-size: inherit !important; line-height: inherit !important; }
    #sh-feedback-modal, #sh-profile-modal {
      position: fixed; inset: 0; z-index: 2147483645;
      display: none; align-items: center; justify-content: center; padding: 16px;
      background: rgba(4, 5, 9, 0.68); backdrop-filter: blur(var(--solas-blur, 12px));
      font-family: "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", system-ui, sans-serif !important;
      overscroll-behavior: contain;
    }
    #sh-feedback-modal *, #sh-feedback-modal :is(div, span, h3, label, input, select, textarea, button),
    #sh-profile-modal *, #sh-profile-modal :is(div, span, h3, label, input, select, textarea, button) {
      box-sizing: border-box !important;
      font-family: "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", system-ui, sans-serif !important;
      letter-spacing: normal; text-shadow: none !important; text-transform: none;
    }
    .sh-fb-panel {
      width: min(460px, 94vw);
      background: var(--solas-bg, #0b0b0d);
      border: 1px solid var(--solas-border-hi, rgba(255, 255, 255, 0.18));
      border-radius: var(--solas-radius, 11px);
      box-shadow: 0 28px 72px rgba(0, 0, 0, 0.78), inset 0 1px 0 rgba(255, 255, 255, 0.06);
      color: var(--solas-text, #ededf0);
      padding: 18px; display: flex; flex-direction: column; gap: 11px;
    }
    .sh-fb-head {
      display: flex; align-items: center; justify-content: space-between;
      padding-bottom: 10px; border-bottom: 1px solid var(--solas-border, rgba(255, 255, 255, 0.08));
    }
    .sh-fb-head h3 { margin: 0 !important; font-size: 14.5px !important; font-weight: 600 !important; color: var(--solas-text, #ededf0); }
    .sh-fb-lbl { font-size: 11.5px !important; font-weight: 500 !important; color: var(--solas-muted, #9a9aa6); margin-bottom: 4px; display: block; }
    .sh-fb-status { font-size: 11.5px !important; min-height: 16px; color: var(--solas-muted, #9a9aa6); }
    .sh-fb-status.err { color: #f87171 !important; }
    .sh-fb-status.ok { color: #4ade80 !important; }
    .solas-color-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(130px, 1fr)); gap: 8px; margin-bottom: 10px; }
    .solas-slider-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 10px; }

    /* Dev-Only Language Selector & Scoped Studio RTL Support */
    .solas-lang-meta-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(160px, 1fr)); gap: 8px; }
    .solas-lang-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(210px, 1fr)); gap: 8px; }
    .solas-lang-btn {
      display: flex !important; align-items: center !important; gap: 10px !important;
      padding: 9px 11px !important; margin: 0 !important; width: 100% !important;
      border-radius: max(0px, calc(var(--solas-radius, 10px) - 2px));
      border: 1px solid var(--solas-border, rgba(255, 255, 255, 0.1));
      background: rgba(0, 0, 0, 0.24);
      color: var(--solas-text, #ededf0);
      cursor: pointer; text-align: start !important;
      transition: border-color 0.13s ease, background 0.13s ease, transform 0.1s ease;
    }
    .solas-lang-btn:hover { background: var(--solas-surface-hover, rgba(255, 255, 255, 0.06)); border-color: var(--solas-border-hi); }
    .solas-lang-btn.active {
      border-color: var(--solas-accent, #38bdf8);
      background: var(--solas-accent-soft, rgba(56, 189, 248, 0.14));
      box-shadow: inset 0 0 0 1px var(--solas-accent, #38bdf8);
    }
    #sh-client-root .solas-lang-code {
      flex: none; min-width: 34px; height: 26px; padding: 0 6px; border-radius: 6px;
      display: inline-flex; align-items: center; justify-content: center;
      background: rgba(255, 255, 255, 0.06); border: 1px solid var(--solas-border);
      font-family: "JetBrains Mono", Consolas, monospace !important;
      font-size: 10.5px !important; font-weight: 700 !important; color: var(--solas-accent);
    }
    .solas-lang-names { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 1px; }
    .solas-lang-native { font-size: 12.5px !important; font-weight: 600 !important; color: var(--solas-text); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .solas-lang-en { font-size: 10.5px !important; color: var(--solas-muted); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .solas-lang-tags { display: inline-flex; align-items: center; gap: 4px; flex: none; }
    #sh-client-root .solas-lang-act-badge { color: var(--solas-accent); border-color: var(--solas-accent); }

    /* Scoped RTL Overrides (Studio & Modals ONLY — never touches game canvas or HUD) */
    #sh-client-shell[dir="rtl"],
    #sh-profile-modal[dir="rtl"],
    #sh-feedback-modal[dir="rtl"] {
      direction: rtl;
      text-align: right !important;
    }
    #sh-client-shell[dir="rtl"] .sh-sidebar {
      border-right: none;
      border-left: 1px solid var(--solas-border, rgba(255, 255, 255, 0.08));
    }
    #sh-client-shell[dir="rtl"] .sh-tab {
      text-align: right !important;
    }
    #sh-client-shell[dir="rtl"] .sh-tab.active::before {
      left: auto;
      right: 0;
    }
    #sh-client-shell[dir="rtl"] .sh-tab-cnt {
      margin-left: 0 !important;
      margin-right: auto !important;
    }
    #sh-client-shell[dir="rtl"] .sh-search-wrap {
      margin-left: 0;
      margin-right: auto;
    }
    #sh-client-shell[dir="rtl"] .sh-search-wrap > svg {
      left: auto;
      right: 9px;
    }
    #sh-client-shell[dir="rtl"] .sh-search {
      padding: 0 28px 0 30px !important;
    }
    #sh-client-shell[dir="rtl"] .sh-kbd-hint {
      right: auto;
      left: 7px;
    }
    #sh-client-shell[dir="rtl"] .sh-tele-strip {
      direction: ltr;
    }

    /* Responsive Breakpoints */
    #sh-client-shell.sh-wide .sh-sidebar { width: 214px; }
    #sh-client-shell.sh-wide .sh-content { padding: 18px 22px; }
    #sh-client-shell.sh-ultrawide .sh-grid { grid-template-columns: repeat(3, minmax(0, 1fr)); }

    #sh-client-shell.sh-compact .sh-grid { grid-template-columns: 1fr; }
    #sh-client-shell.sh-compact .sh-sidebar { width: 156px; padding: 8px 6px; }
    #sh-client-shell.sh-compact .solas-preset-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
    #sh-client-shell.sh-compact .sh-search-wrap { max-width: 185px; }
    #sh-client-shell.sh-compact .sh-tele-strip { display: none; }

    #sh-client-shell.sh-mini .sh-topbar { height: 42px; padding: 0 10px; gap: 6px; }
    #sh-client-shell.sh-mini .sh-status-dot,
    #sh-client-shell.sh-mini .sh-tele-strip,
    #sh-client-shell.sh-mini .sh-sec-head span { display: none; }
    #sh-client-shell.sh-mini .sh-sidebar { width: 122px; }
    #sh-client-shell.sh-mini .sh-tab { font-size: 11.5px; padding: 0 7px; gap: 6px; }
    #sh-client-shell.sh-mini .sh-tab-cnt { display: none; }
    #sh-client-shell.sh-mini .sh-content { padding: 10px 12px; }
    #sh-client-shell.sh-mini .solas-preset-grid { grid-template-columns: 1fr; }

    #sh-client-shell.sh-short .sh-topbar { height: 42px; }
    #sh-client-shell.sh-short .sh-tab { height: 28px !important; min-height: 28px !important; }
    #sh-client-shell.sh-short .sh-content { padding: 10px 14px; gap: 8px; }

    @media (max-width: 920px) {
      #sh-client-shell .sh-tele-strip { display: none; }
    }
    @media (max-width: 860px) {
      #sh-client-shell .sh-grid { grid-template-columns: 1fr; }
      #sh-client-shell .sh-sidebar { width: 156px; padding: 8px 6px; }
      #sh-client-shell .solas-preset-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
      #sh-client-shell .sh-search-wrap { max-width: 185px; }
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
      #sh-client-shell .sh-topbar { height: 42px; }
      #sh-client-shell .sh-tab { height: 28px !important; min-height: 28px !important; }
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

  function updateTopTelemetryStrip() {
    if (!rootEl || !guiOpen) return;
    const strip = rootEl.querySelector("#sh-top-tele");
    if (!strip) return;
    const now = Date.now();
    const wt = window.__shPerfState && window.__shPerfState.workerTelemetry;
    const fpsRaw = sampleLiveFps(now);
    const { inGame } = detectActiveMatchAndMap();
    const pingRaw = sampleLivePing(inGame);
    const hzRaw = window.__shEffectiveMonitorHz ? window.__shEffectiveMonitorHz() : 0;
    const activeCount = R.getMods().filter((m) => m.enabled && m.kind !== "action").length;
    const fpsTxt = fpsRaw > 0 ? Math.round(fpsRaw) : "--";
    const low1Txt = wt && wt.low1 > 0 ? Math.round(wt.low1) : "--";
    const pingTxt = pingRaw > 0 ? Math.round(pingRaw) + "ms" : "--";
    const hzTxt = hzRaw >= 30 ? hzRaw + "Hz" : "VSync";
    strip.innerHTML = `
      <span class="sh-tele-pill">${tr("tele_fps", "FPS")} <b>${fpsTxt}</b></span>
      <span class="sh-tele-pill">1% <b>${low1Txt}</b></span>
      <span class="sh-tele-pill">${tr("tele_ping", "PING")} <b>${pingTxt}</b></span>
      <span class="sh-tele-pill">${tr("tele_disp", "DISP")} <b>${hzTxt}</b></span>
      <span class="sh-tele-pill">${tr("tele_on", "ON")} <b>${activeCount}</b></span>
    `;
  }

  function modMatchesFilter(mod) {
    if (activeFilter === "enabled") return !!mod.enabled && mod.kind !== "action";
    if (activeFilter === "pinned") return !!(R.isPinned && R.isPinned(mod.id));
    if (activeFilter === "bound") return !!mod.bind;
    return true;
  }

  function sortModsWithPinnedFirst(list) {
    if (!R.isPinned) return list;
    return list.slice().sort((a, b) => {
      const pa = R.isPinned(a.id) ? 1 : 0;
      const pb = R.isPinned(b.id) ? 1 : 0;
      return pb - pa;
    });
  }

  function renderModCard(mod) {
    const card = document.createElement("div");
    const hasDrawer = (Array.isArray(mod.settings) && mod.settings.length > 0) || typeof mod.renderCustomPanel === "function";
    const autoExpand = (mod.section === "shell_helper" && !searchQuery) || (mod.section === "spotify" && !searchQuery && mod.id === "spotify-player") || (mod.section === "fun" && mod.id === "troll-redeemer") || (mod.section === "performance" && !searchQuery && mod.id === "uncap-fps");
    const isExpanded = expandedCards.has(mod.id) || autoExpand;
    const spanFull = isExpanded || mod.section === "shell_helper" || mod.section === "spotify" || mod.id === "troll-redeemer" || mod.id === "uncap-fps";
    const pinned = !!(R.isPinned && R.isPinned(mod.id));

    card.className = "sh-card" + (mod.enabled ? " on" : "") + (spanFull ? " span-2" : "") + (pinned ? " pinned" : "");
    card.setAttribute("data-mod-id", mod.id);

    const emblem = document.createElement("div");
    emblem.className = "sh-tile-emblem";
    emblem.innerHTML = SOLAS_ICONS[mod.section] || SOLAS_ICONS.logo;

    const pinBtn = typeof R.togglePin === "function" ? document.createElement("button") : null;
    if (pinBtn) {
      pinBtn.type = "button";
      pinBtn.className = "sh-pin" + (pinned ? " active" : "");
      pinBtn.innerHTML = SOLAS_ICONS.pin;
      pinBtn.title = pinned ? tr("mod_unpin_title", "Unpin module") : tr("mod_pin_title", "Pin module to top");
      pinBtn.onclick = () => {
        R.togglePin(mod.id);
        renderContent();
      };
    }

    const bindBtn = document.createElement("button");
    bindBtn.type = "button";
    bindBtn.className = "sh-bind" + (mod.bind ? " bound" : "");
    bindBtn.textContent = mod.bind ? R.formatKeyCode(mod.bind) : "—";
    bindBtn.title = tr("mod_bind_title", "Click to bind hotkey (Esc/Backspace to clear)");
    bindBtn.onclick = () => {
      bindBtn.textContent = "...";
      bindBtn.classList.add("recording");
      R.startBindCapture((code) => {
        R.setBind(mod.id, code);
        renderContent();
      });
    };

    let gearBtn = null;
    if (hasDrawer) {
      gearBtn = document.createElement("button");
      gearBtn.type = "button";
      gearBtn.className = "sh-gear sh-tile-opt-btn" + (isExpanded ? " open" : "");
      gearBtn.innerHTML = `${SOLAS_ICONS.sliders}<span>${isExpanded ? tr("mod_done", "DONE") : tr("mod_options", "OPTIONS")}</span>`;
      gearBtn.title = isExpanded ? tr("mod_done", "DONE") : tr("mod_options", "OPTIONS");
      gearBtn.onclick = () => {
        if (expandedCards.has(mod.id)) expandedCards.delete(mod.id);
        else expandedCards.add(mod.id);
        renderContent();
      };
    }

    const pinBadge = pinned ? `<span class="sh-badge" style="color:var(--solas-accent);border-color:var(--solas-border-hi);">${tr("mod_pinned", "PINNED")}</span>` : "";

    if (spanFull) {
      // Expanded Options Header Layout
      const row = document.createElement("div");
      row.className = "sh-card-row";
      row.appendChild(emblem);

      const info = document.createElement("div");
      info.className = "sh-card-info";
      info.innerHTML = `<div class="sh-card-title"><span>${mod.name}</span>${pinBadge}</div><div class="sh-card-desc">${mod.description}</div>`;
      row.appendChild(info);

      if (pinBtn) row.appendChild(pinBtn);
      row.appendChild(bindBtn);
      if (gearBtn) row.appendChild(gearBtn);

      if (mod.kind === "action") {
        const actBtn = document.createElement("button");
        actBtn.type = "button";
        actBtn.className = "sh-btn sh-btn-xs sh-btn-gold";
        actBtn.innerHTML = `${SOLAS_ICONS.play} <span>${tr("mod_run", "Run")}</span>`;
        actBtn.onclick = () => R.setEnabled(mod.id, true);
        row.appendChild(actBtn);
      } else {
        const sw = document.createElement("label");
        sw.className = "sh-switch";
        sw.innerHTML = `<input class="sh-sw-inp" type="checkbox" ${mod.enabled ? "checked" : ""}><span class="sh-slider"></span>`;
        sw.querySelector("input").onchange = (e) => {
          const next = e.target.checked;
          card.classList.toggle("on", next);
          R.setEnabled(mod.id, next, true);
          updateTopTelemetryStrip();
        };
        row.appendChild(sw);
      }
      card.appendChild(row);
    } else {
      // Solas Mod Tile Layout
      const top = document.createElement("div");
      top.className = "sh-tile-top";
      const tools = document.createElement("div");
      tools.className = "sh-tile-tools";
      if (pinBtn) tools.appendChild(pinBtn);
      tools.appendChild(bindBtn);
      top.append(emblem, tools);

      const body = document.createElement("div");
      body.className = "sh-tile-body";
      body.innerHTML = `<div class="sh-card-title"><span>${mod.name}</span>${pinBadge}</div><div class="sh-card-desc">${mod.description}</div>`;

      const actions = document.createElement("div");
      actions.className = "sh-tile-actions";
      if (mod.kind === "action") {
        const actBtn = document.createElement("button");
        actBtn.type = "button";
        actBtn.className = "sh-btn sh-btn-sm sh-btn-gold";
        actBtn.style.flex = "1";
        actBtn.innerHTML = `${SOLAS_ICONS.play} <span>${tr("mod_run_action", "RUN ACTION")}</span>`;
        actBtn.onclick = () => R.setEnabled(mod.id, true);
        actions.appendChild(actBtn);
      } else {
        const tog = document.createElement("label");
        tog.className = "sh-tile-toggle" + (mod.enabled ? " is-on" : "");
        tog.innerHTML = `<input class="sh-sw-inp" type="checkbox" ${mod.enabled ? "checked" : ""}><span class="sh-tile-tog-lbl">${mod.enabled ? tr("mod_enabled", "ENABLED") : tr("mod_disabled", "DISABLED")}</span>`;
        const inp = tog.querySelector("input");
        const lbl = tog.querySelector(".sh-tile-tog-lbl");
        inp.onchange = (e) => {
          const next = e.target.checked;
          card.classList.toggle("on", next);
          tog.classList.toggle("is-on", next);
          if (lbl) lbl.textContent = next ? tr("mod_enabled", "ENABLED") : tr("mod_disabled", "DISABLED");
          R.setEnabled(mod.id, next, true);
          updateTopTelemetryStrip();
        };
        actions.appendChild(tog);
      }
      if (gearBtn) actions.appendChild(gearBtn);
      card.append(top, body, actions);
    }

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
          lbl.className = "sh-val-pill";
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
          inp.oninput = () => R.setValue(mod.id, s.key, inp.value);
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
        try {
          mod.renderCustomPanel(drawer, mod);
          enhanceAnyCustomPanelSliders(drawer);
        } catch (e) {
          window.__shErr("gui.panel." + mod.id, e);
        }
      }
      if (Array.isArray(mod.settings) && mod.settings.length > 0 && typeof R.resetMod === "function") {
        const foot = document.createElement("div");
        foot.className = "sh-drawer-foot";
        const rstBtn = document.createElement("button");
        rstBtn.type = "button";
        rstBtn.className = "sh-btn sh-btn-xs";
        rstBtn.innerHTML = `${SOLAS_ICONS.reset} <span>${tr("mod_reset_defaults", "Reset Defaults")}</span>`;
        rstBtn.onclick = () => {
          R.resetMod(mod.id);
          renderContent();
          if (window.__shToast) window.__shToast(tr("toast_mod_reset", `Reset ${mod.name} to defaults.`, { name: mod.name }), { type: "ok" });
        };
        foot.appendChild(rstBtn);
        drawer.appendChild(foot);
      }
      card.appendChild(drawer);
    }

    return card;
  }

  function renderThemesSection(container) {
    if (!T) return;
    const st = T.getState();

    // 1. Designer Presets
    const presetCard = document.createElement("div");
    presetCard.className = "sh-card span-2";
    presetCard.innerHTML = `
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:9px;gap:8px;flex-wrap:wrap;">
        <div class="sh-card-title">${tr("thm_presets_title", "Studio Theme Presets")} <span class="sh-badge">${Object.keys(T.PRESETS).length}</span></div>
        <span style="font-size:11px;color:var(--solas-muted);">${tr("thm_active", "Active")}: <b style="color:var(--solas-accent);">${(T.PRESETS[st.preset] && T.PRESETS[st.preset].name) || st.preset}</b></span>
      </div>
      <div class="solas-preset-grid">
        ${Object.entries(T.PRESETS).map(([id, p]) => `
          <button type="button" class="solas-preset-btn ${st.preset === id ? "active" : ""}" data-preset="${id}">
            <span class="solas-swatch" style="background:linear-gradient(135deg, ${p.vars.bg} 48%, ${p.vars.accent} 52%);"></span>
            <span>${p.name}</span>
          </button>
        `).join("")}
      </div>
    `;
    presetCard.querySelectorAll("[data-preset]").forEach((btn) => {
      btn.onclick = () => {
        T.applyPreset(btn.dataset.preset);
        renderSidebar();
        renderContent();
      };
    });
    container.appendChild(presetCard);

    // 2. Multi-Format Theme & Wallpaper Uploader
    const uploadCard = document.createElement("div");
    uploadCard.className = "sh-card span-2";
    uploadCard.innerHTML = `
      <div class="sh-card-title" style="margin-bottom:4px;">${tr("thm_uploader_title", "Theme & Wallpaper Uploader")}</div>
      <div class="sh-card-desc" style="margin-bottom:10px;">Upload Shell Shockers <code>.css</code> stylesheets, Solas <code>.json</code> theme packages, or <code>.png/.jpg/.webp</code> background wallpapers.</div>
      <div class="solas-dropzone" id="solas-dropzone">
        ${SOLAS_ICONS.upload}
        <div><b style="color:var(--solas-text);">Drop .css, .json, or image files here</b> or click to browse</div>
        <input type="file" id="solas-file-input" accept=".css,.json,image/*" multiple style="display:none;">
      </div>
      <div style="display:flex;gap:6px;margin-top:10px;flex-wrap:wrap;">
        <input id="solas-url-inp" class="sh-input" placeholder="Import .css or .json from URL..." style="flex:1;min-width:180px;">
        <button type="button" class="sh-btn" id="solas-url-btn">${tr("thm_fetch_url", "Fetch URL")}</button>
      </div>
      <div style="margin-top:10px;">
        <div style="display:flex;gap:6px;margin-bottom:6px;flex-wrap:wrap;">
          <input id="solas-raw-name" class="sh-input" placeholder="Custom CSS Theme Name" style="width:210px;">
          <button type="button" class="sh-btn sh-btn-gold" id="solas-raw-add">${tr("thm_add_css", "Add CSS Theme")}</button>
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
            renderSidebar();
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
        if (window.__shToast) window.__shToast("Loaded theme from URL", { type: "ok" });
        renderSidebar();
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
      renderSidebar();
      renderContent();
    };

    // 3. Live Customizer, Wallpaper Controls, Reset & Export
    const customCard = document.createElement("div");
    customCard.className = "sh-card span-2";
    const parsePx = (raw, fb) => { const n = parseInt(raw, 10); return Number.isFinite(n) ? n : fb; };
    const blurNum = parsePx(st.vars.blur, 18);
    const radNum = parsePx(st.vars.radius, 10);
    const bgOpPct = Math.round((Number.isFinite(Number(st.bgOpacity)) ? Number(st.bgOpacity) : 1) * 100);
    const wpPct = Math.round((Number.isFinite(Number(st.wallpaperOpacity)) ? Number(st.wallpaperOpacity) : 0.35) * 100);
    customCard.innerHTML = `
      <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:10px;">
        <div class="sh-card-title">${tr("thm_customizer_title", "Live Customizer & Wallpaper")}</div>
        <div style="display:flex;gap:6px;align-items:center;">
          <button type="button" class="sh-btn sh-btn-sm" id="solas-reset-custom">${SOLAS_ICONS.reset} ${tr("thm_reset_tweaks", "Reset Tweaks")}</button>
          <button type="button" class="sh-btn sh-btn-sm sh-btn-gold" id="solas-export-theme">${SOLAS_ICONS.download} ${tr("thm_export_pkg", "Export .solas.json")}</button>
        </div>
      </div>
      <div class="solas-color-grid">
        <label class="sh-setting-row"><span>Accent</span><input type="color" data-cvar="accent" value="${/^#/.test(st.vars.accent) ? st.vars.accent : "#ededf0"}"></label>
        <label class="sh-setting-row"><span>Background</span><input type="color" data-cvar="bg" value="${/^#/.test(st.vars.bg) ? st.vars.bg : "#0b0b0d"}"></label>
        <label class="sh-setting-row"><span>Surface</span><input type="color" data-cvar="surface" value="${/^#/.test(st.vars.surface) ? st.vars.surface : "#141418"}"></label>
        <label class="sh-setting-row"><span>Text</span><input type="color" data-cvar="text" value="${/^#/.test(st.vars.text) ? st.vars.text : "#ededf0"}"></label>
      </div>
      <div class="solas-slider-grid">
        <div class="sh-setting-row"><span id="solas-rad-lbl">${tr("thm_rad_lbl", `Corner Radius (${radNum}px)`, { v: radNum })}</span><input id="solas-rad-rng" type="range" min="0" max="24" step="1" value="${radNum}"></div>
        <div class="sh-setting-row"><span id="solas-blur-lbl">${tr("thm_blur_lbl", `Glass Blur (${blurNum}px)`, { v: blurNum })}</span><input id="solas-blur-rng" type="range" min="0" max="32" step="1" value="${blurNum}"></div>
        <div class="sh-setting-row"><span id="solas-bgop-lbl">${tr("thm_bgop_lbl", `Menu Opacity (${bgOpPct}%)`, { v: bgOpPct })}</span><input id="solas-bgop-rng" type="range" min="35" max="100" step="1" value="${bgOpPct}"></div>
        <div class="sh-setting-row"><span id="solas-wpop-lbl">${tr("thm_wpop_lbl", `Wallpaper Opacity (${wpPct}%)`, { v: wpPct })}${st.hasWallpaper ? "" : " — upload image above"}</span><input id="solas-wpop-rng" type="range" min="5" max="100" step="1" value="${wpPct}"></div>
        <div class="sh-setting-row">
          <span>${tr("thm_wp_home", "Apply Wallpaper to Home Menu")}</span>
          <div style="display:flex;align-items:center;gap:6px;">
            <input type="checkbox" id="solas-wp-home" ${st.homeWallpaper ? "checked" : ""}>
            ${st.hasWallpaper ? `<button type="button" class="sh-btn sh-btn-xs" id="solas-wp-clear">${tr("thm_clear_img", "Clear Image")}</button>` : ""}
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
      if (radLbl) radLbl.textContent = tr("thm_rad_lbl", `Corner Radius (${v}px)`, { v });
    });
    attachSmoothSlider(customCard.querySelector("#solas-blur-rng"), (v) => {
      T.setCustomVar("blur", v + "px");
      if (blurLbl) blurLbl.textContent = tr("thm_blur_lbl", `Glass Blur (${v}px)`, { v });
    });
    attachSmoothSlider(customCard.querySelector("#solas-bgop-rng"), (v) => {
      T.setBgOpacity(Number(v) / 100);
      if (bgOpLbl) bgOpLbl.textContent = tr("thm_bgop_lbl", `Menu Opacity (${v}%)`, { v });
    });
    attachSmoothSlider(customCard.querySelector("#solas-wpop-rng"), (v) => {
      T.setWallpaperOpts({ opacity: Number(v) / 100 });
      if (wpOpLbl) wpOpLbl.textContent = `${tr("thm_wpop_lbl", `Wallpaper Opacity (${v}%)`, { v })}${T.getState().hasWallpaper ? "" : " — upload image above"}`;
    });
    customCard.querySelector("#solas-wp-home").onchange = function () { T.setWallpaperOpts({ homeWallpaper: this.checked }); };
    const clrBtn = customCard.querySelector("#solas-wp-clear");
    if (clrBtn) clrBtn.onclick = () => { T.setWallpaper(""); renderContent(); };
    customCard.querySelector("#solas-reset-custom").onclick = () => {
      if (typeof T.resetCustomVars === "function") T.resetCustomVars();
      else T.applyPreset(st.preset);
      renderContent();
      if (window.__shToast) window.__shToast("Reset theme tweaks to active preset.", { type: "ok" });
    };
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
            <div class="sh-card-title"><span>${String(item.name).replace(/</g, "&lt;")}</span><span class="sh-badge">CSS</span></div>
            <div class="sh-card-desc">${item.css.length.toLocaleString()} chars</div>
          </div>
        `;
        const editBtn = document.createElement("button");
        editBtn.type = "button";
        editBtn.className = "sh-gear" + (editingCssIds.has(item.id) ? " open" : "");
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
        delBtn.onclick = () => { T.removeCssTheme(item.id); renderSidebar(); renderContent(); };

        const sw = document.createElement("label");
        sw.className = "sh-switch";
        sw.innerHTML = `<input class="sh-sw-inp" type="checkbox" ${item.enabled ? "checked" : ""}><span class="sh-slider"></span>`;
        sw.querySelector("input").onchange = (e) => { T.toggleCssTheme(item.id, e.target.checked); renderSidebar(); renderContent(); };

        row.append(editBtn, dlBtn, delBtn, sw);
        card.appendChild(row);

        if (editingCssIds.has(item.id)) {
          const drawer = document.createElement("div");
          drawer.className = "sh-drawer";
          drawer.innerHTML = `
            <textarea class="sh-input" rows="5" style="width:100%;font-family:'JetBrains Mono',Consolas,monospace;">${item.css.replace(/</g, "&lt;")}</textarea>
            <div style="display:flex;justify-content:flex-end;">
              <button type="button" class="sh-btn sh-btn-sm sh-btn-gold">${tr("thm_save_css", "Save CSS Changes")}</button>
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
            <b>Solas Function Anti-Cheat Warning</b> — Script blocked due to cheat function / hook calls:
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
    } else if (lastScanCleanVerdict) {
      const okCard = document.createElement("div");
      okCard.className = "sh-card span-2 sh-anticheat-ok";
      okCard.innerHTML = `
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
          <div><b>Verified Clean: ${String(lastScanCleanVerdict.name).replace(/</g, "&lt;")}</b> — 0 Aimbot, ESP, Wallhack, or Exploit function calls detected (${lastScanCleanVerdict.summary}).</div>
          <button type="button" class="sh-btn sh-btn-xs" id="sh-ac-ok-dismiss">Dismiss</button>
        </div>
      `;
      okCard.querySelector("#sh-ac-ok-dismiss").onclick = () => { lastScanCleanVerdict = null; renderContent(); };
      container.appendChild(okCard);
    }

    const installer = document.createElement("div");
    installer.className = "sh-card span-2 on";
    installer.innerHTML = `
      <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:4px;">
        <div class="sh-card-title">${tr("usr_studio_title", "Userscript Studio (Full GM_* + @require Runtime)")}</div>
        <span class="sh-badge" style="color:var(--solas-accent);">${SOLAS_ICONS.shield} Function Anti-Cheat Active</span>
      </div>
      <div class="sh-card-desc" style="margin-bottom:9px;">Paste or drag-and-drop any <code>==UserScript==</code> below, upload a <code>.user.js</code> file, or drop scripts into <code>userscripts/</code>. Supports <code>@require</code>, <code>@resource</code>, <code>GM_xmlhttpRequest</code>, <code>GM_addElement</code>, <code>GM_openInTab</code>, and early <code>document-start</code> hooks. Only scripts calling ESP, Aimbot, Silent-Aim, or exploit functions are blocked.</div>
      <textarea id="sh-gm-code" class="sh-input" rows="5" style="width:100%;font-family:'JetBrains Mono',Consolas,monospace;margin-bottom:9px;" placeholder="// ==UserScript==&#10;// @name Custom Theme or HUD Script&#10;// @match *://*.shellshock.io/*&#10;// ==/UserScript=="></textarea>
      <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;">
        <button type="button" class="sh-btn sh-btn-gold" id="sh-gm-install">${tr("usr_install_run", "Install & Run Script")}</button>
        <button type="button" class="sh-btn" id="sh-gm-scan">${SOLAS_ICONS.shield} ${tr("usr_verify_ac", "Verify Anti-Cheat")}</button>
        <button type="button" class="sh-btn" id="sh-gm-upload">${tr("usr_upload_file", "Upload .user.js")}</button>
        <input type="file" id="sh-gm-file" accept=".js,.user.js,text/javascript" style="display:none;">
        <button type="button" class="sh-btn" id="sh-gm-sample">${tr("usr_load_sample", "Load Sample Script")}</button>
      </div>
    `;
    container.appendChild(installer);

    const codeArea = installer.querySelector("#sh-gm-code");

    function handleInstall(code, filename) {
      if (!code || !code.trim()) return;
      lastScanCleanVerdict = null;
      const res = GM.install(code, { saveToDisk: !!window.__SH_NATIVE_CLIENT__, filename });
      if (res && res.blocked) {
        lastAnticheatWarning = { name: res.name, reasons: res.reasons };
        renderContent();
        return;
      }
      lastAnticheatWarning = null;
      codeArea.value = "";
      if (window.__shToast) window.__shToast(`Installed userscript: ${res.meta.name}`, { type: "ok" });
      renderSidebar();
      renderContent();
    }

    installer.querySelector("#sh-gm-scan").onclick = () => {
      const raw = codeArea.value || "";
      if (!raw.trim()) {
        if (window.__shToast) window.__shToast("Paste a userscript first to verify it.", { type: "warn" });
        return;
      }
      const meta = GM.parseMeta(raw);
      const scan = GM.scanScript(raw, meta);
      if (scan.blocked) {
        lastScanCleanVerdict = null;
        lastAnticheatWarning = { name: scan.name, reasons: scan.reasons };
      } else {
        lastAnticheatWarning = null;
        const reqCnt = Array.isArray(meta.requires) ? meta.requires.length : 0;
        lastScanCleanVerdict = {
          name: scan.name,
          summary: `@run-at ${meta.runAt}${reqCnt ? `, ${reqCnt} @require lib(s)` : ""}`
        };
      }
      renderContent();
      const restored = rootEl && rootEl.querySelector("#sh-gm-code");
      if (restored) restored.value = raw;
    };

    installer.querySelector("#sh-gm-sample").onclick = () => {
      codeArea.value =
        `// ==UserScript==\n// @name         Solas Demo Script\n// @version      1.0\n// @description  Verifies GM_addStyle, GM_setValue, and GM_registerMenuCommand.\n// @match        *://*.shellshock.io/*\n// ==/UserScript==\nconst n = (GM_getValue("runs", 0) || 0) + 1;\nGM_setValue("runs", n);\nGM_addStyle("#sh-demo-badge{position:fixed;bottom:14px;left:14px;z-index:99999;background:#0b0b0d;color:#ededf0;padding:5px 10px;border-radius:6px;font:500 11px monospace;border:1px solid rgba(255,255,255,0.16);}");\nGM_registerMenuCommand("Ping Demo Script", () => GM_notification("Demo ran " + n + " time(s)"));`;
    };
    installer.querySelector("#sh-gm-install").onclick = () => {
      handleInstall(codeArea.value);
    };
    codeArea.addEventListener("dragover", (e) => { e.preventDefault(); });
    codeArea.addEventListener("drop", (e) => {
      const f = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0];
      if (!f) return;
      e.preventDefault();
      const reader = new FileReader();
      reader.onload = () => handleInstall(String(reader.result || ""), f.name);
      reader.readAsText(f);
    });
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
      empty.innerHTML = `<div class="sh-card-desc">No custom userscripts installed yet. Paste a script or drop a <code>.user.js</code> file above to run it immediately.</div>`;
      container.appendChild(empty);
      return;
    }

    scripts.forEach((s) => {
      const card = document.createElement("div");
      card.className = "sh-card span-2" + (s.enabled ? " on" : "");
      const row = document.createElement("div");
      row.className = "sh-card-row";
      const running = GM.isRunning(s.id);
      const loading = typeof GM.isLoading === "function" && GM.isLoading(s.id);
      const reqCount = s.meta && Array.isArray(s.meta.requires) ? s.meta.requires.length : 0;
      const statusBadge = s.lastError
        ? `<span class="sh-badge" style="color:#f87171;border-color:rgba(248,113,113,0.4);">${tr("usr_error", "Error")}</span>`
        : loading
        ? `<span class="sh-badge" style="color:#fbbf24;">Loading @require...</span>`
        : running
        ? `<span class="sh-badge" style="color:#34d399;border-color:rgba(52,211,153,0.35);">${tr("usr_running", "Running")}</span>`
        : `<span class="sh-badge">${tr("usr_idle", "Idle")}</span>`;
      const reqBadge = reqCount > 0 ? `<span class="sh-badge">${reqCount} @require</span>` : "";

      row.innerHTML = `
        <div class="sh-card-info">
          <div class="sh-card-title">
            <span>${String((s.meta && s.meta.name) || s.filename).replace(/</g, "&lt;")}</span>
            <span class="sh-badge">v${String((s.meta && s.meta.version) || "1.0").replace(/</g, "&lt;")}</span>
            ${statusBadge}
            ${reqBadge}
          </div>
          <div class="sh-card-desc">${String((s.meta && s.meta.description) || s.filename).replace(/</g, "&lt;")}</div>
          ${s.lastError ? `<div style="margin-top:4px;font-size:11px;color:#f87171;font-family:'JetBrains Mono',Consolas,monospace;">Error: ${String(s.lastError).replace(/</g, "&lt;")}</div>` : ""}
        </div>
      `;

      const runBtn = document.createElement("button");
      runBtn.type = "button";
      runBtn.className = "sh-gear";
      runBtn.innerHTML = SOLAS_ICONS.play;
      runBtn.title = "Re-run script now";
      runBtn.onclick = () => {
        if (!s.enabled) GM.setEnabled(s.id, true);
        else GM.runNow(s.id);
        renderContent();
      };

      const editBtn = document.createElement("button");
      editBtn.type = "button";
      editBtn.className = "sh-gear" + (editingScriptIds.has(s.id) ? " open" : "");
      editBtn.innerHTML = SOLAS_ICONS.edit;
      editBtn.title = "Edit userscript source";
      editBtn.onclick = () => {
        if (editingScriptIds.has(s.id)) editingScriptIds.delete(s.id);
        else editingScriptIds.add(s.id);
        renderContent();
      };

      const bindBtn = document.createElement("button");
      bindBtn.type = "button";
      bindBtn.className = "sh-bind" + (s.bind ? " bound" : "");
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
      delBtn.onclick = () => { editingScriptIds.delete(s.id); GM.remove(s.id); renderSidebar(); renderContent(); };

      const sw = document.createElement("label");
      sw.className = "sh-switch";
      sw.innerHTML = `<input class="sh-sw-inp" type="checkbox" ${s.enabled ? "checked" : ""}><span class="sh-slider"></span>`;
      sw.querySelector("input").onchange = (e) => { GM.setEnabled(s.id, e.target.checked); renderSidebar(); renderContent(); };

      row.append(runBtn, editBtn, bindBtn, delBtn, sw);
      card.appendChild(row);

      if (editingScriptIds.has(s.id) && typeof GM.updateCode === "function") {
        const edDrawer = document.createElement("div");
        edDrawer.className = "sh-drawer";
        edDrawer.innerHTML = `
          <textarea class="sh-input sh-usr-edit-ta" rows="7" style="width:100%;font-family:'JetBrains Mono',Consolas,monospace;"></textarea>
          <div style="display:flex;justify-content:flex-end;gap:6px;">
            <button type="button" class="sh-btn sh-btn-sm sh-usr-cancel">${tr("usr_close", "Close")}</button>
            <button type="button" class="sh-btn sh-btn-sm sh-btn-gold sh-usr-save">${tr("usr_save_rerun", "Save & Re-Run")}</button>
          </div>
        `;
        const ta = edDrawer.querySelector(".sh-usr-edit-ta");
        ta.value = s.code || "";
        edDrawer.querySelector(".sh-usr-cancel").onclick = () => { editingScriptIds.delete(s.id); renderContent(); };
        edDrawer.querySelector(".sh-usr-save").onclick = () => {
          const updated = GM.updateCode(s.id, ta.value);
          if (updated && updated.blocked) {
            lastAnticheatWarning = { name: updated.name, reasons: updated.reasons };
            renderContent();
            return;
          }
          editingScriptIds.delete(s.id);
          if (window.__shToast) window.__shToast(`Saved & reloaded ${s.meta.name}`, { type: "ok" });
          renderContent();
        };
        card.appendChild(edDrawer);
      }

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
        grp.textContent = trGroup(sec.group);
        sb.appendChild(grp);
      }
      const list = R.getBySection(sec.id);
      const tabBadge = sec.id === "language" && window.SolasI18n
        ? window.SolasI18n.getLang().toUpperCase()
        : sec.id === "userscripts"
        ? GM.list().filter((s) => s.enabled).length
        : sec.id === "themes"
        ? (T ? T.getState().uploadedThemes.filter((t) => t.enabled).length : 0)
        : list.filter((m) => m.enabled && m.kind !== "action").length;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "sh-tab" + (activeSection === sec.id && !searchQuery ? " active" : "");
      btn.setAttribute("data-section-tab", sec.id);
      btn.innerHTML = `${SOLAS_ICONS[sec.id] || ""}<span>${trSecLabel(sec)}</span><span class="sh-tab-cnt">${tabBadge}</span>`;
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

    const foot = document.createElement("div");
    foot.className = "sh-sidebar-foot";
    const presetName = T && T.PRESETS && T.getState() ? ((T.PRESETS[T.getState().preset] && T.PRESETS[T.getState().preset].name) || "Custom") : "Solas Midnight";
    foot.innerHTML = `
      <div class="sh-sidebar-meta"><span>${tr("sb_theme", "Theme")}</span><strong style="color:var(--solas-accent);font-weight:600;">${presetName}</strong></div>
      <div style="display:flex;gap:5px;">
        <button type="button" class="sh-btn sh-btn-xs sh-btn-gold" id="sh-sb-hud" style="flex:1;" title="${tr("sb_hud_edit", "HUD Edit")}">${tr("sb_hud_edit", "HUD Edit")}</button>
        <button type="button" class="sh-btn sh-btn-xs" id="sh-sb-themes" style="flex:1;" title="${tr("sb_themes", "Themes")}">${tr("sb_themes", "Themes")}</button>
      </div>
      <button type="button" class="sh-btn sh-btn-xs" id="sh-sb-collapse" style="width:100%;" title="${tr("sb_collapse_open", "Collapse Open Options")}">${tr("sb_collapse_open", "Collapse Open Options")}</button>
    `;
    foot.querySelector("#sh-sb-hud").onclick = () => {
      if (window.SolasHudPack && window.SolasHudPack.getMountedIds().length > 0) {
        window.SolasHudPack.setEditMode(true);
      } else {
        activeSection = "hud_stats";
        expandedCards.add("hud-customizer");
        renderSidebar();
        renderContent();
      }
    };
    foot.querySelector("#sh-sb-collapse").onclick = () => {
      expandedCards.clear();
      renderContent();
    };
    foot.querySelector("#sh-sb-themes").onclick = () => {
      activeSection = "themes";
      searchQuery = "";
      const sInp = rootEl.querySelector(".sh-search");
      if (sInp) sInp.value = "";
      renderSidebar();
      renderContent();
    };
    sb.appendChild(foot);
  }

  function buildFilterBar() {
    const bar = document.createElement("div");
    bar.className = "sh-filter-bar";
    [
      ["all", tr("flt_all", "All")],
      ["enabled", tr("flt_enabled", "Enabled")],
      ["pinned", tr("flt_pinned", "Pinned")],
      ["bound", tr("flt_bound", "Bound")]
    ].forEach(([id, lbl]) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "sh-chip" + (activeFilter === id ? " active" : "");
      b.textContent = lbl;
      b.onclick = () => {
        activeFilter = id;
        renderContent();
      };
      bar.appendChild(b);
    });
    return bar;
  }

  function renderContent() {
    if (!rootEl) return;
    const ct = rootEl.querySelector(".sh-content");
    if (!ct) return;
    const prevScroll = ct.scrollTop || 0;
    ct.innerHTML = "";
    updateTopTelemetryStrip();

    const q = searchQuery.trim().toLowerCase();
    if (q) {
      const matches = sortModsWithPinnedFirst(
        R.getMods().filter((m) => (`${m.name} ${m.description} ${m.section}`).toLowerCase().includes(q) && modMatchesFilter(m))
      );
      const head = document.createElement("div");
      head.className = "sh-sec-head";
      const titles = document.createElement("div");
      titles.className = "sh-sec-titles";
      titles.innerHTML = `<h2>${tr("search_results", "Search Results")}</h2><span>${tr("search_count", `${matches.length} module${matches.length === 1 ? "" : "s"} matching "${String(searchQuery).replace(/</g, "&lt;")}"`, { count: matches.length, query: String(searchQuery).replace(/</g, "&lt;") })}</span>`;
      head.append(titles, buildFilterBar());
      ct.appendChild(head);

      const grid = document.createElement("div");
      grid.className = "sh-grid";
      if (!matches.length) {
        const empty = document.createElement("div");
        empty.className = "sh-card span-2";
        empty.innerHTML = `<div class="sh-card-desc">${tr("search_empty", "No modules match your current search and filter.")}</div>`;
        grid.appendChild(empty);
      } else {
        matches.forEach((m) => grid.appendChild(renderModCard(m)));
      }
      ct.appendChild(grid);
      ct.scrollTop = prevScroll;
      return;
    }

    const sec = R.SECTIONS.find((s) => s.id === activeSection) || R.SECTIONS[0];
    const head = document.createElement("div");
    head.className = "sh-sec-head";
    const titles = document.createElement("div");
    titles.className = "sh-sec-titles";
    titles.innerHTML = `<h2>${trSecLabel(sec)}</h2><span>${trSecDesc(sec)}</span>`;
    head.appendChild(titles);

    const showFilterChips = !["themes", "userscripts", "language", "spotify", "shell_helper"].includes(sec.id);
    if (showFilterChips) head.appendChild(buildFilterBar());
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
    if (sec.id === "language" && IS_DEV_LANG && window.SolasI18n) {
      window.SolasI18n.renderLanguageSection(grid, {
        renderSidebar,
        renderContent,
        syncChrome: syncLocalizedChrome
      });
      ct.scrollTop = prevScroll;
      return;
    }

    const rawMods = R.getBySection(sec.id);
    const filtered = showFilterChips
      ? sortModsWithPinnedFirst(rawMods.filter(modMatchesFilter))
      : sortModsWithPinnedFirst(rawMods);
    if (!filtered.length) {
      const empty = document.createElement("div");
      empty.className = "sh-card span-2";
      empty.innerHTML = `<div class="sh-card-desc">${tr("sec_empty", `No modules in ${trSecLabel(sec)} match the "${activeFilter}" filter.`, { section: trSecLabel(sec), filter: activeFilter })}</div>`;
      grid.appendChild(empty);
    } else {
      filtered.forEach((m) => grid.appendChild(renderModCard(m)));
    }
    ct.scrollTop = prevScroll;
  }

  function openProfileModal() {
    if (!document.body) return;
    ensureGuiStyles();
    if (!profileModalEl || !profileModalEl.isConnected) {
      profileModalEl = document.createElement("div");
      profileModalEl.id = "sh-profile-modal";
      profileModalEl.innerHTML = `
        <div class="sh-fb-panel">
          <div class="sh-fb-head">
            <h3 id="sh-prof-title">${tr("prof_title", "Solas Profile Manager")}</h3>
            <button type="button" class="sh-btn sh-btn-xs" id="sh-prof-close">${SOLAS_ICONS.close}</button>
          </div>
          <div id="sh-prof-quick-lbl" style="font-size:11px;color:var(--solas-muted);">${tr("prof_quick_lbl", "1-Click Hardware & Performance Quick Profiles:")}</div>
          <div style="display:flex;flex-wrap:wrap;gap:6px;" id="sh-prof-quick-row">
            <button type="button" class="sh-btn sh-btn-xs sh-btn-gold" data-qp="laptop_smooth">Laptop Smooth Uncap</button>
            <button type="button" class="sh-btn sh-btn-xs" data-qp="laptop_battery">Laptop Quiet / Battery</button>
            <button type="button" class="sh-btn sh-btn-xs" data-qp="potato_max_fps">Ultra-Low Potato FPS</button>
            <button type="button" class="sh-btn sh-btn-xs" data-qp="desktop_max">Desktop Max Uncap</button>
          </div>
          <div style="font-size:11.5px;color:var(--solas-muted);">Paste an exported Solas profile JSON below, upload a <code>.json</code> backup file, or download your current configuration.</div>
          <textarea id="sh-prof-json" class="sh-input" rows="6" style="width:100%;font-family:'JetBrains Mono',Consolas,monospace;" placeholder='{"mods": ...}'></textarea>
          <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;">
            <div style="display:flex;gap:6px;flex-wrap:wrap;">
              <button type="button" class="sh-btn sh-btn-sm" id="sh-prof-file-btn">${tr("prof_load_file", "Load .json File")}</button>
              <input type="file" id="sh-prof-file" accept=".json,application/json" style="display:none;">
              <button type="button" class="sh-btn sh-btn-sm" id="sh-prof-dl-btn">${SOLAS_ICONS.download} ${tr("prof_download", "Download Backup")}</button>
              <button type="button" class="sh-btn sh-btn-sm" id="sh-prof-reset-btn">${SOLAS_ICONS.reset} ${tr("prof_reset_all", "Reset All")}</button>
            </div>
            <div style="display:flex;gap:6px;">
              <button type="button" class="sh-btn sh-btn-sm" id="sh-prof-cancel">${tr("prof_cancel", "Cancel")}</button>
              <button type="button" class="sh-btn sh-btn-sm sh-btn-gold" id="sh-prof-apply">${tr("prof_import", "Import Profile")}</button>
            </div>
          </div>
        </div>
      `;
      document.body.appendChild(profileModalEl);
      const close = () => { profileModalEl.style.display = "none"; };
      profileModalEl.addEventListener("mousedown", (e) => { if (e.target === profileModalEl) close(); });
      profileModalEl.querySelector("#sh-prof-close").onclick = close;
      profileModalEl.querySelector("#sh-prof-cancel").onclick = close;
      profileModalEl.querySelectorAll("[data-qp]").forEach((btn) => {
        btn.onclick = () => {
          if (window.SolasHardwareProfiles && typeof window.SolasHardwareProfiles.apply === "function") {
            window.SolasHardwareProfiles.apply(btn.getAttribute("data-qp"));
            profileModalEl.querySelector("#sh-prof-json").value = R.exportJson();
            renderSidebar();
            renderContent();
          }
        };
      });
      ["keydown", "keyup", "keypress"].forEach((evName) => {
        profileModalEl.addEventListener(evName, (e) => {
          if (evName === "keydown" && e.key === "Escape") { close(); return; }
          e.stopPropagation();
        });
      });
      const fInp = profileModalEl.querySelector("#sh-prof-file");
      profileModalEl.querySelector("#sh-prof-file-btn").onclick = () => fInp.click();
      fInp.onchange = () => {
        const f = fInp.files && fInp.files[0];
        if (!f) return;
        const r = new FileReader();
        r.onload = () => { profileModalEl.querySelector("#sh-prof-json").value = String(r.result || ""); };
        r.readAsText(f);
        fInp.value = "";
      };
      profileModalEl.querySelector("#sh-prof-dl-btn").onclick = () => {
        const data = R.exportJson();
        const url = URL.createObjectURL(new Blob([data], { type: "application/json" }));
        const a = document.createElement("a");
        a.href = url;
        a.download = `solas-profile-v${window.SH_VERSION || "1.7.1"}.json`;
        a.click();
        setTimeout(() => URL.revokeObjectURL(url), 1000);
        if (window.__shToast) window.__shToast("Downloaded Solas profile backup.", { type: "ok" });
      };
      profileModalEl.querySelector("#sh-prof-reset-btn").onclick = () => {
        R.resetAll();
        renderSidebar();
        renderContent();
        close();
        if (window.__shToast) window.__shToast(tr("toast_reset_all", "All modules reset to factory defaults."), { type: "ok" });
      };
      profileModalEl.querySelector("#sh-prof-apply").onclick = () => {
        const txt = (profileModalEl.querySelector("#sh-prof-json").value || "").trim();
        if (!txt) return;
        try {
          R.importJson(txt);
          renderSidebar();
          renderContent();
          close();
          if (window.__shToast) window.__shToast(tr("toast_profile_imported", "Profile imported."), { type: "ok" });
        } catch (err) {
          if (window.__shToast) window.__shToast("Invalid profile JSON: " + err.message, { type: "err" });
        }
      };
    }
    syncLocalizedChrome();
    profileModalEl.querySelector("#sh-prof-json").value = R.exportJson();
    profileModalEl.style.display = "flex";
  }

  function syncLocalizedChrome() {
    if (!window.SolasI18n) return;
    const shell = rootEl ? rootEl.querySelector("#sh-client-shell") : document.getElementById("sh-client-shell");
    if (shell) window.SolasI18n.applyDirectionTo(shell);
    if (profileModalEl) {
      window.SolasI18n.applyDirectionTo(profileModalEl);
      const pt = profileModalEl.querySelector("#sh-prof-title");
      if (pt) pt.textContent = tr("prof_title", "Solas Profile Manager");
      const pq = profileModalEl.querySelector("#sh-prof-quick-lbl");
      if (pq) pq.textContent = tr("prof_quick_lbl", "1-Click Hardware & Performance Quick Profiles:");
      const pf = profileModalEl.querySelector("#sh-prof-file-btn");
      if (pf) pf.textContent = tr("prof_load_file", "Load .json File");
      const pd = profileModalEl.querySelector("#sh-prof-dl-btn");
      if (pd) pd.innerHTML = `${SOLAS_ICONS.download} ${tr("prof_download", "Download Backup")}`;
      const pr = profileModalEl.querySelector("#sh-prof-reset-btn");
      if (pr) pr.innerHTML = `${SOLAS_ICONS.reset} ${tr("prof_reset_all", "Reset All")}`;
      const pc = profileModalEl.querySelector("#sh-prof-cancel");
      if (pc) pc.textContent = tr("prof_cancel", "Cancel");
      const pa = profileModalEl.querySelector("#sh-prof-apply");
      if (pa) pa.textContent = tr("prof_import", "Import Profile");
    }
    if (fbModalEl) {
      window.SolasI18n.applyDirectionTo(fbModalEl);
      const ft = fbModalEl.querySelector("#sh-fb-title");
      if (ft) ft.textContent = tr("fb_title", "Solas Client Feedback");
      const fu = fbModalEl.querySelector('label[for="sh-fb-username"]');
      if (fu) fu.textContent = tr("fb_username", "Username");
      const fc = fbModalEl.querySelector('label[for="sh-fb-type"]');
      if (fc) fc.textContent = tr("fb_category", "Category");
      const fm = fbModalEl.querySelector('label[for="sh-fb-message"]');
      if (fm) fm.textContent = tr("fb_message", "Feedback Message");
      const fcan = fbModalEl.querySelector("#sh-fb-cancel");
      if (fcan) fcan.textContent = tr("fb_cancel", "Cancel");
      const fsub = fbModalEl.querySelector("#sh-fb-submit");
      if (fsub) fsub.textContent = tr("fb_send", "Send Feedback");
    }
    if (rootEl) {
      const sInp = rootEl.querySelector(".sh-search");
      if (sInp) sInp.placeholder = tr("search_placeholder", "Search mods...");
      const hudBtn = rootEl.querySelector("#sh-top-hud-btn");
      if (hudBtn) hudBtn.innerHTML = `${SOLAS_ICONS.hudEdit} ${tr("btn_hud", "HUD")}`;
      const fbTop = rootEl.querySelector("#sh-top-fb-btn");
      if (fbTop) fbTop.innerHTML = `${SOLAS_ICONS.feedback} ${tr("btn_feedback", "Feedback")}`;
      const expBtn = rootEl.querySelector("#sh-export-btn");
      if (expBtn) expBtn.textContent = tr("btn_export", "Export");
      const impBtn = rootEl.querySelector("#sh-import-btn");
      if (impBtn) impBtn.textContent = tr("btn_profiles", "Profiles");
      const clsBtn = rootEl.querySelector("#sh-close-btn");
      if (clsBtn) clsBtn.innerHTML = `${SOLAS_ICONS.close} ${tr("btn_close", "R-SHIFT")}`;
      const stDot = rootEl.querySelector(".sh-status-dot");
      if (stDot && !window.__SH_NATIVE_CLIENT__) stDot.textContent = tr("status_browser", "Browser");
    }
    if (fbBtnEl) {
      fbBtnEl.innerHTML = `${SOLAS_ICONS.feedback} <span>${tr("dock_feedback", "FEEDBACK")}</span>`;
    }
    const spl = document.getElementById("solas-boot-splash");
    if (spl) window.SolasI18n.applyDirectionTo(spl);
    syncUpdaterUi();
  }

  function ensureGuiMounted() {
    if (!document.body) return;
    ensureGuiStyles();
    if (!rootEl || !rootEl.isConnected) {
      rootEl = document.createElement("div");
      rootEl.id = "sh-client-root";
      const nativeLabel = window.__SH_NATIVE_CLIENT__
        ? (window.__SH_NATIVE_CLIENT__.engineName || (window.__shPerfState && window.__shPerfState.isLaptop ? tr("status_laptop", "Laptop") : tr("status_native", "Native")))
        : tr("status_browser", "Browser");
      rootEl.innerHTML = `
        <div id="sh-client-shell">
          <div id="solas-shell-wallpaper"></div>
          <div class="sh-topbar">
            <div class="sh-brand"><span class="sh-brand-mark">${SOLAS_ICONS.logo}</span><span>SOLAS</span><span class="sh-badge">v${window.SH_VERSION || "2.0.1"}</span>${IS_DEV_LANG ? `<span class="sh-badge" style="color:var(--solas-accent);border-color:var(--solas-border-hi);">DEV</span>` : ""}</div>
            <span class="sh-status-dot">${nativeLabel}</span>
            <div class="sh-tele-strip" id="sh-top-tele"></div>
            <div class="sh-search-wrap">
              ${SOLAS_ICONS.search}
              <input class="sh-search" type="search" placeholder="${tr("search_placeholder", "Search mods...")}">
              <span class="sh-kbd-hint">/</span>
            </div>
            <button type="button" class="sh-btn sh-btn-sm sh-btn-gold" id="sh-top-update-btn" style="display:none;">${tr("btn_update", "Update")}</button>
            <button type="button" class="sh-btn sh-btn-sm" id="sh-top-hud-btn" title="Edit Solas & Game HUD Layout">${SOLAS_ICONS.hudEdit} ${tr("btn_hud", "HUD")}</button>
            <button type="button" class="sh-btn sh-btn-sm" id="sh-top-fb-btn">${SOLAS_ICONS.feedback} ${tr("btn_feedback", "Feedback")}</button>
            <button type="button" class="sh-btn sh-btn-sm" id="sh-export-btn">${tr("btn_export", "Export")}</button>
            <button type="button" class="sh-btn sh-btn-sm" id="sh-import-btn">${tr("btn_profiles", "Profiles")}</button>
            <button type="button" class="sh-btn sh-btn-sm" id="sh-close-btn">${SOLAS_ICONS.close} ${tr("btn_close", "R-SHIFT")}</button>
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
          triggerNativeUpdate(updState.latest.downloadUrl, updState.latest.version, updState.latest.sha256);
        } else {
          activeSection = "performance";
          expandedCards.add("auto-updater");
          renderSidebar();
          renderContent();
        }
      };
      rootEl.querySelector("#sh-top-hud-btn").onclick = () => {
        if (window.SolasHudPack && window.SolasHudPack.getMountedIds().length > 0) {
          window.SolasHudPack.setEditMode(true);
        } else {
          activeSection = "hud_stats";
          expandedCards.add("hud-customizer");
          renderSidebar();
          renderContent();
        }
      };
      rootEl.querySelector("#sh-top-fb-btn").onclick = () => {
        setGuiOpen(false);
        openFeedbackModal();
      };
      const searchInp = rootEl.querySelector(".sh-search");
      searchInp.addEventListener("input", (e) => {
        searchQuery = e.target.value;
        renderSidebar();
        renderContent();
      });
      searchInp.addEventListener("keydown", (e) => {
        if (e.key === "Escape") {
          e.stopPropagation();
          if (searchInp.value) {
            searchInp.value = "";
            searchQuery = "";
            renderSidebar();
            renderContent();
          } else {
            setGuiOpen(false);
          }
        }
      });
      rootEl.querySelector("#sh-export-btn").onclick = () => {
        const json = R.exportJson();
        if (window.__shCopyText) window.__shCopyText(json);
        else if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(json).catch(() => {});
        if (window.__shToast) window.__shToast(tr("toast_profile_copied", "Solas profile copied to clipboard."), { type: "ok" });
      };
      rootEl.querySelector("#sh-import-btn").onclick = () => {
        openProfileModal();
      };
    }

    if (!dockEl || !dockEl.isConnected) {
      dockEl = document.createElement("div");
      dockEl.id = "sh-corner-dock";

      fbBtnEl = document.createElement("button");
      fbBtnEl.id = "sh-feedback-btn";
      fbBtnEl.type = "button";
      fbBtnEl.innerHTML = `${SOLAS_ICONS.feedback} <span>${tr("dock_feedback", "FEEDBACK")}</span>`;
      fbBtnEl.onclick = () => openFeedbackModal();

      pillEl = document.createElement("button");
      pillEl.id = "sh-hint-pill";
      pillEl.type = "button";
      pillEl.innerHTML = `${SOLAS_ICONS.logo}<span>SOLAS <b>·</b> R-SHIFT</span>`;
      pillEl.onclick = () => setGuiOpen(true);

      dockEl.append(fbBtnEl, pillEl);
      document.body.appendChild(dockEl);
    }
    syncLocalizedChrome();
    applyGuiResolution();
  }

  // Keyboard shortcuts while Solas Studio GUI is open (/, Ctrl+K focus search; Escape closes)
  document.addEventListener("keydown", (e) => {
    if (!guiOpen || !rootEl) return;
    const ae = document.activeElement;
    const inField = ae && (ae.tagName === "INPUT" || ae.tagName === "TEXTAREA" || ae.tagName === "SELECT" || ae.isContentEditable);
    if ((e.ctrlKey || e.metaKey) && (e.key === "k" || e.key === "K")) {
      e.preventDefault();
      e.stopPropagation();
      const sInp = rootEl.querySelector(".sh-search");
      if (sInp && typeof sInp.focus === "function") sInp.focus();
      return;
    }
    if (!inField && e.key === "/" && !e.ctrlKey && !e.metaKey && !e.altKey) {
      e.preventDefault();
      e.stopPropagation();
      const sInp = rootEl.querySelector(".sh-search");
      if (sInp && typeof sInp.focus === "function") sInp.focus();
      return;
    }
    if (!inField && e.key === "Escape") {
      e.preventDefault();
      e.stopPropagation();
      setGuiOpen(false);
    }
  });

  // ---------------------------------------------------------------------------
  // 4. Solas Feedback Widget (Cloudflare Worker Proxy) & Multi-Layer Slur Filter
  // ---------------------------------------------------------------------------
  const FEEDBACK_PROXY_URL = "https://solas-feedback.solasshellshockers.workers.dev/api/feedback";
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
    const fbOpen = !!(fbModalEl && fbModalEl.style.display === "flex");
    const profOpen = !!(profileModalEl && profileModalEl.style.display === "flex");
    const locked = !!(typeof document !== "undefined" && document.pointerLockElement);
    if (dockEl) {
      dockEl.style.display = guiOpen || fbOpen || locked ? "none" : "flex";
    }
    if (styleEl) {
      styleEl.disabled = !guiOpen && !fbOpen && !profOpen && locked;
    }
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
            <h3 id="sh-fb-title">${tr("fb_title", "Solas Client Feedback")}</h3>
            <button type="button" class="sh-btn sh-btn-xs" id="sh-fb-close">${SOLAS_ICONS.close}</button>
          </div>
          <div>
            <label class="sh-fb-lbl" for="sh-fb-username">${tr("fb_username", "Username")}</label>
            <input id="sh-fb-username" class="sh-input" maxlength="40" placeholder="Your in-game name or Discord @username" style="width:100%;">
          </div>
          <div>
            <label class="sh-fb-lbl" for="sh-fb-type">${tr("fb_category", "Category")}</label>
            <select id="sh-fb-type" class="sh-input" style="width:100%;">
              <option value="Suggestion / Feedback">Suggestion / Feedback</option>
              <option value="Bug Report">Bug Report</option>
              <option value="Performance / GPU">Performance / GPU</option>
            </select>
          </div>
          <div>
            <label class="sh-fb-lbl" for="sh-fb-message">${tr("fb_message", "Feedback Message")}</label>
            <textarea id="sh-fb-message" class="sh-input" rows="4" maxlength="1000" placeholder="Share suggestions, bugs, or ideas..." style="width:100%;resize:vertical;"></textarea>
          </div>
          <div id="sh-fb-status" class="sh-fb-status"></div>
          <div style="display:flex;justify-content:flex-end;gap:8px;">
            <button type="button" class="sh-btn sh-btn-sm" id="sh-fb-cancel">${tr("fb_cancel", "Cancel")}</button>
            <button type="button" class="sh-btn sh-btn-sm sh-btn-gold" id="sh-fb-submit">${tr("fb_send", "Send Feedback")}</button>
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
          username: cleanUser,
          category: cat,
          message: cleanMsg,
          host: `${hostLabel} · ${m.vw}x${m.vh}`,
          telemetry: telemetryLine
        };

        submitBtn.disabled = true;
        statusEl.textContent = "Sending feedback...";
        try {
          const res = await fetch(FEEDBACK_PROXY_URL, {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              "X-Solas-Client": String(window.SH_VERSION || "2.0.1")
            },
            body: JSON.stringify(payload)
          });
          if (!res.ok) {
            let errDetail = `HTTP ${res.status}`;
            try {
              const errData = await res.json();
              if (errData && errData.error) errDetail = String(errData.error);
            } catch (_) {}
            throw new Error(errDetail);
          }
          lastFeedbackSentAt = Date.now();
          msgEl.value = "";
          statusEl.className = "sh-fb-status ok";
          statusEl.textContent = "Feedback sent! Thank you for helping improve Solas Client.";
          if (window.__shToast) window.__shToast(tr("fb_sent_toast", "Feedback sent to Discord!"), { type: "ok" });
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
    syncLocalizedChrome();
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
    if (window.__shPerfState) {
      const fgMod = R.getMod("solas-fps-graph");
      window.__shPerfState.telemetryDetailed = !!(guiOpen || (fgMod && fgMod.enabled));
      window.__shSyncRustWorker && window.__shSyncRustWorker();
    }
    syncDockVisibility();
    if (topTeleTimer) {
      clearInterval(topTeleTimer);
      topTeleTimer = null;
    }
    if (guiOpen) {
      applyGuiResolution();
      syncUpdaterUi();
      renderSidebar();
      renderContent();
      if (!window.__SH_VERIFY_MODE__) {
        topTeleTimer = setInterval(updateTopTelemetryStrip, 1000);
      }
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
  if (IS_DEV_LANG) {
    document.addEventListener("solas:language-changed", () => {
      syncLocalizedChrome();
      if (guiOpen) {
        renderSidebar();
        renderContent();
      }
    });
  }
  document.addEventListener("pointerlockchange", syncDockVisibility);

  applyGuiResolution();
  if (document.body) ensureGuiMounted();
  else document.addEventListener("DOMContentLoaded", ensureGuiMounted, { once: true });
})();
