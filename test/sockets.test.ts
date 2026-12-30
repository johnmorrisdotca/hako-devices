import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { Vector3 } from "three";
import { test } from "vitest";
import { SOCKET_HEAD, socketLine } from "../scripts/make-sockets.ts";
import { buildDevice } from "../src/build/index.ts";
import { guestsOf, socketRows } from "../src/build/placing.ts";
import { wireLength } from "../src/build/wire.ts";
import { DEVICES } from "../src/catalogue.ts";
import { movesBetween } from "../src/element/moves.ts";
import { HOSTS, placesOf, WIRES } from "../src/moving.ts";
import { SLEEVE_LENGTH } from "../src/socket-places.ts";
import { SOCKETS } from "../src/sockets.data.ts";

const table = readFileSync("src/sockets.data.ts", "utf8").split("\n");
const lineOf = new Map(table.filter((line) => line.startsWith('  "')).map((line) => [line.slice(3, line.indexOf('"', 3)), line]));

test("the socket table is its heading and then one line for a device, in the catalogue's order", () => {
  assert.deepEqual(table, [...SOCKET_HEAD, ...DEVICES.flatMap(({ key }) => lineOf.get(key) ?? []), "};", ""], "Run node scripts/make-sockets.ts");
});

// in shares, so that no one test grows long with the catalogue
const SHARES = Array.from({ length: 8 }, (_, share) => ({ share: share + 1, some: DEVICES.filter((_, i) => i % 8 === share) }));

test.each(SHARES)("the socket table matches the openings in every built device ($share of 8)", ({ some }) => {
  for (const { key } of some) assert.equal(lineOf.get(key) ?? null, socketLine(key), `${key}: run node scripts/make-sockets.ts`);
});

const fitted = { with: { headphones: "wired-earphones" } };
const removed = { with: { headphones: "none" } };

test("the plug meets the first headphone socket, or the first audio socket if there is none", () => {
  for (const [key, rows] of Object.entries(SOCKETS)) {
    const socket = rows.find(([kind]) => kind === "phones") ?? rows.find(([kind]) => kind === "audio");
    if (!socket) continue;
    assert.ok(HOSTS.includes(key), key);
    const [, x, y, z, ix, iy, iz] = socket;
    const place = placesOf(key).headphones;
    assert.deepEqual(place.takes, ["wired-earphones"], key);
    const [guest] = guestsOf(key, fitted);
    assert.ok(guest.lay.plug, key);
    const frame = guest.frame.clone().multiply(guest.lay.plug);
    assert.ok(new Vector3().applyMatrix4(frame).distanceTo(new Vector3(x, y, z)) < 1e-6, key);
    const way = new Vector3(0, 0, 1).transformDirection(frame);
    assert.ok(way.distanceTo(new Vector3(ix, iy, iz).normalize()) < 1e-6, key);
    assert.equal(guest.frame.elements[13], 0, key);
  }
});

test("the earphones plug in and come out of a board and a phone", () => {
  for (const key of ["pi4", "iphone-6"]) {
    const bare = buildDevice(key);
    const full = buildDevice(key, fitted);
    const cord = full.model.wires[bare.model.wires.length];
    assert.ok(cord, key);
    assert.ok(Math.abs(wireLength(cord) - WIRES["wired-earphones"].length) < 0.1, key);
    const rows = socketRows(full.model);
    const socket = rows.find(([kind]) => kind === "phones") ?? rows.find(([kind]) => kind === "audio");
    assert.ok(socket, key);
    const [, x, y, z, ix, iy, iz] = socket;
    const sleeve = new Vector3(x, y, z).addScaledVector(new Vector3(ix, iy, iz), -SLEEVE_LENGTH);
    assert.ok(sleeve.distanceTo(new Vector3(...cord[cord.length - 1])) < 0.1, key);
    assert.ok(sleeve.y > 0, key);
    assert.deepEqual(buildDevice(key, removed).size, bare.size, key);
    assert.deepEqual(movesBetween(key, undefined, fitted), [{ kind: "in", name: "headphones", sound: "plug" }]);
    assert.deepEqual(movesBetween(key, fitted, removed), [{ kind: "out", name: "headphones", sound: "plug" }]);
  }
});
