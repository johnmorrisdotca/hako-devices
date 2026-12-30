// The all-in-ones with a tube: the LC 520 and the Macintosh TV, the 5200 and the 5400.
import { type DeskSpec, block, onFace } from "../../desk.ts";
import type { Material } from "../../kit.ts";
import { cdDoor, named, PLATINUM, power, slot35 } from "./shared.ts";

/** An all-in-one with a tube over a base of drives: the LC 520 and its kin, and in black the Macintosh TV. */
function allInOne(mat: Material, name: string, ink: Material): DeskSpec {
  const W = 342.9;
  const D = 419.1;
  const H = 454.7;
  const F = D / 2;
  const baseH = 150;
  const f = onFace("front", F);
  return {
    pieces: [
      block(mat, 0, 0, W - 30, D - 30, 0, 20, { r: 16, edge: 2 }),
      {
        is: "loft",
        mat,
        rings: [
          { z: F, w: W, h: H - 20, y: 20 + (H - 20) / 2, r: 8 },
          { z: F - 90, w: W, h: H - 20, y: 20 + (H - 20) / 2, r: 12 },
          { z: -F + 90, w: W - 70, h: H - 100, y: 90 + (H - 100) / 2 - 20, r: 40 },
          { z: -F + 2, w: W - 120, h: H - 180, y: 160 + (H - 180) / 2 - 60, r: 50 },
        ],
      },
      f.mark("panel", 0, 320, 300, 226, { r: 8, mat: "plastic-grey" }),
      { is: "screen", at: [0, 320, F + 0.3], w: 272, h: 204, radius: 10 },
      ...cdDoor(f, -66, baseH - 44, 124),
      ...slot35(f, 76, baseH - 38),
      f.round("dark", 0, 40, 2.2, { cols: 34, rows: 4, gap: 3.8 }),
      ...power(f, 150, 80),
      named(name, 0, 80, F, 6.5, ink),
    ],
    prints: [{ id: "front", at: [0, 66, F + 0.3], turn: [0, 0, 0], w: 120, h: 14 }],
  };
}

export const MAC_LC_520 = allInOne(PLATINUM, "Macintosh", "plastic-char");
export const MAC_TV = allInOne("plastic-char", "Macintosh TV", "band-grey");

/** A CRT over a band of drives between two grilles, from a photograph of a Performa 5260, on a low swivel foot. The 5400s and 5500s are rounder and softer. */
function slabCrt({ W, D, H, soft }: { W: number; D: number; H: number; soft: boolean }): DeskSpec {
  const F = D / 2;
  const foot = 24;
  const bandTop = foot + 92;
  const f = onFace("front", F);
  const b = onFace("back", -F + 2);
  const r = soft ? 20 : 8;
  return {
    pieces: [
      block(PLATINUM, 0, 8, W - 60, D - 80, 0, foot + 2, { r: 18, edge: 2 }),
      {
        is: "loft",
        mat: PLATINUM,
        rings: [
          { z: F, w: W, h: H - foot, y: foot + (H - foot) / 2, r },
          { z: F - 70, w: W, h: H - foot, y: foot + (H - foot) / 2, r: r + 4 },
          { z: -F + 2, w: W - 120, h: H - foot - 120, y: foot + (H - foot) / 2 - 20, r: r + 24 },
        ],
      },
      f.mark("panel", 0, bandTop + 170, W - 88, 240, { r: 6, mat: "plastic-grey" }),
      { is: "screen", at: [0, bandTop + 170, F + 0.3], w: W - 108, h: 210, radius: 8 },
      f.mark("shell", 0, foot + 50, W - 90, 80, { r: 2 }),
      f.round("dark", -W / 2 + 22, foot + 50, 2, { cols: 5, rows: 8, gap: 4 }),
      f.round("dark", W / 2 - 22, foot + 50, 2, { cols: 5, rows: 8, gap: 4 }),
      ...cdDoor(f, -64, foot + 58, 124),
      ...slot35(f, 60, foot + 62),
      f.mark("key", 56, foot + 36, 7, 5, { cols: 4, gap: 1 }),
      f.mark("panel", 104, foot + 36, 24, 10),
      f.round("key", 140, foot + 36, 8),
      // measured off a photograph of a 5260's back; none was opened for the softer ones
      ...(soft
        ? []
        : [
            b.mark("shell", -115, 244, 34, 62, { mat: PLATINUM, r: 2 }),
            b.mark("key", -115, 266, 20, 11, { r: 2 }),
            b.socket("mains-c14", -115, 232),
            b.mark("shell", 0, 150, 340, 90, { mat: PLATINUM }),
            b.socket("adb", -115, 134),
            b.socket("mini-din-8", -93, 134),
            b.socket("mini-din-8", -70, 134),
            b.socket("db-25", -21, 134),
            b.jack(25, 134, 9),
            b.jack(43, 134, 9),
          ]),
    ],
    prints: [{ id: "front", at: [0, foot + 18, F + 0.3], turn: [0, 0, 0], w: 110, h: 12 }],
  };
}

export const MAC_5200 = slabCrt({ W: 406.4, D: 383.5, H: 444.5, soft: false });
export const MAC_5400 = slabCrt({ W: 406.4, D: 383.5, H: 444.5, soft: true });
