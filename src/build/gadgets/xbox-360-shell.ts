// 2005 wireless pad, face up. The hand grips fall below the plane of the keys.
// Measurements in mm from the face, side and underside views. Heights are estimates.
import type { Vec3 } from "../kit.ts";
import { swell } from "../shell.ts";
import { circle, facing, type Piece, place, type Point, sheet, skin, solid } from "../solid.ts";
import { chain, cut, mended, outlineOf, type Post, posts, type Ring, type Shell, worked } from "./controller-shell.ts";
import { facingOut } from "./controllers.ts";
import { curveAt, ease, part } from "./controllers-gamecube.ts";

// Hand trace of Evan-Amos's front.jpg. Level the shoulders, centre each
// row on the grip bisector and scale the near and far widths to 154 mm.
// The shoulder buttons account for the extra 2.5 mm behind the shell.
const half = [
  [0, -42, 0], [15, -42.5, -5], [23, -44.5, -24], [32, -48.7, -15], [39, -50, 0],
  [50, -48.1, 19], [59, -43.8, 36], [64, -37.3, 62], [70, -21, 73],
  [75, 0, 81], [77, 24, 90], [75.6, 39, 104], [71, 49, 133], [64.4, 52.6, 180],
  [57, 50.4, 207], [47, 42.2, 227], [36, 29.4, 224], [26, 21.6, 201], [15, 18.8, 185], [0, 18.5, 180],
] as const;
const right = posts(half, 4.25, 13);
const rimPosts: Post[] = [...right, ...right.slice(1, -1).reverse().map(({ at, way }): Post =>
  ({ at: [-at[0], at[1]], way: [-way[0], way[1]] }))];
const plan = outlineOf(rimPosts);
const edge = (x: number) => {
  const i = plan.findIndex(([a]) => a >= Math.abs(x));
  const [a, b] = [plan[i - 1], plan[i]];
  return a[1] + (b[1] - a[1]) * (Math.abs(x) - a[0]) / (b[0] - a[0]);
};

const shoulder: Point[] = [[-50, 40], [-38, 42], [-30, 43], [-8, 43], [3, 42.8], [15, 41.6], [25, 38], [39, 32], [53, 24]];
const underside: Point[] = [[-50, 12], [-41, 4], [-34, 2], [-26, 5], [-16, 10], [-7, 11], [3, 10], [17, 4], [31, 0.7], [37, 0], [44, 0.6], [53, 5]];
const join: Point[] = [[-50, 30], [-31, 30], [-19, 29], [-6, 26], [17, 18], [34, 12], [48, 10], [53, 11]];
const grip = (x: number, z: number) => ease(part((Math.abs(x) - 19 - 0.48 * Math.max(0, z - 6)) / 23));
const rim = (x: number, z: number) => {
  const side = curveAt(join, z);
  return side + (30 - side) * (1 - grip(x, z));
};
export const face = (x: number, z: number) => curveAt(shoulder, z) - 5 * ease(part((Math.abs(x) - 63) / 15)) - 6 * grip(x, z) * part((z - 5) / 45);
const belly = (x: number, z: number) => 19 + (curveAt(underside, z) - 19) * grip(x, z);
const over: Shell = (x, z, d = 0) => rim(x, z) + (face(x, z) - rim(x, z)) * swell(d, 5 + 9 * grip(x, z) * part((z + 24) / 28));
const under: Shell = (x, z, d = 0) => rim(x, z) - (rim(x, z) - belly(x, z)) * swell(d, 3 + 9 * grip(x, z));
const roof: Shell = (x, z, d = 0) => 27 + (rim(x, z) - 27) * (1 - part(d / 0.6));

const rings: readonly Ring[] = [[0, 0, 1], [0.6, 0.06, 1], [2.2, 0.19, 1], [5.5, 0.39, 1], [10, 0.55, 1]];
const [inside, outside, end] = [39, 55, -30];
const sides = [-1, 1] as const;

// The wells open at the shoulder edge, with an upright wall on each side.
// The drawing uses a finer underside to keep the silhouette of the grips smooth.
function mould() {
  const { flat, lift, wall, depth, done } = worked(rimPosts);
  lift(flat(rings, 5), over, 1);
  const top = done();
  const fine: Ring[] = Array.from({ length: 16 }, (_, i) => [12 * (1 - Math.cos(i * Math.PI / 32)), i / 30, 1]);
  lift(flat([...fine, [10, 0.55, 1]], 5), under, -1);
  const lower = done();
  const marks: Point[] = [];
  const [far, near] = cut(flat(rings, 5, [20, 43, 2.5, 6, 0.45, 6]), 1, end, marks);
  const [left, middle] = cut(far, 0, -outside, marks);
  const [leftWell, centre] = cut(middle, 0, -inside, marks);
  const [body, rest] = cut(centre, 0, inside, marks);
  const [rightWell, rightSide] = cut(rest, 0, outside, marks);
  const loose = marks.filter(([x, z]) => Math.abs(depth(x, z)) < 0.00001 || z === end);
  const ground = mended([...left, ...body, ...rightSide, ...near], loose);
  lift(ground, under, -1);
  const back = done();
  for (const [side, well] of [[-1, leftWell], [1, rightWell]] as const) {
    const hollow = mended(well, loose);
    lift(hollow, roof, -1);
    for (const [x, normal] of [[inside, side], [outside, -side]]) {
      wall(chain(ground, 0, side * x, -55, end), under, chain(hollow, 0, side * x, -55, end), roof, [normal, 0]);
    }
    const [a, b] = side < 0 ? [-outside, -inside] : [inside, outside];
    wall(chain(ground, 1, end, a, b), under, chain(hollow, 1, end, a, b), roof, [0, -1]);
  }
  return { top, lower, back, wells: done() };
}

// The grey insert turns under the arch between the grip tips.
function trim(): Piece {
  const arc = right.slice(right.findIndex(({ at }) => at[1] > 52 && at[0] < 66));
  const span = [...arc, ...arc.slice(0, -1).reverse().map(({ at, way }): Post =>
    ({ at: [-at[0], at[1]], way: [-way[0], way[1]] }))];
  const sections = span.map(({ at: [x, z], way: [u, v] }) => {
    const width = 5.5 + 7.5 * ease(part((66 - Math.abs(x)) / 23));
    return [-3.4, -2.3, -1, 0, 0.3, 1.1, 2.6, 4.5, 6.6, 8].map((d): Vec3 => {
      const r = d < 0 ? -d * part((66 - Math.abs(x)) / 18) : d * width / 8;
      const [a, b] = [x + r * u, z + r * v];
      const height = d < 0 ? over(a, b, r) + 0.35 : Math.max(0, under(a, b, r) - 0.4 * part(d));
      return [a - 0.22 * u, height, Math.min(52.6, b - 0.22 * v)];
    });
  });
  return solid("pad-ash", skin(sections, 65, [false, false]), place(), { weight: 0.5, crease: 180, plain: true });
}

const shell = mould();
const screws: Point[] = [[21, -35], [58, -5], [63, 36]];
const screwWells = () => sides.flatMap(side => screws.map(([x, z]) => {
  const a = side * x;
  return sheet("hole", circle(2.45, 12), facing.bottom(a, belly(a, z) + 0.3, z), { only: "mesh", weight: 0, lift: 0.28 });
}));
export function padShell(): Piece[] {
  const draw = { only: "drawing", weight: 1.25, crease: 180 } as const;
  const mesh = { only: "mesh", weight: 0 } as const;
  return [
    solid("unit-white", shell.back, place(), mesh),
    solid("pad-ash", shell.wells, place(), mesh),
    solid("unit-white", shell.lower, place(), draw),
    solid("unit-white", shell.top, place(), { weight: 1.25, crease: 180 }),
    trim(),
    ...screwWells(),
  ];
}

// Lengthwise sections follow the shoulder. The long trigger has a narrow
// waist and a rounded foot, with its travel increasing away from the pivot.
const bumper: Point[] = [[2, 29.5], [0, 29.5], [-1.7, 30.2], [-2.5, 32.1], [-2.5, 37], [-2, 39], [0, 39.7], [2, 39]];
const trigger: Point[] = [[5, 28], [1, 28], [-1, 25], [-2, 18], [-4, 11], [-5, 6], [-4, 3], [-2, 2], [3, 2], [6, 3], [9, 6], [9, 19]];
const stations: Point[] = [[-1, 1], [-0.85, 0.28], [-0.55, 0.06], [0, 0], [0.55, 0.06], [0.85, 0.28], [1, 1]];

export function shoulders(): Piece[] {
  return sides.flatMap(side => {
    const cap = stations.map(([f, round]) => {
      const x = 49.5 + 14.2 * f;
      return bumper.map(([z, y]): Vec3 => [side * x, y + (34.5 - y) * round * 0.3, edge(x) + z + 1.4 * round]);
    });
    const lever = stations.map(([f, round]) => trigger.map(([z, y]): Vec3 =>
      [side * (47 + 6.4 * f), y + (14 - y) * 0.12 * round, -47.4 + z + 1.8 * round]));
    return [
      facingOut(solid("unit-white", skin(cap, 55), place(), { crease: 180, plain: true, press: { names: [side < 0 ? "lb" : "rb"], travel: 1.1 } }),
        facing.back(side * 49.5, 34, -48)),
      facingOut(solid("unit-white", skin(lever, 55), place(), { crease: 180, plain: true, press: {
        names: [side < 0 ? "lt" : "rt"], travel: 7, tips: { at: [0, 0], towards: [0, -1], reach: 24 },
      } }), facing.back(side * 47, 26, -47.5)),
    ];
  });
}
