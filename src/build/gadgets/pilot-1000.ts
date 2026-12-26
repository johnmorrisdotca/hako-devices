// US Robotics Pilot 1000, 1996. 80 × 18 × 120 mm (Pilot 1000, Wikipedia).
// The two removable doors and the pen have their own places. The depths, cap
// travel, and the travel of the battery and memory doors are estimates.
import type { DeviceState } from "../../moving.ts";
import type { Doored } from "../doors.ts";
import { filleted } from "../forms.ts";
import type { Lay } from "../placing.ts";
import { bar, circle, facing, type Gadget, type Piece, place, type Point, roundRect, sheet, stud } from "../solid.ts";
import { flats, spot } from "./calculator-parts.ts";
import { plate } from "./flat-shell.ts";
import { buttons, cap, cells, contacts, detail, digitizer, fitted, halfDisc, pen } from "./organiser-parts.ts";
import { body, eased } from "./pocket-parts.ts";

const key = "pilot-1000";
const shell = "case-ink";
const back = -16.5;
const foot = plate(-37, 0, 37, 13, 1.6, 4);
const lip: Point[] = Array.from({ length: 17 }, (_, i) => {
  const x = i * 5 - 40;
  return [x, 2.1 + 6.2 * (x / 40) ** 2];
});
const outline = filleted([...lip, [40, 120, 2.3], [-40, 120, 2.3]], 5);
const display = plate(-30, 26, 32, 109, 1.2, 3);
const centres: Point[] = [[-26, 14.5], [-12, 14.5], [13, 14.5], [27, 14.5]];
const wells = [
  ...centres.map(([x, y]) => circle(5.45, 20, x, y)),
  ...[-1, 1].map((s) => spot(0.5, 14.5 + 3.6 * s, 10.2, 5.8, 1.2, 2)),
  spot(-36.5, 14.5, 5.5, 8.5, 0.6, 2),
];

export const pilotStylus = () => pen(103.6, 2.15, 17, "plastic-charcoal", "case-dusk");

export function pilotDoor(): Gadget {
  const grip = halfDisc(6).map(([x, y]): Point => [-17 - y, 12.5 + x]);
  return { pieces: [
    body(shell, plate(-26, 0, 26, 25, 0.65, 2), 0, 1.6, { back: 0.45 }, place(), { plain: true, weight: 0 }),
    sheet("hole", grip, facing.back(0, 0, -0.04), detail),
    ...[1, 24].map((y) => bar("case-ink", 49, 1, 0.8, 0.2, place(0, y, 1.8), detail, 1)),
  ] };
}

export function pilotMemory(): Gadget {
  return { pieces: [
    body(shell, plate(-34, 0, 34, 47.6, 0.6, 2), 0, 1.8, { back: 0.35 }, place(), { plain: true, weight: 0 }),
    sheet("plastic-charcoal", roundRect(61, 43, 0.8, 2), facing.back(0, 24, 0), detail),
    ...[-1, 1].map((s) => bar(shell, 3, 8, 2, 0.35, place(s * 32.5, 40, -0.3), detail, 1)),
    ...[-1, 1].map((s) => bar("case-ink", 3, 42, 1, 0.2, place(s * 32, 24, 2), detail, 1)),
  ] };
}

function front(): Piece[] {
  const scroll = { ...cap("plastic-grey", 1.95, 0.55, 1.4), made: ({ y }: { y: number }, plain: boolean) => {
    const s = y > 14.5 ? 1 : -1;
    const shape = filleted([[-4.6, -2.2, 0.8], [4.6, -2.2, 0.8], [4.6, 1.3, 0.7], [2.5, 2.1], [0, 2.4], [-2.5, 2.1], [-4.6, 1.3, 0.7]], 3);
    return eased(shape.map(([x, v]) => [s * x, s * v]), 0, 1.95, { front: plain ? 0 : 0.45 });
  } };
  const power = cap("pilot-green", 1.85, 0.55, 0.65);
  return [
    body(shell, outline, -7.2, 0, { front: 1.1, holes: [display, ...wells] }, place(), { line: eased(outline, -7.2, 0, { holes: [display] }), weight: 0.9 }),
    body("case-dusk", outline, -8.3, -7.2, {}, place(), detail),
    ...wells.map((hole) => sheet("hole", hole, place(0, 0, -1.05), detail)),
    ...digitizer(place(1, 26.1, -0.85), 61.8, 20.8, "pilot-lcd", "pilot-pad"),
    ...buttons(place(0, 0, -0.95), centres, 8.9, cap("plastic-grey", 2.1, 0.55, 4.4), [
      { name: "power", x: -36.5, y: 14.5, w: 4.6, h: 7.6, kind: "power" },
      { name: "up", x: 0.5, y: 18.1, w: 9.2, h: 4.5, kind: "scroll" },
      { name: "down", x: 0.5, y: 10.9, w: 9.2, h: 4.5, kind: "scroll" },
    ], { power, scroll }),
    body("case-ink", foot, back, -1.6, { front: 0.8, back: 0.6 }, place(), { weight: 0.7 }),
    ...contacts(facing.bottom(0, 0, -10.2), 10, 1.85, 5.2),
    ...[-1, 1].map((s) => sheet("hole", circle(2.2, 14), facing.back(s * 32, 3.2, back), detail)),
  ];
}

function memoryBay(): Piece[] {
  const at = facing.back(2.8, 96, -9);
  return [
    sheet("case-ink", roundRect(68.5, 48, 0.5, 1), at, detail),
    body("plastic-char", roundRect(62, 31, 0.6, 2), 0, 1, {}, facing.back(2.8, 103, -9), detail),
    ...[-1, 1].map((s) => bar("console-pale", 1.8, 28, 2.6, 0.5, facing.back(2.8 + s * 31.4, 101, -11), detail, 1)),
    ...[-22, -8, 6, 20].map((x) => bar("console-night", 11.8, 21, 1.5, 0.25, facing.back(2.8 + x, 103, -11), detail, 1)),
    bar("console-pale", 61, 5, 3.2, 0.3, facing.back(2.8, 85, -11.4), detail, 1),
    flats("gold", Array.from({ length: 32 }, (_, i) => spot((i - 15.5) * 1.7, 0, 0.7, 2.1)), facing.back(2.8, 88, -12.7), detail),
  ];
}

function rear(): Piece[] {
  const battery = plate(-39.4, 20.7, 13.3, 46.3, 0.5, 1);
  const memory = plate(-31.5, 71.7, 37.1, 119.9, 0.3, 1);
  const recess = plate(33, 17, 38.6, 119.8, 0.6, 2);
  return [
    body(shell, outline, back, -8.3, { back: 0.45, square: ([x, y]) => x < -38 || y > 70, holes: [battery, memory] }, place(), { weight: 0.75 }),
    ...cells(-13, 33.5, -9, 52.6, 25.5),
    ...memoryBay(),
    sheet("plastic-charcoal", roundRect(41, 17, 1.1, 2), facing.back(-15, 57, back), detail),
    sheet("hole", circle(0.85, 14), facing.back(-24, 55, back - 0.1), detail),
    sheet("hole", circle(0.95, 14), facing.back(-3, 68.5, back), detail),
    stud("plastic-grey", 7.3, 0.7, 0.32, facing.back(12, 59, back), detail, 22),
    ...[-1, 1].map((s) => bar(shell, 3.5, 7.5, 1.2, 0.45, place(s * 34, 15, back), detail, 1)),
    body("case-ink", recess, -8.3, -5.7, {}, place(), detail),
    sheet("hole", circle(2.8, 16), facing.top(35.8, 120, -8.5), { weight: 0.4, lift: 0.02 }),
    sheet("hole", roundRect(24, 6, 0.6, 2), facing.back(0, 3.2, back), detail),
    flats("plate-gold", Array.from({ length: 10 }, (_, i) => spot((i - 4.5) * 1.85, 0, 1.2, 4.8)), facing.back(0, 3.2, back - 0.1), detail),
    sheet("hole", roundRect(5, 12, 1, 2), facing.left(-40, 56, -8.3), { weight: 0.3 }),
    bar("console-slate", 3.6, 9.4, 1.7, 0.4, facing.left(-40, 56, -8.3), { weight: 0.4 }, 1),
  ];
}

export function pilot1000(_lay?: Lay, state?: DeviceState): Doored {
  const model: Doored = { pieces: [...front(), ...rear()] };
  fitted(model, place(35.8, 17, -8.5), pilotStylus(), "stylus", state);
  fitted(model, place(-13, 21, back), pilotDoor(), "battery", state, key);
  fitted(model, place(2.8, 72, back), pilotMemory(), "memory", state, key);
  return model;
}
