// RVL-003, the first white handset. The face is drawn upright and then laid down.
// Millimetres. The contour under the finger and the key and catch travel are estimates.
import type { DeviceState } from "../../moving.ts";
import { placesOf, plugOf } from "../../moving.ts";
import type { Doored } from "../doors.ts";
import type { Vec3 } from "../kit.ts";
import { type Lay, seated } from "../placing.ts";
import {
  atDepth,
  bar,
  circle,
  dots,
  facing,
  type Gadget,
  moveAll,
  type Piece,
  place,
  type Point,
  roundRect,
  sheet,
  skin,
  solid,
  trailing,
  wire,
} from "../solid.ts";
import { arms, button, dpad, facingOut, letter, roundCross } from "./controllers.ts";
import { flatCase, layer, plate } from "./flat-shell.ts";
import { fitted } from "./organiser-parts.ts";
import { seam } from "./parts.ts";
import { body, crossScrew } from "./pocket-parts.ts";
import { extensionSocket } from "./wii-extension.ts";

const key = "wii-remote";
const white = "console-white";
const cap = "plastic-white";
const fine = { only: "mesh", weight: 0 } as const;
const frame = place(0, 20.9, 74, -90);
const front = (x: number, y: number, z = 8.05) => facing.front(x, y, z);
const rear = (x: number, y: number, z = -8.5) => facing.back(x, y, z);
const face = plate(0, 0, 36.2, 148, 5.5, 6);
const bay = plate(-15.2, 7, 15.2, 91, 2.5, 4);

function casework(): Piece[] {
  const caseFace = flatCase({ mat: white, wide: 36.2, thick: 10.6, outline: face, edge: 0.75, skin: 1.05 });
  const bottom = plate(-18.1, 0, 18.1, 96, 5.5, 6);
  const profile: Point[] = [
    [-3, 91],
    [-3, 148],
    [-9, 148],
    [-11.6, 146],
    [-12.6, 143],
    [-12.6, 128],
    [-12.2, 123],
    [-12.1, 119],
    [-13, 114],
    [-14.2, 110],
    [-17, 105],
    [-19.7, 101],
    [-21.1, 97],
    [-20.4, 91],
  ];
  const wall = (x: number): Vec3[] => profile.map(([z, y]) => [x, y, z]);
  const side = (x: number): Vec3[] =>
    profile.map(([z, y]) => [
      x,
      y - Math.max(0, Math.abs(x) - 14.4) * 0.6 * Math.max(0, (y - 141) / 7),
      z + Math.max(0, Math.abs(x) - 14.4) * 1.45,
    ]);
  const top = skin([side(-18.1), side(-17.7), side(-16.6), wall(-14), wall(14), side(16.6), side(17.7), side(18.1)], 55);
  const edge = facing.top(0, 148, -2.6);
  return [
    ...moveAll(place(0, 0, 2.75), caseFace),
    solid(white, layer(bottom, -20.4, -3, [bay], [1.9, 0]), place(), { weight: 1.1, plain: true, line: layer(bottom, -20.4, -3) }),
    solid(white, top, place(), { weight: 1, plain: true, line: skin([wall(-17.9), wall(17.9)]) }),
    body(white, plate(-18.1, 0, 18.1, 148, 5.5, 6), -4, -2.4, { back: 0.35 }, place(), fine),
    sheet("plastic-char", roundRect(31, 13.3, 3.8, 5), edge, { weight: 0.55 }),
    sheet("black-glass", roundRect(29.6, 12, 3.4, 4), edge, { ...fine, lift: 0.2 }),
    ...[-1, 1].map((s) =>
      seam(
        [
          [4, 0],
          [142, 0],
        ],
        0.25,
        (s > 0 ? facing.right : facing.left)(18.1 * s, 0, -2.6).multiply(place(0, 0, 0, 0, 0, 90)),
        { ...fine, mat: "pad-grey" },
      ),
    ),
    ...moveAll(facing.bottom(0, 0, -4.2), extensionSocket()),
    sheet("hole", roundRect(5.3, 2.7, 0.55, 2), facing.bottom(5, 0, -14.2), fine),
    bar(white, 1.3, 1.8, 1.1, 0.2, place(5, 1.9, -14.2), fine, 1),
  ];
}

function buttons(): Piece[] {
  const cross = front(0, 125);
  const pad = arms(1.05);
  const a = { names: ["a"], travel: 0.95 };
  const power = front(-9.7, 142);
  return [
    ...button("power", 0.5, cap, 3.25, 1.1, power, { edge: 0.5, seg: 18 }),
    seam([...circle(1.5, 14).slice(3), ...circle(1.5, 14).slice(0, 2)], 0.4, front(-9.7, 142, 9.2), {
      ...fine,
      mat: "button-scarlet",
      press: { names: ["power"], travel: 0.5 },
    }),
    ...dpad(cap, 18, 5.9, 2.8, cross, { travel: pad.travel, edge: 0.5, gap: 0.55, dimple: 1.1, dip: 0.3 }),
    sheet(cap, roundCross(18, 5.9, 0.25, 1), cross.clone().multiply(place(0, 0, 0, 180)), { ...fine, press: pad, lift: 0 }),
    ...[0, 90, 180, 270].map((angle) =>
      sheet(
        "pad-dove",
        roundRect(0.65, 3.4, 0.25, 1),
        cross
          .clone()
          .multiply(place(0, 0, 3.25, 0, 0, angle))
          .multiply(place(0, 5.65, 0)),
        { ...fine, press: pad },
      ),
    ),
    sheet("pad-grey", circle(6.3, 22), front(0, 103), { weight: 0.45 }),
    ...button("a", a.travel, "clear", 5.75, 2.55, front(0, 103), { edge: 1.1, seg: 24, dome: 0.3 }),
    sheet("frosted", circle(5.25, 20), front(0, 103, 1 + 8.05), { ...fine, press: a }),
    letter("plastic-char", "A", 3.7, 0.46, front(0, 103, 9.25), { ...fine, press: a }),
    ...[
      ["minus", -10],
      ["home", 0],
      ["plus", 10],
    ].flatMap(([n, x]) => {
      const name = String(n);
      const b = Number(x);
      const mark = b < 0 ? roundRect(2.9, 0.6, 0.2, 1) : roundCross(2.9, 0.65, 0.12, 1);
      return [
        ...button(name, 0.6, cap, 2.8, 1.3, front(b, 78), { seg: 16, edge: 0.45 }),
        sheet(b ? "pad-dove" : "pad-azure", b ? mark : circle(1.25, 14), front(b, 78, 9.4), {
          ...fine,
          press: { names: [name], travel: 0.6 },
        }),
      ];
    }),
    dots(
      "hole",
      0.62,
      Array.from({ length: 6 }, (_, i) => [-2.55, 0, 2.55].map((x): Point => [x, (i - 2.5) * 2.75])),
      front(0, 59.4),
      { seg: 9 },
    ),
    ...[1, 2].flatMap((n) => {
      const y = n === 1 ? 40 : 27;
      const name = String(n);
      return [
        ...button(name, 0.9, cap, 3.9, 2.1, front(0, y), { seg: 18, edge: 0.65 }),
        letter("pad-dove", name, 3.4, 0.37, front(0, y, 10.15), { ...fine, press: { names: [name], travel: 0.9 } }),
      ];
    }),
    ...[-10, -3.33, 3.33, 10].map((x, i) =>
      sheet(i ? "plastic-char" : "pad-azure", roundRect(1.9, 1.9, 0.22, 1), front(x, 16), { weight: 0.35 }),
    ),
    ...[1, 2, 3, 4].flatMap((n, i) =>
      Array.from({ length: n }, (_, k) =>
        sheet("pad-grey", circle(0.32, 6), front((i - 1.5) * 6.67 + (k - (n - 1) / 2) * 1.1, 18.6), fine),
      ),
    ),
  ];
}

function trigger(): Piece[] {
  const axis = place(0, 111, -13, 155);
  const capFace = roundRect(13.4, 13.8, 1.6, 3);
  const cap = solid(
    white,
    skin(
      [atDepth(capFace, -4), atDepth(capFace, 0), atDepth(roundRect(12.7, 12.4, 1.7, 3), 3), atDepth(roundRect(11.6, 9.1, 2, 3), 5.3)],
      45,
    ),
    axis,
    { weight: 0.8, plain: true },
  );
  return [
    sheet("pad-dove", roundRect(14.8, 15.6, 1.8, 2), axis.clone().multiply(place(0, 0, -1.7)), fine),
    { ...facingOut(cap, axis), press: { names: ["b"], travel: 1.4 } },
    letter("pad-grey", "B", 3.2, 0.35, axis.clone().multiply(place(0, 0, 5.3)), { ...fine, press: { names: ["b"], travel: 1.4 } }),
  ];
}

function compartment(): Piece[] {
  const keys: Piece[] = [
    sheet("pad-grey", bay, rear(0, 0, -4.05), fine),
    ...[
      [-10, 12],
      [10, 12],
      [-10, 64],
      [10, 64],
    ].flatMap(([x, y]) => crossScrew(rear(x, y, -4.2), 1.6)),
    bar(white, 1, 54, 7, 0.3, place(0, 52, -7.2), fine, 1),
    ...button("sync", 0.7, "button-scarlet", 2.9, 1.8, rear(-8, 18, -6.8), { edge: 0.55, seg: 16 }),
  ];
  for (const s of [-1, 1]) {
    const x = s * 7.55;
    const end = s > 0 ? 25 : 80;
    const top = facing.top(x, 25, -12);
    const bottom = facing.bottom(x, 80, -12);
    const trough = (y: number): Vec3[] =>
      Array.from({ length: 13 }, (_, i) => [x + 7 * Math.cos((i * Math.PI) / 12), y, -12 + 6.6 * Math.sin((i * Math.PI) / 12)]);
    keys.push(
      solid(white, skin([trough(25), trough(80)], 55), place(), fine),
      bar("pad-grey", 13.6, 1.5, 13, 0.4, place(x, 24, -11.4), fine, 1),
      bar("pad-grey", 13.6, 1.5, 13, 0.4, place(x, 81, -11.4), fine, 1),
      sheet("steel", circle(4.1, 16), s > 0 ? bottom : top, fine),
      wire(
        "steel",
        Array.from(
          { length: 31 },
          (_, i): Vec3 => [x + 3.8 * Math.cos(i * 0.84), end + s * (0.4 + i * 0.18), -12 + 3.8 * Math.sin(i * 0.84)],
        ),
        0.44,
        fine,
        35,
        5,
      ),
    );
  }
  return keys;
}

export function remoteDoor(): Gadget {
  const door = plate(-15, 6.8, 15, 91.4, 2.6, 5);
  const hole = plate(-5.5, 7.6, 5.5, 15.9, 1, 2);
  const release = { names: ["release"], travel: 1.25 };
  return {
    pieces: moveAll(frame, [
      body(white, door, -20.9, -18.4, { holes: [hole], back: 0.44, front: 0.35 }, place(), { weight: 0.85, plain: true }),
      bar(cap, 9.5, 7.2, 2.3, 0.6, rear(0, 11.7, -19.75), { weight: 0.6, press: release }, 1),
      ...[8, 11.5, 15].map((y) =>
        seam(
          [
            [-3.4, 0],
            [3.4, 0],
          ],
          0.44,
          rear(0, y, -20.95),
          { ...fine, mat: "pad-grey", press: release },
        ),
      ),
      ...[-1, 1].map((s) => bar(white, 3.6, 5, 2.2, 0.4, place(s * 8, 91, -17.5), fine, 1)),
      bar(white, 8, 1.4, 4, 0.3, place(0, 7.8, -16.7), fine, 1),
    ]),
  };
}

export function wristStrap(): Gadget {
  // The doubled woven band lies on the table. The cord runs through the eye at the foot.
  const path: Point[] = [
    [24, 21],
    [36, 22],
    [48, 16],
    [56, 4],
    [62, -20],
    [65, -52],
    [65, -71],
    [62, -86],
    [56, -94],
    [48, -95],
    [42, -91],
    [37, -82],
    [34, -63],
    [35, -37],
    [39, -13],
    [37, 3],
    [30, 15],
    [24, 21],
  ];
  const loop = skin(
    path.map(([x, z], i): Vec3[] => {
      const [a, b] = [path[Math.max(0, i - 1)], path[Math.min(i + 1, path.length - 1)]];
      const dx = b[0] - a[0],
        dz = b[1] - a[1];
      const length = Math.hypot(dx, dz);
      return roundRect(8.5, 1.5, 0.6, 2).map(([u, v]) => [x - (u * dz) / length, -5.4 + v, z + (u * dx) / length]);
    }),
    44,
  );
  return {
    pieces: [
      ...[-1, 1].map((s) =>
        wire(
          "pad-grey",
          [
            [s * 1.25, 0, -1],
            [s * 1.5, -2.3, 4],
            [11, -5.8, 12],
            [22 + s * 2, -5.5, 22],
          ],
          0.62,
          { weight: 0.4 },
          12,
          6,
        ),
      ),
      bar(white, 12, 4.5, 14, 1.1, place(26, -5, 21, 0, 63), { plain: true, weight: 0.6 }, 1),
      solid("pad-grey", loop, place(), { plain: true, weight: 0.7 }),
      bar(white, 18, 4.6, 9, 1, place(47, -5, -13, 0, -8), { weight: 0.7, plain: true }, 1),
    ],
  };
}

export function wiiRemote(_lay?: Lay, state?: DeviceState): Doored {
  const model: Doored = { pieces: moveAll(frame, [...casework(), ...buttons(), ...trigger(), ...compartment()]) };
  for (const [name, make] of [
    ["battery", remoteDoor],
    ["strap", wristStrap],
  ] as const) {
    const slot = placesOf(key)[name];
    const plug = plugOf(slot.takes[0]);
    if (!plug) throw new Error(`Missing part for ${name}`);
    const part = make();
    const attached = name === "strap" && state?.wire !== "none" ? { pieces: trailing(part.pieces) } : part;
    fitted(model, seated(slot, plug), attached, name, state, name === "battery" ? key : undefined);
  }
  return model;
}
