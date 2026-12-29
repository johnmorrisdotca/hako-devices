import * as THREE from "three";
import type { Material } from "../kit.ts";
import { inset, type Point, solid, type Solid } from "../solid.ts";

type Curve = readonly [number, number, number, number, number, number];
type Contour = readonly (Point | Curve)[];
export type Letter = readonly [Contour, ...Contour[]];

function outline(path: Contour, steps: number): THREE.Vector2[] {
  const points: THREE.Vector2[] = [];
  for (const part of path) {
    if (part.length === 2) points.push(new THREE.Vector2(...part));
    else {
      const curve = new THREE.CubicBezierCurve(points[points.length - 1], new THREE.Vector2(part[0], part[1]), new THREE.Vector2(part[2], part[3]), new THREE.Vector2(part[4], part[5]));
      points.push(...curve.getPoints(steps).slice(1));
    }
  }
  if (points[0].equals(points[points.length - 1])) points.pop();
  return points;
}

function edge(points: THREE.Vector2[], width: number): THREE.Vector2[] {
  const flat = points.map(({ x, y }): Point => [x, y]);
  return inset(flat, THREE.ShapeUtils.isClockWise(points) ? width : -width).map(([x, y]) => new THREE.Vector2(x, y));
}

/** The paper unrolled. x runs from the first letter to the last, v across the paper in millimetres. */
export interface Print {
  radius: number;
  compact: boolean;
  direction: 1 | -1;
  start: number;
  scale: number;
  baseline: number;
}

/** Bend each cut face until even its longest chord clears the can. Split at the middle of the widest edge so neighbouring faces share the same cuts. */
export function ink(print: Print, mat: Material, letters: readonly Letter[], lift: number, show = false, border = 0): Solid {
  const { radius, compact, direction, start, scale, baseline } = print;
  const positions: number[] = [];
  const normals: number[] = [];
  const limit = radius * (compact ? 0.18 : 0.12) / scale;
  const face = (a: THREE.Vector2, b: THREE.Vector2, c: THREE.Vector2): void => {
    const low = Math.min(a.y, b.y, c.y);
    const high = Math.max(a.y, b.y, c.y);
    if (high - low > limit) {
      if (Math.abs(a.y - b.y) < high - low) { face(b, c, a); return; }
      const mid = a.clone().lerp(b, 0.5);
      face(a, mid, c);
      face(mid, b, c);
      return;
    }
    for (const { x, y } of [a, b, c]) {
      const angle = direction * (baseline + y * scale) / radius;
      const sin = Math.sin(angle);
      const cos = Math.cos(angle);
      positions.push((radius + lift) * sin, start - direction * x * scale, (radius + lift) * cos);
      normals.push(sin, 0, cos);
    }
  };
  for (const letter of letters) {
    const [outer, ...holes] = letter.map((path, i) => {
      const points = outline(path, compact ? 2 : 6);
      return border ? edge(points, i ? -border : border) : points;
    });
    const vertices = [outer, ...holes].flat();
    for (const [a, b, c] of THREE.ShapeUtils.triangulateShape(outer, holes)) face(vertices[a], vertices[b], vertices[c]);
  }
  const mesh = new THREE.BufferGeometry();
  mesh.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  mesh.setAttribute("normal", new THREE.Float32BufferAttribute(normals, 3));
  return solid(mat, mesh, undefined, { weight: 0, tint: true, only: show ? undefined : "mesh" });
}
