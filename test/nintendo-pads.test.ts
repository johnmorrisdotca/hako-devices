import assert from "node:assert/strict";
import { test } from "vitest";
import { Vector3 } from "three";
import { WII_DRAFTS } from "../src/build/gadgets/nintendo-pads.ts";
import { Box, buildDevice, toGlb, type DeviceState } from "../src/build/index.ts";
import { extent } from "../src/build/kit.ts";
import { guestsOf } from "../src/build/placing.ts";
import { gadgetMesh, moving } from "../src/build/solid.ts";
import { wireLength } from "../src/build/wire.ts";
import { Drawing } from "../src/draw/drawing.ts";
import { gadgetDrawing } from "../src/draw/solid.ts";
import { movesBetween } from "../src/element/moves.ts";
import { placesOf, WIRES } from "../src/moving.ts";
import { NUNCHUK_WIRE } from "../src/nintendo-pads-moving.ts";
import { STYLES } from "../src/styles.ts";

const remote = "wii-remote";
const pads = [
  ["wii-nunchuk", ["c", "z", "stick-left"]],
  ["wii-classic-controller", ["x", "l", "zr", "r-right"]],
] as const;

// Keep testing the loose draft through the same mesh and drawing builders as the fitted pad.
function pad(key: string, state: DeviceState = {}) {
  const draft = WII_DRAFTS[key];
  if (!draft) return buildDevice(key, state);
  const gadget = draft(undefined, state);
  const pieces = state.wire === "none" ? gadget.pieces.filter((p) => p.is === "lit" || !p.trails) : gadget.pieces;
  const shown = state.live || state.pressed ? moving({ pieces }, state.pressed) : { pieces };
  const model = gadgetMesh(new Box(key), shown);
  model.seen = "above";
  return {
    model,
    size: extent(model).core.getSize(new Vector3()).toArray(),
    glb: () => toGlb(model),
    svg: (style: "thin" | "thick" = "thin") => gadgetDrawing(new Drawing(model, STYLES[style]), shown).svg(),
  };
}

test("the Wii Remote has one empty extension socket, and either plug fits with the strap in place", () => {
  const { extension, strap } = placesOf(remote);
  assert.equal(extension.own, undefined);
  assert.deepEqual(
    extension.takes,
    pads.map(([key]) => key),
  );
  assert.equal(buildDevice(remote).model.wires.length, 0);
  for (const [key] of pads) {
    const state = { with: { extension: key } };
    const [guest] = guestsOf(remote, state);
    assert.ok(guest.lay.plug);
    const plug = guest.frame.clone().multiply(guest.lay.plug);
    assert.deepEqual(plug.elements.slice(12, 15), extension.at);
    assert.ok(Math.abs(strap.at[1] - extension.at[1]) > 8);
    assert.deepEqual(movesBetween(remote, state, undefined), [{ kind: "out", name: "extension", sound: "plug" }]);
  }
});

for (const [key, pressed] of pads) {
  test(`${key} keeps the return bend and the plug inside the drawing`, () => {
    const { model } = pad(key);
    const { camera } = new Drawing(model);
    const inside = (point: Vector3) => {
      point.project(camera);
      assert.ok(Math.abs(point.x) < 0.98 && Math.abs(point.y) < 0.98, point.toArray().join(", "));
    };
    for (const point of model.wires[0]) inside(new Vector3(...point));
    for (const shapes of model.nodes.get("trail")?.parts.values() ?? []) {
      for (const shape of shapes) {
        const positions = shape.getAttribute("position");
        for (let i = 0; i < positions.count; i++) inside(new Vector3().fromBufferAttribute(positions, i));
      }
    }
  });

  test(`${key} exposes separate live release tabs on the loose and seated plug`, () => {
    for (const host of [key, remote]) {
      const state = host === remote ? { with: { extension: key } } : {};
      const live = pad(host, { ...state, live: true });
      const tabs = [...live.model.nodes].find(([name, node]) => name.startsWith("trail-") && node.extras?.press);
      assert.ok(tabs);
      const controls = tabs[1].extras?.press as { names: string[]; dir: number[] }[];
      const left = controls.find(({ names }) => names[0] === "release-left");
      const right = controls.find(({ names }) => names[0] === "release-right");
      assert.ok(left && right);
      assert.ok(new Vector3(...left.dir).dot(new Vector3(...right.dir)) < -0.99);
      for (const name of ["release-left", "release-right"]) {
        const down = pad(host, { ...state, live: true, pressed: [name] });
        assert.deepEqual(down.size, live.size);
        assert.notEqual(down.svg(), live.svg());
      }
    }
  });

  test(`${key} keeps its full cable and moving controls alone and attached`, () => {
    for (const host of [key, remote]) {
      const state = host === remote ? { with: { extension: key } } : {};
      const rest = pad(host, state);
      const [wire] = rest.model.wires;
      const run = key === "wii-nunchuk" ? NUNCHUK_WIRE : WIRES[key];
      assert.ok(Math.abs(wireLength(wire) - run.length) <= run.length * 0.02);
      assert.ok(wire.every(([, y]) => y >= run.thick / 2 - 0.01));
      const clean = pad(host, { ...state, wire: "none" });
      assert.equal(clean.model.wires.length, 0);
      assert.equal(clean.model.nodes.has("trail"), false);
      const down = pad(host, { ...state, pressed });
      assert.notDeepEqual(down.glb().bytes, rest.glb().bytes);
      for (const style of ["thin", "thick"] as const) {
        assert.notEqual(down.svg(style), rest.svg(style));
        assert.ok(down.svg(style).length < 14 * 1024);
      }
      assert.ok(down.glb().bytes.length < 300 * 1024);
    }
  });
}

test("the refitted door keeps its latch and follows the original hinge", () => {
  const withParts = { battery: "wii-remote-battery-door", strap: "wii-remote-strap" };
  for (const open of [0, 0.5, 1]) {
    const state = { live: true, open: { battery: open }, pressed: ["release"] };
    const original = buildDevice(remote, state);
    const fitted = buildDevice(remote, { ...state, with: withParts });
    assert.deepEqual(fitted.glb().bytes, original.glb().bytes);
    const hinge = fitted.model.nodes.get("open-battery")?.extras?.open as { at: number } | undefined;
    assert.equal(hinge?.at, open);
    assert.ok([...fitted.model.nodes.values()].some((node) => node.extras?.on === "open-battery" && node.extras.press));
    for (const style of ["thin", "thick"] as const) assert.equal(fitted.svg(style), original.svg(style));
  }
  const removed = buildDevice(remote, { live: true, with: { battery: "none", strap: "none" } });
  assert.equal(removed.model.nodes.has("open-battery"), false);
  assert.equal(removed.model.nodes.has("open-slider"), false);
});

test("a button on the Classic Controller and its namesake on the Remote move independently", () => {
  const withParts = { extension: "wii-classic-controller" };
  for (const name of ["a", "b", "up", "down", "left", "right", "release"]) {
    for (const pressed of [name, `extension-${name}`]) {
      const { model } = buildDevice(remote, { with: withParts, live: true, pressed: [pressed] });
      const keys = [...model.nodes.values()].flatMap((node) => (node.extras?.press ?? []) as { names: string[]; down?: string[] }[]);
      assert.ok(keys.some((key) => key.names.includes(pressed)));
      assert.deepEqual(new Set(keys.flatMap((key) => key.down ?? [])), new Set([pressed]));
    }
  }
});
