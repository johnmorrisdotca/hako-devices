// RVL-004. The longitudinal sections round from the thumb rest into the heel.
// The curve, thickness of the lead and the travel of the two buttons are estimates.
import type { Vec3 } from "../kit.ts";
import type { Lay } from "../placing.ts";
import { atDepth, circle, facing, type Gadget, type Piece, place, roundRect, sheet, skin, solid, turned } from "../solid.ts";
import { button, letter } from "./controllers.ts";
import { curveAt } from "./controllers-gamecube.ts";
import { crossScrew } from "./pocket-parts.ts";
import { extension } from "./wii-extension.ts";
import { detail, ivory, thumb, white } from "./wii-pad-parts.ts";

const key = "wii-nunchuk";
// depth, half width, lower edge, seam, crown
const stations = [
  [-52, 12.5, 5.5, 19, 23.6],
  [-50, 15, 4, 20, 24.5],
  [-46, 17, 3.2, 21, 25.4],
  [-40, 18.5, 5, 22, 26.3],
  [-32, 19.1, 8.5, 23, 27.1],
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

function moulding(upper: boolean): Piece {
  const rings = stations.flatMap(([z], i) => (i === stations.length - 1 ? [z] : [z, (z + stations[i + 1][0]) / 2]));
  const mesh = skin(
    rings.map((z) => section(z, upper, 18)),
    54,
  );
  const line = skin(
    stations.map(([z]) => section(z, upper, 8)),
    50,
  );
  return solid(upper ? ivory : white, mesh, place(), { weight: upper ? 0.85 : 1.25, crease: 180, line, plain: true });
}

function buttons(): Piece[] {
  const c = place(0, 18.1, -51.35, -17, 180, 0);
  const z = place(0, 8.5, -48.5, -32, 180, 0);
  const press = { names: ["z"], travel: 1.15 };
  const face = roundRect(19.5, 11.4, 2.3, 3);
  return [
    ...thumb("stick", facing.top(0, 27.35, -29), 7.1, 10.1, true),
    ...button("c", 0.85, ivory, 5.3, 3.05, c, { edge: 1.15, seg: 20, dome: 0.3 }),
    sheet(ivory, circle(5.3, 20), c.clone().multiply(place(0, 0, 0, 180)), { ...detail, press: { names: ["c"], travel: 0.85 }, lift: 0 }),
    letter("pad-grey", "C", 3.4, 0.5, c.clone().multiply(place(0, 0, 3.42)), { ...detail, press: { names: ["c"], travel: 0.85 } }),
    sheet("pad-grey", roundRect(20.2, 13, 2.1, 3), z, detail),
    solid(
      ivory,
      skin([atDepth(face, -4), atDepth(face, 0), atDepth(roundRect(19.3, 11.1, 2, 3), 4.9), atDepth(roundRect(17.8, 10.5, 2, 3), 6.1)], 49),
      z,
      { press, plain: true, weight: 0.75 },
    ),
    letter("pad-grey", "Z", 4.1, 0.5, z.clone().multiply(place(0, 0, 6.1)), { ...detail, press }),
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
