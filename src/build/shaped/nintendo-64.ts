// The Nintendo 64 of 1996: 260 by 190 by 73 mm (Wikipedia, "Nintendo 64"). Its outline from above, the heights of its deck and the places of its parts were read off public-domain photographs
// (Wikimedia Commons, Nintendo-64-Console-FL, -FR, -BL and -BR, by Evan-Amos) against that size: there is no straight view from above or from the side, so nothing is traced.
import * as THREE from "three";
import { type DeskSpec, LIFT, onFace, onFront, type Piece } from "../desk.ts";
import { filleted } from "../forms.ts";
import { signed } from "../gadgets/printed.ts";
import { type Height, onRelief } from "../shell.ts";

const BACK = -95;
const HALF = 130;
/** Where the glossy tray meets the matte shell. */
const SEAM = 14;
/** A front foot from above: a round end at each front corner. */
const FOOT = { x: 97, z: 62, r: 33 };
/** Where the foot's round end meets the front edge, which comes forward from there to the middle. */
const JOIN = 66;
const WAVE = 3.25;
const joinZ = FOOT.z + Math.sqrt(FOOT.r ** 2 - (FOOT.x - JOIN) ** 2);
const frontZ = (x: number) => joinZ + WAVE * (1 + Math.cos((Math.PI * x) / JOIN));

/** The outline from above: the back with its two round corners, the left side, the left foot, the front's wave, the right foot, and the right side. */
const plan: [number, number][] = [
  ...filleted([[HALF, 30], [HALF, BACK, 30], [-HALF, BACK, 30], [-HALF, 30]], 6).slice(1, -1),
  ...Array.from({ length: 13 }, (_, k): [number, number] => {
    const a = (k * 160 * Math.PI) / (12 * 180);
    return [-FOOT.x - FOOT.r * Math.cos(a), FOOT.z + FOOT.r * Math.sin(a)];
  }),
  ...Array.from({ length: 13 }, (_, k): [number, number] => [-JOIN + ((k + 1) * 2 * JOIN) / 14, frontZ(-JOIN + ((k + 1) * 2 * JOIN) / 14)]),
  ...Array.from({ length: 13 }, (_, k): [number, number] => {
    const a = ((12 - k) * 160 * Math.PI) / (12 * 180);
    return [FOOT.x + FOOT.r * Math.cos(a), FOOT.z + FOOT.r * Math.sin(a)];
  }),
];

const clamp = (t: number) => Math.max(0, Math.min(1, t));
const smooth = (t: number) => clamp(t) ** 2 * (3 - 2 * clamp(t));
/** The slope of the grille: a flat ramp from the deck up to the flat middle, which starts 4 mm in front of the centre line. */
const TOP = 72.4;
const RAMP = { z: 4, rise: 2 / 3 };
/** How much of the flat middle a place has: all of it in a band 156 mm wide behind the grille and 184 at the back, none beyond its soft edges or at the back wall. */
const middle = (x: number, z: number) => smooth((78 + 14 * clamp((30 - z) / 125) - Math.abs(x)) / 14) * smooth((z - BACK + 4) / 34);
/** The deck, one surface: low at the sides and over the feet, higher down the middle and towards the back, rolling off to the back wall, with the flat middle and its ramp rising out of it. */
const deck: Height = (x, z) => {
  const low = 34 + 12 * (1 - Math.abs(x / HALF) ** 3) + 14 * smooth((85 - z) / 110) - 10 * clamp((-70 - z) / 25) ** 2;
  return low + Math.max(0, TOP - Math.max(0, z - RAMP.z) * RAMP.rise - low) * middle(x, z);
};

const grilleFrame = new THREE.Matrix4().makeTranslation(0, TOP, RAMP.z).multiply(new THREE.Matrix4().makeRotationX(Math.atan(RAMP.rise)));
/** One short slot of the half-round grille, `turn` degrees round from straight down the slope. */
const vent = (turn: number): Piece => onFace("top", 0.3, grilleFrame.clone().multiply(new THREE.Matrix4().makeRotationY((turn * Math.PI) / 180))).mark("slot", 0, 22, 2.6, 11);

const crown = onFace("top", TOP);
const back = onFace("back", BACK);
const right = onFace("right", HALF);
const left = onFace("left", -HALF);
/** The front wall at `x`, turned to face the way the wave faces there. */
const front = (x: number) =>
  onFace("front", 0, new THREE.Matrix4().makeTranslation(x, 0, frontZ(x)).multiply(new THREE.Matrix4().makeRotationY(Math.atan(((WAVE * Math.PI) / JOIN) * Math.sin((Math.PI * x) / JOIN)))));

/** A socket for a controller: a pale ring, the dark mouth sunk in it, flat above and round below, and its row of pins. */
/** A controller socket's mouth: flat above, round below. */
const MOUTH: [number, number][] = [[-7.5, 5.2], [-7.5, -0.4], [-6.1, -3.8], [-2.7, -5.2], [2.7, -5.2], [6.1, -3.8], [7.5, -0.4], [7.5, 5.2]];
const socket = (x: number): Piece[] => [
  front(x).mark("shell", 0, 26, 22, 21, { r: 10.2, mat: "plastic-light-grey" }),
  front(x).mark("slot", 0, 26.2, 15, 10.4, { r: 4.8, over: 1, open: { outline: MOUTH, pins: [3] } }),
  front(x).mark("slot", 0, 29.2, 15, 4.4, { over: 1 }),
  front(x).mark("metal", 0, 27, 6.4, 1.1, { mat: "alu-dark", over: 2 }),
];
/** An upright pill in its shallow dish, lying on the deck. */
const pill = (x: number, z: number, w: number, d: number, ridge: boolean): Piece[] => {
  const frame = onRelief(deck, x, z);
  return [
    onFace("top", 0, frame).mark("dark", 0, 0, w + 9, d + 9, { r: w / 2 + 4.4, mat: "charcoal-shade" }),
    { is: "block", mat: "plastic-charcoal", w, d, r: w / 2 - 0.2, y0: 0, y1: 2.6, fine: true, frame },
    ...(ridge ? [{ is: "block", mat: "plastic-charcoal", w: w - 3, d: 3, y0: 2.4, y1: 4.2, fine: true, frame } as Piece] : []),
  ];
};
const door = onFace("top", 0, onRelief(deck, 0, 60));

export const NINTENDO_64: DeskSpec = {
  pieces: [
    // the glossy tray, then the matte shell with its two feet, its deck and the flat middle
    { is: "relief", mat: "plastic-black", plan: plan.map(([x, z]) => [x * 0.985, z * 0.985 - 0.4]), top: () => SEAM + 0.4, y0: 0, round: 2, rings: 1 },
    { is: "relief", mat: "plastic-charcoal", plan, top: deck, y0: SEAM, round: 8, rings: 18 },
    // the half-round grille in front of the slot, and the slot with its pale flap
    ...[-78, -65, -52, -39, -26, -13, 0, 13, 26, 39, 52, 65, 78].map(vent),
    crown.mark("slot", 0, -24, 124, 19, { r: 3 }),
    crown.mark("shell", 0, -23.4, 117, 13, { r: 1, mat: "plastic-light-grey", over: 6 }),
    signed("grey-shade", "Nintendo", 3.8, new THREE.Matrix4().makeTranslation(0, TOP, -56), { wide: 31 }),
    // the deck: the power switch with its ridge, the door over the memory slot with its catch, and the reset key
    ...pill(-84, 40, 13, 25, true),
    door.mark("dark", 0, 0, 74, 34, { r: 9, line: 0.6, mat: "charcoal-shade" }),
    door.mark("slot", 0, -13.4, 13, 4.4, { r: 1.2, over: 1 }),
    ...pill(84, 44, 15, 25, false),
    // the front: four sockets either side of the dark window, and the lamp under it
    front(0).mark("panel", 0, 27, 29, 19, { r: 5, mat: "plastic-gloss" }),
    signed("console-white", "NINTENDO^64", 2.9, onFront(0, 32.8, frontZ(0) + LIFT.panel), { wide: 22, weight: 0.16 }),
    front(0).mark("light", 0, 15.6, 2, 2, { mat: "led-red" }),
    ...[-51, -27.5, 27.5, 51].flatMap(socket),
    // the sides, low down: nine slots each
    right.mark("slot", 30, 24, 2.4, 15, { cols: 9, gap: 3.4 }),
    left.mark("slot", -30, 24, 2.4, 15, { cols: 9, gap: 3.4 }),
    // the back, as seen from behind: the wide open bay at the right, with the two sockets in it
    back.mark("slot", 28, 25.5, 132, 21, { r: 2.5 }),
    back.mark("shell", -8, 25, 30, 11, { r: 2, mat: "plastic-char", over: 1 }),
    back.mark("shell", 66, 25, 38, 13, { r: 2, mat: "plastic-char", over: 1 }),
    { ...back.mark("slot", -8, 25, 26, 8, { r: 1.5, over: 4, open: { tongue: [22, 2, 0, 12] } }), only: "mesh" },
    { ...back.mark("slot", 66, 25, 34, 10, { r: 1.5, over: 4, open: { pins: [3, 3] } }), only: "mesh" },
  ],
};
