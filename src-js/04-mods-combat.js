// 04-mods-combat.js — Combat Section (Crosshair Pro, Per-Weapon, Scope, FOV & Killstreak Combo)

(function () {
  const R = window.ShellHelperRegistry;

  function setStyleTag(id, css) {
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

  // ---------------------------------------------------------------------------
  // 1. Custom Crosshair Pro (Dynamic Arms + Dot / Plus / Static 4-Arm)
  // ---------------------------------------------------------------------------
  const CROSSHAIR_PRESETS = {
    "Default": { armColor: "#ffffff", armBorder: "#000000", armLength: 0.75, armWidth: 0.3, armOpacity: 1, armGap: 0, armScale: 1, dotShape: "dot", dotColor: "#ffffff", dotScale: 1, hideCrosshair: false, hideDot: false },
    "Crisp Cyan Dot": { armColor: "#00e5ff", armBorder: "#000000", armLength: 0.55, armWidth: 0.2, armOpacity: 0.9, armGap: 4, armScale: 0.85, dotShape: "dot", dotColor: "#00ffff", dotScale: 1.15, hideCrosshair: true, hideDot: false },
    "Competitive Plus": { armColor: "#00ff88", armBorder: "#000000", armLength: 0.65, armWidth: 0.22, armOpacity: 1, armGap: 2, armScale: 1, dotShape: "plus", dotColor: "#00ff88", dotPlusLen: 10, dotPlusWidth: 2, plusScale: 1, hideCrosshair: true, hideDot: false },
    "Static Box": { armColor: "#ffeb3b", armBorder: "#000000", armLength: 0.7, armWidth: 0.25, armOpacity: 1, armGap: 2, armScale: 1, dotShape: "still", staticColor: "#ffeb3b", staticBorder: "#000000", staticLength: 0.65, staticWidth: 0.22, staticGap: 4, stillScale: 1, hideCrosshair: true, hideDot: false },
    "Pro Yellow": { armColor: "#ffd000", armBorder: "#000000", armLength: 0.65, armWidth: 0.24, armOpacity: 1, armGap: 2, armScale: 0.95, dotShape: "dot", dotColor: "#ffd000", dotScale: 1, hideCrosshair: false, hideDot: false }
  };

  function getProfiles() {
    const p = window.__shLSJson("sh-ch-profiles", null);
    return p && typeof p === "object" ? p : Object.assign({}, CROSSHAIR_PRESETS);
  }
  function saveProfiles(p) {
    window.__shLSWrite("sh-ch-profiles", JSON.stringify(p), "ch.profiles");
  }

  let activeWeaponOverride = null;

  function getChConfig() {
    const mod = R.getMod("custom-crosshair");
    const base = (mod && mod.values) || {};
    return activeWeaponOverride ? Object.assign({}, base, activeWeaponOverride) : base;
  }

  function applyCrosshair() {
    const mod = R.getMod("custom-crosshair");
    if (!mod || !mod.enabled) {
      setStyleTag("sh-ch-arms", "");
      setStyleTag("sh-ch-dot", "");
      setStyleTag("sh-ch-static", "");
      setStyleTag("sh-ch-hide", "");
      const sc = document.getElementById("sh-ch-static-cont");
      if (sc) sc.remove();
      return;
    }

    const A = getChConfig();
    const scale = Number(A.armScale) || 1;
    const len = (Number(A.armLength) || 0.75) * scale;
    const wid = (Number(A.armWidth) || 0.3) * scale;
    const gap = Number(A.armGap) || 0;
    const border = A.armOutline ? `solid ${Math.min(0.05 * scale, 0.3 * wid).toFixed(4)}em ${A.armBorder || "#000"}` : "0px solid transparent";

    setStyleTag("sh-ch-hide", A.hideCrosshair ? "#crosshairContainer{display:none!important}" : "");

    setStyleTag("sh-ch-arms", `
      .crosshair {
        position: absolute !important;
        transform-origin: 50% calc(-1 * ${gap}px) !important;
        top: calc(50% + ${gap}px) !important;
        box-sizing: border-box !important;
        border: ${border} !important;
        height: ${len}em !important;
        opacity: ${A.armOpacity ?? 1} !important;
      }
      .crosshair.normal {
        left: calc(50% - ${wid / 2}em) !important;
        background: ${A.armColor || "#ffffff"} !important;
        width: ${wid}em !important;
      }
      .crosshair.powerful {
        left: calc(50% - ${wid / 2}em) !important;
        background: #ff3030 !important;
        width: ${wid}em !important;
      }
    `);

    const dotEl = document.getElementById("reticleDot");
    const locked = !!document.pointerLockElement;
    if (!locked) {
      setStyleTag("sh-ch-dot", "");
      const sc = document.getElementById("sh-ch-static-cont");
      if (sc) sc.style.display = "none";
    } else if (A.hideDot || A.dotShape === "still") {
      setStyleTag("sh-ch-dot", "#reticleDot { display: none !important; visibility: hidden !important; }");
      if (dotEl) dotEl.innerHTML = "";
    } else if (A.dotShape === "plus") {
      const pLen = Number(A.dotPlusLen) || 8;
      const pWid = Number(A.dotPlusWidth) || 2;
      setStyleTag("sh-ch-dot", `
        #reticleDot {
          display: block !important; visibility: visible !important;
          position: absolute !important; top: 50% !important; left: 50% !important;
          transform: translate(-50%, -50%) scale(${Number(A.plusScale) || 1}) !important;
          width: 0 !important; height: 0 !important; background: none !important; border: none !important;
          opacity: ${A.dotOpacity ?? 1} !important;
        }
        #reticleDot .sh-ch-bar { position: absolute !important; top: 50% !important; left: 50% !important; background: ${A.dotColor || "#ffffff"} !important; width: ${pWid}px !important; height: ${pLen}px !important; }
        #reticleDot .sh-ch-bar.h { transform: translate(-50%, -50%) rotate(90deg) !important; }
        #reticleDot .sh-ch-bar.v { transform: translate(-50%, -50%) !important; }
      `);
      if (dotEl && !dotEl.querySelector(".sh-ch-bar")) {
        dotEl.innerHTML = '<div class="sh-ch-bar h"></div><div class="sh-ch-bar v"></div>';
      }
    } else {
      const dSize = (Math.max(0.08, (Number(A.armWidth) || 0.3) - 0.1) + 0.1).toFixed(3);
      setStyleTag("sh-ch-dot", `
        #reticleDot {
          display: block !important; visibility: visible !important;
          position: absolute !important; top: 50% !important; left: 50% !important;
          transform: translate(-50%, -50%) scale(${Number(A.dotScale) || 1}) !important;
          background-color: ${A.dotColor || "#ffffff"} !important;
          border: solid 0.05em ${A.armBorder || "#000000"} !important;
          width: ${dSize}em !important; height: ${dSize}em !important;
          opacity: ${A.dotOpacity ?? 1} !important;
          border-radius: ${A.dotRound ? "100%" : "0"} !important;
        }
      `);
      if (dotEl) dotEl.innerHTML = "";
    }

    // Static 4-arm center overlay
    let sc = document.getElementById("sh-ch-static-cont");
    if (A.dotShape === "still" && !A.hideDot && locked) {
      if (!sc && document.body) {
        sc = document.createElement("div");
        sc.id = "sh-ch-static-cont";
        sc.innerHTML = '<div class="sh-sa"></div><div class="sh-sa"></div><div class="sh-sa"></div><div class="sh-sa"></div>';
        document.body.appendChild(sc);
      }
      if (sc) {
        sc.style.display = "";
        const k = Number(A.stillScale) || 1;
        const sl = Math.round((Number(A.staticLength) || 0.65) * 32 * k);
        const sw = Math.max(2, Math.round((Number(A.staticWidth) || 0.22) * 32 * k));
        const sg = Math.round((Number(A.staticGap) || 4) * k);
        setStyleTag("sh-ch-static", `
          #sh-ch-static-cont { position: fixed; top: 50%; left: 50%; width: 0; height: 0; pointer-events: none; z-index: 99998; }
          #sh-ch-static-cont .sh-sa { position: absolute; background: ${A.staticColor || "#ffeb3b"}; border: 1px solid ${A.staticBorder || "#000"}; opacity: ${A.armOpacity ?? 1}; box-sizing: border-box; }
          #sh-ch-static-cont .sh-sa:nth-child(1) { left: ${-sw / 2}px; top: ${sg}px; width: ${sw}px; height: ${sl}px; }
          #sh-ch-static-cont .sh-sa:nth-child(2) { left: ${-sw / 2}px; top: ${-sg - sl}px; width: ${sw}px; height: ${sl}px; }
          #sh-ch-static-cont .sh-sa:nth-child(3) { top: ${-sw / 2}px; left: ${sg}px; width: ${sl}px; height: ${sw}px; }
          #sh-ch-static-cont .sh-sa:nth-child(4) { top: ${-sw / 2}px; left: ${-sg - sl}px; width: ${sl}px; height: ${sw}px; }
        `);
      }
    } else if (sc) {
      sc.style.display = "none";
      setStyleTag("sh-ch-static", "");
    }

    const preview = document.getElementById("sh-ch-preview");
    if (preview) renderCrosshairPreview(preview);
  }

  function renderCrosshairPreview(box) {
    const A = getChConfig();
    const gap = Number(A.armGap) || 0;
    const len = (Number(A.armLength) || 0.75) * (Number(A.armScale) || 1) * 18;
    const wid = Math.max(2, (Number(A.armWidth) || 0.3) * (Number(A.armScale) || 1) * 18);
    const armHtml = A.hideCrosshair ? "" : [0, 90, 180, 270].map((deg) =>
      `<div style="position:absolute;left:${-wid / 2}px;top:${gap}px;width:${wid}px;height:${len}px;background:${A.armColor || "#fff"};border:${A.armOutline ? "1px solid " + (A.armBorder || "#000") : "none"};opacity:${A.armOpacity ?? 1};transform-origin:50% ${-gap}px;transform:rotate(${deg}deg);box-sizing:border-box;"></div>`
    ).join("");
    let centerHtml = "";
    if (!A.hideDot) {
      if (A.dotShape === "plus") {
        const pl = Number(A.dotPlusLen) || 8, pw = Number(A.dotPlusWidth) || 2;
        centerHtml = `<div style="position:absolute;left:${-pw / 2}px;top:${-pl / 2}px;width:${pw}px;height:${pl}px;background:${A.dotColor || "#fff"};"></div><div style="position:absolute;left:${-pl / 2}px;top:${-pw / 2}px;width:${pl}px;height:${pw}px;background:${A.dotColor || "#fff"};"></div>`;
      } else if (A.dotShape === "still") {
        const sl = (Number(A.staticLength) || 0.65) * 16, sw = Math.max(2, (Number(A.staticWidth) || 0.22) * 16), sg = Number(A.staticGap) || 4;
        centerHtml = [
          `left:${-sw / 2}px;top:${sg}px;width:${sw}px;height:${sl}px;`,
          `left:${-sw / 2}px;top:${-sg - sl}px;width:${sw}px;height:${sl}px;`,
          `top:${-sw / 2}px;left:${sg}px;width:${sl}px;height:${sw}px;`,
          `top:${-sw / 2}px;left:${-sg - sl}px;width:${sl}px;height:${sw}px;`
        ].map((st) => `<div style="position:absolute;${st}background:${A.staticColor || "#ffeb3b"};border:1px solid ${A.staticBorder || "#000"};"></div>`).join("");
      } else {
        const ds = Math.max(4, (Number(A.dotScale) || 1) * 6);
        centerHtml = `<div style="position:absolute;left:${-ds / 2}px;top:${-ds / 2}px;width:${ds}px;height:${ds}px;background:${A.dotColor || "#fff"};border:1px solid ${A.armBorder || "#000"};border-radius:${A.dotRound ? "50%" : "0"};"></div>`;
      }
    }
    box.innerHTML = `<div style="position:relative;width:0;height:0;">${armHtml}${centerHtml}</div>`;
  }

  document.addEventListener("pointerlockchange", applyCrosshair);

  R.registerMod({
    id: "custom-crosshair",
    section: "combat",
    name: "Custom Crosshair Pro",
    description: "Dynamic arms, dot/plus/static overlays, presets & live preview.",
    defaultEnabled: true,
    defaultBind: "",
    settings: [
      { key: "hideCrosshair", label: "Hide Dynamic Arms", type: "bool", def: false },
      { key: "armColor", label: "Arm Color", type: "color", def: "#ffffff" },
      { key: "armBorder", label: "Outline Color", type: "color", def: "#000000" },
      { key: "armOutline", label: "Arm Outline", type: "bool", def: true },
      { key: "armLength", label: "Arm Length", type: "range", min: 0.2, max: 2.0, step: 0.05, def: 0.75 },
      { key: "armWidth", label: "Arm Width", type: "range", min: 0.1, max: 1.0, step: 0.02, def: 0.3 },
      { key: "armGap", label: "Arm Gap (px)", type: "range", min: 0, max: 24, step: 1, def: 0 },
      { key: "armScale", label: "Arm Scale", type: "range", min: 0.4, max: 2.5, step: 0.05, def: 1 },
      { key: "armOpacity", label: "Arm Opacity", type: "range", min: 0.1, max: 1, step: 0.05, def: 1 },
      { key: "hideDot", label: "Hide Center Reticle", type: "bool", def: false },
      { key: "dotShape", label: "Center Shape", type: "select", options: [{ v: "dot", l: "Dot" }, { v: "plus", l: "Plus (+)" }, { v: "still", l: "Static 4-Arm" }], def: "dot" },
      { key: "dotColor", label: "Center Color", type: "color", def: "#ffffff" },
      { key: "dotRound", label: "Round Dot", type: "bool", def: true },
      { key: "dotScale", label: "Dot Scale", type: "range", min: 0.5, max: 3, step: 0.1, def: 1 },
      { key: "dotPlusLen", label: "Plus Length", type: "range", min: 4, max: 24, step: 1, def: 8 },
      { key: "dotPlusWidth", label: "Plus Thickness", type: "range", min: 1, max: 6, step: 1, def: 2 },
      { key: "staticColor", label: "Static Color", type: "color", def: "#ffeb3b" },
      { key: "staticGap", label: "Static Gap", type: "range", min: 0, max: 20, step: 1, def: 4 }
    ],
    onEnable: applyCrosshair,
    onDisable: applyCrosshair,
    onSettingChange: applyCrosshair,
    renderCustomPanel(container, mod) {
      const profiles = getProfiles();
      const wrap = document.createElement("div");
      wrap.className = "sh-subpanel";
      wrap.innerHTML = `
        <div style="display:flex;gap:10px;align-items:center;margin-bottom:8px;">
          <div id="sh-ch-preview" style="width:92px;height:74px;border-radius:8px;border:1px solid rgba(255,255,255,0.16);background:#1b2838;display:flex;align-items:center;justify-content:center;flex:none;"></div>
          <div style="flex:1;display:flex;flex-direction:column;gap:6px;">
            <div style="font-size:11px;font-weight:800;color:#9cb3cc;text-transform:uppercase;">Presets & Saved Profiles</div>
            <div style="display:flex;gap:6px;">
              <select id="sh-ch-prof-sel" class="sh-input" style="flex:1;"></select>
              <button type="button" class="sh-btn sh-btn-sm" id="sh-ch-load-btn">Load</button>
              <button type="button" class="sh-btn sh-btn-sm sh-btn-gold" id="sh-ch-save-btn">Save As</button>
            </div>
          </div>
        </div>
      `;
      container.appendChild(wrap);
      const sel = wrap.querySelector("#sh-ch-prof-sel");
      Object.keys(profiles).forEach((n) => {
        const opt = document.createElement("option");
        opt.value = n;
        opt.textContent = n;
        sel.appendChild(opt);
      });
      renderCrosshairPreview(wrap.querySelector("#sh-ch-preview"));
      wrap.querySelector("#sh-ch-load-btn").onclick = () => {
        const chosen = getProfiles()[sel.value];
        if (!chosen) return;
        Object.keys(chosen).forEach((k) => R.setValue(mod.id, k, chosen[k]));
        applyCrosshair();
        if (window.__shToast) window.__shToast(`Crosshair loaded: ${sel.value}`, { type: "ok" });
      };
      wrap.querySelector("#sh-ch-save-btn").onclick = () => {
        const name = prompt("Save current crosshair profile as:");
        if (!name || !name.trim()) return;
        const p = getProfiles();
        p[name.trim()] = Object.assign({}, mod.values);
        saveProfiles(p);
        if (window.__shToast) window.__shToast(`Saved crosshair "${name.trim()}"`, { type: "ok" });
      };
    }
  });

  // ---------------------------------------------------------------------------
  // 2. Per-Weapon Crosshair Switcher
  // ---------------------------------------------------------------------------
  const WEAPONS = ["EggK-47", "Dozen Gauge", "CSG-1", "RPEGG", "SMEGG", "M2DZ", "TriHard", "Cluck 9mm"];
  const GUN_CLASS_MAP = {
    EggK47: "EggK-47",
    DozenGauge: "Dozen Gauge",
    CSG1: "CSG-1",
    Cluck9mm: "Cluck 9mm",
    RPEGG: "RPEGG",
    SMG: "SMEGG",
    M24: "M2DZ",
    AUG: "TriHard"
  };
  let weaponPollStop = null;

  function detectActiveWeaponName() {
    const S = window.__shState;
    if (S) {
      if (S.gunClass && GUN_CLASS_MAP[S.gunClass]) return GUN_CLASS_MAP[S.gunClass];
      if (S.weaponName) return String(S.weaponName).trim();
    }
    const wEl = document.getElementById("weaponName");
    return wEl && document.pointerLockElement ? String(wEl.textContent || "").trim() : "";
  }

  function syncPerWeapon() {
    const pw = R.getMod("per-weapon-crosshair");
    const sg = R.getMod("shotgun-hide-dot");
    const wName = document.pointerLockElement ? detectActiveWeaponName() : "";

    if (pw && pw.enabled && wName) {
      const map = window.__shLSJson("sh-ch-weapon-map", {});
      const profName = map[wName];
      const prof = profName && getProfiles()[profName];
      activeWeaponOverride = prof || null;
    } else {
      activeWeaponOverride = null;
    }
    applyCrosshair();

    const hideSg = !!(sg && sg.enabled && ((window.__shState && window.__shState.gunClass === "DozenGauge") || /^\s*Dozen Gauge\s*$/i.test(wName)) && document.pointerLockElement);
    setStyleTag("sh-sg-hide-dot", hideSg ? "#reticleDot, #sh-ch-static-cont { display: none !important; visibility: hidden !important; }" : "");
  }

  if (window.__shOnWeaponChange) {
    window.__shOnWeaponChange(() => {
      const pw = R.getMod("per-weapon-crosshair");
      const sg = R.getMod("shotgun-hide-dot");
      if ((pw && pw.enabled) || (sg && sg.enabled)) syncPerWeapon();
    });
  }

  R.registerMod({
    id: "per-weapon-crosshair",
    section: "combat",
    name: "Per-Weapon Crosshair",
    description: "Automatically switches crosshair profiles based on equipped weapon.",
    defaultEnabled: false,
    defaultBind: "",
    onEnable() {
      if (!weaponPollStop) weaponPollStop = window.__shPoll(syncPerWeapon, 500, { inMatch: true });
      syncPerWeapon();
    },
    onDisable() {
      activeWeaponOverride = null;
      applyCrosshair();
    },
    renderCustomPanel(container) {
      const profiles = Object.keys(getProfiles());
      const map = window.__shLSJson("sh-ch-weapon-map", {});
      const grid = document.createElement("div");
      grid.className = "sh-subpanel";
      grid.style.cssText = "display:grid;grid-template-columns:1fr 1fr;gap:6px;";
      WEAPONS.forEach((w) => {
        const row = document.createElement("div");
        row.style.cssText = "display:flex;align-items:center;justify-content:space-between;gap:6px;font-size:12px;";
        row.innerHTML = `<span style="color:#d6e3f3;font-weight:700;">${w}</span>`;
        const sel = document.createElement("select");
        sel.className = "sh-input";
        sel.style.width = "125px";
        sel.innerHTML = `<option value="">(Global)</option>` + profiles.map((p) => `<option value="${p}">${p}</option>`).join("");
        sel.value = map[w] || "";
        sel.onchange = () => {
          const cur = window.__shLSJson("sh-ch-weapon-map", {});
          cur[w] = sel.value;
          window.__shLSWrite("sh-ch-weapon-map", JSON.stringify(cur), "ch.wmap");
          syncPerWeapon();
        };
        row.appendChild(sel);
        grid.appendChild(row);
      });
      container.appendChild(grid);
    }
  });

  // ---------------------------------------------------------------------------
  // 3. Hide Dot on Shotgun
  // ---------------------------------------------------------------------------
  R.registerMod({
    id: "shotgun-hide-dot",
    section: "combat",
    name: "Hide Dot on Shotgun",
    description: "Hides center reticle dot while wielding Dozen Gauge.",
    defaultEnabled: false,
    defaultBind: "",
    onEnable() {
      if (!weaponPollStop) weaponPollStop = window.__shPoll(syncPerWeapon, 500, { inMatch: true });
      syncPerWeapon();
    },
    onDisable: syncPerWeapon
  });

  // ---------------------------------------------------------------------------
  // 4. Hide Sniper Scope Lines
  // ---------------------------------------------------------------------------
  function applyScopeLinesCss() {
    const mod = R.getMod("hide-scope-lines");
    if (!mod || !mod.enabled) {
      window.__shPerfState.hideScopeLines = false;
      setStyleTag("sh-scope-css", "");
      return;
    }
    window.__shPerfState.hideScopeLines = true;
    const v = mod.values || {};
    const rules = [];
    if (v.hideCrosshairLines !== false) {
      rules.push('html.solas-scoped #crosshairContainer, html.solas-scoped .crosshair, body:has(#scopeBorder[style*="flex"]) #crosshairContainer, body:has(#scopeBorder[style*="flex"]) .crosshair { display: none !important; visibility: hidden !important; opacity: 0 !important; }');
    }
    if (v.hideRedDot !== false) {
      rules.push("#redDotReticle { display: none !important; visibility: hidden !important; }");
    }
    if (v.hideCenterDot === true) {
      rules.push('html.solas-scoped #reticleDot, body:has(#scopeBorder[style*="flex"]) #reticleDot { display: none !important; visibility: hidden !important; }');
    }
    setStyleTag("sh-scope-css", rules.join("\n"));
  }

  R.registerMod({
    id: "hide-scope-lines",
    section: "combat",
    name: "Hide Sniper Scope Lines",
    description: "Hides scope crosshair lines (and optional AUG red-dot / center dot) while scoped without removing the black outer scope circle.",
    defaultEnabled: false,
    defaultBind: "",
    settings: [
      { key: "hideCrosshairLines", label: "Hide Crosshair Lines While Scoped", type: "bool", def: true },
      { key: "hideRedDot", label: "Hide Tri-Hard (AUG) Red-Dot Reticle", type: "bool", def: true },
      { key: "hideCenterDot", label: "Hide Center Dot While Scoped", type: "bool", def: false }
    ],
    onEnable: applyScopeLinesCss,
    onDisable: applyScopeLinesCss,
    onSettingChange: applyScopeLinesCss
  });

  // ---------------------------------------------------------------------------
  // 5. FOV Controller & Legal Quick Zoom (60°–90°)
  // ---------------------------------------------------------------------------
  let savedBaseFov = null;

  function applyFov(deg) {
    const clamped = Math.max(60, Math.min(90, Math.round(Number(deg) || 72)));
    try {
      if (window.extern && typeof window.extern.previewFieldOfView === "function") {
        window.extern.previewFieldOfView(clamped);
      }
      const vd = window.vueApp && (window.vueApp.$data || window.vueApp);
      if (vd && vd.settingsUi && vd.settingsUi.settings) {
        vd.settingsUi.settings.fieldOfView = clamped;
      }
    } catch (_) {}
  }

  R.registerMod({
    id: "fov-controller",
    section: "combat",
    name: "Quick Zoom & FOV Lock",
    description: "Toggles legal zoom FOV (60°–90°) with a keybind and restores base FOV.",
    defaultEnabled: false,
    defaultBind: "KeyZ",
    settings: [
      { key: "zoomFov", label: "Zoom FOV (°)", type: "range", min: 60, max: 90, step: 1, def: 60 },
      { key: "baseFov", label: "Normal FOV (°)", type: "range", min: 60, max: 90, step: 1, def: 78 }
    ],
    onEnable(vals) {
      if (savedBaseFov === null) {
        const stored = Number(window.__shLSRead("fieldOfView", vals.baseFov || 78));
        savedBaseFov = Number.isFinite(stored) ? stored : 78;
      }
      applyFov(vals.zoomFov || 60);
    },
    onDisable(vals) {
      applyFov(vals.baseFov || savedBaseFov || 72);
      savedBaseFov = null;
    },
    onSettingChange(k, v, vals) {
      if (R.getMod("fov-controller").enabled && k === "zoomFov") applyFov(v);
      else if (!R.getMod("fov-controller").enabled && k === "baseFov") {
        window.__shLSWrite("fieldOfView", String(v), "fov.base");
        applyFov(v);
      }
    }
  });

  // ---------------------------------------------------------------------------
  // 6. Killstreak Style Rank & Hit Synth HUD
  // ---------------------------------------------------------------------------
  const RANKS = [
    { min: 1, code: "D", title: "CRACKED", color: "#94a3b8" },
    { min: 2, code: "C", title: "SCRAMBLED", color: "#38bdf8" },
    { min: 3, code: "B", title: "BOILING", color: "#34d399" },
    { min: 5, code: "A", title: "ATOMIC YOLK", color: "#fbbf24" },
    { min: 7, code: "S", title: "SHELL SHOCKED", color: "#fb923c" },
    { min: 10, code: "SS", title: "SUNNY SIDE GOD", color: "#f43f5e" },
    { min: 13, code: "SSS", title: "OMELETTE OVERLORD", color: "#e879f9" }
  ];
  let streak = 0;
  let lastKillAt = 0;
  let comboEl = null;
  let comboTimer = null;
  let audioCtx = null;

  function playKillChime(count) {
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      if (!audioCtx) audioCtx = new AC();
      if (audioCtx.state === "suspended") audioCtx.resume();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      const freq = Math.min(1320, 440 * Math.pow(1.09, Math.min(12, count)));
      osc.type = "triangle";
      osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(freq * 1.4, audioCtx.currentTime + 0.09);
      gain.gain.setValueAtTime(0.12, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.18);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + 0.19);
    } catch (_) {}
  }

  function renderCombo(rank) {
    if (!document.body) return;
    if (!comboEl || !comboEl.isConnected) {
      comboEl = document.createElement("div");
      comboEl.id = "sh-combo-hud";
      comboEl.style.cssText = "position:fixed;right:24px;top:36%;z-index:2147483002;pointer-events:none;text-align:right;font-family:'Sigmar One','Nunito',system-ui,sans-serif;transition:transform .14s ease,opacity .2s ease;";
      document.body.appendChild(comboEl);
    }
    if (!rank || streak <= 0) {
      comboEl.style.opacity = "0";
      return;
    }
    comboEl.style.opacity = "1";
    comboEl.style.transform = "scale(1.08)";
    setTimeout(() => { if (comboEl) comboEl.style.transform = "scale(1)"; }, 90);
    comboEl.innerHTML = `
      <div style="font-size:42px;line-height:1;color:${rank.color};text-shadow:0 3px 0 #0b111c,0 0 18px ${rank.color}88;">${rank.code}</div>
      <div style="font-family:'Nunito',sans-serif;font-size:12px;font-weight:900;letter-spacing:1.2px;color:#fff;text-shadow:0 2px 4px rgba(0,0,0,0.8);">${rank.title} • ${streak} STREAK</div>
    `;
  }

  window.__shOnKillEvent((killer, victim) => {
    const mod = R.getMod("killstreak-combo-hud");
    if (!mod || !mod.enabled) return;
    const myName = window.__shState.myName || "";
    const isMeKiller = killer && (killer.isMe || (myName && killer.name === myName));
    const isMeVictim = victim && (victim.isMe || (myName && victim.name === myName));
    if (isMeVictim) {
      streak = 0;
      renderCombo(null);
      return;
    }
    if (isMeKiller) {
      const now = Date.now();
      if (now - lastKillAt > 25000) streak = 0;
      streak++;
      lastKillAt = now;
      let rank = RANKS[0];
      for (const r of RANKS) if (streak >= r.min) rank = r;
      renderCombo(rank);
      if (mod.values.synthSound !== false) playKillChime(streak);
      clearTimeout(comboTimer);
      comboTimer = setTimeout(() => { streak = 0; renderCombo(null); }, 18000);
    }
  });

  R.registerMod({
    id: "killstreak-combo-hud",
    section: "combat",
    name: "Killstreak Rank & Hit Synth",
    description: "Arcade D→SSS rank meter & pitch-escalating Web Audio kill chime.",
    defaultEnabled: true,
    defaultBind: "",
    settings: [
      { key: "synthSound", label: "Kill Chime Audio", type: "bool", def: true }
    ],
    onDisable() {
      streak = 0;
      renderCombo(null);
    }
  });
})();
