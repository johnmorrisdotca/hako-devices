// More pictures of our own for labels (label-art.ts), each with the plain notice on the back of its cartridge.
import { inset, type Point, roundRect } from "../solid.ts";
import type { Label } from "../sticker.ts";
import { disc, type Ink, label, type Laying, oval, under } from "./label-art.ts";

export interface Size {
  w: number;
  h: number;
}
/** The front's picture and the back's notice as one label, and the ink of the strip that turns over the top. */
export interface Pair extends Label {
  fold: { ink: Ink; colour: string };
}

/** A notice as on the back of a cartridge, its lines of print plain bars of different lengths. */
export function notice({ w, h }: Size, inks: readonly string[], dark: Ink, pale: Ink, lay: Laying): Label {
  const line = (x: number, y: number, long: number, high = 0.9): Point[] => [[x, y - high / 2], [x + long, y - high / 2], [x + long, y + high / 2], [x, y + high / 2]];
  const [left, wide] = [-w / 2 + 4, w - 8];
  const rows = Math.floor((h - 10) / 4);
  return label(roundRect(w, h, 1.2, 4), inks, [
    { ink: dark, of: [roundRect(w, h, 1.2, 4)] },
    { ink: pale, of: [line(left, h / 2 - 4, wide * 0.3, 1.8), ...Array.from({ length: rows }, (_, i) => line(left + (i % 3 ? 3 : 0), h / 2 - 9 - i * 4, wide * [0.94, 0.78, 0.86, 0.6, 0.9, 0.7][i % 6] - (i % 3 ? 3 : 0)))] },
  ], lay);
}

export const pair = (front: Label, back: Label, inks: readonly string[], fold: Ink): Pair => ({ art: [...front.art, ...back.art], plain: [...front.plain, ...back.plain], fold: { ink: fold, colour: inks[fold] } });

/** A lighthouse on its rock at night, tall as the label is: the American cartridge of 1985. */
export function lighthouse(w: number, h: number, r: number, back: Size, lay: Laying, layBack: Laying): Pair {
  const inks = ["#16294a", "#e9dfc3", "#f0b93a", "#b8322a", "#0c1526", "#2f6a86", "#28456f", "#5b6470", "#cfd4d6"];
  const [R, L, T] = [w / 2, -w / 2, h / 2];
  const sea = (y: number, high: number, long: number, from: number) => under(w, h, r, Array.from({ length: 37 }, (_, i): Point => [R - (w * i) / 36, y + high * Math.sin((2 * Math.PI * ((w * i) / 36 + from)) / long)]));
  // the tower narrows towards its lamp; at a height it is this wide
  const [FOOT, HEAD] = [-22, 21];
  const half = (y: number) => 7.4 - (3 * (y - FOOT)) / (HEAD - FOOT);
  const ring = (y0: number, y1: number): Point[] => [[-half(y0) - 5, y0], [half(y0) - 5, y0], [half(y1) - 5, y1], [-half(y1) - 5, y1]];
  const lamp = 26;
  const rock: Point[] = [[R, -27], [19, -24.5], [13, -25.4], [7, -21.4], [-15, -21.4], [-19, -24], [L, -25.6]];
  const stars: Point[][] = [[17, 38], [-22, 34], [-14, 40.5], [5, 41], [22, 8], [15, 4], [-23, 11], [-19, 21], [22, 31]].map(([x, y], i) => disc(x, Math.min(y, T - 2), i % 3 ? 0.42 : 0.7, 8));
  const front = label(roundRect(w, h, r, 4), inks, [
    // the two beams, a wide pale one inside a wider dim one
    { ink: 6, of: [[[-5, lamp], [R, 40], [R, 15]], [[-5, lamp], [L, 20], [L, 33]]] },
    { ink: 7, of: [[[-5, lamp], [R, 34], [R, 20.5]], [[-5, lamp], [L, 23], [L, 30]]] },
    { ink: 8, of: [disc(18, 1, 0.01, 3), ...stars] },
    { ink: 5, of: [sea(-25, 0.7, 12, 0)] },
    { ink: 4, of: [under(w, h, r, rock)] },
    { ink: 6, of: [sea(-34.5, 1, 14, 5)] },
    { ink: 1, of: [ring(FOOT, HEAD), [[-10.4, 23.4], [0.4, 23.4], [0.4, 24.4], [-10.4, 24.4]]] },
    { ink: 3, of: [ring(-14.5, -7), ring(0.5, 8), ring(15, 21), [[-9.6, 29.4], [-0.4, 29.4], [-5, 34.4]]] },
    { ink: 4, of: [[[-10.8, 21.4], [0.8, 21.4], [0.8, 23.4], [-10.8, 23.4]], [[-8.6, 24.4], [-1.4, 24.4], [-1.4, 29.4], [-8.6, 29.4]], [[-6.6, -21.6], [-3.4, -21.6], [-3.4, -17.6], [-5, -16.6], [-6.6, -17.6]], [[-5.7, -5], [-4.3, -5], [-4.3, -2.2], [-5.7, -2.2]], [[-5.7, 10], [-4.3, 10], [-4.3, 12.8], [-5.7, 12.8]]] },
    { ink: 2, of: [disc(-5, 26.9, 2.1, 20)] },
    // foam round the rock, and a small boat on its way home
    { ink: 1, of: [oval(-17, -31, 5, 0.45, 0, 10), oval(8, -29.4, 6, 0.45, 0, 10), oval(-4, -39.6, 5, 0.4, 0, 10), [[13, -36], [18.4, -29], [18.4, -36]], [[19.4, -36], [19.4, -31], [22.6, -36]]] },
    { ink: 3, of: [[[11.6, -36.8], [24.4, -36.8], [22.4, -39.4], [13.6, -39.4]]] },
  ], lay);
  return pair(front, notice(back, inks, 7, 8, layBack), inks, 3);
}

/** Three balloons over green hills in the morning: the American cartridge of 1991. */
export function balloonsOverHills(w: number, h: number, r: number, back: Size, lay: Laying, layBack: Laying): Pair {
  const inks = ["#6fa6cc", "#efe6cf", "#c8362c", "#eab33a", "#2f7a4a", "#1d5140", "#2b3f7c", "#8fb552", "#3b3a40"];
  const [R, L] = [w / 2, -w / 2];
  const hill = (points: readonly Point[]) => under(w, h, r, [[R, points[0][1]], ...points, [L, points[points.length - 1][1]]]);
  const wave = (y: number, high: number, long: number, from: number) => hill(Array.from({ length: 29 }, (_, i): Point => [R - (w * i) / 28, y + high * Math.sin((2 * Math.PI * ((w * i) / 28 + from)) / long)]));
  /** A balloon's skin between two of its seams, from -1 (its left edge) to 1. */
  const gore = (x: number, y: number, size: number, from: number, to: number): Point[] => {
    const edge = (side: number) => Array.from({ length: 11 }, (_, k): Point => {
      const a = -0.92 + (k / 10) * (Math.PI / 2 + 0.92);
      return [x + side * size * Math.cos(a), y + size * Math.sin(a) * (a < 0 ? 1.2 : 1)];
    });
    return [...edge(to), ...edge(from).reverse()];
  };
  const basket = (x: number, y: number, size: number): Point[][] => [[[x - size * 0.2, y - size * 1.62], [x + size * 0.2, y - size * 1.62], [x + size * 0.24, y - size * 1.3], [x - size * 0.24, y - size * 1.3]]];
  const ropes = (x: number, y: number, size: number): Point[][] => [-1, 1].map((s) => [[x + s * size * 0.2, y - size * 1.3], [x + s * size * 0.56, y - size * 0.94], [x + s * size * 0.62, y - size * 0.94], [x + s * size * 0.25, y - size * 1.3]]);
  const [A, B, C] = [[-22, 6.6, 8.6], [8, 9.4, 5.4], [31, 3.4, 6.8]] as const;
  const at = (which: readonly [number, number, number], from: number, to: number) => gore(which[0], which[1], which[2], from, to);
  const cloud = (x: number, y: number, size: number): Point[] => [[x - size * 2, y], [x + size * 2, y], [x + size * 1.7, y + size * 0.6], [x + size, y + size * 0.6], [x + size * 0.5, y + size * 1.1], [x - size * 0.4, y + size * 1.1], [x - size * 0.8, y + size * 0.5], [x - size * 1.7, y + size * 0.5]];
  const front = label(roundRect(w, h, r, 4), inks, [
    { ink: 1, of: [cloud(-37, 11, 2), cloud(21, 13.4, 1.8), cloud(-6, 1.4, 1.6), disc(24, -4, 0.01, 3)] },
    { ink: 7, of: [wave(-7.4, 2.4, 47, 8)] },
    { ink: 4, of: [wave(-11, 2.6, 60, 40)] },
    { ink: 5, of: [wave(-15.4, 1.6, 34, 0)] },
    { ink: 2, of: [at(A, -1, 1)] },
    { ink: 6, of: [at(B, -1, 1)] },
    { ink: 3, of: [at(C, -1, 1), at(A, -0.62, -0.2), at(A, 0.2, 0.62)] },
    { ink: 1, of: [at(B, -0.55, -0.12), at(B, 0.36, 0.76), at(C, -0.3, 0.3)] },
    { ink: 8, of: [A, B, C].flatMap(([x, y, size]) => [...basket(x, y, size), ...ropes(x, y, size)]) },
  ], lay);
  return pair(front, notice(back, inks, 8, 1, layBack), inks, 6);
}

/** A goldfish in its bowl on a window sill: the cartridge of 1996. */
export function fishInABowl(paper: readonly Point[], back: Size, lay: Laying, layBack: Laying): Pair {
  const inks = ["#e8c98a", "#c98f4e", "#f2ede0", "#7fb9c9", "#4d93ad", "#e2682a", "#f4a437", "#2c2430", "#4f8a4c"];
  const right = Math.max(...paper.map(([x]) => x));
  const bottom = Math.min(...paper.map(([, y]) => y));
  // the foot of the label up to a line across it
  const foot = (y: number): Point[] => [...paper.filter(([, v]) => v < bottom + 4), [right, y] as Point, [-right, y] as Point].sort((a, b) => Math.atan2(a[1] - (bottom + y) / 2, a[0]) - Math.atan2(b[1] - (bottom + y) / 2, b[0]));
  const bowl = { x: 0, y: -3, r: 19.4 };
  const cut = (level: number, by = 0): Point[] => {
    const r = bowl.r - by;
    const a = Math.asin((level - bowl.y) / r);
    const lower = Math.PI + 2 * a;
    return Array.from({ length: 33 }, (_, k): Point => [bowl.x + r * Math.cos(a - (k * lower) / 32), Math.max(bowl.y + r * Math.sin(a - (k * lower) / 32), -20.4 + by)]);
  };
  const body = oval(-1, -3.4, 8.6, 5.4, 8, 28);
  const tail: Point[] = [[6, -2.6], [10, 1.4], [15, 4.4], [13.4, -0.6], [15.4, -6.4], [10.6, -5]];
  const weed = (x: number, tall: number, lean: number): Point[] => [[x - 0.7, -19.8], [x + 0.7, -19.8], [x + lean * 0.4 + 0.8, -19.8 + tall * 0.5], [x + lean, -19.8 + tall], [x + lean * 0.4 - 0.6, -19.8 + tall * 0.5]];
  const front = label(paper, inks, [
    // the sun through the window, in two round bands
    { ink: 6, of: [disc(15, 19, 7.4, 32)] },
    { ink: 1, of: [foot(-16.6)] },
    { ink: 7, of: [oval(1.6, -21.4, 18, 1.6, 0, 28)] },
    { ink: 2, of: [cut(13)] },
    { ink: 3, of: [cut(8.6, 1)] },
    { ink: 4, of: [cut(-9, 1)] },
    { ink: 8, of: [weed(-11, 17, -2.6), weed(-8.4, 11, 2), weed(11.4, 12, 1.8)] },
    { ink: 5, of: [body, tail, [[-3, 1.4], [1, 6], [4.6, 5], [4, 0.8]], [[-3, -7.6], [-0.6, -11], [2.6, -9.6], [2, -7.6]]] },
    { ink: 6, of: [oval(-1.4, -5, 6.6, 2.6, 8, 20), oval(12, -0.8, 2, 0.4, 40, 8), oval(12.4, -4.2, 2, 0.4, -20, 8)] },
    { ink: 2, of: [disc(-6, -2.2, 1.7, 18), disc(-11, 4, 1, 14), disc(-9.4, 6.6, 0.6, 12), oval(12.6, 6.4, 0.9, 3.6, 34, 14), oval(0, 13, 14, 0.8, 0, 28)] },
    { ink: 7, of: [disc(-6.3, -2.2, 0.9, 14), inset(oval(-8.6, -5.4, 1.2, 0.35, 30, 10), 0.01)] },
  ], lay);
  return pair(front, notice(back, inks, 7, 2, layBack), inks, 7);
}
