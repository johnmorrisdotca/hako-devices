// What the Amiga 1200 and the Amiga 600 share: the slope of the deck and its outline, the keys, the grooves over the vents and the sockets behind. Measured on the photographs named in amiga-1200.ts and
// amiga-600.ts: solved apart, the two came out alike to a few millimetres.
import * as THREE from "three";
import { onFace, type Piece } from "../desk.ts";
import { filleted } from "../forms.ts";
import type { Material } from "../kit.ts";
import { type KeyPlace, PITCH, row, slope } from "./commodore-parts.ts";

/** The slope of the deck, and the frame everything on the case was measured in: y out of the deck, z down it. */
const FALL = 14;
export const measured = slope({ z: 94.5, y: 34.2, fall: FALL });
/** A place of that frame as [z, y] of the machine. */
export const p = (y: number, z: number, round?: number): [number, number] | [number, number, number] => {
  const at = new THREE.Vector3(0, y, z).applyMatrix4(measured);
  return round === undefined ? [at.z, at.y] : [at.z, at.y, round];
};
const RIDGE = { z: -53, y: 71, fall: FALL };
/** The underside, on its feet. */
export const FLOOR = 3.4;

export const deckBody = filleted([p(0, -152, 2), p(0, 29, 6), p(-17, 30, 1), p(-17, -90), p(-17, -140), p(-9, -153)], 3);
export const lip = filleted([p(-17.6, -80), p(-17.6, 29), p(-22.5, 27.5, 3), p(-22.5, -80)], 2);
export const line: [number, number][] = [p(-16.8, -80), p(-16.8, 28), p(-17.8, 28), p(-17.8, -80)] as [number, number][];
export const top = onFace("top", 0, slope(RIDGE));
export const vents = onFace("top", 0, slope({ z: -56, y: 62.3, fall: 13.2 }));
export const under = onFace("top", 0, new THREE.Matrix4().makeTranslation(0, FLOOR, 0).multiply(new THREE.Matrix4().makeRotationX(Math.PI)));
/** The back of the tray leans in at its foot. */
const behind = new THREE.Matrix4().makeTranslation(0, FLOOR, -108.9).multiply(new THREE.Matrix4().makeRotationX((-10.1 * Math.PI) / 180));
export const back = onFace("back", 0, behind);

/** The rows start this far down the deck; the function keys stand half a key above them. */
const ROWS = 57.2;
export const FUNCTIONS = 27.75;
export const at = (from: number, down = ROWS): KeyPlace => ({ left: from, down, bar: 0, functions: 0 });
export const well = (from: number, units: number, first: number, rows: number, down = ROWS): Piece => top.mark("slot", from + (units * PITCH) / 2 - 0.6, down + (first + rows / 2) * PITCH, units * PITCH + 1, rows * PITCH + 0.8);
export const dark = { material: "key-pebble" as Material };
const LEAN = [9, 5, 0, -6, -6];
const RISE = [0.8, 0.4, 0, 0.4, 0.4];
export const keys = (from: number, index: number, first: number, widths: number[], more = {}) => row(at(from), index, first, LEAN[index], widths, { rise: RISE[index], ...more });
/** A key two rows high. */
export const tall = (from: number, index: number, first: number, width: number, name: string) => keys(from, index, first, [width], { ...dark, y: -(ROWS + (index + 1) * PITCH), h: 2 * PITCH - 1.2, lean: 0, rise: 0.4, names: [name] });
/** The keys' names, the same as on the Amiga 1000's keyboard: what the three later keyboards share. The two keys with no character on an American keyboard are `number-sign` and `less-than`. */
export const F_NAMES = [["f1", "f2", "f3", "f4", "f5"], ["f6", "f7", "f8", "f9", "f10"]];
export const DIGIT_NAMES = [..."1234567890", "minus", "equal", "backslash"];
export const QWERTY_NAMES = [..."qwertyuiop", "bracket-left", "bracket-right"];
export const HOME_NAMES = [..."asdfghjkl", "semicolon", "quote", "number-sign"];
export const BOTTOM_NAMES = ["less-than", ..."zxcvbnm", "comma", "period", "slash"];

/** A D outline `by` further out on every side. */
const around = (shape: readonly (readonly [number, number])[], by: number): [number, number][] => shape.map(([x, z]) => [x + Math.sign(x) * by, z + Math.sign(z) * by]);
/** A socket of the D kind on the tray's back, `long` mm from end to end: its opening, its steel, the dark inside and its rows of pins. */
export const dsub = (x: number, long: number, pins: number, mat: Material = "hole"): Piece[] => {
  const w = long - 14;
  const shape = [[-w / 2, -4.2], [w / 2, -4.2], [w / 2 - 1.6, 4.2], [-w / 2 + 1.6, 4.2]] as const;
  const pin = { gap: 2.76 - 1, over: 14, seg: 3 };
  return [
    back.mark("slot", x, 14.5, long + 3, 16, { r: 3.4 }),
    back.mark("metal", x, 14.5, long, 12.5, { r: 1.6, mat: "alu-dark", over: 2 }),
    { is: "plate", mat, plan: shape, y0: 0, y1: 0.9, fine: true, only: "drawing", frame: behind.clone().multiply(new THREE.Matrix4().makeTranslation(-x, 14.5, 0)).multiply(new THREE.Matrix4().makeRotationX(-Math.PI / 2)) },
    // the shell stands out from the case, open towards the plug, with the pins inside it; a coloured socket has its colour on the shell
    { is: "plate", mat: mat === "hole" ? "alu" : mat, plan: around(shape, 0.8), hole: shape, y0: 0, y1: 3.4, fine: true, only: "mesh", frame: behind.clone().multiply(new THREE.Matrix4().makeTranslation(-x, 14.5, 0)).multiply(new THREE.Matrix4().makeRotationX(-Math.PI / 2)) },
    { ...back.round("metal", x, 15.9, 1.1, { cols: pins, ...pin }), only: "mesh" },
    { ...back.round("metal", x, 13.1, 1.1, { cols: pins - 1, ...pin }), only: "mesh" },
    back.round("metal", x, 14.5, 4.4, { cols: 2, gap: long - 10.6, over: 4, seg: 6 }),
  ];
};
export const phono = (x: number, mat: Material): Piece[] => [back.round("metal", x, 14.5, 9.4, { mat, over: 2 }), back.round("slot", x, 14.5, 5.4, { over: 4, open: { deep: 8, pins: [1] } }), back.round("metal", x, 14.5, 2.6, { over: 6, seg: 8 })];

/** Where the keys stand: just over the deck, with their rows down it. */
export const keyFrame = () => slope(RIDGE).multiply(new THREE.Matrix4().makeTranslation(0, 0.3, 0)).multiply(new THREE.Matrix4().makeRotationX(-Math.PI / 2));
