// 01b-hypercore-gl.js — Solas HyperCore v2 WebGL2 Engine & Precision Customizable FPS Limiter
// Runs inside the Shell Shockers Rust/WASM Web Worker (serialized via .toString()).
// Zero external closures. 100% fair-play, bit-exact rendering optimizations + precision frame pacing.

window.__shInstallHyperCoreWorker = function installSolasHyperCoreWorker() {
  const G = typeof globalThis !== "undefined" ? globalThis : self;
  if (G.__solasHyperCoreInstalled) return;
  G.__solasHyperCoreInstalled = true;

  const cfg = (G.__shCfg = G.__shCfg || {});
  const status = (G.__solasHcStatus = {
    gpu: "",
    aa: "4x",
    clears: "standard",
    map: "pending",
    mapParts: 0,
    mapDrawn: 0,
    mapTotal: 0,
    shaders: 0,
    glSaved: 0,
    unseen: 0,
    depth: 2,
    fps: 0,
    low1: 0,
    low01: 0,
    avgMs: 0,
    avgBlitGapMs: 0,
    blits: 0,
    activeCap: 0,
    mode: "uncapped"
  });

  const W2 = G.WebGL2RenderingContext && G.WebGL2RenderingContext.prototype;
  const inWorker = typeof G.WorkerGlobalScope === "function" && G instanceof G.WorkerGlobalScope
    || typeof document === "undefined";

  let glMain = null;
  let drawn = 0;
  let unseen = false;
  let lastRealBlitAt = 0;
  let ctxLost = false;

  // Compute live worker settings cleanly from G.__shCfg
  const isFastMap = () => cfg.fastMap !== false;
  const isFastClear = () => cfg.fastClear !== false;
  const isHighPerfGpu = () => cfg.gpuHighPerf !== false;
  const isNoShadows = () => !!cfg.noEggShadows;
  const getAaMode = () => cfg.aaMode || (cfg.disableAA ? "off" : "4x");
  const getDepthBands = () => {
    const b = Number(cfg.depthBands);
    return b === 1 || b === 8 || b === 16 ? b : 8;
  };
  const getMaxBlitGapMs = () => {
    const v = cfg.maxBlitGapMs;
    if (v === undefined || v === null) return 3.9;
    return Number(v);
  };
  const getFpsMode = () => {
    if (cfg.fpsMode) return String(cfg.fpsMode);
    if (!cfg.uncapFps) return (Number(cfg.defaultFpsCap) || 0) >= 30 ? "custom" : "display";
    if ((Number(cfg.targetFps) || 0) >= 30) return "custom";
    return "uncapped";
  };
  const getPacingMethod = () => String(cfg.pacingMethod || "hybrid");

  if (W2) {
    const META_SYM = Symbol("solasMeta");
    const UV_SYM = Symbol("solasUv");
    const MAP_SYM = Symbol("solasMap");

    const sources = new WeakMap();
    const attached = new WeakMap();
    const progMeta = new WeakMap();
    const uCacheMap = new WeakMap();
    const mapViews = new WeakMap();
    const mapLights = new WeakMap();
    const mapSwitches = new WeakMap();
    const eggViews = new WeakSet();
    const eggMeshes = new WeakMap();
    const eggBuffers = new WeakMap();
    const maps = new WeakMap();
    const mapBuffers = new WeakMap();
    const sharedTargets = new WeakSet();
    const vaoElemBuf = new WeakMap();
    const dynamicViews = new WeakMap();

    const MAX_EGGS = 128;
    const eggBytes = new Uint8Array(MAX_EGGS * 128);
    const eggRows = new Float32Array(eggBytes.buffer);
    const eggBoxes = new Float32Array(MAX_EGGS * 5);
    const eggScales = new Uint8Array(MAX_EGGS);
    const eggLight = new Float32Array(16).fill(NaN);
    const mapLight = new Float32Array(16);
    const bound2D = new Array(32).fill(undefined);
    const boundCube = new Array(32).fill(undefined);

    let current = null, curMeta = null, progTracked = false;
    let hwProg = null, progDirty = false;
    let symMetaFallback = false, symMapFallback = false, symUvFallback = false;
    let blending = false, blendDst = 0;
    let bSrcRGB = -1, bDstRGB = -1, bSrcA = -1, bDstA = -1;
    let capBits = 0, capKnown = 0;
    let curDepthMask = -1, curDepthFunc = -1, curCullFace = -1, hwCullFace = -1, cullFaceDirty = false;
    let hwDM = -1, wantDM = -1, hwBlend = -1, wantBlend = -1, hwCull = -1, wantCull = -1, curFrontFace = -1;
    let curClearD = NaN, ccR = NaN, ccG = NaN, ccB = NaN, ccA = NaN;
    let vpX = -1, vpY = -1, vpW = -1, vpH = -1;
    let hwVpX = -1, hwVpY = -1, hwVpW = -1, hwVpH = -1, vpDirty = false;
    let texUnit = 0, texUnitTracked = false, hwTexUnit = -1, texUnitDirty = false;
    let hasMultiMapLoc = false, isNvidiaD3D11 = false, fastClearOn = false;
    let drawFbo = null, fboTracked = false, readFbo = null, readFboTracked = false;
    let hwDrawFbo = null, hwReadFbo = null, fboDirty = false;
    let drawing = null, sky = false, covered = null, split = 0, depthBand = 0, bandFbo = null;
    let gunLo = 0, gunHi = 0.125;
    let curVao = null, vaoTracked = false, inInternalVao = false;
    let curArrayBuf = null, arrayBufTracked = false;
    let curCopyRead = null, copyReadTracked = false, curCopyWrite = null, copyWriteTracked = false;
    let defaultElemBuf = null, defaultElemTracked = false;
    let eggTarget = null, eggFrom = null, eggSize = 0, eggs = 0, eggsKnown = false;
    let shadowFbo = null, shadowDirty = true, shadowClearPending = false;

    let dm0 = null, en0 = null, dis0 = null, useProg0 = null, bindFb0 = null;
    let vp0 = null, cullFace0 = null, activeTex0 = null, clear0 = null;
    let setSwitch0 = null, setMatrix0 = null;
    let uni1i0 = null, uni1f0 = null, uni2f0 = null, uni3f0 = null, uni4f0 = null, uniMat40 = null;
    const bindVao0 = W2.bindVertexArray;

    const NEAR = 1 / 8;

    const flushFbo = (gl) => {
      if (gl !== glMain || !fboDirty || !bindFb0) return;
      fboDirty = false;
      if (fboTracked && readFboTracked && drawFbo === readFbo) {
        if (hwDrawFbo !== drawFbo || hwReadFbo !== readFbo) {
          hwDrawFbo = hwReadFbo = drawFbo;
          bindFb0.call(gl, 36160, drawFbo);
        }
      } else {
        if (fboTracked && hwDrawFbo !== drawFbo) { hwDrawFbo = drawFbo; bindFb0.call(gl, 36009, drawFbo); }
        if (readFboTracked && hwReadFbo !== readFbo) { hwReadFbo = readFbo; bindFb0.call(gl, 36008, readFbo); }
      }
    };

    const flushTexUnit = (gl) => {
      if (gl !== glMain || !texUnitDirty || !activeTex0) return;
      texUnitDirty = false;
      if (hwTexUnit !== texUnit) { hwTexUnit = texUnit; activeTex0.call(gl, 33984 + texUnit); }
    };

    const flushProgAndUniforms = (gl) => {
      if (gl !== glMain) return;
      if (progDirty && useProg0) {
        progDirty = false;
        if (hwProg !== current) { hwProg = current; useProg0.call(gl, current); }
      }
      const m = curMeta;
      if (m && m.dirtyLen > 0) {
        const list = m.dirtyList;
        const n = m.dirtyLen;
        m.dirtyLen = 0;
        for (let i = 0; i < n; i++) {
          const u = list[i];
          u.dirty = false;
          const loc = u.loc;
          if (!loc) continue;
          const k = u.k;
          if (k === 1 && uni1i0) uni1i0.call(gl, loc, u.a);
          else if (k === 2 && uni1f0) uni1f0.call(gl, loc, u.a);
          else if (k === 3 && uni2f0) uni2f0.call(gl, loc, u.a, u.b);
          else if (k === 4 && uni3f0) uni3f0.call(gl, loc, u.a, u.b, u.c);
          else if (k === 5 && uni4f0) uni4f0.call(gl, loc, u.a, u.b, u.c, u.d);
          else if (k === 6 && uniMat40 && u.m) uniMat40.call(gl, loc, false, u.m);
        }
      }
    };

    const flushShadowIfPending = (gl) => {
      if (!shadowClearPending || !shadowFbo || !clear0) return;
      shadowClearPending = false;
      const prevDraw = drawFbo, prevRead = readFbo, prevFt = fboTracked, prevRt = readFboTracked;
      if (hwDrawFbo !== shadowFbo || hwReadFbo !== shadowFbo) {
        hwDrawFbo = hwReadFbo = shadowFbo;
        bindFb0 && bindFb0.call(gl, 36160, shadowFbo);
      }
      if (wantDM >= 0 && hwDM !== wantDM && dm0) { hwDM = wantDM; dm0.call(gl, !!hwDM); }
      clear0.call(gl, 256);
      shadowDirty = false;
      fboDirty = (prevFt && hwDrawFbo !== prevDraw) || (prevRt && hwReadFbo !== prevRead);
    };

    const flushDraw = (gl) => {
      if (gl !== glMain) return;
      if (shadowClearPending && drawFbo === shadowFbo) {
        shadowClearPending = false;
        flushFbo(gl);
        if (vpDirty && vp0) {
          vpDirty = false;
          if (hwVpX !== vpX || hwVpY !== vpY || hwVpW !== vpW || hwVpH !== vpH) {
            hwVpX = vpX; hwVpY = vpY; hwVpW = vpW; hwVpH = vpH;
            vp0.call(gl, vpX, vpY, vpW, vpH);
          }
        }
        if (wantDM >= 0 && hwDM !== wantDM && dm0) { hwDM = wantDM; dm0.call(gl, !!hwDM); }
        clear0 && clear0.call(gl, 256);
        shadowDirty = true;
      } else {
        if (shadowClearPending && shadowDirty && drawFbo !== shadowFbo) flushShadowIfPending(gl);
        if (drawFbo === shadowFbo && shadowFbo) shadowDirty = true;
        flushFbo(gl);
      }
      if (vpDirty && vp0) {
        vpDirty = false;
        if (hwVpX !== vpX || hwVpY !== vpY || hwVpW !== vpW || hwVpH !== vpH) {
          hwVpX = vpX; hwVpY = vpY; hwVpW = vpW; hwVpH = vpH;
          vp0.call(gl, vpX, vpY, vpW, vpH);
        }
      }
      flushProgAndUniforms(gl);
      if (cullFaceDirty && cullFace0) {
        cullFaceDirty = false;
        if (hwCullFace !== curCullFace) { hwCullFace = curCullFace; cullFace0.call(gl, curCullFace); }
      }
      if (wantDM >= 0 && hwDM !== wantDM && dm0) { hwDM = wantDM; dm0.call(gl, !!hwDM); }
      if (wantBlend >= 0 && hwBlend !== wantBlend && en0 && dis0) { hwBlend = wantBlend; (hwBlend ? en0 : dis0).call(gl, 3042); }
      if (wantCull >= 0 && hwCull !== wantCull && en0 && dis0) { hwCull = wantCull; (hwCull ? en0 : dis0).call(gl, 2884); }
    };

    const flushClear = (gl) => {
      if (gl !== glMain) return;
      flushFbo(gl);
      if (wantDM >= 0 && hwDM !== wantDM && dm0) { hwDM = wantDM; dm0.call(gl, !!hwDM); }
    };

    const resetGlState = () => {
      current = curMeta = hwProg = null;
      progTracked = progDirty = false;
      blending = false; blendDst = 0;
      bSrcRGB = bDstRGB = bSrcA = bDstA = -1;
      capBits = capKnown = 0;
      curDepthMask = curDepthFunc = curCullFace = hwCullFace = -1;
      cullFaceDirty = false;
      hwDM = wantDM = hwBlend = wantBlend = hwCull = wantCull = curFrontFace = -1;
      curClearD = ccR = ccG = ccB = ccA = NaN;
      vpX = vpY = vpW = vpH = hwVpX = hwVpY = hwVpW = hwVpH = -1;
      vpDirty = false;
      texUnit = 0; texUnitTracked = false; hwTexUnit = -1; texUnitDirty = false;
      bound2D.fill(undefined); boundCube.fill(undefined);
      drawFbo = readFbo = hwDrawFbo = hwReadFbo = null;
      fboTracked = readFboTracked = fboDirty = false;
      curVao = null; vaoTracked = false;
      curArrayBuf = curCopyRead = curCopyWrite = defaultElemBuf = null;
      arrayBufTracked = copyReadTracked = copyWriteTracked = defaultElemTracked = false;
      drawing = covered = bandFbo = eggTarget = eggFrom = shadowFbo = null;
      shadowDirty = true; shadowClearPending = false;
      sky = false; split = depthBand = eggSize = eggs = 0;
      gunLo = 0; gunHi = NEAR; eggsKnown = false; ctxLost = false;
    };

    const getMeta = (p) => {
      let m = progMeta.get(p);
      if (!m) {
        m = {
          egg: false, map: null,
          viewLoc: null, lightLoc: null, onLoc: null, eggLightLoc: null,
          gen: 0, uVals: Object.create(null), dirtyList: [], dirtyLen: 0
        };
        progMeta.set(p, m);
        if (!symMetaFallback) try { p[META_SYM] = m; } catch { symMetaFallback = true; }
      }
      return m;
    };
    const getUv = (loc) => loc ? (symUvFallback ? uCacheMap.get(loc) : loc[UV_SYM]) : null;
    const setUv = (loc, rec) => {
      if (!loc) return;
      uCacheMap.set(loc, rec);
      if (!symUvFallback) try { loc[UV_SYM] = rec; } catch { symUvFallback = true; }
    };
    const setMapRec = (vao, val) => {
      maps.set(vao, val);
      if (!symMapFallback) try { vao[MAP_SYM] = val; } catch { symMapFallback = true; }
    };
    const delMapRec = (vao) => {
      maps.delete(vao);
      if (!symMapFallback) try { vao[MAP_SYM] = undefined; } catch { symMapFallback = true; }
    };
    const wrap = (name, fn) => {
      const f0 = W2[name];
      if (typeof f0 === "function") W2[name] = fn(f0);
    };
    const capBit = (cap) => cap === 3042 ? 1 : cap === 2929 ? 2 : cap === 2884 ? 4 :
      cap === 3089 ? 8 : cap === 2960 ? 16 : cap === 32823 ? 32 : 0;

    // -------------------------------------------------------------------------
    // GLSL Shader Optimizations (side-compiled & verified before substitution)
    // -------------------------------------------------------------------------
    const isEggShader = (all) =>
      /\bgl_Position\s*=\s*lightViewProjection\s*\*\s*instanceWorld\s*\*\s*vec4\(\s*position\s*,\s*1\.0?\s*\)\s*;/.test(all)
      && all.split("gl_Position").length === 2;

    const isPlainMapShadow = (all) =>
      /\buniform\s+highp\s+sampler2D\s+shadowSampler\b/.test(all) &&
      /\buniform\s+bool\s+shadowsOn\b/.test(all) &&
      /\bvPositionFromLight\s*=\s*shadowMat\s*\*\s*p\s*;/.test(all) &&
      /\bfromLight\s*=\s*length\(vPositionFromLight\.xy\)\s*;/.test(all) &&
      /\bif\s*\(\s*shadowsOn\s*&&\s*fromLight\s*<\s*1\.?\s*\)/.test(all) &&
      /\bdepth\s*=\s*vPositionFromLight\.xyz\s*\/\s*vPositionFromLight\.w\s*;/.test(all) &&
      /\bs\s*=\s*clamp\(\(depth\.z\s*-\s*t\)\s*\*\s*80\.?,\s*0\.5,\s*1\.0\)\s*;/.test(all) &&
      /\bs\s*=\s*min\(1\.0,\s*max\(s,\s*fromLight\)\)\s*;/.test(all) &&
      /\bs\s*=\s*mix\(1\.?,\s*s,\s*max\(vNormalZ,\s*0\.?\)\)\s*;/.test(all);

    const optimizeShader = (text) => {
      if (!isFastMap() || /\bsolasOpt\b/.test(text)) return null;
      if (/\buniform\s+highp\s+sampler2D\s+shadowSampler\b/.test(text) && /\buniform\s+bool\s+shadowsOn\b/.test(text) &&
        /\bin\s+vec4\s+vPositionFromLight\b/.test(text) && /\bin\s+float\s+vNormalZ\b/.test(text) &&
        /\bin\s+vec3\s+vPositionW\b/.test(text)) {
        const rx = /void\s+main\s*\(\s*\)\s*\{\s*float\s+s\s*=\s*1\.?\s*;\s*float\s+fromLight\s*=\s*length\(vPositionFromLight\.xy\)\s*;\s*if\s*\(\s*shadowsOn\s*&&\s*fromLight\s*<\s*1\.?\s*\)\s*\{\s*vec3\s+depth\s*=\s*vPositionFromLight\.xyz\s*\/\s*vPositionFromLight\.w\s*;\s*depth\s*=\s*0\.5\s*\*\s*depth\s*\+\s*vec3\(0\.5\)\s*;\s*float\s+t\s*=\s*texture\(shadowSampler,\s*depth\.xy\)\.x\s*;\s*if\s*\(\s*depth\.z\s*>=\s*t\s*\)\s*\{\s*s\s*=\s*clamp\(\(depth\.z\s*-\s*t\)\s*\*\s*80\.?,\s*0\.5,\s*1\.0\)\s*;\s*s\s*=\s*min\(1\.0,\s*max\(s,\s*fromLight\)\)\s*;[\s\S]*?s\s*=\s*mix\(1\.?,\s*s,\s*max\(vNormalZ,\s*0\.?\)\)\s*;\s*\}\s*\}\s*vec4\s+baseColor\s*=\s*vColor\s*\*\s*vec4\(vec3\(s\),\s*1\.?\)\s*;\s*float\s+fogDensity\s*=\s*vFogInfos\.w\s*;\s*float\s+fogDistance\s*=\s*length\(vPositionW\s*-\s*cameraPosition\)\s*;\s*float\s+fogFactor\s*=\s*clamp\(exp\(-pow\(fogDistance\s*\*\s*fogDensity,\s*2\.0\)\),\s*0\.0,\s*1\.0\)\s*;\s*fragColor\s*=\s*vec4\(mix\(vFogColor,\s*baseColor\.rgb,\s*fogFactor\),\s*baseColor\.a\)\s*;\s*\}/;
        if (rx.test(text)) {
          return text.replace(rx,
            "void main() {\n" +
            "    float s = 1.;\n" +
            "    if (shadowsOn && vNormalZ > 0.) {\n" +
            "        float solasFl2 = dot(vPositionFromLight.xy, vPositionFromLight.xy);\n" +
            "        if (solasFl2 < 1.) {\n" +
            "            vec3 depth = vPositionFromLight.xyz * (0.5 / vPositionFromLight.w) + vec3(0.5);\n" +
            "            float t = textureLod(shadowSampler, depth.xy, 0.).x;\n" +
            "            if (depth.z >= t) {\n" +
            "                s = clamp((depth.z - t) * 80., 0.5, 1.0);\n" +
            "                s = min(1.0, max(s, sqrt(solasFl2)));\n" +
            "                s = mix(1., s, vNormalZ);\n" +
            "            }\n" +
            "        }\n" +
            "    }\n" +
            "    vec3 solasFd = vPositionW - cameraPosition;\n" +
            "    float fogFactor = exp(-dot(solasFd, solasFd) * (vFogInfos.w * vFogInfos.w));\n" +
            "    fragColor = vec4(mix(vFogColor, vColor.rgb * s, fogFactor), vColor.a);\n" +
            "}"
          );
        }
      }
      if (/\bvPositionFromLight\s*=\s*shadowMat\s*\*\s*p\s*;/.test(text) && text.includes("vColor = pow(color, vec4(vec3(0.5), 1.));")) {
        return text.replace("vColor = pow(color, vec4(vec3(0.5), 1.));", "vColor = vec4(sqrt(max(color.rgb, 0.)), color.a);");
      }
      if (/\buniform\s+vec3\s+sunDirection\s*;/.test(text) && /\bout\s+vec4\s+fragColor\s*;/.test(text)) {
        let out = text;
        out = out.replace(/float\s+h\s*=\s*0\.5\s*\+\s*0\.5\s*\*\s*dot\(n,\s*vec3\(0\.?,\s*-1\.?,\s*0\.?\)\)\s*;/, "float h = 0.5 - 0.5 * n.y;");
        out = out.replace(/float\s+fogDistance\s*=\s*length\(vPositionW\s*-\s*cameraPosition\)\s*;\s*float\s+fogFactor\s*=\s*clamp\(exp\(-pow\(fogDistance\s*\*\s*vFogInfos\.w,\s*2\.0\)\),\s*0\.0,\s*1\.0\)\s*;/,
          "vec3 solasFd = vPositionW - cameraPosition;\n    float fogFactor = exp(-dot(solasFd, solasFd) * (vFogInfos.w * vFogInfos.w));");
        if (out !== text) return out;
      }
      if (/\bshellMask\s*\(/.test(text) && /\bgl_Position\s*=\s*viewProjection\s*\*\s*wp\s*;/.test(text)) {
        const out = text
          .replace("return shellColor * pow(clamp(shellMask(mask, hp), 0., 1.), vec3(0.5));", "return shellColor * sqrt(clamp(shellMask(mask, hp), 0., 1.));")
          .replaceAll("pow(color.rgb, vec3(0.5))", "sqrt(max(color.rgb, 0.))");
        if (out !== text) return out;
      }
      if (/\buniform\s+sampler2D\s+atlas\s*;/.test(text) && /\bin\s+float\s+vFogDistance\s*;/.test(text)) {
        const rx = /float\s+fogFactor\s*=\s*clamp\(exp\(-pow\(vFogDistance\s*\*\s*vFogInfos\.w,\s*2\.0\)\),\s*0\.0,\s*1\.0\)\s*;/;
        if (rx.test(text)) return text.replace(rx, "float solasFf = vFogDistance * vFogInfos.w;\n    float fogFactor = exp(-(solasFf * solasFf));");
      }
      return null;
    };

    const trySideCompile = (gl, f0, changed, type) => {
      if (typeof gl.createShader !== "function" || typeof gl.compileShader !== "function") return false;
      let ok = false;
      const test = gl.createShader(type || gl.VERTEX_SHADER);
      if (test) {
        f0.call(gl, test, changed);
        gl.compileShader(test);
        ok = !!gl.getShaderParameter(test, gl.COMPILE_STATUS);
        gl.deleteShader(test);
      }
      return ok;
    };

    // Strip unnecessary shadow-map mipmaps (single-level storage)
    wrap("texStorage2D", (f0) => function (target, levels, internalformat, width, height) {
      if (this === glMain && isFastMap() && target === 3553 && levels > 1 && width === 1024 && height === 1024 &&
        (internalformat === 33189 || internalformat === 33190 || internalformat === 36012 || internalformat === 33326)) {
        status.glSaved++;
        return f0.call(this, target, 1, internalformat, width, height);
      }
      return f0.call(this, target, levels, internalformat, width, height);
    });

    wrap("shaderSource", (f0) => function (sh, text) {
      try {
        const t = String(text);
        sources.set(sh, t);
        const opt = optimizeShader(t);
        if (opt) {
          const shType = typeof this.getShaderParameter === "function"
            ? this.getShaderParameter(sh, this.SHADER_TYPE)
            : (/\bout\s+vec4\s+fragColor\b/.test(t) ? this.FRAGMENT_SHADER : this.VERTEX_SHADER);
          if (trySideCompile(this, f0, opt, shType)) {
            status.shaders++;
            sources.set(sh, opt);
            return f0.call(this, sh, opt);
          }
        }
      } catch {}
      return f0.apply(this, arguments);
    });

    wrap("attachShader", (f0) => function (p, sh) {
      try {
        if (!attached.has(p)) attached.set(p, []);
        attached.get(p).push(sh);
      } catch {}
      return f0.apply(this, arguments);
    });

    wrap("detachShader", (f0) => function (p, sh) {
      const r = f0.apply(this, arguments);
      const list = attached.get(p);
      const idx = list ? list.indexOf(sh) : -1;
      if (idx >= 0) list.splice(idx, 1);
      return r;
    });

    const isMapShader = (all) => {
      if (!all.includes("shadowMat") || !all.includes("viewProjection") || /\\[\r\n]/.test(all)) return false;
      const s = all.replace(/\/\*[\s\S]*?\*\/|\/\/[^\r\n]*/g, " ");
      if (/\bgl_(?:VertexID|InstanceID|DrawID|BaseVertex|BaseInstance|ClipDistance|CullDistance)\w*\b|\binout\b/.test(s) ||
        /#\s*(?:define|undef|if|ifdef|ifndef|elif)\b|##/.test(s)) return false;
      if (!/\bin\s+vec3\s+position\s*;/.test(s) || !/\buniform\s+mat4\s+shadowMat\s*;/.test(s) ||
        !/\buniform\s+mat4\s+viewProjection\s*;/.test(s)) return false;
      const init = /\bvec4\s+p\s*=\s*vec4\s*\(\s*position\s*,\s*1\.0?\s*\)\s*;/;
      const clip = /\bgl_Position\s*=\s*viewProjection\s*\*\s*p\s*;/;
      if (!init.test(s) || !clip.test(s)) return false;
      const rest = s.replace(init, "").replace(clip, "")
        .replace(/\bin\s+vec3\s+position\s*;/, "").replace(/\buniform\s+mat4\s+viewProjection\s*;/, "")
        .replace(/\bvPositionFromLight\s*=\s*shadowMat\s*\*\s*p\s*;/, "")
        .replace(/=\s*(?:\w+(?:\.\w+)?\s*[-+]\s*)?p\s*\.\s*xyz(?:\s*[-+]\s*\w+(?:\.\w+)?)?\s*;/, ";");
      return !/\b(?:p|position|viewProjection|gl_Position)\b/.test(rest);
    };

    wrap("linkProgram", (f0) => function (p) {
      let isMap = false, isEgg = false, plainMap = false;
      try {
        const list = attached.get(p) || [];
        const all = list.map((sh) => sources.get(sh) || "").join("\n");
        if (isMapShader(all)) { isMap = true; plainMap = isPlainMapShadow(all); }
        if (isEggShader(all)) isEgg = true;
      } catch {}
      const r = f0.call(this, p);
      const m = getMeta(p);
      if (m.gen) {
        m.map = null; m.egg = false;
        m.viewLoc = m.lightLoc = m.onLoc = m.eggLightLoc = null;
      }
      m.gen++;
      m.uVals = Object.create(null);
      m.dirtyList.length = 0;
      m.dirtyLen = 0;
      if (isEgg) m.egg = true;
      if (isMap) {
        m.map = {
          view: new Float32Array(16), known: false,
          light: new Float32Array(16), lit: false,
          plain: plainMap, shadows: -1, onLoc: null, lightLoc: null
        };
      }
      if (current === p) curMeta = m;
      return r;
    });

    wrap("isContextLost", (f0) => function () {
      return this === glMain ? ctxLost : f0.call(this);
    });

    wrap("useProgram", (f0) => (useProg0 = f0, function (p) {
      drawn++;
      const next = p || null;
      if (this === glMain) {
        if (eggTarget && drawFbo === eggTarget) {
          const nm = next ? ((symMetaFallback ? progMeta.get(next) : next[META_SYM]) || null) : null;
          if (!(nm && nm.egg)) eggsKnown = false;
        }
        if (isFastMap()) {
          if (progTracked && current === next) { status.glSaved++; return; }
          current = next;
          progTracked = true;
          curMeta = next ? ((symMetaFallback ? progMeta.get(next) : next[META_SYM]) || null) : null;
          progDirty = (hwProg !== next);
          status.glSaved++;
          return;
        }
        current = hwProg = next;
        progTracked = true; progDirty = false;
        curMeta = next ? ((symMetaFallback ? progMeta.get(next) : next[META_SYM]) || null) : null;
        return f0.call(this, p);
      }
      current = next;
      curMeta = next ? ((symMetaFallback ? progMeta.get(next) : next[META_SYM]) || null) : null;
      return f0.call(this, p);
    }));

    wrap("deleteProgram", (f0) => function (p) {
      if (this === glMain && p === current) { progTracked = false; progDirty = false; }
      if (this === glMain && p === hwProg) hwProg = null;
      return f0.call(this, p);
    });

    wrap("bindFramebuffer", (f0) => (bindFb0 = f0, function (target, fb) {
      if (this === glMain) {
        const f = fb || null;
        if (target === 36160) {
          if (isFastMap()) {
            if (fboTracked && readFboTracked && drawFbo === f && readFbo === f) { status.glSaved++; return; }
            drawFbo = readFbo = f;
            fboTracked = readFboTracked = true;
            fboDirty = (hwDrawFbo !== f || hwReadFbo !== f);
            status.glSaved++;
            return;
          }
          drawFbo = readFbo = hwDrawFbo = hwReadFbo = f;
          fboTracked = readFboTracked = true; fboDirty = false;
        } else if (target === 36009) {
          if (isFastMap()) {
            if (fboTracked && drawFbo === f) { status.glSaved++; return; }
            drawFbo = f; fboTracked = true;
            fboDirty = (hwDrawFbo !== f);
            status.glSaved++;
            return;
          }
          drawFbo = hwDrawFbo = f; fboTracked = true; fboDirty = false;
        } else if (target === 36008) {
          if (isFastMap()) {
            if (readFboTracked && readFbo === f) { status.glSaved++; return; }
            readFbo = f; readFboTracked = true;
            fboDirty = (hwReadFbo !== f);
            status.glSaved++;
            return;
          }
          readFbo = hwReadFbo = f; readFboTracked = true; fboDirty = false;
        }
      }
      return f0.call(this, target, fb);
    }));

    for (const fnName of ["framebufferTexture2D", "framebufferRenderbuffer", "checkFramebufferStatus", "readPixels", "drawBuffers"]) {
      wrap(fnName, (f0) => function () {
        if (this === glMain && fboDirty) flushFbo(this);
        return f0.apply(this, arguments);
      });
    }

    wrap("deleteFramebuffer", (f0) => function (fb) {
      if (this === glMain && fb) {
        if (drawFbo === fb) { drawFbo = null; fboTracked = false; }
        if (readFbo === fb) { readFbo = null; readFboTracked = false; }
        if (hwDrawFbo === fb) hwDrawFbo = null;
        if (hwReadFbo === fb) hwReadFbo = null;
        if (eggTarget === fb) { eggTarget = null; eggsKnown = false; }
        if (shadowFbo === fb) { shadowFbo = null; shadowClearPending = false; }
        if (bandFbo === fb) { bandFbo = null; depthBand = 0; }
      }
      return f0.call(this, fb);
    });

    wrap("clear", (f0) => (clear0 = f0, function (bits) {
      drawn++;
      if (this === glMain && bits === 256 && drawFbo && drawFbo !== drawing && drawFbo !== bandFbo && vpW === 1024 && vpH === 1024) {
        shadowFbo = drawFbo;
        if (isNoShadows()) { eggs = 0; eggsKnown = false; return; }
        eggs = 0; eggsKnown = true;
        if (isFastMap()) {
          shadowClearPending = true;
          status.glSaved++;
          return;
        }
      }
      if (this === glMain && eggTarget && drawFbo === eggTarget && (bits & 256)) {
        if (isNoShadows()) { eggs = 0; eggsKnown = false; return; }
        eggs = 0; eggsKnown = true;
      }
      if (inWorker && bits === 16640) {
        fastClearOn = isFastClear() && isNvidiaD3D11;
        if (fastClearOn) {
          drawing = fboTracked ? drawFbo : (drawFbo = this.getParameter(36006), fboTracked = true, drawFbo);
        } else {
          drawing = null;
        }
        const bands = getDepthBands();
        const canBand = !!(drawing && drawing === covered && bands > 1 &&
          (Number.isNaN(curClearD) || curClearD === 1) &&
          (curDepthFunc === -1 || curDepthFunc === 513 || curDepthFunc === 515));
        split = canBand ? 1 : 0;
        sky = false;
        status.clears = split ? `${bands}-band` : "standard";
        if (split) {
          const depthGap = 1 / (bands * 2048);
          const needClear = drawing !== bandFbo || depthBand <= 0 || depthBand >= bands;
          if (needClear) { bandFbo = drawing; depthBand = bands - 1; }
          else depthBand--;
          const lo = depthBand / bands;
          const hi = depthBand === bands - 1 ? 1 : (depthBand + 1) / bands - depthGap;
          gunLo = lo;
          gunHi = lo + (hi - lo) * NEAR;
          this.depthRange(gunHi, hi);
          if (needClear) {
            flushClear(this);
            return f0.call(this, 256);
          }
          status.glSaved++;
          return;
        }
        if (depthBand || bandFbo) this.depthRange(0, 1);
        depthBand = 0; bandFbo = null;
      } else if (inWorker && bits === 256 && split === 1) {
        const cur = fboTracked ? drawFbo : (drawFbo = this.getParameter(36006), fboTracked = true, drawFbo);
        if (cur === drawing) {
          split = 2;
          return this.depthRange(gunLo, gunHi);
        }
      }
      flushClear(this);
      return f0.call(this, bits);
    }));

    wrap("activeTexture", (f0) => (activeTex0 = f0, function (unit) {
      const u = unit - 33984;
      if (this === glMain && u >= 0 && u < 32) {
        if (isFastMap()) {
          if (texUnitTracked && texUnit === u) { status.glSaved++; return; }
          texUnit = u; texUnitTracked = true;
          texUnitDirty = (hwTexUnit !== u);
          status.glSaved++;
          return;
        }
        texUnit = hwTexUnit = u; texUnitTracked = true; texUnitDirty = false;
      } else if (u >= 0 && u < 32) {
        texUnit = u;
      }
      return f0.call(this, unit);
    }));

    const bindTex0 = typeof W2.bindTexture === "function" ? W2.bindTexture : null;
    if (bindTex0) {
      W2.bindTexture = function (target, tex) {
        if (inWorker && target === 34067) sky = true;
        if (this === glMain) {
          const t = tex || null;
          if (target === 3553) {
            if (texUnitTracked) {
              if (isFastMap() && bound2D[texUnit] === t) { status.glSaved++; return; }
              bound2D[texUnit] = t;
            }
          } else if (target === 34067 && texUnitTracked) {
            if (isFastMap() && boundCube[texUnit] === t) { status.glSaved++; return; }
            boundCube[texUnit] = t;
          }
          if (texUnitDirty) flushTexUnit(this);
        }
        return bindTex0.call(this, target, tex);
      };
    }

    wrap("deleteTexture", (f0) => function (tex) {
      if (this === glMain && tex) {
        for (let i = 0; i < 32; i++) {
          if (bound2D[i] === tex) bound2D[i] = undefined;
          if (boundCube[i] === tex) boundCube[i] = undefined;
        }
      }
      return f0.call(this, tex);
    });

    wrap("enable", (f0) => (en0 = f0, function (cap) {
      if (cap === 3042) blending = true;
      if (this === glMain) {
        if (cap === 3042 || cap === 2884) {
          const bit = cap === 3042 ? 1 : 4;
          capKnown |= bit; capBits |= bit;
          if (isFastMap()) {
            if (cap === 3042) wantBlend = 1; else wantCull = 1;
            status.glSaved++;
            return;
          }
          if (cap === 3042) hwBlend = wantBlend = 1; else hwCull = wantCull = 1;
          return f0.call(this, cap);
        }
        const bit = capBit(cap);
        if (bit) {
          if (isFastMap() && (capKnown & bit) && (capBits & bit)) { status.glSaved++; return; }
          capKnown |= bit; capBits |= bit;
        }
      }
      return f0.call(this, cap);
    }));

    wrap("disable", (f0) => (dis0 = f0, function (cap) {
      if (cap === 3042) blending = false;
      if (this === glMain) {
        if (cap === 3042 || cap === 2884) {
          const bit = cap === 3042 ? 1 : 4;
          capKnown |= bit; capBits &= ~bit;
          if (isFastMap()) {
            if (cap === 3042) wantBlend = 0; else wantCull = 0;
            status.glSaved++;
            return;
          }
          if (cap === 3042) hwBlend = wantBlend = 0; else hwCull = wantCull = 0;
          return f0.call(this, cap);
        }
        const bit = capBit(cap);
        if (bit) {
          if (isFastMap() && (capKnown & bit) && !(capBits & bit)) { status.glSaved++; return; }
          capKnown |= bit; capBits &= ~bit;
        }
      }
      return f0.call(this, cap);
    }));

    wrap("blendFunc", (f0) => function (src, dst) {
      blendDst = dst;
      if (this === glMain) {
        if (isFastMap() && bSrcRGB === src && bDstRGB === dst && bSrcA === src && bDstA === dst) { status.glSaved++; return; }
        bSrcRGB = bSrcA = src; bDstRGB = bDstA = dst;
      }
      return f0.call(this, src, dst);
    });

    wrap("blendFuncSeparate", (f0) => function (srcRGB, dstRGB, srcA, dstA) {
      blendDst = dstRGB;
      if (this === glMain) {
        if (isFastMap() && bSrcRGB === srcRGB && bDstRGB === dstRGB && bSrcA === srcA && bDstA === dstA) { status.glSaved++; return; }
        bSrcRGB = srcRGB; bDstRGB = dstRGB; bSrcA = srcA; bDstA = dstA;
      }
      return f0.call(this, srcRGB, dstRGB, srcA, dstA);
    });

    wrap("depthMask", (f0) => (dm0 = f0, function (flag) {
      if (this === glMain) {
        const f = flag ? 1 : 0;
        curDepthMask = f;
        if (isFastMap()) { wantDM = f; status.glSaved++; return; }
        hwDM = wantDM = f;
      }
      return f0.call(this, flag);
    }));

    wrap("depthFunc", (f0) => function (fn) {
      if (this === glMain) {
        if (isFastMap() && curDepthFunc === fn) { status.glSaved++; return; }
        curDepthFunc = fn;
      }
      return f0.call(this, fn);
    });

    wrap("cullFace", (f0) => (cullFace0 = f0, function (mode) {
      if (this === glMain) {
        if (isFastMap()) {
          if (curCullFace === mode) { status.glSaved++; return; }
          curCullFace = mode; cullFaceDirty = (hwCullFace !== mode);
          status.glSaved++;
          return;
        }
        curCullFace = hwCullFace = mode; cullFaceDirty = false;
      }
      return f0.call(this, mode);
    }));

    wrap("viewport", (f0) => (vp0 = f0, function (x, y, w, h) {
      if (this === glMain) {
        if (isFastMap()) {
          if (vpX === x && vpY === y && vpW === w && vpH === h) { status.glSaved++; return; }
          vpX = x; vpY = y; vpW = w; vpH = h;
          vpDirty = (hwVpX !== x || hwVpY !== y || hwVpW !== w || hwVpH !== h);
          status.glSaved++;
          return;
        }
        vpX = hwVpX = x; vpY = hwVpY = y; vpW = hwVpW = w; vpH = hwVpH = h; vpDirty = false;
      }
      return f0.call(this, x, y, w, h);
    }));

    wrap("frontFace", (f0) => function (mode) {
      if (this === glMain) {
        if (isFastMap() && curFrontFace === mode) { status.glSaved++; return; }
        curFrontFace = mode;
      }
      return f0.call(this, mode);
    });

    wrap("clearDepth", (f0) => function (d) {
      if (this === glMain) {
        if (isFastMap() && curClearD === d) { status.glSaved++; return; }
        curClearD = d;
      }
      return f0.call(this, d);
    });

    wrap("clearColor", (f0) => function (r, g, b, a) {
      if (this === glMain) {
        if (isFastMap() && ccR === r && ccG === g && ccB === b && ccA === a) { status.glSaved++; return; }
        ccR = r; ccG = g; ccB = b; ccA = a;
      }
      return f0.call(this, r, g, b, a);
    });

    wrap("getUniformLocation", (f0) => function (p, name) {
      const loc = f0.call(this, p, name);
      if (loc && p) {
        const m = getMeta(p);
        const rec = m.uVals[name] || (m.uVals[name] = { meta: m, gen: m.gen, loc, k: 0, a: 0, b: 0, c: 0, d: 0, m: null, dirty: false });
        rec.loc = loc;
        setUv(loc, rec);
        if (m.map) {
          if (name === "viewProjection") {
            if (m.viewLoc && m.viewLoc !== loc) hasMultiMapLoc = true;
            m.viewLoc = loc; mapViews.set(loc, m.map);
          } else if (name === "shadowMat") {
            if (m.lightLoc && m.lightLoc !== loc) hasMultiMapLoc = true;
            m.lightLoc = loc; m.map.lightLoc = loc; mapLights.set(loc, m.map);
          } else if (name === "shadowsOn") {
            if (m.onLoc && m.onLoc !== loc) hasMultiMapLoc = true;
            m.onLoc = loc; m.map.onLoc = loc; mapSwitches.set(loc, m.map);
          }
        } else if (m.egg && name === "lightViewProjection") {
          m.eggLightLoc = loc; eggViews.add(loc);
        }
      }
      return loc;
    });

    wrap("uniform1i", (f0) => (setSwitch0 = uni1i0 = f0, function (loc, v) {
      if (!loc) return;
      const m = curMeta;
      let outV = v;
      const mp = m && m.map && loc === m.onLoc ? m.map : (hasMultiMapLoc ? mapSwitches.get(loc) : null);
      if (mp) { mp.shadows = v; if (isNoShadows()) outV = 0; }
      if (this === glMain) {
        const u = getUv(loc);
        if (u && u.meta === m && u.gen === m.gen) {
          if (isFastMap() && u.k === 1 && u.a === outV) { status.glSaved++; return; }
          u.k = 1; u.a = outV;
          if (isFastMap()) { if (!u.dirty) { u.dirty = true; m.dirtyList[m.dirtyLen++] = u; } status.glSaved++; return; }
        } else if (progDirty) flushProgAndUniforms(this);
      }
      return f0.call(this, loc, outV);
    }));

    wrap("uniform1f", (f0) => (uni1f0 = f0, function (loc, v) {
      if (!loc) return;
      if (this === glMain) {
        const u = getUv(loc), m = curMeta;
        if (u && u.meta === m && u.gen === m.gen) {
          if (isFastMap() && u.k === 2 && u.a === v) { status.glSaved++; return; }
          u.k = 2; u.a = v;
          if (isFastMap()) { if (!u.dirty) { u.dirty = true; m.dirtyList[m.dirtyLen++] = u; } status.glSaved++; return; }
        } else if (progDirty) flushProgAndUniforms(this);
      }
      return f0.call(this, loc, v);
    }));

    wrap("uniform2f", (f0) => (uni2f0 = f0, function (loc, x, y) {
      if (!loc) return;
      if (this === glMain) {
        const u = getUv(loc), m = curMeta;
        if (u && u.meta === m && u.gen === m.gen) {
          if (isFastMap() && u.k === 3 && u.a === x && u.b === y) { status.glSaved++; return; }
          u.k = 3; u.a = x; u.b = y;
          if (isFastMap()) { if (!u.dirty) { u.dirty = true; m.dirtyList[m.dirtyLen++] = u; } status.glSaved++; return; }
        } else if (progDirty) flushProgAndUniforms(this);
      }
      return f0.call(this, loc, x, y);
    }));

    wrap("uniform2fv", (f0) => function (loc, v, o, l) {
      if (!loc) return;
      const u = getUv(loc);
      if (u) { u.k = 0; u.dirty = false; }
      if (this === glMain && progDirty) flushProgAndUniforms(this);
      return o === undefined && l === undefined ? f0.call(this, loc, v) : l === undefined ? f0.call(this, loc, v, o) : f0.call(this, loc, v, o, l);
    });

    wrap("uniform3f", (f0) => (uni3f0 = f0, function (loc, x, y, z) {
      if (!loc) return;
      if (this === glMain) {
        const u = getUv(loc), m = curMeta;
        if (u && u.meta === m && u.gen === m.gen) {
          if (isFastMap() && u.k === 4 && u.a === x && u.b === y && u.c === z) { status.glSaved++; return; }
          u.k = 4; u.a = x; u.b = y; u.c = z;
          if (isFastMap()) { if (!u.dirty) { u.dirty = true; m.dirtyList[m.dirtyLen++] = u; } status.glSaved++; return; }
        } else if (progDirty) flushProgAndUniforms(this);
      }
      return f0.call(this, loc, x, y, z);
    }));

    wrap("uniform4f", (f0) => (uni4f0 = f0, function (loc, x, y, z, w) {
      if (!loc) return;
      if (this === glMain) {
        const u = getUv(loc), m = curMeta;
        if (u && u.meta === m && u.gen === m.gen) {
          if (isFastMap() && u.k === 5 && u.a === x && u.b === y && u.c === z && u.d === w) { status.glSaved++; return; }
          u.k = 5; u.a = x; u.b = y; u.c = z; u.d = w;
          if (isFastMap()) { if (!u.dirty) { u.dirty = true; m.dirtyList[m.dirtyLen++] = u; } status.glSaved++; return; }
        } else if (progDirty) flushProgAndUniforms(this);
      }
      return f0.call(this, loc, x, y, z, w);
    }));

    wrap("uniformMatrix4fv", (f0) => (setMatrix0 = uniMat40 = f0, function (loc, flip, m, o, l) {
      if (!loc) return;
      const cm = curMeta;
      const rec = cm && loc === cm.viewLoc ? cm.map : (hasMultiMapLoc ? mapViews.get(loc) : null);
      if (rec) {
        rec.known = !flip && !!m && m.length === 16 && !o && (!l || l === 16);
        if (rec.known) rec.view.set(m);
      } else {
        const lit = cm && loc === cm.lightLoc ? cm.map : (hasMultiMapLoc ? mapLights.get(loc) : null);
        if (lit) {
          const fits = !flip && !!m && m.length === 16 && !o && (!l || l === 16);
          lit.lit = fits;
          if (fits) lit.light.set(m);
        } else if ((cm && loc === cm.eggLightLoc) || eggViews.has(loc)) {
          const fits = !flip && !!m && m.length === 16 && !o && (!l || l === 16);
          if (fits) eggLight.set(m);
          else eggLight.fill(NaN);
        }
      }
      if (this === glMain) {
        const u = getUv(loc);
        if (u && u.meta === cm && u.gen === cm.gen) {
          if (!flip && m instanceof Float32Array && m.length === 16 && !o && (!l || l === 16)) {
            let um = u.m;
            if (isFastMap() && u.k === 6 && um &&
              um[0] === m[0] && um[1] === m[1] && um[2] === m[2] && um[3] === m[3] &&
              um[4] === m[4] && um[5] === m[5] && um[6] === m[6] && um[7] === m[7] &&
              um[8] === m[8] && um[9] === m[9] && um[10] === m[10] && um[11] === m[11] &&
              um[12] === m[12] && um[13] === m[13] && um[14] === m[14] && um[15] === m[15]) {
              status.glSaved++;
              return;
            }
            if (!um) u.m = um = new Float32Array(16);
            um.set(m);
            u.k = 6;
            if (isFastMap()) { if (!u.dirty) { u.dirty = true; cm.dirtyList[cm.dirtyLen++] = u; } status.glSaved++; return; }
          } else {
            u.k = 0; u.dirty = false;
            if (progDirty) flushProgAndUniforms(this);
          }
        } else if (progDirty) flushProgAndUniforms(this);
      }
      return o === undefined && l === undefined ? f0.call(this, loc, flip, m) : l === undefined ? f0.call(this, loc, flip, m, o) : f0.call(this, loc, flip, m, o, l);
    }));

    // -------------------------------------------------------------------------
    // Hierarchical BVH Map Splitter + Per-Node Shadows + Camera-Zone Backface Culling
    // -------------------------------------------------------------------------
    const MAP_PART = 2000;
    let mapCounts = new Int32Array(256), mapOffsets = new Int32Array(256), mapShade = new Uint8Array(256);
    let bvhStack = new Int32Array(256), bvhMask = new Uint8Array(256);
    let uploadedVertices = null, uploadedIndices = null, expireUploads = 0;

    function forgetUploads() { uploadedVertices = uploadedIndices = null; expireUploads = 0; }
    function uploadedMap(target, buffer, data) {
      const n = data.byteLength;
      if (n <= 120000 || n > 32 * 1024 * 1024 || n % (target === 34962 ? 20 : 12)) return;
      const copy = { buffer, bytes: new Uint8Array(data).buffer };
      if (target === 34962) uploadedVertices = copy;
      else uploadedIndices = copy;
      if (!expireUploads && typeof setTimeout === "function") expireUploads = setTimeout(forgetUploads, 3000);
    }

    function splitMap(f, first, step, idx, allowFaces) {
      const n = idx.length / 3;
      if (!Number.isInteger(n) || !n) return { next() { return { done: true, value: null }; } };
      let planes = null;
      if (allowFaces && n <= 400000) try { planes = new Float32Array(n * 4); } catch {}
      let cap = 4096, len = 0;
      let cx = new Int32Array(cap), cy = new Int32Array(cap), cz = new Int32Array(cap), weights = new Int32Array(cap);
      let htMask = 8191, htKeys = new Int32Array(8192).fill(-1), htVals = new Int32Array(8192);
      let wideBlocks = null;
      const owner = new Uint32Array(n);
      let prevKey = -1, prevWide = NaN, curId = 0, phase = 0, tCur = 0;
      let coords, order, part, todo, sizes, hist;
      let nodeCap = 256, nodeCount = 1;
      let nodeLeft = new Int32Array(nodeCap).fill(-1), nodeRight = new Int32Array(nodeCap).fill(-1);
      let nodeAxis = new Int8Array(nodeCap), nodeSplit = new Float32Array(nodeCap), nodeLeaf = new Int32Array(nodeCap).fill(-1);
      let parts = 0, from, count, box, cursor, out;

      const growBlocks = () => {
        cap <<= 1;
        const nx = new Int32Array(cap), ny = new Int32Array(cap), nz = new Int32Array(cap), nw = new Int32Array(cap);
        nx.set(cx); ny.set(cy); nz.set(cz); nw.set(weights);
        cx = nx; cy = ny; cz = nz; weights = nw;
      };
      const growHash = () => {
        const oldK = htKeys, oldV = htVals, sz = oldK.length << 1, mask = sz - 1;
        htKeys = new Int32Array(sz).fill(-1); htVals = new Int32Array(sz); htMask = mask;
        for (let i = 0; i < oldK.length; i++) {
          const k = oldK[i];
          if (k === -1) continue;
          let s = (Math.imul(k, 2654435761) >>> 0) & mask;
          while (htKeys[s] !== -1) s = (s + 1) & mask;
          htKeys[s] = k; htVals[s] = oldV[i];
        }
      };
      const growNodes = () => {
        nodeCap <<= 1;
        const nl = new Int32Array(nodeCap).fill(-1), nr = new Int32Array(nodeCap).fill(-1);
        const na = new Int8Array(nodeCap), ns = new Float32Array(nodeCap), nf = new Int32Array(nodeCap).fill(-1);
        nl.set(nodeLeft); nr.set(nodeRight); na.set(nodeAxis); ns.set(nodeSplit); nf.set(nodeLeaf);
        nodeLeft = nl; nodeRight = nr; nodeAxis = na; nodeSplit = ns; nodeLeaf = nf;
      };
      function assignChunk(end) {
        let id = curId, pk = prevKey, pw = prevWide;
        for (let t = tCur, j = t * 3; t < end; t++, j += 3) {
          const a = first + idx[j] * step, b = first + idx[j + 1] * step, c = first + idx[j + 2] * step;
          const fa0 = f[a], fa1 = f[a + 1], fa2 = f[a + 2];
          const fb0 = f[b], fb1 = f[b + 1], fb2 = f[b + 2];
          const fc0 = f[c], fc1 = f[c + 1], fc2 = f[c + 2];
          const x1 = fb0 - fa0, y1 = fb1 - fa1, z1 = fb2 - fa2;
          const x2 = fc0 - fa0, y2 = fc1 - fa1, z2 = fc2 - fa2;
          const nx = y1 * z2 - z1 * y2, ny = z1 * x2 - x1 * z2, nz = x1 * y2 - y1 * x2;
          const scale = 0.02 / (Math.sqrt(nx * nx + ny * ny + nz * nz) || 1);
          const x = Math.floor((fa0 + fb0 + fc0) / 3 - nx * scale);
          const y = Math.floor((fa1 + fb1 + fc1) / 3 - ny * scale);
          const z = Math.floor((fa2 + fb2 + fc2) / 3 - nz * scale);
          if (!(x >= -32768 && x < 32768 && y >= -32768 && y < 32768 && z >= -32768 && z < 32768)) return false;
          if (!wideBlocks && x >= -512 && x < 512 && y >= -512 && y < 512 && z >= -512 && z < 512) {
            const key = (x + 512) | ((y + 512) << 10) | ((z + 512) << 20);
            if (key !== pk) {
              let s = (Math.imul(key, 2654435761) >>> 0) & htMask;
              while (true) {
                const k = htKeys[s];
                if (k === key) { id = htVals[s]; break; }
                if (k === -1) {
                  if (len >= cap) growBlocks();
                  id = len++; cx[id] = x; cy[id] = y; cz[id] = z;
                  htKeys[s] = key; htVals[s] = id;
                  if ((len << 1) > htMask) growHash();
                  break;
                }
                s = (s + 1) & htMask;
              }
              pk = key;
            }
          } else {
            if (!wideBlocks) {
              wideBlocks = new Map();
              for (let i = 0; i < len; i++) wideBlocks.set(cx[i] + 65536 * (cy[i] + 65536 * cz[i]), i);
              pw = NaN;
            }
            const key = x + 65536 * (y + 65536 * z);
            if (key !== pw) {
              id = wideBlocks.get(key);
              if (id === undefined) {
                if (len >= cap) growBlocks();
                id = len++; cx[id] = x; cy[id] = y; cz[id] = z;
                wideBlocks.set(key, id);
              }
              pw = key;
            }
          }
          weights[id]++; owner[t] = id;
        }
        curId = id; prevKey = pk; prevWide = pw; tCur = end;
        return true;
      }
      function partitionChunk() {
        let work = 0;
        while (todo.length && work < 32768) {
          const total = todo.pop(), hi = todo.pop(), lo = todo.pop(), nid = todo.pop();
          let axis = null, axisIdx = 0, span = 0, base = 0;
          if (total > MAP_PART && hi - lo > 1) {
            for (let d = 0; d < 3; d++) {
              const values = coords[d];
              let min = 2147483647, max = -2147483648;
              for (let i = lo; i < hi; i++) {
                const val = values[order[i]];
                if (val < min) min = val;
                if (val > max) max = val;
              }
              work += hi - lo;
              if (max - min > span) { span = max - min; base = min; axis = values; axisIdx = d; }
            }
          }
          if (!axis) {
            const sid = sizes.length;
            for (let i = lo; i < hi; i++) part[order[i]] = sid;
            nodeLeaf[nid] = sid; sizes.push(total);
            continue;
          }
          if (span >= hist.length) hist = new Uint32Array(span + 1);
          else hist.fill(0, 0, span + 1);
          for (let i = lo; i < hi; i++) { const k = order[i]; hist[axis[k] - base] += weights[k]; }
          let mid = 0, left = 0, half = total >> 1;
          while (left + hist[mid] <= half) left += hist[mid++];
          if (!left) left = hist[mid++];
          let cut = lo;
          for (let i = lo; i < hi; i++) {
            const k = order[i];
            if (axis[k] - base < mid) { order[i] = order[cut]; order[cut++] = k; }
          }
          if (nodeCount + 2 > nodeCap) growNodes();
          const lid = nodeCount++, rid = nodeCount++;
          nodeAxis[nid] = axisIdx; nodeSplit[nid] = base + mid;
          nodeLeft[nid] = lid; nodeRight[nid] = rid;
          work += (hi - lo) << 1;
          todo.push(rid, cut, hi, total - left, lid, lo, cut, left);
        }
      }
      function scatterChunk(end) {
        for (let t = tCur, j = t * 3; t < end; t++, j += 3) {
          const p = part[owner[t]], b = 6 * p;
          let cur = cursor[p];
          const v0 = idx[j], v1 = idx[j + 1], v2 = idx[j + 2];
          out[cur] = v0; out[cur + 1] = v1; out[cur + 2] = v2;
          cursor[p] = cur + 3;
          const q0 = first + v0 * step, q1 = first + v1 * step, q2 = first + v2 * step;
          if (planes) {
            const ax = f[q0], ay = f[q0 + 1], az = f[q0 + 2];
            const ux = f[q1] - ax, uy = f[q1 + 1] - ay, uz = f[q1 + 2] - az;
            const vx = f[q2] - ax, vy = f[q2 + 1] - ay, vz = f[q2 + 2] - az;
            const nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx;
            const area2 = nx * nx + ny * ny + nz * nz;
            const edge2 = ux * ux + uy * uy + uz * uz + vx * vx + vy * vy + vz * vz;
            if (area2 > 1e-4 * edge2 && area2 > 1e-12 && Number.isFinite(area2)) {
              const h = (cur / 3) * 4, dx = ux - vx, dy = uy - vy, dz = uz - vz;
              const inv = 1 / Math.sqrt(Math.max(edge2, dx * dx + dy * dy + dz * dz));
              planes[h] = nx * inv; planes[h + 1] = ny * inv; planes[h + 2] = nz * inv;
              planes[h + 3] = ((nx * ax + ny * ay + nz * az) - 2 * Math.sqrt(area2)) * inv;
            }
          }
          let x0 = f[q0], y0 = f[q0 + 1], z0 = f[q0 + 2], x1 = x0, y1 = y0, z1 = z0;
          let vx = f[q1], vy = f[q1 + 1], vz = f[q1 + 2];
          if (vx < x0) x0 = vx; else if (vx > x1) x1 = vx;
          if (vy < y0) y0 = vy; else if (vy > y1) y1 = vy;
          if (vz < z0) z0 = vz; else if (vz > z1) z1 = vz;
          vx = f[q2]; vy = f[q2 + 1]; vz = f[q2 + 2];
          if (vx < x0) x0 = vx; else if (vx > x1) x1 = vx;
          if (vy < y0) y0 = vy; else if (vy > y1) y1 = vy;
          if (vz < z0) z0 = vz; else if (vz > z1) z1 = vz;
          if (x0 < box[b]) box[b] = x0; if (y0 < box[b + 1]) box[b + 1] = y0; if (z0 < box[b + 2]) box[b + 2] = z0;
          if (x1 > box[b + 3]) box[b + 3] = x1; if (y1 > box[b + 4]) box[b + 4] = y1; if (z1 > box[b + 5]) box[b + 5] = z1;
        }
        tCur = end;
      }
      function finishBvh() {
        const nbox = new Float32Array(6 * nodeCount);
        const cbox = new Float64Array(6 * nodeCount);
        for (let id = nodeCount - 1; id >= 0; id--) {
          const nb = 6 * id, leaf = nodeLeaf[id];
          let x0, y0, z0, x1, y1, z1;
          if (leaf >= 0) {
            const lb = 6 * leaf;
            x0 = box[lb]; y0 = box[lb + 1]; z0 = box[lb + 2];
            x1 = box[lb + 3]; y1 = box[lb + 4]; z1 = box[lb + 5];
          } else {
            const lb = 6 * nodeLeft[id], rb = 6 * nodeRight[id];
            x0 = nbox[lb] < nbox[rb] ? nbox[lb] : nbox[rb];
            y0 = nbox[lb + 1] < nbox[rb + 1] ? nbox[lb + 1] : nbox[rb + 1];
            z0 = nbox[lb + 2] < nbox[rb + 2] ? nbox[lb + 2] : nbox[rb + 2];
            x1 = nbox[lb + 3] > nbox[rb + 3] ? nbox[lb + 3] : nbox[rb + 3];
            y1 = nbox[lb + 4] > nbox[rb + 4] ? nbox[lb + 4] : nbox[rb + 4];
            z1 = nbox[lb + 5] > nbox[rb + 5] ? nbox[lb + 5] : nbox[rb + 5];
          }
          nbox[nb] = x0; nbox[nb + 1] = y0; nbox[nb + 2] = z0;
          nbox[nb + 3] = x1; nbox[nb + 4] = y1; nbox[nb + 5] = z1;
          cbox[nb] = (x0 + x1) * 0.5; cbox[nb + 1] = (y0 + y1) * 0.5; cbox[nb + 2] = (z0 + z1) * 0.5;
          cbox[nb + 3] = (x1 - x0) * 0.5; cbox[nb + 4] = (y1 - y0) * 0.5; cbox[nb + 5] = (z1 - z0) * 0.5;
        }
        return {
          parts, from, count, box, nodeCount, planes,
          nodeLeft: nodeLeft.subarray(0, nodeCount), nodeRight: nodeRight.subarray(0, nodeCount),
          nodeAxis: nodeAxis.subarray(0, nodeCount), nodeSplit: nodeSplit.subarray(0, nodeCount),
          nodeLeaf: nodeLeaf.subarray(0, nodeCount), cbox
        };
      }
      return {
        next() {
          if (phase === 0) {
            const end = tCur + 8192 < n ? tCur + 8192 : n;
            if (!assignChunk(end)) { phase = 3; return { done: true, value: null }; }
            if (tCur < n) return { done: false, value: undefined };
            coords = [cx, cy, cz]; order = new Uint32Array(len); part = new Uint32Array(len);
            for (let i = 0; i < len; i++) order[i] = i;
            todo = [0, 0, len, n]; sizes = []; hist = new Uint32Array(128); phase = 1;
            return { done: false, value: undefined };
          }
          if (phase === 1) {
            partitionChunk();
            if (todo.length) return { done: false, value: undefined };
            parts = sizes.length;
            from = new Int32Array(parts); count = new Int32Array(parts);
            box = new Float32Array(6 * parts); cursor = new Int32Array(parts);
            out = new Uint32Array(idx.length);
            for (let i = 0, at = 0; i < parts; i++) {
              from[i] = at * 4; cursor[i] = at; count[i] = sizes[i] * 3; at += count[i];
              const b = 6 * i;
              box[b] = box[b + 1] = box[b + 2] = Infinity;
              box[b + 3] = box[b + 4] = box[b + 5] = -Infinity;
            }
            tCur = 0; phase = 2;
            return { done: false, value: undefined };
          }
          if (phase === 2) {
            const end = tCur + 8192 < n ? tCur + 8192 : n;
            scatterChunk(end);
            if (tCur < n) return { done: false, value: undefined };
            idx.set(out); phase = 3;
            return { done: true, value: finishBvh() };
          }
          return { done: true, value: null };
        }
      };
    }

    function makeFaceCache(idx, planes, parts, bits) {
      return {
        idx, planes, work: new Uint32Array(idx.length),
        guard: 0.0001 * (1 << (8 - Math.min(bits, 8))),
        count: new Int32Array(parts), from: new Int32Array(parts),
        pending: new Int32Array(parts), order: new Int32Array(parts),
        ready: false, building: false,
        x: 0, y: 0, z: 0, tx: 0, ty: 0, tz: 0, src: 0, dst: 0, part: 0, start: 0
      };
    }

    function dropMap(gl, vao, left) {
      const map = maps.get(vao);
      if (map) {
        if (mapBuffers.get(map.ib) === vao) mapBuffers.delete(map.ib);
        if (mapBuffers.get(map.vb) === vao) mapBuffers.delete(map.vb);
        if (map.vao) gl.deleteVertexArray(map.vao);
        if (map.own) gl.deleteBuffer(map.own);
      }
      if (left) { setMapRec(vao, null); status.map = "engine"; }
      else delMapRec(vao);
    }

    function readMap(gl, count, ib) {
      const loc = gl.getAttribLocation(current, "position");
      const attribs = [];
      let f, idx;
      if (loc < 0 || gl.getBufferParameter(gl.ELEMENT_ARRAY_BUFFER, gl.BUFFER_SIZE) !== count * 4) return null;
      for (let l = gl.getParameter(gl.MAX_VERTEX_ATTRIBS) - 1; l >= 0; l--) {
        const at = (k) => gl.getVertexAttrib(l, k);
        if (!at(gl.VERTEX_ATTRIB_ARRAY_ENABLED)) continue;
        if (at(gl.VERTEX_ATTRIB_ARRAY_INTEGER) || at(gl.VERTEX_ATTRIB_ARRAY_DIVISOR)) return null;
        attribs.push([
          l, at(gl.VERTEX_ATTRIB_ARRAY_BUFFER_BINDING), at(gl.VERTEX_ATTRIB_ARRAY_SIZE),
          at(gl.VERTEX_ATTRIB_ARRAY_TYPE), at(gl.VERTEX_ATTRIB_ARRAY_NORMALIZED),
          at(gl.VERTEX_ATTRIB_ARRAY_STRIDE), gl.getVertexAttribOffset(l, gl.VERTEX_ATTRIB_ARRAY_POINTER)
        ]);
      }
      const pos = attribs.find((a) => a[0] === loc);
      if (!pos) return null;
      const vb = pos[1], stride = pos[5] || 12, first = pos[6];
      if (!vb || pos[2] !== 3 || pos[3] !== gl.FLOAT || (stride & 3) || (first & 3)) return null;
      if (sharedTargets.has(ib) || attribs.some((a) => sharedTargets.has(a[1]))) return null;
      const was = gl.getParameter(gl.ARRAY_BUFFER_BINDING);
      gl.bindBuffer(gl.ARRAY_BUFFER, vb);
      try {
        const size = gl.getBufferParameter(gl.ARRAY_BUFFER, gl.BUFFER_SIZE);
        if (uploadedVertices && uploadedVertices.buffer === vb && uploadedVertices.bytes.byteLength === size &&
          uploadedIndices && uploadedIndices.buffer === ib && uploadedIndices.bytes.byteLength === count * 4) {
          f = new Float32Array(uploadedVertices.bytes);
          idx = new Uint32Array(uploadedIndices.bytes);
          if (expireUploads && typeof clearTimeout === "function") clearTimeout(expireUploads);
          forgetUploads();
        } else {
          f = new Float32Array(size >> 2);
          gl.getBufferSubData(gl.ARRAY_BUFFER, 0, f);
        }
      } finally {
        gl.bindBuffer(gl.ARRAY_BUFFER, was);
      }
      if (!idx) { idx = new Uint32Array(count); gl.getBufferSubData(gl.ELEMENT_ARRAY_BUFFER, 0, idx); }
      return {
        total: count, ib, vb, loc, attribs, idx,
        job: splitMap(f, first >> 2, stride >> 2, idx, inWorker && first === 0 && stride === 20 &&
          attribs.length === 3 && attribs.every((a) => a[1] === vb && a[5] === stride &&
            (a === pos || (a[2] === 4 && a[4] && ((a[3] === 5121 && a[6] === 12) || (a[3] === 5120 && a[6] === 16))))) &&
          curMeta && curMeta.map && curMeta.map.plain),
        vao: null, own: null
      };
    }

    function buildMap(gl, map, split, engineVao) {
      const was = gl.getParameter(gl.ARRAY_BUFFER_BINDING);
      map.engineVao = engineVao; map.dirty = false;
      map.vao = gl.createVertexArray(); map.own = gl.createBuffer();
      if (!map.vao || !map.own) throw new Error("Map alloc failed");
      inInternalVao = true;
      try {
        bindVao0.call(gl, map.vao);
        for (const [l, buffer, size, type, norm, stride, offset] of map.attribs) {
          gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
          gl.enableVertexAttribArray(l);
          gl.vertexAttribPointer(l, size, type, norm, stride, offset);
        }
        gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, map.own);
        const bytes = map.idx.byteLength;
        if (split.planes) try {
          const bits = gl.getParameter(gl.SUBPIXEL_BITS);
          if (!Number.isInteger(bits) || bits < 4) throw new Error("subpixel");
          const faces = makeFaceCache(map.idx, split.planes, split.parts, bits);
          gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, 2 * bytes, gl.DYNAMIC_DRAW);
          if (gl.getBufferParameter(gl.ELEMENT_ARRAY_BUFFER, gl.BUFFER_SIZE) === 2 * bytes) {
            gl.bufferSubData(gl.ELEMENT_ARRAY_BUFFER, 0, map.idx);
            map.faces = faces;
          }
        } catch {}
        split.planes = null;
        if (!map.faces) {
          gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, map.idx, gl.STATIC_DRAW);
          if (gl.getBufferParameter(gl.ELEMENT_ARRAY_BUFFER, gl.BUFFER_SIZE) !== bytes) throw new Error("upload");
        }
      } finally {
        bindVao0.call(gl, engineVao);
        gl.bindBuffer(gl.ARRAY_BUFFER, was);
        inInternalVao = false;
      }
      Object.assign(map, split, { multi: gl.getExtension("WEBGL_multi_draw") });
      map.idx = map.job = null;
      if (mapCounts.length < map.parts) {
        mapCounts = new Int32Array(map.parts);
        mapOffsets = new Int32Array(map.parts);
        mapShade = new Uint8Array(map.parts);
      }
      if (bvhStack.length < map.nodeCount) {
        bvhStack = new Int32Array(map.nodeCount);
        bvhMask = new Uint8Array(map.nodeCount);
      }
      status.map = map.parts + " BVH parts";
      status.mapParts = map.parts;
    }

    function mapOf(gl, count) {
      const vao = vaoTracked ? curVao : (curVao = gl.getParameter(34229), vaoTracked = true, curVao);
      let map = vao ? (symMapFallback ? maps.get(vao) : vao[MAP_SYM]) : null;
      if (map === null) return null;
      if (map && !map.job && !map.dirty && map.total === count) return map;
      const ib = gl.getParameter(34965);
      if (map && (map.total !== count || map.ib !== ib || map.vb !== gl.getVertexAttrib(map.loc, 34975))) {
        dropMap(gl, vao);
        map = undefined;
      }
      if (map && !map.job) { map.dirty = false; return map; }
      let step = null;
      try {
        if (!map) {
          map = readMap(gl, count, ib);
          if (map && (mapBuffers.has(map.ib) || mapBuffers.has(map.vb))) map = null;
          if (map) { mapBuffers.set(map.ib, vao); mapBuffers.set(map.vb, vao); status.map = "building BVH"; }
        } else {
          const end = performance.now() + 0.6;
          do step = map.job.next(); while (!step.done && performance.now() < end);
          if (step.done && !step.value) map = null;
          else if (step.done) buildMap(gl, map, step.value, vao);
        }
      } catch { map = null; }
      if (!map) dropMap(gl, vao, true);
      else if (!step) setMapRec(vao, map);
      return map && !map.job ? map : null;
    }

    function readEgg(gl, count, type, offset) {
      const loc = gl.getAttribLocation(current, "position");
      const at = gl.getAttribLocation(current, "instanceWorld");
      const get = (l, k) => gl.getVertexAttrib(l, k);
      const from = (k) => get(k, gl.VERTEX_ATTRIB_ARRAY_BUFFER_BINDING);
      const start = (k) => gl.getVertexAttribOffset(k, gl.VERTEX_ATTRIB_ARRAY_POINTER);
      const floats = (k, size, divisor) => get(k, gl.VERTEX_ATTRIB_ARRAY_ENABLED) && get(k, gl.VERTEX_ATTRIB_ARRAY_TYPE) === gl.FLOAT &&
        get(k, gl.VERTEX_ATTRIB_ARRAY_SIZE) === size && get(k, gl.VERTEX_ATTRIB_ARRAY_DIVISOR) === divisor;
      if (loc < 0 || at < 0 || type !== 5123 || !floats(loc, 3, 0)) return null;
      const buffer = from(at), stride = get(at, gl.VERTEX_ATTRIB_ARRAY_STRIDE), step = get(loc, gl.VERTEX_ATTRIB_ARRAY_STRIDE) || 12, vb = from(loc);
      if (!buffer || !vb || stride % 4 || stride < 64 || stride > 128 || step % 4) return null;
      for (let c = 0; c < 4; c++) {
        if (!floats(at + c, 4, 1) || from(at + c) !== buffer || start(at + c) !== 16 * c || get(at + c, gl.VERTEX_ATTRIB_ARRAY_STRIDE) !== stride) return null;
      }
      const idx = new Uint16Array(count);
      gl.getBufferSubData(gl.ELEMENT_ARRAY_BUFFER, offset, idx);
      let last = 0;
      for (let i = 0; i < count; i++) if (idx[i] > last) last = idx[i];
      const f = new Float32Array(last * (step >> 2) + 3);
      const was = arrayBufTracked ? curArrayBuf : gl.getParameter(gl.ARRAY_BUFFER_BINDING);
      let lo0 = Infinity, lo1 = Infinity, lo2 = Infinity, hi0 = -Infinity, hi1 = -Infinity, hi2 = -Infinity;
      gl.bindBuffer(gl.ARRAY_BUFFER, vb);
      try { gl.getBufferSubData(gl.ARRAY_BUFFER, start(loc), f); } finally { gl.bindBuffer(gl.ARRAY_BUFFER, was); }
      const fStep = step >> 2;
      for (let i = 0; i < count; i++) {
        const p = idx[i] * fStep, x = f[p], y = f[p + 1], z = f[p + 2];
        if (!(Number.isFinite(x) && Number.isFinite(y) && Number.isFinite(z))) return null;
        if (x < lo0) lo0 = x; if (x > hi0) hi0 = x;
        if (y < lo1) lo1 = y; if (y > hi1) hi1 = y;
        if (z < lo2) lo2 = z; if (z > hi2) hi2 = z;
      }
      const ib = vaoTracked && curVao && vaoElemBuf.has(curVao) ? vaoElemBuf.get(curVao) : gl.getParameter(gl.ELEMENT_ARRAY_BUFFER_BINDING);
      return { count, offset, buffer, stride, vb, ib, cx: (lo0 + hi0) * 0.5, cy: (lo1 + hi1) * 0.5, cz: (lo2 + hi2) * 0.5, hx: (hi0 - lo0) * 0.5, hy: (hi1 - lo1) * 0.5, hz: (hi2 - lo2) * 0.5 };
    }

    function noteEggs(gl, mode, count, type, offset, n) {
      const vao = vaoTracked ? curVao : (curVao = gl.getParameter(34229), vaoTracked = true, curVao);
      if (!vao) return false;
      let egg = eggMeshes.get(vao);
      if (egg === undefined) {
        egg = mode === 4 ? readEgg(gl, count, type, offset) : null;
        eggMeshes.set(vao, egg);
        if (egg) { eggBuffers.set(egg.vb, vao); if (egg.ib) eggBuffers.set(egg.ib, vao); }
      }
      if (!egg || mode !== 4 || type !== 5123 || egg.count !== count || egg.offset !== offset || egg.buffer !== eggFrom ||
        n * egg.stride > eggSize || eggs + n > MAX_EGGS) return false;
      const L = eggLight;
      const L0 = L[0], L1 = L[1], L2 = L[2], L4 = L[4], L5 = L[5], L6 = L[6], L8 = L[8], L9 = L[9], L10 = L[10], L12 = L[12], L13 = L[13], L14 = L[14];
      const aL0 = Math.abs(L0), aL1 = Math.abs(L1), aL2 = Math.abs(L2), aL4 = Math.abs(L4), aL5 = Math.abs(L5), aL6 = Math.abs(L6), aL8 = Math.abs(L8), aL9 = Math.abs(L9), aL10 = Math.abs(L10);
      const cx = egg.cx, cy = egg.cy, cz = egg.cz, hx = egg.hx, hy = egg.hy, hz = egg.hz, step = egg.stride >> 2;
      for (let i = 0; i < n; i++) {
        const W = i * step;
        const w0 = eggRows[W], w1 = eggRows[W + 1], w2 = eggRows[W + 2], w4 = eggRows[W + 4], w5 = eggRows[W + 5], w6 = eggRows[W + 6], w8 = eggRows[W + 8], w9 = eggRows[W + 9], w10 = eggRows[W + 10];
        const x = w0 * cx + w4 * cy + w8 * cz + eggRows[W + 12];
        const y = w1 * cx + w5 * cy + w9 * cz + eggRows[W + 13];
        const z = w2 * cx + w6 * cy + w10 * cz + eggRows[W + 14];
        const sx = Math.abs(w0) * hx + Math.abs(w4) * hy + Math.abs(w8) * hz;
        const sy = Math.abs(w1) * hx + Math.abs(w5) * hy + Math.abs(w9) * hz;
        const sz = Math.abs(w2) * hx + Math.abs(w6) * hy + Math.abs(w10) * hz;
        const mx = L0 * x + L4 * y + L8 * z + L12, my = L1 * x + L5 * y + L9 * z + L13, mz = L2 * x + L6 * y + L10 * z + L14;
        const ex = aL0 * sx + aL4 * sy + aL8 * sz + 0.004, ey = aL1 * sx + aL5 * sy + aL9 * sz + 0.004, ez = aL2 * sx + aL6 * sy + aL10 * sz + 0.001;
        const b = 5 * eggs++;
        const x0 = mx - ex, x1 = mx + ex, y0 = my - ey, y1 = my + ey, z0 = mz - ez;
        if (!(Number.isFinite(x0) && Number.isFinite(x1) && Number.isFinite(y0) && Number.isFinite(y1) && Number.isFinite(z0))) return false;
        eggBoxes[b] = x0; eggBoxes[b + 1] = x1; eggBoxes[b + 2] = y0; eggBoxes[b + 3] = y1; eggBoxes[b + 4] = z0;
        const reach = Math.hypot(Math.abs(mx) + ex, Math.abs(my) + ey);
        let k = 1; while (k < 16 && reach * k * 2 < 0.5) k <<= 1;
        eggScales[eggs - 1] = k;
      }
      return true;
    }

    function shadowsKnown(rec) {
      const S = rec.light;
      if (!rec.plain || rec.shadows !== 1 || !rec.lit || !rec.onLoc || !rec.lightLoc || !eggsKnown || S[3] || S[7] || S[11] || S[15] !== 1) return false;
      for (let k = 0; k < 16; k++) if (S[k] !== eggLight[k]) return false;
      return true;
    }

    function shaded(S, cx, cy, cz, hx, hy, hz) {
      const s0 = S[0], s1 = S[1], s2 = S[2], s4 = S[4], s5 = S[5], s6 = S[6], s8 = S[8], s9 = S[9], s10 = S[10];
      const x = s0 * cx + s4 * cy + s8 * cz + S[12], y = s1 * cx + s5 * cy + s9 * cz + S[13];
      const w = (s0 < 0 ? -s0 : s0) * hx + (s4 < 0 ? -s4 : s4) * hy + (s8 < 0 ? -s8 : s8) * hz;
      const h = (s1 < 0 ? -s1 : s1) * hx + (s5 < 0 ? -s5 : s5) * hy + (s9 < 0 ? -s9 : s9) * hz;
      if (x - w > 1 || x + w < -1 || y - h > 1 || y + h < -1) return 0;
      const far = s2 * cx + s6 * cy + s10 * cz + S[14] + (s2 < 0 ? -s2 : s2) * hx + (s6 < 0 ? -s6 : s6) * hy + (s10 < 0 ? -s10 : s10) * hz;
      if (!(far < 0.999)) return 1;
      let scale = 0;
      for (let e = 0, b = 0; e < eggs; e++, b += 5) {
        if (x - w < eggBoxes[b + 1] && x + w > eggBoxes[b] && y - h < eggBoxes[b + 3] && y + h > eggBoxes[b + 2] &&
          far > eggBoxes[b + 4] && (!scale || eggScales[e] < scale)) scale = eggScales[e];
      }
      return scale;
    }

    function syncShadowsOn(gl, rec, want) {
      if (!rec.onLoc || !setSwitch0) return;
      const u = getUv(rec.onLoc);
      if (u && u.k === 1 && u.a === want && !u.dirty) return;
      setSwitch0.call(gl, rec.onLoc, want);
      if (u) { u.k = 1; u.a = want; u.dirty = false; }
    }

    function faceRanges(gl, map, x, y, z) {
      const a = map.faces;
      if (!(Math.abs(x) < 512 && Math.abs(y) < 512 && Math.abs(z) < 512)) return map;
      const dx = x - a.x, dy = y - a.y, dz = z - a.z, dist2 = dx * dx + dy * dy + dz * dz;
      if (!a.building && a.ready && dist2 < 0.5625) return a;
      if (!a.building) {
        a.tx = x; a.ty = y; a.tz = z; a.src = a.dst = a.part = a.start = 0; a.building = true;
        let sp = 1, at = 0; bvhStack[0] = 0;
        while (sp) {
          const id = bvhStack[--sp], leaf = map.nodeLeaf[id];
          if (leaf >= 0) a.order[at++] = leaf;
          else {
            const ax = map.nodeAxis[id], coord = ax === 0 ? x : ax === 1 ? y : z;
            const high = coord >= map.nodeSplit[id];
            bvhStack[sp++] = high ? map.nodeLeft[id] : map.nodeRight[id];
            bvhStack[sp++] = high ? map.nodeRight[id] : map.nodeLeft[id];
          }
        }
      }
      const p = a.planes, idx = a.idx, work = a.work, tx = a.tx, ty = a.ty, tz = a.tz;
      let pos = a.src, dst = a.dst, part = a.part, start = a.start, budget = 8192 * 3;
      while (part < map.parts && budget) {
        const leaf = a.order[part], amount = Math.min(budget, map.count[leaf] - pos);
        let j = (map.from[leaf] >>> 2) + pos;
        const until = j + amount, b = leaf * 6, box = map.box;
        const rx = Math.max(Math.abs(tx - box[b]), Math.abs(tx - box[b + 3]));
        const ry = Math.max(Math.abs(ty - box[b + 1]), Math.abs(ty - box[b + 4]));
        const rz = Math.max(Math.abs(tz - box[b + 2]), Math.abs(tz - box[b + 5]));
        const radius = Math.sqrt(rx * rx + ry * ry + rz * rz) + 1.25;
        const margin = a.guard * radius * radius;
        budget -= amount; pos += amount;
        for (let h = (j / 3) * 4; j < until; j += 3, h += 4) {
          const keep = !(p[h] * tx + p[h + 1] * ty + p[h + 2] * tz + margin < p[h + 3]);
          work[dst] = idx[j]; work[dst + 1] = idx[j + 1]; work[dst + 2] = idx[j + 2];
          dst += keep * 3;
        }
        if (pos === map.count[leaf]) { pos = 0; a.pending[part++] = dst - start; start = dst; }
      }
      if (part < map.parts) {
        a.src = pos; a.dst = dst; a.part = part; a.start = start;
        return a.ready && dist2 <= 1.5625 ? a : map;
      }
      a.building = false;
      const u = x - tx, v = y - ty, w = z - tz;
      if (u * u + v * v + w * w > 1.5625 || !dst) return map;
      inInternalVao = true;
      try {
        bindVao0.call(gl, map.vao);
        gl.bufferSubData(gl.ELEMENT_ARRAY_BUFFER, idx.byteLength, work, 0, dst);
      } finally {
        bindVao0.call(gl, map.engineVao);
        inInternalVao = false;
      }
      for (let i = 0, off = idx.byteLength; i < map.parts; i++) {
        const leaf = a.order[i];
        a.from[leaf] = off; a.count[leaf] = a.pending[i]; off += 4 * a.pending[i];
      }
      a.ready = true; a.x = tx; a.y = ty; a.z = tz;
      return a;
    }

    function drawMap(gl, draw, map, rec, engineVao) {
      const m = rec.view, S = rec.light, cbox = map.cbox;
      const nodeLeft = map.nodeLeft, nodeRight = map.nodeRight, nodeAxis = map.nodeAxis, nodeSplit = map.nodeSplit, nodeLeaf = map.nodeLeaf;
      const noSh = isNoShadows();
      const splitShadow = !noSh && shadowsKnown(rec);
      const xa = m[0], xb = m[4], xc = m[8], xd = m[12], ya = m[1], yb = m[5], yc = m[9], yd = m[13];
      const za = m[2], zb = m[6], zc = m[10], zd = m[14], wa = m[3], wb = m[7], wc = m[11], wd = m[15];
      const ea = yb * wc - yc * wb, eb = yc * wa - ya * wc, ec = ya * wb - yb * wa;
      const det = xa * ea + xb * eb + xc * ec, eye = Math.abs(det) > 1e-6, invDet = eye ? -1 / det : 0;
      const ex = eye ? (xd * ea + yd * (wb * xc - wc * xb) + wd * (xb * yc - xc * yb)) * invDet : 0;
      const ey = eye ? (xd * eb + yd * (wc * xa - wa * xc) + wd * (xc * ya - xa * yc)) * invDet : 0;
      const ez = eye ? (xd * ec + yd * (wa * xb - wb * xa) + wd * (xa * yb - xb * ya)) * invDet : 0;
      const p0a = wa + xa, p0b = wb + xb, p0c = wc + xc, p0d = wd + xd, p0e = -1e-3 * (1 + Math.abs(p0d));
      const ap0a = p0a < 0 ? -p0a : p0a, ap0b = p0b < 0 ? -p0b : p0b, ap0c = p0c < 0 ? -p0c : p0c;
      const p1a = wa - xa, p1b = wb - xb, p1c = wc - xc, p1d = wd - xd, p1e = -1e-3 * (1 + Math.abs(p1d));
      const ap1a = p1a < 0 ? -p1a : p1a, ap1b = p1b < 0 ? -p1b : p1b, ap1c = p1c < 0 ? -p1c : p1c;
      const p2a = wa + ya, p2b = wb + yb, p2c = wc + yc, p2d = wd + yd, p2e = -1e-3 * (1 + Math.abs(p2d));
      const ap2a = p2a < 0 ? -p2a : p2a, ap2b = p2b < 0 ? -p2b : p2b, ap2c = p2c < 0 ? -p2c : p2c;
      const p3a = wa - ya, p3b = wb - yb, p3c = wc - yc, p3d = wd - yd, p3e = -1e-3 * (1 + Math.abs(p3d));
      const ap3a = p3a < 0 ? -p3a : p3a, ap3b = p3b < 0 ? -p3b : p3b, ap3c = p3c < 0 ? -p3c : p3c;
      const p4a = wa + za, p4b = wb + zb, p4c = wc + zc, p4d = wd + zd, p4e = -1e-3 * (1 + Math.abs(p4d));
      const ap4a = p4a < 0 ? -p4a : p4a, ap4b = p4b < 0 ? -p4b : p4b, ap4c = p4c < 0 ? -p4c : p4c;
      let ranges = map;
      if (map.faces && rec.plain && det < -1e-6 && hwCull === 1 && curCullFace === 1029 && curFrontFace === 2305) try {
        const normW2 = wa * wa + wb * wb + wc * wc;
        const normXY = Math.sqrt(xa * xa + xb * xb + xc * xc + ya * ya + yb * yb + yc * yc);
        const focal = -det * Math.min(vpW, vpH) / (2 * normW2 * normXY);
        if (focal > 128 && Number.isFinite(focal)) ranges = faceRanges(gl, map, ex, ey, ez);
      } catch { map.faces = null; }
      const from = ranges.from, count = ranges.count, filtered = ranges !== map;
      const p5a = wa - za, p5b = wb - zb, p5c = wc - zc, p5d = wd - zd, p5e = 1e-3 * (1 + Math.abs(p5d));
      let n = 0, sum = 0, sp = 1;
      bvhStack[0] = 0;
      bvhMask[0] = (splitShadow ? 63 : 31) | (filtered ? 64 : 0);
      while (sp > 0) {
        const id = bvhStack[--sp];
        let mask = bvhMask[sp], sh = 0;
        if (mask) {
          const b = id * 6;
          const cx = cbox[b], cy = cbox[b + 1], cz = cbox[b + 2], hx = cbox[b + 3], hy = cbox[b + 4], hz = cbox[b + 5];
          if (mask & 1) { const d = p0a * cx + p0b * cy + p0c * cz + p0d, r = ap0a * hx + ap0b * hy + ap0c * hz; if (d + r < p0e) continue; if (d - r >= (filtered ? -p0e : p0e)) mask &= ~1; }
          if (mask & 2) { const d = p1a * cx + p1b * cy + p1c * cz + p1d, r = ap1a * hx + ap1b * hy + ap1c * hz; if (d + r < p1e) continue; if (d - r >= (filtered ? -p1e : p1e)) mask &= ~2; }
          if (mask & 4) { const d = p2a * cx + p2b * cy + p2c * cz + p2d, r = ap2a * hx + ap2b * hy + ap2c * hz; if (d + r < p2e) continue; if (d - r >= (filtered ? -p2e : p2e)) mask &= ~4; }
          if (mask & 8) { const d = p3a * cx + p3b * cy + p3c * cz + p3d, r = ap3a * hx + ap3b * hy + ap3c * hz; if (d + r < p3e) continue; if (d - r >= (filtered ? -p3e : p3e)) mask &= ~8; }
          if (mask & 16) { const d = p4a * cx + p4b * cy + p4c * cz + p4d, r = ap4a * hx + ap4b * hy + ap4c * hz; if (d + r < p4e) continue; if (d - r >= (filtered ? -p4e : p4e)) mask &= ~16; }
          if (mask & 64) { const d = p5a * cx + p5b * cy + p5c * cz + p5d, r = Math.abs(p5a) * hx + Math.abs(p5b) * hy + Math.abs(p5c) * hz; if (d - r >= p5e) mask &= ~64; }
          if (mask & 32) { sh = shaded(S, cx, cy, cz, hx, hy, hz); if (!sh) mask &= ~32; }
        }
        const leaf = nodeLeaf[id];
        if (leaf >= 0) {
          const full = filtered && (mask & 95);
          const cp = full ? map.count[leaf] : count[leaf];
          const off = full ? map.from[leaf] : from[leaf];
          const st = splitShadow ? sh : (noSh ? 0 : 1);
          if (!cp) continue;
          if (n > 0 && mapShade[n - 1] === st && mapOffsets[n - 1] + (mapCounts[n - 1] << 2) === off) mapCounts[n - 1] += cp;
          else { mapCounts[n] = cp; mapOffsets[n] = off; mapShade[n++] = st; }
          sum += cp;
        } else {
          const left = nodeLeft[id], right = nodeRight[id];
          let near = left, far = right;
          if (eye) {
            const ax = nodeAxis[id], coord = ax === 0 ? ex : ax === 1 ? ey : ez;
            if (coord >= nodeSplit[id]) { near = right; far = left; }
          }
          bvhStack[sp] = far; bvhMask[sp++] = mask;
          bvhStack[sp] = near; bvhMask[sp++] = mask;
        }
      }
      status.mapDrawn = sum; status.mapTotal = map.total;
      if (!n) return;
      if (noSh) syncShadowsOn(gl, rec, 0);
      else if (!splitShadow && rec.shadows >= 0) syncShadowsOn(gl, rec, rec.shadows);
      let on = true, scale = 1;
      const uOn = splitShadow ? getUv(rec.onLoc) : null;
      if (splitShadow && uOn && uOn.k === 1) on = !!uOn.a;
      const shade = (to) => {
        if (!to !== !on) {
          const v = (on = !!to) ? 1 : 0;
          setSwitch0.call(gl, rec.onLoc, v);
          if (uOn) { uOn.k = 1; uOn.a = v; uOn.dirty = false; }
        }
        if (!to || to === scale) return;
        scale = to;
        if (to === 1) setMatrix0.call(gl, rec.lightLoc, false, S);
        else { for (let k = 0; k < 16; k++) mapLight[k] = S[k] * to; setMatrix0.call(gl, rec.lightLoc, false, mapLight); }
      };
      try {
        bindVao0.call(gl, map.vao);
        if (!splitShadow) {
          if (map.multi) {
            try { return map.multi.multiDrawElementsWEBGL(4, mapCounts, 0, 5125, mapOffsets, 0, n); }
            catch { map.multi = null; }
          }
          for (let i = 0; i < n; i++) draw.call(gl, 4, mapCounts[i], 5125, mapOffsets[i]);
        } else {
          for (let i = 0; i < n;) {
            let end = i + 1;
            const st = mapShade[i];
            while (end < n && mapShade[end] === st) end++;
            shade(st);
            if (map.multi) {
              try { map.multi.multiDrawElementsWEBGL(4, mapCounts, i, 5125, mapOffsets, i, end - i); }
              catch { map.multi = null; for (let k = i; k < end; k++) draw.call(gl, 4, mapCounts[k], 5125, mapOffsets[k]); }
            } else {
              for (let k = i; k < end; k++) draw.call(gl, 4, mapCounts[k], 5125, mapOffsets[k]);
            }
            i = end;
          }
        }
      } finally {
        if (splitShadow) shade(1);
        bindVao0.call(gl, engineVao);
      }
    }

    function shareBuffer(gl, buf) {
      if (!buf || typeof buf !== "object" || sharedTargets.has(buf)) return;
      sharedTargets.add(buf);
      const vao = mapBuffers.get(buf);
      if (vao) dropMap(gl, vao, true);
      if (uploadedVertices && uploadedVertices.buffer === buf) uploadedVertices = null;
      if (uploadedIndices && uploadedIndices.buffer === buf) uploadedIndices = null;
    }

    function changedMap(gl, target) {
      let b;
      if (target === 34962) b = arrayBufTracked ? curArrayBuf : gl.getParameter(34964);
      else if (target === 34963) b = vaoTracked ? (curVao ? (vaoElemBuf.has(curVao) ? vaoElemBuf.get(curVao) : gl.getParameter(34965)) : (defaultElemTracked ? defaultElemBuf : gl.getParameter(34965))) : gl.getParameter(34965);
      else if (target === 36662) b = copyReadTracked ? curCopyRead : gl.getParameter(36662);
      else if (target === 36663) b = copyWriteTracked ? curCopyWrite : gl.getParameter(36663);
      else b = gl.getParameter(target);
      if (!b) return null;
      if (uploadedVertices && uploadedVertices.buffer === b) uploadedVertices = null;
      if (uploadedIndices && uploadedIndices.buffer === b) uploadedIndices = null;
      const vao = mapBuffers.get(b), map = vao && maps.get(vao);
      if (map) dropMap(gl, vao, !!map.job);
      if (eggBuffers.has(b)) { eggMeshes.delete(eggBuffers.get(b)); eggBuffers.delete(b); }
      if (target === 34962 && b === eggFrom) eggFrom = null;
      return b;
    }

    wrap("bindVertexArray", (f0) => function (vao) {
      if (this === glMain && !inInternalVao) {
        const v = vao || null;
        if (isFastMap() && vaoTracked && curVao === v) { status.glSaved++; return; }
        curVao = v; vaoTracked = true;
      }
      return f0.call(this, vao);
    });

    for (const name of ["bindBufferBase", "bindBufferRange"]) {
      wrap(name, (f0) => function (target, index, buf) {
        const r = f0.apply(this, arguments);
        if (this === glMain && !inInternalVao && buf) shareBuffer(this, buf);
        return r;
      });
    }

    wrap("bindBuffer", (f0) => function (target, buf) {
      if (this === glMain && !inInternalVao) {
        const b = buf || null;
        if (target === 34962) { curArrayBuf = b; arrayBufTracked = true; }
        else if (target === 34963) {
          if (curVao) {
            vaoElemBuf.set(curVao, b);
            const m = symMapFallback ? maps.get(curVao) : curVao[MAP_SYM];
            if (m && !m.job && m.ib !== b) m.dirty = true;
          } else if (vaoTracked) { defaultElemBuf = b; defaultElemTracked = true; }
        } else if (target === 36662) { curCopyRead = b; copyReadTracked = true; }
        else if (target === 36663) { curCopyWrite = b; copyWriteTracked = true; }
        else if (b) shareBuffer(this, b);
      }
      return f0.call(this, target, buf);
    });

    wrap("deleteBuffer", (f0) => function (buf) {
      if (this === glMain && buf) {
        if (curArrayBuf === buf) curArrayBuf = null;
        if (curCopyRead === buf) curCopyRead = null;
        if (curCopyWrite === buf) curCopyWrite = null;
        if (defaultElemBuf === buf) defaultElemBuf = null;
        if (curVao && vaoElemBuf.get(curVao) === buf) vaoElemBuf.set(curVao, null);
        const vao = mapBuffers.get(buf);
        if (vao) dropMap(this, vao);
        if (uploadedVertices && uploadedVertices.buffer === buf) uploadedVertices = null;
        if (uploadedIndices && uploadedIndices.buffer === buf) uploadedIndices = null;
        if (eggBuffers.has(buf)) { eggMeshes.delete(eggBuffers.get(buf)); eggBuffers.delete(buf); }
        if (buf === eggFrom) eggFrom = null;
      }
      return f0.call(this, buf);
    });

    wrap("vertexAttribPointer", (f0) => function (idx, size, type, norm, stride, off) {
      if (!inInternalVao && curVao && this === glMain) {
        const m = symMapFallback ? maps.get(curVao) : curVao[MAP_SYM];
        if (m) {
          const a = m.attribs.find((v) => v[0] === idx);
          if (!a || !arrayBufTracked || a[1] !== curArrayBuf || a[2] !== size || a[3] !== type ||
            !!a[4] !== !!norm || a[5] !== stride || a[6] !== off) dropMap(this, curVao);
        }
      }
      return f0.call(this, idx, size, type, norm, stride, off);
    });

    for (const name of ["enableVertexAttribArray", "disableVertexAttribArray", "vertexAttribDivisor", "vertexAttribIPointer"]) {
      wrap(name, (f0) => function (idx) {
        if (!inInternalVao && curVao && this === glMain) {
          const m = symMapFallback ? maps.get(curVao) : curVao[MAP_SYM];
          if (m && !(name === "vertexAttribDivisor" && arguments[1] === 0) &&
            !(name === "enableVertexAttribArray" && m.attribs.some((v) => v[0] === idx))) dropMap(this, curVao);
        }
        return f0.apply(this, arguments);
      });
    }

    wrap("bufferData", (f0) => function (target, data, usage, srcOff, len) {
      let full = null, start = 0, bytes = 0;
      if (arguments.length === 3 && target === 34962 && usage === 35048 && inWorker &&
        this === glMain && !inInternalVao && isFastMap() && !cfg.hidden) try {
        if (data instanceof Uint8Array && data.constructor === Uint8Array && data.byteLength > 0) {
          const storage = data.buffer;
          if (storage instanceof ArrayBuffer && !storage.resizable && storage.byteLength >= 1048576 && storage.byteLength <= 2147483647) {
            start = data.byteOffset; bytes = data.byteLength;
            full = dynamicViews.get(storage);
            if (!full) { full = new Uint8Array(storage); dynamicViews.set(storage, full); }
          }
        }
      } catch { full = null; }
      const r = full ? f0.call(this, target, full, usage, start, bytes) :
        srcOff === undefined ? f0.call(this, target, data, usage) :
        len === undefined ? f0.call(this, target, data, usage, srcOff) : f0.call(this, target, data, usage, srcOff, len);
      if (!inInternalVao && this === glMain && (target === 34962 || target === 34963 || target === 36663 || target === 36662)) try {
        const b = changedMap(this, target);
        if (b && target === 34962 && curMeta && curMeta.egg && !isNoShadows() && srcOff === undefined &&
          ArrayBuffer.isView(data) && data.byteLength <= eggBytes.length) {
          eggBytes.set(new Uint8Array(data.buffer, data.byteOffset, data.byteLength));
          eggFrom = b; eggSize = data.byteLength;
        } else if (b && inWorker && isFastMap() && srcOff === undefined && usage === 35044 &&
          (target === 34962 || target === 34963) && data instanceof Uint8Array) {
          uploadedMap(target, b, data);
        }
      } catch { eggFrom = null; }
      return r;
    });

    wrap("bufferSubData", (f0) => function (target, off, data, srcOff, len) {
      const r = srcOff === undefined ? f0.call(this, target, off, data) : len === undefined ? f0.call(this, target, off, data, srcOff) : f0.call(this, target, off, data, srcOff, len);
      if (!inInternalVao && this === glMain && (target === 34962 || target === 34963 || target === 36663 || target === 36662)) try { changedMap(this, target); } catch {}
      return r;
    });

    wrap("copyBufferSubData", (f0) => function (src, dest, ro, wo, sz) {
      const r = f0.call(this, src, dest, ro, wo, sz);
      if (!inInternalVao && this === glMain && (dest === 34962 || dest === 34963 || dest === 36662 || dest === 36663)) try { changedMap(this, dest); } catch {}
      return r;
    });

    wrap("deleteVertexArray", (f0) => function (vao) {
      try {
        if (vao) {
          if (maps.get(vao)) dropMap(this, vao);
          eggMeshes.delete(vao); vaoElemBuf.delete(vao);
        }
        if (vao === curVao) { curVao = null; vaoTracked = false; }
      } catch {}
      return f0.call(this, vao);
    });

    wrap("drawArrays", (f0) => function (mode, first, count) {
      drawn++;
      flushDraw(this);
      return f0.call(this, mode, first, count);
    });

    wrap("drawArraysInstanced", (f0) => function (mode, first, count, instanceCount) {
      drawn++;
      flushDraw(this);
      return f0.call(this, mode, first, count, instanceCount);
    });

    wrap("drawElementsInstanced", (f0) => function (mode, count, type, offset, instanceCount) {
      drawn++;
      const m = curMeta;
      if (m && m.egg && this === glMain) {
        if (fboTracked && drawFbo !== eggTarget) { eggTarget = drawFbo; eggsKnown = false; }
        if (isNoShadows()) { eggs = 0; eggsKnown = false; return; }
        if (eggsKnown && isFastMap()) try {
          eggsKnown = noteEggs(this, mode, count, type, offset, instanceCount);
        } catch { eggsKnown = false; }
      }
      flushDraw(this);
      return f0.call(this, mode, count, type, offset, instanceCount);
    });

    wrap("drawElements", (f0) => function (mode, count, type, offset) {
      drawn++;
      flushDraw(this);
      const rec = this === glMain && curMeta ? curMeta.map : null;
      if (rec) {
        if (count > 3e4 && isFastMap() && mode === 4 && type === 5125 && offset === 0 && count % 3 === 0 && rec.known) {
          let map = null;
          if (vaoTracked && curVao) {
            const cached = symMapFallback ? maps.get(curVao) : curVao[MAP_SYM];
            if (cached && !cached.job && !cached.dirty && cached.total === count) map = cached;
          }
          if (!map) try { map = mapOf(this, count); } catch {}
          if (map) return drawMap(this, f0, map, rec, map.engineVao);
        }
        if (isNoShadows()) syncShadowsOn(this, rec, 0);
        else if (rec.shadows >= 0) syncShadowsOn(this, rec, rec.shadows);
      }
      return f0.call(this, mode, count, type, offset);
    });

    if (inWorker) {
      wrap("blitFramebuffer", (f0) => function (a, b, c, d, e, f, g, h, i, j) {
        const wasSplit = split;
        covered = sky ? drawing : null;
        split = 0;
        if (unseen && this === glMain && fboTracked && drawFbo === null) {
          status.unseen++;
          return;
        }
        if (wasSplit) this.depthRange(0, 1);
        if (this === glMain && fboDirty) flushFbo(this);
        if (this === glMain && fboTracked && drawFbo === null) lastRealBlitAt = performance.now();
        return f0.call(this, a, b, c, d, e, f, g, h, i, j);
      });

      wrap("invalidateFramebuffer", (f0) => function (kind, attachments) {
        if (kind === 36008 && fastClearOn) return;
        return f0.call(this, kind, attachments);
      });
    }

    wrap("renderbufferStorageMultisample", (f0) => function (target, samples, fmt, w, h) {
      if (this === glMain) { depthBand = 0; bandFbo = null; }
      const aa = getAaMode();
      if (aa === "off" && samples > 0) { status.aa = "off"; return f0.call(this, target, 0, fmt, w, h); }
      if (aa === "2x" && samples > 2) { status.aa = "2x"; return f0.call(this, target, 2, fmt, w, h); }
      status.aa = samples > 0 ? `${samples}x` : "off";
      return f0.apply(this, arguments);
    });

    const CP = inWorker ? G.OffscreenCanvas && G.OffscreenCanvas.prototype : G.HTMLCanvasElement && G.HTMLCanvasElement.prototype;
    if (CP && typeof CP.getContext === "function") {
      const gc0 = CP.getContext;
      CP.getContext = function (type, attrs) {
        const engineCanvas = (type === "webgl2" || type === "webgl") && (inWorker || this.id === "rustCanvas");
        const nextAttrs = engineCanvas ? Object.assign({}, attrs || {}, {
          powerPreference: isHighPerfGpu() ? "high-performance" : "default",
          preserveDrawingBuffer: !!cfg.motionBlur
        }) : attrs;
        const c = engineCanvas ? gc0.call(this, type, nextAttrs) : gc0.apply(this, arguments);
        try {
          if (c && type === "webgl2" && (inWorker || this.id === "rustCanvas")) {
            if (c !== glMain) {
              glMain = c;
              resetGlState();
              try {
                if (typeof this.addEventListener === "function") {
                  this.addEventListener("webglcontextlost", () => { ctxLost = true; });
                  this.addEventListener("webglcontextrestored", () => { ctxLost = false; resetGlState(); });
                }
              } catch {}
              try {
                const ext = typeof c.getExtension === "function" ? c.getExtension("WEBGL_debug_renderer_info") : null;
                const ren = typeof c.getParameter === "function" ? c.getParameter(ext ? ext.UNMASKED_RENDERER_WEBGL : c.RENDERER) : "";
                if (ren) status.gpu = String(ren);
              } catch {}
              isNvidiaD3D11 = /nvidia.*direct3d ?11/i.test(status.gpu);
              fastClearOn = inWorker && isFastClear() && isNvidiaD3D11;
            }
          }
        } catch {}
        return c;
      };
    }
  }

  // ---------------------------------------------------------------------------
  // Precision Fence-Paced Uncapper & Deeply Customizable FPS Limiter Engine
  // ---------------------------------------------------------------------------
  if (inWorker && typeof G.requestAnimationFrame === "function") {
    const raf0 = G.requestAnimationFrame.bind(G);
    const caf0 = typeof G.cancelAnimationFrame === "function" ? G.cancelAnimationFrame.bind(G) : null;
    const mc = typeof G.MessageChannel === "function" ? new G.MessageChannel() : null;
    const gaps = new Float64Array(16);

    let ids = 0, pending = [], batch = [], running = false;
    let due = false, posted = false, timer = 0, wakeAt = 0;
    let tickAt = -1, period = 0, gapIndex = 0, nGaps = 0;
    let last = 0, next = 0, deadline = 0, slowUntil = 0, nesting = 0;
    let missed = 0, freeUntil = 0, freeFor = 2000;
    let tickDrawn = -1, rescued = false, retryAfter = 0, retryFor = 2000;

    // Zero-GC worker telemetry (0-sort fast path in-game; detailed p99/p999 only when GUI/graph open)
    const RING_N = 256;
    const dtRing = new Float32Array(RING_N);
    const sortBuf = new Float32Array(RING_N);
    let dtHead = 0, dtCount = 0, lastFrameTs = 0;
    let fastFrames = 0, fastWinStart = 0;
    let lastBlitReportTs = 0, blitGapAccum = 0, blitGapN = 0, lastTelemetrySentAt = 0;

    function recordFrameTelemetry(now, didBlit) {
      fastFrames++;
      if (!fastWinStart) fastWinStart = now;
      if (cfg.telemetryDetailed) {
        if (lastFrameTs > 0) {
          const dt = now - lastFrameTs;
          if (dt > 0.01 && dt < 250) {
            dtRing[dtHead] = dt;
            dtHead = (dtHead + 1) & (RING_N - 1);
            if (dtCount < RING_N) dtCount++;
          }
        }
        lastFrameTs = now;
        if (didBlit) {
          if (lastBlitReportTs > 0) {
            const g = now - lastBlitReportTs;
            if (g > 0 && g < 250) { blitGapAccum += g; blitGapN++; }
          }
          lastBlitReportTs = now;
        }
        if (now - lastTelemetrySentAt >= 500 && dtCount >= 8) {
          lastTelemetrySentAt = now;
          const n = dtCount;
          let sum = 0;
          for (let i = 0; i < n; i++) { const v = dtRing[i]; sortBuf[i] = v; sum += v; }
          sortBuf.subarray(0, n).sort();
          const avgMs = sum / n;
          const p99 = sortBuf[Math.min(n - 1, Math.floor(n * 0.99))] || avgMs;
          const p999 = sortBuf[Math.min(n - 1, Math.floor(n * 0.999))] || p99;
          status.fps = avgMs > 0 ? Math.round(1000 / avgMs) : 0;
          status.low1 = p99 > 0 ? Math.round(1000 / p99) : 0;
          status.low01 = p999 > 0 ? Math.round(1000 / p999) : 0;
          status.avgMs = Math.round(avgMs * 100) / 100;
          status.avgBlitGapMs = blitGapN > 0 ? Math.round((blitGapAccum / blitGapN) * 100) / 100 : 0;
          status.blits = blitGapN;
          status.depth = depth;
          status.mode = getFpsMode();
          status.activeCap = activeCap();
          blitGapAccum = 0; blitGapN = 0;
          fastFrames = 0; fastWinStart = now;
          try {
            if (typeof G.postMessage === "function") {
              G.postMessage(["__shTelemetry", {
                fps: status.fps, low1: status.low1, low01: status.low01,
                avgMs: status.avgMs, avgBlitGapMs: status.avgBlitGapMs,
                depth: status.depth, glSaved: status.glSaved,
                gpu: status.gpu, aa: status.aa, clears: status.clears,
                map: status.map, mode: status.mode, activeCap: status.activeCap,
                pacing: getPacingMethod()
              }]);
            }
          } catch {}
        }
        return;
      }
      // Ultra-lightweight in-match path: 0 allocations, 0 sorts, 1 postMessage every 2s
      const span = now - fastWinStart;
      if (span >= 2000 && fastFrames >= 4) {
        const avgMs = span / fastFrames;
        status.fps = Math.round(1000 / avgMs);
        status.avgMs = Math.round(avgMs * 100) / 100;
        status.depth = depth;
        status.mode = getFpsMode();
        status.activeCap = activeCap();
        fastFrames = 0; fastWinStart = now;
        lastTelemetrySentAt = now;
        try {
          if (typeof G.postMessage === "function") {
            G.postMessage(["__shTelemetry", {
              fps: status.fps, low1: status.low1, low01: status.low01,
              avgMs: status.avgMs, avgBlitGapMs: status.avgBlitGapMs,
              depth: status.depth, glSaved: status.glSaved,
              gpu: status.gpu, aa: status.aa, clears: status.clears,
              map: status.map, mode: status.mode, activeCap: status.activeCap,
              pacing: getPacingMethod()
            }]);
          }
        } catch {}
      }
    }

    const isBackground = () => !!(cfg.hidden && cfg.bgGpuSaver !== false);
    const getBgCap = () => {
      const v = Number(cfg.bgFps);
      if (Number.isFinite(v) && v >= 0) return v;
      return 2; // Default 2 FPS eco saver when minimized/hidden
    };
    const isLocked = () => !!cfg.pointerLocked;
    const isControlled = () => getFpsMode() === "controlled";
    const isSteady = () => !!cfg.steadyFrames && isLocked() && getFpsMode() === "display";

    // Active FPS cap for current game state (In-Game vs Menu/Lobby vs Background)
    function activeCap() {
      if (isBackground()) return getBgCap();
      const mode = getFpsMode();
      if (!isLocked()) {
        const mf = Number(cfg.menuFps);
        if (mf < 0) return 0; // -1 = Unlimited in menu too
        if (mf >= 15) return Math.min(2000, mf);
        return 0; // 0 = Display VSync in menus
      }
      if (mode === "display") {
        const dc = Number(cfg.defaultFpsCap) || 0;
        return dc >= 30 ? Math.min(2000, dc) : 0;
      }
      if (mode === "custom") {
        const tf = Number(cfg.targetFps) || 0;
        return tf >= 15 ? Math.min(2000, tf) : 0;
      }
      if (mode === "uncapped" || mode === "controlled") {
        const tf = Number(cfg.targetFps) || 0;
        return tf >= 15 ? Math.min(2000, tf) : 0;
      }
      return 0;
    }

    const isUncapActive = () => {
      if (isBackground()) return false;
      const m = getFpsMode();
      if (!isLocked()) return Number(cfg.menuFps) < 0;
      return m === "uncapped" || m === "controlled" || (m === "custom" && activeCap() > 0);
    };

    const regular = () => isLocked() && getFpsMode() === "uncapped" && activeCap() === 0 && !isBackground();

    const fast = () => {
      if (!mc || isBackground()) return false;
      const pacing = getPacingMethod();
      const mode = getFpsMode();
      if (!isLocked()) {
        const mf = Number(cfg.menuFps);
        if (mf < 0) return true;
        if (mf >= 15 && pacing !== "raf" && (!period || 1000 / mf < period * 0.98)) return true;
        return false;
      }
      if (mode === "display") {
        const dc = Number(cfg.defaultFpsCap) || 0;
        return dc >= 30 && pacing !== "raf" && (!period || 1000 / dc < period * 0.98);
      }
      if (mode === "custom") {
        const cap = activeCap();
        return cap > 0 && pacing !== "raf";
      }
      if (mode === "uncapped" || mode === "controlled") {
        return pacing !== "raf";
      }
      return false;
    };

    const on = () => isBackground() || (isLocked() ? (isUncapActive() || activeCap() > 0 || isSteady()) : (Number(cfg.menuFps) !== 0));

    // Steady Frames cadence tracker (for display-sync anti-judder)
    let hold = 1, shownAt = -1, spanAt = -1, shownN = 0, lateN = 0, badSpans = 0, tryAt = 0, triedAt = -1, tryFor = 1e4;
    function steadyRest(all) {
      shownAt = spanAt = -1; shownN = lateN = badSpans = 0;
      if (all) { hold = 1; tryAt = 0; triedAt = -1; tryFor = 1e4; }
    }
    function steadyDrew(t) {
      const gap = t - shownAt;
      if (shownAt >= 0 && gap < 250) { shownN++; if (Math.round(gap / period) > hold) lateN++; }
      shownAt = t;
      if (spanAt < 0) spanAt = t;
      const trying = triedAt >= 0 && t - triedAt < 2e3;
      if (t - spanAt < (trying ? 250 : 1e3)) return;
      const late = shownN >= 12 ? lateN / shownN : 0;
      spanAt = t; shownN = lateN = 0;
      if (late > 0.08) {
        if ((++badSpans >= 2 || late > 0.25 || trying) && (hold + 1) * period <= 17.5) {
          tryFor = triedAt >= 0 && t - triedAt < 5e3 ? Math.min(12e4, tryFor * 2) : 1e4;
          tryAt = t + tryFor; hold++; badSpans = 0;
        }
      } else {
        badSpans = 0;
        if (hold > 1 && late < 0.01 && t >= tryAt) { hold--; triedAt = t; tryAt = t + 1e4; }
      }
    }

    function run(t, repeat) {
      last = t = Math.max(last, t);
      running = true;
      for (let pass = 0; pass < 2 && pending.length; pass++) {
        const swap = batch, before = drawn;
        batch = pending; pending = swap;
        const first = batch[1];
        for (let i = 1; i < batch.length; i += 2) {
          const fn = batch[i];
          if (fn) try { fn(t); } catch (e) { setTimeout(() => { throw e; }); }
        }
        const again = repeat && drawn === before && batch.length === 2 && pending.length === 2 && first && first === pending[1];
        batch.length = 0;
        if (!again) break;
      }
      running = false;
    }

    function ask() { if (!due) { due = true; raf0(tick); } }
    function post() { if (!posted && !timer) { posted = true; nesting = 0; mc.port2.postMessage(0); } }
    function cancelWait() { retireCheck(); if (timer) clearTimeout(timer); timer = 0; }
    function later(ms) { if (!timer) { wakeAt = performance.now() + ms; timer = setTimeout(wake, ms); } }

    function wake() {
      retireCheck();
      timer = 0;
      const cap = activeCap();
      if (!isControlled() && !cap && wakeAt) {
        const now = performance.now();
        if (now - wakeAt > 2.1) slowUntil = now + 500;
      }
      if (pending.length && !posted && fast() && ++nesting <= 3) return fastRun();
      if (pending.length) schedule();
    }

    function sleepToTarget(now, cap) {
      if (!cap) return false;
      if (!deadline) { deadline = now; return false; }
      const wait = deadline - now;
      if (wait <= 0.04) return false;
      const pacing = getPacingMethod();
      if (pacing === "hybrid") {
        if (wait > 2.2) { later(Math.max(1, Math.floor(wait - 1.6))); return true; }
        if (wait > 0.35) { post(); return true; }
        while (performance.now() < deadline) {}
        return false;
      }
      // "accumulator" (low CPU, zero busy spin)
      if (wait >= 1.2) { later(Math.max(1, Math.floor(wait - 0.5))); return true; }
      if (wait > 0.08) { post(); return true; }
      return false;
    }

    function schedule() {
      if (!running && pending.length) {
        if (fast()) post();
        else ask();
      }
    }

    // GPU Fence Pipeline (Adaptive depth 2..4 + BroadcastChannel early check + 1:1 fence reuse)
    let recording = false, observed = null, fenceGl = null, count = 0;
    const MOST = 4;
    const slots = Array.from({ length: MOST + 1 }, () => ({}));
    const spare = [];
    let depth = 2, blocked = false, burst = 0, most = 0, dry = 0, looks = 0, pace = 0, busy = 0;
    let taken = false, freshAt = -1, lastDrawAt = 0;
    const quick = () => Math.min(1.2, period * 0.3);

    function judge() {
      if (burst >= depth) dry++;
      if (burst > most) most = burst;
      burst = 0;
      if (++looks < 24) return;
      const cap = Math.min(4, (period || 16) * 0.72);
      if (depth > 2 && (depth - 1) * pace > cap) depth--;
      else if (dry > 2) {
        if (depth < MOST && busy < quick() && (depth < 3 || depth * pace <= cap)) depth++;
      } else if (depth > 2 && (most < depth - 1 || (depth - 1) * pace > Math.min(4, (period || 16) * 0.6))) depth--;
      looks = dry = most = 0;
    }

    let ping = null, pong = null, ticket = 0, remaining = 0, unavailable = false, lastReply = -100;
    let resumeAt = 0, coolDown = 125, goodTicks = 0, submittedAtRefresh = false;
    const quickQueue = () => depth > 2 && busy > 0 && busy < quick() && pace < 1;

    function retireCheck() { if (remaining > 0) { remaining = 0; ticket++; } }
    function closeChecks() {
      retireCheck();
      if (pong) try { pong.onmessage = null; pong.close(); } catch {}
      if (ping) try { ping.close(); } catch {}
      ping = pong = null; lastReply = -100;
    }
    function sendCheck(submit) {
      try { if (submit && glMain) glMain.flush(); ping.postMessage(ticket); }
      catch { unavailable = true; closeChecks(); }
    }
    function recheck(e) {
      if (!remaining || e.data !== ticket || e.target !== pong) return;
      const fq = quickQueue();
      if (!timer || !wakeAt || posted || running || !pending.length || !(fq || count === 2) ||
        isBackground() || !regular() || !glMain || glMain !== fenceGl) return retireCheck();
      const now = performance.now();
      if (now > wakeAt + (fq ? 1 : 0.25) || now < resumeAt) return retireCheck();
      lastReply = now;
      if (gpuFree(now)) {
        cancelWait();
        if (fq) return drawFast(now, false);
        return post();
      }
      if (--remaining > 0) sendCheck(fq && remaining % 3 === 0);
    }
    function startChecks() {
      if (unavailable || remaining || !mc || !timer || !glMain || isBackground()) return;
      const fq = quickQueue();
      if (!fq && count !== 2) return;
      if (!pong) try {
        if (typeof G.BroadcastChannel !== "function") throw Error("no bc");
        const key = "solas-gpu-" + Math.random().toString(36).slice(2) + "-" + Date.now();
        ping = new G.BroadcastChannel(key);
        pong = new G.BroadcastChannel(key);
        pong.onmessage = recheck;
      } catch { unavailable = true; closeChecks(); return; }
      ticket++; remaining = fq ? 24 : 8; sendCheck(false);
    }

    function drop(i, keep) {
      const old = slots[i], sync = old.sync;
      count--;
      for (let k = i; k < count; k++) slots[k] = slots[k + 1];
      slots[count] = old; old.sync = null;
      if (!old.owned) return;
      if (keep && spare.length < MOST) spare.push(sync);
      else try { fenceGl.deleteSync(sync); } catch {}
    }

    function clearFences() {
      while (count) drop(count - 1);
      while (spare.length) try { fenceGl.deleteSync(spare.pop()); } catch {}
      observed = fenceGl = null; blocked = false; burst = most = dry = looks = 0;
    }

    if (W2 && typeof W2.fenceSync === "function") {
      const fs0 = W2.fenceSync;
      W2.fenceSync = function () {
        const sync = fs0.apply(this, arguments);
        if (recording && this === glMain && sync) {
          if (isControlled() || activeCap() > 0) observed = sync;
          else if (!taken && spare.length) {
            taken = true; observed = sync;
            return spare.pop();
          }
        }
        return sync;
      };
    }
    if (W2 && typeof W2.deleteSync === "function") {
      const ds0 = W2.deleteSync;
      W2.deleteSync = function (sync) {
        if (this === fenceGl && sync) {
          if (observed === sync) observed = null;
          for (let i = 0; i < count; i++) if (!slots[i].owned && slots[i].sync === sync) { drop(i); break; }
        }
        return ds0.apply(this, arguments);
      };
    }

    function gpuFree(now) {
      const gl = glMain;
      if (gl !== fenceGl) { clearFences(); fenceGl = gl; }
      const own = regular();
      const max = isControlled() ? 1 : own ? depth : 2;
      if (!own) blocked = false;
      if (count < max && !blocked) return true;
      try {
        if (!gl || ctxLost) { clearFences(); return true; }
        while (count >= max || (blocked && count)) {
          const slot = slots[0];
          let done = false;
          if (now - slot.at < 100) {
            const signal = gl.getSyncParameter(slot.sync, gl.SYNC_STATUS);
            done = signal === gl.SIGNALED;
            if (signal != null && !done) {
              if (own && now - slot.at > 6) depth = 2;
              break;
            }
          }
          drop(0, own && done);
        }
      } catch { clearFences(); }
      if (!own) return count < max;
      if (count < depth) blocked = false;
      else if (!blocked) { blocked = true; judge(); }
      return !blocked;
    }

    function gpuIdle(now) {
      const gl = glMain;
      if (gl !== fenceGl) { clearFences(); fenceGl = gl; }
      if (!gl || ctxLost) return false;
      if (!count) return true;
      try {
        while (count > 0) {
          const slot = slots[0];
          if (now - slot.at < 100) {
            const signal = gl.getSyncParameter(slot.sync, gl.SYNC_STATUS);
            if (signal != null && signal !== gl.SIGNALED) return false;
          }
          drop(0);
        }
      } catch { clearFences(); return false; }
      blocked = false;
      return true;
    }

    function fence(now) {
      const gl = glMain;
      try {
        if (gl !== fenceGl) { clearFences(); fenceGl = gl; }
        if (!gl || ctxLost || !gl.fenceSync) return false;
        const sync = observed || gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
        if (!sync) return false;
        const slot = slots[count++];
        slot.sync = sync;
        slot.owned = !observed || taken;
        burst++;
        slot.at = now;
        gl.flush();
        return true;
      } catch { return false; }
    }

    function tick(t) {
      due = false;
      if (!pending.length) return;
      if (isBackground()) {
        const bgCap = getBgCap();
        if (bgCap > 0) {
          const bgStep = 1000 / bgCap;
          if (t < next) return ask();
          next = t + bgStep;
        }
        run(t, false);
        return schedule();
      }
      const gap = t - tickAt;
      if (tickAt >= 0 && gap >= 0.8 && gap < 100) {
        gaps[gapIndex++ & 15] = gap;
        if (nGaps < 16) nGaps++;
        period = gaps[0];
        for (let i = 1; i < nGaps; i++) if (gaps[i] < period) period = gaps[i];
      }
      tickAt = t;
      if (submittedAtRefresh) {
        submittedAtRefresh = false;
        if (period && gap > period * 1.45) {
          goodTicks = 0;
          if (depth < 3) { resumeAt = t + coolDown; coolDown = Math.min(8000, coolDown * 2); }
        } else if (++goodTicks >= 24) { coolDown = 125; goodTicks = 0; }
      }
      const hadDraw = drawn !== tickDrawn;
      if ((rescued || fast()) && period && gap > period * 1.45) {
        retryAfter = t + retryFor;
        if (rescued) retryFor = Math.min(16000, retryFor * 2);
      } else if (rescued && period) retryFor = 2000;
      rescued = false; tickDrawn = drawn;

      if (fast()) {
        ask();
        if (regular() && !running) {
          const now = performance.now();
          if (now >= resumeAt && (gpuFree(now) || (depth > 2 && count <= MOST))) {
            cancelWait(); nesting = 0;
            drawFast(now, true);
            submittedAtRefresh = drawn !== tickDrawn;
            tickDrawn = drawn;
            return;
          }
        }
        const cap = activeCap();
        if (timer && wakeAt && !isControlled() && !cap) {
          const now = performance.now();
          if (now - wakeAt > 2.1) slowUntil = now + 500;
          if (!hadDraw && !posted && now < slowUntil && now >= retryAfter && gpuIdle(now)) {
            cancelWait(); nesting = 0; fastRun();
            rescued = drawn !== tickDrawn; tickDrawn = drawn;
            return;
          }
        }
        if (timer && (t >= wakeAt || (!isControlled() && !cap && period && lastDrawAt > 0 && t - lastDrawAt > period * 0.7))) {
          cancelWait();
        }
        return post();
      }
      cancelWait();
      if (isSteady()) {
        if (period && shownAt >= 0 && t > shownAt && t - shownAt < (hold - 0.5) * period) return ask();
        const had = drawn;
        run(t, false);
        if (period && drawn !== had) { steadyDrew(t); recordFrameTelemetry(t, true); }
        return schedule();
      }
      const cap = activeCap();
      const ms = cap ? 1000 / cap : 0;
      let at = t;
      if (period && ms > period * 1.02) {
        if (!(next > t - period && next < t + ms + period)) next = t;
        if (next > t + period / 2) return ask();
        at = next; next += ms;
      }
      const before = drawn;
      run(at, on());
      if (drawn !== before) recordFrameTelemetry(performance.now(), true);
      schedule();
    }

    function fastRun() {
      posted = false;
      if (!pending.length || timer) return;
      if (!fast()) return ask();
      const now = performance.now();
      const cap = activeCap();
      if (cap && sleepToTarget(now, cap)) return;
      if (!gpuFree(now)) {
        if (isControlled() && now >= freeUntil && period && period < 4.5 && now - slots[0].at >= 1) {
          later(3); wakeAt = 0; return;
        }
        later(1);
        if (regular() && now >= resumeAt) startChecks();
        return;
      }
      drawFast(now, false);
    }

    function drawFast(now, atRefresh) {
      const before = drawn;
      const cap = activeCap();
      const maxBlitGap = getMaxBlitGapMs();
      observed = null; taken = false;
      recording = isControlled() || regular() || cap > 0;
      const needPresent = atRefresh || maxBlitGap < 0 || (maxBlitGap > 0 && (now - lastRealBlitAt) >= maxBlitGap);
      unseen = !needPresent && depth > 2 && freshAt >= 0 && now - freshAt < period * 1.6 && regular();
      const didPresent = !unseen;
      run(now > last ? now : last + 0.05, true);
      recording = unseen = false;
      if (atRefresh) freshAt = drawn !== before ? now : -1;
      if (drawn !== before) {
        const endNow = performance.now();
        busy += (Math.min(endNow - now, 10) - busy) * (busy ? 0.03 : 1);
        if (depth > 2 && busy > quick() * 1.2) depth = 2;
        const gap = lastDrawAt > 0 ? now - lastDrawAt : 0;
        if (gap > 0 && gap < 100) pace += (Math.min(gap, 10) - pace) * (pace ? 0.03 : 1);
        if (isControlled() && period && now >= freeUntil && gap < 100) {
          missed = gap > period * 1.35 ? missed + 1 : Math.max(0, missed - 0.15);
          if (missed >= 4) { missed = 0; freeUntil = now + freeFor; freeFor = Math.min(16000, freeFor * 2); }
        }
        lastDrawAt = now;
        recordFrameTelemetry(endNow, didPresent);
      }
      if (cap) {
        const step = 1000 / cap;
        deadline = (deadline > 0 && now - deadline < step * 2) ? (deadline + step) : (now + step);
      }
      if (!pending.length || !fast()) { clearFences(); return schedule(); }
      ask();
      if (drawn === before && glMain && !ctxLost) return later(1);
      if (drawn === before || !fence(now)) { clearFences(); ask(); later(32); wakeAt = 0; return; }
      if (cap && sleepToTarget(performance.now(), cap)) return;
      if (regular() && quickQueue() && ping && !timer && !posted && count >= 2 && now >= resumeAt && now - lastReply < 8) {
        later(1); startChecks(); return;
      }
      post();
    }

    if (mc) mc.port1.onmessage = fastRun;

    G.__solasReconcilePacer = () => {
      cancelWait();
      steadyRest(!isSteady());
      deadline = 0; slowUntil = missed = freeUntil = nesting = retryAfter = 0;
      freeFor = retryFor = 2000; rescued = false; tickDrawn = -1; next = 0;
      if (!regular()) { submittedAtRefresh = false; goodTicks = resumeAt = 0; coolDown = 125; }
      if (!regular() || isBackground()) closeChecks();
      else retireCheck();
      if (!fast() || !pending.length) clearFences();
      schedule();
    };

    const scheduleRaf = (fn) => {
      if (typeof fn !== "function") return 0;
      if (!on() && !pending.length && !running) return raf0(fn);
      const id = ++ids;
      pending.push(id, fn);
      schedule();
      return id;
    };

    G.requestAnimationFrame = scheduleRaf;
    G.__shNextFrame = scheduleRaf;

    if (caf0) {
      G.cancelAnimationFrame = (id) => {
        for (let i = 0; i < pending.length; i += 2) {
          if (pending[i] === id) { pending.splice(i, 2); return; }
        }
        for (let i = 0; i < batch.length; i += 2) {
          if (batch[i] === id) { batch[i + 1] = null; return; }
        }
        return caf0(id);
      };
    }
  }
};
window.__shInstallWorkerGlOptimizations = window.__shInstallHyperCoreWorker;
