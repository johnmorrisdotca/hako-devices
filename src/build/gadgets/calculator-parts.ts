// What pocket calculators share: keys laid out from data, each a cap of its own in its well with its name on it or over it, the writing on their plates, and the frame round a window.
// Every part stands on z = 0 of its frame and faces +Z.
import * as THREE from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { capGeometry } from "../caps.ts";
import { type CapShape, capTop, type PlacedKey, tallCap } from "../keys.ts";
import type { Material, Vec3 } from "../kit.ts";
import { type Point, roundRect, shapeOf, sheet, softNormals, solid, type Solid, type SolidOptions } from "../solid.ts";
import { written } from "./calculator-letters.ts";
import { ink } from "./ink.ts";
import { eased } from "./pocket-parts.ts";

type Frame = THREE.Matrix4;

/** A word on a key: what it says, how tall and how thick its strokes are, and its ink. Letters set close have a small `gap`, and narrow ones a `narrow` under 1. `up` moves it up the face it lies on. */
export interface Says {
  word: string;
  high: number;
  thick: number;
  ink: Material;
  up?: number;
  gap?: number;
  narrow?: number;
  /** Its left end stands on its place when this is -1, and its right end when it is 1, in place of its middle. */
  side?: -1 | 1;
  /** One letter under another, `down` from each to the next. */
  down?: number;
  /** In the mesh only: too fine for the drawing. */
  fine?: boolean;
}

/** The kind of a key: its cap, how far it goes down, and the room round it in its well. */
export interface CapKind {
  mat: Material;
  shape: Omit<CapShape, "material">;
  /** A cap with an outline of its own in place of the four-sided one. */
  made?: (key: CalculatorKey, plain: boolean) => THREE.BufferGeometry;
  travel: number;
  well?: number;
  /** In the drawing too it has its own colour, with its edges as lines. */
  bright?: boolean;
  /** How sharp an edge of a bright one is to have a line, in degrees: 30 when it is left out. */
  crease?: number;
}

export interface CalculatorKey {
  /** What it is called when it is pressed. */
  name: string;
  /** Its middle and its foot, in millimetres on its face. */
  x: number;
  y: number;
  w: number;
  h: number;
  kind: string;
  /** Turned about its middle, in degrees. */
  turn?: number;
  /** On its top, and on the slope of its front. */
  top?: Says;
  slope?: Says;
}

const placed = (key: CalculatorKey): PlacedKey => ({ x: key.x, y: key.y, w: key.w, h: key.h, profile: "flat", stuff: "plastic" });

const placeOf = (key: CalculatorKey) => new THREE.Matrix4().makeTranslation(key.x, key.y, 0).multiply(new THREE.Matrix4().makeRotationZ(((key.turn ?? 0) * Math.PI) / 180));

/** The strokes of a word about the origin of its face. */
const strokesOf = ({ word, high, gap, narrow, up = 0, down, side }: Says): Point[][] => {
  const lines = (down ? [...word].flatMap((sign, i) => written(sign, high).map((line) => line.map(([x, y]): Point => [x, y - (i - (word.length - 1) / 2) * down]))) : written(word, high, { gap, narrow })).map((line) => line.map(([x, y]): Point => [x, y + up]));
  const ends = side ? lines.flat().map(([x]) => x * side) : [0];
  const far = Math.max(...ends) * (side ?? 0);
  return side ? lines.map((line) => line.map(([x, y]): Point => [x - far, y])) : lines;
};

/** One thing on a face: its mesh, its plain mesh for the drawing, its strokes when it is writing, and the key it goes down with. */
interface Part {
  mesh: THREE.BufferGeometry;
  line: THREE.BufferGeometry;
  strokes: Vec3[][];
  name?: string;
  travel?: number;
}

/** Many parts of one material as one solid, and key by key in a device built to move. */
function together(mat: Material, parts: readonly Part[], at: Frame, group: string, more: SolidOptions, thick?: number): Solid {
  const one = (list: readonly Part[], to: Frame, rest: SolidOptions) =>
    solid(mat, mergeGeometries(list.map((part) => part.mesh)), to, { ...more, ...(more.only === "mesh" ? {} : { line: mergeGeometries(list.map((part) => part.line)) }), ...(thick ? { pen: { lines: list.flatMap((part) => part.strokes), thick } } : {}), ...rest });
  const split = parts.every((part) => part.name) ? (to: Frame) => parts.map((part) => one([part], to, { group, press: { names: [part.name ?? ""], travel: part.travel ?? 1 } })) : undefined;
  return one(parts, at, { split });
}

/** Strokes lying on a face, as a part. */
function strokePart(strokes: readonly (readonly Point[])[], thick: number, face: Frame, longest?: number): Part {
  const all = strokes.flat();
  const [x0, x1, y0, y1] = [Math.min(...all.map((p) => p[0])), Math.max(...all.map((p) => p[0])), Math.min(...all.map((p) => p[1])), Math.max(...all.map((p) => p[1]))];
  const out = 0.05;
  const room = new THREE.PlaneGeometry(x1 - x0 + 0.5, y1 - y0 + 0.5).toNonIndexed().translate((x0 + x1) / 2, (y0 + y1) / 2, out);
  room.deleteAttribute("uv");
  const mesh = ink(strokes, thick, { longest }).translate(0, 0, 0.06);
  return { mesh: mesh.applyMatrix4(face), line: room.applyMatrix4(face), strokes: strokes.map((line) => line.map(([x, y]) => new THREE.Vector3(x, y, out).applyMatrix4(face).toArray() as Vec3)) };
}

const wordPart = (says: Says, face: Frame) => strokePart(strokesOf(says), says.thick, face);

/** Strokes of one ink on a face, such as the digits on a display, or `high` over it. */
export const strokes = (mat: Material, lines: readonly (readonly Point[])[], thick: number, at: Frame, more: SolidOptions = {}, high = 0, longest?: number): Solid => together(mat, [strokePart(lines, thick, new THREE.Matrix4().makeTranslation(0, 0, high), longest)], at, "strokes", { weight: 0, ...more }, thick);

/** Parts sorted by a word that says which belong together, in the order they come. */
function sorted<T>(list: readonly T[], by: (item: T) => string): Map<string, T[]> {
  const out = new Map<string, T[]>();
  for (const item of list) out.set(by(item), [...(out.get(by(item)) ?? []), item]);
  return out;
}

/** Writing on a face, each word about its own place: one solid for each ink. */
export const words = (list: readonly (Says & { x: number; y: number })[], at: Frame): Solid[] =>
  [...sorted(list, (each) => `${each.ink} ${each.thick} ${each.fine ?? false}`)].map(([, some]) =>
    together(some[0].ink, some.map((each) => wordPart(each, new THREE.Matrix4().makeTranslation(each.x, each.y, 0))), at, "words", { weight: 0, ...(some[0].fine ? { only: "mesh" } : {}) }, some[0].thick));

/** The keys of a calculator on their face: the wells, the caps and what is written on them. */
export function keypad(keys: readonly CalculatorKey[], kinds: Readonly<Record<string, CapKind>>, at: Frame, more: SolidOptions = {}): Solid[] {
  const kindOf = (key: CalculatorKey) => {
    const kind = kinds[key.kind];
    if (!kind) throw new Error(`no kind of key ${key.kind}`);
    return kind;
  };
  const well = keys.flatMap((key) => {
    const { well: room = 0.35, shape } = kindOf(key);
    if (room <= 0) return [];
    return [sheet("hole", roundRect(key.w + 2 * room, key.h + 2 * room, (shape.round ?? 1) + room, 3), new THREE.Matrix4(), { lift: 0.03 }).mesh.translate(key.x, key.y, 0)];
  });
  const caps = [...sorted(keys, (key) => key.kind)].map(([name, some]) => {
    const kind = kindOf(some[0]);
    const { shape, travel, mat, made, bright } = kind;
    const full: CapShape = { ...shape, material: mat };
    const [side, front, back] = shape.inset;
    const parts = some.map((key): Part => ({
      mesh: (made ? made(key, false) : tallCap(placed(key), full).clone()).applyMatrix4(placeOf(key)),
      line: (made ? made(key, true) : capGeometry(key.w, key.h, { high: shape.height, side, front, back }, true)).applyMatrix4(placeOf(key)),
      strokes: [],
      name: key.name,
      travel,
    }));
    return together(mat, parts, at, `keys-${name}`, { weight: 0.5, ...(bright ? { tint: true, crease: kind.crease ?? 30, inner: 0.35 } : { tops: 0.35, crease: 180 }), ...more });
  });
  const said = keys.flatMap((key) => {
    const { shape, travel, mat } = kindOf(key);
    const top = capTop(placed(key), { ...shape, material: mat });
    const [y0, y1, z] = [top[0][1], top[2][1], top[0][2]];
    const slant = Math.atan2(z, y0 + key.h / 2);
    const faces: [Says | undefined, Frame][] = [
      [key.top, new THREE.Matrix4().makeTranslation(0, (y0 + y1) / 2, z + Math.max(0, -(shape.dish ?? 0)))],
      [key.slope, new THREE.Matrix4().makeTranslation(0, (y0 - key.h / 2) / 2, z / 2).multiply(new THREE.Matrix4().makeRotationX(slant)).multiply(new THREE.Matrix4().makeTranslation(0, 0, 0.12))],
    ];
    return faces.flatMap(([says, face]) => (says ? [{ says, part: { ...wordPart(says, placeOf(key).multiply(face)), name: key.name, travel } }] : []));
  });
  const names = [...sorted(said, ({ says }) => `${says.ink} ${says.thick} ${says.fine ?? false}`)].map(([kind, some]) =>
    together(some[0].says.ink, some.map(({ part }) => part), at, `names-${kind}`, { weight: 0, ...(some[0].says.fine ? { only: "mesh" } : {}) }, some[0].says.thick));
  return [...(well.length ? [solid("hole", mergeGeometries(well), at, { weight: 0, only: "mesh" })] : []), ...caps, ...names];
}

/** The dark floor is behind the plate. The caps start there so their skirts
 * still cover the opening at the end of a press. */
export function insetKeys(keys: readonly CalculatorKey[], kinds: Readonly<Record<string, CapKind>>, mat: Material, outline: Point[], at: Frame): Solid[] {
  const depth = 0.8;
  const holes = keys.map(({ x, y, w, h }) => spot(x, y, w + 0.8, h + 0.8, 0.85, 1));
  const caps = Object.fromEntries(Object.entries(kinds).map(([name, kind]): [string, CapKind] => {
    const { height, inset: [side, front, back], round } = kind.shape;
    return [name, {
      ...kind,
      well: 0,
      made: (key, plain) => capGeometry(key.w, key.h, { high: height, side, front, back, round }, plain),
    }];
  }));
  return [
    sheet("hole", outline, at, { weight: 0, lift: 0.02, only: "mesh" }),
    solid(mat, eased(outline, 0.03, depth, { holes, front: 0.3, ends: [false, true], steps: 2 }), at, {
      line: sheet(mat, outline, at, { lift: depth }).mesh, weight: 0.5, tint: true,
    }),
    ...keypad(keys, caps, at),
  ];
}

/** A flat frame round an opening, `high` out of its face. */
export function framed(mat: Material, outer: readonly Point[], inner: readonly Point[], high: number, at: Frame, more: SolidOptions = {}): Solid {
  const made = new THREE.ExtrudeGeometry(shapeOf(outer, [inner]), { depth: high, bevelEnabled: false, steps: 1 });
  made.deleteAttribute("uv");
  return solid(mat, softNormals(made, 0.5), at, { weight: 0.5, ...more });
}

/** Many small flat pieces of one material on a face, as one solid. */
export const flats = (mat: Material, shapes: readonly (readonly Point[])[], at: Frame, more: SolidOptions & { lift?: number } = {}): Solid => {
  const { lift = 0.06, ...rest } = more;
  return solid(mat, mergeGeometries(shapes.map((points) => sheet(mat, points, at, { lift }).mesh)), at, { weight: 0, ...rest });
};

/** A rounded rectangle about a place of its own. */
export const spot = (x: number, y: number, w: number, h: number, r = 0, seg = 3): Point[] => roundRect(w, h, r, seg).map(([u, v]): Point => [u + x, v + y]);
