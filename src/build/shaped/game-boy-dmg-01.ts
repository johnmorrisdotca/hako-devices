// The Game Boy of 1989 (DMG-01), standing upright: 90 by 148 by 32 mm (Wikipedia, "Game Boy"). Its face was traced from a straight-on public-domain photograph (Wikimedia Commons,
// Game-Boy-Original, by Evan-Amos) scaled to that size; the back and the two sides were measured on Game-Boy-BL and -BR by the same hand. The words on its face are printed in our own plain letters.
import { signed } from "../gadgets/printed.ts";
import * as THREE from "three";
import type { DeskPress } from "../desk-press.ts";
import { type DeskSpec, onFace, onFront, type Piece } from "../desk.ts";
import { filleted } from "../forms.ts";

const W = 90;
const H = 148;
const FRONT = 16;
const BACK = -16;
/** Where the two halves of the case meet, and how deep the cartridge's bay is cut into the back. */
const SEAM = -8;
/** An outline across the face becomes a slab through the depth. */
const through = (z: number) => new THREE.Matrix4().makeTranslation(0, 0, z).multiply(new THREE.Matrix4().makeRotationY(Math.PI / 2));

const face = filleted(
  [
    [-W / 2, 0, 3.5],
    [W / 2, 0, 13],
    [W / 2, H, 3.5],
    [-W / 2, H, 3.5],
  ],
  6,
);
/** The back half, with the bay a cartridge slides into from the top. */
const rear = filleted(
  [
    [-W / 2, 0, 3.5],
    [W / 2, 0, 13],
    [W / 2, H, 3.5],
    [29, H, 1.5],
    [29, 122, 1.5],
    [-29, 122, 1.5],
    [-29, H, 1.5],
    [-W / 2, H, 3.5],
  ],
  6,
);
/** The window over the screen: three small corners and one large. */
const lens = filleted(
  [
    [-39, 73, 2.5],
    [39, 73, 11],
    [39, 132, 2.5],
    [-39, 132, 2.5],
  ],
  5,
);

const front = onFace("front", FRONT);
const glass = onFace("front", FRONT + 0.8);
const back = onFace("back", BACK);
const right = onFace("right", W / 2);
const left = onFace("left", -W / 2);
const top = onFace("top", H);
/** The bottom: a top face turned over, so that across runs the other way. */
const under = onFace("top", 0, new THREE.Matrix4().makeRotationZ(Math.PI));

/** The cross leans towards the arm that is pressed. */
const CROSS: DeskPress = { names: ["up", "down", "left", "right"], travel: 1.3, lean: { at: [0, 0, 0], reach: 11.2 } };
/** A round button standing out of the face. */
const button = (name: string, x: number, y: number): Piece => ({
  press: { names: [name], travel: 1.2 },
  is: "turned",
  mat: "button-magenta",
  points: [
    [0, 0],
    [5.6, 0],
    [5.6, 1.5],
    [5, 2.2],
    [3.4, 2.6],
    [0, 2.7],
  ],
  seg: 20,
  rims: [1.5],
  frame: onFront(x, y, FRONT),
});
/** A small rubber key lying at a slant in its hollow. */
const pill = (name: string, x: number, y: number): Piece[] => [
  onFace("front", FRONT, new THREE.Matrix4().makeTranslation(x, y, 0).multiply(new THREE.Matrix4().makeRotationZ((25 * Math.PI) / 180))).mark("dark", 0, 0, 13.4, 5.6, { r: 2.8, mat: "grey-shade" }),
  { is: "block", mat: "rubber-grey", w: 10.6, d: 3.4, r: 1.7, y0: 0, y1: 1.3, fine: true, frame: onFront(x, y, FRONT, 25), press: { names: [name], travel: 0.9 } },
];
/** One slot of the speaker: six of them lean over the round corner. */
const speaker = (i: number): Piece =>
  onFace("front", FRONT, new THREE.Matrix4().makeTranslation(15.1 + i * 4.54, 8.1 + i * 2.06, 0).multiply(new THREE.Matrix4().makeRotationZ((24 * Math.PI) / 180))).mark("slot", 0, 0, 1.7, 14, { r: 0.85 });
/** A wheel showing its rim through the side. */
const wheel = (side: number): Piece => ({
  is: "turned",
  mat: "rubber-grey",
  points: [
    [0, -1.3],
    [5.6, -1.3],
    [5.6, 1.3],
    [0, 1.3],
  ],
  seg: 18,
  frame: new THREE.Matrix4().makeTranslation(side * (W / 2 - 4.6), 94.4, 0).multiply(new THREE.Matrix4().makeRotationX(Math.PI / 2)),
});

export const GAME_BOY_DMG_01: DeskSpec = {
  pieces: [
    // the two wheels first: the case hides all but their rims
    wheel(1),
    wheel(-1),
    { is: "side", mat: "plastic-light-grey", points: rear, w: SEAM - BACK, ends: [0.4, 2.2], round: 3, smooth: true, frame: through((SEAM + BACK) / 2) },
    { is: "side", mat: "plastic-light-grey", points: face, w: FRONT - SEAM, ends: [2.2, 0.4], round: 3, smooth: true, frame: through((FRONT + SEAM) / 2) },
    // the cap over the top: one groove across, and one down at each end
    front.mark("dark", 0, 137.3, W - 1.6, 0.7, { mat: "grey-shade" }),
    front.mark("dark", 0, 142.6, 0.7, 10.2, { cols: 2, gap: 75.3, mat: "grey-shade" }),
    // the window, its two pairs of stripes, the screen and the battery lamp
    { is: "side", mat: "lens-grey", points: lens, w: 0.8, edge: 0.3, round: 1, smooth: true, frame: through(FRONT + 0.4) },
    glass.mark("dark", -25, 128.9, 20.5, 0.6, { mat: "button-magenta" }),
    glass.mark("dark", -25, 126.8, 20.5, 0.6, { mat: "stripe-blue" }),
    glass.mark("dark", 31.2, 128.9, 8.9, 0.6, { mat: "button-magenta" }),
    glass.mark("dark", 31.2, 126.8, 8.9, 0.6, { mat: "stripe-blue" }),
    glass.mark("lcd", 0.2, 102.3, 48, 44.5, { mat: "lcd-olive" }),
    glass.round("light", -33, 111, 2.6, { mat: "led-red" }),
    signed("console-white", "DOT MATRIX WITH STEREO SOUND", 1.9, onFront(5.6, 126, FRONT + 0.8), { wide: 38 }),
    signed("console-white", "BATTERY", 1.7, onFront(-32, 106, FRONT + 0.8)),
    signed("stripe-blue", "Nintendo", 3.9, onFront(-29, 65.8, FRONT), { wide: 18, weight: 0.15 }),
    signed("stripe-blue", "GAME BOY", 5.2, onFront(-4, 66, FRONT), { wide: 29, weight: 0.14 }),
    signed("stripe-blue", "SELECT", 2.4, onFront(-10.6, 19.6, FRONT, 25)),
    signed("stripe-blue", "START", 2.4, onFront(5.2, 19.6, FRONT, 25)),
    signed("stripe-blue", "B", 2.8, onFront(22.2, 33.4, FRONT, 25), { weight: 0.18 }),
    signed("stripe-blue", "A", 2.8, onFront(37.4, 38.6, FRONT, 25), { weight: 0.18 }),
    // the cross, in its shallow dish
    front.round("dark", -26.7, 47, 26, { line: 0.5, mat: "grey-shade" }),
    { is: "block", mat: "plastic-black", w: 22.4, d: 7.6, y0: 0, y1: 2.4, fine: true, frame: onFront(-26.7, 47, FRONT), press: CROSS },
    { is: "block", mat: "plastic-black", w: 7.6, d: 22.4, y0: 0, y1: 2.4, fine: true, frame: onFront(-26.7, 47, FRONT), press: CROSS },
    // the two round buttons and the two small keys
    button("a", 33.6, 47.2),
    button("b", 18.5, 42),
    ...pill("select", -12.7, 25.4),
    ...pill("start", 3, 25.4),
    ...[0, 1, 2, 3, 4, 5].map(speaker),
    // underneath: the earphones' socket, left of the middle (read from Nintendo_Game_Boy_DMG-01-0242, Wikimedia Commons; how far it lies towards the face is judged)
    under.jack(2.4, 4, 3.5, "phones"),
    // the top: the power switch in its slot
    top.mark("slot", -28, 10, 13, 3.6, { r: 1 }),
    { is: "block", mat: "grey-shade", x: -30.5, z: 10, w: 5, d: 3, y0: H - 0.5, y1: H + 1.3, fine: true },
    // the right side: the socket for a cable under its frame, the volume wheel, and the ribs of the grip
    right.mark("shell", 0, 114.7, 9, 12.5, { r: 1.2, mat: "grey-shade" }),
    right.mark("slot", 0, 114.7, 5.5, 9, { r: 0.8, over: 1, open: { tongue: [1.6, 6.4, 0, 0] } }),
    right.mark("slot", 0, 94.4, 4.4, 9.6, { r: 1 }),
    right.mark("dark", 2, 44, 23, 1, { rows: 17, gapY: 2.4, mat: "grey-shade" }),
    // the left side: the power socket, the contrast wheel, and the same ribs
    left.round("shell", 0, 116, 7.6, { mat: "grey-shade" }),
    left.round("slot", 0, 116, 4.6, { over: 1, open: { pins: [1] } }),
    left.mark("slot", 0, 94.4, 4.4, 9.6, { r: 1 }),
    left.mark("dark", -2, 44, 23, 1, { rows: 17, gapY: 2.4, mat: "grey-shade" }),
    // the back, as seen from behind: four screws, the plate the maker's words are moulded in (left blank), the ribs, and the battery door with its catch
    back.round("slot", 0, 132.5, 3.6, { cols: 2, gap: 72.4 }),
    back.round("slot", 0, 84, 3.6, { cols: 2, gap: 72.4 }),
    back.mark("dark", 0, 100.6, 64, 39.6, { r: 1.5, line: 0.5, mat: "grey-shade" }),
    back.mark("dark", 0, 53.6, W - 2, 1, { rows: 14, gapY: 3, mat: "grey-shade" }),
    back.mark("dark", -1, 36.2, 64, 61.4, { r: 2, line: 0.6, mat: "grey-shade", over: 1 }),
    back.mark("slot", 0, 67.6, 12, 2.8, { r: 0.8, over: 2 }),
  ],
};
