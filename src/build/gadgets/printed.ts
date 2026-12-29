// A plain word printed or engraved on a face, as it is on the device, in our own letter shapes: no maker's lettering and no font.
import type { Material } from "../kit.ts";
import { place, type Point, sheet, type Solid, type SolidOptions } from "../solid.ts";
import { written } from "./calculator-letters.ts";
import { strokes } from "./calculator-parts.ts";

/** Letters filled in, for a word printed large and heavy: outlines where a capital is one high about its middle, from left to right. */
const HEAVY: Readonly<Record<string, readonly Point[]>> = {
  t: [[-0.23, 0.18], [-0.13, 0.18], [-0.13, 0.36], [0.04, 0.42], [0.04, 0.18], [0.2, 0.18], [0.2, 0.03], [0.04, 0.03], [0.04, -0.27], [0.07, -0.34], [0.13, -0.36], [0.2, -0.35], [0.21, -0.49], [0.08, -0.5], [-0.05, -0.47], [-0.11, -0.4], [-0.13, -0.28], [-0.13, 0.03], [-0.23, 0.03]],
  v: [[-0.34, 0.18], [-0.15, 0.18], [0, -0.3], [0.15, 0.18], [0.34, 0.18], [0.09, -0.5], [-0.09, -0.5]],
};

/** A word about the middle of its frame, its capitals `high` tall, turned `turn` degrees on the face. `heavy` fills the letters that have a filled shape. */
export function printed(mat: Material, word: string, high: number, at: ReturnType<typeof place>, { turn = 0, heavy = false, ...more }: SolidOptions & { turn?: number; heavy?: boolean } = {}): Solid[] {
  const face = at.clone().multiply(place(0, 0, 0, 0, 0, turn));
  if (!heavy) return [strokes(mat, written(word, high), high * 0.13, face, more, 0.05)];
  const gap = 0.07;
  const sizes = [...word].map((sign) => {
    const xs = HEAVY[sign].map(([x]) => x);
    return [Math.min(...xs), Math.max(...xs)];
  });
  let left = -(sizes.reduce((sum, [low, far]) => sum + far - low, 0) + gap * (word.length - 1)) / 2;
  return [...word].map((sign, i) => {
    const [low, far] = sizes[i];
    const outline = HEAVY[sign].map(([x, y]): Point => [(left + x - low) * high, y * high]);
    left += far - low + gap;
    return sheet(mat, outline, face, { weight: 0.4, lift: 0.08, ...more });
  });
}
