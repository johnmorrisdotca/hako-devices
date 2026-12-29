import { COMMUNICATORS } from "../../phone-moving.ts";
import type { Material } from "../kit.ts";
import { bar, circle, facing, inset, lit, moveAll, type Piece, place, type Point, roundRect, sheet, stud, turned } from "../solid.ts";
import { type Candybar, type Cap } from "./candybar.ts";
import { spot } from "./calculator-parts.ts";
import { keyboard, type Keyboard, keyboards } from "./nokia-keyboards.ts";
import { button, dark, handset, type Handset, lens, light, outline, type Size, vents } from "./nokia-parts.ts";
import { type PhoneKey, phoneKeys, type Says } from "./phone-parts.ts";
import { body } from "./pocket-parts.ts";

const black = "plastic-black";
const silver = "shell-titanium";
const chrome = "player-mirror";
const graphite = "plastic-graphite";
const blue = "calc-print-sky";
const numberKeys = { fine: true, high: 0.94, print: 2.65, r: 0.48 };

interface Book {
  size: Size;
  face: Parameters<typeof handset>[2];
  board: Keyboard;
  display: readonly [number, number, number, number];
  inside: Material;
  controls: "six" | "four" | "pairs";
  hinge: "full" | "ends" | "split";
  camera?: number;
  aerial?: boolean;
}

function controls(x: number, y: number, w: number, h: number, gap: number): Record<string, Cap> {
  return {
    "soft-left": { ...button(-x, y, w, h, "dash"), ink: blue },
    "soft-right": { ...button(x, y, w, h, "dash"), ink: blue },
    send: button(-x, y + gap, w, h, "send"), end: button(x, y + gap, w, h, "end"),
  };
}

const classic: Book = {
  size: [64, 38, 173], board: keyboards.classic, display: [110, 36, -2, 0],
  inside: graphite, controls: "six", hinge: "full", aerial: true,
  face: {
    half: outline(58.4, 173, 8, 2), shell: dark, cap: black,
    plates: [["plastic-gloss", [[0, 7], [15, 7.3], [21, 10], [23, 16], [23, 43], [20, 49], [13, 51], [0, 51.4]], 0.65]],
    lcd: [-17, 17, 17, 46, 3.4], holes: vents([-4, -2, 0, 2, 4], [10.8], 0.9),
    keys: {
      ...controls(16, 58, 11.2, 5.8, 18.4),
      clear: { at: [-16, 67, 5.4, 5.4], r: 0.5, word: "C" },
      abc: { at: [16, 67, 6.7, 5.4], r: 0.5, word: "abc" },
      power: { ...button(21.2, 6.5, 5.4, 5.2, "power"), ink: "calc-print-red" },
    },
    nav: { kind: "rocker", at: [0, 63, 12.7, 15.6], r: 0.31 },
    numbers: { ...numberKeys, x: [-14, 0, 14], y: [87, 97, 107, 117], w: 12.7, h: 7.3, r: 0.24 },
  },
};

const second: Book = {
  size: [56, 27, 158], board: keyboards.classic, display: [105, 35, -3, 0],
  inside: graphite, controls: "six", hinge: "split",
  face: {
    half: outline(51.6, 158, 4.8, 2), shell: "plastic-stone-grey", cap: black,
    plates: [["plastic-light-grey", [[0, 7], [17, 8], [21.5, 10], [21, 32], [19, 39],
      [15, 46], [9, 51], [0, 53.5]], 0.72]],
    lcd: [-15.4, 14.8, 15.4, 31.6, 1.8], holes: vents([-3, -1, 1, 3], [5.1], 0.88),
    keys: {
      "soft-left": { ...button(-14, 36, 10.4, 5.4, "dash", silver, 11), ink: blue },
      "soft-right": { ...button(14, 36, 10.4, 5.4, "dash", silver, -11), ink: blue },
      send: button(-10.7, 44.1, 10.8, 6.4, "send", silver, 28),
      end: button(10.7, 44.1, 10.8, 6.4, "end", silver, -28),
      menu: button(-17.6, 54.3, 6.8, 5.2, "menu", black, 26),
      power: { ...button(17.6, 54.3, 6.8, 5.2, "power", black, -26), ink: "calc-print-red" },
    },
    nav: { kind: "rocker", at: [0, 40.3, 12.4, 12.7], r: 0.31, mat: silver, ink: dark },
    numbers: { ...numberKeys, x: [-13.7, 0, 13.7], y: [62, 70.4, 78.8, 87.2], w: 11.6, h: 6.1,
      lean: 9, drop: -0.85, r: 0.5 },
  },
};

const third: Book = {
  ...second, board: keyboards.silver, display: [111, 35, -4, 0], inside: "shell-titanium", controls: "four",
  face: { ...second.face, shell: "shell-titanium", screen: "lit", cap: graphite },
};

function swoops(): NonNullable<Candybar["numbers"]> {
  const left: Point[][] = [];
  const middle: Point[][] = [];
  for (const y of [90, 99, 108, 117]) {
    left.push([[-15.3, y - 3.8], [-8.1, y - 3.8], [-5.5, y + 0.3], [-2.1, y + 2.5], [-1.1, y + 3.6], [-15.3, y + 3.6]]);
    middle.push([[-6.2, y - 3.8], [0, y - 3.8], [6.2, y - 3.8], [4.5, y - 0.8], [0, y + 1.5], [-4.5, y - 0.8]]);
  }
  return { ...numberKeys, x: [-12, 0, 12], y: [90, 99, 108, 117], w: 12, h: 7.8,
    shapes: { left, middle }, print: 2.65 };
}

const fourth: Book = {
  size: [57, 24, 148], board: keyboards.black, display: [107, 36, -3, 0],
  inside: "case-ink", controls: "four", hinge: "split", camera: 3.2,
  face: {
    half: outline(52.7, 148, 4.5, 1.3), shell: "shell-titanium", cap: "plastic-gloss",
    plates: [["plastic-gloss", [[-14, 1.8], [0, 1.4], [20, 2.6], [24, 4.6], [24, 60], [21, 72], [18, 94],
      [16.5, 127], [14, 133], [9, 134.5], [0, 135], [-12, 134], [-16, 131], [-18, 111], [-19, 67],
      [-18, 29], [-16, 10]], 0.72]],
    lcd: [-14.5, 31, 14.5, 60, 0.85], screen: "lit", holes: vents([0], [7, 9, 11, 13, 15], 0.98),
    keys: { ...controls(13, 72, 9.3, 7.2, 9),
      power: { ...button(18.5, 12, 6.8, 6.8, "power", black), r: 0.5, ink: graphite } },
    nav: { kind: "pad", at: [0, 76.5, 14.6, 14.6], mat: "shell-graphite", mid: "plastic-gloss", marks: [],
      centre: { lines: [[[-0.22, 0], [0.22, 0]]], thick: 0.42 } },
    numbers: swoops(),
  },
};

const latest: Book = {
  size: [57, 20, 132], board: keyboards.small, display: [89, 36.5, 0, 1],
  inside: "case-ink", controls: "pairs", hinge: "ends", camera: 3.3,
  face: {
    half: outline(52.8, 132, 7, 0.7), shell: "phone-navy", cap: "plastic-charcoal",
    plates: [[chrome, [[0, 10], [15, 10.6], [19, 13], [20.4, 19], [20.4, 104], [18.5, 111],
      [14, 113], [0, 113.5]], 0.43], ["case-ink", [[0, 11], [15, 11.6], [18, 14], [19.5, 19],
      [19.5, 104], [17, 110], [13, 112], [0, 112.5]], 0.77]],
    lcd: [-15.8, 16.2, 15.8, 55.7, 0.7], screen: "lit",
    holes: [[-8, 5.3, 8, 7.5, 1.05]], sides: [["right", "volume-up", 23, 7], ["right", "volume-down", 31, 7]],
    keys: {
      ...controls(13.8, 62.5, 9.8, 4.5, 10.7),
      menu: button(-12, 67.8, 6, 4.4, "menu"), clear: { at: [12, 67.8, 6, 4.4], word: "C", r: 0.2 },
      power: { ...button(20.1, 9.1, 4.7, 4.7, "power", black), r: 0.48 },
    },
    nav: { kind: "pad", at: [0, 67.8, 15, 15], r: 0.22, mat: "shell-graphite", mid: graphite, marks: [] },
    numbers: { ...numberKeys, x: [-12.7, 0, 12.7], y: [79, 85.8, 92.6, 99.4], w: 11.9, h: 6, r: 0.12, print: 2.4 },
  },
};

const rows: Readonly<Record<string, Book>> = {
  "nokia-9000-communicator": classic,
  "nokia-9110-communicator": second,
  "nokia-9210-communicator": third,
  "nokia-9500-communicator": fourth,
  "nokia-e90-communicator": latest,
};

function screen(row: Book, width: number, length: number, show: boolean): Piece[] {
  const [w, h, x, y] = row.display;
  const glass = spot(x, y, w, h, 0.9, 2);
  const rim = roundRect(length, width, 4, 3);
  const buttons: PhoneKey[] = [];
  const extras: Piece[] = [];
  const key = (name: string, cx: number, cy: number, wide: number, tall: number, mark?: Says) => {
    buttons.push({
      name, mat: black, ink: light, outline: spot(cx, cy, wide, tall, tall * 0.35, 1),
      high: 0.65, shoulder: 0.3, says: mark ? [mark] : [],
    });
  };
  const left = -length / 2 + 9;
  const right = length / 2 - 10;
  if (row.controls === "pairs") {
    for (const sign of [-1, 1]) {
      const cy = sign * 6.8;
      const mark: Says = { lines: [[[1.8, -sign * 2.2], [1.8, sign * 1.5], [0.7, sign * 2.2], [-1.7, sign * 2.2]]], thick: 0.45 };
      key(sign < 0 ? "inside-end" : "inside-send", left, cy, 6.4, 12.6,
        { ...mark, ink: sign < 0 ? "calc-print-red" : "calc-print-leaf" });
      key(sign < 0 ? "inside-right" : "inside-left", right, cy, 7.6, 12.6, { ...mark, ink: blue });
    }
    extras.push(stud("alu-dark", 2.35, 0.38, 0.19, place(left, -17, -0.29), {}, 12),
      sheet("black-glass", circle(1.65, 12), place(left, -17, 0.11), { lift: 0 }));
  } else {
    for (let i = 0; i < 4; i++) {
      const cy = (1.5 - i) * h / 4;
      key("command-" + (i + 1), right, cy, 11.8, h / 4 - 1.1,
        { lines: [[[-1.55, 0], [1.55, 0]]], thick: 0.37, ink: "plastic-mid-grey" });
    }
    if (row.controls === "six") {
      key("scroll-up", left, 5, 9.6, 8.4, { word: "▲", high: 2.8 });
      key("scroll-down", left, -5, 9.6, 8.4, { word: "▼", high: 2.8 });
      for (const cx of [left, right]) for (const cy of [-h / 2 - 4, h / 2 + 4]) {
        extras.push(sheet("plastic-stone-grey", circle(3.25, 12), place(cx, cy, 0.01), { lift: 0 }));
      }
    } else {
      extras.push(bar("plastic-grey", 3.9, h, 0.45, 0.2, place(left, 0, -0.1)));
    }
  }
  const holes = [inset(glass, -0.24), ...buttons.map((key) => inset(key.outline, -0.14))];
  return [
    sheet("hole", inset(rim, 0.3), place(0, 0, -0.51), { lift: 0, only: "mesh" }),
    body(row.inside, rim, -0.48, 0, { front: 0.31, steps: 2, holes }, place(), { weight: 0.7 }),
    sheet("black-glass", glass, place(0, 0, -0.08), { tint: true, lift: 0 }),
    ...(show ? [lit(w - 0.2, h - 0.2, place(x, y, -0.03), { kind: "desktop", radius: 0.8, pixels: [640, 200] })] : []),
    ...phoneKeys(buttons, { face: -0.1, well: 0, travel: 0.35, compact: true }), ...extras,
  ];
}

function spine(row: Book, x: number, r: number, height: number): Piece[] {
  const barrel = (from: number, to: number, mat: Material, radius: number) =>
    turned(mat, [[0, from], [radius - 0.4, from], [radius, from + 0.4],
      [radius, to - 0.4], [radius - 0.4, to], [0, to]], place(x), { weight: 0.74 }, 14, 8);
  const mat = row.face.shell;
  const ends = row.hinge === "ends" ? 10 : 22;
  const pieces: Piece[] = [
    barrel(1.2, ends, mat, r), barrel(height - ends, height - 1.2, mat, r),
    barrel(ends, height - ends, "rubber", r - 0.6),
  ];
  if (row.hinge !== "ends") {
    pieces.push(barrel(ends + 0.5, ends + 8, "alu-dark", r - 0.1),
      barrel(height - ends - 8, height - ends - 0.5, "alu-dark", r - 0.1));
  }
  if (row.hinge === "full") pieces.push(barrel(ends + 8.5, height - ends - 8.5, mat, r));
  return pieces;
}

export function communicator(key: string, visible: boolean): Handset {
  const row = rows[key];
  const [w, d, h] = row.size;
  const x = COMMUNICATORS[key as keyof typeof COMMUNICATORS].lid.hinge.at[0];
  const r = x + w / 2;
  const width = w - r - 1;
  const length = h - 4;
  const offset = (r + 1) / 2;
  const gap = 1.1;
  const rim = roundRect(width, h, 5, 4);
  const back = -d / 2;
  const hidden = (piece: Piece): Piece => piece.is === "lit" ? piece : { ...piece, only: "mesh" };
  const board = moveAll(place(offset, h / 2, -gap, 0, 0, 90), keyboard(row.board, length, width - 2.4));
  const fixed: Piece[] = [
    body(row.face.shell, rim, back, -gap - 0.5, { back: 1.8, front: 1.2, steps: 2 }, place(offset, h / 2)),
    ...spine(row, x, r, h),
    ...(visible ? board : board.map(hidden)),
  ];
  if (row.camera) fixed.push(...lens(6, h - 14, back, row.camera));
  if (row.aerial) {
    fixed.push(sheet("hole", circle(0.62, 10), facing.right(w / 2, 47, -6), { lift: 0 }));
    fixed.push(turned(black, [[0, h - 34], [1.9, h - 33.7], [2.6, h - 32.8], [2.9, h - 9],
      [3.2, h - 8.3], [3.2, h - 6.9], [2.9, h - 6.4], [3.5, h - 5.7], [3.5, h - 3.5],
      [2.6, h - 1.8], [0, h - 1.8]], place(w / 2 - 2.4, 0, -0.6), {}, 14, 8));
  }
  const outside = moveAll(place(offset), handset([width, d / 2 - gap - 1.65, h], gap + 0.5, row.face));
  if (row === second) {
    outside.push(body("plastic-mid-grey", roundRect(40, 6, 1.65, 2), d / 2 - 1.22, d / 2 - 0.78,
      { front: 0.31, steps: 2 }, place(offset, 6.5)));
  }
  const inside = moveAll(place(offset, h / 2, gap, 0, 180, 90), screen(row, width - 2.4, length, visible));
  return {
    fixed,
    moving: [...(visible ? outside.map(hidden) : outside), ...(visible ? inside : inside.map(hidden))],
  };
}

export const COMMUNICATOR_ROWS = Object.keys(rows);
