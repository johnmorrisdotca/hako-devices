// What the telephones with keys share: outlines followed on a photograph and smoothed into curves, caps with a domed top that go down, and the writing on them.
import * as THREE from "three";
import type { Material } from "../kit.ts";
import { atDepth, inset, type Piece, type Point, place, pushed, type Solid, skin, solid } from "../solid.ts";
import { strokes, words } from "./calculator-parts.ts";

/** Points of a photograph to millimetres: the pixel of the middle line, of the foot, and how many millimetres a pixel is across and up. */
export const traced = (middle: number, foot: number, across: number, up = across) => (points: readonly Point[]): Point[] => points.map(([x, y]): Point => [(x - middle) * across, (foot - y) * up]);

/** An outline given anticlockwise. */
export function anti(points: readonly Point[]): Point[] {
  const area = points.reduce((sum, [x, y], i) => sum + x * points[(i + 1) % points.length][1] - points[(i + 1) % points.length][0] * y, 0);
  return area < 0 ? [...points].reverse() : [...points];
}

/** A closed curve through the points, `per` steps from each to the next, anticlockwise. */
export function smooth(points: readonly Point[], per = 3): Point[] {
  const curve = new THREE.CatmullRomCurve3(points.map(([x, y]) => new THREE.Vector3(x, y, 0)), true, "centripetal");
  return anti(curve.getPoints(points.length * per).slice(0, -1).map((v): Point => [v.x, v.y]));
}

/** A symmetrical outline from its right half, from the middle of the top down to the middle of the foot. */
export const mirrored = (half: readonly Point[]): Point[] => [...half, ...half.slice(1, -1).reverse().map(([x, y]): Point => [-x, y])];

export const middle = (points: readonly Point[]): [number, number] => {
  const xs = points.map(([x]) => x);
  const ys = points.map(([, y]) => y);
  return [(Math.min(...xs) + Math.max(...xs)) / 2, (Math.min(...ys) + Math.max(...ys)) / 2];
};

/** A cap facing +Z from 0: a short wall, a round shoulder and a top that swells to `high`. */
export function domed(outline: readonly Point[], high: number, round = 0.9): THREE.BufferGeometry {
  const r = Math.min(round, high * 0.7);
  const rings = [[0, 0], [0, high - r], [r * 0.25, high - r * 0.45], [r * 0.65, high - r * 0.15], [r * 1.25, high]] as const;
  return skin(rings.map(([by, z]) => atDepth(by > 0 ? inset(outline, by) : outline, z)), 55, [false, true]);
}

export interface Says {
  /** Letters and digits, or strokes about the middle of the writing. */
  word?: string;
  lines?: readonly (readonly Point[])[];
  high?: number;
  thick?: number;
  /** Where it stands, from the middle of the key. */
  at?: Point;
  turn?: number;
  ink?: Material;
  /** In the model only, when it is too fine for a drawing. */
  only?: "mesh";
}

export interface PhoneKey {
  name: string;
  outline: readonly Point[];
  mat: Material;
  /** How far the top of the cap stands from the face. */
  high?: number;
  says?: readonly Says[];
  ink?: Material;
  /** A key that rocks has the names of its arms, and turns by `turn` degrees about `pivot`. */
  arms?: readonly string[];
  /** A plainer outline for the drawing's one line, where there are too many keys for the cap's own two. */
  drawn?: readonly Point[];
  pivot?: Point;
  turn?: number;
}

export interface Caps {
  /** The face the keys stand on. */
  face: number;
  /** The dark gap round each cap, in millimetres. */
  well?: number;
  wellMat?: Material;
  travel?: number;
}

/** A telephone's keys: the gap round each, its cap, and what is written on it, all going down together. */
export function phoneKeys(keys: readonly PhoneKey[], { face, well = 0.35, wellMat = "hole", travel = 0.7 }: Caps): Piece[] {
  return keys.flatMap((key) => {
    const { name, outline, mat, high = 1.3, says = [], arms, turn = 0, drawn } = key;
    const [cx, cy] = key.pivot ?? middle(outline);
    // the cap's own frame: at the middle of the key, turned so that the arms of a rocker lie along its up and across
    const at = place(cx, cy, face, 0, 0, turn);
    const back = new THREE.Matrix4().makeRotationZ((-turn * Math.PI) / 180).multiply(new THREE.Matrix4().makeTranslation(-cx, -cy, 0));
    const turned = ([x, y]: Point): Point => {
      const p = new THREE.Vector3(x, y, 0).applyMatrix4(back);
      return [p.x, p.y];
    };
    const own = outline.map(turned);
    const plain = drawn?.map(turned);
    const press = { names: arms ?? [name], travel };
    const cap: Solid = solid(mat, domed(own, high), at, { weight: 0.55, plain: true, tint: true, press, line: skin(plain ? [atDepth(plain, high - 0.05), atDepth(plain, high)] : [atDepth(own, 0), atDepth(own, high)], 30, [false, true]) });
    // the gap is in the mesh only: in a drawing the cap's own line says as much for fewer bytes
    const gap: Piece[] = well > 0 ? [pushed(wellMat, inset(outline, -well), 0.12, 0, place(0, 0, face - 0.02), { weight: 0, only: "mesh" })] : [];
    const writing = says.flatMap(({ word, lines, high: size = 2.4, thick = size * 0.13, at: [dx, dy] = [0, 0], turn: tilt = 0, ink = key.ink ?? "case-ink", only }) => {
      const where = place(cx + dx, cy + dy, face + high + 0.03, 0, 0, tilt);
      const made = word === undefined ? [strokes(ink, lines ?? [], thick, where)] : words([{ word, high: size, ink, thick, x: 0, y: 0 }], where);
      return made.map((piece): Solid => ({ ...piece, press, split: undefined, ...(only && { only }) }));
    });
    return [...gap, cap, ...writing];
  });
}

/** The writing of a telephone's number key: the digit, and its letters beside it. */
export function numbered(digit: string, letters: string, wide: number, { high = 3.1, small = 2 }: { high?: number; small?: number } = {}): Says[] {
  if (!letters) return [{ word: digit, high, at: [0, 0] }];
  const all = high * 0.6 + letters.length * small * 0.62;
  const start = -Math.min(all, wide - 1) / 2;
  return [
    { word: digit, high, thick: high * 0.14, at: [start + high * 0.3, 0] },
    { word: letters, high: small, at: [start + high * 0.6 + (letters.length * small * 0.62) / 2 + 0.3, -(high - small) / 3] },
  ];
}

const ring = (cx: number, cy: number, r: number): Point[] => Array.from({ length: 11 }, (_, i): Point => [cx + r * Math.cos((i / 10) * 2 * Math.PI), cy + r * Math.sin((i / 10) * 2 * Math.PI)]);
/** The signs a telephone's keys carry, one high about their middle. */
export const PHONE_SIGNS = {
  /** The sign for the messages: two rings on a line, like the reels of a tape. */
  mail: (s: number): Point[][] => [ring(-0.55 * s, 0, 0.3 * s), ring(0.55 * s, 0, 0.3 * s), [[-0.55 * s, -0.3 * s], [0.55 * s, -0.3 * s]]],
  space: (s: number): Point[][] => [[[-0.6 * s, 0.1 * s], [-0.6 * s, -0.25 * s], [0.6 * s, -0.25 * s], [0.6 * s, 0.1 * s]]],
  shift: (s: number): Point[][] => [[[0, 0.55 * s], [-0.45 * s, 0.05 * s], [-0.2 * s, 0.05 * s], [-0.2 * s, -0.45 * s], [0.2 * s, -0.45 * s], [0.2 * s, 0.05 * s], [0.45 * s, 0.05 * s], [0, 0.55 * s]]],
  star: (s: number): Point[][] => [0, 60, 120].map((a) => {
    const [x, y] = [0.5 * s * Math.cos((a * Math.PI) / 180 + Math.PI / 2), 0.5 * s * Math.sin((a * Math.PI) / 180 + Math.PI / 2)];
    return [[-x, -y], [x, y]] as Point[];
  }),
  plus: (s: number): Point[][] => [[[-0.4 * s, 0], [0.4 * s, 0]], [[0, -0.4 * s], [0, 0.4 * s]]],
} as const;

/** A raised or sunken shape on the face, standing from `from` to `to`. */
export const plateOn = (mat: Material, outline: readonly Point[], from: number, to: number, edge = 0.25, weight = 0.5): Solid => pushed(mat, outline, to - from, edge, place(0, 0, from), { weight, plain: true, tint: true }, 2);

/** A band of an even width along a line, as an outline. */
export function band(line: readonly Point[], wide: number): Point[] {
  const normal = (i: number): Point => {
    const [a, b] = [line[Math.max(0, i - 1)], line[Math.min(line.length - 1, i + 1)]];
    const long = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
    return [(-(b[1] - a[1]) / long) * (wide / 2), ((b[0] - a[0]) / long) * (wide / 2)];
  };
  const over = line.map(([x, y], i): Point => [x + normal(i)[0], y + normal(i)[1]]);
  const under = line.map(([x, y], i): Point => [x - normal(i)[0], y - normal(i)[1]]);
  return anti([...over, ...under.reverse()]);
}

export const oval = (x: number, y: number, a: number, b: number, seg = 20, turn = 0): Point[] => {
  const t = (turn * Math.PI) / 180;
  return Array.from({ length: seg }, (_, i): Point => {
    const [u, v] = [a * Math.cos((2 * Math.PI * i) / seg), b * Math.sin((2 * Math.PI * i) / seg)];
    return [x + u * Math.cos(t) - v * Math.sin(t), y + u * Math.sin(t) + v * Math.cos(t)];
  });
};

