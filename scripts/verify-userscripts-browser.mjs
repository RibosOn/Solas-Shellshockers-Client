// Integration tests against the unmodified bundle, with a fresh browser context.
// Every HTTP(S) request is fulfilled from a fixture or aborted before the network.
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { chromium } from "playwright-core";

const root = path.resolve(import.meta.dirname, "..");
const browserPath = process.env.SOLAS_BROWSER || [
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/usr/bin/chromium", "/usr/bin/google-chrome"
].find(file => fs.existsSync(file));
if (!browserPath) throw new Error("Set SOLAS_BROWSER to a local Chromium, Chrome or Edge executable.");
const browser = await chromium.launch({ executablePath: browserPath, headless: true, chromiumSandbox: true });
const game = "https://shellshock.io/";
const cdn = "https://cdn.jsdelivr.net/";
const fixture = '<!doctype html><html><head><title>Local test</title></head><body><div id="fixture">Local test</div></body></html>';
const frame = "iframe[data-solas-overlay]";
const item = ".sh-us-item";
const store = "sh-userscripts-v2";
const assets = new Map(), requests = [], errors = [];
function script(name, meta, source = "document.body.textContent = 'OK';") {
  return ["// ==UserScript==", "// @name " + name, "// @namespace test", ...meta.map(line => "// @" + line),
    "// ==/UserScript==", source].join("\n");
}
try {
  const context = await browser.newContext({ serviceWorkers: "block", viewport: { width: 1366, height: 768 }, reducedMotion: "reduce" });
  await context.route("**/*", async route => {
    const req = route.request(), url = req.url();
    if (req.isNavigationRequest() && (url.startsWith(game) || url === "https://example.test/")) {
      const headers = url === game + "no-frames" ? { "Content-Security-Policy": "frame-src 'none'" } : {};
      return route.fulfill({ headers, contentType: "text/html", body: fixture });
    }
    if (!assets.has(url)) return route.abort();
    requests.push({ url, method: req.method(), headers: await req.allHeaders() });
    const body = await assets.get(url);
    await route.fulfill({ status: 200, headers: { "access-control-allow-origin": "*" }, contentType: "text/plain", body });
  });
  await context.addInitScript({ path: path.join(root, "solascore.user.js") });
  const page = await context.newPage();
  page.setDefaultTimeout(6500);
  page.on("pageerror", e => errors.push(e.message));
  const el = selector => page.locator(selector);
  const click = selector => el(selector).click();
  const guest = selector => page.frameLocator(frame).locator(selector);
  const card = name => el(item).filter({ has: page.getByText(name, { exact: true }) });
  const state = (name, status) => card(name).locator(`[data-state="${status}"]`).waitFor();
  const toggle = name => card(name).locator(".sh-slider").click();
  async function remove(name) {
    await card(name).locator('[title="Remove"]').click();
    await card(name).locator(".sh-us-remove").getByText("Remove", { exact: true }).click();
    await card(name).waitFor({ state: "detached" });
  }
  async function open() {
    await page.keyboard.press("ShiftRight");
    await click("[data-section-tab=userscripts]");
    await el("#sh-gm-code").waitFor();
  }
  async function review(source) {
    await el("#sh-gm-code").fill(source);
    await click("#sh-gm-scan");
    return el("#sh-gm-review").innerText();
  }
  async function install(source) {
    const notes = await review(source);
    assert.ok(await el("#sh-gm-enable").isVisible(), "Unexpected rejection: " + notes);
    await click("#sh-gm-enable");
  }
  async function loadSaved(rows, key = store) {
    await page.evaluate(([k, rows]) => {
      localStorage.clear();
      localStorage.setItem(k, JSON.stringify(rows));
    }, [key, rows]);
    await page.reload();
    await open();
  }
  await page.goto(game);
  await open();

  console.log("[browser] Example, disabled install, menu, reload, editing, cleanup");
  const example = "Solas session badge";
  await click("#sh-gm-sample");
  assert.match(await el("#sh-gm-review").innerText(), /Matches this page · document-end/);
  // DOM-triggered clicks must not authorize an install or a toggle.
  await el("#sh-gm-enable").evaluate(b => b.click());
  assert.equal(await el(item).count(), 0);
  await click("#sh-gm-install");
  await state(example, "Disabled");
  await card(example).locator('input[type="checkbox"]').evaluate(b => b.click());
  assert.equal(await el(frame).count(), 0);
  await toggle(example);
  await state(example, "Running");
  const badge = guest("#custom-session-badge");
  assert.match(await badge.innerText(), /Run 1$/);
  await card(example).getByText("Toggle badge").click();
  await badge.waitFor({ state: "hidden" });
  await page.reload();
  await open();
  await state(example, "Running");
  assert.match(await badge.innerText(), /Run 2$/);
  await card(example).locator('[title="Run again"]').click();
  await state(example, "Running");
  assert.match(await badge.innerText(), /Run 3$/);
  await click("#sh-gm-sample");
  assert.match(await el("#sh-gm-review").innerText(), /Already installed/);
  await card(example).locator('[title="Edit"]').click();
  const original = await el("#sh-gm-code").inputValue();
  assert.match(await review(original.replace("GM_setValue", "GM_cookie")), /Unsupported @grant GM_cookie/);
  await state(example, "Running");
  await review(original.replace("Overlay ready", "Edited"));
  await click("#sh-gm-enable");
  await state(example, "Running");
  assert.match(await badge.innerText(), /Edited .*Run 4$/);
  await toggle(example);
  await state(example, "Disabled");
  assert.equal(await el(frame).count(), 0);
  assert.equal(await card(example).getByText("Toggle badge").count(), 0);
  await remove(example);
  assert.equal(await page.evaluate(() => Object.keys(localStorage).some(k => k.startsWith("sh-gm-store:"))), false);

  console.log("[browser] Import with BOM and CRLF, grant boundaries, isolated DOM, drag and drop");
  const local = script("From file", ["match *://*.shellshock.io/*", "noframes", "grant none"], `
    let blocked = 0;
    for (const probe of [() => parent.document, () => top.localStorage, () => localStorage, () => document.cookie]) {
      try { probe(); } catch (_) { ++blocked; }
    }
    const clean = !document.getElementById("fixture") && !window.__SH_NATIVE_CLIENT__ &&
      !window.ShellHelperRegistry && !window.unsafeWindow && !window.GM && !window.GM_getValue;
    document.body.textContent = [window.origin, blocked, clean, GM_info.script.name].join(" ");
  `);
  await el("#sh-gm-file").setInputFiles({
    name: "example.user.js", mimeType: "application/javascript",
    buffer: Buffer.from("\uFEFF" + local.replaceAll("\n", "\r\n"))
  });
  await el("#sh-gm-enable").waitFor();
  assert.equal(await el("#sh-gm-source").innerText(), "example.user.js");
  await click("#sh-gm-enable");
  await state("From file", "Running");
  assert.equal(await guest("body").innerText(), "null 4 true From file");
  assert.equal(await el(frame).getAttribute("sandbox"), "allow-scripts");
  assert.equal(await page.evaluate(() => typeof window.ShellHelperGM), "undefined");
  assert.equal(await el("#fixture").innerText(), "Local test");
  await remove("From file");
  await el(".sh-us-editor").evaluate((card, code) => {
    const transfer = new DataTransfer();
    transfer.items.add(new File([code], "from-drop.user.js"));
    card.dispatchEvent(new DragEvent("drop", { dataTransfer: transfer, bubbles: true, cancelable: true }));
  }, script("Dropped", ["grant none"]));
  await el("#sh-gm-enable").waitFor();
  assert.equal(await el("#sh-gm-source").innerText(), "from-drop.user.js");
  await click("#sh-gm-enable");
  await state("Dropped", "Running");
  assert.equal(await guest("body").innerText(), "OK");
  await card("Dropped").getByText("Bind", { exact: true }).click();
  await page.keyboard.press("j");
  await page.keyboard.press("j");
  await state("Dropped", "Disabled");
  await el("#sh-gm-code").focus();
  await page.keyboard.press("j");
  await state("Dropped", "Disabled");
  await click("#sh-gm-clear");
  await page.keyboard.press("j");
  await state("Dropped", "Running");
  await remove("Dropped");

  console.log("[browser] Block unsupported permissions, malformed metadata and untrusted HTML");
  await el("#sh-gm-file").setInputFiles({
    name: "oversized.user.js", mimeType: "application/javascript", buffer: Buffer.alloc(512 * 1024 + 1)
  });
  assert.match(await el("#sh-gm-review").innerText(), /512 KiB/);
  for (const [metadata, message] of [
    [["grant unsafeWindow"], /Unsupported @grant/],
    [["grant GM.xmlHttpRequest"], /explicit @connect/],
    [["connect *"], /Wildcards are disabled/],
    [["require http://example.test/lib"], /public HTTPS/],
    [["resource css file:///test.css"], /public HTTPS/],
    [["run-at context-menu"], /Unsupported @run-at/],
    [["exclude /regex/"], /Invalid @exclude/]
  ]) {
    assert.match(await review(script("Check permission", metadata)), message);
    assert.equal(await el("#sh-gm-actions").isVisible(), false);
  }
  const unsafeTitle = "<img id=metadata-test>";
  assert.ok((await review(script(unsafeTitle, ["grant none"]))).includes(unsafeTitle));
  assert.equal(await el("#metadata-test").count(), 0);
  assert.equal(await el(item).count(), 0);

  console.log("[browser] Modern and classic GM helpers, menus, style filtering and teardown");
  await install(script("Helpers", [
    "grant GM.addElement", "grant GM_addStyle", "grant GM.getValues", "grant GM.setValues",
    "grant GM.deleteValues", "grant GM_listValues", "grant GM_addValueChangeListener",
    "grant GM_removeValueChangeListener", "grant GM.registerMenuCommand", "grant GM.unregisterMenuCommand"
  ], `
    if (window.GM_setValue || GM.xmlHttpRequest || GM.info !== GM_info) throw Error("Grant leak");
    let seen = 0;
    const listener = GM_addValueChangeListener("alpha", (key, old, value, remote) => {
      if (key === "alpha" && old === undefined && value === 7 && !remote) seen++;
    });
    await GM.setValues({alpha: 7, copy: {value: 1}});
    GM_removeValueChangeListener(listener);
    const {alpha, missing, copy} = await GM.getValues({alpha: 0, missing: false, copy: null});
    await GM.deleteValues(["alpha"]);
    const el = await GM.addElement("div", {id: "result", textContent: [seen, alpha, missing, copy.value, GM_listValues()].join("|")});
    const style = GM_addStyle("#fixture { color: rgb(10, 20, 30) !important; display: none; background-image: url(https://example.test/image); }");
    const button = await GM.registerMenuCommand("Undo style", () => {
      style.remove(); GM.unregisterMenuCommand(button); el.textContent = "Undone";
    });
  `));
  await state("Helpers", "Running");
  assert.equal(await guest("#result").innerText(), "1|7|false|1|copy");
  const computed = () => el("#fixture").evaluate(e => {
    const style = getComputedStyle(e);
    return [style.color, style.display, style.backgroundImage];
  });
  assert.deepEqual(await computed(), ["rgb(10, 20, 30)", "block", "none"]);
  await card("Helpers").getByText("Undo style").click();
  await el("[data-sh-userscript]").waitFor({ state: "detached" });
  await card("Helpers").getByText("Undo style").waitFor({ state: "detached" });
  assert.equal(await guest("#result").innerText(), "Undone");
  await card("Helpers").locator('[title="Run again"]').click();
  await state("Helpers", "Running");
  await remove("Helpers");
  assert.equal(await el("[data-sh-userscript]").count(), 0);

  console.log("[browser] Values are isolated even for scripts that use the same keys");
  for (const name of ["First", "Second"]) {
    await install(script(name, ["grant GM_getValue", "grant GM_setValue"],
      'if (GM_getValue("shared")) throw Error("Foreign value"); GM_setValue("shared", GM_info.script.name);'));
    await state(name, "Running");
  }
  assert.equal(await el(frame).count(), 2);
  await remove("First");
  await state("Second", "Running");
  assert.equal(await el(frame).count(), 1);
  await remove("Second");

  console.log("[browser] URL scope, history changes, top-level only, legacy copies stay disabled");
  await install(script("Scope", ["match https://shellshock.io/game/*", "exclude-match *://*/game/private*", "grant none"]));
  await state("Scope", "URL excluded");
  assert.equal(await el(frame).count(), 0);
  await page.evaluate(() => history.pushState(null, "", "/game/play?test=1"));
  await state("Scope", "Running");
  await page.evaluate(() => history.pushState(null, "", "/game/private"));
  await state("Scope", "URL excluded");
  assert.equal(await el(frame).count(), 0);
  await remove("Scope");
  const legacy = { id: "legacy", code: script("Old copy", ["grant none"]), enabled: true };
  await loadSaved([legacy, { ...legacy, id: "legacy2" }], "sh-userscripts-v1");
  await state("Old copy", "Disabled");
  assert.equal(await el(item).count(), 1);
  assert.equal(await el(frame).count(), 0);
  assert.ok(await card("Old copy").locator("input").isDisabled());
  await card("Old copy").getByText("Review copy").click();
  await click("#sh-gm-enable");
  await state("Old copy", "Running");
  await remove("Old copy");
  await page.reload();
  await open();
  assert.equal(await el(item).count(), 0);
  await page.goto(game);

  console.log("[browser] All four run phases, early DOM events, failures and site exclusions");
  const phases = ["document-start", "document-body", "document-end", "document-idle"];
  await loadSaved(phases.map(phase => ({ id: phase, enabled: true, code: script(phase, ["run-at " + phase, "grant none"], `
    const ready = () => { document.body.textContent = GM_info.script["run-at"]; };
    if (["document-start", "document-body"].includes(GM_info.script.name)) {
      document.addEventListener("DOMContentLoaded", ready, { once: true });
    } else ready();
  `) })));
  for (const phase of phases) {
    await state(phase, "Running");
    await page.frameLocator(`iframe[data-solas-overlay="${phase}"]`).getByText(phase).waitFor();
  }
  assert.equal(await el(frame).count(), 4);
  const sub = page.waitForEvent("framenavigated", f => f.url() === game + "embedded");
  await page.evaluate(url => {
    const iframe = document.createElement("iframe");
    iframe.src = url;
    document.body.appendChild(iframe);
  }, game + "embedded");
  const child = await sub;
  await child.waitForLoadState();
  assert.equal(await child.evaluate(() => !!window.ShellHelperRegistry), false);
  for (const url of [game + "__/auth/handler", game + "?access_token=fixture", "https://example.test/"]) {
    await page.goto(url);
    assert.equal(await el(frame).count(), 0);
    if (url.includes("example.test")) assert.equal(await page.evaluate(() => !!window.ShellHelperRegistry), false);
  }
  await page.goto(game);
  await loadSaved([]);
  for (const [code, reason] of [["throw Error('fixture failure')", /fixture failure/], ["const = ;", /Unexpected|SyntaxError/]]) {
    await install(script("Failure", ["grant none"], code));
    await state("Failure", "Error");
    assert.match(await card("Failure").locator(".sh-us-error").innerText(), reason);
    assert.equal(await el(frame).count(), 0);
    await remove("Failure");
  }

  console.log("[browser] CORS fixture dependencies, integrity, resources, scoped GET and cancellation");
  const one = "const dependency = 3;";
  const pin = createHash("sha256").update(one).digest("hex");
  assets.set(cdn + "one", one);
  assets.set(cdn + "two", "const value = dependency * 2;");
  assets.set(cdn + "text", "Fixture");
  assets.set(cdn + "json", '{"count":7}');
  await context.addCookies([{ url: cdn, name: "test", value: "fixture", sameSite: "None", secure: true }]);
  await install(script("Assets", [
    "require " + cdn + "one#sha256=" + pin, "require " + cdn + "two", "resource label " + cdn + "text",
    "grant GM_getResourceText", "grant GM.getResourceUrl", "grant GM.xmlHttpRequest", "grant GM_xmlhttpRequest",
    "connect cdn.jsdelivr.net"
  ], `
    const result = await GM.xmlHttpRequest({url: "${cdn}json", responseType: "json"});
    const legacy = await new Promise((resolve, reject) => GM_xmlhttpRequest({
      url: "${cdn}text", onload: r => resolve(r.responseText), onerror: reject
    }));
    let denied = 0;
    for (const opts of [{url:"${cdn}json", method:"POST"}, {url:"https://unpkg.com/other"}, {url:"${cdn}json", headers:{x:"1"}}]) {
      try { await GM.xmlHttpRequest(opts); } catch (_) { ++denied; }
    }
    const data = await GM.getResourceUrl("label");
    document.body.textContent = [value, GM_getResourceText("label"), data.startsWith("data:text/plain;base64,"),
      result.response.count, legacy, denied].join(" ");
  `));
  await state("Assets", "Running");
  assert.equal(await guest("body").innerText(), "6 Fixture true 7 Fixture 3");
  assert.deepEqual(requests.map(r => r.url.slice(cdn.length)), ["one", "two", "text", "json", "text"]);
  for (const { method, headers } of requests) {
    assert.equal(method, "GET");
    assert.ok(!headers.cookie && !headers.referer && !headers.authorization);
  }
  await remove("Assets");
  assets.set(cdn + "one", one + " ");
  await install(script("Digest", ["require " + cdn + "one#sha256=" + pin]));
  await state("Digest", "Error");
  assert.match(await card("Digest").locator(".sh-us-error").innerText(), /SHA-256 mismatch/);
  await remove("Digest");
  assets.set(cdn + "oversize", "x".repeat(512 * 1024 + 1));
  await install(script("Large dependency", ["require " + cdn + "oversize"]));
  await state("Large dependency", "Error");
  assert.match(await card("Large dependency").locator(".sh-us-error").innerText(), /512 KiB/);
  await remove("Large dependency");
  const slow = Promise.withResolvers();
  assets.set(cdn + "slow", slow.promise);
  const requested = page.waitForRequest(cdn + "slow");
  await install(script("Delayed", ["require " + cdn + "slow"]));
  await requested;
  await state("Delayed", "Loading");
  await toggle("Delayed");
  slow.resolve("const late = true;");
  await state("Delayed", "Disabled");
  await remove("Delayed");
  assert.equal(await el(frame).count(), 0);
  assert.deepEqual(await page.evaluate(() => window.__shErrLog), []);

  console.log("[browser] A page that blocks frames must not fall back to host execution");
  await page.goto(game + "no-frames");
  await open();
  await install(script("Blocked frame", ["grant none"], "window.scriptExecuted = true;"));
  await card("Blocked frame").locator('[data-state="Error"]').waitFor({ timeout: 20000 });
  assert.match(await card("Blocked frame").locator(".sh-us-error").innerText(), /blocked the isolated overlay/);
  assert.equal(await page.evaluate(() => window.scriptExecuted), undefined);
  assert.equal(await el(frame).count(), 0);

  assert.deepEqual(errors, [], "Unexpected page errors");
  console.log("[browser] All userscript checks passed on " + browser.version());
} finally {
  await browser.close();
}
