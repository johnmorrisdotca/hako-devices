// The compact Macs and the Lisa: the upright box with its picture in a recess.
import { type DeskSpec, block, onFace, type Piece } from "../../desk.ts";
import type { Material } from "../../kit.ts";
import { BEIGE, type Face, named, PLATINUM, ribs } from "./shared.ts";

interface Compact {
  W: number;
  D: number;
  H: number;
  mat: Material;
  plinth: number;
  bezel: readonly [number, number];
  picture: readonly [number, number];
  y: number;
  front: (f: Face) => Piece[];
  back: (b: Face) => Piece[];
  /** Rounder corners, on the later ones. */
  r?: number;
}

/** A compact Mac: an upright box tapering a little to its back, the handle in its top, the picture in a recess, the sockets low in its back. */
function compact({ W, D, H, mat, plinth, bezel, picture, y, front, back, r = 6 }: Compact): DeskSpec {
  const F = D / 2;
  const body = H - plinth;
  const f = onFace("front", F);
  const b = onFace("back", -F + 3);
  return {
    pieces: [
      block(mat, 0, 0, W - 8, D - 10, 0, plinth + 4),
      {
        is: "loft",
        mat,
        rings: [
          { z: F, w: W, h: body, y: plinth + body / 2, r },
          { z: F - 90, w: W, h: body, y: plinth + body / 2, r: r + 2 },
          { z: -F + 3, w: W - 12, h: body - 10, y: plinth + body / 2 - 3, r: r + 6 },
        ],
      },
      f.mark("panel", 0, y, bezel[0], bezel[1], { r: 6, mat: "plastic-grey" }),
      { is: "screen", at: [0, y, F + 0.3], w: picture[0], h: picture[1], radius: 10, kind: "panel" },
      ...front(f),
      // the grip in its top
      onFace("top", H - 6.5).mark("slot", 0, -F + 50, 130, 16, { r: 7 }),
      ...back(b),
    ],
    prints: [{ id: "front", at: [0, plinth + 18, F + 0.3], turn: [0, 0, 0], w: W * 0.5, h: 14 }],
  };
}

export const MAC_128K = compact({
  W: 243.8,
  D: 276.9,
  H: 345.4,
  mat: BEIGE,
  plinth: 12,
  bezel: [205, 165],
  picture: [175, 130],
  y: 240,
  front: (f) => [f.mark("dark", 0, 130, 225, 1.4), f.mark("slot", 42, 82, 92, 5, { r: 2 }), f.mark("dark", 0, 28, 225, 1.4)],
  // measured off a scan of an original Macintosh's back: mouse, floppy, printer, modem and sound along the foot, the power inlet and its switch above
  back: (b) => [
    b.socket("de-9-female", -82, 20),
    b.socket("db-19", -33, 20),
    b.socket("de-9-female", 17, 20),
    b.socket("de-9-female", 59, 20),
    b.jack(87, 20, 9),
    b.socket("mains-c14", 98, 105),
    b.mark("key", 100, 160, 14, 26, { r: 2 }),
  ],
});

export const MAC_SE = compact({
  W: 246.1,
  D: 276.9,
  H: 345.4,
  mat: PLATINUM,
  plinth: 22,
  bezel: [205, 165],
  picture: [175, 130],
  y: 240,
  front: (f) => [
    ribs(f, 11, 200, 18),
    // two drive slots among four long grooves, as in the photograph
    f.mark("slot", 42, 128, 92, 4, { r: 1 }),
    f.mark("slot", 42, 72, 92, 4, { r: 1 }),
    f.mark("dark", 0, 100, 220, 1.2, { rows: 4, gapY: 9 }),
    f.round("dark", 98, 128, 3),
    f.round("dark", 98, 72, 3),
    named("Macintosh SE", 72, 56, 276.9 / 2, 6.5, "plastic-char", { wide: 52 }),
  ],
  // the power inlet and its switch are read from a photograph of an SE's back (Mac-se-snF850AXNM5010); the row of sockets, left to right, from its board (Apple Macintosh SE Main PCB) and its
  // chassis (Macintosh SE Inside), all on Wikimedia Commons; how high the row stands is judged
  back: (b) => [
    b.socket("adb", -86, 40),
    b.socket("adb", -69, 40),
    b.socket("db-19", -33, 40),
    b.socket("db-25", 25, 40),
    b.socket("mini-din-8", 64, 40),
    b.socket("mini-din-8", 84, 40),
    b.jack(101, 40, 7),
    b.socket("mains-c14", 61, 127),
    b.mark("key", 89, 132, 14, 18, { r: 2 }),
  ],
});

export const MAC_CLASSIC = compact({
  W: 246.4,
  D: 284.5,
  H: 335.3,
  mat: PLATINUM,
  plinth: 8,
  bezel: [205, 165],
  picture: [175, 130],
  y: 232,
  r: 12,
  front: (f) => [f.mark("slot", 44, 98, 92, 4, { r: 1 }), f.mark("dark", 0, 62, 220, 1.2, { rows: 3, gapY: 9 }), f.round("dark", 100, 98, 3), named("Macintosh Classic", -58, 80, 284.5 / 2, 6.5, "plastic-char", { wide: 66 })],
  // from a photograph of a Classic II's row of sockets, less its microphone's
  back: (b) => [
    b.socket("adb", -76, 30),
    b.socket("db-19", -40, 30),
    b.socket("db-25", 17, 30),
    b.socket("mini-din-8", 56, 30),
    b.socket("mini-din-8", 75, 30),
    b.jack(93, 30, 9),
  ],
});

/** The Color Classic: a taller face with the picture in a deep wide recess, the slot and the buttons below it, a speaker in the base between two round feet. */
export const MAC_COLOR_CLASSIC: DeskSpec = (() => {
  const W = 251.5;
  const D = 320;
  const H = 368.3;
  const F = D / 2;
  const foot = 28;
  const f = onFace("front", F);
  return {
    pieces: [
      block(PLATINUM, 0, -4, W - 10, D - 40, 0, foot + 4, { r: 30, edge: 4 }),
      { is: "loft", mat: PLATINUM, rings: [{ z: F, w: W, h: H - foot, y: foot + (H - foot) / 2, r: 6 }, { z: F - 60, w: W, h: H - foot, y: foot + (H - foot) / 2, r: 12 }, { z: -F + 4, w: W - 40, h: H - foot - 40, y: foot + (H - foot) / 2 - 8, r: 22 }] },
      f.mark("panel", 0, 232, 196, 150, { r: 6, mat: "plastic-grey" }),
      { is: "screen", at: [0, 232, F + 0.3], w: 168, h: 126, radius: 8 },
      f.mark("slot", 48, 112, 84, 4, { r: 1 }),
      f.mark("key", -56, 112, 9, 6, { cols: 2, gap: 2 }),
      f.mark("key", -16, 112, 9, 6, { cols: 2, gap: 2 }),
      f.round("light", -84, 112, 3),
      named("Macintosh", 16, 78, F, 6.5),
      f.round("dark", 0, 16, 2.4, { cols: 14, rows: 3, gap: 4.4 }),
      onFace("top", H - 37).mark("slot", 0, -F + 62, 120, 14, { r: 6 }),
    ],
    prints: [{ id: "front", at: [0, 60, F + 0.3], turn: [0, 0, 0], w: 100, h: 14 }],
  };
})();

/** The Lisa, and the Macintosh XL after it: wide, the picture to the left of the drive. */
export const LISA: DeskSpec = (() => {
  const W = 475;
  const D = 350.5;
  const H = 386.1;
  const F = D / 2;
  const f = onFace("front", F);
  return {
    pieces: [
      block(BEIGE, 0, 30, W, D - 60, 0, 40),
      block(BEIGE, 0, 0, W, D, 40, H, { r: 8, edge: 3 }),
      // from a photograph of a Lisa 2: the picture to the left, a block of vents over the drive to its right
      f.mark("panel", -82, 220, 262, 240, { r: 6, mat: "plastic-grey" }),
      { is: "screen", at: [-82, 220, F + 0.3], w: 220, h: 165, radius: 8, kind: "panel" },
      f.mark("dark", 150, 300, 110, 2, { rows: 12, gapY: 4 }),
      f.mark("slot", 150, 150, 92, 4, { r: 1 }),
      f.mark("shell", 186, 150, 22, 10, { r: 2, mat: "alu-dark", over: 1 }),
      onFace("left", -W / 2).mark("dark", 90, H - 40, 110, 2, { rows: 6, gapY: 3 }),
    ],
    prints: [{ id: "front", at: [0, 76, F + 0.3], turn: [0, 0, 0], w: 240, h: 20 }],
  };
})();
