// 02-userscript-runtime.js — Core Mod Built-In Tampermonkey/Violentmonkey-Compatible Userscript Engine

window.ShellHelperGM = (function () {
  const STORE_KEY = "sh-userscripts-v1";
  const GM_PREFIX = "sh-gm-store:";
  const REQ_CACHE_PREFIX = "sh-gm-req:";
  const liveStyles = new Map(); // scriptId -> Set<HTMLStyleElement>
  const menuCommands = new Map(); // scriptId -> Array<{ id, caption, fn }>
  const valueListeners = new Map(); // listenerId -> { scriptId, key, fn }
  let nextValListenerId = 1;
  const memAssetCache = new Map(); // url -> string
  const loadingScripts = new Set();
  const ranScripts = new Set();
  let blockedDiskScripts = [];
  let earlyBodyStaging = null;

  // ---------------------------------------------------------------------------
  // 1. Metadata Parser (supports multi-header detection, @require, @resource)
  // ---------------------------------------------------------------------------
  function parseMetaBlock(blockText) {
    const meta = {
      name: "Untitled Userscript",
      namespace: "shell-helper",
      version: "1.6.0",
      description: "",
      author: "Custom",
      supportUrl: "",
      icon: "",
      matches: [],
      excludes: [],
      requires: [],
      resources: {},
      runAt: "document-end",
      grants: []
    };
    const lines = String(blockText || "").split(/\r?\n/);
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
      else if (k === "supporturl" || k === "homepage" || k === "homepageurl") meta.supportUrl = v;
      else if (k === "icon" || k === "icon64") meta.icon = v;
      else if (k === "match" || k === "include") meta.matches.push(v);
      else if (k === "exclude") meta.excludes.push(v);
      else if (k === "require") {
        if (v && !meta.requires.includes(v)) meta.requires.push(v);
      } else if (k === "resource") {
        const rm = /^(\S+)\s+(\S+)$/.exec(v);
        if (rm) meta.resources[rm[1]] = rm[2];
      } else if (k === "run-at") meta.runAt = v;
      else if (k === "grant") meta.grants.push(v);
    }
    return meta;
  }

  function parseMeta(code) {
    const m = /\/\/\s*==UserScript==([\s\S]*?)\/\/\s*==\/UserScript==/.exec(String(code || ""));
    return m ? parseMetaBlock(m[1]) : parseMetaBlock("");
  }

  function parseAllMetas(code) {
    const src = String(code || "");
    const rx = /\/\/\s*==UserScript==([\s\S]*?)\/\/\s*==\/UserScript==/g;
    const out = [];
    let m;
    while ((m = rx.exec(src)) !== null) {
      out.push(parseMetaBlock(m[1]));
    }
    return out;
  }

  // ---------------------------------------------------------------------------
  // 2. Function & Call-Site Anti-Cheat Scanner
  //    Strips JS comments & CSS/HTML template blobs first so words in comments
  //    or theme CSS never trigger false positives, while accurately detecting
  //    scripts that implement or invoke Aimbot, ESP/Wallhack, Silent-Aim,
  //    Anti-Bloom, Hitbox scaling, WASM aim hooks, or packet tampering.
  // ---------------------------------------------------------------------------
  function extractExecutableCode(raw) {
    const s = String(raw || "");
    const n = s.length;
    const codeParts = [];
    const shortStrings = [];
    let i = 0;

    const looksLikeCssOrMarkup = (lit) => {
      if (lit.length < 48) return false;
      if (/<\/?(?:div|span|style|section|button|input|label|svg|table)\b/i.test(lit)) return true;
      if (/[:;][^{}]{1,140}\{[^}]*:[^}]*;/.test(lit) || /:root\s*\{/.test(lit) || /!important/.test(lit)) return true;
      return false;
    };

    function scanRange(endAtTemplateBrace) {
      while (i < n) {
        const ch = s[i];
        const next = i + 1 < n ? s[i + 1] : "";

        if (endAtTemplateBrace && ch === "}") {
          i++;
          return;
        }
        // Single-line comment
        if (ch === "/" && next === "/") {
          i += 2;
          while (i < n && s[i] !== "\n" && s[i] !== "\r") i++;
          codeParts.push("\n");
          continue;
        }
        // Multi-line comment
        if (ch === "/" && next === "*") {
          i += 2;
          while (i < n && !(s[i] === "*" && s[i + 1] === "/")) i++;
          i += 2;
          codeParts.push(" ");
          continue;
        }
        // Single or double quoted string
        if (ch === "'" || ch === '"') {
          const quote = ch;
          i++;
          const start = i;
          while (i < n && s[i] !== quote) {
            if (s[i] === "\\") i += 2;
            else i++;
          }
          const lit = s.slice(start, i);
          if (i < n) i++;
          if (!looksLikeCssOrMarkup(lit)) {
            if (lit.length <= 96) shortStrings.push(lit);
            codeParts.push('"' + (lit.length <= 64 ? lit.replace(/["\\\r\n]/g, " ") : "") + '"');
          } else {
            codeParts.push('""');
          }
          continue;
        }
        // Template literal (preserve ${...} executable expressions, strip CSS/HTML body)
        if (ch === "`") {
          i++;
          let chunk = "";
          while (i < n && s[i] !== "`") {
            if (s[i] === "\\") {
              chunk += s.slice(i, i + 2);
              i += 2;
            } else if (s[i] === "$" && s[i + 1] === "{") {
              if (chunk && !looksLikeCssOrMarkup(chunk) && chunk.length <= 96) shortStrings.push(chunk);
              chunk = "";
              i += 2;
              codeParts.push(" (");
              scanRange(true);
              codeParts.push(") ");
            } else {
              chunk += s[i++];
            }
          }
          if (i < n) i++;
          if (chunk && !looksLikeCssOrMarkup(chunk) && chunk.length <= 96) {
            shortStrings.push(chunk);
            codeParts.push('"' + chunk.replace(/["\\\r\n]/g, " ") + '"');
          } else {
            codeParts.push('""');
          }
          continue;
        }

        codeParts.push(ch);
        i++;
      }
    }

    scanRange(false);
    return {
      execCode: codeParts.join(""),
      shortStringsText: shortStrings.join("\n")
    };
  }

  const CHEAT_META_SIGNATURES = [
    { rx: /\b(shellhax|libertymutual|statefarm\s*client|statefarmclient)\b/i, category: "Cheat Client", label: "Known cheat client signature" },
    { rx: /\b(caringjellyemu|onlypuppy7\/libertymutual|hydroflame52\d*\/statefarm)\b/i, category: "Cheat Client", label: "Known cheat client repository/author" },
    { rx: /\b(aimbot|aimlock|silent[\s_-]*aim|semi[\s_-]*silent|wallhack|triggerbot|spinbot)\b/i, category: "Aimbot / Wallhack", label: "Aimbot / Wallhack metadata declaration" },
    { rx: /\b(anti[\s_-]*bloom|no[\s_-]*spread|esp\s*\+\s*aim|aimbot\s*\+\s*esp|see\s+through\s+walls)\b/i, category: "Aimbot / ESP", label: "Cheat overlay metadata declaration" }
  ];

  // Function & call-site rules evaluated strictly on comment/CSS-stripped executable JS
  const CHEAT_FUNCTION_RULES = [
    {
      category: "Aimbot",
      label: "Aimbot / Silent-Aim function call or hook",
      rx: /\b(calcAimAngles|computeSilentAngles|dirToYawPitch|setToYawPitch|coordsForYawPitch|predictPositionSF|predictBloom|predictBloomSmooth|rayCollidesWithPlayer|getLineOfSightNative|set_mouse_params|beforeFiring|SSH_SERVERSYNC|realPointerListener|updateAimbot|_aimMouse|_aimTraceFlush|aimbotAntiSnap|enableAimbot)\b/
    },
    {
      category: "Aimbot",
      label: "Aimbot / Silent-Aim / Triggerbot module logic",
      rx: /\b(aimbot|aimlock|silentAim|semiSilent|silentSync|autoAim|triggerbot|spinbot)\s*(?:[:=(.\[]|\?\.)/i
    },
    {
      category: "Aimbot",
      label: "Aimbot / Silent-Aim symbol definition",
      rx: /\b(?:function|const|let|var)\s+(aimbot|aimlock|silentAim|semiSilent|silentSync|autoAim|triggerbot|spinbot)\b/i
    },
    {
      category: "ESP / Wallhack",
      label: "ESP / Wallhack rendering function",
      rx: /\b(playerESP|ammoESP|grenadeESP|itemEsp|enableESP|enableTracers|renderESP|drawEsp|clearESP|disposeEspFor|ensureEspBox|ensureEspTracer|updateEspTracer|pierceWalls|_espLoop|_espSurface)\b/
    },
    {
      category: "Exploit",
      label: "Anti-bloom / No-spread / Packet cheat function",
      rx: /\b(antiBloom|bloomSmooth|noSpread|grenadeMax|antiSneak|forceMainThreadEngine)\b/
    }
  ];

  function scanScriptForCheats(code, meta) {
    const src = String(code || "");
    const primaryMeta = meta || parseMeta(src);
    const allMetas = parseAllMetas(src);
    if (!allMetas.length) allMetas.push(primaryMeta);

    const reasons = [];
    const categories = [];
    const pushHit = (category, label) => {
      if (!reasons.includes(label)) reasons.push(label);
      if (category && !categories.includes(category)) categories.push(category);
    };

    // 1. Metadata scan across ALL ==UserScript== blocks in the payload
    for (const m of allMetas) {
      const metaText = [m.name, m.namespace, m.author, m.description, m.supportUrl].filter(Boolean).join(" \n ");
      for (const rule of CHEAT_META_SIGNATURES) {
        if (rule.rx.test(metaText)) pushHit(rule.category, rule.label);
      }
    }

    // 2. Strip comments and CSS/HTML blobs so only actual JS code & short tokens are inspected
    const { execCode, shortStringsText } = extractExecutableCode(src);

    for (const rule of CHEAT_FUNCTION_RULES) {
      if (rule.rx.test(execCode)) pushHit(rule.category, rule.label);
    }

    // 3. Engine & network call-site exploit checks
    if (/WebAssembly\s*\.\s*instantiate(?:Streaming)?\b/.test(execCode) && /\b(game_mouse_move|game_frame)\b/.test(execCode + "\n" + shortStringsText)) {
      pushHit("Exploit", "WASM engine aim/frame export hooking");
    }
    if (/Worker\s*\.\s*prototype\s*\.\s*postMessage\b/.test(execCode) && /\b(set_look|mouse_move)\b/.test(shortStringsText)) {
      pushHit("Aimbot", "Worker camera/mouse look injection");
    }
    if (/\bWorker unavailable\b/.test(shortStringsText) && /\bError\s*\(/.test(execCode)) {
      pushHit("Exploit", "Rust worker downgrade exploit");
    }
    if (/arr\s*\[\s*0\s*\]\s*===?\s*49\b/.test(execCode) && /arr\s*\[\s*1\s*\]\s*=\s*255\b/.test(execCode)) {
      pushHit("Exploit", "Binary grenade packet tampering");
    }
    if (/arr\s*\[\s*0\s*\]\s*===?\s*39\b/.test(execCode) && /\bconstructChatPacket\b/.test(execCode)) {
      pushHit("Exploit", "Binary WebSocket packet spam exploit");
    }
    if (/\b(?:bodyMesh\s*\.\s*scaling\s*\.\s*(?:set|x|y|z)|eggSize\s*=)\b/.test(execCode) && /\b(?:players|roster|enemy)\b/i.test(execCode)) {
      pushHit("Exploit", "Enemy hitbox / model scaling");
    }

    // 4. Multi-signal behavioral call-site detection (requires concrete enemy enumeration + aim/ESP calls)
    const hasEnemyEnum = /\b(hud\s*\.\s*positions|hud\s*\.\s*roster|extractEnemies|ss\s*\.\s*players|yourPlayer)\b/.test(execCode);
    const hasEspRenderCall = /\b(worldToScreen|BOX_EDGES|CreateLineSystem|setDepthFunction|forceWireframe|alwaysSelectAsActiveMesh)\b/.test(execCode)
      || /\brenderingGroupId\s*=\s*[123]\b/.test(execCode);
    const hasAimSolverCall = /\b(radianDiff|radianAngleDiff|calcYaw|calculateYaw|calculatePitch)\b/.test(execCode)
      || (/Math\s*\.\s*atan2\s*\(/.test(execCode) && /\b(targetYaw|targetPitch)\b/.test(execCode));
    const hasSyntheticLookCall = (/\bMouseEvent\s*\(\s*["']mousemove["']/.test(execCode) && /\bmovementX\b/.test(execCode))
      || /\b(set_look|mouse_move)\b/.test(shortStringsText);

    if (hasEnemyEnum && hasEspRenderCall) {
      pushHit("ESP / Wallhack", "ESP entity projection & overlay rendering calls");
    }
    if (hasAimSolverCall && hasSyntheticLookCall) {
      pushHit("Aimbot", "Automated yaw/pitch solver & synthetic mouse look dispatch");
    }

    return {
      blocked: reasons.length > 0,
      name: primaryMeta.name || "Untitled Userscript",
      reasons,
      categories
    };
  }

  function warnBlockedScript(scan) {
    const msg = `Blocked by Solas Anti-Cheat: "${scan.name}" cannot be added as a script (${scan.reasons.join("; ")}).`;
    if (window.__shToast) window.__shToast(msg, { type: "err", ms: 8000 });
    try { console.warn("[Solas Anti-Cheat]", msg); } catch (_) {}
  }

  // ---------------------------------------------------------------------------
  // 3. URL Matching & Persistent Script Storage
  // ---------------------------------------------------------------------------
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
        nextBlocked.push({ filename: d.filename, name: scan.name, reasons: scan.reasons, categories: scan.categories });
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

  function notifyValueListeners(scriptId, key, oldVal, newVal, remote) {
    valueListeners.forEach((rec) => {
      if (rec.scriptId === scriptId && rec.key === key && typeof rec.fn === "function") {
        try { rec.fn(key, oldVal, newVal, !!remote); } catch (_) {}
      }
    });
  }

  function removeScriptStyles(scriptId) {
    const set = liveStyles.get(scriptId);
    if (!set) return;
    set.forEach((el) => {
      try { el.disabled = true; el.remove(); } catch (_) {}
    });
    set.clear();
  }

  // ---------------------------------------------------------------------------
  // 4. @require & @resource Asset Caching + Early document-start Body Shim
  // ---------------------------------------------------------------------------
  function readCachedAsset(url) {
    if (memAssetCache.has(url)) return memAssetCache.get(url);
    const stored = window.__shLSRead ? window.__shLSRead(REQ_CACHE_PREFIX + url, null) : null;
    if (typeof stored === "string" && stored.length > 0) {
      memAssetCache.set(url, stored);
      return stored;
    }
    return null;
  }

  function writeCachedAsset(url, text) {
    const str = String(text || "");
    memAssetCache.set(url, str);
    if (str.length > 0 && str.length <= 180000 && window.__shLSWrite) {
      window.__shLSWrite(REQ_CACHE_PREFIX + url, str, "gm.req");
    }
  }

  async function fetchAssetText(url) {
    const hit = readCachedAsset(url);
    if (hit !== null) return hit;
    const res = await fetch(url);
    if (!res || !res.ok) throw new Error(`Failed to load ${url} (HTTP ${(res && res.status) || 0})`);
    const txt = await res.text();
    writeCachedAsset(url, txt);
    return txt;
  }

  function ensureEarlyBodyProxy() {
    if (typeof document === "undefined" || document.body || typeof Proxy !== "function") return document;
    if (!earlyBodyStaging) {
      earlyBodyStaging = document.createElement("div");
      earlyBodyStaging.id = "sh-early-body-staging";
      const flushStaging = () => {
        if (!earlyBodyStaging || !document.body) return;
        while (earlyBodyStaging.firstChild) {
          document.body.appendChild(earlyBodyStaging.firstChild);
        }
        earlyBodyStaging = null;
      };
      document.addEventListener("DOMContentLoaded", flushStaging, { once: true });
      setTimeout(flushStaging, 50);
    }
    return new Proxy(document, {
      get(target, prop) {
        if (prop === "body") return target.body || earlyBodyStaging;
        const v = target[prop];
        return typeof v === "function" ? v.bind(target) : v;
      },
      set(target, prop, val) {
        target[prop] = val;
        return true;
      }
    });
  }

  // ---------------------------------------------------------------------------
  // 5. Full Tampermonkey / Violentmonkey GM_* & GM.* Context Builder
  // ---------------------------------------------------------------------------
  function buildGMContext(entry, resourceMap) {
    const scriptId = entry.id;
    const meta = entry.meta || parseMeta(entry.code);
    const resTextMap = resourceMap || {};
    let cmdSeq = 1;
    if (!menuCommands.has(scriptId)) menuCommands.set(scriptId, []);

    const gmInfo = {
      scriptHandler: "Solas Userscript Runtime",
      version: window.SH_VERSION || "1.6.0",
      scriptMetaStr: "",
      script: {
        name: meta.name,
        namespace: meta.namespace,
        version: meta.version,
        description: meta.description,
        author: meta.author,
        matches: meta.matches,
        excludes: meta.excludes,
        requires: meta.requires || [],
        resources: meta.resources || {},
        "run-at": meta.runAt
      }
    };

    function GM_getValue(key, def) {
      const store = getScriptStore(scriptId);
      return Object.prototype.hasOwnProperty.call(store, key) ? store[key] : def;
    }
    function GM_setValue(key, val) {
      const store = getScriptStore(scriptId);
      const had = Object.prototype.hasOwnProperty.call(store, key);
      const oldVal = had ? store[key] : undefined;
      store[key] = val;
      setScriptStore(scriptId, store);
      if (!had || oldVal !== val) notifyValueListeners(scriptId, key, oldVal, val, false);
    }
    function GM_deleteValue(key) {
      const store = getScriptStore(scriptId);
      const had = Object.prototype.hasOwnProperty.call(store, key);
      const oldVal = had ? store[key] : undefined;
      delete store[key];
      setScriptStore(scriptId, store);
      if (had) notifyValueListeners(scriptId, key, oldVal, undefined, false);
    }
    function GM_listValues() {
      return Object.keys(getScriptStore(scriptId));
    }
    function GM_addValueChangeListener(key, fn) {
      const id = nextValListenerId++;
      valueListeners.set(id, { scriptId, key: String(key), fn });
      return id;
    }
    function GM_removeValueChangeListener(id) {
      valueListeners.delete(Number(id));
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
    function GM_addElement(parentOrTag, tagOrAttrs, maybeAttrs) {
      let parent = null;
      let tag = "";
      let attrs = {};
      if (typeof parentOrTag === "string") {
        tag = parentOrTag;
        attrs = (tagOrAttrs && typeof tagOrAttrs === "object") ? tagOrAttrs : {};
        parent = document.head || document.body || document.documentElement;
      } else {
        parent = parentOrTag || document.head || document.body || document.documentElement;
        tag = String(tagOrAttrs || "div");
        attrs = (maybeAttrs && typeof maybeAttrs === "object") ? maybeAttrs : {};
      }
      const el = document.createElement(tag);
      if (tag.toLowerCase() === "style") {
        el.setAttribute("data-sh-userscript", scriptId);
        if (!liveStyles.has(scriptId)) liveStyles.set(scriptId, new Set());
        liveStyles.get(scriptId).add(el);
      }
      Object.keys(attrs).forEach((k) => {
        if (k === "textContent") el.textContent = attrs[k];
        else if (k === "innerHTML") el.innerHTML = attrs[k];
        else if (typeof attrs[k] === "function" && k.startsWith("on")) el.addEventListener(k.slice(2), attrs[k]);
        else if (attrs[k] !== undefined && attrs[k] !== null) el.setAttribute(k, String(attrs[k]));
      });
      if (parent && typeof parent.appendChild === "function") parent.appendChild(el);
      return el;
    }
    function GM_getResourceText(name) {
      if (Object.prototype.hasOwnProperty.call(resTextMap, name)) return resTextMap[name];
      const url = meta.resources && meta.resources[name];
      if (url) {
        const cached = readCachedAsset(url);
        if (cached !== null) return cached;
      }
      return "";
    }
    function GM_getResourceURL(name) {
      const txt = GM_getResourceText(name);
      const url = (meta.resources && meta.resources[name]) || "";
      if (txt && typeof btoa === "function") {
        try {
          const mime = /\.css(?:[?#]|$)/i.test(url) ? "text/css" : /\.json(?:[?#]|$)/i.test(url) ? "application/json" : "text/plain";
          return `data:${mime};base64,${btoa(unescape(encodeURIComponent(txt)))}`;
        } catch (_) {}
      }
      return url;
    }
    function GM_setClipboard(text) {
      const str = String(text ?? "");
      if (typeof window.__shCopyText === "function") {
        window.__shCopyText(str);
        return;
      }
      if (typeof navigator !== "undefined" && navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(str).catch(() => {});
      }
    }
    function GM_openInTab(url, opts) {
      const cleanUrl = String(url || "").trim();
      if (!cleanUrl) return { closed: true, close() {} };
      const active = typeof opts === "boolean" ? !opts : !(opts && opts.active === false);
      let win = null;
      try {
        if (typeof window.open === "function") {
          win = window.open(cleanUrl, "_blank", active ? "noopener" : "noopener,noreferrer");
        }
      } catch (_) {}
      return {
        get closed() { return !win || !!win.closed; },
        close() { try { if (win && typeof win.close === "function") win.close(); } catch (_) {} },
        onclose: null
      };
    }
    function GM_download(detailsOrUrl, filename) {
      const details = typeof detailsOrUrl === "string"
        ? { url: detailsOrUrl, name: filename || "download" }
        : (detailsOrUrl || {});
      const targetUrl = String(details.url || "");
      const targetName = String(details.name || filename || "download");
      if (!targetUrl) return { abort() {} };
      fetch(targetUrl, { headers: details.headers || {} })
        .then((r) => r.blob())
        .then((blob) => {
          const objUrl = URL.createObjectURL(blob);
          const a = document.createElement("a");
          a.href = objUrl;
          a.download = targetName;
          (document.body || document.documentElement).appendChild(a);
          a.click();
          a.remove();
          setTimeout(() => URL.revokeObjectURL(objUrl), 2500);
          if (typeof details.onload === "function") details.onload({ finalUrl: targetUrl });
        })
        .catch((err) => {
          try {
            const a = document.createElement("a");
            a.href = targetUrl;
            a.download = targetName;
            a.target = "_blank";
            a.click();
          } catch (_) {}
          if (typeof details.onerror === "function") details.onerror(err);
        });
      return { abort() {} };
    }
    function GM_notification(textOrOpts, title, _image, onclick) {
      const msg = typeof textOrOpts === "string"
        ? (title ? `${title}: ${textOrOpts}` : textOrOpts)
        : [textOrOpts && textOrOpts.title, textOrOpts && textOrOpts.text].filter(Boolean).join(": ");
      const cb = typeof textOrOpts === "object" && textOrOpts ? textOrOpts.onclick : onclick;
      if (msg && window.__shToast) {
        const el = window.__shToast(msg);
        if (el && typeof cb === "function") el.addEventListener("click", cb);
      }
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
          let responseText = "";
          let response = null;
          if (details.responseType === "arraybuffer") {
            response = await res.arrayBuffer();
          } else if (details.responseType === "blob") {
            response = await res.blob();
          } else {
            responseText = await res.text();
            response = responseText;
            if (details.responseType === "json") {
              try { response = JSON.parse(responseText); } catch (_) {}
            }
          }
          let headersStr = "";
          if (res.headers && typeof res.headers.forEach === "function") {
            res.headers.forEach((v, k) => { headersStr += `${k}: ${v}\r\n`; });
          }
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
      addValueChangeListener: (k, f) => Promise.resolve(GM_addValueChangeListener(k, f)),
      removeValueChangeListener: (i) => Promise.resolve(GM_removeValueChangeListener(i)),
      addStyle: (css) => Promise.resolve(GM_addStyle(css)),
      addElement: (a, b, c) => Promise.resolve(GM_addElement(a, b, c)),
      getResourceText: (n) => Promise.resolve(GM_getResourceText(n)),
      getResourceUrl: (n) => Promise.resolve(GM_getResourceURL(n)),
      setClipboard: (t) => Promise.resolve(GM_setClipboard(t)),
      openInTab: (u, o) => Promise.resolve(GM_openInTab(u, o)),
      download: (d, n) => Promise.resolve(GM_download(d, n)),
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
      GM_addValueChangeListener,
      GM_removeValueChangeListener,
      GM_addStyle,
      GM_addElement,
      GM_getResourceText,
      GM_getResourceURL,
      GM_setClipboard,
      GM_openInTab,
      GM_download,
      GM_notification,
      GM_registerMenuCommand,
      GM_unregisterMenuCommand,
      GM_xmlhttpRequest,
      GM_log
    };
  }

  function persistScriptError(scriptId, errMsg) {
    const list = loadStoredList();
    const target = list.find((s) => s.id === scriptId);
    if (target && target.lastError !== errMsg) {
      target.lastError = errMsg;
      saveStoredList(list);
    }
  }

  function runWithResolvedAssets(entry, meta, reqBodies, resMap) {
    ranScripts.add(entry.id);
    loadingScripts.delete(entry.id);
    removeScriptStyles(entry.id);
    menuCommands.set(entry.id, []);

    const ctx = buildGMContext(entry, resMap);
    const keys = Object.keys(ctx);
    const vals = keys.map((k) => ctx[k]);
    const docArg = ensureEarlyBodyProxy();
    const combinedSource = reqBodies.length
      ? `${reqBodies.join("\n;\n")}\n;\n${entry.code}`
      : entry.code;

    try {
      const fn = new Function("window", "document", ...keys, `${combinedSource}\n//# sourceURL=solas-userscript-${encodeURIComponent(meta.name || entry.id)}.js`);
      fn.call(window, window, docArg, ...vals);
      entry.lastError = "";
      persistScriptError(entry.id, "");
      return true;
    } catch (e) {
      entry.lastError = String((e && e.message) || e);
      persistScriptError(entry.id, entry.lastError);
      window.__shErr("gm.exec." + entry.id, e);
      if (window.__shToast) window.__shToast(`Userscript error (${meta.name}): ${entry.lastError}`, { type: "err" });
      document.dispatchEvent(new Event("sh:userscripts-updated"));
      return false;
    }
  }

  function executeEntry(entry, force) {
    if (!entry || !entry.enabled) return false;
    if (!force && (ranScripts.has(entry.id) || loadingScripts.has(entry.id))) return false;
    const meta = entry.meta || parseMeta(entry.code);
    entry.meta = meta;
    const scan = scanScriptForCheats(entry.code, meta);
    if (scan.blocked) {
      entry.enabled = false;
      entry.lastError = "Blocked by Solas Anti-Cheat: " + scan.reasons.join("; ");
      warnBlockedScript(scan);
      return false;
    }
    if (!urlMatches(meta)) return false;

    const reqUrls = Array.isArray(meta.requires) ? meta.requires : [];
    const resEntries = meta.resources && typeof meta.resources === "object" ? Object.entries(meta.resources) : [];

    // Fast synchronous path when no @require/@resource or all assets are already cached
    const syncReqs = [];
    const syncRes = {};
    let needsAsyncFetch = false;
    for (const u of reqUrls) {
      const hit = readCachedAsset(u);
      if (hit === null) { needsAsyncFetch = true; break; }
      syncReqs.push(hit);
    }
    if (!needsAsyncFetch) {
      for (const [rName, rUrl] of resEntries) {
        const hit = readCachedAsset(rUrl);
        if (hit === null) { needsAsyncFetch = true; break; }
        syncRes[rName] = hit;
      }
    }

    if (!needsAsyncFetch) {
      return runWithResolvedAssets(entry, meta, syncReqs, syncRes);
    }

    // Async path: fetch external @require and @resource dependencies, cache them, then run
    loadingScripts.add(entry.id);
    Promise.all([
      Promise.all(reqUrls.map((u) => fetchAssetText(u))),
      Promise.all(resEntries.map(([rName, rUrl]) => fetchAssetText(rUrl).then((txt) => [rName, txt]).catch(() => [rName, ""])))
    ])
      .then(([loadedReqs, loadedResPairs]) => {
        const resMap = {};
        for (const [k, v] of loadedResPairs) resMap[k] = v;
        runWithResolvedAssets(entry, meta, loadedReqs, resMap);
        document.dispatchEvent(new Event("sh:userscripts-updated"));
      })
      .catch((err) => {
        loadingScripts.delete(entry.id);
        entry.lastError = String((err && err.message) || err);
        persistScriptError(entry.id, entry.lastError);
        if (window.__shToast) window.__shToast(`Userscript @require failed (${meta.name}): ${entry.lastError}`, { type: "err" });
        document.dispatchEvent(new Event("sh:userscripts-updated"));
      });
    return true;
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
      return { blocked: true, name: scan.name, reasons: scan.reasons, categories: scan.categories };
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
      lastError: "",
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

  function updateScriptCode(id, newCode) {
    const codeStr = String(newCode || "");
    const meta = parseMeta(codeStr);
    const scan = scanScriptForCheats(codeStr, meta);
    if (scan.blocked) {
      warnBlockedScript(scan);
      return { blocked: true, name: scan.name, reasons: scan.reasons, categories: scan.categories };
    }
    const list = loadStoredList();
    const entry = list.find((s) => s.id === id);
    if (!entry) return null;
    entry.code = codeStr;
    entry.meta = meta;
    entry.lastError = "";
    saveStoredList(list);
    if (entry.source === "disk" && window.ipc) {
      try {
        window.ipc.postMessage(JSON.stringify({ cmd: "save_userscript_file", filename: entry.filename, code: entry.code }));
      } catch (_) {}
    }
    if (entry.enabled) executeEntry(entry, true);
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
      loadingScripts.delete(id);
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
    loadingScripts.delete(id);
    valueListeners.forEach((rec, lid) => {
      if (rec.scriptId === id) valueListeners.delete(lid);
    });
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
    parseAllMetas,
    list: () => loadStoredList(),
    install: installScript,
    updateCode: updateScriptCode,
    setEnabled,
    setBind,
    remove: removeScript,
    runNow: (id) => {
      const entry = loadStoredList().find((s) => s.id === id);
      return entry ? executeEntry(entry, true) : false;
    },
    getMenuCommands: (id) => menuCommands.get(id) || [],
    isRunning: (id) => ranScripts.has(id),
    isLoading: (id) => loadingScripts.has(id),
    scanScript: scanScriptForCheats,
    getBlockedScripts: () => blockedDiskScripts.slice()
  };
})();
