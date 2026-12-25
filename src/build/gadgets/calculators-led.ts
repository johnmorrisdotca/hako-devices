// The two calculators with red lit digits, standing up with the face on z = 0. Places on the faces follow photographs taken straight on; how deep the cases are at each end is measured from slanted ones.
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import type { Material, Vec3 } from "../kit.ts";
import { bar, facing, type Gadget, place, type Point, pushed, sheet, solid, surface } from "../solid.ts";
import { band, outlineOfRing, type Ring, wedge } from "./calculator-body.ts";
import { digits } from "./calculator-letters.ts";
import { type CalculatorKey, type CapKind, flats, framed, keypad, type Says, spot, strokes, words } from "./calculator-parts.ts";
import { seam } from "./parts.ts";

/**
 * The TI-30 of 1976: 148 by 78 by 36 mm (Datamath Calculator Museum). A black wedge, thick behind the display and thin at the foot, its face a little smaller than its middle; the red pane leans
 * back into the case under a gilt frame, and forty black keys stand in a pale metal plate with their names printed over them. The face follows a photograph taken straight on (CC BY 2.0).
 */
export function ti30(): Gadget {
  const COLS = [-25, -12.5, 0, 12.4, 24.9];
  const ROWS = [83.9, 74.05, 64.2, 54.35, 44.5, 34.65, 24.8, 14.95];
  const NAMES: readonly (readonly [string, string])[][] = [
    [["reciprocal", "^1|/x"], ["square", "x^2"], ["root", "√x"], ["off", "OFF"], ["on", "ON/C"]],
    [["inverse", "INV"], ["sin", "sin"], ["cos", "cos"], ["tan", "tan"], ["drg", "DRG"]],
    [["constant", "K"], ["exponent", "EE↓"], ["log", "log"], ["ln", "lnx"], ["power", "y^x"]],
    [["pi", "π"], ["percent", "%"], ["open", "("], ["close", ")"], ["divide", "÷"]],
    [["store", "STO"], ["7", "7"], ["8", "8"], ["9", "9"], ["multiply", "×"]],
    [["recall", "RCL"], ["4", "4"], ["5", "5"], ["6", "6"], ["minus", "-"]],
    [["sum", "SUM"], ["1", "1"], ["2", "2"], ["3", "3"], ["plus", "+"]],
    [["exchange", "EXC"], ["0", "0"], ["point", "·"], ["sign", "+/-"], ["equal", "="]],
  ];
  const BLUE = new Set(["inverse", "sin", "cos", "tan", "exponent", "log", "ln", "power"]);
  const wide = (i: number, j: number) => j > 3 && i > 0 && i < 4;
  const keys = NAMES.flatMap((row, j) => row.map(([name], i): CalculatorKey => ({ name, x: COLS[i] - (wide(i, j) ? 0.15 : 0), y: ROWS[j], w: wide(i, j) ? 9.8 : 8, h: 4.9, kind: "key" })));
  // how far a key goes down is an estimate: nobody states it
  const kinds: Record<string, CapKind> = { key: { mat: "calc-key", shape: { height: 2.5, inset: [0.35, 0.35, 0.35], round: 0.8, dish: 0 }, well: 0.3, travel: 1.2 } };
  const print = NAMES.flatMap((row, j) => row.map(([name, word], i): Says & { x: number; y: number } => ({ word, high: 2, thick: 0.36, ink: BLUE.has(name) ? "calc-print-blue" : "calc-print", x: COLS[i], y: ROWS[j] + 4.1 })));
  // how thick it is at each height: thin at the foot, thickest behind the display, and a little less at the very top
  const thick = (y: number) => 15.4 + (17.6 * y) / 130 - Math.max(0, y - 126) ** 2 * 0.012;
  const BENDS = [30, 60, 90, 112, 126, 134, 140];
  const face: Ring = { half: 35.9, low: 5.6, high: 140.6, r: 2.4, deep: 0 };
  const rings: Ring[] = [
    face,
    { half: 36.7, low: 4.8, high: 141.4, r: 3, deep: 0.8 },
    { half: 38.7, low: 0.8, high: 147.2, r: 4, deep: (y) => 0.5 * thick(y) - 0.2 },
    { half: 38.4, low: 1, high: 147, r: 4, deep: (y) => 0.5 * thick(y) },
    { half: 39, low: 0, high: 148, r: 4.4, deep: (y) => 0.5 * thick(y) + 0.4 },
    { half: 38, low: 0.6, high: 147, r: 4.4, deep: (y) => thick(y) - 1.6 },
    { half: 36.4, low: 2, high: 145.4, r: 4, deep: thick },
  ];
  const front = (x: number, y: number, out = 0) => facing.front(x, y, out);
  // the pane leans back from the frame's top edge, and a ledge comes forward again under it
  const [TOP, DEEP, LEDGE, IN, D] = [137, 122.2, 115.6, 33, 6.6];
  const bay = (mat: Material, points: readonly (readonly Vec3[])[]) => solid(mat, surface(points), place(), { weight: 0.4 });
  const lean = (Math.atan2(D, TOP - DEEP) * 180) / Math.PI;
  const cell = (i: number, j: number, gap: number): Point[] => spot([-24.9, -12.45, 0, 12.45, 24.9][i], ROWS[j] + 1.55, 12.45 - gap, 9.85 - gap);
  const cells = (keep: (i: number, j: number) => boolean) => NAMES.flatMap((row, j) => row.flatMap((_, i) => (keep(i, j) ? [cell(i, j, 0.3)] : [])));
  const brown = (i: number, j: number) => (i === 0 && j === 2) || (i === 4 && j > 2);
  // a block of cells as one piece, for the drawing
  const field = (i0: number, i1: number, j0: number, j1: number) => sheet("calc-field", spot((COLS[i0] + COLS[i1]) / 2, (ROWS[j0] + ROWS[j1]) / 2 + 1.55, COLS[i1] - COLS[i0] + 12.2, ROWS[j0] - ROWS[j1] + 9.6), place(), { lift: 0.1 }).mesh;
  // the back's slope, for what lies on it
  const slope = (Math.atan2(17.6, 130) * 180) / Math.PI;
  const rear = (x: number, y: number) => place(x, y, -thick(y) - 0.02, -slope, 0, 0).multiply(place(0, 0, 0, 0, 180, 0));
  return {
    pieces: [
      wedge("calc-case", rings, BENDS, { groove: [2, 3] }),
      band([{ ...rings[4], deep: (y) => 0.5 * thick(y) - 0.4 }, { ...rings[4], deep: (y) => 0.5 * thick(y) + 0.4 }], BENDS),
      sheet("calc-case", outlineOfRing(face, BENDS), front(0, 0), { lift: 0, holes: [spot(0, (TOP + LEDGE) / 2, 2 * IN, TOP - LEDGE)], weight: 0.6 }),
      bay("calc-pane", [[[-IN + 2.2, DEEP, -D], [IN - 2.2, DEEP, -D]], [[-IN, TOP, 0], [IN, TOP, 0]]]),
      bay("calc-bay", [[[-IN, LEDGE, 0], [IN, LEDGE, 0]], [[-IN + 2.2, DEEP, -D], [IN - 2.2, DEEP, -D]]]),
      bay("calc-bay", [[[-IN, LEDGE, 0], [-IN + 2.2, DEEP, -D]], [[-IN, TOP, 0], [-IN, TOP, 0]]]),
      bay("calc-bay", [[[IN - 2.2, DEEP, -D], [IN, LEDGE, 0]], [[IN, TOP, 0], [IN, TOP, 0]]]),
      strokes("led-digit", digits("3.1415927", 3.5, 4.5), 0.42, place(-12.2, 129.2, (-D * (TOP - 129.2)) / (TOP - DEEP) + 0.12, lean, 0, 0)),
      flats("calc-bay", [spot(0, 109, 2 * IN, 13.2)], front(0, 0), { lift: 0.04 }),
      framed("calc-gilt", spot(0, 119.85, 69, 37.1, 0.8), spot(0, 119.85, 66.6, 34.7, 0.3), 0.5, front(0, 0)),
      // the plate with its printed fields
      pushed("calc-plate", spot(0, 54.3, 70.2, 92.6, 0.6), 0.5, 0.2, front(0, 0), { weight: 0.7, tint: true }),
      framed("calc-line", spot(0, 54.3, 68.6, 91, 0.4), spot(0, 54.3, 67.8, 90.2, 0.3), 0.03, front(0, 0, 0.5), { only: "mesh" }),
      flats("calc-line", [spot(0, 75.6, 62.6, 29.8)], front(0, 0, 0.5), { only: "mesh" }),
      flats("calc-plate", cells((i, j) => j < 3 && !brown(i, j)), front(0, 0, 0.5), { only: "mesh", lift: 0.1 }),
      flats("calc-field", cells((i, j) => j > 2 && !brown(i, j)), front(0, 0, 0.5), { lift: 0.1, tint: true, line: field(0, 3, 3, 7) }),
      flats("calc-brown", cells(brown), front(0, 0, 0.5), { lift: 0.1, tint: true, line: mergeGeometries([field(0, 0, 2, 2), field(4, 4, 3, 7)]) }),
      ...words(print, front(0, 0, 0.62)),
      ...keypad(keys, kinds, front(0, 0, 0.62)),
      // the socket for the charger on the right side
      sheet("hole", spot(0, 0, 5, 9, 0.6, 1), facing.right(38.75, 82, -13.4), { weight: 0.4, lift: 0.16 }),
      // the back: the door of the battery, under where the maker's words are on the real one; its place and size are estimates
      seam([...spot(0, 0, 52, 40, 2, 2), [26, 18]], 0.5, rear(0, 62), { weight: 0.6 }),
      ...[-1.6, 0, 1.6].map((y) => bar("calc-case", 14, 0.7, 0.8, 0.2, rear(0, 78).multiply(place(0, y, 0.2)), { weight: 0.3 })),
    ],
  };
}
