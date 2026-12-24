// The Commodore 64 of 1982 in its first case, the "breadbin": 402 by 205 by 74 mm (rigpix.com, width by height by depth as 402*74*205). The side outline, the keyboard's place and the
// sockets were measured on four public-domain photographs (Wikimedia Commons, Commodore-64-Computer-FL, -FR, -BL and -BR, by Evan-Amos), each read back from its angle to millimetres.
// The keys are at the standard pitch of 19.05 mm. No badge, no word and no mark on any key.
import * as THREE from "three";
import { type DeskSpec, onFace, type Piece } from "../desk.ts";
import { filleted } from "../forms.ts";
import type { CapShape, KeyLayout, KeyRow } from "../keys.ts";

const W = 402;
const BACK = -102.5;
const FRONT = 102.5;
/** Where the lower tray meets the upper shell. */
const SEAM = 20.6;
/** The keyboard's deck: it starts at the line round the keys, 56.8 mm up, and falls 8.2 degrees to the front. */
const DECK = { z: -50.8, y: 56.8, fall: 8.22 };
/** The ribbed slope behind it: from the corner the back wall and the slope would meet at, falling 26.7 degrees. */
const RIBS = { z: BACK, y: 82, fall: 26.7 };
const tan = (degrees: number) => Math.tan((degrees * Math.PI) / 180);
const deckY = (z: number) => DECK.y - (z - DECK.z) * tan(DECK.fall);

const shell = filleted(
  [
    [BACK, SEAM],
    [RIBS.z, RIBS.y, 13.4],
    [-53, deckY(-53), 25],
    [FRONT, deckY(FRONT), 16],
    [FRONT, SEAM],
  ],
  6,
);
const tray = filleted(
  [
    [BACK + 1.2, SEAM - 0.7],
    [BACK + 2.6, 2, 3],
    [FRONT - 2.6, 2, 5],
    [FRONT - 1.2, SEAM - 0.7],
  ],
  3,
);

/** A plane lying on a slope: x across, z down the slope from the point it starts at, y out of it. */
const slope = (from: { z: number; y: number; fall: number }) => new THREE.Matrix4().makeTranslation(0, from.y, from.z).multiply(new THREE.Matrix4().makeRotationX((from.fall * Math.PI) / 180));
const deck = slope(DECK);
const ribs = slope(RIBS);
/** How far down the deck a depth is. */
const down = (z: number) => (z - DECK.z) / Math.cos((DECK.fall * Math.PI) / 180);

const PITCH = 19.05;
const GAP = 1.2;
/** The left edge of the first key of the top row. */
const LEFT = -180;
const wide = (units: number) => units * PITCH - GAP;
/** A row of keys from `from` units across: its place down the deck, the lean of its tops, and its key widths in units. */
const row = (index: number, from: number, lean: number, keys: number[], more: Partial<KeyRow> = {}): KeyRow => {
  const units = keys.reduce((sum, key) => sum + key, 0);
  return { y: -(down(-40.1) + PITCH / 2 + index * PITCH), h: PITCH - GAP, gap: GAP, keys: keys.map(wide), x: LEFT + (from + units / 2) * PITCH - GAP / 2, lean, ...more };
};
const ones = (count: number) => Array<number>(count).fill(1);

/** Sixty-two keys in four rows and the long bar, and the four wide keys to their right: 66 in all. */
const KEYS: KeyLayout = {
  u: 1,
  rows: [
    row(0, 0, 9, ones(16), { rise: 1.5 }),
    row(1, 0, 5, [1.5, ...ones(13), 1.5], { rise: 0.6 }),
    row(2, -0.25, 0, [1, 1, ...ones(12), 2]),
    row(3, -0.25, -6, [1, 1.5, ...ones(10), 1.5, 1, 1], { rise: 0.4 }),
    row(4, 2.25, -6, [9], { rise: 0.4 }),
    ...[9, 5, 0, -6].map((lean, index) => row(index, 0, lean, [1.5], { x: 158.1, material: "key-tan", rise: index === 0 ? 1.5 : 0.5 })),
  ],
};
const CAP: CapShape = { height: 9.6, inset: [2.9, 3.4, 2.2], round: 1.6, dish: 0.7, material: "key-brown" };

const top = onFace("top", 0, deck);
const band = onFace("top", 0, ribs);
const right = onFace("right", W / 2);
const back = onFace("back", BACK);
const trayBack = onFace("back", BACK + 1.4);

/** A well the keys stand in: from x0 to x1, and from one depth to another. */
const well = (x0: number, x1: number, z0: number, z1: number): Piece => top.mark("slot", (x0 + x1) / 2, (down(z0) + down(z1)) / 2, x1 - x0, down(z1) - down(z0), { r: 1.2 });

/** A nine-pin socket for a joystick: a dark shroud, five pins over four. */
const stick = (x: number): Piece[] => [
  right.mark("shell", x, 29.2, 17.5, 9.6, { r: 2.6, mat: "plastic-char", over: 1 }),
  right.round("metal", x, 30.6, 1, { cols: 5, gap: 1.7, over: 2, seg: 6 }),
  right.round("metal", x, 27.8, 1, { cols: 4, gap: 1.7, over: 2, seg: 6 }),
];
/** A round socket of the DIN kind: its dark face and the ring of its mouth. */
const din = (f: typeof right, x: number, y: number, d: number): Piece[] => [f.round("shell", x, y, d, { mat: "plastic-char", over: 1 }), f.round("slot", x, y, d - 4.5, { over: 2 })];
/** An opening in the tray with the edge of the board in it, and the board's fingers. */
const edge = (x: number, w: number, y0: number, fingers: number, pitch: number): Piece[] => [
  trayBack.mark("slot", x, (y0 + SEAM) / 2, w, SEAM - y0, { r: 0.8 }),
  trayBack.mark("shell", x, SEAM - 2.4, w - 8, 1.6, { mat: "pcb-green", over: 1 }),
  trayBack.mark("metal", x, SEAM - 3.6, pitch * 0.45, 2.2, { cols: fingers, gap: pitch * 0.55, mat: "gold", over: 2 }),
];

export const COMMODORE_64: DeskSpec = {
  pieces: [
    ...[-1, 1].flatMap((sx) => [-1, 1].map((sz): Piece => ({ is: "turned", mat: "rubber", x: sx * 170, z: sz * 78, points: [[0, 0], [6, 0], [6, 2.4], [0, 2.4]], seg: 14 }))),
    { is: "side", mat: "plastic-beige", points: tray, w: W - 3, edge: 2.5, round: 2, smooth: true },
    { is: "side", mat: "beige-shade", points: [[BACK + 0.7, SEAM - 0.8], [FRONT - 0.7, SEAM - 0.8], [FRONT - 0.7, SEAM + 0.1], [BACK + 0.7, SEAM + 0.1]], w: W - 1.6 },
    { is: "side", mat: "plastic-beige", points: shell, w: W, edge: 6, round: 4, smooth: true, sharp: SEAM },
    // the five grooves of the back slope, and the slots cut in four of them over the power end
    band.mark("dark", 0, 36.6, W - 9, 2.2, { rows: 5, gapY: 3.9, mat: "beige-shade" }),
    band.mark("slot", 118, 39.65, 50, 1, { rows: 4, gapY: 5.1, over: 1 }),
    band.mark("slot", 58, 39.65, 54, 1, { rows: 4, gapY: 5.1, over: 1 }),
    // the lamp, in the middle of the grooves at the right
    band.mark("shell", 150, 36.6, 23, 9.6, { r: 4.8, mat: "plastic-beige", over: 2 }),
    band.round("panel", 156, 36.6, 8.4, { over: 3 }),
    { is: "turned", mat: "led-red", points: [[0, 0], [2.7, 0], [2.6, 1.1], [1.7, 2.2], [0, 2.6]], seg: 12, frame: ribs.clone().multiply(new THREE.Matrix4().makeTranslation(156, 0.3, 36.6)) },
    // the line round the keys, and the wells they stand in
    top.mark("dark", -0.5, down(65.5) / 2, 379, down(65.5), { r: 5, line: 0.9, mat: "beige-shade" }),
    well(LEFT - 1, LEFT + 16 * PITCH, -41.5, -2.4),
    well(LEFT - 1 - 0.25 * PITCH, LEFT + 15.75 * PITCH, -2.6, 37.5),
    well(LEFT + 2.25 * PITCH - 1, LEFT + 11.25 * PITCH, 37.3, 56.6),
    well(142.8, 173.4, -41.5, 37.5),
    { is: "keys", layout: KEYS, cap: CAP, frame: deck.clone().multiply(new THREE.Matrix4().makeTranslation(0, 0.3, 0)).multiply(new THREE.Matrix4().makeRotationX(-Math.PI / 2)) },
    // the right side: two joystick sockets, the power switch and the power socket, in a dark recess over the seam
    right.mark("panel", 34, 29.4, 106, 16.4, { r: 2 }),
    ...stick(-7.3),
    ...stick(26.7),
    right.mark("key", 47.6, 29.4, 8, 11, { r: 1, mat: "plastic-gloss", over: 1 }),
    ...din(right, 67.2, 29.6, 13.5),
    // the back, as seen from behind, left to right: the cartridge slot, the channel switch, the aerial socket, two round sockets, and the edges for a tape deck and for the user's own things
    ...edge(-122, 72, 4.5, 22, 2.54),
    back.mark("key", -64.3, 26.4, 5.5, 8.5, { r: 0.6, mat: "plastic-gloss", over: 1 }),
    back.round("metal", -38.8, 28, 9.5, { over: 1 }),
    back.round("slot", -38.8, 28, 5.2, { over: 2 }),
    ...din(back, -3.3, 30.2, 15),
    ...din(back, 27, 30.2, 15),
    ...edge(73.2, 50, 8.5, 6, 3.96),
    ...edge(148.5, 78, 8.5, 12, 3.96),
  ],
};
