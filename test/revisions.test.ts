// Every device and part has a revision, counted by `pnpm revisions` from the fingerprint of its drawings: it moves when a drawing does, and for nothing else.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { describe, test } from "node:test";
import { drawingHashes } from "../scripts/revision-drawings.ts";
import { LEDGER, NEXT, currentOf, hashOf, readLedger, shippedText, updateLedger } from "../scripts/revisions.mjs";
import { DEVICES, findMachine, RENAMED_IDS, deviceByKey, type RevisionsFile } from "../src/index.ts";

const entry = (revision: number, version: string, hash: string) => ({ revision, version, hash });

describe("the revision ledger, as it is updated", () => {
  const released = { pi4: [entry(1, "1.0.0", "aaaa")], macbook: [entry(1, "1.0.0", "bbbb"), entry(2, "1.2.0", "cccc")] };

  test("leaves every device as it was when no drawing changed", () => {
    assert.deepEqual(updateLedger(released, { pi4: "aaaa", macbook: "cccc" }), released);
  });

  test("takes a new device in at revision 1, marked next until a release stamps it", () => {
    const next = updateLedger(released, { pi4: "aaaa", macbook: "cccc", pi5: "dddd" });
    assert.deepEqual(next.pi5, [entry(1, NEXT, "dddd")]);
    assert.deepEqual(updateLedger(next, { pi4: "aaaa", macbook: "cccc", pi5: "dddd" }, { release: true, version: "1.1.0" }).pi5, [entry(1, "1.1.0", "dddd")]);
  });

  test("gives a device whose drawing changed its next revision, and no other device", () => {
    const next = updateLedger(released, { pi4: "eeee", macbook: "cccc" });
    assert.deepEqual(next.pi4, [entry(1, "1.0.0", "aaaa"), entry(2, NEXT, "eeee")]);
    assert.deepEqual(next.macbook, released.macbook);
    assert.deepEqual(currentOf(next.pi4), { revision: 2, revisedIn: NEXT });
  });

  test("keeps one revision for a drawing changed twice before a release, and none for one changed back", () => {
    const once = updateLedger(released, { pi4: "eeee", macbook: "cccc" });
    const twice = updateLedger(once, { pi4: "ffff", macbook: "cccc" });
    assert.deepEqual(twice.pi4, [entry(1, "1.0.0", "aaaa"), entry(2, NEXT, "ffff")]);
    assert.deepEqual(updateLedger(twice, { pi4: "aaaa", macbook: "cccc" }).pi4, released.pi4);
  });

  test("stamps the revisions marked next with the release's version, and no others", () => {
    const changed = updateLedger(released, { pi4: "eeee", macbook: "cccc" });
    const stamped = updateLedger(changed, { pi4: "eeee", macbook: "cccc" }, { release: true, version: "1.1.0" });
    assert.deepEqual(stamped.pi4, [entry(1, "1.0.0", "aaaa"), entry(2, "1.1.0", "eeee")]);
    assert.deepEqual(stamped.macbook, released.macbook);
  });

  test("does not change the ledger it was given", () => {
    const before = structuredClone(released);
    updateLedger(released, { pi4: "eeee", macbook: "zzzz", pi5: "dddd" }, { release: true, version: "1.1.0" });
    assert.deepEqual(released, before);
  });

  test("refuses a released id that is neither a device nor renamed: an id is never removed", () => {
    assert.throws(() => updateLedger(released, { pi4: "aaaa" }), /macbook/);
    assert.deepEqual(updateLedger(released, { pi4: "aaaa", "macbook-new": "cccc" }, { renamed: { macbook: "macbook-new" } })["macbook-new"], released.macbook);
  });

  test("ships each id's current revision, the version it first shipped in, and its history", () => {
    const file = JSON.parse(shippedText(released, "1.2.0")) as RevisionsFile;
    assert.equal(file.version, "1.2.0");
    assert.deepEqual(file.devices.macbook, { revision: 2, revisedIn: "1.2.0", history: released.macbook });
    assert.deepEqual(Object.keys(file.devices), ["macbook", "pi4"]);
  });

  test("fingerprints the text alone, the same each time", () => {
    assert.equal(hashOf("<svg/>"), hashOf("<svg/>"));
    assert.notEqual(hashOf("<svg/>"), hashOf("<svg />"));
    assert.match(hashOf("<svg/>"), /^[0-9a-f]{16}$/);
  });
});

describe("the revision ledger, as it stands", () => {
  const ledger = readLedger();
  const hashes = drawingHashes();

  test("holds every device and part, at the fingerprint of the drawings it has now (if not: pnpm revisions, then pnpm machines)", () => {
    for (const [id, hash] of Object.entries(hashes)) {
      assert.ok(ledger[id], `${id} is not in ${LEDGER}: run pnpm revisions`);
      assert.equal(ledger[id].at(-1)?.hash, hash, `${id} is drawn differently from its last revision: run pnpm revisions`);
    }
  });

  test("holds no id that is not a device or a part: ids are never removed or renamed away", () => {
    for (const id of Object.keys(ledger)) assert.ok(id in hashes, `${id} is in ${LEDGER} but is not a device or a part`);
    for (const [old, now] of Object.entries(RENAMED_IDS)) {
      assert.ok(!(old in hashes), `${old} is renamed, so it is no device`);
      assert.ok(now in hashes, `${old} is renamed to ${now}, which is no device`);
      assert.equal(deviceByKey(old), deviceByKey(now), `${old} does not give ${now}`);
      assert.equal(findMachine(old), findMachine(now), `${old} is not found as ${now}`);
    }
  });

  test("numbers each revision list 1, 2, 3 in order, with only the latest marked next", () => {
    for (const [id, entries] of Object.entries(ledger) as [string, { revision: number; version: string }[]][]) {
      assert.deepEqual(entries.map((one) => one.revision), entries.map((_, at) => at + 1), id);
      for (const one of entries.slice(0, -1)) assert.notEqual(one.version, NEXT, `${id}: only the latest revision can be marked ${NEXT}`);
    }
  });

  test("covers every device the catalogue draws", () => {
    for (const { key } of DEVICES) assert.ok(ledger[key], key);
  });

  test("has no revision marked next once the changelog's Unreleased is empty (a release: run pnpm revisions --release, then pnpm machines)", () => {
    const log = readFileSync("CHANGELOG.md", "utf8").replace(/\r\n/g, "\n");
    const unreleased = log.split(/^## \[Unreleased\]\n/m)[1]?.split(/^## \[/m)[0]?.trim() ?? "";
    const waiting = Object.entries(ledger).filter(([, entries]) => (entries as { version: string }[]).some((one) => one.version === NEXT)).map(([id]) => id);
    if (unreleased === "") assert.deepEqual(waiting, [], "a release has revisions not yet stamped with its version: run pnpm revisions --release");
  });
});

describe("the shipped revisions.json", () => {
  test("is exported by package.json", () => {
    assert.equal((JSON.parse(readFileSync("package.json", "utf8")) as { exports: Record<string, string> }).exports["./revisions.json"], "./dist/revisions.json");
  });
});
