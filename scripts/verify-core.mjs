import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import crypto from "node:crypto";
import assert from "node:assert/strict";

const ROOT = path.resolve(import.meta.dirname, "..");
const SRC_JS = path.join(ROOT, "src-js");
const CORE_FILE = path.join(ROOT, "solascore.user.js");
const PHOTO_FILE = path.join(ROOT, "solas_photobooth.html");

console.log("[verify] 1. Checking forbidden cheat/bypass & residual brand strings...");
const allJsFiles = fs.readdirSync(SRC_JS).filter((f) => f.endsWith(".js")).map((f) => path.join(SRC_JS, f));
for (const f of [...allJsFiles, CORE_FILE]) {
  const txt = fs.readFileSync(f, "utf8");
  const base = path.basename(f);
  assert.ok(!/adsBlocked\s*=/.test(txt), `Forbidden adblock bypass found in ${f}`);
  if (base !== "02-userscript-runtime.js" && base !== "10-gui-right-shift.js" && base !== "solascore.user.js") {
    assert.ok(!/aimbot|wallhack/i.test(txt), `Forbidden cheat string found in ${f}`);
  }
  if (base !== "01-engine-patches.js" && base !== "solascore.user.js") {
    assert.ok(!/this\.inventory\[/.test(txt), `Unexpected inventory access found in ${f}`);
  }
  assert.ok(!/identitytoolkit\.googleapis\.com/i.test(txt), `Forbidden Firebase Identity endpoint found in ${f}`);
  assert.ok(!/linkWithPopup/i.test(txt), `Forbidden Google linkWithPopup auth call found in ${f}`);
  assert.ok(!/sh-account-switcher/i.test(txt), `Removed sh-account-switcher found in ${f}`);
  assert.ok(!/DEFAULT_FIREBASE_KEY/.test(txt), `Removed DEFAULT_FIREBASE_KEY found in ${f}`);
  assert.ok(!/P\.scene|babylonjs-canvas|setHardwareScalingLevel|spriteManagers|skipPointerMovePicking/.test(txt), `Dead Babylon reference found in ${f}`);
  assert.ok(!/better\s*hud|better\s*ui|virogear/i.test(txt), `Disallowed branding string found in ${f}`);
  assert.ok(!/[\u4e00-\u9fff]/.test(txt), `Chinese/CJK text found in ${f}`);
  const withoutValoCdn = txt.replaceAll("https://raw.githubusercontent.com/Virojet/Shell-Shockers-Valorant-Kill-Sounds/", "");
  assert.ok(!/virojet/i.test(withoutValoCdn), `Unexpected author mention found in ${f}`);
}

const coreText = fs.readFileSync(CORE_FILE, "utf8");
const coreNoCdn = coreText.replaceAll("https://x.yolkbot.xyz", "");
assert.ok(!/yolkbot/i.test(coreNoCdn), "Unexpected 'yolkbot' string remained in bundled core script");

assert.ok(!/discord\.com\/api\/webhooks\/\d+/i.test(coreText), "Plaintext Discord webhook token found in bundled core script");
assert.ok(!coreText.includes("abacus.jasoncameron.dev"), "External install counter telemetry must be omitted");
assert.equal(fs.existsSync(PHOTO_FILE), false, "solas_photobooth.html must be removed");
assert.equal(fs.existsSync(path.join(SRC_JS, "photobooth")), false, "src-js/photobooth must be removed");
assert.ok(!coreText.includes("__SH_PHOTOBOOTH_HTML__"), "Bundled core must not embed photobooth HTML");
assert.ok(fs.statSync(CORE_FILE).size < 1024 * 1024, `solascore.user.js too large (${fs.statSync(CORE_FILE).size} bytes)`);

console.log("[verify] 2. Simulating browser DOM & executing solascore.user.js...");

class MockElement {
  constructor(tag) {
    this.tagName = tag.toUpperCase();
    if (this.tagName === "IFRAME") { this.sandbox = {}; this.contentWindow = {}; }
    this.id = "";
    this.className = "";
    this.style = {
      _props: {},
      setProperty(k, v) { this._props[k] = v; },
      getPropertyValue(k) { return this._props[k] || ""; },
      removeProperty(k) { delete this._props[k]; }
    };
    this.attributes = {};
    this.dataset = {};
    this.children = [];
    this.parentNode = null;
    this.isConnected = false;
    this.listeners = {};
    this._text = "";
    this._html = "";
    this.value = "";
    this.checked = false;
    this.type = "";
    this.options = [];
    this.classList = {
      _set: new Set(),
      add: (...c) => c.forEach((x) => this.classList._set.add(x)),
      remove: (...c) => c.forEach((x) => this.classList._set.delete(x)),
      toggle: (c, f) => (f === undefined ? (this.classList._set.has(c) ? this.classList._set.delete(c) : this.classList._set.add(c)) : (f ? this.classList._set.add(c) : this.classList._set.delete(c))),
      contains: (c) => this.classList._set.has(c)
    };
  }
  setAttribute(k, v) {
    this.attributes[k] = String(v);
    if (k === "id") this.id = String(v);
    if (k.startsWith("data-")) this.dataset[k.slice(5)] = String(v);
  }
  getAttribute(k) { return this.attributes[k] ?? null; }
  appendChild(ch) {
    if (!ch) return ch;
    ch.parentNode = this;
    ch.isConnected = this.isConnected || this.tagName === "HTML" || this.tagName === "HEAD" || this.tagName === "BODY";
    if (!this.children.includes(ch)) this.children.push(ch);
    const mark = (n, conn) => { n.isConnected = conn; (n.children || []).forEach((c) => mark(c, conn)); };
    mark(ch, ch.isConnected);
    if (ch.tagName === "IFRAME" && ch.getAttribute("data-solas-overlay")) loadMockOverlay(ch);
    return ch;
  }
  append(...nodes) { nodes.forEach((n) => this.appendChild(n)); }
  remove() {
    if (this.parentNode) {
      this.parentNode.children = this.parentNode.children.filter((c) => c !== this);
      this.parentNode = null;
    }
    this.isConnected = false;
  }
  addEventListener(ev, fn) { (this.listeners[ev] = this.listeners[ev] || []).push(fn); }
  removeEventListener(ev, fn) { if (this.listeners[ev]) this.listeners[ev] = this.listeners[ev].filter((f) => f !== fn); }
  dispatchEvent(ev) {
    (this.listeners[ev.type] || []).forEach((fn) => fn(ev));
    return true;
  }
  get firstElementChild() { return this.children[0] || null; }
  get lastElementChild() { return this.children[this.children.length - 1] || null; }
  set textContent(v) { this._text = String(v); }
  get textContent() { return this._text; }
  set innerText(v) { this._text = String(v); }
  get innerText() { return this._text; }
  set innerHTML(v) {
    this._html = String(v);
    this.children = [];
    const stack = [this];
    const tagRe = /<\/?([a-zA-Z0-9-]+)([^>]*)>/g;
    let m;
    while ((m = tagRe.exec(this._html)) !== null) {
      const full = m[0];
      const tag = m[1].toUpperCase();
      const attrsStr = m[2] || "";
      if (full.startsWith("</")) {
        if (stack.length > 1) stack.pop();
        continue;
      }
      const el = new MockElement(tag);
      const attrRe = /([a-zA-Z0-9_-]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'))?/g;
      let am;
      while ((am = attrRe.exec(attrsStr)) !== null) {
        const ak = am[1];
        const av = am[2] ?? am[3] ?? "";
        el.setAttribute(ak, av);
        if (ak === "class") el.className = av;
      }
      stack[stack.length - 1].appendChild(el);
      const voidTags = new Set(["INPUT", "IMG", "BR", "HR"]);
      if (!attrsStr.endsWith("/") && !voidTags.has(tag)) stack.push(el);
    }
  }
  get innerHTML() { return this._html; }
  closest() { return null; }
  querySelector(sel) { return this.querySelectorAll(sel)[0] || null; }
  querySelectorAll(sel) {
    const out = [];
    const walk = (node) => {
      for (const ch of node.children || []) {
        if (sel.startsWith("#") && ch.id === sel.slice(1)) out.push(ch);
        else if (sel.startsWith(".") && ch.className.split(/\s+/).includes(sel.slice(1))) out.push(ch);
        else if (/^[a-zA-Z0-9-]+$/.test(sel) && ch.tagName === sel.toUpperCase()) out.push(ch);
        else if (/^([a-zA-Z0-9-]+)\[([^=\]]+)(?:="([^"]*)")?\]$/.test(sel)) {
          const m = /^([a-zA-Z0-9-]+)\[([^=\]]+)(?:="([^"]*)")?\]$/.exec(sel);
          if (ch.tagName === m[1].toUpperCase() && ch.getAttribute(m[2]) !== null && (!m[3] || ch.getAttribute(m[2]) === m[3])) out.push(ch);
        } else if (sel.startsWith("[") && sel.endsWith("]")) {
          const m = /^\[([^=\]]+)(?:="([^"]*)")?\]$/.exec(sel);
          if (m && ch.getAttribute(m[1]) !== null && (!m[2] || ch.getAttribute(m[1]) === m[2])) out.push(ch);
        }
        walk(ch);
      }
    };
    walk(this);
    return out;
  }
  getBoundingClientRect() { return { left: 0, top: 0, width: 100, height: 100 }; }
  getClientRects() { return [{ width: 100, height: 100 }]; }
}

const lsMap = new Map();
const docListeners = {};
const winListeners = {};
const doc = {
  readyState: "complete",
  hidden: false,
  pointerLockElement: null,
  activeElement: null,
  documentElement: new MockElement("html"),
  head: new MockElement("head"),
  body: new MockElement("body"),
  createElement: (t) => new MockElement(t),
  getElementById(id) { return this.documentElement.querySelector("#" + id); },
  querySelector(sel) { return this.documentElement.querySelector(sel); },
  querySelectorAll(sel) { return this.documentElement.querySelectorAll(sel); },
  addEventListener(ev, fn) { (docListeners[ev] = docListeners[ev] || []).push(fn); },
  removeEventListener(ev, fn) { if (docListeners[ev]) docListeners[ev] = docListeners[ev].filter((f) => f !== fn); },
  dispatchEvent(ev) { (docListeners[ev.type] || []).forEach((fn) => fn(ev)); },
  exitPointerLock() {}
};
doc.documentElement.isConnected = true;
doc.documentElement.appendChild(doc.head);
doc.documentElement.appendChild(doc.body);

const origPhotoCalls_unused = 0;
const mockWorkers = [];
class MockWorker {
  constructor(url, opts) {
    this.url = String(url);
    this.opts = opts || null;
    this.posted = [];
    this.listeners = {};
    mockWorkers.push(this);
  }
  postMessage(msg) { this.posted.push(msg); }
  addEventListener(ev, fn) { (this.listeners[ev] = this.listeners[ev] || []).push(fn); }
  removeEventListener(ev, fn) { if (this.listeners[ev]) this.listeners[ev] = this.listeners[ev].filter((f) => f !== fn); }
  emitMessage(data) { (this.listeners.message || []).forEach((fn) => fn({ data })); }
}

let origPhotoCalls = 0;
let origNotifyCalls = 0;
const fetchCalls = [];
const blobs = new Map();
const sandbox = {
  console,
  innerWidth: 1920,
  innerHeight: 1080,
  devicePixelRatio: 1,
  Worker: MockWorker,
  setTimeout,
  clearTimeout,
  setInterval,
  clearInterval,
  queueMicrotask,
  btoa: (s) => Buffer.from(String(s), "binary").toString("base64"),
  atob: (s) => Buffer.from(String(s), "base64").toString("binary"),
  crypto, AbortController, TextDecoder, TextEncoder,
  URL: class MockURL extends URL {
    static createObjectURL(blob) {
      const key = "blob:mock-" + crypto.randomUUID();
      blobs.set(key, blob);
      return key;
    }
    static revokeObjectURL(url) { blobs.delete(url); }
  },
  Blob: class MockBlob { constructor(parts, opts) { this.parts = parts; this.opts = opts; } },
  Event: class MockEvent { constructor(type) { this.type = type; } preventDefault() {} stopPropagation() {} stopImmediatePropagation() {} },
  KeyboardEvent: class MockKeyEvent { constructor(type, init = {}) { this.type = type; Object.assign(this, init); } preventDefault() {} stopPropagation() {} },
  MutationObserver: class MockMO { observe() {} disconnect() {} },
  MessageChannel: class MockMC { constructor() { this.port1 = { onmessage: null }; this.port2 = { postMessage: () => {} }; } },
  HTMLCanvasElement: class MockCanvas {},
  HTMLScriptElement: class MockScript {},
  HTMLElement: MockElement,
  Node: MockElement,
  requestAnimationFrame: (fn) => setTimeout(() => fn(performance.now()), 16),
  cancelAnimationFrame: (id) => clearTimeout(id),
  performance,
  localStorage: {
    getItem: (k) => (lsMap.has(k) ? lsMap.get(k) : null),
    setItem: (k, v) => lsMap.set(k, String(v)),
    removeItem: (k) => lsMap.delete(k)
  },
  document: doc,
  __SH_VERIFY_MODE__: true,
  location: { href: "https://shellshock.io/" },
  fetch: (url, init) => {
    fetchCalls.push({ url: String(url), init });
    return Promise.resolve({ ok: true, status: 204, json: () => Promise.resolve([]), text: () => Promise.resolve("") });
  },
  vueApp: { openPhotoBooth: () => { origPhotoCalls++; }, shellIngameNotification: () => { origNotifyCalls++; } },
  extern: { openPhotoBooth: () => { origPhotoCalls++; }, catalog: { findItemById: (id) => ({ id, name: "Item " + id, item_type_name: "Primary" }) } },
  addEventListener: (ev, fn) => { (winListeners[ev] = winListeners[ev] || []).push(fn); },
  removeEventListener: (ev, fn) => { winListeners[ev] = (winListeners[ev] || []).filter(f => f !== fn); }
};
sandbox.window = sandbox;
sandbox.self = sandbox;
sandbox.HTMLElement.prototype.appendChild = MockElement.prototype.appendChild;
sandbox.Node.prototype.textContent = "";

// No privileged test switch in production. The offline suite observes the private
// controller only in this copy and runs trusted fixture code in a second mock DOM.
// Real browser isolation is covered separately by verify-userscripts-browser.mjs.
const bundleForTests = coreText.replace(/\}\)\(\);\s*$/, "window.testScripts = ShellHelperGM;\n})();");
vm.runInNewContext(bundleForTests, sandbox, { filename: "solascore.user.js" });
assert.equal(sandbox.ShellHelperGM, undefined, "The page must not receive the script manager");
const R = sandbox.ShellHelperRegistry;
const GM = sandbox.testScripts;

const guestDocuments = new Map();
async function until(check, reason) {
  for (let i = 0; i < 100; ++i) {
    if (check()) return;
    await new Promise(resolve => setTimeout(resolve, 10));
  }
  assert.fail(reason + " " + JSON.stringify(GM.list().map(({ status, lastError }) => ({ status, lastError }))));
}
function loadMockOverlay(frame) {
  const html = blobs.get(frame.src)?.parts.join("");
  const bootstrap = /<script nonce="([^"]+)">([\s\S]+)<\/script>/.exec(html);
  assert.ok(bootstrap, "Missing isolated guest bootstrap");
  assert.equal(frame.getAttribute("sandbox"), "allow-scripts");
  const guestDoc = {
    ...doc, currentScript: { nonce: bootstrap[1] }, documentElement: new MockElement("html"),
    head: new MockElement("head"), body: new MockElement("body"), dispatchEvent() {}
  };
  guestDoc.documentElement.append(guestDoc.head, guestDoc.body);
  guestDocuments.set(frame.getAttribute("data-solas-overlay"), guestDoc);
  const guest = {
    document: guestDoc, console, MessageChannel, TextEncoder, MutationObserver: sandbox.MutationObserver,
    addEventListener() {}, dispatchEvent() {}, Event: sandbox.Event,
    parent: {
      postMessage(data, target, ports) {
        const event = { isTrusted: true, source: frame.contentWindow, origin: "null", data, ports };
        for (const fn of [...(winListeners.message || [])]) fn(event);
      }
    }
  };
  guest.window = guest;
  const context = vm.createContext(guest);
  const append = guestDoc.head.appendChild.bind(guestDoc.head);
  guestDoc.head.appendChild = el => {
    append(el);
    if (el.tagName === "SCRIPT") vm.runInContext(el.textContent, context);
    return el;
  };
  vm.runInContext(bootstrap[2], context);
}
const T = sandbox.SolasThemes;
assert.ok(R, "ShellHelperRegistry missing");
assert.ok(GM, "ShellHelperGM missing");
assert.ok(T, "SolasThemes missing");

const uncapDefault = R.getMod("uncap-fps").enabled;
assert.equal(uncapDefault, false, "uncap-fps must be OFF by default");
assert.equal(sandbox.__shPerfState.uncapFps, false, "__shPerfState.uncapFps must be false by default");
assert.equal(sandbox.__shPerfState.defaultFpsCap, 0, "__shPerfState.defaultFpsCap must default to 0 (Auto Monitor Hz)");
sandbox.__shSetMonitorHz(240);
assert.equal(sandbox.__shPerfState.monitorHz, 240, "__shSetMonitorHz(240) failed");
assert.equal(sandbox.__shEffectiveMonitorHz(), 240, "__shEffectiveMonitorHz() should return 240");
assert.equal(R.getMod("builtin-adblock").enabled, true, "builtin-adblock must be ON by default");
const adCss = doc.getElementById("solas-adblock-css");
assert.ok(adCss, "#solas-adblock-css missing");
const adHideSelectors = adCss._text.split("{")[0];
assert.ok(!adHideSelectors.includes(".pause-ad-wrap"), "#solas-adblock-css must never hide .pause-ad-wrap");
assert.ok(!adHideSelectors.includes("#respawn-menu"), "#solas-adblock-css must never hide #respawn-menu");
assert.ok(!adHideSelectors.includes("#weapon_select"), "#solas-adblock-css must never hide #weapon_select");
assert.ok(!adHideSelectors.includes("#inGameUI"), "#solas-adblock-css must never hide #inGameUI");
assert.ok(Array.isArray(sandbox.aiptag.cmd) && typeof sandbox.aiptag.cmd.push === "function", "window.aiptag.cmd must be an Array");
const splashEl = doc.getElementById("solas-boot-splash");
assert.ok(splashEl && splashEl._html.includes("*Not associated with BWD, made by @drag_los on discord."), "Boot splash or disclaimer missing");
assert.equal(sandbox.__shIsBlockedAdUrl("https://api.adinplay.com/libs/aiptag/pub/abc.js"), true, "AdBlock failed to block adinplay URL");
assert.equal(sandbox.__shIsBlockedAdUrl("https://shellshock.io/js/shellshock.js"), false, "AdBlock wrongly blocked game URL");

const expectedSections = ["combat", "world", "hud_stats", "automation", "fun", "shell_helper", "friends", "spotify", "themes", "userscripts", "performance"];
assert.deepEqual(Array.from(R.SECTIONS.map((s) => s.id)), expectedSections, "Section IDs mismatch");
const emojiRe = /[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/u;
for (const sec of R.SECTIONS) {
  assert.ok(!emojiRe.test(sec.label), `Emoji found in section label: ${sec.label}`);
  if (sec.id !== "userscripts" && sec.id !== "themes") {
    assert.ok(R.getBySection(sec.id).length > 0, `Section '${sec.id}' has no mods!`);
  }
}

console.log(`[verify] 3. Testing Right-Shift GUI toggle, emoji-free chrome, & Theme Uploader (${R.getMods().length} mods)...`);
const rootEl = doc.getElementById("sh-client-root");
assert.ok(rootEl, "#sh-client-root not mounted");

doc.dispatchEvent(new sandbox.KeyboardEvent("keydown", { code: "ShiftLeft" }));
assert.notEqual(rootEl.style.display, "flex", "ShiftLeft wrongly opened GUI!");

const dummyInput = new MockElement("input");
doc.activeElement = dummyInput;
doc.dispatchEvent(new sandbox.KeyboardEvent("keydown", { code: "ShiftRight", target: dummyInput }));
assert.equal(rootEl.style.display, "flex", "ShiftRight failed to open GUI when input focused");
assert.ok(!emojiRe.test(rootEl._html), "Emoji found inside Solas GUI shell!");
doc.dispatchEvent(new sandbox.KeyboardEvent("keydown", { code: "ShiftRight", target: dummyInput }));
assert.equal(rootEl.style.display, "none", "Second ShiftRight failed to close GUI");
doc.activeElement = null;

// Verify SolasThemes preset + uploaded CSS theme lifecycle
T.applyPreset("graphite_ice");
assert.equal(doc.documentElement.style.getPropertyValue("--solas-accent"), "#7dd3fc", "Theme preset accent CSS var mismatch");
const cssEntry = T.addCssTheme("Test Sakura", "body { color: pink; }", true);
assert.equal(doc.querySelectorAll('style[data-solas-uploaded-theme]').length, 1, "Uploaded CSS theme style tag missing");
T.toggleCssTheme(cssEntry.id, false);
assert.equal(doc.querySelectorAll('style[data-solas-uploaded-theme]').length, 0, "Disabling uploaded CSS theme did not remove style tag");

// Verify Theme Builder sliders actually drive CSS vars, opacity, wallpaper & live labels
const tbGuiCss = doc.getElementById("sh-client-gui-css");
assert.ok(tbGuiCss && tbGuiCss._text.includes("var(--solas-blur") && !tbGuiCss._text.includes("backdrop-filter: blur(7px)"), "GUI CSS must wire --solas-blur instead of hardcoded blur(7px)");
assert.ok(tbGuiCss._text.includes("var(--solas-radius"), "GUI CSS must wire --solas-radius");
doc.dispatchEvent(new sandbox.KeyboardEvent("keydown", { code: "ShiftRight" }));
const themesTab = doc.getElementById("sh-client-shell").querySelector('[data-section-tab="themes"]');
assert.ok(themesTab && typeof themesTab.onclick === "function", "Themes sidebar tab missing");
themesTab.onclick();
const radRng = doc.getElementById("solas-rad-rng");
const blurRng = doc.getElementById("solas-blur-rng");
const bgOpRng = doc.getElementById("solas-bgop-rng");
const wpOpRng = doc.getElementById("solas-wpop-rng");
assert.ok(radRng && blurRng && bgOpRng && wpOpRng, "Theme Builder sliders missing");
radRng.value = "0";
radRng.oninput();
assert.equal(doc.documentElement.style.getPropertyValue("--solas-radius"), "0px", "Corner Radius slider failed to apply 0px");
assert.equal(doc.getElementById("solas-rad-lbl").textContent, "Corner Radius (0px)", "Corner Radius label did not update live");
blurRng.value = "24";
blurRng.oninput();
assert.equal(doc.documentElement.style.getPropertyValue("--solas-blur"), "24px", "Glass Blur slider failed to apply 24px");
assert.equal(doc.getElementById("solas-blur-lbl").textContent, "Glass Blur (24px)", "Glass Blur label did not update live");
bgOpRng.value = "60";
bgOpRng.oninput();
assert.ok(/^rgba\(\s*10,\s*13,\s*18,\s*0\.60\)$/.test(doc.documentElement.style.getPropertyValue("--solas-bg")), "Menu Opacity slider failed to apply rgba alpha to --solas-bg");
assert.equal(doc.getElementById("solas-bgop-lbl").textContent, "Menu Opacity (60%)", "Menu Opacity label did not update live");
T.setWallpaper("data:image/png;base64,AAAA");
wpOpRng.value = "75";
wpOpRng.oninput();
assert.equal(doc.getElementById("solas-shell-wallpaper").style.opacity, "0.75", "Wallpaper Opacity slider failed to update wallpaper opacity");
assert.equal(doc.getElementById("sh-client-shell").classList.contains("solas-has-wallpaper"), true, "solas-has-wallpaper class missing on shell");
assert.equal(doc.getElementById("solas-wpop-lbl").textContent, "Wallpaper Opacity (75%)", "Wallpaper Opacity label did not update live");
T.setWallpaper("");
T.applyPreset("obsidian");
doc.getElementById("sh-client-shell").querySelector('[data-section-tab="combat"]').onclick();
doc.dispatchEvent(new sandbox.KeyboardEvent("keydown", { code: "ShiftRight" }));

console.log("[verify] 4. Testing toggle + custom keybind on every non-action mod...");
assert.equal(R.getMod("killstreak-combo-hud"), undefined, "killstreak-combo-hud must be removed");
assert.equal(R.getMod("skin-visibility"), undefined, "skin-visibility must be removed");

// Verify dragging a range slider (R.setValue) preserves the live slider DOM element
doc.dispatchEvent(new sandbox.KeyboardEvent("keydown", { code: "ShiftRight" }));
const chShell = doc.getElementById("sh-client-shell");
const chCard = chShell.querySelector('[data-mod-id="custom-crosshair"]');
assert.ok(chCard, "custom-crosshair card missing in GUI");
const chGear = chCard.querySelector(".sh-gear");
assert.ok(chGear && typeof chGear.onclick === "function", "custom-crosshair settings button missing");
chGear.onclick();
const chCardAfter = chShell.querySelector('[data-mod-id="custom-crosshair"]');
const chRange = chCardAfter.querySelectorAll("input").find((i) => i.type === "range");
assert.ok(chRange && chRange.isConnected, "custom-crosshair range slider missing");
chRange.value = "1.25";
chRange.oninput();
assert.equal(chRange.isConnected, true, "Range slider DOM element was destroyed during drag (setValue re-rendered GUI)");
doc.dispatchEvent(new sandbox.KeyboardEvent("keydown", { code: "ShiftRight" }));

for (const mod of R.getMods()) {
  if (mod.kind === "action") continue;
  const orig = mod.enabled;
  R.toggle(mod.id, true);
  assert.equal(mod.enabled, !orig, `Mod ${mod.id} did not toggle`);
  R.setBind(mod.id, "KeyK");
  doc.dispatchEvent(new sandbox.KeyboardEvent("keydown", { code: "KeyK" }));
  assert.equal(mod.enabled, orig, `Mod ${mod.id} keybind failed to toggle back`);
  R.setBind(mod.id, "");
}

console.log("[verify] 5. Testing isolated Tampermonkey-style GM helpers...");
const withHeader = (...lines) => ["\uFEFF// ==UserScript==", "// @name:en Fallback", "// @name Header test",
  ...lines.map(line => "// @" + line), "// ==/UserScript==", "void 0;"].join("\r\n");
const validReview = GM.inspect(withHeader("match *://*.shellshock.io/game/*", "include http*://algebra.best/*",
  "exclude *://*/game/private*", "exclude-match https://www.shellshock.io/game/secret*",
  "grant GM.getValue", "grant GM.getValue", "version 1.2.3", "noframes"));
assert.equal(validReview.blocked, false);
assert.equal(validReview.meta.name, "Header test");
assert.equal(validReview.meta.grants.length, 1);
assert.equal(validReview.meta.runAt, "document-idle");
assert.equal(validReview.meta.noframes, true);
assert.equal(GM.parseMeta("// ==UserScript==\n// @name:es Prueba\n// ==/UserScript==").name, "Prueba");
for (const url of ["https://shellshock.io/game/play?x=1", "https://www.shellshock.io/game/play#round", "https://algebra.best/"]) {
  assert.ok(GM.urlMatches(validReview.meta, url), url);
}
for (const url of ["https://shellshock.io/", "https://shellshock.io/game/private?x", "https://www.shellshock.io/game/secret"]) {
  assert.ok(!GM.urlMatches(validReview.meta, url), url);
}
const allSites = GM.inspect(withHeader("match <all_urls>")).meta;
for (const url of ["file:///demo", "http://shellshock.io/", "https://shellshock.io:8443/", "https://shellshock.io.example.test/",
  "https://other.shellshock.io/", "https://name@shellshock.io/", "https://example.test/", "https://shellshock.io/oauth/",
  "https://shellshock.io/__/auth/handler", "https://shellshock.io/%6Cogin/", "https://shellshock.io/#access_token=fixture",
  "https://shellshock.io/?%63ode=fixture", "https://shellshock.io/?next=%ZZ"]) {
  assert.ok(!GM.urlMatches(allSites, url), url);
}
for (const line of ["match https://shellshock.io", "match *://bad*host/*", "include /game/i", "exclude-match",
  "grant GM_cookie", "grant GM_openInTab", "grant unsafeWindow", "run-at context-menu", "sandbox raw", "inject-into page",
  "connect *", "resource broken", "require file:///x", "require https://cdn.jsdelivr.net:8443/x", "require https://cdn.jsdelivr.net/x#sha256=wrong",
  "require https://cdn.jsdelivr.net.example.test/x", "require https://name@cdn.jsdelivr.net/x", "grant GM.xmlHttpRequest"]) {
  assert.equal(GM.inspect(withHeader(line)).blocked, true, line);
}
assert.ok(GM.inspect(withHeader("grant none", "grant GM_addStyle")).blocked);
assert.ok(GM.inspect(withHeader("resource test https://unpkg.com/a", "resource test https://unpkg.com/b")).blocked);
assert.ok(GM.inspect(withHeader() + "\n" + withHeader()).blocked);
assert.ok(GM.inspect("console.log('missing header')").blocked);
assert.ok(GM.inspect(withHeader() + "é".repeat(262144)).blocked);
assert.ok(!GM.inspect(withHeader("grant GM.xmlHttpRequest", "connect cdn.jsdelivr.net")).blocked);
const entry = GM.install(`// ==UserScript==
// @name Test Verification Script
// @match *://*.shellshock.io/*
// ==/UserScript==
GM_setValue("k", 42);
if (GM_getValue("k") !== 42) throw new Error("GM_getValue mismatch");
GM_addStyle("body { outline: 1px solid gold; }");
GM_registerMenuCommand("Trigger", () => GM_setValue("clicked", true));
`);
assert.equal(entry.enabled, false, "Import must not silently enable a script");
assert.equal(GM.isRunning(entry.id), false);
assert.equal(GM.setEnabled(entry.id, true), true);
await until(() => GM.isRunning(entry.id), "Installed userscript did not run");
assert.equal(guestDocuments.get(entry.id).querySelectorAll("style").length, 1, "Guest style missing");
const cmds = GM.getMenuCommands(entry.id);
assert.equal(cmds.length, 1, "GM_registerMenuCommand count mismatch");
const valuesFor = id => JSON.parse(lsMap.get("sh-gm-store:" + id) || "{}");
cmds[0].fn();
await until(() => valuesFor(entry.id).clicked, "Menu command callback failed");
GM.setEnabled(entry.id, false);
assert.equal(doc.querySelectorAll("[data-solas-overlay]").length, 0, "Disabling must remove the entire overlay");
assert.equal(GM.getMenuCommands(entry.id).length, 0, "Stale menu command after disable");
assert.equal(doc.querySelectorAll("[data-sh-userscript]").length, 0, "Disabling userscript did not remove its style");

console.log("[verify] 6. Verifying Photobooth & 3D models removed...");
assert.equal(R.getMod("sh-photobooth-replacer"), undefined, "sh-photobooth-replacer must be removed");
assert.equal(doc.getElementById("sh-photobooth-modal"), null, "Photobooth modal must not exist");

console.log("[verify] 7. Testing screen-resolution & DPI adaptive GUI scaling...");
const SolasRes = sandbox.SolasResolution;
assert.ok(SolasRes, "SolasResolution API missing");
const shellEl = doc.getElementById("sh-client-shell");
assert.ok(shellEl, "#sh-client-shell not mounted");

const waitResize = () => new Promise((resolve) => setTimeout(resolve, 65));

// Small Laptop (1280x720)
sandbox.innerWidth = 1280;
sandbox.innerHeight = 720;
(winListeners.resize || []).forEach((fn) => fn());
await waitResize();
const mSmall = SolasRes.getMetrics();
assert.ok(mSmall.scale < 1.0, `Expected scale < 1.0 at 1280x720, got ${mSmall.scale}`);
assert.ok(mSmall.localW * mSmall.scale <= 1280 * 0.95, "Shell width overflows 1280x720");
assert.ok(mSmall.localH * mSmall.scale <= 720 * 0.91, "Shell height overflows 1280x720");

// Compact Split-Screen (760x540)
sandbox.innerWidth = 760;
sandbox.innerHeight = 540;
(winListeners.resize || []).forEach((fn) => fn());
await waitResize();
assert.ok(shellEl.classList.contains("sh-compact"), "Expected sh-compact class at 760x540");
assert.ok(shellEl.classList.contains("sh-short"), "Expected sh-short class at 760x540");

// 1440p QHD (2560x1440)
sandbox.innerWidth = 2560;
sandbox.innerHeight = 1440;
(winListeners.resize || []).forEach((fn) => fn());
await waitResize();
const mQhd = SolasRes.getMetrics();
assert.ok(mQhd.scale > 1.15, `Expected scale > 1.15 at 2560x1440, got ${mQhd.scale}`);
assert.ok(shellEl.classList.contains("sh-wide"), "Expected sh-wide class at 2560x1440");

// Ultrawide 21:9 (3440x1440)
sandbox.innerWidth = 3440;
sandbox.innerHeight = 1440;
(winListeners.resize || []).forEach((fn) => fn());
await waitResize();
assert.ok(shellEl.classList.contains("sh-ultrawide"), "Expected sh-ultrawide class at 3440x1440");
const mUw = SolasRes.getMetrics();
assert.ok(mUw.localW * mUw.scale <= 3440 * 0.95, "Shell width overflows ultrawide 3440x1440");

// CSS isolation checks against global game styling leaks
const guiCssEl = doc.getElementById("sh-client-gui-css");
assert.ok(guiCssEl && guiCssEl._text.includes("#sh-client-root") && guiCssEl._text.includes(".sh-tab > span") && guiCssEl._text.includes("!important"), "CSS isolation rules missing");

// Manual Override (100%) and restore to Auto (0)
R.setValue("ui-resolution-scaler", "uiScalePct", 100);
assert.equal(SolasRes.getMetrics().scale, 1, "Manual uiScalePct=100 override failed");
R.setValue("ui-resolution-scaler", "uiScalePct", 0);

console.log("[verify] 8. Testing Playtime Telemetry mod & Discord Feedback + Slur Filter...");
const telMod = R.getMod("playtime-telemetry");
assert.ok(telMod && telMod.section === "performance" && telMod.enabled === true, "playtime-telemetry mod missing or misconfigured");
sandbox.SolasTelemetry.reset();
sandbox.SolasTelemetry.recordSampleForTest({ fps: 140, ping: 32, mapName: "Castle", dtMs: 60000, newSession: true });
const tSum = sandbox.SolasTelemetry.recordSampleForTest({ fps: 100, ping: 40, mapName: "Castle", dtMs: 60000, newSession: false });
assert.equal(tSum.avgFps, 120, "Telemetry avgFps mismatch");
assert.equal(tSum.avgPing, 36, "Telemetry avgPing mismatch");
assert.ok(tSum.maps["Castle"] && tSum.maps["Castle"].sessions === 1 && tSum.maps["Castle"].avgMs === 120000, "Telemetry per-map average mismatch");

const dockEl = doc.getElementById("sh-corner-dock");
const fbBtnEl = doc.getElementById("sh-feedback-btn");
assert.ok(dockEl && fbBtnEl, "Bottom-right #sh-corner-dock or #sh-feedback-btn missing");
fbBtnEl.onclick();
const fbModalEl = doc.getElementById("sh-feedback-modal");
assert.ok(fbModalEl && fbModalEl.style.display === "flex", "Feedback modal failed to open");

// Slur filter tests (test vectors decoded from Base64)
const SF = sandbox.SolasSlurFilter;
assert.ok(SF, "SolasSlurFilter missing");
for (const b64 of ["bjFnZzNy", "Zi5hLmcuZy5vLnQ=", "UiBlIFQgYSBSIGQ="]) {
  const sample = Buffer.from(b64, "base64").toString("utf8");
  assert.equal(SF.containsSlur(sample), true, `Slur filter missed obfuscated test vector (${b64})`);
}
assert.equal(SF.containsSlur("Castle performance on ultrawide class sniper trigger is awesome!"), false, "Slur filter false-positive on normal words");

// Blocked slur submission must NOT post to webhook
const beforeCalls = fetchCalls.length;
fbModalEl.querySelector("#sh-fb-username").value = "Player1";
fbModalEl.querySelector("#sh-fb-message").value = Buffer.from("bjFnZzNy", "base64").toString("utf8");
await fbModalEl.querySelector("#sh-fb-submit").onclick();
assert.equal(fetchCalls.length, beforeCalls, "Blocked slur feedback wrongly sent webhook request!");

// Valid submission posts to exact Discord webhook with @everyone disabled
fbModalEl.querySelector("#sh-fb-username").value = "SolasTester";
fbModalEl.querySelector("#sh-fb-message").value = "Love the new low-RAM Photobooth and telemetry! @everyone";
await fbModalEl.querySelector("#sh-fb-submit").onclick();
const EXPECTED_WEBHOOK_SHA256 = "6b2993869e22beb8cb5477d965a36f0f945766bcfd05f7b586426afe263fa433";
const whCall = fetchCalls.find((c) => crypto.createHash("sha256").update(String(c.url)).digest("hex") === EXPECTED_WEBHOOK_SHA256);
assert.ok(whCall, "Feedback webhook POST missing or endpoint hash mismatch");
const sentBody = JSON.parse(whCall.init.body);
assert.deepEqual(sentBody.allowed_mentions, { parse: [] }, "Webhook allowed_mentions safety missing");
assert.ok(!sentBody.embeds[0].description.includes("@everyone"), "Failed to neutralize @everyone mention");

console.log("[verify] 9. Testing Fun tab Valorant Kill Sounds & Banners...");
const vksMod = R.getMod("valorant-kill-sounds");
assert.ok(vksMod && vksMod.section === "fun", "valorant-kill-sounds mod missing from Fun section");
assert.equal(vksMod.enabled, false, "valorant-kill-sounds must default to OFF until selected");
const ks = sandbox.ssKillSounds;
assert.ok(ks && Array.isArray(ks.packs) && ks.packs.length === 22, "ssKillSounds packs count mismatch (expected 22)");

R.setEnabled("valorant-kill-sounds", true, true);
assert.equal(ks.status().running, true, "ssKillSounds should be running when enabled");
assert.equal(ks.status().hooked, true, "ssKillSounds should hook shellIngameNotification when enabled");

sandbox.vueApp.shellIngameNotification({ type: 0, streak: 3 });
assert.equal(origNotifyCalls, 1, "Original shellIngameNotification must still be invoked");

const updatedKs = ks.set({ pack: "reaver", volume: 0.65, banner: false });
assert.equal(updatedKs.pack, "reaver", "ssKillSounds pack update failed");
assert.equal(updatedKs.volume, 0.65, "ssKillSounds volume update failed");
assert.equal(updatedKs.banner, false, "ssKillSounds banner toggle failed");

R.setEnabled("valorant-kill-sounds", false, true);
assert.equal(ks.status().running, false, "ssKillSounds should stop cleanly when disabled");
assert.equal(ks.status().hooked, false, "ssKillSounds should unhook when disabled");

console.log("[verify] 10. Testing ShellShockers Replay Mod (caps, full session, credits, lifecycle)...");
const replayMod = R.getMod("shellshockers-replay-mod");
assert.equal(R.getMod("sh-account-switcher"), undefined, "sh-account-switcher must be removed in Clean Edition");
assert.ok(replayMod && replayMod.section === "hud_stats", "shellshockers-replay-mod missing from hud_stats section");
assert.equal(replayMod.name, "ShellShockers Replay Mod", "Replay mod name mismatch");
assert.equal(replayMod.enabled, false, "shellshockers-replay-mod must default to OFF");

const sr = sandbox.ssReplayMod;
assert.ok(sr && sr === sandbox.ssShellClips, "ssReplayMod API or legacy alias missing");
assert.equal(sr.author, "Lanrad", "Replay mod author must be Lanrad");
assert.ok(String(sr.credits || "").includes("DANDE"), "Replay mod credits must credit DANDE");
assert.equal(sr.maxResolution, 1080, "Replay maxResolution must be 1080");
assert.equal(sr.maxFps, 60, "Replay maxFps must be 60");
assert.deepEqual(Array.from(sr.rates), [30, 60], "Replay FPS options must be capped at 60 FPS");
assert.deepEqual(Array.from(sr.resolutions), [720, 1080], "Replay resolution options must be capped at 1080p");

const clamped = sr.set({ resolution: 2160, fps: 120, fullSession: true, format: "mkv", autoDownloadSession: true });
assert.equal(clamped.resolution, 1080, "Resolution > 1080p must clamp strictly to 1080");
assert.equal(clamped.fps, 60, "FPS > 60 must clamp strictly to 60");
assert.equal(clamped.fullSession, true, "fullSession toggle failed to persist");
assert.equal(clamped.format, "mkv", "MKV export format toggle failed");
assert.equal(clamped.autoDownloadSession, true, "autoDownloadSession toggle failed");

R.setEnabled("shellshockers-replay-mod", true, true);
assert.equal(sr.status().running, true, "ssReplayMod should be running when enabled");
assert.equal(sr.status().fullSession, true, "ssReplayMod fullSession status mismatch");
const srStyle = doc.getElementById("ss-replay-mod-style");
assert.ok(srStyle && srStyle._text.includes("#ss-replay-mod") && !emojiRe.test(srStyle._text), "Redesigned #ss-replay-mod CSS missing or contains emoji");

R.setEnabled("shellshockers-replay-mod", false, true);
assert.equal(sr.status().running, false, "ssReplayMod should stop cleanly when disabled");
sr.set({ fullSession: false, format: "mp4", resolution: 720, fps: 60 });

console.log("[verify] 11. Testing Rust/WASM Engine Migration & Zero-Babylon Integration...");
assert.equal(sandbox.__shEngine, "rust", "__shEngine must be rust");
assert.equal(typeof sandbox.__shPatchRustWorker, "function", "__shPatchRustWorker missing");

const sampleWorkerSrc = `
var GL_OPTIONS={antialias:!1,alpha:!0,premultipliedAlpha:!0,stencil:!1,preserveDrawingBuffer:!1,powerPreference:"default"},nextFrame="function"==typeof requestAnimationFrame?t=>requestAnimationFrame(t):t=>setTimeout((()=>t(performance.now())),16);
class Engine{
  fit(t){const e=this.canvas,s=Math.max(1,Math.round(this.cssW*t)),i=Math.max(1,Math.round(this.cssH*t));e.width!==s&&(e.width=s),e.height!==i&&(e.height=i)}
  loadMatch(){v.add_props(y,"bullet","glow",!1),v.set_particle_atlas(R),v.set_skybox(...M);for(const t of[R,...M])t.close();}
}
const engine=new Engine();
self.onmessage=t=>engine.receive(t.data)
`;
const patchedWorker = sandbox.__shPatchRustWorker(sampleWorkerSrc);
assert.doesNotThrow(() => new vm.Script(patchedWorker), "Patched rust/worker.js has invalid JS syntax");
assert.ok(patchedWorker.includes('"high-performance"'), "Patched worker missing gpuHighPerf powerPreference");
assert.ok(patchedWorker.includes("self.__shNextFrame"), "Patched worker missing __shNextFrame hook");
assert.ok(patchedWorker.includes("self.__shResScale"), "Patched worker missing __shResScale hook");
assert.ok(patchedWorker.includes("noBulletProjectiles"), "Patched worker missing noBulletProjectiles hook");
assert.ok(patchedWorker.includes("_shApplyParticles"), "Patched worker missing _shApplyParticles hook");
assert.ok(patchedWorker.includes("self.__shOnCfg"), "Patched worker missing __shOnCfg handler");

const uwCss = doc.getElementById("solas-ultrawide-css");
assert.ok(uwCss && uwCss._text.includes("#rustCanvas"), "#solas-ultrawide-css must target #rustCanvas");

R.setEnabled("world-atmosphere", true, true);
const atmoCss = doc.getElementById("sh-atmosphere-css");
assert.ok(atmoCss && atmoCss._text.includes("#rustCanvas"), "#sh-atmosphere-css must target #rustCanvas");
R.setEnabled("world-atmosphere", false, true);

R.setEnabled("hide-scope-lines", true, true);
const scopeCss = doc.getElementById("sh-scope-css");
assert.ok(scopeCss && scopeCss._text.includes("#maskmiddle") && scopeCss._text.includes("#crosshairContainer") && scopeCss._text.includes("#redDotReticle"), "#sh-scope-css must replace #maskmiddle lines and hide crosshair/redDot while scoped");
assert.ok(!scopeCss._text.includes("#scopeBorder {") && !scopeCss._text.includes("opacity: 0.18"), "#sh-scope-css must NOT fade or remove the black outer #scopeBorder circle");
R.setEnabled("hide-scope-lines", false, true);

const rustW = new sandbox.Worker("https://shellshock.io/rust/worker.js?abc", { type: "module" });
assert.equal(mockWorkers.length, 1, "MockWorker was not instantiated");
assert.ok(mockWorkers[0].url.startsWith("blob:"), "SsbWorker did not launch blob module worker for rust/worker.js");
assert.equal(mockWorkers[0].opts && mockWorkers[0].opts.type, "module", "SsbWorker must preserve type: 'module'");
assert.ok(sandbox.__shActiveRustWorker && sandbox.__shActiveRustWorker.worker === rustW, "__shActiveRustWorker missing");

// Verify live solas-scoped class toggling from Rust worker frames
rustW.emitMessage(["frame", 1, 16, "[]", JSON.stringify({ gunClass: "CSG1", weaponName: "CSG-1", scoped: true, inPlay: true, me: 0 }), "", 1]);
assert.equal(doc.documentElement.classList.contains("solas-scoped"), true, "Scoped worker frame did not set solas-scoped class");
rustW.emitMessage(["frame", 1, 16, "[]", JSON.stringify({ gunClass: "CSG1", weaponName: "CSG-1", scoped: false, inPlay: true, me: 0 }), "", 1]);
assert.equal(doc.documentElement.classList.contains("solas-scoped"), false, "Unscoped worker frame did not clear solas-scoped class");

// Setup reticleDom & shotgun-hide-dot and verify HUD gunClass propagation
const reticleDotEl = new MockElement("div");
reticleDotEl.id = "reticleDot";
doc.body.appendChild(reticleDotEl);
doc.pointerLockElement = doc.body;
R.setEnabled("shotgun-hide-dot", true, true);
rustW.emitMessage(["frame", 1, 16, "[]", JSON.stringify({ gunClass: "DozenGauge", weaponName: "Dozen Gauge", scoped: false, inPlay: true, me: 0 }), "", 1]);
assert.equal(sandbox.__shState.gunClass, "DozenGauge", "Worker frame did not update __shState.gunClass");
const sgDotCss = doc.getElementById("sh-sg-hide-dot");
assert.ok(sgDotCss && sgDotCss._text.includes("#reticleDot"), "shotgun-hide-dot did not hide reticle via Rust gunClass");
R.setEnabled("shotgun-hide-dot", false, true);
doc.pointerLockElement = null;

// Toggle particle & render-scale mods and verify __shCfg reaches active Rust worker
const postedBefore = mockWorkers[0].posted.length;
R.setEnabled("hide-yolk-burst", true, true);
R.setValue("render-scale", "scalePct", 75);
const newMsgs = mockWorkers[0].posted.slice(postedBefore);
assert.ok(newMsgs.some((m) => Array.isArray(m) && m[0] === "__shCfg" && m[1].hideYolk === true && m[1].renderScalePct === 75), "Rust worker did not receive __shCfg update on mod changes");
R.setEnabled("hide-yolk-burst", false, true);
R.setValue("render-scale", "scalePct", 0);

console.log("[verify] 12. Testing Max RAM Allocation Limiter & v1.5.0 features...");
const mbMod = R.getMod("motion-blur");
assert.ok(mbMod && mbMod.section === "world", "motion-blur mod missing from world section");
const svMod = R.getMod("skin-visualizer");
assert.ok(svMod && svMod.section === "world", "skin-visualizer mod missing from world section");
assert.ok(patchedWorker.includes("motionBlur"), "Patched worker GL_OPTIONS must reference motionBlur preserveDrawingBuffer");
const atmoMod = R.getMod("world-atmosphere");
const atmoPreset = atmoMod && atmoMod.settings.find((s) => s.key === "theme");
assert.ok(atmoPreset && !atmoPreset.options.some((o) => o.v === "streak"), "Streak preset must be removed from world-atmosphere");
const skinPatched = sandbox.__shPatches ? null : "";
assert.ok(coreText.includes('window.__shSkinVisualizer'), "Skin Visualizer patch missing in core");
const sampleInvFn = "function isItemOwned(t){for(var e=0;e<this.inventory.length;e++)if(this.inventory[e]&&this.inventory[e].id===t.id)return!0;return!1}";
const patchedInvFn = sandbox.__shPatches.apply(sampleInvFn);
const invTester = vm.runInNewContext(`(${patchedInvFn})`, sandbox);
sandbox.__shSkinVisualizer = false;
const invCtx = { inventory: [{ id: 100 }, { id: 200 }, { id: 300 }] };
assert.equal(invTester.call(invCtx, { id: 100 }), true, "Owned item #100 missing when Skin Visualizer OFF");
assert.equal(invTester.call(invCtx, { id: 200 }), true, "Owned item #200 missing when Skin Visualizer OFF");
assert.equal(invTester.call(invCtx, { id: 300 }), true, "Owned item #300 missing when Skin Visualizer OFF");
assert.equal(invTester.call(invCtx, { id: 999 }), false, "Unowned item #999 falsely owned when Skin Visualizer OFF");
assert.equal(invTester.call({ inventory: [] }, { id: 100 }), false, "Empty inventory falsely owned when Skin Visualizer OFF");
sandbox.__shSkinVisualizer = true;
assert.equal(invTester.call(invCtx, { id: 999 }), true, "Skin Visualizer ON failed on non-empty inventory");
assert.equal(invTester.call({ inventory: [] }, { id: 999 }), true, "Skin Visualizer ON failed on empty inventory");
sandbox.__shSkinVisualizer = false;

// Loadout Saver
const loMod = R.getMod("sh-loadout-saver");
assert.ok(loMod && /IR \/ quackshot/.test(loMod.description), "sh-loadout-saver missing or missing IR / quackshot credit");
const loApi = sandbox.__shLoadoutSaver;
assert.ok(loApi && typeof loApi.buildPacket === "function", "__shLoadoutSaver API missing");
const testPkt = loApi.buildPacket({ classIdx: 5, hatId: 1486, stampId: 2036, stampPositionX: -1, stampPositionY: 15, grenadeId: 16066, meleeId: 15017, colorIdx: 1, primaryId: [3126,3627,3408,3844,4008,4260,4510], secondaryId: [3017,3008,3008,3017,3008,3060,3017] });
assert.equal(testPkt.cmd, "saveLoadout", "saveLoadout packet cmd mismatch");
assert.equal(testPkt.save, true, "saveLoadout packet save flag must be true");
assert.equal(testPkt.loadout.hatId, 1486, "saveLoadout hatId mismatch");

// Friends tab (credits to saad)
const frMod = R.getMod("sh-friends-chat");
assert.ok(frMod && frMod.section === "friends" && /credits to saad/i.test(frMod.description), "sh-friends-chat missing or missing 'credits to saad'");
assert.ok(coreText.includes("wss://188.245.41.10"), "Friends WS_URL missing");

// Redeemer popup fallback (closes GUI and pops up visibly when native popup unavailable)
sandbox.vueApp.showGiveStuffPopup = null;
doc.dispatchEvent(new sandbox.KeyboardEvent("keydown", { code: "ShiftRight" }));
assert.equal(sandbox.__shIsGuiOpen(), true, "GUI should be open before redeem popup");
const popped = sandbox.__shTriggerItemPopup([3112, 1486]);
assert.equal(popped, 2, "Redeemer must return count of previewed items");
assert.equal(sandbox.__shIsGuiOpen(), false, "Redeemer must close Solas GUI so popup is visible");
assert.ok(doc.getElementById("sh-redeem-popup"), "Redeemer fallback popup #sh-redeem-popup must render");

// Anti-cheat scanner blocks Shellhax, LibertyMutualV2, StateFarm Client V3 and allows legit scripts
const acTests = [
  { name: "Shellhax", code: "// ==UserScript==\n// @name Shell Shockers Aimbot + ESP\n// @author caringjellyemu\n// ==/UserScript==\nconst SSH_SERVERSYNC = true;" },
  { name: "LibertyMutualV2", code: "// ==UserScript==\n// @name Shell Shockers Basic Aimbot + ESP: LibertyMutualV2\n// ==/UserScript==\nfunction forceMainThreadEngine(){ throw new Error('Worker unavailable'); }" },
  { name: "StateFarmClient", code: "// ==UserScript==\n// @name StateFarm Client V3\n// ==/UserScript==\nif (arr[0] == 49) { arr[1] = 255; }" }
];
for (const tc of acTests) {
  const res = GM.install(tc.code);
  assert.equal(res && res.blocked, true, `Anti-cheat failed to block ${tc.name}`);
  assert.ok(Array.isArray(res.reasons) && res.reasons.length > 0, `Anti-cheat missing reasons for ${tc.name}`);
}
const legitScan = GM.scanScript("// ==UserScript==\n// @name Custom Theme Helper\n// @match *://*.shellshock.io/*\n// ==/UserScript==\nGM_addStyle('body { font-family: sans-serif; }');");
assert.equal(legitScan.blocked, false, "Anti-cheat falsely blocked a legitimate CSS userscript");
const stitchyOnly = [
  "// ==UserScript==",
  "// @name Stitchy Theme V2",
  "// @author Lanrad & Wish?",
  "// ==/UserScript==",
  'const clientKeysURL = "https://raw.githubusercontent.com/StateFarmNetwork/client-keys/refs/heads/main/statefarm_";',
  "window.tp = { colors: {}, additional: { playerOutlines: true } };"
].join("\n");
assert.equal(GM.scanScript(stitchyOnly).blocked, false, "Anti-cheat falsely blocked Stitchy Theme V2 alone");
const stitchyPlusCheat = stitchyOnly + "\n// ==UserScript==\n// @name BlockedCheat\n// @author Unknown\n// ==/UserScript==\nconst SilentAim = 1; const Aimbot = 1;";
assert.equal(GM.scanScript(stitchyPlusCheat).blocked, true, "Anti-cheat must block Stitchy Theme V2 when concatenated with a cheat payload");

// v1.5.1 QoL, Visual HUD Editor, Crosshair Codes & Account Guard checks
for (const id of ["game-fixes", "quick-match-actions", "rejoin-last-game", "chat-enhancer", "inventory-favorites", "account-guard", "hud-hide-hotkey", "pinned-pause-stats"]) {
  assert.ok(R.getMod(id), `v1.5.1 mod '${id}' missing from registry`);
}
assert.ok(sandbox.__shHudLayout && typeof sandbox.__shHudLayout.set === "function" && typeof sandbox.__shHudLayout.openEditor === "function", "__shHudLayout missing");
assert.ok(sandbox.__shAccountGuard && typeof sandbox.__shAccountGuard.status === "function", "__shAccountGuard missing");
assert.ok(sandbox.__shCrosshairCodes && typeof sandbox.__shCrosshairCodes.decode === "function" && typeof sandbox.__shCrosshairCodes.encode === "function", "__shCrosshairCodes missing");
const valCh = sandbox.__shCrosshairCodes.decode("0;P;c;5;h;0;0l;4;0o;2;0a;1;1b;0");
assert.equal(valCh.armColor, "#00ffff", "Valorant cyan crosshair decode failed");
assert.equal(valCh.armOutline, false, "Valorant outline decode failed");
const solasCode = sandbox.__shCrosshairCodes.encode({ armColor: "#ff00ff", armGap: 6, dotShape: "plus" });
const solasDecoded = sandbox.__shCrosshairCodes.decode(solasCode);
assert.equal(solasDecoded.armColor, "#ff00ff", "Solas crosshair code roundtrip failed");
assert.equal(solasDecoded.armGap, 6, "Solas crosshair gap roundtrip failed");
assert.equal(solasDecoded.dotShape, "plus", "Solas crosshair shape roundtrip failed");
const ramMod = R.getMod("ram-optimizer");
const ramApi = sandbox.SolasRamLimiter;
assert.ok(ramApi && ramApi.minMb === 300, "SolasRamLimiter.minMb must be 300");
const sysMax = ramApi.getMaxSystemMb();
assert.ok(sysMax >= 1024, `Expected system max RAM >= 1024 MB, got ${sysMax}`);
const ramSetting = ramMod.settings.find((s) => s.key === "maxRamMb");
assert.ok(ramSetting && ramSetting.min === 300 && ramSetting.max === sysMax, "maxRamMb slider range must be 300..systemMax");
assert.equal(ramApi.setLimitMb(100), 300, "RAM limiter failed to clamp below 300 MB");
assert.equal(ramApi.setLimitMb(9999999), sysMax, "RAM limiter failed to clamp to system max");

const ipcMsgs = [];
sandbox.__SH_NATIVE_CLIENT__ = { monitorHz: 240, totalRamMb: sysMax };
sandbox.ipc = { postMessage: (s) => ipcMsgs.push(JSON.parse(s)) };
assert.equal(ramApi.setLimitMb(512), 512, "setLimitMb(512) mismatch");
assert.ok(ipcMsgs.some((m) => m.cmd === "set_ram_limit" && m.ram_limit_mb === 512), "Native set_ram_limit IPC not sent");
delete sandbox.__SH_NATIVE_CLIENT__;
delete sandbox.ipc;

console.log("[verify] 13. Testing Spotify Music Link & Player...");
const spMod = R.getMod("spotify-player");
const spKeysMod = R.getMod("spotify-media-keys");
assert.ok(spMod && spMod.section === "spotify", "spotify-player mod missing from spotify section");
assert.ok(spKeysMod && spKeysMod.section === "spotify", "spotify-media-keys mod missing from spotify section");
assert.equal(spMod.enabled, false, "spotify-player must default to OFF");
assert.equal(spKeysMod.enabled, false, "spotify-media-keys must default to OFF");

const sp = sandbox.SolasSpotify;
assert.ok(sp && Array.isArray(sp.PRESETS) && sp.PRESETS.length >= 3, "SolasSpotify API missing");
const p1 = sp.parseSpotifyUrl("https://open.spotify.com/intl-en/playlist/37i9dQZF1DWWQRwui0ExPn?si=abc123");
assert.ok(p1 && p1.type === "playlist" && p1.id === "37i9dQZF1DWWQRwui0ExPn", "parseSpotifyUrl failed for localized playlist URL");
const p2 = sp.parseSpotifyUrl("spotify:track:4uLU6hMCjMI75M1A2tKUQC");
assert.ok(p2 && p2.type === "track" && p2.id === "4uLU6hMCjMI75M1A2tKUQC", "parseSpotifyUrl failed for spotify: URI");
assert.equal(sp.parseSpotifyUrl("javascript:alert(1)"), null, "parseSpotifyUrl must reject non-Spotify URLs");
assert.equal(sp.parseSpotifyUrl("https://evil.com/track/4uLU6hMCjMI75M1A2tKUQC"), null, "parseSpotifyUrl must reject non-Spotify hosts");

R.setEnabled("spotify-player", true, true);
const spHud = doc.getElementById("solas-spotify-hud");
assert.ok(spHud, "#solas-spotify-hud did not mount when enabled");
assert.ok(!emojiRe.test(spHud._html), "Emoji found inside #solas-spotify-hud");
const spFrame = doc.getElementById("solas-spotify-iframe");
assert.ok(spFrame && String(spFrame.src || "").startsWith("https://open.spotify.com/embed/"), "Spotify iframe embed URL invalid");

sp.setActiveUrl("spotify:track:4uLU6hMCjMI75M1A2tKUQC", "Never Gonna Give You Up");
assert.ok(String(spFrame.src || "").includes("https://open.spotify.com/embed/track/4uLU6hMCjMI75M1A2tKUQC"), "setActiveUrl did not update embed iframe");
assert.ok(sp.addBookmark("https://open.spotify.com/track/4uLU6hMCjMI75M1A2tKUQC", "Test Track"), "addBookmark failed");
assert.ok(sp.getState().bookmarks.some((b) => b.id === "4uLU6hMCjMI75M1A2tKUQC"), "Bookmark not stored");
assert.equal(sp.removeBookmark("https://open.spotify.com/track/4uLU6hMCjMI75M1A2tKUQC"), true, "removeBookmark failed");

const spIpc = [];
sandbox.__SH_NATIVE_CLIENT__ = { monitorHz: 60 };
sandbox.ipc = { postMessage: (s) => spIpc.push(JSON.parse(s)) };
assert.equal(sp.openSpotifyLogin("https://accounts.spotify.com/en/login"), true, "openSpotifyLogin failed");
assert.equal(sp.openSpotifyBrowse(), true, "openSpotifyBrowse failed");
assert.equal(sp.searchSpotify("lofi beats"), true, "searchSpotify failed");
assert.equal(sp.sendMediaKey("play_pause"), true, "sendMediaKey failed");
assert.ok(spIpc.some((m) => m.cmd === "open_spotify_window"), "Native open_spotify_window IPC not sent");
assert.ok(spIpc.some((m) => m.cmd === "open_spotify_window" && m.url === "https://open.spotify.com/search"), "openSpotifyBrowse IPC mismatch");
assert.ok(spIpc.some((m) => m.cmd === "open_spotify_window" && m.url === "https://open.spotify.com/search/lofi%20beats"), "searchSpotify IPC mismatch");
assert.ok(spIpc.some((m) => m.cmd === "spotify_media_key" && m.action === "play_pause"), "Native spotify_media_key IPC not sent");
const picked = sp.receivePickedUrl("https://open.spotify.com/playlist/37i9dQZF1DX6taq20FeuKj", "Power Gaming | Spotify");
assert.ok(picked && picked.id === "37i9dQZF1DX6taq20FeuKj", "receivePickedUrl failed");
assert.ok(sp.getState().bookmarks.some((b) => b.id === "37i9dQZF1DX6taq20FeuKj"), "receivePickedUrl did not bookmark playlist");
delete sandbox.__SH_NATIVE_CLIENT__;
delete sandbox.ipc;

R.setEnabled("spotify-player", false, true);
assert.equal(doc.getElementById("solas-spotify-hud"), null, "#solas-spotify-hud not removed on disable");

console.log("[verify] 14. Testing In-App Auto-Updater...");
const updMod = R.getMod("auto-updater");
assert.ok(updMod && updMod.section === "performance", "auto-updater mod missing from performance section");
assert.equal(updMod.enabled, true, "auto-updater should default to ON");
const Upd = sandbox.SolasUpdater;
assert.ok(Upd, "SolasUpdater API missing");
assert.ok(Upd.compareSemver("1.4.1", "1.4.0") > 0, "compareSemver 1.4.1 > 1.4.0 failed");
assert.ok(Upd.compareSemver("2.0.0", "1.9.9") > 0, "compareSemver 2.0.0 > 1.9.9 failed");
assert.equal(Upd.compareSemver("1.4.0", "1.4.0"), 0, "compareSemver equality failed");

const mockReleases = [
  {
    tag_name: "v1.4.5",
    draft: false,
    html_url: "https://github.com/RibosOn/Solas-Shellshockers-Client/releases/tag/v1.4.5",
    assets: [
      { name: "Solas-Client-v1.4.5-Clean-No-Account-Switcher.zip", browser_download_url: "https://github.com/RibosOn/Solas-Shellshockers-Client/releases/download/v1.4.5/Solas-Client-v1.4.5-Clean-No-Account-Switcher.zip" },
      { name: "Solas-Client-v1.4.5-Normal-Version.zip", browser_download_url: "https://github.com/RibosOn/Solas-Shellshockers-Client/releases/download/v1.4.5/Solas-Client-v1.4.5-Normal-Version.zip" }
    ]
  }
];
const pickedClean = Upd.pickReleaseAsset(mockReleases, "clean");
assert.ok(pickedClean && pickedClean.name.endsWith("Clean-No-Account-Switcher.zip"), "pickReleaseAsset failed to match clean ZIP");
const pickedNormal = Upd.pickReleaseAsset(mockReleases, "normal");
assert.ok(pickedNormal && pickedNormal.name.endsWith("Normal-Version.zip"), "pickReleaseAsset failed to match normal ZIP");
assert.equal(Upd.pickReleaseAsset([{ tag_name: "v9.9.9", draft: false, assets: [{ name: "bad.zip", browser_download_url: "https://evil.com/bad.zip" }] }], "clean").downloadUrl, "", "Must reject non-GitHub asset URL");

const updIpc = [];
sandbox.__SH_NATIVE_CLIENT__ = { monitorHz: 60, edition: "clean" };
sandbox.ipc = { postMessage: (s) => updIpc.push(JSON.parse(s)) };
assert.equal(Upd.triggerNativeUpdate("https://evil.com/bad.zip", "9.9.9"), false, "Must block spoofed update URL");
assert.equal(Upd.triggerNativeUpdate(pickedClean.downloadUrl, "1.4.5"), true, "triggerNativeUpdate failed for valid URL");
assert.ok(updIpc.some((m) => m.cmd === "install_update" && m.url === pickedClean.downloadUrl), "install_update IPC not sent");
delete sandbox.__SH_NATIVE_CLIENT__;
delete sandbox.ipc;

console.log("[verify] 15. Testing v1.5.4 High-FPS Freeze Fixes...");
// 15a. Main-thread rAF never spins MessageChannel when uncap-fps is ON
assert.ok(!coreText.includes("scheduleUncappedPump"), "Main-thread MessageChannel spin loop must be removed");
sandbox.__shPerfState.uncapFps = true;
sandbox.__shPerfState.targetFps = 0;
let mainRafCalled = false;
sandbox.requestAnimationFrame(() => { mainRafCalled = true; });
await new Promise((resolve) => setTimeout(resolve, 40));
assert.equal(mainRafCalled, true, "Main-thread rAF must invoke callback via nativeRAF when uncap-fps is ON");
sandbox.__shPerfState.uncapFps = false;

// 15b. Worker bootstrap scheduler: FIFO queue, nativeUncapActive, and backpressure
assert.equal(typeof sandbox.__shBuildRustBootstrap, "function", "__shBuildRustBootstrap missing");
const makeWorkerSandbox = (initCfg) => {
  const rafQueue = [];
  const mcQueue = [];
  let mcPosts = 0;
  let nowVal = 1000;
  const timeoutQueue = [];
  const wsb = {
    URL: { createObjectURL: () => "blob:x", revokeObjectURL() {} },
    Blob: class { constructor(p, o) { this.p = p; this.o = o; } },
    performance: { now: () => nowVal },
    requestAnimationFrame: (cb) => { rafQueue.push(cb); return rafQueue.length; },
    MessageChannel: class {
      constructor() {
        this.port1 = { onmessage: null };
        this.port2 = {
          postMessage: () => {
            mcPosts++;
            mcQueue.push(() => { if (this.port1.onmessage) this.port1.onmessage({ data: null }); });
          }
        };
      }
    },
    setTimeout: (cb, ms) => { timeoutQueue.push({ cb, ms }); return timeoutQueue.length; },
    clearTimeout() {},
    fetch: () => Promise.reject(new Error("offline")),
    __shTickNow: (v) => { nowVal = v; },
    __shRafQueue: rafQueue,
    __shMcQueue: mcQueue,
    __shTimeouts: timeoutQueue,
    __shGetMcPosts: () => mcPosts
  };
  wsb.self = wsb;
  const src = sandbox.__shBuildRustBootstrap("https://shellshock.io/rust/worker.js", initCfg);
  // Strip dynamic import fallback so vm stays synchronous-safe on offline test
  const testableSrc = src.replace(/await import\([^)]+\);/g, "");
  vm.runInNewContext(testableSrc, wsb, { filename: "rust-bootstrap-test.js" });
  return wsb;
};

// Native uncap mode delegates directly to nRAF (0 MessageChannel posts)
const wNative = makeWorkerSandbox({ uncapFps: true, nativeUncapActive: true, driverVsyncBypassed: false, monitorHz: 240, targetFps: 0, menuFps: 0, defaultFpsCap: 0, bgGpuSaver: true, hidden: false, pointerLocked: true });
await new Promise((r) => setImmediate(r));
let nativeFired = 0;
wNative.__shNextFrame(() => { nativeFired++; });
assert.equal(wNative.__shGetMcPosts(), 0, "nativeUncapActive must not post to MessageChannel");
assert.equal(wNative.__shRafQueue.length, 1, "nativeUncapActive must delegate directly to nRAF");
wNative.__shRafQueue.shift()(1010);
assert.equal(nativeFired, 1, "nativeUncapActive nRAF callback did not fire");

// Software uncap mode uses FIFO queue (concurrent calls never drop callbacks)
const wSoft = makeWorkerSandbox({ uncapFps: true, nativeUncapActive: false, driverVsyncBypassed: false, monitorHz: 144, targetFps: 0, menuFps: 0, defaultFpsCap: 0, bgGpuSaver: true, hidden: false, pointerLocked: true });
await new Promise((r) => setImmediate(r));
wSoft.__shTickNow(2000);
let softFired = 0;
wSoft.__shNextFrame(() => { softFired++; });
wSoft.__shNextFrame(() => { softFired++; });
assert.equal(wSoft.__shGetMcPosts(), 2, "Expected 2 FIFO MessageChannel posts");
while (wSoft.__shMcQueue.length) wSoft.__shMcQueue.shift()();
assert.equal(softFired, 2, "FIFO MessageChannel queue dropped a concurrent render callback!");

// Software uncap backpressure falls back to nRAF after >=8 unacked frames & >250ms without ack
for (let i = 0; i < 8; i++) {
  wSoft.__shNextFrame(() => {});
  while (wSoft.__shMcQueue.length) wSoft.__shMcQueue.shift()();
  while (wSoft.__shTimeouts.length) wSoft.__shTimeouts.shift().cb();
}
wSoft.__shTickNow(2400);
const mcBeforeBp = wSoft.__shGetMcPosts();
const rafBeforeBp = wSoft.__shRafQueue.length;
wSoft.__shNextFrame(() => {});
assert.equal(wSoft.__shGetMcPosts(), mcBeforeBp, "Backpressure must stop posting to MessageChannel");
assert.equal(wSoft.__shRafQueue.length, rafBeforeBp + 1, "Backpressure must fall back to nRAF");

// 15c. SsbWorker deduplicates identical msg[4] HUD strings
const vmJson = vm.runInContext("JSON", sandbox);
const origParse = vmJson.parse;
let hudParseCount = 0;
vmJson.parse = function (s) {
  if (typeof s === "string" && s.includes('"dedupProbe"')) hudParseCount++;
  return origParse.apply(this, arguments);
};
try {
  const dedupHud = JSON.stringify({ gunClass: "EggK47", weaponName: "EggK-47", scoped: false, inPlay: true, me: 0, dedupProbe: 1 });
  rustW.emitMessage(["frame", 99, 16, "[]", dedupHud, "", 1]);
  rustW.emitMessage(["frame", 99, 16, "[]", dedupHud, "", 1]);
  rustW.emitMessage(["frame", 99, 16, "[]", dedupHud, "", 1]);
} finally {
  vmJson.parse = origParse;
}
assert.equal(hudParseCount, 1, `Expected identical HUD frame JSON to parse once, parsed ${hudParseCount} times`);

// 15d. Verify native version bumped to 1.7.2
assert.equal(sandbox.SH_VERSION, "1.7.2", "SH_VERSION must be 1.7.2");

// 15d-ii. Verify Health-Bar Mod (Utility / Shell Helper, credits flygOn LiTe)
const hbMod = R.getMod("sh-health-bar");
assert.ok(hbMod && hbMod.section === "shell_helper" && hbMod.defaultEnabled === false && /flygOn LiTe/.test(hbMod.description), "sh-health-bar missing, wrong section, or missing flygOn LiTe credit");
const mockHc = new MockElement("div");
mockHc.id = "healthContainer";
const mockHp = new MockElement("div");
mockHp.id = "healthHp";
mockHp.textContent = "100";
mockHc.appendChild(mockHp);
doc.body.appendChild(mockHc);
R.setEnabled("sh-health-bar", true, true);
assert.ok(doc.getElementById("sh-healthbar-css"), "#sh-healthbar-css did not mount");
assert.ok(doc.getElementById("sh-healthbar-svg"), "#sh-healthbar-svg did not mount");
R.setEnabled("sh-health-bar", false, true);
assert.equal(doc.getElementById("sh-healthbar-css"), null, "#sh-healthbar-css not removed on disable");
assert.equal(doc.getElementById("sh-healthbar-svg"), null, "#sh-healthbar-svg not removed on disable");
mockHc.remove();

// 15e. Faster Map Drawing & Faster Screen Clearing mods + WebGL2 worker behavior
const fmMod = R.getMod("fast-map-drawing");
const fcMod = R.getMod("fast-screen-clearing");
assert.ok(fmMod && fmMod.section === "performance" && fmMod.enabled === true, "fast-map-drawing missing or not default ON");
assert.ok(fcMod && fcMod.section === "performance" && fcMod.enabled === true, "fast-screen-clearing missing or not default ON");
const glToggleBefore = mockWorkers[0].posted.length;
R.setEnabled("fast-map-drawing", false, true);
R.setEnabled("fast-screen-clearing", false, true);
const glToggleMsgs = mockWorkers[0].posted.slice(glToggleBefore);
assert.equal(sandbox.__shPerfState.fastMap, false, "fastMap did not toggle off");
assert.equal(sandbox.__shPerfState.fastClear, false, "fastClear did not toggle off");
assert.ok(glToggleMsgs.some((m) => Array.isArray(m) && m[0] === "__shCfg" && m[1].fastMap === false && m[1].fastClear === false), "Worker did not receive fastMap/fastClear __shCfg update");
R.setEnabled("fast-map-drawing", true, true);
R.setEnabled("fast-screen-clearing", true, true);

const bootSrcCheck = sandbox.__shBuildRustBootstrap("https://shellshock.io/rust/worker.js", { fastMap: true, fastClear: true });
assert.ok(bootSrcCheck.includes("multiDrawElementsWEBGL") && bootSrcCheck.includes("invalidateFramebuffer") && bootSrcCheck.includes("depthRange"), "Worker bootstrap missing WebGL2 optimization hooks");

// Mock WebGL2RenderingContext test for Faster Screen Clearing (NVIDIA D3D11 vs other GPU) & map shader detection
const runGlOptTest = (rendererStr) => {
  const calls = { clears: [], depthRanges: [], invalidates: [], matrixCopies: 0, attribLookups: [] };
  const fbo = {};
  class MockGL2 {}
  MockGL2.prototype.DRAW_FRAMEBUFFER_BINDING = 36006;
  MockGL2.prototype.RENDERER = 7937;
  MockGL2.prototype.UNMASKED_RENDERER_WEBGL = 37446;
  MockGL2.prototype.getExtension = (n) => (n === "WEBGL_debug_renderer_info" ? { UNMASKED_RENDERER_WEBGL: 37446 } : null);
  MockGL2.prototype.getParameter = (p) => (p === 36006 ? fbo : p === 37446 ? rendererStr : null);
  MockGL2.prototype.shaderSource = function () {};
  MockGL2.prototype.attachShader = function () {};
  MockGL2.prototype.linkProgram = function () {};
  MockGL2.prototype.useProgram = function () {};
  MockGL2.prototype.getAttribLocation = function (p, name) { calls.attribLookups.push({ p, name }); return -1; };
  MockGL2.prototype.getUniformLocation = (p, name) => (name === "viewProjection" ? { prog: p, name } : null);
  MockGL2.prototype.uniformMatrix4fv = function () { calls.matrixCopies++; };
  MockGL2.prototype.bufferData = function () {};
  MockGL2.prototype.bufferSubData = function () {};
  MockGL2.prototype.copyBufferSubData = function () {};
  MockGL2.prototype.deleteVertexArray = function () {};
  MockGL2.prototype.drawElements = function () {};
  MockGL2.prototype.clear = function (bits) { calls.clears.push(bits); };
  MockGL2.prototype.depthRange = function (n, f) { calls.depthRanges.push([n, f]); };
  MockGL2.prototype.bindTexture = function () {};
  MockGL2.prototype.blitFramebuffer = function () {};
  MockGL2.prototype.invalidateFramebuffer = function (kind) { calls.invalidates.push(kind); };
  function MockOC() {}
  MockOC.prototype.getContext = function (type) { return type === "webgl2" ? new MockGL2() : null; };
  const ctxSb = {
    WebGL2RenderingContext: MockGL2,
    OffscreenCanvas: MockOC,
    __shCfg: { fastMap: true, fastClear: true },
    performance, setTimeout, clearTimeout,
    WeakMap, Map, Set, Uint8Array, Uint32Array, Int32Array, Float32Array, Float64Array, RegExp, Math, Object, String, Number, Error
  };
  ctxSb.self = ctxSb;
  vm.runInNewContext(`(${sandbox.__shInstallWorkerGlOptimizations.toString()})();`, ctxSb);
  const gl = new MockOC().getContext("webgl2");
  // Frame 1: skybox + blit populates covered FBO
  gl.clear(16640);
  gl.bindTexture(34067);
  gl.blitFramebuffer();
  // Frame 2: should optimize clears on NVIDIA D3D11, untouched on other GPU
  gl.clear(16640);
  gl.clear(256);
  gl.invalidateFramebuffer(36008);
  gl.blitFramebuffer();
  // Map shader detection check: non-map shader must NOT trigger map readback on drawElements
  const shOther = {}, progOther = { id: "other" };
  gl.shaderSource(shOther, "in vec3 pos; void main(){ gl_Position = vec4(pos, 1.0); }");
  gl.attachShader(progOther, shOther);
  gl.linkProgram(progOther);
  gl.useProgram(progOther);
  const locOther = gl.getUniformLocation(progOther, "viewProjection");
  gl.uniformMatrix4fv(locOther, false, new Float32Array(16));
  gl.drawElements(4, 30003, 5125, 0);
  assert.equal(calls.attribLookups.length, 0, "Non-map shader must not trigger map shader interception");
  // Matching map shader MUST be tracked (viewProjection recorded)
  const shV = {}, progMap = { id: "map" };
  gl.shaderSource(shV, "in vec3 position; uniform mat4 shadowMat; uniform mat4 viewProjection; void main(){ vec4 p = vec4(position, 1.0); gl_Position = viewProjection * p; }");
  gl.attachShader(progMap, shV);
  gl.linkProgram(progMap);
  gl.useProgram(progMap);
  const loc = gl.getUniformLocation(progMap, "viewProjection");
  gl.uniformMatrix4fv(loc, false, new Float32Array(16));
  return calls;
};

const nvCalls = runGlOptTest("ANGLE (NVIDIA, NVIDIA GeForce RTX 3060 Direct3D11 vs_5_0 ps_5_0, D3D11)");
assert.deepEqual(nvCalls.clears, [16640, 256], `NVIDIA D3D11 should skip color clear and gun depth clear, got ${JSON.stringify(nvCalls.clears)}`);
assert.deepEqual(nvCalls.depthRanges, [[0.125, 1], [0, 0.125], [0, 1]], `NVIDIA D3D11 depthRange split mismatch: ${JSON.stringify(nvCalls.depthRanges)}`);
assert.equal(nvCalls.invalidates.length, 0, "NVIDIA D3D11 should skip invalidateFramebuffer(36008)");

const otherCalls = runGlOptTest("ANGLE (AMD, Radeon RX 6600, OpenGL)");
assert.deepEqual(otherCalls.clears, [16640, 16640, 256], "Non-NVIDIA GPU clears must pass through untouched");
assert.equal(otherCalls.invalidates.length, 1, "Non-NVIDIA GPU invalidateFramebuffer must pass through untouched");

console.log("[verify] 16. Testing v1.6.0 Function Anti-Cheat, Full GM_* Runtime & Redesigned UI...");
// 16a. Comments & CSS strings mentioning cheat terms must NOT trigger false positives
const commentAndCssSafe = [
  "// ==UserScript==",
  "// @name Legitimate Competitive HUD Theme",
  "// @author ThemeMaker",
  "// @require https://cdn.jsdelivr.net/npm/tweakpane@3.1.10/dist/tweakpane.min.js",
  "// @resource themeCss https://example.com/theme.css",
  "// ==/UserScript==",
  "// Fair-play script: zero aimbot, zero playerESP, zero silentAim, zero wallhack",
  "/* calcAimAngles and renderESP are never called here */",
  "const css = `:root { --ss-blue0: #10141d !important; } .player-list { color: #fff !important; }`;",
  "GM_addStyle(css);"
].join("\n");
const parsedV16Meta = GM.parseMeta(commentAndCssSafe);
assert.equal(parsedV16Meta.requires.length, 1, "@require metadata parsing failed");
assert.equal(parsedV16Meta.resources.themeCss, "https://example.com/theme.css", "@resource metadata parsing failed");
assert.equal(GM.scanScript(commentAndCssSafe).blocked, false, "Function anti-cheat falsely flagged comments/CSS!");

// 16b. Real cheat function definitions / call-sites MUST be blocked with categories
for (const fnCase of [
  { label: "Aimbot calcAimAngles call", code: "function tick(){ const a = calcAimAngles(me, enemy); }" },
  { label: "ESP playerESP/renderESP call", code: "function loop(){ renderESP(canvas); }" },
  { label: "Worker look injection", code: "const orig = Worker.prototype.postMessage; orig.call(w, ['set_look', 1, 0]);" },
  { label: "WASM aim export hook", code: "WebAssembly.instantiate(bytes, imp).then(r => r.instance.exports.game_mouse_move(1,2));" }
]) {
  const verdict = GM.scanScript("// ==UserScript==\n// @name Test\n// ==/UserScript==\n" + fnCase.code);
  assert.equal(verdict.blocked, true, `Function anti-cheat missed ${fnCase.label}`);
  assert.ok(Array.isArray(verdict.categories) && verdict.categories.length > 0, `Missing category for ${fnCase.label}`);
}

// 16c. Test new GM_* APIs (GM_addElement, GM_addValueChangeListener, GM.updateCode)
const gmAdv = GM.install(`// ==UserScript==
// @name Advanced GM Runtime Test
// @match *://*.shellshock.io/*
// ==/UserScript==
const lid = GM_addValueChangeListener("score", (key, old, value) => GM_setValue("observed", [key, old == null, value]));
GM_setValue("score", 99);
GM_removeValueChangeListener(lid);
GM_setValue("score", 100);
GM_addElement(document.body, "div", { id: "sh-gm-el-probe", textContent: "ready" });
`, { enabled: true });
await until(() => GM.isRunning(gmAdv.id), "Advanced GM test script failed to run");
assert.deepEqual(valuesFor(gmAdv.id).observed, ["score", true, 99], "GM_addValueChangeListener / remove failed");
assert.equal(valuesFor(gmAdv.id).score, 100);
assert.ok(guestDocuments.get(gmAdv.id).getElementById("sh-gm-el-probe"), "GM_addElement failed to mount in the overlay");
assert.equal(doc.getElementById("sh-gm-el-probe"), null, "Guest elements must stay out of the page");
const blockedEdit = GM.updateCode(gmAdv.id, "// ==UserScript==\n// @name BadEdit\n// ==/UserScript==\nfunction run(){ updateAimbot(); }");
assert.equal(blockedEdit && blockedEdit.blocked, true, "GM.updateCode must block cheat code edits");
GM.remove(gmAdv.id);

// 16d. Redesigned UI: 9 theme presets, resetCustomVars, module pinning, resetMod, Profile Manager & Scan button
for (const pid of ["cyber_neon", "midnight_sapphire", "crimson_eclipse"]) {
  assert.equal(T.applyPreset(pid), true, `New v1.6.0 preset '${pid}' missing`);
}
T.setCustomVar("radius", "22px");
T.resetCustomVars();
T.applyPreset("obsidian");

assert.equal(R.togglePin("custom-crosshair"), true, "R.togglePin failed to pin mod");
assert.equal(R.isPinned("custom-crosshair"), true, "R.isPinned mismatch");
assert.equal(R.togglePin("custom-crosshair"), false, "R.togglePin failed to unpin mod");
R.setValue("custom-crosshair", "armGap", 14);
R.resetMod("custom-crosshair");
assert.equal(R.getValue("custom-crosshair", "armGap", -1), 0, "R.resetMod failed to restore default setting");

doc.dispatchEvent(new sandbox.KeyboardEvent("keydown", { code: "ShiftRight" }));
assert.ok(doc.getElementById("sh-top-tele"), "Topbar live telemetry strip #sh-top-tele missing");
doc.getElementById("sh-import-btn").onclick();
assert.ok(doc.getElementById("sh-profile-modal") && doc.getElementById("sh-profile-modal").style.display === "flex", "Profile Manager modal #sh-profile-modal failed to open");
doc.getElementById("sh-prof-close").onclick();
doc.getElementById("sh-client-shell").querySelector('[data-section-tab="userscripts"]').onclick();
assert.ok(doc.getElementById("sh-gm-scan"), "Userscript Studio #sh-gm-scan Anti-Cheat Verify button missing");
assert.ok(!emojiRe.test(doc.getElementById("sh-client-root")._html), "Emoji found in redesigned Userscripts Studio");
doc.dispatchEvent(new sandbox.KeyboardEvent("keydown", { code: "ShiftRight" }));

console.log("[verify] 17. Testing v1.7.1 Solas Mod Tiles, 18 New Mods, Zero Forbidden Brands & Laptop-Safe FPS Uncapper...");
// 17a. Verify all 18 new HUD & QoL mods exist and have clean mount/unmount lifecycle
assert.ok(!/lunar/i.test(coreText), "Unexpected 'lunar' reference found in bundled solascore.user.js!");
const newPackIds = [
  "solas-keystrokes", "solas-cps-counter", "solas-fps-graph", "solas-multikill-feed",
  "solas-clock-hud", "solas-memory-hud", "solas-server-hud", "solas-ammo-bar",
  "solas-hitmarker", "solas-toggle-sprint", "solas-low-hp-alert", "solas-sens-calc",
  "solas-fullbright", "solas-auto-gg", "solas-nick-hider", "solas-audio-mixer",
  "solas-lobby-bookmarks", "laptop-optimizer"
];
for (const lid of newPackIds) {
  assert.ok(R.getMod(lid), `Missing v1.7.x mod: ${lid}`);
}
R.setEnabled("solas-keystrokes", true, true);
assert.ok(doc.getElementById("solas-lhud-keystrokes"), "#solas-lhud-keystrokes did not mount");
assert.ok(sandbox.SolasHudPack && sandbox.SolasHudPack.getMountedIds().includes("keystrokes"), "SolasHudPack missing keystrokes");
sandbox.SolasHudPack.setEditMode(true);
assert.ok(doc.getElementById("solas-hud-edit-bar"), "#solas-hud-edit-bar missing in edit mode");
sandbox.SolasHudPack.setEditMode(false);
assert.equal(doc.getElementById("solas-hud-edit-bar"), null, "#solas-hud-edit-bar did not close");
R.setEnabled("solas-keystrokes", false, true);
assert.equal(doc.getElementById("solas-lhud-keystrokes"), null, "#solas-lhud-keystrokes did not clean up on disable");

R.setEnabled("solas-fullbright", true, true);
assert.ok(doc.getElementById("solas-fullbright-css"), "#solas-fullbright-css missing");
R.setEnabled("solas-fullbright", false, true);
assert.equal(doc.getElementById("solas-fullbright-css"), null, "#solas-fullbright-css not cleaned up");

// 17b. Laptop-safe FPS uncapper: auto menu cooldown & battery anti-lag pacing
const wLapMenu = makeWorkerSandbox({
  uncapFps: true, nativeUncapActive: true, driverVsyncBypassed: false,
  isLaptop: true, onBattery: false, laptopLowLatency: true, laptopMenuCap: true,
  monitorHz: 60, targetFps: 0, menuFps: 0, defaultFpsCap: 0, bgGpuSaver: true, hidden: false, pointerLocked: false
});
await new Promise((r) => setImmediate(r));
wLapMenu.__shNextFrame(() => {});
assert.equal(wLapMenu.__shGetMcPosts(), 0, "Laptop menu cooldown must not spin MessageChannel");
assert.equal(wLapMenu.__shRafQueue.length, 1, "Laptop menu cooldown must pace smoothly via nRAF");

const wLapBat = makeWorkerSandbox({
  uncapFps: true, nativeUncapActive: false, driverVsyncBypassed: false,
  isLaptop: true, onBattery: true, laptopLowLatency: true, laptopMenuCap: true,
  monitorHz: 60, targetFps: 0, menuFps: 0, defaultFpsCap: 0, bgGpuSaver: true, hidden: false, pointerLocked: true
});
await new Promise((r) => setImmediate(r));
wLapBat.__shNextFrame(() => {});
assert.equal(wLapBat.__shGetMcPosts(), 0, "Laptop on-battery soft uncap must avoid MessageChannel stutter bursts");
assert.equal(wLapBat.__shRafQueue.length, 1, "Laptop on-battery soft uncap must pace smoothly via nRAF");

assert.ok(sandbox.__shFrameMetrics && typeof sandbox.__shFrameMetrics.getStats === "function", "__shFrameMetrics missing");
assert.ok(sandbox.SolasHardwareProfiles && typeof sandbox.SolasHardwareProfiles.apply === "function", "SolasHardwareProfiles missing");

// 17c. Solas Theme Presets & Mod Tile Chrome
for (const pid of ["solas_midnight", "solas_frost", "solas_eclipse"]) {
  assert.equal(T.applyPreset(pid), true, `Theme preset '${pid}' missing`);
}
assert.equal(Object.keys(T.PRESETS).length, 12, `Expected 12 theme presets, got ${Object.keys(T.PRESETS).length}`);
T.applyPreset("solas_midnight");

doc.dispatchEvent(new sandbox.KeyboardEvent("keydown", { code: "ShiftRight" }));
assert.ok(doc.getElementById("sh-top-hud-btn"), "Topbar #sh-top-hud-btn missing");
doc.getElementById("sh-client-shell").querySelector('[data-section-tab="combat"]').onclick();
const modTile = doc.getElementById("sh-client-shell").querySelector('[data-mod-id="solas-hitmarker"]');
assert.ok(modTile && modTile.querySelector(".sh-tile-toggle") && modTile.querySelector(".sh-tile-emblem"), "Mod tile chrome (.sh-tile-toggle / .sh-tile-emblem) missing");
assert.ok(!emojiRe.test(doc.getElementById("sh-client-root")._html), "Emoji found in Solas Client GUI!");
doc.dispatchEvent(new sandbox.KeyboardEvent("keydown", { code: "ShiftRight" }));

console.log("[verify] 18. Testing Browser Auto-Launcher mod (OFF by default, ON/OFF toggle, browser banner & native IPC)...");
const bhMod = R.getMod("browser-app-launcher");
assert.ok(bhMod, "Missing browser-app-launcher mod");
assert.equal(bhMod.section, "automation", "browser-app-launcher must be in automation section");
assert.equal(bhMod.defaultEnabled, false, "browser-app-launcher MUST be OFF by default");
assert.equal(bhMod.enabled, false, "browser-app-launcher must start disabled");
assert.ok(sandbox.SolasBrowserBridge, "window.SolasBrowserBridge missing");
assert.equal(
  sandbox.SolasBrowserBridge.buildProtocolUrl("https://shellshock.io/#room1"),
  "solasclient://open?url=https%3A%2F%2Fshellshock.io%2F%23room1",
  "buildProtocolUrl must encode valid HTTPS shellshock URL"
);
assert.equal(
  sandbox.SolasBrowserBridge.buildProtocolUrl("javascript:alert(1)"),
  "solasclient://open",
  "buildProtocolUrl must reject non-HTTPS schemes"
);

// 18a. Browser mode (non-native): enabling mounts floating handoff banner, disabling removes it
const prevNativeBh = sandbox.__SH_NATIVE_CLIENT__;
const prevIpcBh = sandbox.ipc;
sandbox.__SH_NATIVE_CLIENT__ = null;
R.setEnabled("browser-app-launcher", true, true);
assert.ok(doc.getElementById("solas-browser-handoff"), "#solas-browser-handoff did not mount in browser mode");
assert.ok(doc.getElementById("solas-browser-handoff-css"), "#solas-browser-handoff-css missing");
R.setEnabled("browser-app-launcher", false, true);
assert.equal(doc.getElementById("solas-browser-handoff"), null, "#solas-browser-handoff not cleaned up on disable");
assert.equal(doc.getElementById("solas-browser-handoff-css"), null, "#solas-browser-handoff-css not cleaned up on disable");

// 18b. Native mode: toggling ON/OFF and settings dispatches set_browser_detector IPC
const bhIpcLog = [];
sandbox.__SH_NATIVE_CLIENT__ = { version: "1.7.1", edition: "clean", platform: "windows-rust" };
sandbox.ipc = { postMessage(m) { bhIpcLog.push(JSON.parse(m)); } };
R.setEnabled("browser-app-launcher", true, true);
assert.equal(doc.getElementById("solas-browser-handoff"), null, "Banner must not mount inside native desktop client");
assert.ok(bhIpcLog.some((x) => x.cmd === "set_browser_detector" && x.enabled === true && x.autoLaunch === false && x.startup === false), "Missing ON IPC for browser-app-launcher");
R.setValue("browser-app-launcher", "autoLaunch", true);
assert.ok(bhIpcLog.some((x) => x.cmd === "set_browser_detector" && x.enabled === true && x.autoLaunch === true), "Missing setting-change IPC for autoLaunch");
R.setEnabled("browser-app-launcher", false, true);
assert.ok(bhIpcLog.some((x) => x.cmd === "set_browser_detector" && x.enabled === false && x.startup === false), "Missing OFF IPC for browser-app-launcher");
R.setValue("browser-app-launcher", "autoLaunch", false);
sandbox.__SH_NATIVE_CLIENT__ = prevNativeBh;
sandbox.ipc = prevIpcBh;

// 18c. Security hardening checks on src/main.rs & SHA-256 updater digest parsing
const mainRsText = fs.readFileSync(path.join(ROOT, "src", "main.rs"), "utf8");
assert.ok(!mainRsText.includes("msSmartScreenProtection"), "msSmartScreenProtection must NOT be disabled in WebView2!");
assert.ok(!mainRsText.includes("-WindowStyle") && !/WindowStyle.*Hidden/i.test(mainRsText), "Hidden PowerShell window flags must NOT exist in src/main.rs!");
assert.ok(mainRsText.includes("Get-FileHash") && mainRsText.includes("SHA256SUMS.txt"), "Updater must verify SHA-256 checksums before extracting!");
const fakeDigest = "a".repeat(64);
const pickedWithSha = sandbox.SolasUpdater.pickReleaseAsset([{
  tag_name: "v9.9.9",
  html_url: "https://github.com/RibosOn/Solas-Shellshockers-Client/releases/tag/v9.9.9",
  assets: [{
    name: "Solas-Client-v9.9.9-Clean-No-Account-Switcher.zip",
    browser_download_url: "https://github.com/RibosOn/Solas-Shellshockers-Client/releases/download/v9.9.9/Solas-Client-v9.9.9-Clean-No-Account-Switcher.zip",
    digest: "sha256:" + fakeDigest
  }]
}], "clean");
assert.equal(pickedWithSha.sha256, fakeDigest, "pickReleaseAsset must extract sha256 from asset.digest");

console.log("[verify] ALL CHECKS PASSED!");
process.exit(0);
