import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "..");
const SRC_JS = path.join(ROOT, "src-js");

function bundleCore() {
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

const { outFile, modules } = bundleCore();
console.log(`[bundle-core] Bundled ${modules.length} modules -> ${path.basename(outFile)} (${fs.statSync(outFile).size} bytes)`);
