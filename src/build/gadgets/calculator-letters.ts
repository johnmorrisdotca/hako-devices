// Plain writing for a calculator's keys and plates: small letters and signs beside the capitals of letters.ts, set at their own widths. Drawn here, in no maker's lettering.
import type { Point } from "../solid.ts";
import { STROKES } from "./letters.ts";

type Lines = readonly (readonly Point[])[];

/** A piece of an oval about (cx, cy), from one angle to another in degrees. */
const arc = (cx: number, cy: number, rx: number, ry: number, from: number, to: number, steps = Math.max(2, Math.ceil(Math.abs(to - from) / 45))): Point[] =>
  Array.from({ length: steps + 1 }, (_, i): Point => {
    const a = ((from + ((to - from) * i) / steps) * Math.PI) / 180;
    return [cx + rx * Math.cos(a), cy + ry * Math.sin(a)];
  });
const oval = (cx: number, cy: number, rx: number, ry: number) => arc(cx, cy, rx, ry, 0, 360, 8);
/** A dot: a stroke as long as it is wide. */
const dot = (x: number, y: number): Point[] => [[x - 0.07, y], [x + 0.07, y]];
// a small letter stands from -0.5 to 0.18
const [MID, HALF] = [-0.16, 0.34];
const bowl = (from = 0, to = 360) => arc(0, MID, 0.28, HALF, from, to, from === 0 && to === 360 ? 8 : undefined);
const ex: Lines = [[[-0.25, 0.18], [0.25, -0.5]], [[0.25, 0.18], [-0.25, -0.5]]];
const why: Lines = [[[-0.26, 0.18], [0, -0.44]], [[0.26, 0.18], [-0.12, -0.78]]];
const shaft = (y0: number, y1: number, x = 0): Point[] => [[x, y0], [x, y1]];

const SIGNS: Readonly<Record<string, Lines>> = {
  J: [[[0.2, 0.5], [0.2, -0.26], [0.1, -0.46], [-0.06, -0.5], [-0.22, -0.4], [-0.26, -0.22]]],
  Q: [oval(0, 0, 0.38, 0.5), [[0.1, -0.2], [0.38, -0.54]]],
  a: [bowl(), shaft(0.18, -0.5, 0.28)],
  c: [bowl(50, 310)],
  d: [bowl(), shaft(0.5, -0.5, 0.28)],
  e: [[[-0.27, MID], [0.27, MID], ...arc(0, MID, 0.28, HALF, 30, 310)]],
  f: [[[0.2, 0.48], [0.06, 0.5], [-0.04, 0.38], [-0.04, -0.5]], [[-0.2, 0.18], [0.18, 0.18]]],
  g: [bowl(), [[0.28, 0.18], [0.28, -0.56], [0.12, -0.78], [-0.2, -0.74]]],
  h: [shaft(0.5, -0.5, -0.26), [...arc(0, -0.08, 0.26, 0.26, 180, 0), [0.26, -0.5]]],
  i: [shaft(0.18, -0.5), dot(0, 0.42)],
  j: [[[0.06, 0.18], [0.06, -0.62], [-0.04, -0.78], [-0.18, -0.76]], dot(0.06, 0.42)],
  k: [shaft(0.5, -0.5, -0.22), [[0.22, 0.18], [-0.22, -0.18]], [[-0.06, -0.06], [0.24, -0.5]]],
  l: [shaft(0.5, -0.5)],
  m: [shaft(0.18, -0.5, -0.4), [...arc(-0.2, -0.04, 0.2, 0.22, 180, 0), [0, -0.5]], [...arc(0.2, -0.04, 0.2, 0.22, 180, 0), [0.4, -0.5]]],
  n: [shaft(0.18, -0.5, -0.26), [...arc(0, -0.08, 0.26, 0.26, 180, 0), [0.26, -0.5]]],
  o: [bowl()],
  p: [bowl(), shaft(0.18, -0.78, -0.28)],
  q: [bowl(), shaft(0.18, -0.78, 0.28)],
  r: [shaft(0.18, -0.5, -0.12), [[-0.12, -0.12], [0, 0.12], [0.2, 0.18]]],
  s: [[[0.22, 0.08], [0.08, 0.18], [-0.12, 0.17], [-0.22, 0.04], [-0.16, -0.1], [0.18, -0.24], [0.23, -0.38], [0.1, -0.5], [-0.12, -0.5], [-0.24, -0.4]]],
  t: [[[-0.04, 0.42], [-0.04, -0.4], [0.06, -0.5], [0.2, -0.48]], [[-0.22, 0.18], [0.2, 0.18]]],
  u: [[[-0.26, 0.18], ...arc(0, -0.24, 0.26, 0.26, 180, 360)], shaft(0.18, -0.5, 0.26)],
  v: [[[-0.26, 0.18], [0, -0.5], [0.26, 0.18]]],
  w: [[[-0.38, 0.18], [-0.19, -0.5], [0, 0.1], [0.19, -0.5], [0.38, 0.18]]],
  x: ex,
  y: why,
  z: [[[-0.24, 0.18], [0.24, 0.18], [-0.24, -0.5], [0.24, -0.5]]],
  π: [[[-0.36, 0.08], [-0.26, 0.18], [0.36, 0.18]], [[-0.14, 0.18], [-0.2, -0.5]], [[0.14, 0.18], [0.12, -0.36], [0.2, -0.5], [0.3, -0.46]]],
  Σ: [[[0.3, 0.34], [0.3, 0.5], [-0.3, 0.5], [0.06, 0], [-0.3, -0.5], [0.3, -0.5], [0.3, -0.34]]],
  σ: [bowl(), [[0, 0.18], [0.36, 0.18]]],
  Δ: [[[-0.36, -0.48], [0, 0.48], [0.36, -0.48], [-0.36, -0.48]]],
  θ: [oval(0, 0, 0.28, 0.5), [[-0.27, 0], [0.27, 0]]],
  // an x and a y with a bar or a roof over them
  "¯": [...ex, [[-0.22, 0.42], [0.22, 0.42]]],
  "ˆ": [...why, [[-0.2, 0.34], [0, 0.52], [0.2, 0.34]]],
  "+": [[[-0.34, 0], [0.34, 0]], [[0, 0.34], [0, -0.34]]],
  "-": [[[-0.32, 0], [0.32, 0]]],
  "×": [[[-0.3, 0.3], [0.3, -0.3]], [[0.3, 0.3], [-0.3, -0.3]]],
  "÷": [[[-0.36, 0], [0.36, 0]], dot(0, 0.3), dot(0, -0.3)],
  "=": [[[-0.34, 0.16], [0.34, 0.16]], [[-0.34, -0.16], [0.34, -0.16]]],
  "≤": [[[0.24, 0.42], [-0.24, 0.12], [0.24, -0.18]], [[-0.24, -0.42], [0.24, -0.42]]],
  "≥": [[[-0.24, 0.42], [0.24, 0.12], [-0.24, -0.18]], [[-0.24, -0.42], [0.24, -0.42]]],
  // the two signs that stand between an x and a y that change places, one over the other
  "≷": [[[-0.2, 0.5], [0.2, 0.27], [-0.2, 0.05]], [[0.2, -0.05], [-0.2, -0.27], [0.2, -0.5]]],
  // the sign for a power, and the sign for a space
  "∧": [[[-0.3, -0.14], [0, 0.16], [0.3, -0.14]]],
  "⎵": [[[-0.36, -0.2], [-0.36, -0.44], [0.36, -0.44], [0.36, -0.2]]],
  "∨": [[[-0.3, 0.14], [0, -0.16], [0.3, 0.14]]],
  "‹": [[[0.14, 0.3], [-0.16, 0], [0.14, -0.3]]],
  "›": [[[-0.14, 0.3], [0.16, 0], [-0.14, -0.3]]],
  // the filled arrows on the keys that move a mark: strokes that lie side by side
  "▲": [[[-0.5, -0.3], [0.5, -0.3], [0, 0.3], [-0.5, -0.3]], [[-0.24, -0.12], [0.24, -0.12]]],
  "▼": [[[-0.5, 0.3], [0.5, 0.3], [0, -0.3], [-0.5, 0.3]], [[-0.24, 0.12], [0.24, 0.12]]],
  "◀": [[[0.3, -0.5], [0.3, 0.5], [-0.3, 0], [0.3, -0.5]], [[0.12, -0.24], [0.12, 0.24]]],
  "▶": [[[-0.3, -0.5], [-0.3, 0.5], [0.3, 0], [-0.3, -0.5]], [[-0.12, -0.24], [-0.12, 0.24]]],
  // the point in the middle of its key, and the one on the line
  "·": [[[-0.1, 0], [0.1, 0]]],
  ".": [dot(0, -0.44)],
  ",": [[[0.03, -0.4], [-0.06, -0.64]]],
  ":": [dot(0, 0.06), dot(0, -0.4)],
  "/": [[[0.2, 0.5], [-0.2, -0.5]]],
  "(": [[[0.12, 0.56], [-0.06, 0.26], [-0.1, 0], [-0.06, -0.26], [0.12, -0.56]]],
  ")": [[[-0.12, 0.56], [0.06, 0.26], [0.1, 0], [0.06, -0.26], [-0.12, -0.56]]],
  "[": [[[0.12, 0.54], [-0.08, 0.54], [-0.08, -0.54], [0.12, -0.54]]],
  "]": [[[-0.12, 0.54], [0.08, 0.54], [0.08, -0.54], [-0.12, -0.54]]],
  "{": [[[0.14, 0.56], [0.02, 0.5], [0, 0.1], [-0.12, 0], [0, -0.1], [0.02, -0.5], [0.14, -0.56]]],
  "}": [[[-0.14, 0.56], [-0.02, 0.5], [0, 0.1], [0.12, 0], [0, -0.1], [-0.02, -0.5], [-0.14, -0.56]]],
  "%": [oval(-0.26, 0.28, 0.15, 0.2), oval(0.26, -0.28, 0.15, 0.2), [[0.24, 0.5], [-0.24, -0.5]]],
  "!": [shaft(0.5, -0.2), dot(0, -0.44)],
  "?": [[[-0.24, 0.3], [-0.1, 0.48], [0.14, 0.46], [0.24, 0.26], [0, -0.02], [0, -0.2]], dot(0, -0.44)],
  "#": [[[-0.08, 0.46], [-0.2, -0.46]], [[0.2, 0.46], [0.08, -0.46]], [[-0.32, 0.15], [0.32, 0.15]], [[-0.32, -0.15], [0.32, -0.15]]],
  '"': [shaft(0.5, 0.24, -0.1), shaft(0.5, 0.24, 0.1)],
  "'": [shaft(0.5, 0.24)],
  "∫": [[[0.24, 0.5], [0.1, 0.54], [0.02, 0.36], [-0.02, -0.36], [-0.1, -0.54], [-0.24, -0.5]]],
  "↑": [shaft(-0.5, 0.48), [[-0.2, 0.2], [0, 0.48], [0.2, 0.2]]],
  "↓": [shaft(0.5, -0.48), [[-0.2, -0.2], [0, -0.48], [0.2, -0.2]]],
  "←": [[[0.4, 0], [-0.4, 0]], [[-0.14, 0.24], [-0.4, 0], [-0.14, -0.24]]],
  "→": [[[-0.4, 0], [0.4, 0]], [[0.14, 0.24], [0.4, 0], [0.14, -0.24]]],
  "⇄": [[[-0.2, 0.16], [0.24, 0.16], [0.1, 0.32]], [[0.2, -0.14], [-0.24, -0.14], [-0.1, -0.3]]],
  // the hook of a root: what follows stands under its bar
  "√": [[[-0.3, -0.02], [-0.18, 0.04], [-0.04, -0.5], [0.2, 0.6]]],
};

const glyph = (sign: string): Lines => {
  const lines = SIGNS[sign] ?? STROKES[sign];
  if (!lines) throw new Error(`no strokes for ${sign}`);
  return lines;
};

/** A word as strokes, `high` tall, about its middle. `^` raises what follows it, and `|` ends that; a root's bar runs over the rest of the word. */
export function written(word: string, high: number, { gap = 0.2, narrow = 1 }: { gap?: number; narrow?: number } = {}): Point[][] {
  const out: Point[][] = [];
  let x = 0;
  let up = false;
  let root: number | null = null;
  for (const sign of word) {
    if (sign === "^" || sign === "|") {
      up = sign === "^";
      continue;
    }
    if (sign === " ") {
      x += 0.36;
      continue;
    }
    const lines = glyph(sign);
    const [size, lift] = up ? [0.62, 0.3] : [1, 0];
    const all = lines.flat().map(([u]) => u);
    const [low, far] = [Math.min(...all), Math.max(...all)];
    for (const line of lines) out.push(line.map(([u, v]): Point => [x + (u - low) * size, v * size + lift]));
    x += (far - low) * size + (sign === "√" ? 0.02 : gap * size);
    if (sign === "√") root = x;
  }
  const wide = x - gap;
  if (root !== null) out.push([[root - 0.02, 0.6], [wide + 0.08, 0.6]]);
  return out.map((line) => line.map(([u, v]): Point => [(u - wide / 2) * high * narrow, v * high]));
}

// the seven strokes of a lit digit, from the top one round to the left ones and the middle one
const BARS: readonly (readonly [Point, Point])[] = [[[-0.24, 0.5], [0.24, 0.5]], [[0.28, 0.46], [0.28, 0.04]], [[0.28, -0.04], [0.28, -0.46]], [[-0.24, -0.5], [0.24, -0.5]], [[-0.28, -0.04], [-0.28, -0.46]], [[-0.28, 0.46], [-0.28, 0.04]], [[-0.24, 0], [0.24, 0]]];
const LIT: Readonly<Record<string, string>> = { 0: "012345", 1: "12", 2: "01346", 3: "01236", 4: "1256", 5: "02356", 6: "023456", 7: "012", 8: "0123456", 9: "012356", "-": "6" };

/** Digits of seven strokes, `high` tall, each `step` from the last, the first about the origin. A point belongs to the digit before it. */
export function digits(word: string, high: number, step: number, lean = 0.1): Point[][] {
  const out: Point[][] = [];
  let at = -1;
  for (const sign of word) {
    if (sign !== ".") at++;
    const bars = sign === "." ? [[[0.42, -0.5], [0.5, -0.5]] as const] : [...(LIT[sign] ?? "")].map((bar) => BARS[Number(bar)]);
    for (const bar of bars) out.push(bar.map(([u, v]): Point => [at * step + (u + v * lean) * high, v * high]));
  }
  return out;
}
