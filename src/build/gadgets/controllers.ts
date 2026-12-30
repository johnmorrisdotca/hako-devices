// What game controllers share: their round buttons and direction pads, the letters that name a button, the cord and its plug. Every one stands on z = 0 of its frame and faces +Z.
import { crossPad, roundButton } from "../buttons.ts";
import { filleted } from "../forms.ts";
import type { Material, Vec3 } from "../kit.ts";
import { atDepth, circle, type Piece, place, type Point, type Press, sheet, skin, solid, type Solid, type SolidOptions, wire } from "../solid.ts";
import { crossOf } from "./consoles-early.ts";
import { written } from "./calculator-letters.ts";
import { STROKES, strokesFor } from "./letters.ts";
import { ink } from "./ink.ts";

type Frame = ReturnType<typeof place>;

/** A letter, or a plain word that names a button, `high` tall and its strokes `thick`, lying on a face about its middle; `wide` is the most room it has. A word with a sign that the alphabet of even steps does not have is set as written words are. */
export function letter(mat: Material, word: string, high: number, thick: number, at: Frame, more: SolidOptions & { step?: number; wide?: number } = {}): Solid {
  const { step = high * 1.02, wide, ...rest } = more;
  const even = [...word].every((name) => name === " " || STROKES[name]);
  const spans = even ? [...word].map((name) => (name === " " ? 0 : Math.max(...strokesFor(name).flat().map(([x]) => Math.abs(x))) * 2 * high)) : [];
  const set = even
    ? [...word].flatMap((name, i) => strokesFor(name).map((line) => line.map(([x, y]): Point => [x * high + (i - (word.length - 1) / 2) * step, y * high])))
    : written(word, high);
  const xs = set.flat().map(([x]) => x);
  const room = wide ? Math.min(1, wide / (Math.max(...xs) - Math.min(...xs))) : 1;
  const lines = set.map((line) => line.map(([x, y]): Point => [x * room, y]));
  // strokes no heavier than leaves air between the two letters that stand closest
  const air = spans.slice(1).map((span, i) => (span && spans[i] ? step - (span + spans[i]) / 2 : Infinity));
  const fine = Math.min(thick, room * Math.max(0.08 * high, 0.75 * Math.min(Infinity, ...air)), even ? thick : room * 0.14 * high);
  return solid(mat, ink(lines, word.length > 1 ? fine : thick).translate(0, 0, 0.11), at, { weight: 0, ...rest, lettering: true });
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

export const buttonCrown = (radius: number, dome: number) => (x: number, y: number) => dome * (1 - (x * x + y * y) / (radius * radius));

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
