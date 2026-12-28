// The keys of the phones and the handhelds, placed as on each one.
import { curve8300Layout } from "../layouts/curve-8300.ts";
import { keyPlacements, type KeyLayout, parseLayout } from "../keys.ts";
import type { Material } from "../kit.ts";
import type { LegendSet } from "../legends.ts";
import { type Outline, type PadKey, rounded } from "./pad.ts";

type More = Partial<PadKey>;
/** The same keys with what is written on them. */
const lettered = (legends: LegendSet, pad: readonly PadKey[]): readonly PadKey[] => pad.map((each) => ({ ...each, legends }));
const key = (name: string, outline: Outline, mat: Material, more: More = {}): PadKey => ({ name, outline, mat, ...more });
/** A grid of keys: the names row by row from the top, the columns at `xs`. */
const grid = (names: readonly (readonly string[])[], xs: readonly number[], ys: readonly number[], w: number, h: number, mat: Material, more: More & { corner?: number } = {}): PadKey[] =>
  names.flatMap((row, r) => row.map((name, c) => key(name, rounded(xs[c], ys[r], w, h, more.corner), mat, more)));
const DIGITS = [["1", "2", "3"], ["4", "5", "6"], ["7", "8", "9"], ["star", "0", "hash"]];
const across = (step: number) => [-step, 0, step];

/** The keyboard of a BlackBerry, from a layout whose rows smile. */
const keyboard = (layout: KeyLayout, mat: (name: string) => Material, more: More = {}): PadKey[] =>
  keyPlacements(layout).map(({ name = "", x, y, w, h }) => key(name, rounded(x, y, w, h, Math.min(w, h) * 0.32), mat(name), more));
const LETTERS = [["q", "w", "e", "r", "t", "y", "u", "i", "o", "p"], ["a", "s", "d", "f", "g", "h", "j", "k", "l", "delete"], ["alt", "z", "x", "c", "v", "b", "n", "m", "dollar", "enter"]];
const BOTTOM = ["shift", "0", "space", "sym", "shift-right"];
const TEN = [1, 1, 1, 1, 1, 1, 1, 1, 1, 1];

// The keys of the 9900 touch one another between four metal bars: each has a shoulder that is round at the top.
const bold9900Layout = parseLayout({
  u: 6.1,
  rows: [
    { y: 42.3, h: 7.2, gap: 0.2, keys: TEN, smile: 3.3, names: LETTERS[0] },
    { y: 33.9, h: 7.2, gap: 0.2, keys: TEN, smile: 2.8, names: LETTERS[1] },
    { y: 25.3, h: 7.2, gap: 0.2, keys: TEN, smile: 2.3, names: LETTERS[2] },
    { y: 15.9, h: 6.4, gap: 0.3, keys: [1.12, 1.12, 3.45, 1.12, 1.12], smile: 1.1, names: BOTTOM },
  ],
});
const shoulder = (x: number, y: number, w: number, h: number): Outline =>
  [[-1, -1], [1, -1], [1, 0.35], [0.85, 0.75], [0.5, 1], [-0.55, 1], [-0.9, 0.85], [-1, 0.55]].map(([px, py]) => [x + (px * w) / 2, y + (py * h) / 2] as const);
const soft = (name: string, x: number, y: number, mat: Material = "alu-dark"): PadKey => key(name, rounded(x, y, 8, 4.2, 2), mat, { out: 0.9, rise: 0.6, dome: 0.2 });

export const bold9900: readonly PadKey[] = lettered("thumbs", [
  soft("call", -23.4, 49.6),
  soft("menu", -12, 49),
  key("trackpad", rounded(0, 49.2, 8.4, 8.4, 2), "alu", { out: 0.9, rise: 0.9, dome: 0.1, sign: { outline: rounded(0, 49.2, 6, 6, 1.4), mat: "screen-glass" } }),
  soft("back", 12.3, 49),
  soft("end", 23.7, 49.5, "plastic-char"),
  ...keyPlacements(bold9900Layout).map(({ name = "", x, y, w, h }) => key(name, shoulder(x, y, w, h), "plastic-char", { out: 0.9, rise: 1.1, dome: 0.4 })),
]);

const curve8520Layout = parseLayout({
  u: 5.1,
  rows: [
    { y: 36.6, h: 5.2, gap: 0.45, keys: TEN, smile: 3.1, names: LETTERS[0] },
    { y: 29.5, h: 5.2, gap: 0.45, keys: TEN, smile: 3.5, names: LETTERS[1] },
    { y: 22.7, h: 5.2, gap: 0.45, keys: TEN, smile: 4.2, names: LETTERS[2] },
    { y: 14.2, h: 4.8, gap: 0.5, keys: [1.5, 1.35, 3.3, 1.35, 1.5], smile: 1.4, names: BOTTOM },
  ],
});
/** The keys of the 8520 that carry a digit are a lighter grey. */
const DIGIT_KEYS = new Set(["w", "e", "r", "s", "d", "f", "z", "x", "c", "0"]);
const handset = (name: string, x: number, y: number, mat: Material, mark: Material, more: More): PadKey => key(name, rounded(x, y, 7.6, 4.6, 1.8), mat, { ...more, sign: { outline: rounded(x, y, 4.6, 1.1, 0.5), mat: mark } });

export const curve8520: readonly PadKey[] = lettered("thumbs", [
  handset("call", -22.3, 45, "plastic-gloss", "pcb-green", { rise: 0.8, dome: 0.2 }),
  key("menu", rounded(-10.3, 44, 7, 4.6, 1.8), "plastic-gloss", { rise: 0.8, dome: 0.2 }),
  key("trackpad", rounded(0, 45, 8.4, 8.4, 2), "alu", { rise: 1, dome: 0.1, sign: { outline: rounded(0, 45, 6.4, 6.4, 1.5), mat: "plastic-char" } }),
  key("back", rounded(10.3, 44, 7, 4.6, 1.8), "plastic-gloss", { rise: 0.8, dome: 0.2 }),
  handset("end", 22.6, 45.5, "plastic-gloss", "lid-red", { rise: 0.8, dome: 0.2 }),
  ...keyboard(curve8520Layout, (name) => (DIGIT_KEYS.has(name) ? "plastic-grey" : "plastic-char"), { rise: 1.2, dome: 0.5 }),
]);

export const curve8300: readonly PadKey[] = lettered("thumbs", [
  handset("call", -20.5, 49.5, "shell-silver", "pcb-green", { out: 0.3, rise: 1, dome: 0.3 }),
  key("menu", rounded(-11.8, 49, 7.6, 4.8, 1.8), "shell-silver", { out: 0.3, rise: 1, dome: 0.3 }),
  key("trackball", rounded(0, 50, 6.4, 6.4, 3.2), "deck-white", { out: 0.6, rise: 1.2, dome: 1.1 }),
  key("back", rounded(11.8, 49, 7.6, 4.8, 1.8), "shell-silver", { out: 0.3, rise: 1, dome: 0.3 }),
  handset("end", 20.5, 49.5, "shell-silver", "lid-red", { out: 0.3, rise: 1, dome: 0.3 }),
  ...keyboard(curve8300Layout, () => "shell-silver", { out: 0.4, rise: 1.1, dome: 0.55 }),
]);

/** The 5110 from a straight photograph, in its pixels: 16 to a millimetre up the phone and 16.3 across. */
const from5110 = (points: readonly (readonly [number, number])[]): Outline => points.map(([x, y]) => [(x - 765) / 16.3, (2475 - y) / 16] as const);
const mirror = (points: readonly (readonly [number, number])[]) => points.map(([x, y]) => [1530 - x, y] as const);
const lower = (points: readonly (readonly [number, number])[], dy: number, dx = 0) => points.map(([x, y]) => [x + dx, y + dy] as const);
const ONE = [[455, 1700], [470, 1682], [505, 1678], [560, 1697], [605, 1730], [632, 1764], [605, 1782], [548, 1785], [495, 1762], [465, 1732]] as const;
const TWO = [[665, 1712], [712, 1698], [765, 1696], [818, 1698], [865, 1712], [848, 1750], [810, 1780], [765, 1790], [720, 1780], [682, 1750]] as const;
const STAR = [[492, 2232], [508, 2200], [548, 2174], [608, 2160], [642, 2166], [632, 2200], [592, 2238], [540, 2260], [505, 2252]] as const;
const silver = { out: 0.55, rise: 1.1, dome: 0.6 };
const digit = (name: string, points: readonly (readonly [number, number])[]) => key(name, from5110(points), "shell-silver", silver);

export const nokia5110: readonly PadKey[] = lettered("phone", [
  key("power", rounded(12.6, 118.6, 5.2, 5.2, 2.6), "shell-silver", { out: 0.3, rise: 0.8, dome: 0.3, sign: { outline: rounded(12.6, 118.6, 2.4, 2.4, 1.2), mat: "lid-red" } }),
  key("c", from5110([[486, 1468], [512, 1450], [552, 1434], [580, 1440], [608, 1478], [640, 1528], [618, 1537], [560, 1522], [512, 1497]]), "shell-silver", silver),
  key("navi", from5110([[662, 1408], [705, 1394], [762, 1390], [830, 1394], [864, 1412], [834, 1452], [795, 1488], [745, 1498], [705, 1482], [672, 1442]]), "shell-silver", { ...silver, sign: { outline: rounded(0, 66.2, 8, 0.8, 0.4), mat: "shell-blue" } }),
  key("up", from5110([[1052, 1392], [1047, 1448], [1000, 1478], [978, 1516], [905, 1522], [918, 1468], [955, 1418], [1000, 1394]]), "shell-silver", silver),
  key("down", from5110([[900, 1530], [978, 1526], [986, 1562], [1012, 1592], [976, 1622], [920, 1646], [888, 1622], [884, 1575]]), "shell-silver", silver),
  digit("1", ONE),
  digit("2", TWO),
  digit("3", mirror(ONE)),
  digit("4", lower(ONE, 160, 6)),
  digit("5", lower(TWO, 160)),
  digit("6", lower(mirror(ONE), 160, -6)),
  digit("7", lower(ONE, 316, 12)),
  digit("8", lower(TWO, 310)),
  digit("9", lower(mirror(ONE), 316, -12)),
  digit("star", STAR),
  digit("0", lower(TWO, 482, 8)),
  digit("hash", mirror(STAR)),
]);

const black = { out: 0.3, rise: 1, dome: 0.55 };
const cover = { out: 0.95, rise: 0.9, dome: 0.5 };
export const nokia3210: readonly PadKey[] = lettered("phone", [
  key("c", rounded(-14, 54, 9, 5.8, 2.8, -20), "plastic-black", cover),
  key("navi", rounded(0, 57, 15.5, 7.2, 3.6), "plastic-black", { ...cover, sign: { outline: rounded(0, 57, 8, 1, 0.5), mat: "shell-blue" } }),
  key("up", rounded(15.6, 57.6, 5.6, 9, 2.8, -30), "plastic-black", cover),
  key("down", rounded(11.2, 50, 5.6, 9, 2.8, -30), "plastic-black", cover),
  ...DIGITS.flatMap((row, r) => row.map((name, c) => key(name, rounded(across(12.8)[c], 41.5 - 9 * r - (c === 1 ? 1 : 0), 10.6, 6.2, 2.6, (1 - c) * -7), "plastic-black", black))),
]);

const beige = { out: -0.2, rise: 1.8, dome: 0.3 };
export const dynatac: readonly PadKey[] = lettered("phone", [
  ...grid(DIGITS, across(15.5), [137.25, 125.75, 114.25, 102.75], 13, 9, "deck-white", { ...beige, corner: 1.5 }),
  ...grid([["rcl", "clr"], ["sto", "fcn", "end"], ["pwr", "lock", "vol"]], across(15.5), [80.5, 70, 59.5], 13, 8, "deck-white", { ...beige, out: -7.6, corner: 1.5 }),
  key("snd", rounded(15.5, 80.5, 13, 8, 1.5), "lid-red", { ...beige, out: -7.6 }),
]);

const small = { rise: 0.7, dome: 0.15 };
export const startac: readonly PadKey[] = lettered("phone", [
  ...grid(DIGITS, across(7.3), [24.15, 20.25, 16.35, 12.45], 6.2, 2.8, "plastic-grey", small),
  ...grid([["rcl", "sto", "clr", "fcn"]], [-7.8, -2.6, 2.6, 7.8], [8.6], 4.2, 2.6, "plastic-grey", small),
  ...grid([["send", "pwr", "end"]], across(6.2), [4.7], 5, 2.4, "plastic-grey", small),
]);

const flat = { rise: 0.55, dome: 0.15 };
export const razrV3: readonly PadKey[] = lettered("phone", [
  key("soft-left", rounded(-14, 72, 8, 3.2), "alu-dark", flat),
  key("soft-right", rounded(14, 72, 8, 3.2), "alu-dark", flat),
  key("nav", rounded(0, 64, 16, 16, 8), "alu", { rise: 0.45, dome: 0.1 }),
  key("select", rounded(0, 64, 5, 5, 2.5), "shell-silver", { out: 0.55, rise: 0.45, dome: 0.15 }),
  key("send", rounded(-16, 64, 4.2, 4.2, 2.1), "pcb-green", flat),
  key("end", rounded(16, 64, 4.2, 4.2, 2.1), "lid-red", flat),
  key("clear", rounded(0, 54, 7, 3.4), "alu-dark", flat),
  ...grid(DIGITS, across(14.6), [44.9, 36.3, 27.7, 19.1], 13, 7, "alu", { ...flat, corner: 1.6 }),
]);

const palm = { out: 0.1, rise: 0.8, dome: 0.3 };
export const palmV: readonly PadKey[] = [
  ...[["calendar", -30], ["address", -16], ["todo", 16], ["memo", 30]].map(([name, x]) => key(name as string, rounded(x as number, 26, 8, 8, 4), "plastic-char", palm)),
  key("up", rounded(0, 30, 8, 8, 2.5), "plastic-black", palm),
  key("down", rounded(0, 22, 8, 8, 2.5), "plastic-black", palm),
  key("power", rounded(22, 110, 8, 4), "plastic-char", palm),
];
