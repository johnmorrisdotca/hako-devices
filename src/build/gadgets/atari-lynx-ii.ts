// The smaller 1991 Lynx. Size from Atari Gamer. The outline, the front, the back and the top edge follow photographs
// square to each; depths, key travels and the travel of the cell cover are estimates.
import { earphones } from "../bore.ts";
import { port } from "../ports.ts";
import type { DeviceState } from "../../moving.ts";
import { type Doored, doorOf, opens } from "../doors.ts";
import type { Material } from "../kit.ts";
import type { Lay } from "../placing.ts";
import { atDepth, circle, facing, inset, lit, type Piece, place, type Point, pushed, roundRect, sheet, skin, solid, stud, turned } from "../solid.ts";
import { button, dpad, letter } from "./controllers.ts";
import { both } from "./handhelds-wide.ts";
import { seam } from "./parts.ts";

const shell = "console-iron-deep";
const fine = { weight: 0, only: "mesh" } as const;
const front = (x: number, y: number, z = 14) => facing.front(x, y, z);
const back = (x: number, y: number, z = -22) => facing.back(x, y, z);

// half the outline from the front, mirrored: the low middle, the full ends and the top
const OUTLINE = both([
  [0, 4.4], [56, 4.4], [66, 4], [88, 1.6], [102, 0], [108, 0.4], [112.4, 2.8], [114.8, 9], [116.6, 26], [117.5, 54],
  [116.6, 80], [114.2, 94], [110.4, 102.6], [104.6, 106.8], [95, 108], [62, 105.8], [0, 105.8],
]);
const END: Point[] = [
  [62, 4.2], [88, 1.6], [102, 0], [108, 0.4], [112.4, 2.8], [114.8, 9], [116.6, 26], [117.5, 54], [116.6, 80],
  [114.2, 94], [110.4, 102.6], [104.6, 106.8], [95, 108], [62, 105.8],
];

function casing(): Piece[] {
  const ring = (z: number, by: number, shape: readonly Point[] = OUTLINE) => atDepth(inset(shape, by), z);
  const rings = [ring(-13, 2.4), ring(-11, 0.8), ring(-8, 0), ring(8, 0), ring(11, 0.9), ring(13, 2.4), ring(14, 4.6)];
  const grip = (shape: readonly Point[]) => {
    const at = (z: number, by: number) => atDepth(inset(shape, by), z);
    return solid(shell, skin([at(-31, 9), at(-29.6, 6), at(-26, 3), at(-20, 1.2), at(-12, 0.6)], 46), place(), { weight: 0.9, line: skin([at(-31, 9), at(-12, 0.6)]) });
  };
  return [
    solid(shell, skin(rings, 50), place(), { weight: 1.4, line: skin([ring(-13, 2.4), ring(-8, 0), ring(8, 0), ring(14, 4.6)]) }),
    // the line where the two halves meet
    solid("hole", skin([ring(-2.6, -0.06), ring(-2, -0.06)]), place(), fine),
    grip(END),
    grip(END.map(([x, y]): Point => [-x, y]).reverse()),
    // the flat of the back between the grips, with its raised plate and the two latches in it
    pushed(shell, roundRect(128, 100, 6, 4), 10, 1.4, back(0, 55, -12), { weight: 0.8 }, 3),
    pushed(shell, [[-59, -17], [59, -17], [50, 17], [-50, 17]], 2.2, 0.7, back(0, 62, -21.6), { weight: 0.7 }, 2),
    sheet("hole", roundRect(62, 19, 2, 2), back(0, 93, -22.05), { weight: 0.6 }),
    pushed("console-iron", roundRect(60, 2.4, 1, 2), 1.4, 0.4, back(0, 83.4, -21.6), fine, 1),
    ...[-44, 44].map((x) => sheet("hole", roundRect(3.6, 11, 1, 1), back(x, 60, -23.85), { weight: 0.4 })),
    ...[-72, 72].map((x) => sheet("console-slab", roundRect(13, 36, 0.8, 1), back(x, 72, -22.05), { weight: 0.35 })),
    ...[0, 1, 2, 3, 4, 5].map((i) => seam([[-4.6, 0], [4.6, 0]], 0.5, back(72, 64 + i * 4, -22.1), { mat: "console-mist", ...fine })),
    // the two soft strips the fingers rest on, one along each end of the back
    ...[-1, 1].map((s) => {
      const arc: Point[] = [[80, 38], [88, 37], [96, 52], [101, 70], [99, 90], [93, 103], [83, 104], [89, 88], [90, 70], [86, 52]];
      const shape = arc.map(([x, y]): Point => [-s * x, y]);
      const run = s > 0 ? [...shape].reverse() : shape;
      return pushed("plastic-gloss", run, 2.4, 1.1, place(0, 0, -30.2, 0, 180), { weight: 0.7, line: skin([atDepth(run, 0), atDepth(run, 1)]) }, 3);
    }),
  ];
}

const word = (mat: Material, text: string, x: number, y: number, high: number, z: number) => letter(mat, text, high, high * 0.2, front(x, y, z), { step: high * 0.9, only: "mesh" });

function display(): Piece[] {
  const panel: Point[] = [[-53.6, 5.6], [54.6, 5.6], [59.4, 18], [62.6, 54], [59.4, 90], [54.6, 104], [-53.6, 104], [-58.4, 90], [-61.6, 54], [-58.4, 18]];
  return [
    pushed("plastic-gloss", panel, 1.2, 0.6, front(0, 0, 13.8), { weight: 0.9 }, 2),
    // the lens over the screen stands proud with a rounded rim
    pushed("black-glass", roundRect(93, 70, 9, 6), 3, 1.8, front(5.4, 55, 14.6), { weight: 0.9, line: skin([atDepth(roundRect(93, 70, 9, 2), 1), atDepth(roundRect(93, 70, 9, 2), 3)]) }, 4),
    sheet("console-slab", roundRect(83, 58, 4, 4), front(5.4, 55.4, 17.64), fine),
    lit(76, 47.5, front(5, 55, 17.72), { radius: 0.4, pixels: [160, 102] }),
    word("rainbow-orange", "LYNX", 5, 97, 8, 15.1),
    sheet("led-red", circle(1.1, 14), front(-46.5, 97.4, 15.06), { weight: 0.3 }),
    word("rainbow-orange", "POWER", -46.5, 93.2, 2.4, 15.05),
  ];
}

function keys(): Piece[] {
  const small = (name: string, x: number, y: number): Piece[] => {
    const at = front(x, y, 15);
    return [
      sheet("hole", roundRect(8.4, 12.4, 2.2, 3), at, { ...fine, lift: 0.04 }),
      pushed("plastic-gloss", roundRect(7, 11, 1.8, 3), 2, 0.8, at, { weight: 0.6, line: skin([atDepth(roundRect(7, 11, 1.8, 1), 2)]), press: { names: [name], travel: 1 } }, 2),
    ];
  };
  // the white rules that join a name to its key
  const rule = (points: readonly Point[]) => seam(points, 0.35, front(0, 0, 15.06), { mat: "console-mist", ...fine });
  const action = (name: string, x: number, y: number, turn: number): Piece[] => [
    pushed("plastic-gloss", roundRect(16.6, 16.6, 2.6, 3), 1.8, 0.9, front(x, y, 13.6).multiply(place(0, 0, 0, 0, 0, turn)), { weight: 0.7, line: skin([atDepth(roundRect(16.6, 16.6, 2.6, 1), 0), atDepth(roundRect(16.6, 16.6, 2.6, 1), 1.8)]) }, 2),
    ...button(name, 1.1, "plastic-black", 6.2, 2.8, front(x, y, 15.4), { dome: 0.5, edge: 1.2 }),
  ];
  return [
    sheet("hole", roundRect(34, 34, 12, 6), front(-88.8, 55, 14.02), { ...fine, lift: 0.02 }),
    ...dpad("plastic-black", 31, 12.4, 4.4, front(-88.8, 55, 13.8), { edge: 1.2, dip: 0, rise: 0.4, travel: 1.2 }),
    ...small("on", -53.4, 71), ...small("off", -54, 55), ...small("backlight", -54, 38.8),
    ...small("option-1", 64, 71), ...small("pause", 64.6, 55), ...small("option-2", 64, 38.8),
    word("rainbow-orange", "ON", -46.6, 80.6, 2.6, 15.05), word("rainbow-orange", "POWER", -53, 63, 2.3, 15.05),
    word("rainbow-orange", "OFF", -50.6, 47.4, 2.6, 15.05), word("rainbow-orange", "BACKLIGHT", -48, 30.4, 2.4, 15.05),
    word("rainbow-orange", "OPTION 1", 58.6, 80.6, 2.4, 15.05), word("rainbow-orange", "RESTART", 61, 63, 2.3, 15.05),
    word("rainbow-orange", "FLIP", 59, 47.4, 2.6, 15.05), word("rainbow-orange", "OPTION 2", 58, 30.4, 2.4, 15.05),
    ...[-1.1, 1.1].map((u) => seam([[0, -1.6], [0, 1.6]], 0.6, front(71 + u, 55, 14.1), { mat: "console-mist", ...fine })),
    rule([[-48, 80], [-44.6, 80], [-45.6, 65.4], [-49, 65.4]]), rule([[-45.8, 63], [-46.4, 50], [-48, 48]]), rule([[-59, 40], [-59.6, 32], [-56, 30.8]]),
    ...action("a", 100.2, 96.2, -20), ...action("b", 79.8, 91.4, -20), ...action("a-bottom", 100.2, 13.6, 20), ...action("b-bottom", 79.4, 18.8, 20),
    word("console-mist", "B", 68.8, 98.6, 3.4, 14.05), word("console-mist", "A", 89.6, 103, 3.4, 14.05),
    word("console-mist", "B", 68.8, 10.6, 3.4, 14.05), word("console-mist", "A", 89, 5.4, 3.4, 14.05),
    // the speaker's slots and the two grooves beside the pad
    ...[[76, 30, 74], [80.8, 28, 78], [85.6, 27, 80], [90.4, 27, 81], [95.2, 28, 80], [100, 30, 78], [105, 33, 74]].flatMap(([x, y0, y1], i) => {
      const how = i % 3 === 0 ? { weight: 0.25 } : fine;
      return [0.25, 0.75].map((u) => sheet("hole", roundRect(1.3, (y1 - y0) / 2 - 1.4, 0.6, 2), front(x, y0 + (y1 - y0) * u, 14.04), how));
    }),
    ...[-68.6, -65.8].map((x) => sheet("hole", roundRect(1, 41, 0.5, 2), front(x, 55, 14.04), { weight: 0.3 })),
  ];
}

/** The wheels and sockets along the top edge. */
function edge(): Piece[] {
  const top = (x: number, z: number, lift = 0) => facing.top(x, 105.8 + lift, z);
  const wheel = (name: string, x: number): Piece[] => [
    sheet("hole", roundRect(17, 6, 0.8, 2), top(x, -4, 0.04), { weight: 0.4 }),
    turned("console-slate", [[7.6, -2], [8, -1.4], [8, 1.4], [7.6, 2]], place(x, 99.4, -4, 90), { ...fine, press: { names: [name], travel: 1 } }, 28),
  ];
  return [
    ...wheel("volume", 46), ...wheel("brightness", -44),
    ...[22.5, 0.6, -21.6].flatMap((x, i) => [
      sheet("steel", circle(3.3, 24), top(x, -4, 0.05), { holes: [circle(2.3, 24)], weight: 0.3 }),
      ...(i === 2 ? port("barrel", top(x, -4, 0.08)) : [earphones(sheet("hole", circle(1.75, 24), top(x, -4, 0.08), { weight: 0.35 }))]),
    ]),
  ];
}

export function atariLynxII(_lay?: Lay, state?: DeviceState): Doored {
  const door: Piece[] = [
    pushed("console-iron", roundRect(110, 30, 1.6, 3), 2.4, 0.8, back(0, 23.5, -21.8), { weight: 0.8 }, 2),
    ...[14, 18.5, 23, 27.5, 32].map((y) => pushed(shell, roundRect(106, 1.8, 0.8, 1), 0.9, 0.35, back(0, y, -23.9), fine, 1)),
  ];
  // behind the cover: six cells in their places, and the contacts
  const pieces = [
    ...casing(), ...display(), ...keys(), ...edge(),
    sheet("hole", roundRect(104, 27, 1.4, 2), back(0, 23.5, -22.05), { weight: 0.5 }),
    ...[-42.5, -25.5, -8.5, 8.5, 25.5, 42.5].flatMap((x) => [
      pushed("console-slate", roundRect(13.6, 24, 6, 5), 0.6, 0.3, back(x, 23.5, -22.05), fine, 1),
      stud("steel", 2.6, 0.8, 0.2, back(x, 33.8, -22.6), fine, 14),
    ]),
  ];
  const doors = [];
  if (opens(state, "battery")) doors.push(doorOf("atari-lynx-ii", "battery", state, { pieces: door }));
  else pieces.push(...door);
  return { pieces, doors };
}
