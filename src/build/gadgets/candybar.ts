// The telephones with keys that are one bar: one body, a window and its keys, read from a row for each model (candybar-*.ts). A row is measured in the pixels of one
// straight photograph of the front, and the published height and width turn the pixels into millimetres. Heights of raised parts, the travel of the keys and the rounding of
// the back are estimates. No marks: what was a maker's name is left blank.
import * as THREE from "three";
import { circle, facing, type Gadget, lit, type Piece, type Point, place, pushed, roundRect, sheet, solid, turned } from "../solid.ts";
import type { Material } from "../kit.ts";
import { rbox } from "../kit.ts";
import { middle, mirrored, numbered, oval, type PhoneKey, phoneKeys, PHONE_SIGNS, plateOn, type Says, traced, traceShape } from "./phone-parts.ts";
import { body } from "./pocket-parts.ts";
import { barShell, faceOf, glassOf, type Mould } from "./bar-shell.ts";
import { strokes } from "./calculator-parts.ts";

/** A box of the photograph: left, top, right and foot, and the radius of its corners, in pixels. */
export type Box4 = readonly [x0: number, y0: number, x1: number, y1: number, r?: number];

/** The signs of the keys, each drawn here: the two handsets, the dash and dots of the keys under the screen, arrows, and the rest. */
export type Sign = "send" | "end" | "c" | "dash" | "dot" | "up" | "down" | "left" | "right" | "power" | "menu" | "slash" | "backslash" | "back" | "enter" | "shift" | "space" | "home" | "calendar" | "book" | "letter" | "camera" | "speaker";

export interface Cap {
  /** Its middle, width and height in the photograph, or its outline. */
  at?: readonly [x: number, y: number, w: number, h: number];
  poly?: readonly Point[];
  /** The corners, as a part of the shorter side: 0.5 is a pill or an oval. */
  r?: number;
  turn?: number;
  sign?: Sign;
  word?: string;
  says?: readonly Says[];
  ink?: Material;
  mat?: Material;
  high?: number;
}

export interface Numbers {
  accents?: Readonly<Record<string, readonly [Material, Material]>>;
  legends?: Readonly<Record<string, readonly Says[]>>;
  /** The middles of the three columns, and of the four rows as they stand in the middle column. */
  x: readonly [number, number, number];
  y: readonly [number, number, number, number];
  w: number;
  h: number;
  /** How much lower the two outer columns stand (one figure, or one for each row), and how far they lean, in pixels and degrees. */
  drop?: number | readonly [number, number, number, number];
  lean?: number;
  r?: number;
  /** The letters of an older phone, from 0 to 9, where they are not the present ones. */
  abc?: readonly string[];
  /** Letters beside the digit, under it, over it or none. */
  letters?: "beside" | "under" | "over" | "none";
  /** Letters too fine for a drawing that has two halves to show: in the model only. */
  fine?: boolean;
  /** Outlines for keys that are not ovals, in pixels: four for the left column and four for the middle, the right column being the left one turned over; or one for each key. */
  shapes?: { left: readonly (readonly Point[])[]; middle: readonly (readonly Point[])[] } | { each: readonly (readonly Point[])[] };
  mat?: Material;
  ink?: Material;
  high?: number;
  /** The height of a digit in millimetres. */
  print?: number;
  /** The small signs on the four keys without an alphabet. */
  symbols?: "phone" | "metal";
  stripe?: Material;
  firstMiddle?: readonly Point[];
}

/** A keyboard of letters. Each entry of `rows` is [y, x of its first key, x of its last, keys]; a key is `name`, `name:sign above it`, and `*3` for one three keys wide. */
export interface Board {
  w: number;
  h: number;
  r?: number;
  mat?: Material;
  ink?: Material;
  /** The colour of the second sign, over the letter, and of it where it is a digit. */
  alt?: Material;
  num?: Material;
  /** How much lower the keys at the ends of a row stand than the middle ones, in pixels, and how far they lean, in degrees. */
  bow?: number;
  lean?: number;
  high?: number;
  /** Keys in another colour: the cap, its writing and their names. */
  other?: readonly [mat: Material, ink: Material, names: string];
  /** The height of a letter in millimetres. */
  print?: number;
  rows: readonly (readonly [y: number, x0: number, x1: number, keys: string, bow?: number])[];
  signs?: Readonly<Record<string, Sign>>;
  blankSpace?: boolean;
  footHeight?: number;
}

export interface Candybar {
  mould?: Mould;
  board?: Board;
  /** Width, depth and height of the body, in millimetres. */
  size: readonly [number, number, number];
  /** The photograph: the pixel of the middle line, of the top and foot of the body, and its widest width in pixels. */
  from: readonly [middle: number, top: number, foot: number, wide: number];
  /** The right half of the outline, from the middle of the top to the middle of the foot, in pixels. */
  half: readonly Point[];
  shell: Material;
  /** The back half, when it is not the shell's colour. */
  rear?: Material;
  cap?: Material;
  ink?: Material;
  /** How far the front and the back are rounded, in millimetres. */
  round?: readonly [front: number, back: number];
  /** A shallow face with a flush window and smaller outlines for the drawing. */
  compact?: boolean;
  /** Depth reserved for the lens and its cover. */
  rearRise?: number;
  /** A second bezel, a key surround or a strip of trim, in the same coordinates as the window. */
  trim?: readonly (readonly [mat: Material, box: Box4, high: number])[];
  /** Raised covers on the face: a material and an outline in pixels (a right half when it starts and ends on the middle line), and how high it stands. */
  plates?: readonly (readonly [mat: Material, points: readonly Point[], high?: number])[];
  window?: readonly [mat: Material, box: Box4];
  /** The screen: a grey display of its own colour, or a lit colour screen. Left out on a half with none. */
  lcd?: Box4;
  screen?: Material | "lit";
  /** Openings over the ear. */
  holes?: readonly Box4[];
  /** Flat marks on the face: a material and a box. */
  marks?: readonly (readonly [mat: Material, box: Box4])[];
  keys: Readonly<Record<string, Cap>>;
  numbers?: Numbers;
  /** The key that moves the choice: a bar, a rocker up and down, or a pad of four with a key in its middle. */
  nav?: {
    kind: "bar" | "rocker" | "pad" | "stick";
    at: readonly [x: number, y: number, w: number, h: number];
    poly?: readonly Point[];
    r?: number;
    mat?: Material;
    mid?: Material;
    ink?: Material;
    click?: boolean;
    media?: boolean;
    /** A mark on the centre key or its size as a fraction of the pad. */
    centre?: Says | number;
    marks?: readonly Says[];
  };
  /** Keys on the sides: the side, the name, and its middle and length down the photograph. */
  sides?: readonly (readonly [side: "left" | "right", name: string, y: number, long: number])[];
  /** A key on the top: its middle across and its width. */
  power?: readonly [x: number, w: number, round?: boolean];
  /** Curves cut more coarsely, where the model or the drawing is near its limit: how many times. */
  coarse?: number;
  /** A half of a folding or sliding phone that has no sockets of its own. */
  blind?: boolean;
  /** The back and edge fittings, measured in millimetres. */
  fittings?: (rear: number) => Piece[];
  shutter?: (rear: number) => Piece[];
  /** The antenna's stub over the top: its middle across, its width and how far it stands over the top. */
  antenna?: readonly [x: number, w: number, over: number, mat?: Material];
  /** The back, in parts of the width from the left as seen from behind and of the height from the top: a camera, a flash, a speaker, the seam of the cover. */
  back?: {
    camera?: readonly [x: number, y: number, r: number];
    flash?: readonly [x: number, y: number, r: number];
    speaker?: readonly [x: number, y: number, holes: number];
    seam?: number;
    plates?: readonly (readonly [mat: Material, x0: number, y0: number, x1: number, y1: number, r: number])[];
  };
}

const arc = (r: number, from: number, to: number, seg = 7): Point[] => Array.from({ length: seg + 1 }, (_, i): Point => {
  const a = ((from + ((to - from) * i) / seg) * Math.PI) / 180;
  return [r * Math.cos(a), r * Math.sin(a)];
});
/** A telephone's receiver lying on its side, its ends turned down. */
const receiver = (s: number): Point[][] => [[[-1.25 * s, -0.35 * s], [-1.2 * s, 0.15 * s], [-0.6 * s, 0.45 * s], [0, 0.52 * s], [0.6 * s, 0.45 * s], [1.2 * s, 0.15 * s], [1.25 * s, -0.35 * s]], [[-1.25 * s, -0.35 * s], [-0.7 * s, -0.2 * s]], [[0.7 * s, -0.2 * s], [1.25 * s, -0.35 * s]]];
export const SIGNS: Readonly<Record<Sign, (s: number) => Point[][]>> = {
  speaker: (s) => [
    [[-s, -0.35 * s], [-s, 0.35 * s], [-0.55 * s, 0.35 * s], [0, 0.85 * s], [0, -0.85 * s], [-0.55 * s, -0.35 * s], [-s, -0.35 * s]],
    arc(0.5 * s, -45, 45, 3), arc(0.95 * s, -45, 45, 4),
  ],
  camera: (s) => [[[-s, -0.6 * s], [-s, 0.55 * s], [-0.45 * s, 0.55 * s], [-0.3 * s, 0.82 * s], [0.3 * s, 0.82 * s], [0.45 * s, 0.55 * s], [s, 0.55 * s], [s, -0.6 * s], [-s, -0.6 * s]], arc(0.36 * s, 0, 360)],
  send: receiver,
  end: receiver,
  c: (s) => [arc(0.85 * s, 45, 315)],
  dash: (s) => [[[-1.1 * s, 0], [1.1 * s, 0]]],
  dot: (s) => [arc(0.3 * s, 0, 360)],
  up: (s) => [[[-0.7 * s, -0.4 * s], [0, 0.45 * s], [0.7 * s, -0.4 * s]]],
  down: (s) => [[[-0.7 * s, 0.4 * s], [0, -0.45 * s], [0.7 * s, 0.4 * s]]],
  left: (s) => [[[0.4 * s, 0.7 * s], [-0.45 * s, 0], [0.4 * s, -0.7 * s]]],
  right: (s) => [[[-0.4 * s, 0.7 * s], [0.45 * s, 0], [-0.4 * s, -0.7 * s]]],
  slash: (s) => [[[-0.5 * s, -0.8 * s], [0.5 * s, 0.8 * s]]],
  backslash: (s) => [[[-0.5 * s, 0.8 * s], [0.5 * s, -0.8 * s]]],
  power: (s) => [arc(0.8 * s, 120, 420, 10), [[0, 1.05 * s], [0, 0.15 * s]]],
  back: (s) => [[[0.9 * s, 0], [-0.9 * s, 0]], [[-0.25 * s, 0.6 * s], [-0.9 * s, 0], [-0.25 * s, -0.6 * s]]],
  enter: (s) => [[[0.8 * s, 0.7 * s], [0.8 * s, -0.15 * s], [-0.8 * s, -0.15 * s]], [[-0.3 * s, 0.35 * s], [-0.8 * s, -0.15 * s], [-0.3 * s, -0.65 * s]]],
  shift: (s) => PHONE_SIGNS.shift(1.6 * s),
  space: (s) => PHONE_SIGNS.space(1.8 * s),
  home: (s) => [[[-0.9 * s, 0], [0, 0.8 * s], [0.9 * s, 0]], [[-0.6 * s, 0.1 * s], [-0.6 * s, -0.7 * s], [0.6 * s, -0.7 * s], [0.6 * s, 0.1 * s]]],
  calendar: (s) => [roundRect(1.7 * s, 1.4 * s, 0.15 * s, 2).concat([[0.85 * s, 0.55 * s]]), [[-0.85 * s, 0.25 * s], [0.85 * s, 0.25 * s]], [[-0.28 * s, 0.25 * s], [-0.28 * s, -0.7 * s]], [[0.28 * s, 0.25 * s], [0.28 * s, -0.7 * s]]],
  book: (s) => [[[-0.6 * s, 0.8 * s], [0.6 * s, 0.8 * s], [0.6 * s, -0.8 * s], [-0.6 * s, -0.8 * s], [-0.6 * s, 0.8 * s]], arc(0.3 * s, 0, 360)],
  letter: (s) => [[[-0.9 * s, 0.6 * s], [0.9 * s, 0.6 * s], [0.9 * s, -0.6 * s], [-0.9 * s, -0.6 * s], [-0.9 * s, 0.6 * s], [0, -0.05 * s], [0.9 * s, 0.6 * s]]],
  menu: (s) => [[[-0.8 * s, 0.45 * s], [0.8 * s, 0.45 * s]], [[-0.8 * s, 0], [0.8 * s, 0]], [[-0.8 * s, -0.45 * s], [0.8 * s, -0.45 * s]]],
};

/** Ink that reads on a cap: dark on a pale one, pale on a dark one. */
const PALE: ReadonlySet<string> = new Set(["console-white", "console-silver", "case-silver", "plastic-white", "console-pale", "steel", "alu", "game-white", "unit-white", "plastic-light-grey", "player-white", "key-chalk", "usb-white", "console-cream", "brushed-silver", "player-silver", "advance-ivory", "console-mist", "console-stone", "player-mirror", "player-key"]);
const inkOn = (mat: Material): Material => (PALE.has(mat) ? "case-ink" : "calc-print-white");

const LETTERS = ["", "abc", "def", "ghi", "jkl", "mno", "pqrs", "tuv", "wxyz"];
const DIGITS = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "star", "0", "hash"];
const boardKeys = (board: Board) => board.rows.flatMap(([y, x0, x1, keys, bow]) => keys.split(" ").map((token, i, all) => {
  const [, name, alt, wide] = /^([^:*]+|[:*])(?::(.+?))?(?:\*([\d.]+))?$/.exec(token) ?? ["", token];
  return { name, alt, wide: Number(wide ?? 1), y, bow: bow ?? board.bow ?? 0, x: all.length > 1 ? x0 + ((x1 - x0) * i) / (all.length - 1) : (x0 + x1) / 2 };
}));
/** What is printed on a key whose name is not its sign. */
const PRINTED: Readonly<Record<string, string>> = { comma: ",", period: ".", at: "@", apostrophe: "'", question: "?", dollar: "$" };
const ARM_NAMES = { bar: ["navi"], rocker: ["up", "down"], pad: ["up", "down", "left", "right", "navi"], stick: ["up", "down", "left", "right"] } as const;

/** The names of every key a row has: what a test counts and a page presses. */
export function candyKeys(row: Candybar): string[] {
  return [...new Set([
    ...Object.keys(row.keys), ...(row.numbers ? DIGITS : []), ...(row.board ? boardKeys(row.board).map((key) => key.name) : []), ...(row.nav ? ARM_NAMES[row.nav.kind] : []), ...(row.nav?.click ? ["navi"] : []), ...(row.sides ?? []).map(([, name]) => name), ...(row.power ? ["power"] : []),
  ])];
}

/** The x of the outline's edge at a height, on the right. */
function edgeAt(outline: readonly Point[], y: number): number {
  let best = 0;
  outline.forEach(([x0, y0], i) => {
    const [x1, y1] = outline[(i + 1) % outline.length];
    if (y0 === y1 || (y0 - y) * (y1 - y) > 0) return;
    best = Math.max(best, x0 + ((x1 - x0) * (y - y0)) / (y1 - y0));
  });
  return best;
}
/** The y of the outline's edge at a place across, at the top. */
const topAt = (outline: readonly Point[], x: number): number => edgeAt(outline.map(([a, b]): Point => [b, a]), x);

export function candybar(row: Candybar): Gadget {
  const [width, depth, height] = row.size;
  const [mid, top, foot, wide] = row.from;
  const across = width / wide;
  const up = height / (foot - top);
  const px = traced(mid, foot, across, up);
  const one = (x: number, y: number): Point => px([[x, y]])[0];
  const face = row.compact && !row.mould ? depth / 2 - (row.nav?.kind === "stick" ? 2.4 : 1.55) : faceOf(row);
  const rear = -depth / 2 + (row.rearRise ?? 0);
  const halved = (points: readonly Point[]) => Math.abs(points[0][0] - mid) < 3 && Math.abs(points[points.length - 1][0] - mid) < 3;
  const coarse = row.coarse ?? 1;
  const curve = (points: readonly Point[], corner?: number, bend = 12, off = 0.06) => traceShape(points, corner, bend * coarse, off * coarse);
  // a drawing's one line says a key with far fewer points than its cap needs
  const lined = (points: readonly Point[], corner?: number): Point[] => curve(px(points), corner, 30, 0.16);
  const shaped = (points: readonly Point[]) => curve(halved(points) ? mirrored(px(points)) : px(points), 0.08, 10, 0.05);
  const outline = shaped(row.half);
  const [front, round] = row.round ?? [2.2, Math.min(4, depth * 0.22)];
  const boxed = ([x0, y0, x1, y1, r = 6]: Box4, seg = 4): Point[] => {
    const [cx, cy] = one((x0 + x1) / 2, (y0 + y1) / 2);
    if (row.compact) {
      const w = (x1 - x0) * across;
      const h = (y1 - y0) * up;
      if (w === h && r * across >= w / 2) return circle(w / 2, 20, cx, cy);
      r = Math.min(r, Math.min(w, h) * 0.49 / across);
    }
    return roundRect((x1 - x0) * across, (y1 - y0) * up, r * across, seg).map(([x, y]): Point => [x + cx, y + cy]);
  };

  // the top of the highest cover under a point of the face, which a key or a window stands on
  const covers = (row.plates ?? []).map(([mat, points, high = 0.35]) => ({ mat, high, points: shaped(points) }));
  const inside = (points: readonly Point[], x: number, y: number) => points.reduce((odd, [x0, y0], i) => {
    const [x1, y1] = points[(i + 1) % points.length];
    return y0 > y !== y1 > y && x < x0 + ((x1 - x0) * (y - y0)) / (y1 - y0) ? !odd : odd;
  }, false);
  const middleOf = (box: Box4): Point => one((box[0] + box[2]) / 2, (box[1] + box[3]) / 2);
  const trim = (row.trim ?? []).map(([mat, box, high]) => ({ mat, points: boxed(box, 3), high }));
  const stand = (x: number, y: number) => face + [...covers, ...trim].reduce((most, cover) => (inside(cover.points, x, y) ? Math.max(most, cover.high) : most), 0);

  const screen = (): Piece[] => {
    const lcd = row.lcd;
    if (!lcd) return [];
    const [x, y] = middleOf(lcd);
    let z = stand(x, y);
    const out: Piece[] = [];
    if (row.mould) {
      const glass = glassOf(boxed(lcd, 3), z - 0.07, row.screen === "lit" ? "black-glass" : row.screen ?? "black-glass");
      if (row.screen !== "lit") return [glass];
      return [glass, lit((lcd[2] - lcd[0]) * across - 0.2, (lcd[3] - lcd[1]) * up - 0.2, place(x, y, z - 0.03), { kind: "phone", radius: Math.max(0.2, (lcd[4] ?? 6) * across - 0.1) })];
    }
    if (row.window) {
      const [mat, box] = row.window;
      if (row.compact) out.push(body(mat, boxed(box), z - 0.1, z + 0.4, { front: 0.23, holes: [boxed(lcd)], steps: 2 }, place(), { weight: 0.5, plain: true, tint: true }));
      else out.push(plateOn(mat, boxed(box), z - 0.1, z + 0.4, 0.2, 0.6));
      z += 0.4;
    }
    const [w, h] = [(lcd[2] - lcd[0]) * across, (lcd[3] - lcd[1]) * up];
    if (row.compact && row.screen === "black-glass") out.push(sheet(row.screen, boxed(lcd), place(0, 0, z - 0.04), { weight: 0.45, tint: true, lift: 0 }));
    else if (row.screen === "lit") out.push(sheet("hole", boxed(lcd), place(0, 0, z + 0.02), { weight: 0.4, lift: 0 }), lit(w - 0.4, h - 0.4, place(x, y, z + 0.08), { kind: "phone", radius: 0.3 }));
    else {
      out.push(sheet(row.screen ?? "lcd-grey", boxed(lcd), place(0, 0, z + 0.04), { weight: 0.45, tint: true, lift: 0 }));
      // the bars for the signal at one side of the display and for the charge at the other, and two lines of words
      for (const s of [-1, 1]) for (let j = 0; j < 4; j++) out.push(sheet("lcd-dark", roundRect(0.7 + 0.22 * j, Math.min(1, h * 0.06), 0.1, 1), place(x + s * (w / 2 - 1.5), y - h * 0.28 + j * h * 0.11, z + 0.07), { weight: 0, only: "mesh", lift: 0 }));
      for (const [dy, part] of [[0.12, 0.5], [-0.05, 0.36]]) out.push(sheet("lcd-dark", roundRect(w * part, h * 0.085, 0.2, 1), place(x, y + h * dy, z + 0.07), { weight: 0, only: "mesh", lift: 0 }));
    }
    return out;
  };

  const capOutline = (cap: Cap, seg = row.compact ? 2 : 4): Point[] => {
    if (cap.poly) return curve(px(cap.poly), cap.r);
    const [x, y, w, h] = cap.at ?? [mid, top, 1, 1];
    const [cx, cy] = one(x, y);
    const [a, b] = [(w * across) / 2, (h * up) / 2];
    const r = cap.r ?? 0.3;
    if (r >= 0.5) {
      const steps = row.mould ? (seg === 1 ? 10 : row.mould.compact ? 12 : 18) : row.compact ? 16 : 22;
      return oval(cx, cy, a, b, steps, -(cap.turn ?? 0));
    }
    const t = (-(cap.turn ?? 0) * Math.PI) / 180;
    const steps = row.mould ? Math.min(row.mould.compact ? 2 : 3, seg) : seg;
    return roundRect(a * 2, b * 2, Math.min(a, b) * 2 * r, steps).map(([u, v]): Point => [cx + u * Math.cos(t) - v * Math.sin(t), cy + u * Math.sin(t) + v * Math.cos(t)]);
  };
  const size = (outline_: readonly Point[]) => {
    const xs = outline_.map(([x]) => x);
    const ys = outline_.map(([, y]) => y);
    return [Math.max(...xs) - Math.min(...xs), Math.max(...ys) - Math.min(...ys)] as const;
  };

  const key = (name: string, outline_: Point[], more: Partial<PhoneKey>): PhoneKey => ({ name, outline: outline_, mat: row.cap ?? "console-white", high: 1.1, shoulder: row.mould?.shoulder, ...more });
  const seats: PhoneKey[] = [];
  const press = (keys: readonly PhoneKey[]): Piece[] => keys.flatMap((each) => {
    const xs = each.outline.map(([x]) => x);
    const ys = each.outline.map(([, y]) => y);
    const z = stand((Math.min(...xs) + Math.max(...xs)) / 2, (Math.min(...ys) + Math.max(...ys)) / 2);
    if (row.mould) {
      seats.push(each);
      const pieces = phoneKeys([each], { face: z - 0.12, well: 0, travel: row.mould.travel ?? 0.48, compact: row.mould.compact });
      return pieces.map((piece) => piece.is === "solid" ? { ...piece, group: `key-${piece.mat}-${piece.pen?.thick ?? "cap"}` } : piece);
    }
    return phoneKeys([each], { face: z, well: row.compact ? 0.14 : 0.35, travel: row.compact ? 0.42 : 0.6, compact: row.compact });
  });

  const named = Object.entries(row.keys).map(([name, cap]) => {
    const shape = capOutline(cap);
    const [w, h] = size(shape);
    const mat = cap.mat ?? row.cap ?? "console-white";
    const ink = cap.ink ?? (cap.sign === "send" ? "calc-print-leaf" : cap.sign === "end" ? "calc-print-red" : (row.ink ?? inkOn(mat)));
    const s = Math.min(w * 0.26, h * 0.5, 1.8);
    const says: Says[] = cap.sign ? [{ lines: SIGNS[cap.sign](s), thick: Math.max(0.3, s * (cap.sign === "send" || cap.sign === "end" ? 0.36 : 0.24)) }] : cap.word ? [{ word: cap.word, high: Math.min(2.4, h * 0.55, (w * 1.1) / cap.word.length), thick: 0.28 }] : [];
    const drawn = cap.poly ? lined(cap.poly, cap.r) : row.mould ? capOutline(cap, 1) : undefined;
    return key(name, shape, { mat, ink, says: cap.says ?? says, high: cap.high ?? 1.1, drawn });
  });

  const digits = (): PhoneKey[] => {
    const n = row.numbers;
    if (!n) return [];
    const mat = n.mat ?? row.cap ?? "console-white";
    const ink = n.ink ?? row.ink ?? inkOn(mat);
    return DIGITS.map((name, i) => {
      const [r, c] = [Math.floor(i / 3), i % 3];
      const each = n.shapes && "each" in n.shapes ? n.shapes.each[i] : undefined;
      const column = n.shapes && !("each" in n.shapes) ? (c === 1 ? n.shapes.middle[r] : n.shapes.left[r]) : undefined;
      const own = (i === 1 ? n.firstMiddle : undefined) ?? each ?? (c === 2 ? column?.map(([x, y]): Point => [2 * mid - x, y]) : column);
      const drop = typeof n.drop === "number" ? n.drop : (n.drop?.[r] ?? 0);
      const capAt: Cap = { at: [n.x[c], n.y[r] + (c === 1 ? 0 : drop), n.w, n.h], r: n.r ?? 0.45, turn: (c - 1) * (n.lean ?? 0) };
      const radius = row.mould ? 0.095 : row.compact ? n.r : undefined;
      const shape = own ? curve(px(own), radius) : capOutline(capAt);
      const w = n.w * across;
      const h = n.h * up;
      const high = n.print ?? Math.min(2.8, h * 0.62, w * 0.34);
      const small = high * 0.58;
      const style = n.letters ?? "beside";
      const letters = n.abc?.[Number(name)] || (name >= "2" && name <= "9" ? LETTERS[Number(name) - 1] : "");
      let says: Says[];
      if (name === "star") says = [{ lines: PHONE_SIGNS.star(high * 0.8), thick: high * 0.12, at: [-w * 0.15, 0] }, { lines: PHONE_SIGNS.plus(high * 0.65), thick: high * 0.09, at: [w * 0.17, 0] }];
      else if (name === "hash") says = [{ word: "#", high, thick: high * 0.13, at: [-w * 0.15, 0] }, { lines: PHONE_SIGNS.shift(high * 0.8), thick: high * 0.08, at: [w * 0.17, 0] }];
      else if (name === "0" && !letters) says = [{ word: "0", high, thick: high * 0.14, at: [-w * 0.1, 0] }, { lines: PHONE_SIGNS.space(high * 0.6), thick: high * 0.09, at: [w * 0.17, -high * 0.2] }];
      else if (name === "1") says = [{ word: "1", high, thick: high * 0.14, at: [-w * 0.17, 0] }, { lines: PHONE_SIGNS.mail(high * 0.62), thick: high * 0.08, at: [w * 0.13, -high * 0.12] }];
      else if (style === "beside") says = numbered(name, letters, w, { high, small: Math.min(small, (w - high * 0.6 - 0.8) / (letters.length * 0.7)) });
      else if (style === "over") says = [{ word: name, high, thick: high * 0.14, at: [0, -h * 0.14] }, { word: letters, high: Math.min(small, h * 0.3), at: [0, h * 0.24] }];
      else if (style === "under") says = [{ word: name, high, thick: high * 0.14, at: [0, h * 0.16] }, { word: letters, high: Math.min(small, h * 0.3), at: [0, -h * 0.24] }];
      else says = [{ word: name, high, thick: high * 0.14 }];
      if (n.symbols) {
        if (name === "0") says[1] = { lines: PHONE_SIGNS.plus(high * 0.8), thick: 0.21, at: [w * 0.13, 0] };
        if (name === "star") says[1] = { word: "a/A", high: small * 0.8, at: [w * 0.15, 0] };
        if (name === "hash") says[1] = { lines: PHONE_SIGNS.space(high * 0.8), thick: 0.2, at: [w * 0.16, 0] };
        if (name === "1") says.push({ lines: SIGNS.letter(high * 0.32), at: [0, 0], thick: 0.18, only: "mesh" });
        if (n.symbols === "metal" && c === 2 && letters) says = says.map((mark) => ({ ...mark, at: [-(mark.at?.[0] ?? 0), mark.at?.[1] ?? 0] }));
      }
      if (n.fine && letters && says[1]) says[1] = { ...says[1], only: "mesh" };
      if (n.stripe && (i !== 1 || !own)) says.push({ lines: [[[-w / 2 + 0.85, h / 2 - 0.85], [w / 2 - 0.85, h / 2 - 0.85]]], thick: 0.55, ink: n.stripe, only: "mesh" });
      const [cap, print] = n.accents?.[name] ?? [mat, ink];
      const drawn = own ? lined(own, radius)
        : row.mould ? capOutline(capAt, 1)
        : row.compact ? capOutline({ at: [n.x[c], n.y[r], n.w, n.h], r: (n.r ?? 0) > 0.35 ? 0.45 : 0 }, 1)
        : undefined;
      return key(name, shape, { mat: cap, ink: print, says: n.legends?.[name] ?? says, high: n.high ?? 1.1, drawn });
    });
  };

  const letters = (): PhoneKey[] => {
    const b = row.board;
    if (!b) return [];
    const mat = b.mat ?? row.cap ?? "console-night";
    const ink = b.ink ?? row.ink ?? inkOn(mat);
    const reach = Math.max(1, ...boardKeys(b).map((each) => Math.abs(each.x - mid)));
    const high = b.print ?? Math.min(2.2, b.h * up * 0.5);
    return boardKeys(b).map((each) => {
      const off = (each.x - mid) / reach;
      const wide = each.wide * b.w;
      const low = each.y + each.bow * off * off;
      const tall = each.y === b.rows[b.rows.length - 1][0] ? b.footHeight ?? b.h : b.h;
      const shape = capOutline({ at: [each.x, low, wide, tall], r: b.r ?? 0.3, turn: (b.lean ?? 0) * off }, row.compact ? 1 : 2);
      const [w, h] = [wide * across, tall * up];
      const at: [number, number] = each.alt ? [0, -h * 0.15] : [0, 0];
      const sign = b.signs?.[each.name] ?? ({ delete: "back", enter: "enter", shift: "shift", "shift-right": "shift", space: "space" } as const)[each.name as "delete"];
      const label = PRINTED[each.name] ?? (each.name.length === 1 ? each.name.toUpperCase() : each.name);
      const main: Says = sign ? { lines: SIGNS[sign](Math.min(1.1, w * 0.28, h * 0.4)), thick: Math.max(0.2, high * 0.12), at }
        : { word: label, high: label.length === 1 ? high : Math.min(high * 0.75, (w * 1.2) / label.length), thick: high * 0.14, at };
      const own = b.other?.[2].split(" ").includes(each.name) ? b.other : undefined;
      const [cap, print] = own ?? [mat, ink];
      const over: Says[] = each.alt ? [{ word: each.alt, high: high * 0.62, ink: own?.[1] ?? (/^\d$/.test(each.alt) ? b.num : undefined) ?? b.alt ?? ink, at: [0, h * 0.25], only: "mesh" }] : [];
      return key(each.name, shape, { mat: cap, ink: print, says: b.blankSpace && each.name === "space" ? [] : [main, ...over], high: b.high ?? 0.9, drawn: capOutline({ at: [each.x, low, wide, tall], r: 0, turn: (b.lean ?? 0) * off }, 1) });
    });
  };

  const nav = (): Piece[] => {
    const n = row.nav;
    if (!n) return [];
    const [x, y, w, h] = n.at;
    const mat = n.mat ?? row.cap ?? "console-white";
    const ink = n.ink ?? row.ink ?? inkOn(mat);
    const [a, b] = [(w * across) / 2, (h * up) / 2];
    const shape = capOutline({ at: n.at, poly: n.poly, r: n.r ?? (n.kind === "pad" ? 0.5 : 0.45) });
    const s = Math.min(1.1, a * 0.35, b * 0.5);
    const mark = (sign: Sign, at: Point): Says => ({ lines: SIGNS[sign](s), thick: Math.max(0.2, s * 0.24), at });
    if (n.kind === "bar") return press([key("navi", shape, { mat, ink, says: [mark("dash", [0, 0])] })]);
    if (n.kind === "rocker") return press([key("rocker", shape, { mat, ink, arms: ["up", "down"], says: n.marks ?? [mark("up", [0, b * 0.5]), mark("down", [0, -b * 0.5])] })]);
    const [cx, cy] = one(x, y);
    const arms = ["up", "down", "left", "right"];
    if (n.kind === "stick" && n.click) {
      const button = { names: [...arms, "navi"], travel: 0.38, click: 0.45, tilt: 0.13 };
      const z = stand(cx, cy);
      return [
        pushed(n.mid ?? "alu-dark", circle(a * 0.78, 14), 1.45, 0.32, place(cx, cy, z), { press: button, plain: true, only: "mesh" }, 2),
        pushed(mat, circle(a, 18), 0.85, 0.35, place(cx, cy, z + 1.2), { press: button, plain: true, tint: true }, 2),
      ];
    }
    if (n.kind === "stick") return press([key("stick", oval(cx, cy, a, b, 20), { mat, ink, arms, says: n.marks, high: 1.5 })]);
    const pad = key("pad", shape, { mat, ink, arms, high: 0.85, says: n.marks ?? [mark("up", [0, b * 0.74]), mark("down", [0, -b * 0.74]), mark("left", [-a * 0.77, 0]), mark("right", [a * 0.77, 0])] });
    if (row.mould) {
      const inner = n.r !== undefined && n.r < 0.5 ? capOutline({ at: [x, y, w * 0.53, h * 0.53], r: n.r }, 3) : oval(cx, cy, a * 0.5, b * 0.5, 20);
      const says = typeof n.centre === "object" ? [n.centre] : [];
      return [...press([pad]), ...phoneKeys([key("navi", inner, { mat: n.mid ?? mat, high: 0.63, says })], { face: stand(cx, cy) + 0.54, well: 0.24, travel: 0.43 })];
    }
    const ratio = typeof n.centre === "number" ? n.centre : 0.5;
    const inner = oval(cx, cy, a * ratio, b * ratio, 20);
    const says: Says[] = n.media ? [{ lines: [[[-1.2, -0.7], [-1.2, 0.7], [0, 0], [-1.2, -0.7]], [[0.45, -0.7], [0.45, 0.7]], [[1, -0.7], [1, 0.7]]], thick: 0.22 }] : [];
    return [...press([pad]), ...phoneKeys([key("navi", inner, { mat: n.mid ?? mat, high: 0.6, says, ink })], { face: stand(cx, cy) + 0.7, well: 0.3, travel: 0.5, compact: row.compact })];
  };

  // a key on an edge looks out of it, and goes in
  const edgeKey = (name: string, long: number, thick: number, at: THREE.Matrix4): Piece[] => {
    const press = { names: [name], travel: 0.4 };
    const cap = solid(row.cap ?? "console-white", rbox(long, thick, 1.3, 0.45, row.compact ? 1 : 2), at, { weight: 0.6, plain: true, line: new THREE.BoxGeometry(long, thick, 1.3), press });
    if (!row.mould) return [cap];
    const signs: Record<string, Point[][]> = {
      power: SIGNS.power(0.92), "volume-up": PHONE_SIGNS.plus(1.7), "volume-down": SIGNS.dash(0.72),
      gallery: [[[-1,-0.7],[-0.3,0.2],[0.2,-0.3],[0.7,0.55],[1,-0.7],[-1,-0.7]]],
      camera: [[[-1.2,-0.7],[1.2,-0.7],[1.2,0.7],[-1.2,0.7],[-1.2,-0.7]], arc(0.39,0,360,8)],
    };
    return [
      sheet("hole", roundRect(long + 0.45, thick + 0.45, 0.55, 3), at.clone().multiply(place(0,0,0.19)), { lift: 0, only: "mesh" }),
      cap, strokes(inkOn(cap.mat), signs[name], 0.22, at.clone().multiply(place(0,0,0.69)), { press, only: "mesh" }),
    ];
  };
  const sides = (row.sides ?? []).flatMap(([side, name, y, long]) => {
    const [, at] = one(mid, y);
    const x = edgeAt(outline, at) + (row.compact ? 0.08 : -0.15);
    const turnedUp = (side === "right" ? facing.right(x, at, 0) : facing.left(-x, at, 0)).multiply(place(0, 0, 0, 0, 0, 90));
    return edgeKey(name, long * up, Math.min(2.8, depth * 0.18), turnedUp);
  });
  const power = (): Piece[] => {
    if (!row.power) return [];
    const [x] = one(row.power[0], foot);
    if (row.power[2]) {
      const at = facing.top(x, topAt(outline, x) - 0.15, 0);
      const press = { names: ["power"], travel: 0.4 };
      const cap = pushed(row.cap ?? row.shell, circle(row.power[1] * across / 2, 16), 0.9, 0.32, at, { press, plain: true }, 2);
      if (!row.compact) return [cap];
      const mark = strokes(row.ink ?? "case-ink", SIGNS.power(1.25), 0.24, at, { only: "mesh", press }, 0.93);
      return [cap, mark];
    }
    return edgeKey("power", row.power[1] * across, Math.min(4, depth * 0.24), facing.top(x, topAt(outline, x) - 0.2, 0));
  };
  const antenna = (): Piece[] => {
    if (!row.antenna) return [];
    const [at, w, over, mat = row.shell] = row.antenna;
    const [x] = one(at, foot);
    const r = (w * across) / 2;
    const to = height + over * up;
    const from = topAt(outline, x) - 4;
    return [turned(mat, [[r, from], [r, to - r * 0.8], [r * 0.8, to - r * 0.25], [r * 0.4, to]], place(x, 0, -depth * 0.18), { weight: 1.1 }, 16, 12)];
  };

  const behind = (): Piece[] => {
    const b = row.back;
    const out: Piece[] = [];
    // from the left as seen from behind is from the right of the front
    const spot = (x: number, y: number): Point => [(0.5 - x) * width, (1 - y) * height];
    const flat = (mat: Material, points: readonly Point[], x: number, y: number, deep: number, weight = 0.5) => pushed(mat, points, deep, deep * 0.45, facing.back(x, y, rear + 0.12), { weight, plain: true, tint: true }, 2);
    for (const [mat, x0, y0, x1, y1, r] of b?.plates ?? []) {
      const [cx, cy] = spot((x0 + x1) / 2, (y0 + y1) / 2);
      out.push(flat(mat, roundRect((x1 - x0) * width, (y1 - y0) * height, r, 6), cx, cy, 0.42));
    }
    const lift = b?.plates ? 0.45 : 0.02;
    if (b?.seam !== undefined) {
      const [, y] = spot(0.5, b.seam);
      out.push(sheet("hole", roundRect(Math.max(4, edgeAt(outline, y) * 2 - round * 1.6), 0.35, 0.15, 2), facing.back(0, y, rear - 0.02), { weight: 0.35, tint: true }));
    }
    if (b?.camera) {
      const [x, y, r] = b.camera;
      const [cx, cy] = spot(x, y);
      out.push(flat("case-silver", oval(0, 0, r * 1.35, r * 1.35, 20), cx, cy, 0.7), sheet("black-glass", oval(0, 0, r, r, 18), facing.back(cx, cy, rear - 0.62), { weight: 0.4 }), sheet("lens-grey", oval(0, 0, r * 0.42, r * 0.42, 10), facing.back(cx, cy, rear - 0.68), { weight: 0, only: "mesh" }));
    }
    if (b?.flash) {
      const [x, y, r] = b.flash;
      const [cx, cy] = spot(x, y);
      out.push(flat("pale-glass", oval(0, 0, r, r, 14), cx, cy, 0.55));
    }
    if (b?.speaker) {
      const [x, y, holes] = b.speaker;
      const [cx, cy] = spot(x, y);
      for (let i = 0; i < holes; i++) out.push(sheet("hole", oval((i - (holes - 1) / 2) * 1.8, 0, 0.5, 0.5, 8), facing.back(cx, cy, rear - lift), { weight: 0.3, tint: true }));
    }
    return out;
  };

  if (row.mould) {
    const buttons = [...press(named), ...nav(), ...press(digits())];
    const vents = [...(row.holes ?? []).map((box) => boxed(box, 2)), ...(row.mould.vents ?? [])];
    const shell = barShell(row, outline, covers, stand, seats, row.lcd && boxed(row.lcd, 3), vents);
    return { pieces: [
      ...shell, ...screen(), ...buttons, ...sides, ...power(), ...antenna(),
      ...vents.map((points) => sheet("hole", points, place(0, 0, stand(...middle(points)) - 0.07), { only: "drawing", weight: 0.35, tint: true, lift: 0 })),
    ] };
  }
  return {
    pieces: [
      // one body, or two halves of two colours that meet on the sides
      ...(row.rear
        ? [body(row.rear, outline, rear, rear + depth * 0.42 + 0.02, { back: round, steps: 4 }, place(), { weight: 1.6 }), body(row.shell, outline, rear + depth * 0.42, face, { front, steps: 4 }, place(), { weight: 1.3 })]
        : [body(row.shell, outline, rear, face, { front, back: round, steps: 4 }, place(), { weight: 1.6 })]),
      ...[...covers, ...trim].map(({ mat, points, high }) => row.compact
        ? body(mat, points, face - 0.2, face + high, { front: Math.min(0.3, high), steps: 2 }, place(), { weight: 0.5, plain: true, tint: true })
        : plateOn(mat, points, face - 0.2, face + high, Math.min(0.3, high), 0.7)),
      ...screen(),
      ...(row.holes ?? []).map((box) => sheet("hole", boxed(box, 3), place(0, 0, stand(...middleOf(box)) + 0.06), { weight: 0.35, tint: true, lift: 0.04 })),
      ...(row.marks ?? []).map(([mat, box]) => sheet(mat, boxed(box, 3), place(0, 0, stand(...middleOf(box)) + 0.03), { weight: 0.3, tint: true, lift: 0.04 })),
      ...press(named),
      ...nav(),
      ...press(digits()),
      ...press(letters()),
      ...sides,
      ...power(),
      ...antenna(),
      ...behind(),
      ...(row.fittings?.(rear) ?? []),
      // the plug of the charger and the connector in the foot
      ...(row.blind ? [] : [sheet("hole", oval(0, 0, 1.6, 1.6, 14), facing.bottom(-width * 0.17, -0.03, 0), { weight: 0.4 }), sheet("hole", roundRect(width * 0.22, 2.4, 0.9, 3), facing.bottom(width * 0.1, -0.03, 0), { weight: 0.4 })]),
    ],
  };
}
