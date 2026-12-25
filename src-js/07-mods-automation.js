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
})();
