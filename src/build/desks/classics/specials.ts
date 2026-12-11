// The one-off Macs: the Portable, the Twentieth Anniversary Macintosh and the G4 Cube.
import { lean, type DeskSpec, block, onFace } from "../../desk.ts";
import type { Material } from "../../kit.ts";
import { BEIGE } from "./shared.ts";

/** The Macintosh Portable, from a photograph: the lid stands up, its picture between two square panels; on the deck the keys to the left and the ball to the right, a band of slits behind them. */
export const MAC_PORTABLE: DeskSpec = (() => {
  const W = 387.3;
  const D = 366.5;
  const H = 102.9;
  const F = D / 2;
  const hingeY = H - 8;
  const hingeZ = -F + 30;
  const hinge = lean(14, hingeY, hingeZ);
  const f = onFace("front", hingeZ, hinge);
  const top = onFace("top", 60.4, lean(-10.2, 60, 70));
  return {
    pieces: [
      { is: "side", mat: BEIGE, w: W, points: [[F, 0], [-F, 0], [-F, H - 8], [-F + 60, H - 8], [F - 22, 44], [F, 28]] },
      { is: "loft", mat: BEIGE, frame: hinge, rings: [{ z: hingeZ, w: W, h: 226, y: hingeY + 113, r: 4 }, { z: hingeZ - 18, w: W, h: 226, y: hingeY + 113, r: 4 }] },
      f.mark("panel", 0, hingeY + 120, 256, 172, { mat: "plastic-grey" }),
      { is: "screen", frame: hinge, at: [0, hingeY + 120, hingeZ + 0.3], w: 244, h: 160, kind: "panel" },
      f.mark("shell", -158, hingeY + 150, 34, 40, { mat: BEIGE }),
      f.mark("shell", 158, hingeY + 150, 34, 40, { mat: BEIGE }),
      // on the deck, lying on its slope
      top.mark("key", -56, 72, 15, 15, { cols: 14, rows: 5, gap: 3 }),
      top.mark("shell", 136, 74, 80, 80, { r: 4, mat: "plastic-grey" }),
      top.round("metal", 136, 70, 42, { over: 1 }),
    ],
    prints: [{ id: "lid", at: [0, hingeY + 113, hingeZ - 18.3], turn: [0, 180, 0], w: 180, h: 30, frame: hinge }],
  };
})();

/** The Twentieth Anniversary Macintosh: a tall thin slab leaning back on a metal foot, its flat picture over a band of controls and the drive between its two speakers, from photographs. */
export const TAM: DeskSpec = (() => {
  const W = 419.1;
  const H = 444.5;
  const T = 42;
  const shell: Material = "shell-graphite";
  const y0 = 6;
  const z = 70;
  const tilt = lean(14, y0, z);
  const f = onFace("front", z, tilt);
  const P = H - y0 + 10;
  return {
    pieces: [
      // two wide feet behind it
      { is: "side", mat: "alu", x: -150, w: 18, points: [[z - T, 0], [-127, 0], [-127, 6], [z - T - 10, 260], [z - T, 260]] },
      { is: "side", mat: "alu", x: 150, w: 18, points: [[z - T, 0], [-127, 0], [-127, 6], [z - T - 10, 260], [z - T, 260]] },
      { is: "loft", mat: shell, frame: tilt, rings: [{ z, w: W, h: P, y: y0 + P / 2, r: 4 }, { z: z - T * 0.6, w: W, h: P, y: y0 + P / 2, r: 4 }, { z: z - T, w: W - 24, h: P - 20, y: y0 + P / 2, r: 8 }] },
      // the speakers' cloth at each side, the picture's frame and the picture
      f.mark("shell", -W / 2 + 28, y0 + P / 2, 56, P - 6, { mat: "plastic-char" }),
      f.mark("shell", W / 2 - 28, y0 + P / 2, 56, P - 6, { mat: "plastic-char" }),
      f.mark("panel", 0, y0 + P * 0.68, 300, 230, { mat: "plastic-char" }),
      { is: "screen", frame: tilt, at: [0, y0 + P * 0.68, z + 0.3], w: 262, h: 196 },
      // under it: the door over the disc drive between the slider panels, the floppy's slit in the door
      f.mark("shell", 0, y0 + 90, 150, 150, { mat: "alu-dark", r: 2 }),
      f.mark("slot", 0, y0 + 40, 60, 3, { over: 1 }),
      f.mark("slot", 44, y0 + 80, 3, 40, { over: 1 }),
      f.mark("shell", -106, y0 + 90, 60, 150, { mat: "plastic-grey" }),
      f.mark("shell", 106, y0 + 90, 60, 150, { mat: "plastic-grey" }),
      f.mark("slot", -116, y0 + 130, 3, 26, { cols: 2, gap: 14, over: 1 }),
      f.mark("slot", 110, y0 + 110, 3, 42, { over: 1 }),
      f.round("dark", -116, y0 + 30, 5, { rows: 2, gap: 8 }),
    ],
    prints: [{ id: "back", at: [0, y0 + P * 0.85, z - T - 0.3], turn: [0, 180, 0], w: 200, h: 30, frame: tilt }],
  };
})();

/** The Power Mac G4 Cube: the metal cube hung in a clear case, the vent and two handles' slots in its top, its sockets on its underside. */
export const G4_CUBE: DeskSpec = (() => {
  const W = 195.6;
  const H = 248.9;
  const inner = 180;
  const y0 = 50;
  const F = inner / 2;
  const f = onFace("front", F);
  const top = onFace("top", H);
  return {
    pieces: [
      block("alu", 0, 0, inner, inner, y0, H - 12),
      top.mark("shell", 0, 0, 96, 40, { r: 20, mat: "alu" }),
      top.mark("slot", 0, 0, 90, 3, { rows: 7, gapY: 2, over: 1 }),
      top.mark("metal", -70, 0, 8, 8, { round: true }),
      top.mark("metal", 70, 0, 8, 8, { round: true }),
      top.mark("dark", 0, 70, 120, 3, { r: 1 }),
      top.mark("dark", 0, -70, 120, 3, { r: 1 }),
      f.mark("dark", 0, y0 - 0.5, inner, 0.5),
      // the clear case, last: all that is behind it shows through
      { is: "loft", mat: "clear", rings: [{ z: W / 2, w: W, h: H, y: H / 2, r: 6 }, { z: -W / 2, w: W, h: H, y: H / 2, r: 6 }] },
    ],
    prints: [{ id: "front", at: [0, (H + y0) / 2, F + 0.3], turn: [0, 0, 0], w: 90, h: 20 }],
  };
})();
