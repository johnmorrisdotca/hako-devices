// The two graphing calculators of 1996 and 2004, standing up with the face on z = 0: a big screen in a pale surround, a row of keys under it, the four arrow keys, and rows of five keys on a case that
// swells to a round foot. The places on the fronts follow photographs taken straight on; the backs of the first are measured in proportion only.
import * as THREE from "three";
import type { Material } from "../kit.ts";
import { bar, circle, facing, type Gadget, type Point, pushed, sheet, stud } from "../solid.ts";
import { bothHalves, drawnIn, moulded, mouldedBand } from "./calculator-body.ts";
import { type CalculatorKey, type CapKind, flats, framed, keypad, type Says, spot, strokes, words } from "./calculator-parts.ts";
import { seam } from "./parts.ts";

type Placed = Says & { x: number; y: number };
/** A key: its name when it is pressed, what is on it, its kind, and the second and the letter over it. */
type KeyRow = readonly (readonly [string, string, string, string?, string?])[];

/** Two axes with their marks and a wave, drawn on a screen `w` by `h` about its middle. */
function graph(w: number, h: number): { lines: Point[][]; marks: Point[][] } {
  const [tx, ty] = [w / 20, h / 13];
  const wave = Array.from({ length: 49 }, (_, i): Point => [(i / 24 - 1) * (w / 2), Math.sin((i / 24 - 1) * Math.PI * 1.5) * ty * 3.6]);
  const bowl = Array.from({ length: 21 }, (_, i): Point => [(i / 10 - 1) * tx * 3.4, (i / 10 - 1) ** 2 * ty * 8.6 - ty * 3]);
  return {
    lines: [[[-w / 2, 0], [w / 2, 0]], [[0, -h / 2], [0, h / 2]], wave, bowl],
    marks: [
      ...Array.from({ length: 19 }, (_, i): Point[] => [[(i - 9) * tx, -0.5], [(i - 9) * tx, 0.5]]),
      ...Array.from({ length: 11 }, (_, i): Point[] => [[-0.5, (i - 5) * ty], [0.5, (i - 5) * ty]]),
    ],
  };
}

const ARROWS: readonly (readonly [string, number])[] = [["right", 0], ["up", 90], ["left", 180], ["down", 270]];
const turned = (points: readonly Point[], degrees: number): Point[] => {
  const [c, s] = [Math.cos((degrees * Math.PI) / 180), Math.sin((degrees * Math.PI) / 180)];
  return points.map(([x, y]) => [x * c - y * s, x * s + y * c]);
};
/** A cap of its own outline, about its middle. */
const capOf = (outline: readonly Point[], height: number, edge: number, plain: boolean) => {
  const made = pushed("calc-key", outline, height, plain ? 0 : edge, undefined, {}, 2);
  return made.mesh;
};

/** The TI-83 of 1996: 182 by 81 by 20 mm (Datamath Calculator Museum). */
export function ti83(): Gadget {
  const outline = bothHalves([[0, 0], [11, 0.4], [21, 1.6], [29.4, 4.2], [33.6, 6.8], [36.6, 10], [38.3, 14.6], [39.2, 22.8], [39.8, 40], [40.3, 70], [40.5, 100], [40.3, 125], [39.8, 150], [39.3, 172], [39, 177], [37.8, 179.4], [35.6, 180.4], [24, 181.3], [12, 181.8], [0, 182]]);
  const drawn = bothHalves([[0, 0], [21, 1.6], [33.6, 6.8], [38.3, 14.6], [39.8, 40], [40.5, 100], [39.3, 172], [37.8, 179.4], [24, 181.3], [0, 182]]);
  const COLS = [-28.2, -14.1, 0, 14.1, 28.2];
  const ROWS = [99.4, 89.3, 79.2, 69.1, 59, 48.8, 38.5, 28.3, 17.9];
  const top: KeyRow = [["y-equal", "Y=", "violet", "STAT PLOT"], ["window", "WINDOW", "violet", "TBLSET"], ["zoom", "ZOOM", "violet", "FORMAT"], ["trace", "TRACE", "violet", "CALC"], ["graph", "GRAPH", "violet", "TABLE"]];
  const rows: readonly KeyRow[] = [
    [["second", "2nd", "yellow"], ["mode", "MODE", "black", "QUIT"], ["delete", "DEL", "black", "INS"]],
    [["alpha", "ALPHA", "green", "A-LOCK"], ["variable", "X,T,θ,n", "black", "LINK"], ["statistics", "STAT", "black", "LIST"]],
    [["math", "MATH", "black", "TEST", "A"], ["matrix", "MATRX", "black", "ANGLE", "B"], ["program", "PRGM", "black", "DRAW", "C"], ["variables", "VARS", "black", "DISTR"], ["clear", "CLEAR", "black"]],
    [["reciprocal", "x^-1", "black", "FINANCE", "D"], ["sin", "SIN", "black", "SIN^-1", "E"], ["cos", "COS", "black", "COS^-1", "F"], ["tan", "TAN", "black", "TAN^-1", "G"], ["power", "∧", "black", "π", "H"]],
    [["square", "x^2", "black", "√", "I"], ["comma", ",", "black", "EE", "J"], ["open", "(", "black", "{", "K"], ["close", ")", "black", "}", "L"], ["divide", "÷", "violet", "e", "M"]],
    [["log", "LOG", "black", "10^x", "N"], ["7", "7", "stone", "u", "O"], ["8", "8", "stone", "v", "P"], ["9", "9", "stone", "w", "Q"], ["multiply", "×", "violet", "[", "R"]],
    [["ln", "LN", "black", "e^x", "S"], ["4", "4", "stone", "L4", "T"], ["5", "5", "stone", "L5", "U"], ["6", "6", "stone", "L6", "V"], ["minus", "-", "violet", "]", "W"]],
    [["store", "STO→", "black", "RCL", "X"], ["1", "1", "stone", "L1", "Y"], ["2", "2", "stone", "L2", "Z"], ["3", "3", "stone", "L3", "θ"], ["plus", "+", "violet", "MEM", '"']],
    [["on", "ON", "black", "OFF"], ["0", "0", "stone", "CATALOG", "⎵"], ["point", "·", "stone", "i", ":"], ["sign", "(-)", "stone", "ANS", "?"], ["enter", "ENTER", "violet", "ENTRY", "SOLVE"]],
  ];
  const on = (word: string): Says => ({ word, high: /^[+×÷·,∧-]$/.test(word) ? 3.4 : /^[0-9]$/.test(word) ? 2.8 : 2.1, thick: 0.44, ink: "calc-print-white", narrow: word.length > 4 ? 0.82 : 0.95 });
  const over: Placed[] = top.map(([, , , word = ""], i) => ({ word, high: 1.75, thick: 0.29, ink: "calc-print-yellow", fine: true, narrow: 0.88, x: COLS[i], y: 119.4 }));
  const keys: CalculatorKey[] = top.map(([name, word, kind], i) => ({ name, kind, x: COLS[i], y: 115.7, w: 11, h: 4.1, top: { ...on(word), high: 1.8 } }));
  for (const [j, row] of rows.entries())
    for (const [i, [name, word, kind, second, letter]] of row.entries()) {
      const enter = name === "enter";
      keys.push({ name, kind, x: COLS[i], y: ROWS[j] - (enter ? 0.9 : 0), w: 11, h: enter ? 7.3 : 5.7, top: on(word) });
      const wide = enter || second === "CATALOG" || second === "FINANCE";
      if (second) over.push({ word: second, high: 1.75, thick: 0.29, ink: "calc-print-yellow", fine: true, narrow: wide ? 0.72 : 0.9, side: -1, x: COLS[i] - (wide ? 6.3 : 5.5), y: ROWS[j] + 4.8 });
      if (letter) over.push({ word: letter, high: 1.75, thick: 0.29, ink: "calc-print-green", fine: true, narrow: enter ? 0.72 : 0.9, side: 1, x: COLS[i] + (enter ? 6.4 : 5), y: ROWS[j] + 4.8 });
    }
  // how high the keys stand is measured from a slanted photograph; how far they go down is an estimate
  const cap = (mat: Material, round = 1.4): CapKind => ({ mat, shape: { height: 1.9, inset: [0.45, 0.45, 0.45], round, dish: 0 }, well: 0.3, travel: 0.9, bright: true });
  const PAD: Point = [22, 97.1];
  const lens = (out: number, wide: number, deep: number): Point[] => [[deep, -wide * 0.5], [deep + 2.6, -wide * 0.97], [out * 0.88, -wide], [out * 0.97, -wide * 0.55], [out, 0], [out * 0.97, wide * 0.55], [out * 0.88, wide], [deep + 2.6, wide * 0.97], [deep, wide * 0.5], [deep + 0.7, 0]];
  const arrow = (name: string) => {
    const degrees = ARROWS.find(([each]) => each === name)?.[1] ?? 0;
    return turned(degrees % 180 ? lens(10.9, 6.8, 5) : lens(13.6, 6.1, 7), degrees);
  };
  const pads: CalculatorKey[] = ARROWS.map(([name]) => ({ name, kind: "arrow", x: PAD[0], y: PAD[1], w: 1, h: 1 }));
  const kinds: Record<string, CapKind> = {
    black: cap("calc-cap"),
    violet: cap("calc-violet"),
    stone: cap("calc-stone"),
    yellow: cap("calc-yellow"),
    green: cap("calc-green"),
    arrow: { ...cap("calc-violet"), well: 0, made: (key, plain) => capOf(arrow(key.name).filter((_, i) => !plain || i % 2 === 0 || i === 1 || i === 7), 1.9, 0.6, plain) },
  };
  const front = (x: number, y: number, out = 0) => facing.front(x, y, out);
  const DEEP = 17.9;
  const back = facing.back(0, 0, -DEEP);
  const inner = drawnIn(outline, 2.2);
  const curve: Point[] = [[-37.9, 111.6], [-24, 111.1], [-12, 109.9], [0, 109.4], [12, 109.9], [24, 111.1], [37.9, 111.6]];
  const [SX, SY] = [0, 149.3];
  const tip = (degrees: number, far: number): Point[] => turned([[far - 1, -1.7], [far + 1, 0], [far - 1, 1.7], [far - 1, -1.7]], degrees).map(([x, y]): Point => [x + PAD[0], y + PAD[1]]);
  return {
    pieces: [
      moulded("calc-charcoal", outline, [[2.2, 0], [1, 0.45], [0.3, 1.4], [0, 3], [0, 8.6], [0.35, 8.7], [0.35, 9.1], [0, 9.2], [0.3, 12.5], [1.6, 15.8], [3.6, 17.5], [5.4, DEEP]], { groove: [5, 6], drawn }),
      mouldedBand(drawn, 8.6),
      sheet("calc-charcoal", inner, front(0, 0), { lift: 0, weight: 0 }),
      // the upper part of the face is darker, down to a curved seam
      sheet("calc-coal", [...curve, ...inner.filter(([x, y]) => x > 0 && y > 112), ...inner.filter(([x, y]) => x <= 0 && y > 112)], front(0, 0), { lift: 0.05, weight: 0 }),
      seam(curve, 0.5, front(0, 0, 0.06), { weight: 0.4 }),
      // the screen: a pale surround with a sunken window
      framed("calc-surround", [[-34.4, 126], [34.4, 126], [35.1, 177.6], [18, 178.6], [0, 178.9], [-18, 178.6], [-35.1, 177.6]], spot(SX, SY, 63.2, 39.6, 0.5), 0.9, front(0, 0), { tint: true, weight: 0.6 }),
      sheet("calc-screen", spot(SX, SY, 63.4, 39.8, 0.4), front(0, 0), { lift: 0.12, weight: 0, tint: true }),
      strokes("calc-screen-ink", graph(58, 35).lines, 0.42, front(SX, SY, 0.14)),
      strokes("calc-screen-ink", graph(58, 35).marks, 0.42, front(SX, SY, 0.14), { only: "mesh" }),
      ...words(over, front(0, 0, 0.08)),
      ...keypad([...keys, ...pads], kinds, front(0, 0, 0.06)),
      flats("calc-print-white", ARROWS.map(([, degrees]) => tip(degrees, degrees % 180 ? 8.2 : 10.8)), front(0, 0, 1.96), { only: "mesh" }),
      // what stands between the arrow keys: the sign for the contrast, and lines that grow to an arrow over and under
      strokes("calc-print-yellow", [[...circle(1.7, 14), circle(1.7, 14)[0]].map(([x, y]): Point => [x + PAD[0] - 3, y + PAD[1]]), ...[1, -1].map((s): Point[] => [[PAD[0] - 3, PAD[1] + 2.6 * s], [PAD[0] - 3, PAD[1] + 4.4 * s]])], 0.32, front(0, 0, 0.08), { only: "mesh" }),
      flats("calc-print-yellow", [Array.from({ length: 9 }, (_, i): Point => [PAD[0] - 3 + Math.cos(Math.PI * (1 + i / 8)) * 1.7, PAD[1] + Math.sin(Math.PI * (1 + i / 8)) * 1.7])], front(0, 0, 0.02), { only: "mesh" }),
      strokes("calc-print-green", [1, -1].flatMap((s) => [[1.4, 1.5], [2.05, 1.5], [2.7, 1.5], [3.35, 0.9], [3.9, 0.3]].map(([y, half]): Point[] => [[PAD[0] + 2.8 - half, PAD[1] + y * s], [PAD[0] + 2.8 + half, PAD[1] + y * s]])), 0.36, front(0, 0, 0.08), { only: "mesh" }),
      bar("hole", 10.6, 0.7, 0.3, 0, front(COLS[0], 13.7), { weight: 0, only: "mesh" }),
      // the back: a strip for a name, a sunken plate, the door of the cells with its latch, four feet and the screws
      ...[spot(0, 167.5, 49.2, 9, 0.8), spot(0, 136.8, 49.6, 47.6, 0.8), [[-24.8, 94], [-24.8, 21.4], [-22.4, 19.6], [-12, 17.8], [0, 17.2], [12, 17.8], [22.4, 19.6], [24.8, 21.4], [24.8, 94]] as Point[]].map((points) => seam([...points, points[0]], 0.45, back, { weight: 0.5, only: "mesh" })),
      flats("hole", [[...Array.from({ length: 11 }, (_, i): Point => [Math.cos((i * Math.PI) / 10) * 10.7, 94.6 + Math.sin((i * Math.PI) / 10) * 10.2])]], back, { only: "mesh" }),
      bar("calc-coal", 17, 2.4, 0.8, 0.3, back.clone().multiply(new THREE.Matrix4().makeTranslation(0, 96.4, 0)), { weight: 0.4, only: "mesh" }),
      flats("hole", [[-34, 117], [34, 117], [-18.8, 13.3], [18.8, 13.3]].map(([x, y]) => circle(1.7, 14).map(([u, v]): Point => [u + x, v + y])), back, { only: "mesh" }),
      ...[-27.9, 27.9].map((x) => bar("rubber", 3.2, 10.6, 0.5, 0.2, back.clone().multiply(new THREE.Matrix4().makeTranslation(x, 25.5, 0)), { weight: 0.3, only: "mesh" })),
      // the socket for the link cable in the foot
      stud("hole", 1.9, 0.2, 0, facing.bottom(0, 0.12, -10.6), { weight: 0.3, only: "mesh" }, 16),
    ],
  };
}
