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

  function triggerPopupByIds(ids) {
    const cat = window.extern && window.extern.catalog;
    const vue = window.vueApp;
    if (!cat || typeof cat.findItemById !== "function" || !vue || typeof vue.showGiveStuffPopup !== "function") {
      if (window.__shToast) window.__shToast("Catalog not ready yet — wait for the Shell Shockers home menu to load.", { type: "warn" });
      return 0;
    }
    const items = [];
    for (const raw of ids) {
      const id = Number(raw);
      if (!Number.isFinite(id)) continue;
      const item = cat.findItemById(id);
      if (item) items.push(item);
    }
    if (!items.length) {
      if (window.__shToast) window.__shToast("No matching catalog items found for those IDs.", { type: "err" });
      return 0;
    }
    vue.showGiveStuffPopup("p_give_stuff_title", null, items);
    if (window.__shToast) window.__shToast(`Showing visual popup for ${items.length} item${items.length > 1 ? "s" : ""}!`, { type: "ok" });
    return items.length;
  }

  window.__shTriggerItemPopup = triggerPopupByIds;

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
})();
