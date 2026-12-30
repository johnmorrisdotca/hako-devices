import assert from "node:assert/strict";
import { Box3, type BufferAttribute, Vector3 } from "three";
import { test } from "vitest";
import { buildDevice } from "../src/build/index.ts";
import { guestsOf } from "../src/build/placing.ts";
import { wireLength } from "../src/build/wire.ts";
import { openingsOf, placesOf, WIRES } from "../src/moving.ts";
import { bays, BREAKAWAY, DUKE, SMALL, socketXs, UNIT } from "../src/xbox-original-moving.ts";

test("the original Xbox carries the DVD, label and print on the sliding tray", () => {
  const { disc } = placesOf("xbox");
  const travel = openingsOf("xbox").tray.slide?.[2] ?? 0;
  assert.ok(travel > 120);
  for (const tray of [0, 0.5, 1]) {
    const built = buildDevice("xbox", { with: { disc: "dvd" }, open: { tray } });
    const node = built.model.nodes.get("open-tray");
    const rim = node?.parts.get("disc-silver")?.[0];
    assert.ok(node && rim);
    const bounds = new Box3().setFromBufferAttribute(rim.getAttribute("position") as BufferAttribute).translate(new Vector3(...node.at));
    const centre = disc.at[2] + travel * tray;
    assert.ok(Math.abs(bounds.min.z - centre + 60) < 0.01);
    assert.ok(Math.abs(bounds.max.z - centre - 60) < 0.01);
    assert.equal(built.model.nodes.get("sticker")?.extras?.on, "open-tray");
    const print = built.model.nodes.get("print-sticker");
    assert.equal(print?.extras?.on, "open-tray");
    assert.ok(print && Math.abs(print.at[2] - centre + 40) < 0.1);
    if (!tray) {
      assert.ok(bounds.max.z < 123);
      for (const style of ["thin", "thick"] as const) assert.ok(!built.svg(style).includes("#5ba7ba"));
    }
  }
  assert.deepEqual(buildDevice("xbox", { with: { disc: "dvd" }, sticker: "none" }).printAreas(), []);
});

test("each pad reaches all four sockets with the whole lead, including its removable end", () => {
  for (const key of [DUKE, SMALL]) {
    const { length, thick } = WIRES[key];
    assert.ok(thick > 0);
    const loose = buildDevice(key).model.wires[0];
    const split = buildDevice(key, { with: { breakaway: "none" } }).model.wires[0];
    assert.ok(Math.abs(wireLength(loose) - length) < length * 0.02);
    assert.ok(Math.abs(wireLength(split) + WIRES[BREAKAWAY].length + 51 - length) < 0.1);
    for (const [i, x] of socketXs.entries()) {
      const withPad = { [`controller-${i + 1}`]: key };
      const lead = buildDevice("xbox", { with: withPad }).model.wires[0];
      assert.ok(Math.abs(wireLength(lead) - length) < length * 0.02);
      assert.ok(lead.some(([, y]) => y <= thick / 2 + 0.1));
      const end = lead.at(-1);
      assert.ok(end && Math.abs(end[0] - x) < 0.01 && Math.abs(end[1] - 25) < 0.01);
      assert.equal(buildDevice("xbox", { with: withPad, wire: "none" }).model.wires.length, 0);
    }
  }
});

test("each stacked bay takes a memory unit with the same exposed grip and the label inside", () => {
  const both = { "memory-card-1": UNIT, "memory-card-2": UNIT };
  for (const pad of [DUKE, SMALL] as const) {
    const { edge, upper, lower } = bays[pad];
    const guests = guestsOf(pad, { with: both });
    assert.equal(guests.length, 2);
    for (const [i, guest] of guests.entries()) {
      const lip = new Vector3().applyMatrix4(guest.frame);
      assert.ok(Math.abs(lip.z - (edge - 16)) < 0.001);
      assert.equal(lip.y, [upper, lower][i]);
      const built = buildDevice(pad, { with: { [guest.place]: UNIT } });
      assert.ok(!built.model.nodes.has("sticker"));
      assert.deepEqual(built.printAreas(), []);
    }
    const loaded = buildDevice(pad, { with: both });
    assert.ok(loaded.glb().bytes.length < 300_000);
    for (const style of ["thin", "thick"] as const) assert.ok(loaded.svg(style).length < 14_000);
  }
});

test("the four wired controllers and the open tray fit together", () => {
  const withPads = { "controller-1": DUKE, "controller-2": SMALL, "controller-3": DUKE, "controller-4": SMALL };
  for (const live of [false, true]) {
    const built = buildDevice("xbox", { live, with: { ...withPads, disc: "dvd" }, open: 1 });
    assert.equal(built.model.wires.length, 4);
    // this device carries its maker's name, which does not fit under 300,000 bytes with everything plugged in or open
    assert.ok(built.glb().bytes.length < 330_000);
    for (const style of ["thin", "thick"] as const) assert.ok(built.svg(style).length < 14_000);
  }
});
