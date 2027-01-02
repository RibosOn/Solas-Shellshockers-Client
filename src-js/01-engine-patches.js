// 01-engine-patches.js — Engine Backbone, Performance Optimizations & Rust/WASM Worker Bridge

const SH_CORE_VER = "2.0.1";
window.SH_VERSION = SH_CORE_VER;

window.__shCopyText = function (text) {
  const str = String(text ?? "");
  try {
    if (typeof navigator !== "undefined" && navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
      navigator.clipboard.writeText(str).catch(() => {
        window.__shCopyFallback(str);
      });
      return true;
    }
  } catch (_) {}
  return window.__shCopyFallback(str);
};

window.__shCopyFallback = function (str) {
  try {
    if (typeof document === "undefined" || !(document.body || document.documentElement)) return false;
    const ta = document.createElement("textarea");
    ta.value = String(str ?? "");
    ta.setAttribute("readonly", "readonly");
    ta.style.cssText = "position:fixed;top:-9999px;left:-9999px;opacity:0;pointer-events:none;";
    (document.body || document.documentElement).appendChild(ta);
    if (typeof ta.select === "function") ta.select();
    const ok = typeof document.execCommand === "function" ? document.execCommand("copy") : false;
    ta.remove();
    return !!ok;
  } catch (_) {
    return false;
  }
};

const __shErrLog = (window.__shErrLog = window.__shErrLog || []);
const __shErrSeen = new Set();
window.__shErr = function (tag, err) {
  if (__shErrSeen.has(tag)) return;
  __shErrSeen.add(tag);
  if (__shErrLog.length < 60) {
    __shErrLog.push({
      tag: String(tag),
      msg: String((err && err.message) || err).slice(0, 180),
      at: Date.now()
    });
  }
  try {
    if (localStorage.getItem("sh-debug") === "1") {
      console.warn("[Solas Client] " + tag + ":", err);
    }
  } catch (_) {}
};

window.__shLSRead = function (key, fallback) {
  try {
    const v = localStorage.getItem(key);
    return v === null ? fallback : v;
  } catch (_) {
    return fallback;
  }
};

window.__shLSWrite = function (key, value, tag) {
  try {
    localStorage.setItem(key, value);
    return true;
  } catch (e) {
    window.__shErr(tag || ("ls." + key), e);
    return false;
  }
};

window.__shLSJson = function (key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (raw === null) return fallback;
    return JSON.parse(raw);
  } catch (_) {
    return fallback;
  }
};

// Lightweight global toast system (queues early document-start toasts cleanly until body mounts)
(function initToast() {
  let stack = null;
  const earlyQueue = [];
  function ensureCss() {
    if (document.getElementById("sh-toast-css")) return;
    const p = document.head || document.documentElement;
    if (!p) return;
    const s = document.createElement("style");
    s.id = "sh-toast-css";
    s.textContent = `
      #sh-toast-stack { position: fixed; top: 16px; left: 50%; transform: translateX(-50%); z-index: 2147483646; display: flex; flex-direction: column; align-items: center; gap: 7px; pointer-events: none; font-family: "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", system-ui, sans-serif; }
      .sh-toast { pointer-events: auto; cursor: pointer; max-width: min(500px, 92vw); padding: 9px 15px 9px 13px; border-radius: var(--solas-radius, 10px); border: 1px solid var(--solas-border-hi, rgba(255, 255, 255, 0.16)); border-left: 3px solid var(--solas-accent, #ededf0); background: var(--solas-bg, rgba(10, 11, 15, 0.94)); color: var(--solas-text, #ededf0); font-size: 12.5px; font-weight: 500; line-height: 1.42; text-align: left; white-space: pre-line; box-shadow: 0 16px 40px rgba(0, 0, 0, 0.58), inset 0 1px 0 rgba(255, 255, 255, 0.06); backdrop-filter: blur(var(--solas-blur, 14px)); animation: sh-toast-in 0.16s cubic-bezier(0.16, 1, 0.3, 1); transition: opacity 0.16s ease, transform 0.16s ease; }
      .sh-toast.ok { border-left-color: #34d399; }
      .sh-toast.err { border-color: rgba(248, 113, 113, 0.45); border-left-color: #f87171; background: rgba(24, 10, 13, 0.95); color: #fecaca; }
      .sh-toast.warn { border-color: rgba(251, 191, 36, 0.4); border-left-color: #fbbf24; }
      .sh-toast.out { opacity: 0; transform: translateY(-5px) scale(0.98); }
      @keyframes sh-toast-in { from { opacity: 0; transform: translateY(-10px) scale(0.97); } to { opacity: 1; transform: translateY(0) scale(1); } }
    `;
    p.appendChild(s);
  }
  function showNow(msg, opts) {
    opts = opts || {};
    if (!document.body) return null;
    ensureCss();
    if (!stack || !stack.isConnected) {
      stack = document.createElement("div");
      stack.id = "sh-toast-stack";
      document.body.appendChild(stack);
    }
    const el = document.createElement("div");
    el.className = "sh-toast" + (opts.type ? " " + opts.type : "");
    el.textContent = String(msg || "");
    let gone = false;
    const close = () => {
      if (gone) return;
      gone = true;
      el.classList.add("out");
      setTimeout(() => el.remove(), 200);
    };
    el.addEventListener("click", close);
    stack.appendChild(el);
    while (stack.children.length > 4 && stack.firstElementChild) stack.firstElementChild.remove();
    setTimeout(close, opts.ms || (opts.type === "err" ? 6000 : 3000));
    return el;
  }
  window.__shToast = function (msg, opts) {
    if (!document.body) {
      if (earlyQueue.length < 8) earlyQueue.push([msg, opts]);
      return null;
    }
    return showNow(msg, opts);
  };
  if (typeof document !== "undefined" && !document.body && typeof document.addEventListener === "function") {
    document.addEventListener("DOMContentLoaded", () => {
      while (earlyQueue.length) {
        const item = earlyQueue.shift();
        showNow(item[0], item[1]);
      }
    }, { once: true });
  }
})();

// Shared engine & live game state
const __shDetectedTotalRamMb = (function () {
  const nat = window.__SH_NATIVE_CLIENT__ && Number(window.__SH_NATIVE_CLIENT__.totalRamMb);
  if (Number.isFinite(nat) && nat >= 512) return Math.min(131072, Math.max(1024, Math.round(nat)));
  const dm = typeof navigator !== "undefined" ? Number(navigator.deviceMemory) : 0;
  if (Number.isFinite(dm) && dm >= 1) return Math.min(131072, Math.max(1024, Math.round(dm * 1024)));
  return 8192;
})();
window.__shTotalRamMb = __shDetectedTotalRamMb;
const __shNativeRamLimitMb = (function () {
  const lim = window.__SH_NATIVE_CLIENT__ && Number(window.__SH_NATIVE_CLIENT__.ramLimitMb);
  return Number.isFinite(lim) && lim >= 300 ? Math.min(__shDetectedTotalRamMb, Math.round(lim)) : 0;
})();

window.__shPerfState = window.__shPerfState || {
  uncapFps: true,
  fpsMode: "uncapped",
  pacingMethod: "hybrid",
  steadyFrames: false,
  maxBlitGapMs: 3.9,
  depthBands: 8,
  aaMode: "4x",
  noEggShadows: false,
  bgFps: 2,
  telemetryDetailed: false,
  workerTelemetry: null,
  nativeUncapActive: !!(window.__SH_NATIVE_CLIENT__ && window.__SH_NATIVE_CLIENT__.nativeUncapActive),
  isLaptop: !!(window.__SH_NATIVE_CLIENT__ && window.__SH_NATIVE_CLIENT__.isLaptop),
  onBattery: !!(window.__SH_NATIVE_CLIENT__ && window.__SH_NATIVE_CLIENT__.onBattery),
  batteryPct: Number(window.__SH_NATIVE_CLIENT__ && window.__SH_NATIVE_CLIENT__.batteryPct) <= 100
    ? Number(window.__SH_NATIVE_CLIENT__.batteryPct)
    : 255,
  laptopLowLatency: true,
  laptopMenuCap: false,
  defaultFpsCap: 0,
  monitorHz: Math.round(Number(window.__SH_NATIVE_CLIENT__ && window.__SH_NATIVE_CLIENT__.monitorHz) || 0),
  detectedHz: 0,
  targetFps: 0,
  menuFps: 0,
  disableAA: false,
  gpuHighPerf: true,
  fastMap: true,
  fastClear: true,
  audioOptimizer: true,
  renderScale: 1,
  renderScaleEnabled: true,
  renderScalePct: 0,
  ultrawideHud: true,
  adblock: true,
  bgGpuSaver: true,
  maxRamMb: __shNativeRamLimitMb >= 300 ? __shNativeRamLimitMb : Math.min(__shDetectedTotalRamMb, 2048),
  legacySounds: false,
  hideScopeLines: false,
  hideBulletSplats: false,
  hideExplosionFire: false,
  hideYolk: false,
  hideSplats: false,
  hideShellBurst: false,
  noBulletProjectiles: false,
  noParticles: false,
  driverVsyncBypassed: false,
  showMs: false,
  hideFps: false,
  motionBlur: false
};
window.__shSkinVisualizer = false;

// Live browser/WebView2 battery observer for laptops (keeps AC/battery state synced mid-session)
(function observeLaptopBattery() {
  if (typeof navigator === "undefined" || typeof navigator.getBattery !== "function") return;
  try {
    navigator.getBattery().then((bat) => {
      if (!bat) return;
      const sync = () => {
        const S = window.__shPerfState;
        const pct = Math.round((Number(bat.level) || 0) * 100);
        const likelyLaptop = !bat.charging || pct < 100 || (Number.isFinite(bat.dischargingTime) && bat.dischargingTime > 0 && bat.dischargingTime < Infinity);
        if (likelyLaptop) S.isLaptop = true;
        S.onBattery = !bat.charging;
        if (pct >= 0 && pct <= 100) S.batteryPct = pct;
        window.__shSyncRustWorker && window.__shSyncRustWorker();
      };
      sync();
      if (typeof bat.addEventListener === "function") {
        bat.addEventListener("chargingchange", sync);
        bat.addEventListener("levelchange", sync);
      }
    }).catch(() => {});
  } catch (_) {}
})();

// Solas Loading Splash + Required Attribution
(function initBootSplash() {
  if (typeof document === "undefined" || !document.documentElement) return;
  if (document.getElementById("solas-boot-splash")) return;

  const _splTr = (k, fb) => (typeof window !== "undefined" && window.SolasI18n ? window.SolasI18n.t(k, null, fb) : fb);
  const _isDevSpl = typeof __SOLAS_DEV_BUILD__ !== "undefined" && __SOLAS_DEV_BUILD__;
  const splash = document.createElement("div");
  splash.id = "solas-boot-splash";
  if (typeof window !== "undefined" && window.SolasI18n) window.SolasI18n.applyDirectionTo(splash);
  splash.style.cssText = [
    "position:fixed", "inset:0", "z-index:2147483647",
    "background:radial-gradient(circle at 50% 34%, rgba(56,189,248,0.16) 0%, #090d16 55%, #05070c 100%)", "color:#f1f5f9",
    "display:flex", "flex-direction:column", "align-items:center", "justify-content:center",
    "gap:14px", "padding:24px", "box-sizing:border-box",
    "font-family:'Inter',-apple-system,BlinkMacSystemFont,'Segoe UI',system-ui,sans-serif",
    "transition:opacity 0.28s cubic-bezier(0.16,1,0.3,1)", "opacity:1", "pointer-events:auto"
  ].join(";");

  const solasEmblem = `<svg width="56" height="56" viewBox="0 0 48 48" fill="none" aria-hidden="true"><circle cx="24" cy="24" r="21" stroke="rgba(56,189,248,0.28)" stroke-width="1.5"/><path d="M29.8 11.4A13.6 13.6 0 1 0 36.6 31.2A10.8 10.8 0 1 1 29.8 11.4Z" fill="#38bdf8"/><path d="M31.5 14.5L32.8 18.2L36.5 19.5L32.8 20.8L31.5 24.5L30.2 20.8L26.5 19.5L30.2 18.2L31.5 14.5Z" fill="#e0f2fe"/></svg>`;
  const devTag = _isDevSpl ? `<span style="font-size:10px;font-weight:700;padding:2px 7px;border-radius:999px;background:rgba(245,158,11,0.18);border:1px solid rgba(245,158,11,0.45);color:#fcd34d;font-family:'JetBrains Mono',Consolas,monospace;">DEV</span>` : "";
  splash.innerHTML = `
    <div style="display:flex;flex-direction:column;align-items:center;gap:12px;padding:30px 40px;border-radius:18px;background:rgba(12,16,26,0.78);border:1px solid rgba(148,163,184,0.16);box-shadow:0 32px 90px rgba(0,0,0,0.75),0 0 40px rgba(56,189,248,0.10),inset 0 1px 0 rgba(255,255,255,0.08);backdrop-filter:blur(20px);">
      <div style="width:68px;height:68px;border-radius:16px;display:flex;align-items:center;justify-content:center;background:radial-gradient(circle at 35% 30%, rgba(56,189,248,0.22), rgba(15,23,42,0.85));border:1px solid rgba(56,189,248,0.38);box-shadow:0 12px 32px rgba(56,189,248,0.18);">${solasEmblem}</div>
      <div style="display:flex;align-items:center;gap:9px;">
        <span style="font-size:20px;font-weight:800;letter-spacing:0.28em;text-transform:uppercase;color:#f8fafc;">SOLAS CLIENT</span>
        <span style="font-size:10.5px;font-weight:700;padding:2px 8px;border-radius:999px;background:rgba(56,189,248,0.16);border:1px solid rgba(56,189,248,0.40);color:#7dd3fc;font-family:'JetBrains Mono',Consolas,monospace;">v${SH_CORE_VER}</span>
        ${devTag}
      </div>
      <div id="solas-splash-stage" style="font-size:11.5px;color:#94a3b8;font-family:'JetBrains Mono',Consolas,monospace;">${_splTr("spl_init", "Initializing HyperCore v2 Engine, Precision FPS Limiter & Solas Studio...")}</div>
      <div style="width:min(310px,74vw);height:5px;border-radius:999px;background:rgba(255,255,255,0.08);overflow:hidden;">
        <div id="solas-splash-bar" style="width:36%;height:100%;border-radius:999px;background:linear-gradient(90deg,#0284c7,#38bdf8,#bae6fd);transition:width 0.35s cubic-bezier(0.16,1,0.3,1);"></div>
      </div>
    </div>
    <div style="position:fixed;bottom:20px;left:16px;right:16px;text-align:center;font-size:11.5px;color:#8e95a5;letter-spacing:0.01em;">
      *Not associated with BWD, made by @drag_los on discord.
    </div>
  `;
  (document.body || document.documentElement).appendChild(splash);

  const startedAt = Date.now();
  let dismissed = false;
  function dismiss() {
    if (dismissed) return;
    const elapsed = Date.now() - startedAt;
    if (elapsed < 950) {
      setTimeout(dismiss, 950 - elapsed);
      return;
    }
    dismissed = true;
    const bar = splash.querySelector ? splash.querySelector("#solas-splash-bar") : null;
    if (bar && bar.style) bar.style.width = "100%";
    splash.style.pointerEvents = "none";
    splash.style.opacity = "0";
    setTimeout(() => { try { splash.remove(); } catch (_) {} }, 300);
  }

  setTimeout(() => {
    const st = splash.querySelector ? splash.querySelector("#solas-splash-stage") : null;
    const bar = splash.querySelector ? splash.querySelector("#solas-splash-bar") : null;
    if (st) st.textContent = _splTr("spl_launching", "Launching Shell Shockers...");
    if (bar && bar.style) bar.style.width = "82%";
  }, 420);

  if (document.readyState === "complete") {
    setTimeout(dismiss, 1000);
  } else {
    window.addEventListener("load", () => setTimeout(dismiss, 220), { once: true });
    setTimeout(dismiss, 3600);
  }
})();

// Hydrate early boot flags from persisted config before canvas / RAF setup
(function hydrateEarlyPerfFlags() {
  try {
    const raw = localStorage.getItem("sh-mods-config-v1");
    const cfg = raw ? JSON.parse(raw) : null;
    if (localStorage.getItem("solas-hypercore-v2-init") !== "1") {
      localStorage.setItem("solas-hypercore-v2-init", "1");
      if (cfg && cfg.mods && cfg.mods["uncap-fps"]) {
        cfg.mods["uncap-fps"].enabled = true;
        cfg.mods["uncap-fps"].values = Object.assign({
          fpsMode: "uncapped",
          targetFps: 0,
          menuFps: 0,
          bgFps: "2",
          pacingMethod: "hybrid",
          maxBlitGapMs: "3.9",
          depthBands: "8",
          steadyFrames: false
        }, cfg.mods["uncap-fps"].values || {});
        localStorage.setItem("sh-mods-config-v1", JSON.stringify(cfg));
      }
    }
    if (!cfg || !cfg.mods) return;
    const m = cfg.mods;
    const S = window.__shPerfState;
    if (m["uncap-fps"]) {
      const uVals = m["uncap-fps"].values || {};
      const reqMode = String(uVals.fpsMode || (m["uncap-fps"].enabled ? "uncapped" : "display"));
      S.uncapFps = !!(m["uncap-fps"].enabled && reqMode !== "display");
      S.fpsMode = m["uncap-fps"].enabled ? reqMode : "display";
      S.defaultFpsCap = Math.max(0, Math.min(360, Number(uVals.defaultFpsCap) || 0));
      S.targetFps = Math.max(0, Math.min(2000, Number(uVals.targetFps) || 0));
      S.menuFps = Number.isFinite(Number(uVals.menuFps)) ? Math.max(-1, Math.min(2000, Number(uVals.menuFps))) : 0;
      S.bgFps = Number.isFinite(Number(uVals.bgFps)) ? Math.max(0, Math.min(240, Number(uVals.bgFps))) : 2;
      S.pacingMethod = uVals.pacingMethod === "accumulator" || uVals.pacingMethod === "raf" ? uVals.pacingMethod : "hybrid";
      S.maxBlitGapMs = Number.isFinite(Number(uVals.maxBlitGapMs)) ? Number(uVals.maxBlitGapMs) : 3.9;
      const b = Number(uVals.depthBands);
      S.depthBands = b === 1 || b === 16 ? b : 8;
      S.steadyFrames = !!uVals.steadyFrames;
      S.laptopLowLatency = uVals.laptopLowLatency !== false;
      S.laptopMenuCap = !!uVals.laptopMenuCap;
    }
    if (m["builtin-adblock"]) S.adblock = m["builtin-adblock"].enabled !== false;
    if (m["ram-optimizer"]) {
      S.bgGpuSaver = m["ram-optimizer"].enabled !== false;
      if (m["ram-optimizer"].values && Number(m["ram-optimizer"].values.maxRamMb) >= 300) {
        S.maxRamMb = Math.max(300, Math.min(__shDetectedTotalRamMb, Math.round(Number(m["ram-optimizer"].values.maxRamMb))));
      }
    }
    if (m["disable-aa"]) {
      const aaOn = !!m["disable-aa"].enabled;
      const aaV = (m["disable-aa"].values && m["disable-aa"].values.aaMode === "2x") ? "2x" : "off";
      S.disableAA = aaOn && aaV === "off";
      S.aaMode = aaOn ? aaV : "4x";
    }
    if (m["no-egg-shadows"]) S.noEggShadows = !!m["no-egg-shadows"].enabled;
    if (m["gpu-high-perf"]) S.gpuHighPerf = m["gpu-high-perf"].enabled !== false;
    if (m["fast-map-drawing"]) S.fastMap = m["fast-map-drawing"].enabled !== false;
    if (m["fast-screen-clearing"]) S.fastClear = m["fast-screen-clearing"].enabled !== false;
    if (m["audio-optimizer"]) S.audioOptimizer = m["audio-optimizer"].enabled !== false;
    if (m["render-scale"]) {
      S.renderScaleEnabled = m["render-scale"].enabled !== false;
      if (m["render-scale"].values) {
        S.renderScalePct = Number(m["render-scale"].values.scalePct) || 0;
        S.ultrawideHud = m["render-scale"].values.ultrawideHud !== false;
        if (m["render-scale"].values.scale) S.renderScale = Number(m["render-scale"].values.scale) || 1;
      }
    }
    if (m["legacy-sounds"]) S.legacySounds = !!m["legacy-sounds"].enabled;
    if (m["hide-scope-lines"]) S.hideScopeLines = !!m["hide-scope-lines"].enabled;
    if (m["hide-bullet-splats"]) S.hideBulletSplats = !!m["hide-bullet-splats"].enabled;
    if (m["hide-explosion-fire"]) S.hideExplosionFire = !!m["hide-explosion-fire"].enabled;
    if (m["hide-yolk-burst"]) S.hideYolk = !!m["hide-yolk-burst"].enabled;
    if (m["hide-damage-splats"]) S.hideSplats = !!m["hide-damage-splats"].enabled;
    if (m["hide-shell-burst"]) S.hideShellBurst = !!m["hide-shell-burst"].enabled;
    if (m["hide-bullets"]) S.noBulletProjectiles = !!m["hide-bullets"].enabled;
    if (m["disable-particles"]) S.noParticles = !!m["disable-particles"].enabled;
    if (m["motion-blur"]) S.motionBlur = !!m["motion-blur"].enabled;
    if (m["skin-visualizer"]) window.__shSkinVisualizer = !!m["skin-visualizer"].enabled;
    window.__shHideBulletSplats = !!(S.hideBulletSplats || S.noParticles);
  } catch (e) {
    window.__shErr("boot.hydrate", e);
  }
})();

// 0. Built-In In-Game AdBlocker (network + DOM + CSS layout cleanup)
(function installBuiltInAdBlock() {
  const AD_HOST_RE = /(?:^|[./])(adinplay\.com|googlesyndication\.com|doubleclick\.net|googleadservices\.com|imasdk\.googleapis\.com|googletagservices\.com|cpmstar\.com|rubiconproject\.com|pubmatic\.com|openx\.net|criteo\.com|criteo\.net|amazon-adsystem\.com|taboola\.com|outbrain\.com|moatads\.com|scorecardresearch\.com|quantserve\.com|adsafeprotected\.com|casalemedia\.com|3lift\.com|bidswitch\.net|smartadserver\.com)(?:[/:?#]|$)/i;

  function isBlockedAdUrl(url) {
    if (!url || !window.__shPerfState.adblock) return false;
    return AD_HOST_RE.test(String(url));
  }
  window.__shIsBlockedAdUrl = isBlockedAdUrl;

  if (typeof window.fetch === "function" && !window.fetch.__shAdWrapped) {
    const origFetch = window.fetch.bind(window);
    const wrappedFetch = function (input, init) {
      const url = typeof input === "string" ? input : (input && input.url) || "";
      if (isBlockedAdUrl(url)) {
        if (typeof Response === "function") return Promise.resolve(new Response("", { status: 204 }));
        return Promise.resolve({ ok: false, status: 204, text: () => Promise.resolve(""), json: () => Promise.resolve({}) });
      }
      return origFetch(input, init);
    };
    wrappedFetch.__shAdWrapped = true;
    window.fetch = wrappedFetch;
  }

  if (typeof XMLHttpRequest !== "undefined" && XMLHttpRequest.prototype && !XMLHttpRequest.prototype.open.__shAdWrapped) {
    const origOpen = XMLHttpRequest.prototype.open;
    const origSend = XMLHttpRequest.prototype.send;
    XMLHttpRequest.prototype.open = function (method, url) {
      this.__shAdBlocked = isBlockedAdUrl(url);
      return origOpen.apply(this, arguments);
    };
    XMLHttpRequest.prototype.open.__shAdWrapped = true;
    XMLHttpRequest.prototype.send = function () {
      if (this.__shAdBlocked) return;
      return origSend.apply(this, arguments);
    };
  }

  if (!window.aiptag) {
    const cmd = [];
    cmd.display = [];
    cmd.player = [];
    window.aiptag = { cmd, subid: "" };
  } else {
    if (!Array.isArray(window.aiptag.cmd)) {
      const cmd = [];
      cmd.display = (window.aiptag.cmd && window.aiptag.cmd.display) || [];
      cmd.player = (window.aiptag.cmd && window.aiptag.cmd.player) || [];
      window.aiptag.cmd = cmd;
    }
    if (!window.aiptag.cmd.display) window.aiptag.cmd.display = [];
    if (!window.aiptag.cmd.player) window.aiptag.cmd.player = [];
  }

  window.__shApplyAdBlock = function (on) {
    window.__shPerfState.adblock = !!on;
    if (typeof document === "undefined") return;
    let cssEl = document.getElementById("solas-adblock-css");
    if (window.__shPerfState.adblock) {
      if (!cssEl) {
        const p = document.head || document.documentElement;
        if (p) {
          cssEl = document.createElement("style");
          cssEl.id = "solas-adblock-css";
          cssEl.textContent = `
            #respawn-ad-one,
            #respawn-ad-two,
            #respawn-ad-three,
            #shellshock-io_respawn_three,
            #shellshock-io_728x90_HP_wrap,
            #shellshock-io_728x90_HP,
            #shellshockers_respawn_banner-new,
            #shellshockers_respawn_banner-new_ad,
            #shellshockers_respawn_banner_2_ad,
            #shellshockers_respawn_banner_spinner,
            #ShellShockers_LoadingScreen_HouseAds,
            #videoAdContainer,
            #preroll,
            #aipPreroll,
            #big-house-ad,
            #house-ad,
            .display-ad-header,
            .display-ad-container,
            .house-ad-wrapper,
            [id^="div-gpt-ad"],
            [id^="adinplay"],
            [id^="shellshock-io_"] {
              display: none !important;
              visibility: hidden !important;
              width: 0 !important;
              height: 0 !important;
              pointer-events: none !important;
            }
            #pausePopupWrap #respawn-group {
              grid-template-columns: auto !important;
              min-width: 0 !important;
            }
            #respawn-menu > .display-grid > .player-challenges-aside {
              align-self: start;
            }
          `;
          p.appendChild(cssEl);
        }
      }
      try {
        document.querySelectorAll("iframe[src], script[src]").forEach((el) => {
          const s = el.getAttribute("src") || el.src;
          if (s && isBlockedAdUrl(s)) el.remove();
        });
      } catch (_) {}
    } else if (cssEl) {
      cssEl.remove();
    }
  };

  if (document.head || document.documentElement) window.__shApplyAdBlock(window.__shPerfState.adblock);
  else document.addEventListener("DOMContentLoaded", () => window.__shApplyAdBlock(window.__shPerfState.adblock), { once: true });
})();

// 0b. Universal Smart Resolution / DPI Scaler for 3D Canvas & Ultrawide HUD
const NATIVE_DPR = Number(window.devicePixelRatio) || 1;
window.__shNativeDpr = NATIVE_DPR;

function computeEffectiveGameDpr() {
  const S = window.__shPerfState;
  const native = Number(window.__shNativeDpr) || 1;
  if (!S.renderScaleEnabled) return native;
  const pct = Number(S.renderScalePct) || 0;
  if (pct > 0) {
    const clampedPct = Math.max(50, Math.min(100, pct));
    return Math.max(0.45, +(native * (clampedPct / 100)).toFixed(3));
  }
  const vw = Number(window.innerWidth) || 1920;
  const maxDpr = vw >= 2500 ? 1.0 : 1.15;
  return Math.min(native, maxDpr);
}
window.__shEffectiveGameDpr = computeEffectiveGameDpr;

try {
  Object.defineProperty(window, "devicePixelRatio", {
    configurable: true,
    enumerable: true,
    get() { return computeEffectiveGameDpr(); }
  });
} catch (_) {}

// 1. WebGL & OffscreenCanvas High-Performance + Anti-Aliasing Hook
(function hookWebGLContexts() {
  function wrapGetContext(proto) {
    if (!proto || !proto.getContext || proto.getContext.__shWrapped) return;
    const orig = proto.getContext;
    const wrapped = function (type, attrs) {
      if (typeof type === "string" && type.indexOf("webgl") >= 0) {
        const next = Object.assign({}, attrs || {});
        if (window.__shPerfState.gpuHighPerf) {
          next.powerPreference = "high-performance";
        }
        if (window.__shPerfState.disableAA) {
          next.antialias = false;
        }
        if (window.__shPerfState.motionBlur) {
          next.preserveDrawingBuffer = true;
        }
        return orig.call(this, type, next);
      }
      return orig.apply(this, arguments);
    };
    wrapped.__shWrapped = true;
    proto.getContext = wrapped;
  }
  if (typeof HTMLCanvasElement !== "undefined") wrapGetContext(HTMLCanvasElement.prototype);
  if (typeof OffscreenCanvas !== "undefined") wrapGetContext(OffscreenCanvas.prototype);
})();

window.__shSetMonitorHz = function (hz) {
  const n = Math.round(Number(hz) || 0);
  if (n >= 30 && n <= 1000) {
    window.__shPerfState.monitorHz = n;
    window.__shSyncRustWorker && window.__shSyncRustWorker();
  }
};

window.__shEffectiveMonitorHz = function () {
  const S = window.__shPerfState;
  return S.monitorHz >= 30 ? S.monitorHz : (S.detectedHz >= 30 ? S.detectedHz : 0);
};

// 2. Precision Uncap FPS & Monitor-Hz Frame Pacer (installed before shellshock.js caches requestAnimationFrame)
(function installFramePacer() {
  const nativeRAF = window.requestAnimationFrame.bind(window);
  const nativeCAF = window.cancelAnimationFrame.bind(window);
  window.__shNativeRAF = { request: nativeRAF, cancel: nativeCAF };

  let nextId = 1000000;
  const pending = new Map();
  const hiddenTimers = new Set();
  let rafScheduled = false;
  let nextCappedFrameAt = 0;

  const COMMON_HZ = [60, 75, 90, 100, 120, 144, 165, 180, 200, 240, 280, 300, 360, 480, 540];
  let lastVsyncTick = 0;
  const vsyncDts = [];
  let driverVsyncBypassed = false;

  // Lightweight zero-GC circular frametime ring for FPS Graph & Laptop Thermal diagnostics
  const FRAME_RING_LEN = 120;
  const frameRing = typeof Float32Array === "function" ? new Float32Array(FRAME_RING_LEN) : new Array(FRAME_RING_LEN).fill(0);
  let frameRingIdx = 0;
  let frameRingCount = 0;
  window.__shFrameMetrics = {
    ring: frameRing,
    len: FRAME_RING_LEN,
    getIndex: () => frameRingIdx,
    getCount: () => frameRingCount,
    getStats() {
      const n = frameRingCount;
      if (n < 2) return { fps: 0, onePctLow: 0, avgMs: 0, p99Ms: 0 };
      let sum = 0;
      const arr = new Array(n);
      for (let i = 0; i < n; i++) {
        const v = frameRing[i];
        arr[i] = v;
        sum += v;
      }
      arr.sort((a, b) => a - b);
      const avgMs = sum / n;
      const p99Ms = arr[Math.min(n - 1, Math.floor(n * 0.99))] || avgMs;
      return {
        fps: avgMs > 0 ? 1000 / avgMs : 0,
        onePctLow: p99Ms > 0 ? 1000 / p99Ms : 0,
        avgMs,
        p99Ms
      };
    }
  };

  function recordVSyncTick(ts) {
    if (document.hidden || typeof ts !== "number" || ts <= 0) {
      lastVsyncTick = 0;
      return;
    }
    if (lastVsyncTick > 0) {
      const dt = ts - lastVsyncTick;
      if (dt < 1.5) return; // same frame batch
      if (dt <= 200) {
        frameRing[frameRingIdx] = dt;
        frameRingIdx = (frameRingIdx + 1) % FRAME_RING_LEN;
        if (frameRingCount < FRAME_RING_LEN) frameRingCount++;
      }
      if (dt <= 60 && vsyncDts.length < 24) {
        vsyncDts.push(dt);
        if (vsyncDts.length === 12 || vsyncDts.length === 24) {
          const sorted = vsyncDts.slice().sort((a, b) => a - b);
          const median = sorted[sorted.length >> 1];
          if (median > 0) {
            const rawHz = 1000 / median;
            let snapped = Math.round(rawHz);
            for (let i = 0; i < COMMON_HZ.length; i++) {
              if (Math.abs(rawHz - COMMON_HZ[i]) / COMMON_HZ[i] <= 0.05) {
                snapped = COMMON_HZ[i];
                break;
              }
            }
            const S = window.__shPerfState;
            const prevBypass = driverVsyncBypassed;
            const prevHz = S.detectedHz;
            S.detectedHz = snapped;
            driverVsyncBypassed = S.monitorHz >= 30 && rawHz > S.monitorHz * 1.15;
            S.driverVsyncBypassed = driverVsyncBypassed;
            if ((driverVsyncBypassed !== prevBypass || snapped !== prevHz) && window.__shSyncRustWorker) {
              window.__shSyncRustWorker();
            }
          }
        }
      }
    }
    lastVsyncTick = ts;
  }

  function activeCappedLimit() {
    const S = window.__shPerfState;
    const manual = Math.max(0, Math.min(360, Number(S.defaultFpsCap) || 0));
    if (manual >= 30) return manual;
    if (driverVsyncBypassed && S.monitorHz >= 30) return S.monitorHz;
    return 0; // 0 = pure 1:1 hardware VSync (matches 60Hz, 144Hz, 240Hz, 360Hz, etc.)
  }

  function flushPending(now) {
    const batch = Array.from(pending.entries());
    pending.clear();
    for (let i = 0; i < batch.length; i++) {
      const fn = batch[i][1];
      if (typeof fn === "function") {
        try {
          fn(now);
        } catch (e) {
          console.error("[Shell Helper] Frame callback error:", e);
        }
      }
    }
  }

  function scheduleCappedNativePump() {
    if (rafScheduled || !pending.size) return;
    rafScheduled = true;
    nativeRAF((rafNow) => {
      rafScheduled = false;
      if (!pending.size) return;
      const now = typeof rafNow === "number" && rafNow > 0 ? rafNow : performance.now();
      recordVSyncTick(now);
      if (window.__shPerfState.uncapFps) {
        nextCappedFrameAt = 0;
        flushPending(now);
        return;
      }
      const limit = activeCappedLimit();
      if (limit > 0) {
        const interval = 1000 / limit;
        const jitter = Math.min(1.6, interval * 0.22);
        if (nextCappedFrameAt <= 0 || (now - nextCappedFrameAt) > interval * 2) {
          nextCappedFrameAt = now + interval;
        } else if (now + jitter < nextCappedFrameAt) {
          scheduleCappedNativePump();
          return;
        } else {
          nextCappedFrameAt += interval;
        }
      }
      flushPending(now);
    });
  }

  window.requestAnimationFrame = function (cb) {
    if (document.hidden && window.__shPerfState.bgGpuSaver !== false) {
      const tid = setTimeout(() => {
        hiddenTimers.delete(tid);
        if (typeof cb === "function") cb(performance.now());
      }, 500);
      hiddenTimers.add(tid);
      return tid;
    }
    if (window.__shPerfState.uncapFps || activeCappedLimit() === 0) {
      if (vsyncDts.length >= 24 && !window.__shPerfState.telemetryDetailed) {
        return nativeRAF(cb);
      }
      return nativeRAF((ts) => {
        recordVSyncTick(ts);
        if (typeof cb === "function") cb(ts);
      });
    }
    const id = nextId++;
    pending.set(id, cb);
    scheduleCappedNativePump();
    return id;
  };

  window.cancelAnimationFrame = function (id) {
    if (hiddenTimers.has(id)) {
      hiddenTimers.delete(id);
      clearTimeout(id);
      return;
    }
    if (pending.has(id)) {
      pending.delete(id);
      return;
    }
    return nativeCAF(id);
  };
})();

// 3. Engine Detection & Poll Scheduler
window.__shEngine = "rust";
window.__shRustGame = function () {
  return true;
};

window.__shPoll = (function () {
  const jobs = new Map();
  let timer = null;
  function gate() {
    return document.hidden ? 0 : document.pointerLockElement ? 1 : 2;
  }
  function runnable(job, g) {
    return g === 2 || (g === 1 && job.inMatch);
  }
  function stop() {
    if (timer !== null) clearTimeout(timer);
    timer = null;
  }
  function run() {
    timer = null;
    const now = performance.now();
    const g = gate();
    jobs.forEach((job, fn) => {
      if (job.due > now + 1 || !runnable(job, g)) return;
      job.due = (Math.round(now / job.period) + 1) * job.period;
      try {
        fn();
      } catch (e) {
        window.__shErr("poll.task", e);
      }
    });
    schedule();
  }
  function schedule() {
    stop();
    let due = Infinity;
    const g = gate();
    jobs.forEach((job) => {
      if (job.due < due && runnable(job, g)) due = job.due;
    });
    if (due !== Infinity) {
      timer = setTimeout(run, Math.max(0, Math.ceil(due - performance.now())));
    }
  }
  function reconcile() {
    jobs.forEach((job) => { job.due = 0; });
    schedule();
  }
  document.addEventListener("visibilitychange", reconcile);
  document.addEventListener("pointerlockchange", reconcile);
  window.addEventListener("pageshow", reconcile);
  window.addEventListener("pagehide", stop);

  function register(fn, period, opts) {
    if (!jobs.has(fn)) {
      jobs.set(fn, { period: Math.max(100, period || 1200), due: 0, inMatch: !!(opts && opts.inMatch) });
    }
    schedule();
    return () => { jobs.delete(fn); schedule(); };
  }
  register.reconcile = reconcile;
  return register;
})();

// 4. Async /js/shellshock.js Patcher (Zero Cheats — Only Fair-Play HUD/Stats/VFX Hooks)
window.__shPatches = (function () {
  const patches = [];
  const originals = new WeakMap();
  const nodeText = typeof Node !== "undefined" ? Object.getOwnPropertyDescriptor(Node.prototype, "textContent") : null;
  const nativeAppend = typeof HTMLElement !== "undefined" ? HTMLElement.prototype.appendChild : null;
  const GAME_URL = /\/js\/shellshock\.js(?:[?#]|$)/;
  let gameSeen = false;

  function looksLikeGame(src) {
    return !!src && src.length > 100000 && src.startsWith("(()=>{");
  }

  function runPatches(src) {
    const orig = src;
    const applied = [];
    const missed = [];
    const skipped = [];
    const t0 = performance.now();
    window.__shEngine = "rust";

    for (let i = 0; i < patches.length; i++) {
      try {
        const out = patches[i].fn(src);
        if (out === null) skipped.push(patches[i].name);
        else if (typeof out === "string" && out !== src) {
          src = out;
          applied.push(patches[i].name);
        } else missed.push(patches[i].name);
      } catch (e) {
        missed.push(patches[i].name + " (error)");
        window.__shErr("patch." + patches[i].name, e);
      }
    }
    window.__shPatchReport = {
      applied,
      missed,
      skipped,
      engine: window.__shEngine,
      ms: +(performance.now() - t0).toFixed(1),
      len: orig.length
    };
    return src;
  }

  function holdGameScript(parent, node, url) {
    const put = () => {
      if (originals.has(node) && typeof HTMLElement !== "undefined" && HTMLElement.prototype && typeof HTMLElement.prototype.appendChild === "function") {
        return HTMLElement.prototype.appendChild.call(parent, node);
      }
      return nativeAppend.call(parent, node);
    };
    const fallback = () => {
      originals.delete(node);
      if (!node.hasAttribute("src")) {
        nodeText.set.call(node, "");
        node.setAttribute("src", url);
      }
      nativeAppend.call(parent, node);
    };
    fetch(url, { credentials: "same-origin" })
      .then((r) => { if (!r.ok) throw new Error("HTTP " + r.status); return r.text(); })
      .then((src) => {
        if (!looksLikeGame(src)) return fallback();
        const out = runPatches(src);
        originals.set(node, src);
        node.removeAttribute("src");
        nodeText.set.call(node, out);
        put();
        setTimeout(() => node.dispatchEvent(new Event("load")), 0);
      })
      .catch(() => { if (!node.isConnected) fallback(); });
  }

  if (nativeAppend && nodeText) {
    HTMLElement.prototype.appendChild = function (node) {
      if (node && (node.tagName === "SCRIPT" || node.tagName === "IFRAME") && node.src && window.__shIsBlockedAdUrl && window.__shIsBlockedAdUrl(node.src)) {
        try { node.removeAttribute && node.removeAttribute("src"); } catch (_) {}
        return node;
      }
      if (node && node.tagName === "SCRIPT" && node.src && !gameSeen && patches.length && !originals.has(node) && GAME_URL.test(String(node.src))) {
        gameSeen = true;
        holdGameScript(this, node, String(node.src));
        return node;
      }
      if (node && node.tagName === "SCRIPT" && !node.src && !originals.has(node) && !gameSeen) {
        const src = nodeText.get.call(node);
        if (looksLikeGame(src)) {
          gameSeen = true;
          const out = runPatches(src);
          originals.set(node, src);
          if (out !== src) nodeText.set.call(node, out);
        }
      }
      return nativeAppend.call(this, node);
    };
    const scriptText = Object.getOwnPropertyDescriptor(HTMLScriptElement.prototype, "textContent") || nodeText;
    Object.defineProperty(HTMLScriptElement.prototype, "textContent", {
      get() { const o = originals.get(this); return o !== undefined ? o : scriptText.get.call(this); },
      set: scriptText.set,
      configurable: true,
      enumerable: true
    });
  }

  return {
    add(name, fn) {
      patches.push({ name, fn });
    },
    apply: runPatches
  };
})();

// Live state & event buses consumed by Lanrad Stats, Crosshair Pro, and Comic Popups
window.__shState = {
  players: [],
  myPlayerIdx: null,
  myName: "",
  gunClass: "",
  weaponName: "",
  scoped: false,
  inPlay: false,
  mapName: "",
  serverUrl: "",
  liveFps: 0,
  lastFpsAt: 0,
  killListeners: new Set(),
  weaponListeners: new Set()
};

window.__shOnKillEvent = function (fn) {
  window.__shState.killListeners.add(fn);
  return () => window.__shState.killListeners.delete(fn);
};

window.__shOnWeaponChange = function (fn) {
  window.__shState.weaponListeners.add(fn);
  return () => window.__shState.weaponListeners.delete(fn);
};

window.__shKill = function (killer, victim, weaponName) {
  window.__shState.killListeners.forEach((fn) => {
    try { fn(killer, victim, weaponName); } catch (e) { window.__shErr("kill.listener", e); }
  });
};

// Fair-play shellshock.js patches (Rust/WASM engine)
(function registerGamePatches() {
  const W = window.__shPatches;
  const once = (s, t) => { const a = s.indexOf(t); return a >= 0 && s.indexOf(t, a + t.length) < 0 ? a : -1; };
  const put = (s, at, t) => s.slice(0, at) + t + s.slice(at);

  window.__shFormatFps = function (val) {
    const rawNum = parseFloat(val);
    if (rawNum > 0 && rawNum < 100000) {
      window.__shState.liveFps = rawNum;
      window.__shState.lastFpsAt = Date.now();
    }
    const S = window.__shPerfState;
    if (S.hideFps) return "";
    if (S.showMs && rawNum > 0) return (1000 / rawNum).toFixed(1);
    return val;
  };

  W.add("fps-display", (i) => {
    const k = once(i, 'this.text("FPS",');
    if (k < 0) return null;
    const s = k + 16;
    let depth = 1, j = s;
    for (; j < i.length && depth && j - s < 300; j++) {
      if (i[j] === "(") depth++;
      else if (i[j] === ")") depth--;
    }
    return !depth ? put(put(i, j - 1, ")"), s, "window.__shFormatFps(") : i;
  });

  W.add("players", (i) => {
    const r = /([\w$]+)&&\(this\.slow=JSON\.parse\(\1\),this\.rosterDirty=!0[,)]/.exec(i);
    if (r && once(i, r[0]) >= 0) {
      return put(i, r.index + r[0].length - 1, ",window.__shRoster&&window.__shRoster(this)");
    }
    return null;
  });

  W.add("trade-kills", (i) => {
    if (i.includes("__shRosterKill") || i.includes("__shKill")) return i;
    const o = /onKilled\(([\w$]+),([\w$]+)\)\{/.exec(i);
    if (!o || once(i, o[0]) < 0) return null;
    let out = put(i, o.index + o[0].length, `window.__shRosterKill&&window.__shRosterKill(this,${o[1]});`);
    const c = /countKill:([\w$]+)=>\{const ([\w$]+)=([\w$]+)\[\1\.dmgType\]\?\3\[\1\.dmgType\]\.name:"";/.exec(out);
    return c && once(out, c[0]) >= 0 ? put(out, c.index + c[0].length, `window.__shDmgTypes=${c[3]};`) : out;
  });
})();

// 5. Rust Engine Web Worker Telemetry Wrapper (read-only observation for live stats & HUD)
(function installRustWorkerObserver() {
  const byId = new Map();
  let curClient = null;

  function makePlayer(r) {
    return {
      id: r.id,
      uid: r.uid,
      name: r.name || "",
      safeName: r.safeName || "",
      team: r.team | 0,
      charClass: r.charClass,
      points: r.points | 0,
      streak: r.streak | 0,
      inPlay: !!r.inPlay,
      isMe: false,
      stats: { kills: r.kills | 0, deaths: r.deaths | 0 },
      isDead() { return !this.inPlay; }
    };
  }

  window.__shRoster = function (client) {
    try {
      const roster = client && client.slow && client.slow.roster;
      if (!Array.isArray(roster)) return;
      if (client !== curClient) {
        curClient = client;
        byId.clear();
      }
      try {
        const hm = client && client.host && typeof client.host.map === "function" ? client.host.map() : null;
        if (hm && typeof hm.name === "string" && hm.name.trim()) {
          window.__shState.mapName = hm.name.trim();
        }
      } catch (_) {}
      const hud = client.hud;
      const me = hud && typeof hud.me === "number" ? hud.me : null;
      const list = [];
      const seen = new Set();
      for (const r of roster) {
        if (!r || typeof r.id !== "number" || r.id < 0 || r.id > 255) continue;
        let p = byId.get(r.id);
        if (!p || p.uid !== r.uid) {
          p = makePlayer(r);
          byId.set(r.id, p);
        }
        p.name = typeof r.name === "string" ? r.name : "";
        p.safeName = typeof r.safeName === "string" ? r.safeName : "";
        p.team = r.team | 0;
        p.charClass = r.charClass;
        p.points = r.points | 0;
        p.streak = r.streak | 0;
        p.inPlay = !!r.inPlay;
        p.isMe = r.id === me;
        if (typeof r.kills === "number") p.stats.kills = r.kills;
        if (typeof r.deaths === "number") p.stats.deaths = r.deaths;
        seen.add(r.id);
        list[r.id] = p;
        if (p.isMe) window.__shState.myName = p.name;
      }
      for (const id of Array.from(byId.keys())) {
        if (!seen.has(id)) byId.delete(id);
      }
      window.__shState.players = list;
      window.players = list;
      if (me !== null) {
        window.__shState.myPlayerIdx = me;
        window.myPlayerIdx = me;
      }
    } catch (e) {
      window.__shErr("rust.roster", e);
    }
  };

  window.__shRosterKill = function (client, ev) {
    queueMicrotask(() => {
      try {
        if (!ev || client !== curClient) return;
        const killer = byId.get(ev.killer) || null;
        const victim = byId.get(ev.killed) || null;
        const t = window.__shDmgTypes;
        const w = t && t[ev.victimDmgType] && t[ev.victimDmgType].name;
        if (victim) window.__shKill(killer, victim, typeof w === "string" ? w : undefined);
      } catch (e) {
        window.__shErr("rust.kill", e);
      }
    });
  };

  window.__shPatches.add("skin-visualizer", (src) => {
    const rx = /if\(this\.inventory\[(\w+)\]&&this\.inventory\[\1\]\.id===(\w+)\.id\)return!0;return!1/g;
    return src.replace(rx, "if(window.__shSkinVisualizer||(this.inventory[$1]&&this.inventory[$1].id===$2.id))return!0;return!!window.__shSkinVisualizer");
  });

  window.__shPatchRustWorker = function (code) {
    let out = String(code || "");
    if (out.includes("self.__shOnCfg")) return out;
    out = out.replace(
      'GL_OPTIONS={antialias:!1,alpha:!0,premultipliedAlpha:!0,stencil:!1,preserveDrawingBuffer:!1,powerPreference:"default"}',
      'GL_OPTIONS={antialias:!1,alpha:!0,premultipliedAlpha:!0,stencil:!1,preserveDrawingBuffer:!!(self.__shCfg&&self.__shCfg.motionBlur),powerPreference:(self.__shCfg&&self.__shCfg.gpuHighPerf?"high-performance":"default")}'
    );
    out = out.replace(
      'nextFrame="function"==typeof requestAnimationFrame?t=>requestAnimationFrame(t):t=>setTimeout((()=>t(performance.now())),16)',
      'nextFrame=t=>(self.__shNextFrame?self.__shNextFrame(t):requestAnimationFrame(t))'
    );
    out = out.replace(
      'fit(t){const e=this.canvas,s=Math.max(1,Math.round(this.cssW*t)),i=Math.max(1,Math.round(this.cssH*t));',
      'fit(t){const e=this.canvas,m=self.__shResScale?self.__shResScale(this.cssW,this.cssH):1,s=Math.max(1,Math.round(this.cssW*t*m)),i=Math.max(1,Math.round(this.cssH*t*m));'
    );
    out = out.replace(
      'v.add_props(y,"bullet","glow",!1)',
      '(d._shMunitions=y,!(self.__shCfg&&self.__shCfg.noBulletProjectiles)&&(v.add_props(y,"bullet","glow",!1),d._shBulletsAdded=!0))'
    );
    out = out.replace(
      'v.set_particle_atlas(R),v.set_skybox(...M);for(const t of[R,...M])t.close();',
      '(this._shSaveParticles&&this._shSaveParticles(R),v.set_particle_atlas(R),v.set_skybox(...M));for(const t of M)t.close();this._shApplyParticles&&this._shApplyParticles(v);'
    );
    out = out.replace(
      'self.onmessage=t=>engine.receive(t.data)',
      'self.onmessage=t=>engine.receive(t.data);engine._shLastParticleKey=0;engine._shSaveParticles=function(R){try{this._shRawParticles&&this._shRawParticles!==R&&this._shRawParticles.close()}catch(_){}this._shRawParticles=R};engine._shApplyParticles=function(g){self.__shApplyParticlesToEngine&&self.__shApplyParticlesToEngine(this,g)};self.__shOnCfg=function(cfg){try{if(cfg.hidden!==undefined&&typeof engine.setVisible==="function")engine.setVisible(!(cfg.hidden&&cfg.bgGpuSaver));engine._shApplyParticles();if(engine.match&&engine.match.game&&engine.match._shMunitions&&!engine.match._shBulletsAdded&&!cfg.noBulletProjectiles){engine.match.game.add_props(engine.match._shMunitions,"bullet","glow",!1);engine.match._shBulletsAdded=!0}if(engine.match&&engine.match.running)engine.wake()}catch(_){}}'
    );
    return out;
  };

  function buildWorkerCfgSnapshot() {
    const S = window.__shPerfState;
    return {
      uncapFps: !!S.uncapFps,
      fpsMode: String(S.fpsMode || (S.uncapFps ? "uncapped" : "display")),
      pacingMethod: String(S.pacingMethod || "hybrid"),
      steadyFrames: !!S.steadyFrames,
      maxBlitGapMs: S.maxBlitGapMs !== undefined ? Number(S.maxBlitGapMs) : 3.9,
      depthBands: Number(S.depthBands) || 8,
      aaMode: String(S.aaMode || (S.disableAA ? "off" : "4x")),
      disableAA: !!S.disableAA,
      noEggShadows: !!S.noEggShadows,
      bgFps: S.bgFps !== undefined ? Number(S.bgFps) : 2,
      telemetryDetailed: !!S.telemetryDetailed,
      nativeUncapActive: !!S.nativeUncapActive,
      isLaptop: !!S.isLaptop,
      onBattery: !!S.onBattery,
      laptopLowLatency: S.laptopLowLatency !== false,
      laptopMenuCap: !!S.laptopMenuCap,
      defaultFpsCap: Number(S.defaultFpsCap) || 0,
      monitorHz: Number(S.monitorHz) || 0,
      driverVsyncBypassed: !!S.driverVsyncBypassed,
      targetFps: Number(S.targetFps) || 0,
      menuFps: Number(S.menuFps) || 0,
      gpuHighPerf: S.gpuHighPerf !== false,
      fastMap: S.fastMap !== false,
      fastClear: S.fastClear !== false,
      bgGpuSaver: S.bgGpuSaver !== false,
      renderScaleEnabled: S.renderScaleEnabled !== false,
      renderScalePct: Number(S.renderScalePct) || 0,
      hideBulletSplats: !!S.hideBulletSplats,
      hideExplosionFire: !!S.hideExplosionFire,
      hideYolk: !!S.hideYolk,
      hideSplats: !!S.hideSplats,
      hideShellBurst: !!S.hideShellBurst,
      noBulletProjectiles: !!S.noBulletProjectiles,
      noParticles: !!S.noParticles,
      motionBlur: !!S.motionBlur,
      hidden: typeof document !== "undefined" ? !!document.hidden : false,
      pointerLocked: typeof document !== "undefined" ? !!document.pointerLockElement : false
    };
  }

  function buildRustBootstrapSource(absWorkerUrl, initCfg) {
    const hcSrc = typeof window.__shInstallHyperCoreWorker === "function"
      ? `(${window.__shInstallHyperCoreWorker.toString()})();`
      : "";
    return `(async function(){
self.__shCfg=${JSON.stringify(initCfg)};
self.__shResScale=function(w,h){
  const c=self.__shCfg;
  if(!c.renderScaleEnabled)return 1;
  if(c.renderScalePct>0)return Math.max(0.5,Math.min(1,c.renderScalePct/100));
  return w*h>2600000?Math.max(0.65,Math.min(1,Math.sqrt(2073600/(w*h)))):1;
};
${hcSrc}
const GROUPS=[
  ["hideShellBurst",[[0,0],[3,0],[4,0],[5,0],[6,0]]],
  ["hideYolk",[[2,0],[7,0]]],
  ["hideExplosionFire",[[1,0],[0,1],[8,1],[10,1],[14,1],[15,1],[0,2],[8,2]]],
  ["hideSplats",[[1,2],[4,3]]],
  ["hideBulletSplats",[[3,2],[8,0],[9,0],[10,0],[11,0],[12,0],[13,0],[14,0],[15,0]]]
];
self.__shApplyParticlesToEngine=function(eng,gameOver){
  const g=gameOver||(eng.match&&eng.match.game),raw=eng._shRawParticles;
  if(!g||!raw)return;
  const c=self.__shCfg;
  let key=c.noParticles?1:0;
  for(let i=0;i<GROUPS.length;i++)if(c[GROUPS[i][0]])key|=(1<<(i+1));
  if(key===eng._shLastParticleKey&&!gameOver)return;
  eng._shLastParticleKey=key;
  if(key===0){try{g.set_particle_atlas(raw);}catch(_){}return;}
  if(typeof OffscreenCanvas!=="function"||typeof createImageBitmap!=="function")return;
  if(c.noParticles){
    const oc=new OffscreenCanvas(16,16);
    createImageBitmap(oc).then(b=>{try{if(eng.match&&(!eng.match.game||eng.match.game===g))g.set_particle_atlas(b);}finally{b.close();}}).catch(()=>{});
    return;
  }
  const oc=eng._shPCanvas||(eng._shPCanvas=new OffscreenCanvas(raw.width,raw.height));
  if(oc.width!==raw.width||oc.height!==raw.height){oc.width=raw.width;oc.height=raw.height;}
  const ctx=oc.getContext("2d");
  if(!ctx)return;
  ctx.clearRect(0,0,oc.width,oc.height);
  ctx.drawImage(raw,0,0);
  for(const [flag,cells] of GROUPS){
    if(!c[flag])continue;
    for(const [cx,cy] of cells)ctx.clearRect(cx*128,cy*128,128,128);
  }
  createImageBitmap(oc).then(b=>{try{if(eng.match&&(!eng.match.game||eng.match.game===g))g.set_particle_atlas(b);}finally{b.close();}}).catch(()=>{});
};
const patchFn=${window.__shPatchRustWorker.toString()};
const q=[];
self.onmessage=ev=>q.push(ev);
const workerUrl=${JSON.stringify(absWorkerUrl)};
try{
  const r=await fetch(workerUrl);
  if(!r.ok)throw new Error("HTTP "+r.status);
  const patched=patchFn(await r.text());
  const b=URL.createObjectURL(new Blob([patched],{type:"text/javascript"}));
  try{await import(b);}finally{URL.revokeObjectURL(b);}
}catch(_){
  await import(workerUrl);
}
const realOnMsg=self.onmessage;
self.onmessage=ev=>{
  const d=ev&&ev.data;
  if(Array.isArray(d)&&d[0]==="__shAck")return;
  if(Array.isArray(d)&&d[0]==="__shCfg"){
    Object.assign(self.__shCfg,d[1]||{});
    self.__solasReconcilePacer&&self.__solasReconcilePacer();
    self.__shOnCfg&&self.__shOnCfg(self.__shCfg);
    return;
  }
  return realOnMsg&&realOnMsg.call(self,ev);
};
self.__solasReconcilePacer&&self.__solasReconcilePacer();
self.__shOnCfg&&self.__shOnCfg(self.__shCfg);
while(q.length)self.onmessage(q.shift());
})();`;
  }
  window.__shBuildRustBootstrap = buildRustBootstrapSource;

  let activeRust = null;
  window.__shSyncRustWorker = function () {
    if (!activeRust || !activeRust.post) return;
    try { activeRust.post(["__shCfg", buildWorkerCfgSnapshot()]); } catch (_) {}
  };
  if (typeof document !== "undefined") {
    document.addEventListener("visibilitychange", () => window.__shSyncRustWorker());
    document.addEventListener("pointerlockchange", () => window.__shSyncRustWorker());
  }
  if (typeof window.addEventListener === "function") {
    window.addEventListener("focus", () => window.__shSyncRustWorker());
    window.addEventListener("pageshow", () => window.__shSyncRustWorker());
  }
  const boundContexts = typeof WeakSet === "function" ? new WeakSet() : null;
  window.__shPoll(() => {
    if (!boundContexts || typeof document === "undefined" || !document.querySelector) return;
    const c = document.querySelector("#rustCanvas, #canvas");
    if (!c || boundContexts.has(c) || typeof c.addEventListener !== "function") return;
    boundContexts.add(c);
    c.addEventListener("webglcontextlost", (e) => {
      try { if (e && typeof e.preventDefault === "function") e.preventDefault(); } catch (_) {}
      window.__shToast && window.__shToast("Graphics context reset — recovering...", { type: "warn", ms: 4000 });
    });
    c.addEventListener("webglcontextrestored", () => {
      window.__shSyncRustWorker && window.__shSyncRustWorker();
    });
  }, 1500, { inMatch: true });

  function resolveAbsUrl(href) {
    try {
      if (typeof URL === "function") {
        return new URL(href, (window.location && window.location.href) || (typeof document !== "undefined" && document.baseURI) || "https://shellshock.io/").href;
      }
    } catch (_) {}
    return String(href || "");
  }

  if (typeof window.Worker === "function" && !window.Worker.__shWrapped) {
    const NativeWorker = window.Worker;
    const WORKER_RX = /(?:^|\/)rust\/worker\.js(?:[?#]|$)/;
    const SsbWorker = function (url, opts) {
      const href = String(url || "");
      const isRust = WORKER_RX.test(href);
      if (isRust) window.__shEngine = "rust";
      let w;
      if (isRust && typeof Blob === "function" && typeof URL !== "undefined" && typeof URL.createObjectURL === "function") {
        try {
          const absUrl = resolveAbsUrl(href);
          const boot = buildRustBootstrapSource(absUrl, buildWorkerCfgSnapshot());
          const blobUrl = URL.createObjectURL(new Blob([boot], { type: "text/javascript" }));
          w = new NativeWorker(blobUrl, Object.assign({}, opts || {}, { type: "module" }));
          setTimeout(() => { try { URL.revokeObjectURL(blobUrl); } catch (_) {} }, 15000);
        } catch (_) {
          w = arguments.length > 1 ? new NativeWorker(url, opts) : new NativeWorker(url);
        }
      } else {
        w = arguments.length > 1 ? new NativeWorker(url, opts) : new NativeWorker(url);
      }
      if (!isRust) return w;

      try {
        const clients = new Map();
        const nativePost = w.postMessage.bind(w);
        activeRust = { worker: w, post: nativePost, lastW: 0, lastH: 0 };
        window.__shActiveRustWorker = activeRust;
        const getClient = (id) => {
          let c = clients.get(id);
          if (!c) clients.set(id, (c = { slow: { roster: [] }, hud: null, lastHudStr: "", lastSlowStr: "" }));
          return c;
        };
        w.postMessage = function (msg) {
          try {
            if (Array.isArray(msg)) {
              if (msg[0] === "size") {
                activeRust.lastW = Number(msg[1]) || 0;
                activeRust.lastH = Number(msg[2]) || 0;
              } else if (msg[0] === "wsOpen" && typeof msg[2] === "string") window.__shState.serverUrl = msg[2];
              else if (msg[0] === "match" && typeof msg[3] === "string") {
                const m = /"name"\s*:\s*"([^"]+)"/.exec(msg[3]);
                if (m) window.__shState.mapName = m[1];
              } else if (msg[0] === "matchEnd") {
                clients.delete(msg[1]);
              }
            }
          } catch (_) {}
          return nativePost.apply(w, arguments);
        };
        w.addEventListener("message", (ev) => {
          const msg = ev && ev.data;
          if (!Array.isArray(msg)) return;
          if (msg[0] === "__shTelemetry" && msg[1]) {
            const t = msg[1];
            window.__shPerfState.workerTelemetry = t;
            if (t.fps > 0 && t.fps < 100000) {
              window.__shState.liveFps = t.fps;
              window.__shState.lastFpsAt = Date.now();
            }
            if (typeof document !== "undefined" && typeof document.dispatchEvent === "function") {
              try { document.dispatchEvent(new Event("solas:telemetry")); } catch (_) {}
            }
            return;
          }
          if (msg[0] !== "frame") return;
          try {
            const c = getClient(msg[1]);
            if (typeof msg[4] === "string" && msg[4] && msg[4] !== c.lastHudStr) {
              c.lastHudStr = msg[4];
              c.hud = JSON.parse(msg[4]);
              if (c.hud && typeof c.hud === "object") {
                const prevGun = window.__shState.gunClass;
                const prevWep = window.__shState.weaponName;
                const prevScoped = window.__shState.scoped;
                if (typeof c.hud.gunClass === "string") window.__shState.gunClass = c.hud.gunClass;
                if (typeof c.hud.weaponName === "string") window.__shState.weaponName = c.hud.weaponName;
                window.__shState.scoped = !!c.hud.scoped;
                if (window.__shState.scoped !== prevScoped && document.documentElement && document.documentElement.classList) {
                  document.documentElement.classList.toggle("solas-scoped", window.__shState.scoped);
                }
                window.__shState.inPlay = !!c.hud.inPlay;
                if (window.__shState.gunClass !== prevGun || window.__shState.weaponName !== prevWep) {
                  window.__shState.weaponListeners.forEach((fn) => {
                    try { fn(window.__shState.gunClass, window.__shState.weaponName); } catch (_) {}
                  });
                }
              }
            }
            if (typeof msg[5] === "string" && msg[5] && msg[5] !== c.lastSlowStr) {
              c.lastSlowStr = msg[5];
              c.slow = JSON.parse(msg[5]);
              window.__shRoster(c);
            }
            if (typeof msg[3] === "string" && msg[3] !== "[]" && msg[3].indexOf('"killed"') >= 0) {
              const events = JSON.parse(msg[3]);
              if (Array.isArray(events)) {
                for (const e of events) {
                  if (e && e.t === "killed") window.__shRosterKill(c, e);
                }
              }
            }
          } catch (_) {}
        });
      } catch (e) {
        window.__shErr("rust.worker", e);
      }
      return w;
    };
    SsbWorker.prototype = NativeWorker.prototype;
    SsbWorker.__shWrapped = true;
    try { window.Worker = SsbWorker; } catch (_) {}
  }
})();

// 6. BAWK Audio CPU Optimizer & Legacy Sound Engine
(function installBawkHook() {
  let bawkRef = window.BAWK;
  const LEGACY_SFX = [
    "ammo", "grenade", "grenade_beep", "grenade_pin", "gun_cluck9mm_fire", "gun_cluck9mm_insert_mag",
    "gun_cluck9mm_remove_mag", "gun_csg1_fire", "gun_csg1_pull_action", "gun_csg1_release_action",
    "gun_dozenGauge_close", "gun_dozenGauge_fire", "gun_dozenGauge_load", "gun_dozenGauge_open",
    "gun_eggk47_dry_fire", "gun_eggk47_fire", "gun_eggk47_full_cycle", "gun_eggk47_insert_mag",
    "gun_eggk47_remove_mag", "gun_m24_bolt_close", "gun_m24_bolt_open", "gun_m24_fire",
    "gun_rpegg_load", "gun_rpegg_rocket_fly", "gun_rpegg_rocket_hit", "gun_smg_cycle",
    "gun_smg_fire", "pickup", "weapon_swap"
  ];
  const LEGACY_BASE = "https://raw.githubusercontent.com/InfiniteSmasher/The-MegaMod/3e0a59fb6fec64f1a91e8a23adff38ccea7eac41/sfx/legacy/";
  let legacyPromise = null;

  function hookBawk(val) {
    if (!val || val.__shHooked) return;
    val.__shHooked = true;
    try {
      const origAddChild = val.addChild;
      if (origAddChild && !origAddChild._shHooked) {
        val.addChild = function (child) {
          if (child && child.constructor && !child.constructor._shHooked) {
            const Tc = child.constructor;
            Tc._shHooked = true;
            const origSetPos = Tc.setNodePosition;
            if (origSetPos) {
              Tc.setNodePosition = function (node, t) {
                if (window.__shPerfState.audioOptimizer && node && t) {
                  const ly = bawkRef && bawkRef.position ? bawkRef.position.y : 0;
                  const py = ly + 4 * (t.y - ly);
                  if (typeof node._shLastX === "number") {
                    const dx = t.x - node._shLastX;
                    const dy = py - node._shLastY;
                    const dz = t.z - node._shLastZ;
                    if (dx * dx + dy * dy + dz * dz < 0.0025) return;
                  }
                  node._shLastX = t.x;
                  node._shLastY = py;
                  node._shLastZ = t.z;
                }
                return origSetPos.apply(this, arguments);
              };
            }
            const origUpd = Tc.prototype.update;
            if (origUpd) {
              Tc.prototype.update = function () {
                if (!window.__shPerfState.audioOptimizer) return origUpd.apply(this, arguments);
                const listenerPos = bawkRef && bawkRef.position;
                this._shFrame = ((this._shFrame || 0) + 1) % 4;
                for (const ch of this.channels || []) {
                  if (ch && ch.source && ch.follow) {
                    const pos = ch.position;
                    let distant = false;
                    if (listenerPos && pos) {
                      const dx = pos.x - listenerPos.x;
                      const dy = pos.y - listenerPos.y;
                      const dz = pos.z - listenerPos.z;
                      if (dx * dx + dy * dy + dz * dz > 225) distant = true;
                    }
                    if (distant && this._shFrame !== 0) continue;
                    Tc.setNodePosition(ch.node, pos);
                  }
                }
              };
            }
          }
          return origAddChild.apply(this, arguments);
        };
        val.addChild._shHooked = true;
      }

      const origPlay = val.play;
      if (typeof origPlay === "function" && !origPlay._shUiHook) {
        val.play = function (name) {
          const ctx = val && val.audioCtx;
          if (typeof name === "string" && /^(?:ui_|challenge_notify)/.test(name) && ctx && (ctx.state === "suspended" || ctx.state === "interrupted")) {
            const self = this, args = arguments;
            try {
              if (typeof val.resume === "function") val.resume();
              Promise.resolve(ctx.resume()).then(() => {
                if (ctx.state === "running") origPlay.apply(self, args);
              }).catch(() => {});
              return null;
            } catch (_) {}
          }
          return origPlay.apply(this, arguments);
        };
        val.play._shUiHook = true;
      }
    } catch (e) {
      window.__shErr("audio.hook", e);
    }
  }

  if (bawkRef) hookBawk(bawkRef);
  try {
    Object.defineProperty(window, "BAWK", {
      configurable: true,
      enumerable: true,
      get() { return bawkRef; },
      set(v) { bawkRef = v; hookBawk(v); }
    });
  } catch (_) {}

  window.__shSetLegacySounds = function (on) {
    const B = window.BAWK;
    if (!B || !B.sounds) return;
    if (!on) {
      LEGACY_SFX.forEach((s) => { if (B.sounds[s + "_Default"]) B.sounds[s] = B.sounds[s + "_Default"]; });
      return;
    }
    if (!legacyPromise && typeof B.loadSound === "function") {
      legacyPromise = Promise.all(LEGACY_SFX.map((s) => {
        if (B.sounds[s] && !B.sounds[s + "_Default"]) B.sounds[s + "_Default"] = B.sounds[s];
        return Promise.resolve(B.loadSound(LEGACY_BASE + s + ".mp3", s + "_Legacy")).catch(() => {});
      }));
    }
    if (legacyPromise) {
      legacyPromise.then(() => {
        if (!window.__shPerfState.legacySounds) return;
        LEGACY_SFX.forEach((s) => { if (B.sounds[s + "_Legacy"]) B.sounds[s] = B.sounds[s + "_Legacy"]; });
      });
    }
  };
})();

// 7. Rust/WASM Renderer Optimization, Render Scale, & Particle Sync
(function installRustRendererSync() {
  function applyUltrawideCss() {
    if (typeof document === "undefined") return;
    const on = !!(window.__shPerfState.renderScaleEnabled && window.__shPerfState.ultrawideHud !== false);
    let cssEl = document.getElementById("solas-ultrawide-css");
    if (on) {
      if (!cssEl) {
        const p = document.head || document.documentElement;
        if (p) {
          cssEl = document.createElement("style");
          cssEl.id = "solas-ultrawide-css";
          cssEl.textContent = `
            #rustCanvas, #canvas { width: 100vw !important; height: 100vh !important; }
            @media (min-aspect-ratio: 20/9) {
              #inGameUI, #pausePopupWrap, .home-screen-ui {
                max-width: min(100vw, calc(100vh * 1.9)) !important;
                margin-left: auto !important;
                margin-right: auto !important;
              }
            }
          `;
          p.appendChild(cssEl);
        }
      }
    } else if (cssEl) {
      cssEl.remove();
    }
  }
  if (document.head || document.documentElement) applyUltrawideCss();
  else document.addEventListener("DOMContentLoaded", applyUltrawideCss, { once: true });

  window.__shApplyRenderScale = function () {
    applyUltrawideCss();
    window.__shSyncRustWorker && window.__shSyncRustWorker();
    const ar = window.__shActiveRustWorker;
    if (ar && ar.post && ar.lastW > 0 && ar.lastH > 0) {
      try { ar.post(["size", ar.lastW, ar.lastH]); } catch (_) {}
    }
  };

  window.__shSyncCanvasResolution = function () {
    window.__shApplyRenderScale();
  };

  window.__shApplyParticles = function () {
    const S = window.__shPerfState;
    window.__shHideBulletSplats = !!(S.hideBulletSplats || S.noParticles);
    window.__shSyncRustWorker && window.__shSyncRustWorker();
  };

  window.__shPoll(() => {
    if (window.__shPerfState.legacySounds) window.__shSetLegacySounds(true);
  }, 2000, { inMatch: true });
})();

// 8. Live GPU & FPS Diagnostic Tool
window.__shFpsDiagnostic = async function () {
  const raf = (window.__shNativeRAF && window.__shNativeRAF.request) || requestAnimationFrame;
  const times = [];
  await new Promise((resolve) => {
    const t0 = performance.now();
    function step() {
      const now = performance.now();
      times.push(now);
      if (now - t0 < 1000 && times.length < 300) raf(step);
      else resolve();
    }
    raf(step);
  });
  let fps = 0;
  if (times.length >= 2) {
    fps = Math.round(((times.length - 1) * 1000) / Math.max(1, times[times.length - 1] - times[0]));
  }
  let renderer = "Unknown";
  let aa = "Unknown";
  try {
    const c = document.createElement("canvas");
    const gl = c.getContext("webgl2") || c.getContext("webgl");
    if (gl) {
      const ext = gl.getExtension("WEBGL_debug_renderer_info");
      renderer = String(gl.getParameter(ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER) || "Unknown");
      const attrs = gl.getContextAttributes();
      aa = attrs ? (attrs.antialias ? "Enabled" : "Disabled") : "Unknown";
      const lose = gl.getExtension("WEBGL_lose_context");
      if (lose) lose.loseContext();
    }
  } catch (_) {}
  const S = window.__shPerfState;
  return {
    fps,
    renderer,
    aa,
    engine: "rust-wasm",
    uncapFps: S.uncapFps,
    targetFps: S.targetFps,
    renderScale: S.renderScale,
    nativeClient: !!window.__SH_NATIVE_CLIENT__
  };
};

  // 7. Passive Services WebSocket Observer (private closure — keeps firebaseId, sessionId & loadout strictly in local RAM for Loadout Saver; NEVER exposed on window or sent externally)
  const __solasSvcPrivate = { ws: null, firebaseId: "", sessionId: "" };
  (function installServicesWsObserver() {
    if (typeof window.WebSocket !== "function" || window.WebSocket.prototype.__shSvcObserved) return;
    const origSend = window.WebSocket.prototype.send;
    if (typeof origSend !== "function") return;
    const observed = new WeakSet();

    function captureAuthAndLoadout(obj) {
      if (!obj || typeof obj !== "object") return;
      if (typeof obj.firebaseId === "string" && obj.firebaseId) {
        __solasSvcPrivate.firebaseId = obj.firebaseId;
      }
      if (typeof obj.sessionId === "string" && obj.sessionId) {
        __solasSvcPrivate.sessionId = obj.sessionId;
      }
      if (obj.loadout && typeof obj.loadout === "object") {
        try {
          window.__shLastLoadout = JSON.parse(JSON.stringify(obj.loadout));
        } catch (_) {}
      } else if (obj.data && typeof obj.data === "object" && obj.data.loadout && typeof obj.data.loadout === "object") {
        try {
          window.__shLastLoadout = JSON.parse(JSON.stringify(obj.data.loadout));
        } catch (_) {}
      }
      if (obj.data && typeof obj.data === "object") {
        if (typeof obj.data.firebaseId === "string" && obj.data.firebaseId) __solasSvcPrivate.firebaseId = obj.data.firebaseId;
        if (typeof obj.data.sessionId === "string" && obj.data.sessionId) __solasSvcPrivate.sessionId = obj.data.sessionId;
      }
    }

    function attachMsgListener(ws) {
      if (!ws || observed.has(ws)) return;
      observed.add(ws);
      try {
        ws.addEventListener("message", (ev) => {
          if (!ev || typeof ev.data !== "string" || ev.data[0] !== "{") return;
          try {
            const parsed = JSON.parse(ev.data);
            captureAuthAndLoadout(parsed);
          } catch (_) {}
        });
      } catch (_) {}
    }

    const wrappedSend = function (data) {
      try {
        const wsUrl = String((this && this.url) || "");
        const isRawIpWs = /^wss?:\/\/\d{1,3}(?:\.\d{1,3}){3}(?:[:/]|$)/i.test(wsUrl);
        if (!isRawIpWs && typeof data === "string" && data[0] === "{") {
          const parsed = JSON.parse(data);
          if (parsed && typeof parsed.cmd === "string") {
            __solasSvcPrivate.ws = this;
            attachMsgListener(this);
            captureAuthAndLoadout(parsed);
          }
        }
      } catch (_) {}
      return origSend.apply(this, arguments);
    };
    wrappedSend.__shSvcObserved = true;
    window.WebSocket.prototype.send = wrappedSend;
    window.WebSocket.prototype.__shSvcObserved = true;
  })();
