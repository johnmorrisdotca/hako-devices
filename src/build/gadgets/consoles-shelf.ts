// The Apple Bandai Pippin, GoldStar's 3DO, Coleco's Telstar Classic, the INTV System III, the Odyssey 100, the Sega Pico and Sony's PSX,
// drawn from photographs. Sizes are in millimetres: across from the middle, up from the table, plans as (x, how far towards the viewer).
import type { Material } from "../kit.ts";
import { own } from "../ports-own.ts";
import { type Gadget, type Piece, place, sheet, stud } from "../solid.ts";
import { intellivision } from "./consoles-american.ts";
import { back, feet, front, on, slab, sockets, top } from "./consoles-later.ts";
import { faced, flatTop, press } from "./consoles-nine.ts";
import { panel } from "./computers-retro.ts";
import { across } from "./desk-peripherals.ts";
import { plate } from "./flat-shell.ts";
import { soft } from "./handhelds-pda.ts";
import { body } from "./pocket-parts.ts";
import { printed } from "./printed.ts";

export function pippin(): Gadget {
  const shell = "console-ash";
  const [w, d, h] = [270, 264, 86];
  const z = d / 2;
  return {
    pieces: [
      slab("console-night", soft(0, -1, w - 10, d - 2, 12), 3, 14, 3),
      // the lid with its rows of slots, sloping down to the face
      across(shell, [[z, 10], [z, 62], [z - 46, h], [-z, h], [-z, 10]], -w / 2, w / 2, 8),
      ...Array.from({ length: 6 }, (_, r) => Array.from({ length: 16 }, (_, i) => sheet("hole", plate(-4.5, -1.2, 4.5, 1.2, 0), top(-105 + i * 14, h + 0.1, -110 + r * 9), { weight: 0, lift: 0.1, only: "mesh" }))).flat(),
      // the row of round keys along the edge of the lid
      ...Array.from({ length: 8 }, (_, i) => stud("console-silver", 6, 4, 1.6, top(-88 + i * 25, h - 2, z - 58), press(`key-${i + 1}`), 24)),
      // the face: the disc tray with the badge, the controller sockets and the lamp
      panel("console-night", 0, 46, z, 196, 22, 3, 0.2), panel("hole", 0, 46, z, 180, 3, 1, 0.45),
      ...([["console-red", -5, 4], ["console-green", 5, 4], ["console-blue", -5, -4], ["console-yellow", 5, -4]] as const).map(([mat, x, y]) => panel(mat, x, 46 + y, z, 9, 7, 1, 0.6)),
      ...[-70, 46].flatMap((x) => own(plate(-9, -3.2, 9, 3.2, 3), front(x, 20, z + 0.2), { pins: [4], deep: 5 })),
      ...sockets("phones", [front(0, 27, z + 0.2)]),
      stud("console-green", 2.4, 1.6, 0.6, front(0, 17, z)),
      ...faced("console-silver", "@WORLD", 8, -96, 37, z),
      // behind: the sunk panel, the inlet, the fan, then video and sound, and the two serial sockets
      sheet("console-grey", soft(0, 0, 236, 60, 3), place(0, 40, -z - 0.1, 0, 180, 0), { weight: 0.5, lift: 0.1 }),
      sheet("console-night", soft(0, 0, 232, 56, 2), place(0, 40, -z - 0.1, 0, 180, 0), { weight: 0.3, lift: 0.2 }),
      stud("hole", 17, 0.8, 0.2, back(62, 52, -z - 0.3), {}, 40), ...[0, 36, 72, 108, 144].map((turn) => sheet("console-night", plate(-17, -1.2, 17, 1.2, 0.8, 2), back(62, 52, -z - 1.2).multiply(place(0, 0, 0, 0, 0, turn)), { weight: 0, lift: 0.1, only: "mesh" })), stud("console-night", 6, 1.8, 0.6, back(62, 52, -z - 0.3), { only: "mesh" }, 20),
      ...sockets("mains-c14", [back(99, 36, -z - 0.2)]),
      ...sockets("vga", [back(36, 25, -z - 0.2)]),
      body("console-coal", plate(-5, -3, 5, 3, 1, 3), 0, 2, { front: 0.6, back: 0.2 }, back(12, 24, -z - 0.2), press("video-standard")),
      ...sockets("s-video", [back(-22, 25, -z - 0.2)]),
      ...sockets("rca", [back(-39, 25, -z - 0.2), ...[-55, -72].flatMap((x) => [back(x, 41, -z - 0.2), back(x, 24, -z - 0.2)])]),
      ...sockets("mini-din-8", [back(-91, 43, -z - 0.2), back(-91, 25, -z - 0.2)]),
      ...feet(w - 30, d - 30),
    ],
  };
}

export function threeDoGoldstar(): Gadget {
  const black = "console-pitch";
  const [w, d, h] = [288, 262, 82];
  const z = d / 2;
  // the back of an ellipse about (-14, 10 behind the middle), drawn together at the two corners of the front panel
  const oval = [...Array.from({ length: 41 }, (_, i): [number, number] => { const t = ((-30 + i * 6) * Math.PI) / 180; return [-14 + 114 * Math.cos(t), 14 + 92 * Math.sin(t)]; }), [-98, -z + 3] as [number, number], [70, -z + 3] as [number, number]];
  return {
    pieces: [
      slab("console-night", soft(0, -2, w - 8, d - 8, 8), 3, 30, 3),
      body(black, soft(0, 0, w, d, 10), 28, h, { front: 6, back: 1, steps: 3 }, top(0, 0, 0), { plain: true }),
      // the oval grey lid, running forward into the front panel
      body("console-grey", oval, h - 1, h + 3, { front: 1.4, back: 0.2 }, top(0, 0, 0), { plain: true }),
      ...Array.from({ length: 3 }, (_, r) => Array.from({ length: 5 }, (_, i) => stud("hole", 2.2, 0.6, 0.1, top(84 + i * 11 + r * 4, h, -112 + r * 11), { only: "mesh" }, 14))).flat(),
      // the face: the tray with the maker's name, the round keys and the socket
      panel("console-grey", -14, 58, z, 168, 46, 2, 0.2), panel("console-night", -14, 52, z, 162, 30, 2, 0.35), panel("console-grey", -14, 52, z, 160, 28, 2, 0.4), ...faced("console-gold", "GoldStar", 9, -14, 52, z + 0.4),
      stud("console-night", 10, 4, 1.4, front(108, 56, z), press("open"), 32), ...faced("console-silver", "OPEN/CLOSE", 4, 108, 40, z),
      stud("console-night", 10, 4, 1.4, front(-112, 56, z), press("power"), 32), ...faced("console-silver", "POWER", 4, -112, 40, z),
      panel("console-night", -14, 18, z, 34, 12, 3, 0.2), panel("hole", -14, 18, z, 26, 6, 2, 0.45),
      ...Array.from({ length: 12 }, (_, i) => sheet("hole", soft(0, 0, 4, 46, 1.6), place(w / 2 + 0.3, 56, -90 + i * 12, 0, 90, 0), { weight: 0.3, lift: 0.2 })),
      ...sockets("rca", [back(20, 46, -z - 0.2), back(40, 46, -z - 0.2), back(60, 46, -z - 0.2)]),
      ...sockets("mains-c8", [back(-90, 40, -z - 0.2)]),
      ...feet(w - 30, d - 30),
    ],
  };
}

export function telstarClassic(): Gadget {
  const wood = "wood-rose";
  const [w, d, h] = [420, 170, 84];
  return {
    pieces: [
      slab(wood, soft(0, 0, w, d, 6), 3, h - 8, 3),
      // the raised wooden rim round the black deck
      ...[-1, 1].flatMap((i) => [slab(wood, soft(0, i * (d / 2 - 8), w, 16, 4), h - 10, h, 2), slab(wood, soft(i * (w / 2 - 12), 0, 24, d - 28, 4), h - 10, h, 2)]),
      on("console-pitch", soft(0, 0, w - 46, d - 30, 2), h - 8, 0.2),
      ...flatTop("console-gold", "TELSTAR", 22, 0, h - 8, -46),
      ...[-1, 1].flatMap((i): Piece[] => [
        on("console-gold", soft(i * 128, 14, 98, 76, 3), h - 8, 0.4),
        stud("console-night", 19, 16, 3, top(i * 128, h - 8, 14), press(i < 0 ? "paddle-1" : "paddle-2"), 40), stud("console-silver", 9, 17.4, 0.6, top(i * 128, h - 8, 14), {}, 28),
      ]),
      on("console-gold", soft(0, 16, 122, 70, 2), h - 8, 0.4),
      ...flatTop("console-night", "CLASSIC", 11, 0, h - 7.4, 36), ...flatTop("console-night", "TENNIS HOCKEY HANDBALL", 4.4, 0, h - 7.4, -8),
      ...[-36, 0, 36].map((x, i) => slab("console-night", soft(x, 10, 13, 16, 2), h - 8, h + 2, 1, press(["off", "game", "serve"][i]))),
      ...sockets("barrel", [back(150, 40, -d / 2 - 0.2)]),
      ...sockets("rca", [back(-150, 40, -d / 2 - 0.2)]),
      ...feet(w, d),
    ],
  };
}

/** The Intellivision's case in the black and silver of the last one. */
export function intvThree(): Gadget {
  const swapped: Partial<Record<string, Material>> = { "console-brown": "console-coal", "console-gold": "console-silver", "wood-rose": "console-night", "wood-dark": "console-pitch", "console-buff": "console-pale" };
  return {
    pieces: intellivision().pieces.map((piece) => ("mat" in piece && swapped[piece.mat] ? { ...piece, mat: swapped[piece.mat] as Material } : piece)),
  };
}

export function odysseyOneHundred(): Gadget {
  const orange = "console-orange";
  const [w, d, h] = [380, 210, 62];
  return {
    pieces: [
      slab(orange, soft(0, 0, w, d, [30, 18, 18, 30]), 3, h, 8),
      // the black plate in the middle with the two players' knobs either side
      slab("console-night", soft(0, -6, 74, 188, 4), h - 1, h + 1.5, 0.6),
      ...([-1, 1] as const).flatMap((s) => [[-150, -26], [-122, 8], [-92, 42]].flatMap(([x, z], i): Piece[] => [
        stud("console-night", 13, 16, 3, top(-s * x, h, z), press(`dial-${s < 0 ? 1 : 2}-${i + 1}`), 36),
        stud("console-silver", 6, 3, 1, top(-s * x, h + 16, z), {}, 28),
      ])),
      ...flatTop("console-white", "ODYSSEY 100", 7.5, 0, h + 1.6, 46), ...flatTop("console-white", "Magnavox", 7, 0, h + 1.6, 62),
      slab("console-grey", soft(0, -40, 16, 26, 3), h + 1, h + 9, 1.2, press("game")),
      slab("console-grey", soft(0, 84, 12, 9, 2), h + 1, h + 6, 0.8, press("power")),
      ...sockets("barrel", [back(120, 30, -d / 2 - 0.1)]),
      ...sockets("rca", [back(-120, 30, -d / 2 - 0.1)]),
      ...feet(w - 40, d - 40),
    ],
  };
}

export function segaPico(): Gadget {
  const blue = "console-navy";
  const yellow = "console-yellow";
  const hinge = -86;
  const lid = place(0, 36, hinge, -18, 0, 0);
  const onLid = (mat: Material, x: number, y: number, wide: number, high: number, r: number, lift: number) => sheet(mat, plate(x - wide / 2, y - high / 2, x + wide / 2, y + high / 2, r, 6), lid, { weight: 0.5, lift });
  return {
    pieces: [
      // the yellow pad with the blue drawing board in it
      slab(blue, soft(0, 8, 316, 214, [44, 12, 12, 44]), 2, 16, 3),
      body(yellow, soft(0, 12, 330, 212, [56, 14, 14, 56]), 14, 34, { front: 8, back: 1, steps: 3 }, top(0, 0, 0), { plain: true }),
      on(blue, soft(16, 26, 214, 148, 10), 34, 0.3),
      ...Array.from({ length: 5 }, (_, r) => Array.from({ length: 8 }, (_, i) => stud("console-silver", 1.6, 0.5, 0.1, top(-64 + i * 23, 34, -26 + r * 26), { only: "mesh" }, 10))).flat(),
      // the round red key and the four small ones, and the pen on its lead
      stud("console-red", 17, 6, 3, top(-126, 34, 6), press("red"), 40),
      ...([["console-yellow", -146, 50], ["console-blue", -124, 56], ["console-green", -102, 50], ["console-orange", -124, 34]] as const).map(([mat, x, z]) => stud(mat, 9, 5, 2.4, top(x, 34, z), press(`key-${mat}`), 28)),
      slab(blue, soft(142, 42, 16, 104, 7), 33, 44, 5, press("pen")),
      // the book standing open above: the blue cover, the white pages and their coloured panels
      body(blue, plate(-156, 2, 156, 196, [6, 34, 34, 6], 8), -20, 0, { front: 5, back: 6, steps: 3 }, lid, { plain: true }),
      onLid("console-pale", 0, 98, 274, 164, 6, 0.3),
      onLid("console-mist", 0, 98, 1.6, 164, 0.5, 0.6),
      ...[-101, -34, 34, 101].flatMap((x) => [128, 66].map((y) => onLid("console-silver", x, y, 56, 50, 4, 0.55))),
      ...[-101, -34, 34, 101].map((x, i) => onLid((["console-rose", "console-aqua", "console-leaf", "console-sun"] as const)[i], x, 160, 40, 9, 3, 0.55)),
      ...[-130, 130].map((x) => slab("console-red", soft(x, hinge, 26, 16, 6), 32, 44, 4)),
      ...printed("console-white", "SEGA", 8, lid.clone().multiply(place(120, 188, 0.6)), { only: "mesh" }),
      ...sockets("rca", [back(-60, 20, -99), back(-36, 20, -99)]),
      ...sockets("barrel", [back(60, 20, -99)]),
    ],
  };
}

export function sonyPsx(): Gadget {
  const silver = "console-mist";
  const [w, d, h] = [312, 323, 88];
  const z = d / 2;
  return {
    pieces: [
      ...[-1, 1].flatMap((x) => [-1, 1].map((s) => slab("console-grey", soft(x * 118, s * 126, 40, 30, 6), 0, 8, 2))),
      slab(silver, soft(0, 0, w, d, 4), 7, h - 4, 2),
      slab("console-silver", soft(0, 0, w, d, 4), h - 5, h, 1.6),
      // the face: the slot for the disc, the name and the row of small keys
      panel("console-pale", 0, h - 26, z, w - 12, 1, 0.3, 0.3), panel("hole", -22, h - 22, z, 130, 3.4, 1.4, 0.45),
      ...faced("console-grey", "SONY", 11, 0, 34, z), ...faced("console-grey", "PSX", 8, -118, 18, z),
      ...[88, 104, 120, 136].flatMap((x, i) => [body("console-pale", plate(x - 6, 46, x + 6, 52, 2.4, 4), z - 2, z + 2, { front: 0.8, back: 0.2 }, place(), press(["power", "eject", "record", "reset"][i]))]),
      ...faced("console-grey", "DVD  PlayStation 2", 5, 82, 24, z),
      stud("console-green", 2, 1, 0.4, front(-134, 56, z)),
      ...flatTop(silver, "PSX", 18, 0, h, 0),
      ...sockets("mains-c8", [back(120, 36, -z - 0.2)]),
      ...sockets("coax", [back(-110, 46, -z - 0.2), back(-84, 46, -z - 0.2)]),
      ...sockets("rca", [back(-20, 46, -z - 0.2), back(0, 46, -z - 0.2), back(20, 46, -z - 0.2)]),
    ],
  };
}

export const SHELF_CONSOLES = {
  "apple-bandai-pippin": pippin,
  "3do-goldstar-gdo-101": threeDoGoldstar,
  "coleco-telstar": telstarClassic,
  "intv-super-pro-system-intellivision-iii": intvThree,
  "odyssey-100": odysseyOneHundred,
  pico: segaPico,
  "psx-desr": sonyPsx,
};
