// The first Wi-Fi body. Sony gives 182 × 18.6 × 83.5 mm without projections.
// The front glass curves back from the shoulder keys and around the strap eyes.
import type { DeviceState } from "../../moving.ts";
import { type Doored, doorOf } from "../doors.ts";
import type { Lay } from "../placing.ts";
import { atDepth, circle, dots, facing, grid, inset, type Piece, place, type Point, pushed, roundRect, sheet, skin, solid } from "../solid.ts";
import { flats } from "./calculator-parts.ts";
import { both } from "./handhelds-wide.ts";
import { seam } from "./parts.ts";
import { actions, detail, directions, jack, oval, shoulders, socket, stick, topKey } from "./playstation-controls.ts";

const key = "playstation-vita-pch-1000";
const H = 83.5;
const F = 9.3;
const face = (x: number, y: number, lift = 0) => facing.front(x, y, F + lift);
const rear = (x: number, y: number, lift = 0) => facing.back(x, y, -F - lift);

function body(): Piece[] {
  const outline = roundRect(182, H, 36, 10);
  const glass = both([
    [0, -41.75], [51, -41.75], [56, -41.3], [59, -40.2], [62, -36.9],
    [65, -34.2], [69, -32.8], [77, -32.2], [82, -27.1], [86, -20.4],
    [89, -13], [90.4, -5], [90.6, 3], [89.8, 10], [87, 18.5],
    [83, 26.5], [78, 32.8], [69, 33.5], [64, 34.7], [60, 38.4],
    [57, 40.7], [53, 41.5], [0, 41.5],
  ]);
  const side = (by: number, z: number) => atDepth(inset(outline, by), z);
  const frame = skin([side(5.5, -F), side(3.5, -8.7), side(1.7, -7.4), side(0.5, -5.5), side(0, -3.5), side(0, 1.4)], 45);
  const rim = skin([side(0, 1.4), side(0, 7.7), side(0.4, 8.6), side(1, 9)], 38);
  const glassAt = facing.front(0, H / 2, 8.75);
  return [
    solid("plastic-black", frame, place(0, H / 2), { weight: 1.1, crease: 40, plain: true }),
    solid("case-silver", rim, place(0, H / 2), { weight: 0.7, crease: 60, plain: true }),
    pushed("bezel", glass, 0.55, 0.18, glassAt, { weight: 1.1, crease: 55 }, 1),
    sheet("plastic-gloss", roundRect(110.6, 62.2, 0.5, 1), face(0, 46.8), { weight: 0.7 }),
    ...[-1, 1].flatMap((s) => {
      const eye: Point[] = [[-8, -2.8], [-6.7, 0.4], [-3.6, 2.6], [0, 3.3], [7.6, 3.3], [5, 0.5], [1, -1.8], [-3, -2.8]];
      const at = face(s * 68.8, 7.2, -0.11).multiply(place(0, 0, 0, 0, 0, -s * 8));
      const plan = eye.map(([x, y]): Point => [s * x * 0.84, y * 0.76]);
      return [
        pushed("stick-steel", inset(plan, -0.7), 0.28, 0, at, detail),
        sheet("hole", plan, at, { weight: 0.45, lift: 0.33 }),
        sheet("console-slate", inset(plan, 1.4), at, { ...detail, lift: 0.4 }),
      ];
    }),
  ];
}

function controls(): Piece[] {
  const surround = (sign: number) => {
    const pad = face(sign * 72.1, 59.6);
    const neck = face(sign * 69.6, 47.5);
    return [
      sheet("console-night", circle(12.5, 28), pad, { weight: 0.55, plain: true }),
      sheet("console-night", roundRect(9.8, 13, 3, 2), neck, { ...detail, lift: 0.08 }),
      sheet("console-night", circle(9.4, 28), face(sign * 69, 36.2), detail),
      ...stick(face(sign * 69, 36.2, 0.15)),
      dots("hole", 0.94, grid(3, 2, 3.2, 3.3), face(sign * 83.5, 35.6, 0.12), { seg: 10 }),
    ];
  };
  return [
    ...surround(-1), ...surround(1),
    ...directions(face(-72.1, 59.6, 0.14), 1),
    ...actions(face(72.1, 59.6, 0.14), 8.1, 3.6, "console-silver"),
    ...oval("home", face(-72, 18.2), 12, 6.4),
    ...oval("select", face(67.7, 18.2), 8.6, 4.6, "SELECT"),
    ...oval("start", face(77.7, 18.2), 8.6, 4.6, "START"),
    sheet("console-slate", circle(2.2, 20), face(61, 70.5), { weight: 0.45 }),
    sheet("hole", circle(1.7, 16), face(61, 70.5, 0.1), detail),
    sheet("console-blue", circle(0.7, 12), face(61, 70.5, 0.2), detail),
    ...shoulders(65, 79.8, 3, 19, "console-slate"),
  ];
}

function back(): Piece[] {
  const pad = rear(0, 42.5);
  const grip = (x: number) => {
    const oval = circle(1, 36).map(([u, v]): Point => [u * 9.7, v * 19.5]);
    return [
      sheet("console-mist", oval, rear(x, 43, 0.15), { weight: 0.5 }),
      sheet("console-ash", inset(oval, 0.65), rear(x, 43, 0.27), detail),
    ];
  };
  return [
    sheet("bezel", roundRect(165, 62, 29, 10), pad, { weight: 0.75 }),
    sheet("console-night", roundRect(112, 46, 1.5, 2), rear(0, 50, 0.1), { weight: 0.45 }),
    // The fine field has a neutral dotted texture. The lower strip is blank.
    dots("console-slate", 0.28, grid(42, 16, 2.55, 2.7), rear(0, 50, 0.22), { seg: 4, only: "mesh" }),
    seam([[-56, 0], [56, 0]], 0.35, rear(0, 26, 0.14), detail),
    ...grip(-68), ...grip(68),
    pushed("plastic-gloss", roundRect(13, 7.4, 3.5, 3), 1, 0.45, rear(0, 78.6, -0.3), { weight: 0.6 }, 1),
    sheet("console-grey", circle(2.1, 18), rear(0, 78.6, 0.7), detail),
    sheet("black-glass", circle(1.6, 16), rear(0, 78.6, 0.8), detail),
    ...[-78, 78].flatMap((x) => [22, 62].map((y) => sheet("hole", circle(1.4, 12), rear(x, y, 0.05), detail))),
  ];
}

function edges(): Piece[] {
  const top = (x: number) => facing.top(x, H, 4.6);
  const bottom = (x: number, z: number) => facing.bottom(x, 0, z);
  const opening = (x: number, w: number) => [
    sheet("hole", roundRect(w + 1.2, 6.2, 0.7, 1), top(x), { weight: 0.5 }),
    sheet("console-slate", roundRect(w - 1, 4.5, 0.4, 1), top(x), { ...detail, lift: 0.1 }),
    sheet("hole", roundRect(w - 2, 2.6, 0.4, 1), top(x), { ...detail, lift: 0.18 }),
  ];
  return [
    ...opening(-16, 25), ...opening(14, 28),
    ...topKey("power", top(-36)), ...topKey("volume-down", top(34)), ...topKey("volume-up", top(44)),
    ...socket(bottom(0, 3.6), 13.4, 4.2), ...jack(bottom(21, 3.4)),
    ...[-12, 12].map((x) => sheet("steel", circle(1.55, 12), bottom(x, 4), detail)),
    sheet("hole", circle(0.8, 10), bottom(13, -3.8), detail),
    sheet("hole", roundRect(15, 3.3, 0.5, 2), bottom(42, -2.4), { weight: 0.6 }),
    flats("console-slate", [roundRect(27, 3.5, 0.6, 2)], bottom(-34, 5.3), detail),
  ];
}

export function vita(_lay?: Lay, state?: DeviceState): Doored {
  const flap = (x: number, w: number) => ({
    pieces: [pushed("case-silver", roundRect(w, 5.6, 0.6, 2), 0.85, 0.2, facing.top(x, H + 0.1, 4.6), { weight: 0.6 }, 1)],
  });
  return {
    pieces: [...body(), ...controls(), ...back(), ...edges()],
    doors: [
      doorOf(key, "card", state, flap(-16, 25)),
      doorOf(key, "accessory", state, flap(14, 28)),
      doorOf(key, "memory", state, { pieces: [pushed("plastic-black", roundRect(16, 4.5, 0.7, 2), 0.85, 0.25, facing.bottom(42, -0.1, -2.4), { weight: 0.5 }, 1)] }),
    ],
  };
}
