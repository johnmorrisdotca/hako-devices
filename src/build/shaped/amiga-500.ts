// The Amiga 500 of 1987: 474 by 330 by 62 mm (the National Museum of American History's record of its own machine). Its outline from above, its keys, grooves, plate and lamps and its back with the sockets
// were taken from public-domain photographs (Wikimedia Commons: Amiga 500 plus by sernot, whose case is the same, and AMIGA500-3 by Priwo), on the keys' pitch of 19.05 mm. Its heights and its left side were
// measured on two more (Amiga 500, front and Amiga 500, angled, Google NY office computer museum by Marcin Wichary, CC BY 2.0), and the disk drive's slot on a fifth (Amiga external floppy drive atop
// black-coloured A-500 by Werner Ziegelwanger, CC0). The underside was only measured, on a share-alike one (Museo scienza tecnologia Milano 15808 02). No badge's words, no name pressed into the case and no
// mark on any key. The keys, the sockets and the frame of the deck are the Amiga 1200's (amiga-parts.ts), moved to where this case has them.
import * as THREE from "three";
import { type DeskSpec, onFace, type Piece } from "../desk.ts";
import { filleted } from "../forms.ts";
import { at, back, BOTTOM_NAMES, dark, DIGIT_NAMES, F_NAMES, HOME_NAMES, QWERTY_NAMES, dsub, FLOOR, FUNCTIONS, keyFrame, keys, phono, tall, top, under, well } from "./amiga-parts.ts";
import { cap, ones, PITCH, row, slope } from "./commodore-parts.ts";

const W = 474;
const FALL = (14 * Math.PI) / 180;
/** A place on the keyboard's slope: `s` mm down it from where amiga-parts.ts starts it, `out` mm off it, as [z, y] of the machine. */
const q = (s: number, out: number, round?: number): [number, number] | [number, number, number] => {
  const [z, y] = [-53 + s * Math.cos(FALL) + out * Math.sin(FALL), 71 - s * Math.sin(FALL) + out * Math.cos(FALL)];
  return round === undefined ? [z, y] : [z, y, round];
};
/** Where the slab with the keys begins and ends on that slope, and how far down it this machine's keys stand from the Amiga 1200's. */
const [CREST, NOSE, DOWN] = [45.5, 224.6, 42.75];
const lower = new THREE.Matrix4().makeTranslation(0, -DOWN * Math.sin(FALL), DOWN * Math.cos(FALL));
const behind = new THREE.Matrix4().makeTranslation(0, 0, -50.6);
const moved = (by: THREE.Matrix4, pieces: Piece[]): Piece[] => pieces.map((piece) => ({ ...piece, frame: by.clone().multiply(piece.frame ?? new THREE.Matrix4()) }));

/** The lower half: its back leans in at its foot, and under the keys it thins to the front. */
const tray = [[-159.5, FLOOR], [-164.4, 31], [-12, 32], q(47, -12.5), q(215, -10.6), [151, FLOOR]] as [number, number][];
/** The upper half behind the keys: the lip over the sockets, the comb leaning up to the deck, the deck with its grooves rising to the crest, and the plain band falling to the keys. */
const rear = filleted([[-165.5, 31], [-165.5, 36, 1], [-161, 37], [-139, 56, 2], [-61, 62, 3], [-5, 58], [-5, 31]], 3);
/** The slab with the keys, a little wider than what is behind it. */
const slab = filleted([q(CREST, -13), q(CREST, 0, 1.5), q(NOSE, 0, 4), q(NOSE, -10.5, 3)], 4);

const comb = onFace("back", 0, new THREE.Matrix4().makeTranslation(0, 37, -161).multiply(new THREE.Matrix4().makeRotationX((49.2 * Math.PI) / 180)));
const deck = onFace("top", 0, slope({ z: -139, y: 56, fall: -4.4 }));
const right = onFace("right", 233);
const left = onFace("left", -229);

const MAIN = -222.5;
const CURSOR = MAIN + 304.5;
const PAD = MAIN + 368.7;
const F1 = MAIN + 26.8;
const F6 = MAIN + 154.2;

export const AMIGA_500: DeskSpec = {
  packed: true,
  pieces: [
    ...[-205, 205].flatMap((x) => [-138, 118].map((z): Piece => ({ is: "turned", mat: "rubber-ash", x, z, points: [[0, 0], [5, 0], [5.8, 0.8], [5.8, 3.6], [0, 3.6]], seg: 18, sides: 6, fine: true }))),
    { is: "side", mat: "console-cream", points: tray, w: 458, edge: 2, round: 2, smooth: true },
    { is: "side", mat: "console-cream", points: rear, w: 466, edge: 3, round: 3, smooth: true },
    { is: "side", mat: "console-cream", points: slab, w: W, edge: 3, round: 3, smooth: true },
    // the comb along the back and the ten grooves of the deck, open over the left two thirds
    comb.mark("dark", 0, 14.5, 2.4, 25, { cols: 94, gap: 2.4, ribs: true, lines: 47, mat: "groove-deep" }),
    deck.mark("dark", -6, 52, 434, 1.6, { rows: 10, gapY: 2.5, lines: 5, mat: "stone-groove" }),
    { ...deck.mark("slot", -80, 52, 27, 1.2, { cols: 9, gap: 5, rows: 10, gapY: 2.9, over: 1 }), only: "mesh" },
    ...moved(lower, [
      // the badge's plain plate and the two lamps
      top.mark("shell", 201, FUNCTIONS - 12.5, 13, 13, { mat: "plate-stone" }),
      top.mark("slot", 207, FUNCTIONS + 8.6, 15.4, 2.6, { rows: 2, gapY: 4.4 }),
      // each lamp is a lit bar in the mesh; its drawing is a bar of its colour with a small light in the middle
      ...([["led-ruby", "rainbow-red", 5.1], ["led-green", "rainbow-green", 12.1]] as const).flatMap(([lit, bar, y]): Piece[] => [
        top.mark("dark", 207, FUNCTIONS + y, 14, 1.4, { mat: bar, tint: true }),
        { ...top.mark("light", 207, FUNCTIONS + y, 14.4, 1.8, { mat: lit, over: 1 }), only: "mesh" },
        top.mark("light", 207, FUNCTIONS + y, 2.2, 1.8, { mat: lit, over: 2 }),
      ]),
      well(MAIN, 1, 0, 1, FUNCTIONS),
      well(F1, 6.25, 0, 1, FUNCTIONS),
      well(F6, 6.25, 0, 1, FUNCTIONS),
      well(MAIN, 15.5, 0, 4),
      well(MAIN + 0.75 * PITCH, 14, 4, 1),
      well(CURSOR, 3, 0, 1),
      well(CURSOR + PITCH, 1, 2, 1),
      well(CURSOR, 3, 3, 1),
      well(PAD, 4, 0, 5),
    ]),
    {
      is: "keys",
      layout: {
        u: 1,
        rows: [
          row(at(MAIN, FUNCTIONS), 0, 0, 9, [1], { rise: 0.8, ...dark, names: ["escape"] }),
          ...[F1, F6].map((from, group) => row(at(from, FUNCTIONS), 0, 0, 9, Array(5).fill(1.25), { rise: 0.8, ...dark, names: F_NAMES[group] })),
          keys(MAIN, 0, 0, [1.5], { ...dark, names: ["backquote"] }),
          keys(MAIN, 0, 1.5, ones(13), { names: DIGIT_NAMES }),
          keys(MAIN, 0, 14.5, [1], { ...dark, names: ["backspace"] }),
          keys(MAIN, 1, 0, [2], { ...dark, names: ["tab"] }),
          keys(MAIN, 1, 2, ones(12), { names: QWERTY_NAMES }),
          // the key for a new line, wider in its upper half
          keys(MAIN, 1, 14, [1], { ...dark, lean: 0, names: ["return"] }),
          tall(MAIN, 1, 14.25, 1.25, "return"),
          keys(MAIN, 2, 0, [1.25, 1], { ...dark, names: ["control", "caps-lock"] }),
          keys(MAIN, 2, 2.25, ones(12), { names: HOME_NAMES }),
          keys(MAIN, 3, 0, [1.75], { ...dark, names: ["shift"] }),
          keys(MAIN, 3, 1.75, ones(11), { names: BOTTOM_NAMES }),
          keys(MAIN, 3, 12.75, [2.75], { ...dark, names: ["shift-right"] }),
          keys(MAIN, 4, 0.75, [1.25, 1.25], { ...dark, names: ["alt", "amiga"] }),
          keys(MAIN, 4, 3.25, [9], { names: ["space"] }),
          keys(MAIN, 4, 12.25, [1.25, 1.25], { ...dark, names: ["amiga-right", "alt-right"] }),
          keys(CURSOR, 0, 0, [1.5, 1.5], { ...dark, names: ["delete", "help"] }),
          keys(CURSOR, 2, 1, [1], { names: ["arrow-up"] }),
          keys(CURSOR, 3, 0, ones(3), { names: ["arrow-left", "arrow-down", "arrow-right"] }),
          keys(PAD, 0, 0, ones(4), { ...dark, names: ["numpad-paren-left", "numpad-paren-right", "numpad-divide", "numpad-multiply"] }),
          ...[[7, 8, 9], [4, 5, 6], [1, 2, 3]].map((digits, index) => keys(PAD, index + 1, 0, ones(3), { names: digits.map((each) => `numpad${each}`) })),
          ...["numpad-subtract", "numpad-add"].map((name, index) => keys(PAD, index + 1, 3, [1], { ...dark, names: [name] })),
          keys(PAD, 4, 0, [2, 1], { names: ["numpad0", "numpad-decimal"] }),
          tall(PAD, 3, 3, 1, "numpad-enter"),
        ],
      },
      // the keys stand in their wells, so less of them is over the deck than on the Amiga 1200
      cap: { ...cap("key-ivory", "amiga"), height: 7.5 },
      frame: lower.clone().multiply(keyFrame()),
    },
    // the right side: the plate of the disk drive, its mouth, the hollow for a thumb and the key that lets the disk go
    right.mark("dark", 72, 44, 122, 20, { line: 0.6, mat: "stone-groove" }),
    right.mark("slot", 66, 45, 96, 4.4, { over: 1 }),
    right.mark("slot", 66, 41, 30, 7, { r: 2, over: 1 }),
    right.mark("slot", 124, 40.4, 13, 6.6, { over: 1 }),
    right.mark("key", 124, 40.4, 11.4, 5, { mat: "console-cream", over: 3, deep: 2 }),
    // the left side: the lid over the slot for an expansion, in the lower half
    left.mark("dark", -92, 18, 96, 21, { line: 0.6, mat: "stone-groove" }),
    // the back, as seen from behind, left to right: two nine-pin sockets, two for sound, the disk drive's, the serial one, the printer's, the square one for the current, the monitor's and one for a picture
    ...moved(behind, [
      back.mark("dark", 0, 14.4, 452, 25, { line: 0.6, mat: "stone-groove" }),
      ...dsub(-135.7, 31, 5),
      ...dsub(-98.5, 31, 5),
      ...phono(-72.7, "led-ruby"),
      ...phono(-56.4, "plastic-white"),
      ...dsub(-20.2, 50.4, 12),
      ...dsub(36, 53, 13),
      ...dsub(95.2, 53, 13),
      back.mark("slot", 133.8, 14.8, 13, 15.4, { open: { pins: [3, 2] } }),
      ...dsub(173.1, 50.4, 12),
      ...phono(205.7, "console-yellow"),
    ]),
    // the underside: the door over the place for more memory, the place of the label, and the slots in two rows
    under.mark("dark", 70, -55, 160, 100, { line: 0.6, mat: "stone-groove" }),
    under.mark("slot", 153, -55, 3, 18),
    under.mark("shell", -8, 22, 60, 44, { mat: "console-silver", r: 1 }),
    ...[-176, -88, 0, 88, 176].map((x) => under.mark("slot", x, 112, 3, 44, { r: 1.5, cols: 10, gap: 3.4 })),
    ...[-170, -92].map((x) => under.mark("slot", x, -62, 3, 38, { r: 1.5, cols: 10, gap: 3.4 })),
    under.mark("slot", -30, -62, 3, 38, { r: 1.5, cols: 4, gap: 3.4 }),
  ],
};
