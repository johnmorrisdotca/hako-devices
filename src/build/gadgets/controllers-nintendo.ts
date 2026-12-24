// The controllers of the Japanese and American consoles of the eighties and the early nineties. Faces are traced from photographs taken straight from above, heights measured from slanted ones.
import { atDepth, atHeight, bar, circle, dots, facing, type Gadget, inset, moveAll, type Piece, place, type Point, pushed, roundRect, sheet, skin, solid, stud, trailing } from "../solid.ts";
import { arms, button, cord, dpad, letter, roundCross } from "./controllers.ts";
import { seam } from "./parts.ts";

/** The plug of the first American console, its shoulder at z = 0, its nose towards +Z: seven round sockets in a nose with two cut corners, a ribbed grip and a neck. */
const nesPlug = (at: ReturnType<typeof place>): Piece[] => {
  const nose: Point[] = [[4.8, -8.2], [4.8, 8.2], [-1.4, 8.2], [-5, 4.6], [-5, -4.6], [-1.4, -8.2]];
  const rib = (side: number, i: number) => bar("rubber", 11.6, 0.8, 1.3, 0, place(0, side * 10.5, -3.6 - i * 2.2), { weight: 0.2, group: `ribs${side}`, only: side > 0 ? undefined : "mesh" });
  return moveAll(at, [
    solid("rubber", skin([atDepth(roundRect(10.4, 12, 1.4, 2), -32), atDepth(roundRect(10.4, 12, 1.4, 2), -19), atDepth(roundRect(14.6, 21, 1.6, 2), -15.4), atDepth(roundRect(14.6, 21, 1.6, 2), -0.6), atDepth(roundRect(13.4, 19.8, 1.2, 2), 0)], 30), place(), { weight: 0.9 }),
    pushed("rubber", roundRect(12.6, 14.6, 2, 2), 2, 0.5, place(0, 0, -33), { weight: 0.6 }, 1),
    ...[1, -1].flatMap((side) => Array.from({ length: 6 }, (_, i) => rib(side, i))),
    ...[1, -1].map((side) => sheet("hole", roundRect(5.4, 7, 0, 1).map(([x, y]): Point => [x, y]), (side > 0 ? facing.right : facing.left)(side * 5.2, 0, -25.6), { weight: 0, only: "mesh" })),
    pushed("rubber", nose, 11, 0.5, place(), { weight: 0.8 }, 1),
    sheet("hole", inset(nose, 1), place(0, 0, 11), { weight: 0 }),
    ...[[2.2, [-5.4, -1.8, 1.8, 5.4]], [-2.2, [-3.6, 0, 3.6]]].flatMap(([x, ys]) => (ys as number[]).map((y) => stud("plastic-char", 1.5, 0.4, 0.1, place(x as number, y, 11), { weight: 0, only: "mesh" }, 14))),
    dots("hole", 0.8, [[-5.4, -1.8, 1.8, 5.4].map((y): Point => [2.2, y]), [-3.6, 0, 3.6].map((y): Point => [-2.2, y])], place(0, 0, 11.45), { seg: 10, only: "mesh" }),
  ]);
};

/** The flat brick of 1985: 123.4 by 53.2 by 17.5 mm, a dark plate with four grey stripes, the cross at the left, two red buttons in white squares at the right. */
export function nesController(): Gadget {
  const [W, D, H, PART] = [123.4, 53.2, 17.5, 6.6];
  const ring = ([y, by]: readonly [number, number]) => atHeight(inset(roundRect(W, D, 2.2, 3), by), y);
  const top = (x: number, y: number, out = 0) => facing.top(x, H + out, -y);
  const under = (x: number, y: number) => facing.bottom(x, 0, y);
  const strip = (y0: number, y1: number, r: readonly [number, number]) => {
    const outline: Point[] = [...roundRect(34.6, 2 * r[0] + 1, r[0], 3).slice(0, 8).map(([x, y]): Point => [x, y - r[0] - 0.5 + y1]), ...roundRect(34.6, 2 * r[1] + 1, r[1], 3).slice(8).map(([x, y]): Point => [x, y + r[1] + 0.5 + y0])];
    return sheet("console-mist", outline, top(-4.7, 0), { weight: 0.3, lift: 0.1 });
  };
  const arrow: Point[] = [[-1.4, 0], [-1.4, 2.2], [-2.6, 2.2], [0, 4.8], [2.6, 2.2], [1.4, 2.2], [1.4, 0], [-1.4, 0]];
  const [px, py] = [-39.9, -4.9];
  const pieces: Piece[] = [
    ...trailing([...nesPlug(place(-24, 11, -76, 0, 180, 0)), cord("rubber", [[-26.2, 9, -20], [-26.2, 9, -29], [-25.4, 9.6, -35], [-24, 10.9, -42], [-24, 11, -45]], 2.1)]),
    solid("console-silver", skin([[0, 0.9], [0.3, 0.25], [0.9, 0], [PART - 0.15, 0]].map((r) => ring(r as [number, number])), 45), place(), { weight: 1.4, line: skin([ring([0, 0]), ring([PART - 0.15, 0])]) }),
    solid("hole", skin([ring([PART - 0.3, 0.35]), ring([PART + 0.3, 0.35])], 30, [false, false]), place(), { weight: 0, only: "mesh" }),
    solid("console-silver", skin([[PART + 0.15, 0], [H - 1.3, 0], [H - 0.4, 0.4], [H, 1.3]].map((r) => ring(r as [number, number])), 45), place(), { weight: 1.4, line: skin([ring([PART + 0.15, 0]), ring([H, 0])]) }),
    // the plate with its stripes
    sheet("plate-ink", roundRect(116, 40.7, 1, 3), top(0, -2.55), { weight: 0.6 }),
    seam([...roundRect(116, 40.7, 1, 3), [58, -19.35]], 0.35, top(0, -2.55, 0.02), { mat: "console-stone", weight: 0, only: "mesh" }),
    strip(12, 17.8, [0.01, 1.2]),
    strip(4.4, 10.2, [1.2, 1.2]),
    strip(-3.2, 2.6, [1.2, 1.2]),
    strip(-22.9, -19.6, [1.2, 0.01]),
    letter("button-red", "SELECT", 1.9, 0.42, top(-12.4, -0.3, 0.1), { step: 2.5 }),
    letter("button-red", "START", 1.9, 0.42, top(4.8, -0.3, 0.1), { step: 2.6 }),
    // the cross
    pushed("console-silver", roundCross(24.6, 10.7, 1.3), 0.6, 0.25, top(px, py), { weight: 0.5 }, 1),
    ...dpad("bezel", 20.2, 6.9, 2.9, top(px, py, 0.6), { dimple: 2.3, dip: 1 }),
    ...[0, 90, 180, 270].map((a) => seam(arrow, 0.25, top(px, py, 3.95).multiply(place(0, 0, 0, 0, 0, a)).multiply(place(0, 4.4, 0)), { mat: "plastic-grey", weight: 0, only: "mesh", press: arms() })),
    // select and start in their tray
    pushed("console-silver", roundRect(34.2, 12.4, 1.6, 3), 0.6, 0.25, top(-4.4, -10.9), { weight: 0.5 }, 1),
    seam([...roundRect(30.4, 9.2, 0.6, 1), [15.2, 4]], 0.5, top(-4.3, -10.9, 0.6), { mat: "console-stone", weight: 0.2 }),
    ...[-12.5, 3.45].flatMap((x, i) => [
      sheet("hole", roundRect(10.6, 4.7, 2.35, 4), top(x, -11, 0.6), { weight: 0, lift: 0.08, only: "mesh" }),
      pushed("console-ash", roundRect(9.8, 3.9, 1.95, 5), 1.5, 0.5, top(x, -11, 0.6), { weight: 0.6, press: { names: [i ? "start" : "select"], travel: 1 } }, 2),
    ]),
    // the two round buttons and their letters
    ...[24.95, 41.05].flatMap((x, i) => [
      pushed("console-silver", roundRect(13.7, 13.7, 1.1, 3), 0.6, 0.25, top(x + 0.1, -10.95), { weight: 0.5 }, 1),
      ...button(i ? "a" : "b", 1.6, "button-red", 5.35, 3.2, top(x, -11.1, 0.6), { dome: -0.4, edge: 0.6 }),
      letter("button-red", i ? "A" : "B", 2.5, 0.62, top(i ? 46.6 : 30.7, -20.75, 0.12), { weight: 0.35 }),
    ]),
    // behind: the ring the cord comes out of, and the notch over it
    stud("console-silver", 4.6, 0.3, 0.1, facing.back(-26.2, 9.4, -D / 2), { weight: 0.4 }, 24),
    sheet("hole", circle(3, 20), facing.back(-26.2, 9.2, -D / 2 - 0.3), { weight: 0, only: "mesh" }),
    seam([[-2.6, 0.2], [-2.6, -1.8], [2.6, -1.8], [2.6, 0.2]], 0.3, top(-26.4, D / 2 - 0.4), { mat: "console-stone", weight: 0.2, only: "mesh" }),
    // underneath: six screws, a sunk field and a round mark
    ...[-53.6, 0, 53.6].flatMap((x) => [19, -17.4].flatMap((y) => [sheet("hole", circle(2.7, 20), under(x, -y), { weight: 0, only: "mesh" }), sheet("steel", circle(1.5, 12), under(x, -y), { weight: 0, lift: 0.1, only: "mesh" })])),
    seam([...roundRect(54, 15.4, 0.4, 1), [27, 7]], 0.5, under(-31.4, -2), { mat: "console-stone", weight: 0, only: "mesh" }),
    seam([...circle(2.3, 20), [2.3, 0]], 0.4, under(0, -1.8), { mat: "console-stone", weight: 0, only: "mesh" }),
  ];
  return { pieces, prints: [{ id: "front", at: [35, H + 0.2, -7.8], turn: [-90, 0, 0], w: 36, h: 7 }] };
}
