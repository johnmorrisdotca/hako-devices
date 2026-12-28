// The two wide, low consoles that followed the SG-1000: the SG-1000 II of 1984 and the Mark III of 1985. They share a flat body with a cheek at each end; what is on the deck and on the walls differs.
import type { Material } from "../kit.ts";
import { across, bar, circle, dots, facing, type Gadget, type Piece, place, type Point, pushed, roundRect, sheet, skin, solid, stood } from "../solid.ts";
import { seam, slats } from "./parts.ts";

interface Wide {
  w: number;
  d: number;
  h: number;
  body: Material;
  cheek: Material;
}

/** A nine-pin socket, its wide side up, on a face. */
const ninePin = (at: ReturnType<typeof place>): Piece[] => [
  sheet("plastic-black", [[-9.6, 4.8], [9.6, 4.8], [7.8, -4.8], [-7.8, -4.8]], at, { weight: 0.6, lift: 0.16 }),
  dots("steel", 0.6, [[-5.4, -2.7, 0, 2.7, 5.4].map((u): Point => [u, 1.6]), [-4.1, -1.4, 1.4, 4.1].map((u): Point => [u, -1.6])], at.clone().multiply(place(0, 0, 0.4)), { only: "mesh" }),
];

/** The body: a tray, a deck that falls a little to the front, and the two cheeks that stand past it at the ends. `front` is how high the deck's front edge stands. */
function slab({ w, d, h, body, cheek }: Wide, front: number): Piece[] {
  const [a, b, lip] = [w / 2 - 13, d / 2, d / 2 - 9];
  // side view as [z, y]: the front wall, the slope back to the flat deck, the flat, the short bevel behind
  const deck: Point[] = [[lip, 2], [lip, front], [lip - 4, front + 3], [lip - 40, h - 4], [-b + 14, h - 4], [-b + 7, h - 11], [-b + 7, 2]];
  const side: Point[] = [[b, 0], [b, front - 3], [b - 5, front + 3], [b - 40, h], [-b + 12, h], [-b, h - 14], [-b, 0]];
  return [
    solid(body, skin([across(deck, -a), across(deck, a)], 30), place(), { weight: 1.4 }),
    ...[-1, 1].map((s) => solid(cheek, skin([across(side, s * a), across(side, s * (a + 9)), across(side.map(([z, y]): Point => [z * 0.985, y * 0.97]), s * (w / 2))].sort((p, q) => p[0][0] - q[0][0]), 30), place(), { weight: 1.2 })),
    // the comb along the back under the deck, and four feet: no photograph shows the underside
    slats("hole", Math.floor((2 * a - 16) / 5.4), 5.4, 2.2, 5.6, 0, facing.back(0, 5, -b + 7), { weight: 0.3 }),
    ...[[-a + 14, b - 20], [a - 14, b - 20], [-a + 14, -b + 22], [a - 14, -b + 22]].map(([x, z]) => stood("rubber", circle(6, 16), 1, 0.2, place(x, -0.8, z), { weight: 0.3 })),
  ];
}

const press = (name: string, travel: number) => ({ weight: 0.7, group: "buttons", press: { names: [name], travel } });

/** The Mark III: 318 by 145 by 52 mm. Vents and a black strip at the left, the card's slot and the cartridge's bay at the right, both controller sockets in front. */
export function markThree(): Gadget {
  const W: Wide = { w: 318, d: 145, h: 52, body: "console-white", cheek: "console-pale" };
  const [a, b, lip] = [W.w / 2 - 13, W.d / 2, W.d / 2 - 9];
  const top = (x: number, z: number, out = 0) => facing.top(x, W.h - 4 + out, z);
  const slope = (x: number, up: number) => place(x, 27, lip - 4, -69.4).multiply(place(0, up, 0));
  const back = (x: number, y: number) => facing.back(x, y, -b + 7);
  return {
    pieces: [
      ...slab(W, 24),
      // left: two rows of slots and the black strip before them, without its words
      ...[-47, -28].map((z) => slats("hole", 22, 5, 2.4, 15, 3, top(-88, z, 0.1), { weight: 0.4 })),
      sheet("plastic-black", roundRect(112, 11, 0.6, 1), top(-88, -8), { weight: 0.6, lift: 0.2 }),
      // right: the raised deck of the two bays
      pushed(W.body, roundRect(134, 74, 2, 2), 3, 0.8, top(62, -16, -0.4), { weight: 0.9 }),
      sheet("plastic-black", roundRect(114, 24, 1, 1), top(62, -38, 2.75), { weight: 0.7 }),
      sheet("hole", roundRect(108, 17, 0.6, 1), top(62, -38, 2.85), { weight: 0 }),
      // the silver plate, its black lines and the yellow key that halts the game
      sheet("console-stone", roundRect(128, 30, 1, 1), top(62, -5, 2.75), { weight: 0.6 }),
      sheet("plastic-black", roundRect(128, 6, 0, 1), top(62, -19, 2.85), { weight: 0.3 }),
      sheet("plastic-black", roundRect(128, 4, 0, 1), top(62, 9, 2.85), { weight: 0.3 }),
      pushed("button-yellow", roundRect(17, 8, 1, 2), 4, 0.8, top(28, -11, 2.8), press("pause", 1.2)),
      sheet("console-blue", roundRect(20, 5, 0.5, 1), top(108, 2, 2.95), { weight: 0.3 }),
      sheet("console-scarlet", roundRect(6, 3, 1, 2), top(112, -19, 2.95), { weight: 0.3 }),
      // the card's slot on the slope, between two shoulders
      sheet("hole", roundRect(60, 3, 0.8, 1), slope(62, 22), { weight: 0.8, lift: 0.3 }),
      ...[18, 106].map((x) => pushed(W.body, [[-9, -13], [9, -13], [5, 13], [-5, 13]], 3, 0.8, slope(x, 19), { weight: 0.7 })),
      // the front: the black band, the blank cover at the left and the two sockets at the right
      sheet("plastic-black", roundRect(2 * a, 7.4, 0, 1), facing.front(0, 19, lip), { weight: 0.6, lift: 0.14 }),
      seam([[-126, 2], [-126, 15], [-34, 15], [-34, 2]], 0.6, facing.front(0, 0, lip), { mat: "console-stone", weight: 0.5 }),
      ...[70, 112].flatMap((x) => [pushed(W.body, roundRect(25, 14, 1, 1), 1, 0.4, facing.front(x, 8.6, lip - 0.4), { weight: 0.5 }), ...ninePin(facing.front(x, 8.6, lip + 0.7))]),
      // behind: the television's round socket, the channel switch, the aerial jack, the adapter's jack and the rocker
      sheet("plastic-black", roundRect(21, 21, 1, 1), back(-6, 19), { weight: 0.6, lift: 0.2 }),
      sheet("hole", circle(7.6, 24), back(-6, 19), { weight: 0.5, lift: 0.3 }),
      dots("steel", 0.9, [[[-4, 1], [-3, -3], [0, -4.4], [3, -3], [4, 1], [1.8, 3.6], [-1.8, 3.6], [0, 0]]], back(-6, 19).multiply(place(0, 0, 0.4)), { only: "mesh" }),
      sheet("plastic-black", roundRect(8, 3.4, 0.5, 1), back(22, 17), { weight: 0.5, lift: 0.2 }),
      sheet("steel", circle(7.4, 24), back(44, 19), { weight: 0.6, lift: 0.2 }),
      sheet("console-scarlet", circle(4.6, 18), back(44, 19), { weight: 0, lift: 0.3 }),
      sheet("steel", circle(1.6, 10), back(44, 19), { weight: 0, lift: 0.4 }),
      sheet("plastic-black", roundRect(12, 12, 1, 1), back(92, 17), { weight: 0.5, lift: 0.2 }),
      sheet("hole", circle(3, 14), back(92, 17), { weight: 0.3, lift: 0.3 }),
      sheet("hole", roundRect(25, 12, 1, 1), back(118, 17), { weight: 0.5, lift: 0.2 }),
      pushed("plastic-black", roundRect(22, 9, 1.4, 2), 4, 1.2, back(118, 17).multiply(place(0, 0, 0, 0, -6, 0)), press("power", 1)),
    ],
    prints: [{ id: "front", at: [-60, 19, lip + 0.3], turn: [0, 0, 0], w: 110, h: 6 }],
  };
}

/** The SG-1000 II: the same kind of body, its vents along the back of the deck, one black frame round the cartridge's way in, and every socket behind. */
export function sg1000Two(): Gadget {
  const W: Wide = { w: 318, d: 145, h: 50, body: "console-pale", cheek: "console-pale" };
  const [a, b, lip] = [W.w / 2 - 13, W.d / 2, W.d / 2 - 9];
  const top = (x: number, z: number, out = 0) => facing.top(x, W.h - 4 + out, z);
  const back = (x: number, y: number) => facing.back(x, y, -b + 7);
  return {
    pieces: [
      ...slab(W, 23),
      slats("hole", 48, 5.6, 2.4, 17, 4, top(0, -47, 0.1), { weight: 0.4 }),
      // the black frame of the slot, and the yellow key at its front
      sheet("plastic-black", roundRect(130, 56, 2, 2), top(62, -7), { weight: 0.8, lift: 0.2 }),
      pushed("console-silver", roundRect(110, 28, 1.5, 2), 1.4, 0.5, top(62, -9, 0.3), { weight: 0.8 }),
      sheet("hole", roundRect(86, 12, 1, 1), top(62, -9, 1.8), { weight: 0.6 }),
      pushed("button-yellow", roundRect(17, 8, 1, 2), 3.6, 0.8, top(62, 15, 0.4), press("pause", 1.2)),
      // the blue word at the left, as a bar, and the slash beside it
      sheet("console-blue", roundRect(30, 8, 0.6, 1), top(-112, -22), { weight: 0.3, lift: 0.2 }),
      sheet("plastic-black", [[-2, -5], [1, -5], [3, 5], [0, 5]], top(-90, -22), { weight: 0.3, lift: 0.2 }),
      // the front band, the cover of the expansion and the dial that holds the case
      sheet("plastic-black", roundRect(2 * a, 7.4, 0, 1), facing.front(0, 18, lip), { weight: 0.6, lift: 0.14 }),
      seam([[-62, 2], [-62, 14], [110, 14], [110, 2]], 0.6, facing.front(0, 0, lip), { mat: "console-stone", weight: 0.5 }),
      sheet("hole", roundRect(17, 3.4, 1, 2), facing.front(100, 7, lip), { weight: 0.5, lift: 0.2 }),
      // behind: the adapter's jack, the two sockets for controllers, the television's jack and its switch
      sheet("plastic-black", roundRect(11, 11, 1, 1), back(-112, 17), { weight: 0.5, lift: 0.2 }),
      sheet("hole", circle(3, 14), back(-112, 17), { weight: 0.3, lift: 0.3 }),
      ...ninePin(back(-30, 16)),
      ...ninePin(back(12, 16)),
      sheet("steel", circle(7, 24), back(76, 17), { weight: 0.6, lift: 0.2 }),
      sheet("console-scarlet", circle(4.4, 18), back(76, 17), { weight: 0, lift: 0.3 }),
      sheet("steel", circle(1.5, 10), back(76, 17), { weight: 0, lift: 0.4 }),
      bar("plastic-char", 9, 5, 2, 0.4, place(98, 14, -b + 6), { weight: 0.5 }),
    ],
    prints: [{ id: "front", at: [-100, 18, lip + 0.3], turn: [0, 0, 0], w: 60, h: 6 }],
  };
}
