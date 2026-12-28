// Where the camera stands for a device's 3D view when it first shows, and so where its drawing is drawn from: one rule for both, so the drawing turns into the
// 3D view without a jump. A front three-quarter view; a flat board seen from higher up, and a device with a screen looked at a little towards the screen so its
// words can be read. Pure, in any unit.

/**
 * A point or a size in three dimensions: x, y (up) and z.
 *
 * @example
 * ```ts
 * import type { Vec3 } from "@johnmorrisdotca/hako-devices";
 * const corner: Vec3 = [42.5, 17, 28];
 * console.log(corner[1]); // 17
 * ```
 */
export type Vec3 = [number, number, number];

/**
 * The camera's field of view, in degrees, top to bottom.
 *
 * @example
 * ```ts
 * import { FOV_DEG } from "@johnmorrisdotca/hako-devices";
 * console.log(FOV_DEG); // 30
 * ```
 */
export const FOV_DEG = 30;

/**
 * Where the camera looks, where it stands and how far that is, in the unit of the bounds it was made from.
 *
 * @example
 * ```ts
 * import { frameFor, type Framing } from "@johnmorrisdotca/hako-devices";
 * const view: Framing = frameFor([-42, 0, -28], [42, 17, 28], null, 320 / 220);
 * console.log(Math.round(view.distance)); // 194
 * ```
 */
export interface Framing {
  target: Vec3;
  position: Vec3;
  distance: number;
}

/** Whether a box is low for its footprint: such a device is looked at from higher up. */
export const isFlat = (min: Vec3, max: Vec3): boolean => max[1] - min[1] < 0.35 * Math.max(max[0] - min[0], max[2] - min[2]);

/** The box to frame for a device with a cord trailing off it: the device itself (`min` to `max`), and a third of the way to the end of its cord (`farMin` to `farMax`), so that the cord does not make it small and stays in the picture as it turns.
 * `flat` is the device's own, so that its cord moves the camera back and never changes the side it is seen from. */
export function trailing(min: Vec3, max: Vec3, farMin: Vec3, farMax: Vec3): { min: Vec3; max: Vec3; flat: boolean } {
  const part = (a: Vec3, b: Vec3) => a.map((v, i) => v + (b[i] - v) * 0.42) as Vec3;
  return { min: part(min, farMin), max: part(max, farMax), flat: isFlat(min, max) };
}

/**
 * The camera for a device whose bounds are `min` to `max`, its screen (if it has one) centred at `screen`, on a picture `aspect` wide for 1 tall.
 *
 * @param min The lowest corner of the device's bounds.
 * @param max The highest corner of the device's bounds.
 * @param screen The centre of its screen, or `null` when it has none.
 * @param aspect The picture's width divided by its height.
 * @param flat Whether it is looked at as a flat device, when the box holds more than the device itself.
 * @returns The camera for the first view of the device.
 * @example
 * ```ts
 * import { frameFor } from "@johnmorrisdotca/hako-devices";
 * const view = frameFor([-42, 0, -28], [42, 17, 28], null, 320 / 220);
 * console.log(view.target.map((value) => Math.round(value)).join()); // 0,6,0
 * ```
 */
export function frameFor(min: Vec3, max: Vec3, screen: Vec3 | null, aspect: number, flat = isFlat(min, max)): Framing {
  const size: Vec3 = [max[0] - min[0], max[1] - min[1], max[2] - min[2]];
  const centre: Vec3 = [(min[0] + max[0]) / 2, (min[1] + max[1]) / 2, (min[2] + max[2]) / 2];
  const radius = Math.hypot(...size) / 2;
  let target: Vec3 = [centre[0], flat ? min[1] + size[1] * 0.35 : centre[1], centre[2]];
  if (screen && flat) target = target.map((v, i) => v + (screen[i] - v) * 0.25) as Vec3;
  const fov = (FOV_DEG * Math.PI) / 180;
  const fit = Math.min(1, aspect);
  const factor = flat ? 0.98 : screen ? 1.02 : 1;
  const distance = ((radius / Math.sin(fov / 2)) * factor) / Math.sqrt(fit);
  const polar = ((flat ? (screen ? 36 : 46) : 68) * Math.PI) / 180;
  const azimuth = ((screen ? 18 : 32) * Math.PI) / 180;
  const direction: Vec3 = [Math.sin(polar) * Math.sin(azimuth), Math.cos(polar), Math.sin(polar) * Math.cos(azimuth)];
  return { target, position: target.map((v, i) => v + direction[i] * distance) as Vec3, distance };
}

/**
 * What the family's view controls report: the turn and tip in degrees, the zoom (1 is the whole device in the picture) and the pan in pixels.
 *
 * @example
 * ```ts
 * import type { ViewChoice } from "@johnmorrisdotca/hako-devices";
 * const front: ViewChoice = { yaw: 0, tilt: 0, zoom: 1, panX: 0, panY: 0 };
 * console.log(front.zoom); // 1
 * ```
 */
export interface ViewChoice {
  yaw: number;
  tilt: number;
  zoom: number;
  panX: number;
  panY: number;
}
