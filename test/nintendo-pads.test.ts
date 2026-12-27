import assert from "node:assert/strict";
import { test } from "vitest";
import { buildDevice } from "../src/build/index.ts";
import { guestsOf } from "../src/build/placing.ts";
import { wireLength } from "../src/build/wire.ts";
import { movesBetween } from "../src/element/moves.ts";
import { placesOf, WIRES } from "../src/moving.ts";

const remote = "wii-remote";
const pads = [
  ["wii-nunchuk", ["c", "z", "stick-left"]],
  ["wii-classic-controller", ["x", "l", "zr", "r-right"]],
] as const;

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
  test(`${key} keeps its full cable and moving controls alone and attached`, () => {
    for (const host of [key, remote]) {
      const state = host === remote ? { with: { extension: key } } : {};
      const rest = buildDevice(host, state);
      const [wire] = rest.model.wires;
      assert.ok(Math.abs(wireLength(wire) - WIRES[key].length) <= WIRES[key].length * 0.02);
      assert.ok(wire.every(([, y]) => y >= WIRES[key].thick / 2 - 0.01));
      const clean = buildDevice(host, { ...state, wire: "none" });
      assert.equal(clean.model.wires.length, 0);
      assert.equal(clean.model.nodes.has("trail"), false);
      const down = buildDevice(host, { ...state, pressed });
      assert.notDeepEqual(down.glb().bytes, rest.glb().bytes);
      for (const style of ["thin", "thick"] as const) {
        assert.notEqual(down.svg(style), rest.svg(style));
        assert.ok(down.svg(style).length < 14 * 1024);
      }
      assert.ok(down.glb().bytes.length < 300 * 1024);
    }
  });
}
