// The outline of a base or a lid whose sides are not straight, traced from a photograph: how far each side stands in along the length, the two corners and the
// bow of the far edge. The same points serve the mesh (laptop.ts) and the drawing (draw/laptop.ts).
import * as THREE from "three";

export interface Outline {
  /** The sides: a part of the length, from the back of a base or the hinge of a lid, and how far in the side stands there, in millimetres. Both sides are alike. */
  side: readonly (readonly [number, number])[];
  /** The radius of the corners at the start of the length and at its end. */
  back: number;
  front: number;
  /** How far the middle of the far edge stands out past its corners. */
  bow?: number;
}

/** A smooth curve through the side's places (Catmull-Rom), read at `t`. */
function inset(side: Outline["side"], t: number) {
  const last = side.length - 1;
  const i = Math.max(0, Math.min(last - 1, side.findIndex(([at]) => at >= t) - 1));
  const [[t0, a], [t1, b]] = [side[i], side[i + 1]];
  const slope = (k: number) => (side[Math.min(last, k + 1)][1] - side[Math.max(0, k - 1)][1]) / (side[Math.min(last, k + 1)][0] - side[Math.max(0, k - 1)][0]);
  const span = t1 - t0;
  const u = Math.max(0, Math.min(1, (t - t0) / span));
  return a * (1 + 2 * u) * (1 - u) ** 2 + slope(i) * span * u * (1 - u) ** 2 + b * u * u * (3 - 2 * u) + slope(i + 1) * span * u * u * (u - 1);
}

/** The outline as points [x, z] round a body `w` wide and `len` long, `z` from 0 at the back of a base or the hinge of a lid. */
export function outlinePoints(o: Outline, w: number, len: number, sides = 20, corner = 6): [number, number][] {
  const { back, front, bow = 0 } = o;
  const end = len - bow;
  const round = (d: number, r: number) => (d < r ? r - Math.sqrt(r * r - (r - d) ** 2) : 0);
  const half = (z: number) => w / 2 - inset(o.side, z / len) - round(z, back) - round(end - z, front);
  const at = [
    ...Array.from({ length: corner }, (_, i) => back * (1 - Math.cos((i * Math.PI) / (2 * corner)))),
    ...Array.from({ length: sides + 1 }, (_, i) => back + ((end - back - front) * i) / sides),
    ...Array.from({ length: corner }, (_, i) => end - front * (1 - Math.cos(((corner - 1 - i) * Math.PI) / (2 * corner)))),
  ];
  const right = at.map((z): [number, number] => [half(z), z]);
  const far = half(end);
  const edge = bow ? Array.from({ length: 11 }, (_, i): [number, number] => [far * (1 - (i + 1) / 6), end + bow * (1 - (1 - (i + 1) / 6) ** 2)]) : [];
  const all: [number, number][] = [...right, ...edge, ...right.map(([x, z]): [number, number] => [-x, z]).reverse()];
  // a point on the straight line between its neighbours says nothing
  return all.filter(([x, z], i) => {
    const [[ax, az], [bx, bz]] = [all[(i + all.length - 1) % all.length], all[(i + 1) % all.length]];
    return Math.abs((bx - ax) * (z - az) - (bz - az) * (x - ax)) > 0.1 * Math.hypot(bx - ax, bz - az);
  });
}

/** The same as a shape for a slab, about the middle of its length. */
export const outlineShape = (o: Outline, w: number, len: number) => new THREE.Shape(outlinePoints(o, w, len).map(([x, z]) => new THREE.Vector2(x, len / 2 - z)));
