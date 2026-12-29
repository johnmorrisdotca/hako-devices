// The IBM Personal Computer 5150, XT 5160 and AT 5170, drawn from photographs of the front and the back of each. Sizes are in millimetres:
// across from the middle, up from the table.
import type { Material } from "../kit.ts";
import { type Gadget, type Piece, place, sheet, stud } from "../solid.ts";
import { at, back, feet, front, slab, sockets, top } from "./consoles-later.ts";
import { panel } from "./computers-retro.ts";
import { plate } from "./flat-shell.ts";
import { body } from "./pocket-parts.ts";
import { printed } from "./printed.ts";

/** A block as the front sees it, from z0 to z1, with the corners of its face rounded. */
const face = (mat: Material, x0: number, y0: number, x1: number, y1: number, z0: number, z1: number, r: number | readonly [number, number, number, number]) =>
  body(mat, plate(x0, y0, x1, y1, r, 4), z0, z1, { front: 1.6, back: 0.6, steps: 2 }, place(), { plain: true });

/** The cover with its front bezel standing proud of the drives, on its black foot. */
function cover(mat: Material, w: number, d: number, foot: number, h: number, hole: readonly [number, number, number, number]): Piece[] {
  const [x0, y0, x1, y1] = hole;
  const [near, proud] = [d / 2 - 7, d / 2];
  return [
    slab("console-coal", at(0, -6, w - 30, d - 30, 3), 1.5, foot + 2, 1),
    face(mat, -w / 2 + 1.5, foot, w / 2 - 1.5, h, -d / 2 + 3, near, 6),
    face(mat, -w / 2, foot, x0, h, near - 1, proud, [0, 0, 9, 9]),
    face(mat, x1, foot, w / 2, h, near - 1, proud, [9, 9, 0, 0]),
    face(mat, x0 - 0.5, y1, x1 + 0.5, h, near - 1, proud, 0),
    face(mat, x0 - 0.5, foot, x1 + 0.5, y0, near - 1, proud, 0),
  ];
}
/** A full-height 5.25-inch drive: its black face, the slot across it, the lever hanging over the middle, and its lamp. */
const tall = (x: number, z: number, name: string): Piece[] => [
  panel("console-coal", x, 74, z, 146, 85, 1.5, 0.2),
  panel("console-night", x, 80, z, 136, 9, 2, 0.35),
  panel("hole", x, 80, z, 132, 2.6, 0.8, 0.5),
  panel("hole", x, 66, z, 38, 27, 1, 0.55),
  slab("console-ash", at(x, z + 2.5, 36, 5, 1), 82, 109, 1.2, { press: { names: [name], travel: 1.5 } }),
  stud("console-brick", 1.8, 1, 0.5, front(x - 38, 57, z)),
];
/** The plate that names the machine, at the upper left. */
const badge = (x: number, y: number, z: number, model: string): Piece[] => [
  panel("console-silver", x, y, z, 26, 27, 1, 0.25),
  ...printed("console-night", "IBM", 9, front(x, y + 6, z + 0.5)),
  ...printed("console-night", "Personal", 3.6, front(x - 2, y - 3, z + 0.5)),
  ...printed("console-night", model, 3.6, front(x - 1, y - 9, z + 0.5)),
];
/** The upright louvres of a front. */
const louvres = (x0: number, pitch: number, count: number, y: number, z: number, wide: number, high: number): Piece[] =>
  Array.from({ length: count }, (_, i) => panel("console-pitch", x0 + i * pitch, y, z, wide, high, wide / 2, 0.15));
/** The red power switch on the right side, towards the back. */
const rocker = (w: number, y: number, z: number): Piece[] => [
  sheet("console-night", at(0, 0, 36, 46, 2), place(w / 2 + 0.1, y, z, 0, 90, 0), { weight: 0.5, lift: 0.1 }),
  sheet("console-scarlet", at(0, 0, 18, 30, 2), place(w / 2 + 0.2, y, z, 0, 90, 0), { weight: 0.5, lift: 0.25 }),
];
/** The black plate of the back with its screws. */
const rearPlate = (w: number, y0: number, y1: number, z: number): Piece[] => [
  sheet("console-coal", plate(-w / 2 + 8, y0, w / 2 - 8, y1, 3, 2), back(0, 0, z), { weight: 0.6, lift: 0.15 }),
  ...[-1, 1].flatMap((i) => [y0 + 9, y1 - 9].map((y) => stud("console-silver", 3.4, 1.4, 0.6, back(i * (w / 2 - 17), y, z)))),
];
/** Expansion slots behind: a bracket for each, the first of them fitted with connectors. */
const slots = (x0: number, pitch: number, count: number, y: number, high: number, z: number): Piece[] =>
  Array.from({ length: count }, (_, i) => [
    sheet("console-lead", at(0, 0, pitch - 8, high, 1), back(x0 - i * pitch, y, z), { weight: 0.4, lift: 0.3 }),
    sheet("hole", at(0, 0, 4, high - 8, 1), back(x0 - i * pitch - (pitch - 8) / 2 - 2.5, y, z), { weight: 0.4, lift: 0.35 }),
  ]).flat();
const upright = (x: number, y: number, z: number) => place(x, y, z, 0, 180, 90);
const sticker = (x: number, y: number, z: number, w: number, h: number): Piece => sheet("console-white", at(0, 0, w, h, 1), back(x, y, z), { weight: 0.4, lift: 0.4 });

function personal(model: "" | "XT"): Gadget {
  const beige = "console-buff";
  const [w, d, h] = [495, 406, 142];
  const [near, rear] = [d / 2 - 7, -d / 2 + 2.8];
  const xt = model === "XT";
  return {
    pieces: [
      ...cover(beige, w, d, 10, h, [-87, 30, 219, 118]),
      ...badge(-207, 89, d / 2, xt ? "Computer XT" : "Computer"),
      ...louvres(-228, 7.5, 17, 49, d / 2, 2.4, 34),
      ...tall(-10, near, "drive-a"),
      ...(xt
        ? [panel("console-coal", 141, 74, near, 138, 85, 1.5, 0.2), panel("console-ash", 141, 74, near, 128, 72, 2, 0.35), panel("led-red", 108, 48, near, 6, 4, 0.5, 0.6)]
        : tall(142, near, "drive-b")),
      ...rocker(w, 62, -128),
      ...rearPlate(w, 14, 134, rear),
      sticker(158, 90, rear, 78, 46),
      ...sockets("mains-c13", [back(176, 42, rear - 0.3)]),
      ...sockets("mains-c14", [back(122, 42, rear - 0.3)]),
      sheet("console-night", at(0, 0, 80, 80, 40), back(52, 76, rear), { weight: 0.5, lift: 0.3 }),
      ...Array.from({ length: 9 }, (_, i) => sheet("hole", at(0, 0, 2 * Math.sqrt(36 ** 2 - ((i - 4) * 8) ** 2), 3.6, 1.6), back(52, 44 + i * 8, rear), { lift: 0.5 })),
      stud("console-ash", 11, 4, 2, back(-58, 70, rear)),
      ...sockets("din-5", [back(-36, 32, rear - 0.3)]),
      ...(xt ? [] : sockets("din-5", [back(-60, 32, rear - 0.3)])),
      sticker(-36, 47, rear, 22, 5),
      ...(xt ? slots(-78, 21, 8, 74, 98, rear) : [...slots(-100, 26, 5, 74, 98, rear), sticker(-10, 96, rear, 12, 40)]),
      ...sockets("db-25", [upright(xt ? -120 : -126, 70, rear - 0.5)]),
      ...sockets("de-9", [upright(xt ? -183 : -178, 102, rear - 0.5)]),
      ...sockets("db-25-male", [upright(xt ? -183 : -178, 58, rear - 0.5)]),
      ...feet(w - 60, d - 60),
    ],
  };
}

export const ibmPc = (): Gadget => personal("");
export const ibmXt = (): Gadget => personal("XT");

export function ibmAt(): Gadget {
  const beige = "console-buff";
  const [w, d, h] = [540, 439, 154];
  const [near, rear] = [d / 2 - 7, -d / 2 + 2.8];
  const z = d / 2;
  return {
    pieces: [
      ...cover(beige, w, d, 12, h, [92, 40, 240, 142]),
      // the name plate, then the dark panel with the key lock and the two lamps
      panel("console-white", -219, 121, z, 26, 27, 1, 0.25),
      ...printed("console-night", "IBM", 9, front(-219, 127, z + 0.6)),
      ...printed("console-night", "Personal", 3.6, front(-221, 118, z + 0.6)),
      ...printed("console-night", "Computer AT", 3.4, front(-219, 112, z + 0.6)),
      panel("console-night", -127, 121, z, 96, 26, 1.5, 0.25),
      stud("console-silver", 7.5, 3, 1.2, front(-157, 120, z)),
      panel("hole", -157, 120, z + 3, 2.4, 8, 1, 0.3),
      ...[127, 113].flatMap((y) => [panel("console-silver", -142, y, z, 6, 5, 0.6, 0.45), panel("console-night", -142, y + 0.4, z, 3.6, 2.6, 0.4, 0.6)]),
      ...[-113, -93].flatMap((x) => [panel("key-taupe", x, 121, z, 17, 19, 1, 0.45), panel("hole", x, 115, z, 9, 2.6, 0.8, 0.6), panel("console-ash", x, 124, z, 6, 8, 3, 0.6)]),
      ...louvres(-236, 7, 45, 67, z, 2.2, 55),
      // two half-height drives, the upper with its lever, the lower with its blue button
      panel("key-taupe", 165, 120, near, 144, 41, 1.5, 0.2),
      panel("console-lead", 160, 130, near, 62, 17, 2, 0.35),
      panel("hole", 165, 119, near, 137, 3.6, 0.8, 0.55),
      slab(beige, at(141, near + 3, 36, 6, 3), 127, 137, 2.5, { press: { names: ["drive-a"], travel: 1.5 } }),
      stud("console-brick", 1.8, 1, 0.5, front(210, 133, near)),
      panel("key-taupe", 165, 75, near, 144, 42, 1.5, 0.2),
      panel("console-lead", 164, 70, near, 84, 20, 1, 0.35),
      panel("hole", 163, 81, near, 122, 6, 0.8, 0.55),
      slab("console-blue", at(181, near + 3, 16, 6, 1), 62, 73, 1.2, { press: { names: ["drive-b"], travel: 2 } }),
      stud("console-brick", 1.8, 1, 0.5, front(107, 90, near)),
      ...rocker(w, 70, -140),
      // behind: the fan in its frame, the mains below it, a blank cover and eight slots under their numbers
      ...rearPlate(w, 16, 146, rear),
      sheet("console-silver", at(0, 0, 100, 96, 3), back(176, 96, rear), { weight: 0.5, lift: 0.3 }),
      sheet("hole", at(0, 0, 86, 86, 43), back(176, 96, rear), { lift: 0.5 }),
      ...[34, 24, 14].map((r) => sheet("console-silver", at(0, 0, r * 2, r * 2, r), back(176, 96, rear), { lift: 0.6 + (34 - r) / 200 })),
      ...[34, 24, 14].map((r) => sheet("hole", at(0, 0, r * 2 - 3, r * 2 - 3, r - 1.5), back(176, 96, rear), { lift: 0.62 + (34 - r) / 200 })),
      stud("console-night", 8, 2, 1, back(176, 96, rear)),
      sticker(245, 104, rear, 30, 56),
      sheet("console-silver", at(0, 0, 112, 40, 14), back(182, 32, rear), { weight: 0.5, lift: 0.3 }),
      ...sockets("mains-c13", [back(208, 30, rear - 0.5)]),
      ...sockets("mains-c14", [back(158, 30, rear - 0.5)]),
      sheet("console-night", at(0, 0, 36, 90, 2), back(38, 80, rear), { weight: 0.5, lift: 0.3 }),
      stud("console-silver", 3, 1.2, 0.5, back(38, 116, rear)),
      stud("hole", 9, 0.6, 0.3, back(-34, 36, rear)),
      sticker(-150, 129, rear, 190, 13),
      ...Array.from({ length: 8 }, (_, i) => printed("console-night", `${i + 1}`, 6, back(-227 + i * 22, 129, rear - 0.9))).flat(),
      ...slots(-72, 22, 8, 69, 98, rear),
      ...sockets("de-9", [upright(-94, 96, rear - 0.5), upright(-160, 72, rear - 0.5)]),
      ...sockets("db-25-male", [upright(-94, 52, rear - 0.5)]),
      sticker(-254, 66, rear, 14, 100),
      sheet("console-lead", at(0, 0, 60, 2, 1), top(w / 2 - 60, h + 0.05, d / 2 - 40), { weight: 0.2, lift: 0.1 }),
      ...feet(w - 60, d - 60),
    ],
  };
}

export const IBM_COMPUTERS: Record<string, () => Gadget> = { "ibm-5150": ibmPc, "ibm-5160": ibmXt, "ibm-5170": ibmAt };
