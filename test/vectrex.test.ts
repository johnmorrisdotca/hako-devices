import assert from "node:assert/strict";
import { test } from "vitest";
import { assembleBase, finish } from "../src/build/assemble.ts";
import { GADGETS } from "../src/build/gadgets/index.ts";
import { wireLength } from "../src/build/wire.ts";
import type { FitReport } from "../src/fit.ts";
import { type DeviceState, settled, stateOf } from "../src/moving.ts";
import { VECTREX_WIRES } from "../src/vectrex-moving.ts";

const host = "vectrex";
const pad = "vectrex-controller";

// Use the same assembly and guest placement as a catalogue device.
function draft(key: string, state?: DeviceState) {
  assert.ok(GADGETS[key]);
  const description = { base: key };
  const report: FitReport = { ok: true, issues: [], stack: null, turn: 0, size: null };
  return finish(description, report, assembleBase(description, report, settled(key, stateOf(state))));
}

test("the Vectrex panel leaves its bay for either port and returns with the same lead", () => {
  const original = draft(host);
  const refitted = draft(host, { with: { storage: pad } });
  assert.deepEqual(refitted.glb().bytes, original.glb().bytes);
  for (const style of ["thin", "thick"] as const) assert.equal(refitted.svg(style), original.svg(style));
  const cable = (built: typeof original, count: number) => {
    assert.equal(built.model.wires.length, count);
    for (const wire of built.model.wires)
      assert.ok(Math.abs(wireLength(wire) - VECTREX_WIRES[pad].length) < VECTREX_WIRES[pad].length * 0.02);
  };
  cable(draft(pad), 1);
  cable(draft(host, { with: { storage: "none" } }), 0);
  for (const storage of [0, 0.5, 1]) {
    const folded = draft(host, { open: { storage } });
    cable(folded, 1);
    assert.deepEqual(folded.model.wires[0].at(-1)?.map(Math.round), [45, 55, 74]);
  }
  for (const port of ["controller-1", "controller-2"]) {
    const withPad = { storage: pad, [port]: pad };
    cable(draft(host, { with: withPad }), 1);
    cable(draft(host, { with: withPad, wire: "none" }), 0);
  }
  const full = draft(host, { with: {
    storage: "none", "controller-1": pad, "controller-2": pad, cartridge: "vectrex-cartridge",
  }, live: true });
  cable(full, 2);
  // its controllers carry their maker's name, which does not fit under 300 KB with everything plugged in
  assert.ok(full.glb().bytes.length < 330_000);
  for (const style of ["thin", "thick"] as const) assert.ok(full.svg(style).length < 14 * 1024);
});

test("the Vectrex shaft pivots from its foot towards all four edges of the sloping panel", () => {
  const build = (pressed: string[]) => draft(pad, { live: true, pressed }).model.nodes.get("press")?.parts.get("steel")?.[0].getAttribute("position");
  const rest = build([]);
  assert.ok(rest);
  const top = Array.from({ length: rest.count }, (_, i) => i).filter((i) => rest.getY(i) > 38.3);
  assert.ok(top.length);
  const centre = (positions: typeof rest, axis: number) =>
    top.reduce((sum, i) => sum + positions.getComponent(i, axis), 0) / top.length;
  for (const [name, axis, sign] of [["left", 0, -1], ["right", 0, 1], ["up", 2, -1], ["down", 2, 1]] as const) {
    const tilted = build([name]);
    assert.ok(tilted);
    const shift = centre(tilted, axis) - centre(rest, axis);
    assert.ok(Math.abs(shift - sign * 5.83) < 0.15, name);
    for (let i = 0; i < rest.count; i++) {
      const radius = (p: typeof rest) => Math.hypot(p.getX(i) + 49, p.getY(i) - 20.351, p.getZ(i) + 0.027);
      assert.ok(Math.abs(radius(rest) - radius(tilted)) < 0.02, name);
    }
  }
});
