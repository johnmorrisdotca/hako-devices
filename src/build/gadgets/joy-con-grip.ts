// The grip shipped with the 2017 console. Two rails hold the same parts as
// the tablet. The handles turn away from the plate and flare towards their feet.
import type { DeviceState } from "../../moving.ts";
import type { Doored } from "../doors.ts";
import type { Vec3 } from "../kit.ts";
import type { Lay } from "../placing.ts";
import { atDepth, circle, facing, inset, moveAll, type Piece, place, type Point, pushed, roundRect, sheet, skin, solid } from "../solid.ts";
import { corners } from "./handhelds.ts";
import { attachControls, leftJoyCon, rightJoyCon } from "./joy-con.ts";
import { channels } from "./switch.ts";

const fine = { weight: 0, only: "mesh" } as const;
const shell = "plastic-char";
const dark = "matte-black";

export function joyPair(): Doored {
  return { pieces: [
    ...moveAll(place(-24.5, 0, 0), leftJoyCon().pieces),
    ...moveAll(place(24.5, 0, 0), rightJoyCon().pieces),
  ] };
}

function handle(side: number): Piece {
  // Horizontal sections across the handle, from its bottom to its top.
  const levels = [
    [0.2, 56, -17, 2, 2], [1.2, 56, -17.6, 6.6, 7], [4, 56, -18.6, 10.7, 11.5],
    [9, 56, -19.2, 14, 13.1], [16, 56, -19.6, 15.7, 13.55], [24, 56, -19, 16, 13.1],
    [37, 55.8, -17.5, 16.1, 12.3], [56, 54.9, -15.7, 15.5, 11.5], [70, 53.6, -14.4, 14.7, 10.6],
    [78, 52.2, -13.5, 13.6, 10.1], [84, 50.6, -13, 11.8, 8.1], [88, 49.2, -12.8, 9.3, 6.5], [90, 49, -12.8, 6.1, 4.1], [91, 49, -12.8, 1.5, 1.6],
  ];
  const ring = ([y, x, z, a, b]: number[]): Vec3[] => circle(1, 20).map(([u, v]) => [side * x + u * a, y, z + b * v]);
  const run = levels.map(ring);
  return solid(dark, skin(run, 60), place(), {
    weight: 1.3, plain: true, line: skin([0, 2, 4, 6, 8, 10, 13].map((i) => run[i]), 55),
  });
}

function bridge(): Piece[] {
  const plate = corners(-17.6, 17.6, 0.4, 101.4, [1.7, 1.7, 1.7, 1.7], 4);
  const panel = (z: number, by: number) => atDepth(inset(plate, by), z);
  const cross = corners(-52, 52, 48, 80, [8, 8, 9, 9], 5);
  const spine = (z: number, by: number) => atDepth(inset(cross, by), z);
  const holes: Point[] = [[-9.4, 5.5], [9.4, 5.5], [-9.4, 95.8], [9.4, 95.8]];
  return [
    solid(shell, skin([panel(-6.8, 2), panel(-5.5, 0.4), panel(-3.8, 0), panel(4.4, 0), panel(6.4, 1.1), panel(6.95, 2)], 40), place(), {
      weight: 1.1, line: skin([panel(-6.8, 1), panel(6.95, 0.8)]),
    }),
    ...channels(20.5, 101.5),
    solid(dark, skin([spine(-24, 6.4), spine(-23.4, 3.2), spine(-21.4, 1), spine(-18.5, 0), spine(-11, 0), spine(-6.6, 2)], 60), place(), { plain: true, weight: 0.9 }),
    ...holes.map(([x, y]) => sheet("hole", circle(1.35, 12), facing.back(x, y, -6.8), fine)),
    pushed("plastic-grey", roundRect(11, 9, 4, 3), 0.65, 0.26, facing.back(0, 94, -6.8), fine, 1),
    sheet("hole", roundRect(7.2, 5.4, 2.6, 3), facing.back(0, 94, -7.45), fine),
    ...[-1, 1].flatMap((s) => [43, 47, 51, 55].map((y) =>
      sheet("hole", roundRect(1.7, 1.7, 0.3, 1), facing.front(s * 14.5, y, 6.95), fine))),
  ];
}

export function joyGrip(_lay?: Lay, state?: DeviceState): Doored {
  return attachControls("nintendo-switch-joy-con-grip", { pieces: [handle(-1), handle(1), ...bridge()] }, state);
}
