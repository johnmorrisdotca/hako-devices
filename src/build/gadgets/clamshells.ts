// Handhelds that open like a book, lying open on the table: the half with the keys flat, the lid leaning back on its hinge.
import { own } from "../ports-own.ts";
import type { Material } from "../kit.ts";
import { atDepth, atHeight, bar, circle, dots, facing, type Gadget, inset, moveAll, type Piece, place, type Point, pushed, rod, roundRect, sheet, skin, solid, stood, stud } from "../solid.ts";
import { crossOf } from "./consoles-early.ts";
import { corners, key, pad } from "./handhelds.ts";
import { seam } from "./parts.ts";
import { earphones } from "../bore.ts";

/** Cut a notch out of the lower edge of an outline made by `corners` with the same `seg`. */
const notched = (points: readonly Point[], seg: number, x0: number, x1: number, y: number): Point[] => {
  const cut = 3 * (seg + 1);
  const low = points[cut - 1][1];
  return [...points.slice(0, cut), [x0, low], [x0, y], [x1, y], [x1, low], ...points.slice(cut)];
};

/** The four keys from the back round to the front, the direction pad and the round pad above it. */
const FOUR = ["x", "y", "a", "b"] as const;
const ARMS = { names: ["up", "down", "left", "right"], travel: 0.8 };
const SLIDE = { names: ["pad-up", "pad-down", "pad-left", "pad-right"], travel: 1 };
/** The first one of 2004, in silver: 148.7 by 84.7 by 28.9 mm shut, opened to its last stop. */
export function nintendoDs(): Gadget {
  const shell: Material = "case-silver";
  const [TOP, AXIS, REAR] = [17.1, 22, -34.6];
  // places on the lower half and on the lid are read off a photograph straight from the front, from the middle of each screen
  const top = (x: number, y: number, up = 0) => facing.top(x, TOP + up, -y - 3.65);
  const wing = (x: number, y: number) => top(x, y, -0.7);
  const inner = (x: number, y: number, out = 0) => place(x, y + 36.2, 4.6 + out);
  const plan = corners(-73, 73, -42.35, 35.65, [5, 5, 12, 12], 6);
  const front = (p: Point) => Math.min(1, Math.max(0, (-28 - p[1]) / 10));
  const ring = (y: number, side: number, ahead: number) => atHeight(inset(plan, (p) => side + (ahead - side) * front(p)), y);
  const belly = notched(corners(-70.4, 70.4, -39.6, 34.6, [6, 6, 11, 11], 5), 5, -30, 30, -32);
  const lid = (seg: number) => notched(corners(-71, 71, -2.8, 72.2, [6, 6, 6, 6], seg), seg, -33.4, 32, 4.6).map(([x, y]): Point => [Math.abs(x) > 40 ? x * (1 - 0.02 * (y / 72)) : x, y]);
  const rim = (n: number, by: number) => atDepth(inset(lid(5), (p) => (Math.abs(p[0]) < 40 && p[1] < 9 ? Math.min(by, 0.6) : by)), n);
  const holes = [-10.6, -15.2, -19.8, -24.4].map((y) => Array.from({ length: 7 }, (_, i): Point => [41.5 + 3.43 * i, y]));
  const lying = (x0: number, x1: number, r: number) => rod(shell, r, x1 - x0, place((x0 + x1) / 2, AXIS, REAR, 0, 0, 90), { only: "mesh" }, 24);
  const cover: Piece[] = [
    solid(shell, skin([rim(-6.4, 5), rim(-5.7, 2.4), rim(-3.8, 0.6), rim(-1.4, 0), rim(2.6, 0.2), rim(3.9, 1.1), rim(4.6, 3)], 50), place(), { weight: 1.5, line: skin([atDepth(lid(3), -6), atDepth(lid(3), 4.6)], 30) }),
    sheet("bezel", roundRect(70.6, 56.8, 1, 2), inner(-0.2, -0.5), { weight: 0.8 }),
    sheet("hole", roundRect(62.6, 47.4, 0.3, 1), inner(0, 0, 0.06), { weight: 0.5 }),
    sheet("lcd-dark", roundRect(61.4, 46, 0.2, 1), inner(0, -0.4, 0.12), { weight: 0 }),
    ...[-45, 45].flatMap((x) => [pushed(shell, roundRect(3.8, 3.8, 0.7, 2), 0.9, 0.4, inner(x, 30.6), { weight: 0.5 }), sheet("console-mist", roundRect(3.6, 3.6, 0.5, 2), inner(x, -30.8), { weight: 0.4 })]),
    ...[1, -1].map((s) => dots("hole", 0.5, holes.map((row) => row.map(([x, y]): Point => [s * x, y])), inner(0, 0, 0.04), { seg: 10 })),
    ...[1, -1].map((s) => seam([[s * 39.4, -0.5], [s * 41, 69.8]], 0.5, place(0, 0, -6.4, 0, 180), { weight: 0.5 })),
  ];
  const pieces: Piece[] = [
    // the black half below: open in front for the wide slot, with a step behind for the sockets
    bar("case-ink", 84, 6.6, 8, 1, place(-3, 3.6, -37), { weight: 0.6 }),
    stood("case-ink", belly, 7, 2, place(), { weight: 1 }),
    ...own(roundRect(58, 5.4, 0.4, 1), facing.front(0, 3.7, 32), { pins: [24], deep: 8, weight: 0.4 }),
    sheet("hole", roundRect(11, 2.6, 0.5, 1), facing.front(-45, 4.4, 39.6), { weight: 0.4 }),
    pushed("plastic-grey", roundRect(3.4, 1.8, 0.4, 1), 1, 0.3, facing.front(-44, 4.4, 39.6), { weight: 0.4 }),
    ...own(roundRect(5, 3.4, 0.4, 1), facing.front(44.4, 4.2, 39.6), { pins: [4], weight: 0.4 }),
    earphones(sheet("hole", circle(1.8, 18), facing.front(51.4, 4.2, 39.6), { weight: 0.4 })),
    // the silver half with its keys
    bar(shell, 66, 10, 8, 1.2, place(-0.7, 11.8, -37.4), { weight: 0.6 }),
    ...[1, -1].map((s) => {
      const outer: Point[] = [[74.35, 13.5], ...Array.from({ length: 6 }, (_, i): Point => [67.35 + 7 * Math.cos((Math.PI * i) / 10), 30.6 + 7 * Math.sin((Math.PI * i) / 10)]), [47, 37.2], [47, 31], [70, 31], [70, 13.5]];
      return stood("case-ink", s > 0 ? outer : outer.map(([x, y]): Point => [-x, y]).reverse(), 9.4, 1, place(0, 4.4, 0), { weight: 0.8 });
    }),
    solid(shell, skin([ring(6.4, 1.2, 1.2), ring(7.2, 0.2, 0.2), ring(11.6, 0, 0), ring(14, 0.7, 1.6), ring(15.6, 2.2, 5), ring(TOP - 0.7, 3.6, 9.4)], 50), place(), { weight: 1.5, line: skin([ring(6.6, 0.4, 0.4), ring(12.6, 0, 0), ring(TOP - 0.7, 3, 8)], 30) }),
    pushed(shell, [[40.4, -34], [40.4, 25.6], [68, 25.6], [68, 29], [-68, 29], [-68, 25.6], [-40.4, 25.6], [-40.4, -34]], 0.7, 0.4, wing(0, 0), { weight: 0.6 }),
    ...[1, -1].map((s) => seam([[s * 69, 25.2], [s * 40.8, 25.2], [s * 40.8, -34]], 0.5, wing(0, 0), { weight: 0.5 })),
    seam([...roundRect(71, 59.6, 0.6, 1), [35.5, 29.2]], 0.4, top(0, -4.4), { weight: 0.3 }),
    sheet("hole", roundRect(63, 47.5, 0.4, 1), top(0, 0, 0.04), { weight: 0.7 }),
    sheet("lcd-dark", roundRect(62, 46.3, 0.3, 1), top(0, -0.3, 0.1), { weight: 0 }),
    ...pad("case-ink", 22, 7.6, wing(-54.3, -4)),
    ...[[56.6, 5], [48.6, -3.3], [64.4, -3.4], [56.6, -11.4]].flatMap(([x, y], i) => key(FOUR[i], "case-ink", 3.6, wing(x, y), 1.5)),
    sheet("hole", roundRect(11.8, 5.6, 0.5, 1), wing(-54.3, 18.1), { weight: 0, only: "mesh" }),
    pushed("case-ink", roundRect(10.8, 4.6, 0.4, 1), 1.2, 0.4, wing(-54.3, 18.1), { weight: 0.6, press: { names: ["power"], travel: 0.7 } }),
    ...[-1, 1].flatMap((s) => {
      const [x0, x1] = [-4.3, 4.3];
      const cap = (by: number) => corners(x0 - by, x1 + by, -2.1 - by, 2.1 + by, s < 0 ? [0.4, 2, 2, 0.4] : [2, 0.4, 0.4, 2], 3);
      return [sheet("hole", cap(0.5), wing(56.7 + s * 5.7, 18.6), { weight: 0, only: "mesh" as const }), pushed("case-ink", cap(0), 1.2, 0.4, wing(56.7 + s * 5.7, 18.6), { weight: 0.6, press: { names: [s < 0 ? "select" : "start"], travel: 0.7 } })];
    }),
    ...[-31.3, 27.4, 30.9].map((x) => sheet("hole", roundRect(1.3, 4, 0.5, 2), place(x, 15.45, 37.6, -67), { weight: 0.4, lift: 0.15 })),
    // the underside: the battery's door, the label, screws, feet and the bay of the pen
    seam([[-63, 38], [-29.6, 38], [-29.6, 14], [-32.6, 14], [-32.6, 8], [-29.6, 8], [-29.6, -10], [-63, -10], [-63, 38]].map(([x, z]): Point => [x, z]), 0.4, facing.bottom(0, 0, 0), { weight: 0.5 }),
    sheet("plastic-char", roundRect(53, 32, 0.6, 1), facing.bottom(2.4, 0, 3.6), { weight: 0.4 }),
    ...[[-30.4, 11], [59, 33], [64, -4], [-46, -23]].map(([x, z]) => sheet("hole", circle(1.7, 16), facing.bottom(x, 0, z), { weight: 0.4 })),
    ...[[-46, 34.6], [43, 34.6], [-54, -15], [53, -15]].map(([x, z]) => pushed("rubber", roundRect(3.4, 3.4, 0.6, 1), 0.4, 0.1, facing.bottom(x, 0.1, z), { weight: 0.4 })),
    sheet("hole", roundRect(5, 26, 2.4, 4), facing.bottom(36, 0, -25), { weight: 0.5 }),
    // the sockets behind
    ...own(roundRect(34, 4, 0.5, 1), facing.back(-0.7, 3.7, -41), { pins: [12], weight: 0.5 }),
    ...own(roundRect(9.4, 4.4, 0.6, 1), facing.back(-30, 3.7, -41), { pins: [4], weight: 0.5 }),
    sheet("hole", roundRect(3, 2.6, 0.4, 1), facing.back(25, 3.9, -41), { weight: 0.4 }),
    stud("plastic-grey", 1.9, 0.8, 0.3, facing.back(33, 3.7, -41), { weight: 0.4 }, 18),
    ...moveAll(place(0, AXIS, REAR, -65), cover),
    // the hinge
    ...[[-33, -28.7], [26.7, 31.5], [0.1, 21.4]].map(([x0, x1]) => bar(shell, x1 - x0, AXIS - 12, 4.4, 0.5, place((x0 + x1) / 2, (AXIS + 12) / 2, REAR + 2.7), { only: "mesh" })),
    rod(shell, 4.5, 64.5, place(-0.75, AXIS, REAR, 0, 0, 90), { weight: 0.7, only: "drawing" }),
    rod("hole", 3.9, 64, place(-0.75, AXIS, REAR, 0, 0, 90), { only: "mesh" }),
    lying(-33, -28.7, 4.9),
    lying(-28.2, -0.4, 4.5),
    lying(0.1, 21.4, 4.5),
    lying(21.9, 26.2, 4.5),
    lying(26.7, 31.5, 4.9),
  ];
  return { pieces: moveAll(place(0, 0, 31), pieces), prints: [{ id: "front", at: [0, TOP + 0.3, 57.6], turn: [-90, 0, 0], w: 30, h: 4 }] };
}

/** The first 3DS of 2011, in aqua blue: 134 by 74 by 21 mm shut, opened to its last stop. */
export function nintendo3ds(): Gadget {
  const [deep, pale]: Material[] = ["console-aqua", "console-lagoon"];
  const [TOP, AXIS, REAR] = [11, 16.5, -32.2];
  // both faces are read off a photograph straight from the front, from the middle of each screen; K makes its width the published one
  const K = 1.025;
  const top = (x: number, y: number, up = 0) => facing.top(x * K, TOP + up, 1.2 - y * K);
  const inner = (x: number, y: number, out = 0) => place(x * K, (y + 31.5) * K, 4.8 + out);
  const plan = corners(-64.8, 64.8, -37, 35.6, [3, 3, 5.5, 5.5], 5);
  const ring = (y: number, by: number) => atHeight(inset(plan, by), y);
  const lid = corners(-65, 65, 6.4, 69.2, [7, 7, 0.8, 0.8], 6);
  const rim = (n: number, by: number) => atDepth(inset(lid, (p) => (p[1] < 9 ? Math.min(by, 0.3) : by)), n);
  const cap = (s: number): Piece[] => [
    bar(deep, 13, 8, 10, 1.4, place(s * 59.9, 12.6, REAR - 0.2), { only: "mesh" }),
    stud(deep, 5.5, 13.4, 1.8, s > 0 ? facing.right(53.6, AXIS, REAR) : facing.left(-53.6, AXIS, REAR), { weight: 0.7 }, 28),
  ];
  const cross = crossOf(17, 5.8);
  const cover: Piece[] = [
    solid(deep, skin([rim(-5.5, 5), rim(-4.4, 2), rim(-3.2, 0.3), rim(-2.4, 0), rim(3.6, 0), rim(4.4, 0.4), rim(4.8, 1)], 45), place(), { weight: 1.5, line: skin([rim(-4.4, 0), rim(4.8, 0)], 30) }),
    bar(deep, 106.6, 9, 9, 1, place(0, 3.6, -0.7), { only: "mesh" }),
    sheet("bezel", corners(-61.2 * K, 61.2 * K, 0, 60, [5.6, 5.6, 0.6, 0.6], 6), place(0, 7, 4.8), { weight: 0.8 }),
    sheet("lcd-dark", roundRect(78, 47, 0.4, 1), inner(0, 0, 0.06), { weight: 0.7 }),
    sheet("console-mist", circle(2.2, 22), inner(0, 30.2, 0.06), { weight: 0.5 }),
    sheet("hole", circle(1, 14), inner(0, 30.2, 0.12), { weight: 0, only: "mesh" }),
    ...[-51.2, 51.2].map((x) => dots("hole", 0.62, [[[-3.1, 0], [0, 0], [3.1, 0]], [[0, 3.1]], [[0, -3.1]]], inner(x, 5, 0.1), { seg: 12 })),
    ...[-62, 62].map((x) => sheet("rubber", roundRect(1.4, 8, 0.4, 1), inner(x, 25, 0.1), { weight: 0.3 })),
    pushed("steel", roundRect(2, 5.8, 0.5, 2), 0.9, 0.3, inner(63, -11.8), { weight: 0.5 }),
    sheet("steel", roundRect(2.2, 5.8, 0.4, 1), place(65, (31.5 - 11.8) * K, 2.6, 0, 90, 0), { weight: 0.4 }),
    ...[-17.5, 17.5].flatMap((x) => [sheet("bezel", circle(3, 24), place(x, 61.4, -5.5, 0, 180), { weight: 0.5 }), sheet("console-mist", circle(1.3, 16), place(x, 61.4, -5.5, 0, 180), { weight: 0, lift: 0.12 })]),
  ];
  const corner: Point[] = [[66.9, 21], ...Array.from({ length: 5 }, (_, i): Point => [62.3 + 4.6 * Math.cos((Math.PI * i) / 8), 32.8 + 4.6 * Math.sin((Math.PI * i) / 8)]), [45, 37.4], [45, 32], [62, 32], [62, 21]];
  const pieces: Piece[] = [
    solid(pale, skin([ring(0, 2.6), ring(0.5, 1), ring(1.8, 0), ring(4.8, -0.5), ring(5.6, 0)], 45), place(), { weight: 1.2, line: skin([ring(0, 0), ring(5.4, -0.4)], 30) }),
    // behind: a grey strip with the sockets, the slot in its middle, and a key at each corner
    bar("console-mist", 89.6, 8.8, 6, 0.6, place(0, 4.9, -34.2), { weight: 0.6 }),
    ...[1, -1].map((s) => stood(pale, s > 0 ? corner : corner.map(([x, y]): Point => [-x, y]).reverse(), 8.4, 1, place(0, 0.8, 0), { weight: 0.8 })),
    ...own(roundRect(34, 5, 0.6, 1), facing.back(0, 4.6, -37.2), { pins: [12], weight: 0.5 }),
    ...own(roundRect(8, 4, 0.8, 1), facing.back(30, 4.6, -37.2), { pins: [4], weight: 0.5 }),
    ...[36.4, 23.8, 41.4, -41.6].map((x) => sheet("hole", roundRect(2.4, 2.4, 0.4, 1), facing.back(x, 4.6, -37.2), { weight: 0.4 })),
    sheet("hole", roundRect(4, 8, 1.2, 2), facing.back(-24.4, 5, -37.2), { weight: 0.4 }),
    sheet("bezel", roundRect(10, 5, 0.6, 1), facing.back(-33.6, 4.8, -37.2), { weight: 0.4 }),
    solid(deep, skin([ring(5.6, 0.7), ring(6.2, 0.2), ring(9.4, 0), ring(10.5, 0.5), ring(TOP, 1.6)], 45), place(), { weight: 1.5, line: skin([ring(5.8, 0.2), ring(TOP, 0.6)], 30) }),
    // the plate round the lower screen, with the strip of the three flat keys under it
    pushed(deep, corners(-33.8 * K, 33.8 * K, -33 * K, 26.2 * K, [1.6, 1.6, 1.6, 1.6], 3), 0.6, 0.3, top(0, 0), { weight: 0.7 }),
    seam([[-32.9, -24.8], [32.9, -24.8]].map(([x, y]): Point => [x * K, y * K]), 0.5, top(0, 0, 0.6), { weight: 0.5 }),
    seam([...corners(-34.9, 34.9, -34.1, 27.1, [2, 2, 2, 2], 3), [34.9, 25.1]], 0.5, top(0, 0), { weight: 0, only: "mesh" }),
    sheet("hole", roundRect(63.4, 47.6, 0.4, 1), top(0, 0, 0.62), { weight: 0.6 }),
    sheet("lcd-dark", roundRect(62.2, 46.4, 0.3, 1), top(0, -0.3, 0.7), { weight: 0 }),
    // the round pad in its ring, the cross, the four keys and the power key
    seam([...circle(11.3, 40), [11.3, 0]], 0.7, top(-48.3, 9.2), { weight: 0.6 }),
    sheet("hole", circle(7.9, 32), top(-48.3, 9.2), { weight: 0, only: "mesh" }),
    stud("console-silver", 7.1, 2.2, 0.9, top(-48.3, 9.2), { weight: 0.8, press: SLIDE }, 32),
    seam([...circle(5.4, 28), [5.4, 0]], 0.25, top(-48.3, 9.2, 2.2), { weight: 0.3, only: "mesh", press: SLIDE }),
    sheet("hole", crossOf(18, 6.8), top(-48.3, -14.7), { weight: 0, only: "mesh" }),
    pushed(deep, cross, 1.5, 0.6, top(-48.3, -14.7), { weight: 0.7, press: ARMS }),
    ...[[0, 5.6], [0, -5.6]].map(([x, y]) => sheet("plastic-white", roundRect(0.6, 3.4, 0.1, 1), top(-48.3 + x, -14.7 + y, 1.5), { weight: 0, only: "mesh", press: ARMS })),
    ...[-5.6, 5.6].map((x) => sheet("plastic-white", roundRect(3.4, 0.6, 0.1, 1), top(-48.3 + x, -14.7, 1.5), { weight: 0, only: "mesh", press: ARMS })),
    ...[[48.1, 14.8], [40.9, 7.6], [55.4, 7.6], [48.2, 0.3]].flatMap(([x, y], i) => key(FOUR[i], deep, 3.7, top(x, y), 1.5)),
    sheet("hole", roundRect(6.2, 6.2, 0.9, 2), top(39.9, -25.8), { weight: 0, only: "mesh" }),
    pushed(deep, roundRect(5.4, 5.4, 0.7, 2), 0.7, 0.3, top(39.9, -25.8), { weight: 0.6, press: { names: ["power"], travel: 0.5 } }),
    sheet("hole", circle(0.6, 10), top(27.7, -32.2, 0.6), { weight: 0, only: "mesh" }),
    // the front: the socket for the headphones, two lights, two small slots
    stud("plastic-black", 3.3, 1.4, 0.3, facing.front(0, 5.6, 36.3), { weight: 0.6 }, 26),
    sheet("steel", circle(2.3, 20), facing.front(0, 5.6, 37.7), { weight: 0.4 }),
    earphones(sheet("hole", circle(1.75, 18), facing.front(0, 5.6, 37.7), { weight: 0, lift: 0.12 })),
    ...[-59.6, 59.6].map((x) => sheet("hole", roundRect(3, 1.4, 0.2, 1), facing.front(x, 7.6, 37), { weight: 0.3 })),
    ...[44, 54].map((x) => sheet("console-mist", roundRect(1.8, 1.2, 0.3, 1), facing.front(x, 7.8, 37), { weight: 0.3 })),
    // the two edges: the loudness slide and the card's door on the left, the switch on the right
    sheet("hole", roundRect(13, 2.4, 0.4, 1), facing.left(-64.8, 8, -8), { weight: 0.4 }),
    pushed(deep, roundRect(3.4, 1.8, 0.3, 1), 0.8, 0.3, facing.left(-64.8, 8, -10.4), { weight: 0.4 }),
    seam([[-12, 5], [-12, 1], [13, 1], [13, 5]], 0.4, facing.left(-65.3, 0, 13), { weight: 0.4 }),
    sheet("hole", roundRect(8, 2.2, 0.4, 1), facing.right(64.8, 8, -4), { weight: 0.4 }),
    pushed(deep, roundRect(3.4, 1.6, 0.3, 1), 0.8, 0.3, facing.right(64.8, 8, -2.4), { weight: 0.4 }),
    // the underside: its plate, the grey strip that dips for the card, six screws
    ...[-57.6, 57.6].map((x) => seam([[x, -29], [x, 34]], 0.4, facing.bottom(0, 0, 0), { weight: 0.4 })),
    sheet("console-mist", [[-44, -36], [44, -36], [44, -31], [14, -31], [9, -28.4], [-9, -28.4], [-14, -31], [-44, -31]], facing.bottom(0, 0, 0), { weight: 0.5 }),
    ...[[-52, -30], [-38, -28], [38, -28], [52, -30], [-60.6, 31], [60.6, 31]].map(([x, z]) => sheet("hole", circle(1.5, 16), facing.bottom(x, 0, z), { weight: 0.4 })),
    ...moveAll(place(0, AXIS, REAR, -65), cover),
    ...[-1, 1].flatMap(cap),
    rod(deep, 5.3, 106.8, place(0, AXIS, REAR, 0, 0, 90), { weight: 0.8 }, 28),
  ];
  return { pieces: moveAll(place(0, 0, 28), pieces), prints: [{ id: "front", at: [0, TOP + 0.9, 58.6], turn: [-90, 0, 0], w: 40, h: 4 }] };
}
