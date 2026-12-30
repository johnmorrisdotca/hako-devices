import type { DeviceState } from "../../moving.ts";
import { ORGANISERS, type Organiser, stylusSeat } from "../../palm-moving.ts";
import type { Doored, Making } from "../doors.ts";
import { filleted } from "../forms.ts";
import { bar, circle, facing, type Gadget, inset, type Piece, place, type Point, rod, sheet, stud } from "../solid.ts";
import { spot } from "./calculator-parts.ts";
import { cells, detail, fitted, pen } from "./organiser-parts.ts";
import { casework } from "./palm-shell.ts";
import { body } from "./pocket-parts.ts";

const battery = filleted([
  [-7, 0, 4], [7, 0, 4], [19, 3.2, 9], [26.8, 10, 8],
  [26.8, 29.5, 2], [15, 33, 9], [5.8, 33.8, 2], [5.8, 35.5, 0.6],
  [-5.8, 35.5, 0.6], [-5.8, 33.8, 2], [-15, 33, 9], [-26.8, 29.5, 2],
  [-26.8, 10, 8], [-19, 3.2, 9],
], 3);

function batteryDoor(m: Organiser): Gadget {
  const outer = inset(battery, 0.36);
  return { pieces: [
    body(m.sides, outer, 0, 1.25, { back: 0.55, front: 0.35, steps: 2 }, place(), { plain: true, weight: 0.5 }),
    bar("case-dusk", 10.2, 3.6, 1.7, 0.6, place(0, 33, 0.25), { weight: 0.4 }, 1),
    bar(m.sides, 9.4, 2.1, 1.2, 0.55, place(0, 32.6, -0.55), detail, 1),
    ...[-1, 1].flatMap((s) => [
      bar(m.sides, 2, 15, 1.8, 0.5, place(s * 24.7, 18, 1.75), detail, 1),
      bar(m.sides, 7.2, 2.2, 2.5, 0.55, place(s * 11, 2.9, 1.7), detail, 1),
    ]),
  ] };
}

function cover(m: Organiser): Gadget {
  const lid = filleted([
    [-7, 0, 5], [7, 0, 5], [23, 4.8, 13], [31.7, 15, 11],
    [34.2, 32, 12], [34.2, 110.5, 2.8], [30, 113, 1.5],
    [-30, 113, 1.5], [-34.2, 110.5, 2.8], [-34.2, 32, 12],
    [-31.7, 15, 11], [-23, 4.8, 13],
  ], 4);
  const window = circle(11.8, 32, 0, 91.5);
  const pieces: Piece[] = [
    body(m.sides, lid, 0, 1.55, { front: 0.75, back: 0.5, holes: [window], steps: 2 }, place(), { weight: 0.85 }),
    body("case-dusk", circle(13.5, 32, 0, 91.5), 0.4, 1.9, {
      front: 0.55, holes: [window], steps: 2,
    }, place(), { weight: 0.45 }),
    body("case-dusk", inset(lid, 2.2), -0.18, 0.12, {
      back: 0.25, steps: 1, holes: [circle(14, 24, 0, 91.5)],
    }, place(), detail),
  ];
  for (const s of [-1, 1]) {
    pieces.push(
      bar(m.sides, 5.5, 3.5, 4.6, 0.9, place(s * 23, 112, -1.25), { weight: 0.45 }, 1),
      rod("case-dusk", 1.65, 7, place(s * 23, 112, -3.1, 0, 0, 90), { weight: 0.5 }, 14),
      stud("rubber", 1.45, 1.35, 0.35, facing.back(s * 26, 27, -0.18), detail, 10),
    );
  }
  return { pieces };
}

function stylus(m: Organiser): Gadget {
  const [, y] = stylusSeat(m);
  const length = m.height - y;
  const end = m.shape === "slim" ? "plastic-char" : "plastic-black";
  const shaft = m.shape === "slim" ? "alu-dark" : "organiser-graphite";
  const barrel = pen(length, 1.95, 14, shaft, end, 16);
  return { pieces: [
    ...barrel.pieces,
    bar(end, 3.3, 12, 1.55, 0.55, place(0, length - 6.4, -1.95), { weight: 0.45 }, 1),
  ] };
}

function rearParts(m: Organiser): Piece[] {
  return [
    ...cells(0, 27.5, -5.5, 51.5, 24),
    sheet("case-dusk", spot(0, 42, 48, 4.2, 1.4, 2), facing.back(0, 0, -5.5), detail),
    bar("case-ink", 9.5, 2.3, 4.8, 0.55, place(0, 45.8, -10.9), detail, 1),
    ...[-1, 1].flatMap((s) => [
      bar(m.sides, 3, 5, 3, 0.6, place(s * 23, 116, -1.9), detail, 1),
      sheet("hole", circle(1.4, 12), facing.back(s * 29.5, 13.6, -16.9), detail),
    ]),
  ];
}

function organiser(m: Organiser, state?: DeviceState): Doored {
  const opening = battery.map(([x, y]): Point => [x, y + 12]);
  const model: Doored = { pieces: casework(m, opening) };
  fitted(model, place(...stylusSeat(m)), stylus(m), "stylus", state);
  if (m.shape === "round") {
    model.pieces = [...model.pieces, ...rearParts(m)];
    fitted(model, place(0, 12, -17), batteryDoor(m), "battery", state, m.key);
    fitted(model, place(0, 4, 1.6), cover(m), "cover", state, m.key);
  }
  return model;
}

export const PALM_M: Record<string, Making> = {};
/** What comes off them: had on its own too, but no device of the list. */
export const PALM_M_PARTS: Record<string, Making> = {};
for (const m of ORGANISERS) {
  PALM_M[m.key] = (_lay, state) => organiser(m, state);
  PALM_M_PARTS[`${m.key}-stylus`] = () => stylus(m);
  if (m.shape === "round") {
    PALM_M_PARTS[`${m.key}-cover`] = () => cover(m);
    PALM_M_PARTS[`${m.key}-battery-door`] = () => batteryDoor(m);
  }
}
