import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "..");
const mode = process.argv[2];

if (!mode) {
  console.error("Usage: node scripts/bump-version.mjs <patch|minor|major|X.Y.Z>");
  process.exit(1);
}

const cargoPath = path.join(ROOT, "Cargo.toml");
const cargoText = fs.readFileSync(cargoPath, "utf8");
const verMatch = cargoText.match(/^version\s*=\s*"(\d+)\.(\d+)\.(\d+)"/m);
if (!verMatch) {
  console.error("Could not find version in Cargo.toml");
  process.exit(1);
}

const oldVer = `${verMatch[1]}.${verMatch[2]}.${verMatch[3]}`;
let maj = Number(verMatch[1]);
let min = Number(verMatch[2]);
let pat = Number(verMatch[3]);

let nextVer;
if (mode === "patch") {
  nextVer = `${maj}.${min}.${pat + 1}`;
} else if (mode === "minor") {
  nextVer = `${maj}.${min + 1}.0`;
} else if (mode === "major") {
  nextVer = `${maj + 1}.0.0`;
} else if (/^\d+\.\d+\.\d+$/.test(mode)) {
  nextVer = mode;
} else {
  console.error(`Invalid argument "${mode}". Use patch, minor, major, or X.Y.Z.`);
  process.exit(1);
}

const nextMaj = Number(nextVer.split(".")[0]);
const tier = nextMaj < 2 ? "Beta Pre-Release" : "Full Release";

function updateFile(relPath, updater) {
  const full = path.join(ROOT, relPath);
  if (!fs.existsSync(full)) {
    console.warn(`[bump-version] Skipped missing file: ${relPath}`);
    return;
  }
  const before = fs.readFileSync(full, "utf8");
  const after = updater(before);
  if (before === after) {
    console.log(`[bump-version] Unchanged: ${relPath}`);
    return;
  }
  fs.writeFileSync(full, after, "utf8");
  console.log(`[bump-version] Updated:   ${relPath}`);
}

updateFile("Cargo.toml", (s) =>
  s.replace(/^(version\s*=\s*")\d+\.\d+\.\d+(")/m, `$1${nextVer}$2`)
);

updateFile("src-js/00-header.user.js", (s) =>
  s.replace(/^(\/\/\s*@version\s+)\d+\.\d+\.\d+/m, `$1${nextVer}`)
);

updateFile("src-js/01-engine-patches.js", (s) =>
  s.replace(/(const\s+SH_CORE_VER\s*=\s*")\d+\.\d+\.\d+(")/, `$1${nextVer}$2`)
);

updateFile("macos/Solas Client.app/Contents/Info.plist", (s) =>
  s
    .replace(
      /(<key>CFBundleShortVersionString<\/key>\s*<string>)\d+\.\d+\.\d+(<\/string>)/,
      `$1${nextVer}$2`
    )
    .replace(
      /(<key>CFBundleVersion<\/key>\s*<string>)\d+\.\d+\.\d+(<\/string>)/,
      `$1${nextVer}$2`
    )
    .replace(/\r\n/g, "\n")
);

if (oldVer !== nextVer) {
  updateFile("README.md", (s) =>
    s
      .replaceAll(`v${oldVer}`, `v${nextVer}`)
      .replaceAll(`Solas-Client-v${oldVer}-`, `Solas-Client-v${nextVer}-`)
  );
}

console.log(`[bump-version] ${oldVer} -> ${nextVer} (${tier})`);
