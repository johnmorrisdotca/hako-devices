// The Mega Drive of 1988, sold in North America as the Genesis (model 1): 280 by 212 by 70 mm (Sega, sega.jp/history/hard/megadrive). The places of the parts on its top were measured on
// photographs from straight above (Wikimedia Commons, Mega Drive (04) and (6), by Sintegrity) and from the front left (Sega-Genesis-Mod1-Bare, by Evan-Amos) against that size; the heights
// are judged by eye. No photograph of the back or the left side was found, so they are plain. The words on its top are printed in our own plain letters.
import { signed } from "../gadgets/printed.ts";
import * as THREE from "three";
import { type DeskSpec, onFace, type Piece } from "../desk.ts";
import { filleted } from "../forms.ts";
import type { Material } from "../kit.ts";

const HALF = 140;
const FRONT = 106;
const BACK = -106;
/** Where the tray meets the case, the low front of the top, and the high part behind it. */
const SEAM = 20;
const LOW = 47;
const HIGH = 54;
/** The right side leans in: from the wall at 27 mm up to the top, 15 mm further in. */
const LEAN = { x: 125, rise: 1.8 };
const leanAt = (y: number) => LEAN.x + (HIGH - y) / LEAN.rise;
/** The round lid a cartridge stands in: its raised rim and the low dome inside, and the round step in front of it. */
const RING = { x: 26, z: -7, r: 86, inner: 74, top: 64, step: 92 };
/** The high part ends where the hollow for the switches begins. */
const WALL = 43;

/** An outline across the width becomes a slab through the depth, centred on `z`. */
const through = (z: number) => new THREE.Matrix4().makeTranslation(0, 0, z).multiply(new THREE.Matrix4().makeRotationY(Math.PI / 2));
const low = filleted([[-HALF, SEAM], [-HALF, LOW, 5], [leanAt(LOW), LOW], [HALF, 27], [HALF, SEAM]], 4);
const high = filleted([[-HALF, LOW - 1], [-HALF, HIGH, 5], [LEAN.x, HIGH], [leanAt(LOW - 1), LOW - 1]], 4);

const dome = (r: number) => 67 - 4.4 * (r / RING.inner) ** 2;
/** A frame lying on the dome: at `z` in front of its middle, leaning `tilt` degrees down towards the front, or `roll` degrees down towards the right. */
const onDome = (z: number, y: number, tilt: number, roll = 0) =>
  onFace("top", 0, new THREE.Matrix4().makeTranslation(RING.x, y, RING.z + z).multiply(new THREE.Matrix4().makeRotationX((tilt * Math.PI) / 180)).multiply(new THREE.Matrix4().makeRotationZ((-roll * Math.PI) / 180)));
/** A word on the dome, `z` in front of its middle, following its curve. */
const onLid = (word: string, high: number, z: number, wide: number, fine = false) =>
  signed("plastic-white", word, high, new THREE.Matrix4().makeTranslation(RING.x, 0, RING.z + z), { wide, weight: 0.2, fine, on: (x, v) => dome(Math.hypot(x, v + z)) + 0.2 });
const rim = [[0, HIGH], [RING.r, HIGH], [RING.r, RING.top - 1.5], [RING.r - 1.5, RING.top], [RING.inner + 2, RING.top], [RING.inner + 0.6, RING.top - 1.6], [RING.inner - 0.5, dome(RING.inner)]] as const;
const inside = [52, 35, 18, 0].map((r) => [r, dome(r)] as const);
const lid = (mat: Material, points: readonly (readonly [number, number])[]): Piece => ({ is: "turned", mat, x: RING.x, z: RING.z, points, seg: 64, sides: 64, fine: true, rims: [dome(RING.inner)] });
const panel = onDome(14, dome(14) + 0.15, 3.7);
/** The rim's flat top, turned `degrees` round from the front. */
const onRim = (degrees: number) => onFace("top", 0, new THREE.Matrix4().makeTranslation(RING.x, RING.top, RING.z).multiply(new THREE.Matrix4().makeRotationY((degrees * Math.PI) / 180)));
const hollow = onFace("top", LOW);
const front = onFace("front", FRONT);
const trayFront = onFace("front", FRONT - 3);

/** A slide switch: its dark track, and the knob in it. */
const slide = (x: number, z: number, w: number, d: number, knob: readonly [number, number, number, number]): Piece[] => [
  hollow.mark("slot", x, z, w, d, { r: 1, over: 1 }),
  { is: "block", mat: "matt-black", x: knob[0], z: knob[1], w: knob[2], d: knob[3], y0: LOW, y1: LOW + 5.5, fine: true },
];
/** A socket for a controller: a black hole, wider above than below, in its rim. */
const socket = (x: number): Piece[] => [
  trayFront.mark("metal", x, 13, 19.4, 5.8, { r: 1.5, mat: "alu-dark" }),
  trayFront.mark("metal", x, 8.8, 16.2, 5.6, { r: 1.5, mat: "alu-dark" }),
  trayFront.mark("slot", x, 13, 17.4, 4.4, { r: 1, over: 1 }),
  trayFront.mark("slot", x, 9.2, 14.2, 4.4, { r: 1, over: 1 }),
];

export const MEGA_DRIVE_MODEL_1: DeskSpec = {
  pieces: [
    // the tray, the case over it, the round step, the high part behind it, and the rim left of the hollow
    { is: "block", mat: "matt-black", x: 0, z: 0, w: 2 * HALF - 6, d: FRONT - BACK - 6, r: 6, y0: 0, y1: SEAM + 0.5, fine: true },
    { is: "side", mat: "matt-black", points: low, w: FRONT - BACK, edge: 5, sharp: SEAM + 1, round: 3, smooth: true, frame: through(0) },
    {
      is: "turned",
      mat: "matt-black",
      x: RING.x,
      z: RING.z,
      points: [
        [0, LOW - 1],
        [RING.step, LOW - 1],
        [RING.step, HIGH - 1.5],
        [RING.step - 1.5, HIGH + 0.05],
        [0, HIGH + 0.05],
      ],
      seg: 64,
      sides: 64,
      fine: true,
    },
    { is: "side", mat: "matt-black", points: high, w: WALL - BACK, edge: 5, ends: [1.5, 5], round: 3, smooth: true, fine: true, frame: through((WALL + BACK) / 2) },
    { is: "block", mat: "matt-black", x: -HALF + 7, z: (WALL + FRONT) / 2 - 3, w: 14, d: FRONT - WALL, y0: LOW - 1, y1: HIGH, fine: true },
    // the lid: its glossy rim, and the low dome inside it, matt in the model: a glossy one takes the light all over and reads as grey
    { ...lid("plastic-gloss", [...rim, ...inside]), only: "drawing" },
    { ...lid("plastic-black", rim), only: "mesh" },
    { ...lid("console-coal", [rim[rim.length - 1], ...inside]), only: "mesh" },
    // on the dome: the matt trough across its back half, in four flat lengths that follow the curve, each with the black slot and the edge of the flap; in front, the outline of the square panel
    ...[1, -1].flatMap((side) => [
      onDome(-30, 66.48, 0, side * 1.39).mark("dark", side * 15, 0, 30, 15, { mat: "matt-black" }),
      onDome(-30, 67.92, 0, side * 4.14).mark("dark", side * 45, 0, 30, 15, { mat: "matt-black" }),
      onDome(-30, 66.48, 0, side * 1.39).mark("slot", side * 15, -3, 30, 6),
      onDome(-30, 67.92, 0, side * 4.14).mark("slot", side * 44, -3, 28, 6),
      onDome(-30, 66.48, 0, side * 1.39).mark("dark", side * 15, 5.4, 30, 0.9, { mat: "grey-shade", over: 2 }),
      onDome(-30, 67.92, 0, side * 4.14).mark("dark", side * 43, 5.4, 26, 0.9, { mat: "grey-shade", over: 2 }),
    ]),
    panel.mark("dark", 0, 26, 62, 52, { r: 3, line: 0.7, mat: "rubber-grey" }),
    // on the rim at the front: the red band, and its lamp
    ...[-15.4, 0, 15.4].map((degrees) => onRim(degrees).mark("panel", 0, 80.3, 22, 8.2, { mat: "console-ruby" })),
    onRim(0).mark("light", 0, 80.3, 2.4, 2.4, { mat: "led-red" }),
    onLid("SEGA", 7, -20, 32, true),
    onLid("GENESIS", 15, -5, 98),
    onLid("16-BIT", 9, 25, 44),
    signed("plastic-white", "RESET", 3, new THREE.Matrix4().makeTranslation(-74, LOW, 101.5)),
    signed("plastic-white", "VOLUME", 3, new THREE.Matrix4().makeTranslation(-108, LOW, 101.5)),
    // the vent at the back left: ribs across, front to back
    onFace("top", HIGH).mark("louvre", -116.5, -39, 33, 122, { slats: 18 }),
    // the hollow at the front left, darker than the case: the volume slide, the power switch with its red line, and the pale reset key
    hollow.mark("panel", -90, 73, 72, 56, { r: 2, mat: "charcoal-shade" }),
    ...slide(-108, 74, 11, 46, [-108, 66, 13, 16]),
    ...slide(-76, 59, 26, 11, [-73, 59, 11, 10]),
    onFace("top", LOW + 5.5).mark("panel", -73, 59, 1.4, 8, { mat: "band-red" }),
    { is: "block", mat: "plastic-light-grey", x: -74, z: 92, w: 22, d: 10, y0: LOW, y1: LOW + 1.6, fine: true },
    // the front: the headphone socket at the left, and the two sockets for the controllers in the tray
    front.round("metal", -97, 26, 5),
    front.jack(-97, 26, 3.6, "phones"),
    ...socket(40.5),
    ...socket(74.5),
  ],
};
