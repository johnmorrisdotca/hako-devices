import type { DeviceState } from "../../moving.ts";
import { doorOf, type Doored, opens } from "../doors.ts";
import type { Lay } from "../placing.ts";
import { bar, facing, lit, type Piece, place, rod, sheet, stood, stud } from "../solid.ts";
import { type CalculatorKey, type CapKind, keypad, spot, words } from "./calculator-parts.ts";
import { body, crossScrew } from "./pocket-parts.ts";

const key: CapKind = {
  mat: "calc-ivory", travel: 0.9, well: 0,
  shape: { height: 2.5, inset: [0.45, 0.8, 0.4], round: 0.7 },
};
const kinds: Record<string, CapKind> = {
  pale: key,
  dark: { ...key, mat: "calc-charcoal" },
  app: { ...key, mat: "calc-teal" },
  fn: { ...key, mat: "calc-violet" },
};

// The staggered letters and the number pad have separate column origins.
const rows = [
  ["ESC", "│", "F1", "F2", "F3", "F4", "F5", "F6", "F7", "F8", "F9", "F10", "▲", "Ein"],
  ["TAB", "MENU", "TIME", "TEL", "NOTE", "MEMO", "123", "CALC", "&...", "←", "ENTF", "◀", "▼", "▶"],
  ["Q", "W", "E", "R", "T", "Z", "U", "I", "O", "P", "7", "8", "9", "÷"],
  ["A", "S", "D", "F", "G", "H", "J", "K", "L", "4", "5", "6", "×"],
  ["Strg", "Y", "X", "C", "V", "B", "N", "M", "↵", "1", "2", "3", "-"],
  ["↑", "Alt", "Fn", "", ",", ".", "Menü", "↑", "0", "·", "=", "+"],
];
const names: Record<string, string> = {
  ESC: "escape", "│": "bar", TAB: "tab", "▲": "up", "▼": "down", "◀": "left", "▶": "right",
  "←": "backspace", ENTF: "delete", Ein: "power", Strg: "control", "↵": "enter",
  "": "space", ",": "comma", ".": "period", "·": "point", "÷": "divide", "×": "multiply",
  "-": "minus", "+": "plus", "=": "equal", "&...": "apps", Menü: "menu",
};

function keyboard(): Piece[] {
  const keys: CalculatorKey[] = [];
  const pitch = 10.5;
  for (const [j, row] of rows.entries()) {
    let col = j === 3 ? 0.5 : 0;
    for (const [i, word] of row.entries()) {
      const pad = j >= 2 && i >= row.length - 4;
      const span = word === "" ? 3 : word === "↵" ? 2 : 1;
      if (pad && i === row.length - 4) col = 10;
      const x = (col + (span - 1) / 2 - 6.5) * pitch;
      const y = 26 - j * 10.8;
      const kind = pad ? "dark" : j === 1 && i > 0 && i < 9 ? "app" : word === "Fn" ? "fn" : "pale";
      const name = word === "↑" ? (i === 0 ? "shift" : "shift-right") : names[word] ?? word.toLowerCase();
      keys.push({
        name, x, y, w: 7.7 + (span - 1) * pitch, h: 6.2, kind,
        top: word ? {
          word, high: word.length > 3 ? 1.7 : word.length > 1 ? 2 : 2.7, thick: 0.35,
          ink: kind !== "pale" ? "calc-print-white" : word === "↑" ? "calc-print-orange" : "calc-print",
          narrow: 0.87, fine: word.length > 1,
        } : undefined,
      });
      col += span;
    }
  }
  const captions = ["Zoom", "Datum", "Zeit", "Druck", "Aussch", "Kopie", "Einfg"];
  return [
    sheet("calc-charcoal", spot(0, -1.5, 151, 70, 1.5, 2), facing.top(0, 12.4, 0), { lift: 0.8, weight: 0.5 }),
    ...keypad(keys, kinds, facing.top(0, 13.2, 0)),
    ...words(captions.map((word, i) => ({
      word, x: [-36, -5.25, 5.25, 36.75, 47.25, 57.75, 68.25][i], y: -33,
      high: 1.45, thick: 0.24, ink: "calc-print-pale" as const, fine: true,
    })), facing.top(0, 13.2, 0)),
  ];
}

const hinge = (x: number) => place(x, 13, -38.2, 0, 0, 90);
const detail = { only: "mesh", weight: 0.4 } as const;

function lid(): Piece[] {
  const inside = facing.bottom(0, 15.5, 5);
  const panel = spot(0, 0, 160, 76.4, 4, 3);
  const window = spot(-3, 1, 122, 47, 0.9, 2);
  return [
    body("calc-slate", panel, -9.2, -0.9, { back: 1.8, front: 0.6 }, inside),
    body("calc-charcoal", panel, -1, 0, { holes: [window], front: 0.6 }, inside),
    sheet("black-glass", window, inside, { lift: -0.87, tint: true }),
    lit(121, 46, facing.bottom(-3, 16.25, 6), { kind: "paper", pixels: [640, 200], radius: 0.6 }),
    bar("calc-pebble", 122, 4.6, 0.6, 0.3, place(-3, 15.4, -22, 90), detail, 1),
    ...words(Array.from({ length: 10 }, (_, i) => ({
      word: `F${i + 1}`, x: -57 + 12 * i, y: -27, high: 1.7, thick: 0.25,
      ink: "calc-print-white" as const, fine: true,
    })), facing.bottom(0, 15.08, 5)),
    bar("calc-coal", 30, 2.6, 2.9, 0.65, place(0, 16, 41.7), { weight: 0.5 }),
    bar("calc-slate", 24, 1.2, 2, 0.5, place(0, 15, 41.4), detail),
    rod("calc-coal", 5, 142, hinge(0), { weight: 0.8 }, 14),
    bar("calc-slate", 141, 5.2, 3.8, 0.9, place(0, 16.7, -33.5), { weight: 0.5 }),
    ...Array.from({ length: 8 }, (_, i) =>
      bar("calc-charcoal", 131, 1.1, 2.4, 0.55, place(0, 24.85, -29.5 + 6.3 * i), detail, 1)),
  ];
}

export function hp200lx(_lay?: Lay, state?: DeviceState): Doored {
  const base = spot(0, -4.8, 160, 76.8, 4, 3);
  const pieces: Piece[] = [
    stood("calc-charcoal", base, 6.2, 1.1, place(0, 0.7, 0), { weight: 1.1 }),
    stood("calc-coal", spot(0, -4.8, 159.2, 76, 4), 0.6, 0.2, place(0, 6.9, 0), { weight: 0.4 }),
    stood("calc-slate", base, 4.9, 0.8, place(0, 7.5, 0), { weight: 1 }),
    ...keyboard(),
    ...[-75.5, 75.5].flatMap((x) => [
      rod("calc-slate", 5, 8.5, hinge(x), { weight: 0.6 }, 14),
      stud("calc-charcoal", 4.8, 0.4, 0.2, place(x + Math.sign(x) * 4.2, 13, -38.2, 0, Math.sign(x) * 90), detail, 10),
      bar("calc-slate", 8.5, 6, 5, 1, place(x, 10, -35.5), { weight: 0.5 }),
      ...[-31, 34].flatMap((z) => [
        bar("rubber", 8, 0.8, 6, 0.35, place(x * 0.92, 0.4, z), detail, 1),
        ...crossScrew(facing.bottom(x * 0.92, 0.7, z === -31 ? -24 : 28), 1.4),
      ]),
    ]),
    bar("calc-coal", 25, 1.5, 3, 0.5, place(0, 12.8, 40.4), { weight: 0.5 }),
    bar("hole", 42, 5.7, 1, 0.45, place(-51, 4.2, 42.75), { weight: 0.5 }),
    bar("calc-slate", 40.8, 5.1, 1, 0.45, place(-51, 4.2, 42.9), { weight: 0.4 }),
    ...Array.from({ length: 8 }, (_, i) => bar("calc-coal", 0.85, 4.7, 0.7, 0.3, place(-45 + i * 1.7, 4.2, 43.3), detail, 1)),
    bar("hole", 55, 5.5, 1.2, 0.5, facing.left(-79.5, 6.7, 1.8), { weight: 0.65 }),
    bar("calc-coal", 54, 1, 0.8, 0.3, facing.left(-79.9, 4.8, 1.8), detail),
  ];
  const cover = lid();
  return opens(state, "lid")
    ? { pieces, doors: [doorOf("hp-200lx", "lid", state, { pieces: cover })] }
    : { pieces: [...pieces, ...cover] };
}
