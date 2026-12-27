// Metadata shared by the editor, the disk import list and every execution.
// Matching narrows the built-in HTTPS game allowlist. No directive can expand it.
const solasScriptPolicy = (() => {
  const maxBytes = 512 * 1024;
  const phases = new Set(["document-start", "document-body", "document-end", "document-idle"]);
  const assetHosts = new Set([
    "cdn.jsdelivr.net", "cdnjs.cloudflare.com", "unpkg.com", "code.jquery.com",
    "ajax.googleapis.com", "raw.githubusercontent.com", "update.greasyfork.org"
  ]);
  const apiNames = [
    "getValue", "setValue", "deleteValue", "listValues", "getValues", "setValues", "deleteValues",
    "addValueChangeListener", "removeValueChangeListener", "addStyle", "addElement",
    "registerMenuCommand", "unregisterMenuCommand", "notification", "log",
    "getResourceText", "getResourceURL", "xmlhttpRequest"
  ];
  const supported = new Set(["GM_info", "GM.info", "GM.getResourceUrl", "GM.xmlHttpRequest",
    ...apiNames.flatMap(key => ["GM_" + key, "GM." + key])]);

  function parseMetaBlock(text) {
    const meta = {
      name: "", namespace: "", version: "", description: "", author: "", supportUrl: "", icon: "",
      matches: [], includes: [], excludes: [], excludeMatches: [], requires: [],
      resources: Object.create(null), grants: [], connects: [], noframes: false,
      runAt: "document-idle", problems: []
    };
    const multi = new Map([
      ["match", "matches"], ["include", "includes"], ["exclude", "excludes"],
      ["exclude-match", "excludeMatches"], ["grant", "grants"], ["require", "requires"],
      ["connect", "connects"]
    ]);
    const names = new Map([
      ["name", "name"], ["description", "description"], ["namespace", "namespace"],
      ["version", "version"], ["author", "author"], ["icon", "icon"], ["icon64", "icon"],
      ["supporturl", "supportUrl"], ["homepage", "supportUrl"], ["homepageurl", "supportUrl"]
    ]);
    let count = 0;
    for (const line of String(text).split(/\r\n?|\n/)) {
      const match = /^\s*\/\/\s*@([^\s]+)(?:\s+(.+?))?\s*$/.exec(line);
      if (!match) continue;
      if (++count > 256 || line.length > 8192) {
        meta.problems.push("Use up to 256 metadata entries of at most 8,192 characters each.");
        break;
      }
      const key = match[1].toLowerCase(), value = (match[2] || "").trim();
      if (names.has(key)) meta[names.get(key)] = value;
      else if (/^(name|description):[a-z-]+$/.test(key)) {
        const field = key.split(":")[0];
        if (!meta[field]) meta[field] = value;
      } else if (multi.has(key)) {
        const list = meta[multi.get(key)];
        if (!value) meta.problems.push("Missing @" + key + " value.");
        else if (!list.includes(value)) list.push(value);
      } else if (key === "run-at") meta.runAt = value.toLowerCase();
      else if (key === "noframes") meta.noframes = true;
      else if (key === "resource") {
        const parts = /^(\S+)\s+(\S+)$/.exec(value);
        if (!parts || Object.hasOwn(meta.resources, parts[1])) meta.problems.push("Invalid or duplicate @resource name.");
        else meta.resources[parts[1]] = parts[2];
      } else if (["unwrap", "webrequest", "run-in"].includes(key)
        || (key === "inject-into" && !["auto", "content"].includes(value.toLowerCase()))
        || (key === "sandbox" && !/^(?:DOM|JavaScript)$/i.test(value))) {
        meta.problems.push("Unsupported @" + key + ". Scripts run in the Solas overlay only.");
      }
    }
    return meta;
  }

  function headers(code) {
    return String(code).matchAll(/^[\t \uFEFF]*\/\/\s*==UserScript==[ \t]*\r?$([\s\S]*?)^[ \t]*\/\/\s*==\/UserScript==[ \t]*\r?$/gmi);
  }
  function parseAllMetas(code) {
    return Array.from(headers(code), m => parseMetaBlock(m[1]));
  }
  function parseMeta(code) {
    const first = headers(code).next().value;
    return parseMetaBlock(first ? first[1] : "");
  }

  // Literal text plus '*' globs. Do not compile user-controlled regular expressions
  // on the client UI thread. A wildcard in the host never consumes path characters.
  function glob(pattern, input) {
    let p = 0, i = 0, star = -1, mark = 0;
    while (i < input.length) {
      if (pattern[p] === "*") { star = p++; mark = i; }
      else if (pattern[p] === input[i]) { ++p; ++i; }
      else if (star !== -1) { p = star + 1; i = ++mark; }
      else return false;
    }
    while (pattern[p] === "*") ++p;
    return p === pattern.length;
  }

  function splitPattern(pattern, include) {
    if (pattern.length > 1024 || /[\s\\#]/.test(pattern)) return null;
    if (pattern === "<all_urls>" || pattern === "*") return { any: true };
    if (pattern.startsWith("/")) return null;
    if (include) pattern = pattern.replace(/^http\*:\/\//i, "*://");
    const parts = /^(\*|https?):\/\/([^/]+)(\/.*)?$/i.exec(pattern);
    if (!parts) return include && !pattern.includes("://") ? { glob: pattern } : null;
    const [, scheme, rawHost, path] = parts;
    const host = rawHost.toLowerCase();
    if (!path && !include) return null;
    if (include ? !/^[a-z0-9*.-]+$/.test(host) :
      host !== "*" && !/^(?:\*\.)?[a-z0-9-]+(?:\.[a-z0-9-]+)*$/.test(host)) return null;
    return { scheme: scheme.toLowerCase(), host, path: path || "/*" };
  }
  function matches(pattern, u, include) {
    const parsed = splitPattern(pattern, include);
    if (!parsed) return false;
    if (parsed.any) return true;
    if (parsed.glob) return glob(parsed.glob, u.origin + u.pathname + u.search);
    if (parsed.scheme !== "*" && parsed.scheme + ":" !== u.protocol) return false;
    const h = parsed.host;
    const hostOK = h === "*" || h === u.hostname ||
      (!include && h.startsWith("*.") && (u.hostname === h.slice(2) || u.hostname.endsWith(h.slice(1)))) ||
      (include && glob(h, u.hostname));
    return hostOK && glob(parsed.path, u.pathname + u.search);
  }
  function sensitiveURL(u) {
    // Account callbacks may carry encoded paths or credentials in the fragment.
    let path, params;
    try {
      path = decodeURIComponent(u.pathname);
      params = decodeURIComponent(u.search + u.hash);
    } catch (_) { return true; }
    return /(?:^|\/)(?:auth|oauth2?|login|sign-?in|account|password|reset|payment|checkout|__)(?:\/|$)/i.test(path)
      || /(?:[?#&]|^)(?:code|(?:access_|id_|refresh_|auth_)?token|password|secret|api_?key)=/i.test(params);
  }
  function urlMatches(meta, href = location.href) {
    const u = solasGameURL(href);
    if (!u || (window.top && window.self !== window.top) || sensitiveURL(u)) return false;
    if (meta.excludes.some(p => matches(p, u, true)) || meta.excludeMatches.some(p => matches(p, u, false))) return false;
    return (!meta.matches.length && !meta.includes.length) ||
      meta.matches.some(p => matches(p, u, false)) || meta.includes.some(p => matches(p, u, true));
  }

  function assetURL(input) {
    let url;
    try { url = new URL(input); } catch (_) { throw new Error("Expected an absolute HTTPS asset URL."); }
    if (url.protocol !== "https:" || url.username || url.password || url.port || !assetHosts.has(url.hostname)) {
      throw new Error("Only supported public HTTPS asset hosts are allowed.");
    }
    if (sensitiveURL(url)) throw new Error("Do not use account or credential URLs for assets.");
    if (url.hash && !/^#sha256=[a-f\d]{64}$/i.test(url.hash)) throw new Error("Use a SHA-256 hex digest for asset integrity.");
    return url;
  }

  function check(code, meta) {
    const first = headers(code).next().value;
    const errors = [...meta.problems];
    if (!first || code.slice(0, first.index).trim()) {
      errors.push("Paste a complete // ==UserScript== header followed by the script.");
    } else if (headers(code.slice(first.index + first[0].length)).next().value) {
      errors.push("Import one userscript at a time.");
    } else if (!code.slice(first.index + first[0].length).trim()) errors.push("The script has no code below its header.");
    if (!meta.name) errors.push("Add a nonempty @name.");
    if (!phases.has(meta.runAt)) errors.push("Unsupported @run-at " + meta.runAt + ".");
    for (const [directive, list, include] of [
      ["match", meta.matches, false], ["exclude-match", meta.excludeMatches, false],
      ["include", meta.includes, true], ["exclude", meta.excludes, true]
    ]) {
      if (list.some(p => !splitPattern(p, include))) errors.push("Invalid @" + directive + ". Use an HTTP(S) wildcard pattern without a fragment or regular expression.");
    }
    if (meta.grants.includes("none") && meta.grants.length !== 1) errors.push("Use @grant none on its own.");
    for (const g of meta.grants) {
      if (g !== "none" && !supported.has(g)) errors.push("Unsupported @grant " + g + ". No privileged or page access.");
    }
    if (meta.connects.some(h => !assetHosts.has(h.toLowerCase()))) {
      errors.push("@connect must name a supported public asset host. Wildcards are disabled.");
    }
    if (meta.grants.some(g => /^GM[._]xmlhttprequest$/i.test(g)) && !meta.connects.length) {
      errors.push("Add an explicit @connect for the public asset host.");
    }
    const urls = [...meta.requires, ...Object.values(meta.resources)];
    if (urls.length > 12) errors.push("Use at most 12 dependencies.");
    for (const raw of urls) {
      try { assetURL(raw); } catch (e) { errors.push(e.message); }
    }
    return [...new Set(errors)];
  }
  function allowed(meta, grant) {
    // Existing header-only Solas scripts keep the non-network GM helpers.
    if (!meta.grants.length) return !/xmlhttprequest/i.test(grant);
    return meta.grants.includes(grant);
  }
  return { maxBytes, parseMeta, parseAllMetas, check, urlMatches, assetURL, allowed, apiNames };
})();
