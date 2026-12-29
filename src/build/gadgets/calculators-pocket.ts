import type { Material } from "../kit.ts";
import { bar, facing, type Gadget, type Piece, place, type Point, pushed, sheet, stud } from "../solid.ts";
import { band, type Ring, wedge } from "./calculator-body.ts";
import { digits } from "./calculator-letters.ts";
import { type CalculatorKey, type CapKind, framed, insetKeys, type Says, spot, strokes, words } from "./calculator-parts.ts";
import { seam } from "./parts.ts";
import { body, crossScrew } from "./pocket-parts.ts";

type Key = readonly [name: string, word: string, above?: string, below?: string, kind?: string];
interface Pocket {
  width: number;
  height: number;
  depth: number;
  case: Material;
  rows: readonly (readonly Key[])[];
  first: number;
  pitch: number;
  display: string;
  switches?: readonly (readonly [number, string, string, string])[];
  card?: boolean;
  lcd?: boolean;
  bracket?: number;
}

const cap = (mat: Material, bright = false): CapKind => ({
  mat, bright, well: 0, travel: 1.2,
  shape: { height: 3.6, round: 0.8, inset: [0.55, 2.25, 0.45], dish: 0 },
});
const kinds: Record<string, CapKind> = {
  black: cap("calc-key"),
  dark: cap("calc-slate"),
  grey: cap("calc-stone", true),
  cream: cap("calc-ivory", true),
  gold: cap("calc-yellow", true),
  blue: cap("calc-sky", true),
  mode: { ...cap("calc-key"), travel: 0.8, shape: { height: 2.2, round: 0.5, inset: [0.4, 0.5, 0.4] as const } },
};

function pocket(model: Pocket): Gadget {
  const { width, height, depth, rows, pitch, first, switches, card, lcd, bracket } = model;
  const half = width / 2;
  const compact = width === 68;
  const scale = width / 81;
  const rim = half - (compact ? 2.3 : 4.2);
  const foot = compact ? 5 : 6;
  const top = height - (compact ? 3.5 : 5);
  const window = top - (compact ? 14 : lcd ? 18 : 18.5);
  const deck = window - (lcd ? 10 : card ? 18 : compact ? 8.5 : 2);
  const face = facing.front(0, 0, -1.6);
  const ink = facing.front(0, 0, -0.8);
  const keys: CalculatorKey[] = [];
  const print: (Says & { x: number; y: number })[] = [];
  const rules: Point[][] = [];
  const rowY = (j: number) => first - j * pitch;
  for (const [j, row] of rows.entries()) {
    const pad = row.length === 4 && row[0][0] !== "enter";
    for (const [i, [name, word, above, below, kind = "black"]] of row.entries()) {
      const enter = name === "enter";
      const x = pad ? [-26.2, -11.5, 6.7, 25][i] * scale : (enter ? -1.5 : i + 3 - row.length) * 13.1 * scale;
      const y = rowY(j);
      const pale = kind === "grey" || kind === "cream";
      const high = (pad && word.length < 2 ? 3.2 : word.length > 3 && !enter ? 2 : 2.6) * scale;
      const w = (enter ? 21.2 : pad ? (i ? 10.2 : 6.9) : 8.8) * scale;
      keys.push({
        name, kind, x, y, w, h: (lcd ? 7.4 : 6.7) * scale,
        top: {
          word, high, thick: 0.37, narrow: word.length > 2 ? 0.84 : 1,
          ink: pale || kind === "gold" || kind === "blue" ? "calc-print" : "calc-print-white",
          fine: (word.length > 1 && !enter) || (card && enter),
        },
        slope: below ? { word: below, high: 1.4 * scale, thick: 0.22, narrow: 0.84, ink: "calc-print-sky", fine: true } : undefined,
      });
      if (above) print.push({
        word: above, x: enter && !card && !compact && !lcd ? -13.1 : x, y: y + pitch * 0.37,
        high: 1.95 * scale, thick: 0.28, narrow: 0.89, ink: "calc-print-gold", fine: true,
      });
    }
  }
  if (bracket !== undefined) {
    const y = rowY(bracket) + pitch * 0.59;
    const end = 30.5 * scale;
    print.push({ word: "CLEAR", x: 0, y, high: 1.35, thick: 0.23, ink: "calc-print-gold", fine: true });
    rules.push([[-end, y - 0.9], [-end, y], [-3.7, y]], [[3.7, y], [end, y], [end, y - 0.9]]);
  }

  const slope = lcd ? 0.04 : (depth - 17) / (height - 10);
  const back = (y: number) => depth - 2.2 - slope * Math.max(0, height - 10 - y) - Math.max(0, y - height + 8) ** 2 * 0.025;
  const join = (y: number) => back(y) * 0.55;
  const bend = (y: number) => Math.max(0, foot - y) * 1.4;
  const bends = [foot + 0.1, height - 11, height - 8];
  const rings: Ring[] = [
    { half: rim, low: 2, high: top, r: 1.7, deep: (y) => 1.6 + bend(y) },
    { half: rim + 0.6, low: 1.4, high: top + 0.6, r: 2.3, deep: (y) => 0.5 + bend(y) },
    { half: half - 1.3, low: 0.6, high: height - 1.2, r: 3.2, deep: (y) => 0.2 + bend(y) },
    { half, low: 0, high: height, r: 4.2, deep: (y) => 1.6 + bend(y) },
    { half, low: 0, high: height, r: 4.2, deep: (y) => Math.max(2 + bend(y), join(y) - 0.3) },
    { half: half - 0.45, low: 0.4, high: height - 0.4, r: 4.1, deep: join },
    { half, low: 0, high: height, r: 4.2, deep: (y) => join(y) + 0.4 },
    { half: half - 0.8, low: 0.9, high: height - 1, r: 4, deep: (y) => back(y) - 1.3 },
    { half: half - 2.2, low: 2.3, high: height - 2.4, r: 3.4, deep: back },
  ];
  const rear = (x: number, y: number) => place(x, y, -back(y), -Math.atan(slope) * 180 / Math.PI, 180);
  const pieces: Piece[] = [
    wedge(model.case, rings, bends, { groove: [1, 5], seg: 3 }),
    band([rings[4], { ...rings[4], deep: (y) => join(y) + 0.45 }], bends),
    // The sloping foot closes the gap below the keys.
    bar("calc-coal", 2 * rim, (foot - 2) * 1.72, 1, 0.4, place(0, (foot + 2) / 2, -1.6 - bend(2) / 2, 54), { weight: 0.5 }),
    bar("calc-gloss", 2 * rim - 3, 4.1, 0.65, 0.3, place(0, (foot + 2) / 2 - 0.55, -0.3 - bend(2) / 2, 54), { weight: 0.4 }),
    ...insetKeys(keys, kinds, "calc-charcoal", spot(0, (deck + foot) / 2, 2 * rim - 1.5, deck - foot, 0.8), face),
    ...words(print, ink),
    ...(rules.length ? [strokes("calc-print-gold", rules, 0.26, ink, { only: "mesh" })] : []),
    ...[-1, 1].map((side) => bar(lcd ? "calc-brass" : compact ? "calc-coal" : "calc-silver", 0.8, deck - foot, 0.8, 0.3, place(side * (rim - 0.4), (deck + foot) / 2, -1.2), { weight: 0.45, tint: true })),
    ...(!lcd ? [bar("calc-coal", 2 * rim, window - deck, 0.9, 0.4, place(0, (deck + window) / 2, -1.15), { weight: 0.5 })] : []),
  ];

  const paneY = (top + window) / 2;
  const pane = spot(0, paneY, 2 * rim - 4, top - window - 3, 0.9, 2);
  const frame = spot(0, paneY, 2 * rim, top - window, 1.4, 2);
  pieces.push(
    body(lcd ? "calc-slate" : "calc-garnet", frame, -1.6, -0.6, { holes: [pane], front: 0.35, ends: [false, true] }, place(), { weight: 0.65 }),
    pushed(lcd ? "calc-screen" : "calc-pane", pane, 0.45, 0.2, face, { weight: 0.5, tint: true }),
    strokes(lcd ? "calc-lcd-ink" : "led-digit", digits(model.display, lcd ? 5 : 4.2, 4.4), 0.55, facing.front(-rim + 7, paneY, -1.14)),
  );
  if (lcd) {
    pieces.push(
      ...words([{ word: "USER", high: 1.5, thick: 0.23, x: -22, y: paneY - 4.6, ink: "calc-lcd-ink" }], facing.front(0, 0, -1.14)),
      ...insetKeys(["ON", "USER", "PRGM", "ALPHA"].map((word, i): CalculatorKey => ({
        name: word.toLowerCase(), x: [-26, -13, 13, 26][i], y: deck + 5, w: 11, h: 4.7, kind: "mode",
        top: { word, high: 1.8, thick: 0.32, ink: "calc-print-white" },
      })), kinds, "calc-slate", spot(0, deck + 5, 2 * rim, 9.6, 1), face),
      bar("hole", 7, 3.6, 0.8, 0.35, place(0, deck + 5, -1.05), { weight: 0.4 }),
      bar("calc-key", 6.4, 2.5, 1, 0.4, place(0, deck + 5, -0.45), { weight: 0.4 }),
    );
  } else {
    const y = card ? window - 3.6 : compact ? window - 4.2 : deck - 4.5;
    if (!compact) pieces.push(bar("calc-silver", 2 * rim, 1.1, 1, 0.4, place(0, window, -0.8), { weight: 0.45, tint: true }));
    for (const [x, name, left, right] of switches ?? []) {
      const press = { names: [name], travel: 3.6 };
      const at = place(x - 1.8, y, -0.45, 0, -90);
      pieces.push(
        bar("hole", 10.8, 3.7, 0.9, 0.45, place(x, y, -1.1), { weight: 0.45 }),
        bar("calc-key", 2.3, 3.2, 6.5, 0.45, at, { press, weight: 0.5 }),
        ...[-2, -1, 0, 1, 2].map((n) => bar("calc-slate", 0.45, 3, 0.48, 0.18, at.clone().multiply(place(1.14, 0, n)), { press, only: "mesh" }, 1)),
        ...words([
          { word: left, x: x - (left.length > 4 ? 12 : 8.6), y, high: 1.8, thick: 0.29, ink: "calc-print-white", narrow: 0.8, fine: card },
          { word: right, x: x + 8.5, y, high: 1.8, thick: 0.29, ink: "calc-print-white", narrow: 0.8, fine: card },
        ], ink),
      );
    }
  }
  if (card) {
    const y = deck + 5.4;
    pieces.push(
      framed("calc-slate", spot(0, y, 2 * rim - 1, 10, 0.7), spot(0, y, 2 * rim - 4, 8, 0.5), 0.9, face),
      bar("calc-gloss", 2 * rim - 4, 8, 0.8, 0.3, place(0, y, -1.22), { weight: 0.45, only: "mesh" }),
      ...[-1, 1].map((side) => bar("hole", 11.3, 1.8, 1.4, 0.45, place(side * (half - 0.4), y, -7, 0, 90), { weight: 0.5, only: "mesh" })),
      ...words(["1/x", "√x", "y^x", "R↓", "x≷y"].map((word, i) => ({ word, x: (i - 2) * 13.1, y, ink: "calc-print-white" as const, high: 2.6, thick: 0.4, fine: true })), facing.front(0, 0, -0.82)),
    );
  }
  const split = height * 0.47;
  pieces.push(
    body(model.case, spot(0, 0, width * 0.62, height * 0.41, 2, 2), 0, 0.5, { front: 0.3 }, rear(0, split), { weight: 0.5, only: "mesh" }),
    seam([...spot(0, 0, width * 0.62, height * 0.41, 2, 2), [width * 0.31, -height * 0.205 + 2]], 0.5, rear(0, split), { weight: 0.5, only: "mesh" }),
    ...[-1.6, 0, 1.6].map((dy) => bar(model.case, 13, 0.75, 0.8, 0.3, rear(0, split + height * 0.17 + dy).multiply(place(0, 0, 0.6)), { only: "mesh" }, 1)),
    ...[-half + 10, half - 10].flatMap((x) => [12, height - 16].flatMap((y) => [
      stud("rubber", 3.5, 0.85, 0.3, rear(x, y), { only: "mesh" }, 12),
      ...crossScrew(rear(x, y === 12 ? 22 : height - 26), 1.2),
    ])),
  );
  if (!lcd) {
    pieces.push(
      sheet("hole", spot(0, 0, 15, 5.4, 1), facing.top(-half / 2, height, -depth * 0.62), { lift: 0.05 }),
      ...[-4.4, 0, 4.4].map((dx) => stud("gold", 0.8, 1, 0.2, facing.top(dx - half / 2, height - 1, -depth * 0.62), { only: "mesh" }, 10)),
    );
  }
  return { pieces };
}

const enter = "ENTER↑";
const inverse = ["SIN^-1", "COS^-1", "TAN^-1"] as const;
const shift: Key = ["shift", "f", "", "", "gold"];
const blue: Key = ["blue", "g", "", "", "blue"];
const power = ["power", "OFF", "ON"] as const;
const clear: Key = ["clear", "CLx", "CLEAR", "", "grey"];

// The four arithmetic rows share their spacing but each machine has its own
// functions above the keys and on the bevels.
function numbers(above: string[], below: string[], last: Key, style: "cream" | "black", operators: string = style): Key[][] {
  const names = ["minus", "7", "8", "9", "plus", "4", "5", "6", "multiply", "1", "2", "3", "divide", "0", "point"];
  const signs = "-789+456×123÷0·";
  return [0, 4, 8, 12].map((start) => {
    const row = names.slice(start, start + 4).map((name, i): Key => [
      name, signs[start + i], above[start + i], below[start + i], i ? style : operators,
    ]);
    if (start === 12) row.push(last);
    return row;
  });
}

export const hp45 = (): Gadget => pocket({
  width: 81, height: 150, depth: 33, case: "calc-soot", first: 110, pitch: 13.1,
  display: "3.141592654", switches: [[-18, ...power]],
  rows: [
    [["reciprocal", "1/x", "y^x", "", "dark"], ["ln", "ln", "log", "", "dark"], ["exp", "e^x", "10^x", "", "dark"], ["fix", "FIX", "SCI", "", "dark"], shift],
    [["square", "x^2", "√x"], ["polar", "→P", "→R"], ["sin", "SIN", inverse[0]], ["cos", "COS", inverse[1]], ["tan", "TAN", inverse[2]]],
    [["swap", "x≷y", "n!", "", "grey"], ["roll", "R↓", "¯,s", "", "grey"], ["store", "STO", "→D.MS", "", "grey"], ["recall", "RCL", "D.MS→", "", "grey"], ["percent", "%", "Δ%", "", "dark"]],
    [["enter", enter, "DEG", "", "grey"], ["chs", "CHS", "RAD", "", "grey"], ["eex", "EEX", "GRD", "", "grey"], clear],
    ...numbers(["", "cm/in", "kg/lb", "ltr/gal", "", "", "", "", "", "", "", "", "", "LAST x", "π"], [], ["sum", "Σ+", "Σ-", "", "cream"], "cream", "grey"),
  ],
});

export const hp65 = (): Gadget => pocket({
  width: 81, height: 150, depth: 36, case: "calc-umber", first: 101, pitch: 12.8,
  display: "0.00", switches: [[-19, ...power], [18, "program", "W/PRGM", "RUN"]], card: true, bracket: 3,
  rows: [
    ["A", "B", "C", "D", "E"].map((word): Key => [word.toLowerCase(), word]),
    [["display", "DSP", "", "x≠y"], ["goto", "GTO", "", "x≤y"], ["label", "LBL", "", "x=y"], ["return", "RTN", "", "x>y"], ["step", "SST"]],
    [shift, ["inverse", "f^-1", "", "", "gold"], ["store", "STO", "", "", "grey"], ["recall", "RCL", "", "", "grey"], blue],
    [["enter", enter, "PREFIX", "DEG", "grey"], ["chs", "CHS", "STK", "RAD", "grey"], ["eex", "EEX", "REG", "GRD", "grey"], ["clear", "CLx", "PRGM", "DEL", "grey"]],
    ...numbers(
      ["SF 1", "LN", "LOG", "√x", "TF 1", "SIN", "COS", "TAN", "SF 2", "R→P", "D.MS+", "→D.MS", "TF 2", "→OCT", "INT"],
      ["", "x≷y", "x>y", "x<y", "", "1/x", "x^2", "ABS", "", "STK", "π", "n!", "", "→DEC", "FRAC"],
      ["run", "R/S"], "cream", "grey",
    ),
  ],
});

export const hp25 = (): Gadget => pocket({
  width: 68, height: 130, depth: 30, case: "calc-cream", first: 95, pitch: 13,
  display: "25.", switches: [[-14, ...power], [14, "program", "PRGM", "RUN"]], bracket: 2,
  rows: [
    [["step", "SST", "FIX"], ["back", "BST", "SCI"], ["goto", "GTO", "ENG"], shift, blue],
    [["swap", "x≷y", "¯", "%"], ["roll", "R↓", "s", "1/x"], ["store", "STO"], ["recall", "RCL"], ["sum", "Σ+", "Σ-"]],
    [["enter", enter, "PREFIX"], ["chs", "CHS", "PRGM", "DEG"], ["eex", "EEX", "REG", "RAD"], ["clear", "CLx", "STK", "GRD"]],
    ...numbers(
      ["x<y", "ln", "log", "→R", "x≥y", "sin", "cos", "tan", "x≠y", "INT", "√x", "y^x", "x=y", "→H.MS", "LAST x"],
      ["x<0", "e^x", "10^x", "→P", "x≥0", ...inverse, "x≠0", "FRAC", "x^2", "ABS", "x=0", "→H", "π"],
      ["run", "R/S", "PAUSE", "NOP", "cream"], "cream",
    ),
  ],
});

export const hp41c = (): Gadget => pocket({
  width: 79, height: 144, depth: 34, case: "calc-coal", first: 100, pitch: 12.5,
  display: "0.0000", lcd: true,
  rows: [
    [["sum", "Σ+", "Σ-", "A"], ["reciprocal", "1/x", "y^x", "B"], ["root", "√x", "x^2", "C"], ["log", "LOG", "10^x", "D"], ["ln", "LN", "e^x", "E"]],
    [["swap", "x≷y", "CLΣ", "F"], ["roll", "R↓", "%", "G"], ["sin", "SIN", inverse[0], "H"], ["cos", "COS", inverse[1], "I"], ["tan", "TAN", inverse[2], "J"]],
    [shift, ["execute", "XEQ", "ASN", "K"], ["store", "STO", "LBL", "L"], ["recall", "RCL", "GTO", "M"], ["step", "SST", "BST"]],
    [["enter", enter, "CATALOG", "N"], ["chs", "CHS", "ISG", "O"], ["eex", "EEX", "RTN", "P"], ["clear", "←", "CLx/A"]],
    ...numbers(
      ["x=y?", "SF", "CF", "FS?", "x≤y?", "BEEP", "P→R", "R→P", "x>y?", "FIX", "SCI", "ENG", "x=0?", "π", "LAST x"],
      ["Q", "R", "S", "T", "U", "V", "W", "X", "Y", "Z", "=", "?", ":", "SPACE", ","],
      ["run", "R/S", "VIEW"], "black",
    ),
  ],
});
