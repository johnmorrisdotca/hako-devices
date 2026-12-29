// The two graphing calculators of 1996 and 2004, standing up with the face on z = 0: a big screen in a pale surround, a row of keys under it, the four arrow keys, and rows of five keys on a case that
// swells to a round foot. The places on the fronts follow photographs taken straight on; the backs of the first are measured in proportion only.
import { printed } from "./printed.ts";
import { port } from "../ports.ts";
import * as THREE from "three";
import { type DeviceState, placesOf } from "../../moving.ts";
import { type Doored, doorOf, opens } from "../doors.ts";
import type { Lay } from "../placing.ts";
import type { Material, Vec3 } from "../kit.ts";
import { atDepth, bar, circle, facing, inset, type Piece, place, type Point, pushed, roundRect, sheet, skin, solid, type SolidOptions, stud, surface } from "../solid.ts";
import { backupCell, loadCells, unseen } from "./bays.ts";
import { bothHalves, drawnIn, moulded, mouldedBand } from "./calculator-body.ts";
import { type CalculatorKey, type CapKind, flats, framed, keypad, type Says, spot, strokes, words } from "./calculator-parts.ts";
import { fitted } from "./organiser-parts.ts";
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

const ARROWS: readonly (readonly [string, number, string])[] = [["right", 0, "▶"], ["up", 90, "▲"], ["left", 180, "◀"], ["down", 270, "▼"]];
const turned = (points: readonly Point[], degrees: number): Point[] => {
  const [c, s] = [Math.cos((degrees * Math.PI) / 180), Math.sin((degrees * Math.PI) / 180)];
  return points.map(([x, y]) => [x * c - y * s, x * s + y * c]);
};
/** A cap of its own outline, standing on z = 0, open underneath. */
const capOf = (outline: readonly Point[], height: number, edge: number, plain: boolean) =>
  skin(plain ? [atDepth(outline, 0), atDepth(outline, height)] : [atDepth(outline, 0), atDepth(outline, height - edge), atDepth(inset(outline, edge * 0.3), height - edge * 0.3), atDepth(inset(outline, edge), height)], 40, [false, true]);

/** The two banks of contacts and the screw cover behind the removable back. */
function batteryBay(key: string, model: Doored, state: DeviceState | undefined, door: Point[], depth: number, latch: number): Doored {
  const first = key === "ti-83";
  const mat = first ? "calc-charcoal" : "calc-jet";
  const places = placesOf(key);
  const floor = 5.8 + depth - 17.9;
  // what is behind a shut door is never seen
  const bay = opens(state, "battery") || state?.with?.battery === "none";
  if (bay) model.pieces = [...model.pieces,
    // the floor and the walls of the bay face into it
    sheet("calc-coal", door, facing.back(0, 0, -floor), { only: "mesh", lift: 0 }),
    solid("calc-coal", surface([-floor, -depth].map(z => atDepth([...door, door[0]], z)), 30), place(), { only: "mesh" }),
    ...[-11.5, 0, 11.5].map(x => bar(mat, 0.7, 47, 9, 0, place(x, 48, -floor - 4.5), { only: "mesh" })),
  ];
  for (const [name, slot] of Object.entries(places)) {
    if (!name.startsWith("cell-") || !bay) continue;
    const [x, y, z] = slot.at;
    const sign = slot.up[1];
    const spring = sign > 0 ? facing.top(x, y - 24, z) : facing.bottom(x, y + 24, z);
    model.pieces = [...model.pieces,
      sheet("steel", roundRect(4.8, 4.8, 0), sign > 0 ? facing.bottom(x, y + 22.9, z) : facing.top(x, y - 22.9, z), { only: "mesh", lift: 0.7 }),
      ...[0, 1].map(i => stud("steel", 3 - i * 0.8, 0.9, 0, spring.clone().multiply(place(0, 0, i * 0.9)), { only: "mesh" }, 6)),
    ];
  }
  const cover: Piece[] = [
    pushed(mat, door, 0.8, 0.15, facing.back(0, 0, 0.8 - depth), { weight: 0.6 }, 1),
    bar(first ? "calc-coal" : mat, first ? 17 : 20.8, 2.4, 0.8, 0, facing.back(0, latch, -depth), { weight: 0.4, only: "mesh" }),
    ...[-12, 12].map(x => bar(mat, 6, 2, 0.7, 0, facing.back(x, first ? 21 : 16, 1.1 - depth), { only: "mesh" })),
  ];
  const [x, y, z] = places.backup.at;
  const radius = first ? 8.3 : 6.1;
  const panel = roundRect(30, first ? 17.6 : 14, 0.8, 2);
  const screw = facing.back(-7, y, 1.15 - depth);
  const mark = facing.back(12, y + 2, 1.2 - depth);
  const small: Piece[] = [
    pushed(mat, panel, 0.8, 0.15, facing.back(3, y, 2 - depth), { weight: 0.5 }, 1),
    seam([[-1.4, 0], [1.4, 0]], 0.45, mark, { only: "mesh" }),
    seam([[0, -1.4], [0, 1.4]], 0.45, mark, { only: "mesh" }),
    seam([[-2.2, -3], [0, -5], [2.2, -3]], 0.45, mark, { only: "mesh" }),
    stud("steel", 1.8, 0.3, 0, screw, { only: "mesh" }, 8),
    ...[-1, 1].map(s => seam([[-s, -1], [s, 1]], 0.35, screw, { only: "mesh" })),
  ];
  if (opens(state, "backup-cover")) model.pieces = [...model.pieces,
    stud("hole", radius, -z - floor, 0, facing.back(x, y, -floor), { only: "mesh" }, 12),
    sheet("hole", panel, facing.back(3, y, 2.1 - depth), { holes: [circle(radius, 12, 3, 0)], only: "mesh" }),
    sheet("hole", circle(1.7, 8), facing.back(-7, y, 2.1 - depth), { only: "mesh" }),
  ];
  for (const [name, pieces] of [["battery", cover], ["backup-cover", small]] as const) {
    if (opens(state, name)) model.doors = [...(model.doors ?? []), { ...doorOf(key, name, state, { pieces: unseen(pieces, name, state) }), behind: true }];
    else model.pieces = [...model.pieces, ...pieces];
  }
  loadCells(model, key, state);
  fitted(model, place(x, y, z, -90), backupCell(first ? "cr1616" : "sr44sw", "backup-cover", state), "backup", state, key);
  for (const part of model.doors ?? []) if (part.name === "backup") part.behind = true;
  return model;
}

/** The TI-83 of 1996: 182 by 81 by 20 mm (Datamath Calculator Museum). */
export function ti83(_lay?: Lay, state?: DeviceState): Doored {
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
  // each arrow key is placed by the arrow on it
  const pads = ARROWS.map(([name, degrees, sign]): CalculatorKey => {
    const [x, y] = turned([[degrees % 180 ? 8.2 : 10.8, 0]], degrees)[0];
    return { name, kind: "arrow", x: PAD[0] + x, y: PAD[1] + y, w: 1, h: 1, top: { word: sign, high: 2, thick: 0.5, ink: "calc-print-white", fine: true } };
  });
  const arrow = (key: CalculatorKey, plain: boolean): Point[] => {
    const degrees = ARROWS.find(([name]) => name === key.name)?.[1] ?? 0;
    const outline = turned(degrees % 180 ? lens(10.9, 6.8, 5) : lens(13.6, 6.1, 7), degrees).map(([x, y]): Point => [x + PAD[0] - key.x, y + PAD[1] - key.y]);
    return outline.filter((_, i) => !plain || i % 2 === 0 || i === 1 || i === 7);
  };
  const kinds: Record<string, CapKind> = {
    black: cap("calc-cap"),
    violet: cap("calc-violet"),
    stone: cap("calc-stone"),
    yellow: cap("calc-yellow"),
    green: cap("calc-green"),
    arrow: { ...cap("calc-violet"), well: 0, made: (key, plain) => capOf(arrow(key, plain), 1.9, 0.6, plain) },
  };
  const front = (x: number, y: number, out = 0) => facing.front(x, y, out);
  const DEEP = 17.9;
  const back = facing.back(0, 0, -DEEP);
  const inner = drawnIn(outline, 2.2);
  const curve: Point[] = [[-37.9, 111.6], [-24, 111.1], [-12, 109.9], [0, 109.4], [12, 109.9], [24, 111.1], [37.9, 111.6]];
  const [SX, SY] = [0, 149.3];
  const door: Point[] = [[-24.8, 94], [-24.8, 21.4], [-22.4, 19.6], [-12, 17.8], [0, 17.2], [12, 17.8], [22.4, 19.6], [24.8, 21.4], [24.8, 94]];
  return batteryBay("ti-83", {
    pieces: [
      moulded("calc-charcoal", outline, [[2.2, 0], [1, 0.45], [0.3, 1.4], [0, 3], [0, 8.6], [0.35, 8.7], [0.35, 9.1], [0, 9.2], [0.3, 12.5], [1.6, 15.8], [3.6, 17.5], [5.4, DEEP]], { groove: [5, 6], drawn, openBack: true }),
      sheet("calc-charcoal", drawnIn(outline, 5.4), back, { holes: [door], only: "mesh", lift: 0 }),
      mouldedBand(drawn, 8.6),
      sheet("calc-charcoal", inner, front(0, 0), { lift: 0, weight: 0 }),
      // the upper part of the face is darker, down to a curved seam
      sheet("calc-coal", [...curve, ...inner.filter(([x, y]) => x > 0 && y > 112), ...inner.filter(([x, y]) => x <= 0 && y > 112)], front(0, 0), { lift: 0.05, weight: 0 }),
      seam(curve, 0.5, front(0, 0, 0.06), { weight: 0.4 }),
      // the screen: a pale surround with a sunken window
      framed("calc-surround", [[-34.4, 126], [34.4, 126], [35.1, 177.6], [18, 178.6], [0, 178.9], [-18, 178.6], [-35.1, 177.6]], spot(SX, SY, 63.2, 39.6, 0.5), 0.9, front(0, 0), { tint: true, weight: 0.6 }),
      sheet("calc-screen", spot(SX, SY, 63.4, 39.8, 0.4), front(0, 0), { lift: 0.12, weight: 0, tint: true }),
      ...printed("calc-jet", "TEXAS INSTRUMENTS", 2.4, front(-14, 173.8, 0.95), { wide: 33 }),
      ...printed("calc-jet", "TI-83", 3, front(23, 173.8, 0.95)),
      strokes("calc-screen-ink", graph(58, 35).lines, 0.42, front(SX, SY, 0.14)),
      strokes("calc-screen-ink", graph(58, 35).marks, 0.42, front(SX, SY, 0.14), { only: "mesh" }),
      ...words(over, front(0, 0, 0.08)),
      ...keypad([...keys, ...pads], kinds, front(0, 0, 0.06)),
      // what stands between the arrow keys: the sign for the contrast, and lines that grow to an arrow over and under
      strokes("calc-print-yellow", [[...circle(1.7, 14), circle(1.7, 14)[0]].map(([x, y]): Point => [x + PAD[0] - 3, y + PAD[1]]), ...[1, -1].map((s): Point[] => [[PAD[0] - 3, PAD[1] + 2.6 * s], [PAD[0] - 3, PAD[1] + 4.4 * s]])], 0.32, front(0, 0, 0.08), { only: "mesh" }),
      flats("calc-print-yellow", [Array.from({ length: 9 }, (_, i): Point => [PAD[0] - 3 + Math.cos(Math.PI * (1 + i / 8)) * 1.7, PAD[1] + Math.sin(Math.PI * (1 + i / 8)) * 1.7])], front(0, 0, 0.02), { only: "mesh" }),
      strokes("calc-print-green", [1, -1].flatMap((s) => [[1.4, 1.5], [2.05, 1.5], [2.7, 1.5], [3.35, 0.9], [3.9, 0.3]].map(([y, half]): Point[] => [[PAD[0] + 2.8 - half, PAD[1] + y * s], [PAD[0] + 2.8 + half, PAD[1] + y * s]])), 0.36, front(0, 0, 0.08), { only: "mesh" }),
      bar("hole", 10.6, 0.7, 0.3, 0, front(COLS[0], 13.7), { weight: 0, only: "mesh" }),
      // the back: a strip for a name, a sunken plate, the door of the cells with its latch, four feet and the screws
      ...[spot(0, 167.5, 49.2, 9, 0.8), spot(0, 136.8, 49.6, 47.6, 0.8)].map((points) => seam([...points, points[0]], 0.45, back, { weight: 0.5, only: "mesh" })),
      flats("hole", [[...Array.from({ length: 11 }, (_, i): Point => [Math.cos((i * Math.PI) / 10) * 10.7, 94.6 + Math.sin((i * Math.PI) / 10) * 10.2])]], back, { only: "mesh" }),
      flats("hole", [[-34, 117], [34, 117], [-18.8, 13.3], [18.8, 13.3]].map(([x, y]) => circle(1.7, 14).map(([u, v]): Point => [u + x, v + y])), back, { only: "mesh" }),
      ...[-27.9, 27.9].map((x) => bar("rubber", 3.2, 10.6, 0.5, 0.2, back.clone().multiply(new THREE.Matrix4().makeTranslation(x, 25.5, 0)), { weight: 0.3, only: "mesh" })),
      // the socket for the link cable in the foot
      stud("hole", 1.9, 0.2, 0, facing.bottom(0, 0.12, -10.6), { weight: 0.3, only: "mesh" }, 16),
    ],
  }, state, door, DEEP, 96.4);
}

/** A key with a flat head and a round foot, about its middle; a plain one for the drawing has fewer points, and a low one the fewest. */
const tongue = (w: number, h: number, plain: boolean, out = 0): Point[] => {
  const [a, b] = [w / 2 + out, h / 2 + out];
  return plain
    ? [[-a, b * 0.9], ...(h < 7 ? [] : [[-a * 0.92, -b * 0.25] as Point]), [-a * 0.52, -b * 0.97], [a * 0.52, -b * 0.97], ...(h < 7 ? [] : [[a * 0.92, -b * 0.25] as Point]), [a, b * 0.9]]
    : bothHalves([[0, -b], [a * 0.36, -b * 0.95], [a * 0.67, -b * 0.75], [a * 0.88, -b * 0.36], [a * 0.98, b * 0.2], [a, b * 0.66], [a * 0.88, b * 0.92], [0, b]]);
};

/** The TI-84 Plus of 2004: 190 by 84 by 22 mm (Datamath Calculator Museum). */
export function ti84Plus(_lay?: Lay, state?: DeviceState): Doored {
  const outline = bothHalves([[0, 0], [12, 0.3], [22, 1.5], [28.8, 3.7], [31.6, 5.8], [34, 8.6], [36.4, 12.4], [38.6, 17.8], [40.3, 25], [41.4, 34], [42, 48], [42, 90], [42, 130], [41.4, 136], [41.2, 150], [40.9, 180], [40.5, 184], [39.2, 185.9], [36.3, 186.9], [24, 188.7], [12, 189.7], [0, 190]]);
  const drawn = bothHalves([[0, 0], [22, 1.5], [31.6, 5.8], [38.6, 17.8], [42, 48], [42, 130], [40.7, 183], [24, 188.7], [0, 190]]);
  const COLS = [-27.1, -13.6, 0, 13.6, 27.1];
  // the rows bend: the middle keys stand lower than the ones at the sides, which lean a little
  const BOW = [2.3, 0.8, 0, 0.8, 2.3];
  const TURN = [-2.5, -1.5, 0, 1.5, 2.5];
  const rows: readonly (readonly [number, KeyRow])[] = [
    [102.7, [["second", "2ND", "blue"], ["mode", "MODE", "black", "QUIT"], ["delete", "DEL", "black", "INS"]]],
    [92.7, [["alpha", "ALPHA", "green", "A-LOCK"], ["variable", "X,T,θ,n", "black", "LINK"], ["statistics", "STAT", "black", "LIST"]]],
    [82.8, [["math", "MATH", "black", "TEST", "A"], ["applications", "APPS", "black", "ANGLE", "B"], ["program", "PRGM", "black", "DRAW", "C"], ["variables", "VARS", "black", "DISTR"], ["clear", "CLEAR", "black"]]],
    [72.9, [["reciprocal", "x^-1", "black", "MATRIX", "D"], ["sin", "SIN", "black", "SIN^-1", "E"], ["cos", "COS", "black", "COS^-1", "F"], ["tan", "TAN", "black", "TAN^-1", "G"], ["power", "∧", "black", "π", "H"]]],
    [63.1, [["square", "x^2", "black", "√", "I"], ["comma", ",", "black", "EE", "J"], ["open", "(", "black", "{", "K"], ["close", ")", "black", "}", "L"], ["divide", "÷", "grey", "e", "M"]]],
  ];
  // under them the figures are taller than the keys at their sides, so the columns part
  const sides: readonly (readonly [number, KeyRow[number], KeyRow[number]])[] = [
    [55.5, ["log", "LOG", "black", "10^x", "N"], ["multiply", "×", "grey", "[", "R"]],
    [45.3, ["ln", "LN", "black", "e^x", "S"], ["minus", "-", "grey", "]", "W"]],
    [35.2, ["store", "STO→", "black", "RCL", "X"], ["plus", "+", "grey", "MEM", '"']],
    [23.4, ["on", "ON", "black", "OFF"], ["enter", "ENTER", "grey", "ENTRY", "SOLVE"]],
  ];
  const figures: readonly (readonly [number, KeyRow])[] = [
    [52.3, [["7", "7", "white", "u", "O"], ["8", "8", "white", "v", "P"], ["9", "9", "white", "w", "Q"]]],
    [39.7, [["4", "4", "white", "L4", "T"], ["5", "5", "white", "L5", "U"], ["6", "6", "white", "L6", "V"]]],
    [26.5, [["1", "1", "white", "L1", "Y"], ["2", "2", "white", "L2", "Z"], ["3", "3", "white", "L3", "θ"]]],
    [13.9, [["0", "0", "white", "CATALOG", "⎵"], ["point", "·", "white", "i", ":"], ["sign", "(-)", "white", "ANS", "?"]]],
  ];
  const on = (word: string, kind: string): Says => ({
    word, high: /^[+×÷·,∧-]$/.test(word) ? 3.4 : /^[0-9]$/.test(word) ? 3.4 : 2.1, thick: kind === "white" ? 0.54 : 0.44, narrow: word.length > 4 ? 0.8 : 0.95, up: 0.2,
    ink: kind === "white" ? "calc-print" : word === "APPS" ? "calc-print-violet" : "calc-print-white",
  });
  const over: Placed[] = [];
  const keys: CalculatorKey[] = [];
  const add = (column: number, y: number, [name, word, kind, second, letter]: KeyRow[number]) => {
    const [w, h] = name === "enter" ? [10.2, 11.2] : kind === "white" ? [11.2, 9.5] : [11.3, 6.4];
    const x = COLS[column] + (name === "on" ? 0.8 : 0);
    const up = y + (name === "enter" ? 6.9 : kind === "white" ? 6.2 : 4.9);
    const wide = name === "enter" || second === "CATALOG";
    keys.push({ name, kind, x, y, w, h, turn: name === "enter" ? 4 : TURN[column], top: on(word, kind) });
    if (second) over.push({ word: second, high: 1.7, thick: 0.29, ink: "calc-print-second", fine: true, narrow: wide ? 0.72 : 0.9, side: -1, x: x - (wide ? 6 : 5.4), y: up });
    if (letter) over.push({ word: letter, high: 1.7, thick: 0.29, ink: "calc-print-letter", fine: true, narrow: wide ? 0.72 : 0.9, side: 1, x: x + (name === "enter" ? 6.6 : 5), y: up });
  };
  for (const [y, row] of rows) row.forEach((key, i) => void add(i, y + BOW[i], key));
  for (const [y, left, right] of sides) {
    add(0, y, left);
    add(4, y, right);
  }
  for (const [y, row] of figures) row.forEach((key, i) => void add(i + 1, y + BOW[i + 1], key));
  const functions: KeyRow = [["y-equal", "Y=", "STAT PLOT", "F1"], ["window", "WINDOW", "TBLSET", "F2"], ["zoom", "ZOOM", "FORMAT", "F3"], ["trace", "TRACE", "CALC", "F4"], ["graph", "GRAPH", "TABLE", "F5"]];
  const low: CalculatorKey[] = [];
  const above: Placed[] = [];
  functions.forEach(([name, word, second, letter = ""], i) => {
    const y = 120.8 + BOW[i] * 0.45;
    low.push({ name, kind: "grey", x: COLS[i], y, w: 11.3, h: 4.7, turn: TURN[i], top: { ...on(word, "grey"), high: 1.75 } });
    above.push({ word: second, high: 1.6, thick: 0.3, ink: "calc-print-azure", fine: true, narrow: 0.74, side: -1, x: COLS[i] - 6.2, y: y + 3.9 });
    above.push({ word: letter, high: 1.6, thick: 0.3, ink: "calc-print-leaf", fine: true, narrow: 0.74, side: 1, x: COLS[i] + 6.2, y: y + 3.9 });
  });
  // the arrow keys: two round ones at the sides, and one waisted piece that leans to either end
  const PAD: Point = [22.8, 101.7];
  const waisted = bothHalves([[0, -11.5], [1.6, -11.4], [3.2, -10.9], [4.5, -9.4], [4.7, -7.2], [4, -4.6], [3.2, -2], [3.1, 0], [3.2, 2], [4, 4.6], [4.7, 7.2], [4.5, 9.4], [3.2, 10.9], [1.6, 11.4], [0, 11.5]]);
  const round: Point[] = [[4.7, -2.4], [5.6, -4], [7.6, -4.7], [10.2, -4.4], [12.3, -2.8], [13, 0], [12.3, 2.8], [10.2, 4.4], [7.6, 4.7], [5.6, 4], [4.7, 2.4]];
  const pads = [-1, 1].map((s): CalculatorKey => ({ name: s < 0 ? "left" : "right", kind: "pad", x: PAD[0] + 10.6 * s, y: PAD[1], w: 1, h: 1, top: { word: s < 0 ? "‹" : "›", high: 3, thick: 0.4, ink: "calc-print-white", fine: true } }));
  const beside = (key: CalculatorKey): Point[] => turned(round, key.name === "left" ? 180 : 0).map(([x, y]): Point => [x + PAD[0] - key.x, y]);
  const ways: SolidOptions = { press: { names: ["up", "down"], travel: 1 } };
  const HIGH = 2.1;
  const cap = (mat: Material): CapKind => ({ mat, shape: { height: HIGH, inset: [0.45, 0.45, 0.45], round: 1, dish: 0 }, well: 0, travel: 1, bright: true, crease: 62, made: (key, plain) => capOf(tongue(key.w, key.h, plain), HIGH, 0.6, plain) });
  const kinds: Record<string, CapKind> = {
    black: cap("calc-cap"), white: cap("calc-ivory"), grey: cap("calc-pebble"), blue: cap("calc-blue"), green: cap("calc-leaf"),
    pad: { ...cap("calc-pebble"), made: (key, plain) => capOf(beside(key).filter((_, i) => !plain || i % 2 === 0), HIGH, 0.7, plain) },
  };
  const well = (list: readonly CalculatorKey[]) => list.map((key) => turned(tongue(key.w, key.h, false, 0.45), key.turn ?? 0).map(([x, y]): Point => [x + key.x, y + key.y]));
  const front = (x: number, y: number, out = 0) => facing.front(x, y, out);
  const DEEP = 19;
  const RAISED = 0.5;
  const middle = front(PAD[0], PAD[1], 0.05);
  const back = facing.back(0, 0, -DEEP);
  const inner = drawnIn(outline, 2.4);
  // the top edge falls away to its ends, and its sockets lie on it
  const socket = (s: number, z: number) => new THREE.Matrix4().makeTranslation(27 * s, 188.2, 0).multiply(new THREE.Matrix4().makeRotationZ(-0.146 * s)).multiply(facing.top(0, 0, z));
  // the pale panel: over the top edge down to the black half, and round the arrow keys below
  const edge = (by: number) => drawnIn(outline, by).filter(([x, y]) => y > 180 && Math.abs(x) < 36.4);
  const brow = (steps: readonly (readonly [number, number])[]) => steps.map(([by, deep], i) => edge(by).map(([x, y]): Vec3 => [x, y + 0.1, (i ? 0.1 : RAISED) - deep])).reverse();
  const foot: Point[] = [[-39, 117], [-25.5, 115.1], [-10.3, 113.3], [2, 112.6], [12.4, 112.9], [14.8, 113.7], [17, 115.4], [19.6, 116.8], [22.8, 117.4], [26, 116.8], [28.6, 115.6], [31, 115.1], [39, 117]];
  const panel: Point[] = [...foot, [38.7, 144], [37.6, 165], ...edge(2.4), [-37.6, 165], [-38.7, 144]];
  const [SX, SY] = [0, 152.4];
  const window: Point[] = [[-32.1, 132.4], [-16, 131.5], [0, 131.2], [16, 131.5], [32.1, 132.4], [31.2, 153], [29.9, 173.2], [29.2, 173.9], [-29.2, 173.9], [-29.9, 173.2], [-31.2, 153]];
  const wave = (y: number): Point[] => [-13.6, 0, 13.6].flatMap((x, i) => [-6.4, -4.4, -2.2, 0, 2.2, 4.4, 6.4].map((u): Point => [x + u, y + BOW[i + 1] - 6.2 + (u / 6.4) ** 2 * 2.6]));
  const door: Point[] = [[29.7, 103.6], [-29.7, 103.6], [-29.4, 24], [-27.4, 19.6], [-22, 15], [-12, 11.4], [0, 10.1], [12, 11.4], [22, 15], [27.4, 19.6], [29.4, 24]];
  return batteryBay("ti-84-plus", {
    pieces: [
      moulded("calc-jet", outline, [[2.4, 0], [1, 0.5], [0.3, 1.6], [0, 3.5], [0, 9], [0.35, 9.1], [0.35, 9.5], [0, 9.6], [0.4, 13], [1.6, 16.6], [3, 18.3], [4.4, DEEP]], { groove: [5, 6], drawn, openBack: true }),
      sheet("calc-jet", drawnIn(outline, 4.4), back, { holes: [door], only: "mesh", lift: 0 }),
      mouldedBand(drawn, 9),
      sheet("calc-jet", inner, front(0, 0), { lift: 0, weight: 0, line: sheet("calc-jet", drawnIn(drawn, 2.4), front(0, 0), { lift: 0 }).mesh }),
      // the rounded sides are glossy walls of their own, along a line down the face
      ...[-1, 1].map((s) => seam([[39.2 * s, 117], [39.4 * s, 90], [39.2 * s, 48], [37.6 * s, 30], [34.4 * s, 16], [29.4 * s, 5.4]], 0.45, front(0, 0, 0.04), { weight: 0, only: "mesh" })),
      framed("calc-panel", panel, window, RAISED, front(0, 0), { tint: true, plain: true, weight: 0.6 }),
      solid("calc-panel", surface(brow([[2.4, 0], [1, 0.5], [0.3, 1.6], [0, 3.4], [0, 6]]), 40), undefined, { tint: true, plain: true, weight: 0.4, line: surface(brow([[2.4, 0], [0, 6]]), 40) }),
      sheet("calc-screen", window, front(0, 0), { lift: 0.1, weight: 0, tint: true }),
      ...printed("calc-jet", "TI-84 Plus", 3.4, front(0, 182.4, RAISED + 0.05)),
      ...printed("calc-jet", "TEXAS INSTRUMENTS", 2.2, front(0, 177.6, RAISED + 0.05), { wide: 31 }),
      strokes("calc-screen-ink", graph(55, 34).lines, 0.42, front(SX, SY, 0.12)),
      strokes("calc-screen-ink", graph(55, 34).marks, 0.42, front(SX, SY, 0.12), { only: "mesh" }),
      ...words(over, front(0, 0, 0.06)),
      ...words(above, front(0, 0, RAISED + 0.04)),
      flats("hole", [...well(keys), ...pads.map((key) => inset(beside(key), -0.45).map(([x, y]): Point => [x + key.x, y + key.y])), inset(waisted, -0.45).map(([x, y]): Point => [x + PAD[0], y + PAD[1]])], front(0, 0), { only: "mesh", lift: 0.03 }),
      flats("calc-jet", well(low), front(0, 0, RAISED), { only: "mesh", lift: 0.03 }),
      strokes("calc-coal", figures.map(([y]) => wave(y)), 0.3, front(0, 0, 0.04), { only: "mesh" }),
      strokes("calc-coal", [Array.from({ length: 9 }, (_, i): Point => [COLS[0] + 0.9 + 6.4 * Math.sin(((i - 4) / 4) * 0.95), 26.6 - 9.4 * Math.cos(((i - 4) / 4) * 0.95)])], 0.7, front(0, 0, 0.04), { only: "mesh" }),
      ...keypad([...keys, ...pads], kinds, front(0, 0, 0.05)),
      ...keypad(low, kinds, front(0, 0, RAISED - 0.4)),
      solid("calc-pebble", capOf(waisted, HIGH, 0.7, false), middle, { tint: true, weight: 0.5, crease: 62, inner: 0.35, line: capOf(waisted.filter((_, i) => i % 2 === 0), HIGH, 0, true), ...ways }),
      // on it the sign for the contrast, and an arrow at either end
      strokes("calc-print-leaf", [1, -1].flatMap((s) => [3, 3.8, 4.6].map((y): Point[] => [[-1.3, y * s], [0, (y + 0.5) * s], [1.3, y * s]])), 0.36, middle, { only: "mesh", ...ways }, HIGH),
      strokes("calc-print-white", [1, -1].map((s): Point[] => [[-0.9, 8.9 * s], [0, 9.8 * s], [0.9, 8.9 * s]]), 0.4, middle, { only: "mesh", ...ways }, HIGH),
      flats("calc-print-azure", [circle(1.2, 14)], middle, { only: "mesh", lift: HIGH + 0.03, ...ways }),
      flats("calc-print-white", [Array.from({ length: 9 }, (_, i): Point => [Math.cos((Math.PI * i) / 8) * 0.9, 0.1 + Math.sin((Math.PI * i) / 8) * 0.9])], middle, { only: "mesh", lift: HIGH + 0.06, ...ways }),
      // the back: a strip for a name, a plate, two long grooves with a strip between them, the latch and the door of the cells, the rubber foot and the screws
      strokes("hole", [[[-30, 173.4], [30, 173.4], [30, 182.6], [15, 183.8], [0, 184.2], [-15, 183.8], [-30, 182.6]], spot(0, 163.8, 42, 11, 1.2), spot(0, 140.3, 42.4, 4.6, 1.6), [[-23.6, 8.8], [-18, 8.6], [-9, 6.6], [9, 6.6], [18, 8.6], [23.6, 8.8]]].map((points, i): Point[] => (i === 3 ? points : [...points, points[0]]) as Point[]), 0.4, back, { only: "mesh" }),
      flats("hole", [spot(0, 151.1, 43.6, 5.8, 2.8, 5), spot(0, 129.5, 43.6, 5.6, 2.7, 5), spot(0, 110.5, 21.6, 13.4)], back, { only: "mesh" }),
      ...[151.1, 129.5].map((y) => pushed("calc-jet", roundRect(40.4, 3.2, 1.4, 3), 0.3, 0, back.clone().multiply(new THREE.Matrix4().makeTranslation(0, y - 0.5, -0.15)), { weight: 0, only: "mesh" })),
      ...[-28, 28].map((x) => pushed("rubber", circle(1, 18, 0, 0).map(([u, v]): Point => [u * 2.2, v * 5.4]), 0.8, 0.3, back.clone().multiply(new THREE.Matrix4().makeTranslation(x, 163.6, -0.1)), { weight: 0, only: "mesh" }, 1)),
      flats("hole", [[-34.6, 90], [34.6, 90], [-24.8, 11.4], [24.8, 11.4], [-32.6, 181], [32.6, 181]].map(([x, y]) => circle(1.6, 12, x, y)), back, { only: "mesh" }),
      // the top edge: the round socket of the link cable at one end, and at the other the small one for a computer
      stud("calc-coal", 5, 0.24, 0, socket(-1, -8.8), { weight: 0, only: "mesh" }, 24),
      stud("hole", 3.9, 0.3, 0, socket(-1, -8.8), { weight: 0, only: "mesh" }, 24),
      bar("hole", 11.2, 8.4, 0.5, 0.1, socket(1, -8.6), { weight: 0, only: "mesh" }),
      ...port("mini-usb", socket(1, -10.4)).map((piece) => ({ ...piece, only: "mesh" as const })),
    ],
  }, state, door, DEEP, 106.4);
}
