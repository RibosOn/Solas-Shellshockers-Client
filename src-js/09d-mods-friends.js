// 09d-mods-friends.js — Custom Friends Chat Tab (credits to saad)

(function () {
  "use strict";

  const R = window.ShellHelperRegistry;

  // === Exact Shell Shockers | Friends code (credits to saad) ===
  var pageWindow = typeof unsafeWindow !== "undefined" ? unsafeWindow : window;
  function waitForElement(selector) {
    return new Promise((resolve) => {
      const intervalId = setInterval(() => {
        const element = document.getElementById(selector);
        if (element) {
          console.dir(`found: ${element}`);
          clearInterval(intervalId);
          resolve(element);
        }
      }, 100);
    });
  }
  var STYLE_ID = "shell-chat-styles";
  var CHAT_ID = "shell-chat-panel";
  var cfg = {
    activeFriend: null,
    chat: null,
    ws: null,
    registered: false
  };
  var WS_URL = "wss://188.245.41.10";
  var notificationAudioContext = null;
  var lastNotificationSoundAt = 0;
  function unlockNotificationSound() {
    try {
      notificationAudioContext ??= new AudioContext();
      if (notificationAudioContext.state === "suspended") notificationAudioContext.resume().catch(() => {});
    } catch (error) {
      console.warn("Could not initialise notification sound:", error);
    }
  }
  function playNotificationSound() {
    unlockNotificationSound();
    const ctx = notificationAudioContext;
    if (!ctx || ctx.state !== "running") return;
    const nowMs = Date.now();
    if (nowMs - lastNotificationSoundAt < 600) return;
    lastNotificationSoundAt = nowMs;
    const now = ctx.currentTime;
    const oscillator = ctx.createOscillator();
    const volume = ctx.createGain();
    oscillator.type = "sine";
    oscillator.frequency.setValueAtTime(880, now);
    oscillator.frequency.setValueAtTime(660, now + 0.12);
    volume.gain.setValueAtTime(1e-4, now);
    volume.gain.exponentialRampToValueAtTime(0.15, now + 0.02);
    volume.gain.exponentialRampToValueAtTime(1e-4, now + 0.3);
    oscillator.connect(volume);
    volume.connect(ctx.destination);
    oscillator.start(now);
    oscillator.stop(now + 0.3);
  }
  var unreadCounts = new Map();
  var BADGE_STYLE_ID = "shellchat-badge-style";
  function addBadgeCSS() {
    if (document.getElementById(BADGE_STYLE_ID)) return;
    const style = document.createElement("style");
    style.id = BADGE_STYLE_ID;
    style.textContent = `
        .friend-chat { position: relative; }

        /* The game clips table cells, which would cut the badge off */
        .friends-table td.friend-actions { overflow: visible; }

        .friend-chat-unread,
        .shellchat-unread-total {
            position: absolute;
            top: -.3em;
            min-width: 1.3em;
            height: 1.3em;
            padding: 0 .2em;
            border-radius: .65em;
            background: var(--ss-red0);
            color: var(--ss-white);
            font: 700 .7em/1.3em Nunito, sans-serif;
            text-align: center;
            text-shadow: none;
            pointer-events: none;
        }

        .friend-chat-unread { right: -.5em; }

        /* Top left: the game uses top right for requests, bottom left for invites */
        .shellchat-unread-total { left: -.3em; }
    `;
    document.head.appendChild(style);
  }
  function setBadge(button, className, count) {
    let badge = button.querySelector(`.${className}`);
    if (count <= 0) {
      badge?.remove();
      return;
    }
    addBadgeCSS();
    if (!badge) {
      badge = document.createElement("span");
      badge.className = className;
      button.appendChild(badge);
    }
    const label = count > 99 ? "99+" : String(count);
    if (badge.textContent !== label) badge.textContent = label;
  }
  function syncUnreadBadge(button, friendId) {
    button.dataset.friendId = String(friendId);
    setBadge(button, "friend-chat-unread", unreadCounts.get(friendId) ?? 0);
    updateMainBadge();
  }
  function updateMainBadge() {
    const total = [...unreadCounts.values()].reduce((sum, count) => sum + count, 0);
    document.querySelectorAll(".btn-peeps").forEach((button) => {
      setBadge(button, "shellchat-unread-total", total);
    });
  }
  function updateFriendBadges() {
    document.querySelectorAll(".friend-chat[data-friend-id]").forEach((button) => {
      const id = Number(button.dataset.friendId);
      setBadge(button, "friend-chat-unread", unreadCounts.get(id) ?? 0);
    });
  }
  function incrementUnread(friendId) {
    unreadCounts.set(friendId, (unreadCounts.get(friendId) ?? 0) + 1);
    updateFriendBadges();
    updateMainBadge();
    playNotificationSound();
  }
  function clearUnread(friendId) {
    unreadCounts.delete(friendId);
    updateFriendBadges();
    updateMainBadge();
  }
  function addMessage({ author, content, own = false }) {
    const current = getChat();
    if (!current) return;
    const list = current.messages;
    list.querySelector(".friends-status")?.remove();
    const follow = own || list.scrollHeight - list.scrollTop - list.clientHeight < 60;
    const last = list.lastElementChild;
    const key = `${own}:${author}`;
    const message = document.createElement("div");
    message.className = "sc-message" + (own ? " own" : "");
    if (last?.dataset.key === key) message.classList.add("grouped");
    message.dataset.key = key;
    const name = document.createElement("span");
    name.className = "sc-message-author";
    name.textContent = author;
    const body = document.createElement("span");
    body.className = "sc-message-content";
    body.textContent = content;
    message.append(name, body);
    list.appendChild(message);
    if (follow) list.scrollTop = list.scrollHeight;
  }
  function emit(type, detail) {
    window.dispatchEvent(new CustomEvent(type, { detail }));
  }
  function openChat(friend) {
    const current = getChat();
    if (!current) return;
    cfg.activeFriend = friend;
    clearUnread(Number(friend.id));
    current.element.hidden = false;
    restorePosition(current.element);
    current.input.disabled = false;
    current.send.disabled = false;
    current.messages.replaceChildren();
    current.status.textContent = "Conversation with " + friend.name + " · credits to saad";
    current.input.focus();
    try { pageWindow.BAWK && pageWindow.BAWK.play("ui_popupopen"); } catch (_) {}
    emit("shellchat:open", {
      friendId: friend.id,
      friendName: friend.name
    });
  }
  function startObserver() {
    const observer = new MutationObserver((mutations) => {
      if (mutations.some((m) => [...m.addedNodes].some((n) => n.nodeType === 1 && (n.matches(".friend-row") || n.querySelector(".friend-row"))))) {
        const popup = document.querySelector("#friendsPopup");
        if (popup) installButtons(popup);
      }
    });
    const startObservingPopup = () => {
      const popup = document.querySelector("#friendsPopup");
      if (!popup) return false;
      installButtons(popup);
      observer.observe(popup, {
        childList: true,
        subtree: true
      });
      return true;
    };
    if (!startObservingPopup()) {
      if (typeof window.__shPoll === "function") {
        const stopPoll = window.__shPoll(() => {
          if (startObservingPopup()) stopPoll();
        }, 1200);
      } else {
        const tid = setInterval(() => {
          if (startObservingPopup()) clearInterval(tid);
        }, 1200);
      }
    }
  }
  var pendingMessages = [];
  function connectWS() {
    if (cfg.ws && (cfg.ws.readyState === WebSocket.OPEN || cfg.ws.readyState === WebSocket.CONNECTING)) return;
    cfg.ws = new WebSocket(`${WS_URL}/`);
    cfg.ws.addEventListener("open", () => {
      console.log("WS OPENED");
    });
    cfg.ws.addEventListener("message", handleMessage);
    cfg.ws.addEventListener("close", () => {
      console.log("WS CLOSED");
      cfg.registered = false;
    });
    cfg.ws.addEventListener("error", (e) => {
      console.error(e);
    });
  }
  function handleMessage(ev) {
    try {
      let data = JSON.parse(ev.data);
      console.log("server", data);
      switch (data.type) {
        case "connected":
          cfg.ws?.send(JSON.stringify({
            type: "register",
            playerId: pageWindow.vueData.id,
            display_name: pageWindow.vueData.friends?.profile?.display_name ?? pageWindow.vueData.id.toString()
          }));
          break;
        case "registered":
          cfg.registered = true;
          flushMessages();
          break;
        case "message":
          emit("shellchat:incoming", {
            friendId: data.message.senderId,
            content: data.message.content
          });
          break;
        case "message_sent":
          emit("shellchat:sent", {
            content: data.message.content,
            friendId: data.message.receiverId
          });
          break;
        case "history":
          emit("shellchat:history", {
            friendId: data.friendId,
            messages: data.messages
          });
          break;
      }
    } catch (e) {
      console.log(e);
      return;
    }
  }
  pageWindow.addEventListener("shellchat:send", (event) => {
    const { friendId, content } = event.detail;
    if (!friendId || !content.trim()) return;
    pendingMessages.push({
      receiverId: friendId,
      content: content.trim()
    });
    connectWS();
    flushMessages();
    try { pageWindow.BAWK && pageWindow.BAWK.play("ui_click"); } catch (_) {}
  });
  pageWindow.addEventListener("shellchat:sent", (event) => {
    const { content } = event.detail;
    addMessage({
      author: "You",
      content,
      own: true
    });
  });
  pageWindow.addEventListener("shellchat:open", (event) => {
    const { friendId } = event.detail;
    connectWS();
    getHistory(friendId);
  });
  pageWindow.addEventListener("shellchat:history", (event) => {
    const { friendId, messages } = event.detail;
    if (cfg.activeFriend?.id !== friendId) return;
    const friend = getFriend(friendId);
    const chat = getChat();
    if (!chat) return;
    chat.messages.replaceChildren();
    if (messages.length === 0) {
      chat.messages.textContent = "No messages yet. Say hello!";
      return;
    }
    for (const message of messages) {
      const own = message.senderId === pageWindow.vueData.id;
      addMessage({
        author: own ? "You" : friend?.nickname || friend?.display_name || "Friend",
        content: message.content,
        own
      });
    }
  });
  pageWindow.addEventListener("shellchat:incoming", (event) => {
    const { content, friendId } = event.detail;
    const current = getChat();
    if (String(cfg.activeFriend?.id) === String(friendId) && current !== null && !current.element.hidden) {
      const friend = getFriend(friendId);
      addMessage({
        author: friend?.nickname || friend?.display_name || `Friend ${friendId}`,
        content,
        own: false
      });
      return;
    }
    incrementUnread(Number(friendId));
  });
  function flushMessages() {
    if (!cfg.ws || cfg.ws.readyState !== 1 || !cfg.registered) return;
    while (pendingMessages.length > 0) {
      const message = pendingMessages.shift();
      if (!message?.receiverId) return;
      const friend = getFriend(message?.receiverId);
      cfg.ws.send(JSON.stringify({
        type: "sendMessage",
        content: message?.content.trim(),
        receiverId: message?.receiverId,
        name: friend?.display_name ?? String(message?.receiverId),
        myName: pageWindow.vueData.friends?.profile?.display_name
      }));
    }
  }
  function getHistory(id) {
    if (!cfg.ws || cfg.ws.readyState !== WebSocket.OPEN || !cfg.registered) return;
    cfg.ws.send(JSON.stringify({
      type: "getHistory",
      receiverId: id
    }));
  }
  function getFriend(id) {
    return pageWindow.vueData?.friends?.friends?.find((a) => a.friend_id === id);
  }
  function buildUI() {
    addCSS();
    buildPanel();
    startObserver();
    connectWS();
    installButtons(pageWindow.document);
  }
  function addCSS() {
    if (document.getElementById("shell-chat-styles")) return;
    const style = document.createElement("style");
    style.id = STYLE_ID;
    const c = `#${CHAT_ID}`;
    style.textContent = `
	#friendsPopup .friend-chat { margin-left: 4px; }

	/* The game sets font-size on every element (*), so sizes here are relative to that */
	${c} {
		position: fixed; right: 24px; bottom: 24px; z-index: 100000;
		width: 20em; height: 24em;
		min-width: 260px; min-height: 260px;
		max-width: calc(100vw - 20px); max-height: calc(100vh - 20px);
		display: flex; flex-direction: column; gap: var(--ss-space-md);
		margin: 0; padding: var(--ss-space-lg);
		overflow: hidden; resize: both; text-align: left;
		color: var(--ss-white); font-family: Nunito, sans-serif;
		background: var(--ss-popupbackground);
		border: var(--ss-common-border-width) solid var(--ss-blue5);
		border-radius: var(--ss-space-md);
		box-shadow: var(--ss-box-shadow-1);
	}
	${c}[hidden] { display: none; }

	${c} .sc-header {
		position: relative; flex-shrink: 0; padding: 0 2em; text-align: center;
		cursor: grab; user-select: none; touch-action: none;
	}
	${c} .sc-header:active { cursor: grabbing; }
	${c} .sc-title {
		margin: 0; font-size: 1.3em; line-height: 1.2;
		color: var(--ss-white); text-shadow: var(--ss-box-shadow-2);
	}
	${c} .sc-status { font-size: .65em; font-weight: 700; }
	${c} .sc-close { top: 0; right: -.3em; cursor: pointer; }
	${c} .sc-close i { font-size: 1.4em; }

	${c} .sc-messages {
		flex: 1; min-height: 0; overflow-y: auto;
		display: flex; flex-direction: column; gap: var(--ss-space-md);
		padding: var(--ss-space-md);
		background: var(--ss-blue4); border-radius: var(--ss-space-sm);
	}
	${c} .friends-status { margin: auto; text-align: center; font-weight: 700; }

	${c} .sc-message {
		align-self: flex-start; max-width: 85%; flex-shrink: 0;
		padding: var(--ss-space-sm) var(--ss-space-md);
		background: var(--ss-blue6); color: var(--ss-blue5);
		border-radius: var(--ss-space-md);
		box-shadow: none; text-shadow: none;
	}
	${c} .sc-message.own {
		align-self: flex-end;
		background: var(--ss-yolk); color: var(--ss-blue5);
	}
	${c} .sc-message.grouped { margin-top: calc(-1 * var(--ss-space-sm)); }
	${c} .sc-message-author {
		display: block; font-size: .65em; font-weight: 800; color: var(--ss-blue5); text-shadow: none;
	}
	${c} .sc-message.grouped .sc-message-author { display: none; }
	${c} .sc-message-content {
		display: block; font-size: .8em; font-weight: 700; line-height: 1.35;
		white-space: pre-wrap; overflow-wrap: anywhere;
	}

	${c} .sc-form {
		display: flex; align-items: stretch; gap: var(--ss-space-md);
		flex-shrink: 0; margin: 0;
	}
	${c} .sc-input { flex: 1; min-width: 0; margin: 0 !important; font-size: .8em; }
	${c} .sc-send { margin: 0; min-width: 5em; font-size: .8em; }
	`;
    document.head.appendChild(style);
  }
  function buildPanel() {
    const panel = document.createElement("section");
    panel.id = CHAT_ID;
    panel.hidden = true;
    panel.innerHTML = `
      <div class="sc-header">
        <h3 class="sc-title">FRIEND CHAT</h3>
        <div class="sc-status">Chat is ready. · credits to saad</div>
        <button class="popup_close clickme roundme_sm sc-close" type="button"
                title="Close chat" aria-label="Close chat">
          <i class="fas fa-times text_white"></i>
        </button>
      </div>
      <div class="sc-messages v_scroll" aria-live="polite">
        <div class="friends-status">Select a friend to start chatting.</div>
      </div>
      <form class="sc-form">
        <input class="ss_field sc-input" type="text" maxlength="4000"
               placeholder="Write a message..." aria-label="Message"
               autocomplete="off" disabled>
        <button class="ss_button btn_green bevel_green sc-send"
                type="submit" disabled>Send</button>
      </form>
    `;
    const refs = {
      element: panel,
      input: panel.querySelector(".sc-input"),
      send: panel.querySelector(".sc-send"),
      messages: panel.querySelector(".sc-messages"),
      status: panel.querySelector(".sc-status")
    };
    panel.querySelector(".sc-close")?.addEventListener("click", () => {
      panel.hidden = true;
      cfg.activeFriend = null;
      try { pageWindow.BAWK && pageWindow.BAWK.play("ui_popupclose"); } catch (_) {}
    });
    panel.querySelector(".sc-form")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const content = refs.input?.value?.trim();
      if (!content || !cfg.activeFriend) return;
      const friend = getFriend(cfg.activeFriend.id);
      emit("shellchat:send", {
        friendId: cfg.activeFriend.id,
        content,
        displayName: friend?.display_name ?? String(cfg.activeFriend.id)
      });
      refs.input.value = "";
    });
    return refs;
  }
  var POSITION_KEY = "shellchat-position";
  function placePanel(panel, left, top) {
    const maxLeft = Math.max(0, window.innerWidth - panel.offsetWidth);
    const maxTop = Math.max(0, window.innerHeight - panel.offsetHeight);
    panel.style.left = `${Math.min(Math.max(0, left), maxLeft)}px`;
    panel.style.top = `${Math.min(Math.max(0, top), maxTop)}px`;
    panel.style.right = "auto";
    panel.style.bottom = "auto";
  }
  function savePosition(panel) {
    const { left, top } = panel.getBoundingClientRect();
    try {
      localStorage.setItem(POSITION_KEY, JSON.stringify({
        left,
        top
      }));
    } catch {}
  }
  function restorePosition(panel) {
    try {
      const saved = JSON.parse(localStorage.getItem(POSITION_KEY) ?? "null");
      if (Number.isFinite(saved?.left) && Number.isFinite(saved?.top)) placePanel(panel, saved.left, saved.top);
    } catch {}
  }
  function makePanelDraggable(panel) {
    const header = panel.querySelector(".sc-header");
    if (!header || header.dataset.dragReady) return;
    header.dataset.dragReady = "true";
    let activePointer = null;
    let offsetX = 0;
    let offsetY = 0;
    header.addEventListener("pointerdown", (event) => {
      if (event.target instanceof Element && event.target.closest("button")) return;
      if (event.button !== 0) return;
      const rect = panel.getBoundingClientRect();
      placePanel(panel, rect.left, rect.top);
      offsetX = event.clientX - rect.left;
      offsetY = event.clientY - rect.top;
      activePointer = event.pointerId;
      header.setPointerCapture(event.pointerId);
      header.style.cursor = "grabbing";
      event.preventDefault();
    });
    header.addEventListener("pointermove", (event) => {
      if (activePointer !== event.pointerId) return;
      placePanel(panel, event.clientX - offsetX, event.clientY - offsetY);
    });
    const stopDragging = (event) => {
      if (activePointer !== event.pointerId) return;
      activePointer = null;
      header.style.cursor = "grab";
      savePosition(panel);
    };
    header.addEventListener("pointerup", stopDragging);
    header.addEventListener("pointercancel", stopDragging);
  }
  function getChat() {
    if (!cfg.chat || !cfg.chat.element.isConnected) {
      cfg.chat = buildPanel();
      document.body.appendChild(cfg.chat.element);
      makePanelDraggable(cfg.chat.element);
    }
    return cfg.chat;
  }
  function installButtons(root) {
    const popup = root.querySelector("#friendsPopup") ?? document.querySelector("#friendsPopup");
    if (!popup) return;
    cfg.chat = getChat();
    const friendsApi = pageWindow.extern?.friends;
    const friends = pageWindow.vueData?.friends?.friends;
    if (!Array.isArray(friends) || !friendsApi) return;
    const sortedFriends = friendsApi.sortRows(friends);
    const friendsBody = popup.querySelector(".friends-tab-body .friends-table tbody");
    if (!friendsBody) return;
    const rows = Array.from(friendsBody.querySelectorAll(":scope > .friend-row"));
    if (rows.length !== sortedFriends.length) {
      console.warn("Friends list mismatch:", {
        domRows: rows.length,
        dataRows: sortedFriends.length
      });
      return;
    }
    rows.forEach((row, index) => {
      const friendData = sortedFriends[index];
      if (!friendData || friendData.friend_id == null) return;
      const actions = row.querySelector(".friend-actions");
      if (!actions) return;
      if (actions.querySelector(".friend-chat")) return;
      const friend = {
        id: friendData.friend_id,
        name: friendsApi.label(friendData)
      };
      row.dataset.friendId = String(friendData.friend_id ?? friend.id);
      const button = document.createElement("button");
      button.type = "button";
      button.className = "friend-chat friend-invite clickme";
      button.title = `Chat with ${friend.name}`;
      button.setAttribute("aria-label", `Chat with ${friend.name}`);
      button.dataset.friendId = String(friend.id);
      button.innerHTML = "<i class=\"fas fa-comments\"></i>";
      syncUnreadBadge(button, friend.id);
      button.addEventListener("click", (e) => {
        e.preventDefault();
        e.stopPropagation();
        console.log("Opening friend chat:", {
          id: friend.id,
          name: friend.name,
          rowFriendId: row.dataset.friendId
        });
        openChat(friend);
      });
      actions.appendChild(button);
    });
  }
  waitForElement("crosshairContainer").then(() => {
    const interval = setInterval(() => {
      const vueData = pageWindow?.vueData;
      if (!vueData) return;
      if (typeof vueData?.id === "number") {
        clearInterval(interval);
        buildUI();
      }
    }, 500);
  });

  // Bridge for Solas Client custom Friends tab
  window.__shOpenFriendChat = function (friend) {
    if (!friend || friend.id == null) return;
    addCSS();
    if (typeof window.__shCloseGui === "function") {
      try { window.__shCloseGui(); } catch (_) {}
    }
    openChat({ id: friend.id, name: friend.name || String(friend.id) });
  };

  function getSortedFriends() {
    const list = pageWindow.vueData?.friends?.friends;
    if (!Array.isArray(list)) return [];
    const api = pageWindow.extern?.friends;
    if (api && typeof api.sortRows === "function") {
      try { return api.sortRows(list); } catch (_) {}
    }
    return list;
  }

  function friendLabel(f) {
    const api = pageWindow.extern?.friends;
    if (api && typeof api.label === "function") {
      try { return api.label(f); } catch (_) {}
    }
    return f.nickname || f.display_name || `Friend ${f.friend_id}`;
  }

  if (R) {
    R.registerMod({
      id: "sh-friends-chat",
      section: "friends",
      name: "Friends Chat",
      description: "Send direct messages to your Shell Shockers friends — credits to saad.",
      defaultEnabled: true,
      defaultBind: "",
      showInArray: false,
      renderCustomPanel(container) {
        const wrap = document.createElement("div");
        wrap.className = "sh-subpanel";
        wrap.innerHTML = `
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;padding:8px 10px;border-radius:7px;background:rgba(56,189,248,0.08);border:1px solid rgba(56,189,248,0.28);margin-bottom:10px;">
            <div>
              <div style="font-size:12px;font-weight:700;color:#7dd3fc;">Shell Shockers Friend Chat</div>
              <div style="font-size:11px;color:var(--solas-muted);">Direct messaging over friend relay · <b style="color:var(--solas-text);">credits to saad</b></div>
            </div>
            <span id="sh-fr-status" style="font-size:10.5px;font-family:'JetBrains Mono',monospace;padding:3px 8px;border-radius:999px;background:rgba(255,255,255,0.06);color:var(--solas-muted);">Checking...</span>
          </div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px;">
            <input id="sh-fr-search" class="sh-input" placeholder="Search friends..." style="flex:1;min-width:160px;">
            <button type="button" class="sh-btn sh-btn-sm" id="sh-fr-refresh">Refresh Friends</button>
            <button type="button" class="sh-btn sh-btn-sm sh-btn-gold" id="sh-fr-open-native">Open Friends Popup</button>
          </div>
          <div id="sh-fr-list" style="display:flex;flex-direction:column;gap:5px;max-height:320px;overflow-y:auto;"></div>
          <div style="margin-top:8px;font-size:10.5px;color:var(--solas-dim);text-align:right;">credits to saad</div>
        `;
        container.appendChild(wrap);

        const statusEl = wrap.querySelector("#sh-fr-status");
        const searchEl = wrap.querySelector("#sh-fr-search");
        const listEl = wrap.querySelector("#sh-fr-list");

        function updateStatus() {
          const totalUnread = [...unreadCounts.values()].reduce((s, c) => s + c, 0);
          const connected = cfg.ws && cfg.ws.readyState === WebSocket.OPEN && cfg.registered;
          statusEl.textContent = connected
            ? `Connected${totalUnread ? ` · ${totalUnread} unread` : ""}`
            : `Standby${totalUnread ? ` · ${totalUnread} unread` : ""}`;
          statusEl.style.color = connected ? "#4ade80" : "var(--solas-muted)";
        }

        function renderList() {
          updateStatus();
          const q = (searchEl.value || "").trim().toLowerCase();
          const friends = getSortedFriends().filter((f) => {
            if (!f || f.friend_id == null) return false;
            if (!q) return true;
            return friendLabel(f).toLowerCase().includes(q) || String(f.friend_id).includes(q);
          });
          listEl.innerHTML = "";
          if (!friends.length) {
            const empty = document.createElement("div");
            empty.style.cssText = "font-size:11.5px;color:var(--solas-muted);padding:12px;text-align:center;";
            empty.textContent = Array.isArray(pageWindow.vueData?.friends?.friends)
              ? "No friends match your search."
              : "Sign in on the Shell Shockers home menu to load your friends list.";
            listEl.appendChild(empty);
            return;
          }
          friends.forEach((f) => {
            const name = friendLabel(f);
            const unread = unreadCounts.get(Number(f.friend_id)) ?? 0;
            const row = document.createElement("div");
            row.style.cssText = "display:flex;align-items:center;justify-content:space-between;gap:8px;padding:7px 10px;border-radius:7px;background:rgba(255,255,255,0.03);border:1px solid var(--solas-border);";
            const info = document.createElement("div");
            info.style.cssText = "min-width:0;flex:1;";
            const nm = document.createElement("div");
            nm.style.cssText = "font-size:12.5px;font-weight:600;color:var(--solas-text);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;";
            nm.textContent = name;
            const meta = document.createElement("div");
            meta.style.cssText = "font-size:10.5px;color:var(--solas-muted);";
            meta.textContent = `ID: ${f.friend_id}${unread > 0 ? ` · ${unread} unread` : ""}`;
            info.append(nm, meta);

            const btn = document.createElement("button");
            btn.type = "button";
            btn.className = "sh-btn sh-btn-xs sh-btn-gold";
            btn.textContent = unread > 0 ? `Chat (${unread})` : "Chat";
            btn.onclick = () => window.__shOpenFriendChat({ id: f.friend_id, name });

            row.append(info, btn);
            listEl.appendChild(row);
          });
        }

        searchEl.addEventListener("input", renderList);
        wrap.querySelector("#sh-fr-refresh").onclick = () => {
          connectWS();
          renderList();
        };
        wrap.querySelector("#sh-fr-open-native").onclick = () => {
          if (typeof window.__shCloseGui === "function") window.__shCloseGui();
          const btn = document.querySelector(".btn-peeps");
          if (btn) btn.click();
          else if (window.__shToast) window.__shToast("Friends button not found yet — wait for home screen.", { type: "warn" });
        };

        renderList();
      }
    });
  }
})();
