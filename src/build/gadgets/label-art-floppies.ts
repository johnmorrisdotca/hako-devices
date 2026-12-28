// Pictures of our own for the labels of floppy disks, in the manner of label-art.ts: each with its middle at 0, on paper with round corners.
import { type Point, roundRect } from "../solid.ts";
import type { Label } from "../sticker.ts";
import { disc, type Laying, label, oval, under, within } from "./label-art.ts";
import { box, line, times, turn } from "./label-art-discs.ts";

/** A band between two circles about (x, y), from one angle to another in degrees. */
export const arch = (x: number, y: number, r0: number, r1: number, from: number, to: number, count = 24): Point[] => {
  const at = (q: number, k: number): Point => {
    const t = ((from + ((to - from) * k) / count) * Math.PI) / 180;
    return [x + q * Math.cos(t), y + q * Math.sin(t)];
  };
  return [...times(count + 1, (k) => at(r1, k)), ...times(count + 1, (k) => at(r0, count - k))];
};
/** Blades of grass standing on `y`: where each is, how tall, and how far it leans. */
export const blades = (y: number, all: readonly (readonly [number, number, number])[], half = 0.6): Point[][] => all.map(([x, tall, lean]) => [[x - half, y], [x + half, y], [x + lean * 0.55 + half * 0.5, y + tall * 0.6], [x + lean, y + tall], [x + lean * 0.4 - half * 0.5, y + tall * 0.6]]);

/** A snail on a mossy stone, over two lines to write on: the 3.5-inch disk. */
export function snail(w: number, h: number, r: number, lay: Laying): Label {
  const [R, L] = [w / 2, -w / 2];
  const stone = under(w, h, r, [[R, -9.6], [26, -7.6], [15, -5.4], [0, -4.6], [-14, -5.2], [-26, -7.4], [L, -10.4]]);
  const body: Point[] = [[-20.6, -5.8], [-8, -5], [8, -5], [17.4, -5.6], [21.6, -4], [23.8, 0.4], [24.4, 5.4], [23.2, 8.6], [19.6, 9], [17, 6.4], [15.4, 2.8], [10, 1.4], [-6, 0.6], [-13, -1.8]];
  const swirl = [0, 1, 2].map((i) => arch(1.4 - i * 0.5, 6.6 - i * 0.7, 6.4 - i * 2.4, 7.4 - i * 2.4, -30, 290, 22));
  return label(roundRect(w, h, r, 4), ["#d7e4d3", "#8fb28a", "#5f7f5b", "#e8b65a", "#a8551f", "#8a5636", "#33241a", "#f7f3e6"], [
    { ink: 1, of: [oval(-24, 6, 13, 9, 0, 28), oval(29, 3, 11, 7, 0, 28).map(([x, y]): Point => [Math.min(x, R), y])] },
    { ink: 7, of: [disc(-19, 16.6, 3.6, 24)] },
    { ink: 2, of: [stone, ...blades(-7.4, [[-30, 11, -2], [-28, 15, 1.6], [-25.6, 9, 3], [29, 12, 2], [31, 8, 1]])] },
    { ink: 5, of: [body, ...line([[20.6, 8.2], [19.8, 13]], 1), ...line([[22.4, 8], [25.2, 12.2]], 1), disc(19.7, 13.4, 1.1, 12), disc(25.4, 12.6, 1.1, 12)] },
    { ink: 3, of: [disc(1, 6.4, 9.8, 40)] },
    { ink: 4, of: swirl },
    { ink: 6, of: [disc(21.4, 5.6, 0.7, 10), ...line([[21.2, 2.6], [23, 2.8]], 0.5)] },
    { ink: 7, of: [box(L, -h / 2 + 2.4, R, -10.8)] },
    { ink: 2, of: [box(L + 5, -15.6, R - 5, -15.2), box(L + 5, -20.4, R - 5, -20)] },
  ], lay);
}

/** A watering can over young leaves: the 5.25-inch disk. */
export function wateringCan(w: number, h: number, r: number, lay: Laying): Label {
  const [R, L] = [w / 2, -w / 2];
  const can: Point[] = [[-13, -5], [-1, -5], [-0.2, 6], [-13.8, 6]];
  const spout: Point[] = [[-1, -2.4], [8.2, 6.6], [7, 8], [-0.6, 1.4]];
  const sprout = (x: number, y: number, size: number): Point[][] => [box(x - 0.25, y, x + 0.25, y + 3 * size), oval(x + 1.4 * size, y + 3.4 * size, 1.6 * size, 0.75 * size, 28, 12), oval(x - 1.4 * size, y + 3.2 * size, 1.6 * size, 0.75 * size, 152, 12)];
  return label(roundRect(w, h, r, 4), ["#f3ead2", "#7a5133", "#3f8f8a", "#2c6a68", "#4f8a3f", "#5fa7c9", "#efc55b"], [
    { ink: 6, of: [disc(-15, 10.4, 3.4, 24)] },
    { ink: 1, of: [under(w, h, r, [[R, -9.4], [12, -8.8], [0, -9.6], [-12, -8.8], [L, -9.4]])] },
    { ink: 2, of: [arch(-7, 6, 4.6, 6, 0, 180, 18), can, spout, turn(box(-0.8, -3, 0.8, 3), 45, 8.6, 8.2)] },
    { ink: 3, of: [box(-13.7, 4.6, -0.3, 5.8), box(-13.1, -4.8, -1, -3.8), arch(-13.6, 0.6, 3.2, 4.4, 90, 270, 14)] },
    { ink: 5, of: [[11.4, 6.4], [13.2, 3.4], [15.6, 5], [10.6, 1.4], [14, -0.8], [17.2, 1.4], [11.8, -4], [16, -4.2]].map(([x, y]) => oval(x, y, 0.42, 1, -18, 8)) },
    { ink: 4, of: [...sprout(6, -9.2, 0.9), ...sprout(12.4, -8.9, 1.2), ...sprout(18, -9.3, 1), ...sprout(-18.4, -9.3, 0.8)] },
  ], lay);
}

/** A bicycle by a wall: the 8-inch disk. */
export function bicycle(w: number, h: number, r: number, lay: Laying): Label {
  const [R, L] = [w / 2, -w / 2];
  const [A, B] = [[-10.6, -8], [10.8, -8]] as const;
  const spokes = ([x, y]: readonly [number, number]) => times(4, (k) => turn(box(-7, -0.12, 7, 0.12), k * 45 + 12, x, y));
  const frame = [[A, [-3.4, 3.6]], [[-1.4, -8.6], [-4.4, 6]], [[-1.4, -8.6], [7.8, 3.4]], [[-3.6, 3.6], [7.4, 4.6]], [A, [-1.4, -8.6]], [B, [6.6, 8.4]]] as const;
  const brick = times(5, (row) => times(4, (i): Point[] => {
    const x = L + 3 + i * 12 + (row % 2) * 6;
    return box(x, 3 + row * 4.2, Math.min(x + 9.6, R - 0.4), 5.9 + row * 4.2);
  })).flat().filter((_, i) => i % 3 !== 1);
  return label(roundRect(w, h, r, 4), ["#e9d8b8", "#dcb58c", "#8c9a78", "#2b3440", "#b13f36", "#7c4a2a", "#f4ecd8"], [
    { ink: 1, of: brick },
    { ink: 2, of: [under(w, h, r, [[R, -15.4], [L, -15.4]])] },
    { ink: 6, of: [oval(0, -16.6, 19, 0.7, 0, 24)] },
    { ink: 3, of: [arch(A[0], A[1], 6.8, 7.6, 0, 360, 36), arch(B[0], B[1], 6.8, 7.6, 0, 360, 36), ...spokes(A), ...spokes(B), disc(-1.4, -8.6, 1.7, 18)] },
    { ink: 4, of: frame.flatMap((points) => line(points, 1.1)) },
    { ink: 5, of: [oval(-4.8, 6.8, 3, 0.9, 0, 16), ...line([[6.7, 8.2], [4, 9.4], [2.2, 8.4]], 0.9)] },
    // a basket with leaves of bread in it
    { ink: 5, of: [[[8.6, 3.4], [14.8, 3.4], [15.8, 8.4], [7.8, 8.4]], turn(oval(0, 0, 1, 4, 0, 14), -24, 13, 11)] },
    { ink: 6, of: [box(8.4, 6.6, 15.4, 7), box(8.7, 4.8, 15, 5.2)] },
  ], lay);
}

/** A sparrow on a stem of bamboo: the Famicom's disk card. */
export function sparrow(w: number, h: number, r: number, lay: Laying): Label {
  const [R, L] = [w / 2, -w / 2];
  const leaf = (x: number, y: number, lean: number, long: number): Point[] => turn([[0, 0], [long * 0.35, 0.75], [long, 0], [long * 0.35, -0.75]], lean, x, y);
  const joints = [-21, -9.6, 2.2, 14.4];
  const body: Point[] = [[-7.4, 0.2], [-3, -2.6], [1.6, -2.8], [5, -0.6], [6, 2.4], [5.6, 5], [3.4, 6.4], [1, 5.6], [-0.4, 3.4], [-4, 1.6]];
  return label(roundRect(w, h, r, 3), ["#f5efdc", "#7fa05a", "#5c7c3e", "#8a5a36", "#e9d7b5", "#3a2a20", "#d8493a"], [
    { ink: 6, of: [disc(17.4, 4, 3.2, 26)] },
    { ink: 1, of: [[[L, -5.4], [R, -3.4], [R, -1.2], [L, -3.2]]] },
    { ink: 2, of: [...joints.map((x) => box(x, -5.1 + (x - L) * 0.04, x + 0.6, -2.3 + (x - L) * 0.04)), ...[leaf(-15, -2.6, 128, 7), leaf(-15, -2.6, 158, 8), leaf(-15.4, -4.6, 214, 6), leaf(14.8, -4, -40, 7), leaf(14.8, -4, -14, 8), leaf(12, -1.6, 62, 5)].map((each) => within(each, w, h))] },
    { ink: 3, of: [body, [[-7.4, 0.2], [-13, -0.4], [-13.4, 1.4], [-5, 2.4]]] },
    { ink: 4, of: [[[1.6, -2.7], [5, -0.6], [5.9, 2.2], [3.4, 1.6], [0, -0.8]], disc(4.3, 3.6, 1.1, 14)] },
    { ink: 5, of: [disc(4, 4.5, 0.45, 10), [[5.8, 4.2], [7.6, 3.3], [5.8, 3]], [[-5.4, 1], [1.4, 1.2], [-0.4, 2.2], [-3.4, 2.2]], [[-6, -0.2], [0.4, 0], [-1, 0.7], [-4.4, 0.7]], ...[0.6, 2.2].map((x) => box(x, -3.4, x + 0.35, -2.5))] },
  ], lay);
}

/** A rainbow over fields after rain, with two lines to write on: the Zip disk. */
export function rainbow(w: number, h: number, r: number, lay: Laying): Label {
  const [R, L] = [w / 2, -w / 2];
  const bow = (i: number): Point[] => arch(5, -6, 24.6 - i * 2.1, 26.7 - i * 2.1, 0, 180, 30).map(([x, y]): Point => [Math.min(Math.max(x, L), R), y]);
  const cloud = (x: number, y: number, s: number): Point[][] => [oval(x, y, 7.6 * s, 2.2 * s, 0, 22), disc(x - 2 * s, y + 1.8 * s, 3 * s, 20), disc(x + 2.6 * s, y + 1.2 * s, 2.4 * s, 20)];
  return label(roundRect(w, h, r, 5), ["#bcd6e2", "#d2564a", "#efb24a", "#6aa567", "#4b7fb5", "#f6f3e8", "#88b257", "#4e7f45"], [
    { ink: 1, of: [bow(0)] },
    { ink: 2, of: [bow(1)] },
    { ink: 3, of: [bow(2)] },
    { ink: 4, of: [bow(3)] },
    { ink: 5, of: [...cloud(-18, 13.6, 1), ...cloud(20, 18.4, 0.8)] },
    { ink: 6, of: [under(w, h, r, [[R, -5], [18, -3.4], [4, -5.6], [-12, -3], [L, -6]])] },
    { ink: 7, of: [[[R, -9.2], [R, -7.8], [8, -8.6], [-14, -7], [L, -8.8], [L, -10], [-14, -8.2], [8, -9.8]], ...[-21, -16, 22].flatMap((x) => [disc(x, -2.6, 2, 18), box(x - 0.35, -5.6, x + 0.35, -3)])] },
    { ink: 5, of: [box(L, -h / 2 + 2.6, R, -11.8)] },
    { ink: 4, of: [box(L + 4, -16.6, R - 4, -16.2), box(L + 4, -21, R - 4, -20.6)] },
  ], lay);
}

/** A ladybird climbing a blade of grass: the 3-inch disk. */
export function ladybird(w: number, h: number, r: number, lay: Laying): Label {
  const R = w / 2;
  const lean = -58;
  const on = (points: readonly Point[]): Point[] => turn(points, lean, 4, 0.8);
  const shell = (side: 1 | -1): Point[] => on([[0.25 * side, 5.4], ...times(13, (k): Point => [side * (0.25 + 5.6 * Math.sin((Math.PI * k) / 12)), 5.4 * Math.cos((Math.PI * k) / 12)]), [0.25 * side, -5.4]]);
  return label(roundRect(w, h, r, 4), ["#dfead0", "#b9d199", "#6f9b46", "#23201f", "#c8372c", "#f3f0e2", "#4e7432"], [
    { ink: 1, of: [disc(-22, 5, 7.4, 30), disc(24, 8.4, 4.6, 26), disc(-6, 10, 3.4, 22)] },
    { ink: 6, of: blades(-h / 2, [[-31, 17, 5], [-25, 23, -3], [-15, 15, 6], [22, 20, -5], [28, 14, 5], [31, 22, -2]], 1) },
    { ink: 2, of: [[[-22, -h / 2], [-16, -h / 2], [2, -5.8], [20, 3.6], [R, 9], [18, 5.4], [0, -2.6]]] },
    { ink: 3, of: [on(oval(0, 5.8, 3.4, 2.4, 0, 20)), on(oval(0, 0, 5.9, 5.8, 0, 32)), ...[-3, 0, 3].flatMap((y) => [on(box(-7.4, y - 0.3, 7.4, y + 0.3))]), ...line(on([[1, 7.8], [2, 9.6], [3.4, 10.4]]), 0.4), ...line(on([[-1, 7.8], [-2, 9.6], [-3.4, 10.4]]), 0.4)] },
    { ink: 4, of: [shell(1).reverse(), shell(-1)] },
    { ink: 3, of: [[2.9, 2.4], [3.4, -1.6], [1.8, -3.8], [-2.9, 2.4], [-3.4, -1.6], [-1.8, -3.8]].map(([x, y]) => on(disc(x, y, 0.95, 14))) },
    { ink: 5, of: [on(disc(1.7, 6.4, 0.55, 10)), on(disc(-1.7, 6.4, 0.55, 10))] },
  ], lay);
}
