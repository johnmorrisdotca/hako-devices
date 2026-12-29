import type { Material } from "../kit.ts";
import { type Piece, type Point, place, sheet } from "../solid.ts";
import { SIGNS, type Sign } from "./candybar.ts";
import { plate } from "./flat-shell.ts";
import { band, filleted, oval, type PhoneKey, phoneKeys, plateOn, type Says } from "./phone-parts.ts";
import type { Handset } from "./blackberry-rows.ts";

const white = "calc-print-white";
const amber = "calc-print-yellow";
const red = "calc-print-red";
const mark = (sign: Sign, size: number, at: Point = [0, 0], ink: Material = white): Says =>
  ({ lines: SIGNS[sign](size), thick: size * 0.29, at, ink });
const label = (word: string, high: number, at: Point = [0, 0], ink: Material = white): Says =>
  ({ word, high, at, ink, thick: high * 0.14 });
const small = (word: string, at: Point, ink: Material, high = 1.45): Says =>
  ({ ...label(word, high, at, ink), only: "mesh" });

function pager({ kind, size: [, , h] }: Handset): PhoneKey[] {
  const wide = kind === "wide";
  const keys: PhoneKey[] = [];
  const rows = ["QWERTYUIOP", "ASDFGHJKL", " ZXCVBNM"];
  const extras = ["1234567890", "*/+-=:'\"@", wide ? " _$;?!,." : " $()?!,."];
  const base = wide ? [35.6, 44, 52.5] : [72.7, 80.9, 89.5];
  for (const [i, row] of rows.entries()) {
    for (let j = 0; j < 10; j++) {
      const x = (j - 4.5) * (wide ? 8.12 : 7.32);
      const y = h - base[i] - (wide ? 3.2 : 2.4) * ((j - 4.5) / 4.5) ** 2;
      const side = Math.sign(x);
      const letter = row[j];
      const turn = -side * 37;
      const a = wide ? 2.58 : 2.48;
      const b = wide ? 3.35 : 3.02;
      const key: PhoneKey = {
        name: letter?.toLowerCase() ?? "enter", mat: "plastic-black",
        outline: oval(x, y, a, b, 12, turn), drawn: oval(x, y, a, b, 6, turn),
        pivot: [x, y], high: 1.34,
      };
      if (letter && letter !== " ") {
        key.says = [label(letter, 2.08, [-side * 0.54, -0.54]), small(extras[i][j], [side * 1.02, 1.12], amber)];
      } else if (letter === " ") {
        key.name = "alt";
        key.mat = "button-yellow";
        key.says = [label("ALT", 1.24, [0, 0], "plastic-char")];
        if (wide) {
          key.outline = filleted([[x - 3.3, y + 1.75], [x + 3.08, y + 1.6], [x + 2.4, y - 2.75], [x - 1.5, y - 1.25]], 1.1, 32);
          key.drawn = plate(x - 3, y - 2, x + 3, y + 1.7, 0.7, 1);
        }
      } else if (i === 1 && !wide) {
        key.name = "backspace";
        key.says = [mark("back", 1.5)];
      } else if (i === 2 && j === 8) {
        key.name = wide ? "cap" : "delete";
        key.says = wide ? [label("CAP", 1.28, [0, 0.55], amber), mark("up", 0.92, [-0.5, -1])] : [label("DEL", 1.32)];
      } else key.says = [mark("enter", 1.55)];
      keys.push(key);
    }
  }
  const y = h - (wide ? 60.2 : 96.9);
  const span = wide ? 8 : 10.1;
  keys.push({
    name: "space", mat: "plastic-black", high: 1.1,
    outline: plate(-span, y - 1.92, span, y + 1.92, 1.7, 3),
    drawn: plate(-span, y - 1.92, span, y + 1.92, 1.7, 1),
    says: wide ? [label("SYMBOL", 1.48, [0, 0], amber)] : [small("SYMBOL", [0, 0.47], amber, 1.16)],
  });
  if (wide) {
    const outline = filleted([[36.9, 31.2], [41.1, 24.7], [36.6, 25.3]], 0.85, 24);
    keys.push({ name: "back", mat: "plastic-char", outline, pivot: [38.2, 27.2], says: [mark("back", 1.1)] });
  } else {
    for (const side of [-1, 1]) {
      const x = 16.5 * side;
      const name = side < 0 ? "num" : "cap";
      keys.push({
        name, mat: "plastic-black", high: 1.1, outline: oval(x, y - 0.4, 4.65, 2.03, 14),
        drawn: oval(x, y - 0.4, 4.65, 2.03, 6),
        says: [label(name.toUpperCase(), 1.26, [side * 0.95, 0], amber), mark("up", 0.9, [-side * 2.15, 0])],
      });
    }
    const outline = filleted([[22.7, 10.7], [26.8, 16.5], [29.9, 12.1]], 1.3, 24);
    keys.push({ name: "power", mat: "player-key", outline, pivot: [26.3, 12.9], says: [mark("power", 0.86, [0, 0], "plastic-char")] });
  }
  return keys;
}

const pearlRows = [
  ["QW", "ER", "TY", "UI", "OP"], ["AS", "DF", "GH", "JK", "L"],
  ["ZX", "CV", "BN", "M", "DEL"], ["ALT", "SYM", "", "aA", "ENTER"],
];
const pearlSigns = ["!123.", "?456,", "@789", " *0#"];
const letters = ["QWERTYUIOP", "ASDFGHJKL", " ZXCVBNM$"];
const symbols = ["#123()_-+@", "*456/:;'\"", " 789?!,."];
const bottom = ["shift", "0", "space", "sym", "shift-right"];

function keyboard({ kind, size: [, , h] }: Handset): PhoneKey[] {
  const pearl = kind === "pearl";
  const bar = kind === "bar";
  const torch = kind === "torch";
  const pitch = pearl ? 8.4 : bar ? 5.65 : 5.52;
  const step = pearl ? 6.6 : bar ? 6.95 : torch ? 6.85 : 7.5;
  const first = pearl ? 68.5 : bar ? 74 : torch ? 80.8 : 76;
  const bow = pearl ? 1.05 : bar ? 0.45 : torch ? 2.5 : 3.6;
  const curve = (x: number) => bow * (x / (pearl ? 17 : 25)) ** 2;
  const keys: PhoneKey[] = [];
  for (let row = 0; row < 4; row++) {
    const last = row === 3;
    const widths = pearl ? [1, 1, 1, 1, 1] : last ? [1.4, 1.3, 2.6, 1.3, 1.4] : Array<number>(10).fill(1);
    let left = -pitch * (pearl ? 2.5 : last ? 4 : 5);
    for (const [col, units] of widths.entries()) {
      const right = left + pitch * units;
      const x = (left + right) / 2;
      const y = h - first - row * step + curve(x);
      const half = (step - (pearl || bar ? 0.55 : 1.05)) / 2;
      const a = left + 0.22;
      const b = right - 0.22;
      const rise = (v: number) => y + curve(v) - curve(x);
      const corners: Point[] = [[a, rise(a) - half], [b, rise(b) - half], [b, rise(b) + half], [a, rise(a) + half]];
      const outline = filleted(corners, last && (col === 0 || col === 4) ? 1.75 : 1.18, 50);
      const key: PhoneKey = {
        name: "", outline, drawn: corners, pivot: [x, y], mat: "plastic-char", high: 1.22,
      };
      const word = pearl ? pearlRows[row][col] : last ? bottom[col] : letters[row][col];
      const alt = pearl ? pearlSigns[row][col] : symbols[row]?.[col];
      const digit = alt && /[0-9]/.test(alt);
      if (pearl && col > 0 && col < 4) key.mat = "plastic-black";
      if (bar && (digit || word === "0")) key.mat = "plastic-black";
      if (last && col === 2) {
        key.name = "space";
        key.says = pearl ? [small("0", [0, 1.18], "plastic-black")] : [];
      } else if (last && (pearl ? col === 3 : col === 0 || col === 4)) {
        key.name = col === 0 ? "shift" : "shift-right";
        key.says = [mark("shift", 0.9, [-0.94, 0]), label("aA", 1.25, [0.92, 0])];
        if (pearl) key.says = [...key.says, small("#", [0, 1.55], "plastic-black")];
      } else if (last && (pearl ? col === 1 : col === 3)) {
        key.name = "sym";
        key.says = [label("sym", 1.3, [0, pearl ? -0.96 : 0])];
        if (pearl) key.says = [...key.says, small("*", [0, 1.2], "plastic-black")];
      } else if (last && !pearl) {
        key.name = "0";
        key.says = [label("0", 2, [0, 0], bar ? "plastic-black" : red)];
      } else if (word === "ENTER" || (!pearl && row === 2 && col === 9)) {
        key.name = "enter";
        key.says = [mark("enter", 1.4)];
      } else if (word === "DEL" || (!pearl && row === 1 && col === 9)) {
        key.name = "delete";
        key.says = [label("del", 1.23, [0, 1.05]), mark("back", 1.02, [0, -1.1])];
      } else if (word === "ALT" || word === " ") {
        key.name = "alt";
        key.says = [label("alt", 1.4)];
      } else {
        key.name = word === "$" ? "dollar" : word.toLowerCase();
        key.says = [label(word, pearl ? 1.64 : 1.85, [0, -1.01])];
        if (alt) {
          const ink = (pearl || bar) && digit ? "plastic-black" : digit ? red : white;
          key.says = [...key.says, small(alt, [0, 1.25], ink, 1.57)];
        }
        if (word === "$") key.says = [...key.says, { lines: [[[-1, 1], [-0.4, 1], [0.25, 1.7], [0.25, 0.25], [-0.4, 1]], [[0.7, 0.6], [1, 1], [0.7, 1.4]]], thick: 0.24, ink: red, only: "mesh" }];
      }
      keys.push(key);
      left = right;
    }
  }
  return keys;
}

export function navigation({ kind, size: [, , h] }: Handset): PhoneKey[] {
  const pearl = kind === "pearl";
  const bar = kind === "bar";
  const storm = kind === "storm";
  const torch = kind === "torch";
  const y = h - (pearl ? 58.75 : bar ? 64.4 : storm ? 94 : torch ? 89.6 : 65);
  const rim = pearl ? 6.25 : bar ? 6.1 : torch ? 4.65 : 4.35;
  const edge = pearl ? 21 : bar ? 24.6 : 27;
  const half = pearl ? 2.85 : bar ? 3.1 : storm || torch ? 3.85 : 4.1;
  const keys: PhoneKey[] = [];
  for (const side of [-1, 1]) {
    const split = edge * (storm ? 0.5 : 0.61);
    for (const outer of [true, false]) {
      const a = outer ? split + 0.23 : storm ? 0.22 : rim + 0.38;
      const b = outer ? edge : split - 0.23;
      const x = side * (a + b) / 2;
      const up = (v: number) => kind === "tour" ? 2.3 * (v / edge) ** 2 : 0;
      const corners: Point[] = [[a, -half + up(a)], [b, -half + up(b)], [b, half], [a, half]].map(([u, v]): Point => [side * u, y + v]);
      const name = side < 0 ? outer ? "send" : "menu" : outer ? "end" : "back";
      const ink = bar ? "plastic-char" : white;
      const says: Says[] = [];
      if (outer) {
        says.push(mark(side < 0 ? "send" : "end", pearl ? 1.45 : 1.95, [0, side > 0 && !bar ? 0.65 : 0], side < 0 ? "calc-print-leaf" : red));
        if (side > 0 && !bar) says.push(mark("power", 0.71, [0, -1.1], red));
      } else if (side > 0) {
        says.push({ lines: [[[-1.7, 0.9], [0.36, 0.9], [1.2, 0.55], [1.5, 0], [1.2, -0.66], [0.45, -0.95], [-0.9, -0.95]], [[-0.94, 1.55], [-1.7, 0.9], [-0.94, 0.25]]], thick: 0.4, ink });
      }
      keys.push({ name, mat: bar ? "player-key" : "plastic-char", outline: filleted(corners, 1.14, 45),
        pivot: [x, y + up((a + b) / 2) / 2], high: 1.14, says });
    }
  }
  if (!storm) {
    const outline = torch ? plate(-4.48, y - 4.48, 4.48, y + 4.48, 1.45, 2) : oval(0, y, rim, rim, 20);
    keys.push({ name: "navi", outline, mat: "player-mirror", pivot: [0, y], high: 1.13 });
  }
  return keys;
}

export function keycaps(row: Handset): PhoneKey[] {
  if (row.kind === "wide" || row.kind === "tall") return pager(row);
  return row.kind === "storm" ? [] : keyboard(row);
}

export function caps(row: Handset, keys: PhoneKey[], face: number): Piece[] {
  const floor = face - 0.33;
  const pieces = phoneKeys(keys, { face: floor, well: 0, travel: 0.48 }).map((p): Piece => {
    if (p.is !== "solid") return p;
    if (p.pen) return { ...p, group: `ink-${p.mat}` };
    return { ...p, group: `caps-${p.mat}`, inner: 0.3 };
  });
  if (row.kind === "pearl" || row.kind === "bar") {
    for (const key of keys) {
      if (key.mat !== "plastic-black" || !key.pivot) continue;
      const [x, y] = key.pivot;
      const span = row.kind === "pearl" ? 3.26 : key.name === "0" ? 2.15 : 1.65;
      const top = plate(x - span, y + (key.name === "0" ? -1.68 : 0.16), x + span, y + 2.37, 0.4, 2);
      pieces.push(sheet("player-key", top, place(0, 0, floor + 1.22), {
        lift: 0.012, press: { names: [key.name], travel: 0.48 }, only: "mesh",
      }));
    }
  }
  if (row.kind === "tour" || row.kind === "torch") {
    const [, , h] = row.size;
    const tour = row.kind === "tour";
    for (let i = 0; i < 4; i++) {
      const y = h - (tour ? 76 : 80.8) - (i - 0.5) * (tour ? 7.5 : 6.85);
      const path = Array.from({ length: 11 }, (_, j): Point => {
        const x = (j - 5) * 5.49;
        return [x, y + (tour ? 3.6 : 2.5) * (x / 25) ** 2];
      });
      pieces.push(plateOn("player-mirror", band(path, 0.6), face - 0.22, face + 0.34, 0.23));
    }
  }
  return pieces;
}
