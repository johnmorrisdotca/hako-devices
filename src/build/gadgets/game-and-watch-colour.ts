// The Game & Watch with a colour screen (the 35th anniversaries of Super Mario Bros. and of The Legend of Zelda): the red or green case, the gold face with its raised mount, the direction pad, A and B, the mode keys, and the socket and power key on the right side.
// Upright, the face forward. Places measured from a straight photograph of each front, the right side from a close one. No photograph read shows the back: it has the wide screens' screws, and no battery door, as it charges by USB-C.
// The green one has SELECT and START as well; its title and names are left out, and the picture on its glass is our own.
import type { Material } from "../kit.ts";
import { atDepth, circle, facing, type Gadget, inset, type Piece, place, type Point, pushed, roundRect, sheet, skin, solid } from "../solid.ts";
import { crossOf } from "./consoles-early.ts";
import { dpad, letter } from "./controllers.ts";
import { mound } from "./game-and-watch-silver.ts";

const [W, D, H] = [112, 12.5, 67];
const F = D / 2;
const on = (u: number, v: number, out = 0) => facing.front(u, H / 2 + v, F + out);
const ink = (word: string, u: number, v: number, high: number): Piece => letter("plastic-black", word, high, high * 0.17, on(u, v, 0.08), { step: high * 0.84 });
const press = (name: string) => ({ weight: 0.8, group: "buttons", press: { names: [name], travel: 0.8 } });

/** What differs between the two: the case's colour and the rim of everything on its face. */
interface Edition { case: Material; ring: Material; groove: Material; zelda: boolean }
const MARIO: Edition = { case: "console-scarlet", ring: "console-scarlet", groove: "console-brown", zelda: false };
const ZELDA: Edition = { case: "console-green", ring: "console-green", groove: "console-green", zelda: true };

/** Our own picture for the green one: a meadow with three trees, a sword standing in it and three hearts. */
function meadow(): Piece[] {
  const at = (u: number, v: number, out = 2.23) => on(0.3 + u, 0.6 + v, out);
  const heart: Point[] = [[0, -1.9], [2, 0.1], [2, 1], [1.2, 1.7], [0.5, 1.6], [0, 1], [-0.5, 1.6], [-1.2, 1.7], [-2, 1], [-2, 0.1]];
  return [
    sheet("console-blue", roundRect(46, 34, 0.4, 1), at(0, 0, 2.18), { weight: 0.3 }),
    sheet("console-green", roundRect(46, 13, 0.3, 1), at(0, -10.5), { weight: 0.2 }),
    ...[-17, -9, 16].map((u) => sheet("button-green", [[-4, -4], [4, -4], [0, 6]], at(u, -2, 2.28), { weight: 0.2 })),
    sheet("plastic-light-grey", [[-1, -5], [1, -5], [1, 6], [0, 8], [-1, 6]], at(4, -4, 2.3), { weight: 0.2 }),
    sheet("player-brass", roundRect(7, 1.6, 0.6, 2), at(4, -9.6, 2.34), { weight: 0.2 }),
    sheet("console-brown", roundRect(1.6, 4, 0.6, 2), at(4, -12.2, 2.34), { weight: 0.2 }),
    ...[-18, -12.5, -7].map((u) => sheet("button-red", heart, at(u, 12.5, 2.28), { weight: 0.2 })),
  ];
}

function face(edition: Edition): Piece[] {
  return [
    sheet("player-brass", roundRect(W - 5, H - 5, 1.5, 3), on(0, 0), { weight: 0.8, lift: 0.04 }),
    // the groove the raised plate stands in, then the plate
    sheet(edition.zelda ? "console-gold" : edition.groove, roundRect(60.6, 56.6, 5.2, 6), on(0.5, 0, 0.09), { weight: 0, only: "mesh" }),
    mound("player-brass", roundRect(59, 55, 4.5, 6), roundRect(59, 55, 4.5, 2), on(0.5, 0)),
    sheet(edition.ring, roundRect(54, 40.5, 1.6, 3), on(0.8, -0.2, 2.05), { weight: 0.6 }),
    sheet("front-glass", roundRect(50.4, 38, 0.8, 2), on(1.1, 0, 2.12), { weight: 0.8 }),
    ...(edition.zelda ? meadow() : [
      // our own picture: a sky, the ground, a pipe and a row of blocks
      sheet("key-sky", roundRect(46, 34, 0.4, 1), on(1.1, 0, 2.18), { weight: 0.3 }),
      sheet("console-brown", roundRect(46, 5, 0.3, 1), on(1.1, -14.5, 2.23), { weight: 0.2 }),
      sheet("console-green", roundRect(7, 9, 0.6, 2), on(15, -7.5, 2.23), { weight: 0.2 }),
      ...[-4, 0, 4, 8].map((u) => sheet("player-orange", roundRect(3.6, 3.6, 0.4, 1), on(u, 3, 2.23), { weight: 0.2 })),
      sheet("button-red", circle(2.4, 20), on(-14, -9.5, 2.23), { weight: 0.2 }),
    ]),
    // the badge, without its words
    sheet("plastic-light-grey", roundRect(14, 12.5, 1.6, 3), on(-41.6, 18.4, 0.08), { weight: 0.5 }),
    ...[21.4, 18.4, 15.4].map((v) => sheet("plastic-black", roundRect(9, 1.3, 0.4, 2), on(-41.6, v, 0.12), { weight: 0 })),
  ];
}

function keys(edition: Edition): Piece[] {
  // on the green one the two round keys sit lower, under SELECT and START
  const [round, low] = edition.zelda ? [[36, 47.9], -18.4] : [[36.8, 48.5], -15.7];
  return [
    ...(edition.zelda ? [
      sheet(edition.ring, roundRect(21.4, 5.4, 2.7, 6), on(41.8, -9, 0.08), { weight: 0.5 }),
      ...(["select", "start"] as const).flatMap((name, i): Piece[] => {
        const u = [35.7, 47.9][i];
        return [
          sheet("hole", roundRect(8, 4.1, 2.05, 6), on(u, -9, 0.12), { weight: 0 }),
          pushed("plastic-light-grey", roundRect(7.4, 3.5, 1.75, 6), 1.3, 0.5, on(u, -9), press(name)),
          ink(name.toUpperCase(), u, -4.4, 1.7),
        ];
      }),
    ] : []),
    sheet(edition.ring, crossOf(21.6, 8.8), on(-41.9, -15.5, 0.06), { weight: 0.5 }),
    ...dpad("plastic-black", 19, 6.2, 2, on(-41.9, -15.5), { gap: 0.4, travel: 0.8 }),
    ...(["b", "a"] as const).flatMap((name, i): Piece[] => {
      const u = round[i];
      return [
        sheet(edition.ring, circle(5.4, 36), on(u, low, 0.08), { weight: 0.5 }),
        sheet("hole", circle(4.6, 36), on(u, low, 0.12), { weight: 0 }),
        pushed("button-red", circle(4.3, 36), 2, 0.7, on(u, low), press(name)),
        ink(name.toUpperCase(), u, low - 7.8, 2.6),
      ];
    }),
    ...(["game", "time", "pause"] as const).flatMap((name, i): Piece[] => {
      const v = [24.2, 16.2, 8.6][i];
      return [
        sheet(edition.ring, roundRect(8.6, 5.6, 2.8, 6), on(38.4, v, 0.08), { weight: 0.5 }),
        sheet("hole", roundRect(7.2, 4.2, 2.1, 6), on(38.4, v, 0.12), { weight: 0 }),
        pushed("plastic-light-grey", roundRect(6.6, 3.6, 1.8, 6), 1.3, 0.5, on(38.4, v), press(name)),
        ink(["GAME", "TIME", "PAUSE/SET"][i], 38.4, v - 4.1, 1.6),
      ];
    }),
  ];
}

/** The right side: the power key above, the USB-C socket below. */
function side(): Piece[] {
  const at = (v: number, out: number) => facing.right(W / 2 + out, H / 2 + v, 0);
  return [
    sheet("hole", circle(3.4, 24), at(17, 0.05), { weight: 0.5 }),
    pushed("plastic-light-grey", circle(3, 24), 0.9, 0.3, at(17, 0), press("power")),
    sheet("steel", roundRect(3.6, 9.6, 1.8, 8), at(-9, 0.05), { weight: 0.5 }),
    sheet("hole", roundRect(2.6, 8.6, 1.3, 8), at(-9, 0.1), { weight: 0 }),
    sheet("plastic-char", roundRect(0.8, 6.6, 0.4, 3), at(-9, 0.15), { weight: 0, only: "mesh" }),
  ];
}

/** The wide screens' six screws. */
function back(): Piece[] {
  const at = (u: number, v: number, out: number) => facing.back(0, 0, -F - out).multiply(place(u, H / 2 + v, 0));
  return [[-33, 26], [1, 26], [32, 26], [-34, -18], [0, -25], [35, -19]].flatMap(([u, v]) => [
    sheet("hole", circle(2.2, 14), at(u, v, 0.05), { weight: 0.5 }), sheet("steel", circle(1.5, 12), at(u, v, 0.15), { weight: 0 }), sheet("hole", roundRect(2.2, 0.5, 0.2, 1), at(u, v, 0.2), { weight: 0, only: "mesh" }),
  ]);
}

const body = (edition: Edition) => (): Gadget => {
  const outline = roundRect(W, H, 3, 4).map(([x, y]): Point => [x, y + H / 2]);
  const ring = (z: number, by: number) => atDepth(inset(outline, by), z);
  return {
    pieces: [solid(edition.case, skin([ring(-F, 1.6), ring(-F + 0.6, 0.6), ring(-F + 2, 0), ring(F - 1.6, 0), ring(F - 0.5, 0.25), ring(F, 1)], 40), place(), { weight: 1.8 }), ...face(edition), ...keys(edition), ...side(), ...back()],
    prints: [{ id: "back", at: [0, H * 0.3, -F - 0.3], turn: [0, 180, 0], w: 40, h: 10 }],
  };
};

export const COLOUR_WATCH_GADGETS: Readonly<Record<string, () => Gadget>> = { "game-and-watch-super-mario-bros-35th-anniversary-edition": body(MARIO), "game-and-watch-the-legend-of-zelda-35th-anniversary-edition": body(ZELDA) };
