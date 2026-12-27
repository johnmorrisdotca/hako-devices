import { Vector3 } from "three";
import { WII_U_WIRES } from "../../wii-u-moving.ts";
import type { Lay } from "../placing.ts";
import { bar, cable, facing, type Gadget, inset, type Piece, place, type Point, roundRect, sheet, solid, trailing } from "../solid.ts";
import { layWire } from "../wire.ts";
import { plugA, tub } from "./usb-parts.ts";
import { fine } from "./wii-u-controls.ts";

type Frame = ReturnType<typeof place>;
const ends = (at: Frame, w: number, h: number, long: number): Piece[] => [
  bar("plastic-grey", w, h, long, 1.3, at.clone().multiply(place(0, 0, -long / 2)), { plain: true }, 1),
  bar("plastic-grey", 5.6, 5, 8, 0.8, at.clone().multiply(place(0, 0, -long - 4)), { plain: true }, 1),
  ...[1, 3, 5, 7].map(d => bar("plastic-charcoal", 5.65, 5.05, 0.5, 0.2, at.clone().multiply(place(0, 0, -long - d)), fine, 1)),
];

function mini(at: Frame): Piece[] {
  const outer: Point[] = [[-3.75, 1.4], [-3.75, -0.6], [-2.6, -1.4], [2.6, -1.4], [3.75, -0.6], [3.75, 1.4]];
  const inner = inset(outer, 0.25);
  return [
    ...ends(at, 11.6, 6.2, 16),
    solid("steel", tub(outer, inner, 8, 7.5), at, { weight: 0.55, plain: true }),
    sheet("hole", inner, at.clone().multiply(place(0, 0, 8)), { only: "drawing", weight: 0 }),
    sheet("hole", inner, at.clone().multiply(place(0, 0, 0.6)), fine),
    bar("plastic-char", 5, 0.65, 7.5, 0, at.clone().multiply(place(0, -0.26, 4)), fine),
    ...[-2, -1, 0, 1, 2].map(x => sheet("gold", roundRect(0.4, 3.5, 0.1, 1),
      at.clone().multiply(facing.top(x, 0.08, 5.7)), fine)),
  ];
}

export function proCable(lay?: Lay): Gadget {
  const run = WII_U_WIRES["wii-u-pro-cable"];
  const a = lay?.plug ?? place(-46, 3.1, 39);
  const b = place(46, 4, 39);
  const point = (at: Frame, z: number) => new Vector3(0, 0, z).applyMatrix4(at).toArray();
  const from = point(a, -24);
  const tip = point(a, 0);
  const lead = layWire({
    from, out: [from[0] - tip[0], from[2] - tip[2]], to: point(b, -31), into: [0, 1],
    coil: lay?.coil ?? [0, -25], length: run.length, thick: run.thick,
  });
  return { pieces: [
    cable("plastic-grey", lead, run.thick), ...mini(a),
    ...plugA(b), ...ends(b, 15.6, 8, 23),
  ] };
}

// The Japanese two-pin adapter has a separate moulding at each end.
// The secondary lead uses the same small socket on the cradle and pad.
export function gameAdapter(lay?: Lay): Gadget {
  const run = WII_U_WIRES["wii-u-gamepad-adapter"];
  const at = lay?.plug ?? place(-68, 3, 46);
  const point = (z: number) => new Vector3(0, 0, z).applyMatrix4(at).toArray();
  const start = point(-24);
  const end = point(0);
  const lead = layWire({
    from: start, out: [start[0] - end[0], start[2] - end[2]], to: [-57.5, 13, 0], into: [1, 0],
    coil: lay?.coil ?? [-72, -66], length: run.length, thick: run.thick,
  });
  const plug = place(83, 8, 52);
  const mains = layWire({
    from: [57.5, 13, 0], out: [1, 0], to: [83, 8, 31], into: [0, 1],
    coil: [98, -49], length: 900, thick: 4.5,
  });
  return { pieces: [
    cable("plastic-grey", lead, run.thick), cable("plastic-grey", mains, 4.5),
    bar("plastic-grey", 99, 27, 34, 2.5, place(0, 13.5, 0), { plain: true }, 1),
    ...trailing([
    ...[-1, 1].map(side => bar("plastic-grey", 8, 6.2, 6.2, 1.1, place(side * 53.5, 13, 0), fine, 1)),
    ...ends(at, 11.7, 6.1, 16),
    bar("plastic-char", 8.2, 3.6, 6.8, 0.45, at.clone().multiply(place(0, 0, 3.4)), { plain: true }, 1),
    ...[-2.2, 2.2].map(x => sheet("gold", roundRect(1.35, 1.45, 0.2, 1), at.clone().multiply(place(x, 0, 6.8)), fine)),
    bar("plastic-grey", 23, 16, 21, 2.5, plug.clone().multiply(place(0, 0, -10.5)), { plain: true }, 1),
    ...[-6.35, 6.35].map(x => bar("steel", 1.4, 6.3, 16, 0.3, plug.clone().multiply(place(x, 0, 8)), { plain: true }, 1)),
    ]),
  ] };
}

// WUP-002 has a wider, keyed two-pole plug and a larger transformer.
export function consoleAdapter(lay?: Lay): Gadget {
  const run = WII_U_WIRES["wii-u-ac-adapter"];
  const at = lay?.plug ?? place(-99, 5.5, 52);
  const from = new Vector3(0, 0, -32).applyMatrix4(at).toArray();
  const tip = new Vector3().setFromMatrixPosition(at).toArray();
  const lead = layWire({
    from, out: [from[0] - tip[0], from[2] - tip[2]], to: [-84, 22, 0], into: [1, 0],
    coil: lay?.coil ?? [-112, -80], length: run.length, thick: run.thick,
  });
  const mains = layWire({
    from: [84, 22, 0], out: [1, 0], to: [103, 9, 44], into: [0, 1],
    coil: [118, -65], length: 1000, thick: 5,
  });
  const plug = place(103, 9, 68);
  return { pieces: [
    bar("plastic-grey", 148, 45, 70, 3.4, place(0, 22.5, 0), { plain: true }, 1),
    cable("plastic-grey", lead, run.thick), cable("plastic-grey", mains, 5),
    ...trailing([
      ...[-1, 1].map(s => bar("plastic-grey", 10, 9, 9, 1.4, place(79 * s, 22, 0), fine, 1)),
      ...ends(at, 18, 12, 24),
      bar("pad-gold", 13.6, 9, 10, 0.6, at.clone().multiply(place(0, 0, 5)), { plain: true }, 1),
      ...[-3.5, 3.5].map(x => sheet("hole", roundRect(3, 3, 1.4, 3), at.clone().multiply(place(x, 0, 10)), fine)),
      bar("plastic-grey", 24, 18, 24, 2.5, plug.clone().multiply(place(0, 0, -12)), { plain: true }, 1),
      ...[-6.35, 6.35].map(x => bar("steel", 1.4, 6.3, 16, 0.3, plug.clone().multiply(place(x, 0, 8)), { plain: true }, 1)),
    ]),
  ] };
}
