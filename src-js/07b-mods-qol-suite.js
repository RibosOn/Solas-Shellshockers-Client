// 07b-mods-qol-suite.js — Game Fixes, Quick Match Actions, Rejoin, Chat Enhancer, Inventory Favorites & Account Guard

(function () {
  "use strict";
  const R = window.ShellHelperRegistry;
  if (!R) return;

  function setStyleTag(id, css) {
    const p = document.head || document.documentElement;
    if (!p) return;
    let s = document.getElementById(id);
    if (!css) {
      if (s) s.remove();
      return;
    }
    if (!s) {
      s = document.createElement("style");
      s.id = id;
      p.appendChild(s);
    }
    if (s.textContent !== css) s.textContent = css;
  }

  function safeToast(msg, opts) {
    if (typeof window.__shToast === "function") window.__shToast(msg, opts);
  }

  function isEditable(el) {
    if (!el || el.nodeType !== 1) return false;
    if (el.isContentEditable) return true;
    return /^(INPUT|TEXTAREA|SELECT)$/i.test(el.tagName || "");
  }

  // ===========================================================================
  // 1. Shell Shockers Game Fixes (automation, ON by default)
  // ===========================================================================
  const FIX_ID = "game-fixes";
  let chwSince = 0;
  let chwSawPopup = false;
  let lastLeaveAt = 0;
  let leaveCount = 0;
  let leaveWrapped = false;
  let earlyRespawnToastCode = "";

  function fixEnabled(key) {
    const mod = R.getMod(FIX_ID);
    if (!mod || !mod.enabled) return false;
    return mod.values[key] !== false;
  }

  function isLocalDead() {
    try {
      const list = window.players;
      const idx = window.myPlayerIdx;
      const me = list && idx != null ? list[idx] : null;
      if (me) return typeof me.isDead === "function" ? !!me.isDead() : !(me.hp > 0);
    } catch (_) {}
    try {
      const g = (window.vueData && window.vueData.game) || (window.vueApp && window.vueApp.$data && window.vueApp.$data.game);
      return !!(g && g.respawnTime > 0);
    } catch (_) {}
    return false;
  }

  function isHomeScreenShown() {
    try {
      const v = window.vueApp;
      const ex = window.extern;
      return !!(v && ex && !ex.inGame && v.screens && v.showScreen === v.screens.home);
    } catch (_) {
      return false;
    }
  }

  function redrawHomeEgg() {
    try {
      const ex = window.extern;
      if (!ex) return;
      if (typeof ex.resetPaperDoll === "function") ex.resetPaperDoll();
      if (typeof ex.openEquipInGame === "function") ex.openEquipInGame();
    } catch (_) {}
  }

  function tickChicknWinnerFix() {
    if (!fixEnabled("chicknWinnerFix") || document.pointerLockElement) {
      chwSince = 0;
      return;
    }
    try {
      const v = window.vueApp;
      if (!v || !v.chw || !v.chw.onClick || typeof v.chwOnClick !== "function") {
        chwSince = 0;
        chwSawPopup = false;
        return;
      }
      const now = Date.now();
      if (!chwSince) chwSince = now;
      const el = document.getElementById("chickenNugget");
      const open = !!(el && (el.checkVisibility ? el.checkVisibility() : el.offsetParent));
      if (open) {
        chwSawPopup = true;
        chwSince = now;
        return;
      }
      const limit = chwSawPopup ? 4000 : 25000;
      if (now - chwSince < limit) return;
      chwSince = 0;
      chwSawPopup = false;
      v.chwOnClick(false);
      const ex = window.extern;
      if (ex && ex.inGame) {
        if (document.pointerLockElement) return;
        if (typeof v.disableRespawnButton === "function") v.disableRespawnButton(false);
        if (typeof v.showGameMenu === "function") v.showGameMenu();
      } else if (typeof v.chwHomeForceReset === "function") {
        v.chwHomeForceReset();
      }
    } catch (_) {}
  }

  function installBlankEggFix() {
    if (leaveWrapped) return;
    try {
      const ex = window.extern;
      const v = window.vueApp;
      const gs = v && v.$refs && v.$refs.gameScreen;
      if (!ex || typeof ex.leaveGame !== "function") return;
      leaveWrapped = true;

      const origLeave = ex.leaveGame;
      ex.leaveGame = function () {
        if (!fixEnabled("blankEggFix")) return origLeave.apply(this, arguments);
        const wasInGame = !!ex.inGame;
        if (!wasInGame && Date.now() - lastLeaveAt < 3000) return;
        try {
          return origLeave.apply(this, arguments);
        } finally {
          if (wasInGame) {
            leaveCount++;
            lastLeaveAt = Date.now();
          } else if (isHomeScreenShown()) {
            redrawHomeEgg();
          }
          setTimeout(() => {
            if (fixEnabled("blankEggFix") && isHomeScreenShown() && !document.hidden) redrawHomeEgg();
          }, 350);
          setTimeout(() => {
            if (fixEnabled("blankEggFix") && isHomeScreenShown() && !document.hidden) redrawHomeEgg();
          }, 1600);
        }
      };

      if (gs && typeof gs.delayGameMenuPlayButtons === "function") {
        const origDelay = gs.delayGameMenuPlayButtons;
        gs.delayGameMenuPlayButtons = function () {
          if (!fixEnabled("blankEggFix")) return origDelay.apply(this, arguments);
          const n = leaveCount;
          const out = origDelay.apply(this, arguments);
          setTimeout(() => {
            try {
              if (n !== leaveCount || !ex.inGame) this.delayTheCracking = false;
            } catch (_) {}
          }, 3050);
          return out;
        };
      }

      if (typeof ex.prepRespawnButton === "function") {
        const origPrep = ex.prepRespawnButton;
        ex.prepRespawnButton = function () {
          if (!fixEnabled("blankEggFix") || ex.inGame) return origPrep.apply(this, arguments);
        };
      }
    } catch (_) {}
  }

  function onFixClick(ev) {
    try {
      const t = ev.target;
      if (!t) return;

      // Instant Chick'n Winner (1-click egg crack)
      if (fixEnabled("instantChicknWinner") && t.classList && t.classList.contains("incentivized-egg-chick")) {
        const v = window.vueApp;
        const n = v && v.$refs && v.$refs.chickenNugget;
        if (n && !n.isMiniGameComplete && Array.isArray(n.eggs)) {
          const egg = n.eggs.find((e) => e && e.id === t.id);
          if (egg && typeof egg.value === "number" && egg.value < 5) egg.value = 5;
        }
        return;
      }

      // Early Respawn Guard
      if (fixEnabled("earlyRespawnGuard") && t !== document.pointerLockElement && typeof t.closest === "function") {
        const btn = t.closest(".btn-respawn.btn_big");
        if (!btn || btn.classList.contains("btn_team_switch")) return;
        const v = window.vueApp;
        const gs = v && v.$refs && v.$refs.gameScreen;
        if (!v || !v.game) return;
        const ready = !gs || typeof gs.delayTheCracking !== "boolean" || gs.delayTheCracking;
        if (!(v.game.respawnTime > 0) && ready && !v.game.disableRespawn && !v.game.disableRespawnButton) return;
        ev.stopImmediatePropagation();
        ev.preventDefault();
        if (gs && typeof gs.jiggleRespawnButton === "function") gs.jiggleRespawnButton();
        const code = String((window.vueData && window.vueData.game && window.vueData.game.shareLinkPopup && window.vueData.game.shareLinkPopup.code) || "");
        if (earlyRespawnToastCode !== code) {
          earlyRespawnToastCode = code;
          safeToast("Early Respawn Guard: wait for the countdown to finish.", { ms: 3200 });
        }
      }
    } catch (_) {}
  }

  function onFixKeyDown(ev) {
    if (!fixEnabled("chatWhileDead")) return;
    if (ev.defaultPrevented || ev.repeat || ev.isComposing || ev.ctrlKey || ev.metaKey || ev.altKey) return;
    if (ev.key !== "Enter") return;
    if (window.__shMentionsOpen && window.__shMentionsOpen()) return;
    try {
      const ex = window.extern;
      if (!ex || ex.inGame !== true || typeof ex.startChat !== "function") return;
      const vd = window.vueData || (window.vueApp && window.vueApp.$data);
      if (vd && vd.chatEnabled === false) return;
      if (vd && vd.ui && vd.ui.game && (vd.ui.game.spectate || vd.ui.game.spectatingPlayerName)) return;
      if (!isLocalDead()) return;
      const chatIn = document.getElementById("chatIn");
      if (!chatIn || document.activeElement === chatIn || ev.target === chatIn) return;
      if (isEditable(ev.target) || isEditable(document.activeElement)) return;
      if (typeof window.__shIsGuiOpen === "function" && window.__shIsGuiOpen()) return;
      ex.startChat();
      if (document.activeElement === chatIn) ev.preventDefault();
    } catch (_) {}
  }

  if (typeof document.addEventListener === "function") {
    document.addEventListener("click", onFixClick, true);
    document.addEventListener("keydown", onFixKeyDown, false);
  }
  window.__shPoll(() => {
    tickChicknWinnerFix();
    installBlankEggFix();
  }, 1000);

  R.registerMod({
    id: FIX_ID,
    section: "automation",
    name: "Shell Shockers Game Fixes",
    description: "Fixes common game bugs: Chick'n Winner lockups, 1-click crack, early respawn reset, chat while dead & blank home egg.",
    defaultEnabled: true,
    defaultBind: "",
    settings: [
      { key: "chicknWinnerFix", label: "Chick'n Winner Recovery Fix", type: "bool", def: true },
      { key: "instantChicknWinner", label: "Instant Chick'n Winner (1-Click Crack)", type: "bool", def: true },
      { key: "earlyRespawnGuard", label: "Early Respawn Guard", type: "bool", def: true },
      { key: "chatWhileDead", label: "Chat While Dead (Enter)", type: "bool", def: true },
      { key: "blankEggFix", label: "Blank Egg & Double-Leave Fix", type: "bool", def: true }
    ]
  });

  // ===========================================================================
  // 2. Quick Quit & Quick Team Switch (automation, OFF by default)
  // ===========================================================================
  const QUICK_ID = "quick-match-actions";
  const quickWrapped = new WeakSet();

  function locateVueRef(root, refName, maxDepth) {
    const seen = new Set();
    function walk(vm, depth) {
      if (!vm || typeof vm !== "object" || depth > maxDepth || seen.has(vm)) return null;
      seen.add(vm);
      const popup = vm.$refs && vm.$refs[refName];
      if (popup && typeof popup.show === "function") return { owner: vm, popup };
      const refs = vm.$refs || {};
      for (const k of Object.keys(refs)) {
        const found = walk(refs[k], depth + 1);
        if (found) return found;
      }
      const kids = vm.$children || [];
      for (let i = 0; i < kids.length; i++) {
        const found = walk(kids[i], depth + 1);
        if (found) return found;
      }
      return null;
    }
    return walk(root, 0);
  }

  function wrapQuickPopup(refName, depth, valueKey, confirmFn) {
    const app = window.vueApp;
    if (!app) return;
    const directOwner = refName === "switchTeamPopup" ? (app.$refs && app.$refs.gameScreen) : app;
    const directPopup = directOwner && directOwner.$refs && directOwner.$refs[refName];
    const target = (directPopup && typeof directPopup.show === "function")
      ? { owner: directOwner, popup: directPopup }
      : locateVueRef(app, refName, depth);
    if (!target || !target.popup || quickWrapped.has(target.popup)) return;
    quickWrapped.add(target.popup);
    const origShow = target.popup.show;
    target.popup.show = function () {
      const mod = R.getMod(QUICK_ID);
      const ex = window.extern;
      if (mod && mod.enabled && mod.values[valueKey] && ex && ex.inGame) {
        try {
          if (confirmFn(app, target.owner, ex)) return;
        } catch (_) {}
      }
      return origShow.apply(this, arguments);
    };
  }

  function syncQuickActions() {
    const mod = R.getMod(QUICK_ID);
    if (!mod || !mod.enabled || document.pointerLockElement) return;
    wrapQuickPopup("leaveGameConfirmPopup", 8, "quickQuit", (app) => {
      if (typeof app.onLeaveGameConfirm !== "function") return false;
      app.onLeaveGameConfirm();
      return true;
    });
    wrapQuickPopup("switchTeamPopup", 6, "quickTeamSwitch", (_app, owner, ex) => {
      if (owner && typeof owner.onSwitchTeamConfirm === "function") owner.onSwitchTeamConfirm();
      else if (typeof ex.switchTeam === "function") ex.switchTeam();
      else return false;
      return true;
    });
  }

  window.__shPoll(syncQuickActions, 1200);

  R.registerMod({
    id: QUICK_ID,
    section: "automation",
    name: "Quick Quit & Quick Team Switch",
    description: "Skips confirmation popups when leaving a match or switching teams in the pause menu.",
    defaultEnabled: false,
    defaultBind: "",
    settings: [
      { key: "quickQuit", label: "Quick Quit (Skip Confirm)", type: "bool", def: true },
      { key: "quickTeamSwitch", label: "Quick Team Switch (Skip Confirm)", type: "bool", def: false }
    ],
    onEnable: syncQuickActions
  });

  // ===========================================================================
  // 3. Rejoin Last Match Button (automation, ON by default)
  // ===========================================================================
  const REJOIN_ID = "rejoin-last-game";
  const REJOIN_KEY = "sh-rejoin-match-v1";
  const REJOIN_BTN_ID = "sh-rejoin-box";
  const REJOIN_TTL_MS = 5 * 60 * 1000;
  const GAME_CODE_RX = /^[a-z]{4}-[a-z]{4}-[a-z]{4}$/;

  function readRejoin() {
    const r = window.__shLSJson(REJOIN_KEY, null);
    if (!r || typeof r !== "object" || !GAME_CODE_RX.test(String(r.code || ""))) return null;
    const ts = Number(r.ts) || 0;
    if (!ts || Date.now() - ts > REJOIN_TTL_MS || Date.now() - ts < -60000) return null;
    return {
      code: String(r.code),
      map: typeof r.map === "string" ? r.map.trim().slice(0, 40) : "",
      ts,
      dismissed: !!r.dismissed
    };
  }

  function writeRejoin(rec) {
    if (!rec) {
      try { localStorage.removeItem(REJOIN_KEY); } catch (_) {}
      return;
    }
    window.__shLSWrite(REJOIN_KEY, JSON.stringify(rec), "rejoin.save");
  }

  function currentGameShareCode() {
    try {
      const c = String(window.vueData && window.vueData.game && window.vueData.game.shareLinkPopup && window.vueData.game.shareLinkPopup.code || "").toLowerCase();
      return GAME_CODE_RX.test(c) ? c : "";
    } catch (_) {
      return "";
    }
  }

  function currentGameMapName() {
    try {
      const m = (window.__shState && window.__shState.mapName) ||
        (window.vueData && window.vueData.game && window.vueData.game.mapName) ||
        (window.vueApp && window.vueApp.game && window.vueApp.game.mapName) ||
        "";
      return String(m || "").trim().slice(0, 40);
    } catch (_) {
      return "";
    }
  }

  function joinGameCode(code) {
    const clean = String(code || "").trim().toLowerCase();
    if (!GAME_CODE_RX.test(clean)) return false;
    try {
      const play = window.vueApp && window.vueApp.$refs && window.vueApp.$refs.homeScreen && window.vueApp.$refs.homeScreen.$refs && window.vueApp.$refs.homeScreen.$refs.playPanel;
      if (play && typeof play.showJoinPrivateGamePopup === "function" && typeof play.onJoinConfirmed === "function") {
        play.showJoinPrivateGamePopup(clean, true);
        play.onJoinConfirmed();
        return true;
      }
    } catch (_) {}
    safeToast("Return to the home screen to rejoin code: " + clean, { type: "warn" });
    return false;
  }

  function syncRejoin() {
    const mod = R.getMod(REJOIN_ID);
    const existing = document.getElementById(REJOIN_BTN_ID);
    if (!mod || !mod.enabled) {
      if (existing) existing.remove();
      return;
    }

    const ex = window.extern;
    if (ex && ex.inGame) {
      const code = currentGameShareCode();
      if (code) {
        const prev = readRejoin();
        writeRejoin({
          code,
          map: currentGameMapName() || (prev && prev.code === code ? prev.map : ""),
          ts: Date.now(),
          dismissed: false
        });
      }
      if (existing) existing.remove();
      return;
    }

    const rec = readRejoin();
    if (!rec || rec.dismissed || !isHomeScreenShown() || document.pointerLockElement) {
      if (existing) existing.remove();
      return;
    }
    const grp = document.querySelector(".play-panel-btn-group");
    if (!grp) return;

    setStyleTag(
      "sh-rejoin-css",
      "#sh-rejoin-box{position:relative;display:inline-flex;align-items:center;margin-left:8px;z-index:5;}" +
      "#sh-rejoin-go{display:flex;flex-direction:column;align-items:flex-start;justify-content:center;padding:6px 14px;border-radius:8px;border:1px solid rgba(251,191,36,0.55);background:linear-gradient(180deg,#f59e0b,#d97706);color:#111;font-family:'Inter','Nunito',sans-serif;font-weight:800;font-size:12px;line-height:1.15;cursor:pointer;box-shadow:0 4px 12px rgba(0,0,0,0.3);}" +
      "#sh-rejoin-go small{font-size:10px;font-weight:700;opacity:0.85;}" +
      "#sh-rejoin-x{position:absolute;top:-6px;right:-6px;width:18px;height:18px;border-radius:50%;border:1px solid rgba(255,255,255,0.28);background:#18202c;color:#e6edf5;font-size:11px;line-height:1;cursor:pointer;padding:0;}"
    );

    let box = existing;
    if (!box) {
      box = document.createElement("div");
      box.id = REJOIN_BTN_ID;
      box.innerHTML = `<button type="button" id="sh-rejoin-go"><span>Rejoin</span><small id="sh-rejoin-map"></small></button><button type="button" id="sh-rejoin-x" title="Hide">x</button>`;
      grp.appendChild(box);
      box.querySelector("#sh-rejoin-go").onclick = (ev) => {
        ev.preventDefault();
        ev.stopPropagation();
        const r = readRejoin();
        if (!r) return;
        writeRejoin(Object.assign({}, r, { dismissed: true }));
        box.remove();
        joinGameCode(r.code);
      };
      box.querySelector("#sh-rejoin-x").onclick = (ev) => {
        ev.preventDefault();
        ev.stopPropagation();
        const r = readRejoin();
        if (r) writeRejoin(Object.assign({}, r, { dismissed: true }));
        box.remove();
      };
    }
    const mapEl = box.querySelector("#sh-rejoin-map");
    if (mapEl) mapEl.textContent = rec.map || rec.code;
  }

  window.__shPoll(syncRejoin, 1500);

  R.registerMod({
    id: REJOIN_ID,
    section: "automation",
    name: "Rejoin Last Match Button",
    description: "Shows a Rejoin button on the home screen for 5 minutes after leaving or disconnecting from a match.",
    defaultEnabled: true,
    defaultBind: "",
    onEnable: syncRejoin,
    onDisable: syncRejoin,
    renderCustomPanel(container) {
      const wrap = document.createElement("div");
      wrap.className = "sh-subpanel";
      const rec = readRejoin();
      const label = rec ? `Last match: ${rec.map || "Unknown"} (${rec.code})` : "No recent match saved in the last 5 minutes.";
      wrap.innerHTML = `
        <div style="font-size:11.5px;color:#cbd5e1;margin-bottom:8px;">${label}</div>
        <button type="button" class="sh-btn sh-btn-sm sh-btn-gold" id="sh-rejoin-panel-btn">Rejoin Last Match</button>
      `;
      container.appendChild(wrap);
      wrap.querySelector("#sh-rejoin-panel-btn").onclick = () => {
        const r = readRejoin();
        if (!r) {
          safeToast("No recent match available to rejoin.", { type: "warn" });
          return;
        }
        if (typeof window.__shCloseGui === "function") window.__shCloseGui();
        joinGameCode(r.code);
      };
    }
  });

  // ===========================================================================
  // 4. Chat Enhancer (History, Timestamps, Mentions, Cooldown & Clickable Codes)
  // ===========================================================================
  const CHAT_ID = "chat-enhancer";
  const CHAT_SEEN = new WeakSet();
  const CODE_IN_CHAT_RX = /(?<![\w-])[a-z]{4}-[a-z]{4}-[a-z]{4}(?![\w-])/gi;
  const FRIEND_IN_CHAT_RX = /(?<![\w-])[A-Za-z0-9]{3}-[A-Za-z0-9]{3}-[A-Za-z0-9]{3}(?![\w-])/g;
  const XH_IN_CHAT_RX = [
    /(?<![\w-])SOLAS-CH-[A-Za-z0-9+/=]{12,}/g,
    /(?<![\w;.])0;(?:[0-9A-Za-z.]+;){2,}[0-9A-Za-z.]+/g,
    /(?<![\w-])CSGO(?:-[A-HJ-Za-fh-km-z2-9]{5}){5}(?![\w-])/g,
    /(?<![\w-])CS[A-HJ-Za-fh-km-z2-9]{44}(?![\w-])/g
  ];

  let chatObs = null;
  let chatHookedEl = null;
  let mentionListEl = null;
  let mentionRows = [];
  let mentionSel = 0;
  let mentionField = null;
  let mentionTok = null;
  let mentionUnread = 0;
  let mentionBaseTitle = null;
  let lastPingAt = 0;
  let cooldownBoxEl = null;
  let cooldownBarEl = null;
  let cooldownLblEl = null;

  function chatCfg() {
    const mod = R.getMod(CHAT_ID);
    return mod && mod.enabled ? (mod.values || {}) : null;
  }

  function applyChatCss() {
    const c = chatCfg();
    if (!c) {
      setStyleTag("sh-chat-enhancer-css", "");
      return;
    }
    const parts = [
      ".sh-chat-ts{display:none;font-size:0.78em;opacity:0.65;margin-right:4px;font-variant-numeric:tabular-nums;}",
      ".is-paused .sh-chat-ts{display:inline;}",
      ".sh-chat-code{text-decoration:underline!important;cursor:pointer;pointer-events:auto!important;}",
      "#sh-mention-list{position:fixed;z-index:2147482500;min-width:140px;max-width:260px;background:#111827;color:#f1f5f9;border:1px solid rgba(255,255,255,0.2);border-radius:8px;padding:4px 0;box-shadow:0 8px 24px rgba(0,0,0,0.48);font-family:'Inter','Nunito',sans-serif;font-size:13px;}",
      "#sh-mention-list[hidden]{display:none!important;}",
      "#sh-mention-list > div{padding:4px 10px;cursor:pointer;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}",
      "#sh-mention-list > div[aria-selected=\"true\"]{background:#f59e0b;color:#111;font-weight:700;}",
      "#sh-chat-cooldown{position:relative;height:18px;margin-top:2px;border-radius:5px;background:rgba(10,14,22,0.72);color:#e2e8f0;font-size:11px;font-weight:700;display:flex;align-items:center;padding:0 6px;overflow:hidden;}",
      "#sh-chat-cooldown[hidden]{display:none!important;}",
      "#sh-chat-cooldown-bar{position:absolute;left:0;bottom:0;height:2px;background:#f59e0b;transform-origin:left center;width:100%;}"
    ];
    if (c.longHistory) {
      parts.push(
        ".game-screen #chatOut:not(.is-paused *){overflow-y:auto!important;scrollbar-width:none!important;}",
        ".game-screen #chatOut:not(.is-paused *) > .chat-item:not(.chat-pinned-item):nth-last-child(n+6){display:none!important;}",
        ".game-screen #chatOut:not(.is-paused *)::-webkit-scrollbar{width:0!important;height:0!important;display:none!important;}"
      );
    }
    setStyleTag("sh-chat-enhancer-css", parts.join("\n"));
  }

  function playMentionChime(volPct) {
    const now = Date.now();
    if (now - lastPingAt < 1500) return;
    lastPingAt = now;
    const gainVal = Math.max(0, Math.min(1, (Number(volPct) || 80) / 100));
    if (gainVal <= 0) return;
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      const ctx = (window.BAWK && window.BAWK.audioCtx) || new AC();
      if (ctx.state === "suspended" && typeof ctx.resume === "function") ctx.resume().catch(() => {});
      const t0 = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(1046.5, t0);
      osc.frequency.setValueAtTime(1568, t0 + 0.085);
      gain.gain.setValueAtTime(0.0001, t0);
      gain.gain.exponentialRampToValueAtTime(0.14 * gainVal, t0 + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.28);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t0);
      osc.stop(t0 + 0.3);
    } catch (_) {}
  }

  function bumpTabTitle() {
    if (!document.hidden) return;
    const cur = String(document.title || "");
    if (mentionUnread === 0) mentionBaseTitle = cur.replace(/^\(\d+\)\s+/, "");
    mentionUnread++;
    document.title = `(${mentionUnread}) ${mentionBaseTitle || cur}`;
  }

  function clearTabTitle() {
    if (!mentionUnread) return;
    if (mentionBaseTitle !== null) document.title = mentionBaseTitle;
    mentionUnread = 0;
    mentionBaseTitle = null;
  }

  function myPlayerNames() {
    const names = [];
    const add = (n) => {
      const s = String(n || "").trim();
      if (s && !names.includes(s)) names.push(s);
    };
    try {
      const me = (window.players || [])[window.myPlayerIdx];
      if (me) {
        add(me.name);
        add(me.safeName);
      }
      add(window.vueData && window.vueData.playerName);
      add(window.vueApp && window.vueApp.playerName);
    } catch (_) {}
    return names;
  }

  function otherPlayerNames() {
    const out = [];
    const seen = new Set();
    const mine = new Set(myPlayerNames().map((n) => n.toLowerCase()));
    try {
      const ps = window.players;
      const arr = Array.isArray(ps) ? ps : (ps && typeof ps === "object" ? Object.values(ps) : []);
      for (const p of arr) {
        if (!p || typeof p.name !== "string") continue;
        const n = p.name.trim();
        const k = n.toLowerCase();
        if (!n || mine.has(k) || seen.has(k)) continue;
        seen.add(k);
        out.push(n);
      }
    } catch (_) {}
    return out.sort((a, b) => a.localeCompare(b));
  }

  function decorateChatItem(item, c) {
    if (!item || CHAT_SEEN.has(item)) return;
    CHAT_SEEN.add(item);

    const now = new Date();
    const hh = String(now.getHours()).padStart(2, "0");
    const mm = String(now.getMinutes()).padStart(2, "0");
    const stamp = `${hh}:${mm}`;
    item.setAttribute("data-sh-t", stamp);

    if (c.timestamps && !item.querySelector(".sh-chat-ts")) {
      const ts = document.createElement("span");
      ts.className = "sh-chat-ts";
      ts.textContent = `[${stamp}]`;
      item.insertBefore(ts, item.firstChild);
    }

    const txt = String(item.textContent || "");
    const nameEl = item.querySelector(".chat-player-name");
    const from = nameEl ? String(nameEl.textContent || "").replace(/:\s*$/, "").trim().toLowerCase() : "";
    const myNames = myPlayerNames();
    const isSelf = myNames.some((n) => n.toLowerCase() === from);

    // Mention detection
    if (c.mentions && !isSelf && myNames.length) {
      const low = txt.toLowerCase();
      const hit = myNames.some((n) => {
        const nl = n.toLowerCase();
        if (nl.length < 2) return false;
        return c.atOnly ? low.includes("@" + nl) : low.includes(nl);
      });
      if (hit) {
        if (c.mentionPing) playMentionChime(c.pingVolume);
        if (document.hidden) bumpTabTitle();
      }
    }

    // Clickable codes inside message text node (never touch player name)
    if (c.clickableCodes && typeof document.createTreeWalker === "function" && typeof NodeFilter !== "undefined") {
      const bodyEl = item.children && item.children[1] ? item.children[1] : item;
      const walker = document.createTreeWalker(bodyEl, NodeFilter.SHOW_TEXT);
      const nodes = [];
      let n;
      while ((n = walker.nextNode())) {
        const p = n.parentElement;
        if (p && !p.closest(".sh-chat-code, .chat-player-name, .sh-chat-ts")) nodes.push(n);
      }
      for (const tn of nodes) {
        const s = String(tn.nodeValue || "");
        const hits = [];
        let m;
        CODE_IN_CHAT_RX.lastIndex = 0;
        while ((m = CODE_IN_CHAT_RX.exec(s))) hits.push({ at: m.index, text: m[0], kind: "game" });
        FRIEND_IN_CHAT_RX.lastIndex = 0;
        while ((m = FRIEND_IN_CHAT_RX.exec(s))) {
          if (m[0] === m[0].toUpperCase() || /[0-9]/.test(m[0])) {
            hits.push({ at: m.index, text: m[0], kind: "friend" });
          }
        }
        if (window.__shCrosshairCodes) {
          for (const rx of XH_IN_CHAT_RX) {
            rx.lastIndex = 0;
            while ((m = rx.exec(s))) {
              try {
                window.__shCrosshairCodes.decode(m[0]);
                hits.push({ at: m.index, text: m[0], kind: "crosshair" });
              } catch (_) {}
            }
          }
        }
        if (!hits.length) continue;
        hits.sort((a, b) => a.at - b.at || b.text.length - a.text.length);
        const frag = document.createDocumentFragment();
        let cursor = 0;
        for (const h of hits) {
          if (h.at < cursor) continue;
          if (h.at > cursor) frag.appendChild(document.createTextNode(s.slice(cursor, h.at)));
          const sp = document.createElement("span");
          sp.className = "sh-chat-code";
          sp.textContent = h.text;
          sp.dataset.shKind = h.kind;
          sp.dataset.shVal = h.text;
          sp.title = h.kind === "game"
            ? `Click to join ${h.text}`
            : h.kind === "friend"
              ? `Click to send friend request to ${h.text}`
              : "Click to import crosshair code";
          frag.appendChild(sp);
          cursor = h.at + h.text.length;
        }
        if (cursor < s.length) frag.appendChild(document.createTextNode(s.slice(cursor)));
        if (tn.parentNode) tn.parentNode.replaceChild(frag, tn);
      }
    }
  }

  function handleChatBatch(records) {
    const c = chatCfg();
    const out = chatHookedEl;
    if (!c || !out) return;
    if (chatObs) chatObs.disconnect();

    const maxKeep = Math.max(50, Math.min(1000, Number(c.historyLimit) || 500));
    if (c.longHistory) {
      for (let k = records.length - 1; k >= 0; k--) {
        const rec = records[k];
        if (!rec.removedNodes || rec.removedNodes.length !== 1) continue;
        const node = rec.removedNodes[0];
        if (!node || node.nodeType !== 1 || !node.classList || !node.classList.contains("chat-item") || node.classList.contains("chat-pinned-item")) continue;
        if (out.getElementsByClassName("chat-item").length >= maxKeep) continue;
        const ref = (rec.nextSibling && rec.nextSibling.parentNode === out)
          ? rec.nextSibling
          : (rec.previousSibling && rec.previousSibling.parentNode === out)
            ? rec.previousSibling.nextSibling
            : out.firstChild;
        try { out.insertBefore(node, ref); } catch (_) {}
      }
      const items = out.getElementsByClassName("chat-item");
      while (items.length > maxKeep) {
        const oldest = out.querySelector(".chat-item:not(.chat-pinned-item)");
        if (!oldest) break;
        oldest.remove();
      }
    }

    for (let k = 0; k < records.length; k++) {
      const added = records[k].addedNodes || [];
      for (let j = 0; j < added.length; j++) {
        const n = added[j];
        if (!n || n.nodeType !== 1) continue;
        if (n.classList && n.classList.contains("chat-item")) decorateChatItem(n, c);
        else if (n.querySelectorAll) n.querySelectorAll(".chat-item").forEach((el) => decorateChatItem(el, c));
      }
    }

    if (chatObs && out.isConnected) chatObs.observe(out, { childList: true });
  }

  function ensureChatObserver() {
    const c = chatCfg();
    if (!c) {
      if (chatObs) chatObs.disconnect();
      chatObs = null;
      chatHookedEl = null;
      return;
    }
    const out = document.getElementById("chatOut");
    if (!out || out === chatHookedEl) return;
    if (chatObs) chatObs.disconnect();
    chatHookedEl = out;
    if (typeof MutationObserver === "function") {
      chatObs = new MutationObserver(handleChatBatch);
      chatObs.observe(out, { childList: true });
    }
    out.querySelectorAll(".chat-item").forEach((el) => decorateChatItem(el, c));
  }

  function closeMentions() {
    mentionRows = [];
    mentionTok = null;
    if (mentionListEl) mentionListEl.hidden = true;
  }

  window.__shMentionsOpen = () => !!(mentionListEl && !mentionListEl.hidden && mentionRows.length);

  function updateMentions(el) {
    const c = chatCfg();
    if (!c || !c.mentions || !el || el.id !== "chatIn" || document.activeElement !== el) {
      closeMentions();
      return;
    }
    const pos = typeof el.selectionStart === "number" ? el.selectionStart : -1;
    if (pos < 0 || pos !== el.selectionEnd) { closeMentions(); return; }
    const val = String(el.value || "");
    const at = val.lastIndexOf("@", pos - 1);
    if (at < 0 || pos - at - 1 > 28 || (at > 0 && !/\s/.test(val[at - 1]))) { closeMentions(); return; }
    const q = val.slice(at + 1, pos).toLowerCase();
    if (q.includes("@") || /^\s/.test(q)) { closeMentions(); return; }
    const matches = otherPlayerNames().filter((n) => n.toLowerCase().includes(q)).slice(0, 6);
    if (!matches.length) { closeMentions(); return; }

    if (!mentionListEl && document.body) {
      mentionListEl = document.createElement("div");
      mentionListEl.id = "sh-mention-list";
      mentionListEl.hidden = true;
      mentionListEl.addEventListener("mousedown", (ev) => {
        const row = ev.target && ev.target.closest ? ev.target.closest("[data-i]") : null;
        if (!row) return;
        ev.preventDefault();
        pickMention(Number(row.dataset.i));
      });
      document.body.appendChild(mentionListEl);
    }
    if (!mentionListEl) return;
    mentionField = el;
    mentionTok = { at, end: pos };
    mentionRows = matches;
    mentionSel = 0;
    mentionListEl.innerHTML = "";
    matches.forEach((n, i) => {
      const row = document.createElement("div");
      row.dataset.i = String(i);
      row.textContent = n;
      row.setAttribute("aria-selected", i === 0 ? "true" : "false");
      mentionListEl.appendChild(row);
    });
    const rect = el.getBoundingClientRect();
    mentionListEl.hidden = false;
    mentionListEl.style.left = Math.round(rect.left) + "px";
    mentionListEl.style.top = Math.max(8, Math.round(rect.top - mentionListEl.offsetHeight - 4)) + "px";
  }

  function pickMention(idx) {
    const name = mentionRows[idx];
    if (!name || !mentionField || !mentionTok) { closeMentions(); return; }
    const v = String(mentionField.value || "");
    const ins = "@" + name + " ";
    mentionField.value = v.slice(0, mentionTok.at) + ins + v.slice(mentionTok.end);
    const caret = mentionTok.at + ins.length;
    try { mentionField.setSelectionRange(caret, caret); } catch (_) {}
    closeMentions();
  }

  function syncCooldownBar() {
    const c = chatCfg();
    const chatIn = document.getElementById("chatIn");
    if (!c || !c.chatCooldown || !chatIn) {
      if (cooldownBoxEl) cooldownBoxEl.hidden = true;
      return;
    }
    let linesLeft = null;
    try {
      const me = (window.players || [])[window.myPlayerIdx];
      if (me && typeof me.chatLines === "number") linesLeft = me.chatLines;
    } catch (_) {}
    if (linesLeft === null || linesLeft <= 2) {
      if (cooldownBoxEl) cooldownBoxEl.hidden = true;
      return;
    }
    if (!cooldownBoxEl && chatIn.parentNode) {
      cooldownBoxEl = document.createElement("div");
      cooldownBoxEl.id = "sh-chat-cooldown";
      cooldownLblEl = document.createElement("span");
      cooldownBarEl = document.createElement("span");
      cooldownBarEl.id = "sh-chat-cooldown-bar";
      cooldownBoxEl.appendChild(cooldownLblEl);
      cooldownBoxEl.appendChild(cooldownBarEl);
      chatIn.parentNode.appendChild(cooldownBoxEl);
    }
    if (!cooldownBoxEl) return;
    const waitSec = Math.max(1, Math.ceil((linesLeft - 2) * 4));
    cooldownBoxEl.hidden = false;
    cooldownLblEl.textContent = `Chat cooldown: ${waitSec}s`;
    cooldownBarEl.style.transform = `scaleX(${Math.min(1, waitSec / 12).toFixed(3)})`;
  }

  function copyChatLog() {
    const out = document.getElementById("chatOut");
    if (!out) { safeToast("No chat messages to copy yet."); return; }
    const rows = Array.from(out.getElementsByClassName("chat-item")).map((el) => {
      const t = el.getAttribute("data-sh-t");
      const s = String(el.textContent || "").replace(/\s+/g, " ").trim();
      return s ? (t ? `[${t}] ` : "") + s : "";
    }).filter(Boolean);
    if (!rows.length) { safeToast("No chat messages to copy yet."); return; }
    const text = rows.join("\n");
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).catch(() => {});
    }
    safeToast(`Copied ${rows.length} chat line${rows.length === 1 ? "" : "s"}.`, { type: "ok" });
  }

  if (typeof document.addEventListener === "function") {
    document.addEventListener("input", (ev) => {
      if (ev.target && ev.target.id === "chatIn") updateMentions(ev.target);
    }, true);
    document.addEventListener("keydown", (ev) => {
      if (!window.__shMentionsOpen()) return;
      if (ev.key === "ArrowDown" || ev.key === "ArrowUp") {
        ev.preventDefault();
        ev.stopPropagation();
        mentionSel = (mentionSel + (ev.key === "ArrowDown" ? 1 : mentionRows.length - 1)) % mentionRows.length;
        Array.from(mentionListEl.children).forEach((el, i) => el.setAttribute("aria-selected", i === mentionSel ? "true" : "false"));
      } else if (ev.key === "Tab" || ev.key === "Enter") {
        ev.preventDefault();
        ev.stopPropagation();
        pickMention(mentionSel);
      } else if (ev.key === "Escape") {
        ev.preventDefault();
        ev.stopPropagation();
        closeMentions();
      }
    }, true);
    document.addEventListener("visibilitychange", () => {
      if (!document.hidden) clearTabTitle();
    });
    document.addEventListener("click", (ev) => {
      const el = ev.target && ev.target.closest ? ev.target.closest(".sh-chat-code") : null;
      if (!el) return;
      ev.preventDefault();
      ev.stopPropagation();
      const kind = el.dataset.shKind;
      const val = el.dataset.shVal || "";
      if (kind === "game") {
        if (window.confirm(`Join match code ${val}?`)) joinGameCode(val);
      } else if (kind === "friend") {
        if (window.confirm(`Send friend request to ${val}?`)) {
          try {
            if (window.extern && window.extern.friends && typeof window.extern.friends.sendRequest === "function") {
              window.extern.friends.sendRequest(val);
              safeToast(`Friend request sent to ${val}.`, { type: "ok" });
            }
          } catch (_) {}
        }
      } else if (kind === "crosshair" && window.__shCrosshairCodes) {
        try {
          window.__shCrosshairCodes.applyCode(val);
          safeToast("Imported crosshair code from chat!", { type: "ok" });
        } catch (err) {
          safeToast(String(err.message || err), { type: "err" });
        }
      }
    }, true);
  }

  window.__shPoll(() => {
    ensureChatObserver();
    syncCooldownBar();
  }, 1000, { inMatch: true });

  R.registerMod({
    id: CHAT_ID,
    section: "automation",
    name: "Chat Enhancer",
    description: "Long chat history, timestamps, @player autocomplete, mention chime, cooldown bar & clickable game/friend/crosshair codes.",
    defaultEnabled: true,
    defaultBind: "",
    settings: [
      { key: "longHistory", label: "Long Chat History", type: "bool", def: true },
      { key: "historyLimit", label: "Chat History Limit", type: "range", min: 50, max: 1000, step: 50, def: 500 },
      { key: "timestamps", label: "Chat Timestamps (When Paused)", type: "bool", def: true },
      { key: "mentions", label: "@Player Autocomplete & Mentions", type: "bool", def: true },
      { key: "mentionPing", label: "Mention Ping Chime", type: "bool", def: true },
      { key: "pingVolume", label: "Mention Ping Volume (%)", type: "range", min: 0, max: 100, step: 5, def: 80 },
      { key: "atOnly", label: "Ping Only for @Name", type: "bool", def: false },
      { key: "chatCooldown", label: "Chat Cooldown Countdown", type: "bool", def: true },
      { key: "clickableCodes", label: "Clickable Game, Friend & Crosshair Codes", type: "bool", def: true }
    ],
    onEnable() { applyChatCss(); ensureChatObserver(); },
    onDisable() { applyChatCss(); ensureChatObserver(); closeMentions(); },
    onSettingChange() { applyChatCss(); },
    renderCustomPanel(container) {
      const wrap = document.createElement("div");
      wrap.className = "sh-subpanel";
      wrap.innerHTML = `<button type="button" class="sh-btn sh-btn-sm sh-btn-gold" id="sh-copy-chat-btn">Copy Chat Log</button>`;
      container.appendChild(wrap);
      wrap.querySelector("#sh-copy-chat-btn").onclick = copyChatLog;
    }
  });

  // ===========================================================================
  // 5. Inventory Favorites & Collection Counter (shell_helper, ON by default)
  // ===========================================================================
  const INV_ID = "inventory-favorites";
  const FAV_KEY = "sh-fav-items-v1";
  const INV_KINDS = [
    ["hats", "Hats"],
    ["stamps", "Stamps"],
    ["primaryWeapons", "Primary Guns"],
    ["secondaryWeapons", "Secondary Guns"],
    ["grenades", "Grenades"],
    ["melee", "Melee"]
  ];

  function getFavSet() {
    const arr = window.__shLSJson(FAV_KEY, []);
    return new Set(Array.isArray(arr) ? arr : []);
  }
  function saveFavSet(set) {
    window.__shLSWrite(FAV_KEY, JSON.stringify(Array.from(set)), "inv.favs");
  }
  function toggleFavId(id) {
    const set = getFavSet();
    if (set.has(id)) set.delete(id);
    else set.add(id);
    saveFavSet(set);
    return set.has(id);
  }

  function computeCollectionStats() {
    try {
      const ex = window.extern;
      const cat = ex && ex.catalog;
      if (!cat || typeof ex.isItemOwned !== "function") return null;
      const kinds = [];
      let owned = 0;
      let total = 0;
      for (const [prop, label] of INV_KINDS) {
        const list = cat[prop];
        if (!Array.isArray(list)) continue;
        let o = 0;
        let t = 0;
        for (const it of list) {
          if (!it) continue;
          t++;
          if (it.unlock === "default" || ex.isItemOwned(it)) o++;
        }
        kinds.push({ label, owned: o, total: t });
        owned += o;
        total += t;
      }
      return total > 0 ? { kinds, owned, total } : null;
    } catch (_) {
      return null;
    }
  }

  let favHookInstalled = false;
  function refreshEquipGrid() {
    try {
      const es = window.vueApp && window.vueApp.$refs && window.vueApp.$refs.equipScreen;
      if (es && es.equip && typeof es.populateItemGridWithType === "function") {
        es.populateItemGridWithType(es.equip.selectedItemType);
      }
    } catch (_) {}
  }

  function installFavHook() {
    if (favHookInstalled) return;
    try {
      const es = window.vueApp && window.vueApp.$refs && window.vueApp.$refs.equipScreen;
      if (!es || typeof es.populateItemGrid !== "function") return;
      favHookInstalled = true;
      const orig = es.populateItemGrid;
      es.populateItemGrid = function (items, ...rest) {
        try {
          const mod = R.getMod(INV_ID);
          if (mod && mod.enabled && Array.isArray(items)) {
            const isInv = !window.vueData || (window.vueData.equipMode && this.currentEquipMode === window.vueData.equipMode.inventory);
            if (isInv) {
              const favs = getFavSet();
              if (mod.values.favoritesOnly) {
                items = items.filter((it) => it && favs.has(it.id));
              } else if (mod.values.favoritesFirst) {
                items = items.slice().sort((a, b) => {
                  const fa = a && favs.has(a.id) ? 1 : 0;
                  const fb = b && favs.has(b.id) ? 1 : 0;
                  return fb - fa;
                });
              }
            }
          }
        } catch (_) {}
        return orig.call(this, items, ...rest);
      };
    } catch (_) {}
  }

  function syncInventoryStars() {
    const mod = R.getMod(INV_ID);
    if (!mod || !mod.enabled || !mod.values.showStars) {
      document.querySelectorAll(".sh-inv-star").forEach((el) => el.remove());
      return;
    }
    if (document.pointerLockElement) return;
    installFavHook();
    setStyleTag(
      "sh-inv-fav-css",
      ".sh-inv-star{position:absolute;top:4px;right:4px;z-index:25;width:22px;height:22px;padding:0;border:0;border-radius:50%;background:rgba(0,0,0,0.45);display:flex;align-items:center;justify-content:center;cursor:pointer;}" +
      ".sh-inv-star:hover{transform:scale(1.12);background:rgba(0,0,0,0.68);}"
    );
    const grids = document.querySelectorAll("#item_grid, .equip_grid");
    let grid = null;
    for (let i = 0; i < grids.length; i++) {
      const r = grids[i].getBoundingClientRect ? grids[i].getBoundingClientRect() : null;
      if (r && r.width > 4 && r.height > 4) { grid = grids[i]; break; }
    }
    if (!grid) return;
    const es = window.vueApp && window.vueApp.$refs && window.vueApp.$refs.equipScreen;
    const showing = (es && es.equip && es.equip.showingItems) || [];
    const favs = getFavSet();
    const tips = grid.querySelectorAll(".tool-tip");
    tips.forEach((tip, i) => {
      const item = showing[i];
      const tile = tip.querySelector(".grid-item") || tip;
      if (!item || item.id == null) return;
      if (tile.style && (typeof getComputedStyle === "function" ? getComputedStyle(tile).position === "static" : !tile.style.position)) {
        tile.style.position = "relative";
      }
      let btn = tile.querySelector(".sh-inv-star");
      if (!btn) {
        btn = document.createElement("button");
        btn.type = "button";
        btn.className = "sh-inv-star";
        btn.addEventListener("click", (ev) => {
          ev.preventDefault();
          ev.stopPropagation();
          const on = toggleFavId(Number(btn.dataset.itemId));
          btn.innerHTML = starSvg(on);
          const m = R.getMod(INV_ID);
          if (m && (m.values.favoritesOnly || m.values.favoritesFirst)) refreshEquipGrid();
        }, true);
        tile.appendChild(btn);
      }
      btn.dataset.itemId = String(item.id);
      const isFav = favs.has(item.id);
      if (btn.dataset.on !== String(isFav)) {
        btn.dataset.on = String(isFav);
        btn.title = isFav ? "Remove from favorites" : "Add to favorites";
        btn.innerHTML = starSvg(isFav);
      }
    });
  }

  function starSvg(filled) {
    return filled
      ? '<svg viewBox="0 0 24 24" width="14" height="14"><path fill="#fbbf24" stroke="#92400e" stroke-width="1.2" d="M12 2l3.09 6.26L22 9.27l-5 4.87L18.18 21 12 17.27 5.82 21 7 14.14l-5-4.87 6.91-1.01z"/></svg>'
      : '<svg viewBox="0 0 24 24" width="14" height="14"><path fill="rgba(0,0,0,0.2)" stroke="#fff" stroke-width="1.5" d="M12 2l3.09 6.26L22 9.27l-5 4.87L18.18 21 12 17.27 5.82 21 7 14.14l-5-4.87 6.91-1.01z"/></svg>';
  }

  window.__shPoll(syncInventoryStars, 1200);

  R.registerMod({
    id: INV_ID,
    section: "shell_helper",
    name: "Inventory Favorites & Collection Counter",
    description: "Star favorite items, filter or sort favorites first, and view your collection completion breakdown.",
    defaultEnabled: true,
    defaultBind: "",
    settings: [
      { key: "showStars", label: "Show Favorite Stars", type: "bool", def: true },
      { key: "favoritesOnly", label: "Only Show Favorites", type: "bool", def: false },
      { key: "favoritesFirst", label: "Sort Favorites First", type: "bool", def: false }
    ],
    onEnable() { syncInventoryStars(); refreshEquipGrid(); },
    onDisable() { syncInventoryStars(); refreshEquipGrid(); },
    onSettingChange() { syncInventoryStars(); refreshEquipGrid(); },
    renderCustomPanel(container) {
      const wrap = document.createElement("div");
      wrap.className = "sh-subpanel";
      const stats = computeCollectionStats();
      if (!stats) {
        wrap.innerHTML = `<div style="font-size:11.5px;color:#94a3b8;">Collection progress will appear once the game catalog finishes loading.</div>`;
      } else {
        const pct = Math.round((stats.owned / stats.total) * 100);
        const rows = stats.kinds.map((k) => {
          const kp = k.total ? Math.round((k.owned / k.total) * 100) : 0;
          return `
            <div style="margin-bottom:6px;">
              <div style="display:flex;justify-content:space-between;font-size:11.5px;"><span>${k.label}</span><b>${k.owned} / ${k.total}</b></div>
              <div style="height:5px;border-radius:4px;background:rgba(255,255,255,0.08);overflow:hidden;margin-top:2px;"><div style="height:100%;width:${kp}%;background:#38bdf8;"></div></div>
            </div>`;
        }).join("");
        wrap.innerHTML = `
          <div style="font-size:11px;font-weight:800;color:#94a3b8;text-transform:uppercase;margin-bottom:6px;">Collection Progress (${stats.owned} / ${stats.total} · ${pct}%)</div>
          ${rows}
          <div style="font-size:10.5px;color:#94a3b8;margin-top:4px;">Starred favorites: ${getFavSet().size}</div>
        `;
      }
      container.appendChild(wrap);
    }
  });

  // ===========================================================================
  // 6. Account Guard (performance, ON by default)
  // ===========================================================================
  const GUARD_ID = "account-guard";
  const GUARD_METHODS = ["updateEmail", "verifyBeforeUpdateEmail", "updatePassword"];
  let guardUser = null;
  let guardHooks = [];
  let guardUnlockedUntil = 0;
  let guardStatus = "Waiting for sign-in";

  function guardIsEnabled() {
    const mod = R.getMod(GUARD_ID);
    return !!(mod && mod.enabled);
  }
  function guardIsUnlocked() {
    if (guardUnlockedUntil && Date.now() >= guardUnlockedUntil) guardUnlockedUntil = 0;
    return !!guardUnlockedUntil;
  }

  function detachGuard() {
    if (guardUser) {
      for (const h of guardHooks) {
        try {
          if (guardUser[h.name] === h.wrapper) {
            if (h.own) Object.defineProperty(guardUser, h.name, h.own);
            else delete guardUser[h.name];
          }
        } catch (_) {}
      }
    }
    guardHooks = [];
    guardUser = null;
  }

  function checkGuard() {
    if (!guardIsEnabled()) {
      detachGuard();
      guardStatus = "Off";
      return guardStatus;
    }
    guardIsUnlocked();
    const sdk = window.firebase;
    if (!sdk || typeof sdk.auth !== "function") {
      guardStatus = "Waiting for Firebase";
      return guardStatus;
    }
    let user = null;
    try {
      const auth = sdk.auth();
      user = auth && auth.currentUser ? auth.currentUser : null;
    } catch (_) {
      guardStatus = "Firebase unavailable";
      return guardStatus;
    }
    if (user !== guardUser) {
      detachGuard();
      guardUser = user;
    }
    if (!user) {
      guardStatus = "Waiting for sign-in";
      return guardStatus;
    }
    let guardedCount = 0;
    for (const name of GUARD_METHODS) {
      let existing = guardHooks.find((h) => h.name === name);
      if (!existing && typeof user[name] === "function") {
        const original = user[name];
        const own = Object.getOwnPropertyDescriptor(user, name);
        const wrapper = function () {
          if (!guardIsEnabled() || guardIsUnlocked()) return original.apply(this, arguments);
          safeToast(`Account Guard blocked ${name}() call.`, { type: "err", ms: 4000 });
          return Promise.reject(new Error(`Account Guard blocked ${name}`));
        };
        try {
          Object.defineProperty(user, name, own ? { value: wrapper } : { value: wrapper, configurable: true, writable: true });
          existing = { name, own, wrapper };
          guardHooks.push(existing);
        } catch (_) {}
      }
      if (existing && user[name] === existing.wrapper) guardedCount++;
    }
    if (guardIsUnlocked()) {
      const d = new Date(guardUnlockedUntil);
      guardStatus = `Unlocked until ${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
    } else if (guardedCount === GUARD_METHODS.length) {
      guardStatus = "Active: email & password changes blocked";
    } else {
      guardStatus = `Guarding ${guardedCount}/${GUARD_METHODS.length} methods`;
    }
    return guardStatus;
  }

  window.__shPoll(checkGuard, 3000);

  window.__shAccountGuard = {
    isEnabled: guardIsEnabled,
    isUnlocked: guardIsUnlocked,
    status: () => checkGuard()
  };

  R.registerMod({
    id: GUARD_ID,
    section: "performance",
    name: "Account Guard",
    description: "Blocks unauthorized email and password changes on the active Firebase session from external scripts.",
    defaultEnabled: true,
    defaultBind: "",
    settings: [
      { key: "unlockMinutes", label: "Temporary Unlock Duration", type: "select", options: [{ v: "1", l: "1 min" }, { v: "3", l: "3 min" }, { v: "5", l: "5 min" }], def: "3" }
    ],
    onEnable: checkGuard,
    onDisable() { guardUnlockedUntil = 0; detachGuard(); guardStatus = "Off"; },
    renderCustomPanel(container, mod) {
      const wrap = document.createElement("div");
      wrap.className = "sh-subpanel";
      const render = () => {
        const st = checkGuard();
        const unlocked = guardIsUnlocked();
        wrap.innerHTML = `
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
            <div style="font-size:11.5px;color:${unlocked ? "#fcd34d" : "#86efac"};font-weight:700;">${st}</div>
            <button type="button" class="sh-btn sh-btn-sm ${unlocked ? "sh-btn-gold" : ""}" id="sh-ag-toggle">${unlocked ? "Relock Now" : "Temporary Unlock"}</button>
          </div>
        `;
        wrap.querySelector("#sh-ag-toggle").onclick = () => {
          if (guardIsUnlocked()) {
            guardUnlockedUntil = 0;
            safeToast("Account Guard relocked.", { type: "ok" });
          } else {
            const mins = Math.max(1, Math.min(5, Number(mod.values.unlockMinutes) || 3));
            if (!window.confirm(`Allow email and password changes for ${mins} minute${mins === 1 ? "" : "s"}?`)) return;
            guardUnlockedUntil = Date.now() + mins * 60000;
            safeToast(`Account Guard unlocked for ${mins} min.`, { type: "warn" });
          }
          render();
        };
      };
      render();
      container.appendChild(wrap);
    }
  });
})();
