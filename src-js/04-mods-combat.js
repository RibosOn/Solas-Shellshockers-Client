// 04-mods-combat.js — Combat Section (Crosshair Pro, Per-Weapon, Scope & FOV)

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

  // ---------------------------------------------------------------------------
  // 1. Custom Crosshair Pro (Dynamic Arms + Dot / Plus / Static 4-Arm)
  // ---------------------------------------------------------------------------
  const CROSSHAIR_PRESETS = {
    "Default": { armColor: "#ffffff", armBorder: "#000000", armLength: 0.75, armWidth: 0.3, armOpacity: 1, armGap: 0, armScale: 1, dotShape: "dot", dotColor: "#ffffff", dotScale: 1, hideCrosshair: false, hideDot: false },
    "Crisp Cyan Dot": { armColor: "#00e5ff", armBorder: "#000000", armLength: 0.55, armWidth: 0.2, armOpacity: 0.9, armGap: 4, armScale: 0.85, dotShape: "dot", dotColor: "#00ffff", dotScale: 1.15, hideCrosshair: true, hideDot: false },
    "Competitive Plus": { armColor: "#00ff88", armBorder: "#000000", armLength: 0.65, armWidth: 0.22, armOpacity: 1, armGap: 2, armScale: 1, dotShape: "plus", dotColor: "#00ff88", dotPlusLen: 10, dotPlusWidth: 2, plusScale: 1, hideCrosshair: true, hideDot: false },
    "Static Box": { armColor: "#ffeb3b", armBorder: "#000000", armLength: 0.7, armWidth: 0.25, armOpacity: 1, armGap: 2, armScale: 1, dotShape: "still", staticColor: "#ffeb3b", staticBorder: "#000000", staticLength: 0.65, staticWidth: 0.22, staticGap: 4, stillScale: 1, hideCrosshair: true, hideDot: false },
    "Pro Yellow": { armColor: "#ffd000", armBorder: "#000000", armLength: 0.65, armWidth: 0.24, armOpacity: 1, armGap: 2, armScale: 0.95, dotShape: "dot", dotColor: "#ffd000", dotScale: 1, hideCrosshair: false, hideDot: false }
  };

  function getProfiles() {
    const p = window.__shLSJson("sh-ch-profiles", null);
    return p && typeof p === "object" ? p : Object.assign({}, CROSSHAIR_PRESETS);
  }
  function saveProfiles(p) {
    window.__shLSWrite("sh-ch-profiles", JSON.stringify(p), "ch.profiles");
  }

  let activeWeaponOverride = null;

  function getChConfig() {
    const mod = R.getMod("custom-crosshair");
    const base = (mod && mod.values) || {};
    return activeWeaponOverride ? Object.assign({}, base, activeWeaponOverride) : base;
  }

  function applyCrosshair() {
    const mod = R.getMod("custom-crosshair");
    if (!mod || !mod.enabled) {
      setStyleTag("sh-ch-arms", "");
      setStyleTag("sh-ch-dot", "");
      setStyleTag("sh-ch-static", "");
      setStyleTag("sh-ch-hide", "");
      const sc = document.getElementById("sh-ch-static-cont");
      if (sc) sc.remove();
      return;
    }

    const A = getChConfig();
    const scale = Number(A.armScale) || 1;
    const len = (Number(A.armLength) || 0.75) * scale;
    const wid = (Number(A.armWidth) || 0.3) * scale;
    const gap = Number(A.armGap) || 0;
    const border = A.armOutline ? `solid ${Math.min(0.05 * scale, 0.3 * wid).toFixed(4)}em ${A.armBorder || "#000"}` : "0px solid transparent";

    setStyleTag("sh-ch-hide", A.hideCrosshair ? "#crosshairContainer{display:none!important}" : "");

    setStyleTag("sh-ch-arms", `
      .crosshair {
        position: absolute !important;
        transform-origin: 50% calc(-1 * ${gap}px) !important;
        top: calc(50% + ${gap}px) !important;
        box-sizing: border-box !important;
        border: ${border} !important;
        height: ${len}em !important;
        opacity: ${A.armOpacity ?? 1} !important;
      }
      .crosshair.normal {
        left: calc(50% - ${wid / 2}em) !important;
        background: ${A.armColor || "#ffffff"} !important;
        width: ${wid}em !important;
      }
      .crosshair.powerful {
        left: calc(50% - ${wid / 2}em) !important;
        background: #ff3030 !important;
        width: ${wid}em !important;
      }
    `);

    const dotEl = document.getElementById("reticleDot");
    const locked = !!document.pointerLockElement;
    if (!locked) {
      setStyleTag("sh-ch-dot", "");
      const sc = document.getElementById("sh-ch-static-cont");
      if (sc) sc.style.display = "none";
    } else if (A.hideDot || A.dotShape === "still") {
      setStyleTag("sh-ch-dot", "#reticleDot { display: none !important; visibility: hidden !important; }");
      if (dotEl) dotEl.innerHTML = "";
    } else if (A.dotShape === "plus") {
      const pLen = Number(A.dotPlusLen) || 8;
      const pWid = Number(A.dotPlusWidth) || 2;
      setStyleTag("sh-ch-dot", `
        #reticleDot {
          display: block !important; visibility: visible !important;
          position: absolute !important; top: 50% !important; left: 50% !important;
          transform: translate(-50%, -50%) scale(${Number(A.plusScale) || 1}) !important;
          width: 0 !important; height: 0 !important; background: none !important; border: none !important;
          opacity: ${A.dotOpacity ?? 1} !important;
        }
        #reticleDot .sh-ch-bar { position: absolute !important; top: 50% !important; left: 50% !important; background: ${A.dotColor || "#ffffff"} !important; width: ${pWid}px !important; height: ${pLen}px !important; }
        #reticleDot .sh-ch-bar.h { transform: translate(-50%, -50%) rotate(90deg) !important; }
        #reticleDot .sh-ch-bar.v { transform: translate(-50%, -50%) !important; }
      `);
      if (dotEl && !dotEl.querySelector(".sh-ch-bar")) {
        dotEl.innerHTML = '<div class="sh-ch-bar h"></div><div class="sh-ch-bar v"></div>';
      }
    } else {
      const dSize = (Math.max(0.08, (Number(A.armWidth) || 0.3) - 0.1) + 0.1).toFixed(3);
      setStyleTag("sh-ch-dot", `
        #reticleDot {
          display: block !important; visibility: visible !important;
          position: absolute !important; top: 50% !important; left: 50% !important;
          transform: translate(-50%, -50%) scale(${Number(A.dotScale) || 1}) !important;
          background-color: ${A.dotColor || "#ffffff"} !important;
          border: solid 0.05em ${A.armBorder || "#000000"} !important;
          width: ${dSize}em !important; height: ${dSize}em !important;
          opacity: ${A.dotOpacity ?? 1} !important;
          border-radius: ${A.dotRound ? "100%" : "0"} !important;
        }
      `);
      if (dotEl) dotEl.innerHTML = "";
    }

    // Static 4-arm center overlay
    let sc = document.getElementById("sh-ch-static-cont");
    if (A.dotShape === "still" && !A.hideDot && locked) {
      if (!sc && document.body) {
        sc = document.createElement("div");
        sc.id = "sh-ch-static-cont";
        sc.innerHTML = '<div class="sh-sa"></div><div class="sh-sa"></div><div class="sh-sa"></div><div class="sh-sa"></div>';
        document.body.appendChild(sc);
      }
      if (sc) {
        sc.style.display = "";
        const k = Number(A.stillScale) || 1;
        const sl = Math.round((Number(A.staticLength) || 0.65) * 32 * k);
        const sw = Math.max(2, Math.round((Number(A.staticWidth) || 0.22) * 32 * k));
        const sg = Math.round((Number(A.staticGap) || 4) * k);
        setStyleTag("sh-ch-static", `
          #sh-ch-static-cont { position: fixed; top: 50%; left: 50%; width: 0; height: 0; pointer-events: none; z-index: 99998; }
          #sh-ch-static-cont .sh-sa { position: absolute; background: ${A.staticColor || "#ffeb3b"}; border: 1px solid ${A.staticBorder || "#000"}; opacity: ${A.armOpacity ?? 1}; box-sizing: border-box; }
          #sh-ch-static-cont .sh-sa:nth-child(1) { left: ${-sw / 2}px; top: ${sg}px; width: ${sw}px; height: ${sl}px; }
          #sh-ch-static-cont .sh-sa:nth-child(2) { left: ${-sw / 2}px; top: ${-sg - sl}px; width: ${sw}px; height: ${sl}px; }
          #sh-ch-static-cont .sh-sa:nth-child(3) { top: ${-sw / 2}px; left: ${sg}px; width: ${sl}px; height: ${sw}px; }
          #sh-ch-static-cont .sh-sa:nth-child(4) { top: ${-sw / 2}px; left: ${-sg - sl}px; width: ${sl}px; height: ${sw}px; }
        `);
      }
    } else if (sc) {
      sc.style.display = "none";
      setStyleTag("sh-ch-static", "");
    }

    const preview = document.getElementById("sh-ch-preview");
    if (preview) renderCrosshairPreview(preview);
  }

  function renderCrosshairPreview(box) {
    const A = getChConfig();
    const gap = Number(A.armGap) || 0;
    const len = (Number(A.armLength) || 0.75) * (Number(A.armScale) || 1) * 18;
    const wid = Math.max(2, (Number(A.armWidth) || 0.3) * (Number(A.armScale) || 1) * 18);
    const armHtml = A.hideCrosshair ? "" : [0, 90, 180, 270].map((deg) =>
      `<div style="position:absolute;left:${-wid / 2}px;top:${gap}px;width:${wid}px;height:${len}px;background:${A.armColor || "#fff"};border:${A.armOutline ? "1px solid " + (A.armBorder || "#000") : "none"};opacity:${A.armOpacity ?? 1};transform-origin:50% ${-gap}px;transform:rotate(${deg}deg);box-sizing:border-box;"></div>`
    ).join("");
    let centerHtml = "";
    if (!A.hideDot) {
      if (A.dotShape === "plus") {
        const pl = Number(A.dotPlusLen) || 8, pw = Number(A.dotPlusWidth) || 2;
        centerHtml = `<div style="position:absolute;left:${-pw / 2}px;top:${-pl / 2}px;width:${pw}px;height:${pl}px;background:${A.dotColor || "#fff"};"></div><div style="position:absolute;left:${-pl / 2}px;top:${-pw / 2}px;width:${pl}px;height:${pw}px;background:${A.dotColor || "#fff"};"></div>`;
      } else if (A.dotShape === "still") {
        const sl = (Number(A.staticLength) || 0.65) * 16, sw = Math.max(2, (Number(A.staticWidth) || 0.22) * 16), sg = Number(A.staticGap) || 4;
        centerHtml = [
          `left:${-sw / 2}px;top:${sg}px;width:${sw}px;height:${sl}px;`,
          `left:${-sw / 2}px;top:${-sg - sl}px;width:${sw}px;height:${sl}px;`,
          `top:${-sw / 2}px;left:${sg}px;width:${sl}px;height:${sw}px;`,
          `top:${-sw / 2}px;left:${-sg - sl}px;width:${sl}px;height:${sw}px;`
        ].map((st) => `<div style="position:absolute;${st}background:${A.staticColor || "#ffeb3b"};border:1px solid ${A.staticBorder || "#000"};"></div>`).join("");
      } else {
        const ds = Math.max(4, (Number(A.dotScale) || 1) * 6);
        centerHtml = `<div style="position:absolute;left:${-ds / 2}px;top:${-ds / 2}px;width:${ds}px;height:${ds}px;background:${A.dotColor || "#fff"};border:1px solid ${A.armBorder || "#000"};border-radius:${A.dotRound ? "50%" : "0"};"></div>`;
      }
    }
    box.innerHTML = `<div style="position:relative;width:0;height:0;">${armHtml}${centerHtml}</div>`;
  }

  document.addEventListener("pointerlockchange", applyCrosshair);

  // ---------------------------------------------------------------------------
  // 1b. Crosshair Code Decoder / Encoder (Valorant, CS2 & Solas codes)
  // ---------------------------------------------------------------------------
  const CS2_DICT = "ABCDEFGHJKLMNOPQRSTUVWXYZabcdefhijkmnopqrstuvwxyz23456789";
  const CS2_RX = new RegExp("^(?:CSGO(?:-?[" + CS2_DICT + "]{5}){5}|CS[" + CS2_DICT + "]{44})$");
  const HEX_RX = /^#(?:[0-9a-f]{3}|[0-9a-f]{6})$/i;
  const SOLAS_CH_PREFIX = "SOLAS-CH-";

  function clampNum(v, lo, hi) {
    return Math.min(hi, Math.max(lo, v));
  }
  function round2(v) {
    return Math.round(v * 100) / 100;
  }
  function rgbToHex(r, g, b) {
    return "#" + [r, g, b].map((x) => clampNum(x | 0, 0, 255).toString(16).padStart(2, "0")).join("");
  }

  function isValorantCode(code) {
    return /^\s*0\s*;/.test(String(code || ""));
  }
  function isCs2Code(code) {
    return CS2_RX.test(String(code || "").trim());
  }
  function isSolasCode(code) {
    return String(code || "").trim().startsWith(SOLAS_CH_PREFIX);
  }
  function isAnyCrosshairCode(code) {
    return isValorantCode(code) || isCs2Code(code) || isSolasCode(code);
  }

  function parseValorantCode(code) {
    const bad = () => new Error("Invalid Valorant crosshair code");
    const tokens = String(code || "").trim().replace(/;+$/, "").split(";").map((x) => x.trim());
    if (tokens[0] !== "0") throw bad();
    const sections = { "0": {} };
    let cur = "0";
    for (let i = 1; i < tokens.length; ) {
      if (/^[A-Z]$/.test(tokens[i])) {
        cur = tokens[i];
        sections[cur] = sections[cur] || {};
        i++;
        continue;
      }
      if (i + 1 >= tokens.length) throw bad();
      sections[cur][tokens[i]] = tokens[i + 1];
      i += 2;
    }
    const P = sections.P;
    if (!P) throw bad();
    const num = (k, def) => {
      if (!(k in P)) return def;
      const v = parseFloat(P[k]);
      if (!Number.isFinite(v)) throw bad();
      return v;
    };
    const height = (typeof window !== "undefined" && window.innerHeight > 0) ? window.innerHeight : 1080;
    const scaleK = height / 1080;
    const em = (px) => px / 21.06;

    const PRESETS = ["#ffffff", "#00ff00", "#7fff00", "#dfff00", "#ffff00", "#00ffff", "#ff00ff", "#ff0000"];
    const ci = Math.round(num("c", 0));
    let color = PRESETS[ci] || "#ffffff";
    if (ci === 8 && /^[0-9a-f]{6}([0-9a-f]{2})?$/i.test(P.u || "")) {
      color = "#" + P.u.slice(0, 6).toLowerCase();
    }
    const outline = num("h", 1) !== 0 && num("t", 1) > 0 && num("o", 0.5) >= 0.2;
    const ob = outline ? 1.053 : 0;

    const iT = num("0t", 2);
    const iA = num("0a", 0.8);
    const iO = num("0o", 3);
    let iL = num("0l", 6);
    if (iL <= 0 && "0v" in P) iL = Math.max(0, num("0v", 0));
    const inner = num("0b", 1) !== 0 && iT > 0 && iL > 0 && iA > 0.02;

    const oT = num("1t", 2);
    const oA = num("1a", 0.35);
    const oO = num("1o", 10);
    let oL = num("1l", 2);
    if (oL <= 0 && "1v" in P) oL = Math.max(0, num("1v", 0));
    const outer = num("1b", 1) !== 0 && oT > 0 && oL > 0 && oA > 0.02;

    const dZ = num("z", 2);
    const dA = num("a", 1);
    const dot = num("d", 0) !== 0 && dZ > 0 && dA > 0.02;

    const out = Object.assign({}, CROSSHAIR_PRESETS.Default, {
      armColor: color,
      armBorder: "#000000",
      armOutline: outline,
      hideCrosshair: !inner,
      dotColor: color,
      staticColor: color,
      armScale: 1
    });

    if (inner) {
      out.armOpacity = round2(clampNum(iA, 0.1, 1));
      out.armLength = round2(clampNum(em(iL + 2 * ob), 0.2, 2.0));
      out.armWidth = round2(clampNum(em(iT + 2 * ob), 0.1, 1.0));
      out.armGap = Math.round(clampNum((iO - ob) * scaleK, 0, 24));
    }
    if (dot) {
      out.hideDot = false;
      out.dotShape = "dot";
      out.dotRound = true;
      out.dotOpacity = round2(clampNum(dA, 0.1, 1));
      out.dotScale = round2(clampNum(dZ / 2, 0.5, 3));
    } else if (outer) {
      out.hideDot = false;
      out.dotShape = "still";
      out.staticLength = round2(clampNum(em(oL + 2 * ob), 0.2, 2.0));
      out.staticWidth = round2(clampNum(em(oT + 2 * ob), 0.1, 1.0));
      out.staticGap = Math.round(clampNum((oO - ob) * scaleK, 0, 20));
    } else {
      out.hideDot = true;
    }
    return out;
  }

  function decodeCs2ShareBytes(code) {
    const trimmed = String(code || "").trim();
    if (!CS2_RX.test(trimmed)) throw new Error("Invalid CS2 crosshair code");
    const legacy = trimmed.startsWith("CSGO");
    const chars = legacy ? trimmed.slice(4).replace(/-/g, "") : trimmed.slice(2);
    const n = legacy ? 18 : 32;
    const bytes = new Array(n).fill(0);
    for (const ch of Array.from(chars).reverse()) {
      let carry = CS2_DICT.indexOf(ch);
      for (let i = n - 1; i >= 0; i--) {
        const v = bytes[i] * 57 + carry;
        bytes[i] = v & 255;
        carry = v >> 8;
      }
      if (carry) throw new Error("Corrupted CS2 crosshair code");
    }
    let sum = 0;
    for (let i = 1; i < n; i++) sum = (sum + bytes[i]) % 256;
    if (bytes[0] !== sum) throw new Error("CS2 crosshair checksum mismatch");
    const i8 = (x) => (x << 24) >> 24;
    if (!legacy) {
      if (bytes[1] !== 1) throw new Error("Unsupported CS2 crosshair code version " + bytes[1]);
      const screenHeight = bytes[2] | (bytes[3] << 8);
      if (!screenHeight) throw new Error("Missing screen height in CS2 code");
      return {
        format: "cs2-v1",
        centerDot: !!(bytes[4] & 64),
        outlineMode: Math.min(bytes[13] >>> 6, 2),
        red: bytes[5],
        green: bytes[6],
        blue: bytes[7],
        alpha: bytes[8],
        outlineRed: bytes[9],
        outlineGreen: bytes[10],
        outlineBlue: bytes[11],
        outlineAlpha: bytes[12],
        gap: clampNum(((bytes[14] | (bytes[15] << 8)) << 16) >> 16, -3840, 3840),
        length: bytes[16],
        thickness: Math.min(bytes[13] & 63, 32),
        screenHeight: Math.max(screenHeight, 240)
      };
    }
    if (bytes[1] === 1) {
      return {
        format: "legacy-v1",
        gap: i8(bytes[2]) / 10,
        red: bytes[4],
        green: bytes[5],
        blue: bytes[6],
        alpha: bytes[7],
        colorIdx: bytes[10] & 7,
        outlineEnabled: (bytes[10] & 8) === 8,
        thickness: bytes[12] / 10,
        centerDot: ((bytes[13] >> 4) & 1) === 1,
        alphaEnabled: ((bytes[13] >> 4) & 4) === 4,
        length: bytes[14] / 10
      };
    }
    if (bytes[1] !== 3 && bytes[1] !== 4) {
      throw new Error("Unsupported CS2 crosshair code version " + bytes[1]);
    }
    const bits = (bytes[10] | (bytes[11] << 8) | (bytes[12] << 16) | (bytes[13] << 24)) >>> 0;
    return {
      format: "legacy-v" + bytes[1],
      centerDot: !!(bytes[2] & 64),
      outlineEnabled: bytes[1] === 3 ? !!(bytes[2] & 32) : ((bytes[13] >> 4) & 3) > 0,
      red: bytes[3],
      green: bytes[4],
      blue: bytes[5],
      alpha: bytes[6],
      gap: bytes[7],
      length: bytes[8],
      thickness: (bits >> 23) & 31,
      screenHeight: bytes[14] | (bytes[15] << 8)
    };
  }

  function parseCs2Code(code) {
    const c = decodeCs2ShareBytes(code);
    let rgb = [c.red, c.green, c.blue];
    let alpha = clampNum(c.alpha / 255, 0.1, 1);
    let outline = false;
    let outlineHex = "#000000";
    let thick = 2;
    let len = 6;
    let gap = 2;

    if (c.format === "legacy-v1") {
      const PRE = [[250, 50, 50], [50, 250, 50], [250, 250, 50], [50, 50, 250], [50, 250, 250]];
      if (c.colorIdx < 5) rgb = PRE[c.colorIdx] || PRE[1];
      if (!c.alphaEnabled) alpha = 1;
      outline = !!c.outlineEnabled;
      thick = Math.max(1, Math.round((c.thickness * 1080) / 480));
      len = Math.round((c.length * 1080) / 480);
      gap = Math.ceil((4 * 1080) / 1200 + c.gap);
    } else {
      const s = 1080 / (c.screenHeight || 1080);
      outline = c.format === "cs2-v1" ? c.outlineMode > 0 && c.outlineAlpha >= 51 : !!c.outlineEnabled;
      if (c.format === "cs2-v1") outlineHex = rgbToHex(c.outlineRed, c.outlineGreen, c.outlineBlue);
      thick = Math.max(1, round2(c.thickness * s));
      len = round2(c.length * s);
      gap = round2(c.gap * s);
    }
    const hexBody = rgbToHex(rgb[0], rgb[1], rgb[2]).slice(1).toUpperCase();
    const val = `0;P;c;8;u;${hexBody}FF;h;${outline ? 1 : 0};t;1;o;1;d;${c.centerDot ? 1 : 0};z;${thick};a;${round2(alpha)};0t;${thick};0l;${len};0o;${gap};0a;${round2(alpha)};0b;${len > 0 ? 1 : 0};1b;0`;
    const parsed = parseValorantCode(val);
    if (outline) parsed.armBorder = outlineHex;
    return parsed;
  }

  function sanitizeCrosshairObject(obj) {
    if (!obj || typeof obj !== "object" || Array.isArray(obj)) throw new Error("Invalid crosshair object");
    const allowed = {
      hideCrosshair: "bool",
      armColor: "hex",
      armBorder: "hex",
      armOutline: "bool",
      armLength: [0.2, 2.0],
      armWidth: [0.1, 1.0],
      armGap: [0, 24],
      armScale: [0.4, 2.5],
      armOpacity: [0.1, 1.0],
      hideDot: "bool",
      dotShape: "shape",
      dotColor: "hex",
      dotRound: "bool",
      dotScale: [0.5, 3.0],
      dotPlusLen: [4, 24],
      dotPlusWidth: [1, 6],
      staticColor: "hex",
      staticGap: [0, 20]
    };
    const out = {};
    let count = 0;
    for (const k of Object.keys(allowed)) {
      if (!Object.prototype.hasOwnProperty.call(obj, k)) continue;
      const spec = allowed[k];
      const v = obj[k];
      if (spec === "bool") {
        out[k] = !!v;
        count++;
      } else if (spec === "hex") {
        if (typeof v === "string" && HEX_RX.test(v)) {
          out[k] = v.toLowerCase();
          count++;
        }
      } else if (spec === "shape") {
        if (v === "dot" || v === "plus" || v === "still") {
          out[k] = v;
          count++;
        }
      } else if (Array.isArray(spec)) {
        const n = Number(v);
        if (Number.isFinite(n)) {
          out[k] = round2(clampNum(n, spec[0], spec[1]));
          count++;
        }
      }
    }
    if (!count) throw new Error("No valid crosshair fields found");
    return out;
  }

  function decodeCrosshairCode(raw) {
    const code = String(raw || "").trim();
    if (!code) throw new Error("Paste a crosshair code first");
    if (isSolasCode(code)) {
      const json = JSON.parse(atob(code.slice(SOLAS_CH_PREFIX.length)));
      return Object.assign({}, CROSSHAIR_PRESETS.Default, sanitizeCrosshairObject(json));
    }
    if (isValorantCode(code)) return parseValorantCode(code);
    if (isCs2Code(code)) return parseCs2Code(code);
    throw new Error("Unsupported code (use Valorant 0;P;..., CS2 CSGO-..., or Solas SOLAS-CH-...)");
  }

  function encodeSolasCode(cfg) {
    const clean = sanitizeCrosshairObject(cfg || getChConfig());
    return SOLAS_CH_PREFIX + btoa(JSON.stringify(clean));
  }

  function applyCrosshairCode(raw) {
    const parsed = decodeCrosshairCode(raw);
    const mod = R.getMod("custom-crosshair");
    if (!mod) throw new Error("Custom Crosshair Pro unavailable");
    Object.keys(parsed).forEach((k) => R.setValue(mod.id, k, parsed[k]));
    if (!mod.enabled) R.setEnabled(mod.id, true, true);
    applyCrosshair();
    document.dispatchEvent(new Event("sh:mods-changed"));
    return parsed;
  }

  function saveCrosshairProfileFromCode(name, raw) {
    const parsed = decodeCrosshairCode(raw);
    const cleanName = String(name || "").trim().slice(0, 36);
    if (!cleanName) throw new Error("Profile name required");
    const profiles = getProfiles();
    profiles[cleanName] = parsed;
    saveProfiles(profiles);
    return parsed;
  }

  window.__shCrosshairCodes = {
    decode: decodeCrosshairCode,
    encode: encodeSolasCode,
    isCode: isAnyCrosshairCode,
    applyCode: applyCrosshairCode,
    saveProfile: saveCrosshairProfileFromCode
  };

  R.registerMod({
    id: "custom-crosshair",
    section: "combat",
    name: "Custom Crosshair Pro",
    description: "Dynamic arms, dot/plus/static overlays, presets, Valorant/CS2 code import & live preview.",
    defaultEnabled: true,
    defaultBind: "",
    settings: [
      { key: "hideCrosshair", label: "Hide Dynamic Arms", type: "bool", def: false },
      { key: "armColor", label: "Arm Color", type: "color", def: "#ffffff" },
      { key: "armBorder", label: "Outline Color", type: "color", def: "#000000" },
      { key: "armOutline", label: "Arm Outline", type: "bool", def: true },
      { key: "armLength", label: "Arm Length", type: "range", min: 0.2, max: 2.0, step: 0.05, def: 0.75 },
      { key: "armWidth", label: "Arm Width", type: "range", min: 0.1, max: 1.0, step: 0.02, def: 0.3 },
      { key: "armGap", label: "Arm Gap (px)", type: "range", min: 0, max: 24, step: 1, def: 0 },
      { key: "armScale", label: "Arm Scale", type: "range", min: 0.4, max: 2.5, step: 0.05, def: 1 },
      { key: "armOpacity", label: "Arm Opacity", type: "range", min: 0.1, max: 1, step: 0.05, def: 1 },
      { key: "hideDot", label: "Hide Center Reticle", type: "bool", def: false },
      { key: "dotShape", label: "Center Shape", type: "select", options: [{ v: "dot", l: "Dot" }, { v: "plus", l: "Plus (+)" }, { v: "still", l: "Static 4-Arm" }], def: "dot" },
      { key: "dotColor", label: "Center Color", type: "color", def: "#ffffff" },
      { key: "dotRound", label: "Round Dot", type: "bool", def: true },
      { key: "dotScale", label: "Dot Scale", type: "range", min: 0.5, max: 3, step: 0.1, def: 1 },
      { key: "dotPlusLen", label: "Plus Length", type: "range", min: 4, max: 24, step: 1, def: 8 },
      { key: "dotPlusWidth", label: "Plus Thickness", type: "range", min: 1, max: 6, step: 1, def: 2 },
      { key: "staticColor", label: "Static Color", type: "color", def: "#ffeb3b" },
      { key: "staticGap", label: "Static Gap", type: "range", min: 0, max: 20, step: 1, def: 4 }
    ],
    onEnable: applyCrosshair,
    onDisable: applyCrosshair,
    onSettingChange: applyCrosshair,
    renderCustomPanel(container, mod) {
      const profiles = getProfiles();
      const wrap = document.createElement("div");
      wrap.className = "sh-subpanel";
      wrap.innerHTML = `
        <div style="display:flex;gap:10px;align-items:center;margin-bottom:8px;">
          <div id="sh-ch-preview" style="width:92px;height:74px;border-radius:8px;border:1px solid rgba(255,255,255,0.16);background:#1b2838;display:flex;align-items:center;justify-content:center;flex:none;"></div>
          <div style="flex:1;display:flex;flex-direction:column;gap:6px;">
            <div style="font-size:11px;font-weight:800;color:#9cb3cc;text-transform:uppercase;">Presets & Saved Profiles</div>
            <div style="display:flex;gap:6px;">
              <select id="sh-ch-prof-sel" class="sh-input" style="flex:1;"></select>
              <button type="button" class="sh-btn sh-btn-sm" id="sh-ch-load-btn">Load</button>
              <button type="button" class="sh-btn sh-btn-sm sh-btn-gold" id="sh-ch-save-btn">Save As</button>
            </div>
          </div>
        </div>
        <div style="display:flex;gap:6px;align-items:center;">
          <input id="sh-ch-code-inp" class="sh-input" type="text" placeholder="Paste Valorant (0;P;...), CS2 (CSGO-...), or Solas code..." style="flex:1;min-width:0;">
          <button type="button" class="sh-btn sh-btn-sm" id="sh-ch-import-btn">Import</button>
          <button type="button" class="sh-btn sh-btn-sm sh-btn-gold" id="sh-ch-copy-btn">Copy Code</button>
        </div>
      `;
      container.appendChild(wrap);
      const sel = wrap.querySelector("#sh-ch-prof-sel");
      Object.keys(profiles).forEach((n) => {
        const opt = document.createElement("option");
        opt.value = n;
        opt.textContent = n;
        sel.appendChild(opt);
      });
      renderCrosshairPreview(wrap.querySelector("#sh-ch-preview"));
      wrap.querySelector("#sh-ch-load-btn").onclick = () => {
        const chosen = getProfiles()[sel.value];
        if (!chosen) return;
        Object.keys(chosen).forEach((k) => R.setValue(mod.id, k, chosen[k]));
        applyCrosshair();
        document.dispatchEvent(new Event("sh:mods-changed"));
        if (window.__shToast) window.__shToast(`Crosshair loaded: ${sel.value}`, { type: "ok" });
      };
      wrap.querySelector("#sh-ch-save-btn").onclick = () => {
        const name = prompt("Save current crosshair profile as:");
        if (!name || !name.trim()) return;
        const p = getProfiles();
        p[name.trim()] = Object.assign({}, mod.values);
        saveProfiles(p);
        if (window.__shToast) window.__shToast(`Saved crosshair "${name.trim()}"`, { type: "ok" });
      };
      wrap.querySelector("#sh-ch-import-btn").onclick = () => {
        const inp = wrap.querySelector("#sh-ch-code-inp");
        try {
          applyCrosshairCode(inp.value);
          inp.value = "";
          if (window.__shToast) window.__shToast("Crosshair code imported!", { type: "ok" });
        } catch (err) {
          if (window.__shToast) window.__shToast(String(err.message || err), { type: "err" });
        }
      };
      wrap.querySelector("#sh-ch-copy-btn").onclick = () => {
        try {
          const code = encodeSolasCode(mod.values);
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(code).catch(() => {});
          }
          const inp = wrap.querySelector("#sh-ch-code-inp");
          if (inp) inp.value = code;
          if (window.__shToast) window.__shToast("Copied Solas crosshair code.", { type: "ok" });
        } catch (err) {
          if (window.__shToast) window.__shToast("Could not export code.", { type: "err" });
        }
      };
    }
  });

  // ---------------------------------------------------------------------------
  // 2. Per-Weapon Crosshair Switcher
  // ---------------------------------------------------------------------------
  const WEAPONS = ["EggK-47", "Dozen Gauge", "CSG-1", "RPEGG", "SMEGG", "M2DZ", "TriHard", "Cluck 9mm"];
  const GUN_CLASS_MAP = {
    EggK47: "EggK-47",
    DozenGauge: "Dozen Gauge",
    CSG1: "CSG-1",
    Cluck9mm: "Cluck 9mm",
    RPEGG: "RPEGG",
    SMG: "SMEGG",
    M24: "M2DZ",
    AUG: "TriHard"
  };
  let weaponPollStop = null;

  function detectActiveWeaponName() {
    const S = window.__shState;
    if (S) {
      if (S.gunClass && GUN_CLASS_MAP[S.gunClass]) return GUN_CLASS_MAP[S.gunClass];
      if (S.weaponName) return String(S.weaponName).trim();
    }
    const wEl = document.getElementById("weaponName");
    return wEl && document.pointerLockElement ? String(wEl.textContent || "").trim() : "";
  }

  function syncPerWeapon() {
    const pw = R.getMod("per-weapon-crosshair");
    const sg = R.getMod("shotgun-hide-dot");
    const wName = document.pointerLockElement ? detectActiveWeaponName() : "";

    if (pw && pw.enabled && wName) {
      const map = window.__shLSJson("sh-ch-weapon-map", {});
      const profName = map[wName];
      const prof = profName && getProfiles()[profName];
      activeWeaponOverride = prof || null;
    } else {
      activeWeaponOverride = null;
    }
    applyCrosshair();

    const hideSg = !!(sg && sg.enabled && ((window.__shState && window.__shState.gunClass === "DozenGauge") || /^\s*Dozen Gauge\s*$/i.test(wName)) && document.pointerLockElement);
    setStyleTag("sh-sg-hide-dot", hideSg ? "#reticleDot, #sh-ch-static-cont { display: none !important; visibility: hidden !important; }" : "");
  }

  if (window.__shOnWeaponChange) {
    window.__shOnWeaponChange(() => {
      const pw = R.getMod("per-weapon-crosshair");
      const sg = R.getMod("shotgun-hide-dot");
      if ((pw && pw.enabled) || (sg && sg.enabled)) syncPerWeapon();
    });
  }

  R.registerMod({
    id: "per-weapon-crosshair",
    section: "combat",
    name: "Per-Weapon Crosshair",
    description: "Automatically switches crosshair profiles based on equipped weapon.",
    defaultEnabled: false,
    defaultBind: "",
    onEnable() {
      if (!weaponPollStop) weaponPollStop = window.__shPoll(syncPerWeapon, 500, { inMatch: true });
      syncPerWeapon();
    },
    onDisable() {
      activeWeaponOverride = null;
      applyCrosshair();
    },
    renderCustomPanel(container) {
      const profiles = Object.keys(getProfiles());
      const map = window.__shLSJson("sh-ch-weapon-map", {});
      const grid = document.createElement("div");
      grid.className = "sh-subpanel";
      grid.style.cssText = "display:grid;grid-template-columns:1fr 1fr;gap:6px;";
      WEAPONS.forEach((w) => {
        const row = document.createElement("div");
        row.style.cssText = "display:flex;align-items:center;justify-content:space-between;gap:6px;font-size:12px;";
        row.innerHTML = `<span style="color:#d6e3f3;font-weight:700;">${w}</span>`;
        const sel = document.createElement("select");
        sel.className = "sh-input";
        sel.style.width = "125px";
        sel.innerHTML = `<option value="">(Global)</option>` + profiles.map((p) => `<option value="${p}">${p}</option>`).join("");
        sel.value = map[w] || "";
        sel.onchange = () => {
          const cur = window.__shLSJson("sh-ch-weapon-map", {});
          cur[w] = sel.value;
          window.__shLSWrite("sh-ch-weapon-map", JSON.stringify(cur), "ch.wmap");
          syncPerWeapon();
        };
        row.appendChild(sel);
        grid.appendChild(row);
      });
      container.appendChild(grid);
    }
  });

  // ---------------------------------------------------------------------------
  // 3. Hide Dot on Shotgun
  // ---------------------------------------------------------------------------
  R.registerMod({
    id: "shotgun-hide-dot",
    section: "combat",
    name: "Hide Dot on Shotgun",
    description: "Hides center reticle dot while wielding Dozen Gauge.",
    defaultEnabled: false,
    defaultBind: "",
    onEnable() {
      if (!weaponPollStop) weaponPollStop = window.__shPoll(syncPerWeapon, 500, { inMatch: true });
      syncPerWeapon();
    },
    onDisable: syncPerWeapon
  });

  // ---------------------------------------------------------------------------
  // 4. Hide Sniper Scope Lines
  // ---------------------------------------------------------------------------
  // Solid black outer mask with a clean transparent circular lens cutout (zero lines inside)
  const CLEAN_SCOPE_MASK_SVG = 'data:image/svg+xml,' + encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 1000" preserveAspectRatio="xMidYMid slice">' +
    '<defs><mask id="lens"><rect width="1000" height="1000" fill="#fff"/>' +
    '<circle cx="500" cy="500" r="468" fill="#000"/></mask></defs>' +
    '<rect width="1000" height="1000" fill="#000" mask="url(#lens)"/>' +
    '<circle cx="500" cy="500" r="468" fill="none" stroke="#000" stroke-width="6"/></svg>'
  );

  // Lightweight #scopeBorder style observer avoids global body:has() style-recalc stutter
  let scopeObserver = null;
  let observedScopeEl = null;

  function syncScopeBorderClass() {
    const el = document.getElementById("scopeBorder");
    if (!el || !document.documentElement) return;
    const vis = el.style && (el.style.display === "flex" || el.style.display === "block");
    if (vis) document.documentElement.classList.add("solas-scoped");
    else if (!(window.__shState && window.__shState.scoped)) {
      document.documentElement.classList.remove("solas-scoped");
    }
  }

  function ensureScopeObserver() {
    const mod = R.getMod("hide-scope-lines");
    if (!mod || !mod.enabled) {
      if (scopeObserver) {
        scopeObserver.disconnect();
        scopeObserver = null;
      }
      observedScopeEl = null;
      return;
    }
    const el = document.getElementById("scopeBorder");
    if (!el || el === observedScopeEl) return;
    if (scopeObserver) scopeObserver.disconnect();
    observedScopeEl = el;
    if (typeof MutationObserver === "function") {
      scopeObserver = new MutationObserver(syncScopeBorderClass);
      scopeObserver.observe(el, { attributes: true, attributeFilter: ["style"] });
    }
    syncScopeBorderClass();
  }

  window.__shPoll(ensureScopeObserver, 1500, { inMatch: true });

  function applyScopeLinesCss() {
    const mod = R.getMod("hide-scope-lines");
    if (!mod || !mod.enabled) {
      window.__shPerfState.hideScopeLines = false;
      setStyleTag("sh-scope-css", "");
      ensureScopeObserver();
      return;
    }
    window.__shPerfState.hideScopeLines = true;
    ensureScopeObserver();
    const v = mod.values || {};
    const rules = [];
    if (v.hideScopeGraphicLines !== false) {
      // Keep the black outer scope circle intact while stripping the crosshair lines baked into #maskmiddle
      rules.push(`#maskmiddle { background: url("${CLEAN_SCOPE_MASK_SVG}") center center / contain no-repeat !important; }`);
    }
    if (v.hideCrosshairLines !== false) {
      rules.push("html.solas-scoped #crosshairContainer, html.solas-scoped .crosshair { display: none !important; visibility: hidden !important; opacity: 0 !important; }");
    }
    if (v.hideRedDot !== false) {
      rules.push("#redDotReticle { display: none !important; visibility: hidden !important; }");
    }
    if (v.hideCenterDot === true) {
      rules.push("html.solas-scoped #reticleDot { display: none !important; visibility: hidden !important; }");
    }
    setStyleTag("sh-scope-css", rules.join("\n"));
  }

  R.registerMod({
    id: "hide-scope-lines",
    section: "combat",
    name: "Hide Sniper Scope Lines",
    description: "Removes the crosshair lines inside the sniper scope lens while keeping the black outer circle intact (plus optional AUG red-dot / center dot hide).",
    defaultEnabled: false,
    defaultBind: "",
    settings: [
      { key: "hideScopeGraphicLines", label: "Remove Scope Crosshair Lines (Keep Black Circle)", type: "bool", def: true },
      { key: "hideCrosshairLines", label: "Hide Dynamic Crosshair Lines While Scoped", type: "bool", def: true },
      { key: "hideRedDot", label: "Hide Tri-Hard (AUG) Red-Dot Reticle", type: "bool", def: true },
      { key: "hideCenterDot", label: "Hide Center Dot While Scoped", type: "bool", def: false }
    ],
    onEnable: applyScopeLinesCss,
    onDisable: applyScopeLinesCss,
    onSettingChange: applyScopeLinesCss
  });

  // ---------------------------------------------------------------------------
  // 5. FOV Controller & Legal Quick Zoom (60°–90°)
  // ---------------------------------------------------------------------------
  let savedBaseFov = null;

  function applyFov(deg) {
    const clamped = Math.max(60, Math.min(90, Math.round(Number(deg) || 72)));
    try {
      if (window.extern && typeof window.extern.previewFieldOfView === "function") {
        window.extern.previewFieldOfView(clamped);
      }
      const vd = window.vueApp && (window.vueApp.$data || window.vueApp);
      if (vd && vd.settingsUi && vd.settingsUi.settings) {
        vd.settingsUi.settings.fieldOfView = clamped;
      }
    } catch (_) {}
  }

  R.registerMod({
    id: "fov-controller",
    section: "combat",
    name: "Quick Zoom & FOV Lock",
    description: "Toggles legal zoom FOV (60°–90°) with a keybind and restores base FOV.",
    defaultEnabled: false,
    defaultBind: "KeyZ",
    settings: [
      { key: "zoomFov", label: "Zoom FOV (°)", type: "range", min: 60, max: 90, step: 1, def: 60 },
      { key: "baseFov", label: "Normal FOV (°)", type: "range", min: 60, max: 90, step: 1, def: 78 }
    ],
    onEnable(vals) {
      if (savedBaseFov === null) {
        const stored = Number(window.__shLSRead("fieldOfView", vals.baseFov || 78));
        savedBaseFov = Number.isFinite(stored) ? stored : 78;
      }
      applyFov(vals.zoomFov || 60);
    },
    onDisable(vals) {
      applyFov(vals.baseFov || savedBaseFov || 72);
      savedBaseFov = null;
    },
    onSettingChange(k, v, vals) {
      if (R.getMod("fov-controller").enabled && k === "zoomFov") applyFov(v);
      else if (!R.getMod("fov-controller").enabled && k === "baseFov") {
        window.__shLSWrite("fieldOfView", String(v), "fov.base");
        applyFov(v);
      }
    }
  });
})();
