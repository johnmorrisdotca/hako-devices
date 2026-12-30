// The white Japanese egg, November 1996. Millimetres from the foot, with
// the front at z = 0. The 55 × 45 × 19 shell excludes the detachable chain.
import * as THREE from "three";
import { type DeviceState, placesOf, plugOf } from "../../moving.ts";
import { doorOf, type Doored, opens } from "../doors.ts";
import { filleted } from "../forms.ts";
import { torus } from "../kit.ts";
import { type Lay, seated } from "../placing.ts";
import { atDepth, circle, facing, type Gadget, inset, moveAll, type Piece, place, type Point, sheet, skin, solid, stud, turned, wire } from "../solid.ts";
import { bothHalves, drawnIn } from "./calculator-body.ts";
import { spot, strokes } from "./calculator-parts.ts";
import { button } from "./controllers.ts";
import { plate } from "./flat-shell.ts";
import { detail, fitted } from "./organiser-parts.ts";
import { body, crossScrew } from "./pocket-parts.ts";

const key = "bandai-tamagotchi";
const shell = "console-white";
const edge = { weight: 0.45, plain: true };
const controls: Point[] = [[-7.4, 9.6], [0, 8.2], [7.4, 9.6]];
const reset: Point = [15.8, 33.8];
const screws = [-14, 14];
const cells = [-6.7, 6.7];

function outline(steps: number): Point[] {
  const curves = [
    [[0, 0], [13, 0], [22.5, 9.1], [22.5, 22.5]],
    [[22.5, 22.5], [22.5, 36], [12.6, 52.6], [0, 52.6]],
  ];
  const half = curves.flatMap(points => {
    const curve = new THREE.CubicBezierCurve(...points.map(([x, y]) => new THREE.Vector2(x, y)) as [THREE.Vector2, THREE.Vector2, THREE.Vector2, THREE.Vector2]);
    return curve.getPoints(steps).slice(0, -1).map(({ x, y }): Point => [x, y]);
  });
  return bothHalves([...half, [0, 52.6]]);
}

const outer = outline(12);
const rim = drawnIn(outer, 2.15);
const window = spot(0, 29.3, 23.6, 22.4, 1.05, 5);
const crack: Point[] = [
  [-12.4, 17.6], [-14.9, 25.4], [-12.6, 31.8], [-12.4, 41.2],
  [-8, 41.2], [-4.2, 43.2], [3.4, 41.9], [7.4, 43], [12.6, 40.6],
  [12.8, 33.8], [15.1, 26.9], [12.4, 18.5], [5.2, 17.3], [0, 14.8],
  [-4, 17.2], [-8.9, 16.3],
];
crack.reverse();
const rear = filleted([
  [-16.8, 10.9, 0.45], [16.8, 10.9, 0.45], [20.3, 18.2, 7], [20.7, 26.4, 8],
  [18.4, 36.1, 6], [12.2, 44.8, 1], [-12.2, 44.8, 1], [-18.4, 36.1, 6],
  [-20.7, 26.4, 8], [-20.3, 18.2, 7],
], 4);

// A rounded edge on each half, with a step in the moulding at the seam.
function casing(): Piece[] {
  const rings = (plan: Point[], profile: number[][]) => skin(profile.map(([inset, z]) => atDepth(drawnIn(plan, inset), z)), 56, [false, false]);
  const profile = [
    [1.15, -17.7], [0.82, -16.9], [0.48, -15.5], [0.1, -13.9], [0, -11.6],
    [0, -10.5], [0.27, -10.3], [0.27, -9.96], [0, -9.75], [0, -8],
    [0.22, -6.1], [0.69, -4.35], [1.3, -2.62], [2.15, -1.65],
  ];
  const line = skin([atDepth(outline(10), -17.7), atDepth(outline(10), -2.1)], 56);
  return [
    solid(shell, rings(outer, profile), place(), { weight: 1.45, line, plain: true }),
    body(shell, drawnIn(outer, 1.15), -17.7, -13, { holes: [rear] }, place(), detail),
    body(shell, rim, -5, -1.65, { holes: [crack, ...controls.map(([x,y]) => circle(2.55, 20, x, y))] }, place(), detail),
    body("case-dusk", outer, -10.21, -10.05, {}, place(), detail),
    body(shell, drawnIn(outer, 3), -13, -5, { holes: [...cells.map(x => circle(6.03, 28, x, 19)), circle(1.86, 16, ...reset)] }, place(), detail),
    body(shell, drawnIn(outer, 3), -10.25, -5, {}, place(), detail),
    body(shell, plate(-2.9, 49.8, 2.9, 55, [0.4, 2.5, 2.5, 0.4], 5), -11.1, -7, {
      holes: [circle(1.23, 16, 0, 53.15)], front: 0.58, back: 0.58,
    }, place(), { ...edge, line: skin([atDepth(circle(2.5, 16, 0, 52.45), -11), atDepth(circle(2.5, 16, 0, 52.45), -7)]) }),
  ];
}

function face(): Piece[] {
  const glass = inset(window, 0.42);
  const keys = controls.flatMap(([x, y], i) => button(["a", "b", "c"][i], 0.62, "rubber", 2.15, 3.8, place(x, y, -3.7), { edge: 0.5, dome: 0.42, seg: 20, gap: 0.36 }));
  return [
    body("console-pale", crack, -4.8, -1.92, { holes: [window] }, place(), detail),
    body("case-dusk", window, -4.9, -2.65, { holes: [glass] }, place(), detail),
    sheet("phone-lcd", glass, place(0, 0, -3.48), detail),
    sheet("phone-lcd", glass, place(0, 0, -1.45), { only: "drawing", tint: true, weight: 0.65 }),
    ...keys,
    strokes("case-silver", [[...crack, crack[0]], [[-20.2, 24.8], [-14.9, 25.4]], [[15.1, 26.9], [20.2, 26.3]]], 0.26, place(0, 0, -1.61), { tint: true }),
  ];
}

// The two screws pass through the cover. The round opening beside the
// left screw in the rear view exposes the switch on the board beneath.
export function eggDoor(): Gadget {
  const outline = inset(rear, 0.2);
  const openings = [circle(1.64, 20, ...reset), ...screws.map(x => circle(1.62, 16, x, 38.4))];
  return { pieces: [
    body(shell, outline, -18.2, -16.5, { holes: openings, back: 0.28, steps: 2 }, place(), edge),
    solid(shell, skin([atDepth(openings[0], -18.2), atDepth(openings[0], -16.5)], 45, [false, false]), place(), detail),
    ...screws.flatMap(x => [
      stud("steel", 1.53, 1.55, 0.21, facing.back(x, 38.4, -16.65), edge, 16),
      ...crossScrew(facing.back(x, 38.4, -18.18), 1.32),
      stud("case-silver", 0.76, 2.1, 0.15, place(x, 38.4, -16.65), detail, 10),
    ]),
    ...cells.map(x => stud("console-pale", 4.7, 0.45, 0.15, place(x, 19, -16.52), edge, 20)),
  ] };
}

function bay(): Piece[] {
  const wells = cells.map(x => circle(6.03, 28, x, 19));
  const at = facing.back(...reset, -13);
  return [
    body("console-pale", rear, -16.42, -12.85, { holes: [...wells, circle(1.86, 16, ...reset)] }, place(), { ...edge, only: "mesh" }),
    ...cells.flatMap(x => [
      stud("case-dusk", 6, 0.38, 0.1, facing.back(x, 19, -10.25), detail, 20),
      stud("steel", 3.65, 0.3, 0.09, facing.back(x, 19, -10.57), edge, 16),
      ...[-1, 1].map(s => stud("hub-metal", 0.56, 2.7, 0.1, facing.back(x, 19 + s * 5.74, -13.25), detail, 8)),
    ]),
    ...screws.map(x => sheet("hole", circle(1.15, 14), facing.back(x, 38.4, -16.42), edge)),
    ...button("reset", 0.38, "case-dusk", 1.1, 1.65, at, { edge: 0.16, dome: 0.12, seg: 14 }),
    // Piezo disc under the cover. The outer panel has no grille.
    stud("plate-gold", 6.2, 0.6, 0.15, facing.back(0, 34, -16.32), edge, 20),
    stud("steel", 4.7, 0.2, 0.07, facing.back(0, 34, -16.87), edge, 20),
  ];
}

export function lr44(): Gadget {
  return { pieces: moveAll(place(0, 5.8, 0, -90), [
    turned("steel", [[5.43, 0], [5.8, 0.18], [5.8, 4.58], [5.65, 4.91], [5.03, 4.96]], place(), edge, 24, 16),
    turned("case-dusk", [[4.86, 4.85], [5.06, 5.08]], place(), detail, 20),
    turned("hub-metal", [[4.63, 5.07], [4.61, 5.35], [4.4, 5.4]], place(), edge, 20, 16),
  ]) };
}

// 34 balls on the round part of the loop. The sleeve covers the gap
// between the two end balls. The pitch and the slack are estimates.
export function eggChain(_lay?: Lay, state?: DeviceState): Doored {
  const curve = new THREE.CatmullRomCurve3([
    [8.45, 25, 0], [6, 10, -0.5], [2, 5.4, -0.6], [0, 4.15, 0],
    [-4, 6.7, -0.5], [-8, 15, 0], [-9, 28, 0], [-8, 40, 0],
    [-5.3, 45.2, 0], [1.8, 46.8, 0], [7.8, 43.8, 0], [9, 36, 0], [8.85, 31.3, 0],
  ].map(p => new THREE.Vector3(...p)));
  const beads = curve.getSpacedPoints(33);
  const pieces: Piece[] = [
    solid("steel", torus(2.75, 0.53, 24, 6), place(0, 1.25, 0, 0, 90), edge),
    wire("steel", beads.map(p => p.toArray()), 0.35, { weight: 0.3 }, 76, 5),
    ...beads.map(p => turned("steel", [[0.47, -1.05], [0.98, -0.55], [1.11, 0], [0.98, 0.55], [0.47, 1.05]], place(...p.toArray()), { ...edge, weight: 0.3 }, 8, 6)),
  ];
  const clasp = [
    turned("steel", [[0.8, 0], [1.68, 0.8], [1.68, 2.1], [1.32, 2.8], [1.32, 5.4], [1.68, 6.1], [1.68, 7.4], [0.8, 8.2]], place(8.3, 24.1, 0, 0, 0, -3), edge, 12, 8),
    sheet("hole", spot(0, 0, 0.82, 5.5, 0.36, 3), place(8.52, 28.1, 1.37, 0, 0, -3), detail),
  ];
  if (opens(state, "clasp")) return { pieces, doors: [doorOf("tamagotchi-chain", "clasp", state, { pieces: clasp })] };
  return { pieces: [...pieces, ...clasp] };
}

export function egg(_lay?: Lay, state?: DeviceState): Doored {
  const model: Doored = { pieces: [...casing(), ...face(), ...bay()] };
  const places = placesOf(key);
  fitted(model, place(), eggDoor(), "back", state, key);
  for (const door of model.doors ?? []) door.behind = true;
  const cell = plugOf("tamagotchi-lr44");
  const chain = plugOf("tamagotchi-chain");
  if (cell) for (const name of ["cell-1", "cell-2"]) {
    fitted(model, seated(places[name], cell), lr44(), name, state);
  }
  if (chain && state?.with?.chain !== "none") {
    const frame = seated(places.chain, chain);
    const loop = eggChain(undefined, state);
    model.pieces = [...model.pieces, ...moveAll(frame, loop.pieces)];
    if (loop.doors) {
      const clasp = doorOf(key, "clasp", state, { pieces: moveAll(frame, loop.doors[0].pieces) });
      model.doors = [...(model.doors ?? []), clasp];
    }
  }
  return model;
}
