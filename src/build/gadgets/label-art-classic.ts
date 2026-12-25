// Pictures of our own for the labels of the cartridges in cartridges-classic.ts, in the manner of label-art.ts.
import { inset, type Point, roundRect } from "../solid.ts";
import type { Label } from "../sticker.ts";
import { disc, label, type Laying, oval, under } from "./label-art.ts";

const box = (x0: number, y0: number, x1: number, y1: number): Point[] => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];
/** A line of one thickness between two points. */
const line = (a: Point, b: Point, wide: number): Point[] => {
  const l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
  const [nx, ny] = [((a[1] - b[1]) / l) * (wide / 2), ((b[0] - a[0]) / l) * (wide / 2)];
  return [[a[0] - nx, a[1] - ny], [b[0] - nx, b[1] - ny], [b[0] + nx, b[1] + ny], [a[0] + nx, a[1] + ny]];
};
const path = (points: readonly Point[], wide: number): Point[][] => points.slice(1).map((p, i) => line(points[i], p, wide));
const moved = (points: readonly Point[], x: number, y: number, k = 1): Point[] => points.map(([u, v]) => [x + u * k, y + v * k]);

/** A small submarine among its bubbles: the cartridge of the SG-1000. */
export function submarine(w: number, h: number, r: number, lay: Laying): Label {
  const [R, L, T, B] = [w / 2, -w / 2, h / 2, -h / 2];
  const weed = (x: number, high: number): Point[] => [[x - 1.4, B + 3], [x + 1.4, B + 3], [x + 2.2, B + 3 + high * 0.4], [x + 0.2, B + 3 + high * 0.7], [x + 1, B + 3 + high], [x - 1.4, B + 3 + high * 0.72], [x - 0.4, B + 3 + high * 0.4]];
  return label(roundRect(w, h, r, 5), ["#1d6f8c", "#2f93a8", "#12475f", "#e8b52c", "#c9512c", "#e9efe6", "#0c2f42", "#3f8f57", "#7a4a1e"], [
    { ink: 1, of: [box(L + 1, T - 17, R - 1, T - 1)] },
    { ink: 5, of: [6, 19, -14, -27].map((x, i): Point[] => [[x - 5, T - 6 - (i % 2) * 2], [x + 5, T - 6 - (i % 2) * 2], [x + 3, T - 5.2 - (i % 2) * 2], [x - 3, T - 5.2 - (i % 2) * 2]]) },
    { ink: 2, of: [under(w, h, r, [[R, B + 12], [22, B + 9], [10, B + 13], [-6, B + 7], [-20, B + 12], [L, B + 9]])] },
    { ink: 6, of: [under(w, h, r, [[R, B + 5], [14, B + 3.4], [-12, B + 5.6], [L, B + 3.6]])] },
    { ink: 7, of: [weed(-29, 17), weed(-24, 11), weed(27, 14), weed(31, 9)] },
    { ink: 3, of: [oval(0, -1, 20, 8.4, 0, 40), box(-4, 5, 8, 12), [[-18, 1], [-25, 7], [-25, -9], [-18, -3]]] },
    { ink: 4, of: [box(-5, 11.4, 9, 13), box(-27, -1.8, -25, 6.6), box(-27, -8.6, -25, -0.2), [[-6, -8.6], [6, -8.6], [3, -11.4], [-3, -11.4]]] },
    { ink: 6, of: [box(1.4, 13, 2.8, 18), box(1.4, 16.8, 6, 18), disc(-6, 0, 3.4, 24), disc(3.4, 0, 3.4, 24), disc(12.4, 0, 2.8, 24)] },
    { ink: 5, of: [disc(-6, 0, 2.4, 20), disc(3.4, 0, 2.4, 20), disc(12.4, 0, 1.9, 18), ...([[-30, 2, 1.2], [-32, 7, 1.7], [-29.4, 12, 1], [24, 4, 1], [26.4, 9, 1.5]] as const).map(([x, y, s]) => disc(x, y, s, 14))] },
  ], lay);
}

/** A castle on its rock at dusk, with banners: the large cartridge of 1990. Its top edge goes on over the top of the shell. */
export function castle(w: number, h: number, r: number, lay: Laying): Label & { fold: string } {
  const [R, L, B] = [w / 2, -w / 2, -h / 2];
  const tower = (x: number, y: number, wide: number, high: number): Point[] => {
    const [a, b, top] = [x - wide / 2, x + wide / 2, y + high];
    const step = wide / 5;
    return [[a, y], [b, y], [b, top], [b - step, top], [b - step, top - 1.8], [b - 2 * step, top - 1.8], [b - 2 * step, top], [a + 2 * step, top], [a + 2 * step, top - 1.8], [a + step, top - 1.8], [a + step, top], [a, top]];
  };
  const flag = (x: number, y: number): Point[] => [[x, y], [x + 0.6, y], [x + 0.6, y + 4], [x + 7, y + 5.4], [x + 0.6, y + 7.4], [x, y + 7.4]];
  const lit = (x: number, y: number): Point[] => [[x - 0.8, y], [x + 0.8, y], [x + 0.8, y + 2.2], [x, y + 3.2], [x - 0.8, y + 2.2]];
  return { ...label(roundRect(w, h, r, 5), ["#33305e", "#6d3f70", "#c1604a", "#f0b45c", "#201d33", "#3a3552", "#b3262b", "#f7e2a2", "#15131f"], [
    { ink: 1, of: [under(w, h, r, [[R, 10], [L, 10]])] },
    { ink: 2, of: [under(w, h, r, [[R, 0], [L, 0]])] },
    { ink: 3, of: [disc(-20, -4, 11, 44)] },
    { ink: 4, of: [under(w, h, r, [[R, -8], [34, -3], [26, -9], [12, -6], [-8, -14], [-28, -10], [-38, -4], [L, -9]])] },
    { ink: 5, of: [tower(4, -14, 9, 26), tower(18, -14, 12, 34), tower(31, -14, 8, 22), box(4, -14, 31, 4)] },
    { ink: 8, of: [under(w, h, r, [[R, B + 12], [36, B + 18], [24, B + 19], [6, B + 17], [-4, B + 9], [-24, B + 6], [L, B + 9]]), [[16, -13], [20.6, -13], [20.6, -7], [18.3, -4.6], [16, -7]]] },
    { ink: 6, of: [flag(4, 12), flag(18, 20), flag(31, 8)] },
    { ink: 7, of: [lit(4, 4), lit(16, 10), lit(20, 10), lit(18, 2), lit(31, 1), ...([[-36, 24], [-24, 27], [-12, 20], [-3, 26], [34, 25], [40, 16], [-40, 13]] as const).map(([x, y]) => disc(x, y, 0.5, 8))] },
  ], lay), fold: "#33305e" };
}

/** A tram on a hill of a seaside town: the pocket cartridge of 1998. */
export function tram(w: number, h: number, r: number, lay: Laying): Label {
  const [R, L] = [w / 2, -w / 2];
  const pane = (x: number) => box(x - 1.7, 1.2, x + 1.7, 4.8);
  return label(roundRect(w, h, r, 5), ["#9cc7cf", "#5c93a3", "#d3a13c", "#1f3b46", "#c33d2e", "#f2ead6", "#6b8f4a", "#3d3026", "#e4d3a8"], [
    { ink: 1, of: [under(w, h, r, [[R, -1], [L, 1]])] },
    { ink: 8, of: [box(-20.6, -4, -16, 3), box(-15.4, -4, -11.6, 5.4), box(13, -4, 17.2, 4.4), box(17.8, -4, 20.8, 2)] },
    { ink: 4, of: [[[-21, 3], [-15.6, 3], [-18.3, 5.6]], [[12.6, 4.4], [17.6, 4.4], [15.1, 7]]] },
    { ink: 6, of: [under(w, h, r, [[R, -3.6], [8, -5], [-8, -5.4], [L, -4]])] },
    { ink: 7, of: [under(w, h, r, [[R, -7.4], [L, -7.4]]), box(-20.8, 8.6, 20.8, 8.9)] },
    { ink: 2, of: [box(-10, -6, 10, 0.4)] },
    { ink: 5, of: [box(-10, 0.4, 10, 6), box(-10, -3.2, 10, -2.4)] },
    { ink: 4, of: [[[-10.6, 6], [10.6, 6], [8.6, 7.4], [-8.6, 7.4]]] },
    { ink: 3, of: [...[-7.6, -2.6, 2.6, 7.6].map(pane), disc(-5.6, -6.8, 1.6, 16), disc(5.6, -6.8, 1.6, 16), line([-2, 7.4], [1, 8.7], 0.3), line([2, 7.4], [1, 8.7], 0.3)] },
  ], lay);
}

/** Planets over a ground of lines, all in reds on black as its screen was: the cartridge of the Virtual Boy. */
export function redPlanets(w: number, h: number, r: number, lay: Laying): Label {
  const [R, L, B] = [w / 2, -w / 2, -h / 2];
  const FAR = -4;
  const rows = [0, 1.4, 3.4, 6.2, 10, 15].map((d) => FAR - d).filter((y) => y > B + 0.4);
  return label(roundRect(w, h, r, 5), ["#120305", "#3d060a", "#e02418", "#8c1210", "#ff5a3c", "#5e0a0c", "#e02418", "#ffb09c", "#120305"], [
    { ink: 1, of: [under(w, h, r, [[R, FAR], [L, FAR]])] },
    { ink: 2, of: [...rows.map((y) => box(L + 0.2, y - 0.18, R - 0.2, y + 0.18)), ...[-5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5].map((k) => {
      // a line toward the point on the horizon, cut at the edge of the paper
      const [near, y1] = [k * 11, Math.abs(k * 11) > R - 0.6 ? FAR - ((B - FAR) * -1 * (R - 0.6 - Math.abs(k) * 2.2)) / (Math.abs(k) * 8.8) : B + 0.4];
      return line([k * 2.2, FAR], [Math.sign(near) * Math.min(Math.abs(near), R - 0.6), y1], 0.36);
    })] },
    { ink: 3, of: [disc(-9, 9, 9.4, 48)] },
    { ink: 5, of: [[...Array.from({ length: 13 }, (_, k): Point => [-9 + 9.4 * Math.cos(((-120 + k * 15) * Math.PI) / 180), 9 + 9.4 * Math.sin(((-120 + k * 15) * Math.PI) / 180)]), ...Array.from({ length: 13 }, (_, k): Point => [-12 + 8 * Math.cos(((60 - k * 15) * Math.PI) / 180), 11.4 + 8 * Math.sin(((60 - k * 15) * Math.PI) / 180)])]] },
    { ink: 4, of: [disc(17, 14, 3.4, 28), ...path(Array.from({ length: 21 }, (_, k): Point => [-9 + 15 * Math.cos((k * Math.PI) / 20 + Math.PI), 9 + 3.4 * Math.sin((k * Math.PI) / 20 + Math.PI)]), 0.9)] },
    { ink: 7, of: ([[-25, 18], [-21, 3], [2, 20], [8, 5], [12, 21], [24, 6], [25, 19], [21, 1]] as const).map(([x, y]) => disc(x, y, 0.45, 8)) },
  ], lay);
}

/** A rocket leaving a ringed planet behind: the wide cartridge of 1982. */
export function rocket(w: number, h: number, r: number, lay: Laying): Label {
  const [R, L, T, B] = [w / 2, -w / 2, h / 2, -h / 2];
  const turn = (points: readonly Point[]): Point[] => points.map(([x, y]) => [6 + x * 0.82 + y * 0.57, 4 - x * 0.57 + y * 0.82]);
  return label(roundRect(w, h, r, 5), ["#1a2145", "#2c3a78", "#e7ddc6", "#d9482f", "#f0a93a", "#7ab6c4", "#141833", "#8f5fa0", "#b98a4e"], [
    { ink: 1, of: [under(w, h, r, [[R, -6], [16, -14], [-8, -17], [L, -10]])] },
    { ink: 7, of: [disc(-21, -17, 12, 44)] },
    { ink: 8, of: [[...Array.from({ length: 25 }, (_, k): Point => [-21 + 18 * Math.cos((k * Math.PI) / 24 + 2.9), -17 + 5.2 * Math.sin((k * Math.PI) / 24 + 2.9) - 0.12 * 18 * Math.cos((k * Math.PI) / 24 + 2.9)]), ...Array.from({ length: 25 }, (_, k): Point => [-21 + 15 * Math.cos(((24 - k) * Math.PI) / 24 + 2.9), -17 + 3.6 * Math.sin(((24 - k) * Math.PI) / 24 + 2.9) - 0.12 * 15 * Math.cos(((24 - k) * Math.PI) / 24 + 2.9)])]] },
    { ink: 4, of: [turn([[-4, -15], [4, -15], [2.6, -23], [0, -31], [-2.6, -23]])] },
    { ink: 3, of: [turn([[-3, -8], [-11, -18], [-10, -5], [-5, 2]]), turn([[3, -8], [5, 2], [10, -5], [11, -18]]), turn([[-2, -15], [2, -15], [0, -23]])] },
    { ink: 2, of: [turn([[-4, -15], [4, -15], [6, -4], [5.4, 8], [3, 17], [0, 23], [-3, 17], [-5.4, 8], [-6, -4]])] },
    { ink: 3, of: [turn([[3, 17], [0, 23], [-3, 17]]), turn([[-5, -11], [5, -11], [5.4, -8.6], [-5.4, -8.6]])] },
    { ink: 6, of: [turn(disc(0, 6, 3.4, 26))] },
    { ink: 5, of: [turn(disc(0, 6, 2.3, 22))] },
    { ink: 2, of: ([[-34, 28], [-22, 20], [-10, 30], [2, 30], [-30, 6], [34, -6], [28, 32], [22, -24], [35, 14], [8, -30], [-8, 12]] as const).filter(([x, y]) => Math.abs(x) < R - 2 && y < T - 2 && y > B + 2).map(([x, y], i) => disc(x, y, 0.4 + (i % 3) * 0.2, 8)) },
  ], lay);
}

/** A biplane over a bank of cloud: the cartridge of the 7800. The strip on its end is a sky of its own. */
export function biplane(w: number, h: number, r: number, lay: Laying): Label {
  const [R, L] = [w / 2, -w / 2];
  const puffs = (y: number, size: number, from: number) => Array.from({ length: 7 }, (_, k) => disc(L + size + 0.4 + ((w - 2 * size - 0.8) * k) / 6, y + ((k * 5 + from) % 3) * 1.6, size, 28));
  return label(roundRect(w, h, r, 5), ["#e8c27a", "#e39a5a", "#f6efdd", "#c23a2c", "#4a2c26", "#d9cdb4", "#7d3a2c", "#f2d9a2", "#2f2a2c"], [
    { ink: 1, of: [under(w, h, r, [[R, 6], [L, 6]])] },
    { ink: 7, of: [disc(19, 20, 9, 40)] },
    { ink: 5, of: [...puffs(-17, 8, 1), under(w, h, r, [[R, -17], [L, -17]])] },
    { ink: 2, of: [...puffs(-27, 8.4, 2), under(w, h, r, [[R, -27], [L, -27]])] },
    { ink: 4, of: [line([-15, 13], [-13, 1], 0.8), line([-1, 14], [1, 2], 0.8), line([-10, -3], [-12, -9], 0.9), line([-1, -3], [-4, -9], 0.9)] },
    { ink: 3, of: [[[-19, 6], [-15, 8.4], [2, 7.6], [22, 3.4], [23, 1.4], [2, -2.4], [-14, -2], [-19, 1]], [[17, 3], [23, 12], [26, 12], [24, 1.6]]] },
    { ink: 6, of: [[[-23, 12.4], [5, 14.4], [6, 16], [-22, 14.6]], [[-20, -0.6], [7, 0.6], [8, 2.4], [-19, 1.6]], [[15, 1.6], [28, 1.2], [28, 2.8], [16, 3.4]]] },
    { ink: 8, of: [oval(-20.6, 3.4, 1.4, 1.6, 0, 16), oval(-21.4, 3.4, 0.5, 9.4, 6, 24), disc(-7.6, -10, 2.6, 22), oval(-1, 9, 2.4, 2, 0, 18)] },
    { ink: 2, of: [disc(-7.6, -10, 1.1, 14), oval(12, 3, 2.6, 2.2, 0, 20)] },
  ], lay);
}
/** The strip on the end of that cartridge. */
export function cloudStrip(w: number, h: number, r: number, lay: Laying): Label {
  return label(roundRect(w, h, r, 4), ["#e8c27a", "#c23a2c", "#f6efdd", "#7d3a2c"], [
    { ink: 1, of: [box(-w / 2 + 0.3, 1.2, w / 2 - 0.3, 2.2), box(-w / 2 + 0.3, 3, w / 2 - 0.3, 3.6)] },
    { ink: 2, of: [[-26, 3.2], [-20, 4], [-13.6, 3], [16, 3.4], [22.6, 4.2], [28, 2.8]].map(([x, s]) => oval(x, -h / 2 + 0.4 + s / 2, s * 1.2, s / 2, 0, 20)) },
  ], lay);
}

/** A volcano by night over its bay: the cartridge with the round handle. */
export function volcano(w: number, h: number, r: number, lay: Laying): Label {
  const [R, L, B] = [w / 2, -w / 2, -h / 2];
  const cone: Point[] = [[34, B + 9], [22, -5], [14, 2.4], [8, 9], [5.4, 8], [2.4, 8.8], [-0.4, 7.8], [-3.4, 9], [-10, 1], [-20, -7], [-32, B + 9]];
  return label(roundRect(w, h, r, 5), ["#1d1a2e", "#4a2a4c", "#59434a", "#e2491d", "#ffb02e", "#8b2b1f", "#24435c", "#d9d2c4", "#4d6f86"], [
    { ink: 1, of: [under(w, h, r, [[R, 2], [L, 2]])] },
    { ink: 5, of: [disc(-4, 16, 3.6, 22), disc(1.6, 18, 3.4, 22), disc(7.4, 15.6, 3.8, 22), [[-3, 8], [7, 8], [9.6, 15], [-6, 15]]] },
    { ink: 2, of: [cone] },
    { ink: 3, of: [oval(2.2, 8.4, 5.8, 1.1, 0, 24), [[0.4, 8.4], [4.4, 8.4], [5.2, 3], [3.8, -1], [6.4, -6], [9.4, -12], [5.6, -12], [3.2, -6.4], [0.6, -1], [1.4, 3.4]], [[-3.2, 8], [-0.6, 8], [-4.4, 1.4], [-7.4, -3], [-8.6, -2]], [[0.6, 9], [3.8, 9], [4.6, 15.6], [2.2, 19.6], [-0.2, 15.6]]] },
    { ink: 4, of: [[[1.4, 9], [3, 9], [3.2, 14], [2.2, 16.4], [1.2, 14]], ...([[-9, 13], [-6, 18], [11, 18.6], [14, 13.4], [16.4, 9.6], [-12, 8.6]] as const).map(([x, y]) => disc(x, y, 0.8, 12))] },
    { ink: 6, of: [under(w, h, r, [[R, B + 9.6], [L, B + 9.6]])] },
    { ink: 8, of: [[-34, 7], [-18, 4], [16, 6.6], [32, 4.4], [-28, 2.4], [26, 2]].map(([x, y]) => oval(x, B + y, 4.6, 0.35, 0, 12)) },
    { ink: 3, of: [[2, 7.4, 5], [1, 5.2, 3.6], [2.4, 3, 2.2]].map(([x, y, a]) => oval(x, B + y, a, 0.5, 0, 14)) },
    { ink: 7, of: ([[-38, 17], [-30, 11], [-22, 18], [24, 17], [31, 12], [39, 18], [38, 7], [-40, 6]] as const).map(([x, y]) => disc(x, y, 0.4, 8)) },
  ], lay);
}

/** A tug in the harbour, within a line as such labels had: the cartridge with the two grips. */
export function tugboat(w: number, h: number, r: number, lay: Laying): Label {
  const paper = roundRect(w, h, r, 5);
  const [iw, ih] = [w - 5.4, h - 5.4];
  const [R, B] = [iw / 2, -ih / 2];
  const wave = (y: number): Point[] => under(iw, ih, 3, Array.from({ length: 29 }, (_, k): Point => [R - (iw * k) / 28, y + (k % 2) * 1.3]));
  return label(paper, ["#1b1c22", "#efe7d2", "#8fb9bd", "#2f6070", "#b8392b", "#efe7d2", "#e2a92f", "#1b1c22", "#19424f"], [
    { ink: 1, of: [inset(paper, 1.8)] },
    { ink: 2, of: [roundRect(iw, ih, 3, 5)] },
    { ink: 5, of: [oval(-15, 21, 7, 1.7, 0, 24), oval(-10, 22.4, 4.4, 1.8, 0, 24), disc(4.6, 15.4, 2.2, 20), disc(8.6, 18.6, 3, 22), disc(14, 21.6, 3.8, 24)] },
    { ink: 3, of: [wave(-11)] },
    { ink: 4, of: [[[-24, -5], [-20, -15], [18, -15], [25, -3], [13, -5.6]], box(0.6, 3, 6.6, 12)] },
    { ink: 5, of: [box(-14, -5.4, 10, 0), box(-9, 0, -1.4, 6.6), box(0.6, 7, 6.6, 9.4)] },
    { ink: 6, of: [box(-10, 6.6, -0.4, 7.8), box(-22.4, -9.6, 21.6, -8.4)] },
    { ink: 7, of: [box(-7.6, 2.2, -3, 5.2), disc(-10.4, -2.7, 1.2, 14), disc(-5.4, -2.7, 1.2, 14), disc(-0.4, -2.7, 1.2, 14), disc(4.6, -2.7, 1.2, 14), box(-18.6, -5.4, -18, 4), [[-18, 4], [-12, 2.6], [-18, 1]]] },
    { ink: 8, of: [wave(-15.6), wave(B + 4.4)] },
    { ink: 5, of: [[-19, 19.6], [21, -19], [6, -21]].map(([x, y]) => oval(x, y < 0 ? y : -18.4, 3.4, 0.35, 0, 12)) },
  ], lay);
}

/** A mountain range drawn in thin lines of light, as its screen drew: the cartridge of the Vectrex. */
export function lightLines(w: number, h: number, r: number, lay: Laying): Label {
  const [R, L] = [w / 2 - 3, 3 - w / 2];
  const foot = -5;
  const low = 0.6 - h / 2;
  const near: Point[] = [[L, foot], [-23, 2], [-16, -2], [-5, 9.6], [2, 2], [8, 6], [18, -3], [23, 0], [R, foot]];
  const craft: Point[] = [[0, 4.6], [4.4, -4], [1.4, -2], [0, -3.4], [-1.4, -2], [-4.4, -4], [0, 4.6]];
  const ray = (k: number): Point[] => {
    const [x0, x1] = [k * 5, k * 12];
    const t = Math.abs(x1) > R ? (R - Math.abs(x0)) / Math.abs(x1 - x0) : 1;
    return line([x0, foot], [x0 + (x1 - x0) * t, foot + (low - foot) * t], 0.4);
  };
  return label(roundRect(w, h, r, 5), ["#0b1016", "#1f4a63", "#8fe0f2", "#d8f6fb", "#2f8199"], [
    { ink: 1, of: [...[-7.4, -11, -16].map((y) => line([L, y], [R, y], 0.4)), ...[-5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5].map(ray)] },
    { ink: 4, of: near.slice(1, -1).flatMap((p, i): Point[][] => [line(p, [p[0] + (i % 2 ? 4 : -3), foot], 0.45), ...(p[1] > 0 ? [line(p, [p[0] + (i % 2 ? -5 : 5), foot], 0.45)] : [])]) },
    { ink: 2, of: [...path(near, 0.8), line([L, foot], [R, foot], 0.8)] },
    { ink: 3, of: [...path(moved(craft, 18, 9.4), 0.8), ...path(moved([[0, 3], [2.8, 1.2], [2.4, -2], [-1, -3], [-3, 0], [0, 3]], -20, 12), 0.7), ...path(moved([[0, 2], [2, 0], [0.6, -2], [-2, -1], [0, 2]], -10, 13.6), 0.7), disc(-28, 8, 0.6, 10), disc(3, 14, 0.6, 10), disc(27, 5, 0.6, 10), disc(9, 11, 0.6, 10)] },
  ], lay);
}

/** A maze with its dots and a way through it: the cartridge with the loop. */
export function maze(w: number, h: number, r: number, lay: Laying): Label {
  const plan = ["111111111111", "100010000001", "101010111101", "101000100001", "101111101011", "100000001001", "111011101101", "100010100001", "101110111101", "101000000101", "101011110101", "100010000001", "111111111111"];
  const s = Math.min((w - 6) / plan[0].length, (h - 8) / plan.length);
  const at = (i: number, j: number): Point => [(i - (plan[0].length - 1) / 2) * s, ((plan.length - 1) / 2 - j) * s - 1];
  const full = (i: number, j: number) => plan[j]?.[i] === "1";
  const cells = plan.flatMap((row, j) => [...row].map((c, i) => ({ c, i, j })));
  const t = s * 0.2;
  // a wall is drawn from the middle of each full cell to the middle of the next one on its right and below it
  const walls = cells.filter(({ c }) => c === "1").flatMap(({ i, j }): Point[][] => {
    const [x, y] = at(i, j);
    return [...(full(i + 1, j) ? [box(x - t, y - t, x + s + t, y + t)] : []), ...(full(i, j + 1) ? [box(x - t, y - s - t, x + t, y + t)] : [])];
  });
  const dots = cells.filter(({ c, i, j }) => c === "0" && !(i < 4 && j < 3)).map(({ i, j }) => disc(...at(i, j), s * 0.11, 8));
  return label(roundRect(w, h, r, 5), ["#24163a", "#e3743c", "#f3dfa8", "#5fc0a8", "#d0405e"], [
    { ink: 1, of: walls },
    { ink: 2, of: dots },
    { ink: 3, of: [disc(...at(1, 1), s * 0.36, 24)] },
    { ink: 4, of: [moved(Array.from({ length: 10 }, (_, k): Point => [-Math.sin((k * Math.PI) / 5) * (k % 2 ? 0.2 : 0.48), Math.cos((k * Math.PI) / 5) * (k % 2 ? 0.2 : 0.48)]), ...at(10, 11), s)] },
  ], lay);
}

/** A pair of dice on stripes of the seventies: the yellow cartridge of 1976. */
export function dice(w: number, h: number, r: number, lay: Laying): Label {
  const [L, T, B] = [-w / 2, h / 2, -h / 2];
  const cube = (x: number, y: number, s: number, lean: number) => {
    const [c, d] = [Math.cos(lean), Math.sin(lean)];
    const to = (u: number, v: number): Point => [x + s * (u * c - v * d), y + s * (u * d + v * c)];
    return { face: roundRect(2, 2, 0.3, 4).map(([u, v]) => to(u, v)), pip: (u: number, v: number) => disc(...to(u * 0.55, v * 0.55), s * 0.19, 18) };
  };
  const [a, b] = [cube(-13, 11, 15, 0.22), cube(16, -13, 15, -0.3)];
  const stripe = (from: number, wide: number): Point[] => {
    const y = (x: number) => from + x * 0.62;
    const cut = (v: number) => Math.min(T - 0.6, Math.max(B + 0.6, v));
    const xs = Array.from({ length: 21 }, (_, k) => L + 0.6 + ((w - 1.2) * k) / 20);
    return [...xs.map((x): Point => [x, cut(y(x))]), ...[...xs].reverse().map((x): Point => [x, cut(y(x) + wide)])];
  };
  return label(roundRect(w, h, r, 5), ["#23211f", "#d4532a", "#e59a2b", "#efd9a4", "#5c7f63", "#f4eedf", "#23211f", "#b9ae98"], [
    { ink: 1, of: [stripe(-26, 9)] },
    { ink: 2, of: [stripe(-15, 9)] },
    { ink: 3, of: [stripe(-4, 9)] },
    { ink: 4, of: [stripe(7, 9)] },
    { ink: 7, of: [moved(a.face, 1.6, -2), moved(b.face, 1.6, -2)] },
    { ink: 5, of: [a.face, b.face] },
    { ink: 6, of: [a.pip(-1, 1), a.pip(-1, -1), a.pip(0, 0), a.pip(1, 1), a.pip(1, -1), b.pip(-1, 1), b.pip(0, 0), b.pip(1, -1)] },
  ], lay);
}

/** Camels crossing the sand past three pyramids, on a long low strip: the cartridge of the Commodore 64. */
export function caravan(w: number, h: number, r: number, lay: Laying): Label {
  const [R, L, B] = [w / 2, -w / 2, -h / 2];
  const camel: Point[] = [[-3, 0], [-2.4, 0], [-2.1, 1.9], [1, 1.9], [1.1, 0], [1.7, 0], [1.8, 2.4], [2.6, 3], [3.2, 4.6], [4.4, 4.7], [4.4, 5.3], [3.2, 5.5], [2.6, 5.2], [2, 3.9], [1.2, 3.6], [0.4, 4.6], [-0.4, 3.7], [-1.2, 4.6], [-2.2, 3.4], [-2.8, 2.6]];
  const peak = (x: number, high: number): [Point[], Point[]] => [[[x - high * 0.9, B + 3.6], [x + high * 0.9, B + 3.6], [x, B + 3.6 + high]], [[x + high * 0.2, B + 3.6], [x + high * 0.9, B + 3.6], [x, B + 3.6 + high]]];
  const peaks = [peak(-16, 6.4), peak(-7, 4.4), peak(14.6, 5.4)];
  return label(roundRect(w, h, r, 5), ["#ef9f4d", "#d9683a", "#f8df9b", "#b5723a", "#7d4526", "#e3bb72", "#3a2119"], [
    { ink: 1, of: [under(w, h, r, [[R, B + 6.6], [L, B + 6.6]])] },
    { ink: 2, of: [disc(22, 1.4, 3, 30)] },
    { ink: 3, of: peaks.map(([whole]) => whole) },
    { ink: 4, of: peaks.map(([, shade]) => shade) },
    { ink: 5, of: [under(w, h, r, [[R, B + 3], [16, B + 4], [2, B + 3.2], [-14, B + 4.2], [L, B + 3.2]])] },
    { ink: 6, of: [-1, 6.6, 0].slice(0, 2).map((x) => moved(camel, x, B + 1.7, 1.1)).concat([moved(camel, -9, B + 1.4, 1.1)]) },
  ], lay);
}

/** A hang-glider over green hills: the small card of 2011. Its paper has an arched top. */
export function glider(paper: readonly Point[], lay: Laying): Label {
  const top = Math.max(...paper.map(([, y]) => y));
  const [w, B] = [2 * Math.max(...paper.map(([x]) => x)), Math.min(...paper.map(([, y]) => y))];
  const [R, L] = [w / 2 - 0.1, 0.1 - w / 2];
  const hill = (points: readonly Point[]): Point[] => [[L, B + 0.1], [R, B + 0.1], ...points];
  return label(paper, ["#a9d6df", "#7fb3a0", "#3f8a5b", "#24603f", "#f0eee0", "#e0502f", "#f0b532", "#2b2f3a"], [
    { ink: 4, of: [oval(-4, top - 5, 2.6, 0.6, 0, 16), oval(-2.6, top - 4.5, 1.6, 0.6, 0, 16), oval(5, top - 9, 2, 0.5, 0, 16)] },
    { ink: 1, of: [hill([[R, B + 7], [4, B + 9.6], [-2, B + 7], [L, B + 9]])] },
    { ink: 2, of: [hill([[R, B + 5.6], [5, B + 5], [-1, B + 6.6], [L, B + 5]])] },
    { ink: 3, of: [hill([[R, B + 2], [2, B + 3.6], [-4, B + 2.2], [L, B + 3]])] },
    { ink: 5, of: [[[-6, 1], [0.4, 6.4], [0.8, 2.6]]] },
    { ink: 6, of: [[[0.4, 6.4], [6.6, 2.4], [0.8, 2.6]]] },
    { ink: 7, of: [line([0.6, 5], [0.2, 0.4], 0.16), line([0.7, 3], [-1.4, 0.6], 0.14), line([0.7, 3], [1.8, 0.5], 0.14), line([-1.4, 0.6], [1.8, 0.5], 0.2), oval(-1.2, 1.2, 1.9, 0.42, 10, 14), disc(0.9, 1.7, 0.45, 12)] },
  ], lay);
}
