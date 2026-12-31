// Parts that go round in a device: the reels of a projector, the drum of a washing machine. No three.js here: a model is any tree of objects with a turn.
import type { ClockModel } from "./clock.ts";

/** What the file says of a part that turns: its name, and the axis it goes round. */
interface Turning {
  name: string;
  axis: readonly [number, number, number];
  /** Where the part lies from the point it turns about, in metres, when that is not its own middle; and how far it has turned from there. */
  arm?: readonly [number, number, number];
  now?: number;
  /** A lid: how far it turns from where the file has it until it is shut, in radians. */
  shut?: number;
}

type Triple = readonly [number, number, number];
/** A place turned round an axis. */
function round([x, y, z]: Triple, [a, b, c]: Triple, angle: number): Triple {
  const [cos, sin] = [Math.cos(angle), Math.sin(angle)];
  const along = (a * x + b * y + c * z) * (1 - cos);
  return [x * cos + (b * z - c * y) * sin + a * along, y * cos + (c * x - a * z) * sin + b * along, z * cos + (a * y - b * x) * sin + c * along];
}

/** Sets one part's turn, and moves it round the point it turns about. */
function turnTo(node: ClockModel, part: Turning, radians: number): boolean {
  if (!node.quaternion) return false;
  const s = Math.sin(radians / 2);
  node.quaternion.set(part.axis[0] * s, part.axis[1] * s, part.axis[2] * s, Math.cos(radians / 2));
  if (part.arm && node.position) {
    const [from, to] = [round(part.arm, part.axis, part.now ?? 0), round(part.arm, part.axis, radians)];
    node.position.x += to[0] - from[0];
    node.position.y += to[1] - from[1];
    node.position.z += to[2] - from[2];
  }
  part.now = radians;
  return true;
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
  if (part?.name === name && turnTo(model, part, radians)) turned++;
  for (const child of model.children ?? []) turned += turnPart(child, name, radians);
  return turned;
}

/**
 * Opens or shuts the lid of a laptop whose file has it as a part of its own, with the picture in it.
 *
 * @param model The laptop, or anything it is in.
 * @param open How far it is open: 0 is shut, 1 is as it stands in the file, and a little over 1 leans it further back.
 * @returns How many parts of a lid it moved: 0 when the lid is not a part of its own.
 * @example
 * ```ts
 * import { foldLid } from "@johnmorrisdotca/hako-devices";
 *
 * // `scene` is any three.js object with a laptop's .glb in it
 * const scene = { children: [] };
 * console.log(foldLid(scene, 0)); // 0: no laptop in it
 * ```
 */
export function foldLid(model: ClockModel, open: number): number {
  const part = model.userData?.turn as Turning | undefined;
  let moved = part?.shut !== undefined && turnTo(model, part, part.shut * (1 - open)) ? 1 : 0;
  for (const child of model.children ?? []) moved += foldLid(child, open);
  return moved;
}
