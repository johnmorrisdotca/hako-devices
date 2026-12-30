// The Nintendo 64's controller (NUS-005, 1996): 160 mm across, 152.6 mm from the cord to the tip of the middle grip and 66.7 mm tall lying on a desk (dimensions.com, Nintendo 64 Controller).
// Its outline and the places of its keys were traced on a photograph from straight above (Wikimedia Commons, Nintendo-64-Controller-Gray-Flat, by Evan-Amos), in that photograph's pixels;
// the underside follows a photograph of the back (N64-Controller-Gray-Back, by the same author), and the heights are judged by eye.
import * as THREE from "three";
import { WIRES } from "../../moving.ts";
import { arrowLines, buttonTop, directionPad, roundButton, thumbStick, wordLines } from "../controls.ts";
import type { DeskPress } from "../desk-press.ts";
import { type DeskSpec, onFace, type Piece, type Sign } from "../desk.ts";
import { signed } from "../gadgets/printed.ts";
import type { Lay } from "../placing.ts";
import { type Inside, reach, swell } from "../shell.ts";
import { wireToPlug } from "../wire.ts";

/** The photograph: its pixels to a millimetre, and the pixel that is the middle of the controller. */
const PX = 11.68;
const mm = ([px, py]: readonly [number, number]): [number, number] => [(px - 960) / PX, (py - 979.5) / PX];
/** The right half of the outline, from the middle of the back edge round the right grip and down the middle grip to its tip. */
const HALF: readonly (readonly [number, number])[] = [
  [960, 79], [1100, 90], [1200, 109], [1270, 130], [1310, 148], [1325, 201], [1340, 216], [1392, 222], [1503, 242], [1599, 264], [1681, 301], [1703, 322],
  [1747, 372], [1792, 431], [1821, 505], [1836, 601], [1838, 700], [1852, 800], [1867, 900], [1878, 1000], [1878, 1100], [1872, 1200], [1859, 1300], [1826, 1400],
  [1795, 1450], [1750, 1478], [1700, 1482], [1655, 1462], [1625, 1425], [1611, 1400], [1585, 1300], [1563, 1200], [1541, 1100], [1515, 1010], [1495, 985], [1463, 975],
  [1400, 976], [1330, 985], [1280, 1000], [1248, 1025], [1230, 1070], [1218, 1130], [1200, 1200], [1189, 1300], [1170, 1400], [1152, 1500], [1130, 1600], [1100, 1700],
  [1056, 1800], [1015, 1855], [960, 1880],
];
const right = HALF.map(mm);
const plan: [number, number][] = [...right, ...right.slice(1, -1).reverse().map(([x, z]): [number, number] => [-x, z])];

/** The seam between the two shells, the flat face over it, and how the three grips fall away towards their tips. */
const SEAM = 40;
const FACE = SEAM + 13;
const droop = (x: number, z: number): number => {
  const side = Math.min(1, Math.max(0, (Math.abs(x) - 22) / 14));
  const middle = 32 * Math.max(0, (z - 20) / 57) ** 2;
  return middle + (20 * Math.max(0, (z + 2) / 45) ** 2 - middle) * side;
};
/** The grips grow slimmer as they fall. */
const slim = (x: number, z: number): number => 1 - 0.3 * Math.min(1, droop(x, z) / 20);
/** The middle block rises in a step at its two sides between the shoulder keys, and fades out towards the start key. */
const STEP = 3;
const block = (z: number): number => 30 - 0.07 * (z + 71);
const step = (x: number, z: number): number => STEP * Math.min(1, Math.max(0, (block(z) - Math.abs(x)) / 1.5)) * Math.min(1, Math.max(0, (-36 - z) / 26));
const over: Inside = (x, z, d) => SEAM - droop(x, z) + (13 * slim(x, z) + step(x, z)) * swell(d, 14);
const under: Inside = (x, z, d) => SEAM - droop(x, z) - 14 * slim(x, z) * swell(d, 14);

const face = onFace("top", FACE);
const flip = new THREE.Matrix4().makeRotationZ(Math.PI);
/** A mark on the underside at (x, z), which is curved: it lies at the height the body has there. */
const beneath = (x: number, z: number) => onFace("top", -under(x, z, reach(plan, x, z)), flip);
/** A shoulder key: a dark bar along the back edge of a wing. */
const shoulder = (side: number): [number, number][] =>
  ([[1340, 198], [1392, 204], [1503, 224], [1599, 246], [1681, 283], [1710, 310], [1710, 350], [1660, 330], [1560, 292], [1450, 268], [1340, 256]] as const).map(mm).map(([x, z]) => [side * x, z]);

/** The four yellow keys, each with the way its arrow points, and the four arms of the direction pad. */
const YELLOW = [[53.3, -45.2, 0, -1], [44.2, -36.3, -1, 0], [62.8, -35.8, 1, 0], [53.6, -27.3, 0, 1]] as const;
const ARMS = [[0, -1], [-1, 0], [1, 0], [0, 1]] as const;
const YELLOW_NAMES = ["c-up", "c-left", "c-right", "c-down"] as const;
/** What goes down: a round key, the direction pad and the stick, which lean. */
const keyOf = (name: string): DeskPress => ({ names: [name], travel: 1.4 });
const CROSS: DeskPress = { names: ["up", "down", "left", "right"], travel: 1.6, lean: { at: [-48.4, FACE, -31], reach: 13 } };
const STICK: DeskPress = { names: ["stick-up", "stick-down", "stick-left", "stick-right"], travel: 1.8, lean: { at: [0, FACE, 4], reach: 8 } };
const SAYS: readonly (Sign & { press: DeskPress })[] = [
  { mat: "band-red", lines: wordLines("START", 0, -26, 3.7, { step: 1.85, wide: 0.55 }), y: buttonTop(0, -26, FACE, 6), press: keyOf("start") },
  { mat: "button-green-shade", lines: wordLines("B", 30.6, -27, 5, { wide: 0.8 }), y: buttonTop(30.6, -27, FACE, 6), press: keyOf("b") },
  { mat: "button-blue-shade", lines: wordLines("A", 41.7, -15.9, 5, { wide: 0.8 }), y: buttonTop(41.7, -15.9, FACE, 6), press: keyOf("a") },
  ...YELLOW.map(([x, z, dx, dz], i) => ({ mat: "button-yellow-shade" as const, lines: arrowLines(x, z, dx, dz, 3.6, 4.2), y: buttonTop(x, z, FACE, 4.6), press: keyOf(YELLOW_NAMES[i]) })),
  { mat: "plastic-mid-grey", lines: ARMS.flatMap(([dx, dz]) => arrowLines(-48.4 + dx * 8.9, -31 + dz * 8.9, dx, dz, 3.4, 4)), y: FACE + 4, press: CROSS },
];

/** The cord, 1880 mm of it as an owner measured it (its thickness is judged from the photographs): out of the sleeve, down to the table, round a loose coil behind the left grip and into the plug, which lies behind the right one. */
const CORD = WIRES["nintendo-64-controller"];
/** Where the back of the plug lies, and the way its nose points. */
const PLUG = { x: 152, z: -34, turn: (24 * Math.PI) / 180 };
/** The plug (Wikimedia Commons, Nintendo-64-Controller-Plug, by Evan-Amos): a grey shell, flat underneath and round on top, and a black nose with three round sockets. Nobody states its size: it is judged by eye against the cord. */
function controllerTrail(lay?: Lay): Piece[] {
  // The socket meets the shoulder, 32 mm forward of the back and halfway up the grip.
  const plugFrame = lay?.plug
    ? lay.plug.clone().multiply(new THREE.Matrix4().makeTranslation(0, -7.5, -32))
    : new THREE.Matrix4().makeTranslation(PLUG.x, 0, PLUG.z).multiply(new THREE.Matrix4().makeRotationY(PLUG.turn));
  const wire = wireToPlug(CORD, [0, 34, -83], plugFrame, [0, 6, 0], lay?.coil ?? [118, -118]);
  const nose = { w: 15, h: 10.4, y: 7.5, r: 0.1, rb: 4.8 };
  return [
    { is: "wire", mat: "wire-black", r: CORD.thick / 2, ...wire },
    { is: "loft", mat: "plastic-dove-grey", rings: [{ z: 0, w: 12, h: 10, y: 6, r: 5, rb: 2 }, { z: 5, w: 21, h: 15, y: 7.5, r: 7, rb: 2 }, { z: 32, w: 21, h: 15, y: 7.5, r: 7, rb: 2 }], plain: true, frame: plugFrame },
    { is: "loft", mat: "matt-black", rings: [{ z: 32, ...nose }, { z: 44, ...nose }], plain: true, frame: plugFrame },
    ...[-4.6, 0, 4.6].map((x): Piece => ({ ...onFace("front", 44, plugFrame).round("slot", x, 6.6, 3.2), only: "mesh" })),
  ];
}

export const NINTENDO_64_CONTROLLER: DeskSpec = {
  // its keys are on its top, and its grips make it tall: looked at from above, as a flat controller is
  seen: "above",
  pieces: [
    // under the body: the open bay for a memory pack, its back wall cut away, the trigger behind the middle grip, and the two shoulder keys
    { is: "plate", mat: "plastic-dove-grey", plan: [[-25, -71], [-8, -71], [-8, -68], [-22, -68], [-22, -26], [22, -26], [22, -68], [8, -68], [8, -71], [25, -71], [25, -23], [-25, -23]], y0: 0.3, y1: SEAM - 10, edge: 1, fine: true },
    { is: "block", mat: "rubber-grey", x: 0, z: 14, w: 15, d: 20, r: 2, edge: 1.5, y0: 19, y1: 30, fine: true },
    { is: "plate", mat: "rubber-grey", plan: shoulder(1), y0: SEAM - 7, y1: SEAM + 5, edge: 2.5, fine: true },
    { is: "plate", mat: "rubber-grey", plan: shoulder(-1), y0: SEAM - 7, y1: SEAM + 5, edge: 2.5, fine: true },
    // the body
    { is: "pad", mat: "plastic-dove-grey", plan, top: over, bottom: under, inset: 9, cell: 3, seam: "grey-shade" },
    // underneath: the floor of the bay with its row of contacts, and the six wells for the screws
    beneath(0, -47).mark("dark", 0, -47, 44, 42, { mat: "grey-shade" }),
    beneath(0, -47).mark("metal", 0, -30, 26, 3, { over: 1 }),
    ...([[62, 30], [-62, 30], [57, 4], [-57, 4], [0, 62], [0, 34]] as const).map(([x, z]) => beneath(x, z).round("slot", -x, z, 4.6)),
    signed("plug-grey", "Nintendo", 3.6, new THREE.Matrix4().makeTranslation(0, FACE, -59.5), { wide: 28, weight: 0.16, on: (x, z) => step(x, z - 59.5) }),
    // the edges of the middle block's step
    ...[-1, 1].map((side) => onFace("top", FACE + STEP).mark("dark", side * 29.1, -50.5, 0.6, 13, { mat: "grey-shade" })),
    // on the left wing the direction pad, and the rim of its shallow dish
    face.round("dark", -48.4, -31, 32, { line: 0.5, mat: "grey-shade" }),
    ...directionPad("rubber-grey", -48.4, -31, FACE, { span: 26, wide: 8.6, rise: 4 }).map((piece) => ({ ...piece, press: CROSS })),
    // in the middle the start key, and the stick in its eight-sided gate
    { ...roundButton("button-red", 0, -26, FACE, 6), press: keyOf("start") },
    face.round("dark", 0, 4, 35, { mat: "rubber-grey" }),
    { is: "turned", mat: "matt-black", x: 0, z: 4, points: [[0, FACE], [12.5, FACE], [11, FACE + 3], [7, FACE + 4], [0, FACE + 4]], seg: 8, sides: 8, fine: true },
    ...thumbStick(0, 4, FACE + 2, { cap: 8, stem: 4.2, rise: 12, capMat: "plastic-light-grey", stemMat: "rubber-grey" }).map((piece) => ({ ...piece, press: STICK })),
    // on the right wing the two large keys, and the four small yellow ones in their ring
    { ...roundButton("button-green", 30.6, -27, FACE, 6), press: keyOf("b") },
    { ...roundButton("button-blue", 41.7, -15.9, FACE, 6), press: keyOf("a") },
    face.round("dark", 53.5, -36.2, 21, { line: 0.6, mat: "grey-shade" }),
    signed("rubber-grey", "C", 3.2, new THREE.Matrix4().makeTranslation(53.5, FACE, -36.2), { wide: 2.4 }),
    ...YELLOW.map(([x, z], i) => ({ ...roundButton("button-yellow", x, z, FACE, 4.6), press: keyOf(YELLOW_NAMES[i]) })),
    // what the keys say: the word on the red one, the letters on the green and the blue, an arrow on each yellow one and on each arm of the direction pad
    // each goes down with its key; the drawing has them in one piece
    ...SAYS.map(({ press, ...mark }): Piece => ({ is: "signs", thick: 0.45, marks: [mark], press, only: "mesh" })),
    { is: "signs", thick: 0.45, marks: SAYS, only: "drawing" },
    // the sleeve the cord leaves through, at the back of the bay
    { is: "tube", mat: "wire-black", points: [[0, 34, -72], [0, 34, -84]], r: 3.7 },
  ],
  trail: controllerTrail(),
  trailAt: controllerTrail,
};
