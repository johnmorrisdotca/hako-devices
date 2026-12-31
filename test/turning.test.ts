import assert from "node:assert/strict";
import { test } from "vitest";
import { buildDevice } from "../src/build/index.ts";
import { turnPart } from "../src/turning.ts";

const PARTS = {
  "film-projector-16mm": ["reel-feed", "reel-take-up", "sprocket-upper", "sprocket-lower"],
  "slide-projector": ["tray"],
  "coin-laundry-washer": ["drum"],
} as const;

for (const [key, names] of Object.entries(PARTS))
  test(`${key}: each part that turns is one part of the model, about an axis of length one`, () => {
    const nodes = [...buildDevice(key).model.nodes.entries()].filter(([, node]) => node.extras?.turn);
    assert.deepEqual(nodes.map(([name]) => name).sort(), [...names].sort());
    for (const [name, { extras }] of nodes) {
      const { name: said, axis } = (extras?.turn ?? {}) as { name: string; axis: readonly number[] };
      assert.equal(said, name);
      assert.ok(Math.abs(Math.hypot(...axis) - 1) < 1e-4, `${name}: ${axis}`);
    }
  });

test("turnPart turns the part it names about its axis, and says when there is none", () => {
  const set: number[][] = [];
  const quaternion = { set: (...each: number[]) => set.push(each) };
  const model = { children: [{ children: [{ userData: { turn: { name: "drum", axis: [0, 0, 1] as const } }, quaternion }] }, { userData: { turn: { name: "tray", axis: [0, 1, 0] as const } }, quaternion }] };
  assert.equal(turnPart(model, "drum", Math.PI), 1);
  assert.deepEqual(set[0].map((each) => Math.round(each * 1e6) / 1e6), [0, 0, 1, 0]);
  assert.equal(turnPart(model, "reel-feed", 1), 0);
  assert.equal(set.length, 1);
});
