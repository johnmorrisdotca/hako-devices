// The keys on the face of a phone or a handheld: each a domed cap of its own outline, standing out from the face, and in the live view a part of its own that goes down.
import * as THREE from "three";
import { toCreasedNormals } from "three/addons/utils/BufferGeometryUtils.js";
import type { DeviceState } from "../../moving.ts";
import type { Box, Material } from "../kit.ts";
import { inkOn, type LegendSet, legendGeometry } from "../legends.ts";

/** Points round a key on the face: x across from the middle, y up from the desk. */
export type Outline = readonly (readonly [number, number])[];

export interface PadKey {
  name: string;
  outline: Outline;
  mat: Material;
  /** How high its rim stands, and how much higher its middle is. */
  rise?: number;
  dome?: number;
  /** Where its foot stands, out from the face. */
  out?: number;
  /** A sign lying on it, which goes down with it. */
  sign?: { outline: Outline; mat: Material };
  /** Whose words are written on it, by its name. */
  legends?: LegendSet;
}

export const padTop = ({ out = 0, rise = 1.3, dome = 0.35 }: PadKey): number => out + rise + dome;
export const padTravel = ({ rise = 1.3 }: PadKey): number => Math.min(1.1, rise * 0.7);

/** A rounded rectangle round (x, y), turned anticlockwise by `turn` degrees. */
export function rounded(x: number, y: number, w: number, h: number, r = Math.min(w, h) * 0.3, turn = 0): Outline {
  const radius = Math.min(r, w / 2, h / 2);
  const a = (turn * Math.PI) / 180;
  const points: [number, number][] = [];
  for (const [sx, sy, from] of [[1, 1, 0], [-1, 1, 90], [-1, -1, 180], [1, -1, 270]])
    for (let k = 0; k <= 2; k++) {
      const t = ((from + 45 * k) * Math.PI) / 180;
      const px = sx * (w / 2 - radius) + radius * Math.cos(t);
      const py = sy * (h / 2 - radius) + radius * Math.sin(t);
      const at: [number, number] = [x + px * Math.cos(a) - py * Math.sin(a), y + px * Math.sin(a) + py * Math.cos(a)];
      const last = points[points.length - 1];
      if (!last || Math.hypot(at[0] - last[0], at[1] - last[1]) > 0.05) points.push(at);
    }
  return points;
}

/** A cap on its own middle, standing on z = 0 and facing +Z: its wall, leaning in by `edge`, and a top that swells by `dome`. */
function padCap(outline: Outline, [cx, cy]: readonly [number, number], rise: number, dome: number, edge: number): THREE.BufferGeometry {
  let points = outline.map(([x, y]) => [x - cx, y - cy]);
  if (points.reduce((sum, [x, y], i) => sum + x * points[(i + 1) % points.length][1] - points[(i + 1) % points.length][0] * y, 0) < 0) points = points.reverse();
  const inset = points.map(([x, y]) => 1 - Math.min(0.3, edge / Math.hypot(x, y)));
  const rings = [
    points.map(([x, y]) => [x, y, 0]),
    points.map(([x, y], i) => [x * inset[i], y * inset[i], rise]),
    points.map(([x, y], i) => [x * inset[i] * 0.55, y * inset[i] * 0.55, rise + dome * 0.75]),
  ];
  const pos: number[] = [];
  const n = points.length;
  for (let i = 0; i < n; i++) {
    const j = (i + 1) % n;
    for (const [low, high] of [[rings[0], rings[1]], [rings[1], rings[2]]]) pos.push(...low[i], ...low[j], ...high[j], ...low[i], ...high[j], ...high[i]);
    pos.push(0, 0, rise + dome, ...rings[2][i], ...rings[2][j]);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  return toCreasedNormals(g, (40 * Math.PI) / 180);
}

export function middleOf(outline: Outline): [number, number] {
  const xs = outline.map(([x]) => x);
  const ys = outline.map(([, y]) => y);
  return [(Math.min(...xs) + Math.max(...xs)) / 2, (Math.min(...ys) + Math.max(...ys)) / 2];
}

/** Puts the keys on a face `face` millimetres out from the middle. With a state that is live or has keys pressed, each is written into the node `press`. */
export function placePad(m: Box, pad: readonly PadKey[], face: number, state?: DeviceState) {
  const moving = state?.live || state?.pressed;
  const written: object[] = [];
  let node: string | undefined;
  const dir = m.turned([0, 0, 1]).map((each) => Math.round(each * 1000) / 1000);
  for (const key of pad) {
    const { name, outline, mat, rise = 1.3, dome = 0.35, out = 0, sign } = key;
    const down = state?.pressed?.includes(name);
    const travel = padTravel(key);
    const parts = [{ mat, shape: padCap(outline, middleOf(outline), rise, dome, 0.4), at: [...middleOf(outline), face + out] as const }];
    if (sign) parts.push({ mat: sign.mat, shape: padCap(sign.outline, middleOf(sign.outline), 0.15, 0, 0.1), at: [...middleOf(sign.outline), face + padTop(key) - 0.08] as const });
    const [xs, ys] = [outline.map(([x]) => x), outline.map(([, y]) => y)];
    const [wide, tall] = [Math.max(...xs) - Math.min(...xs), Math.max(...ys) - Math.min(...ys)];
    // the writing of a small key is small: a telephone's key is 10 mm wide, a keyboard's for two thumbs 7 mm tall
    const legend = key.legends && !sign && legendGeometry(name, wide, tall, key.legends, { pad: 0.7, scale: Math.min(1, key.legends === "phone" ? wide / 10 : tall / 7) });
    if (legend) parts.push({ mat: inkOn(mat), shape: legend, at: [...middleOf(outline), face + padTop(key) + 0.03] as const });
    for (const part of parts) {
      const at = new THREE.Matrix4().makeTranslation(...part.at);
      if (!moving) {
        m.add(part.mat, part.shape, [0, 0, 0], [0, 0, 0], { frame: at });
        continue;
      }
      node ??= m.node("press", [0, 0, 0], { extras: { press: written } });
      written.push({ names: [name], travel, mat: part.mat, tris: part.shape.getAttribute("position").count / 3, dir, ...(down ? { down: [name] } : {}) });
      m.add(part.mat, part.shape, [0, 0, 0], [0, 0, 0], { node, frame: down ? at.clone().multiply(new THREE.Matrix4().makeTranslation(0, 0, -travel)) : at });
      m.rests(part.shape, at);
    }
  }
}
