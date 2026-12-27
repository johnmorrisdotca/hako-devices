// First Classic Controller, RVL-005. Control spacing and travel estimated from the face,
// rear clips and shoulder springs. The later pad with handles has a different shell.
import type { Vec3 } from "../kit.ts";
import type { Lay } from "../placing.ts";
import {
  circle,
  facing,
  type Gadget,
  inset,
  type Piece,
  place,
  type Point,
  pushed,
  roundRect,
  sheet,
  skin,
  solid,
  turned,
} from "../solid.ts";
import { arms, button, dpad, facingOut, letter, roundCross } from "./controllers.ts";
import { outlineOf, posts } from "./controller-shell.ts";
import { crossScrew } from "./pocket-parts.ts";
import { extension } from "./wii-extension.ts";
import { detail, ivory, thumb, white } from "./wii-pad-parts.ts";

const key = "wii-classic-controller";
const sides = [-1, 1] as const;
const face = 17.4;
const near = (x: number, z: number, y = 0) => facing.top(x, face + y, z);
const half = outlineOf(
  posts(
    [
      [0, -31.8, 0],
      [24, -33, -3],
      [35, -33.3, 0],
      [50, -29.5, 31],
      [62, -18.4, 60],
      [67.85, 0, 90],
      [62.2, 19.8, 128],
      [50, 29.8, 154],
      [34, 33.6, 180],
      [18, 32.5, 185],
      [0, 31.4, 180],
    ],
    7,
    16,
  ),
);
const plan: Point[] = [
  ...half,
  ...half
    .slice(1, -1)
    .reverse()
    .map(([x, z]): Point => [-x, z]),
];
const ring = (y: number, d: number): Vec3[] => inset(plan, d).map(([x, z]) => [x, y, z]);

function shell(): Piece[] {
  const base = skin([ring(0, 6), ring(1.7, 2.5), ring(5.3, 0.4), ring(10.6, 0)]);
  const lid = skin([ring(10.75, 0), ring(15.4, 0.2), ring(face, 2.4)], 45);
  const edge = skin([ring(10.5, 0.25), ring(10.85, 0.25)], 32, [false, false]);
  return [
    solid(white, base, place(), { weight: 0.85, plain: true, line: skin([ring(0, 3), ring(10.6, 0)]) }),
    solid("pad-grey", edge, place(), detail),
    solid(ivory, lid, place(), { weight: 1.25, plain: true, line: skin([ring(10.8, 0), ring(face, 1.4)]) }),
  ];
}

function keys(): Piece[] {
  const d = near(-41.6, -8.9);
  const press = arms(1.05);
  const actions = [
    ["x", 41.5, -18.4],
    ["y", 28.4, -8.9],
    ["a", 54.6, -8.9],
    ["b", 41.5, 0.6],
  ] as const;
  return [
    ...thumb("l", near(-18.2, 12.1), 7.2, 8.4, true, true),
    ...thumb("r", near(18.2, 12.1), 7.2, 8.4, true, true),
    ...dpad(ivory, 22.8, 7.2, 2.5, d, { edge: 0.65, gap: 0.8, dimple: 1.1, dip: 0.15, travel: press.travel }),
    sheet(ivory, roundCross(22.8, 7.2, 0.26, 1), d.clone().multiply(place(0, 0, 0, 180)), { ...detail, press, lift: 0 }),
    ...[0, 90, 180, 270].map((a) =>
      sheet(
        "pad-grey",
        roundRect(0.72, 4.3, 0.22, 1),
        d
          .clone()
          .multiply(place(0, 0, 2.95, 0, 0, a))
          .multiply(place(0, 7, 0)),
        { ...detail, press },
      ),
    ),
    ...actions.flatMap(([name, x, z]) => {
      const action = { names: [name], travel: 0.9 };
      const grey = name === "a" || name === "b";
      return [
        ...button(name, action.travel, grey ? "frosted" : ivory, 5.05, 2.3, near(x, z), { edge: 0.85, seg: 13, gap: 0.45, dome: 0.28 }).map(
          (p) => (p.is === "solid" ? { ...p, plain: true } : p),
        ),
        letter(grey ? "plastic-char" : "pad-dove", name.toUpperCase(), 3.65, 0.45, near(x, z, 2.62), { ...detail, press: action }),
      ];
    }),
    ...[-1, 0, 1].flatMap((i) => {
      const name = i < 0 ? "minus" : i > 0 ? "plus" : "home";
      const mark = i < 0 ? roundRect(3.1, 0.68, 0.22, 1) : roundCross(3.1, 0.68, 0.12, 1);
      return [
        ...button(name, 0.55, ivory, 2.72, 1.1, near(i * 10, -8.8), { seg: 11, edge: 0.45 }).map((p) =>
          p.is === "solid" ? { ...p, plain: true } : p,
        ),
        sheet(i ? "pad-dove" : "pad-azure", i ? mark : circle(1.15, 12), near(i * 10, -8.8, 1.13), {
          ...detail,
          press: { names: [name], travel: 0.55 },
        }),
      ];
    }),
  ];
}

function shoulders(side: 1 | -1): Piece[] {
  // The two shoulder caps follow the shell before the edge turns towards the player.
  const name = side < 0 ? "l" : "r";
  const profile: Point[] = [
    [-3, -3.2],
    [0, -3.2],
    [1.8, -2.6],
    [3.25, -1.9],
    [3.25, 2.2],
    [2.1, 3.1],
    [0, 3.6],
    [-3, 3.6],
  ];
  const sections = [0, 0.06, 0.2, 0.4, 0.6, 0.8, 0.95, 1].map((s): Vec3[] => {
    const x = 29.4 + 24.7 * s;
    const z = -33.85 + ((x - 32) / 21) ** 2 * 5.3;
    const taper = Math.min(1, 0.65 + Math.min(s, 1 - s) * 7);
    return profile.map(([depth, y]) => [side * x, 11.1 + taper * y, z - depth * taper]);
  });
  const edge = facing.back(42 * side, 11.1, -32);
  const trigger = solid(white, skin(sections, 48), place(), {
    weight: 0.7,
    plain: true,
    line: skin([sections[0], sections[3], sections[5], sections[7]]),
  });
  const cap = facing.back(15.7 * side, 10.8, -33.1);
  return [
    { ...facingOut(trigger, edge), press: { names: [name], travel: 1.6 } },
    ...button(`z${name}`, 0.8, ivory, 4.1, 2.55, cap, { seg: 12, edge: 0.8 }).map((p) => ({ ...p, only: "mesh" as const })),
  ];
}

function back(): Piece[] {
  const clip = (z: number, w: number): Piece[] => [
    sheet("pad-ash", roundRect(w, 3.1, 0.4, 2), facing.bottom(0, 0, z), detail),
    sheet("hole", roundRect(w - 1, 1.9, 0.35, 2), facing.bottom(0, -0.1, z), detail),
  ];
  return [
    ...clip(-18, 18.2),
    ...clip(10.9, 15.5),
    ...sides.flatMap((s) => [...crossScrew(facing.bottom(s * 17.4, 0, -18), 1.68), ...crossScrew(facing.bottom(s * 60.8, 0, 0), 1.7)]),
    ...crossScrew(facing.bottom(0, 0, 21), 1.65),
    pushed(
      ivory,
      roundRect(3.65, 7.2, 0.95, 1),
      2.6,
      0.3,
      facing.back(0, 10.3, -31.7),
      { weight: 0.48, press: { names: ["release"], travel: 1.1 } },
      1,
    ),
    turned(
      white,
      [
        [4, -2],
        [4, 0.4],
        [3, 1],
        [2.6, 2.8],
      ],
      place(0, 7.4, 31, 90),
      { weight: 0.55, plain: true },
      16,
      10,
    ),
  ];
}

export function classicController(lay?: Lay): Gadget {
  return { pieces: [...shell(), ...keys(), ...sides.flatMap(shoulders), ...back(), ...extension(key, [0, 7.4, 33.8], lay)] };
}
