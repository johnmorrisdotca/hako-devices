import { keyPlacements } from "../keys.ts";
import type { Material } from "../kit.ts";
import { circle, type Piece, place, type Point, pushed, roundRect, sheet, solid, stud } from "../solid.ts";
import { keypad } from "./calculator-parts.ts";
import { jack } from "./playstation-controls.ts";
import { layer } from "./flat-shell.ts";

type Face = ReturnType<typeof place>;
export const detail = { only: "mesh", weight: 0 } as const;
export const fine = { weight: 0.35, plain: true } as const;

export function miniJack(at: Face, collar: Material = "steel"): Piece[] {
  return [
    stud(collar, 3.35, 0.38, 0.16, at, fine, 16),
    ...jack(at.clone().multiply(place(0, 0, 0.38))),
  ];
}

// The insulating ring, the metal barrel and the pin at the bottom of the socket.
export function dcIn(at: Face, radius: number): Piece[] {
  return [
    sheet("plastic-char", circle(radius + 1.1, 20), at, { weight: 0.4 }),
    sheet("hole", circle(radius, 20), at, { lift: 0.12, weight: 0.35 }),
    stud("player-brass", 0.8, 0.5, 0.1, at.clone().multiply(place(0, 0, 0.12)), fine, 10),
  ];
}

export function display(at: Face, w: number, h: number, glass: Material): Piece[] {
  return [
    pushed("player-gunmetal-shade", roundRect(w, h, 0.8, 2), 0.55, 0.18, at, fine, 1),
    sheet(glass, roundRect(w - 1.8, h - 1.6, 0.45, 2), at, { weight: 0.4, lift: 0.58 }),
  ];
}

export interface Key {
  name: string;
  x: number;
  y: number;
  w: number;
  h: number;
  mat: Material;
  symbol?: "play" | "stop" | "previous" | "next" | "pause" | "record";
}

const triangle = (x: number, r: number, sign = 1): Point[] =>
  [[x - r * sign, -r], [x + r * sign, 0], [x - r * sign, r]];
const line = (x: number, r: number): Point[] => [[x - 0.6, -r], [x + 0.6, -r], [x + 0.6, r], [x - 0.6, r]];

function sign(symbol: Key["symbol"], r: number): Point[][] {
  if (symbol === "play") return [triangle(0, r)];
  if (symbol === "stop") return [roundRect(1.6 * r, 1.6 * r, 0.2, 1)];
  if (symbol === "pause") return [line(-1.8, r), line(1.8, r)];
  if (symbol === "record") return [circle(r, 14)];
  const s = symbol === "next" ? 1 : -1;
  return [triangle(-s * r, r * 0.94, s), triangle(s * r, r * 0.94, s), line(2.35 * r * s, r)];
}

// Each row is a group of separate, slightly bevelled caps. The symbols travel with the caps.
export function transport(at: Face, keys: Key[], height: number, travel: number): Piece[] {
  const layout = keyPlacements({
    u: 1,
    rows: keys.map(({ x, y, w, h, mat }) => ({ x, y, h, keys: [w], gap: 0, material: mat })),
  });
  const kinds = Object.fromEntries(keys.map(({ mat }) => [mat, {
    mat, travel, bright: true, well: 0.18,
    shape: { height, inset: [0.35, 0.35, 0.35] as const, round: 0.65 },
  }]));
  const caps = keypad(layout.map((p, i) => ({ ...p, kind: keys[i].mat, name: keys[i].name })), kinds, at);
  const marks = keys.flatMap(({ name, x, y, h, symbol }) => {
    if (!symbol) return [];
    const press = { names: [name], travel };
    const face = at.clone().multiply(place(x, y, height));
    const r = Math.min(h * 0.24, 2.9);
    const signs = symbol === "play" && name === "play-pause"
      ? [triangle(-5.7, r + 0.4), line(5, r), line(8.7, r)]
      : sign(symbol, r);
    return signs.map(points => sheet(symbol === "record" ? "wire-red" : "player-bay", points, face, { press, weight: 0.25 }));
  });
  return [...caps, ...marks];
}

/** The exposed edge of the volume wheel. Its centre is inside the case. */
export function wheel(at: Face, r: number, h: number): Piece[] {
  const ribs = Array.from({ length: 64 }, (_, i): Point => {
    const a = Math.PI * i / 32;
    const radius = i % 2 ? r : r - 0.36;
    return [radius * Math.cos(a), radius * Math.sin(a)];
  });
  return [
    solid("player-key", layer(ribs, -h / 2, h / 2), at, { ...fine, line: layer(circle(r, 28), -h / 2, h / 2) }),
  ];
}
