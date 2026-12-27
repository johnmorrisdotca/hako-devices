// RVL-004. The longitudinal sections round from the thumb rest into the heel.
// The curve, thickness of the lead and the travel of the two buttons are estimates.
import { Vector3 } from "three";
import type { Vec3 } from "../kit.ts";
import type { Lay } from "../placing.ts";
import { atDepth, circle, facing, type Gadget, type Piece, place, type Point, roundRect, sheet, skin, solid, turned } from "../solid.ts";
import { button, letter } from "./controllers.ts";
import { curveAt } from "./controllers-gamecube.ts";
import { layer } from "./flat-shell.ts";
import { crossScrew } from "./pocket-parts.ts";
import { extension } from "./wii-extension.ts";
import { detail, ivory, thumb, white } from "./wii-pad-parts.ts";

const key = "wii-nunchuk";
// depth, half width, lower edge, seam, crown
const stations = [
  [-40, 18.5, 3.7, 22.8, 26.3],
  [-32, 19.1, 8.5, 23.4, 27.1],
  [-25, 19.1, 13, 23.6, 27.5],
  [-17, 18.8, 13.7, 24, 27.7],
  [-9, 18.2, 12.8, 24, 27.7],
  [0, 17.3, 9.8, 23.8, 27.2],
  [10, 16.2, 5.6, 22.5, 26.2],
  [20, 15.2, 1.5, 21.1, 24.7],
  [28, 13.1, 0, 19.6, 23],
  [37, 11.9, 0.6, 17.7, 21],
  [44, 10.1, 2.5, 16.2, 19.1],
  [50, 7.7, 5.4, 14.7, 17.4],
  [53, 5.3, 8, 13.9, 15.6],
  [54.8, 3.6, 10, 13.1, 14.1],
];
const profile = (z: number, i: number) =>
  z >= 54.8
    ? stations[stations.length - 1][i]
    : curveAt(
        stations.map((s) => [s[0], s[i]]),
        z,
      );

function section(z: number, upper: boolean, sides: number): Vec3[] {
  const [wide, low, join, high] = [1, 2, 3, 4].map((i) => profile(z, i));
  const half = upper ? high - join : join - low;
  return Array.from({ length: sides + 1 }, (_, i) => {
    const t = (Math.PI * i) / sides;
    const reach = upper ? Math.sin(t) : Math.sin(t) ** 0.85;
    return [wide * Math.cos(t), join + half * (upper ? reach : -reach), z];
  });
}

// The lower shell carries both keys on a single sloped face. The seam
// follows the arch above the C opening and rolls into the two side seams.
const nose = place(0, 22.4, -54.9, -27, 180);
const arch = (sides: number): Point[] => Array.from({ length: sides + 1 }, (_, i) => {
  const t = Math.PI * i / sides;
  return [15.2 * Math.cos(t), -2.2 + 2.2 * Math.sin(t)];
});
const jaw = (sides: number): Point[] => Array.from({ length: sides + 1 }, (_, i) => {
  const t = Math.PI * i / sides;
  return [15.2 * Math.cos(t) * (1 + 0.12 * Math.sin(t)), -2.2 - 22.2 * Math.sin(t) ** 0.26];
});
const onNose = (x: number, y: number, depth = 0): Vec3 => new Vector3(x, y, depth).applyMatrix4(nose).toArray();

function moulding(upper: boolean): Piece {
  const rings = stations.flatMap(([z], i) => (i === stations.length - 1 ? [z] : [z, (z + stations[i + 1][0]) / 2]));
  const shell = (depths: number[], sides: number) => {
    const front = (upper ? arch(sides) : jaw(sides)).reverse();
    const lip = front.map(([x, y]) => onNose(x, y, -1.7));
    const roll = lip.map(([x, y, z], i): Vec3 => {
      const t = Math.sin(Math.PI * i / sides);
      return [x * 1.12, y + (upper ? 1.75 : 0.7) * t, z + (upper ? 2.8 : 0.65)];
    });
    const shoulder = roll.map(([x, y, z], i): Vec3 => {
      const t = Math.sin(Math.PI * i / sides);
      return [x * 1.056, y + (upper ? 1.35 : 1.4) * t, z + (upper ? 3.3 : 0.65)];
    });
    return skin([lip, roll, shoulder, ...depths.map((z) => section(z, upper, sides))], 54);
  };
  const mesh = shell(rings, 16);
  const line = shell(stations.map(([z]) => z), 8);
  return solid(upper ? ivory : white, mesh, place(), { weight: upper ? 0.85 : 1.25, crease: 180, line, plain: true });
}

function buttons(): Piece[] {
  const c = nose.clone().multiply(place(0, -6.25, 0));
  const z = nose.clone().multiply(place(0, -17.85, 0));
  const press = { names: ["z"], travel: 1.15 };
  const face = roundRect(19.4, 10.1, 2.3, 3);
  const opening = [...arch(16), ...jaw(16).reverse().slice(1, -1)];
  const holes = [circle(5.35, 20, 0, -6.25), roundRect(20.2, 10.8, 2.2, 3).map(([x, y]): Point => [x, y - 17.85])];
  return [
    solid(white, layer(opening, -1.7, 0, holes), nose, { plain: true, weight: 0.7, line: layer(opening, -1.7, 0) }),
    ...holes.map((shape) => sheet("pad-grey", shape, nose.clone().multiply(place(0, 0, -1.55)), detail)),
    ...thumb("stick", facing.top(0, 27.35, -29), 7.1, 10.1),
    ...button("c", 0.85, ivory, 4.9, 3.25, c, { edge: 1.15, seg: 20, dome: 0.3 }).slice(1),
    sheet(ivory, circle(4.9, 20), c.clone().multiply(place(0, 0, 0, 180)), { ...detail, press: { names: ["c"], travel: 0.85 }, lift: 0 }),
    letter("pad-grey", "C", 3.4, 0.5, c.clone().multiply(place(0, 0, 3.62)), { ...detail, press: { names: ["c"], travel: 0.85 } }),
    solid(
      ivory,
      skin([atDepth(face, -1.5), atDepth(face, 0), atDepth(roundRect(19.1, 9.9, 2, 3), 3.2), atDepth(roundRect(18.1, 9.3, 2, 3), 4.3)], 49),
      z,
      { press, plain: true, weight: 0.75 },
    ),
    letter("pad-grey", "Z", 4.1, 0.5, z.clone().multiply(place(0, 0, 4.3)), { ...detail, press }),
  ];
}

function tail(): Piece[] {
  const axis = place(0, 12.3, 53, 90);
  return [
    turned(
      white,
      [
        [4.8, -2],
        [4.8, 1],
        [3.65, 4],
        [2.9, 6.2],
        [2.65, 7.2],
      ],
      axis,
      { weight: 0.7 },
      18,
      12,
    ),
    ...[0.8, 2.5, 4.2, 5.7].map((y, i) =>
      turned(
        ivory,
        [
          [3.9 - i * 0.3, y],
          [4.35 - i * 0.3, y + 0.4],
          [4.35 - i * 0.3, y + 1.25],
          [3.9 - i * 0.3, y + 1.6],
        ],
        axis,
        detail,
        16,
      ),
    ),
  ];
}

export function nunchuk(lay?: Lay): Gadget {
  return {
    pieces: [
      moulding(true),
      moulding(false),
      ...buttons(),
      ...tail(),
      ...crossScrew(facing.bottom(0, profile(-14, 2), -14), 1.45),
      ...crossScrew(facing.bottom(0, profile(34, 2), 34), 1.45),
      ...extension(key, [0, 12.3, 60.2], lay),
    ],
  };
}
