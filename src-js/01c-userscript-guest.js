// This function is serialized as the trusted bootstrap of a sandboxed, opaque
// document. No userscript source ever runs in Solas' own JavaScript realm.
function solasOverlayGuest() {
  "use strict";
  const nonce = document.currentScript.nonce;
  const channel = new MessageChannel();
  const port = channel.port1;
  const send = port.postMessage.bind(port);
  const commands = new Map(), listeners = new Map(), requests = new Map();
  let seq = 1;
  let domReady = false, loaded = false;
  document.addEventListener("DOMContentLoaded", () => { domReady = true; }, { once: true });
  window.addEventListener("load", () => { loaded = true; }, { once: true });

  const fail = reason => send({ type: "error", message: String(reason?.message || reason || "Script failed").slice(0, 320) });
  window.addEventListener("error", e => { e.preventDefault(); fail(e.error || e.message); });
  window.addEventListener("unhandledrejection", e => { e.preventDefault(); fail(e.reason); });
  port.onmessage = event => {
    const payload = event.data;
    if (payload.type !== "init") return;

    const { info, resources, source, grants } = payload;
    const store = Object.assign(Object.create(null), payload.values);
    const clone = x => x === undefined ? undefined : JSON.parse(JSON.stringify(x));
    const get = (key, fallback) => Object.hasOwn(store, key) ? clone(store[key]) : fallback;
    function put(key, value, remove = false) {
      key = String(key);
      const oldValue = get(key);
      if (remove) delete store[key];
      else {
        if (value === undefined) throw new TypeError("GM values must be JSON data.");
        store[key] = clone(value);
      }
      const json = JSON.stringify(store);
      if (json.length > 131072 || new TextEncoder().encode(json).length > 131072) {
        if (oldValue === undefined) delete store[key];
        else store[key] = oldValue;
        throw new Error("Script storage exceeds 128 KiB.");
      }
      send({ type: "store", json, remove });
      for (const listener of listeners.values()) {
        if (listener.key === key && oldValue !== value) listener.fn(key, oldValue, get(key), false);
      }
    }

    function addStyle(css) {
      const el = document.createElement("style");
      el.textContent = String(css);
      document.head.appendChild(el);
      const id = seq++;
      let last;
      const sync = () => {
        const current = el.isConnected && !el.disabled ? el.textContent : "";
        if (last !== current) send({ type: "style", id, css: current });
        last = current;
      };
      sync();
      const observer = new MutationObserver(sync);
      observer.observe(el, { childList: true, characterData: true, subtree: true });
      observer.observe(document.head, { childList: true });
      return el;
    }
    function addElement(parent, tag, attrs) {
      if (typeof parent === "string") {
        attrs = tag;
        tag = parent;
        parent = tag.toLowerCase() === "style" ? document.head : document.body;
      }
      if (!/^(?:div|span|p|b|strong|i|em|small|section|aside|header|footer|h[1-6]|ul|li|ol|br|pre|code|canvas|img|style)$/i.test(tag)) {
        throw new Error("GM_addElement only supports presentation elements in the overlay.");
      }
      const el = document.createElement(tag);
      for (const [key, value] of Object.entries(attrs || {})) {
        if (key === "textContent") el.textContent = String(value);
        else if (/^(?:id|class|style|title|alt|width|height|role|data-[\w-]+|aria-[\w-]+)$/i.test(key)
          || (key === "src" && /^data:image\/(?:png|jpeg|gif|webp);base64,/i.test(value))) el.setAttribute(key, String(value));
        else throw new Error("Unsupported GM_addElement attribute: " + key);
      }
      (parent || document.body).appendChild(el);
      return el;
    }

    function request(details, modern) {
      const id = seq++;
      const d = details || {};
      let resolve, reject;
      const result = modern ? new Promise((ok, err) => { resolve = ok; reject = err; }) : {};
      requests.set(id, { d, resolve, reject });
      result.abort = () => send({ type: "abort", id });
      if (d.data != null || d.headers || d.user || d.password || d.cookie || d.anonymous === false) {
        requests.delete(id);
        throw new Error("Only anonymous GET without custom headers is supported.");
      }
      send({ type: "get", id, url: String(d.url || ""), method: String(d.method || "GET").toUpperCase(),
        responseType: d.responseType || "text", timeout: Number(d.timeout || 0) });
      return result;
    }

    const api = {
      getValue: get,
      setValue: (key, value) => put(key, value),
      deleteValue: key => put(key, undefined, true),
      listValues: () => Object.keys(store),
      getValues(keys) {
        if (keys == null) return clone(store);
        const pairs = Array.isArray(keys) ? keys.map(k => [k, undefined]) : Object.entries(keys);
        return Object.fromEntries(pairs.map(([k, fallback]) => [k, get(k, fallback)]));
      },
      setValues: values => { for (const [k, v] of Object.entries(values)) put(k, v); },
      deleteValues: keys => { for (const k of keys) put(k, undefined, true); },
      addValueChangeListener(key, fn) {
        const id = seq++;
        listeners.set(id, { key: String(key), fn });
        return id;
      },
      removeValueChangeListener: id => listeners.delete(Number(id)),
      addStyle, addElement,
      getResourceText: name => Object.hasOwn(resources, name) ? resources[name].text : undefined,
      getResourceURL: name => Object.hasOwn(resources, name) ? resources[name].url : undefined,
      registerMenuCommand(caption, fn) {
        if (typeof fn !== "function") throw new TypeError("Menu commands need a callback.");
        const id = seq++;
        commands.set(id, fn);
        send({ type: "menu", id, caption: String(caption) });
        return id;
      },
      unregisterMenuCommand(id) {
        commands.delete(Number(id));
        send({ type: "unmenu", id: Number(id) });
      },
      notification(value, title) {
        const msg = typeof value === "string" ? [title, value] : [value?.title, value?.text];
        send({ type: "toast", text: msg.filter(Boolean).join(" · ") });
      },
      log: (...args) => console.log("[" + info.script.name + "]", ...args),
      xmlhttpRequest: d => request(d, false)
    };

    const modern = { info };
    Object.defineProperty(window, "GM_info", { value: info });
    for (const grant of grants) {
      const key = grant.slice(3);
      const fn = api[key === "getResourceUrl" ? "getResourceURL" : key];
      if (grant.startsWith("GM_")) Object.defineProperty(window, grant, { value: fn });
      else if (key === "xmlHttpRequest" || key === "xmlhttpRequest") modern[key] = d => request(d, true);
      else modern[key] = async (...args) => fn(...args);
    }
    if (!info.script.grant.includes("none")) Object.defineProperty(window, "GM", { value: Object.freeze(modern) });

    port.onmessage = ({ data }) => {
      if (data.type === "command") {
        const fn = commands.get(data.id);
        if (fn) Promise.resolve().then(() => fn()).catch(fail);
      } else if (data.type === "response") {
        const pending = requests.get(data.id);
        if (!pending) return;
        requests.delete(data.id);
        const { d, resolve, reject } = pending;
        if (data.error) {
          const err = new Error(data.error);
          if (reject) reject(err);
          const handler = d[data.event] || d.onerror;
          if (handler) handler(err);
          else if (!reject) fail(err);
        } else {
          if (resolve) resolve(data.result);
          if (d.onload) d.onload(data.result);
        }
      }
    };

    // Never concatenate user text into the host document or into srcdoc markup.
    // The nonce is valid only in this opaque, network-restricted frame.
    const script = document.createElement("script");
    script.nonce = nonce;
    script.textContent = "(async function () {\n" + source + "\n}).call(window)";
    const report = result => {
      Promise.resolve(result).then(() => send({ type: "running" }), fail);
    };
    Object.defineProperty(window, "__solasReport", { value: report, configurable: true });
    script.textContent = "window.__solasReport(" + script.textContent + ");";
    document.head.appendChild(script);
    script.remove();
    delete window.__solasReport;
    // Frame creation can finish after early scripts' DOM-ready events.
    if (["document-start", "document-body"].includes(info.script["run-at"])) {
      if (domReady) document.dispatchEvent(new Event("DOMContentLoaded", { bubbles: true }));
      if (loaded) window.dispatchEvent(new Event("load"));
    }
  };
  window.parent.postMessage("solas:overlay-ready", "*", [channel.port2]);
}
