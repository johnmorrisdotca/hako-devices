// The pictures on the labels of thin game cards, in millimetres from the middle of the label: our own art (label-art.ts).
import type { Label } from "../sticker.ts";
import { type Point, roundRect } from "../solid.ts";
import { disc, type Laying, label, oval, under } from "./label-art.ts";
import { box, line, times, turn } from "./label-art-discs.ts";

/** Three striped huts on a beach: the HuCard. */
export function beachHuts(w: number, h: number, r: number, lay: Laying): Label {
  const [R, L] = [w / 2, -w / 2];
  const at = [-14.4, 0.2, 14.8];
  const hut = (x: number): Point[] => [[x - 5.6, -12], [x + 5.6, -12], [x + 5.6, 2.2], [x, 8.6], [x - 5.6, 2.2]];
  const roof = (x: number): Point[] => [[x - 6.8, 1.6], [x - 6, 1], [x, 7.9], [x + 6, 1], [x + 6.8, 1.6], [x, 9.6]];
  const stripes = (x: number): Point[][] => [box(x - 4.4, -12, x - 3.1, 3.4), box(x + 3.1, -12, x + 4.4, 3.4)];
  return label(roundRect(w, h, r, 4), ["#a9d8e6", "#ecd9a4", "#fbf6e8", "#d8573f", "#2f7f8e", "#e3a53a", "#6a4a35", "#5fb0c4"], [
    { ink: 7, of: [under(w, h, r, [[R, -4.6], [L, -4.6]])] },
    { ink: 1, of: [under(w, h, r, [[R, -9.4], [10, -8.8], [-8, -9.6], [L, -8.8]])] },
    { ink: 2, of: [...at.map(hut), oval(-15, 15, 4.6, 1.2), oval(-11.4, 16, 3, 1.2), oval(10, 13.6, 4, 1), disc(20.4, 15, 2.2, 24)] },
    { ink: 3, of: [...stripes(at[0]), roof(at[0]), ...line([[-22, -15.6], [-17, -15.9]], 0.5)] },
    { ink: 4, of: [...stripes(at[1]), roof(at[1])] },
    { ink: 5, of: [...stripes(at[2]), roof(at[2]), ...line([[12, -16.4], [17, -16]], 0.5)] },
    { ink: 6, of: [...at.map((x) => box(x - 1.9, -12, x + 1.9, -2.6)), ...at.map((x) => box(x - 3.2, -13, x + 3.2, -12.1)), ...at.map((x) => disc(x, 3, 1, 16))] },
  ], lay);
}

/** A fire under pines at dusk: the Game Boy Color's cartridge. */
export function campFire(w: number, h: number, r: number, lay: Laying): Label {
  const [R, L] = [w / 2, -w / 2];
  const pine = (x: number, y: number, s: number): Point[] => [[x - 5 * s, y], [x + 5 * s, y], [x + 2.4 * s, y + 4.4 * s], [x + 3.9 * s, y + 4.4 * s], [x + 1.7 * s, y + 8.6 * s], [x + 2.8 * s, y + 8.6 * s], [x, y + 14 * s], [x - 2.8 * s, y + 8.6 * s], [x - 1.7 * s, y + 8.6 * s], [x - 3.9 * s, y + 4.4 * s], [x - 2.4 * s, y + 4.4 * s]];
  const flame = (s: number): Point[] => ([[0, 0], [2.6, 0.6], [3.6, 2.8], [2.7, 5], [1.9, 4.2], [1.4, 7], [-0.6, 9.8], [-0.9, 6.6], [-2.4, 4.6], [-3.5, 2.6], [-2.4, 0.5]] as Point[]).map(([x, y]) => [x * s, -11.6 + y * s]);
  return label(roundRect(w, h, r, 4), ["#3b3f74", "#e79a5e", "#1f4a44", "#2c6a58", "#23262f", "#f2c54a", "#e0592e", "#8a5a3a"], [
    { ink: 1, of: [under(w, h, r, [[R, -3], [13, -1.4], [2, -3.4], [-10, -1.2], [L, -3.4]])] },
    { ink: 3, of: [pine(-8.4, -9, 0.9), pine(8.8, -9, 1), pine(20 - 1.6, -9, 0.6)] },
    { ink: 2, of: [pine(-15, -10, 1.24), pine(15, -10, 1.26)] },
    { ink: 4, of: [under(w, h, r, [[R, -9.8], [6, -9], [-7, -9.2], [L, -9.8]])] },
    { ink: 5, of: [disc(5.4, 13.4, 2.6, 28), ...[[-3, 15.6], [-9, 11.4], [0.4, 8.8], [12.2, 15.8], [-17.6, 15.4]].map(([x, y]) => disc(x, y, 0.32, 8))] },
    { ink: 7, of: [turn(roundRect(9.6, 1.5, 0.7, 3), 14, 0, -12), turn(roundRect(9.6, 1.5, 0.7, 3), -14, 0, -12)] },
    { ink: 6, of: [flame(1)] },
    { ink: 5, of: [flame(0.56)] },
  ], lay);
}

/** Two toadstools in the grass: the Nintendo DS game card. The paper's lower left corner is cut. */
export function toadstools(paper: readonly Point[], lay: Laying): Label {
  const cap = (x: number, y: number, s: number): Point[] => [...times(17, (k): Point => [x + 6.6 * s * Math.cos((Math.PI * k) / 16), y + 6 * s * Math.sin((Math.PI * k) / 16)]), [x - 5.6 * s, y - 1.1 * s], [x + 5.6 * s, y - 1.1 * s]];
  const stem = (x: number, y: number, s: number, foot: number): Point[] => [[x - 1.9 * s, foot], [x + 1.9 * s, foot], [x + 1.4 * s, y], [x - 1.4 * s, y]];
  const blade = (x: number, lean: number): Point[] => [[x - 0.55, -11], [x + 0.55, -11], [x + lean, -5.6]];
  return label(paper, ["#cfe3b8", "#8fbf7a", "#f6eedb", "#c8402f", "#3f7a47", "#e3d3ac"], [
    { ink: 1, of: [oval(-6, 8.6, 5.6, 3.6), oval(7.6, 10, 5, 3.2), oval(1, 11.6, 5, 2.6)] },
    { ink: 2, of: [stem(-2.6, 0, 1.1, -10.6), stem(7.4, -5, 0.72, -10.6)] },
    { ink: 5, of: [box(-4.4, -2.1, -0.8, -1.1), box(6.2, -6.4, 8.6, -5.7)] },
    { ink: 3, of: [cap(-2.6, -0.4, 1.1), cap(7.4, -5.2, 0.72)] },
    { ink: 2, of: [oval(-4.6, 3.2, 1.3, 1), oval(0.4, 2.4, 1.1, 0.9), oval(-1.6, 5, 0.8, 0.5), oval(-7.4, 1, 0.8, 0.6), oval(6.4, -3.2, 0.7, 0.5), oval(9.4, -3.8, 0.6, 0.45)] },
    { ink: 4, of: [box(-10.2, -11.4, 12.6, -10.3), ...[-9, -7, 2.6, 4.2, 10.6, 11.8].map((x, i) => blade(x, i % 2 ? 1 : -0.8))] },
  ], lay);
}

/** A snowman with a scarf: the Nintendo 3DS game card. */
export function snowman(paper: readonly Point[], lay: Laying): Label {
  return label(paper, ["#5f8fb8", "#f4f7fa", "#d4564a", "#2b2f3a", "#e58a2e", "#c9dcea", "#7a543a"], [
    { ink: 5, of: [box(-10.2, -11.6, 12.6, -7.6), oval(8, -7.6, 4.6, 1.6)] },
    { ink: 6, of: [...line([[4.2, -1.4], [9.6, 2.8]], 0.55), ...line([[-4.2, -1.4], [-9.2, 1.6]], 0.55), ...line([[8, 1.5], [9.8, 1.2]], 0.45)] },
    { ink: 1, of: [disc(0, -4.8, 5.9, 40), disc(0, 4.2, 4, 36), ...[[-9, 10], [-6, 5.4], [8.4, 9.4], [6.4, 5.6], [11, 5.6], [-3.6, 11.4], [-10, -3.4], [10.8, -2.4]].map(([x, y]) => disc(x, y, 0.42, 10))] },
    { ink: 2, of: [turn(roundRect(7.4, 1.7, 0.8, 3), 0, 0, 0.8), [[1.4, 0.4], [3.2, 0.6], [3.6, -3.6], [1.8, -3.8]]] },
    { ink: 3, of: [box(-4.4, 7, 4.4, 7.8), box(-2.8, 7.8, 2.8, 11.6), disc(-1.4, 5, 0.45, 12), disc(1.4, 5, 0.45, 12), disc(0, -3, 0.5, 12), disc(0, -5.6, 0.5, 12)] },
    { ink: 4, of: [[[0, 4.6], [0, 3.6], [3.2, 3.8]]] },
  ], lay);
}

/** An ice lolly: the Nintendo Switch game card. */
export function iceLolly(w: number, h: number, r: number, lay: Laying): Label {
  const round = (y0: number, y1: number, x: number): Point[] => [[x, y0], ...times(17, (k): Point => [x * Math.cos((Math.PI * k) / 16), y1 - x + x * Math.sin((Math.PI * k) / 16)]), [-x, y0]];
  return label(roundRect(w, h, r, 4), ["#f2dfe6", "#e5577a", "#f6b545", "#58b7b0", "#d9b98a", "#fbf3f0"], [
    { ink: 5, of: times(5, (i) => turn(box(-14, -0.5, 14, 0.5), 35, 0, -8.6 + i * 4.3)).map((points) => points.map(([x, y]): Point => [Math.max(-w / 2, Math.min(w / 2, x)), Math.max(-h / 2 + 0.6, Math.min(h / 2 - 0.6, y))])) },
    { ink: 4, of: [roundRect(1.9, 9, 0.9, 3).map(([x, y]): Point => [x, y - 6.4])] },
    { ink: 3, of: [round(-4.6, 9, 4.4)] },
    { ink: 2, of: [round(-0.4, 9, 4.4)] },
    { ink: 1, of: [round(3.6, 9, 4.4)] },
    { ink: 5, of: [roundRect(0.8, 6.4, 0.4, 3).map(([x, y]): Point => [x - 2.5, y + 2])] },
  ], lay);
}
