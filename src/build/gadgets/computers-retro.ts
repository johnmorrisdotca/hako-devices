// Desktop computers of the 1980s and early 1990s, drawn from photographs: the Amiga 2000, 3000, 4000 and CDTV and the IBM PC, XT, AT and PCjr.
import type { Material } from "../kit.ts";
import { type Gadget, type Piece, sheet } from "../solid.ts";
import { at, back, feet, front, slab, sockets, top, vents } from "./consoles-later.ts";
import { printed } from "./printed.ts";

/** A flat piece on the front at z: its middle (x, y), its size and corner. */
export const panel = (mat: Material, x: number, y: number, z: number, w: number, h: number, r = 1, lift = 0.15): Piece => sheet(mat, at(0, 0, w, h, r), front(x, y, z), { weight: 0.45, lift });
/** A 3.5-inch drive in a front: its bezel, the slot and the eject button under it. */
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
      panel("console-mist", 0, 94, d / 2, w - 12, 1.4, 0.3),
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
      panel("console-buff", -150, 30, d / 2 - 12, 96, 20, 1.5, 0.3),
      ...printed("console-night", "AMIGA 2000", 10, front(-150, 30, d / 2 - 11.4)),
      panel("console-grey", 112, 38, d / 2 - 12, 156, 44, 2, 0.2), panel("case-putty", 112, 45, d / 2 - 12, 146, 14, 1, 0.35), panel("hole", 112, 45, d / 2 - 12, 128, 2, 0.5, 0.5),
      slab("console-grey", at(166, d / 2 - 11, 14, 4, 1), 22, 28, 0.8, { press: { names: ["cd-eject"], travel: 1 } }),
      panel("console-grey", 40, 122, d / 2, 2, 56, 0.3),
      ...floppy(beige, 154, 122, d / 2),
      panel("led-green", -200, 112, d / 2, 12, 4, 0.8),
      ...printed("console-night", "Commodore", 7, front(-150, 94, d / 2 + 0.4)),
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

export const RETRO_COMPUTERS = {
  "amiga-2000": amiga2000,
  "amiga-3000": amiga3000,
};
