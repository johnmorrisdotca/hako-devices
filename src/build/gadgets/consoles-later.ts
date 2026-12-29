// Consoles drawn from the public-domain photographs of each: the Wii Mini, AV Famicom, PC-FX, TurboDuo, Sega CD (model 2), Odyssey², Twin Famicom,
// ColecoVision, Microvision, Panasonic Q and Intellivision II. Plans are given as (x, how far back); heights stand on the table.
import type { Material } from "../kit.ts";
import { port, type PortKind } from "../ports.ts";
import { atHeight, facing, type Gadget, type Piece, place, type Point, sheet, skin, solid, type SolidOptions, stud } from "../solid.ts";
import { plate } from "./flat-shell.ts";
import { own } from "../ports-own.ts";
import { slats } from "./parts.ts";
import { body } from "./pocket-parts.ts";
import { printed } from "./printed.ts";

const FLAT = facing.top(0, 0, 0);
export const fine = { only: "mesh", weight: 0 } as const;
export type Corners = number | readonly [number, number, number, number];

/** A rounded rectangle of the plan: its middle `x` across and `z` towards the viewer. */
export const at = (x: number, z: number, w: number, d: number, r: Corners = 2): Point[] => plate(x - w / 2, -z - d / 2, x + w / 2, -z + d / 2, r, 3);
/** A block standing from y0 to y1 with its edges rounded. */
export const slab = (mat: Material, plan: readonly Point[], y0: number, y1: number, edge = 1.2, more: SolidOptions = {}) =>
  body(mat, plan, y0, y1, { front: edge, back: Math.min(edge, 0.8), steps: 2 }, FLAT, { plain: true, ...more });
/** A flat piece lying on a top at height y. */
export const on = (mat: Material, plan: readonly Point[], y: number, lift = 0.08, more: SolidOptions = {}) => sheet(mat, plan, facing.top(0, y, 0), { weight: 0.4, lift, ...more });
export const top = (x: number, y: number, z: number) => facing.top(x, y, z);
export const front = (x: number, y: number, z: number) => facing.front(x, y, z);
export const back = (x: number, y: number, z: number) => facing.back(x, y, z);
/** A dark opening of a slot or a drive on a top. */
export const slot = (x: number, y: number, z: number, w: number, d: number) => sheet("hole", at(x, z, w, d, 1), facing.top(0, y, 0), { weight: 0.5, lift: 0.1 });
/** A row of vent slots across a face, about the middle of the frame. */
export const vents = (mat: Material, count: number, pitch: number, wide: number, high: number, frame: ReturnType<typeof place>) =>
  slats(mat, count, pitch, wide, high, 0, frame, { weight: 0.2 });
export const sockets = (kind: PortKind, places: readonly ReturnType<typeof place>[]): Piece[] => places.flatMap((face) => port(kind, face));
export const knob = (mat: Material, x: number, y: number, z: number, r: number, high: number, name?: string): Piece =>
  stud(mat, r, high, Math.min(1, r / 3), top(x, y, z), name ? { press: { names: [name], travel: 0.8 } } : {});
export const feet = (w: number, d: number): Piece[] => [-1, 1].flatMap((i) => [-1, 1].map((k) => stud("rubber", 5, 1.6, 0.4, facing.bottom(i * (w / 2 - 16), 1.6, k * (d / 2 - 16)), fine, 12)));

export function wiiMini(): Gadget {
  const ring = (w: number, d: number, cut: number, y: number) =>
    atHeight([[-w / 2 + cut, -d / 2], [w / 2 - cut, -d / 2], [w / 2, -d / 2 + cut], [w / 2, d / 2 - cut], [w / 2 - cut, d / 2], [-w / 2 + cut, d / 2], [-w / 2, d / 2 - cut], [-w / 2, -d / 2 + cut]], y);
  const rows = [ring(150, 183, 12, 1.5), ring(160, 193, 14, 9), ring(160, 193, 14, 30), ring(140, 173, 12, 44)];
  return {
    pieces: [
      solid("console-scarlet", skin(rows, 30), place(), { plain: true, line: skin([rows[0], rows[1], rows[2], rows[3]], 30) }),
      slab("console-ash", at(0, 0, 134, 167, 7), 43, 46, 1.4),
      // the two black corner caps of the lid
      ...[[-1, -1], [1, 1]].map(([i, k]) => on("console-pitch", [[i * 66, k * 68], [i * 66, k * 82], [i * 50, k * 82]].map(([x, y]): Point => [x, y]), 46, 0.1)),
      ...printed("console-lead", "Wii", 17, top(4, 46, 4), { heavy: false }),
      ...printed("console-mist", "Nintendo", 5.5, top(30, 46, 70)),
      vents("console-pitch", 5, 9, 5, 22, back(-4, 19, -96.55)),
      sheet("console-red", at(0, 0, 46, 2, 0.4), back(-4, 19, -96.5), fine),
      sheet("console-pitch", at(0, 0, 22, 10, 1), back(38, 16, -96.55), { lift: 0.1 }),
      sheet("hole", at(0, 0, 18, 5, 1), back(38, 16, -96.6), { lift: 0.15 }),
      ...sockets("barrel", [back(62, 16, -96.6)]),
      ...sockets("usb-a", [back(-56, 10, -96.6)]),
      ...feet(150, 183),
    ],
  };
}

export function avFamicom(): Gadget {
  const grey = "plastic-mid-grey";
  return {
    pieces: [
      slab("console-slate", at(0, 0, 148, 190, 6), 1.5, 17, 2),
      slab(grey, at(0, -10, 152, 180, 5), 16, 36, 2),
      // the slot deck across the back half, and the box of the two controller sockets at the front right
      slab(grey, at(0, -46, 152, 92, 4), 34, 50, 3),
      slab(grey, at(46, 64, 58, 66, [4, 4, 4, 4]), 16, 46, 3),
      slab(grey, at(-30, 58, 90, 76, [6, 2, 2, 6]), 16, 33, 3),
      slab("console-stone", at(0, -40, 118, 22, 3), 49, 51.5, 1),
      slot(0, 51.5, -40, 108, 9),
      slab("console-grey", at(-18, 40, 28, 22, 8), 32.5, 38, 2.5, { press: { names: ["reset"], travel: 1 } }),
      slab("console-scarlet", at(-44, 40, 28, 22, 8), 32.5, 38, 2.5, { press: { names: ["power"], travel: 1 } }),
      ...[34, 58].flatMap((x) => [
        sheet("console-night", at(0, 0, 17, 22, 4), front(x, 31, 97.1), { lift: 0.1 }),
        sheet("hole", at(0, 0, 11, 16, 3), front(x, 31, 97.2), { lift: 0.15 }),
      ]),
      ...printed("console-grey", "AV Famicom", 6, top(-38, 33, 76)),
      ...printed("console-mist", "Nintendo", 4.5, top(46, 46, 46)),
      vents("console-night", 13, 8.6, 3.6, 24, back(0, 31, -100.3)),
      sheet("console-night", at(0, 0, 34, 9, 1), back(20, 9, -95.1), { lift: 0.1 }),
      sheet("hole", at(0, 0, 28, 4, 1), back(20, 9, -95.2), { lift: 0.15 }),
      vents("console-mist", 4, 5, 2.4, 14, facing.right(76.1, 26, 10)),
      ...feet(148, 190),
    ],
  };
}

export function pcFx(): Gadget {
  const white = "console-white";
  const [w, d, h] = [132, 267, 244];
  return {
    pieces: [
      slab(white, at(0, -4, w, d - 8, 6), 8, h - 10, 2),
      slab("console-pale", at(0, -4, w - 10, d - 20, 5), 0, 9, 2),
      // the front, a rounded panel of its own, and the two lids of the top with the groove between them
      slab(white, at(0, d / 2 - 9, w - 6, 18, [3, 9, 9, 3]), 6, h - 16, 4),
      slab(white, at(0, -d / 4 - 4, w - 2, d / 2 - 8, 6), h - 11, h, 4),
      slab(white, at(0, d / 4 - 6, w - 2, d / 2 - 10, 6), h - 11, h, 4),
      ...[-1, 1].map((i) => vents("console-mist", 9, 6.5, 2.2, 36, top(i * 34, h, -96))),
      slot(0, h, 22, 3, 44),
      ...printed("console-mist", "PC-FX", 8, front(-4, 192, d / 2 + 0.1)),
      sheet("console-pale", at(0, 0, 1.2, 210, 0.4), front(14, 112, d / 2 + 0.1), { lift: 0.1 }),
      ...[154, 142, 130].map((y) => stud("console-pale", 3.4, 2, 0.8, front(-4, y, d / 2 - 0.5), { press: { names: [y === 154 ? "power" : y === 142 ? "eject" : "reset"], travel: 0.7 } })),
      sheet("console-grey", at(0, 0, 22, 62, 4), front(-4, 58, d / 2), { lift: 0.1 }),
      ...[74, 42].flatMap((y) => [sheet("console-night", at(0, 0, 14, 26, 6), front(-4, y, d / 2 + 0.05), { lift: 0.15 }), sheet("hole", at(0, 0, 8, 18, 3), front(-4, y, d / 2 + 0.1), { lift: 0.18 })]),
      // the sides: a panel of dots and upright slits
      ...[-1, 1].flatMap((i) => {
        const face = (z: number) => (i > 0 ? facing.right(w / 2 + 0.05, 118, z) : facing.left(-w / 2 - 0.05, 118, z));
        return [
          sheet("console-pale", at(0, 0, 122, 140, 3), face(10), { lift: 0.06 }),
          ...Array.from({ length: 9 }, (_, row): Piece => ({ is: "dots", mat: "console-mist", r: 1.1, at: face(10), seg: 6, rows: [Array.from({ length: 9 }, (__, col): Point => [(col - 4) * 12, (row - 4) * 14])] })),
          vents("console-mist", 3, 8, 2.4, 176, face(-96)),
        ];
      }),
      // the back: the rating plate, the long bay, and the picture and sound sockets
      sheet("console-cream", at(0, 0, 70, 34, 1), back(2, 204, -d / 2 - 0.05), { lift: 0.1 }),
      sheet("console-night", at(0, 0, 30, 118, 2), back(12, 122, -d / 2 - 0.05), { lift: 0.1 }),
      sheet("hole", at(0, 0, 22, 108, 1), back(12, 122, -d / 2 - 0.1), { lift: 0.15 }),
      ...sockets("rca", [back(20, 48, -d / 2), back(4, 48, -d / 2), back(4, 30, -d / 2)]),
      ...sockets("s-video", [back(20, 28, -d / 2)]),
      vents("console-mist", 3, 8, 2.4, 160, back(-46, 100, -d / 2 - 0.05)),
      vents("console-mist", 3, 8, 2.4, 160, back(46, 100, -d / 2 - 0.05)),
    ],
  };
}

export function turboDuo(): Gadget {
  const dark = "console-ash";
  const [w, d, h] = [330, 232, 60];
  return {
    pieces: [
      slab("console-night", at(0, 0, w - 24, d - 8, 3), 2, h - 14, 2),
      // ribbed ends
      ...[-1, 1].flatMap((i) => [
        slab(dark, at(i * (w / 2 - 9), 0, 18, d, 3), 0, h - 12, 2),
        vents("console-night", 30, 7.4, 3, h - 14, i > 0 ? facing.right(w / 2 + 0.05, (h - 12) / 2, 0) : facing.left(-w / 2 - 0.05, (h - 12) / 2, 0)),
      ]),
      slab(dark, at(0, 0, w - 34, d, 3), h - 16, h - 8, 1.5),
      // the disc lid on the left, the card cover on the right, and the flat strip before them
      slab(dark, at(-72, -28, 150, 170, [4, 3, 3, 4]), h - 9, h, 3),
      slab(dark, at(72, -28, 134, 170, [3, 4, 4, 3]), h - 9, h - 1.5, 3),
      slab(dark, at(0, 86, w - 40, 52, 3), h - 9, h - 4, 1.5),
      slot(74, h - 1.5, -4, 96, 3),
      knob("console-night", 118, h - 4, 90, 11, 2.5, "eject"),
      slab("console-night", at(-116, 90, 26, 30, 3), h - 4.5, h - 3, 0.6),
      knob("console-mist", -140, h - 4, 90, 5, 4, "power"),
      ...printed("console-pale", "TURBO DUO", 9, top(-96, h, 36)),
      ...printed("console-mist", "CD-ROM", 4.5, top(-24, h, 36)),
      ...sockets("din-8", [front(-54, 24, d / 2 - 3.9)]),
      ...sockets("din-5", [facing.left(-w / 2 - 0.1, 26, -62)]),
      ...sockets("phones", [facing.left(-w / 2 - 0.1, 20, -28)]),
      ...sockets("barrel", [back(92, 24, -d / 2 + 3.9)]),
      sheet("hole", at(0, 0, 9, 26, 1), back(-132, 26, -d / 2 + 3.9), { lift: 0.1 }),
      sheet("hole", at(0, 0, 9, 26, 1), back(134, 26, -d / 2 + 3.9), { lift: 0.1 }),
      ...feet(w - 40, d - 20),
    ],
  };
}

export function segaCdTwo(): Gadget {
  const shell = "console-night";
  const [w, d] = [424, 222];
  return {
    pieces: [
      // the tray the Mega Drive stands on, round at the front right
      slab(shell, at(0, 0, w, d, [52, 8, 8, 8]), 2, 24, 4),
      slab("console-ash", at(-102, -4, 196, 190, 4), 23, 25, 0.8),
      ...[[-172, -62], [-172, 52], [-52, -62], [-52, 52], [-112, -30], [-112, 24]].map(([x, z]) => slot(x, 25, z, 16, 8)),
      slot(-120, 25, 70, 24, 10),
      slot(-60, 25, -76, 24, 10),
      // the drive unit: its raised body, the silver front and the round lid
      slab(shell, at(106, -12, 208, 190, [46, 34, 8, 8]), 22, 52, 7),
      slab("console-slate", at(106, 62, 204, 46, [42, 6, 6, 6]), 34, 54.5, 5),
      slab("console-ash", at(106, -36, 164, 136, [30, 56, 56, 8]), 51, 62, 5),
      stud("console-night", 30, 1.5, 0.6, top(106, 62, -2), {}, 36),
      ...printed("console-white", "SEGA CD", 13, top(120, 62, -74), { turn: 0 }),
      ...printed("console-pale", "COMPACT", 4.5, top(66, 62, -22)),
      ...printed("console-pale", "DISC", 4.5, top(66, 62, -12)),
      ...printed("console-white", "ACCESS", 3.6, top(58, 54.5, 66)),
      knob("console-night", 172, 54.5, 62, 9, 3, "open"),
      sheet("led-red", at(0, 0, 6, 3, 1), top(34, 54.6, 66), { lift: 0.1 }),
      vents("console-pitch", 22, 7.6, 3, 16, back(106, 33, -107.05)),
      vents("console-pitch", 14, 8, 3.4, 16, facing.right(210.05, 33, -30)),
      sheet("console-pitch", at(0, 0, 96, 16, 2), back(-52, 13, -111.05), { lift: 0.1 }),
      ...sockets("barrel", [back(-20, 13, -111.1)]),
      ...sockets("rca", [back(-66, 13, -111.1), back(-84, 13, -111.1)]),
      ...sockets("din-8", [back(-42, 13, -111.1)]),
      ...feet(w - 40, d - 30),
    ],
  };
}

export function odysseyTwo(): Gadget {
  const silver = "console-stone";
  // a wedge: low at the front, high at the back
  const ring = (w: number, z0: number, z1: number, y0: number, y1: number): [number, number, number][] => [[-w / 2, y0, z0], [w / 2, y0, z0], [w / 2, y1, z1], [-w / 2, y1, z1]];
  const base = [ring(372, 146, -146, 2, 2), ring(388, 154, -154, 14, 14), ring(388, 152, -154, 30, 70)];
  const cap = [ring(388, 152, -154, 30, 70), ring(376, 146, -150, 37, 80)];
  const lean = Math.atan2(43, 296) * (180 / Math.PI);
  const deck = (x: number, z: number, lift = 0) => facing.top(x, 37 + ((146 - z) * 43) / 296 + lift, z).multiply(place(0, 0, 0, lean, 0, 0));
  const keys = [-55, -33, -11, 11, 33].flatMap((z, row) => Array.from({ length: row === 4 ? 1 : 12 }, (_, i): Piece => {
    const wide = row === 4 ? 116 : 16;
    const x = row === 4 ? 0 : (i - 5.5) * 23.4 + (row % 2) * 4 - 2;
    return sheet(row === 0 && i > 8 ? "button-red" : "console-pale", at(0, 0, wide, 10, 1.5), deck(x, z + 38), { weight: 0.35, lift: 0.7 });
  }));
  return {
    pieces: [
      solid("console-night", skin(base, 30), place(), { plain: true }),
      solid(silver, skin(cap, 30), place(), { plain: true }),
      sheet("console-night", at(0, 0, 320, 150, 4), deck(0, 38), { weight: 0.6, lift: 0.2 }),
      sheet("band-red", at(0, 0, 308, 1.6, 0.4), deck(0, -30), { lift: 0.45, weight: 0.1 }),
      ...keys,
      sheet("console-pitch", at(0, 0, 256, 44, 8), deck(22, -100), { weight: 0.5, lift: 0.3 }),
      sheet("hole", at(0, 0, 110, 18, 2), deck(-8, -102), { weight: 0.3, lift: 0.5 }),
      stud("button-red", 8, 3, 1, deck(108, -100), { press: { names: ["reset"], travel: 0.8 } }),
      ...printed("console-night", "ODYSSEY", 9, deck(-142, -112, 0.4)),
      ...printed("console-white", "MAGNAVOX", 7, deck(106, -117, 0.6)),
      vents("console-pitch", 34, 8.4, 3.4, 26, back(0, 34, -154.2)),
      sheet("hole", at(0, 0, 20, 10, 1), back(-60, 14, -154.2), { lift: 0.2 }),
      sheet("hole", at(0, 0, 14, 10, 1), back(-30, 14, -154.2), { lift: 0.2 }),
      ...sockets("barrel", [back(6, 14, -154.3)]),
      ...feet(360, 280),
    ],
  };
}

export function twinFamicom(): Gadget {
  const black = "console-ash";
  const [w, d, h] = [312, 252, 86];
  const stripe = (z: number, mat: Material, x = 0, wide = w - 8) => on(mat, at(x, z, wide, 17, 1), h, 0.12);
  return {
    pieces: [
      slab("console-night", at(0, 0, w - 8, d - 6, 8), 3, 50, 3),
      slab(black, at(0, 0, w, d, 10), 44, h, 7),
      stripe(-58, "console-blue"),
      stripe(-38, "console-grey"),
      stripe(-58, "console-green", -62, 96),
      slab("console-night", at(62, -56, 132, 22, 3), h - 1, h + 2, 1),
      slot(62, h + 2, -56, 118, 9),
      vents("console-pitch", 16, 7, 3, 34, top(-72, h, -96)),
      ...printed("console-night", "twin famicom", 17, top(-42, h, 22)),
      ...printed("console-white", "SHARP", 5.5, top(-112, h + 0.1, -38)),
      // the disk drive in the front, its slot and lamp, and the three buttons before it on the right
      sheet("console-slate", at(0, 0, 150, 34, 3), front(-64, 34, d / 2 - 2.9), { lift: 0.15 }),
      sheet("hole", at(0, 0, 100, 4.5, 1), front(-70, 40, d / 2 - 2.9), { lift: 0.3 }),
      slab("console-mist", at(-70, d / 2 - 1, 22, 6, 1), 22, 29, 1, { press: { names: ["disk-eject"], travel: 0.8 } }),
      sheet("led-red", at(0, 0, 7, 3, 1), front(-4, 40, d / 2 - 2.8), { lift: 0.3 }),
      knob("console-mist", 40, h, 96, 12, 3, "reset"),
      slab("console-mist", at(80, 92, 26, 38, 3), h - 1, h + 4, 1.5, { press: { names: ["power"], travel: 1 } }),
      knob("console-green", 122, h, 98, 15, 3, "eject"),
      vents("console-pitch", 20, 7, 3, 18, back(20, 56, -d / 2 - 0.1)),
      sheet("console-pitch", at(0, 0, 250, 30, 2), back(0, 24, -d / 2 + 2.9), { lift: 0.1 }),
      ...sockets("rca", [back(-62, 22, -d / 2 + 2.8), back(-84, 22, -d / 2 + 2.8)]),
      ...sockets("din-8", [back(-30, 22, -d / 2 + 2.8)]),
      ...sockets("barrel", [back(-108, 22, -d / 2 + 2.8)]),
      ...feet(w - 20, d - 20),
    ],
  };
}

export function colecoVision(): Gadget {
  const black = "console-night";
  const [w, d, h] = [362, 208, 66];
  // the two controllers lie across their tray, the knob at the left end of each
  const pad = (z: number, n: 1 | 2) => [
    slab("console-pitch", at(-80, z, 176, 46, 4), h - 1, h + 3, 1),
    ...Array.from({ length: 12 }, (_, i): Piece => slab("console-pale", at(-108 + (i % 4) * 19, z - 13 + Math.floor(i / 4) * 13, 14, 9, 1.5), h + 2.5, h + 5, 0.8, { press: { names: [`key-${n}-${i + 1}`], travel: 0.6 } })),
    stud(black, 17, 6, 1.5, top(-148, h + 3, z), {}, 28),
    stud("console-silver", 10, 6, 1.2, top(-148, h + 9, z), {}, 24),
  ];
  return {
    pieces: [
      slab(black, at(0, -6, w, d - 12, 5), 3, h, 3),
      ...pad(-62, 1),
      ...pad(-13, 2),
      vents("console-pitch", 20, 6.6, 3, 34, top(-80, h, 46)),
      vents("console-pitch", 22, 7, 3, 24, top(90, h, -80)),
      slab("console-ash", at(90, -28, 150, 72, 3), h - 1, h + 2, 1),
      slab("console-ash", at(78, 38, 116, 30, 2), h - 1, h + 3, 1),
      slot(78, h + 3, 38, 96, 8),
      // the silver strip across the front, with the name on it, and the expansion door below
      sheet("console-silver", at(0, 0, w - 26, 26, 1), front(0, 44, d / 2 - 12), { weight: 0.5, lift: 0.3 }),
      sheet("console-pitch", at(0, 0, 150, 17, 1), front(-92, 44, d / 2 - 12), { lift: 0.45 }),
      ...printed("console-white", "ColecoVision", 10, front(-92, 44, d / 2 - 11.4)),
      ...printed("console-night", "VIDEO GAME SYSTEM", 5, front(34, 44, d / 2 - 11.6)),
      slab(black, at(66, d / 2 - 8, 96, 20, 2), 8, 30, 2),
      sheet("console-pitch", at(0, 0, 82, 14, 2), front(66, 19, d / 2 + 2.05), { lift: 0.1 }),
      knob("console-pale", -150, h, 70, 6, 3, "reset"),
      ...sockets("de-9", [back(-118, 24, -d / 2 - 0.1)]),
      ...sockets("barrel", [back(40, 24, -d / 2 - 0.1)]),
      sheet("hole", at(0, 0, 10, 8, 1), back(66, 24, -d / 2 - 0.1), { lift: 0.1 }),
      ...feet(w - 30, d - 30),
    ],
  };
}

export function microvision(): Gadget {
  // it lies on its back: the face is up
  const tan = "console-tan";
  const brown = "console-brown";
  const glass = at(0, -26, 46, 46, 1.5);
  return {
    pieces: [
      slab(brown, at(0, 0, 90, 248, 9), 1, 24, 4),
      slab(brown, at(0, -106, 94, 40, 8), 1, 38, 4),
      slab(brown, at(0, 100, 92, 50, 8), 1, 36, 4),
      slab(tan, at(0, -12, 82, 168, 4), 22, 36, 2.5),
      on("console-yellow", at(0, -26, 62, 60, 3), 36, 0.1),
      on("console-aqua", at(0, -26, 56, 54, 2), 36, 0.2),
      on("console-night", at(0, -26, 50, 50, 2), 36, 0.3),
      sheet("screen-glass", glass, facing.top(0, 36, 0), { plain: true, lift: 0.45 }),
      on("console-blue", at(0, -76, 66, 36, 2), 36, 0.1),
      ...printed("console-white", "BLOCK", 10, top(0, 36.2, -84)),
      ...printed("console-white", "BUSTER", 10, top(0, 36.2, -70)),
      ...printed("console-white", "microvision", 8, top(0, 38, -108)),
      ...[-22, 0, 22].map((x, i) => slab("console-blue", at(x, 36, 17, 11, 1.5), 35, 39, 1, { press: { names: [["skill", "timer", "pause"][i]], travel: 0.8 } })),
      slab("console-blue", at(0, 58, 17, 11, 1.5), 35, 39, 1, { press: { names: ["go"], travel: 0.8 } }),
      ...["SKILL", "TIMER", "PAUSE"].flatMap((word, i) => printed("console-white", word, 2.6, top((i - 1) * 22, 39, 36))),
      ...printed("console-white", "GO", 3.4, top(0, 39, 58)),
      stud("console-night", 14, 8, 2, top(0, 36, 100), {}, 28),
      stud("console-coal", 9, 3, 1, top(0, 44, 100), {}, 24),
      sheet("console-buff", at(0, 0, 56, 30, 1), facing.bottom(0, 1, 40), { lift: 0.1 }),
      sheet("console-pitch", at(0, 0, 66, 62, 3), facing.bottom(0, 1, 36), fine),
      ...[[-32, -108], [32, -108], [-32, 108], [32, 108]].map(([x, z]) => stud("console-coal", 7, 2, 0.6, facing.bottom(x, 1, z), fine, 16)),
    ],
  };
}

export function panasonicQ(): Gadget {
  const silver = "console-stone";
  const [w, d, h] = [180, 180, 160];
  const handle = (z: number) => [-66, -50, -30, 0, 30, 50, 66].map((x): Point => [x, z]);
  const arch = handle(0).map(([x]): [number, number] => [x, h - 3 + 24 * Math.max(0, 1 - (x / 68) ** 4)]);
  return {
    pieces: [
      slab(silver, at(0, 0, w, d, 8), 12, h, 4),
      ...[-1, 1].flatMap((i) => [-1, 1].map((k) => stud(silver, 9, 12, 2, top(i * 68, 0, k * 68), {}, 20))),
      // the carrying handle over the back half of the top
      ...[-52, -26].map((z) => solid(silver, skin(arch.map(([x, y]): [number, number, number][] => [[x, y, z - 7], [x, y, z + 7], [x, y + 8, z + 7], [x, y + 8, z - 7]]), 40), place(), { plain: true })),
      slab("console-slate", at(0, 20, 108, 56, 4), h - 1, h + 3, 1.5),
      sheet("screen-glass", at(0, 0, 82, 34, 2), top(0, h + 3, 16), { plain: true, lift: 0.2 }),
      ...[-30, -10, 10, 30].map((x, i) => knob("console-pale", x, h, 70, 5.5, 3, ["power", "open", "play", "stop"][i])),
      sheet("console-mist", at(0, 0, 150, 128, 4), front(0, 84, d / 2), { weight: 0.5, lift: 0.1 }),
      sheet("hole", at(0, 0, 128, 7, 3), front(0, 118, d / 2), { lift: 0.3 }),
      ...printed("console-night", "Panasonic", 8, front(0, 136, d / 2 + 0.3)),
      ...printed("console-grey", "DVD / GAME", 4, front(0, 102, d / 2 + 0.3)),
      ...[-48, -16, 16, 48].flatMap((x) => [sheet("console-grey", at(0, 0, 25, 25, 12), front(x, 70, d / 2), { lift: 0.3 }), sheet("hole", at(0, 0, 14, 14, 7), front(x, 70, d / 2), { lift: 0.45 })]),
      ...[-34, 34].flatMap((x) => [sheet("console-grey", at(0, 0, 44, 10, 2), front(x, 40, d / 2), { lift: 0.3 }), sheet("hole", at(0, 0, 36, 4.5, 1), front(x, 40, d / 2), { lift: 0.45 })]),
      ...[-82, 82].flatMap((x) => [56, 80, 104, 128].map((y) => stud("console-pale", 4, 3, 1, front(x, y, d / 2 - 0.5), {}, 16))),
      vents("console-night", 9, 8, 3, 56, facing.right(w / 2 + 0.05, 70, -26)),
      vents("console-night", 9, 8, 3, 56, facing.left(-w / 2 - 0.05, 70, -26)),
      sheet("console-night", at(0, 0, 162, 138, 3), back(0, 84, -d / 2), { weight: 0.5, lift: 0.1 }),
      ...printed("console-white", "Panasonic", 9, back(-44, 36, -d / 2 - 0.3)),
      ...printed("console-white", "DIGITAL AV OUT", 4, back(-6, 100, -d / 2 - 0.3)),
      sheet("console-slate", at(0, 0, 40, 10, 2), back(-6, 88, -d / 2), { lift: 0.3 }),
      ...own(at(0, 0, 34, 5, 1), back(-6, 88, -d / 2), { lift: 0.45, pins: [11] }),
      ...sockets("rca", [back(68, 132, -d / 2 - 0.2), back(52, 132, -d / 2 - 0.2), back(68, 114, -d / 2 - 0.2), back(52, 114, -d / 2 - 0.2)]),
      ...sockets("s-video", [back(62, 70, -d / 2 - 0.2)]),
      ...sockets("mains-c8", [back(-56, 30, -d / 2 - 0.2)]),
    ],
  };
}

export function intellivisionTwo(): Gadget {
  const grey = "plastic-mid-grey";
  const [w, d, h] = [360, 214, 70];
  return {
    pieces: [
      slab("console-stone", at(0, 0, w - 10, d - 8, 4), 2, 20, 2),
      slab(grey, at(0, 0, w, d, 5), 18, 56, 2.5),
      slab(grey, at(-92, -48, 170, 112, 4), 54, h, 3),
      vents("console-mist", 16, 6.2, 2.6, 66, top(-94, h, -66)),
      slab("console-night", at(-146, -6, 36, 22, 2), h - 1, h + 3, 1, { press: { names: ["power"], travel: 1 } }),
      // the two docks on the right, each with its lip
      ...[30, 122].flatMap((x) => [slab(grey, at(x, -6, 80, 170, 4), 55, 57.5, 0.8), slab("console-night", at(x, -82, 36, 14, 2), 56, 58.5, 0.6)]),
      // a controller in each dock: the keypad at the far end, the disc at the near one
      ...[30, 122].flatMap((x, n) => [
        slab("console-mist", at(x, -2, 66, 142, 6), 57, 68, 2),
        on("console-night", at(x, -36, 54, 62, 3), 68, 0.1),
        ...Array.from({ length: 12 }, (_, i): Piece => slab("console-brick", at(x - 16 + (i % 3) * 16, -57 + Math.floor(i / 3) * 14, 12, 10, 1.5), 67.5, 69.5, 0.6, { press: { names: [`key-${n + 1}-${i + 1}`], travel: 0.5 } })),
        stud("console-night", 22, 4, 1.2, top(x, 68, 34), { press: { names: [`disc-${n + 1}`], travel: 0.6 } }, 32),
      ]),
      sheet("console-night", at(0, 0, w - 16, 24, 1), front(0, 37, d / 2), { weight: 0.5, lift: 0.15 }),
      sheet("band-red", at(0, 0, w - 30, 1.4, 0.3), front(0, 29, d / 2), { lift: 0.35, weight: 0.1 }),
      ...printed("console-white", "INTELLIVISION II", 9.5, front(-92, 39, d / 2 + 0.35)),
      ...printed("button-red", "MATTEL ELECTRONICS", 4.5, front(112, 36, d / 2 + 0.35)),
      slab("console-grey", at(-160, 74, 26, 14, 2), 55, 59, 1, { press: { names: ["reset"], travel: 0.8 } }),
      vents("console-night", 26, 8, 3, 20, back(-40, 40, -d / 2 - 0.05)),
      sheet("hole", at(0, 0, 44, 12, 1), back(120, 34, -d / 2 - 0.05), { lift: 0.15 }),
      sheet("hole", at(0, 0, 74, 14, 2), facing.right(w / 2 + 0.05, 36, 10), { lift: 0.15 }),
      ...feet(w - 30, d - 30),
    ],
  };
}

export const LATER_CONSOLES = {
  "wii-mini-rvl-201": wiiMini,
  "av-famicom-hvc-101": avFamicom,
  "pc-fx": pcFx,
  "pc-engine-duo-turboduo": turboDuo,
  "mega-cd-sega-cd-model-2": segaCdTwo,
  "magnavox-odyssey2-philips-videopac-g7000": odysseyTwo,
  "sharp-twin-famicom": twinFamicom,
  colecovision: colecoVision,
  microvision,
  "panasonic-q": panasonicQ,
  "intellivision-ii": intellivisionTwo,
};
