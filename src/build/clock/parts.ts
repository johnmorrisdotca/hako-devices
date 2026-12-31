// What clocks are made of: dials, hands and digits that know the time, wood with a grain, and glass. Millimetres, each on the frame of its dial: x across, y up, z towards the reader.
import * as THREE from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { type ClockHand, type ClockPart, type ClockTime, clockTime, type ClockUnit, digitShows, handTurn, SHOWN_TIME } from "../../clock.ts";
import type { DeviceState } from "../../moving.ts";
import type { MovingNode } from "../moving-nodes.ts";
import { type Material, seeded } from "../kit.ts";
import { circle, place, type Point, shapeOf, sheet, type Solid, type SolidOptions, solid, surface } from "../solid.ts";
import { type Hand, inked, write } from "./figures.ts";

export type Frame = THREE.Matrix4;
/** A frame moved and turned from another. */
export const on = (frame: Frame, x = 0, y = 0, z = 0, turn = 0): Frame => frame.clone().multiply(place(x, y, z, 0, 0, turn));
/** The time a clock is built at. */
export const timeOf = (state?: DeviceState): ClockTime => clockTime(state?.time) ?? SHOWN_TIME;

const degrees = (radians: number) => (radians * 180) / Math.PI;

/** A hand on its arbor: `made` draws it pointing at twelve, and it is placed at the time. A clock with a second dial names its hands apart with `side`. */
export function hand(which: ClockHand, time: ClockTime, arbor: Frame, made: (at: Frame) => readonly Solid[], side = ""): Solid[] {
  const built = handTurn(which, time);
  const node: MovingNode = { name: `hand-${which === "sweep" ? "second" : which}${side}`, frame: arbor, extras: (axis) => ({ clock: { hand: which, axis, built } satisfies ClockPart }) };
  return made(on(arbor, 0, 0, 0, -degrees(built))).map((piece) => ({ ...piece, node }));
}

/** A pendulum hanging from `pivot`, swinging `swing` degrees to each side about the frame's +Z, or anything else that does, by its `name`. */
export function pendulum(swing: number, period: number, pivot: Frame, pieces: readonly Solid[], name = "pendulum"): Solid[] {
  const node: MovingNode = { name, frame: pivot, extras: (axis) => ({ clock: { swing: (swing * Math.PI) / 180, period, axis } satisfies ClockPart }) };
  return pieces.map((piece) => ({ ...piece, node }));
}

/** One place for a digit, a card or a word: a node for each of its values, the one of the time in sight and the others `away`, where the case hides them. */
export function digits(unit: ClockUnit, values: readonly (number | readonly number[])[], time: ClockTime, away: readonly [number, number, number], made: (value: number) => readonly Solid[]): Solid[] {
  return values.flatMap((value) => {
    const is = typeof value === "number" ? [value] : value;
    const shown = digitShows(unit, is, time);
    const node: MovingNode = { name: `${unit}-${is[0]}`, frame: place(), extras: () => ({ clock: { unit, is, away: [away[0] / 1000, away[1] / 1000, away[2] / 1000], shown } satisfies ClockPart }) };
    const gone = place(...away);
    return made(is[0]).map((piece): Solid => (shown ? { ...piece, node } : { ...piece, node, only: "mesh", at: gone.clone().multiply(piece.at) }));
  });
}
export const upTo = (n: number): number[] => Array.from({ length: n }, (_, k) => k);

/** A plate `depth` thick with holes cut through it. */
export function cut(mat: Material, points: readonly Point[], holes: readonly (readonly Point[])[], depth: number, at: Frame, more: SolidOptions = {}): Solid {
  const g = new THREE.ExtrudeGeometry(shapeOf(points, holes), { depth, bevelEnabled: false });
  g.deleteAttribute("uv");
  return solid(mat, g, at, { weight: 0.8, ...more });
}

/** Marks round a dial as one solid: `count` of them, `keep` choosing among them, each from radius `from` to `to`. */
export function marks(mat: Material, count: number, from: number, to: number, wide: number, face: Frame, more: SolidOptions & { keep?: (k: number) => boolean; lift?: number } = {}): Solid {
  const { keep = () => true, lift = 0.16, ...rest } = more;
  const one = new THREE.PlaneGeometry(wide, to - from).translate(0, (from + to) / 2, lift).toNonIndexed();
  one.deleteAttribute("uv");
  return solid(mat, mergeGeometries(upTo(count).filter(keep).map((k) => one.clone().rotateZ((-2 * Math.PI * k) / count))), face, { weight: 0, tint: true, ...rest });
}

/** A printed ring. */
export const ring = (mat: Material, r: number, wide: number, face: Frame, more: SolidOptions & { lift?: number } = {}): Solid => sheet(mat, circle(r, 72), face, { holes: [circle(r - wide, 72)], weight: 0, tint: true, lift: 0.16, ...more });

const ROMAN = ["XII", "I", "II", "III", "IIII", "V", "VI", "VII", "VIII", "IX", "X", "XI"];
/** The hours round a dial, `high` tall with their middles `r` out, upright or standing on the middle. */
export function hours(mat: Material, r: number, high: number, pen: Hand, face: Frame, { roman = false, radial = roman, keep = () => true, ...more }: SolidOptions & { drawn?: number; roman?: boolean; radial?: boolean; keep?: (hour: number) => boolean } = {}): Solid {
  const list = upTo(12).filter((k) => keep(k || 12)).map((k) => {
    const turn = -30 * k;
    const a = (k * Math.PI) / 6;
    const at = radial ? place(0, 0, 0, 0, 0, turn).multiply(place(0, r)) : place(r * Math.sin(a), r * Math.cos(a));
    return [write(roman ? ROMAN[k] : `${k || 12}`, high, pen), at] as const;
  });
  return inked(mat, list, face, more);
}

/** The glass of a dial, `r` in radius and domed by `rise`: in the model only. */
export function glass(r: number, rise: number, face: Frame, mat: Material = "clock-glass"): Solid {
  const rows = upTo(7).map((j) => upTo(49).map((i): [number, number, number] => {
    const [out, a] = [(r * (6 - j)) / 6, (i * Math.PI) / 24];
    return [out * Math.cos(a), out * Math.sin(a), rise * (1 - (out / r) ** 2)];
  }));
  return solid(mat, surface(rows), face, { only: "mesh" });
}

/** The grain of a board, w by h about its frame: long thin streaks along x, `keep` cutting them to its outline. In the model only. */
export function grain(mat: Material, w: number, h: number, count: number, face: Frame, { seed = 1, thick = 0.5, keep = () => true }: { seed?: number; thick?: number; keep?: (x: number, y: number) => boolean } = {}): Solid {
  const random = seeded(seed);
  const streaks: THREE.BufferGeometry[] = [];
  for (let k = 0; k < count; k++) {
    const [y, long, x, t, wave] = [(random() - 0.5) * h, w * (0.15 + 0.5 * random()), (random() - 0.5) * w, thick * (0.35 + random()), (random() - 0.5) * h * 0.04];
    const steps = 4;
    const line = upTo(steps + 1).map((i): Point => [x + long * (i / steps - 0.5), y + wave * Math.sin((i / steps) * 2 * Math.PI + k)]).filter(([a, b]) => Math.abs(a) < w / 2 && keep(a, b));
    if (line.length < 3) continue;
    const half = (i: number) => (t / 2) * Math.sin((Math.PI * (i + 0.15)) / (line.length - 0.7));
    const outline = [...line.map(([a, b], i): Point => [a, b - half(i)]), ...[...line].reverse().map(([a, b], i): Point => [a, b + half(line.length - 1 - i)])];
    const g = new THREE.ShapeGeometry(shapeOf(outline)).toNonIndexed();
    g.deleteAttribute("uv");
    streaks.push(g.translate(0, 0, 0.05));
  }
  return solid(mat, mergeGeometries(streaks), face, { only: "mesh" });
}

/** Which of the seven bars each figure lights: top, upper right, lower right, bottom, lower left, upper left, middle. */
const BARS = ["abcdef", "bc", "abged", "abgcd", "fgbc", "afgcd", "afgedc", "abc", "abcdefg", "abcdfg"];
/** The bars of a seven-bar figure as outlines, w by h with bars `t` thick, leaning by `lean` of its height. */
function bars(names: string, w: number, h: number, t: number, lean: number): Point[][] {
  const [x, y, g, c] = [w / 2 - t / 2, h / 2 - t / 2, t * 0.09, t / 2];
  const flat = (cy: number): Point[] => [[-x + g, cy], [-x + g + c, cy - c], [x - g - c, cy - c], [x - g, cy], [x - g - c, cy + c], [-x + g + c, cy + c]];
  const tall = (cx: number, low: number, high: number): Point[] => [[cx, low + g], [cx + c, low + g + c], [cx + c, high - g - c], [cx, high - g], [cx - c, high - g - c], [cx - c, low + g + c]];
  const all: Record<string, Point[]> = { a: flat(y), g: flat(0), d: flat(-y), b: tall(x, 0, y), c: tall(x, -y, 0), e: tall(-x, -y, 0), f: tall(-x, 0, y) };
  return [...names].map((name) => all[name].map(([px, py]): Point => [px + py * lean, py]));
}
/** A figure of seven bars lying on a face, as one flat solid; "all" is every bar, for the shadow of the ones that are out. */
export function sevenBar(mat: Material, figure: number | "all", w: number, h: number, t: number, face: Frame, { lean = 0.1, ...more }: SolidOptions & { lean?: number; lift?: number } = {}): Solid {
  const { lift = 0.08, ...rest } = more;
  const flat = bars(figure === "all" ? "abcdefg" : BARS[figure], w, h, t, lean).map((outline) => {
    const g = new THREE.ShapeGeometry(shapeOf(outline)).toNonIndexed();
    g.deleteAttribute("uv");
    return g.translate(0, 0, lift);
  });
  return solid(mat, mergeGeometries(flat), face, { weight: 0, tint: true, ...rest });
}
