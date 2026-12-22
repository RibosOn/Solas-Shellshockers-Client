// 05-mods-world.js — World & Visuals (Skin Visualizer, Atmosphere Shaders, Particles, Legacy SFX)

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
  // 1. Skin Visualizer (Visual Only)
  // ---------------------------------------------------------------------------
  function refreshInventoryGrid() {
    try {
      const es = window.vueApp && window.vueApp.$refs && window.vueApp.$refs.equipScreen;
      if (es && es.equip && typeof es.populateItemGridWithType === "function") {
        es.populateItemGridWithType(es.equip.selectedItemType);
      }
    } catch (_) {}
  }

  R.registerMod({
    id: "skin-visualizer",
    section: "world",
    name: "Skin Visualizer",
    description: "Unlock and preview all skins visually in-game (visual only).",
    defaultEnabled: false,
    defaultBind: "",
    onEnable() {
      window.__shSkinVisualizer = true;
      refreshInventoryGrid();
    },
    onDisable() {
      window.__shSkinVisualizer = false;
      refreshInventoryGrid();
    }
  });

  // ---------------------------------------------------------------------------
  // 2. World Shader & Atmosphere Themes (GPU CSS Canvas Filter + Optional CRT)
  // ---------------------------------------------------------------------------
  function applyAtmosphere() {
    const mod = R.getMod("world-atmosphere");
    const crtEl = document.getElementById("sh-crt-overlay");
    if (!mod || !mod.enabled) {
      setStyleTag("sh-atmosphere-css", "");
      if (crtEl) crtEl.remove();
      return;
    }
    const theme = (mod.values && mod.values.theme) || "crisp";
    const strength = Number(mod.values && mod.values.intensity) || 1;
    let filter = "none";
    let showCrt = false;

    if (theme === "crisp") {
      filter = `contrast(${(1 + 0.14 * strength).toFixed(2)}) saturate(${(1 + 0.18 * strength).toFixed(2)})`;
    } else if (theme === "synthwave") {
      filter = `contrast(${(1 + 0.18 * strength).toFixed(2)}) saturate(${(1 + 0.55 * strength).toFixed(2)}) hue-rotate(-14deg)`;
    } else if (theme === "comic") {
      filter = `contrast(${(1 + 0.32 * strength).toFixed(2)}) saturate(${(1 + 0.45 * strength).toFixed(2)}) brightness(1.05)`;
    } else if (theme === "crt") {
      filter = `contrast(1.18) saturate(1.22)`;
      showCrt = true;
    } else if (theme === "cyberpunk") {
      filter = `contrast(1.16) saturate(1.45) hue-rotate(18deg) brightness(0.96)`;
    }

    setStyleTag("sh-atmosphere-css", `
      #rustCanvas, #canvas, #game_screen canvas {
        filter: ${filter} !important;
      }
    `);

    if (showCrt && document.body) {
      if (!crtEl) {
        const ov = document.createElement("div");
        ov.id = "sh-crt-overlay";
        ov.style.cssText = "position:fixed;inset:0;pointer-events:none;z-index:2147482900;background:repeating-linear-gradient(0deg,rgba(0,0,0,0.16) 0px,rgba(0,0,0,0.16) 1px,transparent 1px,transparent 3px);mix-blend-mode:multiply;";
        document.body.appendChild(ov);
      }
    } else if (crtEl) {
      crtEl.remove();
    }
  }

  R.registerMod({
    id: "world-atmosphere",
    section: "world",
    name: "World Atmosphere & Shaders",
    description: "Real-time GPU color grading, Synthwave, Comic Pop & Retro CRT.",
    defaultEnabled: false,
    defaultBind: "",
    settings: [
      {
        key: "theme",
        label: "Preset",
        type: "select",
        options: [
          { v: "crisp", l: "Competitive Crisp" },
          { v: "synthwave", l: "Synthwave Outrun" },
          { v: "comic", l: "Comic Cel-Pop" },
          { v: "crt", l: "Retro CRT Scanlines" },
          { v: "cyberpunk", l: "Midnight Cyberpunk" }
        ],
        def: "crisp"
      },
      { key: "intensity", label: "Intensity", type: "range", min: 0.4, max: 1.6, step: 0.1, def: 1.0 }
    ],
    onEnable: applyAtmosphere,
    onDisable: applyAtmosphere,
    onSettingChange: applyAtmosphere
  });

  // ---------------------------------------------------------------------------
  // 3. Particle & Visual Effect Toggles
  // ---------------------------------------------------------------------------
  function registerEffectToggle(id, name, desc, prop, defaultEnabled) {
    R.registerMod({
      id,
      section: "world",
      name,
      description: desc,
      defaultEnabled: !!defaultEnabled,
      defaultBind: "",
      onEnable() {
        window.__shPerfState[prop] = true;
        window.__shApplyParticles && window.__shApplyParticles();
      },
      onDisable() {
        window.__shPerfState[prop] = false;
        window.__shApplyParticles && window.__shApplyParticles();
      }
    });
  }

  registerEffectToggle("hide-bullet-splats", "Hide Bullet Splats", "Stops map hit decal/spark sprites on walls.", "hideBulletSplats", false);
  registerEffectToggle("hide-explosion-fire", "Hide Explosion Fire", "Removes grenade/RPEGG fire sprite bursts for clearer vision.", "hideExplosionFire", false);
  registerEffectToggle("hide-yolk-burst", "Hide Yolk Burst", "Hides yolk splash particles on egg hits & kills.", "hideYolk", false);
  registerEffectToggle("hide-damage-splats", "Hide Damage Splats", "Hides damage hit particle splats.", "hideSplats", false);
  registerEffectToggle("hide-shell-burst", "Hide Shell Burst", "Hides flying broken shell fragments on egg shatter.", "hideShellBurst", false);
  registerEffectToggle("hide-bullets", "Hide Bullet Projectiles", "Hides 3D tracer meshes for cleaner long-range sightlines (takes effect on match join).", "noBulletProjectiles", false);
  registerEffectToggle("disable-particles", "Disable All Particles", "Turns off scene particle emitters for maximum FPS.", "noParticles", false);

  // ---------------------------------------------------------------------------
  // 4. Legacy Weapon & Foley Sounds
  // ---------------------------------------------------------------------------
  R.registerMod({
    id: "legacy-sounds",
    section: "world",
    name: "Legacy Weapon Sounds",
    description: "Replaces modern weapon & reload audio with classic Shell Shockers SFX.",
    defaultEnabled: false,
    defaultBind: "",
    onEnable() {
      window.__shPerfState.legacySounds = true;
      window.__shSetLegacySounds && window.__shSetLegacySounds(true);
    },
    onDisable() {
      window.__shPerfState.legacySounds = false;
      window.__shSetLegacySounds && window.__shSetLegacySounds(false);
    }
  });
})();
