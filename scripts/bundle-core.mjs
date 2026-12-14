import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "..");
const SRC_JS = path.join(ROOT, "src-js");
const TEMPLATE_FILE = path.join(SRC_JS, "photobooth", "template.html");
const SOURCE_CANDIDATES = [
  TEMPLATE_FILE,
  path.join(os.homedir(), ".gemini", "antigravity", "scratch", "shell-helper-client", "assets", "shell-helper-photobooth.html")
];

function buildPhotobooth() {
  const srcPath = SOURCE_CANDIDATES.find((p) => fs.existsSync(p));
  if (!srcPath) {
    throw new Error("Missing source photobooth HTML file");
  }
  let html = fs.readFileSync(srcPath, "utf8");
  const appModuleJs = fs.readFileSync(path.join(SRC_JS, "photobooth", "app-module.js"), "utf8").trimEnd();

  // 1. Header comment
  html = html.replace(
    /\/\*[\s\S]*?(?:thank you for using yolkbot!|Rebranded for (?:Shell Helper|Solas) Client)\s*\*\//i,
    `/*\n        Solas 3D Photobooth Studio\n        Rebranded for Solas Client\n    */`
  );

  // 2. Dynamic asset CDN URL
  if (html.includes(`window.LOFT_URL = "https://x.yolkbot.xyz"`)) {
    html = html.replace(
      `window.LOFT_URL = "https://x.yolkbot.xyz"`,
      `window.LOFT_URL = (function(){ try { return localStorage.getItem("sh-asset-cdn") || "https://x.yolkbot.xyz"; } catch(e) { return "https://x.yolkbot.xyz"; } })()`
    );
  }

  // 3. Title & header brand
  html = html.replace(/<title>(?:yolkbot photobooth|Shell Helper Photobooth|Solas Photobooth)<\/title>/i, "<title>Solas Photobooth</title>");

  html = html.replace(
    /<a class="brand" href="https:\/\/yolkbot\.xyz"[^>]*>([\s\S]*?)alt="yolkbot logo" \/>\s*<span class="word">photobooth<\/span>\s*<\/a>/,
    `<div class="brand" style="display:flex;align-items:center;gap:10px;">$1alt="Solas logo" />\n                <span class="word">Solas Photobooth</span>\n            </div>\n            <button type="button" id="sh-pb-close" onclick="window.parent && window.parent.postMessage({type:'sh-photobooth:close'},'*')" style="margin-left:auto;padding:6px 12px;border-radius:6px;border:1px solid rgba(255,255,255,0.16);background:#141418;color:#ededf0;font-weight:600;font-size:12px;cursor:pointer;">Back to Game</button>`
  );
  html = html.replace(/alt="Shell Helper logo"/g, 'alt="Solas logo"');
  html = html.replace(/<span class="word">Shell Helper Photobooth<\/span>/g, '<span class="word">Solas Photobooth</span>');
  html = html.replace(/<button type="button" id="sh-pb-close"[^>]*>.*?<\/button>/, `<button type="button" id="sh-pb-close" onclick="window.parent && window.parent.postMessage({type:'sh-photobooth:close'},'*')" style="margin-left:auto;padding:6px 12px;border-radius:6px;border:1px solid rgba(255,255,255,0.16);background:#141418;color:#ededf0;font-weight:600;font-size:12px;cursor:pointer;">Back to Game</button>`);

  // 4. LocalStorage & PNG filenames
  html = html.replaceAll("localStorage.getItem(`photobooth-${key}`)", "localStorage.getItem(`solas-photobooth-${key}`)");
  html = html.replaceAll("localStorage.setItem(`photobooth-${key}`", "localStorage.setItem(`solas-photobooth-${key}`");
  html = html.replaceAll("localStorage.getItem(`shell-helper-photobooth-${key}`)", "localStorage.getItem(`solas-photobooth-${key}`)");
  html = html.replaceAll("localStorage.setItem(`shell-helper-photobooth-${key}`", "localStorage.setItem(`solas-photobooth-${key}`");
  html = html.replace(/solas-(?:solas-)+photobooth-/g, "solas-photobooth-");

  // 5. Replace any legacy inline blobify/<script type="text/plain"> payloads with clean W3C importmap BEFORE writing files
  const cdnImportMap = `        <script>
            window.__SOLAS_CDN_DRACO__ = "https://www.gstatic.com/draco/versioned/decoders/1.5.7/";
        </script>
        <script type="importmap">
            {
                "imports": {
                    "three": "https://cdn.jsdelivr.net/npm/three@0.169.0/build/three.module.js",
                    "three/addons/": "https://cdn.jsdelivr.net/npm/three@0.169.0/examples/jsm/",
                    "preact": "https://cdn.jsdelivr.net/npm/preact@10.24.3/+esm",
                    "preact/hooks": "https://cdn.jsdelivr.net/npm/preact@10.24.3/hooks/+esm",
                    "htm": "https://cdn.jsdelivr.net/npm/htm@3.1.1/+esm"
                }
            }
        </script>`;
  html = html
    .replace(/<script type="text\/plain" id="lib-[^"]+">[\s\S]*?<\/script>\s*/g, "")
    .replace(/<script>\s*\(function \(\) \{\s*function blobify[\s\S]*?<\/script>/, () => cdnImportMap);

  if (!/<script type="module">[\s\S]*?<\/script>/.test(html)) {
    throw new Error("Photobooth <script type=\"module\"> block missing");
  }

  // Persist clean self-contained HTML+CSS template in src-js/photobooth/template.html
  if (!fs.existsSync(TEMPLATE_FILE)) {
    const tmpl = html.replace(
      /<script type="module">[\s\S]*?<\/script>/,
      () => `<script type="module">\n/* __SOLAS_APP_MODULE__ */\n        </script>`
    );
    fs.writeFileSync(TEMPLATE_FILE, tmpl, "utf8");
  }

  // 6. Inject Lazy On-Demand 3D & Compressed Thumbnail Photobooth app module
  html = html.replace(
    /<script type="module">[\s\S]*?<\/script>/,
    () => `<script type="module">\n${appModuleJs}\n        </script>`
  );

  const stripped = html.replaceAll("https://x.yolkbot.xyz", "");
  if (/yolkbot/i.test(stripped)) {
    const match = stripped.match(/.{0,60}yolkbot.{0,60}/i);
    throw new Error(`Unexpected remaining "yolkbot" string in rebranded photobooth: ${match && match[0]}`);
  }
  if (html.includes("function blobify")) {
    throw new Error("Legacy blobify block remained in solas_photobooth.html");
  }

  const outPath = path.join(ROOT, "solas_photobooth.html");
  fs.writeFileSync(outPath, html, "utf8");

  return { fullHtml: html, liteHtml: html };
}

function bundleCore(photoboothLiteHtml) {
  let header = fs.readFileSync(path.join(SRC_JS, "00-header.user.js"), "utf8").trimEnd();
  const iconPath = path.join(ROOT, "assets", "solas-64-datauri.txt");
  const sunDataUri = fs.existsSync(iconPath) ? fs.readFileSync(iconPath, "utf8").trim() : "";
  if (sunDataUri && !/\/\/\s*@icon\b/.test(header)) {
    header = header.replace("// @grant", `// @icon         ${sunDataUri}\n// @grant`);
  }

  const modules = fs
    .readdirSync(SRC_JS)
    .filter((f) => /^\d{2}[a-z]?-.*\.js$/.test(f) && f !== "00-header.user.js")
    .sort();

  const parts = [
    header,
    "(function () {",
    '"use strict";',
    "if (typeof window !== \"undefined\" && window.top && window.self && window.self !== window.top) return;",
    `const __SOLAS_SUN_ICON__ = ${JSON.stringify(sunDataUri)};`,
    `const __SH_PHOTOBOOTH_HTML__ = ${JSON.stringify(photoboothLiteHtml)};`,
    ""
  ];

  for (const file of modules) {
    parts.push(`// ===== ${file} =====`);
    parts.push(fs.readFileSync(path.join(SRC_JS, file), "utf8").trimEnd());
    parts.push("");
  }

  parts.push("})();");

  const outFile = path.join(ROOT, "solascore.user.js");
  fs.writeFileSync(outFile, parts.join("\n"), "utf8");
  return { outFile, modules };
}

const { fullHtml, liteHtml } = buildPhotobooth();
const { outFile, modules } = bundleCore(liteHtml);
console.log(`[bundle-core] Photobooth (offline) -> solas_photobooth.html (${fullHtml.length} chars)`);
console.log(`[bundle-core] Photobooth (embedded lite) -> ${liteHtml.length} chars`);
console.log(`[bundle-core] Bundled ${modules.length} modules -> ${path.basename(outFile)} (${fs.statSync(outFile).size} bytes)`);
