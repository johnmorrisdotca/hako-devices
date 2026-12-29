// The case of a calculator that stands up with its face on z = 0: outlines one behind another, each as deep at every height as it is asked to be, so a case can be a wedge, or thinner at one end.
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import type { Material, Vec3 } from "../kit.ts";
import { atDepth, type Point, roundRect, skin, solid, type Solid, type SolidOptions, surface } from "../solid.ts";

/** One outline of a case: half its width at each height, its two ends, its corners' radius, and how far behind the face it is at each height. */
export interface Ring {
  half: number | ((y: number) => number);
  low: number;
  high: number;
  r: number;
  deep: number | ((y: number) => number);
}

const at = (value: number | ((y: number) => number), y: number) => (typeof value === "number" ? value : value(y));

/** The right half of a ring from its foot to its top, with a point at each of the heights that are bent. */
function halfRing(ring: Ring, bends: readonly number[], seg: number): Vec3[] {
  const { low, high, r } = ring;
  const widest = 100;
  const corner = roundRect(2 * widest, high - low, r, seg);
  const top = corner.slice(0, seg + 1);
  const foot = corner.slice(3 * (seg + 1));
  const [y0, y1] = [low + r + 0.01, high - r - 0.01];
  const side = bends.map((y): Point => [widest, Math.min(y1, Math.max(y0, y)) - (low + high) / 2]);
  return [...foot, ...side, ...top].map(([x, y]) => {
    const up = y + (low + high) / 2;
    return [at(ring.half, up) - (widest - x), up, -at(ring.deep, up)];
  });
}

const mirrored = (half: readonly Vec3[]): Vec3[] => [...half].reverse().map(([x, y, z]) => [-x, y, z]);

/** The outline of a ring as points of its face, for a plate that closes it. */
export const outlineOfRing = (ring: Ring, bends: readonly number[], seg = 4): Point[] => {
  const half = halfRing(ring, bends, seg);
  return [...half, ...mirrored(half)].map(([x, y]) => [x, y]);
};

/** A surface across a ring from one side to the other, looking back or forward. */
export const acrossRing = (ring: Ring, bends: readonly number[], back: boolean, seg = 4) => {
  const rows = halfRing(ring, bends, seg).map(([x, y, z]): Vec3[] => [[-x, y, z], [x, y, z]]);
  return surface(back ? rows.reverse() : rows, 40);
};

const loopOf = (ring: Ring, bends: readonly number[], seg: number) => {
  const half = halfRing(ring, bends, seg);
  return [...half, ...mirrored(half)];
};

/** A line round a case where its halves meet, for the drawing: a narrow band between two rings. */
export const band = (rings: readonly Ring[], bends: readonly number[]): Solid => solid("hole", skin(rings.map((ring) => loopOf(ring, bends, 4)), 32, [false, false]), undefined, { weight: 0.4, only: "drawing", plain: true });

/** The case through its rings, from the face to the back, closed at the back and open at the face. `bends` are the heights where its depth or its width changes its way; the drawing leaves the rings of the groove at its seam out. */
export function wedge(mat: Material, rings: readonly Ring[], bends: readonly number[], more: SolidOptions & { smooth?: number; seg?: number; groove?: readonly number[] } = {}): Solid {
  const { smooth = 32, seg = 4, groove = [], ...rest } = more;
  const made = (list: readonly Ring[], n: number) => mergeGeometries([skin(list.map((ring) => loopOf(ring, bends, n)), smooth, [false, false]), acrossRing(list[list.length - 1], bends, true, n)]);
  return solid(mat, made(rings, seg), undefined, { weight: 1.6, crease: 28, line: made(rings.filter((_, i) => !groove.includes(i)), 3), ...rest });
}

/** The outline of a case as points round it, from the right half of it: from the middle of its foot up to the middle of its top. */
export const bothHalves = (half: readonly Point[]): Point[] => [...half, ...[...half].reverse().filter(([x]) => x > 0).map(([x, y]): Point => [-x, y])];

/** An outline drawn in on all sides by `by`, keeping its shape. */
export function drawnIn(points: readonly Point[], by: number): Point[] {
  const [xs, ys] = [points.map(([x]) => x), points.map(([, y]) => y)];
  const [w, y0, y1] = [Math.max(...xs), Math.min(...ys), Math.max(...ys)];
  const mid = (y0 + y1) / 2;
  return points.map(([x, y]) => [x * (1 - by / w), mid + (y - mid) * (1 - by / (y1 - mid))]);
}

/** A moulded case of any outline, from its face at z = 0 to its back: each step says how far the outline is drawn in and how far behind the face it is. Open at the face. `drawn` is an outline of fewer points for the drawing. */
export function moulded(mat: Material, outline: readonly Point[], steps: readonly (readonly [number, number])[], more: SolidOptions & { smooth?: number; groove?: readonly number[]; drawn?: readonly Point[]; openBack?: boolean } = {}): Solid {
  const { smooth = 34, groove = [], drawn = outline, openBack = false, ...rest } = more;
  const made = (points: readonly Point[], list: readonly (readonly [number, number])[], close: boolean) => skin(list.map(([by, deep]) => atDepth(drawnIn(points, by), -deep)), smooth, [false, close]);
  return solid(mat, made(outline, steps, !openBack), undefined, { weight: 1.6, crease: 30, line: made(drawn, steps.filter((_, i) => !groove.includes(i)), true), ...rest });
}

/** The line where the halves of a moulded case meet, for the drawing. */
export const mouldedBand = (outline: readonly Point[], deep: number, wide = 0.8): Solid =>
  solid("hole", skin([atDepth(outline, -deep), atDepth(outline, -deep - wide)], 32, [false, false]), undefined, { weight: 0.4, only: "drawing", plain: true });
