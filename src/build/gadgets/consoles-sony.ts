// Home consoles in matt black. Places are read off photographs of all four corners, set against each machine's own published size.
import { port } from "../ports.ts";
import { own } from "../ports-own.ts";
import { atDepth, atHeight, bar, circle, dots, facing, type Gadget, grid, place, type Point, pushed, roundRect, sheet, skin, solid } from "../solid.ts";
import { hdmiSocket, mainsSocket, netSocket, seam, slats } from "./parts.ts";
import { printed } from "./printed.ts";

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
    return runs.flatMap(([a, b]) => {
      const outline: Point[] = b === w ? [[a, -F], [w, -F], [w, F], [141, F], [141, -WALL], [a, -WALL]] : [[a, -F], [b, -F], [b, -WALL], [a, -WALL]];
      // the gap over it is dark up to a narrow lit edge
      const shade: Point[] = outline.map(([x, z]) => [Math.min(x, w - 0.9), Math.max(z, 0.9 - F)]);
      return [solid("console-rib", slab(outline, top(i) - THICK, top(i)), place(), { weight: 0.5, group: `plate ${i} ${a}` }), solid("hole", slab(shade, top(i), top(i) + 0.1), place(), { weight: 0, only: "mesh" })];
    });
  };
  const card = (x: number) => [
    pushed("console-cinder", roundRect(42.6, 9.4, 0.5, 1), 2, 0.3, front(x, 61.6, -5), { weight: 0.5, plain: true }),
    ...printed("pad-grey", "MEMORY CARD", 2.1, front(x, 60, -3), { wide: 22 }),
    ...printed("pad-grey", x < -80 ? "1" : "2", 2.7, front(x, top(1) - THICK / 2)),
    ...own(roundRect(40, 2.6, 0.4, 1), front(x, 64, -2.9), { pins: [8], weight: 0, only: "mesh" }),
  ];
  const pads = (x: number) =>
    [-12.4, 0, 12.4].flatMap((dx) => [
      pushed("console-cinder", roundRect(11.4, 6.6, 2.6, 3), 3, 0.3, front(x + dx, 46.8, -5), { weight: 0.5, plain: true }),
      dots("hole", 0.9, [[-3.5, 0, 3.5].map((p): Point => [p, 0])], front(x + dx, 46.8, -1.9), { seg: 8, only: "mesh" }),
    ]);
  return {
    pieces: [
      // the box under the slab, its left side flush
      solid("console-cinder", slab(rect(-w, 122.2, BACK, WALL), 0, 39), place(), { weight: 1.4 }),
      sheet("console-blue", roundRect(38, 24, 0.8, 1), low(-127, 15.4), { weight: 0.7 }),
      ...[23.4, 14].flatMap((y) => [
        sheet("steel", roundRect(14, 5.8, 0.5, 1), low(-135, y), { weight: 0.5, lift: 0.1 }),
        ...port("usb-a", low(-135, y)),
      ]),
      ...own(roundRect(7.4, 5, 0.6, 1), low(-118.4, 21.4), { pins: [4], weight: 0.5, lift: 0.1 }),
      ...Array.from({ length: 4 }, (_, j) => slats("hole", 14, 13.7, 12.6, 2.6, 0, low(1, 8 + j * 4.1), { group: "grille", weight: 0 })),
      // the slab: its core, then its plates from the lowest up
      solid("hole", slab([[-w, -WALL], [-145, -WALL], [-145, -84], [143, -84], [143, F], [-w, F]], 38.6, H - 2), place(), { weight: 0.8, only: "mesh" }),
      solid("console-cinder", slab(rect(-w, 143, BACK, WALL), 38.6, H - 2), place(), { weight: 0.8, only: "drawing", plain: true }),
      ...plate(5, []),
      ...pads(-107.8),
      ...pads(-55.5),
      ...plate(4, [[-129.4, -86.6], [-77.2, -34.6], [129.2, 140.4]]),
      ...plate(3, [[-6.8, -6.2], [122.8, 123.4]]),
      ...card(-108.4),
      ...card(-56),
      ...plate(2, [[-130.4, -86.6], [-78, -34], [-6.8, -6.2], [122.8, 123.4]]),
      ...plate(1, [[129.2, 140.4]]),
      ...printed("pad-grey", "MagicGate", 1.8, front(-82.2, top(1) - THICK / 2), { wide: 18 }),
      ...[..."SONY"].flatMap((letter, i) => printed("console-white", letter, 4, front(145, top(i + 1) - THICK / 2), { wide: 2.8, turn: -90, weight: 0.15 })),
      ...printed("pad-mint", "RESET", 1.5, front(134.8, 65.4, 1.4), { wide: 7.5 }),
      ...([[68.6, "pcb-green"], [46.8, "pcb-blue"]] as const).flatMap(([y, ink]) => [
        pushed("console-soot", roundRect(10.6, 10.4, 0.4, 1), 10, 0.3, front(134.8, y, -8.6), { weight: 0.6, plain: true }),
        sheet(ink, circle(1.5, 14), front(134.8, y, 1.5), { weight: 0 }),
      ]),
      solid("console-slab", skin([atHeight(roundRect(2 * w, 2 * F, 0.5, 1), H - THICK), atHeight(roundRect(2 * w, 2 * F, 0.5, 1), H - 0.5), atHeight(roundRect(2 * w - 1, 2 * F - 1, 0.4, 1), H)], 20), place(), { weight: 1.4, line: slab(rect(-w, w, BACK, F), H - THICK, H) }),
      ...printed("rubber-grey", "PlayStation 2", 6.2, facing.top(-5, H, -7), { wide: 61, turn: -90 }),
      // four pads to stand it on its left side, and the line between the two halves
      ...[-74, 57.6].flatMap((z) => [9, 64].map((y) => pushed("rubber", roundRect(7, 11.4, 2.4, 3), 1.6, 0.4, facing.left(-w, y, z), { weight: 0.5 }))),
      seam([[-F, 37.4], [WALL, 37.4]], 0.5, facing.left(-w, 0, 0), { weight: 0.4 }),
      // the back: a dark label, the bay's door, the fan behind its bars, the switch, the mains and the picture sockets
      seam([[-147, 40], [-147, 74.4], [145, 74.4], [145, 3]], 0.5, back(0, 0), { weight: 0, only: "mesh" }),
      sheet("plastic-grey", roundRect(128, 25, 0.6, 1), back(66, 58.6), { weight: 0.4 }),
      sheet("hole", roundRect(129.6, 38.6, 1.4, 2), back(54, 22.2), { weight: 0 }),
      pushed("console-cinder", roundRect(128, 37, 1, 2), 0.8, 0.3, back(54, 22.2), { weight: 0.7 }),
      sheet("hole", roundRect(65, 57, 0.6, 1), back(-49.8, 41.6), { weight: 0.6 }),
      ...Array.from({ length: 10 }, (_, i) => bar("console-rib", 65, 2.5, 1, 0.2, back(-49.8, 16.4 + i * 5.6), { weight: 0.3, group: "fan" })),
      sheet("steel", roundRect(29.6, 33, 1, 2), back(-113, 57), { weight: 0.5, lift: 0.08 }),
      sheet("console-soot", roundRect(28.4, 31.8, 0.8, 2), back(-113, 57), { weight: 0, lift: 0.14 }),
      sheet("hole", roundRect(21, 14.6, 0.8, 2), back(-114, 63.6), { weight: 0.4, lift: 0.2 }),
      solid("console-cinder", skin([atDepth(roundRect(18.6, 12.4, 0.4, 1), 0), [[9.3, -6.2, 0.6], [9.3, 6.2, 0.6], [-9.3, 6.2, 2.4], [-9.3, -6.2, 2.4]].flatMap(([x, y, z]) => [[x, y, z], [x, y, z]] as [number, number, number][])]), back(-114, 63.6, 0.2), { weight: 0.4, only: "mesh" }),
      ...mainsSocket(back(-112.4, 47.6, 0.16)),
      sheet("steel", roundRect(23, 10.6, 1, 2), back(-125.4, 12.8), { weight: 0.5 }),
      ...own(roundRect(20.6, 8.2, 0.6, 2), back(-125.4, 12.8), { pins: [12], weight: 0, lift: 0.12 }),
      ...port("toslink", back(-96, 14.6).multiply(place(0, 0, 0.14))),
      sheet("hole", circle(1.6, 14), back(-109.7, 25.2), { weight: 0.3 }),
      ...grid(2, 2, 220, 140).flatMap((row) => row.map(([x, z]) => sheet("rubber", circle(6, 16), facing.bottom(x - 14, 0, z - 9), { weight: 0, only: "mesh" as const }))),
    ],
    prints: [{ id: "top", at: [0, H + 0.2, 0], turn: [-90, 0, 0], w: 200, h: 90 }],
  };
}

/**
 * The console of 2013: 305 by 274 by 53 mm. Two thin layers with a deep gap round them, cut as one slanting block, so that the front leans back and the back leans out; one slit across both parts the
 * gloss left third from the matt rest.
 */
export function ps4(): Gadget {
  const w = 152.4;
  const LEAN = 34 / 53.1;
  const turn = (Math.atan(LEAN) * 180) / Math.PI;
  const [fore, aft] = [(y: number) => 137.1 - y * LEAN, (y: number) => -103.1 - y * LEAN];
  const block = (x0: number, x1: number, y0: number, y1: number, by = 0) => skin([y0, y1].map((y) => atHeight(rect(x0, x1, aft(y) + by, fore(y) - by), y)), 20);
  const back = (x: number, y: number) => facing.back(x, y, aft(y)).multiply(place(0, 0, 0, turn));
  const [LOW, HIGH] = [22.7, 30.8];
  const SLIT = -33.5;
  const window = (x0: number, x1: number, y: number, mat: "hole" | "console-grey" | "plastic-char" = "hole") => sheet(mat, roundRect(x1 - x0, 16.6, 1.4, 2), back((x0 + x1) / 2, y), { weight: 0.3, group: "windows" });
  const row = (from: number, to: number, count: number) => Array.from({ length: count }, (_, i) => [from + ((to - from) * i) / count + 1, from + ((to - from) * (i + 1)) / count - 1] as const);
  const [UP, DOWN] = [41.8, 11.5];
  return {
    pieces: [
      solid("hole", block(-147, 147, 1, 52, 5), place(), { only: "mesh" }),
      // the two layers, each in two parts
      solid("console-coal", block(-w, SLIT - 1, 0, LOW), place(), { weight: 1.2 }),
      solid("console-coal", block(SLIT + 1, w, 0, LOW), place(), { weight: 1.2 }),
      solid("hole", block(-147, 147, LOW, HIGH, 5), place(), { weight: 0.5, plain: true, only: "drawing" }),
      // the gap is black to its edge, so its floor is too
      solid("hole", block(-w + 1, w - 1, LOW, LOW + 0.2, 1), place(), { only: "mesh" }),
      // the disc slot and the two sockets deep in the gap
      sheet("plastic-char", roundRect(118, 1.6, 0.6, 1), facing.front(-60, 25.6, 115), { weight: 0.3 }),
      ...[27, 53].flatMap((x) => [
        sheet("steel", roundRect(14.4, 6, 0.4, 1), facing.front(x, 26.8, 115), { weight: 0.4, lift: 0.08 }),
        ...port("usb-a", facing.front(x, 26.8, 115)),
      ]),
      solid("plastic-gloss", block(-w, SLIT - 1, HIGH, 53.1), place(), { weight: 1.2 }),
      solid("console-coal", block(SLIT + 1, w, HIGH, 53.1), place(), { weight: 1.2 }),
      // the back: a row of windows in each layer, some with sockets in them, and pale rubber squares at their ends
      ...[[135, 147], [121.5, 132], ...row(-147, -37, 8)].map(([a, b]) => window(a, b, UP)),
      window(98.5, 119.5, UP, "plastic-char"),
      ...[[80, 96.5], [69.6, 78], [45, 67.6], [17.6, 43], [-6, 15.6]].map(([a, b]) => window(a, b, UP)),
      window(-28, -10, UP, "console-grey"),
      ...[window(133, 143.6, DOWN), window(106, 131, DOWN)],
      ...row(-8, 104, 8).map(([a, b]) => window(a, b, DOWN)),
      ...row(-131, -37, 7).map(([a, b]) => window(a, b, DOWN)),
      ...[[145.4, 151], [-28, -10], [-149, -133]].map(([a, b]) => window(a, b, DOWN, "console-grey")),
      sheet("plastic-char", roundRect(8, 8, 1, 2), back(88, UP), { weight: 0.3, lift: 0.12, only: "mesh" }),
      ...hdmiSocket(back(56.4, UP).multiply(place(0, 0, 0.1))),
      ...netSocket(back(30, UP).multiply(place(0, 0, 0.1))),
      sheet("steel", roundRect(13, 9.6, 1, 2), back(4.6, UP), { weight: 0.3, lift: 0.12, only: "mesh" }),
      ...own(roundRect(11.4, 8, 0.8, 2), back(4.6, UP), { pins: [6], weight: 0, lift: 0.18, only: "mesh" }),
      ...mainsSocket(back(118.4, DOWN).multiply(place(0, 0, 0.1))),
      ...[-110, 110].flatMap((x) => [-80, 100].map((z) => sheet("rubber", circle(8, 18), facing.bottom(x, 0, z), { weight: 0, only: "mesh" as const }))),
    ],
    prints: [{ id: "front", at: [100, 42, fore(42) + 0.3], turn: [-turn, 0, 0], w: 60, h: 14 }],
  };
}
