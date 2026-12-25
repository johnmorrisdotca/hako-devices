// Pictures of our own for the printed sides of discs, in the manner of label-art.ts. Each is drawn about the middle of its disc and over its hole: discs.ts cuts out the hub and the rim.
import { circle, type Point } from "../solid.ts";
import type { Label } from "../sticker.ts";
import { disc, type Laying, label, oval } from "./label-art.ts";

export const box = (x0: number, y0: number, x1: number, y1: number): Point[] => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];
export const turn = (points: readonly Point[], degrees: number, x = 0, y = 0): Point[] => {
  const [c, s] = [Math.cos((degrees * Math.PI) / 180), Math.sin((degrees * Math.PI) / 180)];
  return points.map(([u, v]) => [x + u * c - v * s, y + u * s + v * c]);
};
const sized = (points: readonly Point[], by: number): Point[] => points.map(([x, y]) => [x * by, y * by]);
export const times = <T>(count: number, make: (i: number) => T): T[] => Array.from({ length: count }, (_, i) => make(i));
/** A line of a width through points, drawn as one box for each of its parts. */
export const line = (points: readonly Point[], wide: number): Point[][] =>
  points.slice(1).map(([x1, y1], i) => {
    const [x0, y0] = points[i];
    const long = Math.hypot(x1 - x0, y1 - y0);
    const [u, v] = [((y0 - y1) / long) * (wide / 2), ((x1 - x0) / long) * (wide / 2)];
    return [[x0 - u, y0 - v], [x1 - u, y1 - v], [x1 + u, y1 + v], [x0 + u, y0 + v]];
  });
const paper = (r: number) => circle(r, 72);
/** What of a disc is under a line across it, given from right to left. */
export const below = (r: number, top: readonly Point[]): Point[] => [[-r, -r], [r, -r], ...top];
const cloud = (x: number, y: number, size: number): Point[][] => [oval(x, y, 7 * size, 1.7 * size, 0, 18), disc(x - 1.6 * size, y + 1.4 * size, 2.6 * size, 18), disc(x + 2 * size, y + 0.9 * size, 2 * size, 18)];

/** A slice of an orange: the compact disc, whose middle is the orange's own. */
export function orangeSlice(r: number, lay: Laying): Label {
  const part = (from: number, to: number, half: number): Point[] => {
    const at = (q: number, a: number): Point => [q * Math.sin((a * Math.PI) / 180), q * Math.cos((a * Math.PI) / 180)];
    return [at(from, -half * 0.5), at(from, half * 0.5), at(to - 5, half), at(to - 1.4, half * 0.86), at(to, half * 0.5), at(to + 0.3, 0), at(to, -half * 0.5), at(to - 1.4, -half * 0.86), at(to - 5, -half)].reverse();
  };
  const parts = times(10, (i) => i * 36 + 8);
  return label(paper(r), ["#e2761b", "#f8e3b4", "#ee8f22", "#f7b047", "#fff3d6", "#c95f12"], [
    { ink: 5, of: times(40, (i) => disc((r - 1.3) * Math.cos(i * 0.157), (r - 1.3) * Math.sin(i * 0.157), i % 3 ? 0.32 : 0.45, 6)) },
    { ink: 1, of: [disc(0, 0, r - 3.2, 60)] },
    { ink: 2, of: parts.map((a) => turn(part(25.5, r - 6.4, 15.6), a)) },
    { ink: 3, of: parts.flatMap((a, i) => [turn(oval(-3.4, 43, 0.9, 5.2, 4, 12), a), turn(oval(3.2, i % 2 ? 37 : 46, 0.8, 4, -8, 12), a), turn(oval(0.4, i % 2 ? 47 : 36, 0.7, 3, 2, 12), a)]) },
    { ink: 4, of: [1, 4, 6, 9].map((i) => turn([[0, 29], [1.3, 31.6], [0.9, 34], [-0.9, 34], [-1.3, 31.6]], parts[i])) },
  ], lay);
}

/** A whale that has come up to breathe: the DVD. */
export function whale(r: number, lay: Laying): Label {
  const swell = (y: number, high: number, long: number, from: number): Point[] => below(r, times(31, (i): Point => [r - (2 * r * i) / 30, y + high * Math.sin(((r - (2 * r * i) / 30 + from) * 2 * Math.PI) / long)]));
  const body: Point[] = [[-47, -20], [-45, -12.4], [-38, -6.6], [-27, -4], [-14, -4.6], [0, -8.6], [14, -14.4], [25, -18], [33, -15.6], [36, -9.6], [38.4, -15.2], [36.6, -20.6], [30, -25.6], [16, -30], [-4, -33.4], [-24, -34], [-39, -30], [-46, -25]];
  const fluke: Point[] = [[35, -12], [30, -4], [22.6, -0.4], [31.6, 1.4], [37, -2], [42.4, 4], [50.6, 5], [45.6, -2], [39, -10.6]];
  const jet = (lean: number, high: number): Point[] => times(9, (i): Point => [-28 + lean * (i / 8) ** 0.8, -4 + high * Math.sin((Math.PI * 0.78 * i) / 8)]);
  return label(paper(r), ["#bfdde4", "#f4f2e6", "#5ba7ba", "#274860", "#e8ebe0", "#2f7f99", "#1b6079", "#f0b64a"], [
    { ink: 7, of: [disc(27, 35, 8.6, 32)] },
    { ink: 1, of: [...cloud(-18, 41, 1.2), ...cloud(35, 24, 1), ...cloud(-44, 22, 0.8)] },
    { ink: 2, of: [swell(-13, 1.5, 24, 0)] },
    { ink: 3, of: [body, fluke] },
    { ink: 4, of: [...line(jet(-13, 21), 1.7), ...line(jet(-4, 25), 1.7), ...line(jet(9, 22), 1.7), ...[[-43.6, 13], [-34, 19], [-16, 13.6]].map(([x, y]) => disc(x, y, 1.1, 10)), [[-46, -24.6], [-39, -20.4], [-24, -20], [-8, -23.4], [-4, -33.2], [-24, -33.8], [-38.6, -29.8]]] },
    { ink: 3, of: [...[-35, -29.6, -24.2, -18.8, -13.4].map((x, i) => box(x, -33 + (i === 0 ? 2 : 0), x + 0.7, -21.6)), disc(-37.6, -17, 1.2, 12)] },
    { ink: 5, of: [swell(-29, 1.7, 30, 7)] },
    { ink: 6, of: [swell(-41, 1.6, 36, 0), oval(-22, -35, 6, 0.5, 0, 14), oval(16, -34, 5, 0.45, 0, 14), oval(36, -28.8, 4, 0.4, 0, 14)] },
    { ink: 1, of: [oval(0, -47, 6, 0.5, 0, 14), oval(-20, -45.6, 4, 0.4, 0, 14), oval(19, -48.6, 4, 0.4, 0, 14)] },
  ], lay);
}

/** A snowy peak over a wood at night: the Blu-ray Disc. */
export function snowyPeak(r: number, lay: Laying): Label {
  const pine = (x: number, y: number, size: number): Point[] => [[x - 0.8 * size, y], [x + 0.8 * size, y], [x + 0.8 * size, y + 2 * size], [x + 5 * size, y + 2 * size], [x + 2 * size, y + 7 * size], [x + 3.8 * size, y + 7 * size], [x + 1.4 * size, y + 11.4 * size], [x + 2.4 * size, y + 11.4 * size], [x, y + 16.4 * size], [x - 2.4 * size, y + 11.4 * size], [x - 1.4 * size, y + 11.4 * size], [x - 3.8 * size, y + 7 * size], [x - 2 * size, y + 7 * size], [x - 5 * size, y + 2 * size], [x - 0.8 * size, y + 2 * size]];
  const stars: Point[] = [[-46, 24], [-39, 38], [-20, 50], [-28, 30], [6, 55], [17, 45], [31, 46], [44, 31], [38, 38], [52, 18], [-53, 10], [-8, 44]];
  return label(paper(r), ["#1d3768", "#294a86", "#f6efcf", "#4a6ea6", "#e9f0f4", "#2f4f86", "#c4d6e6", "#16263f", "#8fb0cf"], [
    { ink: 1, of: [below(r, [[r, 16], [40, 19], [0, 23], [-40, 18], [-r, 14]])] },
    { ink: 2, of: [disc(-36, 27, 7.6, 32), ...stars.map(([x, y], i) => disc(x, y, i % 3 ? 0.5 : 0.8, 8))] },
    { ink: 3, of: [[[r, -28], [r, -6], [49, 5], [42, 1], [33, 9], [20, -8], [6, -28]], [[-r, -28], [-14, -28], [-30, -5], [-41, 4], [-50, -4], [-r, -1]]] },
    { ink: 5, of: [[[-48, -30], [48, -30], [30, -8], [21, 8], [11, 25], [4, 38], [0, 41], [-6, 33], [-17, 18], [-28, 0]]] },
    { ink: 4, of: [[[0, 41], [-6, 33], [-17, 18], [-21, 11.4], [-14, 13.6], [-11, 7], [-5, 13], [0, 3], [5, 14], [10, 8], [15, 17.4], [11, 25], [4, 38]], [[42, 1], [33, 9], [28.6, 3.2], [33, 4], [36, 0], [39, 3]], [[-41, 4], [-34.6, -1.2], [-38, -1.4], [-41, -4.4], [-44.8, -1.6], [-47, -1.6]]] },
    { ink: 8, of: [[[0, 41], [4, 38], [11, 25], [15, 17.4], [10, 8], [7.6, 10], [6, 22]], [[24, -26], [30, -8], [21, 8], [16, -12]]] },
    { ink: 6, of: [below(r, [[r, -22], [40, -20], [18, -25], [-10, -21], [-38, -24], [-r, -19]])] },
    { ink: 7, of: [...[[-47, -25, 1.05], [-37, -28, 1.3], [-25.6, -26, 0.86], [-16, -29, 1.1], [18, -29, 1], [28, -27, 1.34], [39.6, -25, 1.02], [48, -25, 0.8], [7, -28, 0.76]].map(([x, y, s]) => pine(x, y, s))] },
    { ink: 4, of: [below(r, [[r, -36], [30, -32], [4, -37], [-26, -33], [-r, -38]])] },
  ], lay);
}

/** Three kites over the hills: the GD-ROM. */
export function kites(r: number, lay: Laying): Label {
  const kite = (x: number, y: number, size: number, lean: number) => {
    const at = (points: readonly Point[]) => turn(sized(points, size), lean, x, y);
    const tail = times(13, (i): Point => [2.2 * Math.sin(i * 0.95), -11 - i * 1.7]);
    return {
      left: at([[0, 9], [-7, 0], [0, -11]]),
      right: at([[0, 9], [0, -11], [7, 0]]),
      spars: [...line([[0, 9], [0, -11]], 0.5), ...line([[-7, 0], [7, 0]], 0.5), ...line(tail, 0.45)].map(at),
      bows: [3, 7, 11].flatMap((i) => [at([tail[i], [tail[i][0] - 2.4, tail[i][1] + 1.5], [tail[i][0] - 2.4, tail[i][1] - 1.5]]), at([tail[i], [tail[i][0] + 2.4, tail[i][1] - 1.5], [tail[i][0] + 2.4, tail[i][1] + 1.5]])]),
      end: at([[0, 0]])[0],
    };
  };
  const [a, b, c] = [kite(-32, 33, 1.35, 24), kite(29, 38, 1.1, -20), kite(44, 4, 0.9, -34)];
  const hill = (y: number, high: number, from: number): Point[] => below(r, times(25, (i): Point => [r - (2 * r * i) / 24, y + high * Math.sin((r - (2 * r * i) / 24 + from) / 17)]));
  return label(paper(r), ["#8fc6dd", "#f3f4ea", "#d8442f", "#f0b32e", "#2f8f6b", "#33506b", "#7db665", "#4e9a55", "#e9e2c2"], [
    { ink: 1, of: [...cloud(0, 45, 1.1), ...cloud(-46, 8, 0.8), ...cloud(26, 17, 0.7)] },
    { ink: 6, of: [hill(-24, 4.5, 0)] },
    { ink: 7, of: [hill(-36, 4, 30), ...[[-43, -21], [-36, -23.6], [38, -23]].flatMap(([x, y]) => [disc(x, y + 5, 3.4, 16), box(x - 0.5, y - 1, x + 0.5, y + 3)])] },
    { ink: 8, of: [...line([a.end, [-24, 0], [-12, -30], [-6, -44]], 0.45), ...line([b.end, [22, 8], [8, -26], [1, -44]], 0.45), ...line([c.end, [32, -14], [16, -34], [7, -44]], 0.45)] },
    { ink: 2, of: [a.left, c.right, ...b.bows, disc(-6, -45, 1.4, 12)] },
    { ink: 3, of: [a.right, b.left, ...c.bows, disc(1, -45, 1.4, 12)] },
    { ink: 4, of: [b.right, c.left, ...a.bows, disc(7, -45, 1.4, 12)] },
    { ink: 5, of: [...a.spars, ...b.spars, ...c.spars, ...[-6, 1, 7].map((x) => [[x - 1.5, -51.6], [x + 1.5, -51.6], [x + 0.7, -46.4], [x - 0.7, -46.4]] as Point[])] },
  ], lay);
}

/** Oak leaves and acorns: the GameCube's small disc. */
export function oakLeaves(r: number, lay: Laying): Label {
  const half = [[0, 0.7], [2, 0.7], [3.6, 3.4], [5.6, 3.8], [6.4, 2.2], [8, 5], [10.4, 5.6], [11.6, 3.2], [13.4, 5.4], [15.8, 5.2], [16.8, 3], [18.6, 3.8], [20.4, 2.6], [21.6, 0]];
  const leaf: Point[] = [...half.map(([y, x]): Point => [x, y]), ...[...half].reverse().slice(1).map(([y, x]): Point => [-x, y])];
  const veins = [...line([[0, -2.6], [0, 19.4]], 0.5), ...[[5, 2.8], [9.4, 4], [14, 3.6]].flatMap(([y, x]) => [...line([[0, y - 2.4], [x, y]], 0.32), ...line([[0, y - 2.4], [-x, y]], 0.32)])];
  const put = (points: readonly Point[], angle: number, spin: number, q: number, size: number): Point[] => turn(sized(turn(points, spin), size), angle, -q * Math.sin((angle * Math.PI) / 180), q * Math.cos((angle * Math.PI) / 180));
  const leaves: readonly (readonly [number, number, number, number])[] = [[8, -58, 18, 1], [80, -64, 20, 0.92], [152, -60, 18, 1.02], [224, -60, 19, 0.94], [296, -62, 19, 0.98]];
  const acorns: readonly (readonly [number, number])[] = [[-10, 34], [62, 35], [134, 33.6], [206, 35], [278, 34]];
  const nut: Point[] = [...times(9, (i): Point => [3 * Math.cos((-Math.PI * i) / 8), 5.4 * Math.sin((-Math.PI * i) / 8)]).reverse()];
  return label(paper(r), ["#efe2c4", "#c6672b", "#d9942f", "#8d3f24", "#a9702f", "#6a4a2c", "#93803c"], [
    { ink: 1, of: [0, 2].map((i) => put(leaf, ...leaves[i])) },
    { ink: 2, of: [1, 4].map((i) => put(leaf, ...leaves[i])) },
    { ink: 6, of: [put(leaf, ...leaves[3])] },
    { ink: 3, of: leaves.flatMap((each) => veins.map((vein) => put(vein, ...each))) },
    { ink: 4, of: acorns.map(([a, q]) => put(nut, a, 160, q, 0.86)) },
    { ink: 5, of: acorns.flatMap(([a, q]) => [put([...times(9, (i): Point => [3.6 * Math.cos((Math.PI * i) / 8), 2.6 * Math.sin((Math.PI * i) / 8)]), [-3.6, -0.6], [3.6, -0.6]], a, 160, q, 0.86), put(box(-0.35, 2.4, 0.35, 5), a, 160, q, 0.86)]) },
  ], lay);
}

/** A plane folded from paper and three lines to write on: the recordable disc. */
export function paperPlane(r: number, lay: Laying): Label {
  const trail = times(40, (i): Point => {
    const t = i / 39;
    return [-46 + 62 * t + 9 * Math.sin(t * 9.4), 4 + 34 * t + 9 * Math.cos(t * 9.4) - 9];
  });
  const plane = (points: readonly Point[]) => turn(points, 24, 27, 29);
  return label(paper(r), ["#e4e0d2", "#c9c3b0", "#f8f6ee", "#5d7f95", "#33434e", "#b9cdd6", "#d06a4a"], [
    { ink: 1, of: [...[-36, -43, -50].map((y, i) => box(-(40 - i * 5), y, 40 - i * 5, y + 0.55)), box(-r, -28, r, -27.4)] },
    { ink: 6, of: [box(-r, -27.4, r, -25.6)] },
    { ink: 3, of: trail.slice(1).flatMap((to, i) => (i % 3 === 2 ? [] : line([trail[i], to], 0.7))) },
    { ink: 2, of: [plane([[17, 0], [-13, 11], [-7, 1.6]]), plane([[17, 0], [-7, -1], [-10, -8]])] },
    { ink: 5, of: [plane([[17, 0], [-7, 1.6], [-7.6, -5.6], [-4, -1.8]])] },
    { ink: 4, of: [...line([[17, 0], [-13, 11], [-7, 1.6], [17, 0]], 0.6), ...line([[17, 0], [-7.6, -5.6], [-7, 1.6]], 0.6), ...line([[17, 0], [-10, -8], [-7.4, -4]], 0.6)].map((points) => plane(points)) },
  ], lay);
}

/** A tall summer bloom: the small disc, whose hole is the middle of its petals. */
export function bloom(r: number, lay: Laying): Label {
  const petal = (from: number, to: number, half: number): Point[] => [[0, from], [half * 0.7, from + (to - from) * 0.3], [half, from + (to - from) * 0.58], [half * 0.6, from + (to - from) * 0.85], [0, to], [-half * 0.6, from + (to - from) * 0.85], [-half, from + (to - from) * 0.58], [-half * 0.7, from + (to - from) * 0.3]];
  return label(paper(r), ["#3d7d9c", "#d98a1a", "#f3bd32", "#5a3418", "#8a5526", "#3f7f45"], [
    { ink: 5, of: times(6, (i) => turn(petal(20, r + 2, 7.4), i * 60 + 11)) },
    { ink: 1, of: times(18, (i) => turn(petal(20, r - 1.4, 4.2), i * 20 + 10)) },
    { ink: 2, of: times(18, (i) => turn(petal(20, r - 3.6, 3.7), i * 20)) },
    { ink: 3, of: [disc(0, 0, 24.6, 48)] },
    { ink: 4, of: times(3, (ring) => times(24, (i) => { const [q, a] = [21.3 + ring * 1.25, ((i + ring / 3) * Math.PI) / 12]; return disc(q * Math.cos(a), q * Math.sin(a), 0.42, 6); })).flat() },
  ], lay);
}

/** An umbrella in the rain: the Video CD. */
export function umbrella(r: number, lay: Laying): Label {
  const [Y, HIGH, WIDE] = [-4, 45, 46];
  const rib = (x: number): Point[] => times(9, (i): Point => [x * Math.sin((Math.PI / 2) * (i / 8)), Y + HIGH * Math.cos((Math.PI / 2) * (i / 8))]);
  const panel = (x0: number, x1: number): Point[] => {
    const foot = times(7, (i): Point => { const t = i / 6; return [x0 + (x1 - x0) * t, Y + 5.4 * Math.sin(Math.PI * t) * (Math.abs(x1 - x0) / 23)]; });
    return [...rib(x1), ...foot.reverse().slice(1, -1), ...rib(x0).reverse()];
  };
  const drop = (x: number, y: number): Point[] => turn([[-0.35, -3], [0.35, -3], [0.35, 3], [-0.35, 3]], -14, x, y);
  const hook = times(13, (i): Point => [4.6 - 4.6 * Math.cos((Math.PI * i) / 12), -40 - 5.4 * Math.sin((Math.PI * i) / 12)]);
  return label(paper(r), ["#54728c", "#9db6c6", "#c8372d", "#f0e6cf", "#3b2a22", "#41596f", "#8f231f"], [
    { ink: 5, of: [below(r, [[r, -48], [-r, -48]])] },
    { ink: 1, of: [...[[-50, 21], [-42, 38], [-29, 50], [-10, 53], [12, 52], [31, 47], [45, 34], [52, 17], [-51, -12], [-42, -24], [-32, -36], [-20, -18], [-26, -45], [-12, -34], [16, -20], [25, -37], [36, -24], [46, -14], [40, -38], [14, -44], [30, -13], [-34, -14], [54, -4]].map(([x, y]) => drop(x, y)), oval(2, -51, 14, 0.8, 0, 20)] },
    { ink: 4, of: [box(-0.9, -40, 0.9, Y + HIGH + 4.4), ...line(hook, 1.8)] },
    { ink: 2, of: [panel(-WIDE, WIDE * -0.5), panel(0, WIDE * 0.5)] },
    { ink: 3, of: [panel(WIDE * -0.5, 0), panel(WIDE * 0.5, WIDE)] },
    { ink: 6, of: [WIDE * -0.5, WIDE * 0.5].flatMap((x) => line(rib(x), 0.5)) },
  ], lay);
}

/** A tortoise from above, its shell about the middle: the HD DVD. */
export function tortoise(r: number, lay: Laying): Label {
  const hexagon = (x: number, y: number, size: number, spin = 0): Point[] => times(6, (i): Point => [x + size * Math.cos((i * Math.PI) / 3 + spin), y + size * Math.sin((i * Math.PI) / 3 + spin)]);
  const plates = times(6, (i): Point => [28.6 * Math.cos((i * Math.PI) / 3 + Math.PI / 6), 28.6 * Math.sin((i * Math.PI) / 3 + Math.PI / 6)]);
  const blade = (x: number, y: number): Point[][] => [[[x - 1.8, y], [x - 0.8, y], [x - 2.6, y + 4.4]], [[x - 0.5, y], [x + 0.5, y], [x, y + 5.4]], [[x + 0.8, y], [x + 1.8, y], [x + 2.8, y + 4.2]]];
  return label(paper(r), ["#a9bf6b", "#7f9c48", "#c79a4e", "#5a4424", "#93692f", "#b98a40", "#2a2116", "#f2e3a4"], [
    { ink: 1, of: [[-48, 24], [-40, -40], [44, -36], [50, 12], [-54, -8], [34, 42], [-28, 46], [8, -56], [-18, -54]].flatMap(([x, y]) => blade(x, y)) },
    { ink: 7, of: [[-44, 32], [47, -24], [-52, 6]].flatMap(([x, y]) => times(5, (i) => disc(x + 1.7 * Math.cos(i * 1.257), y + 1.7 * Math.sin(i * 1.257), 1, 10))) },
    { ink: 2, of: [oval(0, 47, 7.4, 9.6, 0, 26), oval(-29, 29, 10, 6.4, 135, 22), oval(29, 29, 10, 6.4, 45, 22), oval(-29, -29, 9.6, 6, -135, 22), oval(29, -29, 9.6, 6, -45, 22), [[-2.4, -38], [2.4, -38], [0.5, -50]]] },
    { ink: 3, of: [disc(0, 0, 40, 48)] },
    { ink: 4, of: [...times(12, (i) => { const [a, b] = [i * 30 + 1.6, i * 30 + 28.4].map((v) => (v * Math.PI) / 180); return [[34.8 * Math.cos(a), 34.8 * Math.sin(a)], [38.6 * Math.cos(a), 38.6 * Math.sin(a)], [38.6 * Math.cos(b), 38.6 * Math.sin(b)], [34.8 * Math.cos(b), 34.8 * Math.sin(b)]] as Point[]; })] },
    { ink: 5, of: [disc(0, 0, 33.4, 48)] },
    { ink: 3, of: [...plates.flatMap(([x, y]) => line([[x * 0.53, y * 0.53], [x * 1.18, y * 1.18]], 1.4)), ...line([...hexagon(0, 0, 15.8, Math.PI / 6), [15.8 * Math.cos(Math.PI / 6), 7.9]], 1.4)] },
    { ink: 4, of: times(6, (i) => { const a = (i * Math.PI) / 3; return hexagon(24.4 * Math.cos(a), 24.4 * Math.sin(a), 4.4, a); }) },
    { ink: 6, of: [disc(-3.7, 51, 1.1, 10), disc(3.7, 51, 1.1, 10)] },
  ], lay);
}

/** Bees on a honeycomb: the Wii U's disc. */
export function honeycomb(r: number, lay: Laying): Label {
  const SIZE = 8.4;
  const cells = times(9, (row) => times(9, (i): Point => [(i - 4 + (row % 2) / 2) * SIZE * 1.732, (row - 4) * SIZE * 1.5])).flat().filter(([x, y]) => Math.hypot(x, y) < r + 4);
  const hexagon = ([x, y]: Point, size: number): Point[] => times(6, (i): Point => [x + size * Math.sin((i * Math.PI) / 3), y - size * Math.cos((i * Math.PI) / 3)]);
  const bee = (x: number, y: number, lean: number, size: number) => {
    const at = (points: readonly Point[]) => turn(sized(points, size), lean, x, y);
    return { body: [at(oval(0, 0, 8.6, 5.2, 0, 26))], dark: [at(disc(9, 0.3, 3.2, 18)), at(box(-2, -5.05, 0.6, 5.05)), at(box(-6.4, -3.4, -4.2, 3.4)), at([[-8, 0.9], [-8, -0.9], [-11, 0]]), ...line([[10.6, 2.8], [13.4, 6]], 0.6).map(at), ...line([[11.4, 1.6], [15, 3.6]], 0.6).map(at)], wings: [at(oval(-0.6, 8.4, 3.2, 6.4, 18, 22)), at(oval(5, 8, 2.5, 5.2, -16, 22))] };
  };
  const bees = [bee(-27, 25, 18, 1.15), bee(31, -21, -24, 1.05), bee(24, 38, 160, 0.8)];
  return label(paper(r), ["#b8721a", "#eba52c", "#f6c552", "#cf8620", "#dd6f1e", "#33241a", "#e6eef0"], [
    { ink: 1, of: cells.map((cell) => hexagon(cell, SIZE - 0.8)) },
    { ink: 2, of: cells.filter((_, i) => i % 3 === 0).map((cell) => hexagon(cell, SIZE - 2)) },
    { ink: 3, of: cells.filter((_, i) => i % 7 === 2).map((cell) => hexagon(cell, SIZE - 1.8)) },
    { ink: 6, of: bees.flatMap((each) => each.wings) },
    { ink: 4, of: bees.flatMap((each) => each.body) },
    { ink: 5, of: bees.flatMap((each) => each.dark) },
  ], lay);
}

/** A sailing boat on the paper label in the middle of the LaserDisc. */
export function sailingBoat(r: number, lay: Laying): Label {
  const swell = (y: number, from: number): Point[] => below(r, times(41, (i): Point => { const x = r - (2 * r * i) / 40; return [x, y + 0.9 * Math.abs(Math.sin((x + from) / 2.7))]; }));
  return label(paper(r), ["#e9dfc6", "#f0c566", "#d8593a", "#fbf7ea", "#7a3f28", "#4c8fa3", "#2c6880", "#c9b993"], [
    { ink: 7, of: times(9, (i) => box(-r, 34 - i * 4.4, r, 34.4 - i * 4.4)) },
    { ink: 1, of: [disc(-22, 25, 5.4, 28)] },
    { ink: 5, of: [swell(-24, 0)] },
    { ink: 4, of: [[[-10, -25], [9, -25], [13, -20.6], [-12, -20.6]], box(-0.4, -21, 0.4, 2)] },
    { ink: 3, of: [[[-1.2, -19.6], [-1.2, 0], [-12, -19.6]]] },
    { ink: 2, of: [[[1.2, -19.6], [11, -19.6], [1.2, -2]], [[0.4, 2], [0.4, -0.4], [5, 0.9]]] },
    { ink: 6, of: [swell(-30, 1.4)] },
    { ink: 3, of: [oval(-10, -34.6, 5, 0.4, 0, 12), oval(9, -37, 5, 0.4, 0, 12), ...line([[24, 22], [27, 24.4], [30, 22.4]], 0.6), ...line([[30, 22.4], [33, 24.6], [36, 22]], 0.6)] },
  ], lay);
}
