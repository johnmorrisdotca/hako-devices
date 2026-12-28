// The slim scientific calculator of 1982 with a raised black head and a silver plate, standing up with its head's face on z = 0. No page gives its size: the places follow a CC BY 2.0 photograph, set square
// (its keys then stand in even rows and columns, which bears out the shape), and 75 by 152 by 20 mm is an estimate from its shape and the size of its keys.
import type { Vec3 } from "../kit.ts";
import { bar, circle, facing, type Gadget, place, type Point, pushed, sheet, solid, type SolidOptions, surface } from "../solid.ts";
import { band, type Ring, wedge } from "./calculator-body.ts";
import { digits } from "./calculator-letters.ts";
import { type CalculatorKey, type CapKind, flats, keypad, type Says, spot, strokes, words } from "./calculator-parts.ts";
import { seam } from "./parts.ts";

type Placed = Says & { x: number; y: number };

export function casioFx82(): Gadget {
  const [HEAD, STEP, FOOT] = [90, 87, 3.9];
  // how far the plate with the keys lies under the head's face: an estimate from a slanted photograph
  const LOW = 4;
  const sunk = (y: number) => (y >= HEAD ? 0 : y <= STEP ? LOW : (LOW * (HEAD - y)) / (HEAD - STEP));
  const BENDS = [2, FOOT, STEP, HEAD, 120, 144];
  const edge = (y: number) => (y >= HEAD ? 4.6 : y < 2 ? LOW + 3.4 : LOW + 1.3);
  const BACK = 19;
  const rings: Ring[] = [
    { half: (y) => (y >= HEAD ? 34.9 : 36), low: 3.2, high: 146.2, r: 0.6, deep: sunk },
    { half: 37.3, low: 0.4, high: 151.7, r: 2.2, deep: edge },
    { half: 37.3, low: 0.4, high: 151.7, r: 2.2, deep: 11 },
    { half: 37, low: 0.7, high: 151.4, r: 2, deep: 11.1 },
    { half: 37.5, low: 0, high: 152, r: 2.4, deep: 11.6 },
    { half: 37, low: 0.6, high: 151.4, r: 2.4, deep: BACK - 1.6 },
    { half: 35.6, low: 2, high: 150, r: 2, deep: BACK },
  ];
  const head = (x: number, y: number, out = 0) => facing.front(x, y, out);
  const plate = (x: number, y: number, out = 0) => facing.front(x, y, out - LOW);
  const across = (mat: Parameters<typeof solid>[0], rows: readonly (readonly Vec3[])[], more: SolidOptions = {}) => solid(mat, surface(rows), place(), { weight: 0.5, ...more });
  const level = (half: number, y: number): Vec3[] => [[-half, y, -sunk(y)], [half, y, -sunk(y)]];
  const rounded = (y: number): Vec3[] => [[-37.35, y, -LOW - 1.3], [-36.9, y, -LOW - 0.5], [-36, y, -LOW + 0.03], [36, y, -LOW + 0.03], [36.9, y, -LOW - 0.5], [37.35, y, -LOW - 1.3]];

  const SMALL = [-27.3, -16.4, -5.5, 5.4, 16.3, 27.2];
  const LARGE = [-26.7, -13.4, 0, 13.3, 26.5];
  const HIGH = [80, 69.3, 58.5];
  const WIDE = [45.5, 34.2, 22.9, 11.6];
  const names = [["inverse", "drg", "eng", "log", "ln", "power"], ["sign", "root", "degrees", "sin", "cos", "tan"], ["reciprocal", "exchange", "open", "close", "memory-in", "memory-recall"]];
  const keys = names.flatMap((row, j) => row.map((name, i): CalculatorKey => ({ name, kind: "bone", x: SMALL[i], y: HIGH[j], w: 7, h: 4.8 })));
  const large: readonly (readonly [string, string])[][] = [[["7", "7"], ["8", "8"], ["9", "9"], ["clear", "C"], ["on", "AC"]], [["4", "4"], ["5", "5"], ["6", "6"], ["multiply", "×"], ["divide", "÷"]], [["1", "1"], ["2", "2"], ["3", "3"], ["plus", "+"], ["minus", "-"]], [["0", "0"], ["point", "·"], ["exponent", "EXP"], ["equal", "="], ["memory-plus", "M+"]]];
  for (const [j, row] of large.entries())
    for (const [i, [name, word]] of row.entries()) {
      const dark = i < 3 && name !== "exponent";
      keys.push({ name, kind: dark ? "black" : "slate", x: LARGE[i], y: WIDE[j], w: 8.7, h: 7.2, top: { word, high: word.length > 2 ? 2.3 : 2.8, thick: 0.5, ink: name === "clear" || name === "on" ? "calc-print-orange" : "calc-print-white" } });
    }
  // the caps stand as high as a slanted photograph shows; how far they go down is an estimate
  const cap = (mat: CapKind["mat"], height: number, more: Partial<CapKind> = {}): CapKind => ({ mat, shape: { height, inset: [0.35, 0.35, 0.35], round: 0.7, dish: 0 }, well: 0.55, travel: 1.2, ...more });
  const kinds = { bone: cap("calc-bone", 2.6, { bright: true }), black: cap("calc-cap", 3), slate: cap("calc-slate", 3) };

  const [DARK, RED, BLUE] = ["calc-print", "calc-print-red", "calc-print-azure"] as const;
  const over = (word: string, ink: Says["ink"], x: number, y: number, more: Partial<Says> = {}): Placed => ({ word, high: 1.7, thick: 0.28, ink, x, y, ...(ink === BLUE || more.high ? { fine: true } : {}), ...more });
  const above = (i: number, j: number, word: string, red?: string, at = -2.1, to = 2.6): Placed[] => (red ? [over(word, DARK, SMALL[i] + at, HIGH[j] + 4.5), over(red, RED, SMALL[i] + to, HIGH[j] + 4.5)] : [over(word, DARK, SMALL[i], HIGH[j] + 4.5)]);
  const said: Placed[] = [
    over("INV", RED, SMALL[0], HIGH[0] + 4.5), over("SD", BLUE, -21.9, HIGH[0] + 4.7, { high: 1.5 }), ...above(1, 0, "D·R·G"), ...above(2, 0, "ENG", "←", -1.4, 3), ...above(3, 0, "log", "10^x"), ...above(4, 0, "ln", "e^x"), ...above(5, 0, "x^y", "x^1/y"),
    ...above(0, 1, "+/-", "^3|√", -2, 2.6), ...above(1, 1, "√", "x^2"), ...above(2, 1, "^o|'\"", "←", -1.8, 2.6), ...above(3, 1, "sin", "^-1", -0.8, 2.3), ...above(4, 1, "cos", "^-1", -0.8, 2.3), ...above(5, 1, "tan", "^-1", -0.8, 2.3),
    ...above(0, 2, "1/x", "x!"), ...above(1, 2, "X⇄Y", "M", -1.2, 3.2), over("[(---6---)]", DARK, 0, HIGH[2] + 4.5), ...above(4, 2, "M in"), ...above(5, 2, "MR"),
    ...["Σx^2", "Σx", "n", "¯", "σn", "σn-1"].map((word, i) => over(word, BLUE, SMALL[i], 54)),
    over("ON", DARK, 33.6, WIDE[0], { narrow: 0.8 }), over("π", DARK, 0, WIDE[3] - 5.4), over("SAC", RED, LARGE[4], WIDE[0] - 5.3, { high: 1.4 }), over("R→P", RED, LARGE[3], WIDE[2] + 5.4, { high: 1.4 }), over("P→R", RED, LARGE[4], WIDE[2] + 5.4, { high: 1.4 }),
    over("M-", RED, LARGE[4], WIDE[3] + 5.3, { high: 1.4 }), over("x", BLUE, LARGE[4] - 2.4, WIDE[3] - 5.3, { high: 1.5 }), over("DEL", RED, LARGE[4] + 0.9, WIDE[3] - 5.3, { high: 1.4 }),
  ];
  const [r1, r2, r3, end] = [85.4, 75.4, 64.6, 52.8];
  const rules: Point[][] = [
    [[-31.9, r2], [31.9, r2]], [[-31.9, r3], [31.9, r3]], [[-21.9, r2], [-21.9, end]], [[-10.9, r1], [-10.9, end]], [[0, r1], [0, r3]], [[10.9, r1], [10.9, end]], [[21.8, r1], [21.8, end]],
  ];
  const rear = facing.back(0, 0, -BACK - 0.02);
  return {
    pieces: [
      wedge("calc-soot", rings, BENDS, { groove: [2, 3] }),
      band([{ ...rings[4], deep: 10.9 }, { ...rings[4], deep: 11.7 }], BENDS),
      // the head's face, the step under it, and the foot
      sheet("calc-soot", spot(0, (HEAD + 146.2) / 2, 69.8, 146.2 - HEAD), head(0, 0), { lift: 0, weight: 0.5 }),
      across("calc-soot", [level(36, STEP), level(34.9, HEAD)]),
      across("calc-soot", [level(36, 3.2), level(36, FOOT)], { only: "mesh" }),
      sheet("calc-gloss", spot(0, 139.8, 69.8, 6.4), head(0, 0), { weight: 0, only: "mesh" }),
      sheet("calc-alu", [[16.2, 137.1], [29.6, 137.1], [31.2, 142.5], [17.8, 142.5]], head(0, 0), { lift: 0.1, weight: 0.3, tint: true }),
      strokes("calc-print-white", [[[-34.8, 142.8], [34.8, 142.8]], [[-34.8, 136.8], [34.8, 136.8]]], 0.28, head(0, 0, 0.05)),
      ...Array.from({ length: 12 }, (_, i) => bar("calc-soot", 69.6, 0.75, 0.45, 0.15, head(0, 121.8 + i * 1.24), { weight: 0.3, plain: true, group: "ribs" })),
      // the switch in its recess
      pushed("calc-gloss", spot(-26.9, 128.4, 11, 7.6, 0.3), 0.5, 0, head(0, 0), { weight: 0.4 }),
      flats("hole", [spot(-29.3, 128.4, 5.6, 7, 0.2)], head(0, 0, 0.46), { only: "mesh" }),
      bar("calc-slate", 5, 2.2, 0.55, 0.2, head(-29.3, 126.4, 0.45), { weight: 0.4 }),
      ...words([over("ON", "calc-slate", -23.9, 129.4, { high: 1.8, fine: true })], head(0, 0, 0.5)),
      // the window: a pane with a darker opening
      flats("hole", [spot(-0.6, 106, 63.6, 22.2, 0.8)], head(0, 0), { lift: 0.05 }),
      pushed("calc-glass", spot(-0.6, 106, 62.4, 21.2, 0.6), 0.35, 0.15, head(0, 0), { weight: 0.5, tint: true }),
      flats("calc-lcd-dim", [spot(-0.7, 104.4, 43.8, 12.8, 1.6)], head(0, 0, 0.32), { tint: true }),
      strokes("calc-lcd-black", digits("3.1415927", 6, 4.7, 0.1), 0.62, head(-16.6, 104.4, 0.4)),
      // the silver plate with its warm field
      across("calc-alu", [rounded(FOOT), rounded(STEP)], { tint: true, crease: 60 }),
      sheet("calc-taupe", spot(0, 69.1, 65.2, 33.7), plate(0, 0), { lift: 0.05, weight: 0, tint: true }),
      strokes(DARK, rules, 0.22, plate(0, 0, 0.04)),
      ...words(said, plate(0, 0, 0.06)),
      ...keypad(keys, kinds, plate(0, 0, 0.05)),
      // the back: the door over the two cells and a screw at each corner are estimates
      seam([...spot(0, 122, 62, 34, 1.5, 2), [31, 137.5]], 0.45, rear, { weight: 0.6 }),
      ...[0, 1, 2].map((k) => bar("calc-soot", 12, 0.7, 0.6, 0.2, rear.clone().multiply(place(0, 109 + k * 1.6, 0)), { weight: 0.3 })),
      flats("hole", [[-30, 6], [30, 6], [-30, 96], [30, 96]].map(([x, y]) => circle(2, 14).map(([u, v]): Point => [u + x, v + y])), rear, { only: "mesh" }),
    ],
  };
}
