// HP's 48GX, Casio's fx-82A, fx-7000G and CA-53W watch and its SF-4000 diary, drawn from photographs. Sizes are in millimetres on the face at z = 0:
// across from the middle and up from the foot; the diary lies open on the table.
import type { Material } from "../kit.ts";
import { bar, type Gadget, place, type Point, sheet, stud } from "../solid.ts";
import { type CalculatorKey, type CapKind, keypad, type Says, words } from "./calculator-parts.ts";
import { panel } from "./computers-retro.ts";
import { faced, press } from "./consoles-nine.ts";
import { back, front, top } from "./consoles-later.ts";
import { across } from "./desk-peripherals.ts";
import { plate } from "./flat-shell.ts";
import { deck, laid, soft } from "./handhelds-pda.ts";
import { body } from "./pocket-parts.ts";

const cap = (mat: Material, height = 1.6, round = 1.2): CapKind => ({ mat, shape: { height, inset: [0.4, 0.4, 0.4], round, dish: 0 }, well: 0.3, travel: 0.8, bright: true });
const says = (word: string, high: number, ink: Material, narrow = 0.9): Says => ({ word, high, thick: high * 0.16, ink, narrow, fine: true });
const over = (word: string, x: number, y: number, high: number, ink: Material, narrow = 0.85) => ({ ...says(word, high, ink, narrow), x, y });
const shell = (mat: Material, outline: readonly Point[], deep: number, front_ = 2, backward = 5) => body(mat, outline, -deep, 0, { front: front_, back: backward, steps: 4 }, place(), { plain: true });

export function hp48gx(): Gadget {
  const x = (px: number) => (px - 478) / 11.19;
  const y = (py: number) => (2060 - py) / 11.19;
  const keys: CalculatorKey[] = [];
  const marks: (Says & { x: number; y: number })[] = [];
  const add = (name: string, word: string, px: number, py: number, wide: number, high: number, kind: string, ink: Material = "calc-print-white", size = 2.6) => keys.push({ name, kind, x: x(px), y: y(py), w: wide, h: high, top: word ? says(word, size, ink) : undefined });
  const mark = (word: string, px: number, py: number, ink: Material, size = 1.9) => word && marks.push(over(word, x(px), y(py), size, ink, 0.8));
  const cols = [152, 283, 415, 548, 680, 815];
  cols.forEach((px, i) => {
    add("abcdef"[i], "", px, 848, 8, 5.2, "menu");
    mark("ABCDEF"[i], px + 62, 875, "calc-print-white", 1.6);
  });
  const rows: readonly (readonly [number, readonly (readonly [string, string, string, string])[]])[] = [
    [988, [["mth", "MTH", "RAD", "POLAR"], ["prg", "PRG", "", "CHARS"], ["cst", "CST", "", "MODES"], ["var", "VAR", "", "MEMORY"], ["up", "▲", "", "STACK"], ["nxt", "NXT", "PREV", "MENU"]]],
    [1118, [["quote", "'", "UP", "HOME"], ["sto", "STO", "DEF", "RCL"], ["eval", "EVAL", "→NUM", "UNDO"], ["left", "◀", "PICTURE", ""], ["down", "▼", "", "VIEW"], ["right", "▶", "", "SWAP"]]],
    [1248, [["sin", "SIN", "ASIN", ""], ["cos", "COS", "ACOS", "∫"], ["tan", "TAN", "ATAN", "Σ"], ["root", "√x", "x^2", ""], ["power", "y^x", "10^x", "LOG"], ["invert", "1/x", "e^x", "LN"]]],
  ];
  for (const [py, row] of rows)
    row.forEach(([name, word, violet, teal], i) => {
      add(name, word, cols[i], py, 8.3, 6, "black");
      mark(violet, cols[i] - (teal ? 28 : 0), py - 62, "calc-periwinkle");
      mark(teal, cols[i] + (violet ? 30 : 0), py - 62, "calc-ice");
    });
  add("enter", "ENTER", 220, 1380, 19.8, 6, "black");
  mark("EQUATION", 170, 1320, "calc-periwinkle");
  mark("MATRIX", 290, 1320, "calc-ice");
  for (const [name, word, px, violet, teal] of [["sign", "+/-", 418, "EDIT", "CMD"], ["exponent", "EEX", 548, "PURG", "ARG"], ["delete", "DEL", 682, "CLEAR", ""], ["back", "←", 815, "DROP", ""]] as const) {
    add(name, word, px, 1380, 8.3, 6, "black");
    mark(violet, px - (teal ? 24 : 0), 1320, "calc-periwinkle");
    mark(teal, px + 36, 1320, "calc-ice");
  }
  const digits = [320, 485, 645];
  [["7", "8", "9"], ["4", "5", "6"], ["1", "2", "3"]].forEach((row, r) => { row.forEach((n, i) => {
    add(n, n, digits[i], 1510 + r * 130, 10.2, 6.4, "black", "calc-print-white", 3.6);
    mark([["SOLVE", "PLOT", "SYMBOLIC"], ["TIME", "STAT", "UNITS"], ["I/O", "LIBRARY", "EQ LIB"]][r][i], digits[i], 1450 + r * 130, "calc-ice");
  }); });
  add("alpha", "a", 155, 1510, 8.3, 6, "black", "calc-print-white", 3.4);
  add("left-shift", "←", 155, 1640, 8.3, 6, "violet", "calc-print-white", 3.4);
  add("right-shift", "→", 155, 1770, 8.3, 6, "teal", "calc-print-white", 3.4);
  add("on", "ON", 155, 1905, 8.3, 6, "black");
  mark("USER", 120, 1452, "calc-periwinkle");
  mark("ENTRY", 200, 1452, "calc-ice");
  mark("CANCEL", 160, 1960, "calc-print-white");
  mark("CONT OFF", 160, 1845, "calc-periwinkle");
  [["divide", "÷"], ["multiply", "×"], ["subtract", "-"], ["add", "+"]].forEach(([name, word], r) => { add(name, word, 800, 1510 + r * 132, 9.6, 6, "black", "calc-print-white", 3.6); });
  for (const [name, word, px] of [["0", "0", 320], ["point", "·", 485], ["space", "SPC", 645]] as const) add(name, word, px, 1905, 10.2, 6.4, "black", "calc-print-white", name === "space" ? 2.4 : 3.6);
  return {
    pieces: [
      shell("calc-graphite", plate(-40, 0, 40, 182, 7, 8), 29, 2.4, 7),
      // the upper face a shade lighter, its window framed, and the lighter pads round the figures
      panel("calc-blue-grey", 0, y(470), 0, 73, 77, 3, 0.15),
      panel("console-night", 0, y(432), 0, 67, 39, 2, 0.3), panel("lcd-grey", 0, y(432), 0, 63, 35, 0.6, 0.45),
      ...digits.map((px) => panel("calc-blue-grey", x(px), y(1640), 0, 14, 35, 1, 0.2)),
      ...faced("console-white", "HEWLETT", 2.5, x(262), y(103), 0),
      ...faced("console-white", "PACKARD", 2.5, x(262), y(131), 0),
      ...faced("console-white", "48GX", 3.4, x(398), y(118), 0),
      ...faced("console-white", "128K RAM", 2, x(785), y(172), 0),
      panel("calc-ice", x(795), y(98), 0, 7.4, 1.4, 0.4, 0.4), panel("calc-ivory", x(775), y(128), 0, 7, 4.4, 0.4, 0.5),
      ...keypad(keys, { black: cap("calc-cap"), menu: cap("calc-ivory", 1.4), violet: cap("calc-periwinkle"), teal: cap("calc-mint") }, place(0, 0, 0.2)),
      ...words(marks, place(0, 0, 0.3)),
      // the infrared window and the four pins of the serial socket in the head
      sheet("calc-garnet", plate(-22, -2.6, -6, 2.6, 1.2), top(0, 182.1, -15), { weight: 0.4, lift: 0.1 }),
      sheet("hole", plate(4, -2.4, 18, 2.4, 1), top(0, 182.1, -15), { weight: 0.5, lift: 0.1 }),
      ...[7, 9.7, 12.4, 15.1].map((at) => sheet("console-gold", plate(at - 0.5, -1.2, at + 0.5, 1.2, 0), top(0, 182.1, -15), { weight: 0.2, lift: 0.25, only: "mesh" })),
      sheet("console-night", plate(-32, 12, 32, 92, 3, 3), back(0, 0, -29.1), { weight: 0.5, lift: 0.1 }),
    ],
  };
}

export function fxEightyTwo(): Gadget {
  const x = (px: number) => (px - 219) / 6.17;
  const y = (py: number) => (900 - py) / 6.17;
  const keys: CalculatorKey[] = [];
  [460, 520, 580].forEach((py, r) => { [62, 127, 190, 250, 312, 372].forEach((px, i) => { keys.push({ name: `function-${r}-${i}`, kind: "small", x: x(px), y: y(py), w: 6.4, h: 4.2 }); }); });
  const big: readonly (readonly string[])[] = [["7", "8", "9", "C", "AC"], ["4", "5", "6", "×", "÷"], ["1", "2", "3", "+", "-"], ["0", "·", "EXP", "=", "M+"]];
  big.forEach((row, r) => { row.forEach((word, i) => { keys.push({ name: word.toLowerCase(), kind: word === "C" || word === "AC" ? "clear" : "black", x: x([62, 137, 213, 295, 368][i]), y: y([650, 715, 778, 842][r]), w: 7.8, h: 5.8, top: says(word, word.length > 2 ? 2 : 2.8, "calc-print-white") }); }); });
  return {
    pieces: [
      shell("calc-coal", plate(-35.5, 0, 35.5, 145, 3, 6), 11, 1.4, 3),
      // the black head with its window, and the champagne plate under the keys
      panel("console-night", 0, y(215), 0, 62, 44, 1.4, 0.2), panel("lcd-pale", 0, y(275), 0, 54, 15, 1, 0.4),
      panel("calc-silver", 0, y(632), 0, 67, 81, 1, 0.2),
      ...faced("console-white", "CASIO", 4.2, x(75), y(88), 0),
      ...faced("console-white", "SCIENTIFIC CALCULATOR", 1.6, x(215), y(88), 0),
      ...faced("console-scarlet", "fx-82A", 4, x(362), y(82), 0),
      body("console-night", plate(x(70), y(415), x(122), y(395), 0.8), 0, 1.4, { front: 0.4, back: 0.1 }, place(), press("power")),
      ...keypad(keys, { small: cap("calc-cap", 1.2, 0.9), black: cap("calc-cap"), clear: cap("console-orange") }, place(0, 0, 0.2)),
    ],
  };
}

export function fxSevenThousand(): Gadget {
  const x = (px: number) => (px - 478) / 11.04;
  const y = (py: number) => (1830 - py) / 11.04;
  const keys: CalculatorKey[] = [];
  const marks: (Says & { x: number; y: number })[] = [];
  const small: readonly (readonly (readonly [string, string, string])[])[] = [
    [["SHIFT", "", "shift"], ["ALPHA", "A-LOCK", "alpha"], ["Prog", "Goto", "cream"], ["←", "Lbl", "drab"], ["→", "INS", "drab"], ["MODE", "", "drab"]],
    [["Disp", "Plot", "cream"], ["Graph", "Trace", "cream"], ["Range", "Factor", "cream"], ["↑", "Line", "drab"], ["↓", "X↔Y", "drab"], ["G↔T", "Cls", "drab"]],
    [[":", "", "cream"], ["ENG", "←", "cream"], ["√", "Int", "cream"], ["x^2", "Frac", "drab"], ["log", "10^x", "drab"], ["ln", "e^x", "drab"]],
    [["x^-1", "x!", "cream"], ["°'\"", "←", "cream"], ["hyp", "", "cream"], ["sin", "sin^-1", "drab"], ["cos", "cos^-1", "drab"], ["tan", "tan^-1", "drab"]],
    [["(-)", "~", "cream"], ["→", "?", "cream"], ["(", ",", "cream"], [")", ";", "cream"], ["x^y", "Abs", "drab"], ["x√", "3√", "drab"]],
  ];
  small.forEach((row, r) => { row.forEach(([word, above, kind], i) => {
    const [px, py] = [[167, 292, 418, 545, 668, 795][i], [775, 882, 990, 1095, 1203][r]];
    keys.push({ name: `key-${r}-${i}`, kind, x: x(px), y: y(py), w: 8.4, h: 4.2, top: says(word, 2, kind === "shift" || kind === "alpha" ? "calc-jet" : "calc-jet", word.length > 4 ? 0.7 : 0.85) });
    if (above) marks.push(over(above, x(px), y(py - 40), 1.6, "calc-print-gold", 0.8));
  }); });
  const big: readonly (readonly string[])[] = [["7", "8", "9", "DEL", "AC"], ["4", "5", "6", "×", "÷"], ["1", "2", "3", "+", "-"], ["0", "·", "EXP", "Ans", "EXE"]];
  big.forEach((row, r) => { row.forEach((word, i) => { keys.push({ name: word.toLowerCase(), kind: word === "DEL" || word === "AC" ? "clear" : "black", x: x([167, 325, 478, 635, 790][i]), y: y([1332, 1455, 1575, 1698][r]), w: 9, h: 5.8, top: says(word, word.length > 2 ? 2.4 : 3.2, "calc-print-white") }); }); });
  const legend = (py: number, items: readonly string[]) => items.map((word, i) => over(word, x(142 + i * (670 / (items.length - 1))), y(py), 1.3, "calc-jet", 0.65));
  return {
    pieces: [
      shell("calc-coal", plate(-41, 0, 41, 165.5, 4, 6), 14, 1.6, 4),
      // the silver frame of the window with its tables, and the silver plate the keys stand in
      panel("console-silver", x(478), y(385), 0, 66.5, 50.6, 0.6, 0.2), panel("lcd-pale", x(478), y(330), 0, 56, 36, 0.4, 0.4),
      panel("console-silver", x(478), y(1243), 0, 74, 97.5, 1.4, 0.2),
      ...[562, 591, 620, 650].map((py) => panel("console-night", x(478), y(py), 0, 66, 0.25, 0.1, 0.35)),
      ...words([...legend(563, ["▶", "1", "2", "3", "4", "5", "6", "7", "8", "9", "←", "→"]), ...legend(591, ["MODE", "RUN", "WRT", "PCL", "Deg", "Rad", "Gra", "Fix", "Sci", "Norm", "CONTRAST"]), ...legend(621, ["+", "-", "×", "÷", "·", "▶", "4", "5", "6", "×", "÷"]), ...legend(650, ["COMP", "BASE-n", "SD1", "LR1", "Defm", "SHIFT", "MODE", "°", "r", "g", "SD2", "LR2"])], place(0, 0, 0.45)),
      ...faced("console-white", "CASIO", 4.4, x(195), y(78), 0),
      ...faced("console-white", "SCIENTIFIC CALCULATOR", 1.7, x(405), y(80), 0),
      ...faced("console-white", "fx-7000G", 3.2, x(620), y(78), 0),
      ...faced("console-scarlet", "GRAPHICS", 2, x(772), y(77), 0),
      ...keypad(keys, { black: cap("calc-cap"), clear: cap("calc-amber"), cream: cap("calc-bone", 1.4, 0.9), drab: cap("calc-stone", 1.4, 0.9), shift: cap("calc-yellow", 1.4, 0.9), alpha: cap("console-orange", 1.4, 0.9) }, place(0, 0, 0.3)),
      ...words(marks, place(0, 0, 0.35)),
      bar("console-night", 3, 14, 5, 1, place(-41.2, y(960), -5), press("power")),
    ],
  };
}

export function casioCalculatorWatch(): Gadget {
  const resin = "calc-coal";
  const [mid, deep] = [62, 8.2];
  /** Half of the strap, curving from the case back and away, as a side view. */
  const strap = (way: 1 | -1): Point[] => {
    const at = (r: number, t: number): Point => [-4 - 30 + r * Math.cos(t), mid + way * (20 + r * Math.sin(t))];
    const turns = Array.from({ length: 15 }, (_, i) => (i / 14) * 1.9);
    const line = [...turns.map((t) => at(30, t)), ...[...turns].reverse().map((t) => at(27.4, t))];
    return way > 0 ? line : line.reverse();
  };
  const keys: CalculatorKey[] = [];
  const marks: (Says & { x: number; y: number })[] = [];
  [["7", "8", "9", "÷"], ["4", "5", "6", "×"], ["1", "2", "3", "-"], ["0", "·", "=", "+"]].forEach((row, r) => { row.forEach((word, i) => {
    const [kx, ky] = [-9.2 + i * 7.4, mid - 4.6 - r * 4.2];
    keys.push({ name: word, kind: "oval", x: kx, y: ky, w: 3.6, h: 2.2 });
    marks.push(over(word, kx - 3.1, ky, 2, "calc-print-white"));
  }); });
  return {
    pieces: [
      body(resin, plate(-17.2, mid - 21.6, 17.2, mid + 21.6, 5, 8), -deep, 0, { front: 1.6, back: 2.6, steps: 4 }, place(), { plain: true }),
      across(resin, strap(1), -11, 11, 1),
      across(resin, strap(-1), -11, 11, 1),
      // the face: the names, the window with its figures, and the sixteen small keys
      panel("console-night", 0, mid, 0, 30, 40, 3, 0.15),
      panel("calc-steel", 0, mid + 8.4, 0, 27, 12.4, 1.6, 0.3), panel("lcd-grey", 0, mid + 8.2, 0, 24.6, 10.2, 0.8, 0.45),
      ...faced("console-night", "5:30 01", 4.6, 0.6, mid + 7, 0.2), ...faced("console-night", "PM", 1.6, -9, mid + 11, 0.2), ...faced("console-night", "TU", 2, 7, mid + 11, 0.2),
      ...faced("console-white", "CASIO", 2.4, -7.6, mid + 17.2, 0),
      ...faced("calc-ice", "WATER RESIST", 1.2, 3.4, mid + 18, 0), ...faced("calc-ice", "ALARM CHRONO", 1.2, 3.4, mid + 16, 0),
      ...faced("console-orange", "WR", 2, 12, mid + 17, 0),
      ...keypad(keys, { oval: cap("calc-steel", 0.7, 1.1) }, place(0, 0, 0.3)),
      ...words(marks, place(0, 0, 0.4)),
      ...([[-1, 8], [-1, -10], [1, -8]] as const).map(([side, up], i) => bar("calc-steel", 1.8, 4.2, 2.6, 0.7, place(side * 17.6, mid + up, -4), press(["adjust", "mode", "light"][i]))),
      sheet("calc-steel", plate(-13, mid - 14, 13, mid + 14, 4), back(0, 0, -deep - 0.05), { weight: 0.5, lift: 0.1 }),
      ...[-1, 1].flatMap((i) => [-1, 1].map((k) => stud("console-silver", 1, 0.4, 0.1, back(i * 10, mid + k * 11, -deep - 0.1), { only: "mesh" }, 10))),
      stud("hole", 0.9, 0.3, 0, front(0, mid - 46, -30), { only: "mesh" }, 8),
    ],
  };
}

export function sfFourThousand(): Gadget {
  const black = "calc-coal";
  const [w, d] = [152, 82];
  const lid = place(0, 9, -d / 2, -18, 0, 0);
  const onLid = (mat: Material, x: number, y: number, wide: number, high: number, r: number, lift: number) => sheet(mat, plate(x - wide / 2, y - high / 2, x + wide / 2, y + high / 2, r, 5), lid, { weight: 0.5, lift });
  const keys: CalculatorKey[] = [];
  [["CAL", "TEL", "MEMO", "DEL"], ["7", "8", "9", "÷"], ["4", "5", "6", "×"], ["1", "2", "3", "-"], ["0", "·", "=", "+"]].forEach((row, r) => { row.forEach((word, i) => { keys.push({ name: `${word.toLowerCase()}-pad`, kind: r ? "grey" : "blue", x: 27 + i * 12.4, y: 66 - r * 12, w: 9.6, h: 8, top: says(word, word.length > 2 ? 2.4 : 3.4, r ? "calc-jet" : "calc-print-white") }); }); });
  return {
    pieces: [
      laid(black, soft(0, 0, w, d, 6), 1, 9, 2.4),
      on9("console-night", soft(0, 0, w - 8, d - 8, 4)),
      ...deck("calc-blue-grey", "console-white", ["→ ← ↑ ↓ _0.2 CAPS SHIFT SET SEARCH:1.4", "Q W E R T Y U I O P:1", "_0.4 A S D F G H J K L ENTER:1.6", "_0.8 Z X C V B N M , . _0.2 SPACE:2"], -68, -23, 11.6, 15.4, 9.4, 1.8),
      // the lid: the wide glass at the left and the calculator's keys at the right
      body(black, plate(-w / 2, 0, w / 2, d, [2, 6, 6, 2], 6), -6.6, 0, { front: 1.6, back: 2.6, steps: 3 }, lid, { plain: true }),
      onLid("console-night", -31, 40, 82, 66, 3, 0.2), onLid("lcd-pale", -31, 44, 74, 48, 1, 0.4),
      ...["MEMO", "TEL", "SCHEDULE", "CAL"].flatMap((word, i) => [onLid(i % 2 ? "calc-print-red" : "calc-print-azure", -58 + i * 18, 15, 16, 5, 0.6, 0.45), ...faced("console-white", word, 2.2, -58 + i * 18, 15, 0).map((piece) => ({ ...piece, at: lid.clone().multiply(piece.at) }))]),
      ...faced("console-white", "CASIO", 4, -58, 73, 0).map((piece) => ({ ...piece, at: lid.clone().multiply(piece.at) })),
      ...keypad(keys, { grey: cap("calc-stone", 1.2), blue: cap("calc-blue", 1.2) }, lid.clone().multiply(place(0, 0, 0.3))),
      ...[-60, 60].map((x) => bar("console-coal", 20, 6, 6, 2.6, place(x, 8.4, -d / 2))),
    ],
  };
}

/** A plate on the diary's lower half. */
const on9 = (mat: Material, plan: readonly Point[]) => sheet(mat, plan, top(0, 9, 0), { weight: 0.4, lift: 0.1 });

export const MORE_POCKET_CALCULATORS = {
  "hp-48gx": hp48gx,
  "casio-fx-82a": fxEightyTwo,
  "casio-fx-7000g": fxSevenThousand,
  "casio-ca-53w": casioCalculatorWatch,
  "casio-sf-4000": sfFourThousand,
};
