// The Commodore 64C of 1986: 412 by 240 by 60 mm (the Zuse Institute's collection on museum-digital, object 135314, which gives width, length and height). Its side outline, the places of
// its keys, grooves and sockets were measured on four photographs of the machine (Wikimedia Commons, by Piotr Doroszewski and Ajne01), solved together to one camera each; the key pitch of
// 19.05 mm gives the same width as the museum. No badge's words and no mark on any key.
import * as THREE from "three";
import { type DeskSpec, type Mark, onFace, type Piece } from "../desk.ts";
import { filleted } from "../forms.ts";
import type { Material } from "../kit.ts";
import { backSide, cap, keyboard, PITCH, rightSide, slope } from "./commodore-parts.ts";

const W = 412;
const BACK = -120;
const FRONT = 119;
/** The deck: it starts at the ridge behind the keys and falls 13 degrees to the front. */
const RIDGE = { z: -20, y: 58, fall: 13 };
/** The flat behind the ridge, with the nine grooves. */
const FLAT = 46;
const deck = slope(RIDGE);
const shell = filleted(
  [
    [BACK, 36],
    [BACK, FLAT, 3],
    [-43.5, FLAT, 5],
    [RIDGE.z, RIDGE.y, 4],
    [FRONT, 26, 8],
    [FRONT, 16.4],
    [40, 35.6, 6],
  ],
  6,
);
const tray = filleted(
  [
    [BACK + 0.6, 35.2],
    [BACK + 3.6, 2, 3],
    [93, 2, 4],
    [106, 9, 4],
    [114.5, 9.6, 3],
    [FRONT - 0.8, 15.6],
    [40, 34.8, 6],
  ],
  4,
);
/** The dark line between the two, which follows them down to the nose. */
const seam: [number, number][] = [[BACK + 0.6, 35], [40, 34.6], [FRONT - 0.8, 15.4], [FRONT - 0.8, 16.5], [40, 35.7], [BACK + 0.6, 36.1]];

const LEFT = -178;
/** How far down the deck the first row of keys starts. */
const ROWS = 14;
const FUNCTIONS = 161.8;
const top = onFace("top", 0, deck);
const flat = onFace("top", FLAT);
const well = (x0: number, x1: number, from: number, to: number): Piece => top.mark("slot", (x0 + x1) / 2, ROWS + ((from + to) / 2) * PITCH - 0.6, x1 - x0, (to - from) * PITCH + 1, { r: 1 });
export const { right, stick } = rightSide(W / 2);
export const { back, din } = backSide(BACK + 0.6);

/** The colours of a machine made in this case. */
export interface WedgeColours {
  plastic: Material;
  shade: Material;
  keys: Material;
  functions: Material;
  plate: Material;
}

/** The case with its keys: the machine of 1986, and the one made again from its moulds. */
export const wedge = ({ plastic, shade, keys, functions, plate }: WedgeColours): Piece[] => [
  ...[-1, 1].flatMap((sx) => [-96, 84].map((z): Piece => ({ is: "turned", mat: "rubber", x: sx * 170, z, points: [[0, 0], [6, 0], [6, 2.4], [0, 2.4]], seg: 14, sides: 6, fine: true }))),
  { is: "side", mat: shade, points: seam, w: W - 1.6 },
  { is: "side", mat: plastic, points: shell, w: W, edge: 2.5, round: 3, smooth: true, sharp: 15 },
  { is: "side", mat: plastic, points: tray, w: W - 4, edge: 2, round: 2, smooth: true, tray: true },
  // the nine grooves right across the flat
  flat.mark("dark", 0, -68, W - 1, 3, { rows: 9, gapY: 3, mat: shade }),
  // the lamp behind the keys at the left, and its plain plate
  top.mark("slot", -174, 6, 7, 3.6, { mat: shade }),
  top.mark("light", -174, 6, 5, 2.4, { mat: "led-green", over: 2 }),
  // the two creases the keyboard stands between
  top.mark("dark", 0, ROWS - 1.4, W - 6, 0.7, { mat: shade }),
  top.mark("dark", 0, ROWS + 4 * PITCH + 0.6, W - 6, 0.5, { mat: shade }),
  well(LEFT - 1, LEFT + 16 * PITCH, 0, 2),
  well(LEFT - 1 - 0.25 * PITCH, LEFT + 15.75 * PITCH, 2, 4),
  well(LEFT + 2.5 * PITCH - 1, LEFT + 11.5 * PITCH, 3.9, 5),
  well(FUNCTIONS - 15.2, FUNCTIONS + 14.2, 0, 4),
  { is: "keys", layout: keyboard({ down: ROWS, left: LEFT, bar: 2.5, functions: FUNCTIONS }, functions), cap: cap(keys), frame: deck.clone().multiply(new THREE.Matrix4().makeTranslation(0, 0.3, 0)).multiply(new THREE.Matrix4().makeRotationX(-Math.PI / 2)) },
  // the plate at the front right, plain
  top.mark("shell", 138, 113, 77, 11.6, { r: 1.2, mat: plate }),
];

/** An opening in the back, from one height to another. */
export const opening = (x: number, w: number, y0: number, y1: number, open?: Mark["open"]): Piece => back.mark("slot", x, (y0 + y1) / 2, w, y1 - y0, { open });
/** An opening with the edge of the board in it, and the board's fingers. */
const edge = (x: number, w: number, fingers: number, pitch: number): Piece[] => [
  opening(x, w, 3.4, 17),
  back.mark("shell", x, 14.6, w - 10, 1.4, { mat: "pcb-green", over: 1 }),
  back.mark("metal", x, 12.6, pitch * 0.6, 3, { cols: fingers, gap: pitch * 0.4, mat: "plastic-beige", over: 2 }),
];
/** What the back keeps in both: the cartridge slot with the ribs on its floor, the channel switch and the aerial socket. */
export const BACK_LEFT: Piece[] = [
  opening(-125.5, 72.4, 6.4, 25.6, { deep: 10, pins: [22] }),
  back.mark("dark", -125.5, 9, 70, 5, { mat: "beige-shade", over: 1 }),
  back.mark("slot", -65.7, 18.6, 10, 7, { over: 1 }),
  back.mark("key", -63.4, 18.6, 4.6, 5, { mat: "plastic-char", over: 2 }),
  back.round("slot", -40.5, 21.5, 12, { over: 1 }),
  back.round("metal", -40.5, 21.5, 8.6, { over: 2 }),
  back.round("slot", -40.5, 21.5, 3.4, { over: 3, open: {} }),
];

export const COMMODORE_64C: DeskSpec = {
  pieces: [
    ...wedge({ plastic: "plastic-stone", shade: "stone-groove", keys: "key-stone", functions: "key-pebble", plate: "plate-stone" }),
    // the right side: a shallow panel with two joystick sockets, the power switch and the power socket in its black block
    right.mark("dark", 52.6, 18.1, 101, 18.6, { r: 1, line: 0.6, mat: "plate-stone" }),
    ...stick(17.7, 17.7, "plastic-char"),
    ...stick(49, 17.7, "plastic-char"),
    right.mark("slot", 71.3, 18.4, 12.6, 13),
    right.mark("dark", 71.3, 21.4, 11, 5.4, { mat: "plastic-char", over: 1 }),
    right.mark("shell", 89, 21.2, 17.6, 14, { mat: "plastic-char", over: 1 }),
    right.round("shell", 89, 21.4, 13.6, { mat: "plastic-grey", over: 2 }),
    right.round("slot", 89, 21.4, 11.6, { over: 3, open: { pins: [4, 3] } }),
    // the back, as seen from behind
    ...BACK_LEFT,
    ...din(-2.3, 19.8, "plastic-char", { w: 17, h: 17, r: 8.5 }),
    ...din(27.4, 19.8, "plastic-char", { w: 17, h: 17, r: 8.5 }),
    ...edge(72.6, 51, 6, 3.96),
    ...edge(146, 77, 12, 3.96),
  ],
};
