// The slim calculators whose keys lie across: one case, with another plate and other keys on each. They lie on their backs, 128 by 79 by 15 mm.
// Places are x across and y away from the reader, from the middle, on photographs taken straight on that are in the public domain (CC0) or CC BY. How the thickness is shared is measured from slanted ones.
import { type DeviceState, placesOf, plugOf } from "../../moving.ts";
import { type Doored, doorOf, opens } from "../doors.ts";
import type { Material } from "../kit.ts";
import { type Lay, seated } from "../placing.ts";
import { bar, facing, type Gadget, place, type Point, pushed, sheet, stud } from "../solid.ts";
import { buttonCell } from "./batteries.ts";
import { digits } from "./calculator-letters.ts";
import { type CalculatorKey, type CapKind, framed, insetKeys, keypad, type Says, spot, strokes, words } from "./calculator-parts.ts";
import { body } from "./pocket-parts.ts";
import { fitted } from "./organiser-parts.ts";

/** A key: its name when it is pressed, what is on its top, on the slope of its front in blue, and on the plate over it in gold. */
type KeyRow = readonly (readonly [string, string, string?, string?])[];

interface Voyager {
  silver?: "classic" | "platinum";
  metal: Material;
  ledge: Material;
  line: Material;
  /** The ink of the tables on the back. */
  ink: Material;
  shown: string;
  /** Four rows of ten; the tall key of the last two rows is in the third. */
  rows: readonly KeyRow[];
  /** Words over a run of keys, with a line to each side: the word, the first and the last column, and the row. */
  over: readonly (readonly [string, number, number, number])[];
  /** The tables printed on the back, as lines. */
  tables: readonly (readonly Point[])[];
}

const box = (x0: number, y0: number, x1: number, y1: number): Point[] => [[x0, y0], [x1, y0], [x1, y1], [x0, y1], [x0, y0]];
const lineAt = (x0: number, x1: number, y: number): Point[] => [[x0, y], [x1, y]];

const FEET = [[-56, 27], [56, 27], [-56, -27], [56, -27]] as const;
// the signs of three small batteries, beside their door
const CELLS = [0, 5.8, 11.6].map((x): Point[] => [[x - 46.6, 9.2], [x - 43.6, 9.2], [x - 42.6, 10.6], [x - 42.6, 18.4], [x - 43.6, 19.8], [x - 46.6, 19.8], [x - 46.6, 9.2]]);

/** `own` names the machine whose three button cells sit behind a door that comes off; the others have the door drawn shut. */
function voyager({ metal, ledge, line, ink, shown, rows, over, tables, silver }: Voyager, own?: { key: string; state?: DeviceState }): Doored {
  const platinum = silver === "platinum";
  const upper: Material = platinum ? "calc-print-red" : "calc-print-gold";
  const col = (i: number) => -51.8 + 11.45 * i;
  const ROW = [7.65, -5.05, -17.75, -30.3];
  // the top of the case under the metal plate, and the sunken face of the keys
  const [HIGH, FACE] = [11.4, 11.2];
  const top = (x: number, y: number, out = 0) => facing.top(x, FACE + out, -y);
  const keys: CalculatorKey[] = [];
  const gold: (Says & { x: number; y: number })[] = [];
  for (const [j, row] of rows.entries())
    for (const [i, [name, word, below, above]] of row.entries()) {
      if (!name) continue;
      const tall = name === "enter";
      const coloured = name === "gold" || name === "blue";
      const says: Says = { word, high: tall ? 1.9 : /^[0-9]$/.test(word) ? 2.7 : 2.1, thick: 0.42, ink: coloured ? "calc-print" : "calc-print-white", narrow: 0.95, ...(tall ? { down: 2.5 } : {}) };
      if (silver) {
        says.fine = !tall && !coloured && word.length > 1;
        if (word.length > 3 && !tall) says.narrow = 0.76;
      }
      const slope: Says | undefined = below ? { word: below, high: 1.25, thick: 0.22, ink: "calc-print-sky", fine: true } : undefined;
      keys.push({ name, kind: coloured ? name : "black", x: col(i), y: tall ? (ROW[2] + ROW[3]) / 2 : ROW[j], w: 8, h: tall ? 19.4 : 6.8, top: says, slope });
      // from the drawing's side the keys stand before the words on the plate
      if (above) gold.push({ word: above, high: 1.4, thick: 0.24, ink: upper, fine: true, x: col(i), y: ROW[j] + 5.3 });
    }
  const brackets = over.flatMap(([word, i0, i1, j]): Point[][] => {
    const [x0, x1, y, mid] = [col(i0) - 4.3, col(i1) + 4.3, ROW[j] + 7.45, (col(i0) + col(i1)) / 2];
    const room = word.length * 0.58 + 0.8;
    gold.push({ word, high: 1.15, thick: 0.22, ink: upper, fine: true, x: mid, y });
    return [[[x0, y - 1.3], [x0, y], [mid - room, y]], [[mid + room, y], [x1, y], [x1, y - 1.3]]];
  });
  // the height of a key is measured from slanted photographs; how far it goes down is an estimate
  const cap = (mat: Material, bright = false): CapKind => ({ mat, shape: { height: 3.3, inset: [0.45, 2.8, 0.3], round: 0.7, dish: 0 }, well: 0.45, travel: 1.1, bright });
  const kinds = { black: cap("calc-cap"), gold: cap(platinum ? "button-red" : "calc-amber", true), blue: cap("calc-sky", true) };
  // the case seen from its right side: y away from the reader, and how high
  const profile: Point[] = [[-36.4, 0], [36.4, 0], [38.9, 2.2], [38.9, 9.4], [35.2, HIGH], [16.6, HIGH], [16.2, FACE], [-38.6, FACE], [-38.9, 10.8], [-38.9, 2.2]];
  const end: Point[] = [[-36.8, 0.1], [36.8, 0.1], [39.5, 2.4], [39.5, 9.9], [35.6, 12.3], [-38.7, 12.3], [-39.5, 11.5], [-39.5, 2.4]];
  const under = (x: number, y: number, out = 0) => facing.bottom(x, -out, -y).multiply(place(0, 0, 0, 0, 0, 180));
  const middle: Point[] = [[-49, -35.6], [49, -35.6], [49, -21], [62.6, -21], [62.6, 21.8], [44.8, 21.8], [44.8, 31.4], [-27, 31.4], [-27, 21.8], [-62.6, 21.8], [-62.6, -21], [-49, -21]];
  const [low, lowest] = [0.35, 0.6];
  // Cut the channel out of the back only in the span of the battery door.
  const channel: Point[] = [profile[0], [22.2, 0], [22.2, 11.5], [35.2, 11.5], ...profile.slice(5)];
  const model: Doored = {
    pieces: [
      ...(own ? [
        pushed("calc-shell", profile, 121, 0, facing.right(-60.5, low, 0), { weight: 1.6, crease: 24, only: "drawing" }),
        ...[[-60.5, 88], [48.1, 12.4]].map(([x, width]) => pushed("calc-shell", profile, width, 0, facing.right(x, low, 0), { weight: 1.6, crease: 24, only: "mesh" })),
        pushed("calc-shell", channel, 20.6, 0, facing.right(27.5, low, 0), { only: "mesh" }),
        ...[0, 1, 2].map(i => stud("steel", 3.2 - 0.5 * i, 0.8, 0, facing.left(48.1 - i * 0.8, 6, -29.4), { only: "mesh" }, 12)),
        stud("steel", 2.8, 1.2, 0, facing.right(27.5, 6, -29.4), { only: "mesh" }, 12),
        ...[-64, 60.3].map((x) => pushed("calc-shell", end, 3.7, 0.5, facing.right(x, low, 0), { weight: 1.2, crease: 24 })),
      ] : [
        pushed("calc-shell", profile, 121, silver ? 0.35 : 0, facing.right(-60.5, low, 0), { weight: 1.6, crease: 24 }),
        ...[-64, 60.3].map((x) => pushed("calc-shell", end, 3.7, silver ? 0.95 : 0.5, facing.right(x, low, 0), { weight: 1.2, crease: 24 })),
        ...(silver ? [-1, 1].map((side) => bar("hole", 0.45, 0.5, 77.5, 0.2, place(side * 63.85, 5.4, 0), { weight: 0.4 }, 1)) : []),
      ]),
      // the metal plate round the window, bent down behind it
      silver
        ? body(metal, spot(0, 26.2, 120.4, 17.6, 0.7), 0, 0.7, { holes: [spot(-10.8, 27.7, 67.4, 13.6, 0.8)], front: 0.3 }, facing.top(0, HIGH + low, 0), { tint: true, weight: 0.5 })
        : framed(metal, spot(0, 26.2, 120.4, 17.6), spot(-10.8, 27.7, 67.4, 13.6, 0.8), 0.7, facing.top(0, HIGH + low, 0), { tint: true }),
      bar(metal, 120.4, 4.5, 0.7, silver ? 0.3 : 0, facing.top(0, 10.35 + low, -36.95).multiply(place(0, 0, 0, -29, 0, 0)), { weight: 0.5, tint: true }),
      sheet(ledge, spot(-10.8, 27.7, 67.6, 13.8), facing.top(0, HIGH + low, 0), { weight: 0, lift: 0.04, tint: true }),
      pushed(shown ? "calc-lcd" : "black-glass", spot(-11.35, 27.35, 61.7, 12.5, 0.7), 0.25, 0.1, facing.top(0, HIGH + low, 0), { weight: 0.5, tint: true }),
      ...(shown ? [strokes("calc-lcd-ink", digits(shown, 4.9, 5.4, 0.12), 0.75, facing.top(-37.5, HIGH + low + 0.25, -28.2))] : []),
      // the line round the keys
      framed(line, spot(0, -11.55, 117.8, 52.7, 0.4), spot(0, -10.8, 116, 49.4, 0.3), silver ? 0.86 : 0.06, top(0, 0, low), { tint: true, weight: 0 }),
      strokes(upper, brackets, 0.22, top(0, 0, low + (silver ? 0.8 : 0.02)), silver ? { only: "mesh" } : {}),
      ...words(gold, top(0, 0, low + (silver ? 0.8 : 0.02))),
      ...(silver ? insetKeys(keys, kinds, "calc-slate", spot(0, -10.8, 116, 49.4, 0.3), top(0, 0, low)) : keypad(keys, kinds, top(0, 0, low))),
      // the back: a raised middle with its printing, four feet, and the ribbed door of the batteries
      pushed("calc-shell", middle, low + 0.1, 0, under(0, 0, 0).multiply(place(0, 0, -low - 0.1)), { weight: 0.6 }),
      ...FEET.map(([x, y]) => pushed("rubber", spot(x, y, 13.6, 8.8, 0.6), lowest, 0.2, under(0, 0, 0).multiply(place(0, 0, -lowest)), { weight: 0.4, only: "mesh" })),
      strokes(ink, [...CELLS, ...tables], 0.28, under(0, 0, 0), { only: "mesh" }),
    ],
  };
  const ribs = [
    framed("hole", spot(-37.8, 29.4, 20.6, 14.4, 0.4), spot(-37.8, 29.4, 20, 13.8, 0.2), 0.05, under(0, 0, 0).multiply(place(0, 0, -low)), { only: "mesh" }),
    ...[0, 1, 2, 3, 4, 5].map((k) => bar("calc-shell", 19, 0.5, 0.35, 0.1, under(0, 0).multiply(place(-37.8, 24 + k * 1.05, -low)), { weight: 0, only: "mesh" })),
  ];
  if (!own) return { ...model, pieces: [...model.pieces, ...ribs] };
  const { key, state } = own;
  const pieces = [
    pushed("calc-shell", spot(-37.8, 29.4, 20.4, 14.2, 0.4), 0.2, 0.05, under(0, 0, -0.2), { weight: 0.5 }, 1),
    ...ribs,
    ...[-1, 1].map(s => bar("calc-shell", 1.3, 0.65, 9, 0.1, place(37.8 + s * 9, 0.52, -29.4), { only: "mesh" }, 1)),
  ];
  if (opens(state, "battery")) model.doors = [{ ...doorOf(key, "battery", state, { pieces }), behind: true }];
  else model.pieces = [...model.pieces, ...pieces];
  const plug = plugOf("lr44-battery");
  if (plug) for (const [name, slot] of Object.entries(placesOf(key))) {
    fitted(model, seated(slot, plug), buttonCell("lr44", 16), name, state, key);
  }
  for (const part of model.doors ?? []) part.behind = true;
  return model;
}

const PAD = { f: ["gold", "f"], g: ["blue", "g"] } as const;

const hp12cTables: Voyager["tables"] = [box(-44.3, -21.2, -33.9, 3), lineAt(-44.3, -33.9, 0), box(-19.3, -31.6, 36.3, 27.7), [[-16, -31.6], [-16, 27.7]], ...[21.4, 12.6, 2.8, -5.6, -13.8, -21.8].map((y) => lineAt(-19.3, 36.3, y))];

/** The financial one, of 1981, with its gold plate. */
export const hp12c = (_lay?: Lay, state?: DeviceState): Doored =>
  voyager({
    metal: "calc-brass",
    ledge: "calc-brass-deep",
    line: "calc-bronze-line",
    ink: "calc-print-pale",
    shown: "0.00",
    rows: [
      [["n", "n", "12×", "AMORT"], ["i", "i", "12÷", "INT"], ["pv", "PV", "CFo", "NPV"], ["pmt", "PMT", "CFj", "RND"], ["fv", "FV", "Nj", "IRR"], ["sign", "CHS", "DATE"], ["7", "7", "BEG"], ["8", "8", "END"], ["9", "9", "MEM"], ["divide", "÷"]],
      [["power", "y^x", "√x", "PRICE"], ["reciprocal", "1/x", "e^x", "YTM"], ["percent-of-total", "%T", "LN", "SL"], ["percent-change", "Δ%", "FRAC", "SOYD"], ["percent", "%", "INTG", "DB"], ["exponent", "EEX", "ΔDYS"], ["4", "4", "D.MY"], ["5", "5", "M.DY"], ["6", "6", "¯w"], ["multiply", "×"]],
      [["run-stop", "R/S", "PSE", "P/R"], ["step", "SST", "BST", "Σ"], ["roll", "R↓", "GTO", "PRGM"], ["exchange", "x≷y", "x≤y", "FIN"], ["clear", "CLx", "x=0", "REG"], ["enter", "ENTER", "LSTx", "PREFIX"], ["1", "1", "¯,r"], ["2", "2", "ˆ,r"], ["3", "3", "n!"], ["minus", "-"]],
      [["on", "ON"], PAD.f, PAD.g, ["store", "STO"], ["recall", "RCL"], ["", ""], ["0", "0", "¯"], ["point", "·", "s"], ["sum", "Σ+", "Σ-"], ["plus", "+"]],
    ],
    over: [["BOND", 0, 1, 1], ["DEPRECIATION", 2, 4, 1], ["CLEAR", 1, 5, 2]],
    tables: hp12cTables,
  }, { key: "hp-12c", state });

const hp15cTables: Voyager["tables"] = [
      box(-25, 7.3, 9.3, 32), lineAt(-25, 9.3, 28.6), box(10.8, 20.1, 35.2, 32), ...[23.1, 26.1, 29.1].map((y) => lineAt(10.8, 35.2, y)),
      box(-56.7, -16.6, -43.6, 6), lineAt(-56.7, -43.6, 2.6), box(-42.1, -27.6, 9.1, 5.6), lineAt(-42.1, -18, 2.4), [[-34.8, -27.6], [-34.8, 5.6]], [[-24.8, -27.6], [-24.8, 5.6]], [[-18, -27.6], [-18, 5.6]],
      [[-13, -10], [5, 0]], [[-13, -10], [5, -10]], [[-13, -25], [6, -14]], [[-13, -25], [6, -25]],
      box(10.9, -23.8, 39.6, 18), box(39.6, -17.6, 60.4, 18), [[14, -23.8], [14, 14.6]], [[45.6, -17.6], [45.6, 18]], ...Array.from({ length: 11 }, (_, i) => lineAt(10.9, i > 9 ? 39.6 : 60.4, 14.6 - i * 3.2)),
    ];

/** The scientific one, of 1982, with its silver plate. */
export const hp15c = (_lay?: Lay, state?: DeviceState): Doored =>
  voyager({
    metal: "calc-steel",
    ledge: "calc-steel-deep",
    line: "calc-white-line",
    ink: "calc-white-line",
    shown: "0.0000",
    rows: [
      [["root", "√x", "x^2", "A"], ["exp", "e^x", "LN", "B"], ["power-of-ten", "10^x", "LOG", "C"], ["power", "y^x", "%", "D"], ["reciprocal", "1/x", "Δ%", "E"], ["sign", "CHS", "ABS", "MATRIX"], ["7", "7", "DEG", "FIX"], ["8", "8", "RAD", "SCI"], ["9", "9", "GRD", "ENG"], ["divide", "÷", "x≤y", "SOLVE"]],
      [["step", "SST", "BST", "LBL"], ["go-to", "GTO", "HYP^-1", "HYP"], ["sin", "SIN", "SIN^-1", "DIM"], ["cos", "COS", "COS^-1", "(i)"], ["tan", "TAN", "TAN^-1", "I"], ["exponent", "EEX", "π", "RESULT"], ["4", "4", "SF", "x≷"], ["5", "5", "CF", "DSE"], ["6", "6", "F?", "ISG"], ["multiply", "×", "x=0", "∫^y|x"]],
      [["run-stop", "R/S", "P/R", "PSE"], ["subroutine", "GSB", "RTN", "Σ"], ["roll", "R↓", "R↑", "PRGM"], ["exchange", "x≷y", "RND", "REG"], ["clear", "←", "CLx", "PREFIX"], ["enter", "ENTER", "LSTx", "RAN #"], ["1", "1", "→P", "→R"], ["2", "2", "→H", "→H.MS"], ["3", "3", "→DEG", "→RAD"], ["minus", "-", "TEST", "Re≷Im"]],
      [["on", "ON"], PAD.f, PAD.g, ["store", "STO", "INT", "FRAC"], ["recall", "RCL", "MEM", "USER"], ["", ""], ["0", "0", "¯", "x!"], ["point", "·", "s", "ˆ,r"], ["sum", "Σ+", "Σ-", "L.R."], ["plus", "+", "Cy,x", "Py,x"]],
    ],
    over: [["CLEAR", 1, 4, 2]],
    tables: hp15cTables,
  }, { key: "hp-15c", state });

const silverCase = {
  silver: "classic",
  metal: "calc-steel",
  ledge: "calc-steel-deep",
  line: "calc-white-line",
  ink: "calc-white-line",
  tables: hp15cTables,
} as const;

export const hp10c = (): Gadget =>
  voyager({
    ...silverCase,
    shown: "10.10101010",
    rows: [
      [
        ["root", "√x", "", "x^2"], ["exp", "e^x", "", "LN"], ["power-of-ten", "10^x", "", "LOG"],
        ["power", "y^x", "", "→H.MS"], ["reciprocal", "1/x", "", "→H"], ["sign", "CHS", "", "π"],
        ["7", "7", "", "FIX"], ["8", "8", "", "SCI"], ["9", "9", "", "ENG"], ["divide", "÷", "", "x≤y"],
      ],
      [
        ["percent", "%", "", "→R"], ["go-to", "GTO", "", "→P"], ["sin", "SIN", "", "SIN^-1"],
        ["cos", "COS", "", "COS^-1"], ["tan", "TAN", "", "TAN^-1"], ["exponent", "EEX", "", "n!"],
        ["4", "4", "", "DEG"], ["5", "5", "", "RAD"], ["6", "6", "", "GRD"], ["multiply", "×", "", "x=0"],
      ],
      [
        ["run-stop", "R/S", "", "PSE"], ["step", "SST", "", "BST"], ["roll", "R↓", "", "PRGM"],
        ["exchange", "x≷y", "", "REG"], ["clear", "CLx", "", "PREFIX"], ["enter", "ENTER", "", "LAST x"],
        ["1", "1", "", "¯,r"], ["2", "2", "", "ˆ,r"], ["3", "3", "", "L.R."], ["minus", "-", "", "→RAD"],
      ],
      [
        ["on", "ON"], PAD.f, ["program", "P/R", "", "MEM"], ["store", "STO", "", "INT"], ["recall", "RCL", "", "FRAC"],
        ["", ""], ["0", "0", "", "¯"], ["point", "·", "", "s"], ["sum", "Σ+", "", "Σ-"], ["plus", "+", "", "→DEG"],
      ],
    ],
    over: [["CLEAR", 2, 4, 2]],
  });

export const hp11c = (): Gadget =>
  voyager({
    ...silverCase,
    shown: "11.1111",
    rows: [
      [
        ["root", "√x", "x^2", "A"], ["exp", "e^x", "LN", "B"], ["power-of-ten", "10^x", "LOG", "C"],
        ["power", "y^x", "%", "D"], ["reciprocal", "1/x", "Δ%", "E"], ["sign", "CHS", "ABS", "π"],
        ["7", "7", "DEG", "FIX"], ["8", "8", "RAD", "SCI"], ["9", "9", "GRD", "ENG"], ["divide", "÷", "x<0", "x≤y"],
      ],
      [
        ["step", "SST", "BST", "LBL"], ["go-to", "GTO", "HYP^-1", "HYP"], ["sin", "SIN", "SIN^-1", "x≷(i)"],
        ["cos", "COS", "COS^-1", "(i)"], ["tan", "TAN", "TAN^-1", "I"], ["exponent", "EEX", "→P", "→R"],
        ["4", "4", "SF", "x≷I"], ["5", "5", "CF", "DSE"], ["6", "6", "F?", "ISG"], ["multiply", "×", "x>0", "x>y"],
      ],
      [
        ["run-stop", "R/S", "P/R", "PSE"], ["subroutine", "GSB", "RTN", "Σ"], ["roll", "R↓", "R↑", "PRGM"],
        ["exchange", "x≷y", "RND", "REG"], ["clear", "←", "CLx", "PREFIX"], ["enter", "ENTER", "LST x", "RAN #"],
        ["1", "1", "Cy,x", "Py,x"], ["2", "2", "→H", "→H.MS"], ["3", "3", "→DEG", "→RAD"], ["minus", "-", "x≠0", "x≠y"],
      ],
      [
        ["on", "ON"], PAD.f, PAD.g, ["store", "STO", "INT", "FRAC"], ["recall", "RCL", "MEM", "USER"],
        ["", ""], ["0", "0", "¯", "x!"], ["point", "·", "s", "ˆ,r"], ["sum", "Σ+", "Σ-", "L.R."], ["plus", "+", "x=0", "x=y"],
      ],
    ],
    over: [["CLEAR", 1, 4, 2]],
  });

export const hp16c = (): Gadget =>
  voyager({
    ...silverCase,
    shown: "",
    rows: [
      [
        ["a", "A", "LJ", "SL"], ["b", "B", "ASR", "SR"], ["c", "C", "RLC", "RL"], ["d", "D", "RRC", "RR"],
        ["e", "E", "RLCn", "RLn"], ["f", "F", "RRCn", "RRn"], ["7", "7", "#B", "MASKL"], ["8", "8", "ABS", "MASKR"],
        ["9", "9", "DBLR", "RMD"], ["divide", "÷", "DBL÷", "XOR"],
      ],
      [
        ["subroutine", "GSB", "RTN", "x≷(i)"], ["go-to", "GTO", "LBL", "x≷I"], ["hex", "HEX", "DSZ"],
        ["decimal", "DEC", "ISZ"], ["octal", "OCT", "√x"], ["binary", "BIN", "1/x"],
        ["4", "4", "SF", "SB"], ["5", "5", "CF", "CB"], ["6", "6", "F?", "B?"], ["multiply", "×", "DBL×", "AND"],
      ],
      [
        ["run-stop", "R/S", "P/R", "(i)"], ["step", "SST", "BST", "I"], ["roll", "R↓", "R↑", "PRGM"],
        ["exchange", "x≷y", "PSE", "REG"], ["clear", "BSP", "CLx", "PREFIX"], ["enter", "ENTER", "LST x", "WINDOW"],
        ["1", "1", "x≤y", "1'S"], ["2", "2", "x<0", "2'S"], ["3", "3", "x>y", "UNSGN"], ["minus", "-", "x>0", "NOT"],
      ],
      [
        ["on", "ON"], PAD.f, PAD.g, ["store", "STO", "<", "WSIZE"], ["recall", "RCL", ">", "FLOAT"], ["", ""],
        ["0", "0", "x≠y", "MEM"], ["point", "·", "x≠0", "STATUS"], ["sign", "CHS", "x=y", "EEX"], ["plus", "+", "x=0", "OR"],
      ],
    ],
    over: [["SHOW", 2, 5, 1], ["CLEAR", 2, 4, 2], ["SET COMPL", 6, 8, 2]],
  });

export const hp12cPlatinum = (): Gadget =>
  voyager({
    ...silverCase,
    silver: "platinum",
    metal: "visor-silver",
    ledge: "calc-alu",
    ink: "calc-print-pale",
    shown: "",
    rows: [
      [
        ["n", "n", "12×", "AMORT"], ["i", "i", "12÷", "INT"], ["pv", "PV", "CFo", "NPV"],
        ["pmt", "PMT", "CFj", "RND"], ["fv", "FV", "Nj", "IRR"], ["sign", "CHS", "DATE", "RPN"],
        ["7", "7", "BEG"], ["8", "8", "END"], ["9", "9", "MEM"], ["divide", "÷", "↶"],
      ],
      [
        ["power", "y^x", "√x", "PRICE"], ["reciprocal", "1/x", "e^x", "YTM"], ["percent-of-total", "%T", "LN", "SL"],
        ["percent-change", "Δ%", "FRAC", "SOYD"], ["percent", "%", "INTG", "DB"], ["exponent", "EEX", "ΔDYS", "ALG"],
        ["4", "4", "D.MY"], ["5", "5", "M.DY"], ["6", "6", "¯w"], ["multiply", "×", "x^2"],
      ],
      [
        ["run-stop", "R/S", "PSE", "P/R"], ["step", "SST", "BST", "Σ"], ["roll", "R↓", "GTO", "PRGM"],
        ["exchange", "x≷y", "x≤y", "FIN"], ["clear", "CLx", "x=0", "REG"], ["enter", "ENTER", "=", "PREFIX"],
        ["1", "1", "¯,r"], ["2", "2", "ˆ,r"], ["3", "3", "n!"], ["minus", "-", "←"],
      ],
      [
        ["on", "ON", "", "OFF"], PAD.f, PAD.g, ["store", "STO", "("], ["recall", "RCL", ")"], ["", ""],
        ["0", "0", "¯"], ["point", "·", "s"], ["sum", "Σ+", "Σ-"], ["plus", "+", "LST x"],
      ],
    ],
    over: [["BOND", 0, 1, 1], ["DEPRECIATION", 2, 4, 1], ["CLEAR", 1, 5, 2]],
    tables: hp12cTables,
  });
