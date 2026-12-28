// What pocket machines share: bodies with rounded rims and openings, and the frames of their sides. Everything stands on the ground with its middle at x = 0, its face at z = 0 and its back behind it.
import * as THREE from "three";
import type { Material, Vec3 } from "../kit.ts";
import { atDepth, circle, facing, inset, type Piece, type Point, place, shapeOf, sheet, softNormals, solid, type Solid, type SolidOptions } from "../solid.ts";

export interface Eased {
  holes?: readonly (readonly Point[])[];
  /** How far its front and its back rim are rounded. */
  front?: number;
  back?: number;
  /** The points whose edge stays sharp, where the body meets another. */
  square?: (point: Point) => boolean;
  /** Whether it is closed at its back and at its front. */
  ends?: readonly [boolean, boolean];
  steps?: number;
  smooth?: number;
}

/** A body of any outline, anticlockwise, from z0 up to z1, its rims rounded, with openings right through it. */
export function eased(outline: readonly Point[], z0: number, z1: number, { holes = [], front = 0, back = 0, square = () => false, ends = [true, true], steps = 3, smooth = 0.75 }: Eased = {}): THREE.BufferGeometry {
  const out: number[] = [];
  const rim = (by: number) => (by > 0 ? inset(outline, (p) => (square(p) ? 0 : by)) : [...outline]);
  const arc = (r: number) => (r > 0 ? Array.from({ length: steps + 1 }, (_, k) => (Math.PI / 2) * (k / steps)).map((a): Point => [r * (1 - Math.sin(a)), r * (1 - Math.cos(a))]) : [[0, 0] as Point]);
  const rings: Vec3[][] = [...arc(back).map(([by, up]) => atDepth(rim(by), z0 + up)), ...arc(front).reverse().map(([by, up]) => atDepth(rim(by), z1 - up))];
  const walls = (a: readonly Vec3[], b: readonly Vec3[], inward = false) => {
    for (let i = 0; i < a.length; i++) {
      const j = (i + 1) % a.length;
      const [p, q, r, s] = [a[i], a[j], b[j], b[i]];
      out.push(...(inward ? [p, r, q, p, s, r] : [p, q, r, p, r, s]).flat());
    }
  };
  for (let k = 0; k + 1 < rings.length; k++) walls(rings[k], rings[k + 1]);
  for (const hole of holes) walls(atDepth(hole, z0), atDepth(hole, z1), true);
  const caps = [[rings[0], false], [rings[rings.length - 1], true]] as const;
  for (const [i, [ring, up]] of caps.entries()) {
    if (!ends[i]) continue;
    const flat = new THREE.ShapeGeometry(shapeOf(ring.map(([x, y]): Point => [x, y]), holes)).toNonIndexed().getAttribute("position");
    for (let n = 0; n < flat.count; n += 3) for (const k of up ? [0, 1, 2] : [0, 2, 1]) out.push(flat.getX(n + k), flat.getY(n + k), ring[0][2]);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(out, 3));
  return softNormals(g, smooth);
}

/** The same as a solid, with sharp rims in the drawing. */
export const body = (mat: Material, outline: readonly Point[], z0: number, z1: number, how: Eased = {}, at: THREE.Matrix4 = place(), more: SolidOptions = {}): Solid =>
  solid(mat, eased(outline, z0, z1, how), at, { weight: 1.6, line: eased(outline, z0, z1, { ...how, front: 0, back: 0 }), ...more });

/** A body of one side view, [across, towards the viewer], standing from y0 to y1. */
export const upright = (mat: Material, plan: readonly Point[], y0: number, y1: number, how: Eased = {}, more: SolidOptions = {}): Solid => body(mat, plan.map(([x, z]): Point => [x, -z]).reverse(), y0, y1, how, place(0, 0, 0, -90, 0, 0), more);

/** A small screw with a cross in its head, on a face. The head and slot
 * can be sized separately from the recess. */
export function crossScrew(at: THREE.Matrix4, r = 1.3, head?: { radius: number; mat: Material; rise: number; span: number; width: number }): Piece[] {
  const face = head ? at.clone().multiply(place(0, 0, head.rise)) : at;
  const half = (head?.span ?? r) / 2;
  const w = (head?.width ?? 0.26) / 2;
  const slot: Point[] = [[-half, -w], [half, -w], [half, w], [-half, w]];
  const detail = { weight: 0, only: "mesh" } as const;
  return [
    sheet("hole", circle(r, head ? 16 : 14), at, { ...detail, lift: head ? 0.06 : 0.03 }),
    sheet(head?.mat ?? "hub-metal", circle(head?.radius ?? r * 0.8, 14), face, { ...detail, lift: head ? 0.06 : 0.05 }),
    ...[0, 90].map((turn) => sheet("hole", slot, face.clone().multiply(place(0, 0, 0, 0, 0, turn)), { ...detail, lift: head ? 0.06 : 0.07 })),
  ];
}

/** The frame of a place on the right side, `z` its depth behind the face, and on the left side. */
export const onRight = (x: number, y: number, z: number) => facing.right(x, y, z);
export const onLeft = (x: number, y: number, z: number) => facing.left(x, y, z);
