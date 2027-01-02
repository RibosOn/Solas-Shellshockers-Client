// 09-mods-shell-helper.js — Shell Helper Section (Item Organizer, Loadout Saver, Population & Mirrors)

(function () {
  const R = window.ShellHelperRegistry;
  const DEFAULT_CDN = "https://x.yolkbot.xyz";
  const DEFAULT_FIREBASE_KEY = "AIzaSyDP4SIjKaw6A4c-zvfYxICpbEjn1rRnN50";

  function getAssetCdn() {
    return (window.__shLSRead("sh-asset-cdn", DEFAULT_CDN) || DEFAULT_CDN).replace(/\/+$/, "");
  }

  // Bounded 48x48 compressed thumbnail cache for Item Organizer (zero full-res bitmaps in RAM)
  const ORG_THUMB_CACHE = new Map();
  let orgThumbCanvas = null;
  let orgThumbCtx = null;

  function compressOrganizerThumb(url, imgEl) {
    if (!imgEl) return;
    if (ORG_THUMB_CACHE.has(url)) {
      imgEl.src = ORG_THUMB_CACHE.get(url);
      return;
    }
    if (typeof Image !== "function") {
      imgEl.src = url;
      return;
    }
    const tmp = new Image();
    tmp.crossOrigin = "anonymous";
    tmp.decoding = "async";
    tmp.onload = () => {
      try {
        if (!orgThumbCanvas) {
          orgThumbCanvas = document.createElement("canvas");
          orgThumbCtx = orgThumbCanvas.getContext("2d");
        }
        orgThumbCanvas.width = 48;
        orgThumbCanvas.height = 48;
        orgThumbCtx.clearRect(0, 0, 48, 48);
        const s = Math.min(48 / tmp.naturalWidth, 48 / tmp.naturalHeight);
        const w = Math.max(1, Math.round(tmp.naturalWidth * s));
        const h = Math.max(1, Math.round(tmp.naturalHeight * s));
        orgThumbCtx.drawImage(tmp, (48 - w) >> 1, (48 - h) >> 1, w, h);
        let uri = orgThumbCanvas.toDataURL("image/webp", 0.62);
        if (!uri || uri.length < 30) uri = orgThumbCanvas.toDataURL("image/png");
        if (ORG_THUMB_CACHE.size > 160) ORG_THUMB_CACHE.delete(ORG_THUMB_CACHE.keys().next().value);
        ORG_THUMB_CACHE.set(url, uri);
        imgEl.src = uri;
      } catch (_) {
        imgEl.src = url;
      }
      tmp.src = "";
    };
    tmp.onerror = () => { imgEl.style.display = "none"; };
    tmp.src = url;
  }

  window.__shClearThumbCaches = function () {
    ORG_THUMB_CACHE.clear();
  };

  // ---------------------------------------------------------------------------
  // 1. Shell Helper Item Organizer
  // ---------------------------------------------------------------------------
  let cachedItems = [];
  let itemsLoading = false;

  async function ensureCatalogItems() {
    const cat = window.extern && window.extern.catalog;
    if (cat) {
      const arr = cat.items || cat.allItems;
      if (Array.isArray(arr) && arr.length) {
        cachedItems = arr;
        return cachedItems;
      }
      if (typeof cat.findItemById === "function" && !cachedItems.length) {
        const scanned = [];
        for (let id = 1000; id <= 5000; id++) {
          const it = cat.findItemById(id);
          if (it) scanned.push(it);
        }
        for (let id = 15000; id <= 16200; id++) {
          const it = cat.findItemById(id);
          if (it) scanned.push(it);
        }
        if (scanned.length) {
          cachedItems = scanned;
          return cachedItems;
        }
      }
    }
    if (cachedItems.length || itemsLoading) return cachedItems;
    itemsLoading = true;
    try {
      const res = await fetch(getAssetCdn() + "/data/items.json?ftc=1");
      if (res.ok) {
        const data = await res.json();
        if (Array.isArray(data)) cachedItems = data;
      }
    } catch (e) {
      window.__shErr("sh.items", e);
    } finally {
      itemsLoading = false;
    }
    return cachedItems;
  }

  function getFavorites() {
    const arr = window.__shLSJson("sh-item-favorites", []);
    return new Set(Array.isArray(arr) ? arr : []);
  }
  function saveFavorites(set) {
    window.__shLSWrite("sh-item-favorites", JSON.stringify(Array.from(set)), "sh.favs");
  }
  function getFolders() {
    const obj = window.__shLSJson("sh-item-folders", { "Comp Dream Loadout": [3112, 3068, 1435, 2560] });
    return obj && typeof obj === "object" ? obj : {};
  }
  function saveFolders(obj) {
    window.__shLSWrite("sh-item-folders", JSON.stringify(obj), "sh.folders");
  }

  R.registerMod({
    id: "sh-item-organizer",
    section: "shell_helper",
    name: "Shell Helper Item Organizer",
    description: "Browse, search, favorite, and organize items into folders with 1-click Popup preview.",
    defaultEnabled: true,
    defaultBind: "",
    showInArray: false,
    renderCustomPanel(container) {
      const wrap = document.createElement("div");
      wrap.className = "sh-subpanel";
      wrap.innerHTML = `
        <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px;">
          <input id="sh-org-search" class="sh-input" placeholder="Search items by name, tag, or #ID..." style="flex:1;min-width:160px;">
          <select id="sh-org-slot" class="sh-input" style="width:120px;">
            <option value="ALL">All Slots</option>
            <option value="FAV">Favorites</option>
            <option value="Primary">Primary</option>
            <option value="Secondary">Secondary</option>
            <option value="Hat">Hat</option>
            <option value="Stamp">Stamp</option>
            <option value="Grenade">Grenade</option>
            <option value="Melee">Melee</option>
          </select>
        </div>
        <div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap;margin-bottom:8px;">
          <select id="sh-org-folder" class="sh-input" style="flex:1;"></select>
          <button type="button" class="sh-btn sh-btn-sm" id="sh-org-new-folder">+ Folder</button>
          <button type="button" class="sh-btn sh-btn-sm sh-btn-gold" id="sh-org-view-folder">Show Folder</button>
          <button type="button" class="sh-btn sh-btn-sm" id="sh-org-popup-folder">Popup Folder</button>
        </div>
        <div id="sh-org-grid" style="display:grid;grid-template-columns:repeat(auto-fill,minmax(175px,1fr));gap:6px;max-height:min(34vh,360px);overflow-y:auto;padding-right:4px;"></div>
      `;
      container.appendChild(wrap);

      const searchEl = wrap.querySelector("#sh-org-search");
      const slotEl = wrap.querySelector("#sh-org-slot");
      const folderEl = wrap.querySelector("#sh-org-folder");
      const gridEl = wrap.querySelector("#sh-org-grid");
      let folderFilterActive = false;

      function refreshFolderDropdown() {
        const folders = getFolders();
        const prev = folderEl.value;
        folderEl.innerHTML = Object.keys(folders).map((n) => `<option value="${n}">${n} (${folders[n].length})</option>`).join("");
        if (prev && folders[prev]) folderEl.value = prev;
      }

      function renderGrid() {
        const q = searchEl.value.trim().toLowerCase();
        const slot = slotEl.value;
        const favs = getFavorites();
        const folders = getFolders();
        const activeFolderIds = folderFilterActive ? new Set(folders[folderEl.value] || []) : null;

        if (!cachedItems.length) {
          gridEl.innerHTML = `<div style="grid-column:1/-1;color:#93a9c4;font-size:12px;padding:12px;text-align:center;">Loading Shell Helper catalog...</div>`;
          return;
        }

        const filtered = cachedItems.filter((it) => {
          if (!it) return false;
          if (activeFolderIds && !activeFolderIds.has(it.id)) return false;
          if (slot === "FAV" && !favs.has(it.id)) return false;
          if (slot !== "ALL" && slot !== "FAV" && it.item_type_name !== slot) return false;
          if (!q) return true;
          const hay = `${it.name || ""} ${it.id} ${(it.item_data && it.item_data.tags || []).join(" ")}`.toLowerCase();
          return hay.includes(q);
        }).slice(0, 60);

        if (!filtered.length) {
          gridEl.innerHTML = `<div style="grid-column:1/-1;color:#93a9c4;font-size:12px;padding:12px;text-align:center;">No matching items.</div>`;
          return;
        }

        const cdn = getAssetCdn();
        gridEl.innerHTML = "";
        filtered.forEach((it) => {
          const isFav = favs.has(it.id);
          const card = document.createElement("div");
          card.style.cssText = "background:rgba(12,18,30,0.85);border:1px solid rgba(255,255,255,0.1);border-radius:8px;padding:7px;display:flex;flex-direction:column;gap:5px;";
          card.innerHTML = `
            <div style="display:flex;align-items:center;gap:7px;">
              <img class="sh-org-thumb" width="32" height="32" style="width:32px;height:32px;object-fit:contain;background:rgba(255,255,255,0.05);border-radius:6px;" decoding="async" loading="lazy">
              <div style="min-width:0;flex:1;">
                <div style="font-size:12px;font-weight:800;color:#eef4ff;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;" title="${it.name}">${it.name}</div>
                <div style="font-size:10px;color:#8fa6c2;">#${it.id} • ${it.item_type_name || "Item"}</div>
              </div>
              <button type="button" class="sh-org-fav" style="background:none;border:0;cursor:pointer;font-size:12px;font-weight:700;color:${isFav ? "var(--solas-accent,#ededf0)" : "var(--solas-dim,#6b6b76)"};" title="Favorite">${isFav ? "Saved" : "Save"}</button>
            </div>
            <div style="display:flex;gap:4px;">
              <button type="button" class="sh-btn sh-btn-xs sh-org-pop" style="flex:1;">Popup</button>
              <button type="button" class="sh-btn sh-btn-xs sh-org-add" style="flex:1;" title="Add/Remove from selected folder">+Folder</button>
            </div>
          `;
          compressOrganizerThumb(`${cdn}/items/${it.id}.png`, card.querySelector(".sh-org-thumb"));
          card.querySelector(".sh-org-fav").onclick = () => {
            const f = getFavorites();
            if (f.has(it.id)) f.delete(it.id); else f.add(it.id);
            saveFavorites(f);
            renderGrid();
          };
          card.querySelector(".sh-org-pop").onclick = () => window.__shTriggerItemPopup && window.__shTriggerItemPopup([it.id]);
          card.querySelector(".sh-org-add").onclick = () => {
            const flds = getFolders();
            const fn = folderEl.value;
            if (!fn) return;
            flds[fn] = flds[fn] || [];
            const idx = flds[fn].indexOf(it.id);
            if (idx >= 0) {
              flds[fn].splice(idx, 1);
              if (window.__shToast) window.__shToast(`Removed ${it.name} from "${fn}"`);
            } else {
              flds[fn].push(it.id);
              if (window.__shToast) window.__shToast(`Added ${it.name} to "${fn}"`, { type: "ok" });
            }
            saveFolders(flds);
            refreshFolderDropdown();
            if (folderFilterActive) renderGrid();
          };
          gridEl.appendChild(card);
        });
      }

      refreshFolderDropdown();
      searchEl.addEventListener("input", () => { folderFilterActive = false; renderGrid(); });
      slotEl.addEventListener("change", () => { folderFilterActive = false; renderGrid(); });
      wrap.querySelector("#sh-org-new-folder").onclick = () => {
        const name = prompt("New loadout folder name:");
        if (!name || !name.trim()) return;
        const flds = getFolders();
        if (!flds[name.trim()]) flds[name.trim()] = [];
        saveFolders(flds);
        refreshFolderDropdown();
        folderEl.value = name.trim();
      };
      wrap.querySelector("#sh-org-view-folder").onclick = () => {
        folderFilterActive = !folderFilterActive;
        wrap.querySelector("#sh-org-view-folder").textContent = folderFilterActive ? "Show All" : "Show Folder";
        renderGrid();
      };
      wrap.querySelector("#sh-org-popup-folder").onclick = () => {
        const ids = getFolders()[folderEl.value] || [];
        if (window.__shTriggerItemPopup) window.__shTriggerItemPopup(ids);
      };

      ensureCatalogItems().then(renderGrid);
    }
  });

  // ---------------------------------------------------------------------------
  // 2. Loadout Saver (Credits: IR / quackshot)
  // ---------------------------------------------------------------------------
  const LOADOUT_STORE_KEY = "sh-saved-loadouts-v1";

  function getSavedLoadouts() {
    const arr = window.__shLSJson(LOADOUT_STORE_KEY, []);
    return Array.isArray(arr) ? arr : [];
  }
  function setSavedLoadouts(arr) {
    window.__shLSWrite(LOADOUT_STORE_KEY, JSON.stringify(arr), "sh.loadouts");
  }

  function normalizeLoadout(raw) {
    if (!raw || typeof raw !== "object") return null;
    const src = raw.loadout && typeof raw.loadout === "object" ? raw.loadout : raw;
    return {
      classIdx: Number.isFinite(Number(src.classIdx)) ? Number(src.classIdx) : 0,
      hatId: Number.isFinite(Number(src.hatId)) ? Number(src.hatId) : 0,
      stampId: Number.isFinite(Number(src.stampId)) ? Number(src.stampId) : 0,
      stampPositionX: Number.isFinite(Number(src.stampPositionX)) ? Number(src.stampPositionX) : 0,
      stampPositionY: Number.isFinite(Number(src.stampPositionY)) ? Number(src.stampPositionY) : 0,
      grenadeId: Number.isFinite(Number(src.grenadeId)) ? Number(src.grenadeId) : 0,
      meleeId: Number.isFinite(Number(src.meleeId)) ? Number(src.meleeId) : 0,
      colorIdx: Number.isFinite(Number(src.colorIdx)) ? Number(src.colorIdx) : 0,
      primaryId: Array.isArray(src.primaryId) ? src.primaryId.slice(0, 7).map((n) => Number(n) || 0) : [],
      secondaryId: Array.isArray(src.secondaryId) ? src.secondaryId.slice(0, 7).map((n) => Number(n) || 0) : []
    };
  }

  function readLiveLoadout() {
    const candidates = [
      window.__shLastLoadout,
      window.vueData && window.vueData.loadout,
      window.vueApp && window.vueApp.$data && window.vueApp.$data.loadout,
      window.extern && window.extern.account && window.extern.account.loadout
    ];
    for (const c of candidates) {
      if (c && typeof c === "object") return normalizeLoadout(c);
    }
    return null;
  }

  function readLiveAuth() {
    const auth = typeof __solasSvcPrivate !== "undefined" ? __solasSvcPrivate : {};
    const firebaseId =
      auth.firebaseId ||
      (window.vueData && window.vueData.firebaseId) ||
      (window.vueApp && window.vueApp.$data && window.vueApp.$data.firebaseId) ||
      (window.firebase && window.firebase.auth && window.firebase.auth().currentUser && window.firebase.auth().currentUser.uid) ||
      "";
    const sessionId =
      auth.sessionId ||
      (window.vueData && window.vueData.sessionId) ||
      (window.vueApp && window.vueApp.$data && window.vueApp.$data.sessionId) ||
      (window.extern && window.extern.sessionId) ||
      "";
    return { firebaseId: String(firebaseId || ""), sessionId: String(sessionId || "") };
  }

  function buildSaveLoadoutPacket(loadout) {
    const { firebaseId, sessionId } = readLiveAuth();
    return {
      cmd: "saveLoadout",
      firebaseId,
      save: true,
      loadout: normalizeLoadout(loadout),
      sessionId
    };
  }

  function equipSavedLoadout(preset) {
    const packet = buildSaveLoadoutPacket(preset.loadout);
    const ws = typeof __solasSvcPrivate !== "undefined" ? __solasSvcPrivate.ws : null;
    let sent = false;
    if (ws && ws.readyState === 1 && packet.firebaseId && packet.sessionId) {
      try {
        ws.send(JSON.stringify(packet));
        sent = true;
      } catch (e) {
        window.__shErr("loadout.send", e);
      }
    }
    try {
      if (window.vueData && window.vueData.loadout && typeof window.vueData.loadout === "object") {
        Object.assign(window.vueData.loadout, packet.loadout);
      }
      if (window.vueApp && window.vueApp.$data && window.vueApp.$data.loadout) {
        Object.assign(window.vueApp.$data.loadout, packet.loadout);
      }
    } catch (_) {}
    if (sent) {
      if (window.__shToast) window.__shToast(`Equipped loadout "${preset.name}"!`, { type: "ok" });
    } else {
      if (window.__shToast) window.__shToast(`Applied locally — sign in & change an item once to capture live Services WS session.`, { type: "warn" });
    }
    return packet;
  }

  window.__shLoadoutSaver = {
    getSaved: getSavedLoadouts,
    buildPacket: buildSaveLoadoutPacket,
    equip: equipSavedLoadout,
    readLiveLoadout
  };

  R.registerMod({
    id: "sh-loadout-saver",
    section: "shell_helper",
    name: "Loadout Saver",
    description: "Save, manage & instantly equip Shell Shockers loadouts (Credits: IR / quackshot).",
    defaultEnabled: true,
    defaultBind: "",
    showInArray: false,
    renderCustomPanel(container) {
      const wrap = document.createElement("div");
      wrap.className = "sh-subpanel";
      wrap.innerHTML = `
        <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;padding:7px 10px;border-radius:7px;background:rgba(245,158,11,0.08);border:1px solid rgba(245,158,11,0.28);margin-bottom:8px;">
          <div style="font-size:11.5px;color:#fcd34d;font-weight:700;">Credits: IR / quackshot</div>
          <span id="sh-lo-status" style="font-size:10.5px;font-family:'JetBrains Mono',monospace;color:var(--solas-muted);"></span>
        </div>
        <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px;">
          <input id="sh-lo-name" class="sh-input" placeholder="Preset name (e.g. Main Comp)" style="flex:1;min-width:150px;">
          <button type="button" class="sh-btn sh-btn-sm sh-btn-gold" id="sh-lo-save">Save Current Loadout</button>
          <button type="button" class="sh-btn sh-btn-sm" id="sh-lo-import">Import JSON</button>
        </div>
        <div id="sh-lo-list" style="display:flex;flex-direction:column;gap:5px;max-height:240px;overflow-y:auto;"></div>
      `;
      container.appendChild(wrap);

      const statusEl = wrap.querySelector("#sh-lo-status");
      const nameEl = wrap.querySelector("#sh-lo-name");
      const listEl = wrap.querySelector("#sh-lo-list");

      function updateStatus() {
        const auth = readLiveAuth();
        const wsRef = typeof __solasSvcPrivate !== "undefined" ? __solasSvcPrivate.ws : null;
        const wsReady = !!(wsRef && wsRef.readyState === 1);
        const live = readLiveLoadout();
        if (wsReady && auth.firebaseId && auth.sessionId) {
          statusEl.textContent = "Services WS Connected · Auth Ready";
          statusEl.style.color = "#4ade80";
        } else if (live) {
          statusEl.textContent = "Loadout Captured · Waiting for WS";
          statusEl.style.color = "#fbbf24";
        } else {
          statusEl.textContent = "Waiting for session (equip/save once in-game)";
          statusEl.style.color = "var(--solas-muted)";
        }
      }

      function renderList() {
        updateStatus();
        const items = getSavedLoadouts();
        listEl.innerHTML = "";
        if (!items.length) {
          const empty = document.createElement("div");
          empty.style.cssText = "font-size:11px;color:var(--solas-muted);padding:10px;text-align:center;";
          empty.textContent = "No saved loadouts yet. Equip your favorite setup and click Save Current Loadout, or Import JSON.";
          listEl.appendChild(empty);
          return;
        }
        items.forEach((p, idx) => {
          const row = document.createElement("div");
          row.style.cssText = "display:flex;align-items:center;justify-content:space-between;gap:8px;padding:7px 10px;border-radius:7px;background:rgba(255,255,255,0.03);border:1px solid var(--solas-border);";
          const lo = p.loadout || {};
          const info = document.createElement("div");
          info.style.cssText = "min-width:0;flex:1;";
          const title = document.createElement("div");
          title.style.cssText = "font-size:12.5px;font-weight:600;color:var(--solas-text);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;";
          title.textContent = p.name;
          const sub = document.createElement("div");
          sub.style.cssText = "font-size:10px;color:var(--solas-muted);font-family:'JetBrains Mono',monospace;";
          sub.textContent = `class:${lo.classIdx ?? 0} hat:${lo.hatId ?? 0} stamp:${lo.stampId ?? 0} melee:${lo.meleeId ?? 0} gren:${lo.grenadeId ?? 0}`;
          info.append(title, sub);

          const btns = document.createElement("div");
          btns.style.cssText = "display:flex;gap:4px;flex:none;";
          const eqBtn = document.createElement("button");
          eqBtn.type = "button";
          eqBtn.className = "sh-btn sh-btn-xs sh-btn-gold";
          eqBtn.textContent = "Equip";
          eqBtn.onclick = () => equipSavedLoadout(p);

          const cpBtn = document.createElement("button");
          cpBtn.type = "button";
          cpBtn.className = "sh-btn sh-btn-xs";
          cpBtn.textContent = "Copy";
          cpBtn.onclick = () => {
            const json = JSON.stringify(buildSaveLoadoutPacket(p.loadout), null, 2);
            if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(json).catch(() => {});
            if (window.__shToast) window.__shToast("Loadout JSON copied to clipboard.", { type: "ok" });
          };

          const delBtn = document.createElement("button");
          delBtn.type = "button";
          delBtn.className = "sh-btn sh-btn-xs";
          delBtn.textContent = "Delete";
          delBtn.onclick = () => {
            const next = getSavedLoadouts();
            next.splice(idx, 1);
            setSavedLoadouts(next);
            renderList();
          };

          btns.append(eqBtn, cpBtn, delBtn);
          row.append(info, btns);
          listEl.appendChild(row);
        });
      }

      wrap.querySelector("#sh-lo-save").onclick = () => {
        const live = readLiveLoadout();
        if (!live) {
          if (window.__shToast) window.__shToast("No live loadout captured yet — change a skin in-game once or use Import JSON.", { type: "warn" });
          return;
        }
        const name = (nameEl.value || "").trim() || `Loadout ${getSavedLoadouts().length + 1}`;
        const list = getSavedLoadouts();
        list.push({ name, loadout: live, savedAt: Date.now() });
        setSavedLoadouts(list);
        nameEl.value = "";
        renderList();
        if (window.__shToast) window.__shToast(`Saved loadout "${name}"!`, { type: "ok" });
      };

      wrap.querySelector("#sh-lo-import").onclick = () => {
        const raw = prompt("Paste saveLoadout JSON packet or loadout object:");
        if (!raw) return;
        try {
          const parsed = JSON.parse(raw);
          const lo = normalizeLoadout(parsed);
          if (!lo) throw new Error("Invalid loadout object");
          const name = (nameEl.value || "").trim() || `Imported ${getSavedLoadouts().length + 1}`;
          const list = getSavedLoadouts();
          list.push({ name, loadout: lo, savedAt: Date.now() });
          setSavedLoadouts(list);
          nameEl.value = "";
          renderList();
          if (window.__shToast) window.__shToast(`Imported loadout "${name}"!`, { type: "ok" });
        } catch (err) {
          if (window.__shToast) window.__shToast("Invalid loadout JSON: " + err.message, { type: "err" });
        }
      };

      renderList();
    }
  });

  // ---------------------------------------------------------------------------
  // 3. Shell Helper Account & Email Switcher (Non-Google + Google Linker + Safety Guard)
  // ---------------------------------------------------------------------------
  async function firebaseIdentityCall(endpoint, body) {
    const apiKey = (window.firebase && window.firebase.app && window.firebase.app().options && window.firebase.app().options.apiKey) || DEFAULT_FIREBASE_KEY;
    const res = await fetch(`https://identitytoolkit.googleapis.com/v1/accounts:${endpoint}?key=${apiKey}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body)
    });
    const data = await res.json();
    if (!res.ok) throw new Error((data && data.error && data.error.message) || "AUTH_ERROR");
    return data;
  }

  R.registerMod({
    id: "sh-account-switcher",
    section: "shell_helper",
    name: "Account & Email Switcher",
    description: "Switch non-Google email accounts, rotate email/password, or link a Gmail account safely.",
    defaultEnabled: true,
    defaultBind: "",
    showInArray: false,
    renderCustomPanel(container) {
      const wrap = document.createElement("div");
      wrap.className = "sh-subpanel";
      const curUser = window.firebase && window.firebase.auth && window.firebase.auth().currentUser;
      const curEmail = curUser && curUser.email ? curUser.email : "Not signed in / Guest";

      wrap.innerHTML = `
        <div style="background:rgba(220,38,38,0.16);border:1px solid rgba(248,113,113,0.65);border-radius:8px;padding:8px 10px;margin-bottom:10px;color:#fecaca;font-size:12px;line-height:1.4;">
          <b style="color:#fca5a5;">WARNING — DO NOT USE THE SAME EMAIL:</b> Never switch to, change to, or link an email address that is already used on another Shell Shockers account (or your current email). Using the same email across accounts may cause an auth conflict or delete your account!
        </div>
        <div style="font-size:12px;color:#b8cbe0;margin-bottom:8px;">Current Account: <b id="sh-acc-cur" style="color:#ffb31a;">${curEmail}</b></div>
        <label style="display:flex;align-items:center;gap:6px;font-size:12px;color:#fde68a;margin-bottom:10px;cursor:pointer;">
          <input type="checkbox" id="sh-acc-confirm"> I understand: I am NOT reusing the same email across accounts.
        </label>

        <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
          <div style="background:rgba(12,18,30,0.65);border:1px solid rgba(255,255,255,0.08);border-radius:8px;padding:8px;">
            <div style="font-size:11px;font-weight:800;color:#38bdf8;margin-bottom:6px;text-transform:uppercase;">Non-Google Email / Pass Switcher</div>
            <input id="sh-acc-email" class="sh-input" type="email" placeholder="Current / Target Email" style="width:100%;margin-bottom:5px;">
            <input id="sh-acc-pass" class="sh-input" type="password" placeholder="Password" style="width:100%;margin-bottom:5px;">
            <input id="sh-acc-new" class="sh-input" type="text" placeholder="New Email or New Password (for updates)" style="width:100%;margin-bottom:6px;">
            <div style="display:flex;flex-wrap:wrap;gap:5px;">
              <button type="button" class="sh-btn sh-btn-sm sh-btn-gold" id="sh-acc-signin">Switch Account</button>
              <button type="button" class="sh-btn sh-btn-sm" id="sh-acc-chg-email">Change Email</button>
              <button type="button" class="sh-btn sh-btn-sm" id="sh-acc-chg-pass">Change Pass</button>
              <button type="button" class="sh-btn sh-btn-sm" id="sh-acc-reset">Send Reset</button>
            </div>
          </div>
          <div style="background:rgba(12,18,30,0.65);border:1px solid rgba(255,255,255,0.08);border-radius:8px;padding:8px;display:flex;flex-direction:column;justify-content:space-between;">
            <div>
              <div style="font-size:11px;font-weight:800;color:#4ade80;margin-bottom:6px;text-transform:uppercase;">Link Gmail / Google Account</div>
              <div style="font-size:11px;color:#9eb5cd;line-height:1.4;margin-bottom:8px;">
                Sign in with your email & password first, then link a fresh Google account as a backup login so you can sign in either way.
              </div>
            </div>
            <button type="button" class="sh-btn" id="sh-acc-link-google" style="background:#166534;border-color:#22c55e;color:#fff;width:100%;">Link Google Account Popup</button>
          </div>
        </div>
        <div id="sh-acc-status" style="margin-top:8px;font-size:12px;font-weight:700;color:#93c5fd;"></div>
      `;
      container.appendChild(wrap);

      const confirmCb = wrap.querySelector("#sh-acc-confirm");
      const emailEl = wrap.querySelector("#sh-acc-email");
      const passEl = wrap.querySelector("#sh-acc-pass");
      const newEl = wrap.querySelector("#sh-acc-new");
      const statusEl = wrap.querySelector("#sh-acc-status");

      function setStatus(msg, color) {
        statusEl.textContent = msg;
        statusEl.style.color = color || "#93c5fd";
      }

      function guardWarning(targetEmail) {
        if (!confirmCb.checked) {
          setStatus("Check the safety warning confirmation box first.", "#f87171");
          return false;
        }
        const liveUser = window.firebase && window.firebase.auth && window.firebase.auth().currentUser;
        if (targetEmail && liveUser && liveUser.email && targetEmail.trim().toLowerCase() === liveUser.email.trim().toLowerCase()) {
          setStatus("Blocked: You entered the SAME email as your currently active account!", "#f87171");
          return false;
        }
        return true;
      }

      wrap.querySelector("#sh-acc-signin").onclick = async () => {
        const email = emailEl.value.trim(), pass = passEl.value;
        if (!email || !pass) return setStatus("Enter email and password.", "#f87171");
        if (!guardWarning(email)) return;
        const auth = window.firebase && window.firebase.auth && window.firebase.auth();
        if (!auth) return setStatus("Firebase auth not initialized on this page.", "#f87171");
        try {
          setStatus("Switching account...", "#fbbf24");
          if (auth.currentUser) await auth.signOut();
          const res = await auth.signInWithEmailAndPassword(email, pass);
          wrap.querySelector("#sh-acc-cur").textContent = (res.user && res.user.email) || email;
          setStatus("Signed in! Reload (F5) if the game lobby needs to refresh inventory.", "#4ade80");
        } catch (err) {
          setStatus("Switch failed: " + ((err && err.message) || err), "#f87171");
        }
      };

      wrap.querySelector("#sh-acc-chg-email").onclick = async () => {
        const email = emailEl.value.trim(), pass = passEl.value, next = newEl.value.trim();
        if (!email || !pass || !next) return setStatus("Fill Current Email, Password, and New Email.", "#f87171");
        if (email.toLowerCase() === next.toLowerCase()) return setStatus("Blocked: New email cannot match current email!", "#f87171");
        if (!guardWarning(next)) return;
        try {
          setStatus("Updating email via Firebase...", "#fbbf24");
          const s = await firebaseIdentityCall("signInWithPassword", { email, password: pass, returnSecureToken: true });
          await firebaseIdentityCall("update", { idToken: s.idToken, email: next, returnSecureToken: true });
          setStatus("Email updated successfully!", "#4ade80");
        } catch (err) {
          setStatus("Error: " + ((err && err.message) || err), "#f87171");
        }
      };

      wrap.querySelector("#sh-acc-chg-pass").onclick = async () => {
        const email = emailEl.value.trim(), pass = passEl.value, next = newEl.value;
        if (!email || !pass || !next) return setStatus("Fill Email, Current Password, and New Password.", "#f87171");
        if (!guardWarning()) return;
        try {
          setStatus("Updating password...", "#fbbf24");
          const s = await firebaseIdentityCall("signInWithPassword", { email, password: pass, returnSecureToken: true });
          await firebaseIdentityCall("update", { idToken: s.idToken, password: next, returnSecureToken: true });
          setStatus("Password updated successfully!", "#4ade80");
        } catch (err) {
          setStatus("Error: " + ((err && err.message) || err), "#f87171");
        }
      };

      wrap.querySelector("#sh-acc-reset").onclick = async () => {
        const email = emailEl.value.trim();
        if (!email) return setStatus("Enter the account email first.", "#f87171");
        try {
          setStatus("Sending password reset link...", "#fbbf24");
          await firebaseIdentityCall("sendOobCode", { requestType: "PASSWORD_RESET", email });
          setStatus("Reset email sent! Check your inbox.", "#4ade80");
        } catch (err) {
          setStatus("Error: " + ((err && err.message) || err), "#f87171");
        }
      };

      wrap.querySelector("#sh-acc-link-google").onclick = async () => {
        if (!guardWarning()) return;
        const fb = window.firebase;
        const user = fb && fb.auth && fb.auth().currentUser;
        if (!user) return setStatus("You must be signed in first with your email and password.", "#f87171");
        try {
          setStatus("Opening Google link popup...", "#38bdf8");
          const provider = new fb.auth.GoogleAuthProvider();
          await user.linkWithPopup(provider);
          setStatus("Google account linked! You can now sign in with Google OR email/password.", "#4ade80");
        } catch (err) {
          if (err && err.code === "auth/credential-already-in-use") {
            setStatus("Blocked: That Google account is ALREADY linked to another Shell Shockers account!", "#f87171");
          } else {
            setStatus("Failed to link Google: " + ((err && err.message) || err), "#f87171");
          }
        }
      };
    }
  });

  // ---------------------------------------------------------------------------
  // 4. Shell Helper Population Stats & Mirror Switcher
  // ---------------------------------------------------------------------------
  const MIRRORS = [
    "shellshock.io", "algebra.best", "eggcombat.com", "geometry.report",
    "scrambled.world", "yolk.best", "shellshockers.best", "mathlete.fun"
  ];

  R.registerMod({
    id: "sh-population-mirrors",
    section: "shell_helper",
    name: "Population Records & Mirror Switcher",
    description: "Shell Helper telemetry records (Peak 2,644 players) & 1-click official mirror launcher.",
    defaultEnabled: true,
    defaultBind: "",
    showInArray: false,
    renderCustomPanel(container) {
      const wrap = document.createElement("div");
      wrap.className = "sh-subpanel";
      wrap.innerHTML = `
        <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin-bottom:8px;text-align:center;">
          <div style="background:rgba(12,18,30,0.7);padding:7px;border-radius:8px;">
            <div style="font-size:10px;color:#8fa6c2;text-transform:uppercase;">All-Time Peak</div>
            <div style="font-size:16px;font-weight:900;color:#ffb31a;">2,644</div>
          </div>
          <div style="background:rgba(12,18,30,0.7);padding:7px;border-radius:8px;">
            <div style="font-size:10px;color:#8fa6c2;text-transform:uppercase;">Peak Public</div>
            <div style="font-size:16px;font-weight:900;color:#4ade80;">1,394</div>
          </div>
          <div style="background:rgba(12,18,30,0.7);padding:7px;border-radius:8px;">
            <div style="font-size:10px;color:#8fa6c2;text-transform:uppercase;">Recorded Low</div>
            <div style="font-size:16px;font-weight:900;color:#38bdf8;">19</div>
          </div>
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:5px;">
          ${MIRRORS.map((m) => `<button type="button" class="sh-btn sh-btn-xs sh-mirror-btn" data-host="${m}">${m}</button>`).join("")}
        </div>
      `;
      container.appendChild(wrap);
      wrap.querySelectorAll(".sh-mirror-btn").forEach((b) => {
        b.onclick = () => {
          const url = "https://" + b.dataset.host + "/";
          if (window.ipc && typeof window.ipc.postMessage === "function") {
            window.ipc.postMessage(JSON.stringify({ cmd: "navigate", url }));
          } else {
            location.href = url;
          }
        };
      });
    }
  });

  // ---------------------------------------------------------------------------
  // 4. Health-Bar Mod (Credits: flygOn LiTe)
  // ---------------------------------------------------------------------------
  const HB_MOD_ID = "sh-health-bar";
  const HB_STYLE_ID = "sh-healthbar-css";
  const HB_SVG_ID = "sh-healthbar-svg";
  const HB_CSS = `
  @import url("https://use.typekit.net/ega2xty.css");
  @keyframes sh-hb-shift {
    0% { fill: #6a00ff; }
    100% { fill: #03fcf0; }
  }
  @keyframes sh-hb-shift-two {
    0% { fill: #ff0000; }
    100% { fill: #990000; }
  }
  #sh-healthbar-svg .cls-2 { fill: #bc5810; }
  #sh-healthbar-svg .cls-3 { fill: #bc5810; transform: translate(-40%, -20%); }
  #sh-healthbar-svg .cls-4 { transform: translate(-40%, -20%); opacity: 0.4; fill: #f5feff; mix-blend-mode: screen; }
  #sh-healthbar-svg .cls-5 { transform: translate(-40%, -20%); opacity: 0.4; mix-blend-mode: overlay; }
  #sh-healthbar-svg .cls-6 { fill: url(#linear-gradient); }
  #sh-healthbar-svg .fill-overlay { fill: #f5feff; opacity: 0.3; }
  #sh-healthbar-svg .fill { transition: width 1.5s ease, fill 1s ease; animation: sh-hb-shift 3s infinite alternate; }
  #healthContainer {
    position: absolute;
    left: 40% !important;
    bottom: 1em;
    transform: translateY(5%) !important;
    display: inline-block;
    width: 600px;
    height: 100px;
    background: transparent !important;
    text-align: center !important;
    font-size: 1.2em !important;
  }
  #healthHp {
    font-family: snicker, sans-serif;
    font-weight: 400;
    font-style: normal;
    color: #d4a537;
    font-size: 1em !important;
    transform: translateY(60px) !important;
    text-shadow: 2px 2px 2px black;
    text-align: center !important;
  }
  .healthBar, .healthYolk, .healthSvg { display: none !important; }
  `;

  let hbObserver = null;
  let hbRetryTimer = null;
  let hbTransTimer = null;
  let hbActive = false;
  let hbHealthGain = null;
  let hbLowHealth = null;
  let hbPrevHp = null;

  function hbCreateEl(tag) {
    if (typeof document.createElementNS === "function") {
      return document.createElementNS("http://www.w3.org/2000/svg", tag);
    }
    return document.createElement(tag);
  }

  function hbEnsureAudio() {
    if (typeof Audio !== "function") return;
    if (!hbHealthGain) {
      hbHealthGain = new Audio();
      hbHealthGain.src = "https://berrybroscrypto.com/images/healthgain.mp3";
    }
    if (!hbLowHealth) {
      hbLowHealth = new Audio();
      hbLowHealth.src = "https://berrybroscrypto.com/images/lowhealth.mp3";
      hbLowHealth.loop = false;
    }
  }

  function hbSoundAllowed() {
    const m = R.getMod(HB_MOD_ID);
    return !m || !m.values || m.values.soundFx !== false;
  }

  function hbPlay(audio) {
    if (!audio || !hbSoundAllowed()) return;
    try {
      const p = audio.play();
      if (p && typeof p.catch === "function") p.catch(() => {});
    } catch (_) {}
  }

  function hbInjectCss() {
    if (document.getElementById(HB_STYLE_ID)) return;
    const p = document.head || document.documentElement;
    if (!p) return;
    const style = document.createElement("style");
    style.id = HB_STYLE_ID;
    style.textContent = HB_CSS;
    p.appendChild(style);
  }

  function hbTeardown() {
    hbActive = false;
    hbPrevHp = null;
    if (hbRetryTimer !== null) { clearTimeout(hbRetryTimer); hbRetryTimer = null; }
    if (hbTransTimer !== null) { clearTimeout(hbTransTimer); hbTransTimer = null; }
    if (hbObserver) {
      try { hbObserver.disconnect(); } catch (_) {}
      hbObserver = null;
    }
    const svg = document.getElementById(HB_SVG_ID);
    if (svg && typeof svg.remove === "function") svg.remove();
    const css = document.getElementById(HB_STYLE_ID);
    if (css && typeof css.remove === "function") css.remove();
  }

  function hbMount(healthContainer) {
    if (!hbActive || !healthContainer) return;
    if (document.getElementById(HB_SVG_ID)) return;

    const svg = hbCreateEl("svg");
    const pokeGym = hbCreateEl("rect");
    const pokeBall = hbCreateEl("path");
    const greatBall = hbCreateEl("path");
    const ultraBall = hbCreateEl("path");
    const masterBall = hbCreateEl("rect");
    const fillOverlay = hbCreateEl("rect");

    svg.setAttribute("id", HB_SVG_ID);
    svg.id = HB_SVG_ID;
    svg.setAttribute("aria-hidden", "true");
    svg.setAttribute("viewBox", "0 0 530 80");
    svg.setAttribute("width", "530px");
    svg.setAttribute("height", "76px");

    pokeGym.setAttribute("width", "530px");
    pokeGym.setAttribute("height", "76px");
    pokeGym.setAttribute("y", "3");
    pokeGym.setAttribute("rx", "30.08");
    pokeGym.classList.add("cls-2");

    pokeBall.setAttribute(
      "d",
      "M1055.8,388a15.09,15.09,0,0,1,15.08,15.08v15.84A15.09,15.09,0,0,1,1055.8,434H586a15.09,15.09,0,0,1-15.08-15.08V403.08A15.09,15.09,0,0,1,586,388H1055.8m0-15H586a30.17,30.17,0,0,0-30.08,30.08v15.84A30.17,30.17,0,0,0,586,449H1055.8a30.17,30.17,0,0,0,30.08-30.08V403.08A30.17,30.17,0,0,0,1055.8,373Z"
    );
    pokeBall.classList.add("cls-3");

    greatBall.setAttribute(
      "d",
      "M1055.8,371H586a30.17,30.17,0,0,0-30.08,30.08v5A30.17,30.17,0,0,1,586,376H1055.8a30.17,30.17,0,0,1,30.08,30.08v-5A30.17,30.17,0,0,0,1055.8,371Z"
    );
    greatBall.classList.add("cls-4");

    ultraBall.setAttribute(
      "d",
      "M1055.8,445H586a30.17,30.17,0,0,1-30.08-30.08v6A30.17,30.17,0,0,0,586,451H1055.8a30.17,30.17,0,0,0,30.08-30.08v-6A30.17,30.17,0,0,1,1055.8,445Z"
    );
    ultraBall.classList.add("cls-5");

    masterBall.setAttribute("width", "500px");
    masterBall.setAttribute("height", "46px");
    masterBall.setAttribute("y", "19");
    masterBall.setAttribute("x", "15");
    masterBall.setAttribute("rx", "15.08");
    masterBall.classList.add("fill", "cls-6");

    fillOverlay.setAttribute("width", "500px");
    fillOverlay.setAttribute("height", "46px");
    fillOverlay.setAttribute("y", "19");
    fillOverlay.setAttribute("x", "15");
    fillOverlay.setAttribute("rx", "15.08");
    fillOverlay.classList.add("fill-overlay");

    svg.appendChild(pokeGym);
    svg.appendChild(pokeBall);
    svg.appendChild(greatBall);
    svg.appendChild(ultraBall);
    svg.appendChild(masterBall);
    svg.appendChild(fillOverlay);
    healthContainer.appendChild(svg);

    hbEnsureAudio();
    const healthNode = document.getElementById("healthHp");
    if (!healthNode || typeof MutationObserver !== "function") return;

    const initialHp = Number(healthNode.textContent);
    if (Number.isFinite(initialHp)) {
      hbPrevHp = initialHp;
      masterBall.style.setProperty("width", (initialHp >= 100 ? 94.5 : Math.max(0, initialHp)) + "%");
    }

    const applyUpdate = (prevHp, curHp) => {
      if (!Number.isFinite(curHp)) return;
      masterBall.style.setProperty("width", (curHp >= 100 ? 94.5 : Math.max(0, curHp)) + "%");
      if (prevHp !== null && prevHp < 30 && prevHp > 0 && curHp < 30) {
        masterBall.style.setProperty("animation", "sh-hb-shift-two 1s infinite alternate");
        hbPlay(hbLowHealth);
      } else if (curHp < 30 && curHp > 0) {
        masterBall.style.setProperty("animation", "sh-hb-shift-two 1s infinite alternate");
        if (prevHp === null || prevHp >= 30) hbPlay(hbLowHealth);
      } else {
        masterBall.style.setProperty("animation", "sh-hb-shift 3s infinite alternate");
      }
      if (prevHp === 40 && curHp === 41) {
        hbPlay(hbHealthGain);
        masterBall.style.setProperty("transition", "width .1s");
        if (hbTransTimer !== null) clearTimeout(hbTransTimer);
        hbTransTimer = setTimeout(() => {
          hbTransTimer = null;
          masterBall.style.setProperty("transition", "width 1s");
        }, 3000);
      }
    };

    hbObserver = new MutationObserver((mutations) => {
      for (let i = 0; i < mutations.length; i++) {
        const rec = mutations[i];
        let prevHp = hbPrevHp;
        if (rec.removedNodes && rec.removedNodes.length === 1 && rec.removedNodes[0].nodeType === 3) {
          const parsed = Number(rec.removedNodes[0].nodeValue);
          if (Number.isFinite(parsed)) prevHp = parsed;
        }
        const curHp = Number(healthNode.textContent);
        if (Number.isFinite(curHp)) {
          applyUpdate(prevHp, curHp);
          hbPrevHp = curHp;
        }
      }
    });
    hbObserver.observe(healthNode, { childList: true, characterData: true, subtree: true });
  }

  function hbStart() {
    hbTeardown();
    hbActive = true;
    hbInjectCss();
    const tryMount = () => {
      if (!hbActive) return;
      const el = document.getElementById("healthContainer");
      if (el) {
        hbMount(el);
      } else {
        hbRetryTimer = setTimeout(tryMount, 150);
      }
    };
    tryMount();
  }

  R.registerMod({
    id: HB_MOD_ID,
    section: "shell_helper",
    name: "Health-Bar Mod",
    description: "Replaces the default egg health display with an animated SVG health bar and low-health/heal sound FX. Credits: flygOn LiTe.",
    defaultEnabled: false,
    defaultBind: "",
    settings: [
      { key: "soundFx", label: "Health Sound FX", type: "bool", def: true }
    ],
    onEnable: hbStart,
    onDisable: hbTeardown
  });
})();
