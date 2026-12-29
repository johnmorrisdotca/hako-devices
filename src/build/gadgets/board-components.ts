import type { Material, Vec3 } from "../kit.ts";
import { atDepth, circle, type Piece, place, type Point, roundRect, sheet, solid, type Solid, surface } from "../solid.ts";
import { layer } from "./flat-shell.ts";
import { at, type Face } from "./sbc-connectors.ts";
import { batch, chip, detail, part, type Part, pitch, silk } from "./sbc-parts.ts";

export function switchKey(face: Face, x: number, y: number, name: string, small = false): Piece[] {
  const base = at(face, x, y);
  const w = small ? 4.5 : 6;
  const d = small ? 3.5 : 6;
  const well = small ? roundRect(3.65, 2.85, 1.2, 3) : circle(1.95, 12);
  const cap = small ? roundRect(3.2, 2.4, 1, 3) : circle(1.7, 12);
  const height = small ? 1.1 : 2.6;
  const pieces: Piece[] = [
    part(base, "plastic-black", [0, 0, w, d], 0.4, 0, 0.3, detail),
    solid("steel", layer(roundRect(w, d, 0.4, 2), 0.4, height, [well], [0, 0.16]), base, {
      line: layer(roundRect(w, d, 0), 0, height),
    }),
    solid("plastic-white", layer(cap, 0.5, height + 0.85, [], [0, 0.3]), base, {
      press: { names: [name], travel: 0.2 }, line: layer(circle(1.5, 8), 0.5, height + 0.85),
    }),
  ];
  for (const s of [-1, 1]) {
    for (const v of [-1, 1]) {
      pieces.push(part(base, "alu", [s * (w / 2 + 0.35), v * (d / 2 - 0.7), 1.2, 0.85], 0.45, 0, 0.16, detail));
    }
  }
  return pieces;
}

export function pinWords(face: Face, words: readonly string[], x: number, y: number, angle: number, size = 0.95) {
  return words.flatMap((word, i) => word ? [silk(face, word, x + 2.54 * i, y, size, angle)] : []);
}

export function leads(face: Face, size: Part, count: number, pitchMm: number, h = 1, sides = 4): Piece[] {
  const [x, y, w, d] = size;
  const legs: Solid[] = [];
  const width = pitchMm * 0.53;
  const bend: Point[] = [[-width / 2, 0], [width / 2, 0]];
  const foot = surface([
    atDepth(bend, h * 0.58), atDepth(bend, h * 0.58).map(([a, , b]): Vec3 => [a, 0.4, b]),
    atDepth(bend, 0.16).map(([a, , b]): Vec3 => [a, 0.86, b]),
    atDepth(bend, 0.16).map(([a, , b]): Vec3 => [a, 1.45, b]),
  ]);
  for (let i = 0; i < sides; i++) {
    const edge = (i % 2 ? w : d) / 2;
    for (const u of pitch(-(count - 1) * pitchMm / 2, count, pitchMm)) {
      const frame = place(0, 0, 0, 0, 0, i * 90).multiply(place(u, edge, 0));
      legs.push(solid("alu", foot, frame));
    }
  }
  return [...chip(face, size, h), batch("alu", legs, at(face, x, y))];
}

export function lamp(face: Face, x: number, y: number, mat: Material = "led-amber", turn = 0): Piece[] {
  const base = at(face, x, y, 0, turn);
  return [
    part(base, "alu", [0, 0, 2.4, 1.15], 0.4, 0, 0.15, detail),
    part(base, "plastic-white", [0, 0, 1.55, 1.08], 0.36, 0.4, 0.16, detail),
    sheet(mat, roundRect(0.82, 0.64, 0.15, 1), base, { lift: 0.77, ...detail }),
  ];
}

export function solderPads(face: Face, points: readonly Point[], radius = 0.8) {
  const pad = layer(circle(radius, 6), 0, 0.55, [], [0, 0.16]);
  return batch("steel", points.map(([x, y]) => solid("steel", pad, place(x, y))), face);
}

export function roundPort(face: Face, mat: Material, r: number, inner: number, depth: number): Piece[] {
  const bore = circle(inner, 16);
  return [
    solid(mat, layer(circle(r, 16), -depth, 0, [bore], [0, 0.3]), face, {
      line: layer(circle(r, 8), -depth, 0, [circle(inner, 8)]),
    }),
    sheet("hole", bore, face, { lift: 0.04 - depth, ...detail }),
  ];
}
