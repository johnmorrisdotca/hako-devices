// A telephone drawn as one, two or three slabs, each a candybar row: measured in a photograph's pixels, or in millimetres down from its top.
import type { Material } from "../kit.ts";
import { moveAll, type Piece, place, type Point } from "../solid.ts";
import { candybar, type Candybar } from "./candybar.ts";
import { faced } from "./consoles-nine.ts";

type Rest = Omit<Candybar, "size" | "from" | "half" | "shell" | "keys"> & { keys?: Candybar["keys"] };
type Three = readonly [number, number, number];

const arc = (cx: number, cy: number, r: number, from: number): Point[] => Array.from({ length: 6 }, (_, i): Point => {
  const a = from + (Math.PI / 2) * (i / 5);
  return [cx + r * Math.sin(a), cy - r * Math.cos(a)];
});

/** The right half of a body with round corners, from the middle of its top to the middle of its foot. */
export const halfOf = (mid: number, top: number, right: number, foot: number, r: number, low = r): Point[] => [
  [mid, top], ...arc(right - r, top + r, r, 0), ...arc(right - low, foot - low, low, Math.PI / 2), [mid, foot],
];

export interface Slab {
  row: Candybar;
  /** The pieces of the slab, its foot at y and its middle at z. */
  at(y?: number, z?: number, x?: number, tilt?: number): Piece[];
  /** Words on its face, at places of the photograph. */
  says(mat: Material, word: string, high: number, x: number, y: number, raised?: number): Piece[];
}

function made(row: Candybar): Slab {
  const [width, depth, height] = row.size;
  const [mid, top, foot, wide] = row.from;
  const spot = (x: number, y: number): Point => [((x - mid) * width) / wide, ((foot - y) * height) / (foot - top)];
  const face = depth / 2 - 1.15;
  return {
    row,
    at: (y = 0, z = 0, x = 0, tilt = 0) => moveAll(place(x, y, z, tilt, 0, 0), candybar(row).pieces),
    says: (mat, word, high, px, py, raised = 0.4) => faced(mat, word, high, ...spot(px, py), face + raised - 0.45),
  };
}

const base = { cap: "console-night", ink: "calc-print-white", round: [1, 1.8] } as const;

/** A slab measured on a straight photograph: its middle line, top, foot and width in pixels. */
export const shot = (size: Three, from: Candybar["from"], r: number, shell: Material, more: Rest = {}, low = r): Slab => {
  const [mid, top, foot, wide] = from;
  return made({ ...base, size, from, shell, half: halfOf(mid, top, mid + wide / 2, foot, r, low), keys: {}, ...more });
};

/** A slab set out in millimetres: across from the middle line and down from the top. */
export const slabbed = (size: Three, r: number, shell: Material, more: Rest = {}, low = r): Slab => made({ ...base, size, from: [0, 0, size[2], size[0]], shell, half: halfOf(0, 0, size[0] / 2, size[2], r, low), keys: {}, ...more });
