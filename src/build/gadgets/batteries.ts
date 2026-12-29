// The standard batteries, from their standard sizes, each in a wrapper of our own design. A round cell stands on its negative end and a button cell lies on it.
// Sizes: https://en.wikipedia.org/wiki/List_of_battery_sizes and, for the 9 volt block, https://en.wikipedia.org/wiki/Nine-volt_battery
import * as THREE from "three";
import type { Material, Vec3 } from "../kit.ts";
import { bar, facing, type Gadget, moveAll, type Piece, place, type Point, roundRect, sheet, stud, turned } from "../solid.ts";
import { letter } from "./controllers.ts";
import { STROKES } from "./letters.ts";
import { ribbons, seam } from "./parts.ts";

/** Across and high, in millimetres, with the colours of the wrapper and of its band, and what is written on it. */
const ROUND = {
  aa: { across: 14.5, high: 50.5, wrap: "disc-silver", band: "console-aqua", word: "AA" },
  aaa: { across: 10.5, high: 44.5, wrap: "disc-silver", band: "rainbow-violet", word: "AAA" },
  c: { across: 26.2, high: 50, wrap: "disc-silver", band: "console-green", word: "C" },
  d: { across: 34.2, high: 61.5, wrap: "disc-silver", band: "rainbow-yellow", word: "D" },
  cr123a: { across: 17, high: 34.5, wrap: "pad-gold", band: "shell-orange", word: "CR123A" },
  "18650": { across: 18.6, high: 65.2, wrap: "rainbow-green", band: "rainbow-green", word: "18650" },
} as const satisfies Record<string, { across: number; high: number; wrap: Material; band: Material; word: string }>;

/** A stroke with its gentle bends rounded: a C is a curve on a large cell, an A keeps its corners. */
const bent = (line: readonly Point[]): readonly Point[] => line.flatMap((at, i): Point[] => {
  const [from, to] = [line[i - 1], line[i + 1]];
  if (!from || !to) return [at];
  const [ax, ay, bx, by] = [at[0] - from[0], at[1] - from[1], to[0] - at[0], to[1] - at[1]];
  if (ax * bx + ay * by < 0.5 * Math.hypot(ax, ay) * Math.hypot(bx, by)) return [at];
  return [[at[0] - ax / 4, at[1] - ay / 4], [at[0] + bx / 4, at[1] + by / 4]];
});

/** Words written round a cell of radius `r`, about the height `y`: along it, or up it for a long word. */
function written(word: string, size: number, r: number, y: number, up = false, step = 0.9): Vec3[][] {
  const out = r + 0.14;
  const on = ([a, b]: Point): Vec3 => [out * Math.sin(a / r), y + b, out * Math.cos(a / r)];
  return [...word].flatMap((name, i) => (STROKES[name] ?? []).map((line) => {
    const along = (i - (word.length - 1) / 2) * size * 0.95;
    const flat = (step < 1 ? bent(bent(line)) : line).map(([x, v]): Point => (up ? [-v * size, along + x * size] : [along + x * size, v * size]));
    return flat.flatMap((from, k) => {
      const to = flat[k + 1];
      if (!to) return [on(from)];
      const steps = Math.max(1, Math.ceil(Math.hypot(to[0] - from[0], to[1] - from[1]) / step));
      return Array.from({ length: steps }, (_, j) => on([from[0] + ((to[0] - from[0]) * j) / steps, from[1] + ((to[1] - from[1]) * j) / steps]));
    });
  }));
}
const fromAxis = ([x, , z]: Vec3) => new THREE.Vector3(x, 0, z).normalize();

/** A round cell standing on its negative end, its button up. */
export function roundCell(kind: keyof typeof ROUND, round = 40): Gadget {
  const { across, high, wrap, band, word } = ROUND[kind];
  const r = across / 2;
  const nub = Math.min(1.8, across * 0.09);
  const body = high - nub;
  const long = word.length > 3;
  const inside = round < 24; // in a machine, where it is small: no white lines, plainer strokes
  const [low, top] = long ? [body * 0.14, body * 0.8] : [body * 0.54, body * 0.78];
  const size = long ? Math.min(r * 1.05, (top - low) / (word.length * 0.95 + 0.6)) : Math.min(top - low - 2.2, (r * 2.1) / word.length);
  const drawn = Math.round(round * 0.6);
  const ring = (mat: Material, from: number, to: number, out: number, weight = 0.4) => turned(mat, [[r + out, from], [r + out, to]], place(), { weight, plain: true }, round, drawn);
  const plus = body - (body - top) / 2 - 0.2;
  const arm = Math.min(2.2, (body - top) * 0.3);
  // on its own the print is turned to the side a cell is first seen from
  const print = (piece: Piece): Piece => ({ ...piece, at: place(0, 0, 0, 0, inside ? 0 : 26, 0) });
  return { pieces: [
    turned("steel", [[r * 0.82, 0], [r * 0.9, 0.5]], place(), { weight: 0.8 }, round - 8, drawn - 4),
    turned(wrap, inside ? [[r * 0.9, 0.3], [r, 1], [r, body - 0.9], [r * 0.8, body]] : [[r * 0.9, 0.3], [r - 0.2, 0.7], [r, 1.3], [r, body - 1.3], [r - 0.45, body - 0.4], [r * 0.8, body]], place(), { weight: 1.5 }, round, drawn),
    ...(long && band === wrap ? [] : [ring(band, low, top, 0.07), ...(inside ? [] : [low - 0.5, top]).map((y) => ring("plastic-white", y, y + 0.5, 0.09, 0))]),
    turned("steel", [[r * 0.7, body - 0.1], [r * 0.66, body + 0.15], [r * 0.38, body + 0.2], [r * 0.36, high - 0.25], [r * 0.3, high]], place(), { weight: 0.8 }, round - 12, drawn - 8),
    print(ribbons("plastic-white", written(word, size, r, (low + top) / 2, long, inside ? 1.8 : 0.9), size * 0.14, fromAxis)),
    print(ribbons("plastic-black", [[[-arm / r, 0], [0, 0], [arm / r, 0]], [[0, -1], [0, 1]]].map((line) => line.map(([a, b]): Vec3 => [(r + 0.14) * Math.sin(a), plus + b * arm, (r + 0.14) * Math.cos(a)])), arm * 0.34, fromAxis)),
  ] };
}

/** The cell of a camera or a game controller lying as asked: its middle at 0, its button towards `+y` before `at` turns it. */
export const cellAlong = (kind: keyof typeof ROUND, at: THREE.Matrix4): Piece[] => moveAll(at.clone().multiply(place(0, -ROUND[kind].high / 2, 0)), roundCell(kind).pieces);

/** The 9 volt block, standing, with its two snaps on top. */
export function blockCell(): Gadget {
  const [W, H, D, snap] = [26.5, 48.5, 17.5, 3];
  const body = H - snap;
  const face = facing.front(0, 0, D / 2);
  return { pieces: [
    bar("plastic-black", W, body, D, 1.6, place(0, body / 2, 0), { weight: 1.5 }),
    bar("steel", W - 0.6, 1.2, D - 0.6, 0.4, place(0, body - 0.3, 0), { weight: 0.6 }, 1),
    ...[1, -1].map((s) => sheet("rainbow-orange", roundRect(W - 2, 13, 0.6, 2), s > 0 ? facing.front(0, 26, D / 2) : facing.back(0, 26, -D / 2), { weight: 0.5 })),
    letter("plastic-white", "9V", 8, 1.2, place(0, 26, D / 2 + 0.1)),
    seam([[-7.9, 38], [-4.9, 38]], 0.9, face, { mat: "plastic-white", weight: 0 }),
    seam([[-6.4, 36.5], [-6.4, 39.5]], 0.9, face, { mat: "plastic-white", weight: 0 }),
    seam([[4.9, 38], [7.9, 38]], 0.9, face, { mat: "plastic-white", weight: 0 }),
    // the round snap is positive, the crown with its open middle negative
    stud("steel", 2.8, snap, 0.5, facing.top(-6.4, body - 0.1, 0), { weight: 0.8 }),
    turned("steel", [[3.6, 0], [4, 2.6], [3.2, 2.6], [2.8, 0.4]], place(6.4, body, 0), { weight: 0.8 }, 6, 6),
  ] };
}

export const BUTTON = { cr2032: { across: 20, high: 3.2 }, cr2025: { across: 20, high: 2.5 }, cr1616: { across: 16, high: 1.6 }, lr44: { across: 11.6, high: 5.4 }, sr44sw: { across: 11.6, high: 5.4 } } as const;

/** A button cell lying on its negative cap, its type and a plus on the positive face. */
export function buttonCell(kind: keyof typeof BUTTON, sides = 40): Gadget {
  const drawn = Math.min(sides, 28);
  const { across, high } = BUTTON[kind];
  const R = across / 2;
  const step = Math.min(0.7, high * 0.22);
  const size = across * 0.13;
  const top = facing.top(0, high, 0);
  const plus = (points: Point[]) => seam(points, size * 0.2, top.clone().multiply(place(0, R * 0.42, 0.04)), { mat: "card-ash", weight: 0.3 });
  return { pieces: [
    turned("steel", [[R * 0.85, 0], [R * 0.87, step + 0.05]], place(), { weight: 0.6, plain: true }, sides, drawn),
    turned("steel", [[R * 0.96, step], [R, step + 0.15], [R, high - high * 0.14], [R - high * 0.14, high]], place(), { weight: 1.2, crease: 80 }, sides, drawn),
    turned("rubber", [[R * 0.87, step * 0.5], [R * 0.95, step], [R * 0.95, step + 0.1]], place(), { weight: 0, only: "mesh" }, sides, drawn),
    letter("card-ash", kind.toUpperCase(), size, size * 0.14, top.clone().multiply(place(0, -R * 0.12, 0.04))),
    plus([[-size * 0.7, 0], [size * 0.7, 0]]),
    plus([[0, -size * 0.7], [0, size * 0.7]]),
  ] };
}

export const BATTERIES: Readonly<Record<string, () => Gadget>> = {
  "aa-battery": () => roundCell("aa"),
  "aaa-battery": () => roundCell("aaa"),
  "c-battery": () => roundCell("c"),
  "d-battery": () => roundCell("d"),
  "9v-battery": blockCell,
  "cr123a-battery": () => roundCell("cr123a"),
  "18650-battery": () => roundCell("18650"),
  "cr2032-battery": () => buttonCell("cr2032"),
  "cr2025-battery": () => buttonCell("cr2025"),
  "cr1616-battery": () => buttonCell("cr1616"),
  "lr44-battery": () => buttonCell("lr44"),
  "sr44sw-battery": () => buttonCell("sr44sw"),
};
