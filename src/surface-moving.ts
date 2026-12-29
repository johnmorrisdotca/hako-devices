import type { Opening } from "./moving.ts";
import { SLAB_ROWS } from "./slab-rows.ts";

const angles: Readonly<Record<string, number>> = {
  "surface-rt": 22,
  "surface-pro": 22,
  "surface-pro-2": 40,
  "surface-pro-3": 150,
  "surface-3": 60,
  "surface-go": 165,
  "surface-go-2": 165,
  "surface-go-3": 165,
  "surface-go-4": 165,
};

export const SURFACE_OPENINGS: Record<string, { kickstand: Opening }> = {};
for (const [key, , [, h, t]] of SLAB_ROWS) {
  const angle = angles[key];
  if (!angle) continue;
  SURFACE_OPENINGS[key] = {
    kickstand: { hinge: { at: [0, h / 2, -t + 0.75], axis: [1, 0, 0] }, angle, angleFrom: null, sound: "lid" },
  };
}
