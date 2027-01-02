import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "..");
const SRC_JS = path.join(ROOT, "src-js");
const DEV_JS = path.join(SRC_JS, "dev");

const IS_DEV = process.argv.includes("--dev") || process.env.SOLAS_DEV === "1";

function bundleCore(isDev) {
  let header = fs.readFileSync(path.join(SRC_JS, "00-header.user.js"), "utf8").trimEnd();
  if (isDev) {
    header = header.replace(
      "// @name         Solas Client — Core Mod Runtime",
      "// @name         Solas Client Dev — Core Mod Runtime"
    );
  }
  const iconPath = path.join(ROOT, "assets", "solas-64-datauri.txt");
  const sunDataUri = fs.existsSync(iconPath) ? fs.readFileSync(iconPath, "utf8").trim() : "";
  if (sunDataUri && !/\/\/\s*@icon\b/.test(header)) {
    header = header.replace("// @grant", `// @icon         ${sunDataUri}\n// @grant`);
  }

  const moduleEntries = fs
    .readdirSync(SRC_JS)
    .filter((f) => /^\d{2}[a-z]?-.*\.js$/.test(f) && f !== "00-header.user.js")
    .map((f) => ({ name: f, fullPath: path.join(SRC_JS, f), label: f }));

  if (isDev && fs.existsSync(DEV_JS)) {
    for (const f of fs.readdirSync(DEV_JS)) {
      if (/^\d{2}[a-z]?-.*\.js$/.test(f)) {
        moduleEntries.push({ name: f, fullPath: path.join(DEV_JS, f), label: `dev/${f}` });
      }
    }
  }

  moduleEntries.sort((a, b) => a.name.localeCompare(b.name));

  const parts = [
    header,
    "(function () {",
    '"use strict";',
    "if (typeof window !== \"undefined\" && window.top && window.self && window.self !== window.top) return;",
    `const __SOLAS_DEV_BUILD__ = ${isDev ? "true" : "false"};`,
    `const __SOLAS_SUN_ICON__ = ${JSON.stringify(sunDataUri)};`,
    ""
  ];

  for (const mod of moduleEntries) {
    parts.push(`// ===== ${mod.label} =====`);
    parts.push(fs.readFileSync(mod.fullPath, "utf8").trimEnd());
    parts.push("");
  }

  parts.push("})();");

  const outFile = path.join(ROOT, isDev ? "solascore.dev.user.js" : "solascore.user.js");
  fs.writeFileSync(outFile, parts.join("\n"), "utf8");
  return { outFile, modules: moduleEntries.map((m) => m.label) };
}

const { outFile, modules } = bundleCore(IS_DEV);
console.log(`[bundle-core] Bundled ${modules.length} modules${IS_DEV ? " (DEV)" : ""} -> ${path.basename(outFile)} (${fs.statSync(outFile).size} bytes)`);
