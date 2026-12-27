import { Vector3 } from "three";
import { WII_U_WIRES } from "../../wii-u-moving.ts";
import type { Lay } from "../placing.ts";
import { bar, cable, facing, type Gadget, inset, type Piece, place, type Point, roundRect, sheet, solid } from "../solid.ts";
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
