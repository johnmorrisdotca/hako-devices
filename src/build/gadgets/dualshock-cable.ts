// The separate lead supplied with the console. Its small plug meets the
// controller, while the full-size plug lies beside the coil.
import * as THREE from "three";
import { DUALSHOCK_WIRES } from "../../dualshock-moving.ts";
import type { Lay } from "../placing.ts";
import { bar, cable, facing, inset, type Gadget, type Piece, place, type Point, roundRect, sheet, solid } from "../solid.ts";
import { layWire } from "../wire.ts";
import { detail } from "./playstation-controls.ts";
import { plugA, tub } from "./usb-parts.ts";

function small(at: THREE.Matrix4, micro: boolean): Piece[] {
  const outer: Point[] = micro ? [[-3.4, 0.9], [-3.4, -0.45], [-2.9, -0.9], [2.9, -0.9], [3.4, -0.45], [3.4, 0.9]]
    : [[-3.75, 1.4], [-3.75, -0.6], [-2.6, -1.4], [2.6, -1.4], [3.75, -0.6], [3.75, 1.4]];
  const inner = inset(outer, 0.25);
  const nose = micro ? 6 : 8;
  const face = at.clone().multiply(place(0, 0, nose));
  return [
    bar("plastic-black", 11.6, 6.2, 16, 1.3, at.clone().multiply(place(0, 0, -8)), { weight: 0.65, plain: true }, 1),
    bar("rubber", 5.6, 4.6, 8, 1, at.clone().multiply(place(0, 0, -20)), { weight: 0.45, plain: true }, 1),
    solid("steel", tub(outer, inner, nose, nose - 0.5), at, { weight: 0.55, plain: true }),
    sheet("hole", inner, face, { only: "drawing", weight: 0 }),
    sheet("hole", inner, at.clone().multiply(place(0, 0, 0.6)), detail),
    bar("plastic-char", 5, 0.65, nose - 0.5, 0, at.clone().multiply(place(0, -0.26, nose / 2)), detail),
    ...[-2, -1, 0, 1, 2].map((x) => sheet("pad-gold", roundRect(0.4, 3.5, 0.1, 1),
      at.clone().multiply(facing.top(x, 0.08, nose - 2.3)), detail)),
  ];
}

function chargingCable(key: string, micro: boolean, lay?: Lay): Gadget {
  const run = DUALSHOCK_WIRES[key];
  const smallEnd = lay?.plug ?? place(-46, 3.1, 39);
  const largeEnd = place(46, 4, 39);
  const point = (at: THREE.Matrix4, z: number) => new THREE.Vector3(0, 0, z).applyMatrix4(at).toArray();
  const way = point(smallEnd, 0);
  const from = point(smallEnd, -24);
  const lead = layWire({
    from, out: [from[0] - way[0], from[2] - way[2]], to: point(largeEnd, -33), into: [0, 1],
    coil: lay?.coil ?? [0, -25], length: run.length, thick: run.thick,
  });
  return { pieces: [
    cable("rubber", lead, run.thick),
    ...small(smallEnd, micro),
    ...plugA(largeEnd, { tongue: "plastic-black" }),
    bar("plastic-black", 15.6, 8, 23, 1.4, largeEnd.clone().multiply(place(0, 0, -11.5)), { weight: 0.65, plain: true }, 1),
    bar("rubber", 6.4, 5.5, 10, 1.2, largeEnd.clone().multiply(place(0, 0, -28)), { weight: 0.45, plain: true }, 1),
  ] };
}

export const ps4Cable = (lay?: Lay) => chargingCable("playstation-4-usb-cable", true, lay);
export const ps3Cable = (lay?: Lay) => chargingCable("playstation-3-usb-cable", false, lay);
