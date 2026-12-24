// Pictures of our own for the labels of the Atari 2600's and the Game Boy Advance's cartridges, in the manner of label-art.ts.
import { type Point, roundRect } from "../solid.ts";
import type { Label } from "../sticker.ts";
import { disc, type Laying, label, oval, under } from "./label-art.ts";

const box = (x0: number, y0: number, x1: number, y1: number): Point[] => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];
const shifted = (points: readonly Point[], x: number, y: number): Point[] => points.map(([u, v]) => [x + u, y + v]);
/** A cactus standing on `y`: its trunk and two arms, each one round-ended outline. */
const cactus = (x: number, y: number, size: number): Point[][] => {
  const post = (u: number, v0: number, v1: number, half: number): Point[] => shifted(roundRect(half * 2 * size, (v1 - v0) * size, half * size, 4), x + u * size, y + ((v0 + v1) / 2) * size);
  return [post(0, -1.2, 13, 1.5), post(-4.4, 4.4, 9.6, 1), post(4.4, 6, 11.6, 1), box(x - 4.4 * size, y + 4.6 * size, x, y + 6.4 * size), box(x, y + 6.2 * size, x + 4.4 * size, y + 8 * size)];
};
const INKS = ["#17161a", "#ece2c9", "#e4703a", "#f1a544", "#f6d684", "#8f3a34", "#4f8a5b", "#3a2338", "#c65236"];

/** Cacti in the desert at sundown, on the black paper with a thin frame of its year: the cartridge of 1977. */
export function cactiAtSundown(w: number, h: number, r: number, lay: Laying): Label {
  const frame = (x: number, y: number, by: number, wide = 0.7): Point[][] => [box(-x, y - wide, x, y), box(-x, by, x, by + wide), box(-x, by, -x + wide, y), box(x - wide, by, x, y)];
  const [W, T, B] = [27, 21, -32];
  const FLOOR = -17;
  const mesa = (x: number, foot: number, top: number, high: number): Point[] => [[x - foot, FLOOR], [x + foot, FLOOR], [x + top, FLOOR + high * 0.55], [x + top - 0.8, FLOOR + high], [x - top + 0.8, FLOOR + high], [x - top, FLOOR + high * 0.55]];
  return label(roundRect(w, h, r, 4), INKS, [
    // no words: three plain bars where the name would be
    { ink: 1, of: [...frame(w / 2 - 2.4, h / 2 - 2.4, 2.4 - h / 2), box(-20, 33.6, 20, 36.6)] },
    { ink: 2, of: [box(-W, B, W, T), box(-13, 28.4, 13, 30)] },
    { ink: 3, of: [box(-W, FLOOR, W, 6), box(-9, 25.4, 9, 26.6)] },
    { ink: 4, of: [disc(8, -5, 9.6, 40)] },
    { ink: 8, of: [box(-W, 13.6, W, 14.6), box(-W, 9.6, W, 10.2), box(-1.6, -4.4, 17.6, -3.7), box(-1.2, -7.4, 17.2, -6.4), box(0.4, -10.6, 15.6, -9.2)] },
    { ink: 5, of: [mesa(-15, 11, 6.6, 15), mesa(19.6, 7.2, 4.2, 9.6)] },
    { ink: 8, of: [box(-W, B, W, FLOOR), [[-8.6, FLOOR], [-4, FLOOR], [-8.4, FLOOR + 8.25], [-9.2, FLOOR + 15], [-12, FLOOR + 15], [-11, FLOOR + 8]]] },
    { ink: 7, of: [[[W, B], [W, -25], [15, -23.4], [2, -26.6], [-11, -24.6], [-W, -27.6], [-W, B]], oval(-12, -20.4, 8, 0.5, 0, 14), oval(16, -20.6, 6, 0.4, 0, 14), oval(-6.4, 16.6, 2, 0.34, 24, 10), oval(-3, 16.6, 2, 0.34, -24, 10), oval(1.4, 18.4, 1.5, 0.28, 24, 10), oval(3.9, 18.4, 1.5, 0.28, -24, 10)] },
    { ink: 6, of: [...cactus(-14, -24.6, 1.12), ...cactus(17.6, -23.6, 0.72)] },
    { ink: 1, of: [disc(-14, -9.6, 0.9, 10), disc(-9, -11.4, 0.7, 10)] },
  ], lay);
}

/** The strip on its end, in the same inks: the sun between two bands of sky. */
export function sundownStrip(w: number, h: number, r: number, lay: Laying): Label {
  const half = (x: number, y: number, size: number): Point[] => Array.from({ length: 21 }, (_, k): Point => [x + size * Math.cos((Math.PI * k) / 20), y + size * Math.sin((Math.PI * k) / 20)]);
  const [X, Y] = [w / 2 - 1.6, h / 2 - 1.6];
  return label(roundRect(w, h, r, 4), INKS, [
    { ink: 1, of: [box(-X, Y - 0.5, X, Y), box(-X, -Y, X, -Y + 0.5), box(-X, -Y, -X + 0.5, Y), box(X - 0.5, -Y, X, Y)] },
    { ink: 2, of: [box(-X + 2, -2.8, -8, -1.6), box(8, -2.8, X - 2, -1.6)] },
    { ink: 3, of: [box(-X + 2, -0.8, -8.6, 0.4), box(8.6, -0.8, X - 2, 0.4)] },
    { ink: 4, of: [half(0, -2.8, 6.2), box(-X + 2, 1.2, -9.8, 2.4), box(9.8, 1.2, X - 2, 2.4)] },
  ], lay);
}

/** A cat asleep on a garden wall under the moon: the Game Boy Advance's cartridge. */
export function catOnAWall(w: number, h: number, r: number, lay: Laying): Label {
  const [R, L, B] = [w / 2, -w / 2, -h / 2];
  const TOP = -3.4;
  const course = (B - TOP) / 3;
  const joints = [0, 1, 2].flatMap((row) => Array.from({ length: 8 }, (_, i) => L + 1.6 + i * 5.8 + (row % 2 ? 2.9 : 0)).filter((x) => x < R - 1.4).map((x) => box(x, TOP + (row + 1) * course + (row === 2 ? 0.9 : 0), x + 0.35, TOP + row * course - (row ? 0 : 1.2))));
  const leaf = (x: number, y: number, lean: number): Point[] => oval(x, y, 1.9, 0.85, lean, 12);
  const ear = (x: number): Point[] => [[x - 1.1, 0.9], [x + 1.1, 0.9], [x + 0.1, 3.1]];
  return label(roundRect(w, h, r, 4), ["#5a4a86", "#7d69a8", "#b5604a", "#f3e3b4", "#2c2140", "#e58a2e", "#4f9468", "#8a4238", "#f6efe0"], [
    { ink: 1, of: [oval(-13, 5.6, 5.4, 1.1, 0, 18), oval(-9, 6.5, 3.4, 1, 0, 16), oval(16, 0.6, 3.6, 0.8, 0, 16)] },
    { ink: 3, of: [disc(12.6, 5, 3.4, 32), ...[[-18, 1.6], [-4, 8.6], [5.6, 7.4], [19, 8.4], [-19, 9]].map(([x, y], i) => disc(x, y, i % 2 ? 0.22 : 0.34, 8))] },
    { ink: 2, of: [under(w, h, r, [[R, TOP], [L, TOP]])] },
    { ink: 7, of: [box(L, TOP - 1.2, R, TOP - 0.8), box(L + 0.05, TOP + course - 0.2, R - 0.05, TOP + course + 0.15), box(L + 0.05, TOP + 2 * course - 0.2, R - 0.05, TOP + 2 * course + 0.15), ...joints] },
    // its back, its head on its paws, and the tail that hangs over the wall
    { ink: 5, of: [[[-8.6, TOP], [8.4, TOP], [9.4, -1.6], [8.2, 1], [5, 2.8], [1, 2.6], [-3, 0.8], [-7.6, -0.6], [-9.4, -2.2]], oval(-7, -0.7, 3.5, 2.6, 0, 26), shifted(ear(0), -8.6, 0.1), shifted(ear(0), -5.2, 0.1), [[7, TOP + 0.6], [9.2, TOP + 0.6], [9.6, -5], [9, -7.4], [10.4, -8.6], [9.6, -9.4], [7.4, -8.2], [7.8, -5.4]]] },
    { ink: 8, of: [oval(-7, -2.2, 1.5, 0.9, 0, 16), oval(-3.8, -3, 1.9, 0.6, 0, 14)] },
    { ink: 4, of: [oval(-8.6, -0.6, 0.8, 0.22, -12, 10), oval(-5.4, -0.6, 0.8, 0.22, 12, 10), oval(-7, -1.7, 0.4, 0.26, 0, 8), [[1.6, 2.65], [2.6, 2.75], [2.2, 0.4]], [[3.9, 2.78], [4.9, 2.78], [4.4, 0.5]], [[6, 2.4], [6.9, 1.9], [6.2, 0.2]], [[7.75, -5.8], [9.7, -5.8], [9.6, -6.5], [7.65, -6.5]]] },
    { ink: 6, of: [leaf(R - 3, TOP + 0.6, 40), leaf(R - 5.4, TOP + 0.2, -20), leaf(R - 2.4, TOP - 2.6, -60), leaf(R - 4.4, TOP - 1.8, 10), leaf(R - 2.6, TOP - 5, 70), leaf(L + 3, TOP - 0.2, 30), leaf(L + 2.4, TOP - 2.6, 80)] },
  ], lay);
}
