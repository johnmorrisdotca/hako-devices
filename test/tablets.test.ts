import assert from "node:assert/strict";
import { test } from "vitest";
import { buildDevice } from "../src/build/index.ts";
import { SLAB_BODIES } from "../src/build/bodies.ts";
import { SLAB_ROWS } from "../src/slab-rows.ts";

const pressNames = (bytes: Uint8Array) => {
  const data = new DataView(bytes.buffer, bytes.byteOffset);
  const json = JSON.parse(new TextDecoder().decode(bytes.subarray(20, 20 + data.getUint32(12, true))));
  const keys: { names: string[] }[] = json.nodes.find((each: { name: string }) => each.name === "press")?.extras.press ?? [];
  return keys.map((key) => key.names[0]).sort();
};

test("every phone and tablet drawn as a row has its row, and no two side keys share a name", () => {
  const rows = new Set(SLAB_ROWS.map(([key]) => key));
  for (const body of SLAB_BODIES) {
    assert.ok(rows.has(body.key), body.key);
    if (!/^(samsung-galaxy-tab|surface|google-nexus-(7|9|10)|google-pixel-tablet|ipad-(air-13-inch|mini-a20))/.test(body.key)) continue;
    const names = pressNames(buildDevice(body.key, { live: true }).glb().bytes);
    assert.equal(new Set(names).size, names.length, `${body.key}: ${names}`);
    assert.ok(names.includes("power"), `${body.key}: ${names}`);
  }
});

test("a tablet with nothing set is built with its keys as part of the body, and a held key moves", () => {
  const [plain, held] = [buildDevice("ipad-air-13-inch-m2"), buildDevice("ipad-air-13-inch-m2", { pressed: ["volume-up"] })];
  assert.ok(!plain.model.nodes.has("press"));
  assert.deepEqual(pressNames(held.glb().bytes), ["power", "volume-down", "volume-up"]);
});
