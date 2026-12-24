// What game controllers share: their round buttons and direction pads, the letters that name a button, the cord and its plug. Every one stands on z = 0 of its frame and faces +Z.
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { crossPad, roundButton } from "../buttons.ts";
import { filleted } from "../forms.ts";
import type { Material, Vec3 } from "../kit.ts";
import { atDepth, circle, type Piece, place, type Point, type Press, sheet, skin, solid, type Solid, type SolidOptions, wire } from "../solid.ts";
import { crossOf } from "./consoles-early.ts";
import { seam } from "./parts.ts";

type Frame = ReturnType<typeof place>;

/** The strokes of the letters and digits on buttons, in a box one high about its middle. */
const STROKES: Readonly<Record<string, readonly (readonly Point[])[]>> = {
  A: [[[-0.36, -0.5], [0, 0.5], [0.36, -0.5]], [[-0.23, -0.18], [0.23, -0.18]]],
  B: [[[0, 0], [0.2, 0.04], [0.29, 0.25], [0.2, 0.46], [0, 0.5], [-0.3, 0.5], [-0.3, -0.5], [0.04, -0.5], [0.26, -0.45], [0.34, -0.25], [0.26, -0.04], [0, 0], [-0.3, 0]]],
  C: [[[0.32, 0.3], [0.18, 0.46], [-0.06, 0.5], [-0.28, 0.36], [-0.36, 0], [-0.28, -0.36], [-0.06, -0.5], [0.18, -0.46], [0.32, -0.3]]],
  E: [[[0.3, 0.5], [-0.28, 0.5], [-0.28, -0.5], [0.3, -0.5]], [[-0.28, 0.02], [0.2, 0.02]]],
  L: [[[-0.26, 0.5], [-0.26, -0.5], [0.3, -0.5]]],
  R: [[[-0.3, -0.5], [-0.3, 0.5], [0.08, 0.5], [0.28, 0.42], [0.32, 0.24], [0.28, 0.06], [0.08, -0.02], [-0.3, -0.02]], [[0.04, -0.02], [0.36, -0.5]]],
  S: [[[0.3, 0.34], [0.16, 0.49], [-0.14, 0.49], [-0.3, 0.34], [-0.28, 0.14], [0.26, -0.12], [0.3, -0.34], [0.14, -0.49], [-0.16, -0.49], [-0.31, -0.34]]],
  T: [[[-0.36, 0.5], [0.36, 0.5]], [[0, 0.5], [0, -0.5]]],
  X: [[[-0.34, 0.5], [0.34, -0.5]], [[0.34, 0.5], [-0.34, -0.5]]],
  Y: [[[-0.36, 0.5], [0, 0], [0.36, 0.5]], [[0, 0], [0, -0.5]]],
  Z: [[[-0.32, 0.5], [0.32, 0.5], [-0.32, -0.5], [0.32, -0.5]]],
};

/** A letter, or a plain word that names a button, `high` tall and its strokes `thick`, lying on a face about its middle. */
export function letter(mat: Material, word: string, high: number, thick: number, at: Frame, more: SolidOptions & { step?: number } = {}): Solid {
  const { step = high * 1.02, ...rest } = more;
  const strokes = [...word].flatMap((name, i) => (STROKES[name] ?? []).map((line) => seam(line.map(([x, y]): Point => [x * high + (i - (word.length - 1) / 2) * step, y * high]), thick, place()).mesh));
  return solid(mat, mergeGeometries(strokes).translate(0, 0, 0.05), at, { weight: 0, ...rest });
}

/** The outline of a cross with every corner rounded. */
export const roundCross = (w: number, arm: number, r: number, seg = 3): Point[] => filleted(crossOf(w, arm).map(([x, y]) => [x, y, r]), seg);

/** What a direction pad answers to: its four arms, each going down by `travel`. */
export const arms = (travel = 1.2): Press => ({ names: ["up", "down", "left", "right"], travel });

/** A direction pad in its opening: a dark well, and the cross standing `high` out of it. */
export const dpad = (mat: Material, w: number, arm: number, high: number, at: Frame, more: Parameters<typeof crossPad>[3] & { gap?: number; travel?: number } = {}): Piece[] => {
  const { gap = 1.1, travel, ...shape } = more;
  return [sheet("hole", crossOf(w + 2 * gap, arm + 2 * gap), at, { weight: 0.4, lift: 0.08 }), solid(mat, crossPad(w, arm, high, shape), at, { weight: 0.7, press: arms(travel), line: skin([atDepth(crossOf(w, arm), 0), atDepth(crossOf(w, arm), high)]) })];
};

/** A round button in its well: its name, and how far it goes down. */
export const button = (name: string, travel: number, mat: Material, r: number, high: number, at: Frame, more: Parameters<typeof roundButton>[2] & { gap?: number; group?: string } = {}): Piece[] => {
  const { gap = 0.35, group, ...shape } = more;
  return [sheet("hole", circle(r + gap, 28), at, { weight: 0, lift: 0.08, only: "mesh" }), solid(mat, roundButton(r, high, shape), at, { weight: 0.7, group, press: { names: [name], travel }, line: skin([atDepth(circle(r, 20), 0), atDepth(circle(r, 20), high)], 50) })];
};

/** A solid placed again so that the way it is pressed runs along its own +Z: its shape stays where it is. */
export const facingOut = (piece: Solid, at: Frame): Solid => {
  const back = at.clone().invert().multiply(piece.at);
  return { ...piece, at, mesh: piece.mesh.clone().applyMatrix4(back), line: piece.line?.clone().applyMatrix4(back) };
};

/** A cord through points, round and soft. */
export const cord = (mat: Material, points: readonly Vec3[], r: number, seg = 28): Solid => wire(mat, points, r, { weight: 0.6 }, seg, 10);
