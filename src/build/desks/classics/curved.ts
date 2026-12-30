// The curved G3 All-in-One and eMac.
import * as THREE from "three";
import { lean, type DeskSpec, onFace, onFront, sliced } from "../../desk.ts";
import { signed } from "../../gadgets/printed.ts";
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
      signed("plastic-char", "Power Macintosh G3", 6.5, lean(degrees, 14, F).multiply(onFront(0, 72, F + 0.3)), { weight: 0.15, wide: 82 }),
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
  // the shell's right side draws in towards the back: a face `out` from the middle, turned as the side turns at `x`, which runs back along it
  const side = (x: number, out: number, turn: number) =>
    onFace("right", out, new THREE.Matrix4().makeTranslation(out, 0, -x).multiply(new THREE.Matrix4().makeRotationY((turn * Math.PI) / 180)).multiply(new THREE.Matrix4().makeTranslation(-out, 0, x)));
  return {
    pieces: [
      { is: "loft", mat: "pale-glass", frame, rings: sliced(outline, (t) => ({ w: W - (t - 0.35) * 420, r: 26 + t * 90 }), 4, { degrees, pivot: [10, F], from: 0.84, to: 1 }) },
      { is: "loft", mat: "plastic-white", frame, rings: sliced(outline, (t) => ({ w: t < 0.35 ? W : W - (t - 0.35) * 420, r: 26 + t * 90 }), 14, { degrees, pivot: [10, F], from: 0, to: 0.84 }) },
      f.mark("panel", 0, 252, 330, 246, { mat: "bezel" }),
      { is: "screen", frame, at: [0, 252, F + 0.3], w: 320, h: 240 },
      f.round("dark", -130, 72, 42),
      f.round("dark", 130, 72, 42),
      f.mark("shell", 0, 72, 150, 34, { r: 17, mat: "plastic-white" }),
      // measured off a photograph of its right side: the sockets in a row, the power button behind them, each on the shell where it stands
      ...([
        [-129, "audio", 203, 0], [-114, "audio", 203, 0], [-102, "usb-a", 203, 0], [-90, "usb-a", 203, 0], [-78, "usb-a", 202.6, 4], [-66, "firewire-400", 201.7, 5],
        [-53, "firewire-400", 198.3, 27], [-37, "rj-11", 190, 28], [-20, "ethernet", 181.3, 28], [-3, "mini-vga", 172.5, 28],
      ] as const).map(([x, kind, out, turn]) => (kind === "audio" ? side(x, out, turn).jack(x, 67, 5) : side(x, out, turn).socket(kind, x, 67, true))),
      side(35, 152, 28).round("key", 35, 70, 12),
    ],
    prints: [{ id: "front", at: [0, 60, F + 0.3], turn: [0, 0, 0], w: 110, h: 20 }],
  };
})();
