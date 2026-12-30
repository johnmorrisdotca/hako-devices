import assert from "node:assert/strict";
import { Box3, type BufferAttribute, Vector3 } from "three";
import { test } from "vitest";
import { buildDevice } from "../src/build/index.ts";
import { turnedOpen } from "../src/build/doors.ts";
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
      assert.deepEqual(built.printAreas(), ["sticker"]);
      const print = built.model.nodes.get("print-sticker");
      assert.equal(print?.extras?.on, "open-tray");
      assert.ok(print && Math.abs(print.at[2] - disc.at[2] - travel * tray + 40) < 1);
      assert.ok(print.at[1] > disc.at[1] + 1.2);
      // this device carries its maker's name, which does not fit under 300,000 bytes with everything plugged in or open
      assert.ok(built.glb().bytes.length < 330_000);
      for (const style of ["thin", "thick"] as const) assert.ok(built.svg(style).length < 14_000);
    }
  }
  assert.throws(() => buildDevice(host, { with: { disc: "blu-ray-disc" } }), /does not go into/);
  const withDisc = { disc: "dvd" };
  assert.deepEqual(buildDevice(host, { with: withDisc, sticker: "plain" }).printAreas(), ["sticker"]);
  assert.deepEqual(buildDevice(host, { with: withDisc, sticker: "none" }).printAreas(), []);
});

test("the stick cap and its shaft turn around the same point below the cap", () => {
  const pad = "xbox-360-controller";
  const up = buildDevice(pad, { live: true }).model.nodes.get("press");
  assert.ok(up);
  for (const [name, axis] of [["l-left", "x"], ["r-up", "z"]] as const) {
    const down = buildDevice(pad, { pressed: [name] }).model.nodes.get("press");
    assert.ok(down);
    for (const material of ["rubber-grey", "plug-grey"] as const) {
      const parts = up.parts.get(material);
      assert.ok(parts);
      const centre = (part: typeof parts[number]) => new Box3().setFromBufferAttribute(part.getAttribute("position") as BufferAttribute).getCenter(new Vector3());
      const index = parts.findIndex(part => name === "l-left" ? centre(part).x < -40 : centre(part).x > 0);
      const after = down.parts.get(material)?.[index];
      assert.ok(after);
      // The ball stays centred. Compare the same vertex at the top of the
      // shaft or cap, where the stick has its greatest lateral travel.
      const rest = parts[index].getAttribute("position");
      let tip = 0;
      for (let i = 1; i < rest.count; i++) if (rest.getY(i) > rest.getY(tip)) tip = i;
      const held = after.getAttribute("position");
      const component = axis === "x" ? 0 : 2;
      const travel = rest.getComponent(tip, component) - held.getComponent(tip, component);
      assert.ok(travel > 2, `${name} ${material} moved ${travel}`);
    }
  }
});

test("both fitted catches can be pressed while shut and go down before the part tips", () => {
  for (const [key, name] of [[host, "drive"], ["xbox-360-controller", "battery"]]) {
    const opening = openingsOf(key)[name];
    assert.ok(turnedOpen(opening, 0.1).equals(turnedOpen(opening, 0)));
    assert.ok(!turnedOpen(opening, 0.2).equals(turnedOpen(opening, 0)));
    for (const open of [0, 0.1]) {
      const built = buildDevice(key, { live: true, open: { [name]: open } });
      const panel = built.model.nodes.get(`open-${name}`);
      assert.ok(panel?.extras?.open);
      assert.equal((panel.extras.open as { release: string }).release, "release");
      const keys = [...built.model.nodes.values()].find(node => node.extras?.on === `open-${name}` && node.extras?.press);
      const press = keys?.extras?.press as { names: string[]; down?: string[] }[];
      assert.deepEqual(press[0].names, ["release"]);
      assert.deepEqual(press[0].down, open ? ["release"] : undefined);
    }
  }
});

test("the memory covers open independently into the case", () => {
  const shut = buildDevice(host).model;
  const open = buildDevice(host, { open: { "memory-1": 1 } }).model;
  const depth = (model: typeof shut, name: string) => {
    const cover = model.nodes.get(`open-${name}`);
    assert.ok(cover);
    const shape = cover.parts.get("console-white")?.[0];
    assert.ok(shape);
    return new Box3().setFromBufferAttribute(shape.getAttribute("position") as BufferAttribute).min.z;
  };
  assert.ok(depth(open, "memory-1") < depth(shut, "memory-1") - 6);
  assert.equal(depth(open, "memory-2"), depth(shut, "memory-2"));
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
