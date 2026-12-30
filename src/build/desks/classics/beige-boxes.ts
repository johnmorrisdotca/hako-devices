// The beige desktop Macs from 1987 to 1998, from the Macintosh II to the beige G3.
import { type DeskSpec, block, onFace, type Piece } from "../../desk.ts";
import type { Material } from "../../kit.ts";
import { BEIGE, cdDoor, type Face, named, plainBack, PLATINUM, power, ribs, slot35 } from "./shared.ts";

interface Box3 {
  W: number;
  D: number;
  H: number;
  mat?: Material;
  plinth?: number;
  /** How far the plinth stands in from the case. */
  inset?: number;
  r?: number;
  /** Ribs across the top and along the sides. */
  topRibs?: number;
  sideVents?: number;
  /** A curved plinth like a sledge's runners, the side of a later beige Mac. */
  runners?: boolean;
  front: (f: Face, base: number) => Piece[];
  back: (b: Face, base: number) => Piece[];
}

/** A beige box on a plinth: most of the desktop Macs from 1987 to 1998. */
function beigeBox({ W, D, H, mat = PLATINUM, plinth = 14, inset = 5, r = 2, topRibs = 0, sideVents = 0, runners = false, front, back }: Box3): DeskSpec {
  const F = D / 2;
  const f = onFace("front", F);
  const b = onFace("back", -F);
  const right = onFace("right", W / 2);
  const left = onFace("left", -W / 2);
  const top = onFace("top", H);
  return {
    pieces: [
      runners
        ? { is: "side", mat, w: W - inset * 2, points: [[F - 8, plinth + 1], [F - 8, 0], [F - 40, 0], [-F + 40, 0], [-F + 8, 0], [-F + 8, plinth + 1]] }
        : block(mat, 0, 0, W - inset * 2, D - inset * 2, 0, plinth + 1),
      block(mat, 0, 0, W, D, plinth, H, r > 0 ? { r, edge: 1.5 } : {}),
      ...(topRibs ? [top.mark("dark", 0, -F * 0.2, 1.4, D * 0.68, { cols: topRibs, gap: (W - 40) / topRibs - 1.4 })] : []),
      ...(sideVents ? [right.mark("dark", -D * 0.12, plinth + (H - plinth) * 0.55, D * 0.55, 2, { rows: sideVents, gapY: 5 }), left.mark("dark", D * 0.12, plinth + (H - plinth) * 0.55, D * 0.55, 2, { rows: sideVents, gapY: 5 })] : []),
      ...front(f, plinth),
      ...back(b, plinth),
    ],
    prints: [{ id: "top", at: [0, H + 0.1, F * 0.3], turn: [-90, 0, 0], w: W * 0.5, h: 24 }],
  };
}

export const MAC_II = beigeBox({
  W: 475,
  D: 365.8,
  H: 139.7,
  mat: BEIGE,
  plinth: 22,
  inset: 4,
  topRibs: 44,
  sideVents: 6,
  front: (f, base) => [
    ribs(f, base / 2, 460, 18),
    f.mark("dark", 0, 103, 466, 1.4),
    f.mark("dark", 0, 87, 466, 1.4),
    ...slot35(f, 54, 110),
    ...slot35(f, 170, 110),
    f.mark("dark", -170, 100, 10, 2),
    named("Macintosh II", -135, 40, 365.8 / 2, 7),
  ],
  back: (b) => [
    // measured off photographs of its back: the vent, five blank slots and one with the video card, the power outlet over the inlet, and the row just over the plinth
    b.mark("dark", -92, 72, 2.6, 72, { cols: 30, gap: 3.4 }),
    b.mark("shell", 68.5, 72, 20, 74, { cols: 5, gap: 2.8, mat: BEIGE }),
    b.mark("shell", 137, 72, 20, 74, { mat: "alu-dark" }),
    b.socket("da-15", 137, 72, true),
    b.socket("mains-c13", 187, 98),
    b.socket("mains-c14", 187, 50),
    b.round("key", -213, 31, 11),
    b.jack(-171, 31, 7),
    b.socket("adb", -153, 31),
    b.socket("adb", -133, 31),
    b.socket("mini-din-8", -113, 31),
    b.socket("mini-din-8", -94, 31),
    b.socket("db-25", -35, 31),
  ],
});

export const MAC_IICX = beigeBox({
  W: 302.3,
  D: 365.8,
  H: 139.7,
  plinth: 10,
  inset: 3,
  topRibs: 20,
  sideVents: 6,
  front: (f) => [f.mark("dark", 0, 104, 296, 1.4), f.mark("dark", 0, 86, 296, 1.4), ...slot35(f, 58, 112), f.mark("dark", -130, 96, 8, 2), ...power(f, 128, 50), named("Macintosh IIcx", -86, 36, 365.8 / 2, 7)],
  back: (b) => [
    // measured off photographs of its back: the power outlet and inlet, the vent, three card slots with the video card in one, and the row of sockets along the foot
    b.socket("mains-c13", -110, 96),
    b.socket("mains-c14", -110, 57),
    b.mark("dark", -49, 85, 3, 82, { cols: 10, gap: 5 }),
    b.mark("slot", 76, 84, 14, 78),
    b.mark("shell", 101, 84, 16, 78, { r: 1, mat: "alu-dark" }),
    b.socket("da-15", 101, 70, true),
    b.mark("shell", 126, 84, 14, 78, { r: 1, mat: PLATINUM }),
    b.round("key", -119, 21, 7),
    b.socket("db-19", -90, 21),
    b.socket("db-25", -37, 21),
    b.socket("mini-din-8", 46, 21),
    b.socket("mini-din-8", 65, 21),
    b.jack(82, 21, 6),
    b.socket("adb", 101, 21),
    b.socket("adb", 119, 21),
  ],
});

export const MAC_IISI = beigeBox({
  W: 315,
  D: 378.5,
  H: 101.6,
  plinth: 8,
  inset: 3,
  topRibs: 30,
  sideVents: 4,
  front: (f) => [f.mark("dark", 0, 62, 308, 1.4), ...slot35(f, 60, 74), f.mark("dark", -134, 72, 8, 2), ...power(f, 134, 34), named("Macintosh IIsi", -80, 32, 378.5 / 2, 7)],
  back: plainBack,
});

export const MAC_LC = beigeBox({
  W: 309.9,
  D: 388.6,
  H: 73.7,
  plinth: 4,
  inset: 2,
  r: 3,
  topRibs: 30,
  front: (f) => [...slot35(f, 60, 46), f.mark("dark", -130, 44, 8, 2), f.mark("dark", 0, 22, 300, 1.2), ...power(f, 132, 24)],
  // measured off a photograph of an LC III's back, which the LC shares
  back: (b) => [
    b.mark("key", -131, 25, 11, 18, { r: 2 }),
    b.socket("mains-c14", -105, 23),
    b.socket("da-15", -56, 23),
    b.socket("mini-din-8", -27, 23),
    b.socket("mini-din-8", -10, 23),
    b.socket("db-25", 25, 23),
    b.socket("adb", 61, 23),
    b.jack(75, 23, 9),
    b.jack(87, 23, 9),
  ],
});

export const MAC_CENTRIS_610 = beigeBox({
  W: 414,
  D: 396.2,
  H: 86.4,
  plinth: 6,
  inset: 2,
  r: 3,
  // from a photograph of a Quadra 610: the door in the middle, the slot and a round button to its right, a few long ribs at the back of its top
  front: (f) => [onFace("top", 86.4).mark("dark", 0, -150, 240, 1.6, { rows: 4, gapY: 6 }), f.mark("shell", 36, 42, 151, 44, { r: 2 }), f.mark("slot", 36, 48, 120, 8, { r: 1, over: 1 }), f.mark("shell", 158, 42, 88, 44, { r: 2 }), f.mark("slot", 158, 52, 72, 4, { r: 1, over: 1 }), f.round("key", 180, 34, 9, { over: 1 }), f.mark("dark", 0, 16, 404, 1.2), f.round("key", -180, 18, 5)],
  back: plainBack,
});

export const MAC_IIVX = beigeBox({
  W: 330.2,
  D: 419.1,
  H: 152.4,
  plinth: 12,
  inset: 3,
  r: 3,
  sideVents: 6,
  // from a photograph of a IIvx: the drive's door high on the right, under it a grille's door to the left and a blank door to the right, the power switch and a light low down, the dots on top
  front: (f) => [onFace("top", 152.4).round("dark", -90, -90, 2.4, { cols: 12, rows: 14, gap: 4.6 }), f.mark("shell", 90, 118, 110, 18, { r: 2 }), f.mark("slot", 90, 122, 92, 4, { r: 1, over: 1 }), f.mark("dark", 0, 86, 320, 1.2), f.mark("shell", -78, 56, 148, 50, { r: 2 }), f.round("dark", -78, 56, 2.2, { cols: 14, rows: 6, gap: 3.6, over: 1 }), f.mark("shell", 80, 56, 150, 50, { r: 2 }), f.round("key", -140, 20, 7), f.round("key", -118, 20, 7)],
  // measured off a photograph of a Quadra 650's back, the same case; its network socket is left off, which the IIvx had not
  back: (b) => [
    b.mark("dark", -48, 75, 74, 2, { rows: 8, gapY: 5 }),
    b.socket("mains-c13", -113, 90),
    b.socket("mains-c14", -113, 53),
    b.round("key", -125, 25, 6),
    b.socket("da-15", -88, 25),
    b.socket("db-25", -36, 25),
    b.socket("mini-din-8", 36, 25),
    b.socket("mini-din-8", 54, 25),
    b.socket("adb", 73, 25),
    b.socket("adb", 91, 25),
    b.jack(110, 25, 9),
    b.jack(127, 25, 9),
  ],
});

export const MAC_630 = beigeBox({
  W: 320,
  D: 419.1,
  H: 109.2,
  plinth: 14,
  inset: 1,
  r: 3,
  topRibs: 12,
  sideVents: 5,
  runners: true,
  front: (f, base) => [...cdDoor(f, -62, 72, 120), ...slot35(f, 62, 78), f.mark("key", 138, 62, 7, 5, { cols: 2, gap: 1 }), f.mark("panel", 138, 84, 18, 10), ...power(f, 138, 44), named("Macintosh", -100, 45, 419.1 / 2, 7), named("LC 630", -100, 33, 419.1 / 2), f.round("dark", 40, base + 4, 2, { cols: 18, gap: 2 })],
  // measured off photographs of its back
  back: (b) => [
    b.mark("dark", -43, 68, 2, 18, { cols: 9, gap: 4 }),
    b.mark("shell", 111, 79, 60, 16, { mat: PLATINUM }),
    b.socket("da-15", 111, 79),
    b.mark("shell", -106, 33, 40, 32, { mat: PLATINUM }),
    b.socket("mains-c14", -106, 33),
    b.socket("adb", -64, 24),
    b.socket("mini-din-8", -46, 24),
    b.socket("mini-din-8", -29, 24),
    b.socket("db-25", 11, 24),
    b.jack(47, 24, 7),
    b.jack(61, 24, 7),
  ],
});

// Measured off a photograph of a Power Macintosh 7500's back: the vent, the power outlet over the inlet, three slot covers and the row of sockets along the foot.
const outriggerBack = (b: Face): Piece[] => [
  b.mark("dark", -92, 96, 139, 3.4, { rows: 8, gapY: 8 }),
  b.socket("mains-c14", 14, 118),
  b.socket("mains-c13", 14, 88),
  b.round("key", 14, 66, 7),
  ...[117, 135, 153].map((x) => b.mark("shell", x, 78, 15, 98, { r: 1, mat: "alu" })),
  b.mark("shell", 140, 138, 58, 22, { r: 1, mat: "console-white" }),
  b.socket("db-25", -83, 28),
  b.socket("ethernet", -13, 28),
  b.socket("mini-din-8", 13, 39),
  b.socket("mini-din-8", 13, 25),
  b.socket("da-15", 42, 28),
  b.socket("adb", 71, 28),
  b.jack(87, 37, 7),
  b.jack(87, 26, 7),
];

export const MAC_7200 = beigeBox({
  W: 365,
  D: 430,
  H: 156.2,
  plinth: 20,
  inset: 1,
  r: 3,
  topRibs: 8,
  sideVents: 6,
  runners: true,
  // from a photograph of a 7200: the slot over the disc door on the right, a blank door beside it, a speaker to the left, the power button under that
  front: (f, base) => [...slot35(f, 93, 128), ...cdDoor(f, 93, 88, 140), f.mark("shell", -30, 80, 96, 42, { r: 2 }), f.round("dark", -130, 80, 2.2, { cols: 10, rows: 8, gap: 3.6 }), ...power(f, -140, base - 8), f.mark("dark", 0, base + 2, 355, 1.2), named("Power Macintosh", -135, 118, 215, 6.5, "plastic-char", { wide: 66 }), named("7200", -135, 107, 215), named("PowerPC", 18, 128, 215, 7, "plastic-char", { lean: 0.22 })],
  // the 7500 and 7600 add the network connector of the older kind and the picture and sound sockets in a column of their own
  back: (b) => [
    ...outriggerBack(b),
    b.socket("aaui", -39, 26),
    ...[109, 94].flatMap((y) => [b.socket("rca", 69, y), b.socket("rca", 84, y)]),
    b.socket("rca", 69, 77),
    b.socket("s-video", 69, 59),
  ],
});

export const MAC_4400 = beigeBox({
  W: 384,
  D: 441.2,
  H: 137.9,
  plinth: 10,
  inset: 2,
  r: 3,
  topRibs: 8,
  front: (f) => [...cdDoor(f, -60, 86), ...slot35(f, 90, 92), f.round("dark", -150, 60, 2, { cols: 10, rows: 5, gap: 3.4 }), ...power(f, 170, 40), f.mark("dark", 0, 22, 370, 1.2), named("Power Macintosh", 0, 40, 441.2 / 2), named("4400", 0, 29, 441.2 / 2), named("PowerPC", -168, 92, 441.2 / 2, 7, "plastic-char", { lean: 0.22 })],
  // measured off a photograph of a Power Macintosh 7220's back, the same machine under its other name
  back: (b) => [
    b.round("dark", -135, 82, 36),
    b.socket("mains-c14", -61, 68),
    b.socket("db-25", 8, 62),
    b.socket("adb", 31, 20),
    b.socket("mini-din-8", 48, 20),
    b.socket("mini-din-8", 65, 20),
    b.jack(101, 20, 7),
    b.jack(114, 20, 7),
    b.socket("da-15", 147, 20),
  ],
});

/** The beige G3 desktop, from a photograph: a drive and zip door under a sloping top, a speaker to the left, ribs on its sides. */
export const MAC_G3_DESKTOP = beigeBox({
  W: 365.8,
  D: 429.3,
  H: 160,
  plinth: 18,
  inset: 1,
  r: 3,
  topRibs: 10,
  sideVents: 7,
  runners: true,
  front: (f, base) => [
    ...slot35(f, 88, 128),
    f.mark("shell", 88, 88, 174, 44, { r: 2 }),
    f.mark("shell", -26, 76, 110, 56, { r: 2 }),
    f.mark("dark", 88, 96, 150, 1.4, { over: 1 }),
    f.round("key", 152, 76, 6, { over: 1 }),
    ...slot35(f, -26, 84).slice(0, 1),
    f.round("dark", -130, 80, 2.2, { cols: 10, rows: 6, gap: 3.6 }),
    ...power(f, -130, base - 2),
    f.mark("dark", 0, base + 8, 356, 1.2),
  ],
  // the same case as the 7500, photographed from behind
  back: outriggerBack,
});
