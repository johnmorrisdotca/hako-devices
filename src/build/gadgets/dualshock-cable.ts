// The separate lead supplied with the console. Its small plug meets the
// controller, while the full-size plug lies beside the coil.
import * as THREE from "three";
import { DUALSHOCK_WIRES } from "../../dualshock-moving.ts";
import type { Lay } from "../placing.ts";
import { bar, cable, type Gadget, place } from "../solid.ts";
import { layWire } from "../wire.ts";
import { small } from "./small-usb-plug.ts";
import { plugA } from "./usb-parts.ts";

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
