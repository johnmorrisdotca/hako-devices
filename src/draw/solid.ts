// The drawings of the machines described as solids (build/solid.ts), worked out from the solids themselves. Each solid gives its outline as the drawing's camera sees it, its faces in three tones by
// how they catch the light, and a line along each sharp edge. A small depth picture says which solid stands in front of which and which are hidden, so a hidden part costs no bytes.
import * as THREE from "three";
import { MATERIALS, type Material, type Vec3 } from "../build/kit.ts";
import type { Dots, Gadget, Lit, Piece, Solid } from "../build/solid.ts";
import { type Drawing, H, W } from "./drawing.ts";
import { homePicture, phonePicture } from "./pictures.ts";

const LINE = "#8fa1b8";
type Tone = "top" | "front" | "side";
const TONES: readonly Tone[] = ["side", "front", "top"];
/** The drawings' own dark blues, which a material's colour is stirred into. */
const NIGHT: Readonly<Record<Tone, readonly [number, number, number]>> = { top: [0x22, 0x2f, 0x45], front: [0x14, 0x1d, 0x2f], side: [0x0b, 0x11, 0x1c] };
const SHARE: Readonly<Record<Tone, number>> = { top: 0.32, front: 0.25, side: 0.17 };
/** A face the light falls on is a top, one it falls beside is a front, and the rest are sides. */
const LIGHT = new THREE.Vector3(-0.3, 0.8, 0.52).normalize();
const BANDS: readonly (readonly [Tone, number, number])[] = [
  ["top", 0.68, 2],
  ["front", 0.36, 0.68],
  ["side", -2, 0.36],
];

const hex = (v: number) => Math.round(Math.min(255, Math.max(0, v))).toString(16).padStart(2, "0");

/** A material's three tones in a drawing: its own colour gone deep, and the darker it is the more of the drawings' blue in it. A light keeps its colour. */
function tonesOf(mat: Material): Record<Tone, string> {
  const spec = MATERIALS[mat] as { color: string; glow?: string };
  const colour = [1, 3, 5].map((i) => Number.parseInt((spec.glow ?? spec.color).slice(i, i + 2), 16));
  const bright = (0.3 * colour[0] + 0.59 * colour[1] + 0.11 * colour[2]) / 255;
  const mix = (tone: Tone) => `#${NIGHT[tone].map((night, i) => hex(spec.glow ? colour[i] : night * (0.95 - 0.75 * bright) + colour[i] * SHARE[tone])).join("")}`;
  return { top: mix("top"), front: mix("front"), side: mix("side") };
}

/** How much a clear material covers. One that is merely milky is drawn as if nothing showed through. */
function clearness(mat: Material): number | undefined {
  const { alpha } = MATERIALS[mat] as { alpha?: number };
  return alpha !== undefined && alpha < 0.7 ? alpha : undefined;
}

// ------------------------------------------------------------------------------------------------------------------- the depth picture

const SCALE = 2;
const PW = W * SCALE;
const PH = H * SCALE;

interface Cover {
  x0: number;
  y0: number;
  w: number;
  h: number;
  /** One over the distance along the camera's axis, 0 where the piece is not. */
  near: Float32Array;
}

type Seen = readonly [number, number, number];

/** How a set of triangles covers the picture. */
function coverOf(triangles: readonly (readonly [Seen, Seen, Seen])[]): Cover | null {
  let [x0, y0, x1, y1] = [PW, PH, 0, 0];
  for (const t of triangles)
    for (const [x, y] of t) {
      x0 = Math.min(x0, Math.floor(x * SCALE));
      y0 = Math.min(y0, Math.floor(y * SCALE));
      x1 = Math.max(x1, Math.ceil(x * SCALE));
      y1 = Math.max(y1, Math.ceil(y * SCALE));
    }
  x0 = Math.max(0, x0);
  y0 = Math.max(0, y0);
  const w = Math.min(PW, x1 + 1) - x0;
  const h = Math.min(PH, y1 + 1) - y0;
  if (w <= 0 || h <= 0) return null;
  const near = new Float32Array(w * h);
  for (const [a, b, c] of triangles) {
    const [ax, ay, bx, by, cx, cy] = [a[0] * SCALE - x0, a[1] * SCALE - y0, b[0] * SCALE - x0, b[1] * SCALE - y0, c[0] * SCALE - x0, c[1] * SCALE - y0];
    const area = (bx - ax) * (cy - ay) - (by - ay) * (cx - ax);
    if (Math.abs(area) < 1e-9) continue;
    const from = Math.max(0, Math.floor(Math.min(ay, by, cy) - 0.5));
    const to = Math.min(h - 1, Math.ceil(Math.max(ay, by, cy) - 0.5));
    for (let y = from; y <= to; y++) {
      const py = y + 0.5;
      const left = Math.max(0, Math.floor(Math.min(ax, bx, cx) - 0.5));
      const right = Math.min(w - 1, Math.ceil(Math.max(ax, bx, cx) - 0.5));
      for (let x = left; x <= right; x++) {
        const px = x + 0.5;
        const u = ((bx - px) * (cy - py) - (by - py) * (cx - px)) / area;
        const v = ((cx - px) * (ay - py) - (cy - py) * (ax - px)) / area;
        const t = 1 - u - v;
        if (u < -1e-6 || v < -1e-6 || t < -1e-6) continue;
        const z = u * a[2] + v * b[2] + t * c[2];
        if (z > near[y * w + x]) near[y * w + x] = z;
      }
    }
  }
  return { x0, y0, w, h, near };
}

/** Whether `b` stands in front of `a` where both are seen: 1 yes, -1 no, 0 they do not meet. Nearly the same depth goes to the later one, which is the one that lies on the other. */
function inFront(a: Cover, b: Cover, slack: number): number {
  const x0 = Math.max(a.x0, b.x0);
  const y0 = Math.max(a.y0, b.y0);
  const x1 = Math.min(a.x0 + a.w, b.x0 + b.w);
  const y1 = Math.min(a.y0 + a.h, b.y0 + b.h);
  let ahead = 0;
  let met = 0;
  for (let y = y0; y < y1; y++)
    for (let x = x0; x < x1; x++) {
      const p = a.near[(y - a.y0) * a.w + x - a.x0];
      const q = b.near[(y - b.y0) * b.w + x - b.x0];
      if (p === 0 || q === 0) continue;
      met++;
      // one over the distance: compared as distances
      if (1 / q <= 1 / p + slack) ahead++;
    }
  if (met === 0) return 0;
  return ahead * 2 >= met ? 1 : -1;
}

// ------------------------------------------------------------------------------------------------------------------- one solid as the camera sees it

type Flat = readonly [number, number];
interface Outline {
  /** The whole of it, then its faces of each tone, as closed runs of points on the picture. */
  whole: Flat[][];
  tones: Record<Tone, Flat[][]>;
  /** The share of the picture each tone takes. */
  areas: Record<Tone, number>;
  creases: Flat[][];
  triangles: [Seen, Seen, Seen][];
}

const areaOf = (loop: readonly Flat[]) => loop.reduce((sum, [x, y], i) => sum + x * loop[(i + 1) % loop.length][1] - loop[(i + 1) % loop.length][0] * y, 0) / 2;

/** Drops the points of a run that stray less than `slack` pixels from the line between their neighbours (Ramer, Douglas and Peucker). */
function thinned(points: readonly Flat[], slack: number): Flat[] {
  if (points.length < 3) return [...points];
  const [a, b] = [points[0], points[points.length - 1]];
  const length = Math.hypot(b[0] - a[0], b[1] - a[1]);
  let worst = 0;
  let at = 0;
  for (let i = 1; i < points.length - 1; i++) {
    const [x, y] = points[i];
    const off = length < 1e-9 ? Math.hypot(x - a[0], y - a[1]) : Math.abs((b[0] - a[0]) * (a[1] - y) - (a[0] - x) * (b[1] - a[1])) / length;
    if (off > worst) [worst, at] = [off, i];
  }
  if (worst <= slack) return [a, b];
  return [...thinned(points.slice(0, at + 1), slack).slice(0, -1), ...thinned(points.slice(at), slack)];
}

/** A closed run thinned from its two farthest points, so where it starts does not show. */
function thinnedLoop(loop: readonly Flat[], slack: number): Flat[] {
  if (loop.length < 5) return [...loop];
  let far = 1;
  loop.forEach(([x, y], i) => {
    if (Math.hypot(x - loop[0][0], y - loop[0][1]) > Math.hypot(loop[far][0] - loop[0][0], loop[far][1] - loop[0][1])) far = i;
  });
  return [...thinned(loop.slice(0, far + 1), slack).slice(0, -1), ...thinned([...loop.slice(far), loop[0]], slack).slice(0, -1)];
}

/** Closed runs round a set of faces: each edge that only one of them has, end to end. */
function loopsOf(polygons: readonly (readonly number[])[]): number[][] {
  const edges = new Map<number, Map<number, number>>();
  const count = (a: number, b: number, by: number) => {
    const row = edges.get(a) ?? new Map<number, number>();
    edges.set(a, row);
    row.set(b, (row.get(b) ?? 0) + by);
  };
  for (const polygon of polygons)
    polygon.forEach((p, i) => {
      const q = polygon[(i + 1) % polygon.length];
      if (p === q) return;
      if ((edges.get(q)?.get(p) ?? 0) > 0) count(q, p, -1);
      else count(p, q, 1);
    });
  const loops: number[][] = [];
  for (const start of edges.keys()) {
    for (;;) {
      const loop: number[] = [];
      let at = start;
      for (;;) {
        const next = [...(edges.get(at) ?? [])].find(([, left]) => left > 0)?.[0];
        if (next === undefined) break;
        count(at, next, -1);
        loop.push(at);
        at = next;
        if (at === start) break;
      }
      if (loop.length < 3) break;
      loops.push(loop);
    }
  }
  return loops;
}

/** Edges joined end to end into as few lines as possible. */
function chains(edges: readonly (readonly [number, number])[]): number[][] {
  const at = new Map<number, number[]>();
  edges.forEach(([a, b], i) => {
    for (const p of [a, b]) at.set(p, [...(at.get(p) ?? []), i]);
  });
  const used = new Set<number>();
  const out: number[][] = [];
  const walk = (from: number, first: number) => {
    const line = [from];
    let p = from;
    let i: number | undefined = first;
    while (i !== undefined) {
      used.add(i);
      p = edges[i][0] === p ? edges[i][1] : edges[i][0];
      line.push(p);
      i = (at.get(p)?.length ?? 0) === 2 ? at.get(p)?.find((j) => !used.has(j)) : undefined;
    }
    out.push(line);
  };
  for (const [p, own] of at) if (own.length !== 2) for (const i of own) if (!used.has(i)) walk(p, i);
  edges.forEach(([a], i) => {
    if (!used.has(i)) walk(a, i);
  });
  return out;
}

function outlineOf(d: Drawing, solid: Solid): Outline {
  const g = solid.line ?? solid.mesh;
  const world = d.placement().multiply(solid.at);
  const position = g.getAttribute("position");
  const normals = g.getAttribute("normal");
  const index = g.index;
  const total = index ? index.count : position.count;
  const points: THREE.Vector3[] = [];
  const known = new Map<string, number>();
  const corner = (i: number): number => {
    const v = new THREE.Vector3().fromBufferAttribute(position, index ? index.getX(i) : i);
    const key = `${Math.round(v.x * 200)},${Math.round(v.y * 200)},${Math.round(v.z * 200)}`;
    const old = known.get(key);
    if (old !== undefined) return old;
    known.set(key, points.length);
    points.push(v.applyMatrix4(world));
    return points.length - 1;
  };
  const faces: { ids: [number, number, number]; normal: THREE.Vector3; seen: boolean; light: [number, number, number] }[] = [];
  const turn = new THREE.Matrix4().extractRotation(world);
  const lightAt = (i: number) => new THREE.Vector3().fromBufferAttribute(normals, index ? index.getX(i) : i).applyMatrix4(turn).normalize().dot(LIGHT);
  const edge = new THREE.Vector3();
  for (let i = 0; i < total; i += 3) {
    const ids: [number, number, number] = [corner(i), corner(i + 1), corner(i + 2)];
    if (ids[0] === ids[1] || ids[1] === ids[2] || ids[2] === ids[0]) continue;
    const [a, b, c] = ids.map((id) => points[id]);
    const normal = b.clone().sub(a).cross(edge.copy(c).sub(a));
    if (normal.lengthSq() < 1e-12) continue;
    normal.normalize();
    faces.push({ ids, normal, seen: normal.dot(d.eye.clone().sub(a)) > 1e-7, light: [lightAt(i), lightAt(i + 1), lightAt(i + 2)] });
  }
  const screen = points.map((p): Seen => {
    const view = p.clone().applyMatrix4(d.camera.matrixWorldInverse);
    const q = p.clone().project(d.camera);
    return [((q.x + 1) / 2) * W, ((1 - q.y) / 2) * H, 1 / -view.z];
  });
  const flat = (id: number): Flat => [screen[id][0], screen[id][1]];
  // a face the solid itself hides, such as the inside of a socket seen from the side, is left out
  const towards = faces.filter((face) => face.seen);
  const own = coverOf(towards.map((face) => face.ids.map((id) => screen[id]) as [Seen, Seen, Seen]));
  const slack = d.bounds.getSize(new THREE.Vector3()).length() * 0.004;
  const seen = towards.filter((face) => {
    if (!own) return false;
    const [a, b, c] = face.ids.map((id) => screen[id]);
    const x = Math.floor(((a[0] + b[0] + c[0]) / 3) * SCALE) - own.x0;
    const y = Math.floor(((a[1] + b[1] + c[1]) / 3) * SCALE) - own.y0;
    const far = 3 / (a[2] + b[2] + c[2]) - slack;
    // one clear spot next to its middle is enough: a face seen edge on is steep there
    for (let dy = -1; dy <= 1; dy++)
      for (let dx = -1; dx <= 1; dx++) {
        const near = own.near[(y + dy) * own.w + x + dx] ?? 0;
        if (near === 0 || far <= 1 / near) return true;
      }
    return false;
  });
  const run = (polygons: readonly (readonly number[])[], at: (id: number) => Flat) => loopsOf(polygons).map((loop) => loop.map(at));
  // each face is cut where the light on it passes from one tone to the next, so a curved side has smooth bands
  const spots: Flat[] = [];
  const spotIds = new Map<string, number>();
  const spot = ([x, y]: Flat): number => {
    const key = `${Math.round(x * 50)},${Math.round(y * 50)}`;
    const old = spotIds.get(key);
    if (old !== undefined) return old;
    spotIds.set(key, spots.length);
    spots.push([x, y]);
    return spots.length - 1;
  };
  const areas = { top: 0, front: 0, side: 0 };
  const bands: Record<Tone, number[][]> = { top: [], front: [], side: [] };
  for (const face of seen)
    for (const [tone, from, to] of BANDS) {
      let polygon = face.ids.map((id, k) => ({ at: flat(id), light: face.light[k] }));
      for (const [mark, sign] of [
        [from, 1],
        [to, -1],
      ]) {
        const kept: typeof polygon = [];
        polygon.forEach((p, i) => {
          const q = polygon[(i + 1) % polygon.length];
          const [u, v] = [(p.light - mark) * sign, (q.light - mark) * sign];
          if (u >= 0) kept.push(p);
          if (u >= 0 !== v >= 0) {
            const t = u / (u - v);
            kept.push({ at: [p.at[0] + (q.at[0] - p.at[0]) * t, p.at[1] + (q.at[1] - p.at[1]) * t], light: mark });
          }
        });
        polygon = kept;
      }
      if (polygon.length < 3) continue;
      const size = Math.abs(areaOf(polygon.map((p) => p.at)));
      if (size < 1e-6) continue;
      areas[tone] += size;
      bands[tone].push(polygon.map((p) => spot(p.at)));
    }
  // an edge between two seen faces that meet sharply
  const sharp = Math.cos((solid.crease * Math.PI) / 180);
  const beside = new Map<string, THREE.Vector3>();
  const creases: [number, number][] = [];
  for (const face of seen)
    for (let k = 0; k < 3; k++) {
      const [p, q] = [face.ids[k], face.ids[(k + 1) % 3]];
      const other = beside.get(`${q},${p}`);
      if (other && other.dot(face.normal) < sharp) creases.push([p, q]);
      beside.set(`${p},${q}`, face.normal);
    }
  return {
    whole: run(seen.map((face) => face.ids), flat),
    tones: { top: run(bands.top, (id) => spots[id]), front: run(bands.front, (id) => spots[id]), side: run(bands.side, (id) => spots[id]) },
    areas,
    creases: chains(creases).map((line) => line.map(flat)),
    triangles: seen.map((face) => face.ids.map((id) => screen[id]) as [Seen, Seen, Seen]),
  };
}

// ------------------------------------------------------------------------------------------------------------------- writing

/** Runs of points as one path, each step from the last in tenths of a pixel. */
function pathOf(runs: readonly (readonly Flat[])[], closed: boolean, slack = 0.12): string {
  const short = (tenths: number) => (tenths / 10).toString().replace(/^(-?)0\./, "$1.");
  let out = "";
  for (const run of runs) {
    const thin = closed ? thinnedLoop(run, slack) : thinned(run, slack);
    if (closed && Math.abs(areaOf(thin)) < 0.06) continue;
    let [px, py] = [Math.round(thin[0][0] * 10), Math.round(thin[0][1] * 10)];
    let steps = "";
    for (const [x, y] of thin.slice(1)) {
      const [qx, qy] = [Math.round(x * 10), Math.round(y * 10)];
      if (qx === px && qy === py) continue;
      const [dx, dy] = [short(qx - px), short(qy - py)];
      steps += `${steps && !dx.startsWith("-") ? " " : ""}${dx}${dy.startsWith("-") ? "" : " "}${dy}`;
      [px, py] = [qx, qy];
    }
    if (steps) out += `M${short(Math.round(thin[0][0] * 10))} ${short(Math.round(thin[0][1] * 10))}l${steps}${closed ? "z" : ""}`;
  }
  return out;
}

interface Unit {
  cover: Cover | null;
  draw: (layer: number) => void;
}

/** The solids of one group, or one solid alone, as one set of paths. */
function solidUnit(d: Drawing, solids: readonly Solid[]): Unit {
  const outlines = solids.map((solid) => outlineOf(d, solid));
  const [{ mat, weight, inner, tops }] = solids;
  return {
    cover: coverOf(outlines.flatMap((o) => o.triangles)),
    draw: (layer) => {
      const tones = tonesOf(mat);
      const alpha = clearness(mat);
      const area = (tone: Tone) => outlines.reduce((sum, o) => sum + o.areas[tone], 0);
      const main = TONES.reduce((best, tone) => (area(tone) > area(best) ? tone : best));
      const whole = pathOf(outlines.flatMap((o) => o.whole), true);
      if (!whole) return;
      const parts: string[] = [];
      // a small part's outline goes with its fill, which saves writing it twice
      const fine = weight > 0 && weight < 1.4 ? ` stroke="${LINE}" stroke-width="${weight}"` : "";
      const see = alpha !== undefined ? ` fill-opacity="${Math.min(0.6, alpha + 0.12)}"` : "";
      parts.push(`<path d="${whole}" fill="${tones[main]}"${see}${fine}/>`);
      if (alpha === undefined)
        for (const tone of TONES) {
          if (tone === main) continue;
          const path = pathOf(outlines.flatMap((o) => o.tones[tone]), true);
          if (path) parts.push(`<path d="${path}" fill="${tones[tone]}"${tone === "top" && tops ? ` stroke="${LINE}" stroke-width="${tops}"` : ""}/>`);
        }
      const creases = pathOf(outlines.flatMap((o) => o.creases), false);
      if (creases && weight > 0) parts.push(`<path d="${creases}" stroke="${LINE}" stroke-width="${inner ?? (weight >= 1.6 ? 1 : 0.5)}"/>`);
      if (weight > 0 && !fine) parts.push(`<path d="${whole}" stroke="${LINE}" stroke-width="${weight}"/>`);
      d.ink(parts.join(""), layer);
    },
  };
}

/** A field of holes: one dotted line a row. */
function dotsUnit(d: Drawing, dots: Dots): Unit {
  const world = d.placement().multiply(dots.at);
  const see = ([x, y]: readonly [number, number], out = 0.1): Seen => {
    const p = new THREE.Vector3(x, y, out).applyMatrix4(world);
    const view = p.clone().applyMatrix4(d.camera.matrixWorldInverse);
    const q = p.project(d.camera);
    return [((q.x + 1) / 2) * W, ((1 - q.y) / 2) * H, 1 / -view.z];
  };
  const normal = new THREE.Vector3(0, 0, 1).transformDirection(world);
  const middle = new THREE.Vector3().applyMatrix4(world);
  if (normal.dot(d.eye.clone().sub(middle)) <= 0) return { cover: null, draw: () => undefined };
  const { r } = dots;
  const triangles = dots.rows.flat().flatMap(([x, y]): [Seen, Seen, Seen][] => {
    const [a, b, c, e] = [see([x - r, y - r]), see([x + r, y - r]), see([x + r, y + r]), see([x - r, y + r])];
    return [
      [a, b, c],
      [a, c, e],
    ];
  });
  return {
    cover: coverOf(triangles),
    draw: (layer) => {
      const [a, b, c] = [see([0, 0]), see([r, 0]), see([0, r])];
      const across = Math.sqrt(Math.max(0.01, Math.abs((b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]))));
      const fill = tonesOf(dots.mat).front;
      const width = Math.max(0.5, Math.round(across * 20) / 10);
      const n = (v: number) => (Math.round(v * 10) / 10).toString();
      const runs = dots.rows
        .map((row) => {
          const [from, to] = [see(row[0]), see(row[row.length - 1])];
          return { from, to, gap: row.length > 1 ? Math.hypot(to[0] - from[0], to[1] - from[1]) / (row.length - 1) : 0 };
        });
      const byGap = new Map<string, string>();
      for (const { from, to, gap } of runs) {
        const key = gap === 0 ? "" : (Math.round(gap * 100) / 100).toString();
        byGap.set(key, `${byGap.get(key) ?? ""}M${n(from[0])} ${n(from[1])}L${n(to[0])} ${n(gap === 0 ? to[1] + 0.1 : to[1])}`);
      }
      d.ink([...byGap].map(([gap, path]) => `<path d="${path}" stroke="${fill}" stroke-width="${width}"${gap ? ` stroke-dasharray="0 ${gap}"` : ""}/>`).join(""), layer);
    },
  };
}

function litUnit(d: Drawing, piece: Lit): Unit {
  const { w, h } = piece;
  const world = d.placement().multiply(piece.at);
  const point = (x: number, y: number): Vec3 => new THREE.Vector3(x, y, 0.1).applyMatrix4(piece.at).toArray();
  const see = (x: number, y: number): Seen => {
    const p = new THREE.Vector3(x, y, 0.1).applyMatrix4(world);
    const view = p.clone().applyMatrix4(d.camera.matrixWorldInverse);
    const q = p.project(d.camera);
    return [((q.x + 1) / 2) * W, ((1 - q.y) / 2) * H, 1 / -view.z];
  };
  const [a, b, c, e] = [see(-w / 2, -h / 2), see(w / 2, -h / 2), see(w / 2, h / 2), see(-w / 2, h / 2)];
  const normal = new THREE.Vector3(0, 0, 1).transformDirection(piece.at).toArray() as Vec3;
  return {
    cover: coverOf([
      [a, b, c],
      [a, c, e],
    ]),
    draw: (layer) => {
      const picture = piece.kind === "phone" ? phonePicture : homePicture;
      picture(d, (u, v) => point(-w / 2 + u * w, h / 2 - v * h), normal, layer);
    },
  };
}

/** One machine's drawing from its solids. */
export function gadgetDrawing(d: Drawing, gadget: Gadget): Drawing {
  const units: Unit[] = [];
  const groups = new Map<string, Solid[]>();
  const drawn: (Piece | Solid[])[] = [];
  for (const piece of gadget.pieces) {
    if (piece.is !== "lit" && piece.only === "mesh") continue;
    if (piece.is === "solid" && piece.group) {
      const group = groups.get(piece.group);
      if (group) group.push(piece);
      else {
        const list = [piece];
        groups.set(piece.group, list);
        drawn.push(list);
      }
    } else drawn.push(piece);
  }
  for (const piece of drawn) units.push(Array.isArray(piece) ? solidUnit(d, piece) : piece.is === "solid" ? solidUnit(d, [piece]) : piece.is === "dots" ? dotsUnit(d, piece) : litUnit(d, piece));

  // what stands behind what, then the pieces from the farthest to the nearest, in the order they are listed where nothing decides
  const size = d.bounds.getSize(new THREE.Vector3()).length();
  const behind: Set<number>[] = units.map(() => new Set());
  for (let j = 0; j < units.length; j++)
    for (let i = 0; i < j; i++) {
      const [a, b] = [units[i].cover, units[j].cover];
      if (!a || !b) continue;
      const order = inFront(a, b, size * 0.002);
      if (order > 0) behind[j].add(i);
      else if (order < 0) behind[i].add(j);
    }
  const left = new Set(units.map((_, i) => i));
  const order: number[] = [];
  while (left.size) {
    let next = -1;
    let fewest = Infinity;
    for (const i of left) {
      const waiting = [...behind[i]].filter((j) => left.has(j)).length;
      if (waiting < fewest) [next, fewest] = [i, waiting];
      if (waiting === 0) break;
    }
    left.delete(next);
    order.push(next);
  }

  // a piece no part of which is left to see is not written
  const owner = new Int32Array(PW * PH).fill(-1);
  for (const i of order) {
    const cover = units[i].cover;
    if (!cover) continue;
    const through = isSeeThrough(drawn[i]);
    for (let y = 0; y < cover.h; y++) for (let x = 0; x < cover.w; x++) if (cover.near[y * cover.w + x] > 0 && !through) owner[(cover.y0 + y) * PW + cover.x0 + x] = i;
  }
  const shown = new Map<number, number>();
  for (const i of owner) if (i >= 0) shown.set(i, (shown.get(i) ?? 0) + 1);
  order.forEach((i, at) => {
    if (units[i].cover && ((shown.get(i) ?? 0) > 1 || isSeeThrough(drawn[i]))) units[i].draw(at);
  });
  return d;
}

function isSeeThrough(piece: Piece | Solid[]): boolean {
  const mat = Array.isArray(piece) ? piece[0].mat : piece.is === "lit" ? null : piece.mat;
  return mat !== null && clearness(mat) !== undefined;
}
