// The Game & Watch with a colour screen (the 35th anniversary of Super Mario Bros.): the red case, the gold face with its raised mount, the direction pad, A and B, the three mode keys, and the socket and power key on the right side.
// Upright, the face forward. Places measured from a straight photograph of the front, the right side from a close one. No photograph read shows the back: it has the wide screens' screws, and no battery door, as it charges by USB-C.
import { atDepth, circle, facing, type Gadget, inset, type Piece, place, type Point, pushed, roundRect, sheet, skin, solid } from "../solid.ts";
import { crossOf } from "./consoles-early.ts";
import { dpad, letter } from "./controllers.ts";
import { mound } from "./game-and-watch-silver.ts";

const [W, D, H] = [112, 12.5, 67];
const F = D / 2;
const on = (u: number, v: number, out = 0) => facing.front(u, H / 2 + v, F + out);
const ink = (word: string, u: number, v: number, high: number): Piece => letter("plastic-black", word, high, high * 0.17, on(u, v, 0.08), { step: high * 0.84 });
const press = (name: string) => ({ weight: 0.8, group: "buttons", press: { names: [name], travel: 0.8 } });

function face(): Piece[] {
  return [
    sheet("player-brass", roundRect(W - 5, H - 5, 1.5, 3), on(0, 0), { weight: 0.8, lift: 0.04 }),
    // the groove the raised plate stands in, then the plate
    sheet("console-brown", roundRect(60.6, 56.6, 5.2, 6), on(0.5, 0, 0.09), { weight: 0, only: "mesh" }),
    mound("player-brass", roundRect(59, 55, 4.5, 6), roundRect(59, 55, 4.5, 2), on(0.5, 0)),
    sheet("console-scarlet", roundRect(54, 40.5, 1.6, 3), on(0.8, -0.2, 2.05), { weight: 0.6 }),
    sheet("front-glass", roundRect(50.4, 38, 0.8, 2), on(1.1, 0, 2.12), { weight: 0.8 }),
    // our own picture: a sky, the ground, a pipe and a row of blocks
    sheet("key-sky", roundRect(46, 34, 0.4, 1), on(1.1, 0, 2.18), { weight: 0.3 }),
    sheet("console-brown", roundRect(46, 5, 0.3, 1), on(1.1, -14.5, 2.23), { weight: 0.2 }),
    sheet("console-green", roundRect(7, 9, 0.6, 2), on(15, -7.5, 2.23), { weight: 0.2 }),
    ...[-4, 0, 4, 8].map((u) => sheet("player-orange", roundRect(3.6, 3.6, 0.4, 1), on(u, 3, 2.23), { weight: 0.2 })),
    sheet("button-red", circle(2.4, 20), on(-14, -9.5, 2.23), { weight: 0.2 }),
    // the badge, without its words
    sheet("plastic-light-grey", roundRect(14, 12.5, 1.6, 3), on(-41.6, 18.4, 0.08), { weight: 0.5 }),
    ...[21.4, 18.4, 15.4].map((v) => sheet("plastic-black", roundRect(9, 1.3, 0.4, 2), on(-41.6, v, 0.12), { weight: 0 })),
  ];
}

function keys(): Piece[] {
  return [
    sheet("console-scarlet", crossOf(21.6, 8.8), on(-41.9, -15.5, 0.06), { weight: 0.5 }),
    ...dpad("plastic-black", 19, 6.2, 2, on(-41.9, -15.5), { gap: 0.4, travel: 0.8 }),
    ...(["b", "a"] as const).flatMap((name, i): Piece[] => {
      const u = [36.8, 48.5][i];
      return [
        sheet("console-scarlet", circle(5.4, 36), on(u, -15.7, 0.08), { weight: 0.5 }),
        sheet("hole", circle(4.6, 36), on(u, -15.7, 0.12), { weight: 0 }),
        pushed("button-red", circle(4.3, 36), 2, 0.7, on(u, -15.7), press(name)),
        ink(name.toUpperCase(), u, -23.5, 2.6),
      ];
    }),
    ...(["game", "time", "pause"] as const).flatMap((name, i): Piece[] => {
      const v = [24.2, 16.2, 8.6][i];
      return [
        sheet("console-scarlet", roundRect(8.6, 5.6, 2.8, 6), on(38.4, v, 0.08), { weight: 0.5 }),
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

const body = (): Gadget => {
  const outline = roundRect(W, H, 3, 4).map(([x, y]): Point => [x, y + H / 2]);
  const ring = (z: number, by: number) => atDepth(inset(outline, by), z);
  return {
    pieces: [solid("console-scarlet", skin([ring(-F, 1.6), ring(-F + 0.6, 0.6), ring(-F + 2, 0), ring(F - 1.6, 0), ring(F - 0.5, 0.25), ring(F, 1)], 40), place(), { weight: 1.8 }), ...face(), ...keys(), ...side(), ...back()],
    prints: [{ id: "back", at: [0, H * 0.3, -F - 0.3], turn: [0, 180, 0], w: 40, h: 10 }],
  };
};

export const COLOUR_WATCH_GADGETS: Readonly<Record<string, () => Gadget>> = { "game-and-watch-super-mario-bros-35th-anniversary-edition": body };
