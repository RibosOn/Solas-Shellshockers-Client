// 08-mods-fun.js — Fun & FX (Item Popup Redeemer + Rare Packs + Comic Kill Popups)

(function () {
  const R = window.ShellHelperRegistry;

  const PRESET_PACKS = [
    { name: "Albino Country Singer Set", ids: [3120, 3420, 3620, 3020, 3821, 4020, 4220, 4510, 16010, 15020] },
    { name: "Buck Rogers Set", ids: [3108, 3408, 3608, 3008, 3808, 4008, 4208, 4517, 16024, 15053] },
    { name: "Flame Set", ids: [3112, 3412, 3612, 3012, 3812, 4012, 4212, 4548, 15012] },
    { name: "Spore Weapons", ids: [3068, 3458, 3667, 4262] },
    { name: "2019 Classics", ids: [3006, 3406, 3606, 3806, 4206] },
    { name: "Rare Clan Hats", ids: [1435, 1358, 1486] }
  ];

  const RARE_STAMPS_AND_HATS = [
    [1435, "GanG Clan Hat"], [1358, "NPS Clan Hat"], [1486, "Shell Wiki Staff Hat"],
    [2073, "SL MVP Division A"], [2074, "SL MVP Division B"], [2101, "SL MVP Stamp 2020"],
    [2560, "SL MVP 2024+ Stamp"], [2075, "Crgi Stamp"], [2087, "DXG Stamp"],
    [2098, "DXG 2 Stamp"], [2102, "TXC Stamp"], [2142, "GOD Clan Stamp"],
    [2113, "Discord Mod Stamp"], [2177, "Aries Blue Stamp"], [2186, "Aries Red Stamp"],
    [2194, "SLNA #1"], [2195, "SLEU #1"], [2196, "SLOCE #1"],
    [2219, "Nacl Stamp"], [2220, "RBL Stamp"], [2251, "BLZ Stamp"],
    [2252, "NAVI Clan Stamp"], [2253, "NCR Stamp"], [2340, "You Won a 1v1 Stamp"],
    [2360, "CEO Stamp"], [2361, "Lev Stamp"], [2362, "Rtv Stamp"],
    [2363, "ST Stamp"], [2364, "NPS Stamp"], [2365, "ShellTournament #1"],
    [2504, "GanG Stamp"], [2542, "Shell Leaks Stamp"], [2609, "LCC Stamp"],
    [2644, "Tuff Stamp"], [2666, "PLG Stamp"], [2674, "TK Stamp"],
    [2675, "ML MVP Stamp"], [2676, "HANL Stamp"], [2447, "WrestleBros 1v1 Stamp"],
    [2006, "Pablo Stamp"], [2204, "Beak Stamp"]
  ];

  const RARE_NAME_MAP = new Map(RARE_STAMPS_AND_HATS);

  function getItemCdn() {
    try {
      const c = window.__shLSRead && window.__shLSRead("sh-asset-cdn", "https://x.yolkbot.xyz");
      return String(c || "https://x.yolkbot.xyz").replace(/\/+$/, "");
    } catch (_) {
      return "https://x.yolkbot.xyz";
    }
  }

  function isNativePopupVisible() {
    const el = document.getElementById("giveStuffPopup");
    if (!el) return false;
    try {
      const cs = window.getComputedStyle ? window.getComputedStyle(el) : null;
      if (cs && (cs.display === "none" || cs.visibility === "hidden" || Number(cs.opacity) === 0)) return false;
    } catch (_) {}
    if (el.style && (el.style.display === "none" || el.style.visibility === "hidden")) return false;
    return !!(el.offsetParent !== null || el.getBoundingClientRect().width > 0);
  }

  function ensureRedeemPopupStyles() {
    if (document.getElementById("sh-redeem-popup-css")) return;
    const parent = document.head || document.documentElement;
    if (!parent) return;
    const st = document.createElement("style");
    st.id = "sh-redeem-popup-css";
    st.textContent = `
      #sh-redeem-popup {
        position: fixed; inset: 0; z-index: 2147483644;
        display: flex; align-items: center; justify-content: center; padding: 18px;
        background: rgba(5, 8, 16, 0.78); backdrop-filter: blur(8px);
        font-family: "Nunito", "Inter", system-ui, sans-serif;
        animation: shRedeemFade .16s cubic-bezier(.16,1,.3,1);
      }
      @keyframes shRedeemFade { from { opacity: 0; } to { opacity: 1; } }
      @keyframes shRedeemPop { from { opacity: 0; transform: scale(.9) translateY(10px); } to { opacity: 1; transform: scale(1) translateY(0); } }
      #sh-redeem-popup .sh-rp-card {
        width: min(560px, 94vw); max-height: 86vh; display: flex; flex-direction: column;
        background: linear-gradient(180deg, #1b2842 0%, #101829 100%);
        border: 2px solid #ffb31a; border-radius: 14px;
        box-shadow: 0 24px 64px rgba(0,0,0,.7), 0 0 36px rgba(255,179,26,.22);
        color: #f8fafc; overflow: hidden; animation: shRedeemPop .22s cubic-bezier(.18,.89,.32,1.28);
      }
      #sh-redeem-popup .sh-rp-head {
        padding: 16px 20px 12px; text-align: center;
        border-bottom: 1px solid rgba(255,255,255,.1);
      }
      #sh-redeem-popup .sh-rp-title {
        font-size: 20px; font-weight: 900; letter-spacing: .06em; color: #ffcf33;
        text-shadow: 0 2px 10px rgba(255,179,26,.45);
      }
      #sh-redeem-popup .sh-rp-sub { font-size: 11.5px; color: #94a3b8; margin-top: 3px; }
      #sh-redeem-popup .sh-rp-grid {
        padding: 16px; display: grid; grid-template-columns: repeat(auto-fill, minmax(120px, 1fr));
        gap: 10px; overflow-y: auto; max-height: 55vh;
      }
      #sh-redeem-popup .sh-rp-item {
        background: rgba(10,16,28,.8); border: 1px solid rgba(255,179,26,.35);
        border-radius: 10px; padding: 10px 8px; display: flex; flex-direction: column;
        align-items: center; text-align: center; gap: 5px;
      }
      #sh-redeem-popup .sh-rp-img-wrap {
        width: 72px; height: 72px; display: flex; align-items: center; justify-content: center;
        border-radius: 8px; background: radial-gradient(circle, rgba(255,179,26,.18), transparent 72%);
      }
      #sh-redeem-popup .sh-rp-img { max-width: 68px; max-height: 68px; object-fit: contain; }
      #sh-redeem-popup .sh-rp-name { font-size: 12px; font-weight: 800; color: #fff; line-height: 1.25; }
      #sh-redeem-popup .sh-rp-meta { font-size: 10px; color: #93a9c4; }
      #sh-redeem-popup .sh-rp-foot {
        padding: 12px 18px 16px; display: flex; justify-content: center;
        border-top: 1px solid rgba(255,255,255,.08);
      }
      #sh-redeem-popup .sh-rp-ok {
        min-width: 128px; padding: 9px 22px; border: none; border-radius: 8px; cursor: pointer;
        font-size: 13px; font-weight: 900; letter-spacing: .04em;
        background: linear-gradient(180deg, #ffcf33, #f59e0b); color: #111827;
        box-shadow: 0 4px 0 #b45309;
      }
      #sh-redeem-popup .sh-rp-ok:hover { filter: brightness(1.06); }
    `;
    parent.appendChild(st);
  }

  function showFallbackRedeemPopup(items) {
    if (!document.body || !items.length) return;
    ensureRedeemPopupStyles();
    const prev = document.getElementById("sh-redeem-popup");
    if (prev) prev.remove();

    try {
      if (window.BAWK && typeof window.BAWK.play === "function") window.BAWK.play("ui_popupopen");
    } catch (_) {}

    const cdn = getItemCdn();
    const ov = document.createElement("div");
    ov.id = "sh-redeem-popup";

    const card = document.createElement("div");
    card.className = "sh-rp-card";
    const head = document.createElement("div");
    head.className = "sh-rp-head";
    head.innerHTML = `<div class="sh-rp-title">ITEMS REDEEMED!</div><div class="sh-rp-sub">${items.length} item${items.length > 1 ? "s" : ""} previewed (visual only)</div>`;

    const grid = document.createElement("div");
    grid.className = "sh-rp-grid";
    for (const it of items) {
      const tile = document.createElement("div");
      tile.className = "sh-rp-item";
      const imgWrap = document.createElement("div");
      imgWrap.className = "sh-rp-img-wrap";
      const img = document.createElement("img");
      img.className = "sh-rp-img";
      img.alt = it.name || ("Item #" + it.id);
      img.src = `${cdn}/items/${it.id}.png`;
      img.onerror = () => {
        imgWrap.innerHTML = `<span style="font-size:12px;font-weight:800;color:#ffcf33;">#${it.id}</span>`;
      };
      imgWrap.appendChild(img);

      const nm = document.createElement("div");
      nm.className = "sh-rp-name";
      nm.textContent = it.name || ("Item #" + it.id);

      const meta = document.createElement("div");
      meta.className = "sh-rp-meta";
      meta.textContent = `${it.item_type_name || "Item"} · #${it.id}`;

      tile.append(imgWrap, nm, meta);
      grid.appendChild(tile);
    }

    const foot = document.createElement("div");
    foot.className = "sh-rp-foot";
    const okBtn = document.createElement("button");
    okBtn.type = "button";
    okBtn.className = "sh-rp-ok";
    okBtn.textContent = "OK";
    foot.appendChild(okBtn);

    card.append(head, grid, foot);
    ov.appendChild(card);
    document.body.appendChild(ov);

    const close = () => {
      document.removeEventListener("keydown", onKey, true);
      if (ov.isConnected) ov.remove();
    };
    const onKey = (e) => {
      if (e.key === "Escape" || e.code === "Escape") {
        e.preventDefault();
        e.stopPropagation();
        close();
      }
    };
    okBtn.onclick = close;
    ov.addEventListener("click", (e) => { if (e.target === ov) close(); });
    document.addEventListener("keydown", onKey, true);
  }

  function triggerPopupByIds(ids) {
    const cat = window.extern && window.extern.catalog;
    const vue = window.vueApp;
    const items = [];
    for (const raw of ids) {
      const id = Number(raw);
      if (!Number.isFinite(id) || id <= 0) continue;
      let item = null;
      if (cat && typeof cat.findItemById === "function") {
        try { item = cat.findItemById(id); } catch (_) {}
      }
      if (!item) {
        item = {
          id,
          name: RARE_NAME_MAP.get(id) || ("Item #" + id),
          item_type_name: "Item"
        };
      }
      items.push(item);
    }
    if (!items.length) {
      if (window.__shToast) window.__shToast("No valid numeric item IDs provided.", { type: "err" });
      return 0;
    }

    // Close the Right-Shift Solas GUI first so the reward popup is immediately visible on top
    if (typeof window.__shCloseGui === "function") {
      try { window.__shCloseGui(); } catch (_) {}
    }

    let nativeAttempted = false;
    try {
      if (vue && typeof vue.showGiveStuffPopup === "function") {
        vue.showGiveStuffPopup("p_give_stuff_title", null, items);
        nativeAttempted = true;
      } else if (window.extern && typeof window.extern.showGiveStuffPopup === "function") {
        window.extern.showGiveStuffPopup("p_give_stuff_title", null, items);
        nativeAttempted = true;
      }
    } catch (_) {}

    if (!nativeAttempted || !isNativePopupVisible()) {
      // Wait briefly for Vue to mount #giveStuffPopup if native was called; otherwise open guaranteed popup right away
      if (nativeAttempted) {
        setTimeout(() => {
          if (!isNativePopupVisible()) showFallbackRedeemPopup(items);
        }, 120);
      } else {
        showFallbackRedeemPopup(items);
      }
    }

    if (window.__shToast) window.__shToast(`Showing popup for ${items.length} item${items.length > 1 ? "s" : ""}!`, { type: "ok" });
    return items.length;
  }

  window.__shTriggerItemPopup = triggerPopupByIds;
  window.__shShowFallbackRedeemPopup = showFallbackRedeemPopup;

  function pickRandomCatalogId() {
    const cat = window.extern && window.extern.catalog;
    if (cat) {
      const pool = cat.items || cat.allItems;
      if (Array.isArray(pool) && pool.length) {
        const picked = pool[Math.floor(Math.random() * pool.length)];
        if (picked && picked.id) return picked.id;
      }
      if (typeof cat.findItemById === "function") {
        for (let t = 0; t < 25; t++) {
          const id = Math.floor(Math.random() * 5001) + 1000;
          if (cat.findItemById(id)) return id;
        }
      }
    }
    return Math.floor(Math.random() * 5001) + 1000;
  }

  // ---------------------------------------------------------------------------
  // 1. Item Popup Redeemer (Visual / Prank Only — Safe & Legit)
  // ---------------------------------------------------------------------------
  R.registerMod({
    id: "troll-redeemer",
    section: "fun",
    name: "Item Popup Redeemer",
    description: "Triggers genuine visual item-unlock popups for any ID, multi-ID list, or rare preset pack.",
    defaultEnabled: true,
    defaultBind: "",
    showInArray: false,
    renderCustomPanel(container) {
      const wrap = document.createElement("div");
      wrap.className = "sh-subpanel";
      wrap.innerHTML = `
        <div style="font-size:11px;color:#93a9c4;margin-bottom:8px;">Visual-only in-game reward popup (great for clips & previews). Does not unlock items on server.</div>
        <div style="display:flex;gap:6px;margin-bottom:6px;">
          <input id="sh-tr-single" class="sh-input" placeholder="Single numeric ID (e.g. 3112)" inputmode="numeric" style="flex:1;">
          <button type="button" class="sh-btn sh-btn-sm" id="sh-tr-rand">Random</button>
          <button type="button" class="sh-btn sh-btn-sm sh-btn-gold" id="sh-tr-show1">Show</button>
        </div>
        <div style="display:flex;gap:6px;margin-bottom:8px;">
          <input id="sh-tr-multi" class="sh-input" placeholder="Multiple IDs (comma separated: 3112,3412,3612)" style="flex:1;">
          <button type="button" class="sh-btn sh-btn-sm sh-btn-gold" id="sh-tr-showm">Show Pack</button>
        </div>
        <div style="font-size:11px;font-weight:800;color:#ffb31a;margin-bottom:5px;text-transform:uppercase;">1-Click Rare Preset Sets</div>
        <div style="display:flex;flex-wrap:wrap;gap:5px;margin-bottom:8px;" id="sh-tr-packs"></div>
        <div style="display:flex;gap:6px;align-items:center;">
          <select id="sh-tr-rare" class="sh-input" style="flex:1;">
            ${RARE_STAMPS_AND_HATS.map(([id, label]) => `<option value="${id}">${id} — ${label}</option>`).join("")}
          </select>
          <button type="button" class="sh-btn sh-btn-sm" id="sh-tr-rare-go">Preview Stamp/Hat</button>
        </div>
      `;
      container.appendChild(wrap);

      const sInp = wrap.querySelector("#sh-tr-single");
      const mInp = wrap.querySelector("#sh-tr-multi");
      sInp.addEventListener("input", () => { sInp.value = sInp.value.replace(/\D+/g, ""); });
      mInp.addEventListener("input", () => { mInp.value = mInp.value.replace(/[^0-9,\s]/g, ""); });

      wrap.querySelector("#sh-tr-rand").onclick = () => {
        sInp.value = String(pickRandomCatalogId());
      };
      wrap.querySelector("#sh-tr-show1").onclick = () => {
        if (sInp.value) triggerPopupByIds([Number(sInp.value)]);
      };
      wrap.querySelector("#sh-tr-showm").onclick = () => {
        const ids = mInp.value.split(",").map((v) => Number(v.trim())).filter(Boolean);
        if (ids.length) triggerPopupByIds(ids);
      };
      const packsBox = wrap.querySelector("#sh-tr-packs");
      PRESET_PACKS.forEach((p) => {
        const b = document.createElement("button");
        b.type = "button";
        b.className = "sh-btn sh-btn-sm";
        b.textContent = p.name;
        b.onclick = () => triggerPopupByIds(p.ids);
        packsBox.appendChild(b);
      });
      wrap.querySelector("#sh-tr-rare-go").onclick = () => {
        triggerPopupByIds([Number(wrap.querySelector("#sh-tr-rare").value)]);
      };
    }
  });

  // ---------------------------------------------------------------------------
  // 2. Comic Book Kill Popups & Confetti
  // ---------------------------------------------------------------------------
  const CALLOUTS = ["CRACK!", "YOLKED!", "SCRAMBLED!", "POACHED!", "OMELETTE!", "SHELL SHOCKED!", "SUNNY SIDE!"];
  let comicLayer = null;

  function spawnComicPopup(text) {
    if (!document.body) return;
    if (!comicLayer || !comicLayer.isConnected) {
      comicLayer = document.createElement("div");
      comicLayer.id = "sh-comic-layer";
      comicLayer.style.cssText = "position:fixed;inset:0;pointer-events:none;z-index:2147483003;overflow:hidden;";
      document.body.appendChild(comicLayer);
    }
    const el = document.createElement("div");
    const angle = (Math.random() * 18 - 9).toFixed(1);
    const x = 44 + Math.random() * 12;
    const y = 30 + Math.random() * 12;
    el.textContent = text;
    el.style.cssText = `
      position:absolute;left:${x}%;top:${y}%;transform:translate(-50%,-50%) rotate(${angle}deg) scale(0.5);
      font-family:'Sigmar One','Impact',sans-serif;font-size:34px;color:#ffcf25;
      -webkit-text-stroke:2px #111;text-shadow:4px 4px 0 #e11d48;opacity:0;
      transition:transform 0.22s cubic-bezier(.18,.89,.32,1.28),opacity 0.45s ease;
    `;
    comicLayer.appendChild(el);
    requestAnimationFrame(() => {
      el.style.opacity = "1";
      el.style.transform = `translate(-50%,-78%) rotate(${angle}deg) scale(1.06)`;
    });
    setTimeout(() => {
      el.style.opacity = "0";
      el.style.transform = `translate(-50%,-115%) rotate(${angle}deg) scale(0.9)`;
      setTimeout(() => el.remove(), 480);
    }, 680);
  }

  window.__shOnKillEvent((killer) => {
    const mod = R.getMod("comic-kill-popups");
    if (!mod || !mod.enabled || !killer) return;
    const myName = window.__shState.myName || "";
    if (killer.isMe || (myName && killer.name === myName)) {
      spawnComicPopup(CALLOUTS[Math.floor(Math.random() * CALLOUTS.length)]);
    }
  });

  R.registerMod({
    id: "comic-kill-popups",
    section: "fun",
    name: "Comic Kill Popups",
    description: "Pops arcade comic callouts (CRACK! YOLKED! SCRAMBLED!) whenever you score a kill.",
    defaultEnabled: false,
    defaultBind: ""
  });

  // ---------------------------------------------------------------------------
  // 3. Valorant Kill Sounds & Banners (Virojet v1.2.9 engine — Fun Tab Option)
  // ---------------------------------------------------------------------------
  (function initValorantKillSounds() {
    if (window.ssKillSounds) return;

    const VERSION = "1.2.9";
    const STORE = "ssKillSounds";
    const MAX_KILL = 5;
    const PACKS = [
      { id: "classic", name: "Classic" },
      { id: "crystal", name: "Crystal" },
      { id: "synth", name: "Synth" },
      { id: "blade", name: "Blade" },
      { id: "bubble", name: "Bubble" },
      { id: "default", name: "Valorant Default", valorant: true, glow: "#47ffbd" },
      { id: "reaver", name: "Reaver", valorant: true, glow: "#b856f5" },
      { id: "prelude", name: "Prelude to Chaos", valorant: true, glow: "#c42bc0" },
      { id: "primordium", name: "Primordium", valorant: true, glow: "#f78e74" },
      { id: "sovereign", name: "Sovereign", valorant: true, glow: "#86f7ff" },
      { id: "kuronami", name: "Kuronami", valorant: true, glow: "#61abd5" },
      { id: "evori", name: "Evori Dreamwings", valorant: true, glow: "#9b7cff" },
      { id: "champions2021", name: "Champions 2021", valorant: true, glow: "#c4b071" },
      { id: "gaia", name: "Gaia's Vengeance", valorant: true, glow: "#49c8f4" },
      { id: "recon", name: "Recon", valorant: true, glow: "#00fbc8" },
      { id: "blackthorn", name: "Blackthorn", valorant: true, glow: "#e7031c" },
      { id: "cyrax", name: "CYRAX", valorant: true, glow: "#f4f7fb" },
      { id: "singularity", name: "Singularity", valorant: true, glow: "#f1b18c" },
      { id: "prime2", name: "Prime//2.0", valorant: true, glow: "#9098f1" },
      { id: "sentinels", name: "Sentinels of Light", valorant: true, glow: "#e6e1a5" }
    ];
    const VALORANT = new Set(PACKS.filter((p) => p.valorant).map((p) => p.id));
    const CUSTOM = "custom";
    const OFF = "off";
    const EGG = "egg";
    const EGG_GLOW = "#47f5b4";
    const DEFAULTS = Object.freeze({ pack: "classic", volume: 0.8, banner: true });
    const warn = (...a) => console.warn("[Solas Kill Sounds]", ...a);

    const isPack = (p) => p === CUSTOM || p === OFF || PACKS.some((x) => x.id === p);
    function clean(s) {
      const ok = !!s && typeof s === "object";
      return {
        pack: ok && isPack(s.pack) ? s.pack : DEFAULTS.pack,
        volume: ok && Number.isFinite(s.volume) ? Math.min(1, Math.max(0, s.volume)) : DEFAULTS.volume,
        banner: !(ok && (s.banner === false || s.banner === OFF))
      };
    }

    let saved;
    try { saved = clean(JSON.parse(localStorage.getItem(STORE))); } catch (_) { saved = clean(null); }

    let solasSyncFn = null;
    function save(s) {
      saved = clean(s);
      try { localStorage.setItem(STORE, JSON.stringify(saved)); } catch (_) {}
      if (solasSyncFn) solasSyncFn();
      if (running) getReady();
    }

    // ---- Web Audio procedural pack synthesis ----
    const SR = 48000;
    const semi = (n) => Math.pow(2, n / 12);
    const STEPS = [0, 2, 4, 7, 12];

    function seeded(seed) {
      let a = seed | 0;
      return () => {
        a = (a + 0x6D2B79F5) | 0;
        let t = Math.imul(a ^ (a >>> 15), 1 | a);
        t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
      };
    }

    class Studio {
      constructor(seconds, seed) {
        const c = (this.c = new OfflineAudioContext(2, Math.ceil(seconds * SR), SR));
        this.rand = seeded(seed);
        this.end = c.createBiquadFilter();
        this.end.type = "highpass";
        this.end.frequency.value = 30;
        this.end.connect(c.destination);
        this.bus = c.createGain();
        this.bus.connect(this.end);
      }
      reverb(seconds, wet, damp = 0.8) {
        const c = this.c, n = Math.ceil(seconds * SR), pre = Math.round(0.012 * SR), ir = c.createBuffer(2, n + pre, SR);
        for (let ch = 0; ch < 2; ch++) {
          const d = ir.getChannelData(ch);
          let y = 0;
          for (let i = 0; i < n; i++) {
            const t = i / n;
            y += (1 - damp * t) * (this.rand() * 2 - 1 - y);
            d[pre + i] = y * Math.exp(-6.9 * t);
          }
        }
        const conv = c.createConvolver(), g = c.createGain();
        conv.buffer = ir;
        g.gain.value = wet;
        this.bus.connect(conv); conv.connect(g); g.connect(this.end);
      }
      echo(time, feedback, wet, tone = 2600) {
        const c = this.c;
        const [l, r] = [-0.7, 0.7].map((pan) => {
          const d = c.createDelay(1), f = c.createBiquadFilter(), fb = c.createGain(), g = c.createGain(), p = c.createStereoPanner();
          d.delayTime.value = time;
          f.type = "lowpass"; f.frequency.value = tone;
          fb.gain.value = feedback; g.gain.value = wet; p.pan.value = pan;
          d.connect(f); f.connect(fb); f.connect(g); g.connect(p); p.connect(this.end);
          return { d, fb };
        });
        this.bus.connect(l.d);
        l.fb.connect(r.d);
        r.fb.connect(l.d);
      }
      env(param, t, peak, attack, decay) {
        param.setValueAtTime(0, t);
        param.linearRampToValueAtTime(peak, t + attack);
        param.setTargetAtTime(0, t + attack, decay / 6.9);
      }
      out(node, pan) {
        if (!pan) return node.connect(this.bus);
        const p = this.c.createStereoPanner();
        p.pan.value = pan;
        node.connect(p); p.connect(this.bus);
      }
      tone(t, freq, { amp = 0.2, attack = 0.002, decay = 0.5, type = "sine", detune = 0, pan = 0, from = 0, slide = 0.06 } = {}) {
        const c = this.c, o = c.createOscillator(), g = c.createGain();
        o.type = type;
        o.detune.value = detune;
        if (from) {
          o.frequency.setValueAtTime(freq * from, t);
          o.frequency.exponentialRampToValueAtTime(freq, t + slide);
        } else o.frequency.value = freq;
        this.env(g.gain, t, amp, attack, decay);
        o.connect(g); this.out(g, pan);
        o.start(t); o.stop(t + attack + decay + 0.05);
      }
      strike(t, freq, partials, { amp = 0.2, decay = 0.8, pan = 0, shimmer = 0 } = {}) {
        for (const [r, a, d] of partials) {
          const at = r === 1 ? t : t + this.rand() / (freq * r);
          if (!shimmer) { this.tone(at, freq * r, { amp: amp * a, decay: decay * d, pan }); continue; }
          this.tone(at, freq * r, { amp: (amp * a) / 2, decay: decay * d, detune: -shimmer, pan: pan - 0.25 });
          this.tone(at, freq * r, { amp: (amp * a) / 2, decay: decay * d, detune: shimmer, pan: pan + 0.25 });
        }
      }
      noise(t, decay, { amp = 0.2, attack = 0.001, type = "bandpass", freq = 4000, to = 0, q = 0.8, pan = 0 } = {}) {
        const c = this.c, len = attack + decay + 0.05, n = Math.ceil(len * SR), b = c.createBuffer(1, n, SR), d = b.getChannelData(0);
        for (let i = 0; i < n; i++) d[i] = this.rand() * 2 - 1;
        const s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain();
        s.buffer = b;
        f.type = type; f.Q.value = q;
        f.frequency.setValueAtTime(freq, t);
        if (to) f.frequency.exponentialRampToValueAtTime(to, t + attack + decay * 0.5);
        this.env(g.gain, t, amp, attack, decay);
        s.connect(f); f.connect(g); this.out(g, pan);
        s.start(t); s.stop(t + len);
      }
      thump(t, { from = 150, to = 48, sweep = 0.07, amp = 0.5, decay = 0.2 } = {}) {
        const c = this.c, o = c.createOscillator(), g = c.createGain();
        o.frequency.setValueAtTime(from, t);
        o.frequency.exponentialRampToValueAtTime(to, t + sweep);
        this.env(g.gain, t, amp, 0.002, decay);
        o.connect(g); g.connect(this.end);
        o.start(t); o.stop(t + decay + 0.05);
      }
      fm(t, freq, { ratio = 3.5, index = 1, mellow = 0.3, amp = 0.2, decay = 1, pan = 0 } = {}) {
        const c = this.c, car = c.createOscillator(), mod = c.createOscillator(), depth = c.createGain(), g = c.createGain();
        car.frequency.value = freq;
        mod.frequency.value = freq * ratio;
        depth.gain.setValueAtTime(index * freq * ratio, t);
        depth.gain.setTargetAtTime(0, t, mellow / 3);
        mod.connect(depth); depth.connect(car.frequency);
        this.env(g.gain, t, amp, 0.002, decay);
        car.connect(g); this.out(g, pan);
        const end = t + decay + 0.06;
        car.start(t); mod.start(t); car.stop(end); mod.stop(end);
      }
      stab(t, freqs, { amp = 0.06, voices = 3, cents = 14, cutoff = 6000, to = 700, sweep = 0.3, q = 4, decay = 0.45 } = {}) {
        const c = this.c, f = c.createBiquadFilter(), g = c.createGain();
        f.type = "lowpass"; f.Q.value = q;
        f.frequency.setValueAtTime(cutoff, t);
        f.frequency.exponentialRampToValueAtTime(to, t + sweep);
        this.env(g.gain, t, amp, 0.008, decay);
        f.connect(g); g.connect(this.bus);
        for (const fr of freqs) {
          for (let v = 0; v < voices; v++) {
            const o = c.createOscillator(), p = c.createStereoPanner(), x = voices > 1 ? v / (voices - 1) - 0.5 : 0;
            o.type = "sawtooth";
            o.frequency.value = fr;
            o.detune.value = x * 2 * cents;
            p.pan.value = x * 1.2;
            o.connect(p); p.connect(f);
            o.start(t + this.rand() / fr); o.stop(t + decay + 0.06);
          }
        }
      }
    }

    const BAR = [[1, 1, 1], [2, 0.3, 0.55], [2.76, 0.42, 0.4], [4.07, 0.2, 0.28], [5.4, 0.12, 0.2]];
    const SWORD = [[1, 1, 1], [1.47, 0.7, 0.8], [2.09, 0.55, 0.6], [2.56, 0.4, 0.5], [3.39, 0.3, 0.35], [4.22, 0.2, 0.25]];

    const BUILD = {
      classic(kill) {
        const ace = kill === 5, f = 784 * semi(STEPS[kill - 1]);
        const s = new Studio(ace ? 2.6 : 2.0, 100 + kill);
        s.reverb(ace ? 1.6 : 1.2, ace ? 0.26 : 0.2);
        s.noise(0, 0.03, { amp: 0.22, type: "highpass", freq: 3500 });
        s.thump(0.004, { amp: 0.2, decay: 0.18 });
        s.strike(0, f, BAR, { amp: 0.3, decay: 0.8, shimmer: 2.5 });
        s.tone(0, f / 2, { amp: 0.1, type: "triangle", decay: 0.2 });
        if (ace) {
          s.noise(0, 0.25, { amp: 0.07, attack: 0.22, freq: 900, to: 7000, q: 1.2 });
          [16, 19, 24].forEach((n, i) => s.tone(0.08 + i * 0.07, 784 * semi(n), { amp: 0.07, decay: 0.5, pan: [-0.4, 0.4, 0][i] }));
        }
        return s;
      },
      crystal(kill) {
        const ace = kill === 5, s = new Studio(ace ? 3.0 : 2.4, 200 + kill);
        s.reverb(1.8, 0.3);
        s.noise(0, 0.02, { amp: 0.1, type: "highpass", freq: 6000 });
        const scale = [0, 2, 4, 7, 9];
        for (let i = 0; i < kill; i++) {
          const last = i === kill - 1, t = i * 0.055, f = 1047 * semi(scale[i]), pan = kill > 1 ? (i / (kill - 1) - 0.5) * 0.6 : 0;
          s.fm(t, f, { index: last ? 1.1 : 0.7, amp: last ? 0.22 : 0.12, decay: last ? 1.4 : 0.5, pan });
          s.tone(t, f * 2, { amp: last ? 0.05 : 0.025, decay: last ? 0.7 : 0.25, pan: -pan });
        }
        if (ace) [0, 4, 7, 12].forEach((n) => s.fm(0.29, 1047 * semi(n), { index: 0.5, amp: 0.07, decay: 1.6 }));
        return s;
      },
      synth(kill) {
        const ace = kill === 5, root = 220 * semi([0, 3, 5, 7, 12][kill - 1]);
        const s = new Studio(ace ? 2.6 : 2.0, 300 + kill);
        s.reverb(1.2, 0.12);
        s.echo(0.17, 0.3, 0.22);
        s.thump(0, { from: 170, to: 45, sweep: 0.06, amp: 0.1, decay: 0.22 });
        s.noise(0, 0.05, { amp: 0.1, type: "highpass", freq: 7000 });
        s.stab(0, ace ? [root, root * 1.5, root * 2, root * 3] : [root, root * 1.5, root * 2], { amp: ace ? 0.05 : 0.06, sweep: 0.6, decay: 0.6 });
        s.tone(0, root * 4, { amp: 0.07, type: "triangle", decay: ace ? 0.9 : 0.5 });
        if (ace) s.tone(0.12, root * 6, { amp: 0.04, type: "triangle", decay: 0.7, pan: 0.3 });
        return s;
      },
      blade(kill) {
        const cuts = kill === 5 ? 3 : kill === 4 ? 2 : 1, s = new Studio(kill === 5 ? 2.4 : 1.9, 400 + kill);
        s.reverb(1.1, 0.2);
        for (let i = 0; i < cuts; i++) {
          const t = i * 0.12, hit = t + 0.045, last = i === cuts - 1;
          const f = 1175 * semi(STEPS[kill - cuts + i]);
          const pan = cuts > 1 ? (i % 2 ? 0.3 : -0.3) : 0;
          s.noise(t, 0.08, { amp: 0.2, attack: 0.045, freq: 700, to: 7500, q: 1.4, pan: -pan });
          s.noise(hit, 0.015, { amp: 0.18, type: "highpass", freq: 5000, pan });
          s.strike(hit, f, SWORD, { amp: last ? 0.16 : 0.12, decay: 0.9, pan });
        }
        return s;
      },
      bubble(kill) {
        const ace = kill === 5, s = new Studio(ace ? 1.6 : 1.2, 500 + kill), n = ace ? 4 : 1;
        s.reverb(0.6, 0.12);
        for (let i = 0; i < n; i++) {
          const t = i * 0.065, f = 523 * semi(ace ? [0, 4, 7, 12][i] : STEPS[kill - 1]);
          s.tone(t, f, { amp: 0.3, decay: ace && i < n - 1 ? 0.1 : 0.18, from: 0.55 });
          s.tone(t, f * 2, { amp: 0.05, decay: 0.08, from: 0.55 });
          s.noise(t, 0.01, { amp: 0.08, freq: 2500, q: 2 });
        }
        return s;
      }
    };

    // ---- ITU-R BS.1770 loudness normalization & look-ahead limiter ----
    const TARGET = 0.237;
    const CREST = 3.98;

    function weighting(sr) {
      const K = Math.tan((Math.PI * 1681.97) / sr), Q = 0.7072, Vh = Math.pow(10, 4 / 20), Vb = Math.pow(Vh, 0.4997), a0 = 1 + K / Q + K * K;
      const w = (2 * Math.PI * 150) / sr, al = Math.sin(w) / Math.SQRT2, cw = Math.cos(w), h0 = 1 + al;
      return [
        [(Vh + (Vb * K) / Q + K * K) / a0, (2 * (K * K - Vh)) / a0, (Vh - (Vb * K) / Q + K * K) / a0, (2 * (K * K - 1)) / a0, (1 - K / Q + K * K) / a0],
        [(1 + cw) / 2 / h0, -(1 + cw) / h0, (1 + cw) / 2 / h0, (-2 * cw) / h0, (1 - al) / h0]
      ];
    }

    function rms(chans, from, to, sr) {
      const len = to - from, e = new Float64Array(len + 1), filters = weighting(sr);
      for (const x of chans) {
        let y = x.subarray(from, to);
        for (const [b0, b1, b2, a1, a2] of filters) {
          const z = new Float64Array(len);
          let x1 = 0, x2 = 0, y1 = 0, y2 = 0;
          for (let i = 0; i < len; i++) {
            const v = b0 * y[i] + b1 * x1 + b2 * x2 - a1 * y1 - a2 * y2;
            x2 = x1; x1 = y[i]; y2 = y1; y1 = v;
            z[i] = v;
          }
          y = z;
        }
        for (let i = 0; i < len; i++) e[i + 1] += (y[i] * y[i]) / chans.length;
      }
      for (let i = 1; i <= len; i++) e[i] += e[i - 1];
      const win = Math.max(1, Math.min(len, Math.round(0.1 * sr))), hop = Math.max(1, Math.round(0.005 * sr));
      let best = 0;
      for (let i = 0; i + win <= len; i += hop) best = Math.max(best, e[i + win] - e[i]);
      return Math.max(Math.sqrt(best / win), 1e-6);
    }

    function limiter(chans, from, len, gain, ceiling, sr) {
      const L = Math.max(1, Math.round(0.002 * sr)), r = new Float32Array(len + 2 * L).fill(1);
      for (let i = 0; i < len; i++) {
        let a = 0;
        for (const x of chans) { const v = Math.abs(x[from + i]); if (v > a) a = v; }
        if (a * gain > ceiling) r[L + i] = ceiling / (a * gain);
      }
      const m = new Float32Array(len + L), q = new Int32Array(len + 2 * L);
      let h = 0, t = 0;
      for (let i = 0; i < len + 2 * L; i++) {
        while (t > h && r[q[t - 1]] >= r[i]) t--;
        q[t++] = i;
        const j = i - L + 1;
        if (j >= 0 && j < len + L) { while (q[h] < j) h++; m[j] = r[q[h]]; }
      }
      const env = new Float32Array(len), up = 1 - Math.exp(-1 / (0.08 * sr));
      let sum = 0, g = 1;
      for (let j = 1; j <= L; j++) sum += m[j];
      for (let i = 0; i < len; i++) {
        if (i) sum += m[i + L] - m[i];
        const a = sum / L;
        g = i === 0 || a < g ? a : g + (a - g) * up;
        env[i] = g;
      }
      return env;
    }

    function master(buf, { trimStart = false, maxSeconds = 6, gain: fixed = 0 } = {}) {
      const sr = buf.sampleRate, n = buf.length, chans = [];
      for (let ch = 0; ch < buf.numberOfChannels; ch++) chans.push(buf.getChannelData(ch));
      let peak = 0;
      for (const x of chans) for (let i = 0; i < n; i++) { const a = Math.abs(x[i]); if (a > peak) peak = a; }
      if (!Number.isFinite(peak) || peak < 1e-4) return null;
      let from = 0;
      if (trimStart) {
        const th = peak * 0.02;
        while (from < n && !chans.some((x) => Math.abs(x[from]) > th)) from++;
        from = Math.max(0, from - Math.round(0.004 * sr));
      }
      let to = n;
      while (to > from && !chans.some((x) => Math.abs(x[to - 1]) > peak * 0.001)) to--;
      const capped = to - from > maxSeconds * sr;
      if (capped) to = from + Math.round(maxSeconds * sr);
      const len = to - from;
      if (len < 64) return null;
      const out = new AudioBuffer({ length: len, numberOfChannels: chans.length, sampleRate: sr });
      const ys = chans.map((x, ch) => out.getChannelData(ch));
      const fadeIn = from ? Math.round(0.002 * sr) : 0, fadeOut = Math.min(len >> 1, Math.round((capped ? 0.06 : 0.01) * sr));
      const target = TARGET, ceiling = TARGET * CREST;
      let gain = fixed || Math.min(100, target / rms(chans, from, to, sr));
      for (let pass = 0; ; pass++) {
        const env = limiter(chans, from, len, gain, ceiling, sr);
        chans.forEach((x, ch) => {
          const y = ys[ch];
          for (let i = 0; i < len; i++) {
            let g = gain * env[i];
            if (i < fadeIn) g *= i / fadeIn;
            if (i >= len - fadeOut) g *= (len - i) / fadeOut;
            y[i] = x[from + i] * g;
          }
        });
        if (pass === 3 || fixed) break;
        const now = rms(ys, 0, len, sr);
        if (Math.abs(now / target - 1) < 0.03) break;
        gain = Math.min(100, (gain * target) / now);
      }
      return out;
    }

    async function renderKill(pack, kill) {
      if (typeof OfflineAudioContext === "undefined") return null;
      if (VALORANT.has(pack)) return (await loadValorant(pack))[kill - 1] || null;
      if (!BUILD[pack]) throw new Error("No pack called " + pack);
      const buf = master(await BUILD[pack](kill).c.startRendering());
      if (!buf) throw new Error(`${pack} ${kill} came out silent`);
      return buf;
    }

    // ---- Remote Valorant skin packs (immutable commit, CacheStorage-backed) ----
    const FILES = "https://raw.githubusercontent.com/Virojet/Shell-Shockers-Valorant-Kill-Sounds/7e7305c5fd296117c14f49ec9c1941ae3b1b84e8/valorant";
    const MIRROR = FILES.replace("https://raw.githubusercontent.com/", "https://cdn.jsdelivr.net/gh/").replace(/\/([a-f0-9]{40})\//, "@$1/");
    const FETCH_TIMEOUT = 8000;
    const KEEP = "ss-kill-sounds";
    let kept = null;

    function keep() {
      if (typeof caches === "undefined") return Promise.resolve(null);
      kept = kept || (async () => {
        const store = await caches.open(KEEP);
        for (const req of await store.keys()) if (!req.url.startsWith(FILES + "/")) store.delete(req);
        return store;
      })().catch(() => null);
      return kept;
    }

    async function download(pack, kill, type, decode) {
      const rel = `${pack}/${kill}.${type}`, url = `${FILES}/${rel}`, store = await keep();
      const mime = type === "mp3" ? "audio/mpeg" : "image/png";
      const old = store && (await store.match(url).catch(() => null));
      if (old) {
        try { return await decode(await old.arrayBuffer()); } catch (err) {
          if (err && err.message === "stopped") throw err;
          await store.delete(url).catch(() => {});
        }
      }
      const errors = [];
      for (const host of [FILES, MIRROR]) {
        const controller = typeof AbortController === "function" ? new AbortController() : null;
        const timerId = controller ? setTimeout(() => controller.abort(), FETCH_TIMEOUT) : 0;
        try {
          const res = await fetch(`${host}/${rel}`, controller ? { signal: controller.signal } : undefined);
          if (!res.ok) throw new Error(`HTTP ${res.status}`);
          const data = await res.arrayBuffer();
          const out = await decode(data);
          if (store && typeof Response === "function") {
            store.put(url, new Response(data, { headers: { "Content-Type": mime } })).catch(() => {});
          }
          return out;
        } catch (err) {
          if (err && err.message === "stopped") throw err;
          errors.push(`${host === FILES ? "GitHub" : "backup"}: ${err && err.name === "AbortError" ? "request timed out" : (err && err.message) || err}`);
        } finally { if (timerId) clearTimeout(timerId); }
      }
      throw new Error(`Couldn't download ${pack} ${kill}.${type}. ${errors.join("; ")}`);
    }

    async function loadValorant(pack) {
      if (typeof OfflineAudioContext === "undefined") return [];
      const c = new OfflineAudioContext(2, 1, SR);
      const bufs = await Promise.all(
        Array.from({ length: MAX_KILL }, (_, i) => download(pack, i + 1, "mp3", (data) => c.decodeAudioData(data.slice(0))))
      );
      const chans = (b) => Array.from({ length: b.numberOfChannels }, (_, ch) => b.getChannelData(ch));
      const logs = bufs.slice(0, -1).map((b) => Math.log(rms(chans(b), 0, b.length, b.sampleRate)));
      const gain = TARGET / Math.exp(logs.reduce((a, b) => a + b) / logs.length);
      return bufs.map((b, i) => {
        const out = master(b, { gain, maxSeconds: 12 });
        if (!out) throw new Error(`${pack} ${i + 1} came out silent`);
        return out;
      });
    }

    // ---- Custom files in IndexedDB ----
    const MAX_FILES = 5, MAX_BYTES = 4 * 1024 * 1024;
    function idb(mode, fn) {
      if (typeof indexedDB === "undefined") return Promise.reject(new Error("IndexedDB unavailable"));
      return new Promise((resolve, reject) => {
        let req;
        try { req = indexedDB.open("ss-kill-sounds", 1); } catch (e) { return reject(e); }
        req.onupgradeneeded = () => req.result.createObjectStore("files");
        req.onerror = () => reject(req.error);
        req.onsuccess = () => {
          const db = req.result;
          try {
            const tx = db.transaction("files", mode), r = fn(tx.objectStore("files"));
            tx.oncomplete = () => { db.close(); resolve(r && r.result); };
            tx.onerror = tx.onabort = () => { db.close(); reject(tx.error); };
          } catch (e) { db.close(); reject(e); }
        };
      });
    }
    const readFiles = () => (typeof indexedDB === "undefined" ? Promise.resolve([]) : idb("readonly", (st) => st.get("files")).then((v) => (Array.isArray(v) ? v : [])));
    const readNames = () => (typeof indexedDB === "undefined" ? Promise.resolve([]) : idb("readonly", (st) => st.get("names")).then((v) => (Array.isArray(v) ? v : [])));
    const writeFiles = (list) => idb("readwrite", (st) => { st.put(list, "files"); return st.put(list.map((f) => f.name), "names"); });

    async function decodeAll(list) {
      if (typeof OfflineAudioContext === "undefined") return [];
      const c = new OfflineAudioContext(2, 1, SR), out = [];
      const fail = (note, message, cause) => Object.assign(new Error(message), { note, cause });
      for (const f of list) {
        let buf;
        try { buf = master(await c.decodeAudioData(f.data.slice(0)), { trimStart: true }); }
        catch (err) { throw fail("Can't play " + f.name, `Can't play ${f.name}. MP3, OGG and WAV files work.`, err); }
        if (!buf) throw fail("No sound in " + f.name, `There's no sound in ${f.name}.`);
        out.push(buf);
      }
      return out;
    }
    const byName = (a, b) => a.name.localeCompare(b.name, undefined, { numeric: true, sensitivity: "base" });

    // ---- Clips cache (bounded to 2 packs in memory) ----
    const cache = new Map();
    function clips(pack) {
      let p = cache.get(pack);
      if (p) return p;
      if (typeof OfflineAudioContext === "undefined") return Promise.resolve([]);
      p = pack === CUSTOM ? readFiles().then(decodeAll) : VALORANT.has(pack) ? loadValorant(pack) : (async () => {
        const list = [];
        for (let k = 1; k <= MAX_KILL; k++) list.push(await renderKill(pack, k));
        return list;
      })();
      cache.set(pack, p);
      p.then(warm, () => { if (cache.get(pack) === p) cache.delete(pack); });
      for (const k of [...cache.keys()]) if (cache.size > 2 && k !== pack && k !== saved.pack) cache.delete(k);
      return p;
    }
    const clipFor = (list, kill) => (Array.isArray(list) && list.length ? list[Math.min(kill, list.length) - 1] : null);

    // ---- Audio playback routed cleanly through BAWK output ----
    const OUT = 1.1;
    const MAX_PEAK = 0.89;
    const GAP = 0.12;
    const MAX_VOICES = 4;
    const LONG = 4;
    const voices = new Set();
    let own = null, lastAt = 0, lastCtx = null;

    function output() {
      const B = window.BAWK, ctx = B && B.audioCtx, node = B && B.gainNode;
      if (ctx && node && ctx.state !== "closed") return node.gain.value > 0 ? { ctx, node } : null;
      if (typeof AudioContext === "undefined") return null;
      if (!own || own.ctx.state === "closed") {
        const c = new AudioContext(), n = c.createGain();
        n.gain.value = 0.6;
        n.connect(c.destination);
        own = { ctx: c, node: n };
      }
      return own;
    }

    const RESUME_STALE_MS = 600;
    async function play(buf, volume) {
      const out = buf && volume > 0 && output();
      if (!out) return 0;
      const { ctx, node } = out;
      if (ctx.state === "suspended" || ctx.state === "interrupted") {
        const queuedAt = performance.now();
        if (ctx === (window.BAWK && window.BAWK.audioCtx)) {
          try { if (typeof window.BAWK.resume === "function") window.BAWK.resume(); } catch (_) {}
        }
        try { await ctx.resume(); } catch (_) { return null; }
        if (!running || ctx.state !== "running" || performance.now() - queuedAt > RESUME_STALE_MS) return null;
      } else if (ctx.state !== "running") {
        return null;
      }
      const src = ctx.createBufferSource(), g = ctx.createGain(), now = ctx.currentTime;
      src.buffer = buf;
      g.gain.value = Math.min(volume * OUT, MAX_PEAK / (TARGET * CREST * node.gain.value));
      src.connect(g); g.connect(node);
      const at = lastCtx === ctx ? Math.min(Math.max(now, lastAt + GAP), now + 0.5) : now;
      src.start(at);
      lastAt = at; lastCtx = ctx;
      for (const old of voices) if (old.long) fade(old, at, 0.06);
      const v = { src, g, ctx, long: buf.duration > LONG };
      voices.add(v);
      src.onended = () => { voices.delete(v); try { g.disconnect(); } catch (_) {} };
      if (voices.size > MAX_VOICES) fade(voices.values().next().value);
      return untilHeard(ctx, at);
    }

    function untilHeard(ctx, at) {
      const wait = at - ctx.currentTime;
      try {
        const { contextTime, performanceTime } = ctx.getOutputTimestamp();
        const heard = (performanceTime + (at - contextTime) * 1000 - performance.now()) / 1000;
        if (performanceTime > 0 && heard >= wait && heard < wait + 1) return heard;
      } catch (_) {}
      return wait + (ctx.baseLatency || 0) + (ctx.outputLatency || 0);
    }

    function fade(v, at = 0, time = 0.008) {
      voices.delete(v);
      try {
        const t = Math.max(at, v.ctx.currentTime);
        v.g.gain.cancelScheduledValues(t);
        v.g.gain.setTargetAtTime(0, t, time);
        v.src.stop(t + 7 * time);
      } catch (_) {}
    }
    const quiet = () => [...voices].forEach((v) => fade(v));

    // ---- Beat-synced kill banner ----
    const BANNER = "ss-kill-banner";
    const bannerFor = (s) => (!s.banner ? null : VALORANT.has(s.pack) ? s.pack : EGG);
    const arts = new Map();
    const artUrls = new Set();

    function revokeArtUrls() {
      for (const url of artUrls) {
        try { URL.revokeObjectURL(url); } catch (_) {}
      }
      artUrls.clear();
      arts.clear();
    }

    function art(look) {
      let p = arts.get(look);
      if (p) return p;
      if (typeof Image === "undefined") return Promise.resolve([]);
      const created = [];
      p = Promise.all(Array.from({ length: MAX_KILL }, async (_, i) => {
        const img = new Image();
        img.alt = "";
        img.draggable = false;
        img.style.cssText = "display: block; width: 100%; height: 100%;";
        if (look === EGG) {
          img.src = egg(i + 1);
          if (typeof img.decode === "function") await img.decode();
        } else {
          await download(look, i + 1, "png", async (data) => {
            if (!running) throw new Error("stopped");
            const blobUrl = URL.createObjectURL(new Blob([data], { type: "image/png" }));
            created.push(blobUrl);
            artUrls.add(blobUrl);
            img.src = blobUrl;
            try {
              if (typeof img.decode === "function") await img.decode();
            } catch (err) {
              if (artUrls.delete(blobUrl)) {
                try { URL.revokeObjectURL(blobUrl); } catch (_) {}
              }
              throw err;
            }
          });
        }
        if (!running) throw new Error("stopped");
        return img;
      }));
      arts.set(look, p);
      p.catch(() => {
        if (arts.get(look) === p) arts.delete(look);
        for (const url of created) {
          if (artUrls.delete(url)) {
            try { URL.revokeObjectURL(url); } catch (_) {}
          }
        }
      });
      return p;
    }

    function egg(kill) {
      const at = (r, a) => `${(150 + r * Math.cos(a)).toFixed(1)} ${(150 + r * Math.sin(a)).toFixed(1)}`;
      const arc = (r, a, b) => `M${at(r, a)}A${r} ${r} 0 0 1 ${at(r, b)}`;
      const turn = kill === 2 ? 0 : -Math.PI / 2;
      const marks = Array.from({ length: kill }, (_, i) => arc(76, turn + (i * 2 * Math.PI) / kill - 0.3, turn + (i * 2 * Math.PI) / kill + 0.3)).join("");
      const lines = arc(91, -2.2, -0.94) + arc(91, 0.94, 2.2) + "M150 42V54M150 246V258M46 141l9 9-9 9M55 141l9 9-9 9M254 141l-9 9 9 9M245 141l-9 9 9 9";
      const shell = "M150 106C169 106 183 138 183 160C183 181 168 194 150 194C132 194 117 181 117 160C117 138 131 106 150 106Z";
      const eyes = "M127 156L146 163L144 171L130 169ZM173 156L154 163L156 171L170 169Z";
      const glint = "M131 159L144 164L143 168L132 167ZM169 159L156 164L157 168L168 167Z";
      return "data:image/svg+xml," + encodeURIComponent(
        `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 300">` +
        `<defs><filter id="glow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4" result="b"/>` +
        `<feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>` +
        `<clipPath id="left"><rect width="150" height="300"/></clipPath></defs>` +
        `<path d="${lines}" fill="none" stroke="#dfe6ea" stroke-opacity=".6" stroke-width="1.6"/>` +
        `<circle cx="150" cy="150" r="58" fill="#a9bac2" fill-opacity=".14"/>` +
        `<circle cx="150" cy="150" r="60" fill="none" stroke="#f4f4f4" stroke-width="5"/>` +
        `<path d="${marks}" fill="none" stroke="#47f5b4" stroke-width="9" stroke-linecap="round" filter="url(#glow)"/>` +
        `<path d="${shell}" fill="#d3d3d3"/><path d="${shell}" fill="#efefef" clip-path="url(#left)"/>` +
        `<path d="M120 146L130 139L139 147L149 136L158 147L168 138L180 144" fill="none" stroke="#8e8e8e" stroke-width="3"/>` +
        `<path d="${eyes}" fill="#5d6866" stroke="#5d6866" stroke-width="3" stroke-linejoin="round"/>` +
        `<path d="${glint}" fill="#7ff8d4" filter="url(#glow)"/></svg>`
      );
    }

    const shapes = new WeakMap();
    function shape(buf) {
      let s = shapes.get(buf);
      if (s) return s;
      const F = 0.02, W = Math.round(buf.sampleRate * F), chans = [], env = [];
      for (let ch = 0; ch < buf.numberOfChannels; ch++) chans.push(buf.getChannelData(ch));
      for (let i = 0; i + W <= buf.length; i += W) {
        let sum = 0;
        for (const x of chans) for (let j = i; j < i + W; j++) sum += x[j] * x[j];
        env.push(Math.sqrt(sum / (W * chans.length)));
      }
      const peak = Math.max(0, ...env);
      let end = env.length;
      while (end > 0 && env[end - 1] < peak * 0.1) end--;
      s = { ring: end * F, hits: hitsIn(buf) };
      shapes.set(buf, s);
      return s;
    }

    const FFT = 2048;
    let fftTables = null;
    function hitsIn(buf) {
      const N = FFT, half = N / 2;
      if (!fftTables) {
        const bits = Math.log2(N), rev = new Uint16Array(N), cos = new Float64Array(half), sin = new Float64Array(half), win = new Float64Array(N);
        for (let i = 0; i < N; i++) {
          let r = 0;
          for (let b = 0; b < bits; b++) r = (r << 1) | ((i >> b) & 1);
          rev[i] = r;
          win[i] = 0.5 - 0.5 * Math.cos((2 * Math.PI * i) / N);
        }
        for (let i = 0; i < half; i++) { cos[i] = Math.cos((2 * Math.PI * i) / N); sin[i] = -Math.sin((2 * Math.PI * i) / N); }
        fftTables = { rev, cos, sin, win };
      }
      const { rev, cos, sin, win } = fftTables, hop = Math.round(buf.sampleRate * 0.01);
      const n = Math.min(Math.floor(buf.length / hop), 201), len = Math.min(buf.length, n * hop + half), x = new Float32Array(len);
      for (let ch = 0; ch < buf.numberOfChannels; ch++) {
        const c = buf.getChannelData(ch);
        for (let i = 0; i < len; i++) x[i] += c[i] / buf.numberOfChannels;
      }
      const re = new Float64Array(N), im = new Float64Array(N), flux = new Float64Array(n), level = new Float64Array(n);
      let last = new Float64Array(half), mag = new Float64Array(half);
      for (let f = 0; f < n; f++) {
        const from = f * hop - half;
        for (let i = 0; i < N; i++) { const j = from + i; re[rev[i]] = j >= 0 && j < len ? x[j] * win[i] : 0; }
        im.fill(0);
        for (let size = 2; size <= N; size *= 2) {
          const h = size / 2, step = N / size;
          for (let i = 0; i < N; i += size) {
            for (let k = 0; k < h; k++) {
              const a = i + k, b = a + h, wr = cos[k * step], wi = sin[k * step];
              const tr = re[b] * wr - im[b] * wi, ti = re[b] * wi + im[b] * wr;
              re[b] = re[a] - tr; im[b] = im[a] - ti; re[a] += tr; im[a] += ti;
            }
          }
        }
        let rise = 0, e = 0;
        for (let k = 1; k < half; k++) {
          mag[k] = Math.log1p(100 * Math.sqrt(re[k] * re[k] + im[k] * im[k]));
          if (f && mag[k] > last[k]) rise += mag[k] - last[k];
        }
        for (let j = f * hop; j < Math.min(len, f * hop + hop); j++) e += x[j] * x[j];
        flux[f] = rise; level[f] = e / hop;
        [last, mag] = [mag, last];
      }
      let top = 0, loud = 0;
      for (let f = 0; f < n; f++) { top = Math.max(top, flux[f]); loud = Math.max(loud, level[f]); }
      const hits = [];
      for (let f = 1; f < n; f++) {
        let near = 0, sum = 0, count = 0, after = 0;
        for (let g = Math.max(0, f - 30); g <= Math.min(n - 1, f + 30); g++) {
          sum += flux[g]; count++;
          if (Math.abs(g - f) <= 5) near = Math.max(near, flux[g]);
        }
        if (flux[f] < near || flux[f] < 0.25 * top || flux[f] < (1.5 * sum) / count) continue;
        for (let g = f; g < Math.min(n, f + 4); g++) after = Math.max(after, level[g]);
        hits.push({ t: f / 100, s: (flux[f] / top) * Math.sqrt(after / loud) });
      }
      return hits;
    }

    const warmTimers = new Set();
    const warm = (list) => {
      if (!Array.isArray(list)) return;
      list.forEach((buf, i) => {
        if (!buf) return;
        const t = setTimeout(() => { warmTimers.delete(t); if (running) shape(buf); }, 200 * (i + 1));
        warmTimers.add(t);
      });
    };

    function fitFor(look, buf, kill) {
      const { ring, hits } = buf ? shape(buf) : { ring: 0, hits: [] };
      const time = Math.min(4.6, Math.max(2.2, ring + 0.9));
      return {
        time,
        hits: hits.filter((h) => h.t >= 0.12 && h.t <= time - 0.6 && h.s >= 0.15),
        ace: kill >= MAX_KILL,
        glow: (PACKS.find((p) => p.id === look) || {}).glow || EGG_GLOW
      };
    }

    const calm = () => { try { return typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches; } catch (_) { return false; } };
    function frames({ time, hits, glow, ace }) {
      const at = (t) => Math.min(1, Math.max(0, t / time));
      const halo = (bright, blur, alpha) => `brightness(${bright}) drop-shadow(0 0 ${blur}vh ${glow}${alpha})`;
      if (calm()) {
        const still = { transform: "none", filter: halo(1, 0.6, "59") };
        return {
          box: [
            { offset: 0, opacity: 0, transform: "none" },
            { offset: at(0.25), opacity: 1, transform: "none" },
            { offset: at(time - 0.48), opacity: 1, transform: "none", easing: "ease-in" },
            { offset: 1, opacity: 0, transform: "none" }
          ],
          pic: [{ offset: 0, ...still }, { offset: 1, ...still }]
        };
      }
      const box = [
        { offset: 0, opacity: 0, transform: `scale(${ace ? 1.75 : 1.5})`, easing: "cubic-bezier(.2, .8, .3, 1)" },
        { offset: at(0.13), opacity: 1, transform: "scale(.95)" },
        { offset: at(0.31), opacity: 1, transform: "scale(1)" },
        { offset: at(time - 0.48), opacity: 1, transform: "scale(1)", easing: "ease-in" },
        { offset: 1, opacity: 0, transform: "scale(.96)" }
      ];
      const flash = [[0, ace ? 3 : 2.5, ace ? 2.8 : 2.2, 255], [0.13, 1.8, 1.6, 204], [0.31, 1, 0.6, 89]];
      const flashAt = (t) => {
        const j = flash.findIndex((p) => p[0] > t);
        if (j < 0) return flash[flash.length - 1];
        const p = flash[j - 1], q = flash[j];
        return p.map((v, m) => v + ((q[m] - v) * (t - p[0])) / (q[0] - p[0]));
      };
      const pic = [];
      for (let i = 0, n = Math.ceil(time * 100); i <= n; i++) {
        const t = Math.min(time, i / 100);
        let kick = 0;
        for (const h of hits) {
          const u = t - h.t;
          if (u >= 0) kick = Math.max(kick, Math.sqrt(Math.min(1, h.s / 0.6)) * (u < 0.035 ? Math.sin((u / 0.035) * Math.PI / 2) : Math.exp((0.035 - u) / 0.09)));
        }
        const [, bright, blur, alpha] = flashAt(t);
        pic.push({
          offset: t / time,
          transform: `scale(${(1 + 0.06 * kick).toFixed(4)})`,
          filter: halo(
            (bright + 0.6 * kick).toFixed(3),
            Math.max(blur, 0.6 + 1.2 * kick).toFixed(2),
            Math.round(Math.max(alpha, 89 + 141 * kick)).toString(16).padStart(2, "0")
          )
        });
      }
      const same = (a, b) => a.transform === b.transform && a.filter === b.filter;
      return { box, pic: pic.filter((f, i) => i === 0 || i === pic.length - 1 || !same(f, pic[i - 1]) || !same(f, pic[i + 1])) };
    }

    let bannerGen = 0;
    function showBanner(img, delay, fit) {
      if (!img) return;
      const gen = bannerGen, start = performance.now() + Math.max(0, delay) * 1000;
      setTimeout(() => {
        if (gen !== bannerGen || !running || !document.body) return;
        let box = document.getElementById(BANNER);
        if (!box) {
          box = document.createElement("div");
          box.id = BANNER;
          box.style.cssText = "position:fixed;left:50%;top:52vh;width:16vh;height:16vh;margin-left:-8vh;pointer-events:none;z-index:2147483000;opacity:0;";
          document.body.appendChild(box);
        }
        if (typeof box.replaceChildren === "function") box.replaceChildren(img);
        else { box.innerHTML = ""; box.appendChild(img); }
        if (typeof box.getAnimations === "function") box.getAnimations({ subtree: true }).forEach((a) => a.cancel());
        if (typeof box.animate === "function" && typeof img.animate === "function") {
          const { box: moves, pic } = frames(fit), timing = { duration: fit.time * 1000 };
          for (const a of [box.animate(moves, timing), img.animate(pic, timing)]) {
            try { a.startTime = start; } catch (_) {}
          }
        }
      }, Math.max(0, delay * 1000));
    }

    function hideBanner() {
      bannerGen++;
      const b = typeof document !== "undefined" ? document.getElementById(BANNER) : null;
      if (b) b.remove();
    }

    let warned = false;
    const failed = (err) => { if (!warned) { warned = true; warn("Couldn't get the kill's sound or banner ready:", err); } return null; };
    function onKill(streak) {
      const kill = Math.min(MAX_KILL, Math.max(1, Math.floor(streak) || 1)), { pack, volume } = saved, look = bannerFor(saved);
      const sndP = pack !== OFF && volume > 0 ? clips(pack).then((list) => clipFor(list, kill), failed) : null;
      const banP = look ? art(look).then((list) => (Array.isArray(list) ? list[kill - 1] : null), failed) : null;
      Promise.all([sndP, banP]).then(async ([buf, img]) => {
        if (!running) return;
        const fit = img && bannerFor(saved) === look ? fitFor(look, buf, kill) : null;
        const delay = buf && saved.pack === pack ? await play(buf, saved.volume) : 0;
        if (!running) return;
        if (fit && delay !== null) showBanner(img, delay, fit);
      });
    }

    // ---- Kill hook on vueApp.shellIngameNotification ----
    const MARK = Symbol.for("ssKillSounds.hook");
    let hooked = null;
    function hook() {
      const app = window.vueApp, cur = app && app.shellIngameNotification;
      if (typeof cur !== "function") return false;
      if (cur[MARK]) {
        cur[MARK].live = true;
        hooked = { app, orig: cur[MARK].orig, wrap: cur };
        return true;
      }
      const state = { live: true, orig: cur };
      const wrap = function (item) {
        if (state.live && running && item && item.type === 0) {
          try { onKill(Number(item.streak) || 1); } catch (err) { warn(err); }
        }
        return cur.apply(this, arguments);
      };
      wrap[MARK] = state;
      try { app.shellIngameNotification = wrap; } catch (_) { return false; }
      if (app.shellIngameNotification !== wrap) return false;
      hooked = { app, orig: cur, wrap };
      return true;
    }

    function unhook() {
      if (!hooked) return;
      const { app, orig, wrap } = hooked;
      hooked = null;
      wrap[MARK].live = false;
      try { if (app.shellIngameNotification === wrap) app.shellIngameNotification = orig; } catch (_) {}
    }

    // ---- Optional in-game Settings -> Speaker Tab integration (#settings_misc) ----
    const CELL = "ss-kill-sounds";
    const WIDE = ":scope > #ss-gun-sounds, :scope > #ss-smoke-logo-cell";
    let ui = null, pending = null, testKill = 0, customNames = [];
    let pendingFiles = null, fileGen = 0;
    const names = () => (pendingFiles ? pendingFiles.names : customNames);

    const CHEVRON = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 9 9'%3E%3Cpath d='M.9 2.5 4.5 6.5 8.1 2.5' fill='none' stroke='%23000' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E")`;
    const CSS = `
#${CELL} { min-width: 0; }
#settings_misc.settings-columns > .f_col:has(> #ss-kill-sounds, > #ss-smoke-logo-cell) { grid-row: span 2; }
#settings_misc.settings-columns:has(> .f_col > #ss-kill-sounds, > .f_col > #ss-smoke-logo-cell) { grid-template-rows: auto 1fr; }
#settings_misc.settings-tab-hidden #${CELL} { display: none; }
#${CELL} .f_row { align-items: center; }
#${CELL} select, #${CELL} input[type=range] { min-width: 0; }
#${CELL} select { flex: 1 1 auto; }
#${CELL} .ss_button, #${CELL} label { flex: none; }
#${CELL} .ss_button:disabled { opacity: .5; cursor: default; }
#${CELL} .ssks-note { margin: 0 0 var(--ss-space-md) var(--ss-space-sm); font-weight: 700; font-size: .8em; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
#${CELL} .ssks-note.ssks-error { color: var(--ss-red, #d15354) !important; }
#${CELL} optgroup { background: var(--ssks-bg); color: var(--ssks-accent); }
#${CELL} optgroup > option { color: var(--ssks-fg); }
@supports (appearance: base-select) {
  #${CELL} select, #${CELL} select::picker(select) { appearance: base-select; }
  #${CELL} select { align-items: center; padding-inline: calc(var(--ss-space-sm) + 4px) 0; }
  #${CELL} selectedcontent { flex: 1 1 auto; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  #${CELL} select::picker-icon { content: ""; flex: none; width: 9px; height: 9px; margin-inline: .3em 3px; background: currentColor; mask: ${CHEVRON} center / contain no-repeat; }
  #${CELL} select::picker(select) { margin-block: .2em; padding-block: .3em; max-block-size: min(18em, 45vh); font-size: .85em; border: var(--ss-common-border-width) solid var(--ssks-accent); border-radius: var(--ss-space-sm); background: var(--ssks-bg); color: var(--ssks-fg); box-shadow: .15em .15em .4em rgb(0 0 0 / .6); scrollbar-width: thin; scrollbar-color: var(--ssks-accent) transparent; }
  #${CELL} optgroup, #${CELL} option { font-size: inherit; }
  #${CELL} option { padding-block: .15em; line-height: 1.25; font-weight: 400; }
  #${CELL} option:hover { background: none; }
  #${CELL} option:focus { background: var(--ssks-accent); color: var(--ssks-bg); outline: none; }
  #${CELL} option::checkmark { color: var(--ssks-accent); }
  #${CELL} option:focus::checkmark { color: inherit; }
  #${CELL} hr { inline-size: auto; margin: .3em .5em; border: 0; border-block-start: 1px solid var(--ssks-accent); opacity: .45; }
}`;

    function el(tag, cls, text) {
      const e = document.createElement(tag);
      if (cls) e.className = cls;
      if (text != null) e.textContent = text;
      return e;
    }

    function injectUI() {
      try {
        const misc = document.getElementById("settings_misc");
        if (!misc) return;
        const grid = misc.classList && misc.classList.contains("settings-columns") ? misc : misc.querySelector(".display-grid");
        if (!grid || typeof Option === "undefined") return;
        if (ui) removeUI();
        const cell = el("div", "f_col");
        cell.id = CELL;
        const group = (label, list) => {
          const g = el("optgroup");
          g.label = label;
          for (const p of list) g.append(new Option(p.name, p.id));
          return g;
        };
        const select = el("select", "ss_select ss_marginright_sm");
        select.setAttribute("aria-label", "Kill sound pack");
        const face = el("button");
        face.type = "button";
        face.append(el("selectedcontent"));
        select.append(face, group("Sound packs", PACKS.filter((p) => !p.valorant)), group("Valorant", PACKS.filter((p) => p.valorant)), el("hr"), new Option("Your own sounds", CUSTOM), new Option("Off", OFF));
        const test = el("button", "ss_button btn_blue bevel_blue btn_sm", "Test");
        test.type = "button";
        test.title = "Plays kill 1, then 2, and so on up to 5, with its banner.";
        const banner = el("input");
        banner.type = "checkbox";
        const bannerLabel = el("label", "ss_checkbox label", "Kill Banner ");
        bannerLabel.title = "A banner for each kill pops up with its sound: the Valorant pack's own, or a cracked egg with the other packs.";
        bannerLabel.append(banner, el("span", "checkmark"));
        const bannerRow = el("div", "nowrap");
        bannerRow.append(bannerLabel);
        const range = el("input", "ss_slider");
        Object.assign(range, { type: "range", min: "0", max: "1", step: "0.01" });
        range.id = CELL + "-volume";
        range.setAttribute("aria-label", "Kill sound volume");
        const value = el("label", "ss_slider label text_blue4");
        value.htmlFor = range.id;
        const files = el("div", "f_row");
        const choose = el("button", "ss_button btn_blue bevel_blue btn_sm", "Choose files");
        choose.type = "button";
        choose.title = "Pick 1 to 5 sound files (MP3, OGG or WAV, up to 4 MB each). In name order they play for kills 1 to 5, and the last one repeats after that.";
        const note = el("span", "ssks-note text_blue4");
        const input = el("input");
        Object.assign(input, { type: "file", accept: "audio/*,.mp3,.ogg,.wav,.m4a,.webm", multiple: true, hidden: true });
        const row = (...kids) => { const r = el("div", "f_row"); r.append(...kids); return r; };
        files.append(choose, note, input);
        cell.append(el("h3", "margin-bottom-none h-short", "Kill Sounds"), row(select, test), row(range, value), files, bannerRow);

        const language = grid.matches && grid.matches(".settings-columns") && grid.querySelector(":scope > .f_col > #pickLanguage");
        const wide = grid.querySelector(WIDE);
        if (language) language.parentNode.append(cell);
        else if (wide) wide.before(cell);
        else grid.append(cell);

        let style = document.getElementById(CELL + "-style");
        if (!style) {
          style = el("style", null, CSS);
          style.id = CELL + "-style";
          (document.head || document.documentElement).append(style);
        }

        select.addEventListener("pointerdown", paint);
        select.addEventListener("keydown", paint);
        select.addEventListener("mousemove", (e) => {
          if (typeof HTMLOptionElement !== "undefined" && e.target instanceof HTMLOptionElement && e.target !== document.activeElement) {
            e.target.focus({ preventScroll: true });
          }
        });
        select.addEventListener("change", () => {
          pending.pack = select.value;
          testKill = 0;
          refresh();
          if (pending.pack === CUSTOM && !names().length) input.click();
          else if (pending.pack !== OFF) preview((testKill = 1));
        });
        range.addEventListener("input", () => {
          pending.volume = Math.min(1, Math.max(0, Number(range.value) || 0));
          value.textContent = String(Math.round(pending.volume * 100));
          range.setAttribute("aria-valuetext", value.textContent + "%");
        });
        range.addEventListener("change", () => preview(testKill || 1));
        test.addEventListener("click", () => preview((testKill = (testKill % MAX_KILL) + 1)));
        banner.addEventListener("change", () => {
          pending.banner = banner.checked;
          refresh();
          if (pending.banner) preview(testKill || 1);
        });
        choose.addEventListener("click", () => input.click());
        input.addEventListener("change", () => { const f = [...input.files]; input.value = ""; addFiles(f); });

        const me = { cell, select, test, range, value, files, choose, note, input, banner, io: null, shown: null };
        if (typeof IntersectionObserver === "function") {
          me.io = new IntersectionObserver((entries) => {
            const shown = entries[entries.length - 1].isIntersecting;
            if (ui !== me || shown === me.shown) return;
            me.shown = shown;
            revert({ ...saved });
            if (shown) paint();
          });
          me.io.observe(cell.closest("#settings") || grid);
        }
        ui = me;
        revert({ ...saved });
        paint();
      } catch (_) {}
    }

    function removeUI() {
      previewGen++;
      if (!ui) return;
      if (ui.io) ui.io.disconnect();
      ui.cell.remove();
      const st = document.getElementById(CELL + "-style");
      if (st) st.remove();
      ui = null;
      pendingFiles = null;
      fileGen++;
    }

    function paint() {
      if (!ui || typeof getComputedStyle !== "function") return;
      try {
        const { select, cell } = ui, vars = ["--ssks-bg", "--ssks-fg", "--ssks-accent"];
        const clear = (c) => /^transparent$|^rgba\(.*,\s*0(\.0+)?\)$|\/\s*0(\.0+)?\)$/.test(c);
        vars.forEach((v) => select.style.removeProperty(v));
        const opt = [...select.children].find((e) => e.tagName === "OPTION" && !e.selected);
        if (!opt) return;
        const o = getComputedStyle(opt), s = getComputedStyle(select);
        const values = [[o.backgroundColor, s.backgroundColor].find((c) => !clear(c)) || "#fff", o.color, s.borderTopColor];
        vars.forEach((v, i) => select.style.setProperty(v, values[i]));
        const game = [...cell.parentNode.querySelectorAll("select.ss_select")].find((e) => e !== select);
        if (game) select.style.fontFamily = getComputedStyle(game).fontFamily;
      } catch (_) {}
    }

    function revert(to) {
      previewGen++;
      pending = to;
      pendingFiles = null;
      fileGen++;
      testKill = 0;
      refresh();
    }

    function refresh() {
      if (!ui) return;
      const p = pending || saved, off = p.pack === OFF;
      ui.select.value = p.pack;
      ui.banner.checked = p.banner;
      ui.range.value = String(p.volume);
      ui.value.textContent = String(Math.round(p.volume * 100));
      ui.range.setAttribute("aria-valuetext", ui.value.textContent + "%");
      ui.test.disabled = off && !p.banner;
      ui.range.disabled = off;
      ui.files.style.display = p.pack === CUSTOM ? "" : "none";
      ui.choose.style.display = "";
      setNote();
    }

    function setNote(text, error, title = text) {
      if (!ui) return;
      const list = names(), n = list.length;
      ui.note.textContent = text || (n === 1 ? list[0] : n ? n + " sounds" : "No files yet");
      ui.note.title = text ? title : list.map((name, i) => `Kill ${i + 1}${i === n - 1 && n < MAX_KILL ? "+" : ""}: ${name}`).join("\n");
      ui.note.classList.toggle("ssks-error", !!error);
    }

    function showStatus(text, error = false, title = text) {
      if (!ui || (pending || saved).pack === CUSTOM) return;
      ui.files.style.display = text ? "" : "none";
      ui.choose.style.display = "none";
      if (text) setNote(text, error, title);
    }

    let previewGen = 0;
    function preview(kill, statusCallback) {
      const gen = ++previewGen, live = () => gen === previewGen && running;
      const s = pending || saved, { pack, volume } = s, look = bannerFor(s);
      let lost = false;
      const report = (txt, isErr) => {
        if (ui) showStatus(txt, isErr, txt);
        if (typeof statusCallback === "function") statusCallback(txt, isErr);
      };
      const sndP = pack !== OFF
        ? (pack === CUSTOM && pendingFiles ? Promise.resolve(pendingFiles.decoded) : clips(pack)).then((list) => {
            if (list && list.length) return clipFor(list, kill);
            if (live()) {
              if (ui) setNote("Choose files first", true, "Choose 1 to 5 sound files first.");
              if (typeof statusCallback === "function") statusCallback("Choose 1 to 5 audio files first.", true);
            }
            return null;
          }, (err) => {
            warn(err);
            if (pack === CUSTOM) {
              if (live()) {
                if (ui) setNote("Can't play your files", true, "Can't play your saved files. Choose them again.");
                if (typeof statusCallback === "function") statusCallback("Can't play saved files. Choose them again.", true);
              }
            } else lost = true;
            return null;
          })
        : null;
      const banP = look ? art(look).then((list) => (Array.isArray(list) ? list[kill - 1] : null), (err) => { warn(err); lost = true; return null; }) : null;
      const remote = VALORANT.has(pack);
      const slow = remote && setTimeout(() => { if (live()) report("Downloading Valorant pack...", false); }, 150);
      Promise.all([sndP, banP]).then(async ([buf, img]) => {
        if (slow) clearTimeout(slow);
        if (!live()) return;
        if (remote && (pending || saved).pack === pack) {
          const pName = (PACKS.find((p) => p.id === pack) || {}).name || pack;
          report(lost ? `Couldn't download ${pName}` : "", lost);
        } else if (!lost) {
          report("", false);
        }
        const fit = img ? fitFor(look, buf, kill) : null;
        const delay = buf ? await play(buf, volume) : 0;
        if (!live()) return;
        if (fit && delay !== null) showBanner(img, delay, fit);
      });
    }

    async function addFiles(picked) {
      const files = picked.filter((f) => f.size > 0).sort(byName).slice(0, MAX_FILES);
      if (!files.length) return;
      const gen = ++fileGen, big = files.find((f) => f.size > MAX_BYTES);
      if (big) return setNote("Too big: " + big.name, true, `${big.name} is too big. Files can be up to 4 MB.`);
      setNote("Loading...");
      try {
        const list = await Promise.all(files.map(async (f) => ({ name: f.name, data: await f.arrayBuffer() })));
        const decoded = await decodeAll(list);
        if (gen !== fileGen || !pending) return;
        pendingFiles = { list, names: list.map((f) => f.name), decoded };
        pending.pack = CUSTOM;
        refresh();
        preview((testKill = 1));
      } catch (err) {
        if (gen !== fileGen) return;
        if (err && err.note) return setNote(err.note, true, err.message);
        warn(err);
        setNote("Can't read those files", true, "Can't read those files. Try choosing them again.");
      }
    }

    function keepFiles() {
      if (!pendingFiles) return;
      const { list, decoded } = pendingFiles;
      customNames = pendingFiles.names;
      pendingFiles = null;
      cache.set(CUSTOM, Promise.resolve(decoded));
      warm(decoded);
      writeFiles(list).catch((err) => warn("Couldn't keep your files for next time:", err));
    }

    function onClick(e) {
      if (!ui || !pending || typeof Element === "undefined") return;
      const b = e.target instanceof Element && e.target.closest("#settings .grid-column-3-eq > button");
      if (!b) return;
      if (b.classList.contains("btn_green")) { keepFiles(); save(pending); }
      else if (b.classList.contains("btn_yolk")) revert({ ...DEFAULTS });
      else if (b.classList.contains("btn_red")) revert({ ...saved });
    }

    // ---- Lifecycle controlled strictly by Solas Fun-tab toggle ----
    let running = false, timer = 0, readyTimer = 0;
    function tick() {
      if (!running) return;
      if (!hooked || hooked.app !== window.vueApp) hook();
      if (!ui || (ui.cell && !ui.cell.isConnected)) injectUI();
    }

    function start() {
      if (running) return;
      running = true;
      if (typeof document !== "undefined" && document.addEventListener) {
        document.addEventListener("click", onClick, true);
      }
      tick();
      timer = setInterval(tick, 1000);
      readyTimer = setTimeout(() => {
        readyTimer = 0;
        if (running) getReady();
      }, 1500);
      readNames().then((n) => {
        customNames = n;
        setNote();
        if (solasSyncFn) solasSyncFn();
      }, () => {});
    }

    function stop() {
      if (!running) return;
      running = false;
      if (timer) { clearInterval(timer); timer = 0; }
      if (readyTimer) { clearTimeout(readyTimer); readyTimer = 0; }
      if (typeof document !== "undefined" && document.removeEventListener) {
        document.removeEventListener("click", onClick, true);
      }
      unhook();
      removeUI();
      previewGen++;
      quiet();
      hideBanner();
      revokeArtUrls();
      warmTimers.forEach(clearTimeout);
      warmTimers.clear();
      if (own) {
        try { own.ctx.close().catch(() => {}); } catch (_) {}
        own = null;
      }
      lastCtx = null;
    }

    function getReady() {
      if (saved.pack !== OFF) clips(saved.pack).catch(warn);
      const look = bannerFor(saved);
      if (look) art(look).catch(warn);
    }

    window.ssKillSounds = {
      version: VERSION,
      packs: [...PACKS.map((p) => p.id), CUSTOM, OFF],
      settings: () => ({ ...saved }),
      set(s) {
        save({ ...saved, ...s });
        revert({ ...saved });
        return { ...saved };
      },
      play: (kill = 1) => onKill(kill),
      render: (pack, kill) => renderKill(pack, Math.min(MAX_KILL, Math.max(1, kill | 0))),
      status: () => ({
        running,
        hooked: !!hooked,
        settingsShown: !!(ui && ui.cell && ui.cell.isConnected),
        packsInMemory: [...cache.keys()],
        bannersInMemory: [...arts.keys()]
      })
    };

    // ---- Register selectable Fun Tab mod + full Solas drawer controls ----
    R.registerMod({
      id: "valorant-kill-sounds",
      section: "fun",
      name: "Valorant Kill Sounds & Banners",
      description: "Climbing 1-to-5 streak kill sounds and beat-synced glowing kill banners (5 synth packs, 15 Valorant skin packs, or custom audio files).",
      defaultEnabled: false,
      defaultBind: "",
      onEnable: () => start(),
      onDisable: () => stop(),
      renderCustomPanel(container, mod) {
        const wrap = document.createElement("div");
        wrap.className = "sh-subpanel";
        const synthOpts = PACKS.filter((p) => !p.valorant).map((p) => `<option value="${p.id}">${p.name}</option>`).join("");
        const valoOpts = PACKS.filter((p) => p.valorant).map((p) => `<option value="${p.id}">${p.name}</option>`).join("");
        wrap.innerHTML = `
          <div style="font-size:11px;color:var(--solas-muted);margin-bottom:8px;">Plays a climbing sound and beat-synced banner on kills 1-5 (by Virojet). Resets on death or round switch.</div>
          <div style="display:flex;gap:6px;align-items:center;margin-bottom:8px;">
            <select id="sh-vks-pack" class="sh-input" style="flex:1;min-width:0;">
              <optgroup label="Built-In Synth Packs">${synthOpts}</optgroup>
              <optgroup label="Valorant Skin Packs">${valoOpts}</optgroup>
              <optgroup label="Custom / Silent">
                <option value="custom">Your Own Audio Files</option>
                <option value="off">Sound Off (Banner Only)</option>
              </optgroup>
            </select>
            <button type="button" class="sh-btn sh-btn-sm sh-btn-gold" id="sh-vks-test">Test Kill 1-5</button>
          </div>
          <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:8px;">
            <span style="font-size:11.5px;color:var(--solas-muted);">Kill Sound Volume</span>
            <div style="display:flex;align-items:center;gap:8px;">
              <input id="sh-vks-vol" type="range" min="0" max="100" step="1" style="width:120px;">
              <span id="sh-vks-vol-lbl" style="min-width:34px;text-align:right;font-family:'JetBrains Mono',monospace;font-size:11px;color:var(--solas-accent);"></span>
            </div>
          </div>
          <label style="display:flex;align-items:center;justify-content:space-between;gap:10px;font-size:11.5px;color:var(--solas-muted);margin-bottom:8px;cursor:pointer;">
            <span>Show Glowing Kill Banner</span>
            <input id="sh-vks-banner" type="checkbox">
          </label>
          <div id="sh-vks-custom-row" style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
            <button type="button" class="sh-btn sh-btn-sm" id="sh-vks-choose">Choose Audio Files (1-5)</button>
            <input id="sh-vks-files" type="file" accept="audio/*,.mp3,.ogg,.wav,.m4a,.webm" multiple style="display:none;">
            <span id="sh-vks-status" style="font-size:11px;color:var(--solas-muted);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;flex:1;"></span>
          </div>
        `;
        container.appendChild(wrap);

        const packSel = wrap.querySelector("#sh-vks-pack");
        const testBtn = wrap.querySelector("#sh-vks-test");
        const volRng = wrap.querySelector("#sh-vks-vol");
        const volLbl = wrap.querySelector("#sh-vks-vol-lbl");
        const banChk = wrap.querySelector("#sh-vks-banner");
        const customRow = wrap.querySelector("#sh-vks-custom-row");
        const chooseBtn = wrap.querySelector("#sh-vks-choose");
        const filesInp = wrap.querySelector("#sh-vks-files");
        const statusEl = wrap.querySelector("#sh-vks-status");

        const setSolasStatus = (txt, isErr) => {
          statusEl.textContent = txt || "";
          statusEl.style.color = isErr ? "#f87171" : "var(--solas-muted)";
        };

        const syncPanel = () => {
          packSel.value = saved.pack;
          const pct = Math.round(saved.volume * 100);
          volRng.value = String(pct);
          volRng.disabled = saved.pack === OFF;
          volLbl.textContent = pct + "%";
          banChk.checked = saved.banner;
          testBtn.disabled = saved.pack === OFF && !saved.banner;
          customRow.style.display = saved.pack === CUSTOM ? "flex" : "none";
          if (saved.pack === CUSTOM) {
            const list = customNames;
            setSolasStatus(list.length === 1 ? list[0] : list.length ? `${list.length} custom sounds loaded` : "No files chosen yet", false);
          } else {
            setSolasStatus("", false);
          }
        };
        solasSyncFn = syncPanel;
        syncPanel();

        const ensureActive = () => {
          if (!mod.enabled) R.setEnabled("valorant-kill-sounds", true, true);
          if (!running) start();
        };

        const runPreview = (kill) => {
          ensureActive();
          revert({ ...saved });
          preview(kill, (txt, isErr) => {
            if (saved.pack !== CUSTOM && statusEl) {
              customRow.style.display = txt ? "flex" : "none";
              setSolasStatus(txt, isErr);
            }
          });
        };

        packSel.onchange = () => {
          const nextPack = packSel.value;
          save({ ...saved, pack: nextPack });
          revert({ ...saved });
          if (nextPack === CUSTOM && !customNames.length) {
            syncPanel();
            filesInp.click();
          } else if (nextPack !== OFF) {
            runPreview((testKill = 1));
          }
        };

        volRng.oninput = () => {
          const pct = Math.min(100, Math.max(0, Number(volRng.value) || 0));
          volLbl.textContent = pct + "%";
          save({ ...saved, volume: pct / 100 });
          revert({ ...saved });
        };

        banChk.onchange = () => {
          save({ ...saved, banner: banChk.checked });
          revert({ ...saved });
          if (banChk.checked) runPreview(testKill || 1);
        };

        testBtn.onclick = () => {
          testKill = (testKill % MAX_KILL) + 1;
          runPreview(testKill);
        };

        chooseBtn.onclick = () => filesInp.click();
        filesInp.onchange = async () => {
          const picked = [...(filesInp.files || [])].filter((f) => f.size > 0).sort(byName).slice(0, MAX_FILES);
          filesInp.value = "";
          if (!picked.length) return;
          const big = picked.find((f) => f.size > MAX_BYTES);
          if (big) {
            setSolasStatus(`Too big: ${big.name} (max 4 MB)`, true);
            return;
          }
          setSolasStatus("Decoding audio...", false);
          try {
            const list = await Promise.all(picked.map(async (f) => ({ name: f.name, data: await f.arrayBuffer() })));
            const decoded = await decodeAll(list);
            await writeFiles(list);
            customNames = list.map((f) => f.name);
            cache.set(CUSTOM, Promise.resolve(decoded));
            warm(decoded);
            save({ ...saved, pack: CUSTOM });
            revert({ ...saved });
            runPreview((testKill = 1));
          } catch (err) {
            setSolasStatus((err && err.note) || "Couldn't load those audio files.", true);
          }
        };
      }
    });
  })();
})();
