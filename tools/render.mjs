#!/usr/bin/env node
// Renders the comparison table + per-portal sections from data/portals.json.
// README.md embeds the output between markers; tests assert it stays in sync.
import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const cell = (v) => (v == null ? "_unknown_" : String(v).replace(/\|/g, "\\|").replace(/\n/g, " "));

export function renderTable(portals) {
  const rows = portals.map((p) =>
    `| [${p.name}](${p.developerUrl}) | ${cell(p.adsAndRevenueShare)} | ${cell(p.sizeLimit)} | ${cell(p.sdk)} | ${cell(p.payout)} | ${p.verifiedDate} |`);
  return [
    "| Portal | Ads & revenue share | Size limit | SDK | Payout | Verified |",
    "|---|---|---|---|---|---|",
    ...rows,
  ].join("\n");
}

export function renderSections(portals) {
  return portals.map((p) => {
    const lines = [`### ${p.name}`, ""];
    const fields = [
      ["Developer entry", `[${p.developerUrl}](${p.developerUrl})`],
      ["Size limit", cell(p.sizeLimit)],
      ["SDK", cell(p.sdk)],
      ["Ads & revenue share", cell(p.adsAndRevenueShare)],
      ["Saves", cell(p.saves)],
      ["Submission", cell(p.submission)],
      ["Payout", cell(p.payout)],
      ["Best for", cell(p.bestFor)],
    ];
    for (const [k, v] of fields) lines.push(`- **${k}:** ${v}`);
    if (p.notes) lines.push(`- **Notes:** ${p.notes}`);
    lines.push(`- **Verified:** ${p.verifiedDate}`);
    lines.push("- **Sources:**");
    for (const s of p.sources) lines.push(`  - ${s.supports} — ${s.url}`);
    return lines.join("\n");
  }).join("\n\n");
}

export function renderAll(data) {
  return `${renderTable(data.portals)}\n\n${renderSections(data.portals)}`;
}

const START = "<!-- portals:start -->";
const END = "<!-- portals:end -->";

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const root = join(dirname(fileURLToPath(import.meta.url)), "..");
  const data = JSON.parse(readFileSync(join(root, "data", "portals.json"), "utf8"));
  const rendered = renderAll(data);
  if (process.argv.includes("--stdout")) { console.log(rendered); process.exit(0); }
  for (const file of ["README.md"]) {
    const path = join(root, file);
    const text = readFileSync(path, "utf8");
    const start = text.indexOf(START), end = text.indexOf(END);
    if (start === -1 || end === -1 || end < start) { console.error(`✗ ${file} is missing ${START} / ${END} markers`); process.exit(1); }
    writeFileSync(path, `${text.slice(0, start + START.length)}\n\n${rendered}\n\n${text.slice(end)}`);
    console.log(`✓ rendered ${data.portals.length} portals into ${file}`);
  }
}
