// Bare circuit boards that are machines of their own, standing on their lower edge with the chips to the viewer: memory sticks. The key notch, the contacts, the chips and the label of each are its data.
import * as THREE from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import type { Material } from "../kit.ts";
import type { Lay } from "../placing.ts";
import { circle, type Gadget, type Piece, type Point, place, roundRect, sheet, solid } from "../solid.ts";
import { layer, plate } from "./flat-shell.ts";
import { disc, type Laying, label } from "./label-art.ts";
import { box } from "./label-art-discs.ts";
import { seam } from "./parts.ts";

/** A rectangle from its two corners. */
export type Area = readonly [number, number, number, number];

/** One flat piece of many small rectangles on the face at z, for what is too fine for a drawing. */
export const specks = (mat: Material, areas: readonly Area[], at: ReturnType<typeof place>, height = 0): Piece =>
  solid(mat, mergeGeometries(areas.map(([x0, y0, x1, y1]) => height > 0 ? layer(box(x0, y0, x1, y1), 0, height) : sheet(mat, box(x0, y0, x1, y1), place(), { lift: 0.03 }).mesh.toNonIndexed())), at, { only: "mesh", weight: 0, tint: true });

/** A label of our own for a board: a field of colour with two rings, a bar code and rules that stand for writing. */
export function boardLabel(w: number, h: number, lay: Laying, colour: string, deep: string) {
  const [L, B] = [-w / 2, -h / 2];
  const bars = Array.from({ length: Math.floor((w * 0.5) / 1.5) }, (_, k) => box(L + w * 0.3 + k * 1.5, B + h * 0.12, L + w * 0.3 + k * 1.5 + [0.9, 0.4, 0.6][(k * 5) % 3], B + h * 0.46));
  return label(roundRect(w, h, 0.8, 3), ["#f2f0ea", colour, deep, "#202024", "#8a8a86"], [
    { ink: 1, of: [box(L, B, L + w * 0.22, -B)] },
    { ink: 2, of: [disc(L + w * 0.11, 0, Math.min(h * 0.34, w * 0.09), 24)] },
    { ink: 1, of: [disc(L + w * 0.11, 0, Math.min(h * 0.17, w * 0.045), 20)] },
    { ink: 3, of: bars },
    { ink: 3, of: [box(L + w * 0.3, B + h * 0.7, L + w * 0.62, B + h * 0.82)] },
    { ink: 4, of: [box(L + w * 0.66, B + h * 0.7, L + w * 0.93, B + h * 0.77), box(L + w * 0.84, B + h * 0.16, L + w * 0.93, B + h * 0.4)] },
  ], lay);
}

export interface Stick {
  long: number;
  high: number;
  /** How much higher the contact edge is at its ends than in its middle. */
  rise: number;
  /** The key: where its middle is from the left, how wide and how deep. */
  notch: readonly [number, number, number];
  /** The notches of each short edge, for the latches: their feet and their heads, and how far they go in. */
  latches: readonly (readonly [number, number])[];
  latchDeep: number;
  holes: readonly (readonly [number, number, number])[];
  /** The two runs of contacts on each face, each from its first middle: how many, at this pitch. */
  contacts: readonly [readonly [number, number], readonly [number, number]];
  pitch: number;
  finger: readonly [number, number];
  chips: readonly Area[];
  parts: readonly Area[];
  traces: readonly (readonly Point[])[];
  /** A second key, the board's own colour, how high its chips stand, notches at the left edge alone and what covers it. */
  also?: readonly [number, number, number];
  mat?: Material;
  chip?: number;
  left?: readonly (readonly [number, number])[];
  over?: readonly Piece[];
  /** Where the label lies, on the chips or on what covers them. */
  label: Area;
  colours: readonly [string, string];
}

export const BOARD = 1.2;

/** A memory stick from its data. */
export function stick({ long, high, rise, notch, also, mat = "button-green", chip: CHIP = 1.1, left = [], over = [], latches, latchDeep, holes, contacts, pitch, finger, chips, parts, traces, label: [lx0, ly0, lx1, ly1], colours }: Stick): Gadget {
  const h = BOARD / 2;
  const base = place(-long / 2, 0, 0);
  const front = place(-long / 2, 0, h);
  const foot = (x: number) => rise * ((2 * x) / long - 1) ** 2;
  const along = (from: number, to: number): Point[] => Array.from({ length: 13 }, (_, k): Point => [from + ((to - from) * k) / 12, foot(from + ((to - from) * k) / 12)]);
  const keys = [notch, ...(also ? [also] : [])].filter(([, wide]) => wide > 0).sort((a, b) => a[0] - b[0]);
  // the contact edge with each key cut into it
  const foots: Point[] = keys.flatMap(([at, wide, deep], i): Point[] => [
    ...along(i === 0 ? 0 : keys[i - 1][0] + keys[i - 1][1] / 2, at - wide / 2),
    ...Array.from({ length: 7 }, (_, k): Point => [at - (wide / 2) * Math.cos((Math.PI * k) / 6), deep - wide / 2 + (wide / 2) * Math.sin((Math.PI * k) / 6)]),
  ]);
  const [last, width] = keys[keys.length - 1] ?? [0, 0];
  const latch = ([y0, y1]: readonly [number, number], x: number, inward: number): Point[] => [[x, y0], [x + inward * latchDeep, y0 + 0.5], [x + inward * latchDeep, y1 - 0.5], [x, y1]];
  const up = [...latches].sort((a, b) => a[0] - b[0]);
  const west = [...latches, ...left].sort((a, b) => a[0] - b[0]);
  const outline: Point[] = [
    ...foots, ...along(last + width / 2, long),
    ...up.flatMap((each) => latch(each, long, -1)),
    [long, high - 1], [long - 1, high], [1, high], [0, high - 1],
    ...[...west].reverse().flatMap((each) => latch(each, 0, 1).reverse()),
  ];
  const fingers = contacts.flatMap(([first, count]) => Array.from({ length: count }, (_, k) => first + k * pitch));
  const gold = (turned: number, z: number): Piece =>
    solid("contact-gold", mergeGeometries(fingers.map((x) => sheet("contact-gold", box((turned ? long - x : x) - finger[0] / 2, foot(x) + 0.3, (turned ? long - x : x) + finger[0] / 2, foot(x) + 0.3 + finger[1]), place(), { lift: 0.02 }).mesh.toNonIndexed())), place(turned ? long / 2 : -long / 2, 0, z, 0, turned, 0), { only: "mesh", weight: 0, tint: true });
  const [lw, lh] = [lx1 - lx0, ly1 - ly0];
  // the label is a film: taken off, the stick is as thick as before
  const lay: Laying = (pieces) => pieces.map((piece) => ({ ...piece, at: place(lx0 + lw / 2 - long / 2, ly0 + lh / 2, h + CHIP + 0.06).multiply(new THREE.Matrix4().makeScale(1, 1, 0.3)).multiply(piece.at) }));
  return {
    pieces: [
      solid(mat, layer(outline, -h, h, holes.map(([x, y, r]) => circle(r, 14, x, y))), base, { weight: 1.4 }),
      ...traces.map((points) => seam(points, 0.3, front, { mat: "rainbow-green", weight: 0, only: "mesh", tint: true })),
      ...holes.map(([x, y, r]) => sheet("contact-gold", circle(r + 0.45, 14, x, y), front, { holes: [circle(r, 14, x, y)], lift: 0.02, weight: 0.4 })),
      gold(0, h),
      gold(180, -h),
      // in a drawing each contact is one line
      ...fingers.filter((_, k) => k % 4 === 0).map((x) => seam([[x, foot(x) + 0.3], [x, foot(x) + 0.3 + finger[1]]], finger[0], front, { mat: "contact-gold", weight: 0.3, only: "drawing", tint: true })),
      ...chips.map(([x0, y0, x1, y1]) => solid("chip", layer(plate(x0, y0, x1, y1, 0.3, 2), 0, CHIP, [], [0, 0.15]), front, { weight: 0.9, line: layer(box(x0, y0, x1, y1), 0, CHIP) })),
      // the dot by the first leg of each chip, and grey rules where its writing is
      ...(chips.length === 0 ? [] : [specks("plug-grey", chips.flatMap(([x0, y0, x1, y1]): Area[] => [[x1 - 1.3, y0 + 0.6, x1 - 0.6, y0 + 1.3], [x0 + 1.2, y0 + (y1 - y0) * 0.3, x0 + 1.7, y1 - 1.4], [x0 + 2.4, y0 + (y1 - y0) * 0.45, x0 + 2.9, y1 - 1.4]]), place(-long / 2, 0, h + CHIP))]),
      ...(parts.length === 0 ? [] : [specks("smd", parts, front, 0.45),
      specks("silk", parts.flatMap(([x0, y0, x1, y1]): Area[] => [[x0 - 0.15, y0, x0 + 0.15, y1], [x1 - 0.15, y0, x1 + 0.15, y1]]), place(-long / 2, 0, h + 0.46))]),
      ...over,
    ],
    sticker: boardLabel(lw, lh, lay, ...colours),
    prints: [{ id: "sticker", at: [lx0 + lw / 2 - long / 2, ly0 + lh / 2, h + CHIP + 0.15], turn: [0, 0, 0], w: lw * 0.6, h: lh * 0.6 }],
  };
}

const row = <T>(count: number, make: (k: number) => T): T[] => Array.from({ length: count }, (_, k) => make(k));

/** The desktop memory of 2014: 288 contacts, the key just left of the middle and a gently curved edge. Traced from a straight photograph. */
export const ddr4Dimm = (): Gadget => {
  const chips: Area[] = [12.9, 23, 33, 43, 86.2, 96.2, 106.2, 116.3].map((x): Area => [x, 8.8, x + 7.6, 20]);
  return stick({
    long: 133.35, high: 31.25, rise: 0.55, notch: [60.96, 1.6, 3.9], latches: [[8.1, 10.8], [14.8, 17.8]], latchDeep: 2,
    holes: [[1.9, 2.6, 0.75], [131.45, 2.6, 0.75]], contacts: [[3.55, 66], [63.4, 78]], pitch: 0.85, finger: [0.6, 2.6], chips,
    parts: [
      ...row(4, (k): Area => [5.2, 12 + k * 2.3, 6.6, 12.9 + k * 2.3]), ...row(4, (k): Area => [7.4, 11.2 + k * 2.7, 8.9, 12.9 + k * 2.7]),
      ...row(12, (k): Area => [8.9 + k * 3.14, 4.9, 9.9 + k * 3.14, 6.3]), ...row(12, (k): Area => [92 + k * 3.14, 4.9, 93 + k * 3.14, 6.3]),
      ...chips.flatMap(([x0]): Area[] => row(3, (k): Area => [x0 - 1.3, 10 + k * 3.6, x0 - 0.5, 11.4 + k * 3.6])),
      [45.8, 4.6, 48, 5.8], [81, 4.6, 83.2, 5.8], [86.4, 4.6, 88.6, 5.8], [63.6, 4.6, 64.8, 5.6],
    ],
    traces: row(8, (k): Point[] => [[64.5 + k * 1.5, 3.2], [64.5 + k * 1.5, 7 + k * 0.5], [73 + k * 0.9, 16 + k * 0.5], [73 + k * 0.9, 23 + (k % 3)]]),
    label: [13.2, 10.6, 50.2, 18.4], colours: ["#1f6b84", "#f0b545"],
  });
};

/** The laptop memory of 2014: half as long, 260 contacts, four chips to a side of the key. Traced from a straight photograph. */
export const ddr4SoDimm = (): Gadget => {
  const chips: Area[] = [5.6, 17.8, 43.2, 55.7].flatMap((x): Area[] => [[x, 18.4, x + 7.5, 29.2], [x, 6.8, x + 7.5, 17.7]]);
  return stick({
    long: 69.6, high: 30, rise: 0.25, notch: [38.4, 1.2, 4.2], latches: [[18, 22.2]], latchDeep: 1.6,
    holes: [[1.8, 6.05, 1], [67.8, 6.05, 1]], contacts: [[1.3, 72], [39.5, 58]], pitch: 0.5, finger: [0.33, 2.5], chips,
    parts: [
      ...[4, 6.4, 8.1, 9.9, 13.3, 16.3, 18, 20.1, 45.7, 49.2, 51.3, 53.3, 56.4, 59.4, 61, 63.4].map((x, k): Area => [x, 4.3, x + (k % 3 ? 1.1 : 1.8), 5.7]),
      [33.4, 8, 34.6, 10.4], [36, 8, 37.2, 10.4], [36, 11, 37.2, 12.6], [31.3, 23, 32.4, 24.8], [39.6, 23.6, 40.4, 25], [3.2, 25, 4.4, 26], [64.6, 25, 65.8, 26],
    ],
    traces: row(5, (k): Point[] => [[30 + k * 1.2, 3.2], [30 + k * 1.2, 9 + k], [33 + k, 14 + k], [33 + k, 22]]),
    label: [7.6, 12.2, 61.8, 21], colours: ["#8e3b5c", "#e8a23a"],
  });
};

/** The small microcontroller board of 2021: rows of half holes along both long edges, four mounting holes, its chip in the middle, a button and a micro-USB socket at one end. Traced from a straight photograph. */
export function pico(): Gadget {
  const [W, H, T] = [51, 21, 1];
  const h = T / 2;
  const base = place(-W / 2, 0, 0);
  const face = place(-W / 2, 0, h);
  const pitch = row(20, (k) => 1.48 + k * 2.54);
  // each half hole is a bite out of its edge, with gold round it
  const bite = (x: number, y: number, inward: 1 | -1, r = 0.45): Point[] => row(3, (k): Point => [x - inward * r * Math.cos((Math.PI * k) / 2), y + inward * r * Math.sin((Math.PI * k) / 2)]);
  const debug = [7.9, 10.4, 13];
  const outline: Point[] = [[0, 0], ...pitch.flatMap((x) => bite(x, 0, 1)), [W, 0], [W, H], ...[...pitch].reverse().flatMap((x) => bite(x, H, -1)), [0, H], ...[...debug].reverse().flatMap((y): Point[] => row(3, (k): Point => [0.45 * Math.sin((Math.PI * k) / 2), y + 0.45 * Math.cos((Math.PI * k) / 2)]))];
  const holes = [[1.95, 4.85], [1.95, 16.15], [49.05, 4.85], [49.05, 16.15]] as const;
  const gold = (points: readonly Point[], weight = 0.4): Piece => sheet("contact-gold", points, face, { lift: 0.02, weight, tint: true });
  const part = (mat: Material, [x0, y0, x1, y1]: Area, high: number, weight = 0.8): Piece => solid(mat, layer(plate(x0, y0, x1, y1, 0.2, 1), 0, high), face, { weight });
  return {
    pieces: [
      solid("button-green", layer(outline, -h, h, holes.map(([x, y]) => circle(1.05, 10, x, y))), base, { weight: 1.3, line: layer(box(0, 0, W, H), -h, h) }),
      ...holes.map(([x, y]) => sheet("contact-gold", circle(1.75, 10, x, y), face, { holes: [circle(1.05, 10, x, y)], lift: 0.02, weight: 0.4 })),
      ...pitch.flatMap((x) => [gold(box(x - 0.75, 0.45, x + 0.75, 2), 0.3), gold(box(x - 0.75, H - 2, x + 0.75, H - 0.45), 0.3)]),
      ...debug.map((y) => gold(box(0.45, y - 0.75, 2, y + 0.75))),
      part("chip", [21.5, 7, 28.5, 14], 0.9),
      sheet("plug-grey", circle(0.35, 10, 27.6, 13.1), place(-W / 2, 0, h + 0.9), { lift: 0.02, weight: 0 }),
      part("steel", [15, 11.2, 17.8, 14.3], 0.7),
      part("chip", [30.2, 13.3, 34.6, 15.3], 0.9),
      part("pale-glass", [37, 12.2, 41.4, 15.7], 1.2),
      solid("plastic-white", layer(circle(1.35, 20, 39.2, 13.95), 1.2, 1.9, [], [0, 0.2]), face, { weight: 0.7 }),
      part("plastic-white", [45.6, 15.3, 46.6, 17.4], 0.6),
      part("chip", [38.5, 6.3, 41.4, 9.1], 0.8),
      part("plate-ink", [38.6, 2.9, 41.4, 5.6], 1.5),
      part("chip", [42.4, 3.8, 46.4, 5.1], 0.9),
      part("smd", [36.9, 6.4, 38, 9], 0.8, 0.4),
      part("smd", [42, 6.4, 43.1, 9], 0.8, 0.4),
      specks("smd", [...row(6, (k): Area => [30.6, 3.4 + k * 1.3, 31.8, 4.1 + k * 1.3]), ...row(3, (k): Area => [19.4, 10.6 + k * 1.4, 20.6, 11.2 + k * 1.4]), ...row(4, (k): Area => [23 + k * 1.5, 4.6, 23.8 + k * 1.5, 5.8]), ...row(3, (k): Area => [29.6 + k * 1.4, 16.4, 30.4 + k * 1.4, 17.4]), [34.6, 3, 36.6, 4]], face, 0.45),
      // the micro-USB socket, standing over the edge
      solid("steel", layer(plate(45.8, 6.6, 52.4, 14.4, 0.4, 2), 0, 2.6, [], [0, 0.4]), face, { weight: 1.1 }),
      sheet("hole", plate(-2.6, 0.4, 2.6, 1.9, 0.5, 3), place(-W / 2 + 52.42, 10.5, h, 0, 90, 0).multiply(place(0, 0, 0, 0, 0, 90)).multiply(place(0, -1.15, 0)), { lift: 0.02, weight: 0.6 }),
      // the backs of the rows of pads
      ...pitch.flatMap((x) => [1.25, H - 1.25].map((y) => sheet("contact-gold", plate(-x + W / 2 - 0.8, y - 0.75, -x + W / 2 + 0.8, y + 0.75, 0.6, 3), place(0, 0, -h, 0, 180, 0), { lift: 0.02, only: "mesh", weight: 0, tint: true }))),
    ],
  };
}

export const BOARDS: Readonly<Record<string, (lay?: Lay) => Gadget>> = {
  "dimm-ddr4": ddr4Dimm,
  "so-dimm-ddr4": ddr4SoDimm,
  "rpi-pico": pico,
};
