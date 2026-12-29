import assert from "node:assert/strict";
import { Box3, Vector3 } from "three";
import { test } from "vitest";
import { GADGETS, OBJECTS } from "../src/build/gadgets/index.ts";
import { buildDevice } from "../src/build/index.ts";
import { place } from "../src/build/solid.ts";
import { wireLength } from "../src/build/wire.ts";
import { CABLE_ROWS, CABLE_TAKES, type CableEnd } from "../src/cables-moving.ts";
import { plugOf, WIRES } from "../src/moving.ts";

// Opening widths and heights in mm from the standard, not checked.
const openings: Record<CableEnd, readonly [number, number]> = {
  "usb-a": [12.5, 5.1],
  "usb-b": [8.45, 7.8],
  "usb-c": [8.34, 2.56],
  "micro-usb": [6.9, 1.85],
  "mini-usb": [6.9, 3.1],
  lightning: [6.8, 1.6],
  "dock-30": [21.5, 2.4],
  hdmi: [14, 4.55],
  ethernet: [11.7, 8],
  "firewire-400": [11, 5.5],
  "db-25": [38.38, 7.9],
  "scsi-50": [60, 9],
  "centronics-36": [47, 9],
  vga: [16.33, 7.9],
  "dvi-d": [28.7, 11.4],
  "dvi-i": [28.7, 11.4],
  // the ring round a mini-DIN core is 0.91 of the 9.5 socket across
  adb: [8.645, 8.645],
  "mini-din-8": [8.645, 8.645],
  ps2: [8.645, 8.645],
  "s-video": [8.645, 8.645],
  rca: [8.3, 8.3],
  scart: [47.2, 16.5],
  toslink: [6.6, 6.6],
  "mains-c14": [27.4, 19.8],
  "mains-c13": [27.4, 19.8],
};

for (const [key, , first, second] of CABLE_ROWS) {
  test(`${key} builds at its full length and gives the same small file twice`, () => {
    const built = buildDevice(key);
    assert.equal(built.model.wires.length, 1);
    assert.ok(Math.abs(wireLength(built.model.wires[0]) - WIRES[key].length) < 0.1);
    const { bytes } = built.glb();
    assert.ok(bytes.byteLength < 307200, `${key} has ${bytes.byteLength} bytes`);
    assert.deepEqual(bytes, buildDevice(key).glb().bytes);
  });

  const ends = first === second ? [first] : [first, second];
  for (const kind of ends) {
    const id = kind === first ? key : `${key}-${kind}`;
    test(`${id} fits the ${kind} opening at the shoulder`, () => {
      assert.ok(CABLE_TAKES[kind]?.includes(id));
      assert.deepEqual(plugOf(id), { at: [0, 0, 0], into: [0, 0, 1], up: [0, 1, 0], wired: true });
      const make = GADGETS[id] ?? OBJECTS[id];
      const nose = new Box3();
      const point = new Vector3();
      for (const piece of make({ plug: place() }).pieces) {
        if (piece.is !== "solid" || piece.trails || piece.only === "drawing" || piece.mesh.userData.screw) continue;
        const positions = piece.mesh.getAttribute("position");
        for (let i = 0; i < positions.count; i++) {
          point.fromBufferAttribute(positions, i).applyMatrix4(piece.at);
          if (point.z > 0.001) nose.expandByPoint(point);
        }
      }
      const [width, height] = openings[kind];
      const size = nose.getSize(new Vector3());
      assert.ok(size.z > 0);
      for (const gap of [width - size.x, height - size.y]) {
        assert.ok(gap >= 0.099 && gap <= 0.301, `${id} has ${gap} mm clearance`);
      }
    });
  }
}
