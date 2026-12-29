import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "vitest";
import { DRAWN_FROM, METHODS, PHOTO_LICENCES, readDrawnFrom, readPhotoLicences } from "../scripts/drawn-from.ts";
import { currentOf, NEXT, readLedger } from "../scripts/revisions.ts";
import { DRAFT_GADGETS } from "../src/build/gadgets/index.ts";
import { DEVICES, statusOf } from "../src/index.ts";

const drawn = readDrawnFrom();

test("every record names a drawn device, its method and the pages of its photographs", () => {
  const meshes = new Set(DEVICES.map((device) => device.key));
  for (const key of Object.keys(DRAFT_GADGETS)) {
    assert.equal(statusOf(key), "planned", key);
    assert.ok(drawn[key], key);
    meshes.add(key);
  }
  for (const [key, record] of Object.entries(drawn)) {
    assert.ok(meshes.has(key), `${key} is not a drawn device`);
    assert.ok(METHODS.includes(record.method), `${key}: ${record.method}`);
    for (const page of record.photos) assert.ok(page === "from the owner, page not known" || new URL(page).protocol === "https:" || new URL(page).protocol === "http:", `${key}: ${page}`);
    assert.equal(record.photos.length === 0, record.method === "no-picture", `${key}: ${record.method} with ${record.photos.length} photographs`);
    assert.equal((record.traced ?? []).length > 0, record.method === "traced", `${key}: name the traced views, and only for "traced"`);
  }
});

test("a drawing new since the last release says what it was drawn from", () => {
  const ledger = readLedger();
  // A device's first revision still unreleased: a redraw of an older shape, as when a shared socket or camera changes, has no new source to name.
  const missing = DEVICES.map((device) => device.key).filter((key) => ledger[key].length === 1 && currentOf(ledger[key]).revisedIn === NEXT && drawn[key] === undefined);
  assert.deepEqual(missing, [], "add a line to data/drawn-from.json");
});

test("the file has one device to a line, in key order, so two people can add to it", () => {
  const keys = Object.keys(drawn).sort();
  const text = `{\n${keys.map((key) => `  ${JSON.stringify(key)}: ${JSON.stringify(drawn[key])}`).join(",\n")}${keys.length > 0 ? "\n" : ""}}\n`;
  assert.equal(readFileSync(DRAWN_FROM, "utf8"), text);
});

test("the licence of every photograph is named, one page to a line, in order", () => {
  const licences = readPhotoLicences();
  const pages = [...new Set(Object.values(drawn).flatMap((record) => record.photos))].sort();
  assert.deepEqual(pages.filter((page) => !licences[page]), [], "add its licence to data/photo-licences.json");
  assert.equal(readFileSync(PHOTO_LICENCES, "utf8"), `{\n${Object.keys(licences).sort().map((page) => `  ${JSON.stringify(page)}: ${JSON.stringify(licences[page])}`).join(",\n")}\n}\n`);
});
