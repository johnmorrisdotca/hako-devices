// The pictures on the labels of cartridges, discs and cards: our own, a different one for each, in the manner of their years and after nothing in particular. No real label, title, mark or character is on them.
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import type { Material } from "../kit.ts";
import { circle, inset, type Point, place, roundRect, sheet, type Solid, solid } from "../solid.ts";
import type { Label } from "../sticker.ts";

/** Lays a flat label, its middle at 0, into the recess it belongs in. */
export type Laying = (pieces: readonly Solid[]) => Solid[];
export type Ink = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8;
interface Shape {
  /** One path of the picture: outlines of one colour. */
  of: readonly (readonly Point[])[];
  ink: Ink;
  /** The same in fewer pieces, for the mesh. */
  runs?: readonly (readonly Point[])[];
}

/** A label from its paper and its shapes, the later over the earlier. */
export function label(paper: readonly Point[], colours: readonly string[], shapes: readonly Shape[], lay: Laying): Label {
  const base = (colour?: string, mat: Material = "ink-paper") => sheet(mat, paper, place(), { lift: 0, weight: 0.6, colour, tint: true });
  return {
    art: lay([
      base(colours[0], "ink-paper"),
      ...shapes.map(({ of, ink, runs }, i): Solid => {
        const lift = 0.045 * (i + 1);
        const flat = (outlines: Shape["of"]) => mergeGeometries(outlines.map((points) => sheet("ink-paper", points, place(), { lift }).mesh));
        return solid(`ink-${ink}`, flat(runs ?? of), place(), { weight: 0, colour: colours[ink], tint: true, line: runs && flat(of) });
      }),
    ]),
    plain: lay([base()]),
  };
}

export const disc = (x: number, y: number, r: number, seg = 28): Point[] => circle(r, seg, x, y);
/** An oval, turned by `lean` degrees. */
export const oval = (x: number, y: number, a: number, b: number, lean = 0, seg = 28): Point[] => {
  const [c, s] = [Math.cos((lean * Math.PI) / 180), Math.sin((lean * Math.PI) / 180)];
  return circle(1, seg).map(([u, v]) => [x + a * u * c - b * v * s, y + a * u * s + b * v * c]);
};
/** The foot of a label up to a line across it, from its right edge to its left, with the label's own round corners. */
export const under = (w: number, h: number, r: number, top: readonly Point[]): Point[] => [...roundRect(w, h, r, 5).slice(12), ...top];
/** What of an outline is inside the label: each point drawn in to its edge. */
export const within = (points: readonly Point[], w: number, h: number): Point[] => points.map(([x, y]) => [Math.min(w / 2, Math.max(-w / 2, x)), Math.min(h / 2, Math.max(-h / 2, y))]);

/** A crane over a sea at sundown: the Super Famicom's cartridge. */
export function craneOverSea(w: number, h: number, r: number, lay: Laying): Label {
  const [R, L, T] = [w / 2, -w / 2, h / 2];
  const wave = (y: number, high: number, long: number, from: number): Point[] => {
    const count = Math.ceil((w / long) * 6);
    const crest = Array.from({ length: count + 1 }, (_, i): Point => {
      const x = R - (w * i) / count;
      return [x, y + high * Math.abs(Math.sin((Math.PI * (x + from)) / long))];
    });
    return under(w, h, r, crest);
  };
  const paper = roundRect(w, h, r, 5);
  // the sky goes from plum to orange in even bands
  const band = (y: number) => under(w, h, r, [[R, y], [L, y]]);
  const crane: Point[] = [[0, 0], [5, 2.2], [9.5, 6.8], [15, 9.2], [11.6, 3.2], [7.6, -0.6], [12, -1], [19.4, 0.9], [23.2, 0.4], [19.6, -0.7], [12, -3.2], [6, -4.2], [-1, -3.4], [-9, -5.2], [-9.4, -4.4], [-3.6, -1.6], [-5.6, 4.6], [-12.6, 10.4], [-4, 8.6]];
  return label(paper, ["#3a1d52", "#6e2a5a", "#b5443f", "#dd7a2c", "#f0b545", "#e9e4d6", "#1f4a6e", "#12304f", "#c22a26"], [
    { ink: 1, of: [band(8.5)] },
    { ink: 2, of: [band(1.5)] },
    { ink: 3, of: [band(-5)] },
    { ink: 4, of: [disc(-27, 0.5, 10.5, 36)] },
    { ink: 6, of: [wave(-10, 1.6, 9, 0)] },
    { ink: 7, of: [wave(-14, 1.7, 11, 4)] },
    { ink: 5, of: [crane.map(([x, y]): Point => [18 + x * 1.18, 2.5 + y * 1.18])] },
    // the black of the wing's end and the tail, the red crown
    { ink: 7, of: [[[35.7, 13.4], [31.7, 6.3], [28.6, 7.6], [29.2, 10.5]], [[7.4, -3.6], [6.9, -2.7], [11.5, -0.4], [13, -2.4]], [[3.1, 14.8], [11.4, 7.9], [13.3, 12.6]]] },
    { ink: 8, of: [oval(41.2, 3.9, 1.2, 0.6, 20, 12)] },
    { ink: 5, of: [-46, -36, -12, 4, 26, 44].map((x, i) => oval(x, -11.4 - (i % 2) * 4.4, 3.2, 0.35, 0, 10)) },
    { ink: 5, of: [[-44, 13], [-36, 15.4], [-15, 14.6], [-7, 11.4], [47, 14.4]].map(([x, y]) => disc(x, Math.min(y, T - 2), 0.4, 8)) },
  ], lay);
}

/** A frog on a leaf under the moon, in the four greens of the hand-held's screen: the Game Boy's cartridge. */
export function frogOnALeaf(w: number, h: number, r: number, lay: Laying): Label {
  const [R, L] = [w / 2, -w / 2];
  const foot = (y: number) => under(w, h, r, [[R, y], [L, y]]);
  const hills = under(w, h, r, [[R, 1], [15, 4.4], [9, 2], [2, 5.6], [-7, 1.4], [-13, 3.6], [L, 0.4]]);
  const reed = (x: number, y: number, tall: number, lean: number): Point[] => [[x - 0.5, y], [x + 0.5, y], [x + lean + 0.2, y + tall], [x + lean - 0.2, y + tall]];
  const body: Point[] = [[-7.4, -8.4], [7.4, -8.4], [9, -6], [7.6, -2.6], [5.6, 0.4], [5.4, 2.4], [3.8, 3.8], [1.6, 3.2], [-1.6, 3.2], [-3.8, 3.8], [-5.4, 2.4], [-5.6, 0.4], [-7.6, -2.6], [-9, -6]];
  const eyes: Point[][] = [disc(-3.7, 2.1, 1, 14), disc(3.7, 2.1, 1, 14)];
  const lines: Point[][] = [[[-3.6, -1.6], [-3.4, -2.1], [0, -3], [3.4, -2.1], [3.6, -1.6], [0, -2.5]], [[-5, -8.4], [-4.3, -8.4], [-3.4, -4.6], [-4, -4.6]], [[4.3, -8.4], [5, -8.4], [4, -4.6], [3.4, -4.6]]];
  return label(roundRect(w, h, r, 4), ["#a9b565", "#cdd68f", "#6d8a3c", "#3d5c2c", "#1b2f1c"], [
    { ink: 1, of: [disc(-9.5, 9.6, 6.2, 32)] },
    { ink: 2, of: [hills] },
    { ink: 3, of: [foot(-3.6)] },
    { ink: 2, of: [oval(-15, -6.4, 4, 0.3, 0, 10), oval(16, -5.6, 3, 0.3, 0, 10), oval(14.4, -15.4, 4.4, 0.35, 0, 10), oval(-14, -16, 3, 0.3, 0, 10)] },
    { ink: 4, of: [oval(0, -10.6, 15, 4.2)] },
    { ink: 2, of: [oval(0, -9.9, 14.2, 3.6)] },
    { ink: 4, of: [inset(body, -0.7)] },
    { ink: 1, of: [body] },
    { ink: 4, of: [...eyes, ...lines, reed(16.4, -4, 17, 1.4), reed(18.4, -4, 13, 1), oval(17.7, 11, 0.9, 2.8, -4, 12), oval(19.3, 7.6, 0.8, 2.4, -4, 12)] },
  ], lay);
}

// a train on its bridge, one letter a dot
const TRAIN = [
  "..............................................",
  "...........ww.................................",
  "..........wwww....wwww...............yy.......",
  "...........ww....wwwwww............yyyyyy.....",
  "..................wwww..www........yyyyyy.....",
  ".......................wwwww......yyyyyyyy....",
  "...............rrrrrrr..www.kk....yyyyyyyy....",
  ".kkkkkk.kkkkkk..kkkkk......kkkk....yyyyyy.....",
  ".tttttt.tttttt..kyyyk...yy..kk.....yyyyyy.....",
  ".tyttytgtyttyt..kyyykkkkkkkkkk.......yy.......",
  "gtyttytgtyttytggkkkkkkkkkkkkkky...............",
  "gttttttgttttttggkkkkkkkkkkkkkkyg.......gggg...",
  "gttttttkttttttkkrrrrrrrrrrrrrrrgggg.ggggggggg.",
  "gkkkkkkgkkkkkkgggkwk.kwk.kwk.grrggggggggggggggg".slice(0, 46),
  "ggkggkgggkggkggggkkk.kkkgkkkgkkrrggggggggggggg",
  "nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn",
  "rrrrrrnnrrrrrrrrrnnrrrrrrrrrnnrrrrrrrrrnnrrrrr",
  "bbbbbnnnnbbbbbbbnnnnbbbbbbbnnnnbbbbbbbnnnnbbbb",
  "bbcccbnnbbbbbbbbbnnbbbbbbbccnnbbbbbbbbbnnbbccc",
  "bbbbbbnnbbbbbbcccnnbbbbbbbbbnnbbbbbbcccnnbbbbb",
  "bbbbbbnnccbbbbbbbnnbbbbbbbbbnnbcccbbbbbnnbbbbb",
  "bbbbbbnnbbbbbbbbbnnbbcccbbbbnnbbbbbbbbbnnccbbb",
];

const TRAIN_INKS = ["#7fa9c4", "#e4e2d8", "#e8b52a", "#3f8a4a", "#1c1c22", "#b32a22", "#6a4224", "#2a5c9c", "#1f6f66"];

/** The back of the same cartridge, in the same inks: a ticket for the train, its lines of print plain bars and its window a wheel. */
export function trainTicket(w: number, h: number, r: number, lay: Laying): Label {
  const line = (x: number, y: number, long: number, high = 1): Point[] => roundRect(long, high, 0.4, 1).map(([u, v]): Point => [x + long / 2 + u, y + v]);
  const spokes = Array.from({ length: 4 }, (_, i) => oval(28, 2, 10.6, 0.7, i * 45, 12));
  return label(roundRect(w, h, r, 4), TRAIN_INKS, [
    { ink: 7, of: [roundRect(w - 4, h - 4, 1.4, 4)] },
    { ink: 1, of: [roundRect(w - 6, h - 6, 1, 4)] },
    { ink: 5, of: [line(-42, 15, 34, 2.6)] },
    { ink: 4, of: [line(-42, 8, 48), line(-42, 4, 44), line(-42, 0, 47), line(-42, -4, 30), line(-42, -10, 46), line(-42, -14, 26), disc(28, 2, 13, 40)] },
    { ink: 2, of: [disc(28, 2, 11, 36)] },
    { ink: 4, of: [...spokes, disc(28, 2, 2.6, 20)] },
  ], lay);
}

/** A steam train on a bridge, in dots two millimetres across: the Famicom's cartridge. */
export function trainOnABridge(w: number, h: number, r: number, lay: Laying): Label {
  const inks = "wygkrnbt";
  const [dx, dy] = [w / 46, h / TRAIN.length];
  // the light on the water is the sky's own colour, so it is left open
  const cell = (i: number, j: number, wide: number): Point[] => within(roundRect(dx * wide, dy, 0).map(([x, y]): Point => [x + (i + wide / 2) * dx - w / 2, y + h / 2 - (j + 0.5) * dy]), w - 0.9, h - 0.9);
  // in the mesh a run of dots is one piece; in the drawing the dots share their edges, which leaves one outline round each colour
  const shapes = [...inks].map((letter, k): Shape => ({
    ink: (k + 1) as Ink,
    of: TRAIN.flatMap((row, j) => [...row].flatMap((each, i) => (each === letter ? [cell(i, j, 1)] : []))),
    runs: TRAIN.flatMap((row, j) => [...row.matchAll(new RegExp(`${letter}+`, "g"))].map((run) => cell(run.index, j, run[0].length))),
  }));
  return label(roundRect(w, h, r, 4), TRAIN_INKS, shapes, lay);
}
