// The first monochrome Palm III, 1998, 81 × 18 × 119 mm. The curves are
// ours, from the proportions in the Old Organizers photographs. The hinge
// stops, button travel, battery lift and pen dimensions are estimates.
import type { DeviceState } from "../../moving.ts";
import { doorOf, type Doored, opens } from "../doors.ts";
import { filleted } from "../forms.ts";
import type { Lay } from "../placing.ts";
import { bar, circle, facing, type Gadget, type Piece, place, type Point, rod, roundRect, sheet, stud } from "../solid.ts";
import { spot } from "./calculator-parts.ts";
import { plate } from "./flat-shell.ts";
import { buttons, cap, contacts, detail, digitizer, fitted, pen } from "./organiser-parts.ts";
import { body, crossScrew, eased, onLeft, onRight } from "./pocket-parts.ts";

const key = "palm-iii";
const shell = "plastic-charcoal";
const back = -14.5;
const outline = filleted([
  [-35, 0, 2.5], [35, 0, 2.5], [38.9, 17, 6], [40.1, 36, 8],
  [40.5, 74, 8], [40.1, 113, 4], [39.7, 119, 2.8], [-39.7, 119, 2.8],
  [-40.1, 113, 4], [-40.5, 74, 8], [-40.1, 36, 8], [-38.9, 17, 6],
], 5);
const glass = plate(-30.4, 25.9, 30.4, 106.7, 1.2, 2);
const centres: Point[] = [[-25, 13.4], [-11.4, 12.6], [11.4, 12.6], [25, 13.4]];
const rocker = filleted([
  [0, 7.5, 3], [-4, 6.4, 3], [-4.4, 3.6, 1.3], [-2.3, 0, 2.3],
  [-4.4, -3.6, 1.3], [-4, -6.4, 3], [0, -7.5, 3], [4, -6.4, 3],
  [4.4, -3.6, 1.3], [2.3, 0, 2.3], [4.4, 3.6, 1.3], [4, 6.4, 3],
], 3);

export function palmStylus(): Gadget {
  const stylus = pen(105.5, 2.25, 23, "alu-dark", "case-dusk", 15);
  stylus.pieces = [...stylus.pieces, bar("case-dusk", 3, 16, 1.6, 0.6, place(0, 95, -2.6), detail, 1)];
  return stylus;
}

export function palmDoor(): Gadget {
  return { pieces: [
    body(shell, plate(-24.8, 0, 24.8, 24.6, 1.5, 3), 0, 1.45, { back: 0.5 }, place(), { weight: 0.4, plain: true }),
    bar("case-dusk", 10, 3.5, 1.9, 0.6, place(0, 24, 0.4), detail, 1),
    ...[-1, 1].map((s) => bar(shell, 4, 2, 1.5, 0.4, place(s * 16, -0.6, 1), detail, 1)),
  ] };
}

/** Two thin cheeks on the upper corners carry the hinge pins. The inner face
 * has a shallow step and a pair of stops at the lower corners. */
export function palmCover(): Gadget {
  const face = filleted([
    [-34, 0, 3], [34, 0, 3], [38, 16, 7], [39.2, 58, 8], [39, 108, 2],
    [-39, 108, 2], [-39.2, 58, 8], [-38, 16, 7],
  ], 4);
  const arm = filleted([[9.6, 108, 2], [9.6, 114, 2.4], [-1, 115, 1], [-1.6, 104, 1], [0, 82, 1], [2, 98, 1]], 3);
  return { pieces: [
    body(shell, face, 0, 1.3, { front: 0.65, back: 0.3 }, place(), { weight: 0.85 }),
    sheet("case-dusk", roundRect(56, 35, 1.6, 3), facing.back(0, 79, 0), { weight: 0.4 }),
    ...[-1, 1].flatMap((s) => [
      body(shell, s > 0 ? arm : arm.map(([x, y]) => [-x, y] as const).reverse(), 39, 40.4, { front: 0.35, back: 0.35 }, place(0, 0, 0, 0, 90 * s, 0), { weight: 0.55 }),
      rod("case-dusk", 1.6, 3.5, place(s * 38.5, 112, -7.9, 0, 0, 90), { weight: 0.45 }, 18),
      stud("rubber", 1.5, 0.6, 0.25, facing.back(s * 30.5, 6, 0), { weight: 0.35 }, 16),
    ]),
  ] };
}

function front(): Piece[] {
  const wells = centres.map(([x, y]) => circle(5.45, 24, x, y));
  const power = spot(-34.2, 14, 5.2, 10.6, 0.45, 2);
  const pad = place(0, 12.9, -0.55);
  return [
    body(shell, outline, -6.9, 0, { front: 1.5, holes: [glass, ...wells, power] }, place(), { line: eased(outline, -6.9, 0, { holes: [glass] }), weight: 0.85 }),
    body("case-dusk", outline, -8.3, -6.9, {}, place(), detail),
    ...[...wells, power].map((well) => sheet("hole", well, place(0, 0, -1.05), detail)),
    ...digitizer(place(0, 26, -0.7), 60.8, 20, "palm-lcd", "palm-pad"),
    ...buttons(place(0, 0, -0.95), centres, 8.85, cap("plastic-grey", 2.05, 0.5, 4.4), [
      { name: "power", x: -34.2, y: 14, w: 4.4, h: 9.8, kind: "power" },
    ], { power: cap("pilot-green", 1.9, 0.55, 0.5) }),
    sheet("hole", rocker, place(0, 12.9, 0), detail),
    body("plastic-grey", rocker, 0, 2.1, { front: 0.7 }, pad, { weight: 0.55, press: { names: ["up", "down"], travel: 0.65 } }),
    ...[-1, 1].map((s) => sheet("console-mist", [[-1.6, 0], [1.6, 0], [0, 2.1]], place(0, 12.9 + s * 4.3, 1.56, 0, 0, s < 0 ? 180 : 0), { ...detail, press: { names: ["up", "down"], travel: 0.65 } })),
    ...[-1, 1].map((s) => sheet("hole", circle(1.85, 20), s < 0 ? onLeft(-40, 113, -6) : onRight(40, 113, -6), { weight: 0.45 })),
  ];
}

function rear(): Piece[] {
  const battery = plate(-25.1, 15.7, 25.1, 40.9, 1.8, 3);
  const rim = filleted([
    [-35, 0, 2.5], [35, 0, 2.5], [38.9, 17, 6], [40.1, 36, 8],
    [40.5, 74, 8], [40.1, 113], [39.7, 119], [37.2, 119], [37.2, 15],
    [31.6, 15], [31.6, 119], [-39.7, 119, 2.8], [-40.1, 113, 4],
    [-40.5, 74, 8], [-40.1, 36, 8], [-38.9, 17, 6],
  ], 5);
  const batteryFloor = facing.back(0, 28.3, -9.2);
  return [
    body(shell, rim, back, -8.3, { back: 3.2, square: ([x, y]) => x > 30 || y > 117, holes: [battery] }, place(), { line: eased(outline, back, -8.3), weight: 0.8 }),
    sheet("case-dusk", plate(-37.2, 15, -31.6, 119), facing.back(0, 0, -8.4), detail),
    body(shell, plate(31.6, 15, 37.2, 98), back, -14, {}, place(), detail),
    sheet("case-ink", roundRect(50.5, 25.5, 1.5, 2), batteryFloor, detail),
    ...[-1, 1].flatMap((s) => [
      sheet("hole", roundRect(46, 10.7, 1.2, 2), facing.back(0, 28.3 + s * 6, -9.4), detail),
      stud("steel", 2.65, 2, 0.4, facing.back(22, 28.3 + s * 6, -9.2), detail, 14),
      bar("steel", 1.2, 7, 4, 0.35, place(-22, 28.3 + s * 6, -11), detail, 1),
      ...crossScrew(facing.back(s * 25, 114.5, back), 1.6),
      ...crossScrew(facing.back(s * 29, 5.5, back), 1.6),
      stud("plastic-grey", 1.7, 0.65, 0.25, facing.back(s * 24, 105.2, back), detail, 12),
    ]),
    bar("rubber", 8, 24, 0.7, 0.22, place(0, 28, -10.4), detail, 1),
    sheet("case-dusk", roundRect(41, 15, 1.1, 2), facing.back(0, 58, back), detail),
    sheet("hole", circle(0.85, 14), facing.back(-26, 76, back), detail),
    sheet("black-glass", roundRect(11.2, 4, 0.8, 2), facing.top(0, 119, -11.4), { weight: 0.4 }),
    body("hole", roundRect(5, 12, 1, 2), -0.5, 0.2, {}, facing.left(-40.4, 56, -11), { weight: 0.3 }),
    bar("case-dusk", 2.5, 8.5, 0.9, 0.35, facing.left(-40.3, 56, -11), detail, 1),
    ...[-1, 1].map((s) => bar("case-dusk", 3.4, 10.4, 2.8, 0.6, place(s * 13, 5.4, -14), detail, 1)),
    ...contacts(facing.back(0, 5, -14.56), 10, 1.95, 5.4),
  ];
}

export function palmIII(_lay?: Lay, state?: DeviceState): Doored {
  const model: Doored = { pieces: [...front(), ...rear()] };
  fitted(model, place(34.4, 15, -10.8), palmStylus(), "stylus", state);
  fitted(model, place(0, 16, back), palmDoor(), "battery", state, key);
  fitted(model, place(0, 1, 1.9), palmCover(), "cover", state, key);
  const shutter = body(shell, plate(-11.2, 0.5, 11.2, 9, 0.5, 2), -15.2, -14.6, { back: 0.2 }, place(), { weight: 0.45 });
  if (opens(state, "port")) model.doors = [...(model.doors ?? []), doorOf(key, "port", state, { pieces: [shutter] })];
  else model.pieces = [...model.pieces, shutter];
  return model;
}
