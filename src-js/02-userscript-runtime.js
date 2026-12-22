// 02-userscript-runtime.js — Core Mod Built-In Tampermonkey-Compatible Userscript Engine

window.ShellHelperGM = (function () {
  const STORE_KEY = "sh-userscripts-v1";
  const GM_PREFIX = "sh-gm-store:";
  const liveStyles = new Map(); // scriptId -> Set<HTMLStyleElement>
  const menuCommands = new Map(); // scriptId -> Array<{ id, caption, fn }>
  const ranScripts = new Set();
  let blockedDiskScripts = [];

  // ---------------------------------------------------------------------------
  // Solas Anti-Cheat Scanner (Blocks aimbot, ESP, wallhack & exploit scripts)
  // ---------------------------------------------------------------------------
  const CHEAT_META_SIGNATURES = [
    { rx: /\b(shellhax|libertymutual|statefarm\s*client|statefarmclient)\b/i, label: "Known cheat client signature" },
    { rx: /\b(caringjellyemu|onlypuppy7\/libertymutual|hydroflame52\d*\/statefarm)\b/i, label: "Known cheat client repository/author" },
    { rx: /\b(aimbot|aimlock|silent[\s_-]*aim|semi[\s_-]*silent|wallhack|triggerbot|spinbot)\b/i, label: "Aimbot / Wallhack feature" },
    { rx: /\b(anti[\s_-]*bloom|no[\s_-]*spread|esp\s*\+\s*aim|aimbot\s*\+\s*esp)\b/i, label: "Anti-bloom / Cheat overlay signature" }
  ];

  const CHEAT_CODE_SIGNATURES = [
    { rx: /\b(aimbot|aimlock|silentAim|semiSilent|silentSync|autoAim|autoFire|grenadeMax|antiBloom|bloomSmooth|aimbotAntiSnap|antiSneak|playerESP|ammoESP|grenadeESP|itemEsp|enableAimbot|enableESP|enableTracers)\b/i, label: "Cheat module identifier" },
    { rx: /\b(SSH_SERVERSYNC|predictPositionSF|calcAimAngles|dirToYawPitch|setToYawPitch|forceMainThreadEngine|realPointerListener|set_mouse_params|beforeFiring|rayCollidesWithPlayer|coordsForYawPitch|computeSilentAngles)\b/, label: "Known aimbot/exploit hook" },
    { rx: /["']Worker unavailable["']/, label: "Rust worker blocking exploit" }
  ];

  function scanScriptForCheats(code, meta) {
    const src = String(code || "");
    const m = meta || parseMeta(src);
    const metaText = [m.name, m.namespace, m.author, m.description].filter(Boolean).join(" \n ");
    const reasons = [];
    const pushReason = (r) => { if (!reasons.includes(r)) reasons.push(r); };

    // 1. High-confidence metadata & identifier rules
    for (const rule of CHEAT_META_SIGNATURES) {
      if (rule.rx.test(metaText)) pushReason(rule.label);
    }
    for (const rule of CHEAT_CODE_SIGNATURES) {
      if (rule.rx.test(src)) pushReason(rule.label);
    }

    // 2. High-confidence engine exploit rules
    if (/WebAssembly\s*\.\s*instantiate(Streaming)?/.test(src) && /\b(game_mouse_move|game_frame)\b/.test(src)) {
      pushReason("WASM engine aim/frame hooking");
    }
    if (/Worker\s*\.\s*prototype\s*\.\s*postMessage/.test(src) && /["'](set_look|mouse_move)["']/.test(src)) {
      pushReason("Worker camera/mouse injection");
    }
    if (/arr\s*\[\s*0\s*\]\s*===?\s*49\b/.test(src) && /arr\s*\[\s*1\s*\]\s*=\s*255\b/.test(src)) {
      pushReason("Binary grenade packet tampering");
    }
    if (/arr\s*\[\s*0\s*\]\s*===?\s*39\b/.test(src) && /constructChatPacket/.test(src)) {
      pushReason("Binary WebSocket packet spam exploit");
    }

    // 3. Behavioral heuristics (requires 2+ independent signals to avoid false positives)
    const signals = [];
    if (/\b(hud\.positions|hud\.roster|ss\.players|yourPlayer)\b/.test(src)) signals.push("entity enumeration");
    if (/\b(worldToScreen|BOX_EDGES|CreateLineSystem|pierceWalls|setDepthFunction|forceWireframe|renderingGroupId)\b/.test(src)) signals.push("ESP/wallhack rendering");
    if (/\b(bodyMesh\.scaling|eggSize)\b/.test(src)) signals.push("hitbox/model scaling");
    if (/\b(calcYaw|calculateYaw|calculatePitch|radianDiff|radianAngleDiff)\b/.test(src) && /\b(movementX|mouse_move|set_look)\b/.test(src)) signals.push("automated camera aiming");
    if (signals.length >= 2) {
      pushReason(`Cheat behavior pattern (${signals.join(" + ")})`);
    }

    return {
      blocked: reasons.length > 0,
      name: m.name || "Untitled Userscript",
      reasons
    };
  }

  function warnBlockedScript(scan) {
    const msg = `Blocked by Solas Anti-Cheat: "${scan.name}" cannot be added as a script (${scan.reasons.join("; ")}).`;
    if (window.__shToast) window.__shToast(msg, { type: "err", ms: 8000 });
    try { console.warn("[Solas Anti-Cheat]", msg); } catch (_) {}
  }

  function parseMeta(code) {
    const meta = {
      name: "Untitled Userscript",
      namespace: "shell-helper",
      version: "1.2.0",
      description: "",
      author: "Custom",
      matches: [],
      excludes: [],
      runAt: "document-end",
      grants: []
    };
    const m = /\/\/\s*==UserScript==([\s\S]*?)\/\/\s*==\/UserScript==/.exec(String(code || ""));
    if (!m) return meta;
    const lines = m[1].split(/\r?\n/);
    for (const line of lines) {
      const kv = /^\s*\/\/\s*@(\S+)\s+(.+?)\s*$/.exec(line);
      if (!kv) continue;
      const k = kv[1].toLowerCase();
      const v = kv[2].trim();
      if (k === "name") meta.name = v;
      else if (k === "namespace") meta.namespace = v;
      else if (k === "version") meta.version = v;
      else if (k === "description") meta.description = v;
      else if (k === "author") meta.author = v;
      else if (k === "match" || k === "include") meta.matches.push(v);
      else if (k === "exclude") meta.excludes.push(v);
      else if (k === "run-at") meta.runAt = v;
      else if (k === "grant") meta.grants.push(v);
    }
    return meta;
  }

  function matchPatternToRegex(pat) {
    if (pat === "*" || pat === "<all_urls>") return /^https?:\/\/.*/i;
    if (pat.startsWith("/") && pat.endsWith("/") && pat.length > 2) {
      try { return new RegExp(pat.slice(1, -1), "i"); } catch (_) {}
    }
    const esc = pat
      .replace(/[.+?^${}()|[\]\\]/g, "\\$&")
      .replace(/:\/\/\*\\\./g, "://(?:[^/]+\\.)?")
      .replace(/\*/g, ".*");
    return new RegExp("^" + esc + "$", "i");
  }

  function urlMatches(meta, href) {
    const url = String(href || (typeof location !== "undefined" ? location.href : ""));
    if (!url) return true;
    for (const ex of meta.excludes || []) {
      if (matchPatternToRegex(ex).test(url)) return false;
    }
    if (!meta.matches || !meta.matches.length) return true;
    return meta.matches.some((p) => matchPatternToRegex(p).test(url));
  }

  function loadStoredList() {
    const arr = window.__shLSJson(STORE_KEY, []);
    return Array.isArray(arr) ? arr : [];
  }

  function saveStoredList(list) {
    window.__shLSWrite(STORE_KEY, JSON.stringify(list), "gm.list");
    try {
      if (window.ipc && typeof window.ipc.postMessage === "function") {
        window.ipc.postMessage(JSON.stringify({ cmd: "sync_userscripts", count: list.length }));
      }
    } catch (_) {}
  }

  function mergeDiskScripts() {
    const nativeInfo = window.__SH_NATIVE_CLIENT__;
    if (!nativeInfo || !Array.isArray(nativeInfo.diskScripts) || !nativeInfo.diskScripts.length) {
      return loadStoredList();
    }
    const list = loadStoredList();
    const byId = new Map(list.map((s) => [s.id, s]));
    const nextBlocked = [];
    let changed = false;
    for (const d of nativeInfo.diskScripts) {
      if (!d || !d.filename || !d.code) continue;
      const meta = parseMeta(d.code);
      const scan = scanScriptForCheats(d.code, meta);
      if (scan.blocked) {
        nextBlocked.push({ filename: d.filename, name: scan.name, reasons: scan.reasons });
        if (byId.has("disk:" + d.filename)) {
          const rmIdx = list.findIndex((s) => s.id === "disk:" + d.filename);
          if (rmIdx >= 0) { list.splice(rmIdx, 1); changed = true; }
        }
        warnBlockedScript(scan);
        continue;
      }
      const id = "disk:" + d.filename;
      const prev = byId.get(id);
      if (!prev) {
        list.push({
          id,
          filename: d.filename,
          source: "disk",
          enabled: true,
          bind: "",
          code: d.code,
          meta
        });
        changed = true;
      } else if (prev.code !== d.code) {
        prev.code = d.code;
        prev.meta = meta;
        changed = true;
      }
    }
    blockedDiskScripts = nextBlocked;
    if (changed) saveStoredList(list);
    return list;
  }

  function getScriptStore(scriptId) {
    const raw = window.__shLSJson(GM_PREFIX + scriptId, {});
    return raw && typeof raw === "object" ? raw : {};
  }

  function setScriptStore(scriptId, obj) {
    window.__shLSWrite(GM_PREFIX + scriptId, JSON.stringify(obj), "gm.store." + scriptId);
  }

  function removeScriptStyles(scriptId) {
    const set = liveStyles.get(scriptId);
    if (!set) return;
    set.forEach((el) => {
      try { el.disabled = true; el.remove(); } catch (_) {}
    });
    set.clear();
  }

  function buildGMContext(entry) {
    const scriptId = entry.id;
    const meta = entry.meta || parseMeta(entry.code);
    let cmdSeq = 1;
    if (!menuCommands.has(scriptId)) menuCommands.set(scriptId, []);

    const gmInfo = {
      scriptHandler: "Shell Helper Core (TM Runtime)",
      version: window.SH_VERSION || "1.2.0",
      script: {
        name: meta.name,
        namespace: meta.namespace,
        version: meta.version,
        description: meta.description,
        author: meta.author,
        matches: meta.matches,
        "run-at": meta.runAt
      }
    };

    function GM_getValue(key, def) {
      const store = getScriptStore(scriptId);
      return Object.prototype.hasOwnProperty.call(store, key) ? store[key] : def;
    }
    function GM_setValue(key, val) {
      const store = getScriptStore(scriptId);
      store[key] = val;
      setScriptStore(scriptId, store);
    }
    function GM_deleteValue(key) {
      const store = getScriptStore(scriptId);
      delete store[key];
      setScriptStore(scriptId, store);
    }
    function GM_listValues() {
      return Object.keys(getScriptStore(scriptId));
    }
    function GM_addStyle(css) {
      const style = document.createElement("style");
      style.setAttribute("data-sh-userscript", scriptId);
      style.textContent = String(css || "");
      const parent = document.head || document.documentElement;
      if (parent) parent.appendChild(style);
      else document.addEventListener("DOMContentLoaded", () => {
        (document.head || document.documentElement).appendChild(style);
      }, { once: true });
      if (!liveStyles.has(scriptId)) liveStyles.set(scriptId, new Set());
      liveStyles.get(scriptId).add(style);
      return style;
    }
    function GM_setClipboard(text) {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(String(text || "")).catch(() => {});
      }
    }
    function GM_notification(textOrOpts, title) {
      const msg = typeof textOrOpts === "string"
        ? (title ? `${title}: ${textOrOpts}` : textOrOpts)
        : [textOrOpts?.title, textOrOpts?.text].filter(Boolean).join(": ");
      if (msg && window.__shToast) window.__shToast(msg);
    }
    function GM_registerMenuCommand(caption, fn) {
      const id = "cmd_" + (cmdSeq++);
      const list = menuCommands.get(scriptId);
      list.push({ id, caption: String(caption), fn });
      document.dispatchEvent(new Event("sh:userscripts-updated"));
      return id;
    }
    function GM_unregisterMenuCommand(id) {
      const list = menuCommands.get(scriptId);
      if (!list) return;
      const idx = list.findIndex((c) => c.id === id);
      if (idx >= 0) list.splice(idx, 1);
      document.dispatchEvent(new Event("sh:userscripts-updated"));
    }
    function GM_xmlhttpRequest(details) {
      details = details || {};
      const method = (details.method || "GET").toUpperCase();
      const ctrl = typeof AbortController === "function" ? new AbortController() : null;
      const timer = ctrl && details.timeout ? setTimeout(() => ctrl.abort(), details.timeout) : null;
      const init = {
        method,
        headers: details.headers || {},
        body: method === "GET" || method === "HEAD" ? undefined : details.data,
        signal: ctrl ? ctrl.signal : undefined
      };
      fetch(details.url, init)
        .then(async (res) => {
          if (timer) clearTimeout(timer);
          const responseText = await res.text();
          let response = responseText;
          if (details.responseType === "json") {
            try { response = JSON.parse(responseText); } catch (_) {}
          }
          let headersStr = "";
          res.headers.forEach((v, k) => { headersStr += `${k}: ${v}\r\n`; });
          const payload = {
            status: res.status,
            statusText: res.statusText,
            responseHeaders: headersStr,
            responseText,
            response,
            finalUrl: res.url,
            readyState: 4
          };
          if (typeof details.onload === "function") details.onload(payload);
          return payload;
        })
        .catch((err) => {
          if (timer) clearTimeout(timer);
          if (err && err.name === "AbortError" && typeof details.ontimeout === "function") details.ontimeout(err);
          else if (typeof details.onerror === "function") details.onerror(err);
        });
      return { abort() { if (ctrl) ctrl.abort(); } };
    }
    function GM_log() {
      console.log(`[Userscript: ${meta.name}]`, ...arguments);
    }

    const GM = {
      info: gmInfo,
      getValue: (k, d) => Promise.resolve(GM_getValue(k, d)),
      setValue: (k, v) => Promise.resolve(GM_setValue(k, v)),
      deleteValue: (k) => Promise.resolve(GM_deleteValue(k)),
      listValues: () => Promise.resolve(GM_listValues()),
      addStyle: (css) => Promise.resolve(GM_addStyle(css)),
      setClipboard: (t) => Promise.resolve(GM_setClipboard(t)),
      notification: (o, t) => Promise.resolve(GM_notification(o, t)),
      registerMenuCommand: (c, f) => Promise.resolve(GM_registerMenuCommand(c, f)),
      unregisterMenuCommand: (i) => Promise.resolve(GM_unregisterMenuCommand(i)),
      xmlHttpRequest: (d) => new Promise((resolve, reject) => {
        GM_xmlhttpRequest(Object.assign({}, d, {
          onload: (r) => { if (d && d.onload) d.onload(r); resolve(r); },
          onerror: (e) => { if (d && d.onerror) d.onerror(e); reject(e); }
        }));
      })
    };

    return {
      unsafeWindow: window,
      GM,
      GM_info: gmInfo,
      GM_getValue,
      GM_setValue,
      GM_deleteValue,
      GM_listValues,
      GM_addStyle,
      GM_setClipboard,
      GM_notification,
      GM_registerMenuCommand,
      GM_unregisterMenuCommand,
      GM_xmlhttpRequest,
      GM_log
    };
  }

  function executeEntry(entry, force) {
    if (!entry || !entry.enabled) return false;
    if (!force && ranScripts.has(entry.id)) return false;
    const meta = entry.meta || parseMeta(entry.code);
    const scan = scanScriptForCheats(entry.code, meta);
    if (scan.blocked) {
      entry.enabled = false;
      entry.lastError = "Blocked by Solas Anti-Cheat: " + scan.reasons.join("; ");
      warnBlockedScript(scan);
      return false;
    }
    if (!urlMatches(meta)) return false;

    ranScripts.add(entry.id);
    removeScriptStyles(entry.id);
    menuCommands.set(entry.id, []);

    const ctx = buildGMContext(entry);
    const keys = Object.keys(ctx);
    const vals = keys.map((k) => ctx[k]);
    try {
      const fn = new Function(...keys, `"use strict";\n${entry.code}`);
      fn.apply(window, vals);
      entry.lastError = "";
      return true;
    } catch (e) {
      entry.lastError = String((e && e.message) || e);
      window.__shErr("gm.exec." + entry.id, e);
      if (window.__shToast) window.__shToast(`Userscript error (${meta.name}): ${entry.lastError}`, { type: "err" });
      return false;
    }
  }

  function scheduleAll() {
    const list = mergeDiskScripts();
    const ready = typeof document !== "undefined" ? document.readyState : "complete";
    for (const entry of list) {
      if (!entry.enabled || ranScripts.has(entry.id)) continue;
      const runAt = ((entry.meta && entry.meta.runAt) || "document-end").toLowerCase();
      if (runAt === "document-start" || ready === "complete" || (ready === "interactive" && runAt !== "document-idle")) {
        executeEntry(entry);
      } else if (typeof document !== "undefined") {
        const ev = runAt === "document-idle" ? "load" : "DOMContentLoaded";
        const target = ev === "load" ? window : document;
        target.addEventListener(ev, () => executeEntry(entry), { once: true });
      }
    }
  }

  function installScript(code, opts) {
    opts = opts || {};
    const meta = parseMeta(code);
    const scan = scanScriptForCheats(code, meta);
    if (scan.blocked) {
      warnBlockedScript(scan);
      document.dispatchEvent(new Event("sh:userscripts-updated"));
      return { blocked: true, name: scan.name, reasons: scan.reasons };
    }
    const list = loadStoredList();
    const id = opts.id || ("usr:" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6));
    const entry = {
      id,
      filename: opts.filename || (meta.name.toLowerCase().replace(/[^a-z0-9]+/g, "-") + ".user.js"),
      source: opts.source || "local",
      enabled: opts.enabled !== false,
      bind: opts.bind || "",
      code: String(code || ""),
      meta
    };
    const idx = list.findIndex((s) => s.id === id || (s.meta && s.meta.name === meta.name && s.source === "local"));
    if (idx >= 0) {
      entry.id = list[idx].id;
      entry.bind = list[idx].bind || entry.bind;
      list[idx] = entry;
    } else {
      list.push(entry);
    }
    saveStoredList(list);
    if (entry.enabled) executeEntry(entry, true);
    if (opts.saveToDisk && window.ipc) {
      try {
        window.ipc.postMessage(JSON.stringify({ cmd: "save_userscript_file", filename: entry.filename, code: entry.code }));
      } catch (_) {}
    }
    document.dispatchEvent(new Event("sh:userscripts-updated"));
    return entry;
  }

  function setEnabled(id, enabled) {
    const list = loadStoredList();
    const entry = list.find((s) => s.id === id);
    if (!entry) return false;
    entry.enabled = !!enabled;
    saveStoredList(list);
    if (!entry.enabled) {
      removeScriptStyles(id);
      menuCommands.set(id, []);
      ranScripts.delete(id);
    } else {
      executeEntry(entry, true);
    }
    document.dispatchEvent(new Event("sh:userscripts-updated"));
    return true;
  }

  function setBind(id, bindCode) {
    const list = loadStoredList();
    const entry = list.find((s) => s.id === id);
    if (!entry) return false;
    entry.bind = String(bindCode || "");
    saveStoredList(list);
    document.dispatchEvent(new Event("sh:userscripts-updated"));
    return true;
  }

  function removeScript(id) {
    removeScriptStyles(id);
    menuCommands.delete(id);
    ranScripts.delete(id);
    const list = loadStoredList();
    const target = list.find((s) => s.id === id);
    const next = list.filter((s) => s.id !== id);
    saveStoredList(next);
    if (target && target.source === "disk" && window.ipc) {
      try {
        window.ipc.postMessage(JSON.stringify({ cmd: "delete_userscript_file", filename: target.filename }));
      } catch (_) {}
    }
    document.dispatchEvent(new Event("sh:userscripts-updated"));
  }

  // Boot scripts immediately according to @run-at
  scheduleAll();

  return {
    parseMeta,
    list: () => loadStoredList(),
    install: installScript,
    setEnabled,
    setBind,
    remove: removeScript,
    runNow: (id) => {
      const entry = loadStoredList().find((s) => s.id === id);
      return entry ? executeEntry(entry, true) : false;
    },
    getMenuCommands: (id) => menuCommands.get(id) || [],
    isRunning: (id) => ranScripts.has(id),
    scanScript: scanScriptForCheats,
    getBlockedScripts: () => blockedDiskScripts.slice()
  };
})();
