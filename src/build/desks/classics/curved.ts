// The curved G3 All-in-One and eMac.
import { lean, type DeskSpec, onFace, sliced } from "../../desk.ts";
import { PLATINUM } from "./shared.ts";

/** The G3 All-in-One: the tube and the drives in one tall curved shell, a pale front over a teal flash of its colour. */
export const G3_ALL_IN_ONE: DeskSpec = (() => {
  const W = 408.4;
  const D = 457.2;
  const H = 506;
  const F = D / 2;
  const outline: readonly (readonly [number, number])[] = [
    [F, 14],
    [F - 60, H],
    [-40, H - 26],
    [-F + 60, H - 150],
    [-F, 240],
    [-F + 30, 60],
    [-F + 100, 0],
    [F - 20, 0],
  ];
  const f = onFace("front", F, lean(7, 14, F));
  const degrees = 7;
  return {
    pieces: [
      { is: "loft", mat: PLATINUM, frame: lean(degrees, 14, F), rings: sliced(outline, (t) => ({ w: t < 0.5 ? W : W - (t - 0.5) * 300, r: 26 + t * 70 }), 14, { degrees, pivot: [14, F] }) },
      f.mark("panel", 0, 330, 300, 240, { r: 16, mat: "plastic-grey" }),
      { is: "screen", frame: lean(degrees, 14, F), at: [0, 330, F + 0.3], w: 281, h: 215, radius: 12 },
      // from a photograph of its front: two curved slots side by side over the disc door, a grille each side
      f.mark("slot", -74, 150, 88, 5, { r: 2 }),
      f.mark("slot", 74, 150, 88, 5, { r: 2 }),
      f.mark("shell", 0, 100, 150, 26, { r: 2, mat: PLATINUM }),
      f.mark("dark", 0, 92, 130, 1, { over: 1 }),
      f.round("dark", -170, 120, 2.2, { cols: 6, rows: 10, gap: 3.6 }),
      f.round("dark", 170, 120, 2.2, { cols: 6, rows: 10, gap: 3.6 }),
    ],
    prints: [{ id: "front", at: [0, 84, F + 0.3], turn: [0, 0, 0], w: 120, h: 12 }],
  };
})();

/** The eMac: a white tube with a flat face, the speakers either side of a pill under the picture, the sockets in its right side. */
export const EMAC: DeskSpec = (() => {
  const W = 406;
  const D = 433;
  const H = 406;
  const F = D / 2;
  const outline: readonly (readonly [number, number])[] = [
    [F, 10],
    [F - 62, H],
    [F - 130, H - 8],
    [-50, H - 50],
    [-F + 30, 220],
    [-F, 150],
    [-F + 10, 66],
    [-F + 70, 0],
    [F - 20, 0],
  ];
  const degrees = 9;
  const frame = lean(degrees, 10, F);
  const f = onFace("front", F, frame);
  const right = onFace("right", W * 0.46);
  return {
    pieces: [
      { is: "loft", mat: "pale-glass", frame, rings: sliced(outline, (t) => ({ w: W - (t - 0.35) * 420, r: 26 + t * 90 }), 4, { degrees, pivot: [10, F], from: 0.84, to: 1 }) },
      { is: "loft", mat: "plastic-white", frame, rings: sliced(outline, (t) => ({ w: t < 0.35 ? W : W - (t - 0.35) * 420, r: 26 + t * 90 }), 14, { degrees, pivot: [10, F], from: 0, to: 0.84 }) },
      f.mark("panel", 0, 252, 330, 246, { mat: "bezel" }),
      { is: "screen", frame, at: [0, 252, F + 0.3], w: 320, h: 240 },
      f.round("dark", -130, 72, 42),
      f.round("dark", 130, 72, 42),
      f.mark("shell", 0, 72, 150, 34, { r: 17, mat: "plastic-white" }),
      // measured off a photograph of its right side: the sockets in a long dish, the power button behind it
      right.mark("shell", -61, 67, 155, 20, { r: 10, mat: "plastic-grey" }),
      right.jack(-129, 67, 5),
      right.jack(-114, 67, 5),
      ...[-102, -90, -80].map((x) => right.port(x, 67, 5.6, 13, 0.6, { over: 1 })),
      ...[-69, -57].map((x) => right.port(x, 67, 6.3, 10, 1, { over: 1 })),
      right.port(-42, 67, 10, 10, 1, { over: 1 }),
      right.port(-22, 67, 13, 12, 1, { over: 1 }),
      right.port(-5, 67, 5, 10, 1, { over: 1 }),
      right.round("key", 35, 70, 12),
    ],
    prints: [{ id: "front", at: [0, 60, F + 0.3], turn: [0, 0, 0], w: 110, h: 20 }],
  };
})();
