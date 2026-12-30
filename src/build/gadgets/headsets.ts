// Four headsets for virtual reality, each a padded visor on its strap, drawn from photographs.
// Sizes are in millimetres: across from the middle, up from the table, the visor's face at z = 0 and the strap behind it.
import type { Material, Vec3 } from "../kit.ts";
import { circle, type Gadget, type Piece, place, roundRect, sheet, stud, wire } from "../solid.ts";
import { front } from "./consoles-later.ts";
import { plate } from "./flat-shell.ts";
import { body } from "./pocket-parts.ts";
import { printed } from "./printed.ts";

interface Visor {
  size: readonly [number, number, number];
  shell: Material;
  face: Material;
  round: number;
}

const FOOT = 14;

/** The box of the visor with its foam ring and two lenses behind. */
function visor({ size: [w, h, d], shell, face, round }: Visor): Piece[] {
  const outline = (inset: number) => plate(-w / 2 + inset, FOOT + inset, w / 2 - inset, FOOT + h - inset, round - inset, 8);
  const mid = FOOT + h / 2;
  return [
    body(shell, outline(0), -d * 0.62, 0, { front: d * 0.22, back: 4, steps: 6 }, place(), { plain: true }),
    body(face, outline(9), -d, -d * 0.6, { front: 3, back: 9, steps: 4 }, place(), { plain: true }),
    ...[-1, 1].flatMap((x): Piece[] => [
      stud("plastic-black", h * 0.27, 5, 1.5, place(x * w * 0.2, mid, -d + 1, 0, 180, 0), {}, 28),
      stud("lens-grey", h * 0.21, 2, 1, place(x * w * 0.2, mid, -d - 4, 0, 180, 0), {}, 28),
    ]),
  ];
}

/** A round strap through the points, on both sides of the head. */
const pair = (mat: Material, points: Vec3[], r: number): Piece[] => [-1, 1].map((x) => wire(mat, points.map(([px, py, pz]): Vec3 => [px * x, py, pz]), r, {}, 28, 8));

export function riftCv1(): Gadget {
  const black = "matte-black";
  const [w, h, d] = [178, 100, 92];
  const mid = FOOT + h / 2;
  return {
    pieces: [
      ...visor({ size: [w, h, d], shell: black, face: "plastic-black", round: 26 }),
      ...pair("plastic-char", [[w / 2 - 6, mid, -40], [w / 2 + 10, mid, -80], [w / 2 + 8, mid + 4, -150], [62, mid + 6, -200], [30, mid + 8, -222]], 7),
      wire("plastic-char", [[-34, mid + 34, -218], [0, mid + 46, -230], [34, mid + 34, -218]], 7, {}, 20, 8),
      wire("plastic-char", [[-34, mid - 24, -218], [0, mid - 34, -228], [34, mid - 24, -218]], 7, {}, 20, 8),
      ...pair("plastic-char", [[34, mid + 34, -218], [30, mid + 8, -222], [34, mid - 24, -218]], 7),
      wire("rubber-grey", [[0, FOOT + h - 2, -30], [0, FOOT + h + 22, -100], [0, mid + 66, -180], [0, mid + 46, -230]], 9, {}, 28, 8),
      ...[-1, 1].flatMap((x): Piece[] => [
        stud("plastic-black", 32, 18, 6, place(x * (w / 2 + 6), mid - 26, -124, 0, x * 90, 0), {}, 28),
        stud(black, 25, 3, 1, place(x * (w / 2 + 24), mid - 26, -124, 0, x * 90, 0), {}, 28),
        wire("plastic-char", [[x * (w / 2 + 12), mid, -118], [x * (w / 2 + 14), mid - 16, -122]], 6, {}, 4, 6),
      ]),
      wire("wire-black", [[-w / 2 - 8, mid, -100], [-w / 2 - 14, 30, -190], [-60, 4, -240], [-90, 4, -300]], 2.4, {}, 24, 6),
      ...printed("console-grey", "oculus", 11, front(-46, mid + 24, 0.3), { only: "mesh" }),
    ],
  };
}

export function quest2(): Gadget {
  const [w, h, d] = [192, 102, 112];
  const mid = FOOT + h / 2;
  const shell = "console-white";
  return {
    pieces: [
      ...visor({ size: [w, h, d], shell, face: "plastic-black", round: 40 }),
      ...[-1, 1].flatMap((x) => [-1, 1].map((y): Piece => stud("black-glass", 6.5, 1.5, 0.6, front(x * (w / 2 - 27), mid + y * (h / 2 - 27), -0.4), {}, 24))),
      ...pair(shell, [[w / 2 - 4, mid, -60], [w / 2 + 6, mid, -100]], 10),
      // the cloth strap, round the head and over it
      ...pair("plastic-mid-grey", [[w / 2 + 6, mid, -100], [w / 2 - 2, mid, -190], [56, mid, -262], [0, mid, -280]], 8),
      wire("plastic-mid-grey", [[0, FOOT + h - 2, -50], [0, mid + 72, -150], [0, mid + 58, -240], [0, mid + 4, -280]], 8, {}, 28, 8),
      ...printed("console-grey", "oculus", 11, front(0, mid + 14, 0.3), { only: "mesh" }),
    ],
  };
}

function rigid(shell: Material, w: number, mid: number, h: number): Piece[] {
  return [
    ...pair(shell, [[w / 2 - 8, mid, -44], [w / 2 + 8, mid + 2, -90], [w / 2 + 6, mid + 8, -140]], 8),
    ...pair("plastic-mid-grey", [[w / 2 + 6, mid + 8, -140], [66, mid + 8, -220], [26, mid + 6, -244], [0, mid + 6, -248]], 7),
    wire("plastic-mid-grey", [[0, FOOT + h - 4, -36], [0, mid + 72, -120], [0, mid + 58, -200], [0, mid + 8, -248]], 8, {}, 28, 8),
  ];
}

export function quest3(): Gadget {
  const [w, h, d] = [184, 98, 98];
  const mid = FOOT + h / 2;
  const shell = "console-white";
  return {
    pieces: [
      ...visor({ size: [w, h, d], shell, face: "plastic-black", round: 40 }),
      ...[-1, 0, 1].flatMap((x): Piece[] => [
        sheet("black-glass", roundRect(17, 46, 8.4, 8), front(x * 52, mid - 4, 0), { weight: 0.6, lift: 0.3 }),
        stud("lens-grey", 4.4, 1.2, 0.5, front(x * 52, mid + 8, 0), {}, 20),
        stud("lens-grey", 4.4, 1.2, 0.5, front(x * 52, mid - 16, 0), {}, 20),
      ]),
      ...rigid(shell, w, mid, h),
      ...printed("console-grey", "Meta", 8, front(0, mid + 32, 0.3), { only: "mesh" }),
    ],
  };
}

export function quest3s(): Gadget {
  const [w, h, d] = [188, 100, 108];
  const mid = FOOT + h / 2;
  const shell = "console-white";
  return {
    pieces: [
      ...visor({ size: [w, h, d], shell, face: "plastic-black", round: 42 }),
      ...[-1, 1].flatMap((x): Piece[] => [
        ...([[46, -6], [62, -20], [62, 8]] as const).flatMap(([a, b]): Piece[] => [
          stud("plastic-black", 9, 1.6, 0.6, front(x * a, mid + b - 4, -0.2), {}, 24),
          stud("lens-grey", 4, 2.4, 0.8, front(x * a, mid + b - 4, -0.2), {}, 20),
        ]),
        sheet("hole", circle(1.6, 12), front(x * 36, mid + 6, 0), { weight: 0.3, lift: 0.3 }),
      ]),
      ...rigid(shell, w, mid, h),
      ...printed("console-grey", "Meta", 8, front(0, mid + 30, 0.3), { only: "mesh" }),
    ],
  };
}
