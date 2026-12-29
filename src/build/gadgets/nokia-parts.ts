import type { Material } from "../kit.ts";
import { circle, facing, moveAll, type Piece, place, type Point, sheet, stud } from "../solid.ts";
import { candybar, type Box4, type Candybar, type Cap, type Sign } from "./candybar.ts";

export type Size = readonly [number, number, number];
export interface Handset {
  fixed: Piece[];
  moving: Piece[];
  behind?: boolean;
  covered?: (y: number) => boolean;
}

export const light = "calc-print-white";
export const dark = "plastic-char";
export const volume = (y: number, long = 8): Candybar["sides"] => [
  ["left", "volume-up", y, long], ["left", "volume-down", y + long + 1, long],
];

export function button(x: number, y: number, w: number, h: number, sign: Sign, mat?: Material, turn = 0): Cap {
  return { at: [x, y, w, h], sign, mat, turn, r: 0.34, high: 0.91 };
}

export function vents(xs: number[], ys: number[], diameter: number): Box4[] {
  const r = diameter / 2;
  return ys.flatMap((y) => xs.map((x): Box4 => [x - r, y - r, x + r, y + r, r]));
}

export function outline(w: number, h: number, r: number, crown = 0): Point[] {
  const x = w / 2;
  return [[0, 0], [x - r, crown], [x - 0.3, crown + r * 0.45], [x, crown + r],
    [x, h / 2], [x, h - r], [x - 0.3, h - r * 0.45], [x - r, h - crown], [0, h]];
}

type Face = Omit<Candybar, "size" | "from" | "mould">;

/** Coordinates in a face row run down from the top. The back of the part sits at z. */
export function handset([w, thick, h]: Size, z: number, face: Face): Piece[] {
  const rise = 1.15;
  const depth = thick + rise;
  return moveAll(place(0, 0, z + depth / 2), candybar({
    cap: dark, ink: light, round: [1.35, 1.7], screen: "black-glass", coarse: 1.85,
    ...face, size: [w, depth, h], from: [0, 0, h, w],
    mould: { rise, shoulder: 0.32, well: 0.13, travel: 0.43, compact: true },
  }).pieces);
}

export function lens(x: number, y: number, z: number, r: number): Piece[] {
  const at = facing.back(x, y, z);
  return [
    stud("alu-dark", r + 1, 0.58, 0.3, at, {}, 16),
    stud("rubber", r, 0.35, 0.12, at.clone().multiply(place(0, 0, 0.5)), {}, 16),
    sheet("black-glass", circle(r * 0.83, 14), at.clone().multiply(place(0, 0, 0.86)), { lift: 0 }),
    sheet("lens-grey", circle(r * 0.37, 10), at.clone().multiply(place(0, 0, 0.87)), { lift: 0, only: "mesh" }),
  ];
}
