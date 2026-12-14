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
  // 3. Chat ?STATS & ?SAVE Responder (from Lanrad Stats Mod)
  // ---------------------------------------------------------------------------
  let chatObserver = null;
  function sendChat(text) {
    const chatInput = document.querySelector("#chatInput");
    if (!chatInput) return;
    chatInput.focus();
    chatInput.value = text;
    chatInput.dispatchEvent(new Event("input", { bubbles: true }));
    chatInput.dispatchEvent(new KeyboardEvent("keydown", { key: "Enter", code: "Enter", bubbles: true }));
  }

  function handleChatMutation() {
    const mod = R.getMod("chat-commands");
    if (!mod || !mod.enabled) return;
    const chatBox = document.querySelector("#chatList");
    const lastMsg = chatBox && chatBox.lastElementChild;
    const text = lastMsg && lastMsg.innerText ? lastMsg.innerText : "";
    if (!text) return;
    const ls = window.__shLanradStats;
    if (ls) ls.logFeed(`CHAT: ${text}`);
    const upper = text.trim().toUpperCase();
    if (upper.endsWith("?STATS") && ls) {
      const name = text.split(":")[0].trim();
      ls.ensurePlayer(name);
      const s = ls.getStats()[name];
      const kdr = s.deaths === 0 ? s.kills : (s.kills / s.deaths).toFixed(2);
      sendChat(`${name}: ${s.kills}K / ${s.deaths}D / KDR ${kdr}`);
    } else if (upper.endsWith("?SAVE") && ls) {
      ls.shareLogToDiscord();
    }
  }

  function attachChatObserver() {
    const mod = R.getMod("chat-commands");
    if (!mod || !mod.enabled || chatObserver) return;
    const chatBox = document.querySelector("#chatList");
    if (!chatBox) return;
    chatObserver = new MutationObserver(handleChatMutation);
    chatObserver.observe(chatBox, { childList: true });
  }
  window.__shPoll(attachChatObserver, 2500, { inMatch: true });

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
    }
  });

  // ---------------------------------------------------------------------------
  // 4. Quick Private Map Creator (Lanrad Map Tool)
  // ---------------------------------------------------------------------------
  function createMapByName(name) {
    if (!name || !name.trim()) {
      if (window.__shToast) window.__shToast("Enter a map name first.", { type: "warn" });
      return;
    }
    const popup = document.getElementById("joinPrivateGamePopup");
    if (popup) popup.style.display = "";
    const mapBtn = document.querySelector("#mapRight");
    const mapNameEl = document.querySelector("#mapText");
    if (!mapBtn || !mapNameEl) {
      if (window.__shToast) window.__shToast("Open the Private Game menu on the home screen first.", { type: "warn" });
      return;
    }
    const target = name.trim().toLowerCase();
    let tries = 0;
    const loop = setInterval(() => {
      tries++;
      const cur = (mapNameEl.innerText || "").trim().toLowerCase();
      if (cur === target || tries > 200) {
        clearInterval(loop);
        setTimeout(() => document.querySelector("#createPrivateGame > div > div > div > button")?.click(), 250);
      } else {
        mapBtn.click();
      }
    }, 50);
  }

  R.registerMod({
    id: "quick-map-creator",
    section: "automation",
    name: "Quick Private Map Creator",
    description: "Cycles and creates a private match on your chosen map in 1 click.",
    kind: "action",
    defaultBind: "",
    settings: [{ key: "mapName", label: "Map Name", type: "text", def: "Castle" }],
    onEnable(vals) { createMapByName(vals.mapName || "Castle"); }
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
    onEnable() {
      const popup = document.getElementById("joinPrivateGamePopup");
      if (popup) popup.style.display = "";
      const mapBtn = document.querySelector("#mapRight");
      const mapName = document.querySelector("#mapText");
      if (!mapBtn || !mapName) {
        if (window.__shToast) window.__shToast("Open the Private Game menu on the home screen first.", { type: "warn" });
        return;
      }
      let tries = 0;
      const loop = setInterval(() => {
        tries++;
        if (mapName.innerText === "Castle" || tries > 200) {
          clearInterval(loop);
          setTimeout(() => {
            document.querySelector("#createPrivateGame > div > div > div > button")?.click();
            setTimeout(() => {
              [...document.querySelectorAll("#createPrivateGame ul li")].find((li) => li.innerText.includes("Teams"))?.click();
            }, 300);
          }, 300);
        } else mapBtn.click();
      }, 50);
    }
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
