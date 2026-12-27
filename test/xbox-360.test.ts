import assert from "node:assert/strict";
import { Box3, type BufferAttribute, Vector3 } from "three";
import { test } from "vitest";
import { buildDevice } from "../src/build/index.ts";
import { openingsOf, placesOf } from "../src/moving.ts";

const host = "xbox-360-original";

test("the 360 tray carries the disc and its label through the whole slide", () => {
  const { disc } = placesOf(host);
  const travel = openingsOf(host).tray.slide?.[2] ?? 0;
  assert.ok(travel > 120);
  for (const key of disc.takes) {
    for (const tray of [0, 0.5, 1]) {
      const built = buildDevice(host, { open: { tray }, with: { disc: key } });
      const node = built.model.nodes.get("open-tray");
      assert.ok(node);
      const rim = node.parts.get("disc-silver")?.[0];
      assert.ok(rim);
      const bounds = new Box3().setFromBufferAttribute(rim.getAttribute("position") as BufferAttribute).translate(new Vector3(...node.at));
      assert.ok(Math.abs(bounds.min.z - (disc.at[2] - 60 + travel * tray)) < 0.01);
      assert.ok(Math.abs(bounds.max.z - (disc.at[2] + 60 + travel * tray)) < 0.01);
      assert.equal(built.model.nodes.get("sticker")?.extras?.on, "open-tray");
      assert.ok(built.glb().bytes.length < 300_000);
      for (const style of ["thin", "thick"] as const) assert.ok(built.svg(style).length < 14_000);
    }
  }
  assert.throws(() => buildDevice(host, { with: { disc: "blu-ray-disc" } }), /does not go into/);
});

test("refitted packs travel with the release, and removing them leaves their bays empty", () => {
  for (const [key, part] of [[host, "drive"], ["xbox-360-controller", "battery"]]) {
    const fitted = { [part]: placesOf(key)[part].takes[0] };
    for (const fraction of [0, 0.5, 1]) {
      const open = { [part]: fraction };
      const original = buildDevice(key, { open, live: true });
      const restored = buildDevice(key, { open, with: fitted, live: true });
      assert.deepEqual(restored.glb().bytes, original.glb().bytes);
      const bare = buildDevice(key, { open, with: { [part]: "none" } });
      assert.ok(!bare.model.nodes.has(`open-${part}`));
    }
    const restored = buildDevice(key, { with: fitted });
    assert.ok(restored.model.nodes.has(`open-${part}`));
    assert.deepEqual(restored.size, buildDevice(key).size);
  }
});
