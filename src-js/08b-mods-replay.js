// 08b-mods-replay.js — ShellShockers Replay Mod (Author: Lanrad | Credits: DANDE's ShellClips)
/*
MIT License
Copyright (c) 2026 Lanrad (ShellShockers Replay Mod)
Original ShellClips engine Copyright (c) 2026 DANDE.

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.
*/

(function () {
  "use strict";
  if (window.ssReplayMod || (window.top && window.top !== window)) return;

  const R = window.ShellHelperRegistry;
  const VERSION = "1.2.0";
  const AUTHOR = "Lanrad";
  const CREDITS = "Based on ShellClips by DANDE";
  const STORE = "ssReplayMod";
  const LEGACY_STORE = "ssShellClips";
  const ID = "ss-replay-mod";
  const MiB = 1024 * 1024;
  const warn = console.warn.bind(console, "[ShellShockers Replay Mod]");
  const warned = new Set();

  function once(error) {
    const msg = String(error);
    if (!warned.has(msg)) {
      warned.add(msg);
      warn(error);
    }
  }

  const el = (tag, cls, text) => {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  };
  const setChildren = (node, ...kids) => {
    if (!node) return;
    if (typeof node.replaceChildren === "function") {
      node.replaceChildren(...kids);
      return;
    }
    node.innerHTML = "";
    for (const k of kids) if (k) node.appendChild(k);
  };
  const byId = (id) => document.getElementById(id);
  const locked = () => !!document.pointerLockElement;
  const data = () => window.vueApp?.$data || window.vueApp || {};
  const inMatch = () => {
    const v = window.vueData;
    return !!(window.extern?.inGame ?? data().game?.on) &&
      (v?.screens?.game == null || v.showScreen === v.screens.game);
  };
  const sound = (name) => {
    try { window.BAWK?.play?.(name); } catch (_) {}
  };
  const clock = (s) => Math.floor(s / 60) + ":" + String(Math.floor(s % 60)).padStart(2, "0");
  const size = (n) => (n / 1048576).toFixed(1) + " MB";

  /* ---- Preferences (Strict Max 1080p & 60 FPS) ---- */
  const MAX_RES = 1080;
  const MAX_FPS = 60;
  const RATES = [30, 60];
  const SIZES = {
    720: ["720p · HD", 1280, 14, 20],
    1080: ["1080p · Full HD (Max)", 1920, 22, 32]
  };
  const profileFor = ({ resolution, fps }) => {
    const r = SIZES[resolution] ? resolution : 720;
    const f = RATES.includes(fps) ? fps : 60;
    const [label, width, ...mbps] = SIZES[r];
    return [label, width, r, f, mbps[RATES.indexOf(f)]];
  };
  function avcCodec(width, height, fps) {
    const blocks = Math.ceil(width / 16) * Math.ceil(height / 16);
    const speed = blocks * fps;
    const level = blocks <= 8704 && speed <= 522240 ? 42 :
      speed <= 983040 ? 51 : speed <= 2073600 ? 52 : 60;
    return "avc1.4200" + level.toString(16);
  }

  const DEFAULTS = Object.freeze({
    enabled: true,
    source: "game",
    resolution: 720,
    fps: 60,
    seconds: 30,
    audio: true,
    mic: false,
    auto: "off",
    indicator: true,
    download: false,
    fullSession: false,
    autoDownloadSession: true,
    smooth: true,
    best: 0,
    format: "mp4",
    schema: 3,
    panelKey: "Digit7",
    saveKey: "Digit8",
    recordKey: "Digit9"
  });
  const lengths = [5, 10, 15, 30, 45, 60, 90, 120];
  const keys = ["panelKey", "saveKey", "recordKey"];
  const keyPattern = /^(?:F[6789]|F10|Key[A-Z]|Digit\d|Numpad\d|BracketLeft|BracketRight|Semicolon|Quote|Comma|Period|Minus|Equal|Backquote|Backslash|Insert|Home|End|PageUp|PageDown)$/;

  function clean(s) {
    const out = { ...DEFAULTS };
    if (!s || typeof s !== "object") return out;
    if (s.format === "mkv") out.format = "mkv";
    if (s.source === "ui" || s.source === "tab") out.source = "ui";
    if (s.resolution != null && Number.isFinite(Number(s.resolution))) {
      out.resolution = Number(s.resolution) >= MAX_RES ? MAX_RES : 720;
    }
    if (s.fps != null && Number.isFinite(Number(s.fps))) {
      out.fps = Number(s.fps) >= MAX_FPS ? MAX_FPS : 30;
    }
    if (lengths.includes(Number(s.seconds))) out.seconds = Number(s.seconds);
    if (["off", "streak", "combo", "best", "all"].includes(s.auto)) out.auto = s.auto;
    if (Number.isSafeInteger(s.best) && s.best >= 0) out.best = s.best;
    for (const k of ["enabled", "audio", "mic", "indicator", "download", "fullSession", "autoDownloadSession", "smooth"]) {
      if (typeof s[k] === "boolean") out[k] = s[k];
    }
    const seen = new Set();
    for (const k of keys) {
      const val = s[k] === "" || (typeof s[k] === "string" && keyPattern.test(s[k])) ? s[k] : DEFAULTS[k];
      out[k] = seen.has(val) ? "" : val;
      seen.add(val);
    }
    return out;
  }

  let saved;
  try {
    const raw = localStorage.getItem(STORE) || localStorage.getItem(LEGACY_STORE);
    saved = clean(raw ? JSON.parse(raw) : null);
  } catch (_) {
    saved = clean();
  }

  function persistSettings() {
    try { localStorage.setItem(STORE, JSON.stringify(saved)); }
    catch (_) { notify("Settings will last until reload (storage limited)."); }
  }

  let running = false, timer = 0, session = null;
  let manual = false;
  let errorText = "", audioNotice = "", message = "", noteUntil = 0;
  let panel = null, launcher = null, toolbar = null, hud = null, style = null;
  let solasSyncFn = null;

  function configure(values) {
    const next = clean({ ...saved, ...values });
    const restart = ["resolution", "fps", "source", "smooth"].some((k) => next[k] !== saved[k]);
    const audioChange = next.audio !== saved.audio || next.mic !== saved.mic;
    const replayChange = next.enabled !== saved.enabled;
    const fullSessionChange = next.fullSession !== saved.fullSession;

    if (audioChange || (!next.enabled && !manual && !next.fullSession)) audioNotice = "";
    if (restart || (!next.enabled && !manual && !next.fullSession && session)) disarm();
    else if (audioChange) endSession();

    if (replayChange && session) {
      if (highlight?.label) session.worker.postMessage({ type: "save", label: highlight.label });
      session.worker.postMessage({ type: "replay", enabled: next.enabled });
      session.stats.buffered = 0;
    }
    if (fullSessionChange && session?.worker) {
      session.worker.postMessage({ type: "fullSession", enabled: next.fullSession });
      if (next.fullSession && !session.stats.recording) {
        session.worker.postMessage({ type: "record", enabled: true, fullSession: true });
      } else if (!next.fullSession && !manual && session.stats.recording) {
        session.worker.postMessage({ type: "record", enabled: false, forceDownload: next.autoDownloadSession });
      }
    }
    if (next.auto !== saved.auto || replayChange) resetHighlights();
    const lengthChanged = saved.seconds !== next.seconds;
    saved = next;
    persistSettings();
    if (lengthChanged) session?.worker?.postMessage({ type: "length", seconds: saved.seconds });
    if (running) tick();
    if (solasSyncFn) solasSyncFn();
    return { ...saved };
  }

  /* ---- MP4 writer shared by the capture worker and lossless trim ---- */
  function mp4(index, video, audio) {
    const { v, a, width, height, avcc, asc, rate, channels, opus } = index;
    const zeros = (n) => new Uint8Array(n);
    const u16 = (x) => Uint8Array.of(x >>> 8, x);
    const u32 = (x) => Uint8Array.of(x >>> 24, x >>> 16, x >>> 8, x);
    const str = (s) => Uint8Array.from(s, (c) => c.charCodeAt(0));
    function join(...parts) {
      const b = zeros(parts.reduce((n, p) => n + p.byteLength, 0));
      let off = 0;
      for (const p of parts) { b.set(p, off); off += p.byteLength; }
      return b;
    }
    const box = (name, ...parts) => {
      const payload = join(...parts);
      return join(u32(8 + payload.length), str(name), payload);
    };
    const full = (name, flags, ...parts) => box(name, u32(flags), ...parts);
    const desc = (tag, ...parts) => {
      const p = join(...parts);
      return join(Uint8Array.of(tag, p.length), p);
    };
    const ftyp = box("ftyp", str("isom"), u32(512), str("isomiso2avc1mp41"));
    const matrix = join(u32(65536), zeros(12), u32(65536), zeros(12), u32(1 << 30));
    const entry = join(zeros(6), u16(1));
    const avc1 = box("avc1", entry, zeros(16), u16(width), u16(height),
      u32(72 << 16), u32(72 << 16), u32(0), u16(1), zeros(32), u16(24), u16(65535), box("avcC", Uint8Array.from(avcc)));
    function audioEntry() {
      const header = join(entry, zeros(8), u16(channels), u16(16), zeros(4), u32(rate * 65536));
      if (opus) return box("Opus", header, box("dOps", Uint8Array.of(0, channels), u16(312), u32(rate), zeros(3)));
      return box("mp4a", header, full("esds", 0, desc(3, u16(2), zeros(1),
        desc(4, Uint8Array.of(64, 21), zeros(3), u32(128000), u32(128000), desc(5, Uint8Array.from(asc))),
        desc(6, Uint8Array.of(2)))));
    }
    function table(name, rows, fields = 1) {
      const bytes = zeros(rows.length * 4), view = new DataView(bytes.buffer);
      for (let i = 0; i < rows.length; i++) view.setUint32(i * 4, rows[i]);
      return full(name, 0, u32(rows.length / fields), bytes);
    }
    const offsets = [];
    let duration = 0;
    function track(samples, isVideo) {
      const scale = isVideo ? 90000 : rate;
      const lengths = [], sync = [], times = [];
      let ticks = 0;
      for (let i = 0; i < samples.length; i++) {
        const s = samples[i];
        const end = samples[i + 1]?.t ?? s.t + s.d;
        const unit = isVideo ? scale / index.fps : 1;
        const delta = Math.max(unit, Math.round((end - samples[0].t) * scale / (1e6 * unit)) * unit - ticks);
        ticks += delta;
        if (times.at(-1) === delta) times[times.length - 2]++;
        else times.push(1, delta);
        lengths.push(s.n);
        if (isVideo && s.key) sync.push(i + 1);
      }
      const ms = Math.round(ticks * 1000 / scale);
      const delay = Math.max(0, Math.round((samples[0].t - v[0].t) / 1000));
      duration = Math.max(duration, ms + delay);
      const tkhd = full("tkhd", 7, zeros(8), u32(isVideo ? 1 : 2), u32(0), u32(ms + delay),
        zeros(12), u16(isVideo ? 0 : 256), u16(0), matrix, u32(isVideo ? width << 16 : 0), u32(isVideo ? height << 16 : 0));
      const edits = delay ? box("edts", full("elst", 0, u32(2), u32(delay), u32(-1), u32(65536),
        u32(ms), u32(0), u32(65536))) : zeros(0);
      const mdhd = full("mdhd", 0, zeros(8), u32(scale), u32(ticks), u16(0x55c4), u16(0));
      const hdlr = full("hdlr", 0, u32(0), str(isVideo ? "vide" : "soun"), zeros(12), str("SolasReplay\0"));
      const dinf = box("dinf", full("dref", 0, u32(1), full("url ", 1)));
      const stbl = box("stbl", full("stsd", 0, u32(1), isVideo ? avc1 : audioEntry()),
        table("stts", times, 2), isVideo ? table("stss", sync) : zeros(0),
        table("stsc", [1, lengths.length, 1], 3), full("stsz", 0, u32(0), table("stsz", lengths).subarray(12)),
        table("stco", [0]));
      const minf = box("minf", isVideo ? full("vmhd", 1, zeros(8)) : full("smhd", 0, zeros(4)), dinf, stbl);
      const trak = box("trak", tkhd, edits, box("mdia", mdhd, hdlr, minf));
      offsets.push(new DataView(trak.buffer, trak.length - 4));
      return trak;
    }
    const tracks = [track(v, true)];
    if (a.length) tracks.push(track(a, false));
    const mvhd = full("mvhd", 0, zeros(8), u32(1000), u32(duration), u32(65536), u16(256), zeros(10), matrix, zeros(24), u32(3));
    const start = ftyp.length + 8 + mvhd.length + tracks.reduce((n, b) => n + b.length, 0) + 8;
    offsets[0].setUint32(0, start);
    if (a.length) offsets[1].setUint32(0, start + video.size);
    const blob = new Blob([ftyp, box("moov", mvhd, ...tracks), u32(8 + video.size + audio.size), str("mdat"), video, audio],
      { type: "video/mp4" });
    return { blob, index: { ...index, start, audioStart: start + video.size }, duration: duration / 1000 };
  }

  /* ---- Dedicated WebCodecs Worker (zero game-thread blocking) ---- */
  function recorderWorker() {
    "use strict";
    const send = (type, info = {}) => postMessage({ type, ...info });
    const MB = 1048576, SECOND = 1e6;
    const SESSION_PART_BYTES = 1500 * MB; // Safe under 32-bit MP4 chunk offsets
    let seconds, fps, hardware, videoEnc, audioEnc, videoReader, audioReader;
    let surface, uiCtx, overlay, newOverlay = false, uiFrames = 0;
    let width, height, avcc, asc, rate, channels, opus, offsetV, offsetA, bitrate;
    let sourceWidth, sourceHeight, sourceChanges = 0;
    let smooth = false, lastOverflow = -Infinity, easeUntil = 0, backoffs = 0;
    const memoryLimit = () => Math.min(384 * MB, Math.max(48 * MB, (seconds + 4) * (bitrate || 0) / 8 * 1.18));
    let lastKey = -Infinity, lastFrame = -Infinity, nextFrame = 0;
    let live = true, frames = 0, dropped = 0, reportAt = performance.now(), lastOutput = reportAt;
    let video = [], audio = [], headV = 0, headA = 0, bytes = 0, rec = null, replay = true, fullSessionMode = false;
    let lastVideo = -Infinity, lastAudio = -Infinity;
    const startTime = () => video[headV]?.t ?? 0;
    const endTime = () => video.at(-1)?.t ?? 0;
    const info = () => ({
      width, height, fps, hardware, bitrate, sourceWidth, sourceHeight, sourceChanges,
      audio: asc ? (opus ? "Opus" : "AAC") : "",
      dropped, backoffs, frames, uiFrames, bytes,
      buffered: (endTime() - startTime()) / SECOND,
      recording: !!rec,
      fullSessionRecording: !!(rec && rec.isFullSession),
      recordingBytes: rec?.bytes || 0,
      elapsed: rec?.firstVideoT != null ? Math.max(0, (lastVideo - rec.firstVideoT) / SECOND) : 0,
    });

    function prune() {
      const cutoff = endTime() - seconds * SECOND;
      let keep = headV;
      for (let i = headV + 1; i < video.length; i++) {
        if (video[i].key) {
          if (video[i].t > cutoff && bytes <= memoryLimit()) break;
          for (; keep < i; keep++) bytes -= video[keep].n;
        }
      }
      for (; headV < keep; headV++) video[headV] = null;
      while (headA < audio.length && audio[headA].t < startTime()) {
        bytes -= audio[headA].n;
        audio[headA++] = null;
      }
      if (headV >= 256) { video = video.slice(headV); headV = 0; }
      if (headA >= 512) { audio = audio.slice(headA); headA = 0; }
    }

    function pack(samples) {
      const parts = [], list = [];
      let i = 0;
      while (i < samples.length) {
        const first = i;
        let n = 0;
        while (i < samples.length && n < 2 * MB) n += samples[i++].n;
        const block = new Uint8Array(n);
        let pos = 0;
        for (let j = first; j < i; j++) {
          const { chunk, ...entry } = samples[j];
          chunk.copyTo(block.subarray(pos, pos + entry.n));
          pos += entry.n;
          list.push(entry);
        }
        parts.push(new Blob([block]));
      }
      return { list, blob: new Blob(parts) };
    }

    function flushRec(recObj) {
      if (!recObj) return;
      if (recObj.v.length) {
        const pv = pack(recObj.v);
        recObj.vParts.push(pv.blob);
        for (const m of pv.list) recObj.vMeta.push(m);
        recObj.v.length = 0;
      }
      if (recObj.a.length) {
        const pa = pack(recObj.a);
        recObj.aParts.push(pa.blob);
        for (const m of pa.list) recObj.aMeta.push(m);
        recObj.a.length = 0;
      }
      recObj.pendingBytes = 0;
    }

    function saveClip(label, recording = null, forceDownload = false) {
      try {
        if (!recording) prune();
        let vList, vBlob, aList, aBlob;
        if (recording) {
          flushRec(recording);
          vList = recording.vMeta;
          if (!avcc || !vList[0]?.key || vList.length < 2) {
            return send("note", { message: "Session recording was too short to save." });
          }
          vBlob = new Blob(recording.vParts);
          const endT = vList.at(-1).t + vList.at(-1).d;
          let rawA = new Blob(recording.aParts);
          let aMeta = recording.aMeta;
          let keepLen = aMeta.length;
          while (keepLen > 0 && aMeta[keepLen - 1].t >= endT) keepLen--;
          if (asc && keepLen > 0) {
            aList = aMeta.slice(0, keepLen);
            const totalABytes = aList.reduce((acc, s) => acc + s.n, 0);
            aBlob = rawA.slice(0, totalABytes);
          } else {
            aList = [];
            aBlob = new Blob([]);
          }
        } else {
          const v = video.slice(headV);
          if (!avcc || !v[0]?.key || v.length < 2) {
            return send("note", { message: "Instant replay is warming up..." });
          }
          const endT = v.at(-1).t + v.at(-1).d;
          const a = asc ? audio.slice(headA).filter((s) => s.t >= v[0].t && s.t < endT) : [];
          const pv = pack(v), pa = pack(a);
          vList = pv.list; vBlob = pv.blob;
          aList = pa.list; aBlob = pa.blob;
        }
        const result = mp4({ width, height, fps, bitrate, avcc, asc, rate, channels, opus, v: vList, a: aList }, vBlob, aBlob);
        const index = new Blob([JSON.stringify(result.index)]);
        const endT = vList.at(-1).t + vList.at(-1).d;
        const startMs = performance.timeOrigin + vList[0].t / 1000;
        const endMs = performance.timeOrigin + endT / 1000;
        send("clip", {
          label,
          width,
          height,
          hasAudio: !!aList.length,
          startMs,
          endMs,
          duration: result.duration,
          blob: result.blob,
          index,
          isFullSession: !!recording?.isFullSession,
          forceDownload: !!forceDownload
        });
      } catch (err) {
        send("note", { message: "Could not finalize clip: " + err.message });
      }
    }

    function beginRecording(isFullSession = fullSessionMode, part = 1) {
      rec = {
        v: [], a: [], vParts: [], aParts: [], vMeta: [], aMeta: [],
        bytes: 0, pendingBytes: 0, firstVideoT: null,
        isFullSession: !!isFullSession, part
      };
      lastKey = -Infinity;
    }

    function finishRecording(label, forceDownload = false) {
      if (!rec) return;
      const file = rec;
      rec = null;
      const finalLabel = label || (file.isFullSession ? (file.part > 1 ? `Full Session · Part ${file.part}` : "Full Session") : "Recording");
      saveClip(finalLabel, file, forceDownload);
      send("stats", info());
    }

    function push(chunk, isVideo) {
      const entry = {
        t: Math.round(chunk.timestamp + (isVideo ? offsetV : offsetA)),
        d: chunk.duration || Math.round(isVideo ? SECOND / fps : SECOND * (opus ? 960 : 1024) / rate),
        n: chunk.byteLength,
        key: isVideo && chunk.type === "key",
        chunk,
      };
      if (entry.t <= (isVideo ? lastVideo : lastAudio)) return;
      if (isVideo) lastVideo = entry.t;
      else lastAudio = entry.t;

      const key = isVideo && entry.key;
      if (rec) {
        const hasFirstV = rec.firstVideoT != null;
        if (isVideo && (hasFirstV || key)) {
          if (!hasFirstV) rec.firstVideoT = entry.t;
          rec.v.push(entry);
          rec.bytes += entry.n;
          rec.pendingBytes += entry.n;
        } else if (!isVideo && hasFirstV && entry.t >= rec.firstVideoT) {
          rec.a.push(entry);
          rec.bytes += entry.n;
          rec.pendingBytes += entry.n;
        }
        if (rec.pendingBytes >= 16 * MB) flushRec(rec);
        if (rec.isFullSession) {
          if (rec.bytes >= SESSION_PART_BYTES) {
            const nextPart = rec.part + 1;
            finishRecording(`Full Session · Part ${rec.part}`, true);
            beginRecording(true, nextPart);
          }
        } else if (rec.vMeta.length + rec.v.length > 0 && rec.firstVideoT != null) {
          const elapsedUs = lastVideo - rec.firstVideoT;
          if (rec.bytes >= Math.max(480 * MB, bitrate * 60 / 8) || elapsedUs >= 1800 * SECOND) {
            finishRecording("Recording · limit reached", false);
            send("limit");
          }
        }
      }

      if (!replay || (!video.length && !key)) return;
      (isVideo ? video : audio).push(entry);
      bytes += entry.n;
      if (key) prune();
      if (bytes > memoryLimit() + 16 * MB) fail(new Error("Encoder exceeded replay memory budget."));
    }

    function videoOutput(chunk, meta) {
      if (!live) return;
      const description = meta?.decoderConfig?.description;
      if (description) avcc = Array.from(new Uint8Array(description));
      lastOutput = performance.now();
      frames++;
      push(chunk, true);
      if (frames === 1) send("stats", info());
    }
    function audioOutput(chunk, meta) {
      if (!live) return;
      const description = meta?.decoderConfig?.description;
      if (description) asc = Array.from(new Uint8Array(description));
      if (opus) asc = [];
      push(chunk, false);
    }
    function closeEncoder(enc) { try { enc?.close(); } catch (_) {} }
    function audioError() {
      closeEncoder(audioEnc);
      audioEnc = null;
      audioReader?.cancel().catch(() => {});
      if (live) send("audioError", { message: "Audio encoder unavailable. Recording video only." });
    }
    async function readAudio() {
      try {
        while (live) {
          const { value: f, done } = await audioReader.read();
          if (done) return;
          try {
            if (!live) return;
            if (offsetA == null) {
              offsetA = performance.now() * 1000 - f.timestamp - (f.duration || 0);
              rate = f.sampleRate;
              channels = f.numberOfChannels;
              const cfg = { codec: "mp4a.40.2", sampleRate: rate, numberOfChannels: channels, bitrate: 128000 };
              opus = !(await AudioEncoder.isConfigSupported(cfg)).supported;
              if (opus) cfg.codec = "opus";
              if (!live) return;
              audioEnc = new AudioEncoder({ output: audioOutput, error: audioError });
              audioEnc.configure(cfg);
            }
            if (audioEnc?.state === "configured" && audioEnc.encodeQueueSize < 12) audioEnc.encode(f);
          } finally { f.close(); }
        }
      } catch (_) { audioError(); }
    }
    async function initVideo(f, profile) {
      const [, w, h, target, mbps] = profile;
      const clampedW = Math.min(1920, w);
      const clampedH = Math.min(1080, h);
      const clampedFps = Math.min(60, target);
      const scale = Math.min(1, clampedW / f.displayWidth, clampedH / f.displayHeight);
      width = Math.max(2, Math.floor(f.displayWidth * scale / 2) * 2);
      height = Math.max(2, Math.floor(f.displayHeight * scale / 2) * 2);
      fps = clampedFps;
      bitrate = mbps * 1e6;
      const cfg = {
        codec: avcCodec(width, height, fps), width, height, framerate: fps, bitrate, bitrateMode: "variable",
        hardwareAcceleration: "prefer-hardware", latencyMode: "realtime", avc: { format: "avc" },
      };
      hardware = (await VideoEncoder.isConfigSupported(cfg)).supported;
      if (!hardware) {
        cfg.hardwareAcceleration = "no-preference";
        if (!(await VideoEncoder.isConfigSupported(cfg)).supported) {
          throw new Error("Encoder cannot handle this resolution or FPS. Try 720p.");
        }
      }
      if (!live) return;
      videoEnc = new VideoEncoder({ output: videoOutput, error: fail });
      videoEnc.configure(cfg);
    }
    function encodeVideo(frame, keyFrame) {
      if (!surface || !overlay) {
        videoEnc.encode(frame, { keyFrame });
        return;
      }
      let output;
      try {
        if (!uiCtx) {
          surface.width = width;
          surface.height = height;
          uiCtx = surface.getContext("2d", { alpha: false });
        }
        uiCtx.drawImage(frame, 0, 0, width, height);
        uiCtx.drawElementImage(overlay, 0, 0, width, height);
        const init = { timestamp: frame.timestamp };
        if (frame.duration) init.duration = frame.duration;
        output = new VideoFrame(surface, init);
      } catch (_) {
        overlay.close();
        surface = uiCtx = overlay = null;
        send("uiError");
        videoEnc.encode(frame, { keyFrame });
        return;
      }
      try {
        videoEnc.encode(output, { keyFrame });
        uiFrames++;
        if (newOverlay) { newOverlay = false; send("painted"); }
      } finally { output.close(); }
    }
    async function readVideo(profile) {
      while (live) {
        const { value: f, done } = await videoReader.read();
        if (done) { if (live) finish("Video source ended."); return; }
        try {
          if (!live) return;
          if (!videoEnc) {
            offsetV = performance.now() * 1000 - f.timestamp;
            await initVideo(f, profile);
          }
          if (!live || f.timestamp <= lastFrame) continue;
          const step = SECOND / fps;
          if (f.timestamp < nextFrame - step * 0.49 || f.timestamp - lastFrame < step * 0.30) continue;
          nextFrame = Math.max(nextFrame + step, f.timestamp + step * 0.5);
          const now = performance.now();
          if (smooth && now < easeUntil && f.timestamp - lastFrame < step * 1.45) {
            dropped++;
            continue;
          }
          if (videoEnc.encodeQueueSize >= (smooth ? 2 : 3)) {
            dropped++;
            if (smooth && now - lastOverflow < 400 && now >= easeUntil) {
              backoffs++;
              easeUntil = now + 500;
              send("pressure");
            }
            lastOverflow = now;
            continue;
          }
          if (sourceWidth !== f.displayWidth || sourceHeight !== f.displayHeight) {
            if (sourceWidth) sourceChanges++;
            sourceWidth = f.displayWidth;
            sourceHeight = f.displayHeight;
          }
          const keyFrame = f.timestamp - lastKey >= 3 * SECOND - step * 0.5;
          if (keyFrame) lastKey = f.timestamp;
          encodeVideo(f, keyFrame);
          lastFrame = f.timestamp;
        } finally { f.close(); }
      }
    }
    function finish(message = "", pending = "", forceDownload = false) {
      if (!live) return;
      live = false;
      if (pending) saveClip(pending, null, false);
      finishRecording(null, forceDownload);
      videoReader?.cancel().catch(() => {});
      audioReader?.cancel().catch(() => {});
      closeEncoder(videoEnc);
      closeEncoder(audioEnc);
      overlay?.close();
      send("done", { message });
      self.close();
    }
    function fail(error) { finish(error.message || "Recorder stopped. Try 720p or 30 FPS."); }
    let reported = 0;
    self.onmessage = ({ data: msg }) => {
      try {
        switch (msg.type) {
          case "start":
            seconds = msg.seconds;
            surface = msg.surface;
            replay = msg.replay !== false;
            smooth = !!msg.smooth;
            fullSessionMode = !!msg.fullSession;
            if (msg.record) beginRecording(fullSessionMode, 1);
            videoReader = msg.video.getReader();
            if (msg.audio) { audioReader = msg.audio.getReader(); readAudio(); }
            readVideo(msg.profile).catch(fail);
            setInterval(() => {
              const now = performance.now();
              if (now - lastOutput > 8000) {
                finish("No video frames received. Try reopening capture.");
              } else {
                send("stats", { ...info(), actual: Math.round((frames - reported) * 1000 / (now - reportAt)) });
                reported = frames;
                reportAt = now;
              }
            }, 1000);
            break;
          case "overlay":
            overlay?.close();
            overlay = msg.image;
            newOverlay = true;
            break;
          case "length":
            seconds = msg.seconds;
            if (replay) prune();
            break;
          case "fullSession":
            fullSessionMode = !!msg.enabled;
            if (rec) rec.isFullSession = fullSessionMode;
            send("stats", info());
            break;
          case "replay":
            replay = msg.enabled;
            if (replay) lastKey = -Infinity;
            else {
              video = [];
              audio = [];
              headV = headA = bytes = 0;
            }
            send("stats", info());
            break;
          case "save":
            if (replay) saveClip(msg.label, null, !!msg.forceDownload);
            break;
          case "record":
            if (msg.enabled ?? !rec) {
              if (!rec) beginRecording(msg.fullSession ?? fullSessionMode, 1);
              send("stats", info());
            } else {
              finishRecording(null, !!msg.forceDownload);
            }
            break;
          case "stop":
            finish("", msg.pending, !!msg.forceDownload);
            break;
        }
      } catch (e) { fail(e); }
    };
  }

  /* ---- Capture Lifecycle ---- */
  const closing = new Set();
  function notify(text) {
    if (!running) return;
    message = text;
    noteUntil = Date.now() + 3800;
    paintStatus();
  }
  function gameCanvas() {
    const target = document.pointerLockElement;
    return target instanceof HTMLCanvasElement ? target : byId("rustCanvas") || byId("canvas");
  }
  function stopTracks(stream) {
    for (const t of stream?.getTracks() || []) { t.onended = null; t.stop(); }
  }
  function uiUnavailable(s) {
    if (session !== s) return;
    if (s.ui) {
      s.ui.stop();
      s.ui = null;
      s.worker.postMessage({ type: "overlay", image: null });
    }
    s.uiNotice = "UI overlay unavailable; recording game canvas only.";
    notify(s.uiNotice);
  }
  function gameOverlay(s) {
    let app = byId("app");
    const canvas = el("canvas");
    canvas.setAttribute("content", "drawable");
    if (!app || canvas.content !== "drawable" || !canvas.captureElementImage ||
        !canvas.transferControlToOffscreen || !window.OffscreenCanvasRenderingContext2D?.prototype.drawElementImage) {
      throw new Error("HTML-in-Canvas unavailable");
    }
    const host = el("div");
    host.id = ID + "-capture";
    host.inert = true;
    host.setAttribute("aria-hidden", "true");
    host.style.cssText = "position:fixed;inset:0;opacity:0!important;overflow:hidden;contain:strict;pointer-events:none!important";
    const shadow = host.attachShadow({ mode: "closed" });
    for (const sheet of document.styleSheets) {
      const owner = sheet.ownerNode;
      if (sheet.disabled || !owner || owner.id === ID + "-style") continue;
      if (owner.localName === "style") shadow.append(el("style", null, owner.textContent));
      else if (sheet.href && new URL(sheet.href).origin === location.origin) {
        const link = el("link");
        link.rel = "stylesheet";
        link.href = sheet.href;
        link.media = sheet.media.mediaText;
        shadow.append(link);
      }
    }
    canvas.style.cssText = "display:block!important;width:100vw!important;height:100vh!important;font:inherit;color:inherit";
    const layer = el("div");
    layer.setAttribute("drawable", "");
    layer.style.cssText = "position:relative;width:100vw;height:100vh;overflow:hidden;background:transparent";
    const mount = el("div");
    if (app.parentElement?.id === "app-mount") mount.id = "app-mount";
    layer.append(mount);
    canvas.append(layer);
    shadow.append(canvas);
    const surface = canvas.transferControlToOffscreen();
    const copies = new WeakMap();
    const attributes = ["class", "style", "hidden", "id", "src", "href", "xlink:href", "fill", "stroke", "stroke-width",
      "stroke-dasharray", "stroke-dashoffset", "opacity", "viewBox", "width", "height", "x", "y", "cx", "cy", "r", "d",
      "transform", "points", "offset", "stop-color", "disabled", "checked", "selected", "aria-pressed", "type", "min", "max", "step", "placeholder"];
    const tags = /^(div|section|article|header|footer|aside|main|nav|menu|figure|picture|span|p|i|b|small|strong|em|u|s|a|img|br|hr|h[1-6]|ul|li|ol|label|input|button|select|option|table|thead|tbody|tr|th|td|svg|g|use|path|rect|circle|polygon|polyline|line|defs|symbol|mask|clipPath|linearGradient|stop|text|tspan)$/;
    function syncAttr(node, out, key) {
      let val = node.getAttribute(key);
      if (key === "src" || key.endsWith("href")) {
        if (node.localName === "use") {
          if (!val?.startsWith("#")) val = null;
        } else if (node.localName !== "img" || !val || !node.src.startsWith(location.origin + "/")) val = null;
      }
      if (key === "xlink:href") key = "href";
      if (val == null) out.removeAttribute(key);
      else out.setAttribute(key, val);
    }
    function visibleRoot(n) {
      return !/firebase|signin|login|password|auth|payment/i.test(n.id) &&
        (n.id === "main-content" || getComputedStyle(n).display !== "none");
    }
    function copy(node) {
      let out;
      if (node.nodeType === 3) out = document.createTextNode(node.data);
      else {
        if (node.nodeType !== 1 || !tags.test(node.localName) || node.id.startsWith(ID) ||
            node.isContentEditable || (node.parentNode === app && !visibleRoot(node)) ||
            /^(home_screen|equip_screen|photoBooth|paper_doll_container|firebaseID)$/.test(node.id)) return null;
        if (node.localName === "input" && node.id !== "chatIn" && !/^(checkbox|radio|range)$/.test(node.type)) return null;
        out = document.createElementNS(node.namespaceURI, node.localName);
        for (const attr of node.attributes) if (attributes.includes(attr.name)) syncAttr(node, out, attr.name);
        if (node.localName === "input") {
          out.autocomplete = "off";
          out.checked = node.checked;
          if (node.type === "range") out.value = node.value;
        }
        for (let child = node.firstChild; child; child = child.nextSibling) {
          const item = copy(child);
          if (item) out.append(item);
        }
      }
      copies.set(node, out);
      return out;
    }
    function insert(node, parent) {
      const out = copy(node);
      if (!out) return;
      let next;
      for (let sibling = node.nextSibling; sibling; sibling = sibling.nextSibling) {
        const ref = copies.get(sibling);
        if (ref?.parentNode === parent) { next = ref; break; }
      }
      parent.insertBefore(out, next || null);
    }
    function syncControl({ target }) {
      const out = copies.get(target);
      if (!out) return;
      if (target.localName === "select") out.selectedIndex = target.selectedIndex;
      if (target.localName !== "input") return;
      if (target.type === "range") out.value = target.value;
      if (target.type === "checkbox" || target.type === "radio") out.checked = target.checked;
    }
    for (const svg of document.querySelectorAll("body > svg")) {
      const icons = copy(svg);
      if (icons) layer.prepend(icons);
    }
    const changes = new MutationObserver((records) => {
      if (session !== s) return;
      try {
        for (const { type, target, addedNodes, removedNodes, attributeName } of records) {
          const out = copies.get(target);
          if (!out) {
            if (target.parentNode === app && type === "attributes" && visibleRoot(target)) insert(target, copies.get(app));
            continue;
          }
          if (type === "characterData") out.data = target.data;
          else if (type === "attributes") syncAttr(target, out, attributeName);
          else {
            for (const node of removedNodes) {
              const old = copies.get(node);
              if (old?.parentNode === out) old.remove();
              copies.delete(node);
            }
            for (const node of addedNodes) if (node.parentNode === target) insert(node, out);
          }
        }
      } catch (e) { once(e); uiUnavailable(s); }
    });
    let busy = false, dirty = false;
    function flush() {
      if (busy || !dirty || session !== s || !s.ui) return;
      let image;
      try {
        image = canvas.captureElementImage(layer);
        s.worker.postMessage({ type: "overlay", image }, [image]);
        busy = true;
        dirty = false;
      } catch (e) {
        image?.close();
        once(e);
        uiUnavailable(s);
      }
    }
    function paint() { dirty = true; flush(); }
    function detach() {
      changes.disconnect();
      app.removeEventListener("input", syncControl, true);
    }
    function attach(root) {
      app = root;
      mount.replaceChildren(copy(root));
      changes.observe(root, { childList: true, attributes: true, attributeFilter: attributes, subtree: true, characterData: true });
      root.addEventListener("input", syncControl, true);
    }
    function refresh() {
      if (app.isConnected) return;
      detach();
      mount.replaceChildren();
      const root = byId("app");
      if (root) attach(root);
    }
    function stop() {
      detach();
      canvas.removeEventListener("paint", paint);
      host.remove();
    }
    attach(app);
    canvas.addEventListener("paint", paint);
    document.body.append(host);
    return { surface, refresh, stop, painted() { busy = false; flush(); } };
  }

  function connectSound(s) {
    if (!saved.audio && !saved.mic) return null;
    const b = window.BAWK;
    const game = saved.audio && b?.gainNode && b.audioCtx?.createMediaStreamDestination && b.audioCtx.state !== "closed";
    if (!game && !saved.mic) return null;
    try {
      const ctx = game ? b.audioCtx : (s.ownedCtx = new AudioContext({ sampleRate: 48000 }));
      s.audioDest = ctx.createMediaStreamDestination();
      if (game) {
        if (saved.mic) {
          s.gameGain = ctx.createGain();
          s.gameGain.connect(s.audioDest);
        }
        s.audioNode = b.gainNode;
        s.audioNode.connect(s.gameGain || s.audioDest);
        s.gameSound = true;
      } else if (saved.audio) audioNotice = "Game audio unavailable; capturing microphone only.";
      return s.audioDest.stream.getAudioTracks()[0];
    } catch (err) {
      releaseAudio(s);
      audioNotice = "Audio capture unavailable; recording video only.";
      once(err);
      return null;
    }
  }
  function releaseMic(s) {
    try { s.micNode?.disconnect(); } catch (_) {}
    if (s.micTrack) {
      s.micTrack.onmute = s.micTrack.onunmute = null;
      s.micEnd = performance.timeOrigin + performance.now();
    }
    stopTracks(s.micStream);
    s.micStream = s.micNode = s.micTrack = null;
    s.micPending = false;
    if (s.gameGain) s.gameGain.gain.value = 1;
  }
  function releaseAudio(s) {
    releaseMic(s);
    try { s.audioNode?.disconnect(s.gameGain || s.audioDest); } catch (_) {}
    try { s.gameGain?.disconnect(); } catch (_) {}
    stopTracks(s.audioDest?.stream);
    s.audioDest = s.audioNode = s.gameGain = null;
    if (s.ownedCtx) {
      s.ownedCtx.close().catch(() => {});
      s.ownedCtx = null;
    }
  }
  function micUnavailable(s, reason) {
    if (!running || session !== s || !s.audioDest) return;
    if (s.gameSound) releaseMic(s);
    else releaseAudio(s);
    saved.mic = false;
    persistSettings();
    if (panel?.page === "settings") {
      panel.draft.mic = false;
      if (panel.body.querySelector("[data-microphone]:checked")) showSettings(panel);
    }
    audioNotice = reason + " Enable Microphone in Settings to retry.";
    notify(audioNotice);
  }
  async function connectMicrophone(s) {
    s.micPending = true;
    let stream;
    try {
      stream = await navigator.mediaDevices.getUserMedia({ audio: true, video: false });
      if (session !== s || !running || !saved.mic || !s.audioDest || document.hidden || (!saved.fullSession && !inMatch())) return;
      const track = stream.getAudioTracks()[0];
      if (track?.readyState !== "live") throw new Error("Microphone disconnected");
      const ctx = s.audioDest.context;
      if (s.ownedCtx && ctx.state === "suspended") ctx.resume().catch(() => micUnavailable(s, "Microphone unavailable."));
      s.micNode = ctx.createMediaStreamSource(stream);
      s.micNode.connect(s.audioDest);
      if (s.gameGain) s.gameGain.gain.value = 0.65;
      s.micTrack = track;
      s.micStream = stream;
      s.micStart = performance.timeOrigin + performance.now();
      stream = null;
      track.onended = () => micUnavailable(s, "Microphone disconnected.");
      track.onmute = track.onunmute = () => paintStatus();
    } catch (e) {
      micUnavailable(s, e.name === "NotAllowedError" ? "Microphone permission denied." : "Microphone unavailable.");
    } finally {
      stopTracks(stream);
      s.micPending = false;
      if (session === s) paintStatus();
    }
  }
  function releaseInputs(s) {
    const caf = (window.__shNativeRAF && window.__shNativeRAF.cancel) || cancelAnimationFrame;
    if (s.pump != null) caf(s.pump);
    s.pump = null;
    s.ui?.stop();
    s.ui = null;
    releaseAudio(s);
    stopTracks(s.gameStream);
    s.gameStream = null;
  }
  function destroy(s) {
    clearTimeout(s.timeout);
    closing.delete(s);
    releaseInputs(s);
    s.worker?.terminate();
    if (s.url) URL.revokeObjectURL(s.url);
    s.url = s.worker = null;
  }
  function endSession(forceDownload = false) {
    const s = session;
    if (!s) return;
    session = null;
    manual = false;
    const pending = highlight?.label || "";
    resetHighlights();
    if (!s.worker) { destroy(s); return; }
    closing.add(s);
    s.worker.postMessage({ type: "stop", pending, forceDownload: !!forceDownload });
    releaseInputs(s);
    s.timeout = setTimeout(() => destroy(s), 15000);
  }
  function disarm(reason = "", forceDownload = false) {
    manual = false;
    endSession(forceDownload);
    if (reason) notify(reason);
  }
  function failed(s, reason) {
    if (session === s) {
      session = null;
      manual = false;
      resetHighlights();
      errorText = reason;
      notify(reason);
    }
    destroy(s);
  }

  function canvasTrack(s, fps) {
    const clampedFps = Math.min(MAX_FPS, fps);
    const paced = saved.smooth &&
      typeof window.CanvasCaptureMediaStreamTrack?.prototype.requestFrame === "function";
    s.gameStream = s.canvas.captureStream(paced ? 0 : clampedFps);
    const track = s.gameStream.getVideoTracks()[0];
    if (!paced) return track;
    const period = 1000 / clampedFps;
    let due = 0, last = -Infinity, previous = 0, refresh = 0;
    s.deferred = 0;
    s.easeUntil = 0;
    const raf = (window.__shNativeRAF && window.__shNativeRAF.request) || requestAnimationFrame;
    function draw(t) {
      if (session !== s) return;
      s.pump = raf(draw);
      const delta = t - previous;
      previous = t;
      if (delta > 0 && delta < 40 && delta < t) {
        if (!refresh) refresh = delta;
        else refresh += (delta - refresh) * (delta < refresh ? 0.2 : 0.025);
      }
      const step = t < s.easeUntil ? period * 2 : period;
      if (t < due - Math.min(step * 0.25, refresh * 0.45) || t - last < step * 0.52) return;
      if (refresh && refresh < step * 0.7 && delta > refresh * 1.65 && t - last < step * 1.3) {
        s.deferred++;
        return;
      }
      track.requestFrame();
      last = t;
      due = Math.max(due + step, t + step * 0.7);
    }
    s.pump = raf(draw);
    return track;
  }

  function startSession(canvas) {
    if (session || errorText) return;
    const profile = profileFor(saved);
    const s = session = {
      canvas,
      name: String(data().game?.myName || "").slice(0, 32),
      map: String(data().game?.mapName || "").slice(0, 40),
      stats: {},
      started: performance.now()
    };
    try {
      if (!window.isSecureContext || !window.MediaStreamTrackProcessor || !window.VideoEncoder || !window.Worker) {
        throw new Error("Replay recording requires WebCodecs (Chromium / WebView2 on HTTPS).");
      }
      const track = canvasTrack(s, profile[3]);
      track.onended = () => { if (session === s) endSession(saved.fullSession && saved.autoDownloadSession); };
      audioNotice = "";
      const audioTrack = connectSound(s);
      const process = (t, maxBufferSize) => new MediaStreamTrackProcessor({ track: t, maxBufferSize }).readable;
      const video = process(track, 1);
      const audio = audioTrack ? process(audioTrack, 6) : null;
      const source = '"use strict";\n' + avcCodec.toString() + "\n" + mp4.toString() + "\n(" + recorderWorker.toString() + ")();";
      s.url = URL.createObjectURL(new Blob([source], { type: "text/javascript" }));
      const worker = s.worker = new Worker(s.url, { name: "SolasReplayMod" });
      URL.revokeObjectURL(s.url);
      s.url = null;
      worker.onerror = (e) => failed(s, e.message || "Recorder worker blocked.");
      worker.onmessageerror = () => failed(s, "Could not transfer recorded media.");
      worker.onmessage = ({ data: m }) => {
        if (m.type === "clip") { persistClip(m, s).catch(once); return; }
        if (m.type === "done") {
          if (session === s) failed(s, m.message || "Capture stopped.");
          else destroy(s);
          return;
        }
        if (!running) return;
        if (session !== s) {
          if (m.type === "note" && closing.has(s)) notify(m.message);
          return;
        }
        if (m.type === "painted") { s.ui?.painted(); return; }
        if (m.type === "uiError") { uiUnavailable(s); return; }
        if (m.type === "pressure") { s.easeUntil = performance.now() + 500; return; }
        if (m.type === "limit") {
          manual = false;
          if (!saved.enabled && !saved.fullSession) endSession(false);
          paintStatus();
          return;
        }
        if (m.type === "audioError") {
          releaseAudio(s);
          audioNotice = m.message;
          notify(m.message);
        }
        if (m.type === "note") notify(m.message);
        if (m.type === "stats") {
          if (m.actual == null && s.stats?.actual != null) m.actual = s.stats.actual;
          s.stats = m;
          if (m.frames && !s.ready) {
            s.ready = true;
            notify(saved.fullSession ? "Entire session capture active." : manual ? "Recording started." :
              "Instant replay ready" + (saved.saveKey ? " · " + keyName(saved.saveKey) + " to save" : ""));
          }
          paintStatus();
        }
      };
      if (saved.source === "ui") {
        try { s.ui = gameOverlay(s); }
        catch (e) { once(e); uiUnavailable(s); }
      }
      const surface = s.ui?.surface;
      const transfer = audio ? [video, audio] : [video];
      if (surface) transfer.push(surface);
      worker.postMessage({
        type: "start",
        video,
        audio,
        surface,
        profile,
        seconds: saved.seconds,
        replay: saved.enabled,
        record: manual || saved.fullSession,
        fullSession: saved.fullSession,
        smooth: saved.smooth
      }, transfer);
      if (saved.mic && audioTrack) connectMicrophone(s);
    } catch (err) { failed(s, err.message); }
  }

  function saveReplay(label = "Instant replay") {
    if (!saved.enabled) { notify("Enable Instant Replay first."); return false; }
    if (!session?.ready) { notify(errorText || "Replay buffer is warming up."); return false; }
    if (storageLimit()) return false;
    session.worker.postMessage({ type: "save", label });
    return true;
  }

  function exportSession() {
    if (!running) return false;
    if (session?.stats?.recording) {
      manual = false;
      if (saved.fullSession) {
        saved.fullSession = false;
        persistSettings();
        if (solasSyncFn) solasSyncFn();
      }
      session.worker.postMessage({ type: "record", enabled: false, forceDownload: true });
      notify("Exporting session recording to Downloads...");
      paintStatus();
      return true;
    }
    database((rows) => rows.getAll()).then((rows) => {
      const sorted = (rows || []).sort((a, b) => b.at - a.at);
      const latest = sorted[0];
      if (!latest) {
        notify("No recorded clips yet. Start recording or save a replay first.");
        return;
      }
      return database((_, files) => files.get(latest.id)).then((file) => {
        if (file) {
          download(file, latest);
          notify("Exported " + clipTitle(latest) + " to Downloads.");
        }
      });
    }).catch((e) => notify("Export failed: " + e.message));
    return true;
  }

  function record() {
    if (!running || document.hidden) return false;
    const activeRec = manual || !!(saved.fullSession && session?.stats?.recording);
    if (activeRec) {
      manual = false;
      const wasFull = saved.fullSession;
      if (wasFull) {
        saved.fullSession = false;
        persistSettings();
        if (solasSyncFn) solasSyncFn();
      }
      if (!session) {
        notify("Recording cancelled.");
      } else {
        const autoExport = wasFull ? saved.autoDownloadSession : saved.download;
        if (saved.enabled) session.worker.postMessage({ type: "record", enabled: false, forceDownload: autoExport });
        else endSession(autoExport);
        notify(autoExport ? "Saving & exporting to Downloads..." : "Saving recording to Gallery...");
      }
      return true;
    }
    if (storageLimit()) return false;
    errorText = "";
    manual = true;
    if (session) {
      session.worker.postMessage({ type: "record", enabled: true, fullSession: saved.fullSession });
      paintStatus();
    } else {
      noteUntil = 0;
      tick();
    }
    return manual;
  }

  function toggleReplay() {
    const isOn = !errorText && saved.enabled;
    errorText = "";
    configure({ enabled: !isOn });
    if (isOn) notify(manual || saved.fullSession ? "Replay buffer off. Recording continues." : "Instant replay paused.");
    else notify("Instant replay active.");
  }

  /* ---- Highlight Hooks ---- */
  const MARK = Symbol.for("ssReplayMod.kill");
  let bestChanged = false;
  let hooked = null, highlight = null, kills = [], cooldown = 0;
  function resetHighlights() {
    clearTimeout(highlight?.timer);
    highlight = null;
    kills = [];
    cooldown = 0;
  }
  function onKill(streak) {
    if (!saved.enabled || !session?.ready || saved.auto === "off" || data().ui?.game?.spectate) return;
    const now = performance.now();
    if (streak <= 1) kills = [];
    kills.push(now);
    kills = kills.filter((t) => now - t <= 6000);
    const all = saved.auto === "all";
    const milestone = (all || saved.auto === "streak") && streak >= 5 && streak % 5 === 0;
    const combo = (all || saved.auto === "combo") && kills.length >= 3 && now >= cooldown;
    const best = (all || saved.auto === "best") && streak >= 3 && streak > saved.best;
    if (best) {
      saved.best = streak;
      bestChanged = true;
    }
    if (!milestone && !combo && (!best || now < cooldown)) return;
    if (!highlight) highlight = { start: now };
    const h = highlight;
    if (best) h.label = "Best streak · " + streak;
    else if (milestone) h.label = streak + " kill streak";
    else if (!h.label?.includes("streak")) h.label = kills.length + " quick kills";
    clearTimeout(h.timer);
    h.timer = setTimeout(() => {
      if (highlight !== h) return;
      highlight = null;
      cooldown = performance.now() + 8000;
      saveReplay(h.label);
    }, Math.max(1000, Math.min(2200, h.start + 5000 - now)));
  }
  function unhook() {
    if (!hooked) return;
    const { app, wrap, orig } = hooked;
    hooked = null;
    wrap[MARK].live = false;
    try { if (app.shellIngameNotification === wrap) app.shellIngameNotification = orig; } catch (_) {}
  }
  function hook() {
    const app = window.vueApp, orig = app?.shellIngameNotification;
    if (hooked && hooked.app === app && hooked.wrap === orig) return;
    unhook();
    if (typeof orig !== "function") return;
    const state = { live: true };
    function wrap(item) {
      if (state.live && running) {
        try { if (item?.type === 0) onKill(Number(item.streak) || 1); } catch (e) { once(e); }
      }
      return orig.apply(this, arguments);
    }
    wrap[MARK] = state;
    try {
      app.shellIngameNotification = wrap;
      if (app.shellIngameNotification === wrap) hooked = { app, orig, wrap };
    } catch (err) { once(err); }
  }

  /* ---- IndexedDB Clip Library ---- */
  const unsaved = new Map();
  let autoBytes = 0;
  function storageLimit() {
    let count = 0;
    for (const { row } of unsaved.values()) count += row.bytes;
    if (count < 240 * MiB) return false;
    notify("Download and clear temporary clips in Gallery first.");
    return true;
  }
  function database(operation, write = false) {
    return new Promise((resolve, reject) => {
      if (typeof indexedDB === "undefined") return reject(new Error("IndexedDB unavailable"));
      const open = indexedDB.open(STORE, 1);
      open.onupgradeneeded = () => {
        open.result.createObjectStore("rows", { keyPath: "id" });
        open.result.createObjectStore("files");
      };
      open.onerror = () => reject(open.error);
      open.onsuccess = () => {
        const db = open.result;
        try {
          const tx = db.transaction(["rows", "files"], write ? "readwrite" : "readonly");
          const result = operation(tx.objectStore("rows"), tx.objectStore("files"));
          tx.oncomplete = () => resolve(result?.result);
          tx.onabort = () => reject(tx.error || new Error("Storage unavailable"));
        } catch (err) { reject(err); }
        finally { db.close(); }
      };
    });
  }
  const counterKey = ["clipNumbers"];
  let temporaryNumber = 0;
  const clipKind = (row) => row.fullSession || row.label.startsWith("Full Session") ? "session"
    : row.label.startsWith("Recording") ? "recording"
    : row.label === "Instant replay" ? "replay" : "highlight";
  function clipTitle(row) {
    if (!row.number) return row.label;
    const n = "#" + row.number;
    const kind = clipKind(row);
    if (kind === "session") return row.label.replace("Full Session", "Session " + n);
    if (kind === "recording") return row.label.replace("Recording", "Recording " + n);
    return kind === "replay" ? row.label + " " + n : n + " · " + row.label;
  }
  function numberLegacy(list, counts, rows) {
    for (const item of list) {
      const kind = clipKind(item);
      if (item.number) counts[kind] = Math.max(counts[kind] || 0, item.number);
    }
    for (const item of list.sort((a, b) => a.at - b.at)) {
      if (item.number) continue;
      const kind = clipKind(item);
      item.number = counts[kind] = (counts[kind] || 0) + 1;
      rows?.put(item);
    }
  }
  function saveNumbered(row, file) {
    return database((rows, files) => {
      const request = files.get(counterKey);
      request.onsuccess = () => {
        const counts = request.result || { session: 0, recording: 0, replay: 0, highlight: 0 };
        function commit() {
          if (row) {
            const k = clipKind(row);
            row.number = counts[k] = (counts[k] || 0) + 1;
            rows.add(row);
            files.add(file, row.id);
          }
          files.put(counts, counterKey);
        }
        if (row && request.result) commit();
        else rows.getAll().onsuccess = (e) => {
          numberLegacy(e.target.result, counts, rows);
          commit();
        };
      };
    }, true);
  }
  async function persistClip(m, s) {
    const { map, name } = s;
    const mic = m.hasAudio && s.micStart < m.endMs && (s.micEnd ?? Infinity) > m.startMs;
    const row = {
      id: crypto.randomUUID(),
      at: Date.now(),
      map,
      name,
      label: m.label,
      fullSession: !!m.isFullSession,
      bytes: m.blob.size,
      duration: m.duration,
      width: m.width,
      height: m.height,
      hasAudio: m.hasAudio && !!(s.gameSound || mic),
      mic,
      gameSound: !!s.gameSound
    };
    const file = { blob: m.blob, index: m.index };
    const automatic = clipKind(row) === "highlight";
    try {
      await saveNumbered(row, file);
      notify(clipTitle(row) + " saved · " + clock(Math.round(row.duration)));
      if (automatic && running && (autoBytes += row.bytes) >= 512 * MiB) {
        configure({ auto: "off" });
        autoBytes = 0;
        notify("Auto-save paused after 512 MB. Check Gallery.");
      }
    } catch (err) {
      once(err);
      row.number = "T" + ++temporaryNumber;
      unsaved.set(row.id, { row, file });
      if (running) {
        configure({ auto: "off" });
        notify("Storage full; clip kept temporarily in Gallery.");
      }
    }
    const shouldDownload = saved.download || m.forceDownload || (row.fullSession && saved.autoDownloadSession);
    if (running && shouldDownload) download(file, row);
    if (panel?.page === "gallery") await loadList(panel, row.id);
  }

  /* ---- MKV Remux Worker ---- */
  async function matroska(file) {
    const idx = file.index instanceof Blob ? JSON.parse(await file.index.text()) : file.index;
    const { v, a, width, height, fps, avcc, asc, rate, channels, opus } = idx;
    const bytes = (...nums) => Uint8Array.of(...nums);
    const uint = (n, len = Math.max(1, Math.ceil(Math.log2(n + 1) / 8))) => {
      const d = new Uint8Array(len);
      for (let j = len - 1; j >= 0; j--) { d[j] = n % 256; n = Math.floor(n / 256); }
      return d;
    };
    function sz(n) {
      let len = 1;
      while (n >= 2 ** (7 * len) - 1) len++;
      return uint(n + 2 ** (7 * len), len);
    }
    const concat = (...parts) => {
      const dest = new Uint8Array(parts.reduce((n, p) => n + p.length, 0));
      let off = 0;
      for (const p of parts) { dest.set(p, off); off += p.length; }
      return dest;
    };
    const text = (s) => new TextEncoder().encode(s);
    const tag = (id, ...parts) => {
      if (typeof parts[0] === "number") parts[0] = uint(parts[0]);
      if (typeof parts[0] === "string") parts[0] = text(parts[0]);
      return concat(uint(id), sz(parts.reduce((n, p) => n + p.length, 0)), ...parts);
    };
    const flt = (n) => {
      const b = new Uint8Array(8);
      new DataView(b.buffer).setFloat64(0, n);
      return b;
    };
    const ebml = tag(0x1a45dfa3, tag(0x4286, 1), tag(0x42f7, 1), tag(0x42f2, 4),
      tag(0x42f3, 8), tag(0x4282, "matroska"), tag(0x4287, 4), tag(0x4285, 2));
    const video = tag(0xae, tag(0xd7, 1), tag(0x73c5, 1), tag(0x83, 1), tag(0x9c, 0),
      tag(0x86, "V_MPEG4/ISO/AVC"), tag(0x63a2, Uint8Array.from(avcc)),
      tag(0x23e383, Math.round(1e9 / fps)), tag(0xe0, tag(0xb0, width), tag(0xba, height)));
    let audio = bytes();
    if (a.length) {
      const header = opus ? concat(text("OpusHead"), bytes(1, channels, 56, 1, 128, 187, 0, 0, 0, 0, 0)) : Uint8Array.from(asc);
      audio = tag(0xae, tag(0xd7, 2), tag(0x73c5, 2), tag(0x83, 2), tag(0x9c, 0),
        tag(0x86, opus ? "A_OPUS" : "A_AAC"), tag(0x63a2, header),
        opus ? concat(tag(0x56aa, 6500000), tag(0x56bb, 80000000)) : bytes(),
        tag(0xe1, tag(0xb5, flt(rate)), tag(0x9f, channels)));
    }
    const tracks = tag(0x1654ae6b, video, audio);
    const zero = v[0].t;
    const time = (s) => Math.round((s.t - zero) / 1000);
    const duration = Math.max(time(v.at(-1)) + v.at(-1).d / 1000, a.length ? time(a.at(-1)) + a.at(-1).d / 1000 : 0);
    const info = tag(0x1549a966, tag(0x2ad7b1, 1000000), tag(0x4489, flt(duration)),
      tag(0x4d80, "ShellShockers Replay Mod"), tag(0x5741, "ShellShockers Replay Mod"));
    const seek = (id, pos) => tag(0x4dbb, tag(0x53ab, uint(id)), tag(0x53ac, uint(pos, 4)));
    const directory = (first, last) => tag(0x114d9b74, seek(0x1549a966, first),
      seek(0x1654ae6b, first + info.length), seek(0x1c53bb6b, last));
    const seekSize = directory(0, 0).length;
    let pos = seekSize + info.length + tracks.length;
    const clusters = [], cues = [];
    let i = 0, j = 0, vo = idx.start, ao = idx.audioStart;
    while (i < v.length) {
      const base = time(v[i]);
      let vi = i, ai = j, vn = 0, an = 0;
      do { vn += v[i++].n; } while (i < v.length && !v[i].key && time(v[i]) - base < 30000);
      const next = i === v.length ? Infinity : time(v[i]);
      while (j < a.length && time(a[j]) < next && time(a[j]) - base < 32000) an += a[j++].n;
      const [vb, ab] = await Promise.all([file.blob.slice(vo, vo + vn).arrayBuffer(), file.blob.slice(ao, ao + an).arrayBuffer()]);
      vo += vn; ao += an;
      if (v[vi].key) cues.push(tag(0xbb, tag(0xb3, base), tag(0xb7, tag(0xf7, 1), tag(0xf1, pos))));
      let vp = 0, ap = 0;
      const blocks = [tag(0xe7, base)];
      while (vi < i || ai < j) {
        const isV = ai >= j || (vi < i && time(v[vi]) <= time(a[ai]));
        const s = isV ? v[vi++] : a[ai++];
        const ts = time(s) - base;
        if (ts < -32768 || ts > 32767) throw new Error("Timestamp gap; download as MP4 instead.");
        const payload = new Uint8Array(isV ? vb : ab, isV ? vp : ap, s.n);
        blocks.push(bytes(0xa3), sz(s.n + 4), bytes(isV ? 0x81 : 0x82, ts >> 8, ts, !isV || s.key ? 0x80 : 0), payload);
        if (isV) vp += s.n; else ap += s.n;
      }
      const len = blocks.reduce((n, b) => n + b.length, 0);
      const cluster = new Blob([uint(0x1f43b675), sz(len), ...blocks]);
      pos += cluster.size;
      clusters.push(cluster);
    }
    const index = tag(0x1c53bb6b, ...cues);
    return new Blob([ebml, uint(0x18538067), sz(pos + index.length), directory(seekSize, pos),
      info, tracks, ...clusters, index], { type: "video/x-matroska" });
  }

  const exports = new Map();
  let remux = null;
  function download(file, row, suffix = "", format = saved.format) {
    if (format === "mp4") return writeFile(file.blob, row, suffix + ".mp4");
    if (remux) { notify("An MKV export is already running; clip saved in Gallery."); return; }
    const code = matroska.toString() + "\nself.onmessage = e => matroska(e.data).then(blob => postMessage({blob})).catch(e => postMessage({error:e.message}));";
    const url = URL.createObjectURL(new Blob([code], { type: "text/javascript" }));
    try { remux = new Worker(url, { name: "SolasReplayMKV" }); }
    finally { URL.revokeObjectURL(url); }
    const job = remux;
    const finish = ({ blob, error }) => {
      if (job !== remux) return;
      job.terminate();
      remux = null;
      if (!running) return;
      if (error || !blob) notify(error || "MKV export failed; try MP4.");
      else { writeFile(blob, row, suffix + ".mkv"); notify("Exported MKV to Downloads."); }
    };
    job.onmessage = (e) => finish(e.data);
    job.onerror = job.onmessageerror = () => finish({});
    try { job.postMessage(file); notify("Preparing MKV for Downloads..."); } catch (err) { finish({ error: err.message }); }
  }
  function writeFile(blob, row, suffix) {
    const url = URL.createObjectURL(blob);
    const a = el("a");
    const stamp = new Date(row.at).toISOString().replace(/[:.]/g, "-").slice(0, 19);
    const prefix = row.fullSession ? "ShellShockers-Replay-Session-" : "ShellShockers-Replay-";
    a.href = url;
    a.download = prefix + stamp + suffix;
    document.body.append(a);
    a.click();
    a.remove();
    const id = setTimeout(() => { URL.revokeObjectURL(url); exports.delete(url); }, 30000);
    exports.set(url, id);
  }
  async function trim(file, from, to) {
    const index = JSON.parse(await file.index.text());
    const { v, a, start, audioStart } = index;
    const begin = v[0].t + from * 1e6, end = v[0].t + to * 1e6;
    const first = v.findLast((s) => s.key && s.t <= begin) || v[0];
    function slice(track, offset) {
      let pos = offset, n = 0;
      const list = [];
      for (const sample of track) {
        if (sample.t < first.t) { pos += sample.n; continue; }
        if (sample.t >= end) break;
        n += sample.n;
        list.push(sample);
      }
      return { list, blob: file.blob.slice(pos, pos + n) };
    }
    const video = slice(v, start), audio = slice(a, audioStart);
    if (!video.list.length) throw new Error("Choose a longer trim range.");
    return mp4({ ...index, v: video.list, a: audio.list }, video.blob, audio.blob);
  }

  async function exportWorker({ data: { file, vertical, title, subtitle } }) {
    let enc, dec;
    try {
      const idx = file.index instanceof Blob ? JSON.parse(await file.index.text()) : file.index;
      const { v, avcc } = idx;
      const width = vertical ? 720 : Math.min(1920, idx.width);
      const height = vertical ? 1280 : Math.min(1080, idx.height);
      const canvas = new OffscreenCanvas(width, height), ctx = canvas.getContext("2d", { alpha: false });
      const packets = [], parts = [];
      let error, offset = idx.start, i = 0, out = 0;
      const fail = (e) => { error = e; };
      enc = new VideoEncoder({
        error: fail,
        output(chunk, meta) {
          const d = meta.decoderConfig?.description;
          if (d) idx.avcc = Array.from(new Uint8Array(d));
          const bytes = new Uint8Array(chunk.byteLength);
          chunk.copyTo(bytes);
          packets.push(bytes);
          if (v[out]) { v[out].key = chunk.type === "key"; v[out].n = bytes.length; }
          out++;
        }
      });
      const fps = Math.min(60, idx.fps);
      const cfg = {
        codec: avcCodec(width, height, fps), width, height, framerate: fps, avc: { format: "avc" },
        bitrate: idx.bitrate || Math.min(32000000, Math.max(10000000, Math.round(width * height * fps * 0.22))),
        bitrateMode: "variable",
        hardwareAcceleration: "prefer-hardware",
        latencyMode: "realtime"
      };
      if (!(await VideoEncoder.isConfigSupported(cfg)).supported) cfg.hardwareAcceleration = "no-preference";
      enc.configure(cfg);
      let next = 0;
      dec = new VideoDecoder({
        error: fail,
        output(frame) {
          try {
            const scale = Math.max(width / frame.displayWidth, height / frame.displayHeight);
            const w = frame.displayWidth * scale, h = frame.displayHeight * scale;
            ctx.drawImage(frame, (width - w) / 2, (height - h) / 2, w, h);
            const t = (frame.timestamp - v[0].t) / 1e6;
            if (title && t < 2) {
              ctx.save();
              const unit = Math.min(width, height) / 720;
              ctx.scale(unit, unit);
              ctx.translate(width / (2 * unit), height / unit * 0.14);
              ctx.globalAlpha = Math.min(1, (2 - t) * 3);
              ctx.fillStyle = "rgba(11,11,15,0.88)";
              ctx.fillRect(-306, -50, 612, 108);
              ctx.fillStyle = "#f59e0b";
              ctx.fillRect(-306, 53, 612, 5);
              ctx.textAlign = "center";
              ctx.font = "800 34px sans-serif";
              ctx.fillStyle = "#f8fafc";
              ctx.fillText(title, 0, -4, 564);
              ctx.font = "600 22px sans-serif";
              ctx.fillStyle = "#94a3b8";
              ctx.fillText(subtitle, 0, 32, 564);
              ctx.restore();
            }
            const sample = v[next++];
            const output = new VideoFrame(canvas, { timestamp: frame.timestamp, duration: sample.d });
            try { enc.encode(output, { keyFrame: sample.key }); } finally { output.close(); }
          } catch (e) { fail(e); }
          finally { frame.close(); }
        }
      });
      const codec = "avc1." + avcc.slice(1, 4).map((x) => x.toString(16).padStart(2, "0")).join("");
      dec.configure({ codec, description: Uint8Array.from(avcc), optimizeForLatency: true });
      while (i < v.length) {
        const first = i;
        let bytes = 0;
        do { bytes += v[i++].n; } while (i < v.length && !v[i].key);
        const data = new Uint8Array(await file.blob.slice(offset, offset + bytes).arrayBuffer());
        offset += bytes;
        let pos = 0;
        for (let j = first; j < i; j++) {
          const { t, d, n, key } = v[j];
          dec.decode(new EncodedVideoChunk({ type: key ? "key" : "delta", timestamp: t, duration: d, data: data.subarray(pos, pos + n) }));
          pos += n;
        }
        await dec.flush();
        await enc.flush();
        if (error) throw error;
        if (out !== i) throw new Error("Export encoder dropped a frame.");
        parts.push(new Blob(packets));
        packets.length = 0;
        postMessage({ progress: Math.floor(i / v.length * 100) });
      }
      const { blob, index } = mp4({ ...idx, width, height }, new Blob(parts), file.blob.slice(idx.audioStart));
      postMessage({ blob, index: new Blob([JSON.stringify(index)]) });
    } catch (e) { postMessage({ error: e.message }); }
    finally { dec?.close(); enc?.close(); self.close(); }
  }
  function render(p, file, item, vertical, intro, btn) {
    if (inMatch()) { notify("Leave the active match before rendering edits."); return; }
    if (p.cancelRender) { p.cancelRender(); return; }
    p.video.pause();
    const url = URL.createObjectURL(new Blob([avcCodec.toString(), "\n", mp4.toString(), "\nself.onmessage=", exportWorker.toString()],
      { type: "text/javascript" }));
    let worker;
    try { worker = new Worker(url, { name: "SolasReplayExport" }); }
    finally { URL.revokeObjectURL(url); }
    const original = btn.textContent;
    const cancel = p.cancelRender = () => {
      worker.terminate();
      p.cancelRender = null;
      btn.textContent = original;
    };
    btn.textContent = "Cancel · 0%";
    worker.onerror = () => { cancel(); notify("Video export failed."); };
    worker.onmessage = ({ data: m }) => {
      if (panel !== p || p.cancelRender !== cancel) return;
      if (m.progress != null) { btn.textContent = "Cancel · " + m.progress + "%"; return; }
      cancel();
      if (m.error) notify("Export failed: " + m.error);
      else download(m, item, vertical ? "-vertical" : "-edited");
    };
    const name = item.name || String(data().game?.myName || "Shell Shockers").slice(0, 32);
    worker.postMessage({ file, vertical, title: intro ? name : "", subtitle: [item.map, item.label].filter(Boolean).join("  /  ") });
  }

  /* ---- Sleek Dark Solas Studio UI ---- */
  const CSS = `
#settings_misc.settings-columns > .f_col:has(> #ss-replay-mod-launch) { grid-row:span 2; }
#settings_misc.settings-columns:has(> .f_col > #ss-replay-mod-launch) { grid-template-rows:auto 1fr; }
#settings_misc.settings-tab-hidden #ss-replay-mod-launch { display:none; }
#ss-replay-mod-launch { margin-top:8px; align-self:flex-start; }
#ss-replay-mod-toolbar > i { pointer-events:none; }
#ss-replay-mod-hud {
  display:flex; align-items:center; gap:7px; width:max-content; min-width:96px; max-width:190px;
  margin:6px auto 0; padding:4px 10px; border-radius:999px; pointer-events:none;
  font:700 11px/1.25 "JetBrains Mono",Consolas,monospace; letter-spacing:0.04em;
  color:#ededf0; background:rgba(11,11,15,0.88); border:1px solid rgba(255,255,255,0.14);
  box-shadow:0 4px 14px rgba(0,0,0,0.42); backdrop-filter:blur(8px);
}
#ss-replay-mod-hud::before {
  content:""; width:7px; height:7px; border-radius:50%; background:#f59e0b; flex-shrink:0;
}
#ss-replay-mod-hud[data-state=rec]::before { background:#ef4444; box-shadow:0 0 8px #ef4444; }
#ss-replay-mod-hud[data-state=saved]::before { background:#34d399; }
#ss-replay-mod {
  --sr-bg:var(--solas-bg,#0b0b0e);
  --sr-surface:var(--solas-surface,#13141a);
  --sr-surface-hi:var(--solas-surface-hover,#1a1c24);
  --sr-border:var(--solas-border,rgba(255,255,255,0.09));
  --sr-border-hi:var(--solas-border-hi,rgba(255,255,255,0.18));
  --sr-text:var(--solas-text,#ededf2);
  --sr-muted:var(--solas-muted,#9699a8);
  --sr-accent:var(--solas-accent,#f59e0b);
  --sr-accent-ink:var(--solas-accent-ink,#09090b);
  font:500 13px/1.45 "Inter",system-ui,-apple-system,"Segoe UI",sans-serif;
  color:var(--sr-text); background:linear-gradient(165deg,var(--sr-bg),#08090c);
  width:720px; max-width:95vw; max-height:92vh; margin:auto; inset:0; padding:0;
  border:1px solid var(--sr-border-hi); border-radius:14px;
  box-shadow:0 24px 64px rgba(0,0,0,0.72),0 0 0 1px rgba(255,255,255,0.04);
  position:fixed; overflow:hidden; display:flex; flex-direction:column;
  z-index:2147483647; user-select:none; text-align:left;
}
#ss-replay-mod[data-page=settings] { width:790px; }
#ss-replay-mod[data-page=gallery] { width:920px; }
#ss-replay-mod::backdrop { background:rgba(4,5,8,0.74); backdrop-filter:blur(7px); }
#ss-replay-mod:not([open]),#ss-replay-mod [hidden],#ss-replay-mod-hud[hidden] { display:none!important; }
#ss-replay-mod * { box-sizing:border-box; text-shadow:none; letter-spacing:normal; }
#ss-replay-mod .sr-head {
  display:flex; align-items:center; justify-content:space-between; gap:12px;
  padding:14px 18px; background:rgba(255,255,255,0.02); border-bottom:1px solid var(--sr-border); flex-shrink:0;
}
#ss-replay-mod .sr-brand { display:flex; align-items:center; gap:9px; min-width:0; }
#ss-replay-mod .sr-dot { width:9px; height:9px; border-radius:50%; background:var(--sr-muted); flex-shrink:0; }
#ss-replay-mod .sr-dot[data-mode=buffering] { background:#f59e0b; box-shadow:0 0 8px rgba(245,158,11,0.5); }
#ss-replay-mod .sr-dot[data-mode=recording] { background:#ef4444; box-shadow:0 0 10px rgba(239,68,68,0.85); }
#ss-replay-mod .sr-title { margin:0; font:800 13.5px/1.2 "Inter",system-ui,sans-serif; letter-spacing:0.04em; color:var(--sr-text); }
#ss-replay-mod .sr-badge {
  font:700 10px/1 "JetBrains Mono",Consolas,monospace; padding:4px 7px; border-radius:999px;
  background:rgba(255,255,255,0.06); border:1px solid var(--sr-border); color:var(--sr-muted); white-space:nowrap;
}
#ss-replay-mod .sr-seg {
  display:inline-flex; gap:3px; padding:3px; border-radius:9px;
  background:rgba(0,0,0,0.34); border:1px solid var(--sr-border);
}
#ss-replay-mod .sr-seg button {
  border:0; background:transparent; color:var(--sr-muted); font:600 12px/1.2 inherit;
  padding:6px 12px; border-radius:6px; cursor:pointer; transition:all .15s;
}
#ss-replay-mod .sr-seg button:hover { color:var(--sr-text); }
#ss-replay-mod .sr-seg button[aria-pressed=true] {
  background:var(--sr-surface-hi); color:var(--sr-text); box-shadow:0 1px 4px rgba(0,0,0,0.4);
}
#ss-replay-mod .sr-close {
  width:28px; height:28px; border-radius:7px; border:1px solid var(--sr-border);
  background:rgba(255,255,255,0.03); color:var(--sr-muted); font:700 16px/1 sans-serif;
  cursor:pointer; display:grid; place-items:center;
}
#ss-replay-mod .sr-close:hover { background:rgba(239,68,68,0.18); color:#fca5a5; border-color:rgba(239,68,68,0.4); }
#ss-replay-mod .sr-body { padding:18px; overflow:auto; flex:1; }
#ss-replay-mod .sr-foot {
  display:flex; align-items:center; justify-content:space-between; gap:12px; flex-wrap:wrap;
  padding:10px 18px; border-top:1px solid var(--sr-border); background:rgba(0,0,0,0.28);
  font-size:11px; color:var(--sr-muted); flex-shrink:0;
}
#ss-replay-mod .sr-note { color:var(--sr-accent); font-weight:600; min-height:16px; }
#ss-replay-mod .sr-credits { opacity:0.8; font-size:10.5px; margin-left:auto; }
#ss-replay-mod .sr-card {
  background:var(--sr-surface); border:1px solid var(--sr-border); border-radius:11px; padding:14px;
}
#ss-replay-mod .sr-status-card {
  display:flex; align-items:center; justify-content:space-between; gap:14px;
  background:linear-gradient(135deg,rgba(245,158,11,0.08),rgba(255,255,255,0.02));
  border:1px solid var(--sr-border-hi); border-radius:12px; padding:15px 16px; margin-bottom:12px;
}
#ss-replay-mod .sr-stat-title { font:800 16px/1.25 "Inter",system-ui,sans-serif; color:var(--sr-text); }
#ss-replay-mod .sr-mono { font:600 11.5px/1.4 "JetBrains Mono",Consolas,monospace; color:var(--sr-muted); margin-top:4px; }
#ss-replay-mod .sr-session-card {
  display:flex; align-items:center; justify-content:space-between; gap:12px;
  background:var(--sr-surface); border:1px solid var(--sr-border); border-radius:11px;
  padding:12px 15px; margin-bottom:12px;
}
#ss-replay-mod .sr-actions-grid {
  display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:10px;
}
#ss-replay-mod .sr-btn {
  display:inline-flex; align-items:center; justify-content:center; gap:8px;
  border:1px solid var(--sr-border-hi); border-radius:9px; padding:10px 14px; min-height:38px;
  background:var(--sr-surface-hi); color:var(--sr-text); font:700 12.5px/1.2 inherit;
  cursor:pointer; transition:all .14s; white-space:nowrap;
}
#ss-replay-mod .sr-btn:hover:enabled { border-color:var(--sr-accent); filter:brightness(1.08); }
#ss-replay-mod .sr-btn:disabled { opacity:0.45; cursor:default; }
#ss-replay-mod .sr-btn-primary { background:var(--sr-accent); color:var(--sr-accent-ink); border-color:transparent; }
#ss-replay-mod .sr-btn-danger { background:rgba(220,38,38,0.2); border-color:rgba(239,68,68,0.5); color:#fecaca; }
#ss-replay-mod .sr-btn-emerald { background:rgba(16,185,129,0.18); border-color:rgba(52,211,153,0.45); color:#a7f3d0; }
#ss-replay-mod .sr-btn-lg { min-height:52px; font-size:13px; }
#ss-replay-mod kbd {
  font:700 10.5px/1 "JetBrains Mono",Consolas,monospace; padding:3px 6px; border-radius:5px;
  border:1px solid rgba(255,255,255,0.22); background:rgba(0,0,0,0.3); color:inherit;
}
#ss-replay-mod .sr-grid2 { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:12px; }
#ss-replay-mod .sr-card h3 {
  margin:0 0 10px; font:800 11px/1 "JetBrains Mono",Consolas,monospace;
  text-transform:uppercase; letter-spacing:0.08em; color:var(--sr-muted);
}
#ss-replay-mod .sr-field { display:grid; gap:5px; margin-bottom:10px; font:600 12px/1.3 inherit; color:var(--sr-text); }
#ss-replay-mod .sr-select,#ss-replay-mod .sr-keybind {
  width:100%; height:34px; border-radius:7px; padding:0 10px;
  background:#0a0b0f; color:var(--sr-text); border:1px solid var(--sr-border-hi);
  font:600 12.5px/1 inherit; cursor:pointer; outline:none;
}
#ss-replay-mod .sr-select:focus,#ss-replay-mod .sr-keybind:focus { border-color:var(--sr-accent); }
#ss-replay-mod .sr-keybind { text-align:center; width:110px; font-family:"JetBrains Mono",Consolas,monospace; }
#ss-replay-mod .sr-keyrow {
  display:flex; align-items:center; justify-content:space-between; gap:10px;
  padding:9px 0; border-bottom:1px solid var(--sr-border); font:600 12.5px/1.3 inherit;
}
#ss-replay-mod .sr-keyrow:last-child { border-bottom:0; }
#ss-replay-mod .sr-switch-row {
  display:flex; align-items:center; justify-content:space-between; gap:10px; cursor:pointer;
  padding:8px 0; border-top:1px solid var(--sr-border); font:600 12.5px/1.3 inherit; color:var(--sr-text);
}
#ss-replay-mod .sr-switch-row input { position:absolute; opacity:0; width:1px; height:1px; }
#ss-replay-mod .sr-pill {
  position:relative; width:36px; height:20px; border-radius:999px; flex-shrink:0;
  background:#222531; border:1px solid var(--sr-border-hi); transition:all .16s;
}
#ss-replay-mod .sr-pill::after {
  content:""; position:absolute; top:2px; left:2px; width:14px; height:14px; border-radius:50%;
  background:#cbd5e1; transition:transform .16s,background .16s;
}
#ss-replay-mod .sr-switch-row input:checked + .sr-pill { background:var(--sr-accent); border-color:transparent; }
#ss-replay-mod .sr-switch-row input:checked + .sr-pill::after { transform:translateX(16px); background:var(--sr-accent-ink); }
#ss-replay-mod .sr-gal { display:grid; grid-template-columns:235px minmax(0,1fr); gap:12px; }
#ss-replay-mod .sr-lib { max-height:420px; overflow:auto; display:flex; flex-direction:column; gap:6px; padding-right:4px; }
#ss-replay-mod .sr-clip {
  display:block; width:100%; text-align:left; padding:10px 11px; border-radius:8px; cursor:pointer;
  background:var(--sr-surface); border:1px solid var(--sr-border); color:var(--sr-text); font:700 12px/1.35 inherit;
}
#ss-replay-mod .sr-clip[aria-pressed=true] {
  background:var(--sr-surface-hi); border-color:var(--sr-accent); box-shadow:inset 3px 0 0 var(--sr-accent);
}
#ss-replay-mod .sr-clip-sub { display:block; font:500 11px/1.3 "JetBrains Mono",Consolas,monospace; color:var(--sr-muted); margin-top:3px; }
#ss-replay-mod video { width:100%; aspect-ratio:16/9; max-height:34vh; background:#040507; border-radius:8px; margin-bottom:8px; border:1px solid var(--sr-border); }
#ss-replay-mod .sr-range { display:grid; grid-template-columns:44px 1fr 48px; gap:8px; align-items:center; margin:6px 0; font-size:12px; }
#ss-replay-mod .sr-range input { width:100%; accent-color:var(--sr-accent); cursor:pointer; }
#ss-replay-mod .sr-subtabs { display:flex; gap:6px; margin-bottom:12px; }
#ss-replay-mod .sr-foot-row { display:flex; align-items:center; gap:8px; margin-top:14px; }
#ss-replay-mod .sr-spacer { flex:1; }
@media (max-width:740px) {
  #ss-replay-mod .sr-grid2,#ss-replay-mod .sr-gal,#ss-replay-mod .sr-actions-grid { grid-template-columns:1fr; }
  #ss-replay-mod .sr-lib { max-height:150px; }
}
`;

  const row = (...children) => {
    const r = el("div", "sr-foot-row");
    r.append(...children);
    return r;
  };
  function button(text, fn, variant = "default") {
    const b = el("button", "sr-btn" + (variant === "default" ? "" : " sr-btn-" + variant), text);
    b.type = "button";
    b.addEventListener("click", () => {
      sound("ui_click");
      try { Promise.resolve(fn()).catch((e) => { once(e); notify(e.message); }); }
      catch (e) { once(e); notify(e.message); }
    });
    return b;
  }
  function makeSwitch(labelText, checked, onChange, datasetAttr) {
    const lbl = el("label", "sr-switch-row");
    const txt = el("span", null, labelText);
    const inp = el("input");
    inp.type = "checkbox";
    inp.checked = !!checked;
    if (datasetAttr) inp.dataset[datasetAttr] = "";
    inp.onchange = () => { sound("ui_onchange"); onChange(inp.checked); };
    lbl.append(txt, inp, el("span", "sr-pill"));
    return lbl;
  }

  function placeToolbar() {
    const bar = byId("corner-buttons");
    if (!bar) return;
    if (!toolbar) {
      toolbar = el("button");
      toolbar.id = ID + "-toolbar";
      toolbar.type = "button";
      toolbar.setAttribute("aria-label", "ShellShockers Replay Mod");
      const icon = el("i", "fas fa-video");
      icon.setAttribute("aria-hidden", "true");
      toolbar.append(icon);
      toolbar.onclick = (e) => { e.stopPropagation(); openPanel(); };
    }
    const title = saved.panelKey ? `ShellShockers Replay Mod (${keyName(saved.panelKey)})` : "ShellShockers Replay Mod";
    if (toolbar.title !== title) toolbar.title = title;
    if (toolbar.parentNode === bar) return;
    const gear = bar.querySelector(".fa-cog")?.closest("button");
    toolbar.className = gear?.className || "ss_button btn_blue bevel_blue box_relative pause-screen-ui btn-account-w-icon text-shadow-none text_blue1";
    const neighbor = bar.querySelector(":scope > #ssmm-launch") || (gear?.parentNode === bar ? gear : bar.lastElementChild);
    bar.insertBefore(toolbar, neighbor);
  }
  function injectUI() {
    if (!document.body) return;
    if (!style?.isConnected) {
      style = el("style", null, CSS);
      style.id = ID + "-style";
      (document.head || document.body).append(style);
    }
    if (!hud) {
      hud = el("div");
      hud.id = ID + "-hud";
      hud.hidden = true;
    }
    if (locked()) return;
    placeToolbar();
    if (launcher?.isConnected) return;
    const grid = document.querySelector("#settings_misc.settings-columns, #settings_misc > .display-grid");
    if (!grid) return;
    launcher = button("Replay Mod", () => openPanel("settings"));
    launcher.id = ID + "-launch";
    (grid.querySelector(":scope > .f_col > #pickLanguage")?.parentElement || grid).append(launcher);
  }
  function updateHud(s, recent) {
    if (!hud) return;
    const v = data(), g = v.game;
    const show = saved.indicator && !panel && session?.ready && !document.hidden &&
      locked() && (saved.fullSession || inMatch()) && g?.isPaused === false && !(g.respawnTime > 0) &&
      !v.ui?.game?.spectate && document.activeElement?.id !== "chatIn";
    const host = show && byId("inGameUI");
    if (!host || !host.contains(byId("readouts")) ||
        byId("progress-container")?.getClientRects().length ||
        !byId("healthContainer")?.getClientRects().length) {
      if (!hud.hidden) hud.hidden = true;
      return;
    }
    if (hud.parentNode !== host) host.append(hud);
    const isSaved = recent.includes(" saved") || recent.includes("Exported");
    const isRec = !!s?.recording;
    hud.dataset.state = isSaved ? "saved" : isRec ? "rec" : "replay";
    const text = isSaved ? "SAVED" : s?.fullSessionRecording ? "SESSION " + clock(s.elapsed || 0) : isRec ? "REC " + clock(s.elapsed || 0) : "REPLAY";
    if (hud.textContent !== text) hud.textContent = text;
    if (hud.hidden) hud.hidden = false;
  }
  function paintStatus() {
    const s = session?.stats;
    const active = !errorText && saved.enabled;
    const recent = noteUntil > Date.now() ? message : "";
    updateHud(s, recent);
    const p = panel;
    if (!p) return;

    const isRecording = !!(manual || (saved.fullSession && session?.stats?.recording) || s?.recording);
    p.dot.dataset.mode = isRecording ? "recording" : (session?.ready ? "buffering" : "idle");

    const recLabel = !isRecording
      ? (saved.fullSession ? "Start Entire Session" : "Start Recording")
      : (saved.fullSession || saved.autoDownloadSession ? "Stop & Export to Downloads" : "Stop & Save Clip");
    if (p.recordLabel.textContent !== recLabel) {
      p.recordLabel.textContent = recLabel;
      p.record.className = "sr-btn sr-btn-lg " + (isRecording ? "sr-btn-danger" : "sr-btn-primary");
    }
    const saveLabel = "Save Last " + saved.seconds + "s";
    if (p.saveLabel.textContent !== saveLabel) p.saveLabel.textContent = saveLabel;
    for (const [elem, code] of [[p.recKey, saved.recordKey], [p.saveKey, saved.saveKey]]) {
      elem.hidden = !code || keyName(code).length > 4;
      elem.textContent = keyName(code);
    }

    p.title.textContent = s?.fullSessionRecording
      ? `FULL SESSION LIVE · ${clock(s.elapsed || 0)}`
      : isRecording
        ? (session?.ready ? `RECORDING · ${clock(s.elapsed || 0)}` : "Initializing capture...")
        : session?.ready
          ? `INSTANT REPLAY · ${Math.min(saved.seconds, Math.floor(s.buffered || 0))}s buffered`
          : session
            ? "Starting replay buffer..."
            : active ? "Replay Standby (joins match automatically)" : "Replay Buffer Paused";

    const capInfo = session?.ready
      ? `${s.width}x${s.height} · ${s.actual == null ? "..." : s.actual} FPS · ${saved.format.toUpperCase()}`
      : `${saved.resolution}p · ${saved.fps} FPS · ${saved.format.toUpperCase()}`;
    p.info.textContent = capInfo +
      (saved.source === "ui" && !session?.uiNotice ? " · HUD" : "") +
      (session?.micTrack ? (session.micTrack.muted ? " · Mic Muted" : " · Mic On") : saved.mic ? " · Mic Ready" : "");

    if (p.sessionCheck) p.sessionCheck.checked = !!saved.fullSession;
    p.toggle.textContent = active ? "Pause Replay" : "Enable Replay";
    p.save.disabled = !saved.enabled || !session?.ready;

    const note = recent || errorText || session?.uiNotice || audioNotice ||
      (unsaved.size ? "Temporary clips pending in Gallery." :
      saved.fullSession && !session ? "Entire Session mode armed — starting automatically..." : "");
    if (p.note.textContent !== note) p.note.textContent = note;
  }

  /* ---- Keyboard & Shortcuts ---- */
  const keyName = (value) => value.replace(/^(Key|Digit)/, "") || "Unbound";
  const inUse = (code) => {
    const kb = data().settingsUi?.controls?.keyboard || window.vueApp?.$refs?.settings?.settingsUi?.controls?.keyboard;
    return ["game", "spectate"].some((g) => Array.isArray(kb?.[g]) && kb[g].some((b) => b?.value?.code === code));
  };
  const swallowed = new Set();
  function take(e) {
    e.preventDefault();
    e.stopImmediatePropagation();
    swallowed.add(e.code);
  }
  function onKeyUp(e) {
    if (swallowed.delete(e.code) || (panel && !e.ctrlKey && !e.altKey && !e.metaKey)) e.stopImmediatePropagation();
  }
  function onKeyDown(e) {
    if (!running || e.isComposing) return;
    const p = panel;
    if (e.repeat && swallowed.has(e.code)) { take(e); return; }
    if (e.ctrlKey || e.altKey || e.metaKey) return;
    if (p && e.target instanceof Element && e.target.matches("#ss-replay-mod .sr-keybind") && e.code !== "Tab") {
      take(e);
      const field = e.target, k = field.dataset.setting;
      if (e.code === "Escape") { field.blur(); return; }
      if (e.repeat) return;
      const code = ["Backspace", "Delete"].includes(e.code) ? "" : e.code;
      if (code && (!keyPattern.test(code) || inUse(code) || keys.some((key) => key !== k && p.draft[key] === code))) {
        notify("Key in use or reserved; pick another.");
        return;
      }
      p.draft[k] = code;
      field.blur();
      sound("ui_onchange");
      return;
    }
    if (p && e.code === "Escape") {
      if (document.fullscreenElement) return;
      take(e);
      closePanel();
      return;
    }
    if ((p && p.page !== "home") || e.repeat || e.shiftKey || document.hidden || e.defaultPrevented ||
        !keys.some((k) => saved[k] && e.code === saved[k])) return;
    const typing = (x) => x instanceof Element && (x.isContentEditable ||
      x.closest("input,textarea,select,#chatIn,[role=textbox],[role=searchbox],[contenteditable=true]"));
    if (typing(document.activeElement) || e.composedPath().some(typing) || inUse(e.code)) return;
    if (e.code === saved.panelKey) {
      if (locked()) { take(e); notify("Unlock mouse (ESC) to open ShellShockers Replay Mod."); return; }
      take(e);
      if (p) closePanel(); else openPanel();
    } else if (inMatch() || saved.fullSession) {
      take(e);
      if (e.code === saved.saveKey) saveReplay();
      else record();
    }
  }

  function card(title) {
    const c = el("section", "sr-card");
    if (title) c.append(el("h3", null, title));
    return c;
  }

  function showSettings(p, tab = "capture") {
    const draft = p.draft;
    const captureBtn = button("Capture & Session", () => showSettings(p, "capture"));
    const keysBtn = button("Shortcuts", () => showSettings(p, "keys"));
    captureBtn.setAttribute("aria-pressed", String(tab === "capture"));
    keysBtn.setAttribute("aria-pressed", String(tab === "keys"));
    if (tab === "capture") captureBtn.classList.add("sr-btn-primary");
    else keysBtn.classList.add("sr-btn-primary");
    const subtabs = el("div", "sr-subtabs");
    subtabs.append(captureBtn, keysBtn);

    const info = el("div", "sr-mono");
    info.style.marginTop = "10px";
    const explain = () => {
      const mbps = profileFor(draft)[4];
      info.textContent = `Max 1080p · 60 FPS cap active | Target ${mbps} Mbps` +
        (draft.fullSession ? " | Full Session: continuous capture & Downloads export" : ` | Buffer: ${draft.seconds}s`);
    };

    function select(host, title, name, options) {
      const field = el("label", "sr-field", title);
      const sel = el("select", "sr-select");
      for (const [id, text] of options) sel.append(new Option(text, id));
      sel.value = String(draft[name]);
      sel.onchange = () => {
        draft[name] = typeof draft[name] === "number" ? Number(sel.value) : sel.value;
        sound("ui_onchange");
        explain();
      };
      field.append(sel);
      host.append(field);
    }

    let content;
    if (tab === "capture") {
      const video = card("Video & Audio (Capped 1080p / 60 FPS)");
      const replay = card("Session & Replay");
      select(video, "Resolution", "resolution", Object.entries(SIZES).map(([n, v]) => [n, v[0]]));
      select(video, "Frame Rate", "fps", RATES.map((n) => [n, n === 60 ? "60 FPS (Max)" : `${n} FPS`]));
      video.append(
        makeSwitch("Capture UI Overlay", draft.source === "ui", (v) => { draft.source = v ? "ui" : "game"; explain(); }),
        makeSwitch("Game Sound", draft.audio, (v) => { draft.audio = v; explain(); }),
        makeSwitch("Microphone", draft.mic, (v) => { draft.mic = v; explain(); }, "microphone"),
        makeSwitch("Prioritize Gameplay Frame Pacing", draft.smooth, (v) => { draft.smooth = v; explain(); })
      );
      select(replay, "Instant Replay Length", "seconds", lengths.map((n) => [n, n + " seconds"]));
      select(replay, "Auto-Save Highlights", "auto", [
        ["off", "Off"], ["combo", "3 kills in 6s"], ["streak", "Every 5 kills"], ["best", "Best streak (3+)"], ["all", "All highlights"]
      ]);
      select(replay, "Export Format", "format", [["mp4", "MP4"], ["mkv", "MKV"]]);
      replay.append(
        makeSwitch("Capture Entire Session", draft.fullSession, (v) => { draft.fullSession = v; explain(); }),
        makeSwitch("Auto-Export Session to Downloads", draft.autoDownloadSession, (v) => { draft.autoDownloadSession = v; explain(); }),
        makeSwitch("Auto-Download All Saved Clips", draft.download, (v) => { draft.download = v; }),
        makeSwitch("Minimal In-Match HUD Pill", draft.indicator, (v) => { draft.indicator = v; })
      );
      content = el("div", "sr-grid2");
      content.append(video, replay);
      explain();
    } else {
      content = card("Keyboard Shortcuts");
      for (const [i, name] of keys.entries()) {
        const title = ["Open Replay Studio (Paused)", "Save Instant Replay", "Start / Stop Recording"][i];
        const rowEl = el("div", "sr-keyrow");
        rowEl.append(el("span", null, title));
        const input = el("input", "sr-keybind");
        input.readOnly = true;
        input.dataset.setting = name;
        input.value = keyName(draft[name]);
        input.onfocus = () => { input.value = "Press key"; };
        input.onblur = () => { input.value = keyName(draft[name]); };
        rowEl.append(input);
        content.append(rowEl);
      }
      info.textContent = "Click a box and press any unused key. Backspace/Delete clears it.";
    }

    const apply = button("Apply Settings", () => {
      errorText = "";
      configure({ ...draft, enabled: saved.enabled, best: saved.best });
      changePage(p, "home");
      notify("Settings updated.");
    }, "primary");
    const reset = button("Reset Defaults", () => {
      const fields = tab === "keys" ? keys : [
        "source", "resolution", "fps", "audio", "mic", "smooth", "indicator",
        "seconds", "auto", "format", "download", "fullSession", "autoDownloadSession"
      ];
      for (const k of fields) draft[k] = DEFAULTS[k];
      showSettings(p, tab);
    });
    const actions = row(reset, el("span", "sr-spacer"), button("Cancel", () => changePage(p, "home")), apply);
    setChildren(p.body, subtabs, content, info, actions);
  }

  function releasePlayer(p) {
    p.cancelRender?.();
    p.playId = (p.playId || 0) + 1;
    if (p.video) {
      p.video.pause();
      p.video.removeAttribute("src");
      p.video.load();
      p.video = null;
    }
    if (p.url) URL.revokeObjectURL(p.url);
    p.url = null;
  }

  async function selectClip(p, item) {
    releasePlayer(p);
    const current = p.playId;
    p.active = item.id;
    for (const b of p.list.children) b.setAttribute("aria-pressed", String(b.dataset.clip === item.id));
    const box = p.viewer;
    setChildren(box);
    const file = unsaved.get(item.id)?.file || await database((_, files) => files.get(item.id));
    if (panel !== p || p.playId !== current) return;
    if (!file) { box.textContent = "Clip unavailable."; return; }

    const v = p.video = el("video");
    v.controls = v.playsInline = true;
    v.preload = "auto";
    v.onerror = () => { if (p.video === v) notify("Preview unsupported; download directly to watch."); };
    v.src = p.url = URL.createObjectURL(file.blob);

    const detail = el("div", "sr-mono", [
      item.width + "x" + item.height,
      item.mic ? (item.gameSound ? "Game + Mic" : "Mic") : item.hasAudio ? "Game Sound" : "Silent",
      size(item.bytes),
      new Date(item.at).toLocaleString()
    ].join(" · "));

    const controls = el("div");
    controls.hidden = true;
    const ends = [];
    const ms = Math.round(item.duration * 1000);
    for (let i = 0; i < 2; i++) {
      const label = el("label", "sr-range", i ? "End" : "Start");
      const r = el("input");
      Object.assign(r, { type: "range", min: 0, max: ms, step: 1, value: i ? ms : 0 });
      const val = el("span", "sr-mono", clock(r.value / 1000));
      r.oninput = () => {
        r.value = i ? Math.max(+r.value, +ends[0].value + 100) : Math.min(+r.value, +ends[1].value - 100);
        val.textContent = clock(r.value / 1000);
        v.pause();
        if (v.readyState) v.currentTime = r.value / 1000;
      };
      ends.push(r);
      label.append(r, val);
      controls.append(label);
    }
    let vertical = false, intro = false;
    controls.append(
      makeSwitch("Vertical 9:16 Center Crop", false, (val) => { vertical = val; }),
      makeSwitch("Title Card Overlay", false, (val) => { intro = val; })
    );

    const format = el("select", "sr-select");
    format.style.width = "100px";
    format.append(new Option("MP4", "mp4"), new Option("MKV", "mkv"));
    format.value = saved.format;
    const formatRow = el("div", "sr-foot-row");
    formatRow.append(el("span", "sr-mono", "Format:"), format);

    const actionLabel = () => (controls.hidden ? "Export to Downloads (" : "Render & Export (") + format.value.toUpperCase() + ")";
    format.onchange = () => {
      p.cancelRender?.();
      configure({ format: format.value });
      save.textContent = actionLabel();
      sound("ui_onchange");
    };
    const save = button(actionLabel(), async () => {
      if (p.cancelRender) return p.cancelRender();
      if (controls.hidden) return download(file, item);
      const part = await trim(file, ends[0].value / 1000, ends[1].value / 1000);
      if (panel !== p || p.playId !== current) return;
      if (vertical || intro) render(p, part, item, vertical, intro, save);
      else download(part, item, "-trim");
    }, "emerald");

    const edit = button("Trim / Edit", () => {
      p.cancelRender?.();
      controls.hidden = !controls.hidden;
      edit.textContent = controls.hidden ? "Trim / Edit" : "Cancel Edit";
      save.textContent = actionLabel();
    });
    const tools = row(button("Delete", () => { tools.hidden = true; confirmRow.hidden = false; }, "danger"), el("span", "sr-spacer"), edit, save);
    const confirmRow = row(el("span", "sr-spacer", "Delete this clip?"), button("Keep", () => {
      tools.hidden = false; confirmRow.hidden = true;
    }), button("Confirm Delete", async () => {
      if (!unsaved.delete(item.id)) await database((rows, files) => { rows.delete(item.id); files.delete(item.id); }, true);
      if (panel === p && p.playId === current) await loadList(p);
    }, "danger"));
    confirmRow.hidden = true;
    box.append(v, detail, formatRow, controls, tools, confirmRow);
    const selected = () => panel === p && p.video === v && !document.hidden;
    if (!selected()) return;
    try { await v.play(); }
    catch (err) {
      if (err.name !== "NotAllowedError" || !selected()) return;
      v.muted = true;
      try { await v.play(); } catch (_) {}
    }
  }

  async function loadList(p, preferred) {
    const load = p.loadId = (p.loadId || 0) + 1;
    let rows = [];
    try {
      rows = await database((store) => store.getAll());
      if (rows.some((item) => !item.number)) {
        await saveNumbered();
        rows = await database((store) => store.getAll());
      }
    } catch (err) {
      once(err);
      numberLegacy(rows, { session: 0, recording: 0, replay: 0, highlight: 0 });
    }
    if (p !== panel || p.page !== "gallery" || load !== p.loadId) return;
    rows.push(...Array.from(unsaved.values(), (x) => x.row));
    rows.sort((a, b) => b.at - a.at);
    releasePlayer(p);
    if (!rows.length) {
      const blank = card("Gallery Empty");
      blank.append(el("div", "sr-mono", "Record a full session or press Save Replay in-match to export MP4/MKV clips."));
      setChildren(p.body, blank);
      return;
    }
    const grid = el("div", "sr-gal");
    p.list = el("div", "sr-lib");
    p.viewer = card();
    grid.append(p.list, p.viewer);
    for (const item of rows) {
      const b = el("button", "sr-clip", clipTitle(item));
      b.type = "button";
      b.dataset.clip = item.id;
      b.append(el("span", "sr-clip-sub", `${clock(Math.round(item.duration))} · ${size(item.bytes)} · ${new Date(item.at).toLocaleTimeString()}`));
      b.onclick = () => { sound("ui_click"); selectClip(p, item).catch(once); };
      p.list.append(b);
    }
    const footerInfo = el("div", "sr-mono", `${rows.length} clip${rows.length === 1 ? "" : "s"} · ${size(rows.reduce((n, r) => n + r.bytes, 0))} stored locally`);
    footerInfo.style.marginTop = "10px";
    setChildren(p.body, grid, footerInfo);
    await selectClip(p, rows.find((r) => r.id === preferred) || rows[0]);
  }

  function changePage(p, page) {
    releasePlayer(p);
    setChildren(p.body);
    p.page = page;
    p.dialog.dataset.page = page;
    p.draft = { ...saved };
    for (const [key, btn] of Object.entries(p.navBtns)) {
      btn.setAttribute("aria-pressed", String(key === page));
    }
    if (page === "gallery") loadList(p).catch(once);
    else if (page === "settings") showSettings(p);
    else setChildren(p.body, p.bar, p.sessionBox, p.controls);
    p.dialog.scrollTop = 0;
    paintStatus();
  }

  function closePanel() {
    if (!panel) return;
    const p = panel;
    panel = null;
    releasePlayer(p);
    try { if (typeof p.dialog.close === "function") p.dialog.close(); } catch (_) {}
    p.dialog.remove();
    paintStatus();
  }

  function openPanel(page = "home") {
    if (!running || !document.body || locked()) return false;
    if (panel) {
      changePage(panel, ["gallery", "settings", "home"].includes(page) ? page : "home");
      return true;
    }
    injectUI();
    const dialog = el("dialog");
    dialog.id = ID;
    dialog.setAttribute("aria-label", "ShellShockers Replay Mod");

    const p = panel = {
      dialog,
      body: el("div", "sr-body"),
      dot: el("span", "sr-dot"),
      title: el("div", "sr-stat-title"),
      info: el("div", "sr-mono"),
      note: el("div", "sr-note"),
      toggle: button("Pause Replay", toggleReplay),
      save: button("", () => saveReplay(), "default"),
      record: button("", record, "primary"),
      saveLabel: el("span"),
      recordLabel: el("span"),
      recKey: el("kbd"),
      saveKey: el("kbd"),
      navBtns: {}
    };
    p.record.classList.add("sr-btn-lg");
    p.save.classList.add("sr-btn-lg");
    p.record.append(p.recordLabel, p.recKey);
    p.save.append(p.saveLabel, p.saveKey);

    const head = el("div", "sr-head");
    const brand = el("div", "sr-brand");
    const titleEl = el("h2", "sr-title", "SHELLSHOCKERS REPLAY MOD");
    brand.append(p.dot, titleEl, el("span", "sr-badge", "MAX 1080P · 60 FPS"));

    const seg = el("div", "sr-seg");
    for (const [k, lbl] of [["home", "Studio"], ["gallery", "Gallery"], ["settings", "Settings"]]) {
      const nb = button(lbl, () => changePage(p, k));
      nb.className = "";
      p.navBtns[k] = nb;
      seg.append(nb);
    }
    const close = button("×", closePanel);
    close.className = "sr-close";
    close.setAttribute("aria-label", "Close");
    head.append(brand, seg, close);

    const statusText = el("div");
    statusText.append(p.title, p.info);
    p.bar = el("div", "sr-status-card");
    p.bar.append(statusText, p.toggle);

    p.sessionBox = el("div", "sr-session-card");
    const sText = el("div");
    sText.append(
      el("div", null, "Capture Entire Session"),
      el("div", "sr-mono", "Records continuously across menus & matches and exports directly to Downloads.")
    );
    sText.firstChild.style.fontWeight = "700";
    const swLbl = makeSwitch("", saved.fullSession, (v) => configure({ fullSession: v }));
    swLbl.style.borderTop = "0";
    swLbl.style.padding = "0";
    p.sessionCheck = swLbl.querySelector("input");
    p.sessionBox.append(sText, swLbl);

    p.controls = el("div", "sr-actions-grid");
    const exportBtn = button("Export Latest to Downloads", () => exportSession(), "emerald");
    exportBtn.style.gridColumn = "1 / -1";
    p.controls.append(p.record, p.save, exportBtn);

    const foot = el("div", "sr-foot");
    foot.append(p.note, el("span", "sr-credits", `v${VERSION} · By ${AUTHOR} · ${CREDITS}`));

    dialog.append(head, p.body, foot);
    dialog.oncancel = (e) => { e.preventDefault(); closePanel(); };
    dialog.addEventListener("keydown", (e) => e.stopPropagation());
    document.body.append(dialog);
    changePage(p, ["gallery", "settings"].includes(page) ? page : "home");
    paintStatus();
    if (typeof dialog.showModal === "function") dialog.showModal();
    sound("ui_popupopen");
    return true;
  }

  /* ---- Lifecycle & Solas Right-Shift Integration ---- */
  function tick() {
    if (!running) return;
    try {
      if (bestChanged) {
        persistSettings();
        bestChanged = false;
      }
      if (document.hidden) {
        panel?.video?.pause();
        endSession(saved.fullSession && saved.autoDownloadSession);
        return;
      }
      if (locked() && panel) closePanel();
      if (panel?.cancelRender && inMatch()) panel.cancelRender();
      if (!locked() || !style?.isConnected || !hud) injectUI();
      if (saved.enabled && saved.auto !== "off" && inMatch()) hook();
      else if (hooked) unhook();

      const canvas = gameCanvas();
      const wantSession = saved.enabled || manual || saved.fullSession;
      const ready = wantSession && !errorText && (saved.fullSession || inMatch()) && canvas?.width > 0 && canvas.height > 0;
      if (session && (!ready || session.canvas !== canvas)) {
        endSession(saved.fullSession && saved.autoDownloadSession);
      }
      if (ready && !session && wantSession) startSession(canvas);
      if (session && !session.ready && performance.now() - session.started > 12000) {
        failed(session, "Recorder did not start.");
      }
      if (session?.ui) {
        session.ui.refresh();
        if (session.ready && !session.stats.uiFrames && performance.now() - session.started > 5000) uiUnavailable(session);
      }
      paintStatus();
    } catch (e) { once(e); }
  }
  function onLeave() { disarm("", saved.fullSession && saved.autoDownloadSession); }

  function start() {
    if (running) return;
    running = true;
    errorText = "";
    window.addEventListener("keydown", onKeyDown, true);
    window.addEventListener("keyup", onKeyUp, true);
    window.addEventListener("pagehide", onLeave);
    document.addEventListener("pointerlockchange", tick);
    document.addEventListener("visibilitychange", tick);
    tick();
    timer = setInterval(tick, 1000);
    if (solasSyncFn) solasSyncFn();
  }

  function stop() {
    if (!running) return;
    running = false;
    clearInterval(timer);
    window.removeEventListener("keydown", onKeyDown, true);
    window.removeEventListener("keyup", onKeyUp, true);
    window.removeEventListener("pagehide", onLeave);
    document.removeEventListener("pointerlockchange", tick);
    document.removeEventListener("visibilitychange", tick);
    swallowed.clear();
    disarm("", saved.fullSession && saved.autoDownloadSession);
    unhook();
    closePanel();
    resetHighlights();
    launcher?.remove();
    toolbar?.remove();
    style?.remove();
    hud?.remove();
    launcher = toolbar = hud = style = null;
    remux?.terminate();
    remux = null;
    for (const [url, id] of exports) { clearTimeout(id); URL.revokeObjectURL(url); }
    exports.clear();
    noteUntil = 0;
    if (solasSyncFn) solasSyncFn();
  }

  window.ssReplayMod = window.ssShellClips = {
    version: VERSION,
    author: AUTHOR,
    credits: CREDITS,
    maxResolution: MAX_RES,
    maxFps: MAX_FPS,
    rates: [...RATES],
    resolutions: [720, 1080],
    settings: () => ({ ...saved }),
    set: configure,
    status: () => ({
      running,
      hooked: !!hooked,
      uiShown: !!launcher?.isConnected,
      toolbarShown: !!toolbar?.isConnected,
      panel: panel?.page || "",
      source: saved.source,
      active: !!session,
      ready: !!session?.ready,
      fullSession: saved.fullSession,
      replayEnabled: saved.enabled,
      recordPending: (manual || saved.fullSession) && !session?.ready,
      audioNotice,
      uiNotice: session?.uiNotice || "",
      error: errorText,
      temporary: unsaved.size,
      closing: closing.size,
      ...session?.stats
    }),
    open: openPanel,
    save: (label) => saveReplay(label),
    record,
    exportSession,
    start,
    stop
  };

  if (R && typeof R.registerMod === "function") {
    R.registerMod({
      id: "shellshockers-replay-mod",
      section: "hud_stats",
      name: "ShellShockers Replay Mod",
      description: "Instant replays & full-session gameplay capture (max 1080p 60 FPS) with MP4/MKV export to Downloads. By Lanrad (credits: DANDE).",
      defaultEnabled: false,
      defaultBind: "",
      showInArray: false,
      onEnable() { start(); },
      onDisable() { stop(); },
      renderCustomPanel(container, mod) {
        const wrap = el("div", "sh-subpanel");
        wrap.innerHTML = `
          <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px;">
            <select id="sh-sr-res" class="sh-input" style="flex:1;min-width:110px;">
              <option value="720">720p HD</option>
              <option value="1080">1080p Full HD (Max)</option>
            </select>
            <select id="sh-sr-fps" class="sh-input" style="width:92px;">
              <option value="30">30 FPS</option>
              <option value="60">60 FPS (Max)</option>
            </select>
            <select id="sh-sr-fmt" class="sh-input" style="width:82px;">
              <option value="mp4">MP4</option>
              <option value="mkv">MKV</option>
            </select>
          </div>
          <label style="display:flex;align-items:center;gap:6px;font-size:11.5px;color:var(--solas-text);margin-bottom:5px;cursor:pointer;">
            <input type="checkbox" id="sh-sr-full">
            <span>Capture Entire Session (menus & matches)</span>
          </label>
          <label style="display:flex;align-items:center;gap:6px;font-size:11.5px;color:var(--solas-muted);margin-bottom:8px;cursor:pointer;">
            <input type="checkbox" id="sh-sr-dl">
            <span>Auto-Export Finished Sessions to Downloads</span>
          </label>
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            <button type="button" class="sh-btn sh-btn-sm sh-btn-gold" id="sh-sr-studio">Open Replay Studio (7)</button>
            <button type="button" class="sh-btn sh-btn-sm" id="sh-sr-rec">Record / Stop (9)</button>
            <button type="button" class="sh-btn sh-btn-sm" id="sh-sr-save">Save Replay (8)</button>
            <button type="button" class="sh-btn sh-btn-sm" id="sh-sr-gallery">Gallery & Downloads</button>
          </div>
          <div style="margin-top:6px;font-size:10.5px;color:var(--solas-dim);">Author: ${AUTHOR} · ${CREDITS}</div>
        `;
        container.appendChild(wrap);

        const resSel = wrap.querySelector("#sh-sr-res");
        const fpsSel = wrap.querySelector("#sh-sr-fps");
        const fmtSel = wrap.querySelector("#sh-sr-fmt");
        const fullChk = wrap.querySelector("#sh-sr-full");
        const dlChk = wrap.querySelector("#sh-sr-dl");

        const sync = () => {
          resSel.value = String(saved.resolution);
          fpsSel.value = String(saved.fps);
          fmtSel.value = saved.format;
          fullChk.checked = !!saved.fullSession;
          dlChk.checked = !!saved.autoDownloadSession;
        };
        solasSyncFn = sync;
        sync();

        const ensureActive = () => {
          if (!mod.enabled) R.setEnabled("shellshockers-replay-mod", true, true);
          if (!running) start();
        };

        resSel.onchange = () => configure({ resolution: Number(resSel.value) });
        fpsSel.onchange = () => configure({ fps: Number(fpsSel.value) });
        fmtSel.onchange = () => configure({ format: fmtSel.value });
        fullChk.onchange = () => configure({ fullSession: fullChk.checked });
        dlChk.onchange = () => configure({ autoDownloadSession: dlChk.checked });
        wrap.querySelector("#sh-sr-studio").onclick = () => { ensureActive(); openPanel("home"); };
        wrap.querySelector("#sh-sr-rec").onclick = () => { ensureActive(); record(); };
        wrap.querySelector("#sh-sr-save").onclick = () => { ensureActive(); saveReplay(); };
        wrap.querySelector("#sh-sr-gallery").onclick = () => { ensureActive(); openPanel("gallery"); };
      }
    });
  }
})();
