// Desktop machines of the 1980s and early 1990s, drawn from photographs: the Amiga 2000, 3000 and 4000, the IBM PCjr, the Atari XEGS and the Wondermega.
import type { Material } from "../kit.ts";
import { type Gadget, type Piece, sheet, stud } from "../solid.ts";
import { at, back, feet, front, slab, slot, sockets, top, vents } from "./consoles-later.ts";
import { printed } from "./printed.ts";

/** A flat piece on the front at z: its middle (x, y), its size and corner. */
export const panel = (mat: Material, x: number, y: number, z: number, w: number, h: number, r = 1, lift = 0.15): Piece => sheet(mat, at(0, 0, w, h, r), front(x, y, z), { weight: 0.45, lift });
/** A 3.5-inch drive in a front: its bezel, the slot and the eject button under it. */
/** The line round a bay door or a plate in a front. */
export const door = (mat: Material, x: number, y: number, z: number, w: number, h: number): Piece[] => [panel("console-grey", x, y, z, w, h, 2, 0.08), panel(mat, x, y, z, w - 3, h - 3, 1.5, 0.12)];
export const floppy = (mat: Material, x: number, y: number, z: number): Piece[] => [
  panel(mat, x, y, z, 102, 22, 2, 0.2), panel("hole", x, y + 3, z, 92, 3.6, 1, 0.4), panel("hole", x, y + 3, z, 26, 9, 2, 0.5),
  slab(mat, at(x + 24, z + 1, 20, 4, 1), y - 10, y - 4, 0.8, { press: { names: [`eject-${Math.round(x)}-${Math.round(y)}`], travel: 1 } }),
];
/** A 5.25-inch drive in a front: a black face with its slot and the lever over the middle. */
export const bigFloppy = (x: number, y: number, z: number, name: string): Piece[] => [
  panel("console-ash", x, y, z, 146, 41, 1.5, 0.2), panel("hole", x, y, z, 136, 3.4, 0.8, 0.4), panel("console-pitch", x, y, z, 30, 14, 2, 0.5),
  slab("console-coal", at(x, z + 2, 12, 6, 1), y - 5, y + 4, 1, { press: { names: [name], travel: 1 } }),
  panel("led-red", x - 58, y - 12, z, 5, 3, 0.8, 0.45),
];

export function amiga3000(): Gadget {
  const beige = "key-taupe";
  const [w, d, h] = [376, 370, 142];
  return {
    pieces: [
      slab("console-grey", at(0, -4, w - 10, d - 8, 4), 3, 42, 2),
      slab(beige, at(0, 0, w, d, 5), 38, h, 3),
      // the grille along the foot, the name plate, the two drives and the power button
      ...[9, 17, 25, 33].flatMap((y) => [-132, -44, 44, 132].map((x) => panel("hole", x, y, d / 2 - 8, 82, 3, 0.8, 0.2))),
      ...[50, 84, 94].map((y) => panel("console-mist", 0, y, d / 2, w - 12, 1.4, 0.3)),
      ...[14, 124].flatMap((x) => [panel("console-grey", x, 74.5, d / 2, 30, 8, 1, 0.55), panel(beige, x, 74.5, d / 2, 27, 5, 0.8, 0.6)]),
      panel("console-pale", -138, 118, d / 2, 72, 34, 2),
      ...printed("console-blue", "Commodore", 6.5, front(-138, 127, d / 2 + 0.4)),
      ...printed("console-blue", "AMIGA", 11, front(-138, 116, d / 2 + 0.4)),
      ...printed("console-blue", "3000", 8, front(-138, 106, d / 2 + 0.4)),
      ...floppy(beige, 14, 66, d / 2),
      ...floppy(beige, 124, 66, d / 2),
      ...[-164, -134].map((x) => panel("led-green", x, 76, d / 2, 12, 3, 0.8)),
      ...printed("console-night", "POWER", 3.4, front(-164, 66, d / 2 + 0.3)),
      ...printed("console-night", "HARD DISK", 3.4, front(-128, 66, d / 2 + 0.3)),
      slab("console-grey", at(160, d / 2, 26, 6, 1), 112, 128, 1.2, { press: { names: ["power"], travel: 1.2 } }),
      vents("console-slate", 18, 8, 3, 70, top(-108, h + 0.1, -100)),
      // behind: the keyboard and mouse sockets, the ports and the mains
      ...sockets("din-5", [back(150, 66, -d / 2 - 0.1)]),
      ...sockets("de-9", [back(116, 66, -d / 2 - 0.1), back(84, 66, -d / 2 - 0.1)]),
      ...sockets("db-25", [back(30, 66, -d / 2 - 0.1), back(-36, 66, -d / 2 - 0.1)]),
      ...sockets("db-19", [back(-96, 66, -d / 2 - 0.1)]),
      ...sockets("rca", [back(130, 100, -d / 2 - 0.1), back(108, 100, -d / 2 - 0.1)]),
      ...sockets("mains-c14", [back(-152, 66, -d / 2 - 0.1)]),
      ...feet(w - 30, d - 30),
    ],
  };
}

export function amiga2000(): Gadget {
  const beige = "key-taupe";
  const [w, d, h] = [470, 420, 172];
  return {
    pieces: [
      // two tiers: the upper one stands a little forward of the lower
      slab(beige, at(0, -6, w, d - 12, 5), 4, 70, 3),
      slab(beige, at(0, 0, w, d, 5), 74, h, 4),
      panel("console-night", 0, 72, d / 2 - 14, w - 10, 3, 0.5),
      ...door("console-buff", -150, 37, d / 2 - 12, 104, 30),
      ...printed("console-night", "Commodore", 6, front(-150, 44, d / 2 - 11.6)),
      ...printed("console-night", "AMIGA 2000", 10, front(-150, 32, d / 2 - 11.6)),
      panel("console-grey", 112, 38, d / 2 - 12, 156, 44, 2, 0.2), panel("case-putty", 112, 45, d / 2 - 12, 146, 14, 1, 0.35), panel("hole", 112, 45, d / 2 - 12, 128, 2, 0.5, 0.5),
      slab("console-grey", at(166, d / 2 - 11, 14, 4, 1), 22, 28, 0.8, { press: { names: ["cd-eject"], travel: 1 } }),
      ...door(beige, 46, 122, d / 2, 110, 46),
      ...door(beige, 160, 122, d / 2, 112, 46),
      ...floppy(beige, 160, 122, d / 2),
      ...door(beige, -186, 112, d / 2, 58, 30),
      panel("led-green", -204, 119, d / 2, 10, 3.5, 0.8, 0.3), panel("console-night", -204, 105, d / 2, 10, 3.5, 0.8, 0.3),
      ...printed("console-night", "POWER", 3.6, front(-181, 119, d / 2 + 0.4)),
      ...printed("console-night", "HARD DISK", 3.6, front(-179, 105, d / 2 + 0.4)),
      vents("console-slate", 22, 8, 3, 80, top(-130, h + 0.1, -110)),
      ...sockets("din-5", [back(180, 108, -d / 2 - 0.1)]),
      ...sockets("de-9", [back(146, 108, -d / 2 - 0.1), back(112, 108, -d / 2 - 0.1)]),
      ...sockets("db-25", [back(56, 108, -d / 2 - 0.1), back(-10, 108, -d / 2 - 0.1)]),
      ...sockets("db-19", [back(-70, 108, -d / 2 - 0.1)]),
      ...sockets("rca", [back(160, 140, -d / 2 - 0.1), back(136, 140, -d / 2 - 0.1)]),
      ...sockets("mains-c14", [back(-190, 108, -d / 2 - 0.1)]),
      ...feet(w - 30, d - 40),
    ],
  };
}

export function amiga4000(): Gadget {
  const beige = "console-buff";
  const [w, d, h] = [380, 395, 125];
  return {
    pieces: [
      slab("key-taupe", at(0, -6, w - 8, d - 10, 4), 3, 38, 2),
      slab(beige, at(0, 0, w, d, 6), 36, h, 4),
      panel("console-grey", 0, 80, d / 2, w - 12, 1.4, 0.3),
      ...[11, 19, 27].map((y) => panel("console-grey", 0, y, d / 2 - 11, w - 24, 2.2, 0.6, 0.2)),
      ...printed("console-night", "Commodore", 6, front(-134, 104, d / 2 + 0.4)),
      ...printed("console-night", "AMIGA 4000", 9, front(-134, 92, d / 2 + 0.4)),
      panel("console-grey", 80, 102, d / 2, 148, 34, 1.5, 0.2), panel(beige, 80, 102, d / 2, 140, 28, 1, 0.35),
      ...floppy(beige, 108, 60, d / 2),
      panel("led-red", -168, 56, d / 2, 10, 4, 0.8), panel("led-green", -150, 56, d / 2, 10, 4, 0.8),
      panel("console-mist", -40, 60, d / 2, 14, 14, 7, 0.3), panel("hole", -40, 60, d / 2, 3, 9, 1, 0.5),
      slab("console-grey", at(164, d / 2, 22, 6, 1), 92, 108, 1.2, { press: { names: ["power"], travel: 1.2 } }),
      vents("console-slate", 18, 8, 3, 70, top(-100, h + 0.1, -110)),
      ...sockets("din-5", [back(150, 66, -d / 2 - 0.1)]),
      ...sockets("de-9", [back(116, 66, -d / 2 - 0.1), back(84, 66, -d / 2 - 0.1)]),
      ...sockets("db-25", [back(30, 66, -d / 2 - 0.1), back(-36, 66, -d / 2 - 0.1)]),
      ...sockets("db-19", [back(-96, 66, -d / 2 - 0.1)]),
      ...sockets("rca", [back(130, 100, -d / 2 - 0.1), back(108, 100, -d / 2 - 0.1)]),
      ...sockets("mains-c14", [back(-152, 66, -d / 2 - 0.1)]),
      ...feet(w - 30, d - 30),
    ],
  };
}

export function pcJunior(): Gadget {
  const beige = "console-buff";
  const [w, d, h] = [353, 290, 97];
  return {
    pieces: [
      slab("key-taupe", at(0, 0, w - 14, d - 8, 4), 3, 30, 2),
      slab(beige, at(0, 0, w, d, 6), 28, h, 4),
      // two rows of slats on the left, the drive on the right with the two cartridge slots under it, and the end cap beside them
      ...Array.from({ length: 13 }, (_, i) => [52, 76].map((y) => panel("key-taupe", -150 + i * 7, y, d / 2, 3.2, 20, 1))).flat(),
      panel("console-pitch", -52, 38, d / 2, 7, 7, 3.5, 0.2),
      ...bigFloppy(44, 66, d / 2, "drive-door"),
      ...[10, 76].flatMap((x) => [...door(beige, x, 37, d / 2, 62, 14), panel("hole", x, 37, d / 2, 54, 6, 1, 0.3)]),
      panel("key-taupe", 124, 62, d / 2, 1.6, 66, 0.3),
      ...printed("console-night", "IBM", 9, front(150, 76, d / 2 + 0.4)),
      ...printed("console-night", "PCjr", 7, front(150, 62, d / 2 + 0.4)),
      vents("key-taupe", 20, 8, 3, 90, top(-80, h + 0.1, -60)),
      ...sockets("din-8", [back(120, 50, -d / 2 - 0.1), back(86, 50, -d / 2 - 0.1)]),
      ...sockets("db-25", [back(10, 50, -d / 2 - 0.1)]),
      ...sockets("rca", [back(-60, 50, -d / 2 - 0.1), back(-84, 50, -d / 2 - 0.1)]),
      ...sockets("barrel", [back(-130, 50, -d / 2 - 0.1)]),
      ...feet(w - 30, d - 30),
    ],
  };
}

export function xeGameSystem(): Gadget {
  const tan = "console-buff";
  const [w, d] = [330, 232];
  return {
    pieces: [
      slab("key-taupe", at(0, 0, w - 12, d - 6, 6), 3, 28, 2),
      slab(tan, at(0, 0, w, d, 7), 26, 56, 3),
      // the raised back corner with its ribs and the cartridge slot beside it
      slab(tan, at(-70, -52, 176, 118, [8, 30, 3, 8]), 52, 76, 4),
      ...Array.from({ length: 16 }, (_, i) => sheet("key-taupe", at(-134 + i * 9, -68, 3, 70, 1), top(0, 76.1, 0), { weight: 0, lift: 0.15, only: "mesh" })),
      slab(tan, at(58, -48, 112, 66, 6), 54, 66, 2.5),
      slot(58, 66, -52, 92, 16),
      ...printed("key-taupe", "ATARI", 26, front(-96, 40, d / 2 + 0.4)),
      stud("console-mint", 14, 6, 2.5, top(-112, 76, -20), { press: { names: ["power"], travel: 1.5 } }, 36),
      ...(["console-mint", "console-lemon", "console-peach", "console-lilac"] as const).map((mat, i) => stud(mat, 15, 7, 3, top(8 + i * 40, 56, 70), { press: { names: [["start", "select", "option", "reset"][i]], travel: 1.5 } }, 36)),
      ...sockets("de-9", [front(62, 40, d / 2 + 0.1), front(112, 40, d / 2 + 0.1)]),
      ...sockets("din-5", [back(-90, 42, -d / 2 - 0.1)]),
      ...sockets("rca", [back(-20, 42, -d / 2 - 0.1), back(4, 42, -d / 2 - 0.1)]),
      ...sockets("barrel", [back(110, 42, -d / 2 - 0.1)]),
      ...feet(w - 30, d - 30),
    ],
  };
}

export function wondermega(): Gadget {
  const blue = "case-ink";
  return {
    pieces: [
      // the long block on the left and the round end with the lid on the right
      slab(blue, at(-70, 0, 250, 208, [10, 4, 4, 10]), 4, 62, 4),
      stud(blue, 128, 58, 4, top(66, 4, 0), {}, 72),
      stud("console-grey", 100, 8, 3, top(66, 62, -2), {}, 64),
      stud("console-slate", 88, 6, 3, top(66, 68, -2), { press: { names: ["open"], travel: 1 } }, 64),
      stud("console-night", 20, 3, 1, top(66, 73.5, -2), {}, 36),
      slab("console-night", at(66, 82, 64, 24, 6), 60, 70, 2),
      ...printed("console-white", "ACCESS", 5, top(66, 70.2, 82)),
      ...[[152, -40], [166, -8], [168, 24], [160, 56]].map(([x, z], i) => stud("console-night", 8, 6, 2, top(x, 60, z), { press: { names: [["play", "stop", "back", "next"][i]], travel: 0.8 } }, 28)),
      ...[-160, -126].map((x, i) => stud("console-silver", 16, 8, 3, top(x, 62, 70), { press: { names: [i ? "reset" : "power"], travel: 1.2 } }, 36)),
      panel("console-night", -96, 40, 104, 188, 5, 1),
      ...printed("console-pale", "WONDERMEGA", 11, top(-96, 62.2, -76)),
      ...printed("console-pale", "SEGA", 9, top(-20, 62.2, -76)),
      ...sockets("de-9", [front(-120, 22, 104.1), front(-60, 22, 104.1)]),
      ...sockets("din-8", [back(-130, 30, -104.1)]),
      ...sockets("rca", [back(-80, 30, -104.1), back(-58, 30, -104.1)]),
      ...sockets("barrel", [back(-160, 30, -104.1)]),
      ...feet(300, 180),
    ],
  };
}

export const RETRO_COMPUTERS = {
  "amiga-2000": amiga2000,
  "amiga-3000": amiga3000,
  "amiga-4000": amiga4000,
  "ibm-pcjr": pcJunior,
  "atari-xegs": xeGameSystem,
  wondermega,
};
