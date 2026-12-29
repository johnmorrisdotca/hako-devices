// 2015 retail pad. Outline and layout traced by hand from Les Orchard's
// Steam Controller (top), CC BY 2.0. The near grips are scaled back to
// the plane of the two pads. Curved sections and key travel are estimates.
import type { DeviceState } from "../../moving.ts";
import type { Doored } from "../doors.ts";
import type { Vec3 } from "../kit.ts";
import type { Lay } from "../placing.ts";
import { circle, facing, inset, type Piece, place, type Point, pushed, roundRect, sheet, skin, solid, surface, turned } from "../solid.ts";
import { button, facingOut, roundCross } from "./controllers.ts";
import { microSocket } from "./dualshock-controls.ts";
import { blend, fade } from "./dualshock-shell.ts";
import { cut, type Post, posts, type Shell, worked } from "./controller-shell.ts";
import { swell } from "../shell.ts";
import { batteries } from "./steam-batteries.ts";
import { actions, fine, menu, sides, thumb } from "./steam-controls.ts";

const top = blend(
  [[-55, 46], [-45, 49], [-31, 51], [-5, 51], [17, 50], [27, 47]],
  [[-55, 45], [-35, 49], [-20, 50], [-7, 48], [10, 46], [24, 48], [40, 52], [55, 50], [65, 43]],
  29, 32,
);
const rim = blend(
  [[-55, 38], [-45, 39], [-25, 39], [0, 36], [20, 31], [27, 29]],
  [[-55, 38], [-40, 35], [-18, 30], [0, 28], [26, 25], [44, 23], [65, 22]],
  25, 39,
);
const heel = blend(
  [[-55, 18], [-43, 16], [-27, 15], [10, 16], [23, 17], [30, 19]],
  [[-55, 14], [-42, 4], [-32, 1], [-25, 2], [-12, 5], [0, 3], [20, 0], [35, 0], [50, 3], [65, 9]],
  30, 32,
);

function body() {
  const plan = posts([
    [0, -55, 0], [23, -54.8, 2], [43, -53.3, 8], [55, -48, 33], [62, -39, 60],
    [70, -21, 71], [77, 3, 77], [80, 24, 90], [78, 41, 111], [70, 55, 139],
    [58, 62.4, 177], [48, 60, 213], [39, 48, 240], [31, 29, 246], [23, 24, 180], [0, 24, 180],
  ], 6, 14);
  const edge = [...plan, ...plan.slice(1, -1).reverse().map(({ at: [x, z], way: [dx, dz] }): Post =>
    ({ at: [-x, z], way: [-dx, dz] }))];
  const hull = worked(edge);
  const faces = hull.flat([[0, 0, 1], [1, 0.12, 1], [4.5, 0.4, 1], [13, 0.8, 1]], 7.2);
  const upper: Shell = (x, z, d = hull.depth(x, z)) => {
    const lip = rim(x, z);
    const roll = 6 + 9 * fade((Math.abs(x) - 32) / 34) * fade((z + 38) / 33);
    return lip + (top(x, z) - lip) * swell(d, roll);
  };
  const under: Shell = (x, z, d = hull.depth(x, z)) => {
    const lip = rim(x, z);
    const well = fade((68 - Math.abs(x)) / 19) * fade((z + 44) / 13) * fade((27 - z) / 11);
    const base = Math.min(lip - 1, heel(x, z) + (27 - heel(x, z)) * well);
    return lip + (base - lip) * swell(d, 10 + 6 * fade((Math.abs(x) - 39) / 14));
  };
  const [face, ends] = cut(faces, 1, 35);
  hull.lift(face, upper, 1);
  const crown = hull.done();
  hull.lift(ends, upper, 1);
  const grips = hull.done();
  hull.lift(faces, under, -1);
  const bottom = hull.done();
  // Use the same rim for both weights, with fewer interior points.
  const sketch = hull.flat([[0, 0, 1], [4, 0.28, 1], [12, 0.72, 1]], 11);
  hull.lift(sketch, upper, 1);
  const line = hull.done();
  const seam = (h: number) => [...edge, edge[0]].map(({ at: [x, z], way: [dx, dz] }): Vec3 =>
    [x - dx * 0.12, rim(x, z) + h, z - dz * 0.12]);
  return { under, pieces: [
    solid("plastic-gloss", crown, place(), { ...fine, crease: 180 }),
    solid("nas-graphite", grips, place(), { ...fine, crease: 180 }),
    solid("nas-graphite", bottom, place(), { ...fine, crease: 180 }),
    solid("hole", surface([seam(0.25), seam(-0.25)]), place(), fine),
    solid("plastic-black", line, place(), { only: "drawing", plain: true, weight: 1.3, crease: 180 }),
  ] };
}

function touchpad(side: number): Piece[] {
  const at = facing.top(43.3 * side, 51.5, -22.5);
  const press = { names: [side < 0 ? "left-pad" : "right-pad"], travel: 0.55 };
  const shape: Point[] = [[20, -5], [20.3, 1.7], [20.15, 2.35], [19.65, 2.64], [17.3, 2.51], [12.4, 2.06], [0, 1.65]];
  const disc = turned("matte-black", shape, place(43.3 * side, 51.5, -22.5), { plain: true, weight: 0.85 }, 32, 22);
  // The marks of the left pad sit in the dish of the moving surface.
  const cross = roundCross(33.6, 6.4, 2.8, 2);
  const mark = sheet("plastic-char", cross, at.clone().multiply(place(0, 0, 2.48)), { weight: 0.32, press });
  return [
    turned("plastic-black", [[21.7, -6.8], [21.3, -1.4], [20.4, -0.45]], place(43.3 * side, 51.5, -22.5), fine, 24),
    sheet("hole", circle(20.8, 28), at, { weight: 0.4 }),
    facingOut({ ...disc, press }, at),
    ...(side < 0 ? [mark] : []),
  ];
}

function controls(): Piece[] {
  const area = [
    [-40, 21], [-33, 26], [-23, 27], [23, 27], [33, 26], [40, 21],
    [42, -8], [34, -18], [22, -25], [18, -26], [-18, -26], [-22, -25], [-34, -18], [-42, -8],
  ] as Point[];
  const frame = facing.top(0, 49, -9);
  const centre = facing.top(0, 52.3, -24.6);
  return [
    pushed("plastic-char", area, 3.3, 0.9, frame, { weight: 0.65, plain: true }, 2),
    ...sides.flatMap(s => {
      const at = facing.top(12.8 * s, 52.3, -24);
      const name = s < 0 ? "back" : "start";
      return [
        ...touchpad(s),
        ...menu(at, name, 9.4, 5.1),
        sheet("console-silver", [[-1.5 * s, -1.3], [-1.5 * s, 1.3], [1.8 * s, 0]], at.multiply(place(0, 0, 1.2)), { ...fine, press: { names: [name], travel: 0.6 } }),
      ];
    }),
    ...button("home", 0.85, "plastic-gloss", 6, 2.5, centre, { seg: 18, dome: 0.6, edge: 0.95 }),
    ...thumb(facing.top(-19.5, 52.3, 1.7), "l", "plastic-black", 8.8, 11.9),
    ...actions(facing.top(18.6, 52.3, 1.8), 8.5, 4.1, ["console-yellow", "plastic-blue", "wire-red", "console-green"]),
  ];
}

function shoulders(state?: DeviceState): Piece[] {
  return sides.flatMap(s => {
    const name = s < 0 ? "l" : "r";
    const edge = facing.back(43 * s, 32.5, -51).multiply(place(0, 0, 0, 0, -11 * s, 13 * s));
    const shoulder = roundRect(32, 9.3, 3.8, 3);
    const bumper = pushed("plastic-black", shoulder, 5, 1.5, edge.clone().multiply(place(0, 0, -1.3)), {
      press: { names: [`${name}1`], travel: 1.1 }, weight: 0.65, plain: true,
    }, 2);
    // A 10 degree pull ends at the tactile switch. Each trigger has
    // a separate first-stage press and a full pull at the same pivot.
    const profile: Point[] = [[0, 0], [0.9, 4], [3.1, 7], [7.5, 9.3], [11.3, 9.4], [14.2, 8], [15.4, 5], [14, 1], [8, -1], [2, -1]];
    const rows = [-1, -0.89, -0.54, 0, 0.54, 0.89, 1].map(t => {
      const q = 1 - Math.sqrt(1 - t * t);
      return profile.map(([y, z]): Vec3 => [s * (48 + 13 * t), 24 - y * (1 - 0.3 * q), -47 - z + 2.3 * q + 2 * t]);
    });
    const pivot = place(s * 48, 24, -47, 0, 180, 90);
    const trigger = facingOut(solid("plastic-char", skin(rows, 56), place(), { plain: true, weight: 0.65 }), pivot);
    const full = !state?.pressed?.includes(`${name}2-soft`) || state.pressed.includes(`${name}2`);
    const press = { names: [full ? `${name}2` : `${name}2-soft`], travel: full ? 3 : 1.6, rock: full ? -10 : -5.5 };
    const mouth = facing.back(s * 48, 20, -49);
    return [
      pushed("hole", inset(shoulder, -0.6), 3, 0.65, edge.clone().multiply(place(0, 0, -2)), fine, 1),
      bumper,
      pushed("hole", roundRect(27, 15, 5, 3), 3.2, 0.8, mouth, fine, 1),
      { ...trigger, press },
    ];
  });
}

export function steamController(_lay?: Lay, state?: DeviceState): Doored {
  const hull = body();
  const compartment = batteries(state);
  const port = facing.back(0, 29.5, -55.5);
  return {
    pieces: [
      ...hull.pieces, ...controls(), ...shoulders(state), ...compartment.pieces,
      pushed("hole", roundRect(11.5, 6.5, 1, 3), 1.7, 0.35, port.clone().multiply(place(0, 0, -1.8)), { weight: 0.45 }, 1),
      ...microSocket(port),
      ...sides.flatMap(s => [-14, 23].map(z => {
        const at = facing.bottom(s * 68, hull.under(68, z) + 1, z);
        return pushed("hole", circle(1.9, 12), 2.4, 0, at.multiply(place(0, 0, 0, 0, -30 * s)), fine);
      })),
    ],
    doors: compartment.doors,
  };
}
