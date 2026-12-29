import type { Material } from "../kit.ts";
import { atDepth, circle, facing, inset, type Point, roundRect, skin, solid, surface } from "../solid.ts";
import { written } from "./calculator-letters.ts";
import { type CalculatorKey, type CapKind, keypad, type Says, strokes, words } from "./calculator-parts.ts";

export type Graphing = "ti-81" | "ti-83-plus" | "ti-83-plus-silver-edition" | "ti-89";

type Row = readonly (readonly [name: string, word: string, second?: string, alpha?: string, diamond?: string])[];

const FIRST: readonly Row[] = [
  [["y-equal", "Y="], ["range", "RANGE"], ["zoom", "ZOOM"], ["trace", "TRACE"], ["graph", "GRAPH"]],
  [["second", "2nd"], ["insert", "INS"], ["delete", "DEL"]],
  [["alpha", "ALPHA", "A-LOCK"], ["variable", "X∣T"], ["mode", "MODE"]],
  [["math", "MATH", "TEST", "A"], ["matrix", "MATRX", "STAT", "B"], ["program", "PRGM", "DRAW", "C"], ["variables", "VARS", "Y-VARS"], ["clear", "CLEAR", "QUIT"]],
  [["reciprocal", "x^-1", "ABS", "D"], ["sin", "SIN", "SIN^-1", "E"], ["cos", "COS", "COS^-1", "F"], ["tan", "TAN", "TAN^-1", "G"], ["power", "∧", "π", "H"]],
  [["square", "x^2", "√", "I"], ["ee", "EE", "", "J"], ["open", "(", "", "K"], ["close", ")", "", "L"], ["divide", "÷", "", "M"]],
  [["log", "LOG", "10^x", "N"], ["7", "7", "", "O"], ["8", "8", "", "P"], ["9", "9", "", "Q"], ["multiply", "×", "", "R"]],
  [["ln", "LN", "e^x", "S"], ["4", "4", "", "T"], ["5", "5", "", "U"], ["6", "6", "", "V"], ["minus", "-", "", "W"]],
  [["store", "STO▶", "", "X"], ["1", "1", "[A]", "Y"], ["2", "2", "[B]", "Z"], ["3", "3", "[C]", "θ"], ["plus", "+", "RESET", '"']],
  [["on", "ON", "OFF"], ["0", "0", "{x}", "⎵"], ["point", "·", "{y}", ","], ["sign", "(-)", "ANS", "?"], ["enter", "ENTER", "ENTRY"]],
];

const PLUS: readonly Row[] = [
  [["y-equal", "Y=", "STAT PLOT", "F1"], ["window", "WINDOW", "TBLSET", "F2"], ["zoom", "ZOOM", "FORMAT", "F3"], ["trace", "TRACE", "CALC", "F4"], ["graph", "GRAPH", "TABLE", "F5"]],
  [["second", "2nd"], ["mode", "MODE", "QUIT"], ["delete", "DEL", "INS"]],
  [["alpha", "ALPHA", "A-LOCK"], ["variable", "X,T,θ,n", "LINK"], ["statistics", "STAT", "LIST"]],
  [["math", "MATH", "TEST", "A"], ["apps", "APPS", "ANGLE", "B"], ["program", "PRGM", "DRAW", "C"], ["variables", "VARS", "DISTR"], ["clear", "CLEAR"]],
  [["reciprocal", "x^-1", "MATRIX", "D"], ["sin", "SIN", "SIN^-1", "E"], ["cos", "COS", "COS^-1", "F"], ["tan", "TAN", "TAN^-1", "G"], ["power", "∧", "π", "H"]],
  [["square", "x^2", "√", "I"], ["comma", ",", "EE", "J"], ["open", "(", "{", "K"], ["close", ")", "}", "L"], ["divide", "÷", "e", "M"]],
  [["log", "LOG", "10^x", "N"], ["7", "7", "u", "O"], ["8", "8", "v", "P"], ["9", "9", "w", "Q"], ["multiply", "×", "[", "R"]],
  [["ln", "LN", "e^x", "S"], ["4", "4", "L4", "T"], ["5", "5", "L5", "U"], ["6", "6", "L6", "V"], ["minus", "-", "]", "W"]],
  [["store", "STO▶", "RCL", "X"], ["1", "1", "L1", "Y"], ["2", "2", "L2", "Z"], ["3", "3", "L3", "θ"], ["plus", "+", "MEM", '"']],
  [["on", "ON", "OFF"], ["0", "0", "CATALOG", "⎵"], ["point", "·", "i", ":"], ["sign", "(-)", "ANS", "?"], ["enter", "ENTER", "ENTRY", "SOLVE"]],
];

const ADVANCED: readonly Row[] = [
  [["f1", "F1", "F6", "", "Y="], ["f2", "F2", "F7", "", "WINDOW"], ["f3", "F3", "F8", "", "GRAPH"], ["f4", "F4", "", "", "TblSet"], ["f5", "F5", "", "", "TABLE"]],
  [["second", "2nd", "", "", "CUT"], ["shift", "↑", "", "", "COPY"], ["escape", "ESC", "QUIT", "", "PASTE"]],
  [["diamond", "◆"], ["alpha", "alpha", "a-lock"], ["apps", "APPS", "↔"]],
  [["home", "HOME", "CUSTOM"], ["mode", "MODE", "▶", "", "_"], ["catalog", "CATALOG", "i", "", "∞"], ["backspace", "←", "INS", "", "DEL"], ["clear", "CLEAR"]],
  [["x", "X", "LN", "", "e^x"], ["y", "Y", "SIN", "", "SIN^-1"], ["z", "Z", "COS", "", "COS^-1"], ["t", "T", "TAN", "", "TAN^-1"], ["power", "∧", "π", "", "θ"]],
  [["equal", "=", "/", "A"], ["open", "(", "{", "B"], ["close", ")", "}", "C"], ["comma", ",", "[", "D"], ["divide", "÷", "]", "E"]],
  [["bar", "∣", "°", "F"], ["7", "7", "∫", "G"], ["8", "8", "d", "H"], ["9", "9", ";", "I"], ["multiply", "×", "√", "J"]],
  [["ee", "EE", "∠", "K"], ["4", "4", ":", "L"], ["5", "5", "MATH", "M"], ["6", "6", "MEM", "N"], ["minus", "-", "VAR-LINK", "O"]],
  [["store", "STO▶", "RCL", "P"], ["1", "1", '"', "Q"], ["2", "2", "∖", "R"], ["3", "3", "UNITS", "S"], ["plus", "+", "CHAR", "U"]],
  [["on", "ON", "OFF"], ["0", "0", "<", "V"], ["point", "·", ">", "W"], ["sign", "(-)", "ANS", "⎵"], ["enter", "ENTER", "ENTRY", "", "≈"]],
];

const ARROWS = [["up", "▲"], ["down", "▼"], ["left", "◀"], ["right", "▶"]] as const;

/** The inside edge of an opening, from its rim down to the floor. */
export function lining(rings: readonly (readonly Point[])[], depths: readonly number[]) {
  return surface(rings.map((ring, i) => atDepth([...ring, ring[0]], depths[i])), 40);
}

export function controls(model: Graphing) {
  const first = model === "ti-81";
  const advanced = model === "ti-89";
  const silver = model === "ti-83-plus-silver-edition";
  const rows = first ? FIRST : advanced ? ADVANCED : PLUS;
  const pitch = first ? 14.2 : 14.1;
  const heights = first ? [106.5, 90.8, 80.9, 70.9, 61, 51, 41, 31, 21, 11] :
    advanced ? [114.2, 98.6, 88.7, 78.7, 68.7, 58.7, 48.7, 38.7, 28.7, 18.8] :
    [114.3, 99.1, 89.1, 79.1, 69.1, 59.1, 49.1, 39.1, 29.1, 19.1];
  const secondInk = first ? "calc-ice" : advanced ? "calc-print-honey" : silver ? "calc-print-ochre" : "calc-print-goldleaf";
  const alphaInk = first ? "calc-ice" : advanced ? "calc-print-mauve" : silver ? "calc-print-lime" : "calc-print-mint";
  const accent = first ? "calc-cobalt" : advanced ? "calc-denim" : silver ? "calc-plum" : "calc-periwinkle";
  const digit = first ? "calc-blue-grey" : advanced ? "calc-granite" : silver ? "calc-frost" : "calc-pearl";
  const keys: CalculatorKey[] = [];
  const above: (Says & { x: number; y: number })[] = [];
  const dark: Material = first ? "calc-navy-panel" : advanced ? "calc-jet" : "calc-cap";
  const colours: Record<string, Material> = {
    dark, accent, digit,
    second: first ? "calc-sky-key" : silver ? "calc-ochre" : "calc-honey",
    alpha: first ? dark : advanced ? "calc-lilac" : silver ? "calc-lime" : "calc-mint",
  };
  const print = (word: string, high: number, thick: number, ink: Material, width: number): Says => {
    const xs = written(word, high, { gap: 0.14 }).flat().map(([x]) => x);
    return { word, high, thick, ink, gap: 0.14, narrow: Math.min(1, width / (Math.max(...xs) - Math.min(...xs))), fine: true };
  };
  for (const [j, row] of rows.entries()) {
    for (const [i, [name, word, second, alpha, diamond]] of row.entries()) {
      const x = (i - 2) * pitch;
      const y = heights[j];
      const number = j >= 6 && i > 0 && i < 4;
      const enter = name === "enter";
      const kind = name === "second" || name === "alpha" ? name : number ? "digit" :
        (j === 0 && !first) || (i === 4 && j >= 5) || (!first && name === "apps") || name === "escape" ? "accent" : "dark";
      const ink = name === "diamond" ? "calc-turquoise" : number && !first && !advanced ? "calc-print" : "calc-print-white";
      const high = name === "bar" || /^[+×÷·∧↑◆-]$/.test(word) ? 3.6 : number ? 3.1 : !j ? 1.9 : 2.25;
      const w = first ? 11.6 : number ? 11.7 : 11.3;
      const h = !j ? 4.7 : enter ? 7.7 : number && !first ? 7.1 : 6.1;
      const top = print(word, high, number ? 0.48 : 0.35, ink, w - 1.8);
      keys.push({ name, kind, x, y: y - (enter ? 0.8 : 0), w, h, top });
      const left = x - 6.1;
      const right = x + 6.1;
      const paired = alpha || diamond;
      const side = diamond ? "calc-turquoise" : alphaInk;
      const other = diamond || alpha;
      const wide = other && other.length > 1;
      const line = y + (j === 0 ? 5.5 : 5.1);
      if (second) above.push({ ...print(second, 1.65, 0.28, secondInk, wide ? 5.6 : paired ? 9.5 : 11.5), x: left, y: line, side: -1 });
      if (other) above.push({ ...print(other, 1.65, 0.28, side, wide && second ? 6.2 : 11.5), x: right, y: line, side: 1 });
    }
  }

  const px = first ? 22 : 21.9;
  const py = first ? 88.8 : advanced ? 96.4 : 96.7;
  for (const [name, word] of ARROWS) {
    const vertical = name === "up" || name === "down";
    const offset = vertical ? (first ? 8 : 7.5) : (first ? 10.6 : 9.9);
    const x = px + (vertical ? 0 : name === "right" ? offset : -offset);
    const y = py + (vertical ? name === "up" ? offset : -offset : 0);
    const long = first ? 10.6 : vertical ? 13.6 : 13;
    const short = first ? 5.8 : 7.3;
    keys.push({ name, kind: "accent", x, y, w: vertical ? long : short, h: vertical ? short : long,
      top: print(word, first ? 2.65 : 3.1, 0.53, "calc-print-white", 4.5) });
  }

  const outline = (key: CalculatorKey, plain = false): Point[] => {
    const { w, h, name } = key;
    if (plain) return roundRect(w, h, 0);
    if (!first && ARROWS.some(([arrow]) => arrow === name)) {
      return circle(1, 12).map(([x, y]): Point => [x * w / 2, y * h / 2]);
    }
    const round = first ? 0.95 : Math.min(h / 2 - 0.3, 2.6);
    return roundRect(w, h, round, !first && key.kind === "digit" ? 2 : 1);
  };
  const cap = (mat: Material): CapKind => ({
    mat, well: 0, travel: 0.9, bright: true, crease: 85,
    shape: { height: 3, inset: [0.45, 0.45, 0.45], dish: 0 },
    made: (key, plain) => {
      const base = outline(key, plain);
      const top = inset(base, 0.48);
      return skin(plain ? [atDepth(base, 0), atDepth(top, 3)] :
        [atDepth(base, 0), atDepth(base, 2.5), atDepth(top, 3)], 48, [false, true]);
    },
  });
  const kinds = Object.fromEntries(Object.entries(colours).map(([name, mat]) => [name, cap(mat)]));
  const holes = keys.map((key) => inset(outline(key), -0.32).map(([x, y]): Point => [x + key.x, y + key.y]));
  const wells = holes.map((hole, i) => {
    const z = i < 5 ? (advanced || silver ? -0.24 : -0.62) : 0;
    const floor = hole.map((): Point => [keys[i].x, keys[i].y]);
    return lining([hole, floor], [z, -1.1]);
  });
  const fine = { only: "mesh", weight: 0 } as const;
  const pieces = [
    ...wells.map((mesh) => solid("hole", mesh, undefined, fine)),
    ...keypad(keys, kinds, facing.front(0, 0, -1.1)),
    ...words(above, facing.front(0, 0, 0.02)),
  ];
  if (!first) {
    const centre = facing.front(px, py, 0.02);
    const sun = circle(1.65, 8, -2.8);
    const light: Point[][] = [[...sun, sun[0]], [[-2.8, 2.3], [-2.8, 4]], [[-2.8, -2.3], [-2.8, -4]]];
    const bars: Point[][] = [];
    for (const sign of [-1, 1]) {
      for (const [y, half] of [[1.2, 1.4], [1.85, 1.4], [2.5, 1.4], [3.15, 0.9], [3.8, 0.35]]) {
        bars.push([[2.8 - half, y * sign], [2.8 + half, y * sign]]);
      }
    }
    pieces.push(strokes(secondInk, light, 0.36, centre, fine), strokes(advanced ? "calc-turquoise" : alphaInk, bars, 0.36, centre, fine));
  }
  if (advanced) {
    for (const [x, y, ink] of [[-pitch, heights[1], "calc-print-white"], [-2 * pitch, heights[2], "calc-turquoise"]] as const) {
      const border = roundRect(9.2, 4.6, 1.5, 2);
      pieces.push(strokes(ink, [[...border, border[0]]], 0.35, facing.front(x, y, 1.9), {
        ...fine, press: { names: [x === -pitch ? "shift" : "diamond"], travel: 0.9 },
      }));
    }
    const mark = circle(1.2, 8);
    pieces.push(strokes("calc-turquoise", [
      [...mark, mark[0]], [[-0.8, 0], [0.8, 0]],
      [[-1.7, 5], [0, 5], [0, 1.5]], [[-1.7, -5], [0, -5], [0, -1.5]],
    ], 0.3, facing.front(35.3, 33.7, 0.02), fine));
  }
  return { holes, pieces };
}
