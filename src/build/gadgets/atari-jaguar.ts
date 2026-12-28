// The 1993 console, 9.5 by 10 by 2.5 inches, including the ribs. The five corner views
// by Evan-Amos give the shape. The card well, key travel and interior depths are estimates.
import { Vector3 } from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import type { Vec3 } from "../kit.ts";
import { across, atHeight, bar, circle, dots, facing, type Gadget, inset, type Piece, place, type Point, pushed, roundRect, sheet, skin, solid, stud, surface, turned } from "../solid.ts";
import { button } from "./controllers.ts";
import { layer } from "./flat-shell.ts";
import { both, ease } from "./handhelds-wide.ts";
import { pinJack, slats } from "./parts.ts";
import { tub } from "./usb-parts.ts";

const charcoal = "console-iron-deep";
const shell = "console-iron";
const lower = "console-slab";
const fine = { weight: 0, only: "mesh" } as const;
const steps = (n: number) => Array.from({ length: n + 1 }, (_, i) => i / n);
const quarter = Math.PI / 2;
const front = (x: number) => 127 - 0.0019 * x * x;
const bow = (x: number) => 79 + 0.006 * x * x;
const top = (y: number, z = 0) => facing.top(0, y, z);
const slot = roundRect(110, 36, 1.6, 3).map(([x, y]): Point => [x, y + 80]);

// From the rear of the right wing to the centre of the bowed nose. The side edges of
// the lower half are inside the two straight rails. The sockets sit behind the arch.
const half: Point[] = [
  [0, -127], [98, -127], [106, -124], [110, -118], [110, 85],
  ...steps(6).slice(1).map((t): Point => [92 + 18 * Math.cos(quarter * t), 85 + 23 * Math.sin(quarter * t)]),
  ...steps(12).slice(1).map((t): Point => [92 * (1 - t), Math.min(116, front(92 * (1 - t)))]),
];
const plan = both(half).map(([x, z]): Point => [x, -z]).reverse();
const base = (): Piece[] => [
  solid(lower, skin([atHeight(inset(plan, 5), 3), atHeight(inset(plan, 3), 7), atHeight(plan, 12), atHeight(plan, 20), atHeight(inset(plan, 1), 20.5)]), place(), { weight: 1.2, line: skin([atHeight(inset(plan, 4), 3), atHeight(plan, 12), atHeight(plan, 20)]) }),
  solid(charcoal, layer(plan, 20.5, 30, [slot], [0.5, 0.4]), top(0), { weight: 1, only: "mesh" }),
  solid(charcoal, skin([atHeight(plan, 20.5), atHeight(plan, 30)]), place(), { weight: 1, only: "drawing", plain: true }),
  // A narrow dark seam all round the case.
  solid("hole", skin([atHeight(inset(plan, 0.6), 19.7), atHeight(inset(plan, 0.6), 21)]), place(), fine),
];

// Rings from the U-shaped inner wall to the front and side edges. The shoulders drop
// from their crest towards the outside, and both turn down together at the nose.
function shoulders(): Piece[] {
  const rim: Point[] = [[65, -61], [65, -25], [65, 0], ...steps(18).slice(1).map((t): Point => [t === 1 ? 0 : 65 * Math.cos(t * quarter), 65 * Math.sin(t * quarter)])];
  const outer: Point[] = [[110, -61], [110, 18], [110, 74], [110, 85],
    ...steps(5).slice(1).map((t): Point => [92 + 18 * Math.cos(t * quarter), 85 + 23 * Math.sin(t * quarter)]),
    [84, 111], [76, 114],
    ...steps(10).slice(1).map((t): Point => [75 * (1 - t), bow(75 * (1 - t))]),
  ];
  const from = both(rim);
  const to = both(outer);
  const ring = (t: number): Vec3[] => from.map(([x, z], i) => {
    const [ex, ez] = to[i];
    const u = x + (ex - x) * t;
    const v = z + (ez - z) * t;
    const ridge = 60 - 7 * ease((v - 10) / 58);
    const rise = (ridge - 30) * (1 - t * t) + 16 * t * t * ease((75 - Math.abs(u)) / 40) * ease((v - 40) / 33);
    return [u, 29.5 + rise, v];
  });
  const rings = steps(12).map(ring);
  const rimTop = ring(0);
  const wall = rimTop.map(([x, , z]): Vec3 => [x, 50, z]);
  const deck = surface(rings, 50);
  return [
    solid(shell, deck, place(), { weight: 1.2, crease: 65, plain: true, line: surface([rimTop, ring(0.5), ring(1)], 50) }),
    solid(charcoal, surface([wall, rimTop]), place(), { weight: 0.7, plain: true }),
    solid(charcoal, surface([ring(1), ring(1).map(([x, , z]): Vec3 => [x, 28, z])]), place(), fine),
    // The upper edges meet the curved panel over the two sockets.

  ];
}

function deck(): Piece[] {
  const cut = roundRect(110, 36, 1.6, 3);
  const ring = (w: number, d: number, y: number) => {
    const corners = roundRect(w, d, 1.6, 3);
    return atHeight([...corners, corners[0]], y).map(([x, h, z]): Vec3 => [x, h, z - 80]);
  };
  const trough: Point[] = [
    [-65, 104], [65, 104], [65, 0],
    ...steps(32).slice(1).map((t): Point => [65 * Math.cos(t * Math.PI), -65 * Math.sin(t * Math.PI)]),
  ];
  const dish = circle(54, 48);
  const floor = sheet(charcoal, trough, top(50), { holes: [slot, dish], lift: 0, weight: 0.7 });
  const well = surface([ring(110, 36, 50), ring(107, 25, 36), ring(106, 18, 28)]);
  return [
    floor,

    solid("hole", well, place(), { weight: 0.6, only: "mesh" }),
    sheet("hole", cut, top(50, -80), { weight: 0.7, tint: true, only: "drawing" }),
    sheet("hole", roundRect(107, 19, 1.6, 3), top(28, -80), fine),
    bar("console-slate", 99, 5, 13, 0.8, place(0, 26.5, -80), fine, 1),
    sheet("hole", roundRect(91, 4, 0.4, 1), top(29, -80), fine),
    ...[-1, 1].map((s) => slats("gold", 64, 1.29, 0.5, 1.3, 0, facing.top(0, 29.1, -80 + s * 1.7), fine)),
    // The middle is a shallow dish pressed into the plastic.
    turned(shell, [[0.1, 46.8], [27, 47.4], [43, 48.8], [51, 49.7], [54, 50]], place(), { weight: 0.6, crease: 60, only: "drawing" }, 32, 28),
    solid(shell, surface([[0.1, 46.8], [27, 47.4], [43, 48.8], [51, 49.7], [54, 50]].map(([r, y]) => atHeight([...circle(r, 48), [r, 0]], y).reverse()), 45), place(), fine),
    // Across the back a shallow ramp descends from the well to the sockets.
    solid(shell, skin([across([[-127, 30], [-127, 40], [-104, 50], [-104, 30]], -65), across([[-127, 30], [-127, 40], [-104, 50], [-104, 30]], 65)]), place(), { weight: 0.8 }),
  ];
}

function wings(): Piece[] {
  const ribs = (s: number) => {
    const a: Point[] = [[65, 50], [65, 63.5], [78, 61], [91, 55], [110, 40], [119, 35], [119, 32], [110, 30], [65, 30]];
    const row = (z: number) => a.map(([x, y]): Vec3 => [s * x, y, z]);
    const rib = (i: number) => skin([row(-104 + i * 4.7), row(-101.4 + i * 4.7)], 35);
    return [
      solid(charcoal, mergeGeometries(Array.from({ length: 10 }, (_, i) => rib(i))), place(), { weight: 0.5, group: "ribs", only: "mesh" }),
      solid(charcoal, skin([row(-104).map(([x, y, z]): Vec3 => [x, y - 4.5, z]), row(-60).map(([x, y, z]): Vec3 => [x, y - 4.5, z])]), place(), fine),
      solid(shell, skin([[-127, 30], [-127, 40], [-104, 50], [-104, 30]].map(([z, y]): Vec3[] => [[s * 65, y, z], [s * 109, y - 11, z], [s * 109, 29, z], [s * 65, 29, z]])), place(), fine),
      solid(charcoal, surface([row(-103).slice(0, 6), row(-59).slice(0, 6)]), place(), { weight: 0.6, only: "drawing" }),
      bar(lower, 10.7, 22, 161, 0.9, place(115.3 * s, 22, -22), { weight: 1 }, 1),
      bar(shell, 8, 5, 159, 0.7, place(114 * s, 35, -22), { weight: 0.7 }, 1),
    ];
  };
  return [...ribs(-1), ...ribs(1)];
}

function nose(): Piece[] {
  // The pad over the sockets is widest at the nose, with an arch that slopes up to the power key.
  const pod = (t: number): Vec3[] => {
    const half: Point[] = [
      ...steps(12).map((u): Point => [75 * u, -bow(75 * u)]),
      ...steps(12).reverse().map((u): Point => [75 * u, -front(75 * u)]),
    ];
    return both(half).reverse().map(([x, z]): Vec3 => [x, 29 + t * (20 - 0.24 * (-z - 79)), -z]);
  };
  const port = (x: number): Piece[] => {
    const at = facing.front(x, 16, 116.1);
    const outer: Point[] = [[-11, 5.8], [-9, -5.8], [9, -5.8], [11, 5.8]];
    const rows = [3.2, 0, -3.2].map((y, i) => [-6.6, -3.3, 0, 3.3, 6.6].map((u): Point => [u + (i === 1 ? 0.8 : 0), y]));
    return [
      sheet("hole", roundRect(26, 16, 1.2, 2), at, { weight: 0.5 }),
      solid("console-disc", tub(outer, inset(outer, 0.9), 3, 2.3), at, { weight: 0.5, plain: true }),
      dots("hole", 0.86, rows, facing.front(x, 16, 117), { seg: 8 }),
    ];
  };
  return [
    solid(charcoal, skin([pod(0), pod(1)], 40), place(), { weight: 1.2, plain: true }),
    ...port(-24), ...port(24),
    ...button("power", 1.8, "button-scarlet", 8, 4.2, place(0, 48.4, 82, -76.5).scale(new Vector3(1.55, 0.84, 1)), { dome: 1.8, edge: 1 }),
    stud("plastic-gloss", 2.6, 1, 0.4, place(0, 44.45, 98, -76.5), { weight: 0.5 }, 18),
  ];
}

function back(): Piece[] {
  const at = (x: number, y: number) => facing.back(-x, y, -127);
  const port = at(0, 14);
  return [
    pushed("hole", roundRect(78, 20, 0.6, 1), 1, 0.2, port.clone().multiply(place(0, 0, -0.8)), { weight: 0.6 }, 1),
    ...[-20, 16].flatMap((x) => [
      bar("console-green", 28, 1.6, 1.8, 0, at(x, 16).multiply(place(0, 0, 1)), { weight: 0.3 }),
      slats("gold", 19, 1.35, 0.7, 4, 0, at(x, 17).multiply(place(0, 0, 1, -90, 0, 0)), fine),
    ]),
    ...[0, 1].map((i) => slats("hole", 32, 3.7, 2.4, 2.1, 0, at(0, 26 + i * 3.4), fine)),
    ...pinJack("console-disc", 4.8, 2.6, at(-89, 19)),
    ...pinJack("steel", 5, 4, at(89, 19)),
    sheet("hole", roundRect(14, 8, 0.8, 2), at(70, 19), { weight: 0.4 }),
    pushed("console-slate", roundRect(3, 4, 0.3, 1), 4, 0.3, at(70, 19).multiply(place(0, 0, 1.2, 0, -90, 0)), { weight: 0.5, press: { names: ["channel"], travel: 4 } }, 1),
  ];
}

function bottom(): Piece[] {
  const under = (x: number, z: number) => facing.bottom(x, 3, z);
  return [
    ...[-1, 1].flatMap((s) => [
      ...[-95, 88].map((z) => stud("rubber", 7, 3, 0.5, under(s * 82, z), { weight: 0.4 }, 20)),
      slats("hole", 43, 4, 1.6, 17, 0, under(s * 82, -5).multiply(place(0, 0, 0, 0, 0, 90)), fine),
    ]),
    slats("hole", 35, 3.3, 1.6, 15, 0, under(0, 106), fine),
    sheet("console-coal", roundRect(114, 44, 4, 4), under(0, 35), fine),
  ];
}

export function atariJaguar(): Gadget {
  return { pieces: [...base(), ...shoulders(), ...deck(), ...wings(), ...nose(), ...back(), ...bottom()] };
}
