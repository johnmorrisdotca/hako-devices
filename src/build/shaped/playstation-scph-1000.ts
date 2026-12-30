// The first PlayStation (SCPH-1000, 1994): 270 by 188 by 60 mm (two pages give that size, see its note in data/wishlist.json). The places of the parts on its top were measured on a
// photograph from the front right (Wikimedia Commons, PlayStation-SCPH-1000-with-Controller, by Evan-Amos) against that size, and the back follows a photograph of three backs
// (PlayStation-Model-Backs, by the same author); the heights are judged by eye. The underside is plain.
import * as THREE from "three";
import { type DeviceState, openingsOf, openOf } from "../../moving.ts";
import type { DeskSpec, Piece } from "../desk.ts";
import { LIFT, onFace, onFront } from "../desk.ts";
import { filleted } from "../forms.ts";
import { signed } from "../gadgets/printed.ts";

const HALF = 135;
/** The side walls stand a little inside the full width: the ribs on them reach it. */
const WALL = 133.5;
const FRONT = 94;
const BACK = -94;
/** The upper case stands on a narrower foot, and its two side blocks rise over the middle part. */
const SEAM = 7;
const TOP = 58.5;
const MIDDLE = { half: 64, top: 54, front: 91, back: -87 };
/** The round lid, and the hollow the side blocks leave for it. */
const LID = { z: 4.5, r: 85, well: 88.5, top: 60 };

const reach = Math.acos(MIDDLE.half / LID.well);
/** A side block from above: a rectangle with the lid's hollow taken out of its inner side. */
const blockPlan = (side: number): [number, number][] => [
  ...filleted([[side * MIDDLE.half, BACK], [side * WALL, BACK, 5], [side * WALL, FRONT, 5], [side * MIDDLE.half, FRONT]], 3),
  ...Array.from({ length: 15 }, (_, k): [number, number] => {
    const a = reach - (2 * reach * k) / 14;
    return [side * LID.well * Math.cos(a), LID.z + LID.well * Math.sin(a)];
  }),
];

const top = onFace("top", TOP);
const front = onFace("front", MIDDLE.front);
const back = onFace("back", MIDDLE.back);
const blockBack = onFace("back", BACK);

/** A round key in its dish. */
const key = (x: number, z: number, r: number): Piece[] => [
  top.round("dark", x, z, 2 * r + 3, { mat: "rubber-grey" }),
  {
    is: "turned",
    mat: "stone-shade",
    x,
    z,
    points: [
      [0, TOP - 1],
      [r, TOP - 1],
      [r, TOP + 0.3],
      [r - 0.7, TOP + 0.9],
      [0, TOP + 0.9],
    ],
    seg: 32,
    sides: 24,
    fine: true,
    rims: [TOP + 0.9],
  },
];
/** The sockets of one player: the slot for a memory card behind its flap, and the socket for a controller in three parts. */
const player = (x: number): Piece[] => [
  signed("charcoal-shade", x < 0 ? "1" : "2", 5.4, onFront(x, 47, MIDDLE.front)),
  front.mark("panel", x, 27, 47, 29, { r: 2, mat: "grey-shade" }),
  front.mark("slot", x, 34.5, 41, 6.5),
  front.mark("key", x, 34.5, 39, 4.5, { mat: "plastic-stone-grey" }),
  signed("charcoal-shade", "MEMORY CARD", 2.1, onFront(x, 34.5, MIDDLE.front + LIFT.key), { wide: 25 }),
  front.mark("dark", x, 21.5, 40.5, 11.5, { r: 3, mat: "rubber-grey" }),
  front.mark("slot", x, 21.5, 11, 7, { cols: 3, gap: 1.6, over: 1, open: { pins: [3] } }),
];
/** A round socket for a cable: its coloured ring, the metal in it and the hole. */
const jack = (x: number, mat: "wire-red" | "plastic-white" | "usb-amber"): Piece[] => [
  back.round("dark", x, 21, 9.5, { mat, over: 1 }),
  back.round("metal", x, 21, 6.2, { over: 2 }),
  back.round("slot", x, 21, 2.6, { over: 3, open: {} }),
];

/** The foot and the two side blocks. */
const CASE: Piece[] = [
  { is: "block", mat: "plastic-stone-grey", x: 0, z: 0, w: 2 * WALL - 4, d: FRONT - BACK - 4, r: 4, y0: 0, y1: SEAM + 2, fine: true },
  { is: "plate", mat: "plastic-stone-grey", plan: blockPlan(-1), y0: SEAM, y1: TOP, edge: 3 },
  { is: "plate", mat: "plastic-stone-grey", plan: blockPlan(1), y0: SEAM, y1: TOP, edge: 3 },
];
/** The lid, as it lies shut. */
const LID_PIECE: Piece = {
  is: "turned",
  mat: "plastic-stone-grey",
  z: LID.z,
  points: [
    [0, MIDDLE.top],
    [LID.r, MIDDLE.top],
    [LID.r, LID.top - 1.8],
    [LID.r - 0.6, LID.top - 0.6],
    [LID.r - 1.8, LID.top],
    [0, LID.top],
  ],
  seg: 64,
  sides: 64,
  fine: true,
  rims: [LID.top],
};
const lidWords = (frame = new THREE.Matrix4()): Piece[] => [
  signed("charcoal-shade", "SONY", 5.8, frame.clone().multiply(new THREE.Matrix4().makeTranslation(0, LID.top, LID.z - 48)), { wide: 32, weight: 0.18 }),
  signed("charcoal-shade", "PlayStation", 3.7, frame.clone().multiply(new THREE.Matrix4().makeTranslation(0, LID.top, LID.z + 40)), { wide: 28 }),
];
/** The lip under the lid, which drops into the well. */
const LIP: Piece = { is: "turned", mat: "plastic-stone-grey", z: LID.z, points: [[77, MIDDLE.top - 1.6], [79.5, MIDDLE.top - 1.6], [79.5, MIDDLE.top], [77, MIDDLE.top]], seg: 64, sides: 40, fine: true };
/** Everything else on the case. */
const DETAILS: Piece[] = [
  // on the left block the small reset key and the power key with its lamp at the front edge, on the right block the key that opens the lid
  ...key(-109, 27, 8.5),
  ...key(-99.5, 67, 18),
  ...key(99.5, 67, 18),
  signed("charcoal-shade", "RESET", 1.9, new THREE.Matrix4().makeTranslation(-109, TOP + 0.9, 27), { wide: 10 }),
  signed("pad-mint", "POWER", 3.1, new THREE.Matrix4().makeTranslation(-99.5, TOP + 0.9, 67), { wide: 17 }),
  signed("shell-blue", "OPEN", 3.1, new THREE.Matrix4().makeTranslation(99.5, TOP + 0.9, 67), { wide: 14 }),
  top.mark("slot", -101, 88.6, 2.6, 4.4),
  top.mark("light", -101, 88.6, 1.6, 3.2, { mat: "led-power" }),
  // both sides: thirty upright ribs along the lower two thirds, standing out of a darker wall
  ...([-1, 1] as const).flatMap((side) => {
    const wall = onFace(side < 0 ? "left" : "right", side * WALL);
    return [wall.mark("dark", 0, 25.5, 164, 30, { mat: "rubber-grey" }), wall.mark("shell", 0, 25.5, 2.7, 30, { cols: 30, gap: 2.8, mat: "plastic-stone-grey", deep: HALF - WALL })];
  }),
  // the front: the sockets of the two players
  ...player(-33),
  ...player(33),
  // the back, as seen from behind: the wide socket in the left block, the row of sockets under the band, and the mains socket in the right block
  blockBack.mark("dark", -99.5, 21, 62, 29, { r: 2, mat: "rubber-grey" }),
  blockBack.mark("metal", -99.5, 17.5, 56, 14, { over: 1 }),
  blockBack.mark("slot", -99.5, 17.5, 50, 6, { over: 2, open: { tongue: [44, 2, 0, 20] } }),
  back.mark("panel", 0, 24.5, 120, 27, { r: 1.5, mat: "grey-shade" }),
  back.mark("metal", -46.5, 21.5, 17, 9),
  back.mark("slot", -46.5, 21.5, 13, 5, { over: 1, open: { pins: [4] } }),
  ...jack(-29, "wire-red"),
  ...jack(-14.5, "plastic-white"),
  back.mark("dark", -3, 21, 5, 5, { mat: "matt-black" }),
  ...jack(8, "usb-amber"),
  back.mark("metal", 44, 20.5, 21, 10),
  back.mark("slot", 44, 20.5, 17, 6, { over: 1, open: { pins: [8] } }),
  blockBack.mark("dark", 97, 18.5, 27, 15, { r: 2, mat: "rubber-grey" }),
  blockBack.mark("slot", 97, 18.5, 20, 9, { r: 4.4, over: 1, open: { pins: [2] } }),
  blockBack.round("metal", 92, 18.5, 2.6, { over: 2 }),
  blockBack.round("metal", 102, 18.5, 2.6, { over: 2 }),
];

export const PLAYSTATION_SCPH_1000: DeskSpec = {
  pieces: [
    // the foot, the two side blocks, and the middle part: its body, and the band that hangs over the sockets at the back
    ...CASE,
    { is: "block", mat: "plastic-stone-grey", x: 0, z: (MIDDLE.front + MIDDLE.back) / 2, w: 2 * MIDDLE.half + 2, d: MIDDLE.front - MIDDLE.back, y0: SEAM, y1: MIDDLE.top - 7, fine: true },
    { is: "block", mat: "plastic-stone-grey", x: 0, z: (MIDDLE.front + BACK + 1) / 2, w: 2 * MIDDLE.half + 2, d: MIDDLE.front - BACK - 1, y0: MIDDLE.top - 8, y1: MIDDLE.top, fine: true },
    LID_PIECE,
    ...lidWords(),
    ...DETAILS,
  ],
};

/** Under the lid: a round well 8 mm deep, the black plate of the drive lying in it towards the back left, the hub a disc sits on in the middle, and the lens on the plate. Their places are judged from one photograph of an open
 * machine that was only looked at; nothing in the well is measured. */
const WELL = { r: 83, floor: MIDDLE.top - 8, rim: 86 };
const floor = onFace("top", WELL.floor);
/** The same floor turned 45 degrees about the hub, so that what runs back in it runs to the back left. */
const rail = onFace("top", WELL.floor, new THREE.Matrix4().makeTranslation(0, 0, LID.z).multiply(new THREE.Matrix4().makeRotationY(Math.PI / 4)).multiply(new THREE.Matrix4().makeTranslation(0, 0, -LID.z)));
/** The height of the hub's platter, which the underside of a disc lies on (the place `disc` in src/moving.ts). */
const HUB = WELL.floor + 4.6;
const round = (r: number, from: number, to: number, steps: number): [number, number][] => Array.from({ length: steps + 1 }, (_, k) => [r * Math.cos(from + ((to - from) * k) / steps), LID.z + r * Math.sin(from + ((to - from) * k) / steps)]);
/** The deck the lid lies on: the middle part's top and what joins it to the side blocks, with the well cut through it. */
const side = Math.acos((MIDDLE.half + 1) / WELL.rim);
const deck: [number, number][] = [[-MIDDLE.half - 1, BACK + 1], [MIDDLE.half + 1, BACK + 1], ...round(WELL.rim, -side, side, 12), [MIDDLE.half + 1, MIDDLE.front], [-MIDDLE.half - 1, MIDDLE.front], ...round(WELL.rim, Math.PI - side, Math.PI + side, 12)];

/** The machine doing something: its lid as a part of its own, turned up about its back edge by as much as it is open, and the well under it. */
export function playstationLive(state: DeviceState): DeskSpec {
  const { hinge, angle, sound } = openingsOf("playstation-scph-1000").lid;
  const open = openOf(state, "lid");
  const about = new THREE.Matrix4().makeTranslation(...hinge.at).multiply(new THREE.Matrix4().makeRotationAxis(new THREE.Vector3(...hinge.axis), (open * angle * Math.PI) / 180)).multiply(new THREE.Matrix4().makeTranslation(-hinge.at[0], -hinge.at[1], -hinge.at[2]));
  return {
    pieces: [
      ...CASE,
      { is: "block", mat: "plastic-stone-grey", x: 0, z: (MIDDLE.front + MIDDLE.back) / 2, w: 2 * MIDDLE.half + 2, d: MIDDLE.front - MIDDLE.back, y0: SEAM, y1: WELL.floor - 0.1, fine: true },
      { is: "plate", mat: "plastic-stone-grey", plan: deck, hole: round(WELL.r, 0, 2 * Math.PI, 48).slice(1), y0: WELL.floor, y1: MIDDLE.top, fine: true },
      { is: "turned", mat: "plastic-stone-grey", z: LID.z, points: [[WELL.r, MIDDLE.top], [WELL.r, WELL.floor], [0, WELL.floor]], seg: 64, sides: 40, hollow: true },
      // the black plate of the drive, the slot the lens runs in from the hub out to the back left, the lens in its bright housing, and the hub: a platter the disc lies on and a nose that goes through its hole
      floor.mark("dark", -17, LID.z - 15, 74, 66, { r: 10, mat: "matt-black" }),
      rail.mark("slot", 0, LID.z - 38, 17, 40, { r: 3, over: 1 }),
      rail.mark("metal", 0, LID.z - 37, 13, 11, { r: 1.5, over: 2 }),
      rail.round("slot", 0, LID.z - 37, 5.4, { over: 3 }),
      { is: "turned", mat: "rubber-grey", z: LID.z, points: [[0, WELL.floor], [16, WELL.floor], [16, HUB - 0.8], [15, HUB], [7.3, HUB], [7.3, HUB + 2.6], [6.4, HUB + 3.2], [0, HUB + 3.2]], seg: 32, sides: 24, fine: true, rims: [HUB, HUB + 3.2] },
      onFace("top", HUB + 3.2).round("metal", 0, LID.z, 8.4),
      ...DETAILS,
    ],
    parts: [{ node: "open-lid", at: [...hinge.at], extras: { open: { name: "lid", axis: hinge.axis, angle, at: open, sound: sound ?? null } }, pieces: [{ ...LID_PIECE, frame: about }, { ...LIP, frame: about }, ...lidWords(about)], swing: { axis: [...hinge.axis], shut: (-open * angle * Math.PI) / 180, open: ((1 - open) * angle * Math.PI) / 180 } }],
  };
}
