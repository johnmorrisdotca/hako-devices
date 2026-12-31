import assert from "node:assert/strict";
import { test } from "vitest";
import { keyPlacements } from "../src/build/keys.ts";
import { buildDevice } from "../src/build/index.ts";
import { SHAPED } from "../src/build/shaped/index.ts";
import { wireLength } from "../src/build/wire.ts";
import { deviceByKey } from "../src/index.ts";
import { WIRES } from "../src/moving.ts";

/** The sleeve a controller's cord leaves through stands out behind its body: this much of the mesh's depth is not part of the listed size. */
const SLEEVE: Readonly<Record<string, number>> = { "nintendo-64-controller": 7 };

test("every shaped machine has a row, and its mesh is the size of the row", () => {
  for (const key of Object.keys(SHAPED)) {
    const row = deviceByKey(key);
    assert.ok(row?.size, key);
    const built = buildDevice(key);
    const listed = row.size;
    for (const i of [0, 1, 2]) assert.ok(Math.abs(built.size[i] - (i === 1 ? (SLEEVE[key] ?? 0) : 0) - listed[i]) <= Math.max(4, listed[i] * 0.03), `${key}: mesh ${built.size.join(" x ")}, listed ${listed.join(" x ")}`);
  }
});

test("a shaped machine is the same bytes every time, and both drawings show the same parts", () => {
  for (const key of Object.keys(SHAPED)) {
    const once = buildDevice(key);
    const again = buildDevice(key);
    assert.deepEqual(once.glb().bytes, again.glb().bytes, key);
    assert.equal(once.svg("thin"), again.svg("thin"), key);
    assert.equal(once.svg("thin").match(/<(path|circle)/g)?.length, once.svg("thick").match(/<(path|circle)/g)?.length, key);
  }
});

test("the Commodore 64 has its 66 keys, four of them the wide function keys in their own colour", () => {
  const keys = SHAPED["commodore-64"].pieces.flatMap((piece) => (piece.is === "keys" ? keyPlacements(piece.layout) : []));
  assert.equal(keys.length, 66);
  assert.equal(keys.filter((key) => key.material === "key-tan").length, 4);
  assert.equal(keys.filter((key) => key.w > 100).length, 1);
});

test("the Nintendo 64 controller's keys say which they are: a word, two letters and eight arrows, as one path in the drawing", () => {
  const signs = SHAPED["nintendo-64-controller"].pieces.filter((piece) => piece.is === "signs");
  const drawn = signs.filter((piece) => piece.only === "drawing");
  assert.equal(drawn.length, 1);
  const marks = drawn[0].marks;
  // in the mesh each goes down with its own key
  const own = signs.filter((piece) => piece.only === "mesh" && piece.press);
  assert.deepEqual(own.map((piece) => piece.marks.map((mark) => mark.lines)), marks.map((mark) => [mark.lines]));
  assert.deepEqual(marks.map((mark) => mark.mat), ["band-red", "button-green-shade", "button-blue-shade", "button-yellow-shade", "button-yellow-shade", "button-yellow-shade", "button-yellow-shade", "plastic-mid-grey"]);
  // an arrow is a closed triangle: the four of the direction pad are in one mark
  assert.deepEqual(marks.slice(3).map((mark) => mark.lines.map((line) => line.length)), [[4], [4], [4], [4], [4, 4, 4, 4]]);
  for (const mark of marks) for (const line of mark.lines) for (const [x, z] of line) assert.ok(Math.abs(x) < 70 && z > -52 && z < -8, `${mark.mat}: ${x}, ${z}`);
  const built = buildDevice("nintendo-64-controller");
  const { bytes } = built.glb();
  const json = JSON.parse(new TextDecoder().decode(bytes.subarray(20, 20 + new DataView(bytes.buffer, bytes.byteOffset).getUint32(12, true)))) as { materials: { name: string }[] };
  for (const mark of marks) assert.ok(json.materials.some((material) => material.name === mark.mat), mark.mat);
  const strokes = marks.reduce((sum, mark) => sum + mark.lines.length, 0);
  for (const style of ["thin", "thick"] as const) {
    const paths = built.svg(style).match(/<path d="[^"]*"/g) ?? [];
    assert.equal(paths.filter((path) => !path.includes("z") && (path.match(/M/g) ?? []).length === strokes).length, 1, style);
  }
});

test("the Nintendo 64 controller has its whole wire, as long as its data says within 2 per cent, in a part of its own with its plug", () => {
  const { model, glb } = buildDevice("nintendo-64-controller");
  const facts = WIRES["nintendo-64-controller"];
  assert.equal(model.wires.length, 1);
  assert.ok(Math.abs(wireLength(model.wires[0]) - facts.length) <= facts.length * 0.02, `${wireLength(model.wires[0])}`);
  const { bytes } = glb();
  const json = JSON.parse(new TextDecoder().decode(bytes.subarray(20, 20 + new DataView(bytes.buffer, bytes.byteOffset).getUint32(12, true)))) as { nodes: { name: string }[] };
  assert.ok(json.nodes.some((node) => node.name === "trail"));
});
