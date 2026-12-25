// The shell of a body that is drawn from above: posts along a few smooth curves, rings of points inside them at set depths, even triangles in the middle, and straight cuts with upright walls.
// The Dreamcast controller was the first body built this way; the controller of 2020 is built the same way.
import * as THREE from "three";
import type { Point } from "../solid.ts";

const rad = (degrees: number) => (degrees * Math.PI) / 180;
/** A place on the outline and the way straight into the body from it. */
export interface Post {
  at: Point;
  way: Point;
}
/**
 * Posts along a run of such curves, here the right half, one at least every `step` millimetres and every `turn` degrees, or every half of that where the outline bends inwards and the ways in spread apart. At a corner they all
 * stand on the corner and fan out. `more` adds posts to the far edge.
 */
export function posts(half: readonly (readonly [number, number, number, number?])[], step: number, turn: number, more = 0): Post[] {
  const into = (heading: number): Point => [-Math.sin(rad(heading)), Math.cos(rad(heading))];
  const out: Post[] = [{ at: [half[0][0], half[0][1]], way: into(half[0][2]) }];
  half.slice(1).forEach(([bx, bz, b, closer = 1], i) => {
    const [ax, az, a] = half[i];
    const chord = Math.hypot(bx - ax, bz - az);
    const count = Math.max(1, Math.ceil(Math.max((chord * closer) / step, Math.abs(b - a) / (b < a ? turn / 2 : turn)))) + (i === 0 ? more : 0);
    if (chord < 1e-6) {
      for (let k = 1; k <= count; k++) out.push({ at: [bx, bz], way: into(a + ((b - a) * k) / count) });
      return;
    }
    const bend = rad(Math.abs(b - a));
    const handle = bend < 1e-3 ? chord / 3 : (2 * chord * Math.tan(bend / 4)) / (3 * Math.sin(bend / 2));
    const curve = new THREE.CubicBezierCurve(
      new THREE.Vector2(ax, az),
      new THREE.Vector2(ax + handle * Math.cos(rad(a)), az + handle * Math.sin(rad(a))),
      new THREE.Vector2(bx - handle * Math.cos(rad(b)), bz - handle * Math.sin(rad(b))),
      new THREE.Vector2(bx, bz),
    );
    for (let k = 1; k <= count; k++) {
      const [at, along] = [curve.getPoint(k / count), curve.getTangent(k / count)];
      out.push({ at: [at.x, at.y], way: [-along.y, along.x] });
    }
  });
  return out;
}
export const outlineOf = (ring: readonly Post[]): Point[] => ring.map((post) => post.at).filter((at, i, all) => i === 0 || at[0] !== all[i - 1][0] || at[1] !== all[i - 1][1]);
/** A shell of a body: its height at a place, which may be told how far in from the outline that place is. */
export type Shell = (x: number, z: number, d?: number) => number;

/** How far inside an outline a place is, negative outside, as `reach` tells it: for an outline that is asked many thousands of times. */
export const within = (outline: readonly Point[]) => {
  const sides = new Float64Array(outline.length * 6);
  outline.forEach(([ax, az], i) => {
    const [bx, bz] = outline[(i + 1) % outline.length];
    sides.set([ax, az, bz, bx - ax, bz - az, 1 / ((bx - ax) ** 2 + (bz - az) ** 2 || 1)], i * 6);
  });
  return (x: number, z: number): number => {
    let near = Number.POSITIVE_INFINITY;
    let inside = false;
    for (let i = 0; i < sides.length; i += 6) {
      const ax = sides[i];
      const az = sides[i + 1];
      const ux = sides[i + 3];
      const uz = sides[i + 4];
      const t = Math.min(1, Math.max(0, ((x - ax) * ux + (z - az) * uz) * sides[i + 5]));
      const ex = x - ax - t * ux;
      const ez = z - az - t * uz;
      near = Math.min(near, ex * ex + ez * ez);
      if (az > z !== sides[i + 2] > z && x < ax + ((z - az) * ux) / uz) inside = !inside;
    }
    return inside ? Math.sqrt(near) : -Math.sqrt(near);
  };
};

/** Flat shapes cut along a line of the plan: what lies before `at` on that axis, and what lies after. Both get the same new points, so no gap opens between them; `made` collects those points. */
export function cut(shapes: readonly Point[][], axis: 0 | 1, at: number, made: Point[] = []): [Point[][], Point[][]] {
  const sides: [Point[][], Point[][]] = [[], []];
  for (const shape of shapes) {
    const parts: [Point[], Point[]] = [[], []];
    shape.forEach((p, i) => {
      const q = shape[(i + 1) % shape.length];
      if (p[axis] <= at) parts[0].push(p);
      if (p[axis] >= at) parts[1].push(p);
      if ((p[axis] < at && q[axis] > at) || (p[axis] > at && q[axis] < at)) {
        const [a, b] = p[axis] < q[axis] ? [p, q] : [q, p];
        const t = (at - a[axis]) / (b[axis] - a[axis]);
        const on: Point = axis === 0 ? [at, a[1] + t * (b[1] - a[1])] : [a[0] + t * (b[0] - a[0]), at];
        parts[0].push(on);
        parts[1].push(on);
        made.push(on);
      }
    });
    parts.forEach((part, k) => {
      if (part.length > 2) sides[k].push(part);
    });
  }
  return sides;
}
/** Shapes with those points put into their sides where they lie on them, so that two shapes with a side in common have all of its points in common. */
export const mended = (shapes: readonly Point[][], points: readonly Point[]): Point[][] =>
  shapes.map((shape) =>
    shape.flatMap((p, i) => {
      const q = shape[(i + 1) % shape.length];
      const [ux, uz] = [q[0] - p[0], q[1] - p[1]];
      const span = ux * ux + uz * uz;
      const along = (t: Point) => ((t[0] - p[0]) * ux + (t[1] - p[1]) * uz) / span;
      const on = points.filter((t) => along(t) > 1e-9 && along(t) < 1 - 1e-9 && Math.abs((t[0] - p[0]) * uz - (t[1] - p[1]) * ux) < 1e-7 * Math.sqrt(span));
      return [p, ...on.sort((t, v) => along(t) - along(v))];
    }),
  );
/** The points those shapes have on such a line, from `from` to `to` on the other axis, in that order and each once. */
export const chain = (shapes: readonly Point[][], axis: 0 | 1, at: number, from: number, to: number): Point[] =>
  shapes
    .flat()
    .filter((p) => p[axis] === at && p[1 - axis] >= from && p[1 - axis] <= to)
    .sort((p, q) => p[1 - axis] - q[1 - axis])
    .filter((p, i, all) => i === 0 || p[1 - axis] !== all[i - 1][1 - axis]);

/**
 * The triangles between points of the plan that leave no point inside the circle through the corners of any of them, as the numbers of their corners. The points are taken from left to right, and a
 * triangle whose circle lies wholly to the left of the one in hand is done with.
 */
function between(points: readonly Point[]): [number, number, number][] {
  const n = points.length;
  const all: Point[] = [...points, [-1e4, -1e4], [1e4, -1e4], [0, 1e4]];
  const holds = ([a, b, c]: readonly number[], [px, pz]: Point) => {
    const [ax, az, bx, bz, cx, cz] = [all[a][0] - px, all[a][1] - pz, all[b][0] - px, all[b][1] - pz, all[c][0] - px, all[c][1] - pz];
    const inside = (ax * ax + az * az) * (bx * cz - cx * bz) - (bx * bx + bz * bz) * (ax * cz - cx * az) + (cx * cx + cz * cz) * (ax * bz - bx * az);
    return inside * ((all[b][0] - all[a][0]) * (all[c][1] - all[a][1]) - (all[b][1] - all[a][1]) * (all[c][0] - all[a][0])) > 0;
  };
  /** A triangle and how far to the right its circle goes. */
  const reaching = (a: number, b: number, c: number): [number, number, number, number] => {
    const [bx, bz, cx, cz] = [all[b][0] - all[a][0], all[b][1] - all[a][1], all[c][0] - all[a][0], all[c][1] - all[a][1]];
    const twice = 2 * (bx * cz - bz * cx);
    if (Math.max(a, b, c) >= n || Math.abs(twice) < 1e-9) return [a, b, c, Infinity];
    const [ux, uz] = [(cz * (bx * bx + bz * bz) - bz * (cx * cx + cz * cz)) / twice, (bx * (cx * cx + cz * cz) - cx * (bx * bx + bz * bz)) / twice];
    return [a, b, c, all[a][0] + ux + Math.hypot(ux, uz) * (1 + 1e-9) + 1e-6];
  };
  const done: [number, number, number][] = [];
  let triangles: [number, number, number, number][] = [[n, n + 1, n + 2, Infinity]];
  const order = points.map((_, i) => i).sort((i, j) => points[i][0] - points[j][0] || points[i][1] - points[j][1]);
  for (const i of order) {
    const p = points[i];
    const open = new Map<string, [number, number]>();
    const kept: [number, number, number, number][] = [];
    for (const t of triangles) {
      if (t[3] < p[0]) done.push([t[0], t[1], t[2]]);
      else if (!holds(t, p)) kept.push(t);
      else
        for (const [a, b] of [[t[0], t[1]], [t[1], t[2]], [t[2], t[0]]]) {
          const key = a < b ? `${a},${b}` : `${b},${a}`;
          if (!open.delete(key)) open.set(key, [a, b]);
        }
    }
    for (const [a, b] of open.values()) kept.push(reaching(a, b, i));
    triangles = kept;
  }
  return [...done, ...triangles.map(([a, b, c]): [number, number, number] => [a, b, c])].filter((t) => t.every((corner) => corner < n));
}

/** A ring of points inside the outline: how deep in millimetres, at most which share of the way to the middle of the part, and every which post has a point on it (1 or 2). */
export type Ring = readonly [number, number, number];
/**
 * A strip of a shell, from above, where it falls steeply: from where to where across, and how far apart the points stand there, across the fall and along it. It may lean outwards on its way to the
 * player: by how much for each millimetre, and from where.
 */
export type Strip = readonly [number, number, number, number, number?, number?];
/**
 * A part of a body drawn from above, inside the closed row of posts round it: `flat` gives one shell of it as triangles, rings of points at set depths and even triangles inside the last; `lift` sets such
 * triangles onto a shell, `wall` stands an upright wall between two runs of points, and `done` hands over what has been made so far.
 */
export function worked(ring: readonly Post[]) {
  const inPlan = within(outlineOf(ring));
  const deep = ring.map(({ at, way }, i) => {
    const inside = (far: number) => inPlan(at[0] + way[0] * far, at[1] + way[1] * far) > far - 0.05;
    let [from, to] = [0, 1];
    while (to < 90 && inside(to)) [from, to] = [to, to + 1];
    for (let k = 0; k < 10; k++) {
      const half = (from + to) / 2;
      if (inside(half)) from = half;
      else to = half;
    }
    // two posts side by side whose ways run together must both stop before they meet
    for (const other of [ring[(i + 1) % ring.length], ring[(i + ring.length - 1) % ring.length]]) {
      const [dx, dz, spread] = [other.at[0] - at[0], other.at[1] - at[1], way[0] * other.way[1] - way[1] * other.way[0]];
      const [mine, theirs] = [(dx * other.way[1] - dz * other.way[0]) / spread, (dx * way[1] - dz * way[0]) / spread];
      if (Math.abs(spread) > 1e-9 && mine > 0 && theirs > 0) from = Math.min(from, mine);
    }
    return 0.96 * from;
  });
  /** One shell from above, as triangles. */
  const flat = (depths: readonly Ring[], grid: number, steep?: Strip): Point[][] => {
    const last = depths.length - 1;
    const rings = depths.map(([far, share, every]) =>
      ring.flatMap(({ at, way }, i): Point[] => {
        if (i % every) return [];
        const d = Math.min(far, share * deep[i]);
        return [[at[0] + way[0] * d, at[1] + way[1] * d]];
      }),
    );
    const shapes: Point[][] = [];
    const add = (a: Point, b: Point, c: Point) => {
      if (Math.abs((b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])) > 1e-9) shapes.push([a, b, c]);
    };
    for (let k = 0; k < last; k++) {
      const [a, b] = [rings[k], rings[k + 1]];
      const n = b.length;
      for (let i = 0; i < n; i++) {
        const j = (i + 1) % n;
        if (a.length === n) {
          add(a[i], a[j], b[j]);
          add(a[i], b[j], b[i]);
        } else {
          add(a[2 * i], a[2 * i + 1], b[i]);
          add(a[2 * i + 1], a[(2 * i + 2) % a.length], b[j]);
          add(a[2 * i + 1], b[j], b[i]);
        }
      }
    }
    const inner = within(rings[last]);
    const points = [...rings[last]];
    const lean = (z: number) => (steep?.[4] ?? 0) * Math.max(0, z - (steep?.[5] ?? 0));
    for (let j = -Math.ceil(80 / (0.866 * grid)); j * 0.866 * grid < 80; j++)
      for (let i = -Math.ceil(75 / grid); i * grid < 75; i++) {
        const p: Point = [(i + (j % 2 ? 0.5 : 0)) * grid, j * 0.866 * grid];
        if (inner(p[0], p[1]) > 0.55 * grid && !(steep && Math.abs(p[0]) - lean(p[1]) > steep[0] - 0.5 * grid && Math.abs(p[0]) - lean(p[1]) < steep[1] + 0.5 * grid)) points.push(p);
      }
    if (steep)
      for (const side of [-1, 1])
        for (let x = steep[0]; x <= steep[1]; x += steep[2])
          for (let z = -75; z < 76; z += steep[3]) if (inner(side * (x + lean(z)), z) > 0.6 * steep[2]) points.push([side * (x + lean(z)), z]);
    for (const [a, b, c] of between(points)) if (inner((points[a][0] + points[b][0] + points[c][0]) / 3, (points[a][1] + points[b][1] + points[c][1]) / 3) > 0) add(points[a], points[b], points[c]);
    return shapes;
  };
  let positions: number[] = [];
  let normals: number[] = [];
  const seen = new Map<string, number>();
  const depth = (x: number, z: number) => {
    const key = `${x},${z}`;
    let d = seen.get(key);
    if (d === undefined) {
      d = inPlan(x, z);
      seen.set(key, d);
    }
    return d;
  };
  const lifted = new Map<Shell, Map<string, readonly [number, number, number, number]>>();
  /** Shapes lifted onto a shell, facing up or down; each point's normal comes from the shell itself, so the rounded edge shades evenly. */
  const lift = (shapes: readonly Point[][], shell: Shell, up: 1 | -1) => {
    const e = 0.25;
    const known = lifted.get(shell) ?? new Map<string, readonly [number, number, number, number]>();
    lifted.set(shell, known);
    const point = ([x, z]: Point) => {
      let at = known.get(`${x},${z}`);
      if (!at) {
        const d = depth(x, z);
        const n = new THREE.Vector3();
        const here = shell(x, z, Math.max(d, 0));
        if (d < 0.05) n.set(-(inPlan(x + e, z) - inPlan(x - e, z)), 0, -(inPlan(x, z + e) - inPlan(x, z - e)));
        else {
          // the slope is measured towards the middle, so that the two halves come out the same
          const h = Math.min(e, 0.6 * d);
          const side = x > 0 ? -h : h;
          n.set(x === 0 ? 0 : (-(shell(x + side, z, inPlan(x + side, z)) - here) / side) * up, up, (-(shell(x, z + h, inPlan(x, z + h)) - here) / h) * up);
        }
        n.normalize();
        at = [here, n.x, n.y, n.z];
        known.set(`${x},${z}`, at);
      }
      normals.push(at[1], at[2], at[3]);
      positions.push(x, at[0], z);
    };
    const turns = (a: Point, b: Point, c: Point) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]);
    for (const shape of shapes) {
      const n = shape.length;
      // a shape is cut into triangles from a corner that makes none of them flat, so that every point on its sides is a corner of a triangle
      const from = Math.max(0, shape.findIndex((_, s) => shape.every((__, k) => k < 1 || k + 1 >= n || Math.abs(turns(shape[s], shape[(s + k) % n], shape[(s + k + 1) % n])) > 1e-9)));
      for (let k = 1; k + 1 < n; k++) {
        const [a, b, c] = [shape[from], shape[(from + k) % n], shape[(from + k + 1) % n]];
        if (Math.abs(turns(a, b, c)) < 1e-9) continue;
        // seen from above with z towards the viewer, a face looks up when it runs the other way round
        for (const p of turns(a, b, c) * up < 0 ? [a, b, c] : [a, c, b]) point(p);
      }
    }
  };
  /** An upright wall between a run of points on one shell and a run on another, both along one line of the plan, looking the way `out` says. Each run keeps its own points, so the wall meets both shells point for point. */
  const wall = (lows: readonly Point[], low: Shell, highs: readonly Point[], high: Shell, out: Point) => {
    const axis = Math.abs(out[0]) > 0 ? 1 : 0;
    const face = (corners: readonly (readonly [Point, Shell])[]) => {
      const [a, b, c] = corners.map(([[x, z], shell]) => new THREE.Vector3(x, shell(x, z, Math.max(depth(x, z), 0)), z));
      const looks = b.clone().sub(a).cross(c.clone().sub(a));
      for (const p of looks.x * out[0] + looks.z * out[1] > 0 ? [a, b, c] : [a, c, b]) {
        positions.push(p.x, p.y, p.z);
        normals.push(out[0], 0, out[1]);
      }
    };
    let [i, j] = [0, 0];
    while (i + 1 < lows.length || j + 1 < highs.length) {
      if (j + 1 >= highs.length || (i + 1 < lows.length && lows[i + 1][axis] <= highs[j + 1][axis])) face([[lows[i], low], [lows[++i], low], [highs[j], high]]);
      else face([[lows[i], low], [highs[j], high], [highs[++j], high]]);
    }
  };
  const done = () => {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
    g.setAttribute("normal", new THREE.Float32BufferAttribute(normals, 3));
    [positions, normals] = [[], []];
    return g;
  };
  return { flat, lift, wall, depth, done };
}
