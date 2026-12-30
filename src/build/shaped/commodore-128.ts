// The Commodore 128 of 1985: 17 by 12.75 by 2.25 inches (432 by 324 by 57 mm; The Henry Ford, artifact 385837). The places of its keys, grooves and plate were taken from a public-domain
// photograph from above (Wikimedia Commons, Commodore 128.png); its heights, its side outline, its underside and its sockets were measured on share-alike ones (Commodore-128 and
// Commodore-128-Computer-BL-Low by Evan-Amos, C128 - Porte lato, - Porte dietro and - Sotto by Bultro), four of them solved together. No badge's words and no mark on any key.
import * as THREE from "three";
import { type DeskSpec, type Mark, onFace, type Piece } from "../desk.ts";
import { clear } from "./commodore-64.ts";
import { filleted } from "../forms.ts";
import { backSide, cap, FOURTH_NAMES, type KeyPlace, ones, PITCH, rightSide, row, SECOND_NAMES, slope, THIRD_NAMES, TOP_NAMES } from "./commodore-parts.ts";

const W = 431;
const BACK = -162;
const FRONT = 162;
/** The ridge the keyboard falls away from to the front, at 13.25 degrees, and the flat behind it. */
const RIDGE = { z: 0, y: 56, fall: 13.25 };
const FLAT = 44.8;
/** Where the line between the two halves bends down to the nose. */
const BEND = { z: 66, y: 34 };
const deck = slope(RIDGE);

const shell = filleted(
  [
    [BACK, 33.8],
    [BACK + 4, 42.6, 3],
    [-21.5, FLAT, 5],
    [RIDGE.z, RIDGE.y, 4],
    [FRONT, 18, 7],
    [FRONT, 10],
    [BEND.z, BEND.y, 6],
  ],
  3,
);
const seam: [number, number][] = [[BACK + 0.6, 32.6], [BEND.z, 32.8], [FRONT - 0.8, 8.8], [FRONT - 0.8, 10.1], [BEND.z, 34.1], [BACK + 0.6, 33.9]];
/** The lower half's body, a little narrower than the machine. */
const tray = filleted(
  [
    [BACK + 0.6, 32.8],
    [BACK + 4, 3, 4],
    [130, 3, 4],
    [138, 13],
    [BEND.z, 33],
  ],
  2,
);
/** The lip under the nose, as wide as the machine, running out along both sides. */
const lip: [number, number][] = [[BEND.z + 4, 31.6], [106, 14], [148, 4.4], [158, 4.4], [FRONT - 0.8, 6.4], [FRONT - 0.8, 9]];

const top = onFace("top", 0, deck);
// the flat rises a little towards the ridge
const flat = onFace("top", FLAT + 0.35, new THREE.Matrix4().makeRotationX(-0.0161));
const under = onFace("top", 0, new THREE.Matrix4().makeTranslation(0, 3, 0).multiply(new THREE.Matrix4().makeRotationX(Math.PI)));
const { right, stick } = rightSide(W / 2 - 4);
const { back, din } = backSide(BACK + 0.6);

/** How far down the deck the big block of keys and the row behind it start, and the left edges of the blocks. */
const ROWS = 48.3;
const UPPER = 19.4;
const MAIN = -197.4;
const PAD = 121.6;
const BLOCKS = [-197.4, -82.4, 32.4, PAD];
const BLOCK_NAMES = [["escape", "tab", "alt", "caps-lock"], ["help", "line-feed", "display-40-80", "no-scroll"], ["cursor-up", "cursor-down", "cursor-left", "cursor-right"], ["f1", "f3", "f5", "f7"]];
/** The main block is the 64's, but its two cursor keys are here four keys at the top, and their places hold two that move the cursor as the 64's did. */
const CURSOR_NAMES = [...FOURTH_NAMES.slice(0, -2), "crsr-down", "crsr-right"];
const BAR = 3.47;
const well = (left: number, units: number, from: number, rows: number): Piece => top.mark("slot", left + (units * PITCH) / 2 - 0.6, from + (rows * PITCH) / 2 - 0.6, units * PITCH + 1, rows * PITCH + 1);
const at = (left: number, down: number): KeyPlace => ({ left, down, bar: 0, functions: 0 });
const main = at(MAIN, ROWS);
const pad = at(PAD, ROWS);
const opening = (x: number, w: number, y0: number, y1: number, open?: Mark["open"]): Piece => back.mark("slot", x, (y0 + y1) / 2, w, y1 - y0, { open: clear(w, y0, y1, open) });

export const COMMODORE_128: DeskSpec = {
  packed: true,
  pieces: [
    ...[-1, 1].flatMap((sx) => [-141.6, 140].map((z): Piece => ({ is: "turned", mat: "rubber", x: sx * 175, z, points: [[0, 0], [6.6, 0], [6.9, 3.2], [0, 3.2]], seg: 16, sides: 5, fine: true }))),
    { is: "side", mat: "stone-groove", points: seam, w: W - 1.6 },
    { is: "side", mat: "plastic-stone", points: shell, w: W, edge: 3, round: 3, smooth: true, sharp: 10 },
    { is: "side", mat: "plastic-stone", points: tray, w: W - 8, edge: 2, round: 2, smooth: true, tray: true },
    { is: "side", mat: "plastic-stone", points: lip, w: W, edge: 1, fine: true },
    // the nine grooves right across the flat, and the plain plate at its right
    flat.mark("dark", 0, -102.7, W - 1, 2.6, { rows: 9, gapY: 2.85, mat: "groove-deep" }),
    ...(["left", "right"] as const).map((side) => onFace(side, side === "left" ? -W / 2 : W / 2).mark("dark", side === "left" ? -102.7 : 102.7, FLAT - 4.4, 2.6, 5.6, { cols: 9, gap: 2.85, mat: "groove-deep", ribs: true })),
    flat.mark("shell", 158.9, -35.8, 76, 11, { mat: "plate-stone" }),
    // the window of the lamp behind the keys at the left, and the two creases the big block stands between
    top.mark("slot", -190, 3.8, 15.6, 2.4, { mat: "stone-groove" }),
    top.mark("dark", 0, ROWS - 1.6, W - 8, 0.7, { mat: "stone-groove" }),
    top.mark("dark", 0, ROWS + 4 * PITCH + 0.6, W - 8, 0.5, { mat: "stone-groove" }),
    ...BLOCKS.map((left) => well(left, 4, UPPER, 1)),
    well(MAIN, 16, ROWS, 4),
    well(MAIN + BAR * PITCH, 9, ROWS + 4 * PITCH - 0.4, 1),
    well(PAD, 4, ROWS, 4),
    {
      is: "keys",
      layout: {
        u: 1,
        rows: [
          ...BLOCKS.map((left, block) => row(at(left, UPPER), 0, 0, 6, ones(4), { material: "key-pebble", names: BLOCK_NAMES[block] })),
          row(main, 0, 0, 9, ones(16), { rise: 0.8, names: TOP_NAMES }),
          row(main, 1, 0, 5, [1.5, ...ones(13), 1.5], { rise: 0.4, names: SECOND_NAMES }),
          row(main, 2, 0, 0, [...ones(14), 2], { names: THIRD_NAMES }),
          row(main, 3, 0, -6, [1, 1.5, ...ones(10), 1.5, 1, 1], { rise: 0.4, names: CURSOR_NAMES }),
          row(main, 4, BAR, -6, [9], { rise: 0.4, names: ["space"] }),
          // the number pad, with the double height of its last key
          row(pad, 0, 0, 9, ones(4), { rise: 0.8, names: ["numpad7", "numpad8", "numpad9", "numpad-add"] }),
          row(pad, 1, 0, 5, ones(4), { rise: 0.4, names: ["numpad4", "numpad5", "numpad6", "numpad-subtract"] }),
          row(pad, 2, 0, 0, ones(3), { names: ["numpad1", "numpad2", "numpad3"] }),
          row(pad, 3, 0, -6, [2, 1], { rise: 0.4, names: ["numpad0", "numpad-decimal"] }),
          row(pad, 2, 3, -3, [1], { y: -(ROWS + 3 * PITCH), h: 2 * PITCH - 1.2, names: ["numpad-enter"] }),
        ],
      },
      cap: cap("key-stone", "commodore-128"),
      frame: deck.clone().multiply(new THREE.Matrix4().makeTranslation(0, 0.3, 0)).multiply(new THREE.Matrix4().makeRotationX(-Math.PI / 2)),
    },
    // the right side: a long shallow recess with two joystick sockets, the reset button, the power switch and the square power socket
    right.mark("dark", 61.5, 27, 152, 4.6, { mat: "plate-stone" }),
    right.mark("dark", 61.5, 18, 152, 22, { line: 0.6, mat: "plate-stone" }),
    ...stick(6.2, 16.6, "plastic-char"),
    ...stick(39.4, 16.6, "plastic-char"),
    right.mark("slot", 82.8, 15.6, 10.5, 10, { over: 1 }),
    right.mark("key", 82.8, 15.6, 5.6, 6, { mat: "plastic-beige", over: 3 }),
    right.mark("slot", 98.4, 17.5, 13.7, 14.4, { over: 1 }),
    right.mark("dark", 98.4, 20.8, 12.4, 5.6, { mat: "plastic-char", over: 3 }),
    right.mark("shell", 119, 20.4, 18.6, 17.4, { mat: "plastic-beige", over: 1 }),
    right.mark("slot", 119, 21, 14.8, 14.6, { over: 2, open: { pins: [2] } }),
    right.round("metal", 119, 21, 1.6, { cols: 2, rows: 2, gap: 4.6, gapY: 4.6, over: 4, seg: 6 }),
    // the back, as seen from behind, left to right: the wide slot for cartridges, the tape deck's opening, two round sockets, the channel switch, the aerial socket, the monitor's nine-pin socket and the opening for the user's own things
    opening(-114, 71, 6, 26.5, { deep: 10, tongue: [56, 5, -1.25, 6] }),
    back.mark("shell", -110, 15, 56, 8, { mat: "plastic-char", over: 2 }),
    back.mark("metal", -110, 15, 1.2, 5.4, { cols: 22, gap: 1.35, over: 2 }),
    opening(-45.6, 51.6, 3.4, 16.4, { deep: 8, tongue: [40, 1.4, 1.1, 4] }),
    back.mark("shell", -45.6, 11, 40, 1.4, { mat: "pcb-green", over: 2 }),
    back.mark("metal", -45.6, 9, 2.4, 3, { cols: 6, gap: 1.56, mat: "plastic-beige", over: 2 }),
    ...din(-8, 20.4, "plastic-grey", { w: 17, h: 17, r: 8.5 }),
    ...din(11.8, 20.4, "plastic-grey", { w: 17, h: 17, r: 8.5 }),
    back.mark("slot", 39.6, 19, 10, 8.4, { over: 1 }),
    back.mark("key", 41.8, 19, 4.4, 6, { mat: "plastic-char", over: 2 }),
    back.round("slot", 65.1, 22.4, 12, { over: 1 }),
    back.round("metal", 65.1, 22.4, 8.6, { over: 2 }),
    back.round("slot", 65.1, 22.4, 3.4, { over: 3, open: {} }),
    opening(98.2, 32.4, 8, 24.4),
    back.mark("metal", 97, 17.4, 30, 12, { mat: "alu-dark", over: 1 }),
    back.mark("slot", 97, 17.4, 16.6, 8, { r: 2.6, over: 3, open: { pins: [5] } }),
    back.round("metal", 97, 17.4, 5, { cols: 2, gap: 20, over: 3, seg: 6 }),
    back.round("metal", 97, 18.9, 1, { cols: 5, gap: 1.8, over: 6, seg: 6 }),
    back.round("metal", 97, 15.9, 1, { cols: 4, gap: 1.8, over: 6, seg: 6 }),
    opening(156, 76.4, 3.2, 19.4, { deep: 8, tongue: [60, 1.4, 2.1, 5] }),
    back.mark("shell", 156, 13.4, 60, 1.4, { mat: "pcb-green", over: 2 }),
    back.mark("metal", 156, 11.4, 2.4, 3, { cols: 12, gap: 1.56, mat: "plastic-beige", over: 2 }),
    // the underside: six groups of seventeen slots
    ...[-134, 0, 134].flatMap((x) => [108, -107.5].map((y) => under.mark("slot", x, y, 2.4, 36.5, { cols: 17, gap: 3.7 }))),
  ],
};
