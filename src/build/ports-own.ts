// Sockets of a maker's own shape, such as a console's controller socket or the connector in a telephone's foot: the outline a device draws is cut open, and its contacts or its tongue stand inside.
import * as THREE from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { inside, mouth } from "./bore.ts";
import type { Box, Material, Vec3 } from "./kit.ts";
import { circle, type Point, roundRect, sheet, solid, type Solid, type SolidOptions } from "./solid.ts";

export interface Own {
  /** How far in the socket goes; a thin shell makes it shallower. */
  deep?: number;
  /** Contacts standing from the floor in each row, top row first. */
  pins?: readonly number[];
  /** A tongue across the middle: its width and height, how far above the middle it lies, and the contacts on it. */
  tongue?: readonly [w: number, h: number, up: number, contacts: number];
  /** How far, in mm, the cut may leave the outline, for a device near its size limit. The drawing keeps the whole outline. */
  rough?: number;
}

/** The outline without the corners that change it by less than a socket shows: every side the cutter crosses splits the shell round it, and a mesh has its limit. */
function plain(points: readonly Point[], rough?: number): Point[] {
  const span = (k: 0 | 1) => Math.max(...points.map((p) => p[k])) - Math.min(...points.map((p) => p[k]));
  const close = rough ?? Math.min(0.4, 0.09 * Math.min(span(0), span(1)));
  const left = [...points];
  while (left.length > 6) {
    const off = left.map(([x, y], i) => {
      const [a, b] = [left[(i + left.length - 1) % left.length], left[(i + 1) % left.length]];
      return Math.abs((b[0] - a[0]) * (y - a[1]) - (b[1] - a[1]) * (x - a[0])) / (Math.hypot(b[0] - a[0], b[1] - a[1]) || 1);
    });
    const least = off.indexOf(Math.min(...off));
    if (off[least] > close) break;
    left.splice(least, 1);
  }
  return left;
}

/** The radius of an outline that is a circle, or 0. A round hole keeps every side: 16 show as round, and a socket the width of a DIN's takes 24. */
function circular(points: readonly Point[]): number {
  if (points.length < 8) return 0;
  const [cx, cy] = [0, 1].map((k) => points.reduce((sum, p) => sum + p[k], 0) / points.length);
  const radii = points.map(([x, y]) => Math.hypot(x - cx, y - cy));
  return Math.max(...radii) - Math.min(...radii) < 0.03 * Math.max(...radii) ? Math.max(...radii) : 0;
}

/** A slab without what nobody sees: its underside, which lies on the case, or with "top" everything but its face. */
export function seen(slab: THREE.BufferGeometry, keep?: "seen" | "top"): THREE.BufferGeometry {
  if (!keep) return slab;
  const [position, normal] = ["position", "normal"].map((name) => slab.getAttribute(name));
  const kept = Array.from({ length: position.count / 3 }, (_, i) => 3 * i).filter((i) => (keep === "top" ? normal.getY(i) > 0.9 : normal.getY(i) > -0.9));
  const made = new THREE.BufferGeometry();
  for (const [name, from] of [["position", position], ["normal", normal]] as const)
    made.setAttribute(name, new THREE.Float32BufferAttribute(kept.flatMap((i) => [i, i + 1, i + 2].flatMap((k) => [from.getX(k), from.getY(k), from.getZ(k)])), 3));
  return made;
}

/** The outline as a fan about its middle: no triangle of it is a line, from which the cutter could not tell which way the mouth looks. */
function fanOf(points: readonly Point[], lift: number, rough?: number): THREE.BufferGeometry {
  const apart = points.filter(([x, y], i) => {
    const [u, v] = points[(i + points.length - 1) % points.length];
    return Math.hypot(x - u, y - v) > 0.001;
  });
  const turn = apart.reduce((sum, [x, y], i) => sum + x * apart[(i + 1) % apart.length][1] - apart[(i + 1) % apart.length][0] * y, 0);
  const ordered = turn < 0 ? [...apart].reverse() : apart;
  const radius = circular(ordered);
  const round = radius ? ordered : plain(ordered, rough);
  const [cx, cy] = [0, 1].map((k) => round.reduce((sum, p) => sum + p[k], 0) / round.length);
  // the corners of a long slot all stand as far from its middle, which the cutter reads as a circle: a point part way along each long side tells it otherwise
  const far = Math.max(...round.map(([x, y]) => Math.hypot(x - cx, y - cy)));
  const slot = Math.abs(turn) / 2 < 0.8 * Math.PI * far * far;
  const rim = round.flatMap(([x, y], i): Point[] => {
    const [u, v] = round[(i + 1) % round.length];
    return slot && Math.hypot(u - x, v - y) > far ? [[x, y], [(x + u) / 2, (y + v) / 2]] : [[x, y]];
  });
  const fan = new THREE.BufferGeometry();
  fan.setAttribute("position", new THREE.Float32BufferAttribute(rim.flatMap(([x, y], i) => [cx, cy, lift, x, y, lift, ...rim[(i + 1) % rim.length], lift]), 3));
  fan.computeVertexNormals();
  if (radius) fan.userData.sides = radius >= 4.5 ? 24 : 16;
  return fan;
}

/** The mouth and what stands in it. `points` is a convex outline on a frame facing +Z, as `sheet` takes it. */
export function own(points: readonly Point[], at: THREE.Matrix4, { deep = 6, pins = [], tongue, rough, ...more }: Own & SolidOptions & { lift?: number } = {}): Solid[] {
  const face = sheet("hole", points, at, more);
  face.mesh = mouth(fanOf(points, more.lift ?? 0.06, rough), deep);
  const [xs, ys] = [points.map(([x]) => x), points.map(([, y]) => y)];
  const [x, y] = [(Math.min(...xs) + Math.max(...xs)) / 2, (Math.min(...ys) + Math.max(...ys)) / 2];
  const [w, h] = [Math.max(...xs) - Math.min(...xs), Math.max(...ys) - Math.min(...ys)];
  // the contacts stay near the mouth, so that nothing shows behind a thin shell
  const back = -Math.min(deep, 3.6);
  const pieces = [face];
  const add = (mat: Material, parts: THREE.BufferGeometry[]) =>
    pieces.push(solid(mat, inside(mergeGeometries(parts.map((part) => {
      part.deleteAttribute("uv");
      return part.index ? part.toNonIndexed() : part;
    }))), at, { only: "mesh" }));
  const gold: THREE.BufferGeometry[] = [];
  pins.forEach((count, row) => {
    const up = y + (pins.length > 1 ? (0.5 - row / (pins.length - 1)) * h * 0.4 : 0);
    const pitch = (w * 0.72) / Math.max(1, count);
    const size = Math.min(0.9, pitch * 0.5, h * 0.3);
    // the end of each contact, a little way in
    for (let i = 0; i < count; i++) gold.push(new THREE.CircleGeometry(size * 0.65, 3, Math.PI / 2).translate(x + (i - (count - 1) / 2) * pitch, up, -1.2));
  });
  if (tongue) {
    const [wide, high, lift, count] = tongue;
    // its end and its upper side, which are all that a mouth shows
    add("plastic-black", [new THREE.PlaneGeometry(wide, high).translate(x, y + lift, -1), new THREE.PlaneGeometry(wide, -1 - back).rotateX(-Math.PI / 2).translate(x, y + lift + high / 2, (back - 1) / 2)]);
    const pitch = wide / (count + 0.5);
    for (let i = 0; i < count; i++)
      gold.push(new THREE.PlaneGeometry(pitch * 0.55, -1.4 - back).rotateX(-Math.PI / 2).translate(x + (i - (count - 1) / 2) * pitch, y + lift + high / 2 + 0.02, (back - 1.4) / 2));
  }
  if (gold.length) add("gold", gold);
  return pieces;
}

/** A desk machine's mark that is a socket: its mouth is the mark's own shape, or `outline`. */
export function openMark(m: Box, mark: { w: number; h: number; r?: number; round?: boolean; open?: Own & { outline?: readonly Point[] } }, at: Vec3, turn: Vec3): void {
  const { outline, ...how } = mark.open ?? {};
  const points = outline ?? (mark.round ? circle(mark.w / 2, 24) : roundRect(mark.w, mark.h, Math.min(mark.r ?? 0.01, Math.min(mark.w, mark.h) / 2 - 0.01), 1));
  // a desk machine's mesh is near its limit: a small corner is cut off a square mouth
  const [face, ...rest] = own(points, new THREE.Matrix4(), { rough: 1.2, ...how, lift: 0 });
  for (const piece of [face, ...rest]) m.add(piece.mat, piece.mesh, at, turn);
}
