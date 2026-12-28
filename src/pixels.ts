// How sharp the 3D canvas may be. The backing store is width x height x ratio squared, and a view as big as a 5K screen at a ratio of 2 would ask the graphics card for 15 million pixels, every frame. Pure.

/**
 * The most the backing store may hold, in pixels (a 620 x 827 view at a ratio of 2 is 2 million).
 *
 * @example
 * ```ts
 * import { MAX_PIXELS } from "@johnmorrisdotca/hako-devices";
 * console.log(MAX_PIXELS); // 6000000
 * ```
 */
export const MAX_PIXELS = 6_000_000;
/**
 * The longest side the backing store may have.
 *
 * @example
 * ```ts
 * import { MAX_SIDE } from "@johnmorrisdotca/hako-devices";
 * console.log(MAX_SIDE); // 4096
 * ```
 */
export const MAX_SIDE = 4096;
/**
 * The sharpest ratio ever used, however dense the screen.
 *
 * @example
 * ```ts
 * import { MAX_RATIO } from "@johnmorrisdotca/hako-devices";
 * console.log(MAX_RATIO); // 2
 * ```
 */
export const MAX_RATIO = 2;

/**
 * The device pixel ratio to draw a `width` x `height` view at: the screen's own, held to 2, to 4096 pixels a side and to 6 million pixels in all.
 *
 * @param width The view's width in CSS pixels.
 * @param height The view's height in CSS pixels.
 * @param deviceRatio The screen's own ratio, `devicePixelRatio`.
 * @returns The ratio to use, never under 0.25. A `deviceRatio` that is not a positive number counts as 1.
 * @example
 * ```ts
 * import { pixelRatioFor } from "@johnmorrisdotca/hako-devices";
 * console.log(pixelRatioFor(620, 827, 3)); // 2
 * console.log(pixelRatioFor(2560, 1440, 2).toFixed(2)); // 1.28
 * ```
 */
export function pixelRatioFor(width: number, height: number, deviceRatio: number): number {
  const w = Math.max(1, width);
  const h = Math.max(1, height);
  const wanted = Number.isFinite(deviceRatio) && deviceRatio > 0 ? Math.min(deviceRatio, MAX_RATIO) : 1;
  return Math.max(0.25, Math.min(wanted, MAX_SIDE / Math.max(w, h), Math.sqrt(MAX_PIXELS / (w * h))));
}
