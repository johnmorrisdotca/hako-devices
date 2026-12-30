// The Commodore SX-64 of 1984, a Commodore 64 with a colour screen and a disk drive in a case that is carried by its handle: 14.7 by 14.7 by 5 inches (368 by 368 by 127 mm; C64-Wiki). Drawn in
// use: the case stands on its handle, and the keyboard, which is the lid when the machine is shut, lies in front on its cable. The front was taken from a CC BY photograph (Wikimedia Commons,
// Commodore SX-64 at 35c3 01 by Ismael Olea), laid straight by its blue line and checked by the width of a half-height drive. The sides, the top, the underside, the back and the keyboard were
// measured on share-alike ones (Commodore SX 64 foto1 and foto2 by Piergiovanna Grossi, - standing and - connectors by Hedning) and on two of C64-Wiki, the scale by the keys' pitch of
// 19.05 mm. The cable's length is not stated anywhere: its run is an estimate. The right side is drawn as the left one:
// the one photograph found of it was only looked at. No badge, no word and no mark on any key.
import * as THREE from "three";
import type { Material } from "../kit.ts";
import { type DeskSpec, onFace, onFront, type Piece } from "../desk.ts";
import { cap, FOURTH_NAMES, type KeyPlace, ones, PITCH, row, SECOND_NAMES, slope, THIRD_NAMES, TOP_NAMES } from "./commodore-parts.ts";

const W = 368;
const H = 127;
const DEEP = 356;
/** How deep the front frame is, and how far in from its edge the panel with the screen and the drive lies. */
const FRAME = 17;
const PANEL = -13;
const TILT = 15.5;

type Plan = [number, number][];
/** A rectangle with round corners, its middle at (0, 0), going round clockwise as seen. */
const rounded = (w: number, h: number, r: number, steps = 3): Plan =>
  [[1, 1, 0], [-1, 1, 90], [-1, -1, 180], [1, -1, 270]].flatMap(([sx, sy, from]) =>
    Array.from({ length: steps + 1 }, (_, k): [number, number] => {
      const a = ((from + (90 * k) / steps) * Math.PI) / 180;
      return [sx * (w / 2 - r) + r * Math.cos(a), sy * (h / 2 - r) + r * Math.sin(a)];
    }),
  );
/** A frame: the outer outline, then the inner one the other way round, joined by a cut nobody sees. */
const frameOf = (outer: Plan, inner: Plan): Plan => [...outer, outer[0], inner[0], ...[...inner].reverse()];
/** Pieces moved together. */
const moved = (frame: THREE.Matrix4, pieces: readonly Piece[]): Piece[] => pieces.map((piece) => ({ ...piece, frame: piece.frame ? frame.clone().multiply(piece.frame) : frame }) as Piece);
/** A plain upright box, `w` across and `d` deep. */
const slab = (mat: Material, x: number, z: number, w: number, d: number, y0: number, y1: number): Piece => ({ is: "plate", mat, plan: [[x - w / 2, z - d / 2], [x + w / 2, z - d / 2], [x + w / 2, z + d / 2], [x - w / 2, z + d / 2]], y0, y1, fine: true });
const from = (x: number, y: number, z: number) => new THREE.Matrix4().makeTranslation(x, y, z);

/** The handle's hinge and the middle of its grip, [z, y] beside the case. */
const HINGE: [number, number] = [-56, 63];
const GRIP: [number, number] = [-15, -77];
/** An arm: two half circles and the straight lines between them. */
const arm = (() => {
  const lean = Math.atan2(GRIP[1] - HINGE[1], GRIP[0] - HINGE[0]);
  const half = ([z, y]: [number, number], r: number, start: number): Plan => Array.from({ length: 7 }, (_, k): [number, number] => [z + r * Math.cos(start + (k * Math.PI) / 6), y + r * Math.sin(start + (k * Math.PI) / 6)]);
  return [...half(GRIP, 17, lean - Math.PI / 2), ...half(HINGE, 15.5, lean + Math.PI / 2)];
})();
/** The grip's cross-section: a round bar with fine ribs along it. */
const grip = Array.from({ length: 36 }, (_, k): [number, number] => {
  const r = k % 2 ? 15.4 : 16.6;
  return [r * Math.cos((k * Math.PI) / 18), r * Math.sin((k * Math.PI) / 18)];
});

/** The case, its front at z = 0 and its underside at y = 0. */
function box(): Piece[] {
  const face = onFace("front", PANEL);
  const rimless = onFace("front", PANEL - 0.2);
  const rim = onFace("front", 0);
  const lid = onFace("top", H + 3.5);
  const under = onFace("top", 0, from(0, -4.5, 0).multiply(new THREE.Matrix4().makeRotationX(Math.PI)));
  const belly = onFace("top", 0, new THREE.Matrix4().makeRotationX(Math.PI));
  const back = onFace("back", 12 - DEEP);
  const fins = onFace("back", -DEEP - 1.2);
  const stand = (z: number, plan: Plan, mat: Material, y0: number, y1: number, fine = false): Piece => ({ is: "plate", mat, plan, y0, y1, fine, frame: onFront(0, H / 2, z) });
  const socket = (x: number, y: number): Piece[] => [
    back.mark("shell", x, y, 20, 11, { r: 3, mat: "umber-shade", over: 1 }),
    back.mark("metal", x, y, 17, 8.4, { r: 2.6, over: 2 }),
    back.mark("slot", x, y, 15.4, 7, { r: 2.2, over: 3, open: { pins: [5, 4] } }),
    back.round("metal", x, y + 1.4, 1.1, { cols: 5, gap: 1.6, over: 6, seg: 6 }),
    back.round("metal", x, y - 1.4, 1.1, { cols: 4, gap: 1.6, over: 6, seg: 6 }),
  ];
  const round = (x: number, y: number): Piece[] => [
    back.round("shell", x, y, 18, { mat: "umber-shade", over: 1 }),
    back.round("slot", x, y, 14, { over: 2, open: { pins: [3, 2] } }),
    ...[-60, -20, 20, 60, 100, 180, 260].map((degrees) => back.round("metal", x + 4 * Math.cos((degrees * Math.PI) / 180), y + 4 * Math.sin((degrees * Math.PI) / 180), 1.3, { over: 3, seg: 6 })),
  ];
  /** One arm of the handle and the blue disc on its hinge. */
  const hung = (side: number): Piece[] => [
    { is: "plate", mat: "plastic-umber", plan: arm.map(([z, y]): [number, number] => [-y, z]), y0: side * 190.6 - 4, y1: side * 190.6 + 4, edge: 0.8, fine: true, frame: new THREE.Matrix4().makeRotationZ(-Math.PI / 2) },
    { is: "turned", mat: "line-blue", points: [[0, 0], [15, 0], [15, 2.4], [14.4, 3], [0, 3]], rims: [3], seg: 32, sides: 9, fine: true, ...(side < 0 ? { only: "mesh" as const } : {}), frame: from(side * 194.4, HINGE[1], HINGE[0]).multiply(new THREE.Matrix4().makeRotationZ((-side * Math.PI) / 2)) },
  ];
  return [
    ...hung(-1),
    // the steel: a tube with round edges, open at the back where the panel with the sockets lies in it
    stand(0, rounded(W, H, 11), "steel-taupe", 12 - DEEP, -FRAME),
    ...[H - 1, 1].map((y) => back.mark("shell", 0, y, W - 22, 2, { mat: "steel-taupe", deep: 12 })),
    ...[-1, 1].map((side) => back.mark("shell", side * (W / 2 - 1), H / 2, 2, H - 22, { mat: "steel-taupe", deep: 12 })),
    back.mark("shell", 0, H / 2, W - 5, H - 5, { r: 8, mat: "umber-rib" }),
    back.mark("shell", 0, 43.5, 340, 85, { mat: "umber-rib", deep: 13 }),
    fins.mark("slot", 0, 43.4, 3.2, 85, { cols: 53, gap: 3.2, ribs: true }),
    fins.mark("shell", 49, 35, 178, 40, { mat: "plate-stone", over: 5 }),
    // the two guards that stand out at the back, so that the machine can be set down on it
    ...[-1, 1].map((side): Piece => ({ is: "plate", mat: "plastic-umber", plan: [[side * 176, 12 - DEEP], [side * 158, 12 - DEEP], [side * 167, -DEEP - 24], [side * 172, -DEEP - 24]], y0: 2, y1: H - 3, only: "mesh" })),
    ...socket(-129, 107),
    ...socket(-98, 107),
    ...round(-71, 111),
    ...round(-51, 111),
    back.mark("slot", 14.5, 99, 81, 18, { over: 1, open: { deep: 8, tongue: [54, 2, 2, 12] } }),
    back.mark("shell", 15, 101, 54, 1.6, { mat: "pcb-green", over: 2 }),
    back.mark("metal", 15, 100, 2.6, 3, { cols: 12, gap: 1.4, over: 3 }),
    back.mark("slot", 86.5, 107.5, 30, 22.5, { r: 2, over: 1, open: { pins: [3] } }),
    back.mark("metal", 86.5, 107, 1.6, 5, { cols: 3, gap: 5.4, over: 2 }),
    back.round("dark", 123, 102, 19, { mat: "umber-shade", over: 1 }),
    back.round("shell", 123, 102, 13, { mat: "plastic-umber", over: 2 }),
    back.mark("slot", 145, 104.5, 20, 24.5, { r: 1, over: 1 }),
    back.mark("key", 145, 104.5, 14, 20, { mat: "umber-rib", over: 2 }),
    // the ribbed grille on the top, with the two flaps over the cartridge slot
    slab("umber-rib", 0, 148 - DEEP, 327, 125, H - 0.5, H + 3.5),
    lid.mark("dark", 0, 148 - DEEP, 326, 2, { rows: 25, gapY: 2.9, lines: 9, mat: "umber-shade" }),
    lid.mark("shell", 80.5, 124 - DEEP, 75, 20, { mat: "umber-rib", over: 5 }),
    lid.mark("shell", 80.5, 145 - DEEP, 75, 20, { mat: "umber-rib", over: 5 }),
    // the underside: a plate with its own ribs, the plug's opening, and four feet
    belly.mark("shell", 0, 81, 327, 158, { mat: "umber-rib", deep: 4.5 }),
    under.mark("dark", 0, 102, 326, 2, { rows: 25, gapY: 2.9, mat: "umber-shade" }),
    under.mark("shell", 91, 49, 69, 68, { mat: "umber-rib", over: 5 }),
    under.mark("slot", 91, 45, 47, 45, { over: 6 }),
    ...[-1, 1].flatMap((side) => [under.mark("shell", side * 157, 28, 12, 14, { mat: "rubber", deep: 9.5 }), belly.mark("shell", side * 146, DEEP - 30, 16, 16, { mat: "rubber", deep: 6.5 })]),
    // the ribbed band along each side, and the plate that carries the handle
    ...([["left", -1], ["right", 1]] as const).flatMap(([name, side]) => [
      onFace(name, side * (W / 2)).mark("shell", side * 215.5, 62.5, 289, 35, { mat: "umber-rib", deep: 4 }),
      onFace(name, side * (W / 2 + 4.2)).mark("dark", side * 215.5, 62.5, 3, 34, { cols: 41, gap: 4, lines: 14, mat: "umber-shade", ribs: true }),
      onFace(name, side * (W / 2)).mark("shell", side * 44, 62.5, 54, 35, { mat: "plastic-umber", deep: 2 }),
      onFace(name, side * (W / 2)).mark("shell", side * 48, 83.5, 12, 11, { mat: "plastic-umber", deep: 5 }),
    ]),
    // the front: its frame with the blue line, and the panel lying in it
    rimless.mark("shell", 0, 64, W - 20, 112, { mat: "plastic-umber" }),
    stand(0, frameOf(rounded(W, H, 11), rounded(344, 107, 4, 1).map(([x, y]): [number, number] => [x, y - 1.5])), "plastic-umber", -FRAME, 0, true),
    rim.mark("dark", 0, 63.5, 362, 122, { r: 9, line: 1.6, mat: "line-blue", tint: true, over: 2 }),
    { ...rim.mark("slot", -139, 121, 20, 2.6), only: "mesh" as const },
    { ...rim.mark("slot", 137, 121, 20, 2.6), only: "mesh" as const },
    // the screen in its deep hollow
    face.mark("shell", -96.5, 68, 129, 97, { mat: "umber-rib" }),
    face.mark("slot", -96, 68.5, 118, 90, { over: 1 }),
    face.mark("lcd", -93.5, 70, 99, 75, { r: 3, mat: "tube-glass", over: 6 }),
    face.mark("dark", -23, 67.5, 16, 1.4, { rows: 26, gapY: 2.1, lines: 9, mat: "umber-shade" }),
    // the empty bay above, the drive below with its lever and lamp
    face.mark("shell", 58, 91, 144, 41, { mat: "umber-rib" }),
    face.mark("slot", 58, 90.5, 139, 36, { over: 1 }),
    face.mark("shell", 58.5, 45, 143.5, 41, { mat: "umber-rib" }),
    face.mark("slot", 58, 49.6, 136, 6.4, { over: 1 }),
    face.mark("slot", 57.5, 40.5, 43, 18, { over: 1 }),
    face.mark("shell", 57.5, 43.6, 43, 11.6, { mat: "key-dove", deep: 4 }),
    face.round("dark", 10, 33.5, 7, { mat: "famicom-red", over: 2 }),
    // the narrow door over the knobs, with its plain plate and its finger notch
    face.mark("shell", 153, 68.5, 36, 90, { mat: "umber-rib" }),
    face.mark("dark", 153, 68.5, 34, 1.4, { rows: 26, gapY: 2.1, lines: 9, mat: "umber-shade", over: 1 }),
    face.mark("shell", 151, 92, 22, 23, { mat: "plug-grey", over: 6 }),
    { ...face.mark("slot", 136.5, 43.5, 3, 12, { over: 3 }), only: "mesh" as const },
    // the handle: its grip and its nearer arm; the other stands behind the case
    { is: "plate", mat: "plastic-umber", plan: grip, y0: -187, y1: 187, every: 4, fine: true, frame: from(0, GRIP[1], GRIP[0]).multiply(new THREE.Matrix4().makeRotationZ(-Math.PI / 2)) },
    ...hung(1),
  ];
}

/** How deep the keyboard is, how high it is at its back and its front, and how its top falls. */
const BOARD = { deep: 126, back: 33, front: 21.8 };
const deck = slope({ z: 0, y: BOARD.back, fall: (Math.atan2(BOARD.back - BOARD.front, BOARD.deep) * 180) / Math.PI });
const KEYS: KeyPlace = { down: 11.1, left: -169.4, bar: 3.47, functions: 156 };

/** The keyboard on the table, its back edge at z = 0: a steel tray that is thicker at the back, a dark top and 66 keys. */
function board(): Piece[] {
  const top = onFace("top", 0, deck);
  const under = onFace("top", 0, new THREE.Matrix4().makeRotationX(Math.PI));
  const heightAt = (z: number) => BOARD.back - 4 + ((BOARD.front - BOARD.back) * z) / BOARD.deep;
  const rings = [[0.6, 11], [2, 5.4], [5, 1.8], [11, 0], [115, 0], [121, 1.8], [124, 5.4], [125.4, 11]].map(([z, less]) => {
    const foot = z < 11 ? 0.55 * (11 - z) : 0;
    return { z, w: W - 1.6 - 2 * less, h: heightAt(z) - foot, y: (heightAt(z) + foot) / 2, r: 1.2 };
  });
  const well = (left: number, units: number, down: number, rows: number): Piece => top.mark("slot", left + (units * PITCH) / 2 - 0.6, down + (rows * PITCH) / 2 - 0.6, units * PITCH + 1, rows * PITCH + 1);
  return [
    { is: "loft", mat: "steel-taupe", rings, fine: true },
    { is: "plate", mat: "plastic-umber", plan: rounded(W - 1, BOARD.deep, 11).map(([x, z]): [number, number] => [x, z + BOARD.deep / 2]), y0: -4.6, y1: 0, edge: 1, fine: true, frame: deck },
    onFace("back", 0.6).mark("shell", 0, 24.5, 316, 9, { mat: "steel-taupe", deep: 3.4 }),
    ...[-138, 138].flatMap((x) => [onFace("front", BOARD.deep - 0.6).mark("shell", x, 10, 25, 16, { mat: "umber-rib", deep: 2.4 }), top.mark("slot", x, 112, 21, 9), { ...top.mark("metal", x, 112.6, 15, 4, { over: 2 }), only: "mesh" as const }]),
    well(KEYS.left, 16, KEYS.down, 4),
    well(KEYS.left + KEYS.bar * PITCH, 9, KEYS.down + 4 * PITCH - 0.4, 1),
    well(KEYS.functions - 0.75 * PITCH + 0.6, 1.5, KEYS.down, 4),
    top.mark("dark", 163, 101.6, 17.6, 17.6, { line: 1, mat: "line-blue", tint: true }),
    {
      is: "keys",
      layout: {
        u: 1,
        rows: [
          row(KEYS, 0, 0, 9, ones(16), { rise: 0.8, names: TOP_NAMES }),
          row(KEYS, 1, 0, 5, [1.5, ...ones(13), 1.5], { rise: 0.4, names: SECOND_NAMES }),
          row(KEYS, 2, 0, 0, [...ones(14), 2], { names: THIRD_NAMES }),
          row(KEYS, 3, 0, -6, [1, 1.5, ...ones(10), 1.5, 1, 1], { rise: 0.4, names: FOURTH_NAMES }),
          row(KEYS, 4, KEYS.bar, -6, [9], { rise: 0.4, names: ["space"] }),
          ...[9, 5, 0, -6].map((lean, index) => row(KEYS, index, 0, lean, [1.5], { x: KEYS.functions, material: "key-dove", rise: index === 0 ? 0.8 : 0.4, names: [`f${2 * index + 1}`] })),
        ],
      },
      cap: cap("key-chalk"),
      frame: deck.clone().multiply(new THREE.Matrix4().makeRotationX(-Math.PI / 2)),
    },
    // the underside is the lid's outside: a dark stripe, plain here, the slot for the hinge and the two latches
    under.mark("shell", 0, -35.5, 348, 20.6, { mat: "plastic-umber" }),
    under.mark("slot", 0, -8, 306, 7),
    ...[-138, 138].flatMap((x) => [under.mark("shell", x, -114, 26, 22, { mat: "umber-rib" }), under.mark("slot", x, -108, 25, 1.4, { over: 1 })]),
  ];
}
/** The plug at the keyboard's back, a little to the right, and where the cable leaves it. */
const PLUG = 98;
const plug: Piece = slab("rubber", PLUG, -11, 58, 17, 6, 23);

/** The machine as it stands: the case tilted on its handle, and the keyboard in front. */
const HEIGHT = 95.5;
const ALONG = 97;
const BEFORE = 92;
const standing = from(0, HEIGHT, ALONG).multiply(new THREE.Matrix4().makeRotationX((-TILT * Math.PI) / 180));

export const COMMODORE_SX_64: DeskSpec = {
  packed: true,
  pieces: [
    ...moved(standing, box()),
    { is: "tube", mat: "rubber", r: 3.4, points: ([[91, 80, -44], [110, 62, -24], [140, 46, 2], [152, 28, 30], [132, 7, 46], [84, 4, 36], [76, 4, 52], [97, 12, 70], [PLUG, 14, BEFORE - 18]] as [number, number, number][]).map(([x, y, z]): [number, number, number] => [x, y, z + ALONG]) },
    ...moved(from(0, 0, BEFORE + ALONG), [plug, ...board()]),
  ],
};

/** The keyboard on its own, as an object of its own, with the end of its cable. */
export const COMMODORE_SX_64_KEYBOARD: DeskSpec = {
  packed: true,
  pieces: moved(from(0, 0, -BOARD.deep / 2), [{ is: "tube", mat: "rubber", r: 3.4, points: [[PLUG, 14, -19], [PLUG, 13, -30], [PLUG + 3, 8, -42], [PLUG + 12, 4, -54]] }, plug, ...board()]),
};
