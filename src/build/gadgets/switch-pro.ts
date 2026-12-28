// HAC-013. Positions in mm, estimated from the 2017 pad and the cover removal sequence.
// The face lies along XZ, with the charging port away from the player.
import { Vector3 } from "three";
import type { DeviceState } from "../../moving.ts";
import { placesOf, plugOf } from "../../moving.ts";
import type { Doored } from "../doors.ts";
import type { Vec3 } from "../kit.ts";
import { type Lay, seated } from "../placing.ts";
import { swell } from "../shell.ts";
import {
  bar,
  circle,
  facing,
  type Gadget,
  moveAll,
  type Piece,
  place,
  type Point,
  pushed,
  roundRect,
  sheet,
  skin,
  solid,
  surface,
  turned,
} from "../solid.ts";
import { chain, cut, mended, outlineOf, type Post, posts, type Ring, type Shell, within, worked } from "./controller-shell.ts";
import { arms, button, dpad, facingOut, letter, roundCross } from "./controllers.ts";
import { ease, part } from "./controllers-gamecube.ts";
import { stick } from "./joy-con.ts";
import { fitted } from "./organiser-parts.ts";
import { crossScrew } from "./pocket-parts.ts";
import { socketC } from "./usb-parts.ts";

const key = "nintendo-switch-pro-controller";
const dark = "matte-black";
const fine = { only: "mesh", weight: 0 } as const;
const smoke = { ...fine, crease: 180 };
type Side = -1 | 1;
const sides = [-1, 1] as const;
const flip = ([x, z]: Point): Point => [-x, z];
const mirror = ({ at, way }: Post): Post => ({ at: flip(at), way: flip(way) });
const both = (half: Post[]) => [...half, ...half.slice(1, -1).reverse().map(mirror)];
const far = posts(
  [
    [0, -49, 0],
    [39, -48, 4],
    [53, -46, 15],
    [63, -39, 53],
    [68, -23, 77],
  ],
  5,
  12,
);
const wing = posts(
  [
    [68, -23, 77],
    [74, 8, 84],
    [76, 31, 90],
    [72, 45, 127],
    [60, 53, 180],
    [50, 49, 232],
    [40, 25, 246],
    [37, 21, 209],
  ],
  4.3,
  12,
);
const bridge = posts(
  [
    [37, 21, 209],
    [33, 20, 180],
    [0, 20, 180],
  ],
  4,
  9,
);
const join = posts(
  [
    [68, -23, 123],
    [52, 0, 127],
    [37, 21, 136],
  ],
  4.3,
  12,
);
const plan = both([...far, ...wing.slice(1), ...bridge.slice(1)]);
const distance = within(outlineOf(plan));
const corner = (p: Post): Post => ({ at: p.at, way: [0, 0] });
const edge = [corner(join[0]), ...join.slice(1, -1), corner(join[join.length - 1])];
const main = both([...far.slice(0, -1), ...edge, ...bridge.slice(1)]);
const grip = [
  ...wing.slice(0, -1).map((p, i) => (i ? p : corner(p))),
  corner(wing[wing.length - 1]),
  ...edge
    .slice(1, -1)
    .reverse()
    .map(({ at, way }): Post => ({ at, way: flip([way[0], -way[1]]) })),
];
const rings: Ring[] = [
  [0, 0, 1],
  [1.2, 0.12, 1],
  [4.3, 0.3, 1],
  [9, 0.6, 1],
  [14, 0.83, 1],
];
const drop = (x: number, z: number) => ease(part((Math.abs(x) - 34) / 18)) * part((z + 18) / 62);
const rim = (x: number, z: number) => 33 - 20 * drop(x, z) - 1.5 * part((-33 - z) / 16);
const face = (x: number, z: number) => 44 - 23 * drop(x, z) - 2.5 * part((Math.abs(x) - 55) / 21) ** 2;
const over: Shell = (x, z) => rim(x, z) + (face(x, z) - rim(x, z)) * swell(distance(x, z), 6 + 6 * drop(x, z));
const under: Shell = (x, z) => rim(x, z) - (rim(x, z) - 16 + 16 * drop(x, z)) * swell(distance(x, z), 11);
const floor: Shell = (x, z) => rim(x, z) - (rim(x, z) - 22.3 + 15 * drop(x, z)) * swell(distance(x, z), 10);
const seat: Shell = (x, z) => over(x, z) - 2.3 * swell(distance(x, z), 4);

const above = (x: number, z: number, y = 0) => facing.top(x, over(x, z) + y, z);
const below = (x: number, z: number, y = 0) => facing.bottom(x, under(x, z) - y, z);

function shell(ring: Post[], top: Shell, bottom: Shell, grid = 7) {
  const { flat, lift, done } = worked(ring);
  const shapes = flat(grid === 12 ? [rings[0], rings[2], rings[4]] : rings, grid);
  lift(shapes, top, 1);
  lift(shapes, bottom, -1);
  return done();
}

// The seam between the face and each sleeve is shared by the two sets of sections.
function gripCover(side: Side): Gadget {
  const ring = side === 1 ? grip : grip.map(mirror);
  const { flat, lift, done } = worked(ring);
  const plan = flat(rings, 8);
  lift(plan, over, 1);
  lift(plan, under, -1);
  const moulding = done();
  const seam = edge.map(({ at: [x, z] }): Vec3 => [side * x, over(x, z), z]);
  const underside = edge.map(({ at: [x, z] }): Vec3 => [side * x, under(x, z), z]);
  const pieces: Piece[] = [
    solid("matt-black", moulding, place(), { crease: 180, weight: 0.75, plain: true }),
    solid(dark, surface(side === 1 ? [underside, seam] : [seam, underside]), place(), fine),
    ...crossScrew(below(side * 60, 34), 1.7),
    ...[0, 1, 2].map((i) => bar(dark, 1.25, 2, 23, 0, place(side * (54 + i * 4), 7, 23), fine)),
  ];
  // A line of small stipples on the upper moulding.
  for (let z = 3; z < 46; z += 4)
    for (let x = 42; x < 73; x += 4) {
      if (distance(x, z) < 3 || x < 56 - 0.7 * z || x < 39) continue;
      const s = side * x;
      const a = above(s, z, 0.1);
      pieces.push(sheet(dark, circle(0.34, 5), a, fine));
    }
  return { pieces: moveAll(place(-side * 56, 0, -18), pieces) };
}
export const leftGrip = () => gripCover(-1);
export const rightGrip = () => gripCover(1);

export function proCover(): Gadget {
  const { flat, lift, done } = worked(main);
  const shapes = flat([rings[0], rings[2], rings[3], rings[4]], 10);
  lift(shapes, under, -1);
  lift(shapes, floor, 1);
  const glass = done();
  // The inner face is dark where the plate sits over the battery.
  const inside = (x: number, z: number) => under(x, z) + 0.45 * swell(distance(x, z), 3);
  lift(shapes, inside, -1);
  return {
    pieces: [
      solid("pad-smoke", glass, place(), { weight: 0.7, crease: 180, plain: true }),
      solid("plastic-char", done(), place(), { ...fine, crease: 180 }),
      ...sides.flatMap((s) => [
        ...crossScrew(below(s * 48, -28), 1.7),
        ...crossScrew(below(s * 35, 10), 1.7),
        ...[-27, -22, -17, -12, -7].map((z) => bar("plastic-char", 2, 2, 1, 0.2, place(24 * s, 21, z), fine, 1)),
      ]),
      bar("plastic-char", 12, 2, 2.5, 0.4, place(0, 21, -42), fine, 1),
    ],
  };
}
export function proBattery(): Gadget {
  return {
    pieces: [
      bar("plastic-black", 42, 7.8, 34, 0.8, place(0, 3.9, 0), { weight: 1.1, plain: true }, 1),
      ...[-4, 0, 4].map((z) => bar("gold", 0.6, 3.8, 2.1, 0, place(21, 4, z), fine)),
      sheet("plastic-char", roundRect(39, 31, 1, 2), facing.bottom(0, 0, 0), { weight: 0.4, only: "mesh" }),
    ],
  };
}

// Cut the battery well into the floor, retaining the rounded underside outside it.
function casework(): Piece[] {
  const { flat, lift, wall, done } = worked(plan);
  const shapes = flat([rings[0], rings[2], rings[3], rings[4]], 9);
  const { flat: facePlan, lift: placeFace, done: finishFace } = worked(main);
  placeFace(facePlan(rings, 9), over, 1);
  const top = finishFace();
  lift(shapes, seat, 1);
  const cuts: Point[] = [];
  const [left, rest] = cut(shapes, 0, -22, cuts);
  const [centre, right] = cut(rest, 0, 22, cuts);
  const [far, other] = cut(centre, 1, -36, cuts);
  const [bay, near] = cut(other, 1, 0, cuts);
  const bottom = mended([...left, ...right, ...far, ...near], cuts);
  const high = () => 30;
  lift(bottom, floor, -1);
  lift(bay, high, -1);
  for (const s of sides) {
    const x = s * 22;
    wall(chain(bottom, 0, x, -36, 0), floor, chain(bay, 0, x, -36, 0), high, [-s, 0]);
  }
  for (const z of [-36, 0]) wall(chain(bottom, 1, z, -22, 22), floor, chain(bay, 1, z, -22, 22), high, [0, z ? 1 : -1]);
  return [
    solid("plastic-char", done(), place(), { ...fine, crease: 180 }),
    solid("pad-smoke", top, place(), smoke),
    solid(dark, shell(plan, over, under, 10), place(), { only: "drawing", crease: 180, weight: 1.4 }),
    ...sides.flatMap((s) => [
      solid(
        "plastic-char",
        surface(
          [edge.map(({ at: [x, z] }): Vec3 => [s * x, over(x, z), z]), edge.map(({ at: [x, z] }): Vec3 => [s * x, seat(x, z), z])].map(
            (row) => (s < 0 ? row.reverse() : row),
          ),
        ),
        place(),
        fine,
      ),
      ...crossScrew(facing.bottom(s * 45, 23, -24), 1.5),
      ...[0, 1, 2].map((i) => bar(dark, 1.6, 2, 26, 0, place(s * (54 + i * 4), 9, 20), fine)),
    ]),
    bar("pcb-black", 43.8, 0.9, 35.8, 0.3, place(0, 30.3, -18), fine, 1),
    ...[-22, -18, -14].map((z) => bar("gold", 1.2, 3.6, 1.9, 0, place(21.8, 27, z), fine)),
    ...crossScrew(facing.bottom(0, 22.25, 8), 1.7),
  ];
}

// The two sticks have a broad flared boot and a rubber dish with a rolled rim.
function thumb(side: Side): Piece[] {
  const at = above(side < 0 ? -42 : 20, side < 0 ? -18 : 2);
  const up = at.clone().multiply(place(0, 0, 0, 90));
  const tilt = stick(at, side, "rubber", 12.6, "plastic-black");
  const cap = tilt.find((p) => p.is === "solid" && p.press);
  if (cap?.is !== "solid") throw new Error("missing stick");
  const press = cap.press && { ...cap.press, travel: 1.5 };
  return [
    turned(
      "plastic-char",
      [
        [14, 0],
        [13, 0.9],
        [11, 1.3],
        [10.1, 0.7],
        [10, 0],
      ],
      up,
      fine,
      28,
    ),
    sheet("hole", circle(10.4, 24), at, { weight: 0.6, lift: 0.12 }),
    ...tilt.slice(2, 5).map((p) =>
      p.is === "solid"
        ? {
            ...p,
            press: p.press && { ...p.press, travel: 1.5 },
            at: at
              .clone()
              .multiply(place().scale(new Vector3(1.21, 1.21, 1.27)))
              .multiply(at.clone().invert())
              .multiply(p.at),
          }
        : p,
    ),
    turned(
      "plastic-black",
      [
        [9.6, 0],
        [9.3, 2],
        [8.6, 4],
        [6, 7],
        [4, 9],
        [4, 12],
      ],
      up,
      { ...fine, press },
      20,
    ),
    turned(
      "matt-black",
      [
        [8.2, -0.8],
        [7.8, 0],
        [7.1, -0.1],
        [6.3, -0.6],
      ],
      up.clone().multiply(place(0, 16.12, 0)),
      { ...fine, press },
      24,
    ),
  ];
}

function controls(): Piece[] {
  const cross = above(-23, 2);
  const keys = [
    ["x", 40, -28],
    ["a", 52, -18],
    ["b", 40, -8],
    ["y", 28, -18],
  ] as const;
  const pad = arms(1.15);
  return [
    ...thumb(-1),
    ...thumb(1),
    ...dpad("plastic-black", 21.6, 7.1, 3.4, cross, { gap: 0.7, travel: pad.travel, edge: 0.8, dimple: 1.3, dip: 0.25 }),
    ...[0, 90, 180, 270].map((a) =>
      sheet(
        "plastic-white",
        [
          [-1, -0.65],
          [1, -0.65],
          [0, 0.9],
        ],
        cross
          .clone()
          .multiply(place(0, 0, 3.83, 0, 0, a))
          .multiply(place(0, 6.7, 0)),
        { ...fine, press: pad },
      ),
    ),
    ...keys.flatMap(([name, x, z]) => [
      ...button(name, 1.05, dark, 5.45, 3.4, above(x, z), { edge: 0.8, seg: 20, dome: 0.18, gap: 0.55 }),
      letter("plastic-white", name.toUpperCase(), 3.9, 0.45, above(x, z, 3.6), { ...fine, press: { names: [name], travel: 1.05 } }),
    ]),
    ...sides.flatMap((s) => {
      const name = s < 0 ? "minus" : "plus";
      const at = above(s * 19, -30);
      const press = { names: [name], travel: 0.65 };
      const mark = s < 0 ? roundRect(3.9, 0.95, 0.2, 1) : roundCross(3.9, 0.95, 0.12, 1);
      return [
        ...button(name, 0.65, dark, 3.55, 1.8, at, { edge: 0.55, seg: 14, gap: 0.8 }),
        sheet("hole", mark, above(19 * s, -30, 1.8), { ...fine, press }),
      ];
    }),
    pushed(dark, roundRect(6.5, 6.5, 1, 2), 1.6, 0.45, above(-11, -18), { weight: 0.55, press: { names: ["capture"], travel: 0.6 } }, 1),
    sheet("plastic-grey", circle(4.6, 18), above(11, -18), { weight: 0.45 }),
    ...button("home", 0.65, dark, 3.45, 1.8, above(11, -18), { seg: 16, edge: 0.4 }),
    ...[-6, -2, 2, 6].map((x) => sheet("plastic-dove-grey", roundRect(1.6, 1.1, 0.3, 1), facing.front(x, 31, 20), fine)),
  ];
}

// Each shoulder turns around its outer corner. The lower key curls back under the lip.
function shoulders(side: Side): Piece[] {
  const edge = (x: number) => (x < 40 ? -48 : -48 + 0.011 * (x - 40) ** 2);
  const partOf = (trigger: boolean): Piece => {
    const name = (trigger ? "z" : "") + (side < 0 ? "l" : "r");
    const sections = [0, 0.05, 0.2, 0.45, 0.65, 0.84, 0.95, 1].map((t): Vec3[] => {
      const x = 28 + 32 * t;
      const z = edge(x);
      const y = trigger ? 26 : 36;
      const tip = 1 - Math.min(1, Math.min(t, 1 - t) * 18);
      const depth = (trigger ? 4.2 : 3.8) - tip * 1.7;
      const profile: Point[] = trigger
        ? [
            [-5, 4],
            [depth - 1, 4],
            [depth, 2],
            [depth, -1],
            [depth - 2, -5],
            [-2, -7],
            [-11, -7],
            [-12, -4],
          ]
        : [
            [-6, 4],
            [depth - 1, 4],
            [depth, 3],
            [depth, -2],
            [depth - 1, -4],
            [-6, -4],
          ];
      return profile.map(([v, h]) => [x * side, y + h * (1 - 0.27 * tip), z - v]);
    });
    const cap = solid(dark, skin(sections, 40), place(), {
      weight: 0.7,
      plain: true,
      line: skin([sections[0], sections[3], sections[5], sections[7]]),
    });
    return { ...facingOut(cap, facing.back(side * 43, trigger ? 26 : 36, -46)), press: { names: [name], travel: trigger ? 1.3 : 0.8 } };
  };
  return [partOf(false), partOf(true)];
}

export function proController(_lay?: Lay, state?: DeviceState): Doored {
  const model: Doored = {
    pieces: [
      ...casework(),
      ...controls(),
      ...sides.flatMap(shoulders),
      bar("plastic-gloss", 53, 18, 6, 2, place(0, 30, -46), fine, 2),
      ...socketC(facing.back(0, 34, -49)),
      ...button("sync", 0.4, dark, 1.7, 0.75, facing.back(-10, 34, -49), { seg: 12, edge: 0.25 }),
      sheet("plastic-dove-grey", circle(0.9, 10), facing.back(10, 34, -49), fine),
    ],
  };
  for (const [name, make] of [
    ["battery", proBattery],
    ["cover", proCover],
    ["left", leftGrip],
    ["right", rightGrip],
  ] as const) {
    const slot = placesOf(key)[name];
    const plug = plugOf(slot.takes[0]);
    if (!plug) throw new Error(`Missing attachment for ${name}`);
    fitted(model, seated(slot, plug), make(), name, state, key);
  }
  return model;
}
