// The Commodore PET 2001 of 1977: 17 1/2 by 19 by 16 inches (444.5 by 482.6 by 406.4 mm; the National Museum of American History's record of its own machine). Its case of bent sheet metal, the
// trapezoid of its screen's housing, the frame round the screen, the plain band, the tape deck and the two fields of small square keys were taken from photographs free to use (Wikimedia Commons:
// Commodore PET 2001 (1) by Alexander Svensson, CC BY 2.0, straight from the front; Commodore PET 2001 by Jean-Christophe Benoist, CC BY 3.0, and Commodore PET 2001 Bonami 01 by Prolete, CC0, from
// above; Commodore Pet Computer by Don DeBold, CC BY 2.0, for the keys and their colours). Its back was only looked at and measured, on a photograph whose licence is not stated (Dave Dunfield's
// page of his own machines), and the tape deck's parts on a share-alike one (Commodore pet 2001 internal cassette recorder by Parrot of Doom). No photograph of its underside was found: the four
// feet are an estimate. No name on the band, no badge, no words on a plate: every key, the tape deck's five too, goes down in the live view. Its mains lead, which does not come off, is drawn as the grommet it leaves by.
import * as THREE from "three";
import { block, type DeskSpec, onFace, type Piece, type Ring } from "../desk.ts";
import { filleted } from "../forms.ts";
import type { CapShape, KeyRow } from "../keys.ts";
import type { Material } from "../kit.ts";
import { slope } from "./commodore-parts.ts";

const [W, F, H] = [444.5, 241.3, 406.4];
/** Rings one over another: in this frame a loft's z is the height and its y runs to the back. */
const upright = (y = 0) => new THREE.Matrix4().makeTranslation(0, y, 0).multiply(new THREE.Matrix4().makeRotationX(-Math.PI / 2));
/** The case at one height: `w` across, from `back` to `front`. Its upright edges are rounded a little. */
const level = (y: number, w: number, back: number, front: number): Ring => ({ z: y, w, h: front - back, y: -(front + back) / 2, r: 4 });
/** Both sides lean in by an eighth: the case is this wide at the height `y`. */
const wide = (y: number) => W - 0.25 * (y - 26);
/** How far an edge is cut back, so that the bent metal has no knife edge. */
const SOFT = 2.5;

/** The shell stands on the pan from 26 mm; its lip ends at 46, the deck with the keys rises to [35, 125], and the band to the top at [0, 190]. */
const [SHELL, LIP, RIDGE, TOP] = [26, 46, { z: 35, y: 125 }, 190];
const deck = slope({ ...RIDGE, fall: (Math.atan2(RIDGE.y - LIP, F - SOFT - RIDGE.z) * 180) / Math.PI });
const onDeck = (out: number) => onFace("top", out, deck);
const BAND = Math.atan2(RIDGE.z, TOP - RIDGE.y);
const band = onFace("front", 0, new THREE.Matrix4().makeTranslation(0, RIDGE.y, RIDGE.z).multiply(new THREE.Matrix4().makeRotationX(-BAND)));
const back = onFace("back", -F);

/** The screen's housing stands on its foot from 212 mm: 300 wide at its foot and 248 at its top. Its front leans back from -30 to -71, and the frame round the screen is `RIM` deep. */
const FOOT = 212;
const [NEAR, FAR, BACK, RIM] = [-30, -71, -222, 14];
const LEAN = Math.atan2(NEAR - FAR, H - FOOT);
const LONG = (H - FOOT) / Math.cos(LEAN);
/** The housing behind the frame is this high, and this wide at a height. */
const HIGH = H - FOOT - RIM * Math.sin(LEAN);
const across = (y: number) => 300 - (52 * y) / (H - FOOT);
const behind = (y: number) => NEAR - RIM / Math.cos(LEAN) - y * Math.tan(LEAN);
/** The front of the housing, as a plate lies on it: x across, z down it from its foot (so -v is v up it), y out of it. And the same face for marks: x across, y up it. */
const facing = new THREE.Matrix4().makeTranslation(0, FOOT, NEAR).multiply(new THREE.Matrix4().makeRotationX(Math.PI / 2 - LEAN));
const glass = (out: number) => onFace("front", out, new THREE.Matrix4().makeTranslation(0, FOOT, NEAR).multiply(new THREE.Matrix4().makeRotationX(-LEAN)));
/** The front's outline `by` mm inside its edge. */
const frame = (by: number, round = 0) => {
  const half = (v: number) => 150 - (26 * v) / LONG - by;
  const [low, high] = [3 + by, LONG + 0.3 - by];
  return filleted([[-half(high), -high, round], [half(high), -high, round], [half(low), -low, round], [-half(low), -low, round]], 3);
};
/** The tube: where its middle is up the front, and the opening it is seen through. */
const TUBE = { v: 99, w: 190, h: 146, r: 26 };
const opening = (grow: number) => filleted([[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([x, z]) => [x * (TUBE.w / 2 + grow), -TUBE.v + z * (TUBE.h / 2 + grow), TUBE.r + grow]), 5);
const headBack = onFace("back", BACK);

/** The keys: small squares 14.3 mm apart, in a field of eleven by five and one of four by five. */
const PITCH = 14.3;
const GAP = 3.8;
const [MAIN, PAD, DOWN] = [42 - 5.5 * PITCH, 165 - 2 * PITCH, 72];
const [PALE, RED, BLUE]: Material[] = ["key-sky", "rainbow-red", "rainbow-blue"];
const keys = (left: number, index: number, from: number, names: string, widths: number[], material?: Material, rows = 1): KeyRow => {
  const units = widths.reduce((sum, width) => sum + width, 0);
  return { names: names.split(" "), y: -(DOWN + (index + rows / 2) * PITCH), h: rows * PITCH - GAP, gap: GAP, keys: widths.map((width) => width * PITCH - GAP), x: left + (from + units / 2) * PITCH, ...(material ? { material } : {}) };
};
const ones = (count: number) => Array<number>(count).fill(1);
const field = (left: number, across: number): Piece => onDeck(0).mark("slot", left + (across * PITCH) / 2, DOWN + 2.5 * PITCH, across * PITCH + 7, 5 * PITCH + 7, { r: 1, mat: "plastic-black" });
const cap: CapShape = { height: 5, inset: [1.6, 1.6, 1.6], round: 1, dish: 0, material: "key-chalk", travel: 3, legends: "pet" };

/** The tape deck, let into the left of the deck: its middle, and where it begins and ends down the deck. */
const TAPE = { x: -128, w: 137, from: 35, to: 177 };
const tapeRim = (by: number) => [[-1, TAPE.from + by], [1, TAPE.from + by], [1, TAPE.to - by], [-1, TAPE.to - by]].map(([x, z]): [number, number] => [TAPE.x + x * (TAPE.w / 2 - by), z]);

export const COMMODORE_PET_2001: DeskSpec = {
  packed: true,
  pieces: [
    ...[-180, 180].flatMap((x) => [-190, 170].map((z): Piece => ({ is: "turned", mat: "plastic-black", x, z, points: [[0, 0], [11, 0], [12, 1], [12, 5], [0, 5]], seg: 18, sides: 8, fine: true }))),
    // the dark pan the white shell lifts off, the shell, and the dark back of the pan inside the shell's edge
    block("console-key", 0, -10, 432, 2 * F - 20, 5, SHELL),
    {
      is: "loft",
      mat: "console-cream",
      faces: true,
      frame: upright(),
      rings: [
        level(SHELL, W, -F, F),
        level(LIP - SOFT, wide(LIP), -F, F),
        level(LIP, wide(LIP), -F, F - SOFT),
        level(RIDGE.y, wide(RIDGE.y), -F, RIDGE.z),
        level(TOP - SOFT, wide(TOP), -F, SOFT * Math.tan(BAND)),
        level(TOP, wide(TOP) - 2 * SOFT, -F + SOFT, -SOFT),
      ],
    },
    back.mark("panel", 0, 82.5, 396, 155, { mat: "matt-black" }),
    back.mark("shell", 0, 156.5, 12, 3.4, { cols: 14, gap: 15, mat: "plastic-grey", over: 1 }),
    back.round("metal", 0, 176, 4.4, { cols: 5, gap: 86, over: 1, seg: 8 }),
    // the back, as seen from behind: three slots with the edges of the board in them, two plain plates, the lead's grommet, the fuse and the switch over its plate
    ...([[-170, 53], [-94.5, 79], [-6, 78]] as const).flatMap(([x, w]) => [back.mark("slot", x, 14.5, w, 9.5, { over: 1, open: { deep: 8, tongue: [w - 18, 2.4, -0.5, 12] } }), back.mark("metal", x, 14, w - 18, 2.4, { over: 2 })]),
    back.mark("shell", 97.5, 74, 49, 35, { mat: "console-silver", over: 1 }),
    back.mark("shell", 152, 68, 58, 28, { mat: "plastic-white", over: 1 }),
    back.round("shell", 121, 31, 17, { mat: "plastic-char", over: 1 }),
    back.round("slot", 121, 31, 8, { over: 2 }),
    back.round("shell", 150, 30, 15, { mat: "plastic-char", over: 1 }),
    back.round("metal", 150, 30, 7, { over: 2, seg: 8 }),
    back.mark("slot", 182, 30, 30, 17, { over: 1 }),
    back.mark("key", 182, 30, 25, 12, { mat: "plastic-char", over: 2 }),
    back.mark("shell", 183, 13, 28, 10, { mat: "plastic-white", over: 1 }),
    // the band over the deck, plain
    band.mark("dark", 0, 37, 372, 46, { mat: "band-navy", tint: true }),
    // the tape deck: its bed and rim, the lid with its window, a pale strip and the five keys, which stand up
    { is: "plate", mat: "plastic-black", plan: tapeRim(0), hole: tapeRim(7), y0: 0, y1: 9, edge: 1.5, fine: true, frame: deck },
    { ...block("plastic-black", TAPE.x, (TAPE.from + TAPE.to) / 2, TAPE.w - 10, TAPE.to - TAPE.from - 10, 0, 3, { frame: deck }), only: "mesh" },
    block("plastic-char", TAPE.x, TAPE.from + 42, TAPE.w - 22, 62, 3, 12, { edge: 1.5, fine: true, frame: deck }),
    onDeck(12).mark("slot", TAPE.x, TAPE.from + 38, 64, 24, { r: 2, mat: "black-glass" }),
    { ...onDeck(3).mark("shell", TAPE.x, TAPE.from + 82, TAPE.w - 22, 8, { mat: "console-silver" }), only: "mesh" },
    {
      is: "keys",
      layout: { u: 1, rows: [{ y: -(TAPE.to - 28), h: 32, gap: 2, keys: [20, 20, 20, 20, 20], x: TAPE.x, names: ["tape-record", "tape-rewind", "tape-forward", "tape-play", "tape-stop"] }] },
      cap: { height: 15, travel: 7, inset: [0.6, 0.6, 1.5], round: 1, dish: 0, material: "key-chalk", legends: "pet" },
      frame: deck.clone().multiply(new THREE.Matrix4().makeRotationX(-Math.PI / 2)),
    },
    field(MAIN, 11),
    field(PAD, 4),
    {
      is: "keys",
      layout: {
        u: 1,
        rows: [
          keys(MAIN, 0, 0, "exclamation quote number-sign dollar percent apostrophe ampersand backslash paren-left paren-right arrow-left", ones(11), PALE),
          keys(MAIN, 1, 0, "q w e r t y u i o p", ones(10)),
          keys(MAIN, 1, 10, "arrow-up", [1], PALE),
          keys(MAIN, 2, 0, "a s d f g h j k l colon", ones(10)),
          keys(MAIN, 3, 0, "z x c v b n m", ones(7)),
          keys(MAIN, 3, 7, "comma semicolon question", ones(3), PALE),
          // the key for a new line, two rows high
          keys(MAIN, 2, 10, "return", [1], RED, 2),
          keys(MAIN, 4, 0, "shift", [1], RED),
          keys(MAIN, 4, 1, "reverse", [1], BLUE),
          keys(MAIN, 4, 2, "at bracket-left bracket-right", ones(3), PALE),
          keys(MAIN, 4, 5, "space", [2], RED),
          keys(MAIN, 4, 7, "less-than greater-than", ones(2), PALE),
          keys(MAIN, 4, 9, "run-stop", [1], BLUE),
          keys(MAIN, 4, 10, "shift-right", [1], RED),
          keys(PAD, 0, 0, "clear-home", [1], RED),
          keys(PAD, 0, 1, "cursor-down cursor-right", ones(2), BLUE),
          keys(PAD, 0, 3, "insert-delete", [1], RED),
          // the number pad is where this machine's digits are
          ...["7 8 9 divide", "4 5 6 multiply", "1 2 3 plus", "0 point minus equal"].map((names, index) => keys(PAD, index + 1, 0, names, ones(4))),
        ],
      },
      cap,
      frame: deck.clone().multiply(new THREE.Matrix4().makeTranslation(0, 0.3, 0)).multiply(new THREE.Matrix4().makeRotationX(-Math.PI / 2)),
    },
    // the foot of the screen's housing and the housing, with the slots, the screws and the knob of its back
    block("console-cream", 0, -130, 230, 150, TOP, FOOT),
    { is: "loft", mat: "console-cream", faces: true, frame: upright(FOOT), rings: [level(0, across(0), BACK, behind(0)), level(HIGH - SOFT, across(HIGH), BACK, behind(HIGH - SOFT)), level(HIGH, across(HIGH) - 2 * SOFT, BACK + SOFT, behind(HIGH))] },
    headBack.mark("slot", 0, FOOT + 127, 3, 58, { r: 1.5, cols: 27, gap: 4.9, ribs: true, lines: 14 }),
    ...[-100, 100].map((x) => headBack.mark("slot", x, FOOT + 47, 3.2, 54, { r: 1.5, cols: 4, gap: 12.6, ribs: true })),
    ...([[0, 178], [-134, 42], [134, 42]] as const).map(([x, y]) => headBack.round("metal", x, FOOT + y, 5, { seg: 8 })),
    headBack.round("shell", -56, FOOT + 41, 9, { mat: "plastic-white" }),
    // the cream frame round the screen, the dark surround that curves in to the tube, and the tube, which bulges
    { is: "plate", mat: "console-cream", plan: frame(0), hole: frame(7), y0: -RIM, y1: 0, edge: 1.5, frame: facing },
    { is: "plate", mat: "bezel-slate", plan: frame(7), hole: opening(0), y0: -RIM, y1: -2.5, edge: 5, frame: facing },
    { is: "relief", mat: "tube-dark", plan: opening(5), top: (x, z) => -RIM + 2.5 + 8 * Math.max(0, 1 - (x / 100) ** 2 - ((z + TUBE.v) / 78) ** 2), y0: -RIM, round: 2, rings: 6, frame: facing, only: "mesh" },
    // in the drawing the opening and the tube are two flat shapes, which lie inside the tube's glass in the mesh
    glass(-RIM + 0.4).mark("slot", 0, TUBE.v, TUBE.w + 8, TUBE.h + 8, { r: TUBE.r + 4 }),
    glass(-RIM + 0.5).mark("lcd", 0, TUBE.v, TUBE.w - 6, TUBE.h - 6, { r: TUBE.r - 3 }),
  ],
};
