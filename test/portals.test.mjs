import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { validatePortals } from "../tools/validate.mjs";
import { renderAll, renderTable } from "../tools/render.mjs";

const data = JSON.parse(readFileSync(new URL("../data/portals.json", import.meta.url), "utf8"));
const readme = readFileSync(new URL("../README.md", import.meta.url), "utf8");

test("dataset validates", () => {
  assert.deepEqual(validatePortals(data), []);
  assert.ok(data.portals.length >= 12, `expected >=12 portals, got ${data.portals.length}`);
});

test("validator rejects broken data", () => {
  const bad = structuredClone(data);
  bad.portals[0].developerUrl = "not a url";
  bad.portals[1].id = bad.portals[0].id;
  bad.portals[2].verifiedDate = "17-12-2026";
  bad.portals[3].sources = [];
  bad.portals[4].adsAndRevenueShare = 70;
  const errors = validatePortals(bad);
  assert.ok(errors.length >= 5, errors.join("; "));
});

test("validator requires a source for each factual field", () => {
  const bad = structuredClone(data);
  bad.portals[0].payout = "Pays out at $1, trust me";
  bad.portals[0].sources = [{ url: "https://example.com", supports: "developerUrl" }];
  assert.ok(validatePortals(bad).some((e) => e.includes("payout")));
});

test("render contains every portal and README is in sync", () => {
  const rendered = renderAll(data);
  for (const p of data.portals) {
    assert.ok(rendered.includes(p.name), `render missing ${p.name}`);
    assert.ok(readme.includes(p.name), `README missing ${p.name}`);
  }
  assert.ok(readme.includes(renderTable(data.portals)), "README table out of sync — run npm run render");
});

test("unknown fields render as unknown, never blank", () => {
  const rendered = renderAll(data);
  assert.ok(!rendered.includes("|  |"), "empty table cell found");
});
