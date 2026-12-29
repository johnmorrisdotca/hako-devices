import assert from "node:assert/strict";
import { test } from "vitest";
import { buildDevice } from "../src/build/index.ts";
import { openingsOf } from "../src/moving.ts";
import { FOLDS, isHinged } from "../src/phone-moving.ts";

interface Node { name: string; translation?: readonly number[]; extras?: { on?: string; open?: unknown } }
const nodesOf = (bytes: Uint8Array): Node[] => JSON.parse(new TextDecoder().decode(bytes.subarray(20, 20 + new DataView(bytes.buffer, bytes.byteOffset).getUint32(12, true)))).nodes;

test("every folding and sliding phone opens, keeps its screens and keys on the right half, and stays inside the budgets", { timeout: 120_000 }, () => {
  for (const [key, fold] of Object.entries(FOLDS)) {
    const name = isHinged(fold) ? "lid" : "cover";
    assert.equal(openingsOf(key)[name]?.sound, "flip", key);
    const live = buildDevice(key, { live: true });
    const bytes = live.glb().bytes;
    assert.ok(bytes.length <= 300 * 1024, `${key}: model ${bytes.length}`);
    const nodes = nodesOf(bytes);
    assert.ok(nodes.some((part) => part.name === `open-${name}`), key);
    assert.ok(nodes.some((part) => part.name.startsWith("press")), `${key}: keys`);
    for (const state of [undefined, { open: 1 }]) {
      const svg = buildDevice(key, state).svg();
      assert.ok(svg.length <= 14 * 1024, `${key}: drawing ${svg.length}`);
    }
    assert.notEqual(buildDevice(key).svg(), buildDevice(key, { open: 1 }).svg(), key);
    // A screen on the moving half stands over that half, not at the middle of the phone.
    for (const screen of nodes.filter((part) => part.name.startsWith("screen-") && part.extras?.on === `open-${name}`))
      assert.ok(Math.abs(screen.translation?.[1] ?? 0) > 0.001, `${key}: ${screen.name}`);
  }
});
