// 09-mods-shell-helper.js — Shell Helper Section (Item Organizer, 3D Photobooth Replacer, Account Switcher, Population & Mirrors)

(function () {
  const R = window.ShellHelperRegistry;
  const DEFAULT_CDN = "https://x.yolkbot.xyz";
  const DEFAULT_FIREBASE_KEY = "AIzaSyDP4SIjKaw6A4c-zvfYxICpbEjn1rRnN50";

  function getAssetCdn() {
    return (window.__shLSRead("sh-asset-cdn", DEFAULT_CDN) || DEFAULT_CDN).replace(/\/+$/, "");
  }

  // ---------------------------------------------------------------------------
  // 1. Shell Helper 3D Photobooth Replacer
  // ---------------------------------------------------------------------------
  let pbOverlay = null;
  let pbIframe = null;
  let pbBlobUrl = null;
  let cachedNativePhotoboothHtml = null;
  let pendingPbWaiters = [];
  let pbMsgListenerInstalled = false;
  let origVuePhotoBooth = null;
  let origExternPhotoBooth = null;
  let clickInterceptInstalled = false;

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

  window.__shReceivePhotoboothHtml = function (htmlStr) {
    if (typeof htmlStr === "string" && htmlStr.length > 100) {
      cachedNativePhotoboothHtml = htmlStr;
    }
    const list = pendingPbWaiters.splice(0, pendingPbWaiters.length);
    list.forEach((fn) => fn());
  };

  function getPhotoboothHtml() {
    if (cachedNativePhotoboothHtml) return cachedNativePhotoboothHtml;
    if (typeof __SH_PHOTOBOOTH_HTML__ === "string" && __SH_PHOTOBOOTH_HTML__.length > 100) {
      return __SH_PHOTOBOOTH_HTML__;
    }
    return "<!doctype html><html><body style='background:#0f172a;color:#fff;font-family:sans-serif;display:flex;align-items:center;justify-content:center;height:100vh;'><div>Shell Helper Photobooth bundle not embedded.</div></body></html>";
  }

  function closeShellHelperPhotobooth() {
    // Signal iframe to dispose WebGL + textures, then destroy iframe & Blob URL so VRAM drops to 0 immediately
    if (pbIframe) {
      try { pbIframe.contentWindow && pbIframe.contentWindow.postMessage({ type: "sh-photobooth:unload" }, "*"); } catch (_) {}
      try { pbIframe.src = "about:blank"; } catch (_) {}
      pbIframe.remove();
      pbIframe = null;
    }
    if (pbOverlay) {
      pbOverlay.remove();
      pbOverlay = null;
    }
    if (pbBlobUrl) {
      try { URL.revokeObjectURL(pbBlobUrl); } catch (_) {}
      pbBlobUrl = null;
    }
  }

  function mountPhotoboothOverlay(initialItem) {
    if (!document.body) return;
    if (!pbOverlay || !pbOverlay.isConnected) {
      pbOverlay = document.createElement("div");
      pbOverlay.id = "sh-photobooth-modal";
      pbOverlay.style.cssText = "position:fixed;inset:0;z-index:2147483645;background:rgba(6,10,18,0.88);backdrop-filter:blur(8px);display:flex;align-items:center;justify-content:center;padding:clamp(6px,1.5vmin,18px);box-sizing:border-box;";

      const frameWrap = document.createElement("div");
      frameWrap.style.cssText = "position:relative;width:min(1520px,95vw);height:min(960px,92vh);border-radius:clamp(8px,1.2vmin,16px);overflow:hidden;border:2px solid rgba(255,179,26,0.55);box-shadow:0 24px 64px rgba(0,0,0,0.65);background:#0f172a;";

      pbBlobUrl = URL.createObjectURL(new Blob([getPhotoboothHtml()], { type: "text/html" }));
      pbIframe = document.createElement("iframe");
      pbIframe.src = pbBlobUrl;
      pbIframe.style.cssText = "width:100%;height:100%;border:0;display:block;";
      pbIframe.setAttribute("allow", "clipboard-write");

      frameWrap.appendChild(pbIframe);
      pbOverlay.appendChild(frameWrap);
      document.body.appendChild(pbOverlay);

      if (!pbMsgListenerInstalled) {
        pbMsgListenerInstalled = true;
        window.addEventListener("message", (ev) => {
          if (ev && ev.data && ev.data.type === "sh-photobooth:close") closeShellHelperPhotobooth();
        });
      }
    } else {
      pbOverlay.style.display = "flex";
    }

    if (initialItem && pbIframe && pbIframe.contentWindow) {
      const send = () => {
        try { pbIframe && pbIframe.contentWindow && pbIframe.contentWindow.postMessage({ type: "sh-photobooth:equip", item: initialItem }, "*"); } catch (_) {}
      };
      send();
      setTimeout(send, 400);
      setTimeout(send, 1200);
    }
  }

  function openShellHelperPhotobooth(initialItem) {
    if (!document.body) return;
    if (!cachedNativePhotoboothHtml && window.__SH_NATIVE_CLIENT__ && window.ipc && typeof window.ipc.postMessage === "function") {
      let launched = false;
      const launch = () => {
        if (launched) return;
        launched = true;
        mountPhotoboothOverlay(initialItem);
      };
      pendingPbWaiters.push(launch);
      try {
        window.ipc.postMessage(JSON.stringify({ cmd: "request_photobooth" }));
      } catch (_) {}
      setTimeout(launch, 320);
      return;
    }
    mountPhotoboothOverlay(initialItem);
  }

  window.__shOpenPhotobooth = openShellHelperPhotobooth;
  window.__shClosePhotobooth = closeShellHelperPhotobooth;

  function hookGamePhotobooth() {
    const mod = R.getMod("sh-photobooth-replacer");
    const enabled = !!(mod && mod.enabled);

    if (window.vueApp && typeof window.vueApp.openPhotoBooth === "function") {
      if (enabled && !window.vueApp.openPhotoBooth.__shReplaced) {
        origVuePhotoBooth = window.vueApp.openPhotoBooth;
        const rep = function () {
          openShellHelperPhotobooth();
        };
        rep.__shReplaced = true;
        try { window.vueApp.openPhotoBooth = rep; } catch (_) {}
      } else if (!enabled && window.vueApp.openPhotoBooth.__shReplaced && origVuePhotoBooth) {
        try { window.vueApp.openPhotoBooth = origVuePhotoBooth; } catch (_) {}
      }
    }

    if (window.extern && typeof window.extern.openPhotoBooth === "function") {
      if (enabled && !window.extern.openPhotoBooth.__shReplaced) {
        origExternPhotoBooth = window.extern.openPhotoBooth;
        const rep2 = function () {
          openShellHelperPhotobooth();
        };
        rep2.__shReplaced = true;
        try { window.extern.openPhotoBooth = rep2; } catch (_) {}
      } else if (!enabled && window.extern.openPhotoBooth.__shReplaced && origExternPhotoBooth) {
        try { window.extern.openPhotoBooth = origExternPhotoBooth; } catch (_) {}
      }
    }

    if (!clickInterceptInstalled && typeof document !== "undefined") {
      clickInterceptInstalled = true;
      document.addEventListener("click", (e) => {
        const m = R.getMod("sh-photobooth-replacer");
        if (!m || !m.enabled) return;
        const target = e.target && e.target.closest ? e.target.closest("button, .btn, [onclick]") : null;
        if (!target || target.closest("#sh-client-root") || target.closest("#sh-photobooth-modal")) return;
        const onclickAttr = target.getAttribute("onclick") || "";
        const txt = (target.textContent || "").trim().toLowerCase();
        const inEquip = !!target.closest("#equip_screen, #equip-screen, .equip-screen, #home_screen");
        if (/openPhotoBooth|photobooth/i.test(onclickAttr) || (inEquip && txt.includes("photobooth"))) {
          e.preventDefault();
          e.stopPropagation();
          e.stopImmediatePropagation();
          openShellHelperPhotobooth();
        }
      }, true);
    }
  }

  window.__shPoll(hookGamePhotobooth, 1200);

  R.registerMod({
    id: "sh-photobooth-replacer",
    section: "shell_helper",
    name: "Replace In-Game Photobooth",
    description: "Replaces Shell Shockers' Photobooth with the 3D Shell Helper Photobooth studio.",
    defaultEnabled: true,
    defaultBind: "KeyP",
    settings: [
      { key: "assetCdn", label: "Shell Helper Asset Server URL", type: "text", def: DEFAULT_CDN }
    ],
    onEnable: hookGamePhotobooth,
    onDisable() {
      hookGamePhotobooth();
      closeShellHelperPhotobooth();
    },
    onSettingChange(k, v) {
      if (k === "assetCdn") {
        window.__shLSWrite("sh-asset-cdn", String(v || DEFAULT_CDN).trim(), "sh.cdn");
      }
    },
    renderCustomPanel(container) {
      const box = document.createElement("div");
      box.className = "sh-subpanel";
      box.innerHTML = `<button type="button" class="sh-btn sh-btn-gold" id="sh-pb-launch" style="width:100%;">Launch 3D Shell Helper Photobooth</button>`;
      container.appendChild(box);
      box.querySelector("#sh-pb-launch").onclick = () => openShellHelperPhotobooth();
    }
  });

  // ---------------------------------------------------------------------------
  // 2. Shell Helper Item Organizer & Loadout Vault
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
    description: "Browse, search, favorite, and organize items into folders with 1-click 3D Booth & Popup preview.",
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
              <button type="button" class="sh-btn sh-btn-xs sh-org-booth" style="flex:1;">3D Booth</button>
              <button type="button" class="sh-btn sh-btn-xs sh-org-pop" style="flex:1;">Popup</button>
              <button type="button" class="sh-btn sh-btn-xs sh-org-add" title="Add/Remove from selected folder">+Folder</button>
            </div>
          `;
          compressOrganizerThumb(`${cdn}/items/${it.id}.png`, card.querySelector(".sh-org-thumb"));
          card.querySelector(".sh-org-fav").onclick = () => {
            const f = getFavorites();
            if (f.has(it.id)) f.delete(it.id); else f.add(it.id);
            saveFavorites(f);
            renderGrid();
          };
          card.querySelector(".sh-org-booth").onclick = () => openShellHelperPhotobooth(it);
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
})();
