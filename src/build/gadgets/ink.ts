// The ink of strokes on a face: every letter one closed outline with real joints and round curves, so no piece of a stroke lies on another.
import * as THREE from "three";
import type { Point } from "../solid.ts";
import { written } from "./calculator-letters.ts";

/** How ink is laid: `turn` is the most a curve turns at one step, in degrees; `longest` cuts its triangles short enough to follow a dome. */
export interface Inking {
  turn?: number;
  longest?: number;
}

/** A turn sharper than this, in degrees, is a corner of the letter; a gentler one is a step of a curve. */
const CORNER = 70;
/** A mitre reaching past this many half widths is cut off. */
const MITRE = 1.6;
/** A full round is sixteen steps. */
const ROUND = 22.5;
/** A stroke finer than this, in millimetres, is too small for its curves to show their steps: they stay as drawn. */
const SMALL = 0.5;

/** Devices whose mesh has no room for round curves: their letters keep the points they are drawn with. */
const COARSE = new Set(["xbox-memory-unit", "xbox", "xbox-controller-duke", "xbox-controller-s", "vectrex", "ti-84-plus", "treo-650", "rpi-500-plus", "atari-400", "atari-520st", "ibm-thinkpad-701c", "atari-1040st", "beagleboard-org-beagleboard-xm", "nvidia-jetson-tk1", "qnap-tvs-h874", "sony-d-50"]);
let coarse = false;

/** Builds one device's part with the lettering it has room for. */
export function lettered<T>(key: string, make: () => T): T {
  coarse = COARSE.has(key);
  try {
    return make();
  } finally {
    coarse = false;
  }
}

const minus = (a: Point, b: Point): Point => [a[0] - b[0], a[1] - b[1]];
const along = (a: Point, b: Point, t: number): Point => [a[0] + b[0] * t, a[1] + b[1] * t];
const cross = (a: Point, b: Point) => a[0] * b[1] - a[1] * b[0];
const dot = (a: Point, b: Point) => a[0] * b[0] + a[1] * b[1];
const unit = (a: Point): Point => {
  const l = Math.hypot(a[0], a[1]) || 1;
  return [a[0] / l, a[1] / l];
};
const far = (a: Point, b: Point) => Math.hypot(a[0] - b[0], a[1] - b[1]);
const bend = (a: Point, b: Point) => (Math.abs(Math.atan2(cross(a, b), dot(a, b))) * 180) / Math.PI;
const level = (d: Point) => Math.abs(d[0]) < 1e-3 || Math.abs(d[1]) < 1e-3;

/** A stroke with its curves stepped finely: its corners and straight parts stay as drawn. */
export function rounded(stroke: readonly Point[], turn = ROUND): Point[] {
  const line = stroke.filter((p, i) => i === 0 || far(p, stroke[i - 1]) > 1e-6);
  const n = line.length;
  if (n < 3) return line;
  const closed = far(line[0], line[n - 1]) < 1e-6;
  const way = (i: number) => unit(minus(line[i + 1], line[i]));
  // the way the curve runs through a point, where it is a step of a curve
  const through = line.map((_, i): Point | null => {
    if (!closed && (i === 0 || i === n - 1)) return null;
    const [before, after] = [i === 0 ? n - 2 : i - 1, i === n - 1 ? 0 : i];
    const [a, b] = [way(before), way(after)];
    const angle = bend(a, b);
    if (angle > CORNER || angle < 4) return null;
    // a curve leaves a level or upright stretch along it
    if (level(a) !== level(b)) return level(a) ? a : b;
    return unit(minus(line[after + 1], line[before]));
  });
  const out: Point[] = [line[0]];
  for (let i = 0; i + 1 < n; i++) {
    const [a, b, d] = [line[i], line[i + 1], way(i)];
    const mirrored = (t: Point): Point => along([-t[0], -t[1]], d, 2 * dot(d, t));
    const open = [!closed && i === 0, !closed && i === n - 2];
    const [from, to] = [through[i], through[i + 1]];
    // the free end of a curve runs on as the curve does
    const t0 = from ?? (open[0] && to ? mirrored(to) : d);
    const t1 = to ?? (open[1] && from ? mirrored(from) : d);
    const steps = Math.max(1, Math.ceil(bend(t0, t1) / turn - 0.05));
    const long = far(a, b) / 3;
    const [c, e] = [along(a, t0, long), along(b, t1, -long)];
    for (let k = 1; k <= steps; k++) {
      const [s, r] = [k / steps, 1 - k / steps];
      out.push([0, 1].map((x) => r * r * r * a[x] + 3 * r * r * s * c[x] + 3 * r * s * s * e[x] + s * s * s * b[x]) as unknown as Point);
    }
  }
  return out;
}

const area = (loop: readonly Point[]) => loop.reduce((sum, p, i) => sum + cross(p, loop[(i + 1) % loop.length]), 0) / 2;
const turned = (piece: Point[]) => (area(piece) < 0 ? piece.reverse() : piece);

/** The corner between two stretches of a stroke that meet at a point, filled out to its mitre. */
function joint(p: Point, a: Point, b: Point, half: number): Point[] | null {
  const side = cross(a, b) > 0 ? -1 : 1;
  if (Math.abs(cross(a, b)) < 1e-4) return null;
  const normal = (d: Point): Point => [-d[1] * side, d[0] * side];
  const [m, n] = [normal(a), normal(b)];
  const mid = unit([m[0] + n[0], m[1] + n[1]]);
  const reach = 1 / Math.max(1e-6, dot(mid, m));
  return turned(reach > (coarse ? 2.5 : MITRE) ? [p, along(p, m, half), along(p, n, half)] : [p, along(p, m, half), along(p, mid, half * reach), along(p, n, half)]);
}

/** The convex pieces the strokes are made of: a bar for each stretch and a corner for each joint, between strokes too where two of them end. */
function pieces(lines: readonly (readonly Point[])[], half: number): Point[][] {
  const out: Point[][] = [];
  const ends: { at: Point; inward: Point }[] = [];
  const add = (piece: Point[] | null) => piece && out.push(piece);
  for (const line of lines) {
    const n = line.length;
    for (let i = 0; i + 1 < n; i++) {
      const d = unit(minus(line[i + 1], line[i]));
      const side: Point = [-d[1], d[0]];
      out.push([along(line[i], side, -half), along(line[i + 1], side, -half), along(line[i + 1], side, half), along(line[i], side, half)]);
      if (i > 0) add(joint(line[i], unit(minus(line[i], line[i - 1])), d, half));
    }
    if (n < 2) continue;
    ends.push({ at: line[0], inward: unit(minus(line[1], line[0])) }, { at: line[n - 1], inward: unit(minus(line[n - 2], line[n - 1])) });
  }
  for (const end of ends) {
    const met = ends.filter((other) => far(other.at, end.at) < 1e-6);
    if (met.length === 2 && met[0] === end) add(joint(end.at, [-end.inward[0], -end.inward[1]], met[1].inward, half));
  }
  return out;
}

const box = (piece: readonly Point[]) => {
  const [xs, ys] = [piece.map((p) => p[0]), piece.map((p) => p[1])];
  return [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)] as const;
};

/** Pieces that may touch, gathered: a letter at a time, so each is joined by itself. */
function gathered(list: readonly Point[][]): Point[][][] {
  let groups: { at: number[]; pieces: Point[][] }[] = [];
  for (const piece of list) {
    const b = box(piece);
    const meets = groups.filter(({ at }) => b[0] <= at[1] + 1e-6 && b[1] >= at[0] - 1e-6 && b[2] <= at[3] + 1e-6 && b[3] >= at[2] - 1e-6);
    const at = meets.reduce((all, g) => [Math.min(all[0], g.at[0]), Math.max(all[1], g.at[1]), Math.min(all[2], g.at[2]), Math.max(all[3], g.at[3])], [...b]);
    groups = [...groups.filter((g) => !meets.includes(g)), { at, pieces: [...meets.flatMap((g) => g.pieces), piece] }];
  }
  return groups.map((g) => g.pieces);
}

/** The closed outlines round all the pieces together, the inside on the left of each. */
function outlines(list: readonly Point[][]): Point[][] {
  const nodes: Point[] = [];
  const node = (p: Point) => {
    const found = nodes.findIndex((q) => Math.abs(q[0] - p[0]) < 1e-5 && Math.abs(q[1] - p[1]) < 1e-5);
    return found < 0 ? nodes.push(p) - 1 : found;
  };
  const edges = list.flatMap((piece) => piece.map((a, i) => ({ a, b: piece[(i + 1) % piece.length] }))).filter(({ a, b }) => far(a, b) > 1e-6);
  const corners = list.flat();
  const inside = (p: Point) => list.some((piece) => piece.every((a, i) => {
    const b = piece[(i + 1) % piece.length];
    return cross(minus(b, a), minus(p, a)) > 1e-9 * far(a, b);
  }));
  const next = new Map<number, number[]>();
  for (const { a, b } of edges) {
    const d = minus(b, a);
    const long = dot(d, d);
    const cuts = [0, 1];
    for (const other of edges) {
      const e = minus(other.b, other.a);
      const den = cross(d, e);
      if (Math.abs(den) < 1e-9 * Math.sqrt(long)) continue;
      const t = cross(minus(other.a, a), e) / den;
      const u = cross(minus(other.a, a), d) / den;
      if (t > 0 && t < 1 && u > -1e-9 && u < 1 + 1e-9) cuts.push(t);
    }
    for (const p of corners) {
      const t = dot(minus(p, a), d) / long;
      if (t > 0 && t < 1 && Math.abs(cross(d, minus(p, a))) < 1e-7 * Math.sqrt(long)) cuts.push(t);
    }
    cuts.sort((x, y) => x - y);
    const out = unit([d[1], -d[0]]);
    for (let i = 0; i + 1 < cuts.length; i++) {
      if (cuts[i + 1] - cuts[i] < 1e-7) continue;
      const [p, q] = [along(a, d, cuts[i]), along(a, d, cuts[i + 1])];
      // only what has no ink outside it is edge of the letter
      if (inside(along(along(p, minus(q, p), 0.5), out, 1e-6))) continue;
      const [from, to] = [node(p), node(q)];
      if (from !== to && !next.get(from)?.includes(to)) next.set(from, [...(next.get(from) ?? []), to]);
    }
  }
  const loops: Point[][] = [];
  for (const [start, first] of next) {
    while (first.length > 0) {
      const loop = [start];
      let [from, to] = [start, first.pop() as number];
      while (to !== start && loop.length <= nodes.length) {
        loop.push(to);
        const out = next.get(to) ?? [];
        if (out.length === 0) break;
        const came = minus(nodes[to], nodes[from]);
        const angle = (k: number) => Math.atan2(cross(came, minus(nodes[k], nodes[to])), dot(came, minus(nodes[k], nodes[to])));
        const best = out.reduce((one, k) => (angle(k) > angle(one) ? k : one));
        out.splice(out.indexOf(best), 1);
        [from, to] = [to, best];
      }
      if (loop.length > 2) loops.push(loop.map((i) => nodes[i]));
    }
  }
  return loops;
}

/** How far a point stands from the stretch between two others. */
function off(p: Point, a: Point, b: Point): number {
  const d = minus(b, a);
  const t = Math.max(0, Math.min(1, dot(minus(p, a), d) / (dot(d, d) || 1)));
  return far(p, along(a, d, t));
}

/** A loop without the points that add nothing to its shape: no point it had stands `fine` off what is left. */
function eased(loop: Point[], fine: number): Point[] {
  const kept = loop.map((_, i) => i);
  for (let k = 0; k < kept.length && kept.length > 3; ) {
    const [from, to] = [kept[(k + kept.length - 1) % kept.length], kept[(k + 1) % kept.length]];
    let near = true;
    for (let i = (from + 1) % loop.length; near && i !== to; i = (i + 1) % loop.length) near = off(loop[i], loop[from], loop[to]) < fine;
    if (near) kept.splice(k, 1);
    else k++;
  }
  return kept.map((i) => loop[i]);
}

const holds = (loop: readonly Point[], [x, y]: Point) =>
  loop.reduce((odd, a, i) => {
    const b = loop[(i + 1) % loop.length];
    return a[1] > y !== b[1] > y && x < a[0] + ((b[0] - a[0]) * (y - a[1])) / (b[1] - a[1]) ? !odd : odd;
  }, false);

/** How long a piece of ink on a domed face may be, in millimetres, so that it follows the dome. */
export const reach = () => (coarse ? 5 : 2.5);

/** The most a curve turns at one step in a stroke that wide. */
export const stepOf = (thick: number) => (coarse || thick < SMALL ? 360 : ROUND);

/** The strokes as closed outlines with their holes. */
export function inked(lines: readonly (readonly Point[])[], thick: number, turn = stepOf(thick)): { outline: Point[]; holes: Point[][] }[] {
  return gathered(pieces(lines.map((line) => rounded(line, turn)), thick / 2)).flatMap((group) => {
    const loops = outlines(group).map((loop) => eased(loop, thick * (coarse ? 0.25 : 0.04)));
    const shapes = loops.filter((loop) => area(loop) > thick * thick * 0.05).sort((a, b) => area(a) - area(b)).map((outline) => ({ outline, holes: [] as Point[][] }));
    for (const hole of loops.filter((loop) => area(loop) < -thick * thick * 0.01)) {
      const mid = along(hole[0], minus(hole[1], hole[0]), 0.5);
      shapes.find(({ outline }) => holds(outline, mid))?.holes.push(hole);
    }
    return shapes;
  });
}

/** Halves every edge longer than `longest`, the same way in both triangles that share it, so no gap opens. */
function cut(g: THREE.BufferGeometry, longest: number): THREE.BufferGeometry {
  const at = [...g.getAttribute("position").array];
  const index = [...(g.getIndex()?.array ?? [])];
  const half = new Map<string, number>();
  const length = (a: number, b: number) => Math.hypot(at[3 * a] - at[3 * b], at[3 * a + 1] - at[3 * b + 1]);
  const middle = (a: number, b: number) => {
    const key = a < b ? `${a} ${b}` : `${b} ${a}`;
    const found = half.get(key);
    if (found !== undefined) return found;
    at.push((at[3 * a] + at[3 * b]) / 2, (at[3 * a + 1] + at[3 * b + 1]) / 2, (at[3 * a + 2] + at[3 * b + 2]) / 2);
    half.set(key, at.length / 3 - 1);
    return at.length / 3 - 1;
  };
  const done: number[] = [];
  while (index.length > 0) {
    const [a, b, c] = index.splice(index.length - 3, 3);
    const longer = [[a, b, c], [b, c, a], [c, a, b]].reduce((one, other) => (length(other[0], other[1]) > length(one[0], one[1]) ? other : one));
    if (length(longer[0], longer[1]) <= longest) done.push(a, b, c);
    else {
      const [p, q, r] = longer;
      const m = middle(p, q);
      index.push(p, m, r, m, q, r);
    }
  }
  const out = new THREE.BufferGeometry();
  out.setAttribute("position", new THREE.Float32BufferAttribute(at, 3));
  out.setAttribute("normal", new THREE.Float32BufferAttribute(at.map((_, i) => (i % 3 === 2 ? 1 : 0)), 3));
  out.setIndex(done);
  return out;
}

/** The mesh of strokes `thick` wide lying flat at no height, facing +Z. */
export function ink(lines: readonly (readonly Point[])[], thick: number, { turn, longest }: Inking = {}): THREE.BufferGeometry {
  const shapes = inked(lines, thick, turn).map(({ outline, holes }) => {
    const shape = new THREE.Shape(outline.map(([x, y]) => new THREE.Vector2(x, y)));
    shape.holes = holes.map((hole) => new THREE.Path(hole.map(([x, y]) => new THREE.Vector2(x, y))));
    return shape;
  });
  const g = new THREE.ShapeGeometry(shapes);
  g.deleteAttribute("uv");
  g.clearGroups();
  return longest ? cut(g, longest) : g;
}

/** Capitals are never squeezed narrower than this part of their own width: a word with less room is set smaller. */
const SQUEEZE = 0.6;

/** A word as strokes in the room it has, its letters standing apart: `wide` is its whole width, `weight` its stroke as a part of the height, which a squeezed word draws finer. */
export function spaced(word: string, high: number, wide?: number, weight = 0.13): { lines: Point[][]; high: number; thick: number } {
  const own = written(word, high);
  const xs = own.flat().map(([x]) => x);
  const long = Math.max(...xs) - Math.min(...xs);
  const room = wide && long > 0 ? wide / long : 1;
  const set = Math.min(1, room / SQUEEZE);
  const narrow = room / set;
  return { lines: own.map((line) => line.map(([x, y]): Point => [x * set * narrow, y * set])), high: high * set, thick: high * set * Math.min(weight, 0.14 * narrow) };
}

/** A word on a face: its middle, its length and capital height, and whether it runs down the face. */
export interface Room {
  face: string;
  x: number;
  y: number;
  long: number;
  high: number;
  down: boolean;
}

/** Words that would run together, side by side on one line, are moved apart until a space of half a capital stands between them. */
export function apart(words: readonly Room[]): void {
  for (const [i, a] of words.entries())
    for (const b of words.slice(i + 1)) {
      if (a.face !== b.face || a.down !== b.down) continue;
      const [along, across] = a.down ? (["y", "x"] as const) : (["x", "y"] as const);
      if (Math.abs(a[across] - b[across]) >= (a.high + b.high) / 2) continue;
      const gap = Math.abs(a[along] - b[along]) - (a.long + b.long) / 2;
      const close = Math.min(a.high, b.high) / 2 - gap;
      // words that lie over one another are not neighbours
      if (close <= 0 || -gap > Math.min(a.long, b.long) / 2) continue;
      const step = (Math.sign(a[along] - b[along]) * close) / 2;
      a[along] += step;
      b[along] -= step;
    }
}
