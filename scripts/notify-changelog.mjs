import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "..");

function parseArgs(argv) {
  const out = {};
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === "--dry-run") {
      out.dryRun = true;
    } else if (a.startsWith("--") && i + 1 < argv.length) {
      out[a.slice(2)] = argv[++i];
    }
  }
  return out;
}

function resolveWebhookUrl() {
  const envUrl = (process.env.SOLAS_CHANGELOG_WEBHOOK || "").trim();
  if (envUrl) return envUrl;

  const candidates = [
    path.join(ROOT, ".solas-changelog-webhook.local"),
    path.join(os.homedir(), ".gemini", "antigravity", "scratch", "solas-changelog-webhook.txt"),
  ];
  for (const p of candidates) {
    if (fs.existsSync(p)) {
      const val = fs.readFileSync(p, "utf8").trim();
      if (val) return val;
    }
  }
  return "";
}

function readCargoVersion() {
  const cargoPath = path.join(ROOT, "Cargo.toml");
  const m = fs.readFileSync(cargoPath, "utf8").match(/^version\s*=\s*"(\d+\.\d+\.\d+)"/m);
  if (!m) throw new Error("Could not read version from Cargo.toml");
  return m[1];
}

const args = parseArgs(process.argv.slice(2));
const ver = (args.version || readCargoVersion()).replace(/^v/i, "");
const major = Number(ver.split(".")[0] || 1);
const isFull = major >= 2;
const tier = isFull ? "Full Release" : "Beta Pre-Release";
const color = isFull ? 0x10b981 : 0xf59e0b;

const rawTitle = (args.title || "").trim();
const embedTitle = rawTitle
  ? `Solas Client v${ver} (${tier}) — ${rawTitle}`
  : `Solas Client v${ver} — ${tier}`;

let notes = "";
if (args["notes-file"]) {
  notes = fs.readFileSync(path.resolve(args["notes-file"]), "utf8").trim();
} else if (args.notes) {
  notes = args.notes.replace(/\\n/g, "\n").trim();
} else {
  notes = "- General updates and stability improvements.";
}
if (notes.length > 3500) {
  notes = notes.slice(0, 3490) + "\n...";
}

const repoBase = "https://github.com/RibosOn/Solas-Shellshockers-Client";
const releaseUrl = (args["release-url"] || `${repoBase}/releases/tag/v${ver}`).trim();

const payload = {
  username: "Solas Client Updates",
  allowed_mentions: { parse: [] },
  embeds: [
    {
      title: embedTitle,
      url: releaseUrl,
      description: notes,
      color,
      fields: [
        {
          name: "Version & Channel",
          value: `\`v${ver}\` • ${tier}\n*Scheme: v1.2.x minor • v1.x.x major beta • v2.x.x+ full release*`,
          inline: false,
        },
        {
          name: "Instant Downloads",
          value:
            `• **Clean Edition (Recommended)**: [Folder](${repoBase}/tree/main/downloads/Solas-Client-Clean-No-Account-Switcher) | [Direct ZIP](${repoBase}/raw/main/downloads/Solas-Client-v${ver}-Clean-No-Account-Switcher.zip)\n` +
            `• **Normal Edition**: [Folder](${repoBase}/tree/main/downloads/Solas-Client-Normal-Version) | [Direct ZIP](${repoBase}/raw/main/downloads/Solas-Client-v${ver}-Normal-Version.zip)\n` +
            `• **GitHub Release**: [v${ver} Release Page](${releaseUrl})`,
          inline: false,
        },
      ],
      footer: {
        text: "Solas Shellshockers Client • Author: Lanrad (@drag_los)",
      },
      timestamp: new Date().toISOString(),
    },
  ],
};

if (args.dryRun) {
  console.log(JSON.stringify(payload, null, 2));
  process.exit(0);
}

const webhookUrl = resolveWebhookUrl();
if (!webhookUrl || !/^https:\/\/discord\.com\/api\/webhooks\//.test(webhookUrl)) {
  console.error(
    "[notify-changelog] Missing or invalid Discord webhook URL. Set SOLAS_CHANGELOG_WEBHOOK or .solas-changelog-webhook.local."
  );
  process.exit(1);
}

const res = await fetch(webhookUrl, {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify(payload),
});

if (!res.ok) {
  const errText = await res.text().catch(() => "");
  console.error(`[notify-changelog] Discord webhook failed: HTTP ${res.status} ${errText.slice(0, 200)}`);
  process.exit(1);
}

console.log(`[notify-changelog] Sent v${ver} (${tier}) changelog to Discord (HTTP ${res.status}).`);
