import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "vitest";
import { DRAWN_FROM, METHODS, readDrawnFrom } from "../scripts/drawn-from.ts";
import { currentOf, NEXT, readLedger } from "../scripts/revisions.ts";
import { DEVICES } from "../src/index.ts";

const drawn = readDrawnFrom();

test("every record names a drawn device, its method and the pages of its photographs", () => {
  const meshes = new Set(DEVICES.map((device) => device.key));
  for (const [key, record] of Object.entries(drawn)) {
    assert.ok(meshes.has(key), `${key} is not a drawn device`);
    assert.ok(METHODS.includes(record.method), `${key}: ${record.method}`);
    for (const page of record.photos) assert.ok(new URL(page).protocol === "https:" || new URL(page).protocol === "http:", `${key}: ${page}`);
    assert.equal(record.photos.length === 0, record.method === "no-picture", `${key}: ${record.method} with ${record.photos.length} photographs`);
    assert.equal((record.traced ?? []).length > 0, record.method === "traced", `${key}: name the traced views, and only for "traced"`);
  }
});

test("a drawing new since the last release says what it was drawn from", () => {
  const ledger = readLedger();
  const missing = DEVICES.map((device) => device.key).filter((key) => currentOf(ledger[key]).revisedIn === NEXT && drawn[key] === undefined);
  assert.deepEqual(missing, [], "add a line to data/drawn-from.json");
});

test("the file has one device to a line, in key order, so two people can add to it", () => {
  const keys = Object.keys(drawn).sort();
  const text = `{\n${keys.map((key) => `  ${JSON.stringify(key)}: ${JSON.stringify(drawn[key])}`).join(",\n")}${keys.length > 0 ? "\n" : ""}}\n`;
  assert.equal(readFileSync(DRAWN_FROM, "utf8"), text);
});
