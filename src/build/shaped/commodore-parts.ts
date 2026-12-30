// What the Commodore 64 and its later cases share: the keyboard, the same in all of them, and the sockets of the right side and of the back. Measured on the public-domain photographs
// named in commodore-64.ts. The keys are at the standard pitch of 19.05 mm. The key with the maker's mark is blank.
import * as THREE from "three";
import { onFace, type Piece } from "../desk.ts";
import type { CapShape, KeyLayout, KeyRow } from "../keys.ts";
import type { Material } from "../kit.ts";
import type { PortKind } from "../ports.ts";

/** A plane lying on a slope: x across, z down the slope from the point it starts at, y out of it. */
export const slope = (from: { z: number; y: number; fall: number }) => new THREE.Matrix4().makeTranslation(0, from.y, from.z).multiply(new THREE.Matrix4().makeRotationX((from.fall * Math.PI) / 180));

export const PITCH = 19.05;
const GAP = 1.2;
const wide = (units: number) => units * PITCH - GAP;
/** Where a keyboard stands: `down`, how far down its deck the back edge of the first row is, `left`, the left edge of that row's first key, `bar`, how many units in the long bar starts, and `functions`, the middle of the four wide keys. */
export interface KeyPlace {
  down: number;
  left: number;
  bar: number;
  functions: number;
}
/** A row of keys from `from` units across: its place down the deck, the lean of its tops, and its key widths in units. */
export const row = (at: KeyPlace, index: number, from: number, lean: number, keys: number[], more: Partial<KeyRow> = {}): KeyRow => {
  const units = keys.reduce((sum, key) => sum + key, 0);
  return { y: -(at.down + PITCH / 2 + index * PITCH), h: PITCH - GAP, gap: GAP, keys: keys.map(wide), x: at.left + (from + units / 2) * PITCH - GAP / 2, lean, ...more };
};
export const ones = (count: number) => Array<number>(count).fill(1);

/** The keys' names, row by row: the same on the 64 and on every later case of the line. */
export const TOP_NAMES = ["arrow-left", ..."1234567890", "plus", "minus", "pound", "clear-home", "insert-delete"];
export const SECOND_NAMES = ["control", ..."qwertyuiop", "at", "asterisk", "arrow-up", "restore"];
export const THIRD_NAMES = ["run-stop", "shift-lock", ..."asdfghjkl", "colon", "semicolon", "equal", "return"];
export const FOURTH_NAMES = ["commodore", "shift", ..."zxcvbnm", "comma", "period", "slash", "shift-right", "cursor-down", "cursor-right"];

/** Sixty-two keys in four rows and the long bar, and the four wide keys to their right: 66 in all. */
export const keyboard = (at: KeyPlace, functions: Material): KeyLayout => ({
  u: 1,
  rows: [
    row(at, 0, 0, 9, ones(16), { rise: 1.5, names: TOP_NAMES }),
    row(at, 1, 0, 5, [1.5, ...ones(13), 1.5], { rise: 0.6, names: SECOND_NAMES }),
    row(at, 2, -0.25, 0, [1, 1, ...ones(12), 2], { names: THIRD_NAMES }),
    row(at, 3, -0.25, -6, [1, 1.5, ...ones(10), 1.5, 1, 1], { rise: 0.4, names: FOURTH_NAMES }),
    row(at, 4, at.bar, -6, [9], { rise: 0.4, names: ["space"] }),
    ...[9, 5, 0, -6].map((lean, index) => row(at, index, 0, lean, [1.5], { x: at.functions, material: functions, rise: index === 0 ? 1.5 : 0.5, names: [`f${2 * index + 1}`] })),
  ],
});
// how far a key goes down is an estimate: 4 mm is what the Amiga 1000's keyboard drawing states, and these switches are of the same kind
export const cap = (keys: Material, legends: CapShape["legends"] = "commodore"): CapShape => ({ height: 11, inset: [2.9, 3.4, 2.2], round: 1.6, dish: 0.7, material: keys, travel: 4, legends });

/** The outline of a nine-pin socket, wider at its top, `by` mm in from its shell. */
const dee = (by: number): [number, number][] => [[-8.6, -5.1], [8.6, -5.1], [7.4, 3.4], [5.8, 5.1], [-5.8, 5.1], [-7.4, 3.4]].map(([x, z]) => [x * (1 - by / 8.6), z * (1 - by / 5.1)]);
/** The right side of a case at `at`: its face, and a nine-pin socket on it. */
export function rightSide(at: number) {
  const right = onFace("right", at);
  /** A thin plate lying on the right side at (x, y): its outline is [along the side, down], out of the face by `out`. */
  const plate = (mat: Material, x: number, y: number, plan: readonly (readonly [number, number])[], out: number, hole?: readonly (readonly [number, number])[]): Piece => ({ is: "plate", mat, plan, hole, y0: 0, y1: out, fine: true, frame: new THREE.Matrix4().makeTranslation(at, y, -x).multiply(new THREE.Matrix4().makeRotationZ(-Math.PI / 2)).multiply(new THREE.Matrix4().makeRotationY(Math.PI / 2)) });
  /** A nine-pin socket for a joystick: its shell, the dark inside, five pins over four. */
  const stick = (x: number, y: number, mat: Material = "plastic-grey"): Piece[] => [
    plate(mat, x, y, dee(0), 0.8),
    plate("hole", x, y, dee(1), 0.9),
    // the shell stands out from the case, open towards the plug, with the pins inside it
    { ...plate(mat, x, y, dee(0), 3.2, dee(1)), only: "mesh" },
    right.round("metal", x, y + 1.4, 1, { cols: 5, gap: 1.7, over: 12, seg: 6 }),
    right.round("metal", x, y - 1.4, 1, { cols: 4, gap: 1.7, over: 12, seg: 6 }),
  ];
  return { right, stick };
}

/** The back of a case at `at`, seen from behind: its face, and a round socket on it: its plastic, the dark face and its pins. */
export function backSide(at: number) {
  const back = onFace("back", at);
  const din = (x: number, y: number, mat: Material, shape: Partial<{ w: number; h: number; r: number }> = {}): Piece[] => [
    back.mark("shell", x, y + 0.2, shape.w ?? 17, shape.h ?? 15.4, { r: shape.r ?? 6, mat, over: 1 }),
    back.round("slot", x, y, 12.6, { over: 2, open: { pins: [3] } }),
    ...[-60, -20, 20, 60, 100, 180, 260].map((degrees) => back.round("metal", x + 3.6 * Math.cos((degrees * Math.PI) / 180), y + 3.6 * Math.sin((degrees * Math.PI) / 180), 1.1, { over: 3, seg: 6 })),
  ];
  return { back, din };
}

/** The new sockets of the machines made again, in the opening where the user port was, 78 mm wide with its middle at `x` and its top edge at `y`: HDMI, network, and two USB. Each has its standard size, and they stand evenly. */
export const newSockets = (face: ReturnType<typeof onFace>, x: number, y: number): Piece[] => {
  const framed = (socket: PortKind, at: number, w: number, h: number, r = 0.6): Piece[] => [face.mark("metal", x + at, y - h / 2, w, h, { r, over: 2 }), face.mark("slot", x + at, y - h / 2, w - 1.6, h - 1.6, { r: r * 0.7, over: 3, socket })];
  return [...framed("hdmi", -27.9, 15, 5.5, 1.4), ...framed("ethernet", -8.8, 16, 9.4), face.mark("light", x - 14.3, y - 0.7, 2.6, 1, { mat: "led-green", over: 3 }), ...framed("usb-a", 10.1, 14.5, 6), ...framed("usb-a", 28.2, 14.5, 6)];
};
/** What the machines made again have on their right side beside the joystick sockets: a square switch and a barrel socket. */
export const newPower = (right: ReturnType<typeof onFace>, x: number, y: number): Piece[] => [
  right.mark("shell", x, y, 12.5, 13, { mat: "plastic-grey", over: 1 }),
  right.mark("slot", x, y, 10.5, 11, { over: 2 }),
  right.mark("dark", x, y + 2.4, 9.4, 5, { mat: "plastic-char", over: 3 }),
  right.mark("shell", x + 16.5, y, 9, 11, { mat: "plastic-grey", over: 1 }),
  right.round("slot", x + 16.5, y + 0.6, 6.6, { over: 2, socket: "barrel" }),
];
