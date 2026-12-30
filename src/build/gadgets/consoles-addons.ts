// Drawn from photographs: the Atari Jaguar CD, Satellaview, Sharp Famicom Titler, Odyssey 200 and Atari 1040ST.
import { facing, type Gadget, sheet, stud } from "../solid.ts";
import { atari520ST } from "./atari-520st.ts";
import { at, back, feet, front, slab, slot, sockets, top, vents } from "./consoles-later.ts";
import { printed } from "./printed.ts";

export function jaguarCd(): Gadget {
  const black = "console-ash";
  return {
    pieces: [
      // the foot that stands in the cartridge slot, and the body over it
      slab("console-night", at(0, -10, 150, 60, 8), 2, 40, 3),
      slab(black, at(0, -34, 220, 140, 14), 34, 82, 5),
      // the round lid, its raised rim and the red name on it
      stud(black, 112, 16, 5, top(0, 82, 8), {}, 72),
      stud("console-night", 92, 4, 1.5, top(0, 98, 8), { press: { names: ["open"], travel: 1 } }, 64),
      ...printed("band-red", "JAGUAR", 22, top(0, 102.2, 0)),
      ...printed("band-red", "CD", 16, top(12, 102.2, 26)),
      ...printed("console-pale", "COMPACT DIGITAL MEDIA PLAYER", 5, top(0, 102.2, -52), { only: "mesh" }),
      // the handle across the back, the ribs before it and what is in the back face
      slab(black, at(0, -108, 200, 34, 10), 80, 100, 5),
      slot(0, 100, -106, 130, 9),
      vents("console-night", 24, 7, 3, 16, back(0, 66, -104.1)),
      ...sockets("barrel", [back(-70, 52, -104.1)]),
      ...sockets("rca", [back(78, 52, -104.1)]),
      sheet("hole", at(0, 0, 92, 12, 2), back(0, 46, -104), { weight: 0.5, lift: 0.2 }),
    ],
  };
}

export function satellaview(): Gadget {
  const grey = "plastic-light-grey";
  const [w, d, h] = [218, 248, 66];
  return {
    pieces: [
      slab(grey, at(0, 0, w, d, [10, 10, 26, 26]), 3, 44, 6),
      // the rim around the hollow that the Super Famicom stands in
      slab(grey, at(-w / 2 + 14, -8, 26, d - 24, 8), 40, h, 4),
      slab(grey, at(w / 2 - 14, -8, 26, d - 24, 8), 40, h, 4),
      slab(grey, at(0, -d / 2 + 18, w - 8, 28, 8), 40, h - 8, 3),
      slab("console-mist", at(28, -52, 56, 24, 3), 44, 56, 2),
      slab(grey, at(26, 26, 112, 86, 8), 40, 50, 2),
      slot(-52, 44.1, -10, 16, 150),
      ...Array.from({ length: 22 }, (_, i) => sheet("hole", at(-84 + i * 8, 92, 3.4, 16, 1.4), facing.top(0, 44.1, 0), { weight: 0, lift: 0.15, only: "mesh" })),
      sheet("led-red", at(0, 0, 4, 11, 1), front(30, 24, d / 2 + 0.1), { weight: 0.5, lift: 0.15 }),
      sheet("led-green", at(0, 0, 4, 11, 1), front(58, 24, d / 2 + 0.1), { weight: 0.5, lift: 0.15 }),
      ...printed("console-night", "Nintendo", 8, front(-58, 30, d / 2 + 0.4)),
      ...printed("console-night", "Satellaview", 10, front(-50, 16, d / 2 + 0.4)),
      ...feet(w - 30, d - 30),
    ],
  };
}

export function famicomTitler(): Gadget {
  const black = "console-ash";
  const [w, d, h] = [380, 260, 72];
  return {
    pieces: [
      slab("console-night", at(0, 0, w - 12, d - 8, 6), 3, 36, 2),
      slab(black, at(0, 0, w, d, 8), 34, h, 3),
      // the ribbed cooler at the back left and the cartridge slot beside it
      ...Array.from({ length: 16 }, (_, i) => slab("console-grey", at(-128 + i * 7, -92, 3.4, 66, 1), h - 2, h + 12, 0.8)),
      slot(74, h, -84, 130, 14),
      // the keys, the little screen and the dial
      ...[-34, -10].flatMap((z, row) => Array.from({ length: 6 }, (_, i) => slab("console-slate", at(-140 + i * 24, z, 18, 13, 2), h - 1, h + 3, 0.8, { press: { names: [`key-${row + 1}-${i + 1}`], travel: 0.6 } }))),
      slab("console-grey", at(-18, 34, 60, 48, 3), h - 1, h + 2, 1),
      sheet("black-glass", at(-18, 34, 46, 34, 2), facing.top(0, h + 2, 0), { weight: 0.5, lift: 0.15 }),
      slab("console-blue", at(58, -4, 30, 12, 2), h - 1, h + 3, 0.8, { press: { names: ["record"], travel: 0.8 } }),
      slab("band-red", at(100, -4, 30, 12, 2), h - 1, h + 3, 0.8, { press: { names: ["play"], travel: 0.8 } }),
      stud("console-night", 20, 10, 3, top(146, h, 30), { press: { names: ["dial"], travel: 1 } }, 40),
      sheet("console-night", at(0, 0, 2, 124, 0.5), top(30, h, 66), { weight: 0.3, lift: 0.15 }),
      ...printed("console-white", "SHARP", 9, top(-150, h + 0.1, 92)),
      ...printed("console-pale", "FAMICOM TITLER AN-510", 7, top(-78, h + 0.1, 92)),
      ...sockets("din-8", [back(-120, 40, -d / 2 - 0.1)]),
      ...sockets("rca", [back(-60, 40, -d / 2 - 0.1), back(-36, 40, -d / 2 - 0.1), back(-12, 40, -d / 2 - 0.1)]),
      ...sockets("barrel", [back(130, 40, -d / 2 - 0.1)]),
      ...feet(w - 30, d - 30),
    ],
  };
}

export function odysseyTwoHundred(): Gadget {
  const cream = "console-buff";
  const [w, d, h] = [390, 210, 62];
  const dials = (side: -1 | 1) => [[-150, -26], [-122, 8], [-92, 42]].flatMap(([x, z], i) => [
    stud("console-night", 13, 14, 3, top(-side * x, h + 3, z), { press: { names: [`dial-${side < 0 ? 1 : 2}-${i + 1}`], travel: 0.6 } }, 36),
    stud("console-silver", 6, 3, 1, top(-side * x, h + 17, z), {}, 28),
  ]);
  return {
    pieces: [
      slab(cream, at(0, 0, w, d, [18, 18, 30, 30]), 3, h, 8),
      ...([-1, 1] as const).map((s) => slab(cream, at(s * 122, 14, 108, 118, [16, 16, 16, 16]), h - 1, h + 3, 1.5)),
      ...([-1, 1] as const).flatMap(dials),
      // the black strip in the middle with its two sliders and the name
      slab("console-night", at(0, -4, 72, 196, 2), h - 1, h + 1.5, 0.6),
      ...[-17, 17].flatMap((x, i) => [slot(x, h + 1.5, -34, 7, 108), slab("console-pale", at(x, i ? -54 : -12, 24, 20, 3), h + 1, h + 12, 2, { press: { names: [`slider-${i + 1}`], travel: 0.6 } })]),
      ...printed("band-red", "ODYSSEY 200", 7.5, top(0, h + 1.7, 58)),
      ...printed("console-white", "PHILIPS", 5.5, top(0, h + 1.7, 70)),
      slab("console-grey", at(0, 84, 12, 9, 2), h + 1, h + 6, 0.8, { press: { names: ["power"], travel: 0.8 } }),
      vents("console-night", 14, 8, 3, 18, back(0, 34, -d / 2 - 0.1)),
      ...sockets("barrel", [back(120, 30, -d / 2 - 0.1)]),
      ...feet(w - 40, d - 40),
    ],
  };
}

export function atariTenForty(): Gadget {
  const st = atari520ST();
  return {
    pieces: [
      ...st.pieces,
      // what sets it apart from the 520ST: the disc drive in the right side, with its button
      sheet("hole", at(0, 0, 100, 4.5, 1), facing.right(235.3, 20, -30), { weight: 0.6, lift: 0.3 }),
      sheet("console-night", at(0, 0, 18, 7, 1.5), facing.right(235.3, 10, -66), { weight: 0.5, lift: 0.3 }),
    ],
  };
}

export const ADDON_CONSOLES = {
  "atari-jaguar-cd": jaguarCd,
  satellaview,
  "sharp-famicom-titler": famicomTitler,
  "odyssey-200": odysseyTwoHundred,
  "atari-1040st": atariTenForty,
};
