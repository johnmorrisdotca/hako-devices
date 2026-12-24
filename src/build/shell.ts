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

/** A height at every place of a top seen from above. */
export type Height = (x: number, z: number) => number;

/**
 * The loops of a body drawn from above: `outline` is its outline [x, z], every point of it in sight of its middle, and `top` its height at every place. The loops run from the middle out to the rim,
 * the last `round` of the way falling in a quarter circle to the top of the wall, which is the last loop. `step` adds points along the outline, for a mesh.
 */
export function reliefLoops(outline: readonly Point[], top: Height, round: number, rings = 10, step = 0): THREE.Vector3[][] {
  // a mesh wants a point every `step` along the outline, so that a long straight side has spokes of its own
  const plan = outline.flatMap((p, i): Point[] => {
    const q = outline[(i + 1) % outline.length];
    const parts = step > 0 ? Math.max(1, Math.ceil(Math.hypot(q[0] - p[0], q[1] - p[1]) / step)) : 1;
    return Array.from({ length: parts }, (_, k): Point => [p[0] + ((q[0] - p[0]) * k) / parts, p[1] + ((q[1] - p[1]) * k) / parts]);
  });
  const cx = plan.reduce((sum, p) => sum + p[0], 0) / plan.length;
  const cz = plan.reduce((sum, p) => sum + p[1], 0) / plan.length;
  const at = (p: Point, from: number, drop: number): THREE.Vector3 => {
    const reach = Math.hypot(p[0] - cx, p[1] - cz);
    const t = Math.max(0, reach - from) / reach;
    const x = cx + (p[0] - cx) * t;
    const z = cz + (p[1] - cz) * t;
    return new THREE.Vector3(x, top(x, z) - drop, z);
  };
  const loops: THREE.Vector3[][] = [];
  for (let k = 1; k <= rings; k++) loops.push(plan.map((p) => at(p, round + (Math.hypot(p[0] - cx, p[1] - cz) - round) * (1 - k / rings), 0)));
  for (const degrees of [22.5, 45, 67.5, 90]) {
    const a = (degrees * Math.PI) / 180;
    loops.push(plan.map((p) => at(p, round * (1 - Math.sin(a)), round * (1 - Math.cos(a)))));
  }
  return loops;
}

/** The solid under those loops, its wall dropping from the last of them to the height `y0`. It has no floor: stand it on something. */
export function reliefGeometry(loops: readonly THREE.Vector3[][], top: Height, y0: number): THREE.BufferGeometry {
  const n = loops[0].length;
  const pos: number[] = [];
  const ab = new THREE.Vector3();
  const ac = new THREE.Vector3();
  const tri = (a: THREE.Vector3, b: THREE.Vector3, c: THREE.Vector3, up: boolean) => {
    ab.subVectors(b, a);
    ac.subVectors(c, a);
    const normal = ab.cross(ac);
    if (normal.lengthSq() < 1e-10) return;
    if (normal.y >= 0 === up) pos.push(a.x, a.y, a.z, b.x, b.y, b.z, c.x, c.y, c.z);
    else pos.push(a.x, a.y, a.z, c.x, c.y, c.z, b.x, b.y, b.z);
  };
  const middle = loops[0].reduce((sum, p) => sum.add(p), new THREE.Vector3()).divideScalar(n);
  middle.y = top(middle.x, middle.z);
  for (let i = 0; i < n; i++) tri(middle, loops[0][i], loops[0][(i + 1) % n], true);
  for (let k = 0; k + 1 < loops.length; k++)
    for (let i = 0; i < n; i++) {
      const j = (i + 1) % n;
      tri(loops[k][i], loops[k][j], loops[k + 1][j], true);
      tri(loops[k][i], loops[k + 1][j], loops[k + 1][i], true);
    }
  const rim = loops[loops.length - 1];
  // which way the outline goes round says which side of each stretch of wall is the outside
  let area = 0;
  for (let i = 0; i < n; i++) area += rim[i].x * rim[(i + 1) % n].z - rim[(i + 1) % n].x * rim[i].z;
  const turn = area > 0 ? 1 : -1;
  for (let i = 0; i < n; i++) {
    const j = (i + 1) % n;
    const a = rim[i];
    const b = rim[j];
    const a0 = new THREE.Vector3(a.x, y0, a.z);
    const b0 = new THREE.Vector3(b.x, y0, b.z);
    const out = new THREE.Vector3((b.z - a.z) * turn, 0, -(b.x - a.x) * turn);
    for (const [p, q, r] of [[a, b, b0], [a, b0, a0]] as const) {
      ab.subVectors(q, p);
      ac.subVectors(r, p);
      if (ab.cross(ac).dot(out) >= 0) pos.push(p.x, p.y, p.z, q.x, q.y, q.z, r.x, r.y, r.z);
      else pos.push(p.x, p.y, p.z, r.x, r.y, r.z, q.x, q.y, q.z);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  // one surface: only a fold of a right angle and more is a crease
  return toCreasedNormals(g, (80 * Math.PI) / 180);
}

/** The frame of a part lying on such a top at (x, z): in it y stands off the surface and x keeps as near across as it can. `turn` spins it on the surface, in degrees. */
export function onRelief(top: Height, x: number, z: number, turn = 0): THREE.Matrix4 {
  const normal = new THREE.Vector3(-(top(x + 1, z) - top(x - 1, z)) / 2, 1, -(top(x, z + 1) - top(x, z - 1)) / 2).normalize();
  const across = new THREE.Vector3(1, 0, 0).addScaledVector(normal, -normal.x).normalize();
  const along = new THREE.Vector3().crossVectors(across, normal);
  return new THREE.Matrix4().makeBasis(across, normal, along).setPosition(x, top(x, z), z).multiply(new THREE.Matrix4().makeRotationY((turn * Math.PI) / 180));
}

/** The height over or under a place of a hand-held body: `d` is how far in from its outline that place is. */
export type Inside = (x: number, z: number, d: number) => number;

/** A rise from 0 at the rim to 1 at `r` in from it, a quarter circle: the rounded edge of a hand-held body. */
export const swell = (d: number, r: number): number => Math.sqrt(1 - (1 - Math.min(Math.max(d, 0), r) / r) ** 2);

/** How far inside an outline [x, z] a place is; negative outside. */
export function reach(outline: readonly Point[], x: number, z: number): number {
  let near = Number.POSITIVE_INFINITY;
  let inside = false;
  for (let i = 0; i < outline.length; i++) {
    const [ax, az] = outline[i];
    const [bx, bz] = outline[(i + 1) % outline.length];
    const t = Math.min(1, Math.max(0, ((x - ax) * (bx - ax) + (z - az) * (bz - az)) / ((bx - ax) ** 2 + (bz - az) ** 2 || 1)));
    near = Math.min(near, Math.hypot(x - ax - t * (bx - ax), z - az - t * (bz - az)));
    if (az > z !== bz > z && x < ax + ((z - az) * (bx - ax)) / (bz - az)) inside = !inside;
  }
  return inside ? near : -near;
}

/** An outline moved in by `by` at every corner, for the line where a rounded edge ends. Its curves must be wider than `by`. */
export function inset(outline: readonly Point[], by: number): Point[] {
  const n = outline.length;
  let area = 0;
  for (let i = 0; i < n; i++) area += outline[i][0] * outline[(i + 1) % n][1] - outline[(i + 1) % n][0] * outline[i][1];
  const turn = area > 0 ? 1 : -1;
  const inward = (a: Point, b: Point): Point => {
    const length = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
    return [(-(b[1] - a[1]) * turn) / length, ((b[0] - a[0]) * turn) / length];
  };
  return outline.map((p, i) => {
    const a = inward(outline[(i - 1 + n) % n], p);
    const b = inward(p, outline[(i + 1) % n]);
    const far = by / Math.max(0.4, Math.sqrt((1 + a[0] * b[0] + a[1] * b[1]) / 2));
    const length = Math.hypot(a[0] + b[0], a[1] + b[1]) || 1;
    return [p[0] + ((a[0] + b[0]) / length) * far, p[1] + ((a[1] + b[1]) / length) * far];
  });
}

/**
 * A hand-held body drawn from above: `outline` is its outline [x, z], of any shape, and `top` and `bottom` its height over and under every place. The two must agree at the outline (d = 0),
 * where they meet in one rim. It is cut from a grid of `cell` millimetres, so its edge follows the outline to within a part of a cell.
 */
export function padGeometry(outline: readonly Point[], top: Inside, bottom: Inside, cell = 4): THREE.BufferGeometry {
  const xs = outline.map((p) => p[0]);
  const zs = outline.map((p) => p[1]);
  const x0 = (Math.floor(Math.min(...xs) / cell) - 1) * cell;
  const z0 = (Math.floor(Math.min(...zs) / cell) - 1) * cell;
  const nx = Math.ceil((Math.max(...xs) - x0) / cell) + 1;
  const nz = Math.ceil((Math.max(...zs) - z0) / cell) + 1;
  const d: number[][] = Array.from({ length: nx + 1 }, (_, i) => Array.from({ length: nz + 1 }, (_, j) => reach(outline, x0 + i * cell, z0 + j * cell) || 1e-6));
  const positions: number[] = [];
  const normals: number[] = [];
  // each point's normal comes from the two height functions themselves, not from the triangles round it, so the rounded edge shades evenly however the grid falls on it
  const e = 0.25;
  const point = (x: number, z: number, at: number, f: Inside, up: number) => {
    const gx = (reach(outline, x + e, z) - reach(outline, x - e, z)) / (2 * e);
    const gz = (reach(outline, x, z + e) - reach(outline, x, z - e)) / (2 * e);
    const n = new THREE.Vector3(-gx, 0, -gz);
    if (up !== 0) {
      const dm = Math.max(at, 0.3);
      const rise = (f(x, z, dm + e) - f(x, z, dm - e)) / (2 * e);
      n.set(-(rise * gx + (f(x + e, z, dm) - f(x - e, z, dm)) / (2 * e)) * up, up, -(rise * gz + (f(x, z + e, dm) - f(x, z - e, dm)) / (2 * e)) * up);
    }
    n.normalize();
    normals.push(n.x, n.y, n.z);
    return positions.push(x, f(x, z, at), z) / 3 - 1;
  };
  const nodes = new Map<string, [number, number]>();
  const rims = new Map<string, number>();
  /** A grid point inside the outline: its point on the top and its point on the bottom. */
  const node = (i: number, j: number): [number, number] => {
    const key = `${i},${j}`;
    let at = nodes.get(key);
    if (!at) {
      const x = x0 + i * cell;
      const z = z0 + j * cell;
      at = [point(x, z, d[i][j], top, 1), point(x, z, d[i][j], bottom, -1)];
      nodes.set(key, at);
    }
    return at;
  };
  /** Where the outline crosses a grid line between two grid points: one point, shared by the top and the bottom. */
  const rim = (i: number, j: number, k: number, l: number): number => {
    const key = i < k || j < l ? `${i},${j},${k},${l}` : `${k},${l},${i},${j}`;
    let at = rims.get(key);
    if (at === undefined) {
      const t = d[i][j] / (d[i][j] - d[k][l]);
      const x = x0 + (i + (k - i) * t) * cell;
      const z = z0 + (j + (l - j) * t) * cell;
      at = point(x, z, 0, top, 0);
      rims.set(key, at);
    }
    return at;
  };
  const index: number[] = [];
  for (let i = 0; i < nx; i++)
    for (let j = 0; j < nz; j++) {
      const corners = [[i, j], [i + 1, j], [i + 1, j + 1], [i, j + 1]];
      const over: number[] = [];
      const under: number[] = [];
      corners.forEach(([a, b], k) => {
        const [c, e] = corners[(k + 1) % 4];
        if (d[a][b] > 0) {
          const at = node(a, b);
          over.push(at[0]);
          under.push(at[1]);
        }
        if (d[a][b] > 0 !== d[c][e] > 0) {
          const at = rim(a, b, c, e);
          over.push(at);
          under.push(at);
        }
      });
      for (let k = 1; k + 1 < over.length; k++) {
        index.push(over[0], over[k + 1], over[k]);
        index.push(under[0], under[k], under[k + 1]);
      }
    }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  g.setAttribute("normal", new THREE.Float32BufferAttribute(normals, 3));
  g.setIndex(index);
  return g;
}

/** The seam round a hand-held body: a thin ridge along its outline at the height of the rim, `out` proud of it. */
export function seamGeometry(outline: readonly Point[], rim: Inside, out = 0.4): THREE.BufferGeometry {
  const outer = inset(outline, -out);
  const at: number[] = [];
  outline.forEach((p, i) => {
    const j = (i + 1) % outline.length;
    const q = outline[j];
    const a = [p[0], rim(p[0], p[1], 0), p[1]];
    const b = [q[0], rim(q[0], q[1], 0), q[1]];
    const c = [outer[i][0], a[1], outer[i][1]];
    const f = [outer[j][0], b[1], outer[j][1]];
    for (const lift of [out, -out]) {
      const a1 = [a[0], a[1] + lift, a[2]];
      const b1 = [b[0], b[1] + lift, b[2]];
      // both ways round, so it shows whichever way the outline was drawn
      at.push(...a1, ...c, ...f, ...a1, ...f, ...b1, ...a1, ...f, ...c, ...a1, ...b1, ...f);
    }
  });
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(at, 3));
  g.computeVertexNormals();
  return g;
}
