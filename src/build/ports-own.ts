// Sockets of a maker's own shape, such as a console's controller socket or the connector in a telephone's foot: the outline a device draws is cut open, and its contacts or its tongue stand inside.
import * as THREE from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { inside, mouth } from "./bore.ts";
import type { Material } from "./kit.ts";
import { type Point, roundRect, sheet, solid, type Solid, type SolidOptions } from "./solid.ts";

export interface Own {
  /** How far in the socket goes; a thin shell makes it shallower. */
  deep?: number;
  /** Contacts standing from the floor in each row, top row first. */
  pins?: readonly number[];
  /** A tongue across the middle: its width and height, how far above the middle it lies, and the contacts on it. */
  tongue?: readonly [w: number, h: number, up: number, contacts: number];
}

/** The outline as a fan about its middle: no triangle of it is a line, from which the cutter could not tell which way the mouth looks. */
function fanOf(points: readonly Point[], lift: number): THREE.BufferGeometry {
  const apart = points.filter(([x, y], i) => {
    const [u, v] = points[(i + points.length - 1) % points.length];
    return Math.hypot(x - u, y - v) > 0.001;
  });
  const turn = apart.reduce((sum, [x, y], i) => sum + x * apart[(i + 1) % apart.length][1] - apart[(i + 1) % apart.length][0] * y, 0);
  const round = turn < 0 ? [...apart].reverse() : apart;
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
  return fan;
}

/** The mouth and what stands in it. `points` is a convex outline on a frame facing +Z, as `sheet` takes it. */
export function own(points: readonly Point[], at: THREE.Matrix4, { deep = 6, pins = [], tongue, ...more }: Own & SolidOptions & { lift?: number } = {}): Solid[] {
  const face = sheet("hole", points, at, more);
  face.mesh = mouth(fanOf(points, more.lift ?? 0.06), deep);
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
    for (let i = 0; i < count; i++) for (const turn of [0, Math.PI / 2])
      gold.push(new THREE.PlaneGeometry(-1 - back, size).rotateY(Math.PI / 2).rotateZ(turn).translate(x + (i - (count - 1) / 2) * pitch, up, (back - 1) / 2));
  });
  if (tongue) {
    const [wide, high, lift, count] = tongue;
    const shape = new THREE.Shape(roundRect(wide, high, 0.2, 1).map(([u, v]) => new THREE.Vector2(u + x, v + y + lift)));
    add("plastic-black", [new THREE.ExtrudeGeometry(shape, { depth: -1 - back, bevelEnabled: false }).translate(0, 0, back)]);
    const pitch = wide / (count + 0.5);
    for (let i = 0; i < count; i++)
      gold.push(new THREE.PlaneGeometry(pitch * 0.55, -1.4 - back).rotateX(-Math.PI / 2).translate(x + (i - (count - 1) / 2) * pitch, y + lift + high / 2 + 0.02, (back - 1.4) / 2));
  }
  if (gold.length) add("gold", gold);
  return pieces;
}
