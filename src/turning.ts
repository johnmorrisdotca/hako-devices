// Parts that go round in a device: the reels of a projector, the drum of a washing machine. No three.js here: a model is any tree of objects with a turn.
import type { ClockModel } from "./clock.ts";

/** What the file says of a part that turns: its name, and the axis it goes round. */
interface Turning {
  name: string;
  axis: readonly [number, number, number];
}

/**
 * Turns a part of a device's model, such as a projector's `reel-feed` or a washing machine's `drum`. `model` is what a three.js loader made of the device's .glb, or anything it is in.
 *
 * @param model The device, or anything it is in.
 * @param name The part's name.
 * @param radians How far it has turned from where the file has it, anticlockwise as its axis points at the reader.
 * @returns How many parts of that name it turned: 0 when there is none.
 * @example
 * ```ts
 * import { turnPart } from "@johnmorrisdotca/hako-devices";
 *
 * // `scene` is any three.js object with the device's .glb in it
 * const scene = { children: [] };
 * console.log(turnPart(scene, "drum", Math.PI / 2)); // 0: no drum in it
 * ```
 */
export function turnPart(model: ClockModel, name: string, radians: number): number {
  let turned = 0;
  const part = model.userData?.turn as Turning | undefined;
  if (part?.name === name && model.quaternion) {
    const s = Math.sin(radians / 2);
    model.quaternion.set(part.axis[0] * s, part.axis[1] * s, part.axis[2] * s, Math.cos(radians / 2));
    turned++;
  }
  for (const child of model.children ?? []) turned += turnPart(child, name, radians);
  return turned;
}
