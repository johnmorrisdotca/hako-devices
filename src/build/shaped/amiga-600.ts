// The Amiga 600 of 1992: 350 by 240 by 75 mm. Its deck, keys, grooves, plates and lamps, its right side and the slots of its underside were taken from free photographs (Wikimedia Commons: Commodore Amiga 600
// (RetroMadrid 2018) by AUIC Oficial, Amiga 600 by Alexander Jones and A600 caseremoved by AlexJ, public domain; Amiga600 by Augiasz, CC BY 2.5; Commodore Amiga A600 030 HD by Thomas Vogt, CC BY 4.0), solved
// together on the keys' pitch of 19.05 mm. The sockets behind and the left side were only measured, on share-alike ones (Commodore Amiga 600 back and left side by Ajne01). No badge's words, no name pressed into the
// deck and no mark on any key.
import { type DeskSpec, onFace, type Piece } from "../desk.ts";
import { filleted } from "../forms.ts";
import { at, back, BOTTOM_NAMES, dark, DIGIT_NAMES, F_NAMES, HOME_NAMES, QWERTY_NAMES, deckBody, dsub, FLOOR, FUNCTIONS, keyFrame, keys, line, lip, measured, p, phono, tall, top, under, vents, well } from "./amiga-parts.ts";
import { cap, ones, PITCH, row } from "./commodore-parts.ts";

const W = 350;
const BACK = -118.5;
/** The block behind the deck, a little narrower over the drive's slot than under it. */
const block = filleted([[BACK, 28.4], [-113, 75, 3], [-55, 61.8, 4], p(-14, -103, 2), p(-57, -103, 2), p(-51, -110), p(-51, -128)], 3);
/** What stands out at both ends of the block: it comes down to the floor at its front and steps up towards the back. */
const cheek = filleted([p(-27, -102.4), p(-57.2, -102.4, 2), p(-65, -135), p(-54, -140), [BACK, 28.4, 1], [BACK, 52]], 1);
const end = (side: number): Piece => ({ is: "side", mat: "console-cream", points: cheek, x: side * 169, w: 12, edge: 0.8, fine: true });
/** The tray, narrower behind the front edge of the block. */
const front: [number, number][] = [[-14, FLOOR], [-14, 34], [0, 34], [107, 5.4], [104, FLOOR]];
const rear: [number, number][] = [[-108.9, FLOOR], [-114.6, 38], [-13, 34], [-13, FLOOR]];

const drive = onFace("right", W / 2, measured);
const over = onFace("right", 172.5, measured);
const right = onFace("right", 165.5, measured);
const left = onFace("left", -165.5, measured);
const wall = onFace("back", BACK);

const MAIN = -157.2;
/** A plate level with the deck beside the keys: only its seam shows. Its left edge, its back edge and its size. */
const plate = (x: number, y: number, w: number, h: number): Piece => top.mark("dark", x + w / 2, y + h / 2, w, h, { line: 0.5, mat: "stone-groove" });

export const AMIGA_600: DeskSpec = {
  packed: true,
  pieces: [
    ...[-145, 145].flatMap((x) => [-92.5, 74].map((z): Piece => ({ is: "turned", mat: "rubber-ash", x, z, points: [[0, 0], [5, 0], [5.8, 0.8], [5.8, 3.6], [0, 3.6]], seg: 18, sides: 6, fine: true }))),
    { is: "side", mat: "console-cream", points: rear, w: 312, edge: 2, round: 2, smooth: true },
    { is: "side", mat: "console-cream", points: front, w: 331, edge: 2, round: 2, smooth: true },
    end(-1),
    { is: "side", mat: "console-cream", points: block, w: 345, edge: 2, round: 3, smooth: true, sharp: 4 },
    end(1),
    { is: "side", mat: "console-cream", points: lip, w: 340, edge: 1, fine: true },
    { is: "side", mat: "stone-groove", points: line, w: 339, fine: true },
    { is: "side", mat: "console-cream", points: deckBody, w: 343, edge: 2.4, round: 3, smooth: true },
    // the seven grooves over the vents
    vents.mark("dark", -2, -30.5, 329, 2.5, { rows: 7, gapY: 3.7, mat: "groove-deep" }),
    // the badge's plain plate, the plates beside the keys and the three lamps
    top.mark("shell", -133.6, 14.8, 50.4, 11.8, { mat: "plate-stone" }),
    plate(MAIN - 1.8, 133.4, 10.8, 19.4),
    ...[76.2, 95.25, 114.3].map((y) => plate(138.7, y, 20.6, 19.05)),
    top.mark("slot", 149.4, 86.6, 6.2, 2.8),
    top.mark("light", 149.4, 86.6, 5.4, 2, { mat: "led-green", over: 1 }),
    top.mark("dark", 149.4, 115.4, 6.2, 2.8, { rows: 2, gapY: 16.25, mat: "lcd-olive" }),
    well(MAIN, 1.25, 0, 1, FUNCTIONS),
    ...[1.75, 8.5].map((unit) => well(MAIN + unit * PITCH, 6.25, 0, 1, FUNCTIONS)),
    well(MAIN + 15.25 * PITCH, 1.25, 0, 1, FUNCTIONS),
    well(MAIN, 16.5, 0, 1),
    well(MAIN, 15.5, 1, 3),
    well(MAIN + 0.5 * PITCH, 16.25, 4, 1),
    {
      is: "keys",
      layout: {
        u: 1,
        rows: [
          ...([[0, 1, ["escape"]], [1.75, 5, F_NAMES[0]], [8.5, 5, F_NAMES[1]], [15.25, 1, ["help"]]] as const).map(([unit, count, names]) => row(at(MAIN + unit * PITCH, FUNCTIONS), 0, 0, 9, Array<number>(count).fill(1.25), { rise: 0.8, ...dark, names })),
          keys(MAIN, 0, 0, [1.5], { ...dark, names: ["backquote"] }),
          keys(MAIN, 0, 1.5, ones(13), { names: DIGIT_NAMES }),
          keys(MAIN, 0, 14.5, [1, 1], { ...dark, names: ["backspace", "delete"] }),
          keys(MAIN, 1, 0, [2], { ...dark, names: ["tab"] }),
          keys(MAIN, 1, 2, ones(12), { names: QWERTY_NAMES }),
          // the key for a new line, wider in its upper half
          keys(MAIN, 1, 14, [1], { ...dark, lean: 0, names: ["return"] }),
          tall(MAIN, 1, 14.25, 1.25, "return"),
          keys(MAIN, 2, 0, [1.25, 1], { ...dark, names: ["control", "caps-lock"] }),
          keys(MAIN, 2, 2.25, ones(12), { names: HOME_NAMES }),
          keys(MAIN, 3, 0, [1.75], { ...dark, names: ["shift"] }),
          keys(MAIN, 3, 1.75, ones(11), { names: BOTTOM_NAMES }),
          keys(MAIN, 3, 12.75, [1.75, 1], { ...dark, names: ["shift-right", "arrow-up"] }),
          keys(MAIN, 4, 0.5, [1.25, 1.25], { ...dark, names: ["alt", "amiga"] }),
          keys(MAIN, 4, 3, [8.5], { names: ["space"] }),
          keys(MAIN, 4, 11.5, [1.25, ...ones(4)], { ...dark, names: ["amiga-right", "alt-right", "arrow-left", "arrow-down", "arrow-right"] }),
        ],
      },
      cap: cap("key-ivory", "amiga"),
      frame: keyFrame(),
    },
    // the line where the block's two halves meet, on its ends and behind
    ...[drive, onFace("left", -W / 2, measured)].map((face, index) => face.mark("dark", index ? -154 : 154, -43.4, 98, 0.7, { mat: "stone-groove" })),
    wall.mark("dark", 0, 34.8, W - 6, 0.8, { mat: "stone-groove" }),
    wall.mark("slot", 0, 34.8, 15, 1, { cols: 3, gap: 86, over: 1 }),
    // the right side: the mouth of the disk drive, the hollows for a thumb over and under it, and the key that lets the disk go
    over.mark("dark", 151, -18.5, 41, 17, { line: 0.7, mat: "stone-groove" }),
    drive.round("slot", 151, -29, 27, { mat: "console-pale" }),
    drive.mark("shell", 151, -20.6, 41, 13, { over: 6 }),
    drive.mark("slot", 153.5, -30, 82, 5.4, { over: 8 }),
    drive.mark("slot", 151, -26, 38, 8, { over: 8 }),
    drive.mark("slot", 187, -40, 17, 6.4),
    drive.mark("key", 187, -40, 15.4, 5, { mat: "console-cream", over: 3 }),
    // and the two sockets for a mouse or a joystick, in the tray under the deck
    ...[60.5, 93].flatMap((x): Piece[] => [
      right.mark("slot", x, -x * 0.249 - 24, 20.5, 12, { open: { outline: [[-8.6, 4.2], [-6.8, -4.2], [6.8, -4.2], [8.6, 4.2]], pins: [5, 4] } }),
    ]),
    // the left side: the long slot for a card
    left.mark("slot", -74, -39, 55, 6, { open: { deep: 10, pins: [34] } }),
    // the back, as seen from behind, left to right: the second drive's socket, the serial one and the printer's, two for sound, the monitor's, the picture's, the aerial's and the square one for the current
    ...dsub(-125, 50.4, 12),
    ...dsub(-69.5, 53, 13),
    ...dsub(-14, 53, 13),
    back.mark("slot", 24.8, 14.5, 25.4, 13, { r: 6.4 }),
    ...phono(18.3, "led-ruby"),
    ...phono(31.4, "plastic-white"),
    ...dsub(62.5, 50.4, 12),
    back.round("slot", 98, 14.5, 12.6),
    ...phono(98, "console-yellow"),
    back.mark("slot", 119, 14.5, 23, 12.4, { r: 6 }),
    back.round("metal", 124, 14.5, 9, { mat: "plastic-char", over: 2 }),
    back.mark("slot", 142, 15.4, 13.4, 15, { open: { pins: [3, 2] } }),
    { ...back.round("slot", 124, 14.5, 4, { over: 6, open: { deep: 8, pins: [1] } }), only: "mesh" },
    // the underside: the door over the works and two rows of slots
    under.mark("dark", 63, -43.5, 108, 67, { line: 0.6, mat: "stone-groove" }),
    ...[-73.5, 77.5].map((x) => under.mark("slot", x, -89, 2.8, 9, { r: 1.4, cols: 27, gap: 2.07 })),
  ],
};
