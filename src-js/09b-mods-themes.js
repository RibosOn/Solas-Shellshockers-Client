// 09b-mods-themes.js — Solas Theme Engine, Minimalist Presets & Multi-Format Theme Uploader

window.SolasThemes = (function () {
  const STATE_KEY = "solas-theme-state-v1";
  const CSS_KEY = "solas-uploaded-themes-v1";
  const WP_KEY = "solas-theme-wallpaper-v1";

  const PRESETS = {
    obsidian: {
      name: "Obsidian",
      vars: {
        bg: "#0b0b0d",
        sidebar: "#0e0e11",
        surface: "#141418",
        surfaceHover: "#1a1a20",
        surfaceOn: "#18181d",
        border: "rgba(255, 255, 255, 0.08)",
        borderHi: "rgba(255, 255, 255, 0.16)",
        text: "#ededf0",
        muted: "#9a9aa6",
        dim: "#5e5e69",
        accent: "#ededf0",
        accentInk: "#09090b",
        accentSoft: "rgba(237, 237, 240, 0.09)",
        radius: "10px",
        blur: "18px"
      }
    },
    graphite_ice: {
      name: "Graphite Ice",
      vars: {
        bg: "#0a0d12",
        sidebar: "#0c1016",
        surface: "#121720",
        surfaceHover: "#181f2b",
        surfaceOn: "#141d29",
        border: "rgba(148, 163, 184, 0.12)",
        borderHi: "rgba(125, 211, 252, 0.34)",
        text: "#e6edf7",
        muted: "#8ea0b8",
        dim: "#546378",
        accent: "#7dd3fc",
        accentInk: "#07131d",
        accentSoft: "rgba(125, 211, 252, 0.11)",
        radius: "10px",
        blur: "20px"
      }
    },
    vanta_rose: {
      name: "Vanta Rose",
      vars: {
        bg: "#0d090c",
        sidebar: "#100b0f",
        surface: "#171116",
        surfaceHover: "#1f171e",
        surfaceOn: "#1c131a",
        border: "rgba(244, 114, 182, 0.12)",
        borderHi: "rgba(244, 114, 182, 0.32)",
        text: "#f5edf2",
        muted: "#a9929f",
        dim: "#685360",
        accent: "#f472b6",
        accentInk: "#1a0711",
        accentSoft: "rgba(244, 114, 182, 0.11)",
        radius: "10px",
        blur: "20px"
      }
    },
    matcha: {
      name: "Emerald Sage",
      vars: {
        bg: "#090d0b",
        sidebar: "#0b100d",
        surface: "#111815",
        surfaceHover: "#17211c",
        surfaceOn: "#131e19",
        border: "rgba(110, 231, 183, 0.11)",
        borderHi: "rgba(110, 231, 183, 0.30)",
        text: "#e8f1ec",
        muted: "#8ea69a",
        dim: "#51665b",
        accent: "#6ee7b7",
        accentInk: "#061710",
        accentSoft: "rgba(110, 231, 183, 0.10)",
        radius: "10px",
        blur: "18px"
      }
    },
    amber_carbon: {
      name: "Amber Carbon",
      vars: {
        bg: "#0d0b08",
        sidebar: "#100e0a",
        surface: "#17140f",
        surfaceHover: "#201c15",
        surfaceOn: "#1b1710",
        border: "rgba(245, 158, 11, 0.12)",
        borderHi: "rgba(245, 158, 11, 0.34)",
        text: "#f4efe6",
        muted: "#a69c8b",
        dim: "#686053",
        accent: "#f59e0b",
        accentInk: "#171104",
        accentSoft: "rgba(245, 158, 11, 0.11)",
        radius: "10px",
        blur: "18px"
      }
    },
    frosted_glass: {
      name: "Frosted Glass",
      vars: {
        bg: "rgba(12, 12, 16, 0.62)",
        sidebar: "rgba(10, 10, 14, 0.45)",
        surface: "rgba(255, 255, 255, 0.045)",
        surfaceHover: "rgba(255, 255, 255, 0.08)",
        surfaceOn: "rgba(255, 255, 255, 0.075)",
        border: "rgba(255, 255, 255, 0.12)",
        borderHi: "rgba(255, 255, 255, 0.24)",
        text: "#f8fafc",
        muted: "#b8c0cc",
        dim: "#768090",
        accent: "#ffffff",
        accentInk: "#09090b",
        accentSoft: "rgba(255, 255, 255, 0.12)",
        radius: "12px",
        blur: "28px"
      }
    }
  };

  function defaultState() {
    return {
      preset: "obsidian",
      customVars: {},
      wallpaperOpacity: 0.35,
      homeWallpaper: false
    };
  }

  let state = Object.assign(defaultState(), window.__shLSJson(STATE_KEY, {}) || {});
  let uploadedThemes = window.__shLSJson(CSS_KEY, []);
  if (!Array.isArray(uploadedThemes)) uploadedThemes = [];
  let wallpaperDataUrl = window.__shLSRead(WP_KEY, "") || "";

  // Optional IndexedDB mirror for multi-megabyte wallpapers / CSS themes
  function idbOpen() {
    return new Promise((resolve) => {
      if (typeof indexedDB === "undefined") return resolve(null);
      try {
        const req = indexedDB.open("SolasThemesDB", 1);
        req.onupgradeneeded = () => {
          if (!req.result.objectStoreNames.contains("kv")) req.result.createObjectStore("kv");
        };
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => resolve(null);
      } catch (_) {
        resolve(null);
      }
    });
  }

  async function idbSet(key, val) {
    const db = await idbOpen();
    if (!db) return;
    try {
      const tx = db.transaction("kv", "readwrite");
      tx.objectStore("kv").put(val, key);
    } catch (_) {}
  }

  async function idbGet(key) {
    const db = await idbOpen();
    if (!db) return null;
    return new Promise((resolve) => {
      try {
        const tx = db.transaction("kv", "readonly");
        const req = tx.objectStore("kv").get(key);
        req.onsuccess = () => resolve(req.result ?? null);
        req.onerror = () => resolve(null);
      } catch (_) {
        resolve(null);
      }
    });
  }

  function saveState() {
    window.__shLSWrite(STATE_KEY, JSON.stringify(state), "solas.theme.state");
  }

  function saveUploadedThemes() {
    window.__shLSWrite(CSS_KEY, JSON.stringify(uploadedThemes), "solas.theme.css");
    idbSet(CSS_KEY, uploadedThemes);
  }

  function saveWallpaper(dataUrl) {
    wallpaperDataUrl = String(dataUrl || "");
    if (!wallpaperDataUrl) {
      try { localStorage.removeItem(WP_KEY); } catch (_) {}
    } else if (wallpaperDataUrl.length < 2500000) {
      window.__shLSWrite(WP_KEY, wallpaperDataUrl, "solas.theme.wp");
    }
    idbSet(WP_KEY, wallpaperDataUrl);
  }

  function effectiveVars() {
    const base = (PRESETS[state.preset] || PRESETS.obsidian).vars;
    return Object.assign({}, base, state.customVars || {});
  }

  function applyThemeVars() {
    const root = document.documentElement;
    if (!root || !root.style) return;
    const v = effectiveVars();
    const map = {
      "--solas-bg": v.bg,
      "--solas-sidebar": v.sidebar,
      "--solas-surface": v.surface,
      "--solas-surface-hover": v.surfaceHover,
      "--solas-surface-on": v.surfaceOn,
      "--solas-border": v.border,
      "--solas-border-hi": v.borderHi,
      "--solas-text": v.text,
      "--solas-muted": v.muted,
      "--solas-dim": v.dim,
      "--solas-accent": v.accent,
      "--solas-accent-ink": v.accentInk,
      "--solas-accent-soft": v.accentSoft,
      "--solas-radius": v.radius,
      "--solas-blur": v.blur
    };
    Object.keys(map).forEach((prop) => {
      if (typeof root.style.setProperty === "function") root.style.setProperty(prop, map[prop]);
    });
    syncWallpaperDom();
    document.dispatchEvent(new Event("solas:theme-changed"));
  }

  function syncWallpaperDom() {
    const wpEl = document.getElementById("solas-shell-wallpaper");
    if (wpEl) {
      if (wallpaperDataUrl) {
        wpEl.style.backgroundImage = `url("${wallpaperDataUrl}")`;
        wpEl.style.opacity = String(Math.max(0, Math.min(1, Number(state.wallpaperOpacity) ?? 0.35)));
        wpEl.style.display = "block";
      } else {
        wpEl.style.backgroundImage = "none";
        wpEl.style.display = "none";
      }
    }

    const head = document.head || document.documentElement;
    if (!head) return;
    let homeStyle = document.getElementById("solas-home-wallpaper-css");
    if (wallpaperDataUrl && state.homeWallpaper) {
      if (!homeStyle) {
        homeStyle = document.createElement("style");
        homeStyle.id = "solas-home-wallpaper-css";
        head.appendChild(homeStyle);
      }
      homeStyle.textContent = `
        #home_screen, #equip_screen, .main-menu-bg {
          background-image: linear-gradient(rgba(8,10,16,0.48), rgba(8,10,16,0.58)), url("${wallpaperDataUrl}") !important;
          background-size: cover !important;
          background-position: center !important;
        }
      `;
    } else if (homeStyle) {
      homeStyle.remove();
    }
  }

  function syncUploadedCssTags() {
    const head = document.head || document.documentElement;
    if (!head) return;
    const activeIds = new Set(uploadedThemes.filter((t) => t.enabled).map((t) => t.id));
    document.querySelectorAll("style[data-solas-uploaded-theme]").forEach((el) => {
      if (!activeIds.has(el.getAttribute("data-solas-uploaded-theme"))) el.remove();
    });
    uploadedThemes.forEach((t) => {
      if (!t.enabled) return;
      let el = document.querySelector(`style[data-solas-uploaded-theme="${t.id}"]`);
      if (!el) {
        el = document.createElement("style");
        el.setAttribute("data-solas-uploaded-theme", t.id);
        head.appendChild(el);
      }
      if (el.textContent !== t.css) el.textContent = t.css;
    });
  }

  function applyPreset(presetId) {
    if (!PRESETS[presetId]) return false;
    state.preset = presetId;
    state.customVars = {};
    saveState();
    applyThemeVars();
    return true;
  }

  function setCustomVar(varKey, value) {
    state.customVars = state.customVars || {};
    state.customVars[varKey] = value;
    if (varKey === "accent") {
      state.customVars.accentSoft = /^#([0-9a-f]{6})$/i.test(value)
        ? `rgba(${parseInt(value.slice(1, 3), 16)}, ${parseInt(value.slice(3, 5), 16)}, ${parseInt(value.slice(5, 7), 16)}, 0.12)`
        : "rgba(255,255,255,0.10)";
    }
    saveState();
    applyThemeVars();
  }

  function addCssTheme(name, cssText, enabled = true) {
    const cleanName = String(name || "Custom Theme").trim() || "Custom Theme";
    const id = "thm_" + Date.now().toString(36) + Math.random().toString(36).slice(2, 5);
    const entry = {
      id,
      name: cleanName,
      css: String(cssText || ""),
      enabled: !!enabled,
      createdAt: Date.now()
    };
    uploadedThemes.unshift(entry);
    saveUploadedThemes();
    syncUploadedCssTags();
    document.dispatchEvent(new Event("solas:theme-changed"));
    return entry;
  }

  function toggleCssTheme(id, enabled) {
    const t = uploadedThemes.find((x) => x.id === id);
    if (!t) return false;
    t.enabled = enabled === undefined ? !t.enabled : !!enabled;
    saveUploadedThemes();
    syncUploadedCssTags();
    document.dispatchEvent(new Event("solas:theme-changed"));
    return t.enabled;
  }

  function updateCssTheme(id, cssText) {
    const t = uploadedThemes.find((x) => x.id === id);
    if (!t) return false;
    t.css = String(cssText || "");
    saveUploadedThemes();
    syncUploadedCssTags();
    return true;
  }

  function removeCssTheme(id) {
    uploadedThemes = uploadedThemes.filter((x) => x.id !== id);
    saveUploadedThemes();
    syncUploadedCssTags();
    document.dispatchEvent(new Event("solas:theme-changed"));
  }

  function importJsonTheme(jsonText, fallbackName) {
    const pkg = typeof jsonText === "string" ? JSON.parse(jsonText) : jsonText;
    if (!pkg || typeof pkg !== "object") throw new Error("Invalid JSON theme");
    if (pkg.preset && PRESETS[pkg.preset]) state.preset = pkg.preset;
    if (pkg.vars && typeof pkg.vars === "object") {
      state.customVars = Object.assign({}, pkg.vars);
    }
    if (typeof pkg.wallpaperOpacity === "number") state.wallpaperOpacity = pkg.wallpaperOpacity;
    if (typeof pkg.homeWallpaper === "boolean") state.homeWallpaper = pkg.homeWallpaper;
    if (typeof pkg.wallpaperDataUrl === "string") saveWallpaper(pkg.wallpaperDataUrl);
    if (typeof pkg.gameCss === "string" && pkg.gameCss.trim()) {
      addCssTheme(pkg.name || fallbackName || "Imported Theme", pkg.gameCss, true);
    }
    saveState();
    applyThemeVars();
    return true;
  }

  function exportThemePackage() {
    const v = effectiveVars();
    const activeCss = uploadedThemes.filter((t) => t.enabled).map((t) => `/* ${t.name} */\n${t.css}`).join("\n\n");
    return JSON.stringify({
      name: `Solas ${(PRESETS[state.preset] || PRESETS.obsidian).name} Custom`,
      version: 1,
      preset: state.preset,
      vars: v,
      wallpaperOpacity: state.wallpaperOpacity,
      homeWallpaper: state.homeWallpaper,
      wallpaperDataUrl: wallpaperDataUrl || undefined,
      gameCss: activeCss || undefined
    }, null, 2);
  }

  function setWallpaper(dataUrl) {
    saveWallpaper(dataUrl);
    syncWallpaperDom();
    document.dispatchEvent(new Event("solas:theme-changed"));
  }

  function setWallpaperOpts(opts) {
    if (opts && typeof opts.opacity === "number") state.wallpaperOpacity = opts.opacity;
    if (opts && typeof opts.homeWallpaper === "boolean") state.homeWallpaper = opts.homeWallpaper;
    saveState();
    syncWallpaperDom();
  }

  // Apply immediately at boot + hydrate large IDB entries asynchronously
  applyThemeVars();
  syncUploadedCssTags();
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => {
      applyThemeVars();
      syncUploadedCssTags();
    }, { once: true });
  }
  Promise.all([idbGet(CSS_KEY), idbGet(WP_KEY)]).then(([idbCss, idbWp]) => {
    if (Array.isArray(idbCss) && idbCss.length > uploadedThemes.length) {
      uploadedThemes = idbCss;
      syncUploadedCssTags();
    }
    if (typeof idbWp === "string" && idbWp && !wallpaperDataUrl) {
      wallpaperDataUrl = idbWp;
      syncWallpaperDom();
    }
  });

  return {
    PRESETS,
    applyPreset,
    setCustomVar,
    addCssTheme,
    toggleCssTheme,
    updateCssTheme,
    removeCssTheme,
    importJsonTheme,
    exportThemePackage,
    setWallpaper,
    setWallpaperOpts,
    syncWallpaperDom,
    getState: () => ({
      preset: state.preset,
      vars: effectiveVars(),
      wallpaperOpacity: state.wallpaperOpacity,
      homeWallpaper: state.homeWallpaper,
      hasWallpaper: !!wallpaperDataUrl,
      uploadedThemes: uploadedThemes.slice()
    })
  };
})();
