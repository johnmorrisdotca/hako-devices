// Handhelds that open like a book, lying open on the table: the half with the keys flat, the lid leaning back on its hinge.
import type { Material } from "../kit.ts";
import { atDepth, atHeight, bar, circle, dots, facing, type Gadget, inset, moveAll, type Piece, place, type Point, pushed, rod, roundRect, sheet, skin, solid, stood, stud } from "../solid.ts";
import { corners, key, pad } from "./handhelds.ts";
import { seam } from "./parts.ts";

/** Cut a notch out of the lower edge of an outline made by `corners` with the same `seg`. */
const notched = (points: readonly Point[], seg: number, x0: number, x1: number, y: number): Point[] => {
  const cut = 3 * (seg + 1);
  const low = points[cut - 1][1];
  return [...points.slice(0, cut), [x0, low], [x0, y], [x1, y], [x1, low], ...points.slice(cut)];
};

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
    sheet("hole", roundRect(58, 5.4, 0.4, 1), facing.front(0, 3.7, 32), { weight: 0.4 }),
    sheet("hole", roundRect(11, 2.6, 0.5, 1), facing.front(-45, 4.4, 39.6), { weight: 0.4 }),
    pushed("plastic-grey", roundRect(3.4, 1.8, 0.4, 1), 1, 0.3, facing.front(-44, 4.4, 39.6), { weight: 0.4 }),
    sheet("hole", roundRect(5, 3.4, 0.4, 1), facing.front(44.4, 4.2, 39.6), { weight: 0.4 }),
    sheet("hole", circle(1.8, 18), facing.front(51.4, 4.2, 39.6), { weight: 0.4 }),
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
    ...[[56.6, 5], [48.6, -3.3], [64.4, -3.4], [56.6, -11.4]].flatMap(([x, y]) => key("case-ink", 3.6, wing(x, y), 1.5)),
    sheet("hole", roundRect(11.8, 5.6, 0.5, 1), wing(-54.3, 18.1), { weight: 0, only: "mesh" }),
    pushed("case-ink", roundRect(10.8, 4.6, 0.4, 1), 1.2, 0.4, wing(-54.3, 18.1), { weight: 0.6 }),
    ...[-1, 1].flatMap((s) => {
      const [x0, x1] = [-4.3, 4.3];
      const cap = (by: number) => corners(x0 - by, x1 + by, -2.1 - by, 2.1 + by, s < 0 ? [0.4, 2, 2, 0.4] : [2, 0.4, 0.4, 2], 3);
      return [sheet("hole", cap(0.5), wing(56.7 + s * 5.7, 18.6), { weight: 0, only: "mesh" as const }), pushed("case-ink", cap(0), 1.2, 0.4, wing(56.7 + s * 5.7, 18.6), { weight: 0.6 })];
    }),
    ...[-31.3, 27.4, 30.9].map((x) => sheet("hole", roundRect(1.3, 4, 0.5, 2), place(x, 15.45, 37.6, -67), { weight: 0.4, lift: 0.15 })),
    // the underside: the battery's door, the label, screws, feet and the bay of the pen
    seam([[-63, 38], [-29.6, 38], [-29.6, 14], [-32.6, 14], [-32.6, 8], [-29.6, 8], [-29.6, -10], [-63, -10], [-63, 38]].map(([x, z]): Point => [x, z]), 0.4, facing.bottom(0, 0, 0), { weight: 0.5 }),
    sheet("plastic-char", roundRect(53, 32, 0.6, 1), facing.bottom(2.4, 0, 3.6), { weight: 0.4 }),
    ...[[-30.4, 11], [59, 33], [64, -4], [-46, -23]].map(([x, z]) => sheet("hole", circle(1.7, 16), facing.bottom(x, 0, z), { weight: 0.4 })),
    ...[[-46, 34.6], [43, 34.6], [-54, -15], [53, -15]].map(([x, z]) => pushed("rubber", roundRect(3.4, 3.4, 0.6, 1), 0.4, 0.1, facing.bottom(x, 0.1, z), { weight: 0.4 })),
    sheet("hole", roundRect(5, 26, 2.4, 4), facing.bottom(36, 0, -25), { weight: 0.5 }),
    // the sockets behind
    sheet("hole", roundRect(34, 4, 0.5, 1), facing.back(-0.7, 3.7, -41), { weight: 0.5 }),
    sheet("hole", roundRect(9.4, 4.4, 0.6, 1), facing.back(-30, 3.7, -41), { weight: 0.5 }),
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
