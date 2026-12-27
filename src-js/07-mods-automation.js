// 07-mods-automation.js — Automation (100% Fair-Play Quality-of-Life Automation)

(function () {
  const R = window.ShellHelperRegistry;

  // ---------------------------------------------------------------------------
  // 1. Auto-Pick Best Server (lowest ping region)
  // ---------------------------------------------------------------------------
  let bestPicked = false;
  function tryPickBestServer() {
    const mod = R.getMod("auto-best-server");
    if (!mod || !mod.enabled || bestPicked) return;
    try {
      const sel = document.querySelector("#regionSelect, select.region_select, .server-select select");
      if (!sel || !sel.options || sel.options.length < 2) return;
      let bestIdx = -1, bestPing = Infinity;
      for (let i = 0; i < sel.options.length; i++) {
        const m = /(\d+)\s*ms/i.exec(sel.options[i].textContent || "");
        if (m) {
          const p = parseInt(m[1], 10);
          if (p > 0 && p < bestPing) { bestPing = p; bestIdx = i; }
        }
      }
      if (bestIdx >= 0 && sel.selectedIndex !== bestIdx) {
        sel.selectedIndex = bestIdx;
        sel.dispatchEvent(new Event("change", { bubbles: true }));
        bestPicked = true;
      }
    } catch (_) {}
  }
  window.__shPoll(tryPickBestServer, 2000);

  R.registerMod({
    id: "auto-best-server",
    section: "automation",
    name: "Auto-Pick Best Server",
    description: "Automatically selects the lowest-ping region in the menu.",
    defaultEnabled: true,
    defaultBind: "",
    onEnable() { bestPicked = false; tryPickBestServer(); }
  });

  // ---------------------------------------------------------------------------
  // 2. Auto-Record Match Stats on Match Join
  // ---------------------------------------------------------------------------
  let wasInGame = false;
  window.__shPoll(() => {
    const mod = R.getMod("auto-record-stats");
    if (!mod || !mod.enabled) return;
    const inGame = !!(window.extern && window.extern.inGame);
    if (inGame && !wasInGame && window.__shLanradStats) {
      if (mod.values.resetOnNewMatch) window.__shLanradStats.newMatch();
      if (!window.__shLanradStats.isRecording()) window.__shLanradStats.setRecording(true);
    }
    wasInGame = inGame;
  }, 1200, { inMatch: true });

  R.registerMod({
    id: "auto-record-stats",
    section: "automation",
    name: "Auto-Record Match Stats",
    description: "Automatically enables Lanrad Stats Recording when joining a match.",
    defaultEnabled: false,
    defaultBind: "",
    settings: [
      { key: "resetOnNewMatch", label: "Reset Stats On New Match", type: "bool", def: true }
    ]
  });

  // ---------------------------------------------------------------------------
  // 3. Chat ?STATS & ?SAVE Responder (supports current #chatIn/#chatOut + legacy)
  // ---------------------------------------------------------------------------
  let chatObserver = null;
  let observedChatEl = null;
  let lastHandledText = "";

  function sendChat(text) {
    try {
      if (window.extern && typeof window.extern.startChat === "function") {
        const curIn = document.getElementById("chatIn");
        if (curIn && document.activeElement !== curIn) {
          try { window.extern.startChat(); } catch (_) {}
        }
      }
      const chatInput = document.querySelector("#chatIn, #chatInput");
      if (!chatInput) return;
      if (typeof chatInput.focus === "function") chatInput.focus();
      chatInput.value = text;
      chatInput.dispatchEvent(new Event("input", { bubbles: true }));
      chatInput.dispatchEvent(new KeyboardEvent("keydown", { key: "Enter", code: "Enter", keyCode: 13, which: 13, bubbles: true }));
      chatInput.dispatchEvent(new KeyboardEvent("keyup", { key: "Enter", code: "Enter", keyCode: 13, which: 13, bubbles: true }));
    } catch (_) {}
  }

  function handleChatMutation() {
    const mod = R.getMod("chat-commands");
    if (!mod || !mod.enabled) return;
    const chatBox = document.querySelector("#chatOut, #chatList");
    if (!chatBox) return;
    const items = chatBox.querySelectorAll ? chatBox.querySelectorAll(".chat-item") : [];
    const lastMsg = (items && items.length ? items[items.length - 1] : null) || chatBox.lastElementChild;
    const text = lastMsg && (lastMsg.innerText || lastMsg.textContent) ? String(lastMsg.innerText || lastMsg.textContent).trim() : "";
    if (!text || text === lastHandledText || /KDR\s+\d/.test(text)) return;
    lastHandledText = text;
    const ls = window.__shLanradStats;
    if (ls) ls.logFeed(`CHAT: ${text}`);
    const upper = text.toUpperCase();
    if (upper.endsWith("?STATS") && ls) {
      const rawName = text.split(":")[0].replace(/^\[[^\]]+\]\s*/, "").trim();
      if (!rawName) return;
      ls.ensurePlayer(rawName);
      const s = ls.getStats()[rawName];
      const kdr = s.deaths === 0 ? s.kills : (s.kills / s.deaths).toFixed(2);
      sendChat(`${rawName}: ${s.kills}K / ${s.deaths}D / KDR ${kdr}`);
    } else if (upper.endsWith("?SAVE") && ls) {
      ls.shareLogToDiscord();
    }
  }

  function attachChatObserver() {
    const mod = R.getMod("chat-commands");
    if (!mod || !mod.enabled) return;
    const chatBox = document.querySelector("#chatOut, #chatList");
    if (!chatBox || chatBox === observedChatEl) return;
    if (chatObserver) chatObserver.disconnect();
    observedChatEl = chatBox;
    chatObserver = new MutationObserver(handleChatMutation);
    chatObserver.observe(chatBox, { childList: true, subtree: true });
  }
  window.__shPoll(attachChatObserver, 2000, { inMatch: true });

  R.registerMod({
    id: "chat-commands",
    section: "automation",
    name: "Chat ?STATS & ?SAVE Commands",
    description: "Auto-replies with player K/D/KDR on ?STATS and exports log on ?SAVE.",
    defaultEnabled: false,
    defaultBind: "",
    onEnable: attachChatObserver,
    onDisable() {
      if (chatObserver) chatObserver.disconnect();
      chatObserver = null;
      observedChatEl = null;
    }
  });

  // ---------------------------------------------------------------------------
  // 4. Quick Private Map Creator (auto-opens Create Private Game dialog if needed)
  // ---------------------------------------------------------------------------
  function ensurePrivatePopupOpen(thenFn) {
    if (typeof window.__shCloseGui === "function" && window.__shIsGuiOpen && window.__shIsGuiOpen()) {
      window.__shCloseGui();
    }
    let mapBtn = document.querySelector("#mapRight");
    let mapNameEl = document.querySelector("#mapText");
    if (mapBtn && mapNameEl) {
      thenFn(mapBtn, mapNameEl);
      return;
    }
    try {
      const play = window.vueApp && window.vueApp.$refs && window.vueApp.$refs.homeScreen && window.vueApp.$refs.homeScreen.$refs && window.vueApp.$refs.homeScreen.$refs.playPanel;
      if (play && typeof play.showCreatePrivateGamePopup === "function") {
        play.showCreatePrivateGamePopup();
      } else {
        const openBtn = document.querySelector("#btn_create_game, .btn-create-game, button[onclick*='Create']");
        if (openBtn && typeof openBtn.click === "function") openBtn.click();
      }
    } catch (_) {}
    setTimeout(() => {
      const popup = document.getElementById("joinPrivateGamePopup") || document.getElementById("createPrivateGamePopup");
      if (popup && popup.style) popup.style.display = "";
      mapBtn = document.querySelector("#mapRight");
      mapNameEl = document.querySelector("#mapText");
      if (!mapBtn || !mapNameEl) {
        if (window.__shToast) window.__shToast("Open the Private Game menu on the home screen first.", { type: "warn" });
        return;
      }
      thenFn(mapBtn, mapNameEl);
    }, 140);
  }

  function createMapByName(name, selectTeams) {
    if (!name || !name.trim()) {
      if (window.__shToast) window.__shToast("Enter a map name first.", { type: "warn" });
      return;
    }
    ensurePrivatePopupOpen((mapBtn, mapNameEl) => {
      const target = name.trim().toLowerCase();
      let tries = 0;
      const loop = setInterval(() => {
        tries++;
        const cur = String(mapNameEl.innerText || mapNameEl.textContent || "").trim().toLowerCase();
        if (cur === target || tries > 200) {
          clearInterval(loop);
          if (selectTeams) {
            const teamItem = Array.from(document.querySelectorAll("#createPrivateGame ul li, .game-type-select li, .mode-select option"))
              .find((el) => /teams/i.test(el.innerText || el.textContent || ""));
            if (teamItem && typeof teamItem.click === "function") teamItem.click();
          }
          setTimeout(() => {
            const goBtn = document.querySelector("#createPrivateGame button.btn_big, #createPrivateGame > div > div > div > button");
            if (goBtn && typeof goBtn.click === "function") goBtn.click();
          }, 220);
        } else {
          mapBtn.click();
        }
      }, 45);
    });
  }

  R.registerMod({
    id: "quick-map-creator",
    section: "automation",
    name: "Quick Private Map Creator",
    description: "Opens Private Game, cycles to your chosen map & creates the match in 1 click.",
    kind: "action",
    defaultBind: "",
    settings: [{ key: "mapName", label: "Map Name", type: "text", def: "Castle" }],
    onEnable(vals) { createMapByName((vals && vals.mapName) || "Castle", false); }
  });

  // ---------------------------------------------------------------------------
  // 5. 1-Click Castle Teams Lobby
  // ---------------------------------------------------------------------------
  R.registerMod({
    id: "quick-castle-teams",
    section: "automation",
    name: "Quick Castle Teams Lobby",
    description: "Instant 1-click Castle + Teams private lobby launcher.",
    kind: "action",
    defaultBind: "",
    onEnable() { createMapByName("Castle", true); }
  });

  // ---------------------------------------------------------------------------
  // 6. Auto-Fullscreen on Match Join
  // ---------------------------------------------------------------------------
  document.addEventListener("pointerlockchange", () => {
    const mod = R.getMod("auto-fullscreen");
    if (!mod || !mod.enabled || !document.pointerLockElement) return;
    if (!document.fullscreenElement && document.documentElement && document.documentElement.requestFullscreen) {
      document.documentElement.requestFullscreen().catch(() => {});
    }
  });

  R.registerMod({
    id: "auto-fullscreen",
    section: "automation",
    name: "Auto-Fullscreen in Match",
    description: "Automatically enters fullscreen when joining pointer-locked gameplay.",
    defaultEnabled: false,
    defaultBind: ""
  });

  // ---------------------------------------------------------------------------
  // 7. Browser Auto-Launcher (Detects Shell Shockers in Browser -> Launch App)
  // ---------------------------------------------------------------------------
  const BH_ID = "browser-app-launcher";
  const BH_DISMISS_KEY = "solas-browser-handoff-dismissed";
  let bhAutoTimer = null;

  function buildProtocolUrl(targetHref) {
    const raw = String(targetHref || (typeof location !== "undefined" ? location.href : "") || "").trim();
    if (/^https:\/\//i.test(raw)) {
      return `solasclient://open?url=${encodeURIComponent(raw)}`;
    }
    return "solasclient://open";
  }

  function triggerProtocolLaunch(targetHref) {
    const protoUrl = buildProtocolUrl(targetHref);
    try {
      if (document && document.body) {
        const a = document.createElement("a");
        a.href = protoUrl;
        a.style.display = "none";
        document.body.appendChild(a);
        a.click();
        setTimeout(() => { try { a.remove(); } catch (_) {} }, 500);
        return protoUrl;
      }
      if (typeof location !== "undefined") location.href = protoUrl;
    } catch (_) {}
    return protoUrl;
  }

  function syncNativeBrowserDetector(enabled, vals) {
    const native = window.__SH_NATIVE_CLIENT__;
    const autoLaunch = !!(vals && vals.autoLaunch);
    const startup = !!(enabled && vals && vals.startOnLogin);
    if (native) {
      native.browserDetectorEnabled = !!enabled;
      native.browserDetectorAutoLaunch = autoLaunch;
      native.browserDetectorStartup = startup;
    }
    if (native && solasHost.ipc && typeof solasHost.ipc.postMessage === "function") {
      try {
        solasHost.ipc.postMessage(JSON.stringify({
          cmd: "set_browser_detector",
          enabled: !!enabled,
          autoLaunch,
          startup
        }));
      } catch (_) {}
    }
  }

  function removeBrowserHandoffBanner() {
    if (bhAutoTimer) {
      clearTimeout(bhAutoTimer);
      bhAutoTimer = null;
    }
    const el = document.getElementById("solas-browser-handoff");
    if (el) el.remove();
    const css = document.getElementById("solas-browser-handoff-css");
    if (css) css.remove();
  }

  function mountBrowserHandoffBanner(vals) {
    if (window.__SH_NATIVE_CLIENT__) return;
    if (vals && vals.showBrowserBanner === false) {
      removeBrowserHandoffBanner();
      return;
    }
    try {
      if (typeof sessionStorage !== "undefined" && sessionStorage.getItem(BH_DISMISS_KEY) === "1") {
        return;
      }
    } catch (_) {}

    const attach = () => {
      const mod = R.getMod(BH_ID);
      if (!mod || !mod.enabled || window.__SH_NATIVE_CLIENT__) return;
      if (!document.body) {
        setTimeout(attach, 250);
        return;
      }
      if (!document.getElementById("solas-browser-handoff-css")) {
        const st = document.createElement("style");
        st.id = "solas-browser-handoff-css";
        st.textContent = `
          #solas-browser-handoff {
            position: fixed;
            top: 16px;
            right: 16px;
            z-index: 2147483000;
            width: min(350px, calc(100vw - 32px));
            padding: 13px 14px;
            border-radius: 12px;
            background: rgba(10, 14, 22, 0.94);
            border: 1px solid rgba(56, 189, 248, 0.42);
            box-shadow: 0 18px 48px rgba(0, 0, 0, 0.65), 0 0 0 1px rgba(255, 255, 255, 0.05) inset;
            backdrop-filter: blur(16px);
            color: #f1f5f9;
            font-family: "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif !important;
            font-size: 12px !important;
            line-height: 1.4 !important;
            text-shadow: none !important;
            box-sizing: border-box;
          }
          #solas-browser-handoff :where(span, b, strong, button) {
            font-size: inherit !important;
            line-height: inherit !important;
            text-shadow: none !important;
          }
          #solas-browser-handoff .sbh-head {
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 8px;
            margin-bottom: 6px;
          }
          #solas-browser-handoff .sbh-title {
            font-weight: 700;
            letter-spacing: 0.04em;
            color: #f8fafc;
          }
          #solas-browser-handoff .sbh-badge {
            font-size: 10.5px !important;
            padding: 2px 7px;
            border-radius: 999px;
            background: rgba(56, 189, 248, 0.16);
            border: 1px solid rgba(56, 189, 248, 0.36);
            color: #7dd3fc;
            font-weight: 600;
          }
          #solas-browser-handoff .sbh-desc {
            color: #cbd5e1;
            margin-bottom: 10px;
          }
          #solas-browser-handoff .sbh-actions {
            display: flex;
            flex-wrap: wrap;
            gap: 6px;
          }
          #solas-browser-handoff button {
            padding: 6px 10px;
            border-radius: 7px;
            border: 1px solid rgba(148, 163, 184, 0.24);
            background: rgba(255, 255, 255, 0.06);
            color: #f1f5f9;
            font-weight: 600;
            cursor: pointer;
          }
          #solas-browser-handoff button:focus-visible {
            outline: 2px solid #38bdf8;
            outline-offset: 2px;
          }
          #solas-browser-handoff button.sbh-primary {
            background: #38bdf8;
            border-color: #38bdf8;
            color: #04131c;
            flex: 1;
          }
          @media (prefers-reduced-motion: reduce) {
            #solas-browser-handoff { transition: none; }
          }
        `;
        (document.head || document.documentElement).appendChild(st);
      }

      let box = document.getElementById("solas-browser-handoff");
      if (!box) {
        box = document.createElement("div");
        box.id = "solas-browser-handoff";
        box.setAttribute("role", "status");
        box.setAttribute("aria-live", "polite");
        document.body.appendChild(box);
      }

      const autoLaunch = !!(vals && vals.autoLaunch);
      box.innerHTML = `
        <div class="sbh-head">
          <span class="sbh-title">SOLAS CLIENT</span>
          <span class="sbh-badge">Browser Detected</span>
        </div>
        <div class="sbh-desc" id="solas-bh-msg">${autoLaunch ? "Opening this Shell Shockers match in the Solas desktop app..." : "Shell Shockers is open in your browser. Launch the Solas Client app instead?"}</div>
        <div class="sbh-actions">
          <button type="button" class="sbh-primary" id="solas-bh-launch">Launch Solas App</button>
          <button type="button" id="solas-bh-dismiss">Dismiss</button>
          <button type="button" id="solas-bh-disable">Turn Off</button>
        </div>
      `;

      const launchBtn = box.querySelector("#solas-bh-launch");
      const dismissBtn = box.querySelector("#solas-bh-dismiss");
      const disableBtn = box.querySelector("#solas-bh-disable");
      if (launchBtn) {
        launchBtn.onclick = () => {
          if (bhAutoTimer) { clearTimeout(bhAutoTimer); bhAutoTimer = null; }
          triggerProtocolLaunch();
          const msg = box.querySelector("#solas-bh-msg");
          if (msg) msg.textContent = "Launch signal sent (solasclient://). Allow your browser prompt to open Solas Client.";
        };
      }
      if (dismissBtn) {
        dismissBtn.onclick = () => {
          try { if (typeof sessionStorage !== "undefined") sessionStorage.setItem(BH_DISMISS_KEY, "1"); } catch (_) {}
          removeBrowserHandoffBanner();
        };
      }
      if (disableBtn) {
        disableBtn.onclick = () => {
          R.setEnabled(BH_ID, false);
        };
      }

      if (autoLaunch && !bhAutoTimer) {
        bhAutoTimer = setTimeout(() => {
          bhAutoTimer = null;
          const mNow = R.getMod(BH_ID);
          if (!mNow || !mNow.enabled || window.__SH_NATIVE_CLIENT__) return;
          triggerProtocolLaunch();
          try { if (typeof sessionStorage !== "undefined") sessionStorage.setItem(BH_DISMISS_KEY, "1"); } catch (_) {}
        }, 1200);
      }
    };
    attach();
  }

  window.SolasBrowserBridge = {
    buildProtocolUrl,
    launchApp: triggerProtocolLaunch,
    dismissBanner: removeBrowserHandoffBanner
  };

  if (!window.__SH_NATIVE_CLIENT__?.dev) R.registerMod({
    id: BH_ID,
    section: "automation",
    name: "Browser Auto-Launcher",
    description: "Detects when you open Shell Shockers in Chrome, Edge, Brave, Firefox, or Opera and prompts or launches the Solas Client app automatically. Off by default.",
    defaultEnabled: false,
    defaultBind: "",
    showInArray: false,
    settings: [
      { key: "autoLaunch", label: "Auto-Launch App Immediately (Skip Ask Prompt)", type: "bool", def: false },
      { key: "startOnLogin", label: "Keep Browser Watcher Active After Windows Restart", type: "bool", def: false },
      { key: "showBrowserBanner", label: "Show Launch Banner in Browser Userscript", type: "bool", def: true }
    ],
    onEnable(vals) {
      if (window.__SH_NATIVE_CLIENT__) {
        syncNativeBrowserDetector(true, vals);
      } else {
        mountBrowserHandoffBanner(vals);
      }
    },
    onDisable(vals) {
      removeBrowserHandoffBanner();
      if (window.__SH_NATIVE_CLIENT__) {
        syncNativeBrowserDetector(false, vals);
      }
    },
    onSettingChange(_k, _v, vals) {
      const m = R.getMod(BH_ID);
      if (!m || !m.enabled) return;
      const curVals = vals || m.values;
      if (window.__SH_NATIVE_CLIENT__) {
        syncNativeBrowserDetector(true, curVals);
      } else {
        mountBrowserHandoffBanner(curVals);
      }
    },
    renderCustomPanel(container, mod) {
      const box = document.createElement("div");
      box.className = "sh-subpanel";
      box.style.cssText = "display:flex;flex-direction:column;gap:8px;";
      const isNative = !!window.__SH_NATIVE_CLIENT__;
      const active = !!mod.enabled;
      const statusColor = active ? "#34d399" : "var(--solas-muted)";

      if (isNative) {
        const autoTxt = mod.values && mod.values.autoLaunch ? "Instant auto-launch" : "Ask before launching";
        const bootTxt = active && mod.values && mod.values.startOnLogin ? "Enabled (HKCU Run)" : "Session only";
        box.innerHTML = `
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;font-size:11.5px;flex-wrap:wrap;">
            <span>Desktop Watcher: <strong style="color:${statusColor};">${active ? "Active" : "Off"}</strong></span>
            <span>Protocol: <strong style="font-family:'JetBrains Mono',monospace;color:${statusColor};">${active ? "solasclient:// ready" : "Unregistered"}</strong></span>
          </div>
          <div style="font-size:11px;color:var(--solas-muted);">Mode: <span style="color:var(--solas-text);">${autoTxt}</span> &middot; Windows Startup: <span style="color:var(--solas-text);">${bootTxt}</span></div>
          <div style="font-size:11px;color:var(--solas-muted);">Monitors only visible browser window titles (Chrome, Edge, Brave, Firefox, Opera, Vivaldi, Arc) for &ldquo;Shell Shockers&rdquo; while Solas is closed. Turning this mod OFF stops the watcher and removes protocol/startup entries immediately.</div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            <button type="button" class="sh-btn sh-btn-xs" id="solas-bh-copy-uri">Copy solasclient:// Launch Link</button>
          </div>
        `;
        const copyBtn = box.querySelector("#solas-bh-copy-uri");
        if (copyBtn) {
          copyBtn.onclick = () => {
            const link = buildProtocolUrl();
            if (window.__shCopyText) window.__shCopyText(link);
            if (window.__shToast) window.__shToast("Copied launch link: " + link, { type: "ok" });
          };
        }
      } else {
        box.innerHTML = `
          <div style="font-size:11.5px;">Browser Mode: <strong style="color:${statusColor};">${active ? "Detection Active" : "Off"}</strong></div>
          <div style="font-size:11px;color:var(--solas-muted);">Enable this mod inside the native Solas Client desktop app once to register <code>solasclient://</code> and enable automatic browser detection even without Tampermonkey.</div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            <button type="button" class="sh-btn sh-btn-xs sh-btn-gold" id="solas-bh-open-now">Launch Solas App Now</button>
          </div>
        `;
        const openBtn = box.querySelector("#solas-bh-open-now");
        if (openBtn) {
          openBtn.onclick = () => triggerProtocolLaunch();
        }
      }
      container.appendChild(box);
    }
  });
})();
