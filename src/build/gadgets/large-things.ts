// The large ones: wall screens on their carts, two table computers, a picture-tube display and two of Apple's laser printers, drawn from photographs.
// Sizes are in millimetres: across from the middle, up from the floor or the table.
import { type Gadget, lit, type Piece, place, sheet, stud, wire } from "../solid.ts";
import type { Material } from "../kit.ts";
import { back, front, slab, top } from "./consoles-later.ts";
import { panel } from "./computers-retro.ts";
import { plate } from "./flat-shell.ts";
import { soft } from "./handhelds-pda.ts";
import { body } from "./pocket-parts.ts";
import { printed } from "./printed.ts";

/** A wide screen held up on two posts with feet that roll. */
function hub([w, t, h]: readonly [number, number, number], glass: readonly [number, number], low: number, frame: Material, post: Material, bezel: number): Piece[] {
  const mid = low + h / 2;
  const posts = [-w * 0.28, w * 0.28];
  return [
    body(frame, plate(-w / 2, low, w / 2, low + h, 16, 6), -t, 0, { front: 4, back: 10, steps: 3 }, place(), { plain: true }),
    sheet("black-glass", plate(-w / 2 + bezel, low + bezel, w / 2 - bezel, low + h - bezel, 6, 3), place(0, 0, 0), { weight: 0.5, lift: 0.3 }),
    lit(glass[0], glass[1], front(0, mid, 1), { radius: 3 }),
    ...posts.flatMap((x): Piece[] => [
      wire(post, [[x, 80, -t - 30], [x, low + h * 0.6, -t - 30]], 24, {}, 6),
      wire(post, [[x, 80, -t - 30], [x, 60, 230]], 20, {}, 6),
      wire(post, [[x, 80, -t - 30], [x, 60, -t - 290]], 20, {}, 6),
      ...[230, -t - 290].map((z) => stud("plastic-black", 40, 36, 8, place(x - 18, 40, z, 0, 90, 0), {}, 24)),
    ]),
    wire(post, [[posts[0], low * 0.55, -t - 30], [posts[1], low * 0.55, -t - 30]], 14, {}, 6),
    slab(post, soft(0, -t - 30, w * 0.34, 120, 12), low * 0.55, low * 0.55 + 16, 4),
  ];
}

export const surfaceHub55 = (): Gadget => ({ pieces: hub([1514, 86, 806], [1218, 685], 800, "console-night", "plastic-black", 62) });
export const surfaceHub84 = (): Gadget => ({ pieces: hub([2201, 147, 1170], [1860, 1046], 650, "console-night", "plastic-black", 90) });
const hubTwo = (): Piece[] => [
  ...hub([1097, 76, 744], [1054, 702], 780, "case-silver", "console-white", 12),
  body("plastic-black", plate(-34, 1524, 34, 1578, 26, 8), -40, -6, { front: 6, back: 6, steps: 3 }, place(), {}),
  stud("lens-grey", 13, 3, 1, front(0, 1551, -6), {}, 20),
];
export const surfaceHub2s = (): Gadget => ({ pieces: hubTwo() });
export const surfaceHub3 = (): Gadget => ({ pieces: [...hubTwo(), ...printed("console-silver", "Surface Hub 3", 14, front(-430, 796, 1.2), { only: "mesh" })] });

export function surfaceTable(): Gadget {
  return {
    pieces: [
      // the dark box it stands on, and the top with its pale rim
      slab("plastic-black", soft(0, 0, 940, 560, 30), 0, 410, 6),
      slab("case-silver", soft(0, 0, 1070, 690, 36), 440, 540, 14),
      slab("plastic-charcoal", soft(0, 0, 990, 610, 24), 406, 446, 6),
      slab("black-glass", soft(0, 0, 1010, 630, 18), 534, 560, 4),
      lit(762, 572, top(0, 560.6, 0), { radius: 6 }),
    ],
  };
}

export function sur40(): Gadget {
  return {
    pieces: [
      slab("case-silver", soft(0, 0, 1095, 707, 14), 606, 690, 8),
      slab("black-glass", soft(0, 0, 1085, 697, 10), 684, 700, 3),
      lit(886, 498, top(0, 700.6, 0), { radius: 2 }),
      ...[-1, 1].flatMap((x) => [-1, 1].map((z) => wire("alu", [[x * 505, 610, z * 312], [x * 520, 0, z * 325]], 30, {}, 4))),
      ...printed("case-ink", "SAMSUNG", 20, front(0, 640, 354), { only: "mesh" }),
    ],
  };
}

export function studioDisplayCrt(): Gadget {
  const white = "console-white";
  const clear = "frosted";
  return {
    pieces: [
      body(white, plate(-216, 92, 216, 452, 34, 10), -60, 0, { front: 10, back: 14, steps: 4 }, place(), { plain: true }),
      sheet("plastic-light-grey", plate(-178, 128, 178, 424, 10, 4), place(0, 0, 0.2), { weight: 0.5, lift: 0.2 }),
      lit(325, 244, front(0, 278, 0.8), { radius: 6 }),
      // the tube behind, smaller at every step, and the clear legs
      body(white, plate(-188, 116, 188, 430, 60, 10), -190, -56, { front: 8, back: 40, steps: 4 }, place(), { plain: true }),
      body("plastic-platinum", plate(-140, 150, 140, 380, 80, 12), -330, -186, { front: 8, back: 55, steps: 5 }, place(), { plain: true }),
      ...[-1, 1].map((x) => body(clear, plate(x * 150 - 34, 0, x * 150 + 34, 130, [4, 26, 26, 4], 6), -70, 34, { front: 9, back: 9, steps: 3 }, place(), {})),
      body(clear, plate(-160, 0, 160, 26, 8, 4), -200, -90, { front: 6, back: 6, steps: 2 }, place(), {}),
      stud("button-blue", 7, 3, 1, front(176, 108, 0), { press: { names: ["power"], travel: 1.5 } }, 20),
      ...printed("console-grey", "Studio Display", 9, front(0, 108, 0.6), { only: "mesh" }),
    ],
  };
}

export function personalLaserWriterNtr(): Gadget {
  const shell = "plastic-platinum";
  const [w, d, h] = [381, 465, 203];
  const z = d / 2;
  return {
    pieces: [
      slab("console-grey", soft(0, 0, w - 16, d - 16, 6), 0, 16, 2),
      slab(shell, soft(0, 0, w, d, 10), 14, h - 36, 4),
      // the upper step on the left with the paper's way out, and the lower deck to the right
      slab(shell, soft(-46, -22, 289, d - 44, 8), h - 40, h, 4),
      slab(shell, soft(146, -22, 89, d - 44, 8), h - 40, h - 16, 4),
      sheet("plastic-light-grey", soft(-46, -44, 236, 296, 4), top(0, h, 0), { weight: 0.45, lift: 0.1 }),
      sheet("hole", soft(-46, 132, 236, 16, 4), top(0, h, 0), { weight: 0.45, lift: 0.2 }),
      // the front: the door of the paper's cassette and the grip beside it
      body(shell, plate(-168, 24, 62, 150, 6, 4), z - 4, z + 14, { front: 4, back: 1, steps: 2 }, place(), {}),
      panel("console-grey", 112, 82, z, 74, 118, 3, 0.2), panel("hole", 112, 82, z, 22, 40, 3, 0.45),
      ...[0, 1, 2, 3].map((i) => panel("lens-grey", 100 + i * 15, h - 28, z - 24, 9, 4, 1, 0.3)),
      ...printed("console-grey", "Personal LaserWriter NTR", 8, front(-96, 174, z - 21.5), { only: "mesh" }),
      panel("console-grey", 0, 84, -z - 0.3, 270, 66, 4, 0.2),
      ...[-80, -20, 40].map((x) => sheet("hole", plate(x - 20, 76, x + 20, 92, 3, 3), back(0, 0, -z - 0.6), { weight: 0.3, lift: 0.2 })),
    ],
  };
}

export function laserWriter8500(): Gadget {
  const shell = "plastic-platinum";
  const [w, d, h] = [589, 455, 411];
  const z = d / 2;
  return {
    pieces: [
      slab("console-grey", soft(0, 0, w - 40, d - 30, 8), 0, 24, 3),
      // the two cassettes under the body
      slab(shell, soft(0, 0, w, d, 14), 22, 122, 5),
      slab(shell, soft(0, -8, w - 4, d - 18, 14), 128, h - 88, 5),
      // the top, with the tray the pages come out into between its two shoulders
      ...[-1, 1].map((x) => slab(shell, soft(x * 215, -20, 156, d - 44, 14), h - 92, h, 10)),
      slab(shell, soft(0, -20, 280, d - 44, 8), h - 92, h - 62, 4),
      sheet("hole", soft(0, -150, 250, 36, 4), top(0, h - 62, 0), { weight: 0.45, lift: 0.3 }),
      slab(shell, soft(0, -30, 190, 210, 6), h - 62, h - 52, 3),
      // the front door, its latch, the vents and the drawers' grips
      body(shell, plate(-250, 140, 130, 270, 8, 4), z - 14, z + 4, { front: 4, back: 1, steps: 2 }, place(), {}),
      panel("plastic-platinum", -60, 250, z + 4, 90, 22, 4, 0.2),
      ...[0, 1, 2, 3, 4, 5, 6, 7].map((i) => panel("console-grey", 208, 150 + i * 15, z - 16.5, 98, 6, 3, 0.2)),
      panel("console-grey", -90, 98, z, 150, 26, 8, 0.2), panel("hole", -90, 100, z, 130, 12, 5, 0.45),
      panel("console-orange", -196, 62, z, 54, 26, 3, 0.3),
      panel("lcd-grey", 190, h - 40, z - 42, 110, 30, 4, 0.3),
      ...printed("console-grey", "LaserWriter 8500", 14, front(-196, h - 44, z - 41.5), { only: "mesh" }),
    ],
  };
}

export const LARGE_THINGS = {
  "surface-hub-55-inch": surfaceHub55,
  "surface-hub-84-inch": surfaceHub84,
  "surface-hub-2s": surfaceHub2s,
  "surface-hub-3": surfaceHub3,
  "microsoft-surface-table-later-pixelsense": surfaceTable,
  "samsung-sur40-pixelsense": sur40,
  "apple-studio-display-17-inch-crt": studioDisplayCrt,
  "personal-laserwriter-ntr": personalLaserWriterNtr,
  "laserwriter-8500": laserWriter8500,
};
