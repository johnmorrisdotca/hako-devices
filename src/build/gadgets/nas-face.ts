import type { NasBox } from "../../nas-rows.ts";

/** From a picture's units to millimetres on a face: across from its middle, up from its foot. */
export const scale = ([x0, y0, x1, y1]: NasBox, w: number, h: number) => ({
  x: (px: number) => ((px - (x0 + x1) / 2) / (x1 - x0)) * w,
  y: (py: number) => ((y1 - py) / (y1 - y0)) * h,
  wide: (by: number) => (by / (x1 - x0)) * w,
  high: (by: number) => (by / (y1 - y0)) * h,
});
