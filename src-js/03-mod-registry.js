// 03-mod-registry.js — Unified Mod Registry, Keybind Engine, & Right-Shift Solo-Tap Guard

window.ShellHelperRegistry = (function () {
  const CONFIG_KEY = "sh-mods-config-v1";
  const SECTIONS = [
    { id: "combat", group: "GAMEPLAY", label: "Combat", desc: "Crosshairs, weapon reticles, scope & FOV" },
    { id: "world", group: "GAMEPLAY", label: "World", desc: "Atmosphere shaders, particles & legacy weapon SFX" },
    { id: "hud_stats", group: "GAMEPLAY", label: "HUD & Stats", desc: "Lanrad Stats v3.0, Discord sync, PNG reports & HUD" },
    { id: "automation", group: "GAMEPLAY", label: "Automation", desc: "Fair-play QoL: auto server pick, ?STATS, quick maps" },
    { id: "fun", group: "GAMEPLAY", label: "Fun", desc: "Item Popup Redeemer, rare sets & comic kill popups" },
    { id: "shell_helper", group: "STUDIO", label: "Shell Helper", desc: "Item Organizer, Loadout Saver, Account Switcher & Population Info" },
    { id: "friends", group: "SOCIAL", label: "Friends", desc: "Direct friend chat & messaging — credits to saad" },
    { id: "spotify", group: "STUDIO", label: "Spotify", desc: "Link Spotify playlists/tracks, in-game mini-player & media keys" },
    { id: "themes", group: "STUDIO", label: "Themes", desc: "Minimal presets, custom .css/.json themes & wallpapers" },
    { id: "userscripts", group: "STUDIO", label: "Userscripts", desc: "Built-in Tampermonkey core runtime & GM_* manager" },
    { id: "performance", group: "SYSTEM", label: "Performance", desc: "FPS uncap, GPU/WebGL, audio optimizer & Rust client" }
  ];

  const mods = [];
  const byId = new Map();
  let config = loadConfig();
  let recordingBindCallback = null;

  function loadConfig() {
    const raw = window.__shLSJson(CONFIG_KEY, null);
    if (raw && typeof raw === "object" && raw.mods) return raw;
    return { mods: {}, ui: { showHintPill: true, activeHud: true } };
  }

  function saveConfig() {
    window.__shLSWrite(CONFIG_KEY, JSON.stringify(config), "registry.save");
    document.dispatchEvent(new Event("sh:config-updated"));
  }

  function ensureModState(def) {
    if (!config.mods[def.id]) {
      config.mods[def.id] = {
        enabled: !!def.defaultEnabled,
        bind: def.defaultBind || "",
        values: {}
      };
    }
    const st = config.mods[def.id];
    if (!st.values || typeof st.values !== "object") st.values = {};
    if (Array.isArray(def.settings)) {
      for (const s of def.settings) {
        if (!Object.prototype.hasOwnProperty.call(st.values, s.key)) {
          st.values[s.key] = s.def;
        }
      }
    }
    return st;
  }

  function registerMod(def) {
    if (!def || !def.id || byId.has(def.id)) return byId.get(def && def.id);
    const st = ensureModState(def);
    const mod = Object.assign({}, def);
    Object.defineProperties(mod, {
      enabled: { get: () => !!(config.mods[def.id] && config.mods[def.id].enabled), enumerable: true },
      bind: { get: () => (config.mods[def.id] && config.mods[def.id].bind) || "", enumerable: true },
      values: { get: () => (config.mods[def.id] && config.mods[def.id].values) || {}, enumerable: true }
    });
    mods.push(mod);
    byId.set(def.id, mod);

    // Apply initial enabled state
    try {
      if (st.enabled && typeof def.onEnable === "function") def.onEnable(st.values, mod);
      if (typeof def.onInit === "function") def.onInit(st.values, mod);
    } catch (e) {
      window.__shErr("mod.init." + def.id, e);
    }
    document.dispatchEvent(new Event("sh:mods-changed"));
    return mod;
  }

  function setEnabled(id, next, silent) {
    const mod = byId.get(id);
    if (!mod) return false;
    const st = config.mods[id];
    const want = !!next;
    if (mod.kind === "action") {
      try { if (typeof mod.onEnable === "function") mod.onEnable(st.values, mod); } catch (e) { window.__shErr("mod.action." + id, e); }
      return true;
    }
    if (st.enabled === want) return want;
    st.enabled = want;
    saveConfig();
    try {
      if (want && typeof mod.onEnable === "function") mod.onEnable(st.values, mod);
      else if (!want && typeof mod.onDisable === "function") mod.onDisable(st.values, mod);
    } catch (e) {
      window.__shErr("mod.toggle." + id, e);
    }
    if (!silent && window.__shToast && !document.pointerLockElement) {
      window.__shToast(`${mod.name}: ${want ? "ON" : "OFF"}`, { type: want ? "ok" : "", ms: 1600 });
    }
    try { if (window.BAWK && window.BAWK.play) window.BAWK.play("ui_onchange"); } catch (_) {}
    document.dispatchEvent(new Event("sh:mods-changed"));
    return want;
  }

  function toggle(id, silent) {
    const mod = byId.get(id);
    if (!mod) return false;
    return setEnabled(id, !mod.enabled, silent);
  }

  function setValue(id, key, value) {
    const mod = byId.get(id);
    if (!mod) return;
    const st = config.mods[id];
    st.values[key] = value;
    saveConfig();
    try {
      if (typeof mod.onSettingChange === "function") mod.onSettingChange(key, value, st.values, mod);
    } catch (e) {
      window.__shErr("mod.set." + id + "." + key, e);
    }
    document.dispatchEvent(new Event("sh:mod-value-changed"));
  }

  function getValue(id, key, fallback) {
    const st = config.mods[id];
    if (st && st.values && Object.prototype.hasOwnProperty.call(st.values, key)) return st.values[key];
    return fallback;
  }

  function setBind(id, code) {
    const mod = byId.get(id);
    if (!mod) return false;
    config.mods[id].bind = String(code || "");
    saveConfig();
    document.dispatchEvent(new Event("sh:mods-changed"));
    return true;
  }

  function formatKeyCode(code) {
    if (!code) return "Unbound";
    return String(code)
      .replace(/^Key/, "")
      .replace(/^Digit/, "")
      .replace("BracketRight", "]")
      .replace("BracketLeft", "[")
      .replace("Backslash", "\\")
      .replace("Semicolon", ";")
      .replace("Quote", "'")
      .replace("Comma", ",")
      .replace("Period", ".")
      .replace("Slash", "/")
      .replace("ShiftRight", "R-Shift")
      .replace("ShiftLeft", "L-Shift")
      .replace("ControlLeft", "L-Ctrl")
      .replace("ControlRight", "R-Ctrl");
  }

  function isEditable(el) {
    if (!el) return false;
    const tag = el.tagName;
    if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return true;
    return !!el.isContentEditable;
  }

  // Global Keyboard Engine:
  // 1) Right Shift directly toggles the GUI on keydown (works anywhere, even if home inputs are focused)
  // 2) Bound hotkeys toggle mods or userscripts cleanly
  document.addEventListener("keydown", (e) => {
    if (recordingBindCallback) {
      e.preventDefault();
      e.stopPropagation();
      if (e.code === "Escape" || e.code === "Backspace") {
        recordingBindCallback("");
      } else if (e.code && e.code !== "ShiftRight") {
        recordingBindCallback(e.code);
      }
      recordingBindCallback = null;
      return;
    }

    if (e.code === "ShiftRight" || (e.key === "Shift" && e.location === 2)) {
      if (!e.repeat) {
        e.preventDefault();
        e.stopPropagation();
        if (typeof window.__shToggleGui === "function") window.__shToggleGui();
      }
      return;
    }

    if (e.repeat || e.ctrlKey || e.metaKey || e.altKey) return;
    if (isEditable(e.target) || isEditable(document.activeElement)) return;
    const code = e.code;
    if (!code) return;

    // Match registered mods
    for (const mod of mods) {
      if (mod.bind === code) {
        e.preventDefault();
        toggle(mod.id);
        return;
      }
    }

    // Match installed userscripts with a keybind
    if (window.ShellHelperGM) {
      const scripts = window.ShellHelperGM.list();
      for (const s of scripts) {
        if (s.bind === code) {
          e.preventDefault();
          window.ShellHelperGM.setEnabled(s.id, !s.enabled);
          if (window.__shToast) window.__shToast(`${s.meta.name}: ${!s.enabled ? "ON" : "OFF"}`);
          return;
        }
      }
    }
  }, true);

  // Active Mods HUD ArrayList (top-left subtle live pill)
  let hudEl = null;
  function renderActiveHud() {
    if (!document.body) return;
    const show = !!(config.ui && config.ui.activeHud);
    if (!show) {
      if (hudEl) hudEl.style.display = "none";
      return;
    }
    if (!hudEl || !hudEl.isConnected) {
      hudEl = document.createElement("div");
      hudEl.id = "sh-active-arraylist";
      hudEl.style.cssText = "position:fixed;top:10px;left:10px;z-index:2147483000;display:flex;flex-direction:column;gap:3px;pointer-events:none;font-family:'Inter',-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;";
      document.body.appendChild(hudEl);
    }
    const active = mods.filter((m) => m.enabled && m.kind !== "action" && m.showInArray !== false);
    hudEl.style.display = document.pointerLockElement && active.length ? "flex" : "none";
    if (hudEl.style.display === "none") return;
    hudEl.innerHTML = active.slice(0, 10).map((m) =>
      `<div style="background:var(--solas-bg,rgba(11,11,13,0.78));border-left:2px solid var(--solas-accent,#ededf0);color:var(--solas-text,#ededf0);padding:2px 8px;border-radius:0 4px 4px 0;font-size:11px;font-weight:600;letter-spacing:.2px;backdrop-filter:blur(8px);width:fit-content;">${m.name}</div>`
    ).join("");
  }

  document.addEventListener("pointerlockchange", renderActiveHud);
  document.addEventListener("sh:mods-changed", renderActiveHud);
  document.addEventListener("DOMContentLoaded", renderActiveHud, { once: true });

  return {
    SECTIONS,
    registerMod,
    getMods: () => mods.slice(),
    getBySection: (secId) => mods.filter((m) => m.section === secId),
    getMod: (id) => byId.get(id),
    setEnabled,
    toggle,
    setValue,
    getValue,
    setBind,
    formatKeyCode,
    startBindCapture: (cb) => { recordingBindCallback = cb; },
    cancelBindCapture: () => { recordingBindCallback = null; },
    getUiConfig: () => config.ui || { showHintPill: true, activeHud: true },
    setUiConfig: (k, v) => { config.ui = config.ui || {}; config.ui[k] = v; saveConfig(); renderActiveHud(); },
    exportJson: () => JSON.stringify(config, null, 2),
    importJson: (txt) => {
      const parsed = JSON.parse(txt);
      if (!parsed || !parsed.mods) throw new Error("Invalid Solas Client profile JSON");
      config = parsed;
      saveConfig();
      mods.forEach((m) => {
        const st = ensureModState(m);
        if (m.kind !== "action") {
          try {
            if (st.enabled && m.onEnable) m.onEnable(st.values, m);
            else if (!st.enabled && m.onDisable) m.onDisable(st.values, m);
          } catch (_) {}
        }
      });
      document.dispatchEvent(new Event("sh:mods-changed"));
    },
    resetAll: () => {
      config = { mods: {}, ui: { showHintPill: true, activeHud: true } };
      mods.forEach((m) => {
        const st = ensureModState(m);
        if (m.kind !== "action") {
          try {
            if (st.enabled && m.onEnable) m.onEnable(st.values, m);
            else if (!st.enabled && m.onDisable) m.onDisable(st.values, m);
          } catch (_) {}
        }
      });
      saveConfig();
      document.dispatchEvent(new Event("sh:mods-changed"));
    }
  };
})();
