import type { Material } from "../kit.ts";
import { atDepth, inset, type Piece, place, type Point, roundRect, skin, solid } from "../solid.ts";
import { fine } from "./atari-case.ts";
import { written } from "./calculator-letters.ts";
import { strokes } from "./calculator-parts.ts";

type Frame = ReturnType<typeof place>;

const signs: Record<string, Point[][]> = {
  "^": [[[-0.34, -0.15], [0, 0.29], [0.34, -0.15]]],
  "~": [[[-0.4, -0.1], [-0.2, 0.1], [0.2, -0.1], [0.4, 0.1]]],
  "`": [[[-0.15, 0.5], [0.1, 0.2]]],
  "↵": [[[0.4, 0.45], [0.4, -0.14], [-0.4, -0.14]], [[-0.13, 0.1], [-0.4, -0.14], [-0.13, -0.38]]],
  "⇧": [[[-0.18, -0.5], [-0.18, 0], [-0.45, 0], [0, 0.48], [0.45, 0], [0.18, 0], [0.18, -0.5], [-0.18, -0.5]]],
  "⇆": [[[0.45, 0.2], [-0.45, 0.2], [-0.25, 0.43]], [[-0.45, -0.2], [0.45, -0.2], [0.25, -0.43]]],
};

export function legend(word: string, high: number, width: number, x = 0, y = 0): Point[][] {
  const lines = signs[word] ?? written(word.replaceAll("\\", "∖").replaceAll("|", "∣"), 1);
  const wide = Math.max(0.4, ...lines.flat().map(([u]) => Math.abs(u) * 2));
  const size = Math.min(high, width / wide);
  return lines.map((line) => line.map(([u, v]): Point => [x + u * size, y + v * size]));
}

export function print(at: Frame, word: string, high: number, width: number, ink: Material, thick = high * 0.12) {
  return strokes(ink, legend(word, high, width), thick, at, fine);
}

interface KeyStyle {
  mat: Material;
  ink: Material;
  height: number;
  taper: number;
  travel: number;
  edge: number;
  thick: number;
}

export const tall: KeyStyle = {
  mat: "atari-smooth", ink: "atari-ivory", height: 9, taper: 1.5, travel: 3.5, edge: 0.7, thick: 0.46,
};

// A short skirt extends into the well. Only the top and the foot of the
// taper are needed in the drawing, even for the wide keys.
export function cap(at: Frame, name: string, w: number, d: number, lines: Point[][], style: KeyStyle = tall, outline?: Point[]): Piece[] {
  const { mat, ink, height, taper, edge, travel, thick } = style;
  const foot = outline ?? roundRect(w, d, edge * 1.9, 1);
  const shoulder = inset(foot, taper);
  const top = inset(shoulder, edge);
  const mesh = skin([atDepth(foot, -1), atDepth(shoulder, height - edge), atDepth(top, height)], 43, [false, true]);
  const square = outline ?? roundRect(w, d, 0);
  const line = skin([atDepth(square, 0), atDepth(inset(square, taper), height)], 30, [false, true]);
  const key = solid(mat, mesh, at, {
    line, group: mat, weight: 0.5, plain: true, tint: true, inner: 0, press: { names: [name], travel },
  });
  if (!lines.length) return [key];
  const writing = strokes(ink, lines, thick, place(), fine, height).mesh;
  key.writing = { mat: ink, mesh: writing };
  return [key, solid(ink, writing, at, { ...fine, split: () => [] })];
}
