import assert from "node:assert/strict";
import { test } from "vitest";
import { curled, layWire, type WireRun, wireGeometry, wireLength } from "../src/build/wire.ts";
import { deviceByKey } from "../src/index.ts";
import { WIRES } from "../src/moving.ts";

const run = (length: number, more: Partial<WireRun> = {}): WireRun => ({ from: [0, 7, -31], out: [0, -1], to: [80, 8, -60], into: [0.7, 0.7], length, thick: 4.4, coil: [-20, -130], ...more });

test("a wire laid on the table is as long as it is said to be, coiled or bowed, and never sinks into the table", () => {
  for (const length of [2305, 1880, 900, 400, 250, 180]) {
    const { points, coil } = layWire(run(length));
    assert.ok(Math.abs(wireLength(points) - length) < 0.1, `${length}: ${wireLength(points)}`);
    assert.ok(points.every(([, y]) => y >= 2.2 - 1e-9), `${length}`);
    assert.equal(coil !== null, length >= 900, `${length}`);
    assert.deepEqual(points[0], [0, 7, -31]);
    for (const [i, at] of [80, 8, -60].entries()) assert.ok(Math.abs(points[points.length - 1][i] - at) < 1e-9);
  }
});

test("the coil takes up the rest in whole half turns of 14 points, three turns side by side and the next three on top, no two turns alike", () => {
  const { points, coil } = layWire(run(2305));
  assert.ok(coil);
  assert.equal(coil.per, 14);
  assert.equal((coil.to - coil.from) % coil.per, 0);
  assert.ok(coil.step > 0 && coil.step <= Math.PI / 14 + 1e-9);
  const round = points.slice(coil.from, coil.to + 1);
  for (let i = 1; i < round.length; i++) assert.ok(round[i][1] >= round[i - 1][1]);
  const turns = ((coil.to - coil.from) * coil.step) / (2 * Math.PI);
  // about eleven turns for 2.3 m, in four layers, the top one three thicknesses over the table
  assert.ok(turns > 9 && turns < 13, `${turns}`);
  assert.ok(Math.abs(round[round.length - 1][1] - 2.2 - 3 * 4.4) < 1e-6, `${round[round.length - 1][1]}`);
  const reach = round.map(([x, , z]) => Math.hypot(x + 20, z + 130));
  for (const from of reach) assert.ok(from > 19 && from < 46, `${from}`);
  assert.ok(Math.max(...reach) - Math.min(...reach) > 3 * 4.4);
  // no two places of the coil are nearer than the wire is thick, unless they follow one another
  for (let i = 0; i < round.length; i++) for (let j = i + 8; j < round.length; j++) assert.ok(wireLength([round[i], round[j]]) > 4.4 * 0.98, `${i} and ${j}: ${wireLength([round[i], round[j]])}`);
});

test("no bend of a coiled wire is tighter than a real cord's: every corner is an arc of 15 mm or more", () => {
  for (const length of [2305, 1880, 900]) {
    const { points } = layWire(run(length));
    for (let i = 1; i + 1 < points.length; i++) {
      const [[ax, , az], [bx, , bz], [cx, , cz]] = [points[i - 1], points[i], points[i + 1]];
      const twice = Math.abs((bx - ax) * (cz - az) - (bz - az) * (cx - ax));
      const sides = Math.hypot(bx - ax, bz - az) * Math.hypot(cx - bx, cz - bz) * Math.hypot(cx - ax, cz - az);
      if (twice > 1e-6) assert.ok(sides / (2 * twice) > 15, `${length}: point ${i} bends with a radius of ${sides / (2 * twice)}`);
    }
  }
});

test("a wire is never stretched: one too short to reach its end says so", () => {
  assert.throws(() => layWire(run(90)), /does not reach/);
});

test("a wire is the same every time, whichever way round its coil goes", () => {
  assert.deepEqual(layWire(run(1880)), layWire(run(1880)));
  const other = layWire(run(1880, { way: -1 }));
  assert.ok(Math.abs(wireLength(other.points) - 1880) < 0.1);
  assert.notDeepEqual(other.points, layWire(run(1880)).points);
});

test("the mesh of a wire is a round tube, right side out", () => {
  const { points } = layWire(run(900));
  const g = wireGeometry(points, 2.2, 5);
  const [position, normal, index] = [g.getAttribute("position"), g.getAttribute("normal"), g.index];
  assert.ok(index);
  assert.equal(position.count, points.length * 5);
  assert.equal(index.count, (points.length - 1) * 5 * 6);
  for (let i = 0; i < position.count; i++) {
    const at = points[Math.floor(i / 5)];
    const out = [position.getX(i) - at[0], position.getY(i) - at[1], position.getZ(i) - at[2]];
    assert.ok(Math.abs(Math.hypot(...out) - 2.2) < 1e-4);
    assert.ok(out[0] * normal.getX(i) + out[1] * normal.getY(i) + out[2] * normal.getZ(i) > 2.19);
  }
  // each triangle looks the way its corners' normals do
  for (let i = 0; i < index.count; i += 3) {
    const [a, b, c] = [0, 1, 2].map((k) => [position.getX(index.getX(i + k)), position.getY(index.getX(i + k)), position.getZ(index.getX(i + k))]);
    const [u, v] = [b.map((value, k) => value - a[k]), c.map((value, k) => value - a[k])];
    const face = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]];
    const n = index.getX(i);
    assert.ok(face[0] * normal.getX(n) + face[1] * normal.getY(n) + face[2] * normal.getZ(n) > 0, `triangle ${i / 3}`);
  }
});

test("every wired device's cord has its numbers and where they are from, and a number nobody states is marked as an estimate", () => {
  for (const [key, facts] of Object.entries(WIRES)) {
    assert.ok(deviceByKey(key), key);
    assert.ok(facts.length > 300 && facts.length < 5000, key);
    assert.ok(facts.thick > 2 && facts.thick < 8, key);
    for (const from of [facts.lengthFrom, facts.thickFrom]) assert.ok(from === null || /^https:\/\/\S+$/.test(from), key);
  }
});

test("a controller with grips is looked at from above, with its wire and without, in the drawing and in its file", async () => {
  const { buildDevice } = await import("../src/build/index.ts");
  const { extent } = await import("../src/build/kit.ts");
  for (const state of [undefined, { wire: "none" as const }]) {
    const built = buildDevice("nintendo-64-controller", state);
    assert.equal(extent(built.model).view.flat, true);
    const bytes = built.glb().bytes;
    const json = JSON.parse(new TextDecoder().decode(bytes.subarray(20, 20 + new DataView(bytes.buffer, bytes.byteOffset).getUint32(12, true))));
    assert.deepEqual(json.scenes[0].extras, { seen: "above" });
  }
  // a device that does not say so keeps a file with nothing about it
  const plain = buildDevice("playstation-scph-1000").glb().bytes;
  assert.ok(!new TextDecoder().decode(plain.subarray(20, 20 + new DataView(plain.buffer, plain.byteOffset).getUint32(12, true))).includes("extras"));
});

test("a wound cord curls round its run, straight at each end, and never sinks into the table; a drawing's zigzag has two points to a curl", () => {
  const { points } = layWire(run(760, { thick: 4.2 }));
  const curls = { across: 13, pitch: 11, ends: 45 };
  const wound = curled(points, curls, 4.2);
  assert.deepEqual(wound[0], points[0]);
  assert.deepEqual(wound[wound.length - 1], points[points.length - 1]);
  assert.ok(wound.every(([, y]) => y >= 2.1 - 1e-9));
  // 61 curls of six points between the two straight ends, each point no further from the run than a curl is across
  const turns = Math.round((760 - 90) / 11);
  assert.ok(wound.length > turns * 6 && wound.length < turns * 6 + points.length);
  for (const at of wound) assert.ok(Math.min(...points.map((p) => wireLength([p, at]))) < 13 + 12, `${at}`);
  assert.ok(wireLength(wound) > 2 * 760);
  const flat = curled(points, curls, 4.2, 2);
  assert.ok(flat.length > turns * 2 && flat.length < turns * 2 + points.length);
  assert.deepEqual(curled(points, curls, 4.2), wound);
});
