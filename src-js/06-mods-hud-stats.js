// 06-mods-hud-stats.js — HUD & Stats (Lanrad's Stats Mod v3.0 Basis, Visual HUD Editor & Personal Records)

(function () {
  const R = window.ShellHelperRegistry;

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

  // ===========================================================================
  // PART A: LANRAD'S STATS MOD v3.0 ENGINE (Basis for all Match Stats)
  // ===========================================================================
  const matchStats = {}; // name -> { kills, deaths, team, color }
  let gameFeed = [];
  let matchStartTime = null;
  let finalLocked = false;
  let recording = false;
  let killObserver = null;
  let leaderboardEl = null;
  let leaderboardInterval = null;
  let liveEmbedInterval = null;
  let liveEmbedMessageId = window.__shLSRead("lanradEmbedMsgId", "") || null;
  let lastEmbedOkAt = Date.now();
  let consecutiveErrors = 0;
  let recentKillSigs = new Map(); // dedupe between #killTicker and Rust worker stream

  function ensurePlayer(name) {
    if (!name) return;
    if (!matchStats[name]) matchStats[name] = { kills: 0, deaths: 0, team: "NONE", color: "" };
  }

  function teamFromColor(color) {
    if (color === "rgb(0, 255, 255)") return "BLUE";
    if (color === "rgb(245, 62, 64)") return "RED";
    return "NONE";
  }

  function getMatchDuration() {
    if (!matchStartTime) return "00:00";
    const s = Math.floor((Date.now() - matchStartTime) / 1000);
    return `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
  }

  function logFeed(msg) {
    gameFeed.push(`[${new Date().toISOString()}] ${msg}`);
    if (gameFeed.length > 2500) gameFeed.shift();
  }

  function sortedPlayers() {
    return Object.entries(matchStats)
      .map(([name, s]) => {
        const kdr = s.deaths === 0 ? s.kills : s.kills / s.deaths;
        return { name, ...s, kdr };
      })
      .sort((a, b) => {
        if (b.kills !== a.kills) return b.kills - a.kills;
        if (a.deaths !== b.deaths) return a.deaths - b.deaths;
        if (b.kdr !== a.kdr) return b.kdr - a.kdr;
        return a.name.localeCompare(b.name);
      });
  }

  function recordKillEvent(killer, killed, killerColor, killedColor, killerTeam, killedTeam) {
    if (!recording || finalLocked || !killed) return;
    const sig = `${killer || ""}>${killed}`;
    const now = Date.now();
    const prevAt = recentKillSigs.get(sig) || 0;
    if (now - prevAt < 350) return;
    recentKillSigs.set(sig, now);

    ensurePlayer(killed);
    if (killedColor) matchStats[killed].color = killedColor;
    matchStats[killed].team = killedTeam || teamFromColor(killedColor);

    if (!killer || killer === killed) {
      matchStats[killed].deaths++;
      logFeed(`${killed} eliminated themselves`);
    } else {
      ensurePlayer(killer);
      if (killerColor) matchStats[killer].color = killerColor;
      matchStats[killer].team = killerTeam || teamFromColor(killerColor);
      matchStats[killer].kills++;
      matchStats[killed].deaths++;
      logFeed(`${killer} killed ${killed}`);
    }

    const lbMod = R.getMod("lanrad-leaderboard");
    if (lbMod && lbMod.enabled) renderLeaderboard();
  }

  function handleTickerMutation() {
    const killerEl = document.querySelector("#killTicker > *:nth-last-child(3)");
    const killedEl = document.querySelector("#killTicker > *:nth-last-child(2)");
    if (!killedEl || finalLocked) return;
    const killer = killerEl?.innerText?.trim() || "";
    const killed = killedEl.innerText.trim();
    const killerColor = killerEl ? getComputedStyle(killerEl).color : "";
    const killedColor = getComputedStyle(killedEl).color;
    recordKillEvent(killer, killed, killerColor, killedColor);
  }

  // Backup feed from Rust/Babylon engine kill stream (works even if Kill Feed is hidden!)
  window.__shOnKillEvent((killerObj, victimObj) => {
    if (!recording || finalLocked || !victimObj) return;
    const mapTeam = (t) => (t === 1 ? "BLUE" : t === 2 ? "RED" : "NONE");
    recordKillEvent(
      killerObj ? (killerObj.name || "") : "",
      victimObj.name || "",
      "",
      "",
      killerObj ? mapTeam(killerObj.team) : "NONE",
      mapTeam(victimObj.team)
    );
  });

  function attachKillObserver() {
    if (killObserver) return;
    const ticker = document.querySelector("#killTicker");
    if (!ticker) return;
    killObserver = new MutationObserver(handleTickerMutation);
    killObserver.observe(ticker, { childList: true });
    logFeed("Kill observer attached");
  }

  function detachKillObserver() {
    if (killObserver) killObserver.disconnect();
    killObserver = null;
  }

  window.__shPoll(() => {
    if (!recording) return;
    const ticker = document.querySelector("#killTicker");
    if (!ticker && killObserver) detachKillObserver();
    if (ticker && !killObserver) attachKillObserver();
  }, 2000, { inMatch: true });

  // Discord Live Rich Embed & Log Export
  function getWebhookUrl() {
    return (window.__shLSRead("lanradWebhook", "") || "").trim();
  }

  function buildDiscordEmbed() {
    const players = sortedPlayers();
    const medals = ["🥇", "🥈", "🥉"];
    const teamIcon = (t) => (t === "BLUE" ? "🔵" : t === "RED" ? "🔴" : "⚪");
    return {
      embeds: [{
        title: finalLocked ? "Final Match Results — Solas Client" : "Live Leaderboard — Solas Client",
        description: players.slice(0, 10).map((p, i) =>
          `${medals[i] || "▫️"} ${teamIcon(p.team)} **${p.name}** — ${p.kills}K / ${p.deaths}D (KDR ${p.kdr.toFixed(2)})`
        ).join("\n") || "No stats yet",
        color: finalLocked ? 0x2ecc71 : 0xf1c40f,
        footer: { text: `Solas Client • Lanrad Stats Engine • Duration ${getMatchDuration()}` },
        timestamp: new Date().toISOString()
      }]
    };
  }

  function safePatch(url, body) {
    return fetch(url, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body)
    }).then((r) => {
      if (!r.ok) {
        consecutiveErrors++;
        if (r.status === 404 || r.status === 401 || r.status === 403) {
          liveEmbedMessageId = null;
          localStorage.removeItem("lanradEmbedMsgId");
        }
        if (consecutiveErrors >= 10) {
          clearInterval(liveEmbedInterval);
          liveEmbedInterval = null;
        }
      } else {
        consecutiveErrors = 0;
        lastEmbedOkAt = Date.now();
      }
      return r;
    }).catch(() => { consecutiveErrors++; });
  }

  function safePost(url, body) {
    return fetch(url + "?wait=true", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body)
    })
      .then((r) => r.json())
      .then((d) => {
        if (d && d.id) {
          liveEmbedMessageId = d.id;
          window.__shLSWrite("lanradEmbedMsgId", liveEmbedMessageId, "stats.embedId");
          lastEmbedOkAt = Date.now();
          consecutiveErrors = 0;
        }
        return d;
      })
      .catch(() => { consecutiveErrors++; });
  }

  function startEmbedUpdates() {
    if (liveEmbedInterval || finalLocked) return;
    const mod = R.getMod("lanrad-discord-sync");
    if (!mod || !mod.enabled) return;
    liveEmbedInterval = setInterval(() => {
      if (finalLocked || !recording) return;
      const urlBase = getWebhookUrl();
      if (!urlBase) return;
      if (!liveEmbedMessageId || Date.now() - lastEmbedOkAt > 15 * 60 * 1000) {
        liveEmbedMessageId = null;
        localStorage.removeItem("lanradEmbedMsgId");
        safePost(urlBase, buildDiscordEmbed());
        return;
      }
      safePatch(`${urlBase}/messages/${liveEmbedMessageId}`, buildDiscordEmbed());
    }, 10000);
  }

  async function shareLogToDiscord() {
    const webhookURL = getWebhookUrl();
    if (!webhookURL) {
      if (window.__shToast) window.__shToast("Enter a Discord Webhook URL in HUD & Stats ▸ Discord Live Sync first.", { type: "warn" });
      return;
    }
    const players = sortedPlayers();
    if (!players.length) {
      if (window.__shToast) window.__shToast("No stats recorded yet.", { type: "warn" });
      return;
    }
    let table = "PLAYER".padEnd(16) + "K".padStart(4) + "D".padStart(4) + "KDR".padStart(7) + "TEAM".padStart(7) + "\n";
    table += "-".repeat(38) + "\n";
    players.forEach((p) => {
      table += p.name.slice(0, 15).padEnd(16) + String(p.kills).padStart(4) + String(p.deaths).padStart(4) + p.kdr.toFixed(2).padStart(7) + p.team.padStart(7) + "\n";
    });
    const content = `📊 **Shell Helper — Match Log**\nDuration: ${getMatchDuration()}\n\`\`\`\n${table}\`\`\``;
    const form = new FormData();
    form.append("payload_json", JSON.stringify({ content }));
    form.append("files[0]", new Blob([gameFeed.join("\n") || "No events logged."], { type: "text/plain" }), "gameFeed.txt");
    try {
      await fetch(webhookURL, { method: "POST", body: form });
      if (window.__shToast) window.__shToast("Match log shared to Discord!", { type: "ok" });
    } catch (_) {
      if (window.__shToast) window.__shToast("Failed to share log — check webhook URL.", { type: "err" });
    }
  }

  function newMatch() {
    for (const p in matchStats) delete matchStats[p];
    gameFeed = [];
    recentKillSigs.clear();
    matchStartTime = Date.now();
    finalLocked = false;
    logFeed("Match reset / new match started");
    liveEmbedMessageId = null;
    localStorage.removeItem("lanradEmbedMsgId");
    const url = getWebhookUrl();
    const syncMod = R.getMod("lanrad-discord-sync");
    if (url && syncMod && syncMod.enabled) {
      safePost(url, buildDiscordEmbed()).then(() => {
        if (recording && liveEmbedMessageId) {
          clearInterval(liveEmbedInterval);
          liveEmbedInterval = null;
          startEmbedUpdates();
        }
      });
    }
    const lbMod = R.getMod("lanrad-leaderboard");
    if (lbMod && lbMod.enabled) renderLeaderboard();
    if (window.__shToast) window.__shToast("Match stats reset.", { type: "ok" });
  }

  function finalLock() {
    if (finalLocked) {
      if (window.__shToast) window.__shToast("Final stats are already locked.");
      return;
    }
    finalLocked = true;
    clearInterval(liveEmbedInterval);
    liveEmbedInterval = null;
    logFeed("Final stats locked");
    const url = getWebhookUrl();
    if (url && liveEmbedMessageId) {
      safePatch(`${url}/messages/${liveEmbedMessageId}`, buildDiscordEmbed());
    }
    if (window.__shToast) window.__shToast("Final stats locked!", { type: "ok" });
  }

  // Expose stats API for Automation tab (?STATS / ?SAVE / Auto-Record)
  window.__shLanradStats = {
    isRecording: () => recording,
    setRecording: (on) => R.setEnabled("lanrad-stats-recorder", !!on),
    newMatch,
    finalLock,
    ensurePlayer,
    getStats: () => matchStats,
    sortedPlayers,
    shareLogToDiscord,
    logFeed
  };

  // 1. Lanrad Match Stats Recorder
  R.registerMod({
    id: "lanrad-stats-recorder",
    section: "hud_stats",
    name: "Lanrad Match Stats Recorder",
    description: "Live K/D/KDR & team tracker (Lanrad v3.0 basis + Rust Worker fallback).",
    defaultEnabled: false,
    defaultBind: "Backslash",
    onEnable() {
      if (!matchStartTime) matchStartTime = Date.now();
      recording = true;
      logFeed("Recording started");
      attachKillObserver();
      startEmbedUpdates();
    },
    onDisable() {
      recording = false;
      detachKillObserver();
      clearInterval(liveEmbedInterval);
      liveEmbedInterval = null;
      logFeed("Recording stopped");
    },
    renderCustomPanel(container) {
      const box = document.createElement("div");
      box.className = "sh-subpanel";
      const count = sortedPlayers().length;
      box.innerHTML = `
        <div style="display:flex;justify-content:space-between;font-size:12px;color:#b8cbe0;margin-bottom:8px;">
          <span>Tracked Players: <b style="color:#fff;">${count}</b></span>
          <span>Duration: <b style="color:var(--solas-accent,#ededf0);">${getMatchDuration()}</b> ${finalLocked ? "(Locked)" : ""}</span>
        </div>
        <div style="display:flex;gap:6px;">
          <button type="button" class="sh-btn sh-btn-sm sh-btn-gold" id="sh-lr-new">New Match / Reset</button>
          <button type="button" class="sh-btn sh-btn-sm" id="sh-lr-lock" style="background:#b91c1c;border-color:#ef4444;color:#fff;">Lock Final Stats</button>
        </div>
      `;
      container.appendChild(box);
      box.querySelector("#sh-lr-new").onclick = () => newMatch();
      box.querySelector("#sh-lr-lock").onclick = () => finalLock();
    }
  });

  // 2. Live Ranked Leaderboard Overlay (Draggable)
  function clampLeaderboardPosition() {
    if (!leaderboardEl || !leaderboardEl.style.left) return;
    const rect = leaderboardEl.getBoundingClientRect ? leaderboardEl.getBoundingClientRect() : { width: 330, height: 180 };
    const maxL = Math.max(4, (window.innerWidth || 1280) - (rect.width || 330) - 4);
    const maxT = Math.max(4, (window.innerHeight || 760) - (rect.height || 120) - 4);
    const curL = parseFloat(leaderboardEl.style.left) || 4;
    const curT = parseFloat(leaderboardEl.style.top) || 4;
    leaderboardEl.style.left = Math.max(4, Math.min(maxL, curL)) + "px";
    leaderboardEl.style.top = Math.max(4, Math.min(maxT, curT)) + "px";
  }

  document.addEventListener("solas:resolution-change", clampLeaderboardPosition);

  function renderLeaderboard() {
    if (!document.body) return;
    if (!leaderboardEl || !leaderboardEl.isConnected) {
      leaderboardEl = document.createElement("div");
      leaderboardEl.id = "lanradLeaderboard";
      leaderboardEl.style.cssText = "position:fixed;top:84px;right:18px;width:min(330px,calc(100vw - 24px));max-height:calc(100vh - 24px);overflow-y:auto;z-index:2147483001;background:var(--solas-bg,rgba(11,11,13,0.94));color:var(--solas-text,#ededf0);padding:10px 12px;border-radius:var(--solas-radius,10px);border:1px solid var(--solas-border-hi,rgba(255,255,255,0.14));font-family:'Inter',-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;box-shadow:0 12px 28px rgba(0,0,0,0.52);contain:layout style;cursor:move;";
      let drag = null;
      leaderboardEl.addEventListener("mousedown", (e) => {
        if (e.target.closest("button")) return;
        const r = leaderboardEl.getBoundingClientRect();
        drag = { dx: e.clientX - r.left, dy: e.clientY - r.top };
      });
      window.addEventListener("mousemove", (e) => {
        if (!drag || !leaderboardEl) return;
        leaderboardEl.style.left = Math.max(4, e.clientX - drag.dx) + "px";
        leaderboardEl.style.top = Math.max(4, e.clientY - drag.dy) + "px";
        leaderboardEl.style.right = "auto";
        clampLeaderboardPosition();
      });
      window.addEventListener("mouseup", () => { drag = null; });
      document.body.appendChild(leaderboardEl);
    }

    const players = sortedPlayers();
    const medals = ["🥇", "🥈", "🥉"];
    const teamColor = (t) => (t === "BLUE" ? "#6fb1f0" : t === "RED" ? "#ff7a7a" : "#eef4ff");
    leaderboardEl.style.display = "block";
    leaderboardEl.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
        <b style="font-size:12px;letter-spacing:.04em;text-transform:uppercase;color:var(--solas-accent,#ededf0);">Live Leaderboard</b>
        <span style="font-size:11px;color:#93a9c4;">${getMatchDuration()}</span>
      </div>
      <table style="width:100%;font-size:12px;border-collapse:collapse;">
        <tr style="color:#8ea4bf;border-bottom:1px solid rgba(255,255,255,0.1);"><th align="left">Player</th><th>K</th><th>D</th><th>KDR</th></tr>
        ${players.length ? players.slice(0, 14).map((p, i) => `
          <tr style="${i === 0 ? "background:rgba(255,179,26,0.12);" : ""}">
            <td style="padding:3px 2px;color:${teamColor(p.team)};font-weight:700;">${medals[i] || ""} ${p.name}</td>
            <td align="center">${p.kills}</td>
            <td align="center">${p.deaths}</td>
            <td align="center" style="font-weight:800;">${p.kdr.toFixed(2)}</td>
          </tr>
        `).join("") : `<tr><td colspan="4" style="padding:8px 0;text-align:center;color:#7e93ad;">Turn on Stats Recorder (\\) to track kills</td></tr>`}
      </table>
    `;
  }

  R.registerMod({
    id: "lanrad-leaderboard",
    section: "hud_stats",
    name: "Live Ranked Leaderboard",
    description: "Draggable EggStats-style ranked K / D / KDR overlay.",
    defaultEnabled: false,
    defaultBind: "BracketRight",
    onEnable() {
      renderLeaderboard();
      clearInterval(leaderboardInterval);
      leaderboardInterval = setInterval(renderLeaderboard, 1000);
    },
    onDisable() {
      clearInterval(leaderboardInterval);
      leaderboardInterval = null;
      if (leaderboardEl) leaderboardEl.style.display = "none";
    }
  });

  // 3. 2-Team Match Report PNG Generator
  function fillSpacedText(ctx, text, cx, y, spacing) {
    const chars = text.split("");
    const widths = chars.map((c) => ctx.measureText(c).width);
    const total = widths.reduce((a, b) => a + b, 0) + spacing * Math.max(0, chars.length - 1);
    let x = cx - total / 2;
    chars.forEach((c, i) => {
      ctx.textAlign = "left";
      ctx.fillText(c, x, y);
      x += widths[i] + spacing;
    });
  }

  function drawTeamTable(ctx, x, y, w, rowH, headerH, players, teamName, teamColor, highlight) {
    const rows = players.length || 1;
    const h = headerH + rows * rowH;
    const cols = [
      { key: "name", label: "Player", w: w * 0.46 },
      { key: "kills", label: "K", w: w * 0.18 },
      { key: "deaths", label: "D", w: w * 0.18 },
      { key: "kdr", label: "KDR", w: w * 0.18 }
    ];
    ctx.fillStyle = teamColor;
    ctx.font = "bold 20px Segoe UI, Arial";
    ctx.textAlign = "left";
    ctx.fillText(teamName, x, y - 14);
    ctx.strokeStyle = "#2a3f5f";
    ctx.lineWidth = 2;
    ctx.strokeRect(x, y, w, h);
    ctx.fillStyle = "#12203a";
    ctx.fillRect(x, y, w, headerH);
    let cx = x;
    cols.forEach((col) => {
      ctx.strokeRect(cx, y, col.w, headerH);
      ctx.fillStyle = "#ffffff";
      ctx.font = "bold 13px Segoe UI, Arial";
      ctx.textAlign = col.key === "name" ? "left" : "center";
      ctx.fillText(col.label, col.key === "name" ? cx + 14 : cx + col.w / 2, y + headerH / 2 + 5);
      cx += col.w;
    });
    players.forEach((p, i) => {
      const ry = y + headerH + i * rowH;
      const isHighlight = highlight && p.name.toLowerCase() === highlight.toLowerCase();
      if (isHighlight) {
        ctx.fillStyle = "rgba(241,196,15,0.16)";
        ctx.fillRect(x, ry, w, rowH);
      }
      let cx2 = x;
      cols.forEach((col) => {
        ctx.strokeStyle = "#26374f";
        ctx.strokeRect(cx2, ry, col.w, rowH);
        ctx.textAlign = col.key === "name" ? "left" : "center";
        const tx = col.key === "name" ? cx2 + 14 : cx2 + col.w / 2;
        const ty = ry + rowH / 2 + 5;
        if (col.key === "name") {
          if (isHighlight) {
            ctx.fillStyle = "#ffd54a";
            ctx.font = "bold 14px Segoe UI, Arial";
            fillSpacedText(ctx, p.name.toUpperCase(), cx2 + col.w / 2, ty, 6);
          } else {
            ctx.fillStyle = teamColor;
            ctx.font = "14px Segoe UI, Arial";
            ctx.fillText(p.name, tx, ty);
          }
        } else {
          ctx.fillStyle = isHighlight ? "#ffd54a" : "#d7dde5";
          ctx.font = "13px Segoe UI, Arial";
          ctx.fillText(col.key === "kdr" ? p.kdr.toFixed(2) : String(p[col.key]), tx, ty);
        }
        cx2 += col.w;
      });
    });
  }

  function downloadMatchReportPNG(meta) {
    const players = sortedPlayers();
    const blue = players.filter((p) => p.team === "BLUE");
    const red = players.filter((p) => p.team === "RED");
    const other = players.filter((p) => p.team === "NONE");
    other.forEach((p) => (blue.length <= red.length ? blue : red).push(p));

    const rowH = 42, headerRowH = 40, tableTop = 130, marginX = 50, gap = 40, tableW = 320;
    const W = marginX * 2 + tableW * 2 + gap;
    const H = tableTop + headerRowH + Math.max(blue.length, red.length, 1) * rowH + 60;
    const canvas = document.createElement("canvas");
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext("2d");
    ctx.fillStyle = "#0b1626";
    ctx.fillRect(0, 0, W, H);

    const titleParts = [meta.season, meta.blueName && meta.redName ? `${meta.blueName} vs ${meta.redName}` : "", meta.server, meta.map].filter(Boolean).join(" // ").toUpperCase();
    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 22px Segoe UI, Arial";
    ctx.textAlign = "left";
    ctx.fillText(titleParts || "MATCH REPORT", marginX, 46);
    drawTeamTable(ctx, marginX, tableTop, tableW, rowH, headerRowH, blue, `${meta.blueName} TEAM`, "#6fb1f0", meta.highlight);
    drawTeamTable(ctx, marginX + tableW + gap, tableTop, tableW, rowH, headerRowH, red, `${meta.redName} TEAM`, "#ff7a7a", meta.highlight);
    ctx.fillStyle = "#5a6b82";
    ctx.font = "11px Segoe UI, Arial";
    ctx.textAlign = "center";
    ctx.fillText(`Solas Client • Lanrad Stats Engine • ${new Date().toLocaleString()} • Duration ${getMatchDuration()}`, W / 2, H - 20);

    const link = document.createElement("a");
    link.download = `solas_stats_${Date.now()}.png`;
    link.href = canvas.toDataURL("image/png");
    link.click();
  }

  R.registerMod({
    id: "lanrad-match-report",
    section: "hud_stats",
    name: "Match Report PNG Export",
    description: "Generates high-DPI two-team match report PNGs (Lanrad v3.0).",
    kind: "action",
    defaultBind: "KeyC",
    onEnable() {
      const players = sortedPlayers();
      if (!players.length) {
        if (window.__shToast) window.__shToast("No stats recorded yet to generate a PNG report.", { type: "warn" });
        return;
      }
      const mapEl = document.querySelector("#serverAndMapInfo > :nth-child(2)");
      const serverEl = document.querySelector("#serverAndMapInfo > :nth-child(4)");
      downloadMatchReportPNG({
        blueName: R.getValue("lanrad-match-report", "blueName", "BLUE") || "BLUE",
        redName: R.getValue("lanrad-match-report", "redName", "RED") || "RED",
        season: R.getValue("lanrad-match-report", "season", "") || "",
        server: serverEl?.innerText?.trim() || R.getValue("lanrad-match-report", "server", "") || "",
        map: mapEl?.innerText?.trim() || window.__shState.mapName || R.getValue("lanrad-match-report", "map", "") || "",
        highlight: R.getValue("lanrad-match-report", "highlight", "") || ""
      });
      if (window.__shToast) window.__shToast("Match Report PNG downloaded!", { type: "ok" });
    },
    settings: [
      { key: "blueName", label: "Blue Team Name", type: "text", def: "BLUE" },
      { key: "redName", label: "Red Team Name", type: "text", def: "RED" },
      { key: "season", label: "Season / Week", type: "text", def: "" },
      { key: "highlight", label: "Highlight Player", type: "text", def: "" }
    ]
  });

  // 4. Discord Live Rich Embed & Log Sync (User-Configured Webhook Slots)
  R.registerMod({
    id: "lanrad-discord-sync",
    section: "hud_stats",
    name: "Discord Live Embed & Log Sync",
    description: "Auto-updates a live Discord leaderboard embed & exports gameFeed.txt.",
    defaultEnabled: false,
    defaultBind: "",
    onEnable() {
      if (recording) startEmbedUpdates();
    },
    onDisable() {
      clearInterval(liveEmbedInterval);
      liveEmbedInterval = null;
    },
    renderCustomPanel(container) {
      const wrap = document.createElement("div");
      wrap.className = "sh-subpanel";
      const cur = getWebhookUrl();
      wrap.innerHTML = `
        <input id="sh-wh-input" class="sh-input" type="text" placeholder="Paste Discord Webhook URL..." value="${cur.replace(/"/g, "&quot;")}" style="width:100%;margin-bottom:6px;">
        <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:6px;">
          ${["NA", "EU", "CS"].map((slot) => `<button type="button" class="sh-btn sh-btn-sm sh-wh-slot" data-slot="${slot}">Slot ${slot}</button>`).join("")}
          <button type="button" class="sh-btn sh-btn-sm sh-btn-gold" id="sh-wh-save-slot">Save Current to Slot</button>
        </div>
        <button type="button" class="sh-btn sh-btn-sm sh-btn-gold" id="sh-wh-share" style="width:100%;">Share Match Table + gameFeed.txt Now</button>
      `;
      container.appendChild(wrap);
      const inp = wrap.querySelector("#sh-wh-input");
      let activeSlot = "NA";
      inp.addEventListener("change", () => {
        window.__shLSWrite("lanradWebhook", inp.value.trim(), "stats.wh");
        liveEmbedMessageId = null;
        localStorage.removeItem("lanradEmbedMsgId");
      });
      wrap.querySelectorAll(".sh-wh-slot").forEach((btn) => {
        btn.onclick = () => {
          activeSlot = btn.dataset.slot;
          const saved = window.__shLSRead("sh-wh-slot-" + activeSlot, "");
          if (saved) {
            inp.value = saved;
            window.__shLSWrite("lanradWebhook", saved, "stats.wh");
            liveEmbedMessageId = null;
            if (window.__shToast) window.__shToast(`Loaded Webhook Slot ${activeSlot}`, { type: "ok" });
          } else if (window.__shToast) {
            window.__shToast(`Slot ${activeSlot} is empty. Paste URL and click "Save Current to Slot".`);
          }
        };
      });
      wrap.querySelector("#sh-wh-save-slot").onclick = () => {
        const u = inp.value.trim();
        if (!u) return;
        window.__shLSWrite("sh-wh-slot-" + activeSlot, u, "stats.wh.slot");
        window.__shLSWrite("lanradWebhook", u, "stats.wh");
        if (window.__shToast) window.__shToast(`Saved Webhook to Slot ${activeSlot}`, { type: "ok" });
      };
      wrap.querySelector("#sh-wh-share").onclick = () => shareLogToDiscord();
    }
  });

  // 5. Streaming Layout Mode
  let streamMode = 0;
  function applyStreamLayout(mode) {
    streamMode = mode % 3;
    const gameUI = document.querySelector("#inGameUI");
    const account = document.querySelector("#account_panel");
    if (streamMode === 0) {
      if (gameUI) gameUI.style.display = "";
      if (account) account.style.display = "";
    } else if (streamMode === 1) {
      if (gameUI) gameUI.style.display = "";
      if (account) account.style.display = "none";
    } else {
      if (gameUI) gameUI.style.display = "none";
      if (account) account.style.display = "none";
    }
  }

  R.registerMod({
    id: "streaming-layout",
    section: "hud_stats",
    name: "Streaming Layout Mode",
    description: "Cycles Normal / Hide Account Panel / Minimal Clean Stream layout.",
    kind: "action",
    defaultBind: "KeyY",
    onEnable() {
      applyStreamLayout(streamMode + 1);
      const names = ["Normal", "Clean (Account Hidden)", "Minimal Stream"];
      if (window.__shToast) window.__shToast(`Streaming Layout: ${names[streamMode]}`, { type: "ok" });
    }
  });

  // ===========================================================================
  // PART B: HUD READOUTS, VISUAL LAYOUT EDITOR, SCREENSHOT MODE & PAUSE STATS
  // ===========================================================================
  // Center the pause/respawn menu cleanly and collapse empty ad columns (no html/body :has())
  setStyleTag(
    "sh-pause-layout-fix",
    "#respawn-menu > .display-grid > .player-challenges-aside { align-self: start; }\n" +
    "#respawn-menu .pause-ad-wrap { width: 20em; }\n" +
    "#pausePopupWrap > .pause-container { margin-left: calc(var(--ss-aside-panel-width, 20em) / -2); }\n" +
    "#pausePopupWrap #respawn-group { grid-template-columns: auto auto; }\n" +
    "#pausePopupWrap #respawn-group:not(:has(> .display-ad-header .display-ad-container:not([style*=\"display: none\"]))) > .display-ad-header { display: none; }\n" +
    "#pausePopupWrap #respawn-group:not(:has(#respawn-ad-two .display-ad-container:not([style*=\"display: none\"]))) { grid-template-columns: auto; min-width: 0; }\n" +
    "#pausePopupWrap #respawn-group:not(:has(#respawn-ad-two .display-ad-container:not([style*=\"display: none\"]))) > #respawn-ad-two { display: none; }\n" +
    "#pausePopupWrap #respawn-group:not(:has(#respawn-ad-one .display-ad-container:not([style*=\"display: none\"]))) > #respawn-ad-one { display: none; }\n" +
    "#pausePopupWrap > .pause-container:not(:has(.display-ad-container:not([style*=\"display: none\"]))) { top: 50%; transform: translate(-50%, -50%); }\n" +
    "#killTicker, #readouts, #weaponBox, #ammo { contain: layout style; }"
  );
  const sessionStartMs = Date.now();
  function fmtTime(ms) {
    const t = Math.floor(ms / 1000);
    const h = Math.floor(t / 3600), m = Math.floor((t % 3600) / 60), s = t % 60;
    const pad = (n) => String(n).padStart(2, "0");
    return h > 0 ? `${h}:${pad(m)}:${pad(s)}` : `${pad(m)}:${pad(s)}`;
  }

  function syncFpsHud() {
    const mod = R.getMod("hud-fps-readout");
    const on = !!(mod && mod.enabled);
    const v = (mod && mod.values) || {};
    window.__shPerfState.showMs = on && !!v.showMs;
    window.__shPerfState.hideFps = on && !!v.hideFps;

    setStyleTag("sh-hide-fps-box", on && v.hideBox ? "#inGameUI { background: none !important; border: none !important; box-shadow: none !important; backdrop-filter: none !important; }" : "");
    setStyleTag("sh-stack-fps-ping", on && v.stackFpsPing ? "html #game_screen:not(.is-paused) #readouts { display: block !important; text-align: right !important; }" : "");

    const fpsEl = document.getElementById("FPS");
    if (fpsEl) {
      const lbl = fpsEl.previousElementSibling;
      if (lbl) {
        if (!("_shOrig" in lbl)) lbl._shOrig = lbl.textContent;
        lbl.textContent = window.__shPerfState.showMs ? "MS" : lbl._shOrig;
      }
    }
    const readouts = document.getElementById("readouts");
    if (readouts) {
      let lbl = document.getElementById("sh-session-time-lbl");
      let val = document.getElementById("sh-session-time-val");
      if (on && v.showSessionTime) {
        if (!lbl) {
          lbl = document.createElement("h5");
          lbl.id = "sh-session-time-lbl";
          lbl.className = "nospace title";
          lbl.textContent = "TIME";
          readouts.appendChild(lbl);
        }
        if (!val) {
          val = document.createElement("p");
          val.id = "sh-session-time-val";
          val.className = "name";
          val.style.color = "#fff";
          readouts.appendChild(val);
        }
        val.textContent = fmtTime(Date.now() - sessionStartMs);
      } else {
        if (lbl) lbl.remove();
        if (val) val.remove();
      }
    }
  }

  window.__shPoll(syncFpsHud, 1000, { inMatch: true });

  R.registerMod({
    id: "hud-fps-readout",
    section: "hud_stats",
    name: "FPS, Frametime & Timer HUD",
    description: "Show frametime (ms), session timer, stack FPS/Ping, or hide box background.",
    defaultEnabled: true,
    defaultBind: "",
    settings: [
      { key: "hideBox", label: "Hide Box Background", type: "bool", def: true },
      { key: "showMs", label: "Show Frametime (ms)", type: "bool", def: false },
      { key: "showSessionTime", label: "Show Session Timer", type: "bool", def: false },
      { key: "stackFpsPing", label: "Stack FPS & Ping", type: "bool", def: false },
      { key: "hideFps", label: "Hide FPS Value", type: "bool", def: false }
    ],
    onEnable: syncFpsHud,
    onDisable: syncFpsHud,
    onSettingChange: syncFpsHud
  });

  // 7. Pause-Menu Volume & FOV Sliders
  function syncPauseSliders() {
    const mod = R.getMod("pause-sliders");
    const host = document.getElementsByClassName("pause-game-weapon-select")[0];
    if (!mod || !mod.enabled) {
      const ex = document.getElementById("sh-pause-sliders");
      if (ex) ex.remove();
      return;
    }
    if (!host || document.getElementById("sh-pause-sliders")) return;
    const div = document.createElement("div");
    div.id = "sh-pause-sliders";
    div.style.cssText = "padding:8px 10px;margin-top:8px;border-radius:10px;background:rgba(12,87,111,0.14);font-family:'Nunito',sans-serif;";
    const curVol = Math.round((parseFloat(window.__shLSRead("volume", "0.6")) || 0.6) * 100);
    const curFov = Math.round(parseFloat(window.__shLSRead("fieldOfView", "72")) || 72);
    div.innerHTML = `
      <div style="display:flex;align-items:center;gap:8px;margin-bottom:6px;">
        <span style="font-size:12px;font-weight:800;min-width:68px;">Vol: <b id="sh-pvol-txt">${curVol}%</b></span>
        <input id="sh-pvol-inp" type="range" min="0" max="100" value="${curVol}" style="flex:1;">
      </div>
      <div style="display:flex;align-items:center;gap:8px;">
        <span style="font-size:12px;font-weight:800;min-width:68px;">FOV: <b id="sh-pfov-txt">${curFov}°</b></span>
        <input id="sh-pfov-inp" type="range" min="60" max="90" value="${curFov}" style="flex:1;">
      </div>
    `;
    host.appendChild(div);
    div.querySelector("#sh-pvol-inp").oninput = function () {
      const v = Number(this.value) / 100;
      div.querySelector("#sh-pvol-txt").textContent = `${this.value}%`;
      try { if (window.BAWK && window.BAWK.setVolume) window.BAWK.setVolume(v); } catch (_) {}
      window.__shLSWrite("volume", String(v), "pause.vol");
    };
    div.querySelector("#sh-pfov-inp").oninput = function () {
      const f = Number(this.value);
      div.querySelector("#sh-pfov-txt").textContent = `${f}°`;
      try { if (window.extern && window.extern.previewFieldOfView) window.extern.previewFieldOfView(f); } catch (_) {}
      window.__shLSWrite("fieldOfView", String(f), "pause.fov");
    };
  }
  window.__shPoll(syncPauseSliders, 1000);

  R.registerMod({
    id: "pause-sliders",
    section: "hud_stats",
    name: "Pause-Menu Volume & FOV Sliders",
    description: "Adds instant Volume and FOV sliders directly inside the in-game pause menu.",
    defaultEnabled: true,
    defaultBind: "",
    onEnable: syncPauseSliders,
    onDisable: syncPauseSliders
  });

  // 8. HUD Element Hider, Streamer Privacy & Visual HUD Layout Editor
  const HUD_LAYOUT_KEY = "sh-hud-layout-v1";
  const HUD_FIELDS = {
    readouts: { target: "#inGameUI", label: "FPS, Ping & Server", sample: "240 FPS | 28 ms", home: [98, 11, 100] },
    feed: { target: "#killTicker", label: "Kill Feed", sample: "Player 1 > Player 2", home: [98, 30, 100] },
    health: { target: "#healthContainer", label: "Health", sample: "100 HP", home: [50, 98, 100] },
    weapon: { target: "#weaponBox", label: "Weapon & Ammo", sample: "EGG-K47 | 24 / 96", home: [98, 98, 100] },
    teams: { target: "#teamScores", label: "Team Score", sample: "BLUE 12 - 10 RED", home: [50, 2, 100] },
    coop: { target: "#captureContainer", label: "Coop Status", sample: "CAPTURING", home: [50, 15, 100] }
  };
  const HUD_FIELD_KEYS = Object.keys(HUD_FIELDS);
  const HUD_BOUNDS = [[2, 98], [2, 98], [65, 150]];

  function clampHudVal(v, idx) {
    const [lo, hi] = HUD_BOUNDS[idx];
    const n = Math.round(Number(v));
    if (!Number.isFinite(n)) return lo;
    return Math.max(lo, Math.min(hi, n));
  }

  function cleanHudLayout(raw) {
    const out = {};
    if (!raw || typeof raw !== "object" || Array.isArray(raw)) return out;
    for (const k of HUD_FIELD_KEYS) {
      const arr = raw[k];
      if (!Array.isArray(arr) || arr.length !== 3) continue;
      if (!arr.every((x) => Number.isFinite(Number(x)))) continue;
      out[k] = [clampHudVal(arr[0], 0), clampHudVal(arr[1], 1), clampHudVal(arr[2], 2)];
    }
    return out;
  }

  function getHudLayout() {
    return cleanHudLayout(window.__shLSJson(HUD_LAYOUT_KEY, {}));
  }

  function applyHudLayoutCss(layoutObj) {
    const layout = cleanHudLayout(layoutObj || getHudLayout());
    const entries = Object.entries(layout);
    if (!entries.length) {
      setStyleTag("sh-hud-layout-css", "");
      return;
    }
    const css = entries.map(([name, [x, y, size]]) => {
      const scale = (size / 100).toFixed(2);
      const maxSize = (96 / (size / 100)).toFixed(1);
      return `#game_screen ${HUD_FIELDS[name].target} { position: fixed !important; inset: auto !important; left: ${x}vw !important; top: ${y}vh !important; margin: 0 !important; transform: none !important; translate: -${x}% -${y}%; transform-origin: ${x}% ${y}%; scale: ${scale}; max-inline-size: ${maxSize}vw !important; max-block-size: ${maxSize}vh !important; }`;
    }).join("\n");
    setStyleTag("sh-hud-layout-css", css);
  }

  function setHudLayout(layoutObj) {
    const clean = cleanHudLayout(layoutObj);
    window.__shLSWrite(HUD_LAYOUT_KEY, JSON.stringify(clean), "hud.layout");
    applyHudLayoutCss(clean);
    return clean;
  }

  function resetHudLayout() {
    return setHudLayout({});
  }

  function openHudEditorModal() {
    if (typeof window.__shCloseGui === "function") window.__shCloseGui();
    if (!document.body) return;
    const old = document.getElementById("sh-hud-editor-modal");
    if (old) old.remove();

    setStyleTag(
      "sh-hud-editor-css",
      "#sh-hud-editor-modal{position:fixed;inset:0;z-index:2147483500;display:flex;align-items:center;justify-content:center;background:rgba(5,9,16,0.78);font-family:'Inter',system-ui,sans-serif;padding:20px;box-sizing:border-box;}" +
      "#sh-hud-editor-card{width:min(900px,96vw);background:#0f141c;color:#e6edf5;border:1px solid rgba(255,255,255,0.14);border-radius:14px;box-shadow:0 24px 60px rgba(0,0,0,0.65);display:flex;flex-direction:column;gap:14px;padding:18px;box-sizing:border-box;}" +
      "#sh-hud-editor-stage{position:relative;width:100%;aspect-ratio:2/1;max-height:48vh;min-height:200px;background:radial-gradient(circle at 50% 50%,rgba(56,189,248,0.12),rgba(10,14,20,0.96));border:1px solid rgba(255,255,255,0.16);border-radius:10px;overflow:hidden;user-select:none;}" +
      "#sh-hud-editor-stage::after{content:'';position:absolute;left:50%;top:50%;width:16px;height:16px;transform:translate(-50%,-50%);background:linear-gradient(rgba(255,255,255,0.4),rgba(255,255,255,0.4)) center/1px 100% no-repeat,linear-gradient(rgba(255,255,255,0.4),rgba(255,255,255,0.4)) center/100% 1px no-repeat;pointer-events:none;}" +
      ".sh-he-item{position:absolute;display:flex;align-items:center;gap:4px;padding:4px 8px;border:1px solid rgba(255,255,255,0.28);border-radius:7px;background:rgba(15,23,42,0.86);color:#f1f5f9;font-size:12px;font-weight:700;cursor:grab;white-space:nowrap;touch-action:none;}" +
      ".sh-he-item.selected{border-color:#f59e0b;box-shadow:0 0 0 1px #f59e0b;z-index:2;}" +
      ".sh-he-item:active{cursor:grabbing;}" +
      ".sh-he-resize{width:16px;height:16px;border:0;border-radius:4px;background:rgba(255,255,255,0.16);color:#fff;font-size:10px;line-height:1;cursor:nwse-resize;padding:0;}" +
      "#sh-hud-editor-controls{display:grid;grid-template-columns:1.2fr repeat(3,minmax(0,1fr));gap:12px;background:rgba(255,255,255,0.03);border:1px solid rgba(255,255,255,0.08);border-radius:10px;padding:12px;}" +
      ".sh-he-ctrl{display:flex;flex-direction:column;gap:4px;font-size:11px;font-weight:700;color:#94a3b8;}" +
      ".sh-he-ctrl input[type=range]{width:100%;accent-color:#f59e0b;cursor:pointer;}" +
      ".sh-he-ctrl select{background:#18202c;color:#e6edf5;border:1px solid rgba(255,255,255,0.14);border-radius:6px;padding:6px 8px;font-size:12px;}" +
      "#sh-hud-editor-foot{display:flex;justify-content:flex-end;gap:8px;flex-wrap:wrap;}"
    );

    const draft = getHudLayout();
    const posOf = (k) => (draft[k] ? draft[k].slice() : HUD_FIELDS[k].home.slice());
    let selected = HUD_FIELD_KEYS[0];

    const modal = document.createElement("div");
    modal.id = "sh-hud-editor-modal";
    modal.innerHTML = `
      <div id="sh-hud-editor-card">
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <div>
            <div style="font-size:15px;font-weight:800;">Visual HUD Editor</div>
            <div style="font-size:11.5px;color:#94a3b8;">Drag widgets to reposition, use the handle or sliders to resize, then click Save Layout.</div>
          </div>
          <button type="button" id="sh-he-close" class="sh-btn sh-btn-sm">Close</button>
        </div>
        <div id="sh-hud-editor-stage"></div>
        <div id="sh-hud-editor-controls">
          <label class="sh-he-ctrl">HUD Widget<select id="sh-he-sel"></select></label>
          <label class="sh-he-ctrl"><span id="sh-he-xlbl">Horizontal</span><input id="sh-he-x" type="range" min="2" max="98" step="1"></label>
          <label class="sh-he-ctrl"><span id="sh-he-ylbl">Vertical</span><input id="sh-he-y" type="range" min="2" max="98" step="1"></label>
          <label class="sh-he-ctrl"><span id="sh-he-slbl">Scale</span><input id="sh-he-s" type="range" min="65" max="150" step="1"></label>
        </div>
        <div id="sh-hud-editor-foot">
          <button type="button" id="sh-he-reset-one" class="sh-btn sh-btn-sm">Reset Selected</button>
          <button type="button" id="sh-he-reset-all" class="sh-btn sh-btn-sm">Reset All</button>
          <button type="button" id="sh-he-cancel" class="sh-btn sh-btn-sm">Cancel</button>
          <button type="button" id="sh-he-save" class="sh-btn sh-btn-sm sh-btn-gold">Save Layout</button>
        </div>
      </div>
    `;
    document.body.appendChild(modal);

    const stage = modal.querySelector("#sh-hud-editor-stage");
    const sel = modal.querySelector("#sh-he-sel");
    const xInp = modal.querySelector("#sh-he-x");
    const yInp = modal.querySelector("#sh-he-y");
    const sInp = modal.querySelector("#sh-he-s");
    const xLbl = modal.querySelector("#sh-he-xlbl");
    const yLbl = modal.querySelector("#sh-he-ylbl");
    const sLbl = modal.querySelector("#sh-he-slbl");
    const widgets = {};

    function render() {
      for (const k of HUD_FIELD_KEYS) {
        const [x, y, s] = posOf(k);
        const box = widgets[k];
        if (!box) continue;
        box.classList.toggle("selected", k === selected);
        box.style.left = `${x}%`;
        box.style.top = `${y}%`;
        box.style.translate = `-${x}% -${y}%`;
        box.style.transformOrigin = `${x}% ${y}%`;
        box.style.scale = String(s / 100);
      }
      const [cx, cy, cs] = posOf(selected);
      if (sel.value !== selected) sel.value = selected;
      xInp.value = String(cx);
      yInp.value = String(cy);
      sInp.value = String(cs);
      xLbl.textContent = `Horizontal (${cx}%)`;
      yLbl.textContent = `Vertical (${cy}%)`;
      sLbl.textContent = `Scale (${cs}%)`;
    }

    function updateAxis(k, axis, val) {
      const next = posOf(k);
      next[axis] = clampHudVal(val, axis);
      draft[k] = next;
      render();
    }

    for (const k of HUD_FIELD_KEYS) {
      const f = HUD_FIELDS[k];
      const opt = document.createElement("option");
      opt.value = k;
      opt.textContent = f.label;
      sel.appendChild(opt);

      const box = document.createElement("div");
      box.className = "sh-he-item";
      const label = document.createElement("span");
      label.textContent = f.sample;
      const resize = document.createElement("button");
      resize.type = "button";
      resize.className = "sh-he-resize";
      resize.textContent = "+";
      resize.title = "Drag to resize";
      box.appendChild(label);
      box.appendChild(resize);
      stage.appendChild(box);
      widgets[k] = box;

      let drag = null;
      const startDrag = (ev, isResize) => {
        if (ev.button !== 0) return;
        ev.preventDefault();
        ev.stopPropagation();
        selected = k;
        const sr = stage.getBoundingClientRect();
        const br = box.getBoundingClientRect();
        drag = {
          id: ev.pointerId,
          resize: isResize,
          sx: ev.clientX,
          sy: ev.clientY,
          base: posOf(k),
          sw: Math.max(1, sr.width - br.width),
          sh: Math.max(1, sr.height - br.height),
          bw: Math.max(1, br.width)
        };
        try { box.setPointerCapture(ev.pointerId); } catch (_) {}
        render();
      };
      box.addEventListener("pointerdown", (ev) => startDrag(ev, ev.target === resize));
      box.addEventListener("pointermove", (ev) => {
        if (!drag || ev.pointerId !== drag.id) return;
        const dx = ev.clientX - drag.sx;
        const dy = ev.clientY - drag.sy;
        if (drag.resize) {
          updateAxis(k, 2, drag.base[2] * (1 + dx / drag.bw));
        } else {
          draft[k] = [
            clampHudVal(drag.base[0] + (dx * 100) / drag.sw, 0),
            clampHudVal(drag.base[1] + (dy * 100) / drag.sh, 1),
            drag.base[2]
          ];
          render();
        }
      });
      const endDrag = () => { drag = null; };
      box.addEventListener("pointerup", endDrag);
      box.addEventListener("pointercancel", endDrag);
    }

    sel.onchange = () => { selected = sel.value; render(); };
    xInp.oninput = () => updateAxis(selected, 0, xInp.value);
    yInp.oninput = () => updateAxis(selected, 1, yInp.value);
    sInp.oninput = () => updateAxis(selected, 2, sInp.value);

    const closeModal = () => modal.remove();
    modal.querySelector("#sh-he-close").onclick = closeModal;
    modal.querySelector("#sh-he-cancel").onclick = closeModal;
    modal.querySelector("#sh-he-reset-one").onclick = () => { delete draft[selected]; render(); };
    modal.querySelector("#sh-he-reset-all").onclick = () => {
      HUD_FIELD_KEYS.forEach((k) => delete draft[k]);
      render();
    };
    modal.querySelector("#sh-he-save").onclick = () => {
      setHudLayout(draft);
      closeModal();
      if (window.__shToast) window.__shToast("HUD layout saved!", { type: "ok" });
    };
    modal.addEventListener("click", (ev) => { if (ev.target === modal) closeModal(); });
    render();
  }

  window.__shHudLayout = {
    get: getHudLayout,
    set: setHudLayout,
    reset: resetHudLayout,
    openEditor: openHudEditorModal
  };
  applyHudLayoutCss();

  function syncHudCustomizer() {
    const mod = R.getMod("hud-customizer");
    if (!mod || !mod.enabled) {
      setStyleTag("sh-hud-customizer-css", "");
      return;
    }
    const v = mod.values || {};
    const rules = [];
    if (v.hideChat) rules.push(".chat-wrapper, .chat-container { display: none !important; }");
    if (v.hideKillFeed) rules.push("#killTicker, .killTicker, #killLog, .kill-feed { display: none !important; opacity: 0 !important; pointer-events: none !important; }");
    if (v.hideEggCount) rules.push(".account_eggs { display: none !important; }");
    if (v.hideChallenges) rules.push("#playerChallengeComplete, #respawn-menu .player-challenges-aside { display: none !important; }");
    if (v.hideChickenWinner) rules.push("#chw-home, #chw-game-screen { display: none !important; }");
    if (v.hidePlayerList) rules.push("#playerList { display: none !important; }");
    if (v.hideBestStreak) rules.push("#shellStreakContainer { display: none !important; }");
    if (v.hideGameStats) rules.push("#teamScores, #captureContainer, #captureIconContainer, #spatulaPlayer, .match-vs { display: none !important; }");
    if (v.hideAmmo) rules.push("#ammo, #grenades, #grenade1, #grenade2, #grenade3 { display: none !important; }");
    if (v.hideHP) rules.push("#healthBar, #healthContainer { display: none !important; }");
    if (v.hideOtherNames) {
      rules.push("#playerList .player-name, .kill-ticker-player-name, #killTicker .killer, #killTicker .victim, #chatOut .chat-player-name { filter: blur(5px) !important; transition: filter 0.12s ease; }");
      rules.push("#playerList .player-name:hover, #chatOut .chat-player-name:hover { filter: none !important; }");
    }
    if (v.guiScale && Number(v.guiScale) !== 1) {
      rules.push(`:root { --sh-ui-scale: ${v.guiScale}; } #inGameUI, #healthContainer, #ammo, #killTicker { zoom: ${v.guiScale}; }`);
    }
    if (v.coopIconSize && Number(v.coopIconSize) !== 1) {
      rules.push(`#captureInsideContainer { font-size: ${Math.round(100 * Number(v.coopIconSize))}% !important; }`);
    }
    setStyleTag("sh-hud-customizer-css", rules.join("\n"));
  }

  R.registerMod({
    id: "hud-customizer",
    section: "hud_stats",
    name: "HUD Element Hider & Scaler",
    description: "Hide individual HUD widgets, blur player names, scale GUI, or drag widgets in the Visual HUD Editor.",
    defaultEnabled: false,
    defaultBind: "",
    settings: [
      { key: "hideChat", label: "Hide Chat", type: "bool", def: false },
      { key: "hideKillFeed", label: "Hide Kill Feed", type: "bool", def: false },
      { key: "hideEggCount", label: "Hide Egg Count", type: "bool", def: false },
      { key: "hideChallenges", label: "Hide Challenges", type: "bool", def: false },
      { key: "hideChickenWinner", label: "Hide Chick'n Winner", type: "bool", def: false },
      { key: "hidePlayerList", label: "Hide Scoreboard", type: "bool", def: false },
      { key: "hideBestStreak", label: "Hide Best Streak", type: "bool", def: false },
      { key: "hideGameStats", label: "Hide Game Mode Stats", type: "bool", def: false },
      { key: "hideAmmo", label: "Hide Ammo & Grenades", type: "bool", def: false },
      { key: "hideHP", label: "Hide Health Bar", type: "bool", def: false },
      { key: "hideOtherNames", label: "Hide Other Players' Names", type: "bool", def: false },
      { key: "guiScale", label: "HUD Scale", type: "range", min: 0.5, max: 1.2, step: 0.05, def: 1.0 },
      { key: "coopIconSize", label: "Coop Ring Size", type: "range", min: 0.25, max: 1.0, step: 0.05, def: 1.0 }
    ],
    onEnable: syncHudCustomizer,
    onDisable: syncHudCustomizer,
    onSettingChange: syncHudCustomizer,
    renderCustomPanel(container) {
      const wrap = document.createElement("div");
      wrap.className = "sh-subpanel";
      wrap.style.cssText = "display:flex;gap:8px;flex-wrap:wrap;align-items:center;";
      wrap.innerHTML = `
        <button type="button" class="sh-btn sh-btn-sm sh-btn-gold" id="sh-open-hud-editor">Open Visual HUD Editor</button>
        <button type="button" class="sh-btn sh-btn-sm" id="sh-reset-hud-layout">Reset HUD Positions</button>
      `;
      container.appendChild(wrap);
      wrap.querySelector("#sh-open-hud-editor").onclick = () => openHudEditorModal();
      wrap.querySelector("#sh-reset-hud-layout").onclick = () => {
        resetHudLayout();
        if (window.__shToast) window.__shToast("HUD widget positions reset.", { type: "ok" });
      };
    }
  });

  // 9. Hide HUD (Screenshot Mode)
  function applyHideHudMode() {
    const mod = R.getMod("hud-hide-hotkey");
    const on = !!(mod && mod.enabled);
    if (document.documentElement) {
      document.documentElement.classList.toggle("solas-hide-hud", on);
    }
    setStyleTag(
      "sh-hide-hud-css",
      on
        ? "html.solas-hide-hud #inGameUI, html.solas-hide-hud #killTicker, html.solas-hide-hud #healthContainer, html.solas-hide-hud #weaponBox, html.solas-hide-hud #ammo, html.solas-hide-hud #grenades, html.solas-hide-hud #teamScores, html.solas-hide-hud #captureContainer, html.solas-hide-hud .chat-wrapper, html.solas-hide-hud #crosshairContainer, html.solas-hide-hud #reticleDot, html.solas-hide-hud #sh-ch-static-cont, html.solas-hide-hud #sh-active-mods-hud { opacity: 0 !important; visibility: hidden !important; pointer-events: none !important; }"
        : ""
    );
  }

  R.registerMod({
    id: "hud-hide-hotkey",
    section: "hud_stats",
    name: "Hide HUD (Screenshot Mode)",
    description: "Toggles all in-game HUD overlays on/off with a hotkey for clean screenshots or cinematics.",
    defaultEnabled: false,
    defaultBind: "",
    onEnable: applyHideHudMode,
    onDisable: applyHideHudMode
  });

  // 10. Pinned Pause Stats & Personal Records
  const RECORDS_KEY = "sh-personal-records-v1";
  const recordToastedMaps = new Set();

  function getPersonalRecords() {
    const raw = window.__shLSJson(RECORDS_KEY, {});
    return raw && typeof raw === "object" && !Array.isArray(raw) ? raw : {};
  }

  function currentMapLabel() {
    try {
      const m = (window.__shState && window.__shState.mapName) ||
        (window.vueData && window.vueData.game && window.vueData.game.mapName) ||
        (window.vueApp && window.vueApp.game && window.vueApp.game.mapName) ||
        "";
      return String(m || "").trim() || "Match";
    } catch (_) {
      return "Match";
    }
  }

  function localPlayerStats() {
    let myName = "";
    try {
      myName = String(
        (window.vueData && window.vueData.playerName) ||
        (window.vueApp && window.vueApp.playerName) ||
        ""
      ).trim();
    } catch (_) {}
    if (myName && matchStats[myName]) {
      const s = matchStats[myName];
      const kdr = s.deaths === 0 ? s.kills : s.kills / s.deaths;
      return { name: myName, kills: s.kills, deaths: s.deaths, kdr };
    }
    const gStats = (window.vueData && window.vueData.game && window.vueData.game.stats) || null;
    if (gStats && Number.isFinite(Number(gStats.kills))) {
      const k = Number(gStats.kills) || 0;
      const d = Number(gStats.deaths) || 0;
      return { name: myName || "You", kills: k, deaths: d, kdr: d === 0 ? k : k / d };
    }
    return { name: myName || "You", kills: 0, deaths: 0, kdr: 0 };
  }

  function updatePersonalRecord(mapName, stats) {
    if (!mapName || stats.kills <= 0) return null;
    const records = getPersonalRecords();
    const cur = records[mapName] || { bestKills: 0, bestKdr: 0 };
    let beat = false;
    if (stats.kills > (Number(cur.bestKills) || 0)) {
      cur.bestKills = stats.kills;
      beat = true;
    }
    if (stats.kills >= 10 && stats.kdr > (Number(cur.bestKdr) || 0)) {
      cur.bestKdr = Math.round(stats.kdr * 100) / 100;
      beat = true;
    }
    if (beat) {
      records[mapName] = cur;
      window.__shLSWrite(RECORDS_KEY, JSON.stringify(records), "hud.records");
      const toastKey = `${mapName}:${cur.bestKills}:${cur.bestKdr}`;
      if (!recordToastedMaps.has(toastKey) && window.__shToast && !document.pointerLockElement) {
        recordToastedMaps.add(toastKey);
        window.__shToast(`New Personal Record on ${mapName}: ${cur.bestKills} K / ${cur.bestKdr} KDR`, { type: "ok", ms: 3200 });
      }
    }
    return cur;
  }

  function syncPinnedPauseStats() {
    const mod = R.getMod("pinned-pause-stats");
    const existing = document.getElementById("sh-pinned-stats");
    if (!mod || !mod.enabled) {
      if (existing) existing.remove();
      return;
    }
    const host = document.getElementsByClassName("pause-game-weapon-select")[0] || document.getElementById("respawn-menu");
    if (!host) return;
    let card = existing;
    if (!card) {
      card = document.createElement("div");
      card.id = "sh-pinned-stats";
      card.style.cssText = "margin-top:8px;padding:10px 12px;border-radius:10px;border:1px solid rgba(255,255,255,0.14);background:rgba(12,18,28,0.88);color:#e6edf5;font-family:'Inter','Nunito',sans-serif;box-sizing:border-box;";
      card.innerHTML = `
        <div style="font-size:10px;font-weight:800;letter-spacing:0.06em;color:#94a3b8;text-transform:uppercase;margin-bottom:6px;" id="sh-ps-map">Match Stats</div>
        <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px;text-align:center;">
          <div><div style="font-size:10px;color:#94a3b8;font-weight:700;">KILLS</div><div id="sh-ps-k" style="font-size:18px;font-weight:800;color:#ffffff;">0</div></div>
          <div><div style="font-size:10px;color:#94a3b8;font-weight:700;">DEATHS</div><div id="sh-ps-d" style="font-size:18px;font-weight:800;color:#f87171;">0</div></div>
          <div><div style="font-size:10px;color:#94a3b8;font-weight:700;">KDR</div><div id="sh-ps-r" style="font-size:18px;font-weight:800;color:#fbbf24;">0.00</div></div>
        </div>
        <div id="sh-ps-pr" style="margin-top:6px;font-size:10.5px;color:#7dd3fc;text-align:center;"></div>
      `;
      host.appendChild(card);
    } else if (card.parentNode !== host) {
      host.appendChild(card);
    }
    const mapName = currentMapLabel();
    const st = localPlayerStats();
    const pr = updatePersonalRecord(mapName, st) || getPersonalRecords()[mapName] || null;
    const mapEl = card.querySelector("#sh-ps-map");
    const kEl = card.querySelector("#sh-ps-k");
    const dEl = card.querySelector("#sh-ps-d");
    const rEl = card.querySelector("#sh-ps-r");
    const prEl = card.querySelector("#sh-ps-pr");
    if (mapEl) mapEl.textContent = `Match Stats - ${mapName}`;
    if (kEl) kEl.textContent = String(st.kills);
    if (dEl) dEl.textContent = String(st.deaths);
    if (rEl) rEl.textContent = st.kdr.toFixed(2);
    if (prEl) {
      prEl.textContent = pr && (pr.bestKills > 0 || pr.bestKdr > 0)
        ? `Personal Best (${mapName}): ${pr.bestKills || 0} K | ${Number(pr.bestKdr || 0).toFixed(2)} KDR`
        : "Personal Best: play a match to set a record (10+ kills for KDR)";
    }
  }

  window.__shPoll(syncPinnedPauseStats, 1000, { inMatch: true });

  R.registerMod({
    id: "pinned-pause-stats",
    section: "hud_stats",
    name: "Pinned Pause Stats & Personal Records",
    description: "Pins a live Kills / Deaths / KDR card on the pause menu and tracks Personal Records per map.",
    defaultEnabled: true,
    defaultBind: "",
    onEnable: syncPinnedPauseStats,
    onDisable: syncPinnedPauseStats,
    renderCustomPanel(container) {
      const wrap = document.createElement("div");
      wrap.className = "sh-subpanel";
      const renderList = () => {
        const recs = getPersonalRecords();
        const keys = Object.keys(recs).sort();
        const rowsHtml = keys.length
          ? keys.map((m) => {
              const r = recs[m];
              return `<div style="display:flex;justify-content:space-between;font-size:11.5px;padding:3px 0;border-bottom:1px solid rgba(255,255,255,0.06);"><span>${m}</span><span style="color:#fbbf24;font-weight:700;">${r.bestKills || 0} K · ${Number(r.bestKdr || 0).toFixed(2)} KDR</span></div>`;
            }).join("")
          : `<div style="font-size:11px;color:#94a3b8;">No personal records saved yet.</div>`;
        wrap.innerHTML = `
          <div style="font-size:11px;font-weight:800;color:#94a3b8;text-transform:uppercase;margin-bottom:6px;">Saved Personal Records</div>
          <div style="margin-bottom:8px;">${rowsHtml}</div>
          <button type="button" class="sh-btn sh-btn-sm" id="sh-pr-clear">Clear Records</button>
        `;
        wrap.querySelector("#sh-pr-clear").onclick = () => {
          window.__shLSWrite(RECORDS_KEY, "{}", "hud.records.clear");
          recordToastedMaps.clear();
          renderList();
          if (window.__shToast) window.__shToast("Personal records cleared.", { type: "ok" });
        };
      };
      renderList();
      container.appendChild(wrap);
    }
  });
})();
