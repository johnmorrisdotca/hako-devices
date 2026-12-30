// The Super Famicom Jr, Atari's Home Pong, the PC Engine CD-ROM² unit and Duo-RX, and Nintendo's Color TV-Game Racing 112 and Computer TV-Game,
// drawn from photographs. Sizes are in millimetres: across from the middle, up from the table, plans as (x, how far towards the viewer).
import type { Material } from "../kit.ts";
import { bar, type Gadget, type Piece, place, type Point, sheet, solid, stud, torusRing } from "../solid.ts";
import { at, back, feet, front, on, slab, sockets, top } from "./consoles-later.ts";
import { panel } from "./computers-retro.ts";
import { plate } from "./flat-shell.ts";
import { body } from "./pocket-parts.ts";
import { printed } from "./printed.ts";

export const flatTop = (mat: Material, word: string, high: number, x: number, y: number, z: number, turn = 0) => printed(mat, word, high, top(x, y + 0.3, z), { turn, only: "mesh" });
export const faced = (mat: Material, word: string, high: number, x: number, y: number, z: number) => printed(mat, word, high, front(x, y, z + 0.5), { only: "mesh" });
export const press = (name: string) => ({ press: { names: [name], travel: 1 } });
/** A plan with round corners drawn smoothly, the corners given as front right, back right, back left and front left. */
const soft = (x: number, z: number, w: number, d: number, r: number | readonly [number, number, number, number]): Point[] => plate(x - w / 2, -z - d / 2, x + w / 2, -z + d / 2, r, 8);
const button = (mat: Material, x: number, y: number, z: number, r: number, high: number, name: string) => stud(mat, r, high, Math.min(1.5, r / 3), top(x, y, z), press(name), 24);

export function superFamicomJr(): Gadget {
  const shell = "tube-frost";
  const h = 48;
  const hump = 58;
  return {
    pieces: [
      slab("console-stone", soft(0, -2, 188, 156, [20, 8, 8, 20]), 3, 18, 3),
      body(shell, soft(0, 0, 200, 168, [30, 12, 12, 30]), 16, h, { front: 8, back: 1, steps: 3 }, top(0, 0, 0), { plain: true }),
      // the raised back with the cartridge slot and its mauve flaps
      body(shell, soft(16, -34, 132, 74, 10), h - 2, hump, { front: 4, back: 0.5, steps: 2 }, top(0, 0, 0), { plain: true }),
      on("console-stone", soft(18, -36, 108, 22, 3), hump, 0.3), sheet("hole", at(0, 0, 96, 9, 2), top(18, hump, -36), { weight: 0.4, lift: 0.6 }),
      // power and reset at the back left
      on("console-stone", soft(-70, -30, 34, 58, 14), h, 0.2),
      slab("console-slate", soft(-72, -44, 22, 15, 7), h - 1, h + 3.6, 1.4, press("power")), button("console-slate", -68, h, -18, 8, 3.2, "reset"),
      ...flatTop("console-night", "POWER", 4, -72, h, -32), ...flatTop("console-night", "RESET", 4, -68, h, -6),
      // the name plate and its four coloured dots, sunk into the front of the top
      on("console-silver", soft(40, 54, 92, 17, 8), h, 0.3), ...flatTop("console-grey", "SUPER FAMICOM", 6, 32, h + 0.3, 54),
      ...([["console-blue", 76, 50], ["console-red", 82, 55], ["console-yellow", 76, 60], ["console-green", 70, 55]] as const).map(([mat, x, z]) => stud(mat, 3, 0.5, 0.2, top(x, h + 0.6, z), { only: "mesh" })),
      // the two controller sockets in the front
      ...[-38, 22].flatMap((x): Piece[] => [panel("console-mist", x, 30, 84, 46, 17, 7, 0.2), panel("console-night", x, 30, 84, 36, 10, 4, 0.4), panel("hole", x, 30, 84, 30, 5.4, 2.4, 0.55)]),
      // behind: the picture and sound socket and the supply
      panel("console-night", -30, 30, -84.6, 44, 12, 2, 0.2), sheet("hole", at(0, 0, 36, 7, 1.5), back(-30, 30, -84), { weight: 0.4, lift: 0.5 }),
      ...sockets("barrel", [back(46, 30, -84)]),
      ...[-1, 1].flatMap((i) => Array.from({ length: 5 }, (_, k) => sheet("console-mist", at(0, 0, 2.4, 40, 1), top(i * (78 + k * 4.4), h + 0.1, 8), { weight: 0, lift: 0.1, only: "mesh" }))),
      ...feet(170, 140),
    ],
  };
}

export function homePong(): Gadget {
  const black = "console-pitch";
  const h = 96;
  return {
    pieces: [
      // the flared stand and the case above it
      body(black, [[-172, 0], [172, 0], [136, 46], [-136, 46]], -86, 86, { front: 2, back: 2 }, place(), { plain: true }),
      slab(black, soft(0, 0, 310, 156, 14), 44, h, 4),
      // a silver plate with a knob at each end
      ...[-101, 101].flatMap((x): Piece[] => [
        slab("console-silver", soft(x, 0, 94, 138, 8), h - 1, h + 3, 1.2),
        stud("console-night", 27, 9, 2, top(x, h + 3, 8), {}, 40), stud("console-coal", 21, 19, 2.4, top(x, h + 3, 8), {}, 40),
        stud("console-silver", 13, 20.4, 0.6, top(x, h + 3, 8), {}, 32),
      ]),
      // between them the speaker slats, the badges, the start key and the switch
      ...Array.from({ length: 9 }, (_, i) => sheet("console-night", at(0, 0, 84, 3.4, 1.4), top(0, h + 0.2, -30 + i * 7.4), { weight: 0.3, lift: 0.1 })),
      on("console-night", soft(0, -56, 88, 26, 3), h, 0.2), ...flatTop("console-mint", "PONG", 12, 0, h + 0.3, -56),
      on("console-night", soft(0, -4, 40, 16, 8), h, 0.6), ...flatTop("console-white", "PONG", 8, 0, h + 0.8, -4),
      slab("console-night", soft(-24, 52, 26, 22, 3), h - 1, h + 9, 2, press("start")), ...flatTop("console-white", "ATARI", 5.4, -24, h + 9, 52),
      stud("console-silver", 6, 3, 1, top(26, h, 52)), bar("console-silver", 3.6, 13, 3.6, 1.6, place(26, h + 8, 52, 18, 0, 0)),
      ...sockets("barrel", [back(90, 62, -78.4)]),
      ...sockets("rca", [back(-90, 62, -78.4)]),
    ],
  };
}

export function pcEngineCdRom(): Gadget {
  const black = "console-night";
  const [w, d, h] = [196, 190, 44];
  return {
    pieces: [
      slab("console-pitch", soft(0, 0, w - 8, d - 8, 12), 3, 16, 3),
      body(black, soft(0, 0, w, d, 14), 14, h, { front: 4, back: 1, steps: 3 }, top(0, 0, 0), { plain: true }),
      // the round lid with its two dark windows
      stud("console-pitch", 84, 1.2, 0.4, top(0, h - 0.2, 0), { only: "mesh" }, 64),
      stud("plastic-gloss", 82, 7, 6, top(0, h, 0), {}, 48),
      stud("plastic-gloss", 70, 10, 3, top(0, h, 0), {}, 48),
      ...[-1, 1].map((i) => sheet("hole", soft(i * 30, 0, 44, 30, 5), top(0, h + 10, 0), { weight: 0.4, lift: 0.2 })),
      // the maker, the disc mark, the round window of the counter and the keys at the corners
      ...flatTop("console-white", "NEC", 9, -70, h, -74), ...flatTop("console-silver", "COMPACT DISC", 4, 66, h, -78),
      stud("console-red", 12, 1.4, 0.5, top(-74, h, 68), {}, 32), ...flatTop("console-white", "TRACK", 3.4, -74, h, 86),
      ...([["play", 60], ["stop", 78]] as const).flatMap(([name, x]) => [button("console-slate", x, h, 74, 6.4, 3, name), ...flatTop("console-white", name.toUpperCase(), 3, x, h, 87)]),
      button("console-slate", 74, h, 52, 5, 2.6, "next"), button("console-slate", -52, h, 80, 4.4, 2.4, "mode"),
      // the hold switch on the front, the latch on the right, and the connector and sockets behind
      panel("console-pitch", -40, 26, d / 2, 34, 10, 2, 0.2), body("console-slate", plate(-52, 23, -40, 29, 1, 3), d / 2 - 1, d / 2 + 2, { front: 0.6, back: 0.2 }, place(), press("hold")),
      ...faced("console-silver", "HOLD", 4, -14, 26, d / 2),
      sheet("console-slate", at(0, 0, 50, 9, 3), place(w / 2 + 0.3, 28, -20, 0, 90, 0), { weight: 0.4, lift: 0.3 }),
      panel("console-pitch", -38, 24, -d / 2 - 0.6, 74, 16, 1, 0.2), sheet("hole", at(0, 0, 66, 9, 1), back(-38, 24, -d / 2 - 1), { weight: 0.4, lift: 0.4 }),
      ...sockets("barrel", [back(36, 24, -d / 2 - 0.4)]),
      ...sockets("phones", [back(62, 24, -d / 2 - 0.4)]),
      ...feet(w, d),
    ],
  };
}

export function pcEngineDuoRx(): Gadget {
  const shell = "tube-mist";
  const h = 56;
  const [w, d, sag] = [268, 200, 10];
  // the front edge is bowed: how far forward it stands, and how it turns, across the width
  const edge = (x: number) => d / 2 - sag * ((2 * x) / w) ** 2;
  const face = (x: number, y: number, lift = 0.2) => front(x, y, edge(x) + lift).multiply(place(0, 0, 0, 0, Math.atan((8 * sag * x) / w ** 2) * (180 / Math.PI), 0));
  const bowed = (inset: number): Point[] => {
    const half = w / 2 - inset;
    const nose = Array.from({ length: 21 }, (_, i): Point => { const x = half - 10 - ((half - 10) * i) / 10; return [x, -(edge(x) - inset)]; });
    return [[half, d / 2 - inset - 8], [half - 8, d / 2 - inset], [-half + 8, d / 2 - inset], [-half, d / 2 - inset - 8], [-half, -(edge(half) - inset - 10)], ...nose.reverse(), [half, -(edge(half) - inset - 10)]];
  };
  const on3 = (x: number, y: number, z: number, lw: number, ld: number, r: number, lift = 0.2) => sheet("console-mist", at(0, 0, lw, ld, r), top(x, y, z), { weight: 0.4, lift, only: "mesh" });
  return {
    pieces: [
      slab("console-stone", bowed(7), 3, 20, 3),
      body(shell, bowed(0), 18, h, { front: 7, back: 1, steps: 3 }, top(0, 0, 0), { plain: true }),
      // the disc lid across the back, in two leaves with the spine between them and the thumb catch at its front
      body(shell, soft(-52, -28, 112, 118, [4, 12, 12, 8]), h - 1, h + 9, { front: 3, back: 0.5, steps: 2 }, top(0, 0, 0), { plain: true }),
      body(shell, soft(70, -28, 100, 118, [8, 12, 12, 4]), h - 1, h + 9, { front: 3, back: 0.5, steps: 2 }, top(0, 0, 0), { plain: true }),
      body(shell, soft(12, -28, 18, 116, 3), h - 1, h + 6, { front: 2, back: 0.5 }, top(0, 0, 0), { plain: true }),
      on("console-stone", soft(12, 27, 26, 9, 4), h + 6, 0.2),
      ...flatTop("console-denim", "DUO-RX", 9, -76, h + 9, -68),
      ...Array.from({ length: 6 }, (_, k) => on3(48 + k * 7, h + 9.1, -66, 1.8, 30, 0.8, 0.1)),
      // the front strip: its seams, the round key at the right and the lamp
      ...[-84, -34].map((x) => on3(x, h + 0.1, 68, 1.4, 52, 0.5, 0.1)),
      button("console-denim", 100, h, 62, 12, 4, "run"), stud("console-red", 2, 1, 0.5, top(70, h, 82)),
      // on the face: the power switch, the card slot and the pad's socket
      sheet("console-mist", at(0, 0, 24, 11, 2), face(-104, 30), { weight: 0.4, lift: 0.1 }),
      body("console-grey", plate(-5, -3, 5, 3, 1, 3), 0, 4, { front: 0.6, back: 0.2 }, face(-107, 30), press("power")),
      sheet("console-night", at(0, 0, 76, 7, 2), face(-16, 26, 0.4), { weight: 0.4, lift: 0.1 }), sheet("hole", at(0, 0, 70, 3.6, 1), face(-16, 26, 0.6), { weight: 0.4, lift: 0.2 }),
      ...sockets("din-8", [face(72, 30)]),
      ...printed("console-denim", "NEC", 7, face(6, 40, 0.8), { only: "mesh" }),
      sheet("hole", at(0, 0, 70, 11, 2), back(-50, 32, -d / 2 - 0.4), { weight: 0.4, lift: 0.3 }),
      ...sockets("barrel", [back(62, 32, -d / 2 - 0.4)]),
      ...sockets("rca", [back(20, 32, -d / 2 - 0.4)]),
      ...feet(230, 165),
    ],
  };
}

export function racingOneTwelve(): Gadget {
  const white = "console-white";
  const h = 62;
  const wheel = place(2, 168, 26, 48, 0, 0);
  return {
    pieces: [
      slab("console-brown", soft(0, 0, 424, 196, 10), 0, 16, 3),
      slab(white, soft(0, -2, 430, 200, 12), 14, h, 5),
      // the gear lever in its striped gate at the left
      on("console-night", soft(-156, 8, 78, 172, 4), h, 0.2),
      ...Array.from({ length: 6 }, (_, i) => on("console-gold", soft(-172, -52 + i * 22, 34, 8, 1), h, 0.45)),
      on("hole", soft(-134, 6, 12, 110, 5), h, 0.5),
      slab("console-pitch", soft(-134, -22, 30, 58, 6), h, h + 34, 4, press("gear")),
      ...flatTop("console-yellow", "2", 15, -176, h + 0.4, -66), ...flatTop("console-yellow", "1", 15, -176, h + 0.4, 74),
      // the column, the hub and the wheel with its three spokes
      slab(white, soft(2, -6, 112, 134, 16), h - 2, h + 26, 5),
      bar("console-night", 34, 110, 34, 12, place(2, 112, -6, 26, 0, 0)),
      solid("console-pitch", torusRing(92, 10, 56), wheel, { weight: 1.2 }),
      ...[0, 118, 242].map((turn) => bar("console-silver", 12, 6, 86, 2.4, wheel.clone().multiply(place(0, 0, 0, 0, turn, 0)).multiply(place(0, 0, 45)))),
      stud("console-night", 27, 16, 4, wheel.clone().multiply(place(0, -6, 0, -90, 0, 0)), {}, 40),
      stud("console-silver", 14, 17, 1, wheel.clone().multiply(place(0, -6, 0, -90, 0, 0)), {}, 32),
      // the name in front of the column and the panel of switches at the right
      on("console-night", soft(2, 80, 110, 22, 3), h, 0.2), ...flatTop("console-white", "RACING 112", 10, 2, h + 0.3, 80),
      on("console-night", soft(137, -6, 124, 120, 5), h, 0.2),
      ...[100, 122, 144, 166].map((x, i) => stud("console-silver", 7, 12, 2, top(x, h, -28), press(`switch-${i + 1}`))),
      ...[108, 138, 168].map((x, i) => slab(i === 1 ? "console-red" : "console-yellow", soft(x, 14, 18, 12, 2), h - 1, h + 4, 1, press(["select", "reset", "start"][i]))),
      ...flatTop("console-mint", "SELECT   RESET   START", 4.4, 138, h + 0.4, 32),
      ...sockets("barrel", [back(120, 40, -102.4)]),
      ...sockets("rca", [back(150, 40, -102.4)]),
    ],
  };
}

export function computerTvGame(): Gadget {
  const cream = "console-buff";
  const [w, d, h] = [360, 215, 62];
  const block = (mat: Material, x: number, z: number, name: string): Piece => slab(mat, soft(x, z, 20, 15, 2), h - 1, h + 7, 1.2, press(name));
  return {
    pieces: [
      slab("console-brown", soft(0, 0, w - 6, d - 6, 12), 0, 26, 3),
      body(cream, soft(0, 0, w, d, 18), 24, h, { front: 7, back: 1, steps: 3 }, top(0, 0, 0), { plain: true }),
      ...[-1, 1].flatMap((i) => Array.from({ length: 7 }, (_, k) => sheet("console-tan", at(0, 0, 76, 2.6, 1), top(i * 128, h + 0.1, -92 + k * 6), { weight: 0, lift: 0.1, only: "mesh" }))),
      // the name panel and the middle panel of keys
      on("console-night", soft(8, -64, 156, 38, 3), h, 0.2), ...flatTop("console-white", "Computer TV game", 12, 8, h + 0.4, -68), ...flatTop("console-pale", "Nintendo", 6, 48, h + 0.4, -53),
      on("console-night", soft(0, 10, 168, 92, 3), h, 0.2),
      ...[-57, -19, 19, 57].map((x, i) => slab("console-pitch", soft(x, -10, 25, 20, 2), h - 1, h + 5, 1, press(`level-${i + 1}`))),
      ...flatTop("console-white", "1        2        3        4", 6, 0, h + 0.4, -28),
      block("console-mint", -56, 38, "game"), stud("console-red", 5, 4, 1.4, top(-18, h, 38), press("start")), stud("console-red", 5, 4, 1.4, top(12, h, 38), press("reset")), block("console-lagoon", 54, 38, "serve"),
      // each player's own keys: blue above, two yellow below
      ...[-1, 1].flatMap((i): Piece[] => [
        on("console-night", soft(i * 133, 14, 72, 96, 3), h, 0.2),
        block("console-lagoon", i * 122, -16, `blue-${i}`), block("console-lagoon", i * 146, -16, `side-${i}`),
        block("console-lemon", i * 122, 16, `up-${i}`), block("console-lemon", i * 122, 36, `down-${i}`), block("console-lemon", i * 146, 16, `far-up-${i}`), block("console-lemon", i * 146, 36, `far-down-${i}`),
      ]),
      ...sockets("barrel", [back(120, 40, -d / 2 - 0.4)]),
      ...sockets("rca", [back(90, 40, -d / 2 - 0.4)]),
    ],
  };
}

export const NINE_CONSOLES = {
  "super-famicom-jr-shvc-101": superFamicomJr,
  "atari-home-pong": homePong,
  "pc-engine-cd-rom2-unit": pcEngineCdRom,
  "pc-engine-duo-rx": pcEngineDuoRx,
  "color-tv-game-racing-112": racingOneTwelve,
  "computer-tv-game": computerTvGame,
};
