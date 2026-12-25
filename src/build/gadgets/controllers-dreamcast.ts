// The controller of the white console of 1998 (HKT-7700): 140 mm across (two museums' records), about 146 mm long, and 80 mm tall as it lies (the Science Museum Group's record).
// Its outline and the places of its keys are followed on a public domain photograph taken at its face (Wikimedia Commons, Sega-Dreamcast-Cont-n-VMU, by Evan-Amos): the two halves of that outline are laid over each other
// and their mean is drawn, because the photograph looks a little from the right. The open end with its two slots and the triggers are measured on photographs that may only be looked at. Heights are estimates.
// No name and no mark on any side: only the letters that say which key is which, in plain strokes of our own.
import * as THREE from "three";
import { WIRES } from "../../moving.ts";
import { roundButton } from "../buttons.ts";
import { filleted } from "../forms.ts";
import type { Material, Vec3 } from "../kit.ts";
import type { Lay } from "../placing.ts";
import { type Inside, padGeometry, reach, swell } from "../shell.ts";
import { cable, circle, facing, type Gadget, inset, moveAll, type Piece, type Point, type Press, place, pushed, roundRect, sheet, solid, trailing, turned } from "../solid.ts";
import { layWire } from "../wire.ts";
import { crossOf } from "./consoles-early.ts";
import { arms, button, dpad, letter } from "./controllers.ts";
import { curveAt, ease, part } from "./controllers-gamecube.ts";
import { layer } from "./flat-shell.ts";
import { seam } from "./parts.ts";

/** The right half of the outline [x, z], from the middle of the far edge round the wing and the grip to the middle of the arch between the grips. The left half is the same. */
const HALF: readonly Point[] = [
  [0, -73.8], [9.3, -72.9], [16.6, -71], [23.4, -67.9], [30.5, -63.4], [35.9, -58.9], [43.3, -51.8], [54.2, -49.3], [61, -47.2], [63.4, -45.6], [64.9, -43], [67.1, -36.2],
  [69.4, -25.7], [70, -14.4], [69.9, -3], [69.4, 7.9], [67.8, 23.6], [66, 35.1], [64.4, 42], [61.2, 51.3], [57.9, 58.2], [54.4, 64.4], [51.5, 68.6], [49.5, 71.2],
  [47.3, 72.2], [45.2, 71.4], [43.6, 69], [42.2, 66], [40.4, 62], [39, 57], [37.6, 52.5], [36, 50], [33, 48.6], [26, 47], [15, 45.5], [0, 44.6],
];
const flip = ([x, z]: Point): Point => [-x, z];
const PLAN: Point[] = [...HALF.map(flip), ...HALF.slice(1, -1).reverse()];
/** The bay the two memory units go into: open at the far end and under the window, 47.8 mm wide. Its walls stand beside the lines of the 3 mm grid the body is cut from, so that they are upright. */
const [BAY, MOUTH, END] = [23.9, -67.58, -0.1];
/** The body from above with the bay cut out of it, and the floor of the bay, which is a part of its own. */
const CUT: Point[] = [[BAY, END], [BAY, MOUTH], ...HALF.slice(4)];
const BODY: Point[] = [...CUT.map(flip), ...CUT.slice(0, -1).reverse()];
const FAR = [...HALF.slice(0, 4).reverse().map(flip), ...HALF.slice(1, 4)];
const FLOOR: Point[] = [[-BAY - 0.3, END + 0.3], [-BAY - 0.3, MOUTH + 0.2], ...FAR, [BAY + 0.3, MOUTH + 0.2], [BAY + 0.3, END + 0.3]];

/** The levels: the wings, the round middle that stands a little over them, the underside of the raised part with the window, the floor of the bay and the shelf between its two slots. */
const [WING, FACE, DECK, LOW, SHELF] = [65, 66.5, 67, 30, 48.5];
/** The round middle part: its middle and its radius. */
const DISC = [-18.5, 50] as const;
/** The top of the body before its edge is rounded: the wings, the round middle over them, the far edge falling away a little, and the grips falling towards their tips on both sides of the level tongue with the start key. */
const crown = (x: number, z: number) => {
  const out = Math.hypot(x, z - DISC[0]) / DISC[1];
  const t = Math.max(0, z - 16);
  return WING + ease(part((1.02 - out) / 0.04)) * (FACE - WING + 1.8 * (1 - Math.min(1, out) ** 2)) - 2.5 * part((-52 - z) / 22) ** 2 - ease(part((Math.abs(x) - 28 - 0.2 * t) / 6)) * (0.009 * t * t + 0.2 * t);
};
/** The underside along the middle, from the far edge to the arch: the housing of the bay, which it lies on, and the rise to the arch. The far edge is a bow, and the housing follows it. */
const MIDDLE: readonly Point[] = [[-74, 27], [-66, 20], [-56, 10], [-46, 3], [-36, 0], [-20, 0], [-6, 4], [8, 14], [22, 27], [34, 37], [45, 42], [75, 42]];
/** The underside under a wing and its grip: the thin wing, and the grip coming down to the table near its tip. */
const BACK: readonly Point[] = [[-75, 41], [-50, 40], [-34, 37], [-20, 30], [-4, 19], [14, 9], [32, 3], [48, 0], [62, 0], [75, 1.5]];
const belly = (x: number, z: number) => {
  const middle = curveAt(MIDDLE, z - 0.011 * Math.min(Math.abs(x), 45) ** 2);
  return middle + (curveAt(BACK, z) - middle) * ease(part((Math.abs(x) - 27) / 9));
};
/** The hollow a trigger hangs in and turns into, under each wing beside the housing of the bay: from above it lies on the lines of the grid. How far it goes is an estimate. */
const ROOF = 49;
const hollow = (x: number, z: number) => Math.abs(x) > 31.5 && Math.abs(x) < 52.5 && z < -31.5;
/** The rim where the two shells meet, half way between the top and the underside; over a hollow it is just above the hollow's roof, so that the roof ends in one straight edge. */
const rim = (x: number, z: number) => {
  const half = (crown(x, z) + belly(x, z)) / 2;
  return half + (ROOF + 0.4 - half) * ease(part((Math.abs(x) - 28) / 5)) * ease(part((57 - Math.abs(x)) / 5)) * part((-28 - z) / 5);
};
/** The two shells. Their edges are rounded by how far a place is from the outline of the whole controller, not from the bay, whose walls are upright. */
const over: Inside = (x, z) => rim(x, z) + (crown(x, z) - rim(x, z)) * swell(reach(PLAN, x, z), 5 + 6 * part((z - 10) / 30));
const under: Inside = (x, z) => (hollow(x, z) ? ROOF : rim(x, z) - (rim(x, z) - belly(x, z)) * swell(reach(PLAN, x, z), 2 + 10 * part((Math.abs(x) - 27) / 9)));

type Frame = ReturnType<typeof place>;
const top = (x: number, z: number, lift = 0) => facing.top(x, crown(x, z) + lift, z);
/** A shape drawn from above, [x, z], as a shape on a face that looks up. */
const above = (points: readonly Point[]): Point[] => points.map(([x, z]): Point => [x, -z]);

/** The raised part with the window, from above: it runs to the far edge, and its other end is half an oval. Its top, and the thin wall that carries the walls of the bay up to it, which is open at the far end. */
const oval = (half: number, deep: number) => Array.from({ length: 21 }, (_, k): Point => [-half * Math.cos((Math.PI * k) / 20), -22 + deep * Math.sin((Math.PI * k) / 20)]);
const ISLAND: Point[] = [[24.4, -67.3], ...[...FAR].reverse(), [-24.4, -67.3], ...oval(24.4, 23.5)];
const WALL: Point[] = [[-24.4, -67.3], ...oval(24.4, 23.5), [24.4, -67.3], [BAY + 0.05, MOUTH], ...oval(BAY + 0.05, 23.05).reverse(), [-BAY - 0.05, MOUTH]];
/** The raised part is a wedge: 2.5 mm thick, it stands hardly over the face at the player's end and 4.5 mm higher at the far end. This leans a flat part of it so. */
const wedge = (shape: THREE.BufferGeometry) => shape.applyMatrix4(new THREE.Matrix4().set(1, 0, 0, 0, 0, 1, 0, 0, 0, 0.06, 1, 0, 0, 0, 0, 1));
/** The window, 34 mm from the end of the bay: the screen of a memory unit in the upper slot lies under it. */
const WINDOW: Point[] = roundRect(31, 27.4, 2, 3).map(([x, y]): Point => [x, y + 34]);

/** The stick: a low cone with a bowl in it, and in the bowl a ball with a stem and a round cap, which lean together about the ball the way the cap is pushed. */
const stick = (body: Material, key: Material, at: Frame): Piece[] => {
  const press: Press = { names: ["up", "down", "left", "right"].map((way) => `stick-${way}`), travel: 1.1 };
  const upright = at.clone().multiply(place(0, 0, 0, 90, 0, 0));
  return [
    turned(body, [[14.7, -1], [14.7, 0], [12.4, 5.4], [11.4, 6.3], [10.4, 5.8], [9.9, 2.2]], upright, { weight: 0.8, crease: 180 }, 36, 18),
    sheet("hole", circle(9.9, 24), at.clone().multiply(place(0, 0, 2.2)), { weight: 0, lift: 0, only: "mesh" }),
    solid(key, roundButton(4.6, 3, { dome: 2, edge: 1 }), at, { weight: 0, only: "mesh", press }),
    solid(key, roundButton(9.7, 4.5, { dome: 1.5, edge: 1.4 }), at.clone().multiply(place(0, 0, 9.2)), { weight: 0.8, press, line: roundButton(9.7, 4.5, { edge: 0.01, seg: 18 }) }),
    sheet(key, circle(9.7, 28), at.clone().multiply(place(0, 0, 9.2, 180, 0, 0)), { weight: 0, lift: 0, only: "mesh", press }),
    turned(key, [[8.4, 2.4], [7.6, 4.6], [5.2, 7], [4.6, 9.2]], upright, { only: "mesh", press }, 20, 12),
  ];
};

/** The plug, its shoulder at z = 0 and its nose towards +Z: a flat grey grip, a metal nose and the sleeve the cord leaves through. Its sizes are judged from photographs: nobody states them. */
const plug = (mat: Material, at: Frame): Piece[] =>
  moveAll(at, [
    turned(mat, [[2.6, 0], [3.6, 1], [4.2, 9], [5, 10]], place(0, 0, -36, 90, 0, 0), { weight: 0.5, plain: true }, 16, 10),
    pushed(mat, roundRect(23, 11, 2, 3), 26, 1, place(0, 0, -26), { weight: 0.9, plain: true }, 2),
    pushed("stick-steel", roundRect(17.5, 7.4, 1.2, 2), 9, 0.4, place(), { weight: 0.6, plain: true }, 1),
    sheet("hole", roundRect(15.5, 5.4, 0.8, 2), place(0, 0, 9), { weight: 0.25, lift: 0.06 }),
  ]);

/** The controller as it lies on a table, on the housing of its bay and on its two grips, its face level. Its whole cord leaves at the player's end, as on the real one, and lies before it in a coil with the plug beside it, or runs to where `lay` says the plug is. */
export function dreamcastController(lay?: Lay): Gadget {
  const run = WIRES["dreamcast-controller"];
  const [body, deck, key]: Material[] = ["unit-white", "unit-shade", "pad-grey"];
  const round4 = (name: string, mat: Material, shade: Material, x: number, z: number): Piece[] => [
    ...button(name, 1.2, mat, 5.4, 3, top(x, z), { dome: 0.8, edge: 0.9 }),
    letter(shade, name.toUpperCase(), 4.2, 0.6, top(x, z, 3.8), { only: "mesh", press: { names: [name], travel: 1.2 } }),
  ];
  const start = filleted([[0, 8, 1.4], [-7.5, -4.5, 1.4], [7.5, -4.5, 1.4]], 3);
  const trigger = (side: 1 | -1): Piece =>
    pushed(key, roundRect(15, 27, 3, 3), 5, 1.5, facing.back(side * 42, 36, -45), { weight: 0.8, crease: 180, press: { names: [side < 0 ? "l" : "r"], travel: 9, tips: { at: [0, 13.5], towards: [0, -1], reach: 27 } } }, 2);
  const socket = (y: number): Piece[] => [
    solid("plug-grey", layer(roundRect(33, 11.5, 1, 2), 0, 4.6, [roundRect(30.6, 9, 0.6, 2)]), facing.back(0, y, END), { weight: 0, only: "mesh" }),
    sheet("hole", roundRect(30.6, 9, 0.6, 2), facing.back(0, y, END), { weight: 0, lift: 0.05, only: "mesh" }),
  ];
  const pieces: Piece[] = [
    trigger(-1),
    trigger(1),
    // the dark housing a trigger hangs from, on the roof of its hollow
    ...([-1, 1] as const).map((side) => sheet("pad-ash", ([[33.4, -33.4], [50.6, -33.4], [50.6, -50], [43.3, -51.2], [36, -58.2], [33.4, -60.4]] as Point[]).map(([x, z]): Point => [side * x, z]), facing.bottom(0, ROOF, 0), { weight: 0, lift: 0.12, only: "mesh" })),
    solid(body, padGeometry(BODY, over, under, 3), place(), { weight: 1.5, crease: 180, line: padGeometry(PLAN, over, under, 8) }),
    // the floor of the bay, the shelf between the two slots and the socket at the end of each
    solid(body, padGeometry(FLOOR, (x, z, d) => (d < 0.05 ? belly(x, z) : LOW), belly, 3), place(), { weight: 0, only: "mesh" }),
    solid(body, layer(above([[-BAY - 0.2, END + 0.2], [BAY + 0.2, END + 0.2], [BAY + 0.2, -64], [-BAY - 0.2, -64]]), 0, 1.5), facing.top(0, SHELF, 0), { weight: 0, only: "mesh" }),
    // the face over the end of the bay, where the raised part is round and the bay is not
    solid(body, layer(above([[-BAY - 0.3, END + 0.4], [BAY + 0.3, END + 0.4], [BAY + 0.3, -20.1], [-BAY - 0.3, -20.1]]), 0, 1.5), facing.top(0, FACE - 0.2, 0), { weight: 0, only: "mesh" }),
    ...socket(59),
    ...socket(38.6),
    // the raised part: the wall it stands on, and its top with the window
    solid(deck, wedge(layer(above(WALL), -15, 0)), facing.top(0, DECK, 0), { weight: 0, only: "mesh" }),
    solid(deck, wedge(layer(above(ISLAND), 0, 2.5, [WINDOW], [0, 0.8])), facing.top(0, DECK, 0), { weight: 1, line: wedge(layer(above(ISLAND), 0, 2.5, [WINDOW])) }),
    ((line) => ({ ...line, mesh: wedge(line.mesh) }))(seam([...roundRect(34.4, 31.9, 3.5, 3), roundRect(34.4, 31.9, 3.5, 3)[0]].map(([x, y]): Point => [x, y + 34]), 0.4, facing.top(0, DECK + 2.54, 0), { mat: "usb-white-shade", weight: 0, only: "mesh" })),
    // the edge of the round middle part, from the right wing round the player's side to the left wing
    seam(above(Array.from({ length: 59 }, (_, k): Point => [DISC[1] * Math.sin(((64 + 4 * k) * Math.PI) / 180), DISC[0] - DISC[1] * Math.cos(((64 + 4 * k) * Math.PI) / 180)])), 0.5, facing.top(0, FACE - 0.2, 0), { mat: "unit-shade", weight: 0, only: "mesh" }),
    ...stick(body, key, top(-51, -26.5)),
    ...dpad(key, 22.5, 8.6, 3.6, top(-41.7, 4)),
    sheet(key, crossOf(22.5, 8.6), top(-41.7, 4).multiply(place(0, 0, 0, 180, 0, 0)), { weight: 0, lift: 0, only: "mesh", press: arms() }),
    ...round4("y", "pad-green", "key-green-shade", 45.7, -26.4),
    ...round4("x", "pad-yellow", "buttercup-shade", 32.7, -14.1),
    ...round4("b", "pad-blue", "card-ink-shade", 59.1, -14.4),
    ...round4("a", "button-scarlet", "red-shade", 45.8, -2.2),
    sheet("hole", inset(start, -0.5), top(0, 33), { weight: 0, lift: 0.08, only: "mesh" }),
    pushed(key, start, 2.6, 0.8, top(0, 33), { weight: 0.6, crease: 180, press: { names: ["start"], travel: 0.8 } }, 2),
    // the ribbed sleeve the cord leaves through, in the middle of the arch at the player's end
    turned("pad-grey", [[4.6, 0], [4.6, 3], [4, 3.4], [4, 5], [4.4, 5.4], [4.4, 7], [3.8, 7.4], [3.8, 9], [4.2, 9.4], [4.2, 11], [3.4, 13], [2.6, 18]], place(0, 52, 44.3, 90, 0, 0), { weight: 0.4, plain: true }, 16, 10),
  ];
  const plugAt = lay?.plug ?? place(100, 5.5, 128, 0, 115, 0);
  const nose = new THREE.Vector3(0, 0, 1).transformDirection(plugAt);
  const to = new THREE.Vector3(0, 0, -36).applyMatrix4(plugAt).toArray() as Vec3;
  return {
    pieces: [cable("pad-dove", layWire({ from: [0, 52, 62.3], out: [0, 1], to, into: [nose.x, nose.z], length: run.length, thick: run.thick, coil: lay?.coil ?? [0, 160] }), run.thick), ...trailing(plug(key, plugAt)), ...pieces],
    prints: [],
  };
}
