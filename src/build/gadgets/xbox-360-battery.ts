// The white AA holder. The two cells go in from the player's end.
// The contact strip at the other end bridges the cells. Size and travel estimated.
import type { DeviceState } from "../../moving.ts";
import type { Lay } from "../placing.ts";
import type { Gadget, Piece, Point } from "../solid.ts";
import { loadCells } from "./bays.ts";
import { bar, circle, facing, place, pushed, rod, roundRect, sheet, solid, wire } from "../solid.ts";
import { layer, plate } from "./flat-shell.ts";
import { body } from "./pocket-parts.ts";

const white = "unit-white";
const detail = { only: "mesh", weight: 0 } as const;
const sides = [-1, 1] as const;
const mouth = sides.map(side => circle(7.3, 18, side * 7.75, 9));
const shell: Point[] = [[-17, 9], [-16, 4], [-14, 1.5], [-11, 0.4], [-7, 0], [7, 0], [11, 0.4], [14, 1.5], [16, 4], [17, 9], [16.2, 10.5], [15.9, 18.8], [-15.9, 18.8], [-16.2, 10.5]];
const latch = roundRect(14, 5.6, 2.6, 4);

export function aaHolder(_lay?: Lay, state?: DeviceState): Gadget {
  return holder(false, state);
}

export function holder(mounted: boolean, state?: DeviceState): Gadget {
  const pieces: Piece[] = [
    body(white, shell, -24, 24, { holes: mouth, front: 0.5, back: 0.5 }, place(), detail),
    // When fitted the spring lip hides the two cell openings. Draw the
    // outer cover as one continuous surface behind the grip.
    ...mounted ? [
      sheet(white, roundRect(33, 18.5, 6, 4), facing.front(0, 9.25, 24), { only: "drawing", weight: 0.9 }),
    ] : [
      body(white, shell, -25.4, 24, {}, place(), { only: "drawing", weight: 0.9, crease: 180, plain: true }),
      ...mouth.map(points => sheet("hole", points, facing.front(0, 0, 24.1), { only: "drawing", weight: 0.7, lift: 0 })),
      ...sides.map(side => sheet("stick-steel", roundRect(1.3, 5.9, 0.3), facing.front(6.2 * side, 6.3, 24.2), { only: "drawing", weight: 0.3 })),
    ],
    body(white, shell, -25.4, -24, { holes: [plate(-7.4, 3.4, 7.4, 9.8, 2.9)] }, place(), detail),
    sheet("hole", roundRect(15.2, 6.8, 3.3), facing.back(0, 6.6, -25.4), { ...detail, lift: 0.06 }),
    pushed(white, latch, 2.4, 0.65, facing.back(0, 6.6, -25.1), { press: { names: ["release"], travel: 0.8 } }, 2),
    bar("pad-ash", 8, 1.4, 3, 0, facing.back(0, 17, -24), detail),
    bar("stick-steel", 22, 4, 0.8, 0, facing.front(0, 9, -23.9), detail),
    // Retaining rails and the small inspection hole between the two cells.
    solid(white, layer(roundRect(31.8, 46, 1.4), 0, 0.7, [roundRect(3.8, 5.4, 0.4)]), facing.top(0, 18.6, -0.8), detail),
    sheet("hole", roundRect(3.7, 5.3, 0.4), facing.top(0, 18.81, -0.8), { lift: 0.04, weight: 0.3, only: "mesh" }),
    ...sides.map(side => sheet("unit-shade", circle(7.3, 18), facing.front(side * 7.75, 9, -23.95), detail)),
    ...sides.flatMap(side => [
      bar(white, 1.2, 39, 1.1, 0, facing.top(side * 15.9, 18.7, -3), detail),
      bar("stick-steel", 3.6, 4, 1.1, 0, facing.front(side * 7.75, 9, -23), detail),
      bar("stick-steel", 1.2, 6.2, 6, 0, facing.front(side * 6.2, 6.3, 16), detail),
    ]),
  ];
  const cells: Gadget = { pieces: [] };
  if (mounted) loadCells(cells, "xbox-360-controller", state, [0, 0, -11]);
  else loadCells(cells, "xbox-360-aa-holder", state);
  return { pieces: [...pieces, ...cells.pieces.map((p) => mounted ? { ...p, ...detail } : p)] };
}

export function batteryBay(covered: boolean): Piece[] {
  // The spring ends face the AA cells. Four separate contacts in the
  // floor serve the rechargeable pack. The printed label is omitted.
  const floor = facing.bottom(0, 18.7, -11);
  return [
    sheet("game-white-shade", roundRect(34, 53, 2), floor, { ...detail, lift: 0.1 }),
    solid(white, layer(roundRect(38, 58, 3), 0, 11, [roundRect(34.5, 54, 1.5)]), floor, detail),
    ...covered ? [] : [sheet(white, roundRect(38, 11, 2, 3), facing.front(0, 13.2, 18), { only: "drawing", weight: 0.55 })],
    sheet("hole", roundRect(11, 7, 0.6), facing.bottom(0, 18.4, -1), { ...detail, lift: 0.05 }),
    sheet("hole", roundRect(10, 2, 0.4), facing.bottom(0, 18.4, -36), { ...detail, lift: 0.05 }),
    sheet("hole", circle(1.9, 12), facing.bottom(0, 18.4, 5.9), detail),
    ...[-3.6, -1.2, 1.2, 3.6].map(x => sheet("pad-gold", roundRect(1.25, 4.8, 0.25, 1), facing.bottom(x, 18.3, -1), { ...detail, lift: 0 })),
    sheet("pcb-green", roundRect(32, 8.5, 0.2, 1), facing.bottom(0, 18.45, 11), { ...detail, lift: 0 }),
    // A short lip cups the ends of the cells at the front.
    bar(white, 34, 15, 1.3, 0, facing.front(0, 10.5, 16), detail),
    ...sides.flatMap(side => [
      rod("stick-steel", 4.5, 1.4, place(side * 7.75, 9, 15, 90), detail),
      wire("stick-steel", Array.from({ length: 22 }, (_, i) => {
        const a = i * Math.PI / 3;
        return [side * 7.75 + 3.8 * Math.cos(a), 9 + 3.8 * Math.sin(a), 14.5 - i * 0.06];
      }), 0.52, detail, 24, 5),
    ]),
  ];
}
