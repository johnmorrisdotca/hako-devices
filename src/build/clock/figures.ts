// Figures for dials, written with a pen of our own that is broad down the page and fine across it: no font and no maker's lettering.
import * as THREE from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import type { Material, Vec3 } from "../kit.ts";
import { type Point, type Solid, type SolidOptions, solid } from "../solid.ts";

/** One stroke of a figure, a capital being one high about its middle: a curve through its points, or straight between them. */
type Stroke = readonly [curve: boolean, ...points: readonly Point[]];

const round = (rx: number, ry: number, cy = 0): Stroke => [true, ...Array.from({ length: 13 }, (_, k): Point => [rx * Math.sin((k * Math.PI) / 6), cy + ry * Math.cos((k * Math.PI) / 6)])];
const SIX: readonly Point[] = [[0.2, 0.39], [0.06, 0.5], [-0.12, 0.41], [-0.23, 0.17], [-0.27, -0.12], [-0.2, -0.4], [0, -0.5], [0.2, -0.4], [0.26, -0.19], [0.18, 0.02], [0, 0.1], [-0.17, 0.02], [-0.255, -0.16]];
const FIGURES: Readonly<Record<string, readonly Stroke[]>> = {
  "0": [round(0.26, 0.5)],
  "1": [[false, [-0.15, 0.32], [0.03, 0.5], [0.03, -0.5]]],
  "2": [[true, [-0.25, 0.24], [-0.19, 0.42], [0, 0.5], [0.2, 0.41], [0.24, 0.2], [0.13, -0.04], [-0.09, -0.27], [-0.28, -0.49]], [false, [-0.28, -0.49], [0.28, -0.49]]],
  "3": [[true, [-0.24, 0.33], [-0.12, 0.47], [0.03, 0.5], [0.19, 0.41], [0.21, 0.24], [0.11, 0.09], [-0.07, 0.04]], [true, [-0.07, 0.04], [0.15, -0.02], [0.26, -0.2], [0.2, -0.41], [0, -0.5], [-0.17, -0.46], [-0.27, -0.32]]],
  "4": [[false, [0.1, -0.5], [0.1, 0.5], [-0.3, -0.21], [0.29, -0.21]]],
  "5": [[false, [0.22, 0.49], [-0.17, 0.49], [-0.22, 0.05]], [true, [-0.22, 0.05], [-0.05, 0.14], [0.15, 0.1], [0.26, -0.09], [0.24, -0.32], [0.07, -0.49], [-0.12, -0.48], [-0.26, -0.36]]],
  "6": [[true, ...SIX]],
  "7": [[false, [-0.26, 0.49], [0.27, 0.49]], [true, [0.27, 0.49], [0.11, 0.2], [-0.01, -0.14], [-0.06, -0.5]]],
  "8": [round(0.2, 0.235, 0.265), round(0.26, 0.265, -0.235)],
  "9": [[true, ...SIX.map(([x, y]): Point => [-x, -y])]],
  I: [[false, [0, 0.5], [0, -0.5]]],
  V: [[false, [-0.27, 0.5], [0, -0.5], [0.27, 0.5]]],
  X: [[false, [-0.27, 0.5], [0.27, -0.5]], [false, [0.27, 0.5], [-0.27, -0.5]]],
};
/** The little feet a heavy figure stands on. */
const SERIFS: Readonly<Record<string, readonly Stroke[]>> = {
  "1": [[false, [-0.13, -0.49], [0.19, -0.49]]],
  "4": [[false, [-0.03, -0.49], [0.23, -0.49]]],
  I: [[false, [-0.13, 0.49], [0.13, 0.49]], [false, [-0.13, -0.49], [0.13, -0.49]]],
  V: [[false, [-0.38, 0.49], [-0.16, 0.49]], [false, [0.18, 0.49], [0.36, 0.49]]],
  X: [[false, [-0.38, 0.49], [-0.16, 0.49]], [false, [0.18, 0.49], [0.36, 0.49]], [false, [-0.36, -0.49], [-0.18, -0.49]], [false, [0.16, -0.49], [0.38, -0.49]]],
};

export interface Hand {
  /** The pen's widest and finest stroke, as parts of a figure's height. */
  thick: number;
  thin: number;
  serif?: boolean;
  /** Degrees the pen is held from level: 0 is broad on uprights, about 25 broad on one arm of a V. */
  nib?: number;
  /** Narrower or wider figures than drawn. */
  wide?: number;
  gap?: number;
}

/** The points a stroke passes, `fine` steps to a part of a curve. */
const passing = ([curve, ...points]: Stroke, fine: number): Point[] =>
  curve ? new THREE.CatmullRomCurve3(points.map(([x, y]) => new THREE.Vector3(x, y, 0))).getPoints((points.length - 1) * fine).map((p): Point => [p.x, p.y]) : [...points];

/** A stroke as a flat ribbon, with round ends and corners. */
function ribbon(line: readonly Point[], high: number, pen: Hand, curve: boolean): number[] {
  const out: number[] = [];
  const nib = ((pen.nib ?? 0) * Math.PI) / 180;
  const width = (dx: number, dy: number) => ((pen.thin + (pen.thick - pen.thin) * Math.abs(dy * Math.cos(nib) - dx * Math.sin(nib)) ** 1.4) * high) / 2;
  const dirs = line.slice(1).map(([x, y], i): Point => {
    const [dx, dy] = [x - line[i][0], y - line[i][1]];
    const l = Math.hypot(dx, dy) || 1;
    return [dx / l, dy / l];
  });
  const tri = (a: Point, b: Point, c: Point) => {
    const area = (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]);
    if (Math.abs(area) > 1e-9) for (const [x, y] of area > 0 ? [a, b, c] : [a, c, b]) out.push(x, y, 0);
  };
  const dot = ([x, y]: Point, r: number) => {
    const at = (k: number): Point => [x + r * Math.cos((k * Math.PI) / 3), y + r * Math.sin((k * Math.PI) / 3)];
    for (let k = 1; k < 5; k++) tri(at(0), at(k), at(k + 1));
  };
  const sides = (i: number, d: Point): [Point, Point] => {
    const w = width(d[0], d[1]);
    return [[line[i][0] - d[1] * w, line[i][1] + d[0] * w], [line[i][0] + d[1] * w, line[i][1] - d[0] * w]];
  };
  const mean = (i: number): Point => {
    const [a, b] = [dirs[Math.max(0, i - 1)], dirs[Math.min(dirs.length - 1, i)]];
    const l = Math.hypot(a[0] + b[0], a[1] + b[1]) || 1;
    return [(a[0] + b[0]) / l, (a[1] + b[1]) / l];
  };
  dirs.forEach((dir, i) => {
    const [a, b] = sides(i, curve ? mean(i) : dir);
    const [c, d] = sides(i + 1, curve ? mean(i + 1) : dir);
    tri(a, b, d);
    tri(a, d, c);
  });
  line.forEach((point, i) => {
    if (curve && i > 0 && i < line.length - 1) return;
    const near = [dirs[i - 1], dirs[i]].filter(Boolean);
    dot(point, Math.min(...near.map(([x, y]) => width(x, y))));
  });
  return out;
}

/** What is written, flat about its own middle: its ink, and its middle lines for a drawing. */
export interface Written {
  mesh: THREE.BufferGeometry;
  lines: Vec3[][];
  wide: number;
  thick: number;
}

/** A number or a Roman one, `high` tall. */
export function write(text: string, high: number, pen: Hand): Written {
  const [ink, lines]: [number[], Vec3[][]] = [[], []];
  let left = 0;
  const { wide = 1, gap = 0.1 } = pen;
  [...text].forEach((sign, i) => {
    const strokes = [...(FIGURES[sign] ?? []), ...(pen.serif ? (SERIFS[sign] ?? []) : [])];
    if (!strokes.length) throw new Error(`no figure for ${sign}`);
    const xs = strokes.flatMap(([, ...points]) => points.map(([x]) => x * wide));
    const [low, far] = [Math.min(...xs) - pen.thick / 2, Math.max(...xs) + pen.thick / 2];
    if (i) left += gap;
    const set = (points: readonly Point[]) => points.map(([x, y]): Point => [(left - low + x * wide) * high, y * high * (1 - pen.thin)]);
    for (const stroke of strokes) {
      ink.push(...ribbon(set(passing(stroke, 3)), high, pen, stroke[0]));
      lines.push(set(passing(stroke, 1)).map(([x, y]): Vec3 => [x, y, 0]));
    }
    left += far - low;
  });
  const half = (left * high) / 2;
  for (let i = 0; i < ink.length; i += 3) ink[i] -= half;
  for (const line of lines) for (const point of line) point[0] -= half;
  const mesh = new THREE.BufferGeometry();
  mesh.setAttribute("position", new THREE.Float32BufferAttribute(ink, 3));
  mesh.setAttribute("normal", new THREE.Float32BufferAttribute(ink.map((_, i) => (i % 3 === 2 ? 1 : 0)), 3));
  return { mesh, lines, wide: 2 * half, thick: ((pen.thick + pen.thin) / 2) * high };
}

/** What is written, each in its own place on one face, as one solid; `drawn` is how much of its stroke a line drawing gives large figures. */
export function inked(mat: Material, list: readonly (readonly [Written, THREE.Matrix4])[], face: THREE.Matrix4, more: SolidOptions & { lift?: number; drawn?: number } = {}): Solid {
  const { lift = 0.18, drawn = 1, ...rest } = more;
  const up = new THREE.Matrix4().makeTranslation(0, 0, lift);
  const mesh = mergeGeometries(list.map(([written, at]) => written.mesh.clone().applyMatrix4(up.clone().multiply(at))));
  mesh.computeBoundingBox();
  const { min, max } = mesh.boundingBox as THREE.Box3;
  const room = new THREE.PlaneGeometry(max.x - min.x, max.y - min.y).translate((min.x + max.x) / 2, (min.y + max.y) / 2, lift).toNonIndexed();
  const lines = list.flatMap(([written, at]) => written.lines.map((line) => line.map((p) => new THREE.Vector3(...p).applyMatrix4(at).setZ(lift).toArray() as Vec3)));
  return solid(mat, mesh, face, { weight: 0, line: room, pen: { lines, thick: list[0][0].thick * drawn }, ...rest });
}
