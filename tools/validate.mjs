#!/usr/bin/env node
// Zero-dependency validator for data/portals.json (mirrors data/schema.json).
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const STRING_FIELDS = ["sizeLimit", "sdk", "adsAndRevenueShare", "saves", "submission", "payout", "bestFor", "notes"];
const ALLOWED = new Set(["id", "name", "developerUrl", "verifiedDate", "sources", ...STRING_FIELDS]);

export function validatePortals(data) {
  const errors = [];
  if (!data || typeof data !== "object" || Array.isArray(data)) return ["root must be an object"];
  if (!Number.isInteger(data.version) || data.version < 1) errors.push("version must be an integer >= 1");
  if (!Array.isArray(data.portals) || data.portals.length === 0) {
    errors.push("portals must be a non-empty array");
    return errors;
  }
  const seen = new Set();
  data.portals.forEach((p, i) => {
    const at = `portals[${i}]${p?.id ? ` (${p.id})` : ""}`;
    if (!p || typeof p !== "object") { errors.push(`${at}: must be an object`); return; }
    for (const key of Object.keys(p)) if (!ALLOWED.has(key)) errors.push(`${at}: unknown field "${key}"`);
    if (typeof p.id !== "string" || !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(p.id)) errors.push(`${at}: id must be kebab-case`);
    else if (seen.has(p.id)) errors.push(`${at}: duplicate id "${p.id}"`);
    else seen.add(p.id);
    if (typeof p.name !== "string" || !p.name.trim()) errors.push(`${at}: name is required`);
    if (!isHttpUrl(p.developerUrl)) errors.push(`${at}: developerUrl must be an http(s) URL`);
    if (!isDate(p.verifiedDate)) errors.push(`${at}: verifiedDate must be YYYY-MM-DD`);
    for (const f of STRING_FIELDS) {
      if (f in p && p[f] !== null && typeof p[f] !== "string") errors.push(`${at}: ${f} must be a string or null`);
      if (typeof p[f] === "string" && !p[f].trim()) errors.push(`${at}: ${f} must not be empty (use null for unknown)`);
    }
    if (!Array.isArray(p.sources) || p.sources.length === 0) errors.push(`${at}: sources must be a non-empty array`);
    else p.sources.forEach((s, j) => {
      if (!s || typeof s !== "object") { errors.push(`${at}.sources[${j}]: must be an object`); return; }
      if (!isHttpUrl(s.url)) errors.push(`${at}.sources[${j}]: url must be an http(s) URL`);
      if (typeof s.supports !== "string" || !s.supports.trim()) errors.push(`${at}.sources[${j}]: supports is required`);
      for (const key of Object.keys(s)) if (!["url", "supports"].includes(key)) errors.push(`${at}.sources[${j}]: unknown field "${key}"`);
    });
    // Every non-null factual field needs at least one source mentioning it,
    // unless the entry only carries basic identity data.
    const factual = STRING_FIELDS.filter((f) => f !== "notes" && typeof p[f] === "string");
    if (factual.length && Array.isArray(p.sources)) {
      const supported = p.sources.map((s) => String(s.supports).toLowerCase()).join(" ");
      for (const f of factual) {
        const token = f.replace(/([A-Z])/g, " $1").toLowerCase().split(" ")[0];
        if (!supported.includes(token) && !supported.includes(f.toLowerCase())) {
          errors.push(`${at}: field "${f}" has no source whose supports mentions it`);
        }
      }
    }
  });
  return errors;
}

function isHttpUrl(v) {
  if (typeof v !== "string") return false;
  try { const u = new URL(v); return u.protocol === "http:" || u.protocol === "https:"; } catch { return false; }
}
function isDate(v) {
  if (typeof v !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(v)) return false;
  const d = new Date(`${v}T00:00:00Z`);
  return !Number.isNaN(d) && d.toISOString().slice(0, 10) === v;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const path = process.argv[2] ?? join(dirname(fileURLToPath(import.meta.url)), "..", "data", "portals.json");
  let data;
  try { data = JSON.parse(readFileSync(path, "utf8")); }
  catch (e) { console.error(`✗ cannot read ${path}: ${e.message}`); process.exit(2); }
  const errors = validatePortals(data);
  if (errors.length) { console.error(`✗ ${errors.length} problem(s):`); errors.forEach((e) => console.error(`  - ${e}`)); process.exit(1); }
  const unknowns = data.portals.reduce((n, p) => n + STRING_FIELDS.filter((f) => p[f] === null).length, 0);
  console.log(`✓ ${data.portals.length} portals valid (${unknowns} unknown fields marked null)`);
}
