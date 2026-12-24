import assert from "node:assert/strict";
import { test } from "vitest";
import { keyPlacements } from "../src/build/keys.ts";
import { buildDevice } from "../src/build/index.ts";
import { SHAPED } from "../src/build/shaped/index.ts";
import { deviceByKey } from "../src/index.ts";

test("every shaped machine has a row, and its mesh is the size of the row", () => {
  for (const key of Object.keys(SHAPED)) {
    const row = deviceByKey(key);
    assert.ok(row?.size, key);
    const built = buildDevice(key);
    const listed = row.size;
    for (const i of [0, 1, 2]) assert.ok(Math.abs(built.size[i] - listed[i]) <= Math.max(3, listed[i] * 0.03), `${key}: mesh ${built.size.join(" x ")}, listed ${listed.join(" x ")}`);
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
