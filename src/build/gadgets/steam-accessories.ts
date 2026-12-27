// Parts supplied with the 2015 pad. The straight USB lead fits the controller
// and the weighted receiver base. Their sizes are estimated against the plugs.
import { Vector3 } from "three";
import { STEAM_WIRES } from "../../steam-moving.ts";
import type { Lay } from "../placing.ts";
import { bar, cable, circle, facing, type Gadget, inset, type Piece, place, roundRect, sheet, solid, trailing, turned } from "../solid.ts";
import { layWire } from "../wire.ts";
import { microMouth, microSocket } from "./dualshock-controls.ts";
import { layer, plate } from "./flat-shell.ts";
import { fine, sides } from "./steam-controls.ts";
import { plugA, tub } from "./usb-parts.ts";

export function receiver(): Gadget {
  const at = facing.front(0, 3.8, 5);
  return { pieces: [
    bar("plastic-black", 17.4, 7.6, 22, 1.1, place(0, 3.8, -6), { plain: true }, 2),
    ...plugA(at, { tongue: "plastic-black" }),
    sheet("hole", roundRect(15.7, 6.4, 1.2, 3), facing.back(0, 3.8, -17), fine),
    sheet("matte-black", roundRect(15.1, 5.8, 1, 3), facing.back(0, 3.8, -17), { ...fine, lift: 0.1 }),
  ] };
}

// A real opening for the USB-A nose, with a tongue on its lower side.
// The four tiny holes on the top lie between that slot and the curved end.
export function extension(): Gadget {
  const outer = plate(-11, -22, 11, 15, 2, 4);
  const slot = roundRect(13.1, 5.5, 0.45, 2).map(([x, y]) => [x, y - 14] as const);
  const top = facing.top(0, 8, 0);
  const port = facing.back(0, 7, -22);
  const body = solid("matte-black", layer(outer, 0, 13, [slot], [0, 0.65]), top, { plain: true, tint: true });
  const mouth = microMouth.map(([x, y]) => [x, y + 7] as const);
  const front = layer(plate(-11, 0, 11, 21, [1.6, 4, 4, 1.6]), 0, 7, [inset(mouth, -0.45)], [0.65, 0]);
  return { pieces: [
    body,
    bar("plastic-black", 22, 8, 37, 1.6, place(0, 4, 3.5), { plain: true }, 2),
    solid("matte-black", front, facing.front(0, 0, -22), { plain: true, tint: true, weight: 0.7 }),
    sheet("hole", slot, top, fine),
    bar("plastic-char", 11.3, 11, 0.75, 0, place(0, 14.2, 15.9), fine),
    ...[-3.4, -1.1, 1.1, 3.4].map(x => bar("gold", 0.8, 9.7, 0.1, 0, place(x, 14.1, 15.46), fine)),
    ...sides.flatMap(s => [-8, 7].map(z => sheet("hole", circle(0.51, 10), facing.top(6.3 * s, 21, z), fine))),
    sheet("hole", roundRect(9.4, 5, 0.65, 2), port, { only: "drawing", weight: 0.45 }),
    ...microSocket(port),
    bar("rubber", 20.2, 0.6, 41, 0.26, place(0, 0.3, 0), fine, 1),
  ] };
}

export function controllerCable(lay?: Lay): Gadget {
  const run = STEAM_WIRES["steam-controller-usb-cable"];
  const small = lay?.plug ?? place(-42, 3.2, 43);
  const large = place(43, 4.1, 43);
  const point = (z: number) => new Vector3(0, 0, z).applyMatrix4(small).toArray();
  const from = point(-24);
  const nose = point(0);
  const lead = layWire({
    from, out: [from[0] - nose[0], from[2] - nose[2]], to: [43, 4.1, 12], into: [0, 1],
    coil: lay?.coil ?? [0, -37], length: run.length, thick: run.thick,
  });
  const outer = inset(microMouth, 0.12);
  const inner = inset(outer, 0.24);
  const sleeve = (at: typeof small, width: number, high: number, length: number): Piece[] => [
    bar("plastic-black", width, high, length, 1.3, at.clone().multiply(place(0, 0, -length / 2)), { plain: true }, 1),
    bar("rubber", 5.6, 4.6, 8, 1.1, at.clone().multiply(place(0, 0, -length - 4)), { plain: true }, 1),
  ];
  return { pieces: [
    ...sleeve(small, 11.5, 6.3, 16),
    cable("rubber", lead, run.thick),
    ...trailing([
      solid("steel", tub(outer, inner, 6, 5.6), small, { plain: true, weight: 0.55 }),
      sheet("hole", inner, small.clone().multiply(place(0, 0, 6)), { only: "drawing", weight: 0 }),
      sheet("hole", inner, small.clone().multiply(place(0, 0, 0.6)), fine),
      bar("plastic-black", 5, 0.48, 5.3, 0, small.clone().multiply(place(0, -0.36, 3)), fine),
      ...[-2, -1, 0, 1, 2].map(x => sheet("gold", roundRect(0.4, 3.4, 0.1, 1), small.clone().multiply(facing.top(x, -0.1, 3.6)), fine)),
      ...sleeve(large, 15.4, 8.2, 23),
      ...plugA(large, { tongue: "plastic-black" }),
    ]),
  ] };
}

export function aaCell(): Gadget {
  const axis = place(0, 7.1, 0, 0, 0, -90);
  return { pieces: [
    turned("plastic-black", [[6.65, -24.9], [7.1, -24.5], [7.1, 23.8], [6.7, 23.9]], axis, { plain: true }, 24, 16),
    turned("shell-orange", [[7.12, 14], [7.12, 23.4], [6.8, 23.9]], axis, { plain: true }, 24, 16),
    turned("steel", [[6.5, -25], [6.45, -24.7]], axis, fine, 20),
    turned("steel", [[6.5, 23.9], [2.5, 24.05], [2.4, 25.2], [2.1, 25.4]], axis, fine, 20),
    sheet("steel", circle(6.5, 24), facing.right(24.05, 7.1, 0), { only: "drawing", weight: 0.5 }),
    turned("steel", [[2.4, 24.05], [2.4, 25.4]], axis, { only: "drawing", weight: 0.6, plain: true }, 20, 20),
  ] };
}
