import { BRANDED_CELLS, type BrandedMake, COPPER, ROUND_SIZES, type RoundSize } from "../../round-cells.ts";
import type { Material } from "../kit.ts";
import { type Gadget, place, type Point, turned } from "../solid.ts";
import { cellLabel } from "./cell-label.ts";

/** The contact plate is at zero. Only the button reaches the full height. */
export function brandedCell(make: BrandedMake, size: RoundSize, compact = false): Gadget {
  const { across, high, button, rise, plate, band, word } = ROUND_SIZES[size];
  const copper = make === COPPER;
  const r = across / 2 - (compact ? 0.1 : 0.05);
  const b = button / 2;
  const body = high - rise;
  const split = body * (1 - band);
  const base: Material = copper ? "plastic-gloss" : "brushed-silver";
  const cap: Material = copper ? "foil-copper" : "plastic-gloss";
  const sides = compact ? 16 : 64;
  const ring = (mat: Material, profile: Point[], weight = 0.6, plain = false) =>
    turned(mat, profile, place(), { weight, plain, crease: 55 }, sides, compact ? 12 : 24);
  const print = cellLabel(make, size, r, body, body - split, body * word, compact);
  const pieces = [
    ring(base, compact ? [[r * 0.9, 0.3], [r, 0.9], [r, split]] : [
      [r * 0.86, 0.22], [r - 0.25, 0.29], [r, 0.6], [r, 0.94],
      [r - 0.18, 1.14], [r - 0.18, 1.34], [r, 1.56], [r, split],
    ], 1.3, true),
    ring(cap, compact ? [[r, split], [r, body - 0.4], [r * 0.82, body]] : [
      [r, split], [r, body - 0.61], [r - 0.07, body - 0.34], [r - 0.25, body - 0.12],
      [r - 0.54, body], [r * 0.81, body],
    ], 1.3, true),
    ring("steel", compact ? [[r * 0.76, 0], [r * 0.88, 0.4]] : [
      [plate / 2 - 0.15, 0], [plate / 2, 0.12], [plate / 2, 0.21], [r * 0.87, 0.21], [r * 0.89, 0.32],
    ]),
    ring("steel", compact ? [[r * 0.8, body - 0.1], [b, body + 0.14], [b * 0.9, high]] : [
      [b * 1.13, body - 0.22], [b * 1.13, body + 0.12], [b, body + 0.16],
      [b, body + 0.33], [b * 0.94, high - 0.19], [b * 0.9, high - 0.07], [b * 0.84, high],
    ]),
  ];
  if (!compact) {
    // The black seal lies under the rolled edge. The vent is recessed between the two steel lips.
    pieces.push(
      ring("rubber", [[r * 0.85, body - 0.14], [r * 0.83, body - 0.035]]),
      ring("steel", [[r * 0.75, body - 0.08], [r * 0.74, body + 0.015], [b * 1.22, body + 0.015], [b * 1.18, body - 0.12]]),
      ring("plastic-black", [[b * 1.22, body - 0.2], [b * 1.22, body - 0.06]]),
    );
  }
  const at = place(0, 0, 0, 0, compact ? 0 : 26, 0);
  return { pieces: [...pieces, ...print.map((part) => ({ ...part, at }))] };
}

export const BRANDED_ART: Record<string, () => Gadget> = Object.fromEntries(
  BRANDED_CELLS.map(({ key, make, size }) => [key, () => brandedCell(make, size)]),
);
