// First Classic Controller, RVL-005. Control spacing and travel estimated from the face,
// rear clips and shoulder springs. The later pad with handles has a different shell.
import type { Vec3 } from "../kit.ts";
import type { Lay } from "../placing.ts";
import {
  bar,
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
import { arms, button, buttonCrown, dpad, facingOut, roundCross } from "./controllers.ts";
import { outlineOf, posts } from "./controller-shell.ts";
import { layer, plate } from "./flat-shell.ts";
import { crossScrew } from "./pocket-parts.ts";
import { printed } from "./printed.ts";
import { extension } from "./wii-extension.ts";
import { detail, ivory, thumb, white } from "./wii-pad-parts.ts";

const key = "wii-classic-controller";
const sides = [-1, 1] as const;
const face = 17.4;
const near = (x: number, z: number, y = 0) => facing.top(x, face + y, z);
const half = outlineOf(
  posts(
    [
      [0, -32.8, 0],
      [24, -33.1, 0],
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
    9,
    21,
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
const shoulderRim = (y: number): Vec3[] => ring(y, 0).map(([x, h, z]) => {
  // Only the middle of the far edge steps back behind the button wells.
  const recess = z < -25 ? Math.min(1, Math.max(0, (24 - Math.abs(x)) / 3)) : 0;
  return [x, h, z + 2.7 * recess];
});

const clips = [[-18, 18.2], [10.9, 15.5]] as const;
const release = { names: ["release"], travel: 1.1 };

function shell(): Piece[] {
  const base = skin([ring(1.7, 2.5), ring(5.3, 0.4), shoulderRim(6.5), shoulderRim(10.6)]);
  const slots = clips.map(([z, width]) => plate(-width / 2, z - 1.65, width / 2, z + 1.65));
  const rear = layer(inset(plan, 2.5), -1.7, 0, slots, [0, 1.7]);
  const lid = skin([shoulderRim(10.75), shoulderRim(15.6), ring(16.4, 0.5), ring(face, 2.4)], 45);
  const edge = skin([shoulderRim(10.5), shoulderRim(10.85)], 32, [false, false]);
  return [
    solid(white, rear, facing.bottom(0, 0, 0), detail),
    solid(white, base, place(), { weight: 0.85, plain: true, line: skin([ring(0, 3), ring(10.6, 0)]) }),
    solid("pad-grey", edge, place(), detail),
    solid(ivory, lid, place(), { weight: 1.25, plain: true, line: skin([ring(10.8, 0), ring(face, 1.4)]) }),
    ...shoulderPanel(),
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
    ...printed("pad-ash", "Wii", 4.5, near(0, -20.5), { wide: 10.6, weight: 0.18 }),
    ...thumb("l", near(-18.2, 12.1), 7.2, 8.4),
    ...thumb("r", near(18.2, 12.1), 7.2, 8.4),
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
      const lift = grey ? (name === "b" ? -1 : 0) : 1.5;
      const crown = buttonCrown(4.2, 0.28);
      return [
        ...button(name, action.travel, grey ? "clear" : ivory, 5.05, grey ? 2.9 : 2.3, near(x, z), { edge: 0.85, seg: 12, gap: 0.45, dome: 0.28 }).map(
          (p) => (p.is === "solid" ? { ...p, plain: true } : p),
        ),
        ...(grey ? [sheet("frosted", circle(4.7, 16), near(x, z, 1.12), { ...detail, press: action })] : []),
        ...printed(grey ? "plastic-char" : "pad-ash", name, 4.3, near(x, z - lift, grey ? 1.18 : 2.3), {
          only: "mesh", weight: 0.12, press: action, on: grey ? undefined : (u, v) => crown(u, v + lift),
        }),
      ];
    }),
    ...[-1, 0, 1].flatMap((i) => {
      const name = i < 0 ? "minus" : i > 0 ? "plus" : "home";
      const mark = i < 0 ? roundRect(3.1, 0.68, 0.22, 1) : roundCross(3.1, 0.68, 0.12, 1);
      return [
        ...printed("console-key", i < 0 ? "SELECT" : i > 0 ? "START" : "HOME", 1.4, near(i * 10, -3.7), { wide: i < 0 ? 7.4 : 6.2 }),
        ...button(name, 0.55, ivory, 2.72, 1.1, near(i * 10, -8.8), { seg: 9, edge: 0.45 }).map((p) =>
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

function shoulderPanel(): Piece[] {
  const panel = plate(-23.6, -5.5, 23.6, 4.9, 0.9, 2);
  const wells = sides.map((s) => circle(4.45, 14, s * 15.7));
  const edge = facing.back(0, 11.7, -33.1);
  return [
    solid(ivory, layer(panel, -2.65, 0, wells, [0, 0.4]), edge, { plain: true, weight: 0.65, line: layer(panel, -2.65, 0) }),
    ...wells.map((well) => sheet("pad-grey", well, edge.clone().multiply(place(0, 0, -2.5)), detail)),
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
    const z = -33.35 + ((x - 32) / 21) ** 2 * 5.3;
    const taper = Math.min(1, 0.65 + Math.min(s, 1 - s) * 7);
    return profile.map(([depth, y]) => [side * x, 12.1 + taper * y, z - depth * taper]);
  });
  const edge = facing.back(42 * side, 12.1, -32);
  const trigger = solid(white, skin(sections, 48), place(), {
    weight: 0.7,
    plain: true,
    line: skin([sections[0], sections[3], sections[5], sections[7]]),
  });
  const cap = facing.back(15.7 * side, 11.7, -33.1);
  return [
    { ...facingOut(trigger, edge), press: { names: [name], travel: 1.6 } },
    ...button(`z${name}`, 0.8, ivory, 4.1, 3.1, cap, { seg: 12, edge: 0.8 }).slice(1),
    bar(ivory, 6.8, 3.5, 2.6, 0, facing.back(side * 15.7, 11.7, -31.9), { ...detail, press: { names: [`z${name}`], travel: 0.8 } }),
  ];
}

function back(): Piece[] {
  return [
    ...clips.flatMap(([z, width]) => [
      sheet("hole", roundRect(width, 3.3, 0, 1), facing.bottom(0, 1.65, z), detail),
      // The rear clips and the centre release slide towards the cable together.
      bar(white, width - 0.4, 1.1, 1.6, 0, facing.back(0, 0.86, z - 0.8), { ...detail, press: release }, 1),
    ]),
    ...sides.flatMap((s) => [...crossScrew(facing.bottom(s * 17.4, 0, -18), 1.68), ...crossScrew(facing.bottom(s * 60.8, 0, 0), 1.7)]),
    ...crossScrew(facing.bottom(0, 0, 21), 1.65),
    pushed(
      ivory,
      roundRect(3.65, 7.2, 0.95, 1),
      2.6,
      0.3,
      facing.back(0, 11.2, -33.1),
      { weight: 0.48, press: release },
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

// When fitted, only names shared with the handset need a separate address.
const shared = ["a", "b", "up", "down", "left", "right", "home", "plus", "minus", "release"];

export function classicController(lay?: Lay): Gadget {
  const pieces = [...shell(), ...keys(), ...sides.flatMap(shoulders), ...back(), ...extension(key, [0, 7.4, 33.8], lay)];
  if (!lay?.plug) return { pieces };
  return {
    pieces: pieces.map((piece) => {
      if (piece.is !== "solid" || !piece.press) return piece;
      const names = piece.press.names.map((name) => shared.includes(name) ? `extension-${name}` : name);
      return { ...piece, press: { ...piece.press, names } };
    }),
  };
}
