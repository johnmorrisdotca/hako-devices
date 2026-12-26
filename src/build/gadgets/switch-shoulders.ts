// Both handhelds turn through the same 19 mm outer corner. In the local
// coordinates of the shoulder, positive x points out towards the grip.
import type { Material, Vec3 } from "../kit.ts";
import { facing, type Piece, place, type Point, skin, solid } from "../solid.ts";
import { facingOut } from "./controllers.ts";

type Side = -1 | 1;
const radius = 19;
const centre = 16.5 - radius;

// A straight run from the inner end leads into the quarter turn.
function edge(side: Side, z: number, r: number, end: number, sweep: number, steps: number): Vec3[] {
  return [
    [side * end, r - radius, z],
    ...Array.from({ length: steps + 1 }, (_, i): Vec3 => {
      const a = sweep * i / steps;
      return [side * (centre + r * Math.sin(a)), r * Math.cos(a) - radius, z];
    }),
  ];
}

// The return is inside the shell throughout the press.
function band(side: Side, z: number, outer: number, inner: number, end: number, sweep: number, steps: number): Vec3[] {
  return [...edge(side, z, outer, end, sweep, steps), ...edge(side, z, inner, end, sweep, steps).reverse()];
}

/** The rear moulding widens towards the grip and rolls into the flat back. */
function housing(side: Side, mat: Material, x: number, y: number): Piece {
  const rim = (z: number, r: number, end: number, sweep: number, drop: number): Vec3[] => {
    const arc = edge(side, z, r, end, sweep, 8);
    const heel: Point[] = [[12, -16], [9, -18], [5, -20], [0, -21], [-5, -20], [-8, -17], [-9.4, -12]];
    return [...arc, ...heel.map(([u, v]): Vec3 => [side * (2 + (u - 2) * drop), -7 + (v + 7) * drop, z])];
  };
  return solid(mat, skin([
    rim(-11.9, 14.7, -5.8, 1.04, 0.32),
    rim(-11.6, 15.1, -6.6, 1.1, 0.46),
    rim(-10.7, 15.5, -7.2, 1.15, 0.58),
    rim(-9.1, 15.9, -7.8, 1.19, 0.7),
    rim(-7.7, 16.3, -8.3, 1.22, 0.85),
    rim(-6.8, 16.6, -8.8, 1.27, 1),
    rim(-6.4, 16.8, -9.2, 1.3, 1.1),
  ], 72), place(x, y, 0), { only: "mesh", weight: 0 });
}

export function shoulder(side: Side, x: number, y: number, mat: Material, cap: Material): Piece[] {
  const key = side < 0 ? "l" : "r";
  const lip = (z: number, r: number, steps = 10) => band(side, z, r, 14.6, -9.6, 1.24, steps);
  const trigger = (z: number, r: number, end: number, sweep: number) => band(side, z, r, 14.4, end, sweep, 10);
  const bumper = solid(cap, skin([lip(1.2, 19.25), lip(1.75, 19.7), lip(5, 19.7), lip(5.55, 19.25)], 55), place(x, y, 0), {
    weight: 0.55, plain: true, line: skin([lip(1.2, 19.7, 6), lip(5.55, 19.7, 6)]),
  });
  const rear = solid(cap, skin([
    trigger(-12.45, 15.6, -5.6, 1.04),
    trigger(-12, 17.3, -6.6, 1.1),
    trigger(-10.4, 18.8, -7.7, 1.18),
    trigger(-7.8, 19.6, -9, 1.23),
    trigger(-2.1, 19.7, -9.6, 1.24),
    trigger(-1.5, 19.25, -9.3, 1.22),
  ], 60), place(x, y, 0), { weight: 0.6, only: "mesh" });
  // The drawing shortens the key along its own +Z. Put its origin inside
  // the seat so the visible arc moves down with the solid in the mesh.
  return [
    housing(side, mat, x, y),
    { ...facingOut(bumper, facing.top(x, y - 14, 3)), press: { names: [key], travel: 0.55 } },
    { ...facingOut(rear, facing.top(x, y - 14, -7)), press: { names: [`z${key}`], travel: 0.65 } },
  ];
}
