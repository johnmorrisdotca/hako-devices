// The Amiga 1200 of 1992: 18.5 by 9.5 by 3 inches (470 by 241 by 76.2 mm; Commodore's own fact sheet of November 1992). Its deck, keys, grooves, lamps, underside and back were taken from
// public-domain photographs (Wikimedia Commons: four named Amiga 1200 by Werner Ziegelwanger, Commodore Amiga 1200 Tietokonemuseo by MKFI, Amiga 1200 Nahaufnahme by MOS6502 and A1200 by
// Fourdee), solved together; the keys' pitch of 19.05 mm gives the published size. The places and sizes of the disk drive's slot and key and of the last sockets behind were only measured, on share-alike ones (Museo scienza
// tecnologia Milano 15810 01, Amiga 1200 A1200 - IMGP1130). No badge's words, no name pressed into the deck and no mark on any key.
import { type DeskSpec, onFace, type Piece } from "../desk.ts";
import { filleted } from "../forms.ts";
import type { Material } from "../kit.ts";
import { at, back, BOTTOM_NAMES, dark, DIGIT_NAMES, F_NAMES, HOME_NAMES, QWERTY_NAMES, deckBody, dsub, FLOOR, FUNCTIONS, keyFrame, keys, line, lip, measured, p, phono, tall, top, under, vents, well } from "./amiga-parts.ts";
import { cap, ones, PITCH, row } from "./commodore-parts.ts";

const W = 470;
const BACK = -120.5;

/** The block behind the deck, with the drive in it, as wide as the machine. */
const block = filleted([[BACK, 37], [-115, 76, 3], [-55, 61.8, 4], p(-16, -81, 3), [9, 4.8], p(-51, -110), p(-51, -128)], 3);
/** What hangs under the block at both ends, its outline from the free photograph of the left end. */
const cheek = [p(-50, -76), p(-63.8, -114.6), p(-55, -128), p(-54, -205), p(-50, -205)] as [number, number][];
const tray: [number, number][] = [[-108.9, FLOOR], [-114.6, 38], [0, 34], [107, 5.4], [104, FLOOR]];

const drive = onFace("right", W / 2, measured);
const left = onFace("left", -225.6, measured);
export const wall = onFace("back", BACK);

const MAIN = -221.6;
const CURSOR = 82.9;
const PAD = 147.1;
const F1 = -194.8;
const F6 = -67.4;
/** The slots of the underside from its right end: how many together, and where the first of them is. The square pits between them are catches. */
const SLOTS: [number, number][] = [[190, 9], [144.6, 2], [121, 2], [106, 5], [76.6, 2], [52, 2], [39.2, 4], [-10.4, 4], [-34.1, 2], [-59.5, 2], [-74.8, 5], [-105.3, 2], [-130.5, 2], [-143.3, 11]];

/** The case with its keys and the front of its drive, but for the left side, the back and the underside. `mouth` is what is seen in the slot for a disk. */
export const case1200 = (mouth?: Material): Piece[] => [
  ...[-203.5, 207.5].flatMap((x) => [-92.5, 74].map((z): Piece => ({ is: "turned", mat: "rubber-ash", x, z, points: [[0, 0], [5, 0], [5.8, 0.8], [5.8, 3.6], [0, 3.6]], seg: 12, sides: 6, fine: true }))),
  { is: "side", mat: "console-cream", points: tray, w: 451, edge: 2, round: 2, smooth: true },
  ...[-1, 1].map((side): Piece => ({ is: "side", mat: "console-cream", points: cheek, x: side * 230, w: 10, edge: 0.6, fine: true })),
  { is: "side", mat: "console-cream", points: block, w: W, edge: 2, round: 3, smooth: true, sharp: 4 },
  { is: "side", mat: "console-cream", points: lip, w: 460, edge: 1, fine: true },
  { is: "side", mat: "stone-groove", points: line, w: 459, fine: true },
  { is: "side", mat: "console-cream", points: deckBody, w: 463, edge: 2.4, round: 3, smooth: true },
  // the seven grooves over the vents
  vents.mark("dark", 2, -30.5, 449, 2.5, { rows: 7, gapY: 3.7, mat: "groove-deep" }),
  // the badge's plain plate and the three lamps
  top.mark("shell", -198, 13.8, 50, 11.4, { mat: "plate-stone" }),
  top.mark("slot", 199.2, 32.6, 14.4, 1.7, { rows: 3, gapY: 6.6 }),
  well(MAIN, 1, 0, 1, FUNCTIONS),
  well(F1, 6.25, 0, 1, FUNCTIONS),
  well(F6, 6.25, 0, 1, FUNCTIONS),
  well(MAIN, 15.5, 0, 4),
  well(MAIN + 0.75 * PITCH, 14, 4, 1),
  well(CURSOR, 3, 0, 1),
  well(CURSOR + PITCH, 1, 2, 1),
  well(CURSOR, 3, 3, 1),
  well(PAD, 4, 0, 5),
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
    cap: cap("key-ivory", "amiga"),
    frame: keyFrame(),
  },
  // the line where the block's two halves meet, on its ends and behind
  ...[drive, onFace("left", -W / 2, measured)].map((face, index) => face.mark("dark", index ? -142 : 142, -50, 130, 0.8, { mat: "stone-groove" })),
  wall.mark("dark", 0, 38, W - 4, 0.8, { mat: "stone-groove" }),
  // the right side: the mouth of the disk drive, the hollows for a thumb over and under it, and the key that lets the disk go
  drive.mark("dark", 148, -22, 50, 15, { r: 3, mat: "console-pale" }),
  drive.mark("slot", 146, -39, 36, 10, { r: 4.6, ...(mouth && { mat: mouth }) }),
  drive.mark("slot", 144, -33, 97, 6, { over: 2, ...(mouth && { mat: mouth }) }),
  drive.mark("slot", 177.4, -44.4, 20, 7.6),
  drive.mark("key", 177.4, -44.4, 18, 5.6, { mat: "console-cream", over: 3 }),
];

export const AMIGA_1200: DeskSpec = {
  packed: true,
  pieces: [
    ...case1200(),
    // the left side: the long slot for a card, in the tray under the deck
    left.mark("slot", -42, -26.6, 56, 6.4, { open: { deep: 10, pins: [11] } }),
    // the back, as seen from behind, left to right: the lid over the drive's bay, two nine-pin sockets, the serial one, the printer's and the second drive's, two for sound, the monitor's, the picture's, the aerial's and the square one for the current
    back.mark("dark", -192.5, 12.4, 59, 20.6, { line: 0.6, mat: "stone-groove" }),
    back.mark("slot", -218, 12.4, 3, 7),
    ...dsub(-145.8, 31, 5, "console-blue"),
    ...dsub(-107, 31, 5),
    ...dsub(-61, 53, 13),
    ...dsub(-3.6, 53, 13),
    ...dsub(54.6, 50.4, 12),
    back.mark("slot", 97, 14.5, 24.4, 13, { r: 6.4 }),
    ...phono(91, "led-ruby"),
    ...phono(103, "plastic-white"),
    ...dsub(133.5, 50.4, 12),
    back.round("slot", 167, 14.5, 12.6),
    ...phono(167, "console-yellow"),
    back.mark("slot", 189.3, 14.5, 22, 12.4, { r: 6 }),
    back.round("metal", 194.6, 14.5, 9, { mat: "plastic-char", over: 2 }),
    back.mark("slot", 212, 14.8, 13, 14.6, { open: { pins: [3, 2] } }),
    { ...back.round("slot", 194.6, 14.5, 4, { over: 6, open: { deep: 8, pins: [1] } }), only: "mesh" },
    // the underside: the door over the works, the place of its label, the slots and the catches between them
    under.mark("dark", 116.6, -35.4, 159, 81, { line: 0.6, mat: "stone-groove" }),
    under.mark("slot", 194, -35.6, 4, 20),
    under.mark("shell", 7.4, 46, 51, 40, { mat: "console-silver", r: 1 }),
    ...SLOTS.map(([x, cols]) => under.mark("slot", x - ((cols - 1) * 4.6) / 2, -97, 2.7, 10.4, { r: 1.3, seg: 1, cols, gap: 1.9 })),
    under.mark("slot", 130.6, -97, 9.6, 10, {}),
    ...[62.2, -49.6, -120.6].map((x) => under.mark("slot", x, -97, 9.6, 10)),
  ],
};
