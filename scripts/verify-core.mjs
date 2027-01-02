import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import crypto from "node:crypto";
import assert from "node:assert/strict";

const ROOT = path.resolve(import.meta.dirname, "..");
const SRC_JS = path.join(ROOT, "src-js");
const DEV_JS = path.join(SRC_JS, "dev");
const IS_DEV = process.argv.includes("--dev") || process.env.SOLAS_DEV === "1";
const CORE_FILE = path.join(ROOT, IS_DEV ? "solascore.dev.user.js" : "solascore.user.js");
const PHOTO_FILE = path.join(ROOT, "solas_photobooth.html");

console.log(`[verify] 1. Checking forbidden cheat/bypass & residual brand strings${IS_DEV ? " (DEV BUILD)" : ""}...`);
const allJsFiles = fs.readdirSync(SRC_JS).filter((f) => f.endsWith(".js")).map((f) => path.join(SRC_JS, f));
const devJsFiles = IS_DEV && fs.existsSync(DEV_JS)
  ? fs.readdirSync(DEV_JS).filter((f) => f.endsWith(".js")).map((f) => path.join(DEV_JS, f))
  : [];
for (const f of [...allJsFiles, ...devJsFiles, CORE_FILE]) {
  const txt = fs.readFileSync(f, "utf8");
  const base = path.basename(f);
  assert.ok(!/adsBlocked\s*=/.test(txt), `Forbidden adblock bypass found in ${f}`);
  if (base !== "02-userscript-runtime.js" && base !== "10-gui-right-shift.js" && base !== "solascore.user.js" && base !== "solascore.dev.user.js") {
    assert.ok(!/aimbot|wallhack/i.test(txt), `Forbidden cheat string found in ${f}`);
  }
  if (base !== "01-engine-patches.js" && base !== "solascore.user.js" && base !== "solascore.dev.user.js") {
    assert.ok(!/this\.inventory\[/.test(txt), `Unexpected inventory access found in ${f}`);
  }
  assert.ok(!/identitytoolkit\.googleapis\.com/i.test(txt), `Forbidden Firebase Identity endpoint found in ${f}`);
  assert.ok(!/linkWithPopup/i.test(txt), `Forbidden Google linkWithPopup auth call found in ${f}`);
  assert.ok(!/sh-account-switcher/i.test(txt), `Removed sh-account-switcher found in ${f}`);
  assert.ok(!/DEFAULT_FIREBASE_KEY/.test(txt), `Removed DEFAULT_FIREBASE_KEY found in ${f}`);
  assert.ok(!/P\.scene|babylonjs-canvas|setHardwareScalingLevel|spriteManagers|skipPointerMovePicking/.test(txt), `Dead Babylon reference found in ${f}`);
  assert.ok(!/better\s*hud|better\s*ui|virogear/i.test(txt), `Disallowed branding string found in ${f}`);
  const allowCjk = IS_DEV && (base === "00b-dev-language.js" || base === "solascore.dev.user.js");
  if (!allowCjk) {
    assert.ok(!/[\u4e00-\u9fff]/.test(txt), `Chinese/CJK text found in ${f}`);
  }
  const withoutValoCdn = txt.replaceAll("https://raw.githubusercontent.com/Virojet/Shell-Shockers-Valorant-Kill-Sounds/", "");
  assert.ok(!/virojet/i.test(withoutValoCdn), `Unexpected author mention found in ${f}`);
}

const coreText = fs.readFileSync(CORE_FILE, "utf8");
const coreNoCdn = coreText.replaceAll("https://x.yolkbot.xyz", "");
assert.ok(!/yolkbot/i.test(coreNoCdn), "Unexpected 'yolkbot' string remained in bundled core script");

assert.ok(!/discord\.com\/api\/webhooks\/\d+/i.test(coreText), "Plaintext Discord webhook token found in bundled core script");
assert.ok(!/FEEDBACK_WH_SEG_|skoohbew\/ipa\/moc\.drocsid/i.test(coreText), "Encoded Discord feedback webhook found in bundled core script (must use Cloudflare Worker proxy)");
assert.ok(!coreText.includes("abacus.jasoncameron.dev"), "External install counter telemetry must be omitted");
const FORBIDDEN_RAW_CHAT_IP_RE = /188\\?\.245\\?\.41\\?\.10/;
const FORBIDDEN_CHAT_TOKENS = [
  "solas-chat-proxy",
  "shell-chat-panel",
  "shell-chat-styles",
  "shellchat-position",
  "shellchat-badge-style",
  "sh-friends-chat",
  "friend-chat-unread",
  "shellchat-unread-total",
  "__solasChat",
  "__shOpenFriendChat",
  "shellchat:open",
  "shellchat:send",
  "#friendsPopup",
  "solas-chat-root"
];
const allSrcDevJsFiles = fs.existsSync(DEV_JS)
  ? fs.readdirSync(DEV_JS).filter((f) => f.endsWith(".js")).map((f) => path.join(DEV_JS, f))
  : [];
const builtBundleFiles = [
  path.join(ROOT, "solascore.user.js"),
  path.join(ROOT, "solascore.dev.user.js")
].filter((f) => fs.existsSync(f));
assert.equal(fs.existsSync(path.join(SRC_JS, "09d-mods-friends.js")), false, "Old 09d-mods-friends.js must be completely removed");
assert.equal(fs.existsSync(path.join(SRC_JS, "09d-solas-chat.js")), false, "09d-solas-chat.js must be completely removed");
for (const f of new Set([...allJsFiles, ...allSrcDevJsFiles, CORE_FILE, ...builtBundleFiles])) {
  const txt = fs.readFileSync(f, "utf8");
  assert.ok(!FORBIDDEN_RAW_CHAT_IP_RE.test(txt), `Forbidden raw chat IP 188.245.41.10 found in ${f}`);
  for (const chatToken of FORBIDDEN_CHAT_TOKENS) {
    assert.ok(!txt.includes(chatToken), `Removed chat remnant '${chatToken}' found in ${f}`);
  }
}
assert.equal(fs.existsSync(PHOTO_FILE), false, "solas_photobooth.html must be removed");
assert.equal(fs.existsSync(path.join(SRC_JS, "photobooth")), false, "src-js/photobooth must be removed");
assert.ok(!coreText.includes("__SH_PHOTOBOOTH_HTML__"), "Bundled core must not embed photobooth HTML");
assert.ok(fs.statSync(CORE_FILE).size < (IS_DEV ? 2048 : 1536) * 1024, `${path.basename(CORE_FILE)} too large (${fs.statSync(CORE_FILE).size} bytes)`);
if (!IS_DEV) {
  assert.ok(!coreText.includes("00b-dev-language.js"), "Normal build must NOT bundle dev language module");
  assert.ok(!coreText.includes("solas-dev-language-v1"), "Normal build must NOT contain dev language storage key");
}

console.log(`[verify] 2. Simulating browser DOM & executing ${path.basename(CORE_FILE)}...`);

class MockElement {
  constructor(tag) {
    this.tagName = tag.toUpperCase();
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
    return ch;
  }
  append(...nodes) { nodes.forEach((n) => this.appendChild(n)); }
  replaceChildren(...nodes) {
    this.children = [];
    this._text = "";
    nodes.forEach((n) => { if (n && typeof n === "object") this.appendChild(n); });
  }
  focus() {}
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
let lsSetCalls = 0;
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
const wsCalls = [];
class MockWebSocket {
  static CONNECTING = 0;
  static OPEN = 1;
  static CLOSING = 2;
  static CLOSED = 3;
  constructor(url) {
    this.url = String(url);
    this.readyState = MockWebSocket.OPEN;
    this.sent = [];
    this.closed = false;
    this.listeners = {};
    wsCalls.push(this);
  }
  send(data) { this.sent.push(String(data)); }
  emitMessage(payload) {
    const raw = typeof payload === "string" ? payload : JSON.stringify(payload);
    (this.listeners.message || []).forEach((fn) => fn({ data: raw }));
  }
  close(code, reason) {
    this.closed = true;
    this.closeCode = code;
    this.closeReason = reason;
    this.readyState = MockWebSocket.CLOSED;
    (this.listeners.close || []).forEach((fn) => fn({}));
  }
  addEventListener(ev, fn) { (this.listeners[ev] = this.listeners[ev] || []).push(fn); }
  removeEventListener(ev, fn) { if (this.listeners[ev]) this.listeners[ev] = this.listeners[ev].filter((f) => f !== fn); }
}
const sandbox = {
  console,
  innerWidth: 1920,
  innerHeight: 1080,
  devicePixelRatio: 1,
  Worker: MockWorker,
  WebSocket: MockWebSocket,
  setTimeout,
  clearTimeout,
  setInterval,
  clearInterval,
  queueMicrotask,
  btoa: (s) => Buffer.from(String(s), "binary").toString("base64"),
  atob: (s) => Buffer.from(String(s), "base64").toString("binary"),
  URL: { createObjectURL: () => "blob:mock-photobooth", revokeObjectURL() {} },
  Blob: class MockBlob { constructor(parts, opts) { this.parts = parts; this.opts = opts; } },
  Event: class MockEvent { constructor(type) { this.type = type; } preventDefault() {} stopPropagation() {} stopImmediatePropagation() {} },
  CustomEvent: class MockCustomEvent { constructor(type, init = {}) { this.type = type; this.detail = init.detail; } preventDefault() {} stopPropagation() {} },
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
    setItem: (k, v) => { lsSetCalls++; lsMap.set(k, String(v)); },
    removeItem: (k) => lsMap.delete(k)
  },
  navigator: { language: "en-US", languages: ["en-US", "en"], platform: "Win32" },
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
  removeEventListener: () => {},
  dispatchEvent: (ev) => { (winListeners[ev.type] || []).forEach((fn) => fn(ev)); return true; }
};
sandbox.window = sandbox;
sandbox.self = sandbox;
sandbox.HTMLElement.prototype.appendChild = MockElement.prototype.appendChild;
sandbox.Node.prototype.textContent = "";

vm.runInNewContext(coreText, sandbox, { filename: "solascore.user.js" });
assert.equal(wsCalls.length, 0, "Zero WebSocket connections must be created on client load");

const R = sandbox.ShellHelperRegistry;
const GM = sandbox.ShellHelperGM;
const T = sandbox.SolasThemes;
assert.ok(R, "ShellHelperRegistry missing");
assert.ok(GM, "ShellHelperGM missing");
assert.ok(T, "SolasThemes missing");

const uncapDefault = R.getMod("uncap-fps").enabled;
assert.equal(uncapDefault, true, "uncap-fps (HyperCore FPS Limiter) must be ON by default in v2.0.1");
assert.equal(sandbox.__shPerfState.uncapFps, true, "__shPerfState.uncapFps must be true by default");
assert.equal(sandbox.__shPerfState.fpsMode, "uncapped", "__shPerfState.fpsMode must default to 'uncapped'");
assert.equal(sandbox.__shPerfState.maxBlitGapMs, 3.9, "__shPerfState.maxBlitGapMs must default to 3.9");
assert.equal(sandbox.__shPerfState.depthBands, 8, "__shPerfState.depthBands must default to 8");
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

const expectedSections = IS_DEV
  ? ["combat", "world", "hud_stats", "automation", "fun", "shell_helper", "spotify", "themes", "userscripts", "language", "performance"]
  : ["combat", "world", "hud_stats", "automation", "fun", "shell_helper", "spotify", "themes", "userscripts", "performance"];
assert.deepEqual(Array.from(R.SECTIONS.map((s) => s.id)), expectedSections, "Section IDs mismatch");
assert.equal(R.SECTIONS.length, IS_DEV ? 11 : 10, "Unexpected section count");
if (!IS_DEV) {
  assert.equal(sandbox.SolasI18n, undefined, "Normal build must NOT expose window.SolasI18n");
  assert.equal(R.SECTIONS.some((s) => s.id === "language"), false, "Normal build must NOT include Language section");
}
const emojiRe = /[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/u;
for (const sec of R.SECTIONS) {
  assert.ok(!emojiRe.test(sec.label), `Emoji found in section label: ${sec.label}`);
  if (sec.id !== "userscripts" && sec.id !== "themes" && sec.id !== "language") {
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

console.log("[verify] 5. Testing Core Mod Tampermonkey GM_* userscript engine...");
let menuCalled = false;
sandbox.__testHook = () => { menuCalled = true; };
const entry = GM.install(`// ==UserScript==
// @name Test Verification Script
// @match *://*.shellshock.io/*
// ==/UserScript==
GM_setValue("k", 42);
if (GM_getValue("k") !== 42) throw new Error("GM_getValue mismatch");
GM_addStyle("body { outline: 1px solid gold; }");
GM_registerMenuCommand("Trigger", () => window.__testHook());
`);
assert.equal(GM.isRunning(entry.id), true, "Installed userscript did not run: " + (entry.lastError || "url mismatch"));
assert.equal(doc.querySelectorAll('[data-sh-userscript]').length, 1, "GM_addStyle element missing");
const cmds = GM.getMenuCommands(entry.id);
assert.equal(cmds.length, 1, "GM_registerMenuCommand count mismatch");
cmds[0].fn();
assert.equal(menuCalled, true, "Menu command callback failed");
GM.setEnabled(entry.id, false);
assert.equal(doc.querySelectorAll('[data-sh-userscript]').length, 0, "Disabling userscript did not remove its style");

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

// Valid submission posts to Cloudflare Worker feedback proxy (never directly to a raw Discord webhook)
fbModalEl.querySelector("#sh-fb-username").value = "SolasTester";
fbModalEl.querySelector("#sh-fb-message").value = "Love the new low-RAM Photobooth and telemetry! @everyone";
await fbModalEl.querySelector("#sh-fb-submit").onclick();
const EXPECTED_FEEDBACK_PROXY = "https://solas-feedback.solasshellshockers.workers.dev/api/feedback";
const whCall = fetchCalls.find((c) => String(c.url) === EXPECTED_FEEDBACK_PROXY);
assert.ok(whCall, "Feedback proxy POST missing or endpoint mismatch");
assert.ok(!fetchCalls.some((c) => /discord\.com\/api\/webhooks/i.test(String(c.url))), "Client must never POST directly to a raw Discord webhook URL");
const sentBody = JSON.parse(whCall.init.body);
assert.equal(sentBody.username, "SolasTester", "Feedback proxy payload username mismatch");
assert.ok(!sentBody.message.includes("@everyone"), "Failed to neutralize @everyone mention");
assert.ok(typeof sentBody.telemetry === "string" && sentBody.telemetry.length > 0, "Feedback proxy payload telemetry missing");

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
assert.ok(sr && typeof sr.set === "function", "ssReplayMod API missing");
assert.equal(sr.author, "Lanrad", "Replay mod author must be Lanrad");
assert.ok(String(sr.credits || "").includes("Seq"), "Replay mod credits must credit Seq");
assert.ok(!/dande|shellclips/i.test(coreText), "Removed legacy DANDE / ShellClips strings must not appear in bundled core");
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

// Loadout Saver (private closure isolation — zero global auth leaks on window)
const loMod = R.getMod("sh-loadout-saver");
assert.ok(loMod && /IR \/ quackshot/.test(loMod.description), "sh-loadout-saver missing or missing IR / quackshot credit");
const loApi = sandbox.__shLoadoutSaver;
assert.ok(loApi && typeof loApi.buildPacket === "function", "__shLoadoutSaver API missing");
assert.equal(sandbox.__shLoadoutAuth, undefined, "__shLoadoutAuth must NOT be exposed globally on window");
assert.equal(sandbox.__shServicesWs, undefined, "__shServicesWs must NOT be exposed globally on window");
assert.equal(loApi.readLiveAuth, undefined, "__shLoadoutSaver.readLiveAuth must NOT be exposed globally");
const testPkt = loApi.buildPacket({ classIdx: 5, hatId: 1486, stampId: 2036, stampPositionX: -1, stampPositionY: 15, grenadeId: 16066, meleeId: 15017, colorIdx: 1, primaryId: [3126,3627,3408,3844,4008,4260,4510], secondaryId: [3017,3008,3008,3017,3008,3060,3017] });
assert.equal(testPkt.cmd, "saveLoadout", "saveLoadout packet cmd mismatch");
assert.equal(testPkt.save, true, "saveLoadout packet save flag must be true");
assert.equal(testPkt.loadout.hatId, 1486, "saveLoadout hatId mismatch");

// Custom Solas Chat / Friends Chat total removal verification (ZERO custom chat runtime, ZERO WebSocket connections)
assert.equal(sandbox.__solasChat, undefined, "window.__solasChat must be undefined (Solas Chat completely removed)");
assert.equal(sandbox.__shOpenFriendChat, undefined, "window.__shOpenFriendChat must be undefined");
assert.equal(R.getMod("sh-friends-chat"), undefined, "R.getMod('sh-friends-chat') must be undefined");
assert.equal(R.SECTIONS.some((s) => s.id === "friends" || s.id === "chat"), false, "R.SECTIONS must have neither 'friends' nor 'chat'");
assert.equal(doc.getElementById("sh-client-shell").querySelector('[data-section-tab="chat"]'), null, "Chat sidebar tab must not exist");
assert.equal(doc.getElementById("sh-client-shell").querySelector('[data-section-tab="friends"]'), null, "Friends sidebar tab must not exist");
assert.equal(wsCalls.length, 0, "Zero WebSocket connections must be created by Solas Client");
assert.equal(lsMap.has("shellchat-position"), false, "shellchat-position must never exist in localStorage");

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

// 15b. Worker bootstrap HyperCore v2 pacer tests (Uncapped, Custom Cap, Menu Cap, Background Eco)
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
    cancelAnimationFrame() {},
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
    postMessage() {},
    WeakMap, Map, Set, WeakSet, Symbol, Float32Array, Float64Array, Uint8Array, Uint32Array, Int32Array, ArrayBuffer, RegExp, Math, Object, String, Number, Error, Array, JSON, Date,
    __shTickNow: (v) => { nowVal = v; },
    __shRafQueue: rafQueue,
    __shMcQueue: mcQueue,
    __shTimeouts: timeoutQueue,
    __shGetMcPosts: () => mcPosts
  };
  wsb.self = wsb;
  wsb.globalThis = wsb;
  const src = sandbox.__shBuildRustBootstrap("https://shellshock.io/rust/worker.js", initCfg);
  const testableSrc = src.replace(/await import\([^)]+\);/g, "");
  vm.runInNewContext(testableSrc, wsb, { filename: "rust-bootstrap-test.js" });
  return wsb;
};

// Uncapped in-game (pointerLocked: true) runs fast MessageChannel loop with zero limiter overhead
const wUncap = makeWorkerSandbox({
  uncapFps: true, fpsMode: "uncapped", targetFps: 0, menuFps: 0, bgFps: 2,
  pacingMethod: "hybrid", maxBlitGapMs: 3.2, depthBands: 8, bgGpuSaver: true, hidden: false, pointerLocked: true
});
await new Promise((r) => setImmediate(r));
let uncapFired = 0;
wUncap.__shNextFrame(() => { uncapFired++; });
assert.ok(wUncap.__shGetMcPosts() >= 1, "Uncapped in-game must post to MessageChannel fast pacer");
while (wUncap.__shMcQueue.length) wUncap.__shMcQueue.shift()();
assert.equal(uncapFired, 1, "Uncapped in-game callback did not fire");

// Menu/lobby (pointerLocked: false, menuFps: 0) delegates cleanly to native Display rAF (0 MC posts)
const wMenuSync = makeWorkerSandbox({
  uncapFps: true, fpsMode: "uncapped", targetFps: 0, menuFps: 0, bgFps: 2,
  pacingMethod: "hybrid", maxBlitGapMs: 3.2, depthBands: 8, bgGpuSaver: true, hidden: false, pointerLocked: false
});
await new Promise((r) => setImmediate(r));
let menuFired = 0;
wMenuSync.__shNextFrame(() => { menuFired++; });
assert.equal(wMenuSync.__shGetMcPosts(), 0, "Menu Display Hz sync must not spin MessageChannel");
assert.equal(wMenuSync.__shRafQueue.length, 1, "Menu Display Hz sync must delegate directly to rAF");
wMenuSync.__shRafQueue.shift()(1016);
assert.equal(menuFired, 1, "Menu rAF callback did not fire");

// Custom FPS Cap (240 FPS, hybrid) enters fast pacer in-game and schedules accurate deadline wait
const wCap240 = makeWorkerSandbox({
  uncapFps: true, fpsMode: "custom", targetFps: 240, menuFps: 60, bgFps: 2,
  pacingMethod: "hybrid", maxBlitGapMs: 3.2, depthBands: 8, bgGpuSaver: true, hidden: false, pointerLocked: true
});
await new Promise((r) => setImmediate(r));
let capFired = 0;
wCap240.__shNextFrame(() => { capFired++; });
assert.ok(wCap240.__shGetMcPosts() >= 1, "Custom 240 FPS cap must engage precision MessageChannel pacer");
while (wCap240.__shMcQueue.length) wCap240.__shMcQueue.shift()();
assert.equal(capFired, 1, "Custom 240 FPS cap callback did not fire");

// Hidden background eco saver (bgFps: 2) must not post to MessageChannel
const wHidden = makeWorkerSandbox({
  uncapFps: true, fpsMode: "uncapped", targetFps: 0, menuFps: 0, bgFps: 2,
  pacingMethod: "hybrid", maxBlitGapMs: 3.2, depthBands: 8, bgGpuSaver: true, hidden: true, pointerLocked: true
});
await new Promise((r) => setImmediate(r));
wHidden.__shNextFrame(() => {});
assert.equal(wHidden.__shGetMcPosts(), 0, "Hidden background tab must not spin MessageChannel");
assert.equal(wHidden.__shRafQueue.length, 1, "Hidden background tab must throttle via rAF");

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

// 15d. Verify native version bumped to 2.0.1 & SolasFpsLimiter API
assert.equal(sandbox.SH_VERSION, "2.0.1", "SH_VERSION must be 2.0.1");
const FL = sandbox.SolasFpsLimiter;
assert.ok(FL && typeof FL.setInGameCap === "function" && typeof FL.setMenuCap === "function" && typeof FL.setPacing === "function", "SolasFpsLimiter API missing");
const flBefore = mockWorkers[0].posted.length;
FL.setInGameCap(240);
assert.equal(sandbox.__shPerfState.fpsMode, "custom", "setInGameCap(240) must set fpsMode='custom'");
assert.equal(sandbox.__shPerfState.targetFps, 240, "setInGameCap(240) must set targetFps=240");
FL.setMenuCap(60);
assert.equal(sandbox.__shPerfState.menuFps, 60, "setMenuCap(60) failed");
FL.setBgCap(15);
assert.equal(sandbox.__shPerfState.bgFps, 15, "setBgCap(15) failed");
FL.setPacing("accumulator");
assert.equal(sandbox.__shPerfState.pacingMethod, "accumulator", "setPacing('accumulator') failed");
FL.setPresentCadence(2);
assert.equal(sandbox.__shPerfState.maxBlitGapMs, 2, "setPresentCadence(2) failed");
FL.setDepthBands(16);
assert.equal(sandbox.__shPerfState.depthBands, 16, "setDepthBands(16) failed");
const flMsgs = mockWorkers[0].posted.slice(flBefore);
assert.ok(flMsgs.some((m) => Array.isArray(m) && m[0] === "__shCfg" && m[1].targetFps === 240 && m[1].fpsMode === "custom"), "Worker did not receive custom FPS limiter __shCfg update");
// Restore defaults
FL.setInGameCap(0);
FL.setMenuCap(0);
FL.setBgCap(2);
FL.setPacing("hybrid");
FL.setPresentCadence(3.9);
FL.setDepthBands(8);
assert.equal(sandbox.__shPerfState.fpsMode, "uncapped", "setInGameCap(0) must restore fpsMode='uncapped'");
assert.equal(sandbox.__shPerfState.targetFps, 0, "setInGameCap(0) must restore targetFps=0");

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

// Mock WebGL2RenderingContext test for HyperCore v2 (8-band NVIDIA D3D11 clearing, Lazy GL state/null-loc drops, cached isContextLost, map shader detection)
const runGlOptTest = (rendererStr) => {
  const calls = { clears: [], depthRanges: [], invalidates: [], matrixCopies: 0, attribLookups: [], uni3fDriver: 0, ctxLostDriver: 0, useProgDriver: 0 };
  const fbo = {};
  class MockGL2 {}
  MockGL2.prototype.DRAW_FRAMEBUFFER_BINDING = 36006;
  MockGL2.prototype.RENDERER = 7937;
  MockGL2.prototype.UNMASKED_RENDERER_WEBGL = 37446;
  MockGL2.prototype.getExtension = (n) => (n === "WEBGL_debug_renderer_info" ? { UNMASKED_RENDERER_WEBGL: 37446 } : null);
  MockGL2.prototype.getParameter = (p) => (p === 36006 ? fbo : p === 37446 ? rendererStr : null);
  MockGL2.prototype.isContextLost = function () { calls.ctxLostDriver++; return false; };
  MockGL2.prototype.shaderSource = function () {};
  MockGL2.prototype.attachShader = function () {};
  MockGL2.prototype.linkProgram = function () {};
  MockGL2.prototype.useProgram = function () { calls.useProgDriver++; };
  MockGL2.prototype.getAttribLocation = function (p, name) { calls.attribLookups.push({ p, name }); return -1; };
  MockGL2.prototype.getUniformLocation = (p, name) => (name === "viewProjection" ? { prog: p, name } : null);
  MockGL2.prototype.uniform3f = function () { calls.uni3fDriver++; };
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
    __shCfg: { fastMap: true, fastClear: true, depthBands: 8, maxBlitGapMs: 3.2 },
    performance, setTimeout, clearTimeout,
    WeakMap, Map, Set, WeakSet, Symbol, Uint8Array, Uint32Array, Int32Array, Float32Array, Float64Array, ArrayBuffer, RegExp, Math, Object, String, Number, Error, Array
  };
  ctxSb.self = ctxSb;
  ctxSb.globalThis = ctxSb;
  vm.runInNewContext(`(${sandbox.__shInstallWorkerGlOptimizations.toString()})();`, ctxSb);
  const gl = new MockOC().getContext("webgl2");
  // Lazy GL null-location drop & cached isContextLost
  gl.uniform3f(null, 1, 2, 3);
  gl.isContextLost();
  gl.isContextLost();
  // Frame 1: skybox + blit populates covered FBO
  gl.clear(16640);
  gl.bindTexture(34067);
  gl.blitFramebuffer();
  // Frame 2: initializes 8-band depth clear (depthBand=7 -> 1 clear(256)), skips gun clear & invalidate
  gl.clear(16640);
  gl.bindTexture(34067);
  gl.clear(256);
  gl.invalidateFramebuffer(36008);
  gl.blitFramebuffer();
  // Frame 3: 8-band reuses band 6 -> 0 clear() calls to driver!
  gl.clear(16640);
  gl.bindTexture(34067);
  gl.clear(256);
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
  // Empty pass: useProgram with NO draw call must NOT invoke driver useProgram!
  const progEmpty = { id: "empty" };
  gl.useProgram(progEmpty);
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

const nvCalls = runGlOptTest("ANGLE (NVIDIA, NVIDIA GeForce RTX 3070 Direct3D11 vs_5_0 ps_5_0, D3D11)");
assert.deepEqual(nvCalls.clears, [16640, 256], `NVIDIA D3D11 8-band should skip Frame 3 clear entirely, got ${JSON.stringify(nvCalls.clears)}`);
assert.deepEqual(nvCalls.depthRanges.slice(0, 3), [[0.890625, 1], [0.875, 0.890625], [0, 1]], `NVIDIA D3D11 8-band depthRange split mismatch: ${JSON.stringify(nvCalls.depthRanges)}`);
assert.equal(nvCalls.invalidates.length, 0, "NVIDIA D3D11 should skip invalidateFramebuffer(36008)");
assert.equal(nvCalls.uni3fDriver, 0, "HyperCore Lazy GL must drop uniform3f(null, ...) before driver");
assert.equal(nvCalls.ctxLostDriver, 0, "HyperCore must serve isContextLost() from cached event state");
assert.equal(nvCalls.useProgDriver, 1, `HyperCore Lazy GL should flush useProgram only for drawn passes (expected 1, got ${nvCalls.useProgDriver})`);

const otherCalls = runGlOptTest("ANGLE (AMD, Radeon RX 6600, OpenGL)");
assert.deepEqual(otherCalls.clears, [16640, 16640, 256, 16640, 256], "Non-NVIDIA GPU clears must pass through untouched");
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
let valChanged = null;
sandbox.__onGmValChange = (k, oldV, newV) => { valChanged = { k, oldV, newV }; };
const gmAdv = GM.install(`// ==UserScript==
// @name Advanced GM Runtime Test
// @match *://*.shellshock.io/*
// ==/UserScript==
const lid = GM_addValueChangeListener("score", (k, o, n) => window.__onGmValChange(k, o, n));
GM_setValue("score", 99);
GM_removeValueChangeListener(lid);
GM_setValue("score", 100);
GM_addElement(document.body, "div", { id: "sh-gm-el-probe", textContent: "ready" });
`);
assert.equal(GM.isRunning(gmAdv.id), true, "Advanced GM test script failed to run");
assert.deepEqual(valChanged, { k: "score", oldV: undefined, newV: 99 }, "GM_addValueChangeListener / remove failed");
assert.ok(doc.getElementById("sh-gm-el-probe"), "GM_addElement failed to mount element");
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

// 17b. HyperCore v2 Menu & Pacing Mode checks (Display Hz menu sync + rAF pacing mode)
const wMenuDef = makeWorkerSandbox({
  uncapFps: true, fpsMode: "uncapped", targetFps: 0, menuFps: 0, bgFps: 2,
  pacingMethod: "hybrid", maxBlitGapMs: 3.2, depthBands: 8, bgGpuSaver: true, hidden: false, pointerLocked: false
});
await new Promise((r) => setImmediate(r));
wMenuDef.__shNextFrame(() => {});
assert.equal(wMenuDef.__shGetMcPosts(), 0, "Menu Display Hz sync must not spin MessageChannel");
assert.equal(wMenuDef.__shRafQueue.length, 1, "Menu Display Hz sync must pace smoothly via rAF");

const wRafPace = makeWorkerSandbox({
  uncapFps: true, fpsMode: "custom", targetFps: 120, menuFps: 0, bgFps: 2,
  pacingMethod: "raf", maxBlitGapMs: 3.2, depthBands: 8, bgGpuSaver: true, hidden: false, pointerLocked: true
});
await new Promise((r) => setImmediate(r));
wRafPace.__shNextFrame(() => {});
assert.equal(wRafPace.__shGetMcPosts(), 0, "rAF pacing mode must not spin MessageChannel");
assert.equal(wRafPace.__shRafQueue.length, 1, "rAF pacing mode must schedule via rAF");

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
assert.ok(mainRsText.includes('feature = "dev-client"') && mainRsText.includes("GetUserDefaultLocaleName"), "src/main.rs must gate dev-client feature and query Windows system locale");

if (IS_DEV) {
  console.log("[verify] 19. Testing Dev-Only Language Tab, Top 20 Languages, Auto-Detect, Persistence & Scoped RTL...");
  const I18N = sandbox.SolasI18n;
  assert.ok(I18N, "Dev build missing window.SolasI18n");

  const expectedCodes = ["en", "zh", "hi", "es", "fr", "ar", "bn", "pt", "ru", "ur", "id", "de", "ja", "sw", "mr", "te", "tr", "ta", "vi", "ko"];
  assert.deepEqual(Array.from(I18N.LANGUAGES.map((l) => l.code)), expectedCodes, "Top 20 language codes/order mismatch");

  // 19a. 100% key coverage & genuine non-English translations across all 20 languages
  const enKeys = Object.keys(I18N.DICT.en);
  assert.ok(enKeys.length >= 140, `Expected >=140 translation keys, got ${enKeys.length}`);
  const mustTranslateKeys = [
    "sec_world", "sec_language", "search_placeholder", "mod_enabled", "mod_disabled",
    "lang_hero_title", "lang_auto_title", "lang_reset_auto", "spl_launching", "prof_title"
  ];
  for (const lang of I18N.LANGUAGES) {
    const pack = I18N.DICT[lang.code];
    assert.ok(pack && typeof pack === "object", `Missing DICT pack for ${lang.code}`);
    let diffFromEn = 0;
    for (const k of enKeys) {
      assert.ok(typeof pack[k] === "string" && pack[k].trim().length > 0, `Missing/empty key '${k}' in language '${lang.code}'`);
      assert.ok(!emojiRe.test(pack[k]), `Emoji found in translation ${lang.code}.${k}`);
      assert.ok(!/better\s*hud|better\s*ui|virogear|lunar/i.test(pack[k]), `Disallowed brand found in ${lang.code}.${k}`);
      if (pack[k] !== I18N.DICT.en[k]) diffFromEn++;
    }
    if (lang.code !== "en") {
      assert.ok(diffFromEn >= Math.floor(enKeys.length * 0.8), `Language '${lang.code}' has too few translated strings (${diffFromEn}/${enKeys.length})`);
      for (const k of mustTranslateKeys) {
        assert.notEqual(pack[k], I18N.DICT.en[k], `Language '${lang.code}' left key '${k}' untranslated`);
      }
    }
  }

  // 19b. Regional locale auto-detection tests
  const localeCases = [
    ["zh-CN", "zh"], ["zh-TW", "zh"], ["zh-SG", "zh"], ["zh-Hant-HK", "zh"],
    ["pt-BR", "pt"], ["pt-PT", "pt"],
    ["es-MX", "es"], ["es-419", "es"], ["es-ES", "es"],
    ["ar-SA", "ar"], ["ar-EG", "ar"], ["ar-AE", "ar"],
    ["fr-CA", "fr"], ["fr-FR", "fr"],
    ["de-AT", "de"], ["de-CH", "de"],
    ["ur-PK", "ur"], ["ur-IN", "ur"],
    ["ms-MY", "id"], ["id-ID", "id"], ["in", "id"],
    ["hi-IN", "hi"], ["bn-BD", "bn"], ["ja-JP", "ja"], ["ko-KR", "ko"],
    ["sw-KE", "sw"], ["mr-IN", "mr"], ["te-IN", "te"], ["tr-TR", "tr"],
    ["ta-IN", "ta"], ["vi-VN", "vi"], ["ru-RU", "ru"], ["en-GB", "en"]
  ];
  for (const [tag, want] of localeCases) {
    assert.equal(I18N.resolveLocale(tag), want, `resolveLocale('${tag}') expected '${want}'`);
  }
  assert.equal(I18N.detectFromLocales(["nl-NL", "ja-JP", "en-US"]).code, "ja", "detectFromLocales preference fallback failed");
  assert.equal(I18N.detectFromLocales(["xx-ZZ", "is-IS"]).code, "en", "detectFromLocales unknown fallback must be 'en'");

  // 19c. Open Language tab, test UI switching, RTL scoping & zero mod-setting breakage
  R.setBind("custom-crosshair", "KeyH");
  R.setValue("custom-crosshair", "armGap", 9);
  doc.dispatchEvent(new sandbox.KeyboardEvent("keydown", { code: "ShiftRight" }));
  const langShell = doc.getElementById("sh-client-shell");
  const langTabBtn = langShell.querySelector('[data-section-tab="language"]');
  assert.ok(langTabBtn && typeof langTabBtn.onclick === "function", "Language sidebar tab missing in dev build");
  langTabBtn.onclick();
  assert.ok(doc.getElementById("solas-lang-hero"), "#solas-lang-hero missing in Language tab");
  assert.equal(langShell.querySelectorAll("[data-lang-code]").length, 20, "Language tab must render all 20 language buttons");
  assert.ok(!emojiRe.test(doc.getElementById("sh-client-root")._html), "Emoji found inside Language tab HTML");

  // Click Arabic -> scoped RTL on Studio only, never documentElement/body
  langShell.querySelector('[data-lang-code="ar"]').onclick();
  assert.equal(I18N.getLang(), "ar", "Clicking 'ar' did not switch language");
  assert.equal(I18N.isAuto(), false, "Manual click must set auto=false");
  assert.equal(langShell.getAttribute("dir"), "rtl", "#sh-client-shell must have dir='rtl' for Arabic");
  assert.equal(langShell.getAttribute("lang"), "ar", "#sh-client-shell must have lang='ar'");
  assert.equal(doc.documentElement.getAttribute("dir"), null, "document.documentElement dir must NOT be modified by RTL");
  assert.equal(doc.body.getAttribute("dir"), null, "document.body dir must NOT be modified by RTL");
  assert.equal(langShell.querySelector('[data-section-tab="language"]').textContent.includes(I18N.DICT.ar.sec_language) || langShell.querySelector('[data-section-tab="language"]')._html.includes(I18N.DICT.ar.sec_language), true, "Sidebar Language tab did not update to Arabic");

  // Click Urdu -> scoped RTL
  langShell.querySelector('[data-lang-code="ur"]').onclick();
  assert.equal(I18N.getLang(), "ur", "Clicking 'ur' did not switch language");
  assert.equal(langShell.getAttribute("dir"), "rtl", "#sh-client-shell must have dir='rtl' for Urdu");
  assert.equal(doc.documentElement.getAttribute("dir"), null, "document.documentElement dir must stay null for Urdu");

  // Click Japanese & verify persistence in localStorage
  langShell.querySelector('[data-lang-code="ja"]').onclick();
  assert.equal(I18N.getLang(), "ja", "Clicking 'ja' did not switch language");
  assert.equal(langShell.getAttribute("dir"), "ltr", "#sh-client-shell must return to dir='ltr' for Japanese");
  const savedLangPref = JSON.parse(lsMap.get(I18N.STORAGE_KEY));
  assert.deepEqual(savedLangPref, { auto: false, manualLang: "ja" }, "Manual language preference did not persist");

  // Mod config & keybinds remain invariant across language switches
  assert.equal(R.getMod("custom-crosshair").bind, "KeyH", "Language switch corrupted mod keybind");
  assert.equal(R.getValue("custom-crosshair", "armGap", -1), 9, "Language switch corrupted mod setting value");
  R.setBind("custom-crosshair", "");
  R.resetMod("custom-crosshair");

  // Reset to Auto-Detect restores auto=true & English (en-US)
  doc.getElementById("solas-lang-reset-auto").onclick();
  assert.equal(I18N.isAuto(), true, "Reset to Auto-Detect did not restore auto=true");
  assert.equal(I18N.getLang(), "en", "Auto-detect in en-US sandbox must resolve to 'en'");
  doc.dispatchEvent(new sandbox.KeyboardEvent("keydown", { code: "ShiftRight" }));

  // 19d. Fresh startup auto-detect & manual persistence tests in isolated sandboxes
  const runFreshI18nBoot = ({ nativeLocale, navLangs, presetStorage }) => {
    const subLs = new Map(presetStorage || []);
    const subDoc = {
      readyState: "complete",
      documentElement: new MockElement("html"),
      head: new MockElement("head"),
      body: new MockElement("body"),
      createElement: (t) => new MockElement(t),
      getElementById(id) { return this.documentElement.querySelector("#" + id); },
      querySelector(sel) { return this.documentElement.querySelector(sel); },
      querySelectorAll(sel) { return this.documentElement.querySelectorAll(sel); },
      addEventListener() {},
      removeEventListener() {},
      dispatchEvent() {}
    };
    subDoc.documentElement.appendChild(subDoc.head);
    subDoc.documentElement.appendChild(subDoc.body);
    const subSb = {
      console,
      __SH_NATIVE_CLIENT__: nativeLocale ? { systemLocale: nativeLocale, devBuild: true, edition: "dev" } : undefined,
      navigator: { language: (navLangs && navLangs[0]) || "en-US", languages: navLangs || ["en-US"] },
      localStorage: {
        getItem: (k) => (subLs.has(k) ? subLs.get(k) : null),
        setItem: (k, v) => subLs.set(k, String(v)),
        removeItem: (k) => subLs.delete(k)
      },
      document: subDoc,
      Event: class { constructor(t) { this.type = t; } },
      addEventListener() {},
      removeEventListener() {}
    };
    subSb.window = subSb;
    subSb.self = subSb;
    const modSrc = `const __SOLAS_DEV_BUILD__ = true;\n` + fs.readFileSync(path.join(DEV_JS, "00b-dev-language.js"), "utf8");
    vm.runInNewContext(modSrc, subSb, { filename: "00b-dev-language.js" });
    return subSb.SolasI18n;
  };

  const bootEs = runFreshI18nBoot({ nativeLocale: "es-MX", navLangs: ["en-US"] });
  assert.equal(bootEs.getLang(), "es", "Startup auto-detect must prioritize Windows native systemLocale (es-MX -> es)");
  const bootZh = runFreshI18nBoot({ nativeLocale: null, navLangs: ["zh-TW", "en-US"] });
  assert.equal(bootZh.getLang(), "zh", "Startup auto-detect must map navigator.languages zh-TW -> zh");
  const bootPersisted = runFreshI18nBoot({
    nativeLocale: "en-US",
    navLangs: ["en-US"],
    presetStorage: [[I18N.STORAGE_KEY, JSON.stringify({ auto: false, manualLang: "ko" })]]
  });
  assert.equal(bootPersisted.getLang(), "ko", "Persisted manual override ('ko') must win over auto-detect on reload");
  assert.equal(bootPersisted.isAuto(), false, "Persisted manual override must keep auto=false");
} else {
  assert.equal(doc.getElementById("sh-client-shell").querySelector('[data-section-tab="language"]'), null, "Normal build must NOT render Language sidebar tab");
}

console.log(`[verify] ALL CHECKS PASSED!${IS_DEV ? " (DEV BUILD)" : " (NORMAL BUILD)"}`);
process.exit(0);
