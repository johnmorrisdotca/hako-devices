// A curved side outline swept across a machine, its two ends rounded like a moulded shell: a wedge, a bullnose, a hump. The outline is [z, y] as the machine stands, seen from its right.
import * as THREE from "three";
import { toCreasedNormals } from "three/addons/utils/BufferGeometryUtils.js";

type Point = readonly [number, number];

/** The outline's own way out at each point, a unit long along the corner's mitre. */
function mitres(points: readonly Point[]): [number, number][] {
  const n = points.length;
  let area = 0;
  for (let i = 0; i < n; i++) area += points[i][0] * points[(i + 1) % n][1] - points[(i + 1) % n][0] * points[i][1];
  const turn = area > 0 ? 1 : -1;
  const out = (a: Point, b: Point): [number, number] => {
    const length = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
    return [((b[1] - a[1]) * turn) / length, (-(b[0] - a[0]) * turn) / length];
  };
  return points.map((p, i) => {
    const before = out(points[(i - 1 + n) % n], p);
    const after = out(p, points[(i + 1) % n]);
    const sum: [number, number] = [before[0] + after[0], before[1] + after[1]];
    const length = Math.hypot(sum[0], sum[1]) || 1;
    const cos = Math.max(0.5, (sum[0] / length) * after[0] + (sum[1] / length) * after[1]);
    return [sum[0] / length / cos, sum[1] / length / cos];
  });
}

/** The outline swept `w` across x, centred. Each end is rounded by `edge` in `seg` steps (`ends` gives the left and the right end their own); a point lower than `sharp` keeps its sharp end, so a seam stays a seam, and the rounding grows over the next `edge` of height. */
export function sweptSide(points: readonly Point[], w: number, edge: number, seg = 4, sharp = Number.NEGATIVE_INFINITY, ends: readonly [number, number] = [edge, edge]): THREE.BufferGeometry {
  const n = points.length;
  const way = mitres(points);
  const keep = points.map(([, y]) => {
    const t = Math.max(0, Math.min(1, (y - sharp) / Math.max(edge, 0.01)));
    return t * t * (3 - 2 * t);
  });
  const ring = (side: number, step: number): THREE.Vector3[] => {
    const a = (Math.PI / 2) * (step / seg);
    return points.map(([z, y], i) => {
      const soft = ends[side < 0 ? 0 : 1] * keep[i];
      const inset = soft * (1 - Math.cos(a));
      return new THREE.Vector3(side * (w / 2 - soft * (1 - Math.sin(a))), y - way[i][1] * inset, z - way[i][0] * inset);
    });
  };
  const pos: number[] = [];
  const ab = new THREE.Vector3();
  const ac = new THREE.Vector3();
  const tri = (a: THREE.Vector3, b: THREE.Vector3, c: THREE.Vector3, hint: THREE.Vector3) => {
    ab.subVectors(b, a);
    ac.subVectors(c, a);
    const normal = ab.cross(ac);
    if (normal.lengthSq() < 1e-10) return;
    if (normal.dot(hint) >= 0) pos.push(a.x, a.y, a.z, b.x, b.y, b.z, c.x, c.y, c.z);
    else pos.push(a.x, a.y, a.z, c.x, c.y, c.z, b.x, b.y, b.z);
  };
  const band = (from: THREE.Vector3[], to: THREE.Vector3[], lean: number) => {
    for (let i = 0; i < n; i++) {
      const j = (i + 1) % n;
      const hint = new THREE.Vector3(lean, way[i][1] + way[j][1], way[i][0] + way[j][0]);
      tri(from[i], from[j], to[j], hint);
      tri(from[i], to[j], to[i], hint);
    }
  };
  band(ring(-1, 0), ring(1, 0), 0);
  for (const side of [-1, 1]) {
    for (let step = 0; step < seg; step++) band(ring(side, step), ring(side, step + 1), side * 0.6);
    const last = ring(side, seg);
    const faces = THREE.ShapeUtils.triangulateShape(last.map((p) => new THREE.Vector2(p.z, p.y)), []);
    const out = new THREE.Vector3(side, 0, 0);
    for (const [a, b, c] of faces) tri(last[a], last[b], last[c], out);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  return toCreasedNormals(g, (35 * Math.PI) / 180);
}
