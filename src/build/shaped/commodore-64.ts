// The Commodore 64 of 1982 in its first case, the "breadbin": 402 by 205 by 74 mm (rigpix.com, width by height by depth as 402*74*205). The side outline, the keyboard's place and the
// sockets were measured on four public-domain photographs (Wikimedia Commons, Commodore-64-Computer-FL, -FR, -BL and -BR, by Evan-Amos), each read back from its angle to millimetres.
// The keys are at the standard pitch of 19.05 mm. No badge, no word and no mark on any key.
import * as THREE from "three";
import { type DeskSpec, onFace, type Piece } from "../desk.ts";
import { filleted } from "../forms.ts";
import type { CapShape, KeyLayout, KeyRow } from "../keys.ts";
import type { Material } from "../kit.ts";

const W = 402;
const BACK = -102.5;
const FRONT = 102.5;
/** Where the lower tray meets the upper shell. */
export const SEAM = 20.6;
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
const keyboard = (functions: Material): KeyLayout => ({
  u: 1,
  rows: [
    row(0, 0, 9, ones(16), { rise: 1.5 }),
    row(1, 0, 5, [1.5, ...ones(13), 1.5], { rise: 0.6 }),
    row(2, -0.25, 0, [1, 1, ...ones(12), 2]),
    row(3, -0.25, -6, [1, 1.5, ...ones(10), 1.5, 1, 1], { rise: 0.4 }),
    row(4, 2.25, -6, [9], { rise: 0.4 }),
    ...[9, 5, 0, -6].map((lean, index) => row(index, 0, lean, [1.5], { x: 158.1, material: functions, rise: index === 0 ? 1.5 : 0.5 })),
  ],
});
const cap = (keys: Material): CapShape => ({ height: 11, inset: [2.9, 3.4, 2.2], round: 1.6, dish: 0.7, material: keys });

export const top = onFace("top", 0, deck);
export const band = onFace("top", 0, ribs);
export const right = onFace("right", W / 2);
export const back = onFace("back", BACK);
export const trayBack = onFace("back", BACK + 1.4);

/** A well the keys stand in: from x0 to x1, and from one depth to another. */
const well = (x0: number, x1: number, z0: number, z1: number): Piece => top.mark("slot", (x0 + x1) / 2, (down(z0) + down(z1)) / 2, x1 - x0, down(z1) - down(z0), { r: 1.2 });

/** A thin plate lying on the right side at (x, y): its outline is [along the side, down], out of the face by `out`. */
const onRight = (mat: Material, x: number, y: number, plan: readonly (readonly [number, number])[], out: number): Piece => ({ is: "plate", mat, plan, y0: 0, y1: out, fine: true, frame: new THREE.Matrix4().makeTranslation(W / 2, y, -x).multiply(new THREE.Matrix4().makeRotationZ(-Math.PI / 2)).multiply(new THREE.Matrix4().makeRotationY(Math.PI / 2)) });
/** The outline of a nine-pin socket, wider at its top, `by` mm in from its shell. */
const dee = (by: number): [number, number][] => [[-8.6, -5.1], [8.6, -5.1], [7.4, 3.4], [5.8, 5.1], [-5.8, 5.1], [-7.4, 3.4]].map(([x, z]) => [x * (1 - by / 8.6), z * (1 - by / 5.1)]);
/** A nine-pin socket for a joystick: its shell, the dark inside, five pins over four. */
export const stick = (x: number, y: number, mat: Material = "plastic-grey"): Piece[] => [
  onRight(mat, x, y, dee(0), 0.8),
  onRight("hole", x, y, dee(1), 0.9),
  right.round("metal", x, y + 1.4, 1, { cols: 5, gap: 1.7, over: 12, seg: 6 }),
  right.round("metal", x, y - 1.4, 1, { cols: 4, gap: 1.7, over: 12, seg: 6 }),
];
/** A round socket on the back, in the hollow that hangs from the seam: the hollow's plastic, the dark face, its ring and its pins. */
export const din = (x: number, mat: Material = "plastic-char"): Piece[] => [
  back.mark("shell", x, 16.4, 17, 15.4, { r: 6, mat, over: 1 }),
  back.round("slot", x, 16.2, 12.6, { over: 2 }),
  ...[-60, -20, 20, 60, 100, 180, 260].map((degrees) => back.round("metal", x + 3.6 * Math.cos((degrees * Math.PI) / 180), 16.2 + 3.6 * Math.sin((degrees * Math.PI) / 180), 1.1, { over: 3, seg: 6 })),
];
/** An opening in the tray, from one height to another. */
export const opening = (x: number, w: number, y0: number, y1: number): Piece => trayBack.mark("slot", x, (y0 + y1) / 2, w, y1 - y0, { r: 0.8 });
/** An opening with the edge of the board in it, and the board's fingers. */
const edge = (x: number, w: number, fingers: number, pitch: number): Piece[] => [
  opening(x, w, 3.2, 14),
  trayBack.mark("shell", x, 9.6, w - 10, 1.6, { mat: "pcb-green", over: 1 }),
  trayBack.mark("metal", x, 7.4, pitch * 0.6, 3, { cols: fingers, gap: pitch * 0.4, mat: "plastic-beige", over: 2 }),
];
/** The cartridge slot, with the sprung fingers behind it, and the switch and the round socket beside it. */
export const CARTRIDGE: Piece[] = [opening(-122, 72, 3.2, SEAM), trayBack.mark("metal", -122, 12.6, 1.5, 9.5, { cols: 12, gap: 4.1, over: 1 })];

/** The plain pill in the grooves at the left, with the five stripes. No word on it. */
const pill = (mat: Material): Piece[] => [
  band.mark("shell", -112, 36.6, 115, 9.6, { r: 4.8, mat, over: 2 }),
  ...(["rainbow-red", "rainbow-orange", "rainbow-yellow", "rainbow-green", "rainbow-blue"] as const).map((stripe, index) => band.mark("shell", -89, 33.2 + index * 1.7, 29, 1.7, { mat: stripe, over: 3, tint: true })),
];

/** The case with its keys, in the plastic given: the machine of 1982, and the ones made again in its shape. */
export const breadbin = (plastic: Material, shade: Material, keys: Material, functions: Material, badge: Material): Piece[] => [
  ...[-1, 1].flatMap((sx) => [-1, 1].map((sz): Piece => ({ is: "turned", mat: "rubber", x: sx * 170, z: sz * 78, points: [[0, 0], [6, 0], [6, 2.4], [0, 2.4]], seg: 14, sides: 6, fine: true }))),
  { is: "side", mat: shade, points: [[BACK + 0.7, SEAM - 0.8], [FRONT - 0.7, SEAM - 0.8], [FRONT - 0.7, SEAM + 0.1], [BACK + 0.7, SEAM + 0.1]], w: W - 1.6 },
  { is: "side", mat: plastic, points: shell, w: W, edge: 6, round: 4, smooth: true, sharp: SEAM },
  { is: "side", mat: plastic, points: tray, w: W - 3, edge: 2.5, round: 2, smooth: true, tray: true },
  // the five grooves of the back slope, and the slots cut in four of them over the power end
  band.mark("dark", 0, 36.6, W - 9, 1.4, { rows: 5, gapY: 4.7, mat: shade }),
  band.mark("slot", 118, 39.3, 50, 0.7, { rows: 4, gapY: 5.4, over: 1 }),
  band.mark("slot", 58, 39.3, 54, 0.7, { rows: 4, gapY: 5.4, over: 1 }),
  ...pill(badge),
  // the lamp, in the middle of the grooves at the right
  band.mark("shell", 150, 36.6, 23, 9.6, { r: 4.8, mat: badge, over: 2 }),
  band.round("slot", 156, 36.6, 7.6, { mat: "plastic-black", over: 3 }),
  band.round("light", 156, 36.6, 5.2, { mat: "led-red", over: 4 }),
  // the line round the keys, and the wells they stand in
  top.mark("dark", -0.5, down(65.5) / 2, 379, down(65.5), { r: 5, line: 0.9, mat: shade }),
  well(LEFT - 1, LEFT + 16 * PITCH, -41.5, -2.4),
  well(LEFT - 1 - 0.25 * PITCH, LEFT + 15.75 * PITCH, -2.6, 37.5),
  well(LEFT + 2.25 * PITCH - 1, LEFT + 11.25 * PITCH, 37.3, 56.6),
  well(142.8, 173.4, -41.5, 37.5),
  { is: "keys", layout: keyboard(functions), cap: cap(keys), frame: deck.clone().multiply(new THREE.Matrix4().makeTranslation(0, 0.3, 0)).multiply(new THREE.Matrix4().makeRotationX(-Math.PI / 2)) },
];

export const COMMODORE_64: DeskSpec = {
  pieces: [
    ...breadbin("plastic-tan", "beige-shade", "key-brown", "key-tan", "grey-shade"),
    // the right side: two joystick sockets, the power switch and the power socket, in a dark recess across the seam
    right.mark("panel", 34, 18, 106, 21, { r: 3, mat: "plastic-char" }),
    ...stick(0, 15),
    ...stick(31.5, 15),
    right.mark("shell", 53, 15, 12.5, 13, { mat: "plastic-grey", over: 1 }),
    right.mark("slot", 53, 15, 10.5, 11, { over: 2 }),
    right.mark("dark", 53, 17.4, 9.4, 3.9, { mat: "plastic-char", over: 3 }),
    right.round("shell", 71, 15.4, 16, { mat: "plastic-grey", over: 1 }),
    right.round("slot", 71, 15.4, 13.4, { over: 2 }),
    // the back, as seen from behind, left to right: the cartridge slot, the channel switch, the aerial socket, two round sockets, and the edges for a tape deck and for the user's own things
    ...CARTRIDGE,
    back.mark("slot", -64.3, 16.1, 7.5, 9, { r: 0.6, over: 1 }),
    back.round("slot", -38.8, 17.4, 12, { over: 1 }),
    back.round("metal", -38.8, 17.4, 8, { over: 2 }),
    back.round("slot", -38.8, 17.4, 3.6, { over: 3 }),
    ...din(-3.3),
    ...din(27),
    ...edge(73.2, 50, 6, 3.96),
    ...edge(148.5, 78, 12, 3.96),
  ],
};
