import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { consoleKeys, cursors, eightBit, functions, type Key, keyName, numberPad, stRows } from "../../atari-keys.ts";
import type { Material } from "../kit.ts";
import { atDepth, inset, type Piece, place, type Point, roundRect, sheet, skin, solid } from "../solid.ts";
import { written } from "./calculator-letters.ts";
import { strokes } from "./calculator-parts.ts";

type Frame = ReturnType<typeof place>;
const fine = { only: "mesh", weight: 0 } as const;

function legend(word: string, y: number, width: number, high: number): Point[][] {
  const signs: Record<string, Point[][]> = {
    "|": [[[0, -0.5], [0, 0.5]]],
    "\\": [[[-0.28, 0.5], [0.28, -0.5]]],
    "`": [[[-0.15, 0.5], [0.1, 0.2]]],
    "~": [[[-0.4, -0.1], [-0.2, 0.1], [0.2, -0.1], [0.4, 0.1]]],
    "‹": [[[0.35, 0.4], [-0.35, 0], [0.35, -0.4]]],
    "›": [[[-0.35, 0.4], [0.35, 0], [-0.35, -0.4]]],
    "∧": [[[-0.32, -0.2], [0, 0.3], [0.32, -0.2]]],
  };
  const lines = signs[word] ?? written(word, 1);
  const wide = Math.max(...lines.flat().map(([x]) => Math.abs(x))) * 2;
  const size = Math.min(high, (width - 2) / Math.max(wide, 0.4));
  return lines.map((line) => line.map(([x, v]): Point => [x * size, y + v * size]));
}

function cap(key: Key, at: Frame, w: number, d: number, model: "400" | "xl" | "st"): Piece[] {
  const [code, word, upper] = model === "xl" && key[0] === "CapsLock" ? ["CapsLock", "CAPS", ""] : key;
  const flat = model === "400";
  const st = model === "st";
  const strip = !st && code.startsWith("F");
  const membrane = flat && !strip;
  const high = membrane ? 0.48 : strip ? 4 : st ? 10 : 9;
  const press = { names: [keyName(code, st)], travel: membrane ? 0.22 : strip ? 1.6 : 3.5 };
  const mat: Material = st ? "atari-key" : strip ? (flat ? "atari-gold" : "atari-silver") :
    flat ? (code.startsWith("Shift") ? "atari-ochre" : code === "ControlLeft" ? "atari-gold" : "atari-brown") : "atari-smooth";
  const ink = st || mat === "atari-gold" ? "atari-grain" : "atari-ivory";
  const edge = membrane ? 0.25 : 0.65;
  const taper = membrane || strip ? 0 : 1.2;
  const radius = membrane ? 2.2 : 0.9;
  const rim = roundRect(w, d, radius, 1);
  const shoulder = roundRect(w - 2 * taper, d - 2 * taper, radius, 1);
  const top = inset(shoulder, edge);
  const base = membrane ? 0 : -1.6;
  const mesh = skin([atDepth(rim, base), atDepth(shoulder, high - edge), atDepth(top, high)], 42, [false, true]);
  const line = skin([atDepth(roundRect(w, d, 0), 0), atDepth(roundRect(w - 2 * taper, d - 2 * taper, 0), high)], 30, [false, true]);
  const piece = solid(mat, mesh, at, { press, line, group: mat, weight: 0.5, plain: true, tint: true, inner: 0 });
  const width = w - 2 * (taper + edge);
  const lines: Point[][] = [];
  if (word && (!strip || flat)) {
    const size = word.length === 1 ? (upper ? 3.65 : 5.2) : 2.8;
    const lower = flat && code === "ControlLeft" ? "CTRL" : word;
    if (code === "Backspace" && !st && !flat) {
      lines.push(...legend("BACK", -1.5, width, 2.1), ...legend("SPACE", -4.1, width, 2.1));
    } else {
      lines.push(...legend(code === "Backspace" && flat ? "BACK S" : lower, upper ? -3 : 0, width, size));
    }
    if (upper) {
      const signs = upper.split(" ");
      for (const [i, sign] of signs.entries()) {
        const x = signs.length === 1 ? 0 : (i ? 1 : -1) * width * 0.23;
        for (const line of legend(sign, 3.1, width / signs.length, sign.length > 1 ? 2.3 : 3.8))
          lines.push(line.map(([u, v]): Point => [u + x, v]));
      }
    }
  }
  const print = lines.length ? [strokes(ink, lines, word.length === 1 ? 0.54 : 0.36, place(), fine, high).mesh] : [];
  if (membrane) {
    print.push(sheet(ink, top, place(), { holes: [inset(top, 0.48)], lift: high + 0.06 }).mesh);
  }
  const pieces: Piece[] = [piece];
  if (print.length) {
    const writing = mergeGeometries(print);
    // A still model needs its own print. The moving cap carries the same ink.
    piece.writing = { mat: ink, mesh: writing };
    pieces.push(solid(ink, writing, at, { ...fine, split: () => [] }));
  }
  if (!membrane || !upper) return pieces;
  const band = roundRect(w - 1.5, d / 2 - 0.75, 1.4, 1);
  pieces.push(sheet("atari-ochre", band, at.clone().multiply(place(0, d / 4 - 0.15)), { ...fine, press, lift: high + 0.025 }));
  return pieces;
}

export function keyboard(at: Frame, model: "400" | "xl" | "st"): Piece[] {
  const st = model === "st";
  const flat = model === "400";
  const pitch = flat ? 15.4 : 19;
  const step = flat ? 16.4 : 19;
  const pieces: Piece[] = [];
  const row = (keys: readonly Key[], left: number, y: number) => {
    let x = left;
    for (const key of keys) {
      const w = (key[3] ?? 1) * pitch;
      const tall = st && (key[0] === "Enter" || key[0] === "NumpadEnter");
      const pos = at.clone().multiply(place(x + w / 2, y - (tall ? step / 2 : 0)));
      pieces.push(...cap(key, pos, w - (flat ? 2.3 : 1.25), (tall ? 2 : 1) * step - (flat ? 3.1 : 1.3), model));
      x += w;
    }
  };
  const rows = st ? stRows : eightBit;
  for (const [i, keys] of rows.entries()) {
    const start = st ? -220 + (i === 4 ? pitch : 0) : -7.5 * pitch + (i === 4 ? 2.5 * pitch : 0);
    row(keys, start, (2 - i) * step);
  }
  if (st) {
    for (const [i, key] of functions.entries()) {
      const pos = at.clone().multiply(place(-204 + i * 28.5, 59, 1, -12));
      pieces.push(...cap(key, pos, 26.8, 16, model));
    }
    for (const [i, keys] of cursors.entries()) row(keys, 84, (2 - i) * step);
    for (const [i, keys] of numberPad.entries()) row(keys, 146, (2 - i) * step);
  }
  return pieces;
}

export function controls(at: Frame, flat: boolean): Piece[] {
  const pieces: Piece[] = [];
  const keys = flat ? consoleKeys.slice(0, 4) : consoleKeys;
  for (const [i, key] of keys.entries()) {
    const y = flat ? [43, 24, -23, -43][i] : 42 - i * 21;
    const pos = at.clone().multiply(place(0, y));
    pieces.push(...cap(key, pos, flat ? 16 : 18, flat ? 16.5 : 19, flat ? "400" : "xl"));
    if (!flat) pieces.push(strokes("atari-ivory", legend(key[1], 0, 15, 2.2), 0.32, pos.clone().multiply(place(18, 0, 1)), fine));
  }
  return pieces;
}
