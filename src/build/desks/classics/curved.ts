// The curved Macs of 1999 to 2004: the G3 and G4 towers, the G3 All-in-One and the eMac.
import { lean, type DeskSpec, onFace, type Piece, sliced } from "../../desk.ts";
import type { Material } from "../../kit.ts";
import { type Face, PLATINUM } from "./shared.ts";

const CW = 226;
const CD = 467;
const CH = 432;

interface Curved {
  shell: Material;
  panel: Material;
  handles: Material;
  front: (f: Face) => Piece[];
}

/** The tower of 1999 to 2004: a metal or plastic body between two side panels, a curved front and back, and four clear handles at its corners. */
function curvedTower({ shell, panel, handles, front }: Curved): DeskSpec {
  const F = CD / 2;
  const f = onFace("front", F - 6);
  const b = onFace("back", -F + 6);
  const handle = (z: number, y: number, out: number): Piece => ({ is: "tube", mat: handles, r: 8, points: [[-78, y, z], [-44, y + out * 8, z], [44, y + out * 8, z], [78, y, z]] });
  return {
    pieces: [
      handle(-F + 16, CH - 8, 1),
      handle(-F + 16, 8, -1),
      // the side panels, each side of the body
      { is: "side", mat: panel, x: -CW / 2 + 2, w: 4, edge: 0.8, points: [[F - 14, 10], [F - 2, 40], [F - 2, CH - 40], [F - 14, CH - 10], [-F + 14, CH - 10], [-F + 2, CH - 40], [-F + 2, 40], [-F + 14, 10]] },
      {
        is: "side",
        mat: shell,
        w: CW - 8,
        points: [[F - 6, 30], [F - 6, CH - 30], [F - 28, CH - 8], [-F + 28, CH - 8], [-F + 6, CH - 30], [-F + 6, 30], [-F + 28, 8], [F - 28, 8]],
      },
      { is: "side", mat: panel, x: CW / 2 - 2, w: 4, edge: 0.8, points: [[F - 14, 10], [F - 2, 40], [F - 2, CH - 40], [F - 14, CH - 10], [-F + 14, CH - 10], [-F + 2, CH - 40], [-F + 2, 40], [-F + 14, 10]] },
      handle(F - 16, CH - 8, 1),
      handle(F - 16, 8, -1),
      ...front(f),
      // the door's latch and the screws in the right panel
      onFace("right", CW / 2).mark("shell", 0, CH - 56, 40, 66, { r: 20, mat: "clear" }),
      onFace("right", CW / 2).round("metal", 0, CH / 2, 7, { cols: 2, rows: 2, gap: 330, gapY: 300 }),
      // measured off a photograph of the back: sockets high on the left, the fan and the power inlet on the right, the cards below
      b.mark("panel", -40, CH - 150, 54, 180, { r: 4 }),
      b.mark("slot", -44, CH - 120, 10, 7, { rows: 6, gapY: 8, over: 1 }),
      b.round("panel", 54, CH - 80, 66),
      b.round("slot", 54, CH - 80, 58, { over: 1 }),
      b.port(54, CH - 160, 28, 20, 2),
      b.round("dark", 62, 110, 2.2, { cols: 8, rows: 16, gap: 4 }),
      b.mark("shell", -30, 120, 96, 10, { rows: 4, gapY: 10, mat: "alu" }),
    ],
    prints: [{ id: "side", at: [CW / 2 + 0.2, CH / 2 - 40, 0], turn: [0, 90, 0], w: 160, h: 30 }],
  };
}

export const G3_BLUE = curvedTower({
  // its side and colours from a photograph; no photograph of its front was opened, so only the bays and the power button are placed
  shell: "plastic-blue",
  panel: "plastic-white",
  handles: "plastic-white",
  front: (f) => [f.mark("shell", 0, 280, 120, 22, { r: 11, mat: "plastic-white" }), f.mark("shell", 0, 240, 120, 22, { r: 11, mat: "plastic-white" }), f.round("key", 0, 200, 12)],
});

export const G4_GRAPHITE = curvedTower({
  shell: "plastic-graphite",
  panel: "plastic-graphite",
  handles: "plastic-graphite",
  // no photograph of it was opened: the Quicksilver's shape in graphite, the bays and the power button only
  front: (f) => [f.mark("shell", 0, 280, 120, 22, { r: 11, mat: "alu-dark" }), f.mark("shell", 0, 240, 120, 22, { r: 11, mat: "alu-dark" }), f.round("key", 0, 200, 12)],
});

export const G4_QUICKSILVER = curvedTower({
  shell: "alu",
  panel: "alu",
  handles: "clear",
  front: (f) => [f.mark("shell", 0, 300, 136, 38, { r: 19, mat: "shell-silver" }), f.mark("shell", 0, 248, 136, 38, { r: 19, mat: "shell-silver" }), f.round("key", 0, 196, 12), f.round("light", 0, 176, 2), f.round("slot", 0, 112, 36)],
});

export const G4_MDD = curvedTower({
  shell: "alu",
  panel: "alu",
  handles: "clear",
  front: (f) => [
    f.round("metal", 0, CH - 76, 30),
    f.mark("shell", 0, 240, 148, 148, { r: 6, mat: "plastic-white" }),
    f.mark("dark", 0, 232, 148, 1, { over: 1 }),
    f.round("key", 0, 296, 8, { over: 1 }),
    f.mark("slot", 0, 94, 15, 40, { cols: 4, gap: 16, r: 7 }),
  ],
});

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
