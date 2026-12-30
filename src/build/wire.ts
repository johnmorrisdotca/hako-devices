// A wire lying on a table: the middle line of a cord from where it leaves a device to the back of its plug, at its whole length. It comes down to the table, bends round to a loose coil that
// takes up what is left over (three turns side by side, then three more on top of them), leaves the coil and bends round into the plug. No bend is tighter than a real cord's. A wire too short for a turn bows to
// one side. It is never stretched and never cut: a wire that cannot reach its end says so. Millimetres: x across, y up from the table, z towards the viewer. The same points every time.
import * as THREE from "three";
import type { Vec3 } from "../framing.ts";
import type { WireFacts } from "../wires.ts";

type Flat = readonly [number, number];

export interface WireRun {
  /** Where the wire leaves its strain relief, and the way it heads there, level: [x, z]. */
  from: Vec3;
  out: Flat;
  /** Where it ends, at the back of its plug, and the way it runs into the plug: [x, z]. */
  to: Vec3;
  into: Flat;
  /** Its whole length and its thickness. */
  length: number;
  thick: number;
  /** The middle of the coil, [x, z], and the radius its turns are near to (32 if none is given: a coil about 80 mm across). */
  coil: Flat;
  radius?: number;
  /** Which way round the coil goes, seen with x to the right and z up the page: 1 (the default) is anticlockwise. */
  way?: 1 | -1;
  /** For a spring cord, keep the bow tangent to both strain reliefs. */
  spring?: boolean;
}

/** A wire as it lies: the points of its middle line, and which of them go round the coil (the first and the last, how many points make half a turn, and the turn from one point to the next in radians), so that a drawing can write the coil as a few curves. */
export interface Laid {
  points: Vec3[];
  coil: { from: number; to: number; per: number; step: number; spring?: boolean } | null;
}

/** The points of half a turn of the coil: 28 to a turn, which reads as a circle from above. */
const HALF = 14;

/** The length of a line through points. */
export const wireLength = (points: readonly Vec3[]): number => points.slice(1).reduce((sum, p, i) => sum + Math.hypot(p[0] - points[i][0], p[1] - points[i][1], p[2] - points[i][2]), 0);

const unit = ([x, z]: Flat): Flat => {
  const l = Math.hypot(x, z) || 1;
  return [x / l, z / l];
};
const ease = (t: number) => (1 - Math.cos(Math.PI * Math.min(1, Math.max(0, t)))) / 2;
/** A quarter turn to the left. */
const left = ([x, z]: Flat): Flat => [-z, x];
const turn = (angle: number) => ((angle % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI);
/** The tightest a cord of this kind bends, in millimetres: every corner of a laid wire is an arc at least this wide. */
const BEND = 18;

/** The straight line that leaves one circle and joins another, each gone round its own way (1 anticlockwise): where it leaves the first and where it meets the second. Null when one lies inside the other. */
function tangent(c1: Flat, r1: number, way1: number, c2: Flat, r2: number, way2: number): [Flat, Flat] | null {
  const [dx, dz] = [c2[0] - c1[0], c2[1] - c1[1]];
  const apart = Math.hypot(dx, dz);
  const q = way2 * r2 - way1 * r1;
  if (apart <= Math.abs(q) + 1e-6) return null;
  const angle = Math.atan2(dz, dx) + Math.acos(q / apart);
  const n: Flat = [Math.cos(angle), Math.sin(angle)];
  return [
    [c1[0] - way1 * r1 * n[0], c1[1] - way1 * r1 * n[1]],
    [c2[0] - way2 * r2 * n[0], c2[1] - way2 * r2 * n[1]],
  ];
}

/** The points of an arc round `c` from one point on it to another, going `way` round, a step of at most 18 degrees: without its first point. */
function arc(c: Flat, from: Flat, to: Flat, way: number): { points: Flat[]; sweep: number } {
  const r = Math.hypot(from[0] - c[0], from[1] - c[1]);
  const start = Math.atan2(from[1] - c[1], from[0] - c[0]);
  const sweep = turn((Math.atan2(to[1] - c[1], to[0] - c[0]) - start) * way);
  const steps = Math.max(1, Math.ceil(sweep / (Math.PI / 10)));
  return { points: Array.from({ length: steps }, (_, k): Flat => (k === steps - 1 ? to : [c[0] + r * Math.cos(start + (way * sweep * (k + 1)) / steps), c[1] + r * Math.sin(start + (way * sweep * (k + 1)) / steps)])), sweep };
}

/** A line on the table given its heights: it starts at `y0` and comes down to the table, and climbs to `y1` at its end, each as gently as a cord bends. A point every 6 mm where the height changes, and nowhere else but at its own corners. */
function settled(plan: readonly Flat[], y0: number, y1: number, r: number, thick: number): Vec3[] {
  const at = [0];
  for (let i = 1; i < plan.length; i++) at.push(at[i - 1] + Math.hypot(plan[i][0] - plan[i - 1][0], plan[i][1] - plan[i - 1][1]));
  const whole = at[at.length - 1];
  const zone = (rise: number) => Math.max(3 * thick, Math.sqrt((Math.abs(rise) * Math.PI ** 2 * BEND) / 2));
  let [d0, d1] = [zone(y0 - r), zone(y1 - r)];
  if (d0 + d1 > whole) [d0, d1] = [(whole * d0) / (d0 + d1), (whole * d1) / (d0 + d1)];
  // its own corners, and on a long straight piece that comes down or climbs a point every 6 mm or so
  const places = [...at];
  for (let i = 1; i < at.length; i++) {
    const parts = at[i] - at[i - 1] > 8 && (at[i - 1] < d0 || at[i] > whole - d1) ? Math.ceil((at[i] - at[i - 1]) / 6) : 1;
    for (let k = 1; k < parts; k++) places.push(at[i - 1] + ((at[i] - at[i - 1]) * k) / parts);
  }
  places.sort((a, b) => a - b);
  const out: Vec3[] = [];
  let i = 0;
  let before = -1;
  for (const s of places) {
    if (s - before < 1e-6) continue;
    while (i + 2 < at.length && at[i + 1] <= s) i++;
    const t = at[i + 1] > at[i] ? (s - at[i]) / (at[i + 1] - at[i]) : 0;
    out.push([plan[i][0] + (plan[i + 1][0] - plan[i][0]) * t, r + (y0 - r) * (1 - ease(s / d0)) + (y1 - r) * ease((s - (whole - d1)) / d1), plan[i][1] + (plan[i + 1][1] - plan[i][1]) * t]);
    before = s;
  }
  return out;
}

/** The two ends of a run on the table: where the wire has left its sleeve (`a`) and where it goes into its plug (`b`), a short straight piece from each end, with the way it heads at each. */
function ends(run: WireRun) {
  const { from, to, thick } = run;
  const [out, into] = [unit(run.out), unit(run.into)];
  const a: Flat = [from[0] + out[0] * 2 * thick, from[2] + out[1] * 2 * thick];
  const b: Flat = [to[0] - into[0] * 2 * thick, to[2] - into[1] * 2 * thick];
  return { out, into, a, b };
}

/** How many turns of the coil lie side by side before the next ones lie on top of them, and how far apart two neighbours are, in thicknesses: room enough that no two ever touch. */
const ABREAST = 3;
const APART = 1.3;

/** The coil at a turn of `angle` from where the wire comes onto it: the outermost turn first, each next one inside it, then a layer higher and out again. Where its middle has wandered to (a coil laid down by hand does not keep one), how far out the wire is, and how high. */
function coiled(radius: number, thick: number, angle: number): { dx: number; dz: number; out: number; up: number } {
  const turns = angle / (2 * Math.PI);
  const lap = turns % (2 * ABREAST);
  const lane = lap <= ABREAST ? ABREAST - lap : lap - ABREAST;
  let up = 0;
  for (let layer = 1; layer * ABREAST < turns + 0.5; layer++) up += thick * ease(turns - layer * ABREAST + 0.5);
  return { dx: radius * 0.05 * (Math.sin(0.08 * angle + 1.9) - Math.sin(1.9)), dz: radius * 0.05 * (Math.sin(0.11 * angle + 0.4) - Math.sin(0.4)), out: radius + APART * thick * (lane - ABREAST / 2), up };
}

/** The wire for one mean radius of the coil, one number of whole turns and one way round the bend at each end, or null when it cannot be laid so. `bends` is how far it turns at its two ends together. */
function laid(run: WireRun, radius: number, turns: number, way0: number, way1: number): (Laid & { bends: number }) | null {
  const { from, to, thick, coil, way = 1 } = run;
  const r = thick / 2;
  const { out, into, a, b } = ends(run);
  const c0: Flat = [a[0] + way0 * BEND * left(out)[0], a[1] + way0 * BEND * left(out)[1]];
  const c1: Flat = [b[0] + way1 * BEND * left(into)[0], b[1] + way1 * BEND * left(into)[1]];
  const inward = tangent(c0, BEND, way0, coil, coiled(radius, thick, 0).out, way);
  if (!inward) return null;
  const enter = Math.atan2(inward[1][1] - coil[1], inward[1][0] - coil[0]);
  // where the wire leaves the coil depends on how far round it has gone, and that on where it leaves: three rounds settle it
  let sweep = 2 * Math.PI * turns;
  let outward: [Flat, Flat] | null = null;
  for (let round = 0; round < 3; round++) {
    const last = coiled(radius, thick, sweep);
    const middle: Flat = [coil[0] + last.dx, coil[1] + last.dz];
    outward = tangent(middle, last.out, way, c1, BEND, way1);
    if (!outward) return null;
    sweep = turn((Math.atan2(outward[0][1] - middle[1], outward[0][0] - middle[0]) - enter) * way) + 2 * Math.PI * turns;
  }
  if (!outward) return null;
  const steps = HALF * Math.max(1, Math.ceil(sweep / Math.PI));
  const round = Array.from({ length: steps + 1 }, (_, k): Vec3 => {
    const angle = (sweep * k) / steps;
    const here = coiled(radius, thick, angle);
    return [coil[0] + here.dx + here.out * Math.cos(enter + way * angle), r + here.up, coil[1] + here.dz + here.out * Math.sin(enter + way * angle)];
  });
  const [first, last] = [round[0], round[steps]];
  const [bend0, bend1] = [arc(c0, a, inward[0], way0), arc(c1, outward[1], b, way1)];
  const start = settled([[from[0], from[2]], a, ...bend0.points, [first[0], first[2]]], from[1], r, r, thick);
  const end = settled([[last[0], last[2]], outward[1], ...bend1.points, [to[0], to[2]]], last[1], to[1], r, thick);
  return { points: [...start.slice(0, -1), ...round, ...end.slice(1)], coil: { from: start.length - 1, to: start.length - 1 + steps, per: HALF, step: sweep / steps }, bends: bend0.sweep + bend1.sweep };
}

/** A wire too short for a coil: one bow to the side the coil would lie on, `reach` deep. */
function bowed(run: WireRun, reach: number): Vec3[] {
  const { from, to, thick, coil } = run;
  const { out, into, a, b } = ends(run);
  const along = unit([b[0] - a[0], b[1] - a[1]]);
  const side = (coil[0] - a[0]) * -along[1] + (coil[1] - a[1]) * along[0] < 0 ? -1 : 1;
  const span = Math.hypot(b[0] - a[0], b[1] - a[1]);
  // each end keeps the way it was heading for a while, then the two meet in a bow
  const handle = run.spring ? span * 0.3 + reach : span * 0.3;
  const bulge = run.spring ? 0 : side * reach;
  const c0: Flat = [a[0] + out[0] * handle - along[1] * bulge, a[1] + out[1] * handle + along[0] * bulge];
  const c1: Flat = [b[0] - into[0] * handle - along[1] * bulge, b[1] - into[1] * handle + along[0] * bulge];
  const curve = Array.from({ length: 23 }, (_, k): Flat => {
    const t = (k + 1) / 24;
    const w = [(1 - t) ** 3, 3 * t * (1 - t) ** 2, 3 * t * t * (1 - t), t ** 3];
    return [a[0] * w[0] + c0[0] * w[1] + c1[0] * w[2] + b[0] * w[3], a[1] * w[0] + c0[1] * w[1] + c1[1] * w[2] + b[1] * w[3]];
  });
  return settled([[from[0], from[2]], a, ...curve, b, [to[0], to[2]]], from[1], to[1], thick / 2, thick);
}

/** The value between `low` and `high` at which `measure` gives `wanted`, when it lies between them. */
function solved(low: number, high: number, wanted: number, measure: (value: number) => number | null): number | null {
  const [m0, m1] = [measure(low), measure(high)];
  if (m0 === null || m1 === null || (m0 - wanted) * (m1 - wanted) > 0) return null;
  let [lo, hi] = [low, high];
  for (let i = 0; i < 40; i++) {
    const mid = (lo + hi) / 2;
    const m = measure(mid);
    if (m === null) return null;
    if ((m - wanted) * (m0 - wanted) > 0) lo = mid;
    else hi = mid;
  }
  return (lo + hi) / 2;
}

/** A cord leaving the back of a controller. The plug points along its own +Z, whether loose or in a socket. */
export function wireToPlug(facts: WireFacts, from: Vec3, plug: THREE.Matrix4, back: Vec3, coil: Flat): Laid {
  const nose = new THREE.Vector3(0, 0, 1).transformDirection(plug);
  return layWire({
    from, out: [0, -1], to: new THREE.Vector3(...back).applyMatrix4(plug).toArray(),
    into: [nose.x, nose.z], length: facts.length, thick: facts.thick, coil,
  });
}

/** A wire laid on the table, as long as `run.length` to a tenth of a millimetre. Throws when the wire is too short to reach its end. */
export function layWire(run: WireRun): Laid {
  const wanted = run.radius ?? 32;
  const low = Math.max(BEND + (APART * run.thick * ABREAST) / 2, wanted * 0.7);
  let best: { radius: number; turns: number; ways: [number, number]; cost: number } | null = null;
  for (const ways of [[1, 1], [1, -1], [-1, 1], [-1, -1]] as [number, number][]) {
    const measure = (turns: number) => (radius: number) => {
      const wire = laid(run, radius, turns, ...ways);
      return wire ? wireLength(wire.points) : null;
    };
    // the widest coil that can be laid this way
    let high = wanted * 1.5;
    while (high > low && measure(0)(high) === null) high -= (wanted * 1.5 - low) / 24;
    const bare = measure(0)(low);
    if (bare === null || high <= low) continue;
    // every number of turns the coil could have, and of those the one whose radius is nearest to the one wanted, with the least bending at the ends
    for (let turns = Math.max(1, Math.floor((run.length - bare) / (2 * Math.PI * high)) - 1); turns <= Math.ceil((run.length - bare) / (2 * Math.PI * low)) + 1; turns++) {
      const radius = solved(low, high, run.length, measure(turns));
      if (radius === null) continue;
      const cost = Math.abs(radius - wanted) + ((laid(run, radius, turns, ...ways)?.bends ?? 0) * BEND) / 2;
      if (!best || cost < best.cost) best = { radius, turns, ways, cost };
    }
  }
  if (best) {
    const { points, coil } = laid(run, best.radius, best.turns, ...best.ways) as Laid;
    return { points, coil };
  }
  const reach = solved(0, run.length, run.length, (value) => wireLength(bowed(run, value)));
  if (reach === null) throw new Error(`A wire of ${run.length} mm does not reach from ${run.from.join(", ")} to ${run.to.join(", ")}.`);
  return { points: bowed(run, reach), coil: null };
}

/** A cord wound in curls like a telephone's: how far across a curl is on the outside, about how far it is from one curl to the next along the cord as it lies, and how long the straight piece at each end is. */
export interface Curls {
  across: number;
  pitch: number;
  ends: number;
  /** Samples per turn for a round spring, including the half turns of its drawing. */
  samples?: number;
  /** Facets across the strand. */
  sides?: number;
}

/** The middle line of a wound cord, with its straight ends and the
 * half turns between them. The length is that of its run as it lies wound. */
function wound(points: readonly Vec3[], curls: Curls, thick: number, per: number): Laid {
  const at = points.map((p) => new THREE.Vector3(...p));
  const far = at.map((_, i) => wireLength(points.slice(0, i + 1)));
  const total = far[far.length - 1];
  const turns = Math.max(1, Math.round((total - 2 * curls.ends) / curls.pitch));
  const radius = (curls.across - thick) / 2;
  const upright = new THREE.Vector3(0, 1, 0);
  let i = 0;
  const wound = Array.from({ length: turns * per + 1 }, (_, k): Vec3 => {
    const s = curls.ends + ((total - 2 * curls.ends) * k) / (turns * per);
    while (i + 2 < at.length && far[i + 1] < s) i++;
    const along = at[i + 1].clone().sub(at[i]).normalize();
    const centre = at[i].clone().addScaledVector(along, s - far[i]);
    if (curls.samples) {
      const before = at[i + 1].clone().sub(at[Math.max(0, i - 1)]).normalize();
      const after = at[Math.min(i + 2, at.length - 1)].clone().sub(at[i]).normalize();
      along.copy(before).lerp(after, (s - far[i]) / (far[i + 1] - far[i])).normalize();
    }
    const side = along.clone().cross(upright);
    if (side.lengthSq() < 1e-6) side.set(1, 0, 0);
    side.normalize();
    const angle = (2 * Math.PI * k) / per - Math.PI / 2;
    const [out, up] = per < 3 ? [k === 0 || k === turns * per ? 0 : radius * (k % 2 ? 1 : -1), 0] : [radius * Math.cos(angle), radius * (1 + Math.sin(angle))];
    const lift = curls.samples ? side.clone().cross(along) : upright;
    return centre.addScaledVector(side, out).addScaledVector(lift, up).toArray();
  });
  const start = points.filter((_, k) => far[k] < curls.ends - 1e-6);
  const end = points.filter((_, k) => far[k] > total - curls.ends + 1e-6);
  const from = start.length;
  return {
    points: [...start, ...wound, ...end],
    coil: { from, to: from + turns * per, per: per / 2, step: 2 * Math.PI / per, spring: true },
  };
}

/** With two points to a turn this is the flat zigzag of the older drawings. */
export function curled(points: readonly Vec3[], curls: Curls, thick: number, per = curls.samples ?? 6): Vec3[] {
  return wound(points, curls, thick, per).points;
}

/** The drawing's cubic curves follow the same helix as the mesh. */
export function springLine(points: readonly Vec3[], curls: Curls, thick: number): Laid {
  return wound(points, curls, thick, curls.samples ?? 6);
}

export function springGeometry(points: readonly Vec3[], curls: Curls, r: number): THREE.BufferGeometry {
  return wireGeometry(curled(points, curls, 2 * r), r, curls.sides ?? 4, !!curls.samples);
}

/** A round wire through points, `sides` flat faces round it and nothing more between two points: the mesh of a cord. */
export function wireGeometry(points: readonly Vec3[], r: number, sides = 5, spring = false): THREE.BufferGeometry {
  const at = points.map((p) => new THREE.Vector3(...p));
  const position: number[] = [];
  const normal: number[] = [];
  const index: number[] = [];
  const upright = new THREE.Vector3(0, 1, 0);
  const previous = new THREE.Vector3();
  const tangent = new THREE.Vector3();
  at.forEach((p, i) => {
    const along = at[Math.min(i + 1, at.length - 1)].clone().sub(at[Math.max(i - 1, 0)]).normalize();
    const side = along.clone().cross(upright);
    if (side.lengthSq() < 1e-6) side.set(1, 0, 0);
    // Carry the section around a spring's turns, including the points
    // where its tangent crosses the vertical.
    if (spring && i) side.copy(previous).applyQuaternion(new THREE.Quaternion().setFromUnitVectors(tangent, along));
    side.normalize();
    previous.copy(side);
    tangent.copy(along);
    const over = side.clone().cross(along);
    for (let k = 0; k < sides; k++) {
      const angle = (2 * Math.PI * k) / sides;
      const round = side.clone().multiplyScalar(Math.cos(angle)).addScaledVector(over, Math.sin(angle));
      position.push(p.x + round.x * r, p.y + round.y * r, p.z + round.z * r);
      normal.push(round.x, round.y, round.z);
      if (i + 1 < at.length) {
        const [a, b, c, e] = [i * sides + k, i * sides + ((k + 1) % sides), (i + 1) * sides + ((k + 1) % sides), (i + 1) * sides + k];
        index.push(a, c, b, a, e, c);
      }
    }
  });
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(position, 3));
  g.setAttribute("normal", new THREE.Float32BufferAttribute(normal, 3));
  g.setIndex(index);
  return g;
}
