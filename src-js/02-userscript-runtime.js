// 02-userscript-runtime.js — private controller for the Right Shift Userscripts tab.
const ShellHelperGM = (function () {
  const { parseMeta, parseAllMetas, urlMatches, assetURL, maxBytes, allowed } = solasScriptPolicy;
  const STORE_KEY = "sh-userscripts-v2";
  const GM_PREFIX = "sh-gm-store:";
  const runs = new Map();
  const failures = new Map();
  const disk = solasHost === window ? [] : (solasHost.diskScripts || []);
  const changed = () => document.dispatchEvent(new Event("sh:userscripts-updated"));
  const notify = (text, type = "err") => window.__shToast?.(text, { type });

  // ---------------------------------------------------------------------------
  // Function & Call-Site Anti-Cheat Scanner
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

  // Always parse the actual source again. Never trust serialized metadata, status
  // flags or a previous scan result when deciding which permissions to grant.
  function inspect(raw) {
    const code = String(raw ?? "").trim();
    if (!code || code.length > maxBytes || new TextEncoder().encode(code).length > maxBytes) {
      return { blocked: true, reasons: [code ? "Scripts are limited to 512 KiB." : "Paste or choose a userscript first."] };
    }
    const meta = parseMeta(code);
    try {
      const scan = scanScriptForCheats(code, meta);
      const reasons = [...scan.reasons, ...solasScriptPolicy.check(code, meta)];
      return { meta, name: meta.name, reasons, categories: scan.categories, blocked: reasons.length > 0,
        matchesPage: !reasons.length && urlMatches(meta) };
    } catch (_) {
      return { blocked: true, reasons: ["Could not safely inspect this script. Check the source and metadata."] };
    }
  }

  function loadScripts() {
    const current = window.__shLSJson(STORE_KEY, null);
    const saved = current ?? window.__shLSJson("sh-userscripts-v1", []);
    const list = [];
    if (!Array.isArray(saved)) return list;
    for (const item of saved) {
      if (!item || typeof item.code !== "string" || typeof item.id !== "string" || !item.id) continue;
      const code = item.code.replace(/\r\n?/g, "\n").trim();
      if (list.some(x => x.id === item.id || x.code === code)) continue;
      const check = inspect(code);
      // Old versions silently enabled disk imports. Retain the code and keybinds,
      // but require one explicit approval under the new permission model.
      const reviewRequired = !current || item.reviewRequired === true;
      list.push({ id: item.id, code, filename: String(item.filename || ""), bind: String(item.bind || ""),
        reviewRequired, enabled: !reviewRequired && item.enabled === true && !check.blocked, meta: check.meta || parseMeta(""),
        issues: check.reasons });
    }
    return list;
  }
  let entries = loadScripts();
  function commit(next) {
    const data = next.map(({ id, code, filename, bind, enabled, reviewRequired }) =>
      ({ id, code, filename, bind, enabled, reviewRequired }));
    if (!window.__shLSWrite(STORE_KEY, JSON.stringify(data), "gm.list")) {
      notify("Could not save userscripts. Check site storage or free some space.");
      return false;
    }
    entries = next;
    return true;
  }
  const get = id => entries.find(s => s.id === id);
  const sameScript = (a, b) => a.name === b.name && a.namespace === b.namespace;

  function saveScript(raw, opts = {}) {
    const review = inspect(raw);
    if (review.blocked) return review;
    const { meta } = review;
    const previous = opts.id && get(opts.id);
    if (opts.id && !previous) return { blocked: true, reasons: ["This script is no longer installed."] };
    if (entries.some(s => s !== previous && sameScript(s.meta, meta))) {
      return { blocked: true, reasons: ["Already installed. Use Edit on the existing script to update it."] };
    }
    const entry = {
      id: previous?.id || "usr:" + crypto.randomUUID(),
      filename: String(opts.filename || previous?.filename || ""),
      code: String(raw).replace(/\r\n?/g, "\n").trim(), bind: previous?.bind || "", enabled: opts.enabled === true, meta, issues: []
    };
    const next = previous ? entries.map(s => s === previous ? entry : s) : [...entries, entry];
    if (!commit(next)) return { blocked: true, reasons: ["Storage failed. The script was not saved."] };
    stop(entry.id);
    failures.delete(entry.id);
    if (entry.enabled) schedule(entry);
    changed();
    return entry;
  }

  function setEnabled(id, enabled) {
    const entry = get(id);
    if (!entry) return false;
    if (enabled && entry.reviewRequired) { notify("Review this imported script in Userscripts before enabling it."); return false; }
    if (enabled && entry.issues.length) { notify(entry.issues.join(" ")); return false; }
    const next = { ...entry, enabled: !!enabled };
    if (!commit(entries.map(s => s === entry ? next : s))) {
      if (!enabled) {
        entry.enabled = false;
        stop(id);
        notify("Stopped for this page only. Storage failed, so it may run again after reload.");
        changed();
      }
      return false;
    }
    stop(id);
    failures.delete(id);
    if (next.enabled) schedule(next);
    changed();
    return true;
  }
  function setBind(id, bind) {
    const entry = get(id);
    if (!entry) return false;
    const old = entry.bind;
    entry.bind = String(bind || "");
    if (!commit(entries)) { entry.bind = old; return false; }
    changed();
    return true;
  }
  function remove(id) {
    if (!get(id) || !commit(entries.filter(s => s.id !== id))) return false;
    stop(id);
    failures.delete(id);
    try { localStorage.removeItem(GM_PREFIX + id); } catch (_) { notify("Could not clear this script's saved values."); }
    changed();
    return true;
  }

  function stop(id) {
    const run = runs.get(id);
    if (!run) return;
    runs.delete(id);
    run.controller.abort();
    run.observer?.disconnect();
    clearTimeout(run.timeout);
    clearTimeout(run.idleTimer);
    if (run.idle != null) window.cancelIdleCallback?.(run.idle);
    run.port?.close();
    run.frame?.remove();
    if (run.blob) URL.revokeObjectURL(run.blob);
    for (const el of run.styles.values()) el.remove();
    run.commands.clear();
  }
  function active(run) {
    return runs.get(run.entry.id) === run && run.entry.enabled && urlMatches(run.entry.meta);
  }
  function fail(run, error) {
    if (runs.get(run.entry.id) !== run) return;
    const text = String(error?.message || error || "Execution failed").slice(0, 320);
    stop(run.entry.id);
    failures.set(run.entry.id, text);
    notify(run.entry.meta.name + " · " + text);
    changed();
  }
  function status(entry) {
    const run = runs.get(entry.id);
    if (entry.issues.length) return "Unsupported";
    if (!entry.enabled) return "Disabled";
    if (!urlMatches(entry.meta)) return "URL excluded";
    if (failures.has(entry.id)) return "Error";
    return run?.state || "Waiting";
  }

  // One generation owns every listener, fetch, frame and style for a script.
  // A removed or replaced generation must never start after a delayed callback.
  function schedule(entry) {
    if (!entry.enabled || entry.issues.length || !urlMatches(entry.meta) || runs.has(entry.id)) return false;
    const run = { entry, controller: new AbortController(), styles: new Map(), commands: new Map(),
      requests: new Map(), state: "Waiting" };
    runs.set(entry.id, run);
    const { signal } = run.controller;
    const phase = entry.meta.runAt;
    const begin = () => {
      if (!active(run)) return;
      run.state = "Loading";
      changed();
      start(run).catch(e => fail(run, e));
    };
    const afterDOM = () => {
      if (!active(run)) return;
      if (phase !== "document-idle") return begin();
      if (window.requestIdleCallback) run.idle = window.requestIdleCallback(begin, { timeout: 750 });
      else run.idleTimer = setTimeout(begin, 0);
    };
    if (phase === "document-start" || phase === "document-body") {
      const ready = () => phase === "document-start" ? document.documentElement : document.body;
      if (ready()) begin();
      else {
        run.observer = new MutationObserver(() => {
          if (ready()) { run.observer.disconnect(); begin(); }
        });
        run.observer.observe(document, { childList: true, subtree: true });
      }
    } else if (document.readyState === "complete" ||
      (document.readyState === "interactive" && performance.getEntriesByType?.("navigation")[0]?.domContentLoadedEventStart)) {
      afterDOM();
    } else document.addEventListener("DOMContentLoaded", afterDOM, { once: true, signal });
    return true;
  }

  // Use the web platform's normal CORS policy. No cookies, custom headers,
  // redirects, local URLs, or native network/file bridge.
  async function readAsset(input, signal, timeout = 12000) {
    const url = assetURL(input);
    const expected = url.hash.slice(8).toLowerCase();
    url.hash = "";
    const ctrl = new AbortController();
    const abort = () => ctrl.abort();
    if (signal.aborted) throw new Error("Cancelled.");
    signal.addEventListener("abort", abort, { once: true });
    const timer = setTimeout(abort, Math.max(1, Math.min(timeout || 12000, 15000)));
    try {
      const response = await fetch(url.href, {
        method: "GET", mode: "cors", credentials: "omit", redirect: "error",
        referrerPolicy: "no-referrer", signal: ctrl.signal
      });
      if (!response.ok) throw new Error("HTTP " + response.status);
      if (!response.body) throw new Error("Missing response.");
      if (Number(response.headers.get("content-length")) > maxBytes) {
        await response.body.cancel();
        throw new Error("Asset exceeds 512 KiB.");
      }
      const reader = response.body.getReader();
      const chunks = [];
      let size = 0;
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        size += value.length;
        if (size > maxBytes) { await reader.cancel(); throw new Error("Asset exceeds 512 KiB."); }
        chunks.push(value);
      }
      const bytes = new Uint8Array(size);
      let offset = 0;
      for (const chunk of chunks) { bytes.set(chunk, offset); offset += chunk.length; }
      if (expected) {
        const hash = new Uint8Array(await crypto.subtle.digest("SHA-256", bytes));
        const hex = Array.from(hash, n => n.toString(16).padStart(2, "0")).join("");
        if (hex !== expected) throw new Error("SHA-256 mismatch.");
      }
      return { response, bytes, text: new TextDecoder().decode(bytes) };
    } catch (e) {
      if (ctrl.signal.aborted) throw new Error(signal.aborted ? "Request cancelled." : "Request timed out.");
      throw new Error(url.hostname + " · " + (e.message === "Failed to fetch" ? "Network or CORS rejected the request." : e.message));
    } finally {
      clearTimeout(timer);
      signal.removeEventListener("abort", abort);
    }
  }
  function resourceData(asset) {
    const mime = (asset.response.headers.get("content-type") || "").split(";")[0].toLowerCase();
    const type = /^(?:image\/(?:png|webp|jpeg|gif)|text\/(?:css|plain)|application\/json)$/.test(mime) ? mime : "text/plain";
    let binary = "";
    for (let i = 0; i < asset.bytes.length; i += 8192) binary += String.fromCharCode(...asset.bytes.subarray(i, i + 8192));
    return { text: asset.text, url: "data:" + type + ";base64," + btoa(binary) };
  }
  async function handleGet(run, msg) {
    const { id, method, responseType, url } = msg;
    const { meta } = run.entry;
    const controller = new AbortController();
    const cancel = () => controller.abort();
    const signal = run.controller.signal;
    signal.addEventListener("abort", cancel, { once: true });
    run.requests.set(id, controller);
    try {
      if (method !== "GET" || !["json", "text", "arraybuffer", "blob"].includes(responseType)) {
        throw new Error("Use an anonymous GET with text, json, blob or arraybuffer.");
      }
      if (!meta.connects.some(h => h.toLowerCase() === assetURL(url).hostname)) {
        throw new Error("This host was not approved by @connect.");
      }
      const asset = await readAsset(url, controller.signal, msg.timeout);
      if (!active(run)) return;
      const response = responseType === "json" ? JSON.parse(asset.text)
        : responseType === "arraybuffer" ? asset.bytes.buffer
        : responseType === "blob" ? new Blob([asset.bytes], { type: "application/octet-stream" }) : asset.text;
      run.port.postMessage({ type: "response", id, result: { status: asset.response.status,
        statusText: asset.response.statusText, readyState: 4, finalUrl: asset.response.url,
        responseText: asset.text, response, responseHeaders: "content-type: " + (asset.response.headers.get("content-type") || "") } });
    } catch (e) {
      if (active(run)) run.port.postMessage({ type: "response", id, error: e.message,
        event: controller.signal.aborted ? "onabort" : e.message === "Request timed out." ? "ontimeout" : "onerror" });
    } finally {
      signal.removeEventListener("abort", cancel);
      run.requests.delete(id);
    }
  }

  // The overlay owns its full CSS. Project only a narrow presentation subset
  // onto game elements. Never pass raw selectors or declarations to the page.
  function themeCSS(css) {
    if (!css || typeof CSSStyleSheet !== "function" || !CSSStyleSheet.prototype.replaceSync) return "";
    const sheet = new CSSStyleSheet();
    if (/[\\@]/.test(css)) return "";
    sheet.replaceSync(css);
    const output = [];
    for (const rule of sheet.cssRules) {
      if (rule.type !== 1 || rule.cssRules?.length) continue;
      const selector = rule.selectorText;
      if (!/^[a-zA-Z0-9_.#, >*-]+$/.test(selector) && selector !== ":root") continue;
      const declarations = [];
      for (const property of rule.style) {
        if (!/^(?:color|background-color|border(?:-(?:top|bottom|left|right))?-color|outline(?:-color)?|text-shadow|box-shadow|font-weight|font-style|--ss-[a-zA-Z0-9_-]+)$/.test(property)) continue;
        const value = rule.style.getPropertyValue(property).trim();
        if (!/^[\w#%.,() +\-]+$/.test(value) || /(?:url|image|attr|paint|element|expression|src|var|env)\s*\(/i.test(value)) continue;
        declarations.push(property + ":" + value + (rule.style.getPropertyPriority(property) ? " !important" : ""));
      }
      if (declarations.length) {
        const scope = ":not(#sh-client-root, #sh-client-root *, #sh-toast-stack, #sh-toast-stack *, iframe, input, textarea, select, form, form *)";
        output.push(":is(" + selector + ")" + scope + "{" + declarations.join(";") + "}");
      }
    }
    return output.join("\n");
  }
  function applyStyle(run, id, css) {
    if (typeof css !== "string" || css.length > 131072 || (!run.styles.has(id) && run.styles.size >= 32)) {
      throw new Error("Too many styles or style exceeds 128 KiB.");
    }
    const text = themeCSS(css);
    let el = run.styles.get(id);
    if (!text) {
      el?.remove();
      run.styles.delete(id);
      return;
    }
    if (!el) {
      el = document.createElement("style");
      el.setAttribute("data-sh-userscript", run.entry.id);
      (document.head || document.documentElement).appendChild(el);
      run.styles.set(id, el);
    }
    el.textContent = text;
  }

  function handleMessage(run, msg) {
    if (!active(run) || !msg || typeof msg !== "object") return;
    const { entry } = run;
    const { meta } = entry;
    const can = name => allowed(meta, "GM_" + name) || allowed(meta, "GM." + name);
    const id = msg.id;
    const validId = Number.isSafeInteger(id) && id > 0;
    switch (msg.type) {
      case "running":
        clearTimeout(run.timeout);
        run.state = "Running";
        changed();
        return;
      case "error":
        throw new Error(typeof msg.message === "string" ? msg.message : "Script failed.");
      case "store": {
        const op = msg.remove ? "deleteValue" : "setValue";
        if (!can(op) && !can(op + "s")) break;
        if (typeof msg.json !== "string" || msg.json.length > 131072 || new TextEncoder().encode(msg.json).length > 131072) break;
        const value = JSON.parse(msg.json);
        if (!value || typeof value !== "object" || Array.isArray(value)) break;
        if (!window.__shLSWrite(GM_PREFIX + entry.id, msg.json, "gm.store")) throw new Error("Could not save script values.");
        return;
      }
      case "style":
        if (!can("addStyle") || !validId) break;
        applyStyle(run, id, msg.css);
        return;
      case "menu":
        if (!can("registerMenuCommand") || !validId || typeof msg.caption !== "string" || run.commands.size >= 40) break;
        run.commands.set(id, { id, caption: msg.caption.slice(0, 100),
          fn: () => { if (active(run)) run.port.postMessage({ type: "command", id }); } });
        changed();
        return;
      case "unmenu":
        if (!can("unregisterMenuCommand") || !validId) break;
        run.commands.delete(id);
        changed();
        return;
      case "toast":
        if (!can("notification") || typeof msg.text !== "string") break;
        notify(meta.name + " · " + msg.text.slice(0, 240), "ok");
        return;
      case "get":
        if ((!can("xmlhttpRequest") && !allowed(meta, "GM.xmlHttpRequest")) || !validId ||
          run.requests.has(id) || run.requests.size >= 6 || typeof msg.url !== "string") break;
        handleGet(run, msg);
        return;
      case "abort":
        run.requests.get(id)?.abort();
        return;
    }
    throw new Error("Unsupported or unauthorized overlay request.");
  }

  function mountOverlay(run, payload) {
    const frame = document.createElement("iframe");
    if (!("sandbox" in frame) || typeof MessageChannel !== "function") throw new Error("This WebView cannot isolate userscripts.");
    run.frame = frame;
    frame.setAttribute("sandbox", "allow-scripts");
    frame.setAttribute("aria-hidden", "true");
    frame.setAttribute("inert", "");
    frame.setAttribute("tabindex", "-1");
    frame.setAttribute("referrerpolicy", "no-referrer");
    frame.setAttribute("data-solas-overlay", run.entry.id);
    frame.title = "Solas overlay · " + run.entry.meta.name;
    frame.style.cssText = "position:fixed!important;inset:0!important;width:100%!important;height:100%!important;border:0!important;pointer-events:none!important;background:transparent!important;z-index:2147480000!important;";
    const nonce = crypto.randomUUID().replaceAll("-", "");
    const csp = "default-src 'none'; base-uri 'none'; form-action 'none'; frame-src 'none'; worker-src 'none'; connect-src 'none'; " +
      "img-src data:; style-src 'unsafe-inline'; script-src 'nonce-" + nonce + "'";
    const html = '<!doctype html><meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="' + csp +
      '"><meta name="referrer" content="no-referrer"><style>body{margin:0;color:white;font:14px system-ui}</style>' +
      '<body><script nonce="' + nonce + '">(' + solasOverlayGuest.toString() + ')();<\/script>';
    run.blob = URL.createObjectURL(new Blob([html], { type: "text/html" }));
    const { signal } = run.controller;
    const ready = event => {
      if (!event.isTrusted || event.source !== frame.contentWindow || event.origin !== "null" || event.data !== "solas:overlay-ready" ||
          event.ports?.length !== 1 || !active(run) || run.port) return;
      window.removeEventListener("message", ready);
      URL.revokeObjectURL(run.blob);
      run.blob = null;
      run.port = event.ports[0];
      run.port.onmessage = e => {
        try { handleMessage(run, e.data); } catch (err) { fail(run, err); }
      };
      run.port.onmessageerror = () => fail(run, "Invalid overlay message.");
      run.port.postMessage(payload);
    };
    window.addEventListener("message", ready, { signal });
    let loaded = false;
    frame.addEventListener("load", () => {
      if (loaded) fail(run, "Overlay navigation is not supported.");
      loaded = true;
    }, { signal });
    frame.addEventListener("error", () => fail(run, "The site blocked the isolated overlay."), { signal });
    run.timeout = setTimeout(() => fail(run, run.port
      ? "The script did not finish starting within 15 seconds."
      : "The site or WebView blocked the isolated overlay. No page fallback was used."), 15000);
    frame.src = run.blob;
    (document.body || document.documentElement).appendChild(frame);
  }

  async function start(run) {
    const { entry } = run;
    const { meta, code } = entry;
    const { signal } = run.controller;
    const requirements = [], resources = Object.create(null);
    for (const url of meta.requires) {
      const { text } = await readAsset(url, signal);
      if (!active(run)) return;
      const scan = scanScriptForCheats(text);
      if (scan.blocked) throw new Error("Blocked @require · " + scan.reasons.join(", "));
      requirements.push(text);
    }
    for (const [name, url] of Object.entries(meta.resources)) {
      const asset = await readAsset(url, signal);
      if (!active(run)) return;
      resources[name] = resourceData(asset);
    }
    if (!active(run)) return;
    const source = [...requirements, code].join("\n;\n");
    if (requirements.length) {
      const scan = scanScriptForCheats(source);
      if (scan.blocked) throw new Error("Blocked dependency combination · " + scan.reasons.join(", "));
    }
    const info = {
      scriptHandler: "Solas", version: window.SH_VERSION,
      scriptMetaStr: code.slice(0, code.search(/==\/UserScript==/i) + "==/UserScript==".length),
      script: { ...meta, grant: meta.grants, "run-at": meta.runAt }
    };
    const grants = solasScriptPolicy.apiNames.flatMap(k => ["GM_" + k, "GM." + k])
      .concat("GM.getResourceUrl", "GM.xmlHttpRequest").filter(g => allowed(meta, g));
    const values = window.__shLSJson(GM_PREFIX + entry.id, {});
    mountOverlay(run, { type: "init", source, info, grants, values, resources });
  }

  function reconcile() {
    for (const entry of entries) {
      if (!urlMatches(entry.meta)) stop(entry.id);
      else if (!failures.has(entry.id)) schedule(entry);
    }
    changed();
  }
  window.addEventListener("pagehide", () => { for (const id of runs.keys()) stop(id); });
  window.addEventListener("pageshow", e => { if (e.persisted) reconcile(); });
  window.addEventListener("popstate", reconcile);
  window.addEventListener("hashchange", reconcile);
  window.navigation?.addEventListener("currententrychange", reconcile);
  for (const entry of entries) schedule(entry);

  return {
    parseMeta, parseAllMetas, inspect, urlMatches, scanScript: scanScriptForCheats, maxBytes,
    list: () => entries.map(s => ({ ...s, status: status(s), lastError: failures.get(s.id) || s.issues.join(" ") })),
    diskImports: () => disk.filter(f => f?.filename && f?.code && !entries.some(s => s.code === f.code.replace(/\r\n?/g, "\n").trim())),
    install: (code, opts = {}) => saveScript(code, { filename: opts.filename, enabled: opts.enabled }),
    updateCode: (id, code, enabled = false) => get(id) ? saveScript(code, { id, enabled }) : null,
    setEnabled, setBind, remove,
    runNow(id) {
      const entry = get(id);
      if (!entry?.enabled || !urlMatches(entry.meta)) return false;
      stop(id);
      failures.delete(id);
      return schedule(entry);
    },
    getMenuCommands: id => Array.from(runs.get(id)?.commands.values() || []),
    isRunning: id => runs.get(id)?.state === "Running",
    isLoading: id => runs.get(id)?.state === "Loading"
  };
})();
