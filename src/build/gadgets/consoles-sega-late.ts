// The smaller Mega Drive / Genesis bodies of 1993 and 1998. No page states their sizes: they are judged from photographs against the 118 mm cartridge.
import { filleted } from "../forms.ts";
import type { Material } from "../kit.ts";
import { atHeight, bar, circle, dots, facing, type Gadget, inset, type Piece, place, type Point, pushed, roundRect, sheet, skin, solid, stood } from "../solid.ts";
import { slats } from "./parts.ts";

const BODY: Material = "console-coal";
const press = (name: string, travel: number) => ({ weight: 0.7, group: "buttons", press: { names: [name], travel } });
const ninePin = (at: ReturnType<typeof place>): Piece[] => [
  sheet("plastic-gloss", [[-12, 5.8], [12, 5.8], [10, -5.8], [-10, -5.8]], at, { weight: 0.5, lift: 0.1 }),
  sheet("hole", [[-9.4, 4.4], [9.4, 4.4], [7.6, -4.4], [-7.6, -4.4]], at, { weight: 0.5, lift: 0.2 }),
  dots("steel", 0.55, [[-5.4, -2.7, 0, 2.7, 5.4].map((u): Point => [u, 1.5]), [-4.1, -1.4, 1.4, 4.1].map((u): Point => [u, -1.5])], at.clone().multiply(place(0, 0, 0.4)), { only: "mesh" }),
];
const jack = (at: ReturnType<typeof place>): Piece[] => [sheet("plastic-gloss", circle(6.4, 24), at, { weight: 0.5, lift: 0.2 }), sheet("hole", circle(4.2, 20), at, { weight: 0.3, lift: 0.3 }), sheet("steel", circle(1.2, 10), at, { weight: 0, lift: 0.4 })];
const oval = (a: number, b: number, n: number, seg = 56, x = 0, v = 0): Point[] => Array.from({ length: seg }, (_, k): Point => {
  const [c, s] = [Math.cos((2 * Math.PI * k) / seg), Math.sin((2 * Math.PI * k) / seg)];
  return [x + a * Math.sign(c) * Math.abs(c) ** (2 / n), v + b * Math.sign(s) * Math.abs(s) ** (2 / n)];
});

/** The second Mega Drive: a flat square with its front corners cut off, a round hump round the slot, ribs along the back and two long keys in one groove. About 220 by 212 by 56 mm. */
export function megaDriveTwo(): Gadget {
  // the plan as [x, back]: the front corners cut deep, the back ones a little
  const plan: Point[] = filleted([[-92, -106, 16], [92, -106, 16], [110, -68, 22], [110, 106, 16], [-110, 106, 16], [-110, -68, 22]], 8);
  const deck = 36;
  const top = (x: number, v: number, out = 0) => facing.top(x, deck + out, -v);
  const front = (x: number, y: number) => facing.front(x, y, 106);
  const back = (x: number, y: number) => facing.back(x, y, -106);
  const hump = (a: number, b: number, y: number) => atHeight(oval(a, b, 2.2, 96, 0, 34), y);
  return {
    pieces: [
      solid(BODY, skin([atHeight(inset(plan, 3), 0), atHeight(plan, 3), atHeight(plan, 24), atHeight(inset(plan, 2), 30), atHeight(inset(plan, 9), deck)], 28), place(), { weight: 1.6 }),
      // the round hump with the slot in it
      solid("plastic-char", skin([hump(100, 66, deck - 1), hump(99, 65, deck + 2), hump(96, 62, deck + 5.4), hump(91, 58, deck + 7.8), hump(84, 52, deck + 9)], 40), place(), { weight: 1.1 }),
      solid(BODY, skin([hump(72, 40, deck + 8.8), hump(70.6, 38.8, deck + 12.2), hump(68, 37, deck + 14)], 45), place(), { weight: 1 }),
      sheet("plastic-gloss", roundRect(132, 24, 11, 5), top(0, 36, 14.1), { weight: 0.6 }),
      sheet("hole", roundRect(122, 15, 2, 2), top(0, 36, 14.3), { weight: 0.8 }),
      // the maker's plate, without its name
      sheet("plastic-gloss", [[-27, -9], [27, -9], [24, 9], [-24, 9]], top(0, -37, 0.2), { weight: 0.6 }),
      // the groove with the power switch at the left and the reset key at the right
      sheet("hole", roundRect(150, 17, 8.4, 5), top(0, -68, 0.2), { weight: 0.8 }),
      pushed(BODY, roundRect(34, 11, 5.4, 4), 4.6, 1, top(-55, -68, -1.6), press("power", 1.6)),
      pushed(BODY, roundRect(34, 11, 5.4, 4), 4.6, 1, top(55, -68, -1.6), press("reset", 1.6)),
      ...[-4, 0, 4].map((u) => sheet("console-stone", roundRect(1.4, 10, 0.4, 1), top(u, -68, 0.4).multiply(place(0, 0, 0, 0, 0, -18)), { weight: 0.3 })),
      // the ribs along the back edge
      slats("hole", 39, 4.6, 2.2, 14, 0, top(0, 97, 0.2), { weight: 0.3 }),
      // the two controller sockets in front
      ...ninePin(front(-24, 13)),
      ...ninePin(front(22, 13)),
      // behind: the television's and the adapter's jacks in their recess
      sheet("plastic-black", roundRect(52, 20, 1, 1), back(36, 13), { weight: 0.6, lift: 0.1 }),
      ...jack(back(24, 13)),
      ...jack(back(48, 13)),
      sheet("hole", circle(1.6, 10), back(-4, 13), { weight: 0.3, lift: 0.2 }),
      // underneath: two runs of slots, the round cover and four long feet
      ...[52, -20].map((v) => slats("hole", 17, 5.6, 2.4, 20, 6, facing.bottom(-28, 0, -v), { weight: 0.3 })),
      sheet("plastic-char", circle(7, 20), facing.bottom(-4, 0, 6), { weight: 0.4, lift: 0.3 }),
      ...[[-86, 84], [86, 84], [-78, -80], [78, -80]].map(([x, v]) => stood("rubber", roundRect(24, 9, 3, 3), 2, 0.4, place(x, -1.8, -v), { weight: 0.4 })),
    ],
    prints: [{ id: "front", at: [0, deck + 0.3, 37], turn: [-90, 0, 0], w: 46, h: 13 }],
  };
}

/** The Genesis 3: a small cushion of a box, the slot across the back of a low dome, the power switch and the reset key on two dark plates. About 200 by 172 by 56 mm. */
export function genesisThree(): Gadget {
  const plan = oval(101, 87, 3.6, 96);
  const deck = 38;
  const top = (x: number, v: number, out = 0) => facing.top(x, deck + out, -v);
  const front = (x: number, y: number) => facing.front(x, y, 87);
  const at = (a: number, b: number, v: number, y: number) => atHeight(oval(a, b, 3, 96, 0, v), y);
  const plate = (side: number): Point[] => [[side * -20, -10], [side * 14, -16], [side * 22, 10], [side * -12, 15]];
  const anti = (points: Point[], side: number): Point[] => (side < 0 ? [...points].reverse() : points);
  return {
    pieces: [
      solid(BODY, skin([atHeight(inset(plan, 6), 0), atHeight(inset(plan, 1), 4), atHeight(plan, 14), atHeight(inset(plan, 1.6), 30), atHeight(inset(plan, 3.6), 33.6), atHeight(inset(plan, 7), 36), atHeight(inset(plan, 12), 37.5), atHeight(inset(plan, 18), deck)], 45), place(), { weight: 1.6 }),
      solid("hole", skin([atHeight(inset(plan, -0.2), 13.4), atHeight(inset(plan, -0.2), 14.2)], 30, [false, false]), place(), { weight: 0 }),
      // the dome at the back, the slot along it
      solid(BODY, skin([at(88, 40, 40, deck - 3), at(86, 38, 40, deck + 3), at(83, 34, 40, deck + 8), at(78, 29, 40.5, deck + 12), at(72, 24, 41, deck + 14)], 45), place(), { weight: 1.2 }),
      sheet("hole", roundRect(130, 17, 6, 4), top(0, 43, 14.2), { weight: 0.8 }),
      sheet("plastic-char", roundRect(120, 8, 2, 2), top(0, 43, 14.4), { weight: 0.4 }),
      sheet("console-stone", [[-6, 3], [6, 3], [0, -4]], top(0, 25, 14.2), { weight: 0.3 }),
      // the power switch on its plate at the left, the reset key with its three dots at the right
      sheet("plastic-gloss", anti(plate(1), 1), top(-66, -30, 0.3), { weight: 0.7 }),
      sheet("hole", roundRect(11, 22, 4, 3), top(-66, -28, 0.5), { weight: 0.5 }),
      pushed(BODY, roundRect(9, 13, 2, 2), 5, 1, top(-66, -32, 0.3), press("power", 1)),
      sheet("plastic-gloss", anti(plate(-1), -1), top(66, -30, 0.3), { weight: 0.7 }),
      pushed("plastic-char", [[-12, -8], [10, -11], [14, 7], [-8, 11]], 3, 1, top(66, -29, 0), press("reset", 1.4)),
      dots("console-silver", 1.3, [[[-3, 3], [3, 2], [0, -2.4]]], top(66, -29, 3.2), { only: "mesh" }),
      // the two controller sockets in front
      sheet("plastic-black", roundRect(70, 18, 4, 3), front(0, 15), { weight: 0.6, lift: 0.1 }),
      ...ninePin(front(-17, 15)),
      ...ninePin(front(17, 15)),
      // in the notch of the left side, towards the back: the television's and the adapter's jacks
      bar("hole", 3, 14, 36, 1, place(-99.5, 18, -24), { weight: 0.7 }),
      ...jack(facing.left(-101.1, 18, -15)),
      ...jack(facing.left(-101.1, 18, -33)),
      // no photograph shows the underside: it is left plain but for four feet
      ...[[-70, 56], [70, 56], [-70, -56], [70, -56]].map(([x, v]) => stood("rubber", circle(8, 18), 1.6, 0.4, place(x, -1.4, -v), { weight: 0.3 })),
      bar("plastic-gloss", 2, 8, 34, 0.5, place(101, 15, -10), { weight: 0.3 }),
    ],
    prints: [{ id: "front", at: [0, deck + 0.4, 12], turn: [-90, 0, 0], w: 80, h: 16 }],
  };
}

/** The Master System II: a grey cushion on a black foot, a black drum over the slot at the back, a round white key and a switch at the left. About 244 by 172 by 66 mm. */
export function masterSystemTwo(): Gadget {
  const plan: Point[] = [[-108, -86], [108, -86], [118, -80], [122, -60], [116, 66], [108, 80], [92, 86], [-92, 86], [-108, 80], [-116, 66], [-122, -60], [-118, -80]];
  const deck = 52;
  const top = (x: number, v: number, out = 0) => facing.top(x, deck + out, -v);
  const front = (x: number, y: number) => facing.front(x, y, 86);
  const back = (x: number, y: number) => facing.back(x, y, -86);
  const drum = (half: number): [number, number, number][][] => {
    // side view of the drum as [z, y], swept across
    const side: Point[] = [[-4, deck - 1], [-12, deck + 8], [-24, deck + 14], [-40, deck + 14], [-52, deck + 9], [-58, deck - 1]];
    return [-half, half].map((x) => side.map(([z, y]): [number, number, number] => [x, y, z]));
  };
  const comb = (x: number) => slats("hole", 8, 4.4, 1.9, 24, 0, place(x, deck + 0.1, -52, -90, 0, 0), { weight: 0.3 });
  return {
    pieces: [
      solid("plastic-black", skin([atHeight(inset(plan, 4), 0), atHeight(inset(plan, 1), 4), atHeight(plan, 24)], 30), place(), { weight: 1.4 }),
      solid("plastic-grey", skin([atHeight(plan, 24), atHeight(inset(plan, 1.6), 40), atHeight(inset(plan, 6), 49), atHeight(inset(plan, 15), deck)], 30), place(), { weight: 1.6 }),
      // the drum at the back, its black face and the maker's words as two bars
      solid("plastic-grey", skin(drum(72), 30), place(), { weight: 1.1 }),
      solid("plastic-gloss", skin(drum(64).map((ring, i) => ring.map(([x, y, z]): [number, number, number] => [x + (i ? 0.4 : -0.4), y + 0.8, z])), 30), place(), { weight: 0.8 }),
      sheet("console-white", roundRect(40, 6, 1, 1), facing.top(0, deck + 15.2, -38), { weight: 0.3 }),
      sheet("console-scarlet", roundRect(82, 6, 1, 1), facing.top(0, deck + 15.2, -27), { weight: 0.3 }),
      // the way in, seen as a slot behind the drum
      sheet("hole", roundRect(122, 14, 3, 3), facing.top(0, deck + 15.1, -45), { weight: 0.8 }),
      // the white key that halts the game, and the power switch
      sheet("hole", circle(15, 32), top(-88, 22, 0.1), { weight: 0.4 }),
      pushed("console-white", circle(13, 32), 4, 1.4, top(-88, 22, -0.6), press("pause", 1.2)),
      sheet("plastic-gloss", roundRect(36, 12, 6, 4), top(-92, -22, 0.2), { weight: 0.7 }),
      pushed("plastic-char", roundRect(17, 8, 2, 2), 4.6, 1, top(-86, -22, 0), press("power", 1)),
      sheet("console-white", roundRect(34, 6, 1, 1), top(76, -48, 0.2), { weight: 0.3 }),
      comb(-84),
      comb(84),
      // the two controller sockets in front, on the black
      sheet("plastic-gloss", roundRect(72, 17, 1, 1), front(0, 14), { weight: 0.6, lift: 0.1 }),
      ...ninePin(front(-18, 14)),
      ...ninePin(front(18, 14)),
      // behind: the switch of the channel, the television's and the adapter's jacks
      bar("plastic-char", 9, 7, 2, 0.5, place(-22, 32, -86), { weight: 0.5 }),
      ...jack(back(46, 32)),
      ...jack(back(72, 32)),
      slats("hole", 40, 4.6, 2.2, 6, 0, back(0, 8), { weight: 0.3 }),
      // no photograph shows the underside: it is left plain but for four feet
      ...[[-92, 66], [92, 66], [-92, -66], [92, -66]].map(([x, v]) => stood("rubber", circle(8, 18), 1.6, 0.4, place(x, -1.4, -v), { weight: 0.3 })),
    ],
    prints: [{ id: "front", at: [76, deck + 0.4, 62], turn: [-90, 0, 0], w: 44, h: 16 }],
  };
}
