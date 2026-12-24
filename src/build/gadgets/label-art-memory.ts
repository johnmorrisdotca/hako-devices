// Pictures of our own for the labels of memory cards, in the manner of label-art.ts: each with its middle at 0, on paper with round corners.
import { type Point, roundRect } from "../solid.ts";
import type { Label } from "../sticker.ts";
import { disc, type Laying, label, oval, under, within } from "./label-art.ts";
import { box, line, times, turn } from "./label-art-discs.ts";
import { arch, blades } from "./label-art-floppies.ts";

/** A tent and a fire under the pines at dusk: the PlayStation's memory card. */
export function tent(w: number, h: number, r: number, lay: Laying): Label {
  const [R, L] = [w / 2, -w / 2];
  const pine = (x: number, y: number, k: number): Point[][] => [box(x - 0.3 * k, y, x + 0.3 * k, y + 1.4 * k), ...times(3, (i): Point[] => [[x - (2.3 - i * 0.55) * k, y + (1.2 + i * 1.9) * k], [x + (2.3 - i * 0.55) * k, y + (1.2 + i * 1.9) * k], [x, y + (4.4 + i * 1.8) * k]])];
  return label(roundRect(w, h, r, 4), ["#33507e", "#f3e3b0", "#223a60", "#1c4436", "#0e2620", "#e08a2c", "#9c4f17", "#f6c544"], [
    { ink: 1, of: [disc(12.6, 5.6, 1.9, 24), ...[[-15, 7], [-9, 5.4], [-3.4, 7.8], [2.6, 5.8], [6.6, 8], [16.8, 7.6]].map(([x, y]) => disc(x, y, 0.22, 8))] },
    { ink: 2, of: [under(w, h, r, [[R, 0.6], [14, 3], [8, 0.4], [1, 3.6], [-6, 0.8], [-13, 3.4], [L, 1]])] },
    { ink: 3, of: [under(w, h, r, [[R, -4.4], [10, -3.6], [0, -4.2], [-10, -3.6], [L, -4.2]])] },
    { ink: 4, of: [...pine(-16, -4.2, 1.35), ...pine(-11.6, -4, 1), ...pine(15.6, -4.2, 1.2), ...pine(11.8, -4, 0.85)] },
    { ink: 5, of: [[[-8.6, -6.4], [3.2, -6.4], [-2.4, 3]]] },
    { ink: 6, of: [[[3.2, -6.4], [6.4, -4.6], [-2.4, 3]], ...line([[-2.8, 3.8], [-2.2, 2.6]], 0.4)] },
    { ink: 4, of: [[[-4.6, -6.4], [-0.6, -6.4], [-2.5, -0.4]]] },
    { ink: 6, of: [turn(box(-1.7, -0.3, 1.7, 0.3), 18, 9.6, -7), turn(box(-1.7, -0.3, 1.7, 0.3), -18, 9.6, -7)] },
    { ink: 7, of: [[[8.4, -6.7], [10.9, -6.7], [11.1, -5.4], [10.4, -4.6], [9.8, -3], [9, -4.6], [8.3, -5.2]]] },
  ], lay);
}

/** Washing on a line in the wind: the PlayStation 2's memory card. */
export function washing(w: number, h: number, r: number, lay: Laying): Label {
  const [R, L] = [w / 2, -w / 2];
  const rope = times(13, (k): Point => [-16 + (32 * k) / 12, 5.4 - 1.5 * (1 - ((k - 6) / 6) ** 2)]);
  const sock = (x: number, y: number): Point[] => turn([[-0.7, 0], [-0.7, -3.4], [-0.3, -4.2], [1.6, -5], [2.4, -4.4], [2.2, -3.6], [0.8, -2.9], [0.8, 0]], 6, x, y);
  return label(roundRect(w, h, r, 4), ["#7fb4cf", "#4d8a47", "#6d4526", "#c4372c", "#f1ead8", "#d99a22", "#274b7a"], [
    { ink: 4, of: [oval(-10, 7, 3, 0.7, 0, 18), oval(7, 7.4, 4, 0.7, 0, 18)] },
    { ink: 1, of: [under(w, h, r, [[R, -5.6], [9, -4.4], [0, -5.4], [-9, -4.2], [L, -5.4]])] },
    { ink: 2, of: [box(-16.4, -6.6, -15.7, 6.4), box(15.7, -6.6, 16.4, 6.4), box(-17.3, 5.2, -14.8, 5.8), box(14.8, 5.2, 17.3, 5.8), ...line(rope, 0.28)] },
    { ink: 3, of: [[[-12.6, 4.4], [-10.9, 4], [-9.6, 4], [-7.9, 4.2], [-5.6, 2], [-6.8, 0.8], [-7.7, 1.6], [-7.2, -3], [-12, -3.4], [-12.6, 1.5], [-13.6, 0.6], [-14.7, 1.8]]] },
    { ink: 4, of: [[[-3.6, 3.95], [2.8, 3.9], [3.4, -2.6], [0.4, -2.1], [-3, -2.8]]] },
    { ink: 6, of: [2.6, 0.8, -1].map((y): Point[] => [[-3.5, y], [2.95, y], [3.05, y - 0.7], [-3.4, y - 0.7]]) },
    { ink: 5, of: [sock(6.4, 4.3), sock(10.4, 4.6)] },
    { ink: 3, of: [[6.4, 4.3], [10.4, 4.6]].map(([x, y]) => turn(box(-0.7, -1, 0.8, -0.4), 6, x, y)) },
  ], lay);
}

/** A flower in a pot on the sill of a window: the GameCube's memory card. */
export function geranium(w: number, h: number, r: number, lay: Laying): Label {
  const [R, L, T] = [w / 2, -w / 2, h / 2];
  const bloom = (x: number, y: number, k: number): Point[][] => [[0, 0], [1.3, 0.5], [-1.3, 0.4], [0.7, 1.5], [-0.7, 1.5], [0, -0.9]].map(([a, b]) => disc(x + a * k, y + b * k, 0.95 * k, 12));
  return label(roundRect(w, h, r, 4), ["#d8b98c", "#8cc0d8", "#f2ead6", "#8a5a34", "#b8542c", "#8c3a1c", "#3c7a3c", "#cc2b4a"], [
    { ink: 1, of: [box(-11.6, -6.4, 11.6, T - 2)] },
    { ink: 2, of: [oval(-6.6, 6.2, 2.8, 1, 0, 18), oval(-5.2, 7, 1.7, 1, 0, 16), oval(7.4, 2.6, 2.6, 0.8, 0, 18)] },
    { ink: 3, of: [box(-12.6, -6.4, -11.4, T - 1), box(11.4, -6.4, 12.6, T - 1), box(-12.6, T - 2.2, 12.6, T - 1), box(-0.45, -6.4, 0.45, T - 2), box(L + 1.2, -8.4, R - 1.2, -6.4)] },
    { ink: 6, of: [...line([[0, -4], [-0.6, 2], [-2.6, 5]], 0.5), ...line([[0, -4], [1, 1], [3.4, 3.4]], 0.5), oval(-3.4, -0.4, 2.3, 1.5, 20, 16), oval(3.6, -1.2, 2.4, 1.5, -18, 16), oval(-1.6, 1.8, 1.7, 1.1, 40, 14), oval(1.8, -2.2, 2.2, 1.3, 10, 14), oval(-2.4, -2.6, 2.1, 1.2, -14, 14)] },
    { ink: 7, of: [...bloom(-2.8, 5.4, 1.15), ...bloom(3.6, 3.7, 1.05)] },
    { ink: 4, of: [[[-3, -10.6], [3, -10.6], [4, -5], [-4, -5]]] },
    { ink: 5, of: [box(-4.5, -5.6, 4.5, -4), box(-4.4, -11.4, 4.4, -10.6)] },
  ], lay);
}

/** A dandelion clock losing its seeds to the wind: the SD card. */
export function dandelion(w: number, h: number, r: number, lay: Laying): Label {
  const [R, L] = [w / 2, -w / 2];
  const [cx, cy] = [-2.2, 3.2];
  const seed = (x: number, y: number, lean: number, k: number): Point[][] => [turn(box(-0.09, -2.4 * k, 0.09, 0), lean, x, y), ...times(5, (i) => turn(box(-0.08, 0, 0.08, 1.3 * k), lean + (i - 2) * 26, x, y))];
  return label(roundRect(w, h, r, 4), ["#2c6f86", "#4f9aa6", "#3f7a35", "#f4f1e4", "#6b4a2a"], [
    { ink: 1, of: [disc(cx, cy, 6.6, 40)] },
    { ink: 2, of: [under(w, h, r, [[R, -10.6], [3, -9.8], [-4, -10.4], [L, -9.8]]), ...line([[-0.6, -10.6], [-1.6, -4], [cx, cy]], 0.5), ...blades(-10.6, [[-7.4, 5, -1.4], [-6, 7, 0.8], [6.4, 5.6, 1], [7.6, 4, 1.4]].map(([x, tall, lean]) => [x, tall, lean] as const), 0.45)] },
    { ink: 3, of: times(18, (k) => k).filter((k) => k < 13 || k > 15).flatMap((k) => { const a = (k * 20 * Math.PI) / 180; return seed(cx - 4.5 * Math.sin(a), cy + 4.5 * Math.cos(a), k * 20, 0.85); }) },
    { ink: 3, of: [...seed(7.2, 5.4, -40, 0.9), ...seed(6.4, 10.4, -20, 0.75), ...seed(8.2, -1, -58, 0.75)].map((each) => within(each, w, h)) },
    { ink: 4, of: [disc(cx, cy, 1, 16)] },
  ], lay);
}

/** A clover with four leaves: the microSD card. */
export function clover(w: number, h: number, r: number, lay: Laying): Label {
  const heart = (turned: number): Point[] => turn([[0, 0.1], [0.9, 0.95], [1.35, 1.9], [1.1, 2.65], [0.5, 2.75], [0, 2.3], [-0.5, 2.75], [-1.1, 2.65], [-1.35, 1.9], [-0.9, 0.95]], turned, 0, 1.2);
  return label(roundRect(w, h, r, 3), ["#e3d3a0", "#2f7a3a", "#79b356", "#1f5528"], [
    { ink: 3, of: line([[0, 1.2], [0.2, -1.6], [1.1, -4.2]], 0.36) },
    { ink: 1, of: times(4, (k) => heart(45 + k * 90)) },
    { ink: 2, of: times(4, (k) => turn(arch(0, 0.9, 0.62, 0.86, 35, 145, 8), 45 + k * 90, 0, 1.2)) },
  ], lay);
}

/** A ladder against an apple tree, a basket under it: the CompactFlash card. */
export function appleTree(w: number, h: number, r: number, lay: Laying): Label {
  const [R, L] = [w / 2, -w / 2];
  const crown = [[-9.6, 5, 5.6], [-3.6, 9, 5.4], [3.4, 8.2, 5.4], [6.6, 3.2, 4.8], [-1.6, 3, 6]] as const;
  const [foot, head]: Point[] = [[12.6, -9.6], [5.4, 7]];
  const off = 1.15;
  const rung = (k: number): Point[] => line([[foot[0] + (head[0] - foot[0]) * k - off, foot[1] + (head[1] - foot[1]) * k - 0.4], [foot[0] + (head[0] - foot[0]) * k + off, foot[1] + (head[1] - foot[1]) * k + 0.4]], 0.4)[0];
  return label(roundRect(w, h, r, 4), ["#e6cf94", "#a9b85c", "#6a4526", "#3d7434", "#5d9545", "#c22f24", "#c98a3c", "#8a5a24"], [
    { ink: 1, of: [under(w, h, r, [[R, -8], [10, -7], [0, -7.6], [-10, -6.6], [L, -7.8]])] },
    { ink: 2, of: [[[-3.8, -9.4], [0.8, -9.4], [-0.4, -4], [0.2, 3], [-3.2, 3], [-2.8, -4]], ...line([[-1.6, -1], [-6, 4]], 0.8), ...line([[-1.2, -0.4], [4, 4]], 0.8)] },
    { ink: 3, of: crown.map(([x, y, q]) => disc(x, y, q, 28)) },
    { ink: 4, of: [oval(-9.8, 7, 3.2, 1.6, 14, 18), oval(-2.6, 11.4, 3.2, 1.4, 6, 18), oval(4.6, 9.8, 2.6, 1.4, -14, 18), oval(-3.4, 4.6, 2.8, 1.2, 8, 18)] },
    { ink: 5, of: [[-12, 4], [-7.6, 2.4], [-6.6, 8.4], [-1, 6.6], [1.2, 1.4], [2.4, 11], [6.4, 6], [8.8, 2.4], [-14.4, -10.6], [-12.4, -10.2], [-10.4, -10.6], [-6.6, -10.2]].map(([x, y]) => disc(x, y, 1.05, 14)) },
    { ink: 7, of: [...[-off, off].flatMap((d) => line([[foot[0] + d, foot[1]], [head[0] + d * 0.85, head[1]]], 0.5)), ...times(7, (k) => rung(0.1 + k * 0.13))] },
    { ink: 6, of: [[[-15.4, -13.4], [-9.4, -13.4], [-8.6, -10.6], [-16.2, -10.6]]] },
    { ink: 7, of: [box(-16.4, -11.1, -8.4, -10.4), box(-15.7, -12.4, -9.1, -12.1)] },
  ], lay);
}

/** A crab on the sand at low tide: the SmartMedia card. */
export function crab(w: number, h: number, r: number, lay: Laying): Label {
  const [R, L] = [w / 2, -w / 2];
  const legs = ([-1, 1] as const).flatMap((s) => [[2.6, -1.6, 5.4, -1.4, 6, -3.4], [2.4, -2.1, 4.6, -2.4, 4.9, -4.1], [1.8, -2.5, 3.4, -3.3, 3.4, -4.7]].flatMap(([a, b, c, d, e, f]) => line([[s * a, b], [s * c, d], [s * e, f]], 0.36)));
  const claw = (s: 1 | -1): Point[][] => [...line([[s * 2.6, -0.6], [s * 4.8, 0.4], [s * 5, 1.6]], 0.5), arch(s * 5, 2.7, 0.5, 1.4, s > 0 ? 110 : 125, s > 0 ? 415 : 430, 14)];
  return label(roundRect(w, h, r, 4), ["#79b9c9", "#2f7f9c", "#dcb877", "#b98f52", "#c8401f", "#1e1a18", "#f3ede0"], [
    { ink: 1, of: [under(w, h, r, [[R, 1.6], [6, 2], [-6, 1.6], [L, 2]])] },
    { ink: 6, of: [under(w, h, r, [[R, -0.6], [9, 0.2], [2, -0.5], [-5, 0.3], [-10, -0.4], [L, 0]])] },
    { ink: 2, of: [under(w, h, r, [[R, -1.1], [9, -0.3], [2, -1], [-5, -0.2], [-10, -0.9], [L, -0.5]])] },
    { ink: 3, of: [[-10.6, -3], [-8.4, -4.4], [9.6, -3.4], [11.4, -4.6], [8, -4.9]].map(([x, y]) => oval(x, y, 0.6, 0.25, 0, 10)) },
    { ink: 4, of: [...legs, ...claw(1), ...claw(-1), oval(0, -1.4, 3.3, 1.9, 0, 28), ...line([[-0.9, 0.2], [-1, 1.2]], 0.3), ...line([[0.9, 0.2], [1, 1.2]], 0.3)] },
    { ink: 5, of: [disc(-1, 1.3, 0.4, 10), disc(1, 1.3, 0.4, 10), arch(0, -0.9, 1, 1.2, 215, 325, 8)] },
  ], lay);
}

/** Three paper lanterns on a string at dusk: the Memory Stick. */
export function lanterns(w: number, h: number, r: number, lay: Laying): Label {
  const [R, L] = [w / 2, -w / 2];
  const all = [[-2.6, 9.6, 1], [2.8, -0.6, 1.1], [-2.2, -11.2, 1]] as const;
  const body = (x: number, y: number, k: number): Point[] => oval(x, y, 3.3 * k, 3.7 * k, 0, 28);
  return label(roundRect(w, h, r, 4), ["#24305c", "#3a3f7a", "#c9372a", "#e58a2a", "#e9bd3f", "#14172b", "#f5e6b4"], [
    { ink: 1, of: [under(w, h, r, [[R, 2], [L, 6]])] },
    { ink: 6, of: [[-5.6, 15], [4.6, 14.2], [6.4, 7.4], [-6.2, 2.4], [5.8, -8.4], [-6.4, -4.6], [5, -15]].map(([x, y]) => disc(x, y, 0.2, 8)) },
    { ink: 5, of: all.flatMap(([x, y, k]) => [box(x - 0.1, y + 3.4 * k, x + 0.1, h / 2 - 0.2), box(x - 0.1, y - 6 * k, x + 0.1, y - 3.4 * k)]) },
    { ink: 2, of: [body(...all[0])] },
    { ink: 3, of: [body(...all[1])] },
    { ink: 4, of: [body(...all[2])] },
    { ink: 5, of: all.flatMap(([x, y, k]) => [box(x - 1.4 * k, y + 3.3 * k, x + 1.4 * k, y + 4 * k), box(x - 1.4 * k, y - 4 * k, x + 1.4 * k, y - 3.3 * k), ...[-1.8, -0.6, 0.6, 1.8].map((v) => { const half = 3.3 * k * Math.sqrt(1 - (v / 3.7) ** 2) - 0.05; return box(x - half, y + v * k - 0.09, x + half, y + v * k + 0.09); })]) },
  ], lay);
}
