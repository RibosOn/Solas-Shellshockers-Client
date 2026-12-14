// 01-engine-patches.js — Engine Backbone, Performance Optimizations, Rust/Babylon Hooks

const SH_CORE_VER = "1.0.0";
window.SH_VERSION = SH_CORE_VER;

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

// Lightweight global toast system (also usable before GUI mounts)
(function initToast() {
  let stack = null;
  function ensureCss() {
    if (document.getElementById("sh-toast-css")) return;
    const p = document.head || document.documentElement;
    if (!p) return;
    const s = document.createElement("style");
    s.id = "sh-toast-css";
    s.textContent = `
      #sh-toast-stack { position: fixed; top: 14px; left: 50%; transform: translateX(-50%); z-index: 2147483646; display: flex; flex-direction: column; align-items: center; gap: 6px; pointer-events: none; font-family: "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", system-ui, sans-serif; }
      .sh-toast { pointer-events: auto; cursor: pointer; max-width: min(480px, 92vw); padding: 8px 14px; border-radius: var(--solas-radius, 8px); border: 1px solid var(--solas-border-hi, rgba(255, 255, 255, 0.14)); background: var(--solas-bg, rgba(11, 11, 13, 0.94)); color: var(--solas-text, #ededf0); font-size: 12.5px; font-weight: 500; line-height: 1.4; text-align: center; white-space: pre-line; box-shadow: 0 12px 32px rgba(0, 0, 0, 0.52); backdrop-filter: blur(12px); animation: sh-toast-in 0.14s ease; transition: opacity 0.16s ease, transform 0.16s ease; }
      .sh-toast.ok { border-color: var(--solas-accent, rgba(255, 255, 255, 0.28)); }
      .sh-toast.err { border-color: rgba(239, 68, 68, 0.55); background: rgba(28, 12, 14, 0.95); color: #fecaca; }
      .sh-toast.warn { border-color: rgba(245, 158, 11, 0.55); }
      .sh-toast.out { opacity: 0; transform: translateY(-4px); }
      @keyframes sh-toast-in { from { opacity: 0; transform: translateY(-8px); } to { opacity: 1; transform: translateY(0); } }
    `;
    p.appendChild(s);
  }
  window.__shToast = function (msg, opts) {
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
  };
})();

// Shared engine & live game state
window.__shPerfState = window.__shPerfState || {
  uncapFps: false,
  defaultFpsCap: 0,
  monitorHz: Math.round(Number(window.__SH_NATIVE_CLIENT__ && window.__SH_NATIVE_CLIENT__.monitorHz) || 0),
  detectedHz: 0,
  targetFps: 0,
  menuFps: 0,
  disableAA: false,
  gpuHighPerf: true,
  audioOptimizer: true,
  renderScale: 1,
  renderScaleEnabled: true,
  renderScalePct: 0,
  ultrawideHud: true,
  adblock: true,
  bgGpuSaver: true,
  legacySounds: false,
  hideScopeLines: false,
  hideBulletSplats: false,
  hideExplosionFire: false,
  hideYolk: false,
  hideSplats: false,
  hideShellBurst: false,
  noBulletProjectiles: false,
  noParticles: false,
  showMs: false,
  hideFps: false
};

// Lunar-style Loading Splash + Required Attribution
(function initBootSplash() {
  if (typeof document === "undefined" || !document.documentElement) return;
  if (document.getElementById("solas-boot-splash")) return;

  const splash = document.createElement("div");
  splash.id = "solas-boot-splash";
  splash.style.cssText = [
    "position:fixed", "inset:0", "z-index:2147483647",
    "background:#0b0b0d", "color:#ededf0",
    "display:flex", "flex-direction:column", "align-items:center", "justify-content:center",
    "gap:14px", "padding:24px", "box-sizing:border-box",
    "font-family:'Inter',-apple-system,BlinkMacSystemFont,'Segoe UI',system-ui,sans-serif",
    "transition:opacity 0.28s ease", "opacity:1", "pointer-events:auto"
  ].join(";");

  const iconSrc = typeof __SOLAS_SUN_ICON__ === "string" && __SOLAS_SUN_ICON__ ? __SOLAS_SUN_ICON__ : "";
  splash.innerHTML = `
    ${iconSrc ? `<img src="${iconSrc}" width="58" height="58" alt="Solas" style="width:58px;height:58px;border-radius:12px;image-rendering:pixelated;border:1px solid rgba(255,152,31,0.38);box-shadow:0 12px 32px rgba(255,152,31,0.16);">` : ""}
    <div style="font-size:18px;font-weight:700;letter-spacing:0.26em;text-transform:uppercase;color:#f5f5f7;">SOLAS CLIENT</div>
    <div id="solas-splash-stage" style="font-size:12px;color:#9a9aa6;font-family:'JetBrains Mono',Consolas,monospace;">Optimizing GPU, AdBlock & Launcher Engine...</div>
    <div style="width:min(280px,72vw);height:4px;border-radius:999px;background:rgba(255,255,255,0.08);overflow:hidden;">
      <div id="solas-splash-bar" style="width:32%;height:100%;background:linear-gradient(90deg,#f59e0b,#fbbf24);transition:width 0.35s ease;"></div>
    </div>
    <div style="position:fixed;bottom:20px;left:16px;right:16px;text-align:center;font-size:11.5px;color:#9a9aa6;letter-spacing:0.01em;">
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
    if (st) st.textContent = "Launching Shell Shockers...";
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
    if (localStorage.getItem("solas-fps-monitor-hz-v3") !== "1") {
      localStorage.setItem("solas-fps-monitor-hz-v3", "1");
      if (cfg && cfg.mods && cfg.mods["uncap-fps"]) {
        cfg.mods["uncap-fps"].enabled = false;
        if (cfg.mods["uncap-fps"].values && Number(cfg.mods["uncap-fps"].values.defaultFpsCap) === 60) {
          cfg.mods["uncap-fps"].values.defaultFpsCap = 0;
        }
        localStorage.setItem("sh-mods-config-v1", JSON.stringify(cfg));
      }
    }
    if (!cfg || !cfg.mods) return;
    const m = cfg.mods;
    const S = window.__shPerfState;
    if (m["uncap-fps"]) {
      S.uncapFps = !!m["uncap-fps"].enabled;
      if (m["uncap-fps"].values) {
        S.defaultFpsCap = Math.max(0, Math.min(360, Number(m["uncap-fps"].values.defaultFpsCap) || 0));
        S.targetFps = Number(m["uncap-fps"].values.targetFps) || 0;
        S.menuFps = Number(m["uncap-fps"].values.menuFps) || 0;
      }
    }
    if (m["builtin-adblock"]) S.adblock = m["builtin-adblock"].enabled !== false;
    if (m["ram-optimizer"]) S.bgGpuSaver = m["ram-optimizer"].enabled !== false;
    if (m["disable-aa"]) S.disableAA = !!m["disable-aa"].enabled;
    if (m["gpu-high-perf"]) S.gpuHighPerf = m["gpu-high-perf"].enabled !== false;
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
  if (n >= 30 && n <= 1000) window.__shPerfState.monitorHz = n;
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

  let nextId = 1;
  const pending = new Map();
  let mc = null;
  let mcScheduled = false;
  let rafScheduled = false;
  let lastFrameAt = 0;
  let nextCappedFrameAt = 0;

  const COMMON_HZ = [60, 75, 90, 100, 120, 144, 165, 180, 200, 240, 280, 300, 360, 480, 540];
  let lastVsyncTick = 0;
  const vsyncDts = [];
  let driverVsyncBypassed = false;

  function recordVSyncTick(ts) {
    if (document.hidden || typeof ts !== "number" || ts <= 0) {
      lastVsyncTick = 0;
      return;
    }
    if (lastVsyncTick > 0) {
      const dt = ts - lastVsyncTick;
      if (dt < 1.5) return; // same frame batch
      if (dt <= 60) {
        vsyncDts.push(dt);
        if (vsyncDts.length > 24) vsyncDts.shift();
        if (vsyncDts.length >= 12) {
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
            S.detectedHz = snapped;
            driverVsyncBypassed = S.monitorHz >= 30 && rawHz > S.monitorHz * 1.15;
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

  if (typeof MessageChannel === "function") {
    mc = new MessageChannel();
    mc.port1.onmessage = function () {
      mcScheduled = false;
      runDueFrames();
    };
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

  function effectiveCap() {
    const S = window.__shPerfState;
    if (!S.uncapFps) return -1; // Capped automatically to monitor Hz
    const inMatch = !!document.pointerLockElement;
    if (!inMatch && S.menuFps > 0) return S.menuFps;
    return S.targetFps > 0 ? S.targetFps : 0; // 0 = unlimited
  }

  function scheduleCappedNativePump() {
    if (rafScheduled || !pending.size) return;
    rafScheduled = true;
    nativeRAF((rafNow) => {
      rafScheduled = false;
      if (!pending.size) return;
      if (window.__shPerfState.uncapFps) {
        nextCappedFrameAt = 0;
        scheduleUncappedPump();
        return;
      }
      const now = typeof rafNow === "number" && rafNow > 0 ? rafNow : performance.now();
      recordVSyncTick(now);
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

  function scheduleUncappedPump() {
    if (mcScheduled || !pending.size) return;
    mcScheduled = true;
    if (mc) {
      mc.port2.postMessage(null);
    } else {
      setTimeout(() => {
        mcScheduled = false;
        runDueFrames();
      }, 0);
    }
  }

  function runDueFrames() {
    if (!pending.size) return;
    const cap = effectiveCap();
    if (cap < 0) {
      scheduleCappedNativePump();
      return;
    }

    const now = performance.now();
    if (cap > 0) {
      const interval = 1000 / cap;
      const delta = now - lastFrameAt;
      if (delta < interval - 0.35) {
        const wait = Math.max(0, interval - delta - 0.5);
        if (wait >= 1.2) {
          setTimeout(scheduleUncappedPump, Math.max(1, Math.floor(wait)));
        } else {
          scheduleUncappedPump();
        }
        return;
      }
    }
    lastFrameAt = now;
    flushPending(now);
  }

  window.requestAnimationFrame = function (cb) {
    if (document.hidden && window.__shPerfState.bgGpuSaver !== false) {
      return setTimeout(() => {
        if (typeof cb === "function") cb(performance.now());
      }, 500);
    }
    if (effectiveCap() < 0 && activeCappedLimit() === 0) {
      return nativeRAF((ts) => {
        recordVSyncTick(ts);
        if (typeof cb === "function") cb(ts);
      });
    }
    const id = nextId++;
    pending.set(id, cb);
    if (effectiveCap() < 0) {
      scheduleCappedNativePump();
    } else {
      scheduleUncappedPump();
    }
    return id;
  };

  window.cancelAnimationFrame = function (id) {
    if (pending.has(id)) {
      pending.delete(id);
      return;
    }
    return nativeCAF(id);
  };
})();

// 3. Engine Detection & Poll Scheduler
window.__shRustGame = function (src) {
  if (typeof src === "string") return src.indexOf("rust/worker.js") >= 0 || src.indexOf("Rust engine") >= 0;
  if (window.__shEngine) return window.__shEngine === "rust";
  return !!window.extern && !(window.P && window.P.scene);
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
    window.__shEngine = window.__shRustGame(src) ? "rust" : (window.__shEngine || "babylon");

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
    const put = () => nativeAppend.call(parent, node);
    const fallback = () => {
      originals.delete(node);
      if (!node.hasAttribute("src")) {
        nodeText.set.call(node, "");
        node.setAttribute("src", url);
      }
      put();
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
    }
  };
})();

// Live state & kill event bus consumed by Lanrad Stats, Combo Meter, and Comic Popups
window.__shState = {
  players: [],
  myPlayerIdx: null,
  myName: "",
  mapName: "",
  serverUrl: "",
  liveFps: 0,
  lastFpsAt: 0,
  killListeners: new Set()
};

window.__shOnKillEvent = function (fn) {
  window.__shState.killListeners.add(fn);
  return () => window.__shState.killListeners.delete(fn);
};

window.__shKill = function (killer, victim, weaponName) {
  window.__shState.killListeners.forEach((fn) => {
    try { fn(killer, victim, weaponName); } catch (e) { window.__shErr("kill.listener", e); }
  });
};

// Fair-play shellshock.js patches
(function registerGamePatches() {
  const W = window.__shPatches;
  const R = (s) => window.__shRustGame(s);
  const once = (s, t) => { const a = s.indexOf(t); return a >= 0 && s.indexOf(t, a + t.length) < 0 ? a : -1; };
  const put = (s, at, t) => s.slice(0, at) + t + s.slice(at);
  const replaceAll = String.prototype.replaceAll;

  window.__shFormatFps = function (val) {
    const rawNum = parseFloat(val);
    if (rawNum > 0 && rawNum < 5000) {
      window.__shState.liveFps = rawNum;
      window.__shState.lastFpsAt = Date.now();
    }
    const S = window.__shPerfState;
    if (S.hideFps) return "";
    if (S.showMs) {
      if (rawNum > 0) return (1000 / rawNum).toFixed(1);
    }
    return val;
  };

  window.__shScopeMask = function () {
    return window.__shPerfState.hideScopeLines ? 0 : 536870912;
  };

  W.add("fps-display", (i) => {
    const k = once(i, 'this.text("FPS",');
    if (k >= 0) {
      const s = k + 16;
      let depth = 1, j = s;
      for (; j < i.length && depth && j - s < 300; j++) {
        if (i[j] === "(") depth++;
        else if (i[j] === ")") depth--;
      }
      if (!depth) return put(put(i, j - 1, ")"), s, "window.__shFormatFps(");
    }
    if (R(i)) return i;
    const r = /(document\.getElementById\("FPS"\)\.innerText=)(.*?)}/.exec(i);
    return r ? replaceAll.call(i, r[0], `${r[1]}window.__shFormatFps(${r[2]})}`) : i;
  });

  W.add("players", (i) => {
    const r = /([\w$]+)&&\(this\.slow=JSON\.parse\(\1\),this\.rosterDirty=!0[,)]/.exec(i);
    if (r && once(i, r[0]) >= 0) {
      return put(i, r.index + r[0].length - 1, ",window.__shRoster&&window.__shRoster(this)");
    }
    if (R(i)) return i;
    const k = i.indexOf("[this.playerIdx]");
    let j = k;
    for (; j > 0 && /[\w$]/.test(i[j - 1]);) j--;
    if (k < 1 || j === k) return i;
    const l = i.slice(j, k);
    return replaceAll.call(i, `${l}=[]`, `${l}=[],window.players=${l}`);
  });

  W.add("my-player-idx", (i) => {
    if (R(i)) return null;
    const s = /gameJoined_ received"\),(\w+)=\w+\.unPackInt8U\(\)/.exec(i) || /([A-Z]{2})=[A-Za-z$_]+\.unPackInt8U\(\)/.exec(i);
    return s ? replaceAll.call(i, s[0], `${s[0]},window.myPlayerIdx=${s[1]}`) : i;
  });

  W.add("trade-kills", (i) => {
    if (i.includes("__shRosterKill") || i.includes("__shKill")) return i;
    const o = /onKilled\(([\w$]+),([\w$]+)\)\{/.exec(i);
    if (o && once(i, o[0]) >= 0) {
      let out = put(i, o.index + o[0].length, `window.__shRosterKill&&window.__shRosterKill(this,${o[1]});`);
      const c = /countKill:([\w$]+)=>\{const ([\w$]+)=([\w$]+)\[\1\.dmgType\]\?\3\[\1\.dmgType\]\.name:"";/.exec(out);
      return c && once(out, c[0]) >= 0 ? put(out, c.index + c[0].length, `window.__shDmgTypes=${c[3]};`) : out;
    }
    if (R(i)) return i;
    const a = i.indexOf(".isDead()||(");
    if (a < 0 || i.indexOf(".isDead()||(", a + 1) >= 0) return i;
    let j = a;
    for (; j > 0 && /[\w$]/.test(i[j - 1]);) j--;
    const k = i.slice(j, a);
    if (!k || i[j - 1] === "." || !i.startsWith(k + ".scoreKill()", a + 12)) return i;
    const esc = (n) => n.replace(/\$/g, "\\$");
    const v = RegExp("[^\\w$]" + esc(k) + "&&([\\w$]+)&&[\\w$]+\\(" + esc(k) + ",\\1\\)").exec(i.slice(a, a + 4000));
    return v ? i.slice(0, j) + `(typeof window.__shKill=="function"&&window.__shKill(${k},${v[1]}),` + i.slice(j, a + 9) + ")" + i.slice(a + 9) : i;
  });

  W.add("scope-lines", (src) => {
    if (R(src)) return null;
    const a = /,this\.(..)\.position\.z=2/.exec(src);
    if (!a || !a[1]) return src;
    const r = a[1];
    return replaceAll.call(
      src,
      `this.${r}.applyFog=!1,this.${r}.layerMask=536870912,`,
      `this.${r}.applyFog=!1,this.${r}.layerMask=window.__shScopeMask(),this.${r}._shScopeMesh=1,`
    );
  });

  W.add("bullet-splats", (src) => {
    if (R(src)) return null;
    const mark = "/*sh-bullet-splats*/";
    if (src.includes(mark)) return src;
    const anchor = "if(this.hitsMap){";
    const at = src.indexOf(anchor);
    if (at < 0 || src.indexOf(anchor, at + anchor.length) >= 0) return src;
    const block = src.slice(at, at + 850);
    const matches = Array.from(block.matchAll(/;!function\([\w$,]+\)\{var ([\w$]+)=([\w$]+)\.getSprite\(0\);\1\.animLength=20\*Math\.random\(\)\+30,/g));
    if (matches.length !== 1 || !block.includes("this.remove()")) return src;
    const point = at + matches[0].index + 1;
    return src.slice(0, point) + mark + "!window.__shHideBulletSplats&&function" + src.slice(point + "!function".length);
  });

  W.add("menu-stutter", (i) => R(i) ? null : i.replace(
    /new\(window\[([\w$]+)\("0x0"\)\]\)\(\(?[\w$]+\)?=>\{[^{}]*\{[^{}]*>3e6[^{}]*\}\}\)\)\[\1\("0x5"\)\]\(document,\{childList:!0,subtree:!0\}\)/,
    "void 0"
  ));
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

  if (typeof window.Worker === "function" && !window.Worker.__shWrapped) {
    const NativeWorker = window.Worker;
    const WORKER_RX = /(?:^|\/)rust\/worker\.js(?:[?#]|$)/;
    const SsbWorker = function (url, opts) {
      const href = String(url || "");
      const isRust = WORKER_RX.test(href);
      if (isRust) window.__shEngine = "rust";
      const w = arguments.length > 1 ? new NativeWorker(url, opts) : new NativeWorker(url);
      if (!isRust) return w;

      try {
        const clients = new Map();
        const nativePost = w.postMessage.bind(w);
        const getClient = (id) => {
          let c = clients.get(id);
          if (!c) clients.set(id, (c = { slow: { roster: [] }, hud: null }));
          return c;
        };
        w.postMessage = function (msg) {
          try {
            if (Array.isArray(msg)) {
              if (msg[0] === "wsOpen" && typeof msg[2] === "string") window.__shState.serverUrl = msg[2];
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
          if (!Array.isArray(msg) || msg[0] !== "frame") return;
          try {
            const c = getClient(msg[1]);
            if (typeof msg[4] === "string" && msg[4]) c.hud = JSON.parse(msg[4]);
            if (typeof msg[5] === "string" && msg[5]) {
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

// 7. Babylon Scene Optimization, Render Scale, & Particle/Scope Sync
(function installSceneSync() {
  let hookedEngine = null;
  let origSetScaling = null;
  let lastScene = null;

  function getScene() {
    return window.P && window.P.scene ? window.P.scene : null;
  }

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
            #canvas { width: 100vw !important; height: 100vh !important; }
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
    const sc = getScene();
    const eng = sc && sc.getEngine ? sc.getEngine() : null;
    if (!eng || typeof eng.setHardwareScalingLevel !== "function") return;
    const scaleRatio = (Number(window.__shNativeDpr) || 1) / Math.max(0.45, computeEffectiveGameDpr());
    const extra = Math.max(0.5, Math.min(2.0, Number(window.__shPerfState.renderScale) || 1));
    const targetLevel = Math.max(0.5, Math.min(2.5, scaleRatio * extra));
    if (eng !== hookedEngine) {
      hookedEngine = eng;
      origSetScaling = eng.setHardwareScalingLevel;
      eng.setHardwareScalingLevel = function (lvl) {
        const sr = (Number(window.__shNativeDpr) || 1) / Math.max(0.45, computeEffectiveGameDpr());
        const ex = Math.max(0.5, Math.min(2.0, Number(window.__shPerfState.renderScale) || 1));
        return origSetScaling.call(this, (+lvl || 1) * sr * ex);
      };
    }
    origSetScaling.call(eng, targetLevel);
    if (typeof eng.resize === "function") {
      try { eng.resize(); } catch (_) {}
    }
  };

  let lastDpr = Number(window.devicePixelRatio) || 1;
  window.__shSyncCanvasResolution = function () {
    const curDpr = Number(window.devicePixelRatio) || 1;
    const sc = getScene();
    const eng = sc && sc.getEngine ? sc.getEngine() : null;
    if (eng && typeof eng.resize === "function") {
      try { eng.resize(); } catch (_) {}
    }
    if (curDpr !== lastDpr) {
      lastDpr = curDpr;
      window.__shApplyRenderScale();
    }
  };

  window.__shApplyParticles = function () {
    const S = window.__shPerfState;
    window.__shHideBulletSplats = !!(S.hideBulletSplats || S.noParticles);
    const sc = getScene();
    if (!sc) return;
    try { sc.particlesEnabled = !S.noParticles; } catch (_) {}
    try {
      const sm = sc.spriteManagers || [];
      for (let i = 0; i < sm.length; i++) {
        const mgr = sm[i];
        if (!mgr || !mgr.sprites) continue;
        if (!mgr._shOrigRender && typeof mgr.oldRender === "function") {
          mgr._shOrigRender = mgr.oldRender;
          const len = mgr.sprites.length;
          mgr._shKind = len === 300 && mgr.blendMode === 1 ? "fire" : len === 400 ? "shell" : len === 100 ? "yolk" : len === 20 ? "splat" : "other";
          mgr.oldRender = function () {
            if (!mgr._shSuppress) mgr._shOrigRender.apply(this, arguments);
          };
        }
        if (mgr._shOrigRender) {
          const k = mgr._shKind;
          mgr._shSuppress = S.noParticles || (k === "fire" && S.hideExplosionFire) || (k === "shell" && S.hideShellBurst) || (k === "yolk" && S.hideYolk) || (k === "splat" && S.hideSplats);
        }
      }
      const meshes = sc.meshes || [];
      for (let i = 0; i < meshes.length; i++) {
        const m = meshes[i];
        if (m && m._shScopeMesh) m.layerMask = window.__shScopeMask();
        if (m && m._sourceMesh !== undefined && m.name === "") {
          m.isVisible = !(S.noBulletProjectiles || S.noParticles);
        }
      }
    } catch (e) {
      window.__shErr("scene.particles", e);
    }
  };

  window.__shPoll(() => {
    const sc = getScene();
    if (!sc) return;
    if (sc !== lastScene) {
      lastScene = sc;
      sc.skipPointerMovePicking = true;
      sc.skipFrustumClipping = false;
      window.__shApplyRenderScale();
    }
    window.__shApplyParticles();
    if (window.__shPerfState.legacySounds) window.__shSetLegacySounds(true);
  }, 1500, { inMatch: true });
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
    engine: window.__shEngine || "auto",
    uncapFps: S.uncapFps,
    targetFps: S.targetFps,
    renderScale: S.renderScale,
    nativeClient: !!window.__SH_NATIVE_CLIENT__
  };
};
