// A plain word printed or engraved on a face, as it is on the device, in our own letter shapes: no maker's lettering and no font.
import type { Piece as DeskPiece } from "../desk.ts";
import type { Material } from "../kit.ts";
import { place, type Point, sheet, type Solid, type SolidOptions } from "../solid.ts";
import { strokes } from "./calculator-parts.ts";
import { reach, spaced } from "./ink.ts";

/** Letters filled in, for a word printed large and heavy: outlines where a capital is one high about its middle, from left to right. */
const HEAVY: Readonly<Record<string, readonly Point[]>> = {
  t: [[-0.23, 0.18], [-0.13, 0.18], [-0.13, 0.36], [0.04, 0.42], [0.04, 0.18], [0.2, 0.18], [0.2, 0.03], [0.04, 0.03], [0.04, -0.27], [0.07, -0.34], [0.13, -0.36], [0.2, -0.35], [0.21, -0.49], [0.08, -0.5], [-0.05, -0.47], [-0.11, -0.4], [-0.13, -0.28], [-0.13, 0.03], [-0.23, 0.03]],
  v: [[-0.34, 0.18], [-0.15, 0.18], [0, -0.3], [0.15, 0.18], [0.34, 0.18], [0.09, -0.5], [-0.09, -0.5]],
};

/** How a word is set: `wide` is its whole width in millimetres, `weight` its stroke as a part of the height, `lean` how far it slopes, `turn` degrees on the face, `heavy` filled letters where there are any, `framed` a frame with round corners about it. */
export interface Setting {
  wide?: number;
  weight?: number;
  lean?: number;
  turn?: number;
  heavy?: boolean;
  framed?: boolean;
}

/** The height of a domed face under each point of a word. */
type Under = (x: number, z: number) => number;

/** A face that stands this little out under a word, in millimetres, is flat. */
const LEVEL = 0.03;

function drape(ink: Solid, on: Under): void {
  const at = ink.mesh.getAttribute("position");
  for (let i = 0; i < at.count; i++) at.setZ(i, at.getZ(i) + on(at.getX(i), at.getY(i)));
  for (const line of ink.pen?.lines ?? []) for (const point of line) point[2] += on(point[0], point[1]);
}

/** A line cut into pieces short enough for a drawing of it to follow a dome. */
const short = (line: readonly Point[]): Point[] =>
  line.flatMap(([x, y], i): Point[] => {
    const next = line[i + 1];
    if (!next) return [[x, y]];
    const n = Math.max(1, Math.ceil(Math.hypot(next[0] - x, next[1] - y) / reach()));
    return Array.from({ length: n }, (_, k): Point => [x + ((next[0] - x) * k) / n, y + ((next[1] - y) * k) / n]);
  });

/** A frame with round corners about a word of that height. */
function around(flat: readonly (readonly Point[])[], high: number): Point[] {
  const half = Math.max(...flat.flat().map(([x]) => Math.abs(x))) + high * 0.8;
  const [up, r] = [high * 1.05, high * 0.45];
  const corner = (cx: number, cy: number, from: number) => [0, 45, 90].map((turn): Point => [cx + r * Math.cos(((from + turn) * Math.PI) / 180), cy + r * Math.sin(((from + turn) * Math.PI) / 180)]);
  const out = [...corner(half - r, up - r, 0), ...corner(r - half, up - r, 90), ...corner(r - half, r - up, 180), ...corner(half - r, r - up, 270)];
  return [...out, out[0]];
}

/** Smaller capitals than these are in the model only: they are too fine for a line drawing. */
const DRAWN = 4;

/** A word about the middle of its frame, its capitals `high` tall, lying on the face; `on` is how far a domed face stands out under each of its points. */
export function printed(mat: Material, word: string, high: number, at: ReturnType<typeof place>, { wide, weight = 0.13, lean, turn = 0, heavy = false, framed = false, on, ...more }: SolidOptions & Setting & { on?: Under } = {}): Solid[] {
  const face = at.clone().multiply(place(0, 0, 0, 0, 0, turn));
  if (high < DRAWN) more.only ??= "mesh";
  if (!heavy) {
    const set = spaced(word, high, wide, weight);
    const flat = lean ? set.lines.map((line) => line.map(([x, y]): Point => [x + y * lean, y])) : set.lines;
    // ink on a flat face needs no points between its corners
    const dome = on && flat.flatMap(short).some(([x, y]) => Math.abs(on(x, y)) > LEVEL) ? on : undefined;
    const ink = strokes(mat, dome ? flat.map(short) : flat, set.thick, face, more, 0.05, dome ? reach() : undefined);
    if (dome) drape(ink, dome);
    return framed ? [ink, strokes(mat, [around(flat, set.high)], set.high * 0.1, face, more)] : [ink];
  }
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

/** The same for a device drawn in shapes: the word lies on the plane y = 0 of its frame and reads from +Z. */
export function signed(mat: Material, word: string, high: number, frame: ReturnType<typeof place>, { weight = 0.13, on = () => 0, fine = high < DRAWN, ...setting }: Setting & { on?: Under; fine?: boolean } = {}): DeskPiece {
  const { lines, thick } = spaced(word, high, setting.wide, weight);
  const lean = setting.lean ?? 0;
  return { is: "signs", only: fine ? "mesh" : undefined, frame, thick, marks: [{ mat, y: on, lines: lines.map((line) => line.map(([x, y]): Point => [x + y * lean, -y])) }] };
}
