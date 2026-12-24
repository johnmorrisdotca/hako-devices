// Home consoles in matt black. Places are read off photographs of all four corners, set against each machine's own published size.
import { atDepth, atHeight, bar, circle, dots, facing, type Gadget, grid, place, type Point, pushed, roundRect, sheet, skin, solid } from "../solid.ts";
import { mainsSocket, seam, slats } from "./parts.ts";

/** A box between two corners seen from above, from one height to another, its upper edge eased by `ease`. */
const slab = (outline: readonly Point[], y0: number, y1: number) => skin([atHeight(outline, y0), atHeight(outline, y1)], 30);
const rect = (x0: number, x1: number, z0: number, z1: number): Point[] => [[x1, -z1], [x1, -z0], [x0, -z0], [x0, -z1]];

/**
 * The first shape of the console of 2000: 302 by 183 by 79 mm. A slab of six thin plates that run round its front and right side, on a narrower box set back under it; card slots and controller
 * sockets between the plates on the left, two small keys on the right, a blue panel and a long grille below.
 */
export function ps2(): Gadget {
  const [w, F, H] = [151.1, 91.5, 78.7];
  const BACK = -F;
  const WALL = 73;
  const PITCH = 7.35;
  const THICK = 3.6;
  const front = (x: number, y: number, out = 0) => facing.front(x, y, F + out);
  const low = (x: number, y: number, out = 0) => facing.front(x, y, WALL + out);
  const back = (x: number, y: number, out = 0) => facing.back(x, y, BACK - out);
  const top = (i: number) => H - i * PITCH;
  // a plate goes along the front and turns down the right side; some are cut where a slot or a key sits
  const plate = (i: number, cuts: readonly Point[]) => {
    const ends = [-w, ...cuts.flat(), w];
    const runs = Array.from({ length: ends.length / 2 }, (_, k) => [ends[2 * k], ends[2 * k + 1]] as const);
    return runs.map(([a, b]) => {
      const outline: Point[] = b === w ? [[a, -F], [w, -F], [w, F], [141, F], [141, -WALL], [a, -WALL]] : [[a, -F], [b, -F], [b, -WALL], [a, -WALL]];
      return solid("plastic-black", slab(outline, top(i) - THICK, top(i)), place(), { weight: 0.5, group: `plate ${i} ${a}` });
    });
  };
  const card = (x: number) => [
    pushed("plastic-char", roundRect(42.6, 9.4, 0.5, 1), 2, 0.3, front(x, 61.6, -5), { weight: 0.5, plain: true }),
    sheet("hole", roundRect(40, 2.6, 0.4, 1), front(x, 64, -2.9), { weight: 0, only: "mesh" }),
  ];
  const pads = (x: number) =>
    [-12.4, 0, 12.4].flatMap((dx) => [
      pushed("plastic-char", roundRect(11.4, 6.6, 2.6, 3), 3, 0.3, front(x + dx, 46.8, -5), { weight: 0.5, plain: true }),
      dots("hole", 0.9, [[-3.5, 0, 3.5].map((p): Point => [p, 0])], front(x + dx, 46.8, -1.9), { seg: 8, only: "mesh" }),
    ]);
  return {
    pieces: [
      // the box under the slab, its left side flush
      solid("plastic-black", slab(rect(-w, 122.2, BACK, WALL), 0, 39), place(), { weight: 1.4 }),
      sheet("console-blue", roundRect(38, 24, 0.8, 1), low(-127, 15.4), { weight: 0.7 }),
      ...[23.4, 14].flatMap((y) => [
        sheet("steel", roundRect(14, 5.8, 0.5, 1), low(-135, y), { weight: 0.5, lift: 0.1 }),
        sheet("hole", roundRect(12.8, 4.6, 0.3, 1), low(-135, y), { weight: 0, lift: 0.16 }),
      ]),
      sheet("hole", roundRect(7.4, 5, 0.6, 1), low(-118.4, 21.4), { weight: 0.5, lift: 0.1 }),
      ...Array.from({ length: 4 }, (_, j) => slats("hole", 14, 13.7, 12.6, 2.6, 0, low(1, 8 + j * 4.1), { group: "grille", weight: 0 })),
      // the slab: its core, then its plates from the lowest up
      solid("plastic-black", slab([[-w, -WALL], [-145, -WALL], [-145, -84], [143, -84], [143, F], [-w, F]], 38.6, H - 2), place(), { weight: 0.8, only: "mesh" }),
      solid("plastic-char", slab(rect(-w, 143, BACK, WALL), 38.6, H - 2), place(), { weight: 0.8, only: "drawing", plain: true }),
      ...plate(5, []),
      ...pads(-107.8),
      ...pads(-55.5),
      ...plate(4, [[-129.4, -86.6], [-77.2, -34.6], [129.2, 140.4]]),
      ...plate(3, [[-6.8, -6.2], [122.8, 123.4]]),
      ...card(-108.4),
      ...card(-56),
      ...plate(2, [[-130.4, -86.6], [-78, -34], [-6.8, -6.2], [122.8, 123.4]]),
      ...plate(1, [[129.2, 140.4]]),
      ...([[68.6, "pcb-green"], [46.8, "pcb-blue"]] as const).flatMap(([y, ink]) => [
        pushed("plastic-black", roundRect(10.6, 10.4, 0.4, 1), 10, 0.3, front(134.8, y, -8.6), { weight: 0.6, plain: true }),
        sheet(ink, circle(1.5, 14), front(134.8, y, 1.5), { weight: 0 }),
      ]),
      solid("plastic-black", skin([atHeight(roundRect(2 * w, 2 * F, 0.5, 1), H - THICK), atHeight(roundRect(2 * w, 2 * F, 0.5, 1), H - 0.5), atHeight(roundRect(2 * w - 1, 2 * F - 1, 0.4, 1), H)], 20), place(), { weight: 1.4, line: slab(rect(-w, w, BACK, F), H - THICK, H) }),
      // four pads to stand it on its left side, and the line between the two halves
      ...[-74, 57.6].flatMap((z) => [9, 64].map((y) => pushed("rubber", roundRect(7, 11.4, 2.4, 3), 1.6, 0.4, facing.left(-w, y, z), { weight: 0.5 }))),
      seam([[-F, 37.4], [WALL, 37.4]], 0.5, facing.left(-w, 0, 0), { weight: 0.4 }),
      // the back: a dark label, the bay's door, the fan behind its bars, the switch, the mains and the picture sockets
      seam([[-147, 40], [-147, 74.4], [145, 74.4], [145, 3]], 0.5, back(0, 0), { weight: 0, only: "mesh" }),
      sheet("plastic-grey", roundRect(128, 25, 0.6, 1), back(66, 58.6), { weight: 0.4 }),
      sheet("hole", roundRect(129.6, 38.6, 1.4, 2), back(54, 22.2), { weight: 0 }),
      pushed("plastic-char", roundRect(128, 37, 1, 2), 0.8, 0.3, back(54, 22.2), { weight: 0.7 }),
      sheet("hole", roundRect(65, 57, 0.6, 1), back(-49.8, 41.6), { weight: 0.6 }),
      ...Array.from({ length: 10 }, (_, i) => bar("plastic-char", 65, 2.5, 1, 0.2, back(-49.8, 16.4 + i * 5.6), { weight: 0.3, group: "fan" })),
      sheet("steel", roundRect(29.6, 33, 1, 2), back(-113, 57), { weight: 0.5, lift: 0.08 }),
      sheet("plastic-black", roundRect(28.4, 31.8, 0.8, 2), back(-113, 57), { weight: 0, lift: 0.14 }),
      sheet("hole", roundRect(21, 14.6, 0.8, 2), back(-114, 63.6), { weight: 0.4, lift: 0.2 }),
      solid("plastic-char", skin([atDepth(roundRect(18.6, 12.4, 0.4, 1), 0), [[9.3, -6.2, 0.6], [9.3, 6.2, 0.6], [-9.3, 6.2, 2.4], [-9.3, -6.2, 2.4]].flatMap(([x, y, z]) => [[x, y, z], [x, y, z]] as [number, number, number][])]), back(-114, 63.6, 0.2), { weight: 0.4, only: "mesh" }),
      ...mainsSocket(back(-112.4, 47.6, 0.16)),
      sheet("steel", roundRect(23, 10.6, 1, 2), back(-125.4, 12.8), { weight: 0.5 }),
      sheet("hole", roundRect(20.6, 8.2, 0.6, 2), back(-125.4, 12.8), { weight: 0, lift: 0.12 }),
      sheet("plastic-grey", roundRect(16, 2.4, 0.2, 1), back(-125.4, 13.4), { weight: 0, lift: 0.18 }),
      sheet("hole", roundRect(10.4, 11, 0.8, 2), back(-96, 14.6), { weight: 0.5 }),
      sheet("plastic-char", roundRect(7.4, 8, 0.6, 2), back(-96, 14.6), { weight: 0, lift: 0.12 }),
      sheet("hole", circle(1.6, 14), back(-109.7, 25.2), { weight: 0.3 }),
      ...grid(2, 2, 220, 140).flatMap((row) => row.map(([x, z]) => sheet("rubber", circle(6, 16), facing.bottom(x - 14, 0, z - 9), { weight: 0, only: "mesh" as const }))),
    ],
    prints: [{ id: "top", at: [0, H + 0.2, 0], turn: [-90, 0, 0], w: 200, h: 90 }],
  };
}
