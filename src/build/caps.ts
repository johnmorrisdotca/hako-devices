// Key caps with height, sloped sides and a hollowed top, laid out from rows of data: one solid a row, so a whole keyboard stays small in the mesh and in the drawing.
import * as THREE from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import type { Material, Vec3 } from "./kit.ts";
import { inkOn, type LegendSet, legendGeometry } from "./legends.ts";
import { type Solid, type SolidOptions, softNormals, solid } from "./solid.ts";

export interface CapShape {
  /** How high the cap stands. */
  high: number;
  /** How far in each side, the front and the back of the top sit from the foot. */
  side: number;
  front: number;
  back: number;
  /** How deep the top is hollowed across; below nothing it is domed. */
  dish?: number;
  /** How much higher the back of the top is than its front. */
  lean?: number;
  /** The rounding of its corners. */
  round?: number;
}

export interface CapRow {
  /** The middle of the row, up the keyboard from its own middle, in millimetres. */
  y: number;
  /** Widths in units, left to right; below nothing is a gap. */
  keys: readonly number[];
  /** Where the row starts, in units from the left. */
  from?: number;
  /** Front to back, when it is not one unit. */
  deep?: number;
  shape?: CapShape;
  mat?: Material;
  /** What each key is called, left to right: the row can then be pressed key by key. */
  names?: readonly string[];
  /** The names of keys that are written on but never pressed, as on a small moulded copy. */
  marks?: readonly string[];
}

export interface CapLayout {
  /** Millimetres in one unit. */
  unit: number;
  /** The gap between two keys at the foot. */
  gap: number;
  /** Units across the widest row. */
  across: number;
  mat: Material;
  shape: CapShape;
  /** How far a key goes down, in millimetres. */
  travel?: number;
  /** Whose words are written on the keys, by their names. */
  legends?: LegendSet;
  rows: readonly CapRow[];
}

type Side = readonly [number, number, number];

/** One cap `w` by `d` at the foot, about its middle, standing up +Z with its back towards +Y. */
export function capGeometry(w: number, d: number, shape: CapShape, plain = false): THREE.BufferGeometry {
  const { high, side, front, back, dish = 0, lean = 0, round = 0.8 } = shape;
  const out: number[] = [];
  const quad = (a: Side, b: Side, c: Side, e: Side) => out.push(...a, ...b, ...c, ...a, ...c, ...e);
  const tw = w - 2 * side;
  const td = d - front - back;
  const middle = (front - back) / 2;
  const columns = plain ? [-1, 1] : dish === 0 ? [-1, -0.86, 0.86, 1] : [-1, -0.9, -0.5, 0, 0.5, 0.9, 1];
  // the rim of the top and of the foot, going round the same way, so a side is a strip between them
  const rim = (width: number, depth: number, y: number, z: (t: number, up: number) => number, r: number): Side[] => {
    const pull = (t: number) => (plain ? 0 : Math.abs(t) > 0.95 ? r : Math.abs(t) > 0.8 ? r * 0.15 : 0);
    const low = columns.map((t): Side => [(t * width) / 2, y - depth / 2 + pull(t), z(t, 0)]);
    const high_ = columns.map((t): Side => [(t * width) / 2, y + depth / 2 - pull(t), z(t, 1)]);
    return [...low, ...high_.reverse()];
  };
  const topAt = (t: number, up: number) => high + (up - 0.5) * lean - dish * (1 - t * t);
  const foot = rim(w, d, 0, () => 0, round);
  const edge = plain ? null : rim(tw + 0.7, td + 0.7, middle, (t, up) => topAt(t, up) - 0.55, round);
  const top = rim(tw, td, middle, topAt, round);
  const strips = edge ? [foot, edge, top] : [foot, top];
  for (let s = 0; s + 1 < strips.length; s++) for (let i = 0; i < foot.length; i++) quad(strips[s][i], strips[s][(i + 1) % foot.length], strips[s + 1][(i + 1) % foot.length], strips[s + 1][i]);
  const n = columns.length;
  for (let i = 0; i + 1 < n; i++) quad(top[i], top[i + 1], top[2 * n - 2 - i], top[2 * n - 1 - i]);
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(out, 3));
  return softNormals(g, (plain ? 20 : 34) * (Math.PI / 180));
}

export interface PlacedCap {
  x: number;
  y: number;
  w: number;
  d: number;
}

/** Where each cap of a row sits: its middle and its foot. */
export function capsOf(layout: CapLayout, row: CapRow): PlacedCap[] {
  const { unit, gap, across } = layout;
  let x = (row.from ?? 0) * unit - (across * unit) / 2;
  const placed: PlacedCap[] = [];
  for (const key of row.keys) {
    const w = Math.abs(key) * unit;
    if (key > 0) placed.push({ x: x + w / 2, y: row.y, w: w - gap, d: (row.deep ?? unit) - gap });
    x += w;
  }
  return placed;
}

/** What is written on the caps of a row, each about its own cap's middle and following its hollow. */
function rowLegends(layout: CapLayout, row: CapRow): { name: string; mesh: THREE.BufferGeometry }[] {
  const { legends, unit } = layout;
  const names = row.names ?? row.marks;
  if (!legends || !names) return [];
  const { high, side, front, back, dish = 0, lean = 0 } = row.shape ?? layout.shape;
  const columns = [-1, -0.9, -0.5, 0, 0.5, 0.9, 1];
  const hollow = (t: number) => {
    const i = Math.min(5, Math.max(0, columns.findIndex((c) => c >= t) - 1));
    const [a, b] = [columns[i], columns[i + 1]];
    return ((b - t) * (1 - a * a) + (t - a) * (1 - b * b)) / (b - a);
  };
  return capsOf(layout, row).flatMap(({ x, y, w, d }, k) => {
    const [tw, td] = [w - 2 * side, d - front - back];
    const mesh = legendGeometry(names[k], tw, td, legends, { pad: unit * 0.03, scale: Math.min(1, unit / 19.05), top: (u, v) => high + (v / td) * lean - dish * hollow(Math.max(-1, Math.min(1, u / (tw / 2)))) + unit * 0.004 });
    return mesh ? [{ name: names[k], mesh: mesh.translate(x, y + (front - back) / 2, 0) }] : [];
  });
}

/** A keyboard's caps, one solid a row, on a face: +Z out of the keys, +Y towards the back row. A row with names can be had key by key (`split`), still written as one path. */
export function caps(layout: CapLayout, at: THREE.Matrix4, more: SolidOptions = {}): Solid[] {
  return layout.rows.flatMap((row, i) => {
    const shape = row.shape ?? layout.shape;
    const each = (plain: boolean) => capsOf(layout, row).map(({ x, y, w, d }) => capGeometry(w, d, shape, plain).translate(...([x, y, 0] as Vec3)));
    const options: SolidOptions = { weight: 0.7, tops: 0.4, crease: 180, ...more };
    const { names } = row;
    const marks = rowLegends(layout, row);
    const ink = inkOn(row.mat ?? layout.mat);
    const split =
      names &&
      ((to: THREE.Matrix4) => {
        const lines = each(true);
        return each(false).map((mesh, k) => solid(row.mat ?? layout.mat, mesh, to, { ...options, line: lines[k], group: `caps-${i}`, press: { names: [names[k]], travel: layout.travel ?? 3 }, writing: marks.filter(({ name }) => name === names[k]).map(({ mesh: lines }) => ({ mat: ink, mesh: lines }))[0] }));
      });
    const cap = solid(row.mat ?? layout.mat, mergeGeometries(each(false)), at, { ...options, line: mergeGeometries(each(true)), split });
    if (marks.length === 0) return [cap];
    // key by key, each carries its own writing
    return [cap, solid(ink, mergeGeometries(marks.map(({ mesh }) => mesh)), at, { weight: 0, only: "mesh", ...(names ? { split: () => [] } : {}) })];
  });
}
