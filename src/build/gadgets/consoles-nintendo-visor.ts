import type { DeviceState } from "../../moving.ts";
import { doorOf, type Doored, opens } from "../doors.ts";
import { filleted } from "../forms.ts";
import type { Vec3 } from "../kit.ts";
import type { Lay } from "../placing.ts";
import { bar, circle, dots, facing, grid, inset, moveAll, type Piece, place, type Point, pushed, roundRect, sheet, skin, solid, stood, stud, turned, wire } from "../solid.ts";
import { fascia } from "./cartridge-shell.ts";

const black = "console-coal";
const red = "visor-red";
const key = "virtual-boy";

function stand(): Piece[] {
  const joint = filleted([[-14, -5, 3], [-8, -10, 3], [9, -10, 3], [15, -4, 3], [13, 6, 4], [5, 9, 3], [-8, 9, 3], [-14, 5, 3]], 1);
  const leg = (s: number): Piece[] => {
    const rail: Vec3[] = [[s * 7, 116, 6], [s * 91, 6, 38], [s * 95, 2.5, 37], [s * 96, 2.5, 31], [s * 96, 5.6, -101]];
    const gusset = filleted([[-6, 2, 1], [30, 2, 1], [19, 42, 1], [8, 10, 6], [-6, 6, 2]], 1);
    return [
      wire("console-night", rail, 2.1, { weight: 0.8 }, 12, 6),
      wire(black, [[s * 47, 64, 21], [s * 75, 27, 32]], 3.9, { weight: 0.65 }, 1, 6),
      pushed("console-night", gusset, 6, 0.8, facing.left(s * 93 + 3, 2, 0), { weight: 0.8, plain: true }, 1),
      bar(black, 9, 7, 41, 1.6, place(s * 96, 3.5, 3), { weight: 0.7, plain: true }, 1),
      turned("rubber", [[3.3, 0], [5.6, 13], [5, 16], [3.7, 17]], place(s * 96, 5.6, -95, -90), { weight: 0.7, plain: true }, 8, 5),
    ];
  };
  return [
    ...[-1, 1].flatMap(leg),
    pushed(black, joint, 19, 1.6, facing.front(0, 117, -4), { weight: 1, plain: true }, 1),
    bar("console-night", 16, 26, 11, 1.7, place(0, 136, 3), { weight: 1, plain: true }, 1),
    bar(black, 29, 10, 21, 1.9, place(0, 143, 3), { weight: 1, plain: true }, 1),
    bar(black, 23, 25, 24, 1.6, place(0, 159, 3), { weight: 1, plain: true }, 1),
    stud("plastic-char", 9, 22, 1, facing.right(7, 155, 3), { weight: 0.8, plain: true }, 8),
    bar(black, 8, 13, 21, 1.4, place(29, 155, 3), { weight: 0.7, plain: true }, 1),
  ];
}

function visor(): Piece[] {
  const corners = [
    [-104, -9, 29], [-91, -36, 17], [-66, -47, 15], [-39, -51, 10],
    [-9, -52, 5], [0, -47, 4], [9, -52, 5], [39, -51, 10],
    [66, -47, 15], [91, -36, 17], [104, -9, 29], [104, 47, 5],
    [78, 50, 4], [70, 46, 2], [25, 46, 2], [16, 37, 3],
    [-16, 37, 3], [-25, 46, 2], [-70, 46, 2], [-78, 50, 4], [-104, 47, 5],
  ] as const;
  const rings = (plan: Point[]) => (y: number, by: number, arch: number, taper = 0): Vec3[] =>
    inset(plan, by).map(([x, a]) => [x, y + arch * Math.max(0, 1 - Math.abs(x) / 16) * Math.max(0, -a / 48), -a + taper * Math.min(1, Math.max(0, -a / 42))]);
  const ring = rings(filleted(corners, 2));
  const outline = rings(filleted(corners, 1));
  const cheek = filleted([[-43, 0, 1], [43, 0, 2], [42, 17, 1], [21, 30, 2], [3, 34, 2], [-27, 27, 5], [-43, 20, 1]], 1);
  return [
    solid(black, skin([ring(188, 2, 8), ring(189, 0.6, 8), ring(190, 0, 8), ring(197, 0, 8)], 48), place(), {
      weight: 1.3,
      plain: true,
      line: skin([outline(188, 1, 8), outline(197, 0, 8)]),
    }),
    solid(red, skin([ring(197, 0.5, 8), ring(198, 0, 8), ring(206, 0, 8), ring(208, 0.8, 8), ring(209, 2.1, 8)], 48), place(), { only: "mesh" }),
    solid(red, skin([ring(208, 2.4, 8), ring(210, 2, 7.5), ring(242, 4, 0, 5), ring(244, 5, 0, 5), ring(245, 6.2, 0, 5)], 48), place(), {
      weight: 1.6,
      crease: 60,
      line: skin([outline(197, 0, 8), outline(208, 0, 8), outline(245, 5, 0, 5)], 45),
    }),
    ...[-1, 1].flatMap((s) => [
      pushed(black, cheek, 3, 1, facing.left(s * 103 + 1.5, 194, -6), { weight: 0.9, plain: true }, 1),
      pushed("plastic-charcoal", roundRect(22, 11, 5, 2), 4.2, 1.6, facing.left(s * 105 + 2.1, 208, -31), { weight: 0.7, plain: true }, 1),
      ...Array.from({ length: 3 }, (_, i) => bar("plastic-char", 2, 1.6, 14, 0.5, place(s * 104, 216 + i * 4.8, -38), { only: "mesh" }, 1)),
      bar(red, 42, 5, 19, 1.8, place(s * 54, 246, -4), { weight: 0.7, plain: true }, 1),
    ]),
    stood(red, roundRect(67, 59, 17, 2), 6, 1.8, place(0, 244, -5), { weight: 0.9, plain: true }, 1),
  ];
}

function eyes(): Piece[] {
  const shade = filleted([
    [-87, 0, 23], [-77, -19, 13], [-53, -24, 12], [-21, -22, 6], [0, -9, 4],
    [21, -22, 6], [53, -24, 12], [77, -19, 13], [87, 0, 23], [77, 19, 15],
    [57, 24, 12], [0, 22, 11], [-57, 24, 12], [-77, 19, 15],
  ], 2);
  const shadeAt = facing.back(0, 218, -42);
  const ring = (z: number, by: number): Vec3[] => inset(shade, by).map(([x, y]) => [x, y, z + Math.abs(x) * 0.09]);
  const rim = (x: number) => {
    const at = facing.back(x, 218, -48);
    const aperture = roundRect(33, 21, 7, 2);
    const frame = roundRect(46, 31, 11, 2);
    return [
      ...moveAll(at, fascia("plastic-char", frame, [aperture], 5)),
      sheet("plastic-char", frame, at, { only: "drawing", weight: 0.6 }),
      sheet("hole", aperture, at.clone().multiply(place(0, 0, -5)), { only: "mesh" }),
      pushed("visor-glass", inset(aperture, 1.4), 1.2, 0.5, at.clone().multiply(place(0, 0, -5)), { only: "mesh" }, 1),
      sheet("visor-glass", aperture, at, { only: "drawing", weight: 0.5, lift: 0.1 }),
      sheet("led-red", roundRect(22, 10, 3, 1), at.clone().multiply(place(0, 0, -3.8)), { weight: 0, only: "mesh" }),
    ];
  };
  return [
    solid("rubber", skin([ring(0, 4), ring(16, 0), ring(22, 2), ring(24, 5), ring(24, 8), ring(21, 10), ring(0, 12)], 55, [false, false]), shadeAt, {
      weight: 1.4,
      plain: true,
      line: skin([ring(0, 4), ring(24, 5), ring(0, 12)], 50, [false, false]),
    }),
    sheet("hole", inset(shade, 10), shadeAt, { weight: 0.6 }),
    ...rim(-32),
    ...rim(32),
  ];
}

function underside(): Piece[] {
  const bottom = (x: number, z: number, y = 188) => facing.bottom(x, y, z);
  const screws = [[-43, -28], [-33, -28], [33, -28], [43, -28], [-43, 22], [43, 22]];
  const slot = roundRect(78, 8.4, 1, 1);
  const plate = filleted([[-54, -39, 6], [54, -39, 6], [54, 30, 7], [38, 30, 4], [32, 23, 3], [-32, 23, 3], [-38, 30, 4], [-54, 30, 7]], 1);
  const socketAt = bottom(-81, 13, 185);
  return [
    ...[-1, 1].map((s) => bar("console-night", 42, 7, 33, 1.6, place(s * 72, 185, -14), { weight: 0.8, plain: true }, 1)),
    pushed(black, plate, 14, 1.6, bottom(0, 0, 189), { weight: 1.3, plain: true }, 1),
    bar("plastic-charcoal", 36, 3, 28, 1.4, place(0, 174, -23), { only: "mesh" }, 1),
    dots("hole", 3.4, [screws.map(([x, z]): Point => [x, z])], bottom(0, 0, 175), { seg: 8, only: "mesh" }),
    dots("steel", 2, [screws.map(([x, z]): Point => [x, z])], bottom(0, 0, 174.8), { seg: 6, only: "mesh" }),
    ...[-1, 1].map((s) => bar(black, 10, 14, 22, 1.4, place(s * 45, 181, 34), { plain: true }, 1)),
    ...moveAll(bottom(0, 32, 175), fascia(black, roundRect(81, 15, 1.6, 1), [slot], 12)),
    sheet("hole", slot, bottom(0, 32, 187), { only: "mesh" }),
    sheet("hole", slot, bottom(0, 32, 175), { only: "drawing" }),
    bar("console-stone", 70, 2, 2, 0.6, place(0, 186, 32), { only: "mesh" }, 1),
    ...moveAll(socketAt, fascia("plastic-char", roundRect(22, 14, 1.6, 1), [roundRect(18, 10, 2.5, 1)], 2.4)),
    pushed("plastic-charcoal", roundRect(15, 8, 2.6, 1), 1.6, 0.6, bottom(-81, 13, 187.4), { weight: 0.5, plain: true }, 1),
    dots("hole", 1.35, grid(3, 2, 4, 3.6), bottom(-81, 13, 185.8), { seg: 6, only: "mesh" }),
    ...moveAll(bottom(-69, 28, 185), fascia("plastic-char", roundRect(16, 9, 1, 1), [roundRect(12, 5, 0.8, 1)], 2.4)),
    sheet("hole", roundRect(12, 5, 0.8, 1), bottom(-69, 28, 187.4), { only: "mesh" }),
    ...moveAll(bottom(66, 24, 186), fascia("plastic-char", circle(4.8, 8), [circle(2.2, 8)], 2)),
    sheet("hole", circle(2.2, 8), bottom(66, 24, 188), { only: "mesh" }),
    bar("hole", 15, 1.6, 5, 0.7, place(86, 187.5, 20), { only: "mesh" }, 1),
  ];
}

export function virtualBoy(_lay?: Lay, state?: DeviceState): Doored {
  const dial = (name: string, pieces: Piece[]) => doorOf(key, name, state, { pieces });
  const panels = [
    dial("focus", [
      turned("plastic-grey", [[12, 0], [13, 0.8], [13, 2.6], [12, 3.5]], place(0, 250, 9), { weight: 0.7, plain: true }, 12, 6),
      bar("console-slate", 23, 6, 6, 1.2, place(0, 256, 9), { weight: 0.7, plain: true }, 1),
    ]),
    dial("spacing", [
      pushed("plastic-grey", roundRect(41, 16, 4, 1), 5.6, 1.6, facing.top(0, 250, -13), { weight: 0.7, plain: true }, 1),
      bar("console-stone", 4, 4, 16, 1, place(0, 257, -13), { plain: true }, 1),
    ]),
    dial("volume", [
      stud("console-slate", 7, 4.4, 0.7, facing.front(86, 188, 17.8), { weight: 0.6, plain: true }, 8),
    ]),
  ];
  const live = panels.some(({ name }) => opens(state, name));
  return {
    ...(live ? { doors: panels } : {}),
    pieces: [
      ...stand(),
      ...visor(),
      ...eyes(),
      ...underside(),
      ...(!live ? panels.flatMap(({ pieces }) => pieces) : []),
    ],
  };
}
