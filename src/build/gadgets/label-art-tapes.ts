// Pictures of our own for the labels of the tapes in tapes.ts, in the manner of label-art.ts.
import { type Point, roundRect } from "../solid.ts";
import type { Label } from "../sticker.ts";
import { disc, label, type Laying, oval } from "./label-art.ts";
import { box, line, times, turn } from "./label-art-discs.ts";

const half = (x: number, y: number, r: number, from: number, to: number, seg = 24): Point[] => times(seg + 1, (k): Point => {
  const a = ((from + ((to - from) * k) / seg) * Math.PI) / 180;
  return [x + r * Math.cos(a), y + r * Math.sin(a)];
});
const palm = (x: number, y: number, tall: number, k: number): Point[][] => {
  const leaf = [[0, -0.35], [3, 0.1], [6.4, -1.5], [3.4, 1.4], [0, 0.5]] as const;
  return [
    [[x - 0.7 * k, y], [x + 0.7 * k, y], [x + 1.5 * k, y + tall * 0.6], [x + 2.6 * k, y + tall], [x + 1.8 * k, y + tall], [x + 0.5 * k, y + tall * 0.6]],
    ...[8, 52, 332].map((a) => turn(leaf.map(([u, v]): Point => [u * k, v * k]), a, x + 2.2 * k, y + tall)),
    ...[118, 160, 200].map((a) => turn(leaf.map(([u, v]): Point => [u * k, -v * k]).reverse(), a, x + 2.2 * k, y + tall)),
  ];
};

/** A striped sun going down behind two palms: the small sound cassette. The middle is under the band of the hubs. */
export const palms = (w: number, h: number, r: number, lay: Laying, stripeTop = -12.2): Label =>
  label(roundRect(w, h, r, 4), ["#f0c48a", "#d9552f", "#e98a3c", "#3b2145", "#8f3a5c"], [
    { ink: 2, of: [box(-w / 2, 8.6, w / 2, 11.4)] },
    { ink: 1, of: [half(0, 8.6, 11.4, 0, 180)] },
    { ink: 2, of: times(3, (i) => box(-11.6 + i * 0.2, 10.6 + i * 3.1, 11.6 - i * 0.2, 11.4 + i * 3.1 - i * 0.12)) },
    { ink: 4, of: [box(-w / 2, -h / 2 + r, w / 2, -h / 2 + 8.4)] },
    { ink: 2, of: times(3, (i) => box(-9 + i * 2, stripeTop - 0.8 - i * 1.9, 9 - i * 2, stripeTop - i * 1.9)) },
    { ink: 3, of: [...palm(-38, -13.2, 24, 1.15), ...palm(35.2, -13.2, 21, 1)] },
  ], lay);

/** A stage with its curtains and one lit spot: the large video cassette. */
export const stage = (w: number, h: number, r: number, lay: Laying): Label => {
  const [R, T] = [w / 2 - 1.5, h / 2 - 1.5];
  return label(roundRect(w, h, r, 4), ["#ead9b6", "#1f1626", "#8d1f27", "#5f1119", "#f2dd9a", "#b98a4a"], [
    { ink: 1, of: [box(-R, -T, R, T)] },
    { ink: 5, of: [box(-R, -T, R, -T + 8)] },
    { ink: 4, of: [[[-2, T], [2, T], [9.5, -T + 5], [-9.5, -T + 5]], oval(0, -T + 5, 9.5, 2.4)] },
    { ink: 2, of: [[[-R, -T], [-R + 12, -T], [-R + 9, -4], [-R + 26, T], [-R, T]], [[R, -T], [R, T], [R - 26, T], [R - 9, -4], [R - 12, -T]]] },
    { ink: 3, of: [...times(4, (i): Point[] => [[-R + 1.6 + i * 2.8, -T], [-R + 2.8 + i * 2.8, -T], [-R + 2 + i * 2, -4], [-R + 5 + i * 6, T], [-R + 3 + i * 6, T], [-R + 1 + i * 2, -4]]), ...times(4, (i): Point[] => [[R - 1.6 - i * 2.8, -T], [R - 1 - i * 2, -4], [R - 3 - i * 6, T], [R - 5 - i * 6, T], [R - 2 - i * 2, -4], [R - 2.8 - i * 2.8, -T]]), ...times(9, (i) => half(-R + 4.2 + i * ((2 * R - 8.4) / 8), T, 4.2, 180, 360, 12))] },
    { ink: 1, of: [oval(0, -T + 5, 3, 0.8), box(-0.35, -T + 5, 0.35, -T + 15), turn(box(-1.6, -0.9, 1.6, 0.9), 24, 0.6, -T + 15.6)] },
  ], lay);
};

/** A road that winds up to the hills in the evening: the smaller video cassette. */
export const road = (w: number, h: number, r: number, lay: Laying): Label => {
  const [R, T] = [w / 2 - 2, h / 2 - 2];
  return label(roundRect(w, h, r, 4), ["#ebe4d2", "#e0a262", "#7a4a63", "#3f5a48", "#2c3f35", "#cfc7b6"], [
    { ink: 1, of: [box(-R, -T, R, T)] },
    { ink: 5, of: [disc(11, 9, 6.4)] },
    { ink: 2, of: [[[-R, -2], [R, -2], [R, 9], [22, 14], [12, 5], [2, 11], [-9, 20], [-19, 10], [-R, 13]]] },
    { ink: 3, of: [[[-R, -T], [R, -T], [R, 3], [18, 0], [4, 4], [-12, -1], [-R, 5]]] },
    { ink: 4, of: [[[-R, -T], [-4, -T], [-14, -16], [-R, -10]], [[R, -T], [R, -14], [24, -18], [16, -T]]] },
    { ink: 5, of: [[[-3, -T], [13, -T], [12, -20], [2, -12], [-2, -7], [6, -2], [8, 2], [6.6, 2.4], [4.4, -1], [-6.4, -6], [-6.6, -11], [1, -19]]] },
  ], lay);
};

/** Notes on their lines: the narrow band of the small video cassette. */
export const notes = (w: number, h: number, r: number, lay: Laying): Label =>
  label(roundRect(w, h, r, 3), ["#e3e1d6", "#8a9097", "#24303c", "#b1532f"], [
    { ink: 1, of: times(5, (i) => box(-w / 2 + 2, -2.5 + i * 1.2, w / 2 - 2, -2.36 + i * 1.2)) },
    { ink: 2, of: [[-26, 0], [-20, 2], [-14, 1], [-3, 3], [3, 1], [9, 0], [20, 2]].flatMap(([x, i]) => [oval(x, -2.4 + i * 1.2, 0.9, 0.62, 20, 14), box(x + 0.62, -2.4 + i * 1.2, x + 0.86, 0.9 + i * 1.2)]) },
    { ink: 3, of: [[14.6, 3], [26, 1]].flatMap(([x, i]) => [oval(x, -2.4 + i * 1.2, 0.9, 0.62, 20, 14), box(x + 0.62, -2.4 + i * 1.2, x + 0.86, 0.9 + i * 1.2)]) },
  ], lay);

/** A paper windmill on its stick: the smallest video cassette. */
export const pinwheel = (w: number, h: number, r: number, lay: Laying): Label => {
  const sail = (a: number): Point[] => turn([[0, 0], [5.2, 0], [5.2, 2.2], [2.6, 2.6]], a, -4, 1.2);
  return label(roundRect(w, h, r, 3), ["#dbe6e4", "#c8503c", "#e2b04a", "#5a6a72", "#8fb7bf"], [
    { ink: 4, of: [box(-w / 2 + 0.8, -h / 2 + 0.8, w / 2 - 0.8, -h / 2 + 3)] },
    { ink: 3, of: [box(-4.25, -h / 2 + 0.8, -3.75, 1.2)] },
    { ink: 1, of: [0, 180].map(sail) },
    { ink: 2, of: [90, 270].map(sail) },
    { ink: 3, of: [disc(-4, 1.2, 0.6, 12), ...times(3, (i) => box(4.5, 3.4 - i * 2.2, w / 2 - 2.4 - i, 3.8 - i * 2.2))] },
  ], lay);
};

/** A sound as bars, loud in the middle: the digital sound tape. */
export const soundBars = (w: number, h: number, r: number, lay: Laying): Label =>
  label(roundRect(w, h, r, 3), ["#1d2630", "#c7a24b", "#5d8f94"], [
    ...([1, 2] as const).map((ink) => ({ ink, of: times(41, (i) => i).filter((i) => (Math.abs(i - 20) < 9 ? 1 : 2) === ink).map((i) => {
      const tall = 0.4 + (h / 2 - 1.1) * Math.abs(Math.sin(i * 1.7) * Math.cos(((i - 20) / 20) * 1.35) ** 2);
      return box(-w / 2 + 2 + i * ((w - 4.7) / 40), -tall, -w / 2 + 2.7 + i * ((w - 4.7) / 40), tall);
    }) })),
  ], lay);

/** Swallows on two wires: the tape of a dictation machine. */
export const swallows = (w: number, h: number, r: number, lay: Laying): Label => {
  // a bird on the wire: its body and head, and its forked tail under the wire
  const bird = (x: number, y: number, s: number): Point[][] => [oval(x + 0.2 * s, y + 1.7, 1.05, 1.75, -14 * s, 16), disc(x + 0.75 * s, y + 3.4, 0.85, 14), ...[[[1.5, 3.6], [2.3, 3.25], [1.5, 3.1]], [[-0.9, 1.6], [-1.9, -2.6], [-0.5, -0.6], [-0.4, -2.8], [0.6, 0.4]]].map((points) => (s > 0 ? points.reverse() : points).map(([u, v]): Point => [x + u * s, y + v]))];
  const birds = [[-20.6, 1], [-14.6, 1], [11.4, -1], [18.6, 1]] as const;
  return label(roundRect(w, h, r, 3), ["#e9e3d3", "#c5452e", "#26364a", "#f1ead9"], [
    { ink: 1, of: [box(-w / 2, -h / 2 + 4.6, -9, -h / 2 + 7.4), box(9, -h / 2 + 4.6, w / 2, -h / 2 + 7.4)] },
    { ink: 2, of: [...line([[-w / 2, 8.2], [-3.4, 8.2]], 0.22), ...line([[3.4, 8.2], [w / 2, 8.2]], 0.22), ...birds.flatMap(([x, s]) => bird(x, 8.3, s))] },
    { ink: 3, of: birds.map(([x, s]) => oval(x + 0.7 * s, 9.9, 0.55, 1.1, -14 * s, 12)) },
  ], lay);
};

/** Peacock feathers: the digital cassette. */
export const feathers = (w: number, h: number, r: number, lay: Laying): Label => {
  const eyes: readonly (readonly [number, number, number])[] = [[-31, 10, 1], [-10.5, 13.5, 1.1], [10.5, 13.5, 1.1], [31, 10, 1], [-20.5, -7, 0.9], [0, -4.5, 1], [20.5, -7, 0.9]];
  return label(roundRect(w, h, r, 4), ["#0f3b46", "#2f7d63", "#c9a13f", "#1f5fa0", "#14204e", "#0a2a33"], [
    { ink: 5, of: eyes.flatMap(([x, y]) => line([[0, -h / 2 + 0.6], [x * 0.5, y * 0.2 - 12], [x, y]], 0.8)) },
    { ink: 1, of: eyes.map(([x, y, k]) => oval(x, y, 7.4 * k, 9.6 * k, -x * 0.7, 26)) },
    { ink: 2, of: eyes.map(([x, y, k]) => oval(x, y + 0.6, 5.2 * k, 6.6 * k, -x * 0.7, 24)) },
    { ink: 3, of: eyes.map(([x, y, k]) => oval(x, y + 1, 3.7 * k, 4.4 * k, -x * 0.7, 22)) },
    { ink: 4, of: eyes.map(([x, y, k]) => disc(x, y + 1.2, 2 * k, 18)) },
  ], lay);
};

/** Keys of a piano along the foot and a ribbon above: the large sound cassette. */
export const piano = (paper: readonly Point[], w: number, h: number, lay: Laying): Label => {
  const keys = 14;
  const [x0, step, y0] = [-w / 2 + 3, (w - 6) / keys, -h / 2 + 2];
  return label(paper, ["#e6dfcd", "#9c2f3f", "#1c1b22", "#fbf8ef", "#d9a441"], [
    { ink: 1, of: [box(-w / 2 + 12, h / 2 - 8.4, w / 2 - 12, h / 2 - 4.6)] },
    { ink: 4, of: [box(-w / 2 + 12, h / 2 - 11, w / 2 - 12, h / 2 - 9.6)] },
    { ink: 2, of: [box(x0 - 0.6, y0 - 0.6, x0 + step * keys + 0.4, y0 + 12.2)] },
    { ink: 3, of: times(keys, (i) => box(x0 + i * step, y0, x0 + (i + 1) * step - 0.35, y0 + 11.6)) },
    { ink: 2, of: times(keys - 1, (i) => i).filter((i) => ![2, 6].includes(i % 7)).map((i) => box(x0 + (i + 1) * step - 2.4, y0 + 4.6, x0 + (i + 1) * step + 2, y0 + 11.7)) },
  ], lay);
};

/** Jellyfish drifting up through the dark: the endless tape for cars. */
export const jellyfish = (w: number, h: number, r: number, lay: Laying): Label => {
  const all: readonly (readonly [number, number, number])[] = [[-14, 20, 1.5], [18, 0, 1.15], [-18, -26, 0.8], [20, 34, 0.6]];
  const arm = (x: number, y: number, k: number, i: number): Point[][] => line(times(8, (n): Point => [x + (i * 2.7 + Math.sin(n * 0.95 + i) * 1.1) * k, y - n * 3.1 * k]), 0.75 * k);
  return label(roundRect(w, h, r, 5), ["#152a4a", "#1f4a70", "#e58f86", "#f5cfc0", "#b65a78"], [
    { ink: 1, of: [[[-w / 2, 24], [-w / 2, 4], [w / 2, 22], [w / 2, 44]], [[-w / 2, -20], [-w / 2, -34], [w / 2, -14], [w / 2, -2]]] },
    { ink: 4, of: all.flatMap(([x, y, k]) => [-3, -1, 1, 3].flatMap((i) => arm(x, y, k, i))) },
    { ink: 2, of: all.map(([x, y, k]) => [...half(x, y, 11 * k, 0, 180), ...times(6, (i): Point => [x - 11 * k + (i + 0.5) * (22 / 6) * k, y - (i % 2 ? 0 : 1.7) * k])]) },
    { ink: 3, of: [...all.map(([x, y, k]) => half(x, y + 3.6 * k, 6.2 * k, 20, 160)), ...[[6, 40], [-30, 2], [32, -20], [2, -38], [-34, -12], [30, 16]].map(([x, y], i) => disc(x, y, 0.7 + (i % 3) * 0.35, 12))] },
  ], lay);
};
