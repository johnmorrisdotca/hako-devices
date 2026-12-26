// Original MessagePad H1000, 1993. Smithsonian overall size 114 × 24 × 182 mm.
// Apple TIL 12790 gives 114.3 × 19.05 × 184.75 mm. The front follows the
// Smithsonian photograph. The chin depth, pen length and switch travel are estimates.
import type { DeviceState } from "../../moving.ts";
import type { Doored } from "../doors.ts";
import { filleted, heightAt } from "../forms.ts";
import type { Vec3 } from "../kit.ts";
import type { Lay } from "../placing.ts";
import { bar, circle, facing, type Gadget, inset, type Piece, place, type Point, rod, roundRect, sheet, skin, softNormals, solid, stud, turned } from "../solid.ts";
import { flats, spot, strokes } from "./calculator-parts.ts";
import { plate } from "./flat-shell.ts";
import { detail, fitted } from "./organiser-parts.ts";
import { body, crossScrew, eased, upright } from "./pocket-parts.ts";

const key = "messagepad-original-model";
const shell = "newton-shell";
const back = -17;
const height = 182;
const sides = [
  [45.5, 0, 3.3], [48.5, 34, 20], [48.5, height, 3.6],
  [-57, height, 3.6], [-57, 34, 20], [-54, 0, 3.3],
] as const;
const outline = filleted(sides, 5);
const side = filleted([
  [45.5, 0, 3.3], [46, 4], [39, 4], [39, 33], [48.4, 33], ...sides.slice(1),
], 5);
const tray = plate(-45, 2.5, 16, 33.5, 1.1, 3);
const display = plate(-43, 51, 33, height - 13.25, 0.65, 2);
const speaker = [-1, 0, 1].flatMap((row) => [-2, -1, 0, 1, 2].map((col) =>
  circle(0.99 - Math.abs(col) * 0.09 - Math.abs(row) * 0.06, 12, 22 + 3.6 * col, 17 + 5 * row),
));

// The lower edge of the screen is straight. The face rolls up from the
// recessed crescent, over the cells and back down to the bottom seam.
const arc: Point[] = Array.from({ length: 25 }, (_, i) => {
  const t = (i - 12) / 12;
  return [-5 + 38 * t, 40.6 + t * t * 10.4];
});
const opening: Point[] = [...arc, [33, height - 13.25], [-43, height - 13.25]];
const profile: Point[] = [
  [0, 0.3], [0.6, 1.9], [2.4, 3.35], [5, 4.23], [9, 4.55],
  [26, 4.55], [30, 4.3], [34, 3.9], [37, 3.25], [40, 2.45], [46, 0.55], [51, 0],
];

/** Horizontal sections keep the face smooth all the way across the chin.
 * The grille goes through the short, level run between the two curves. */
function chin(): Piece[] {
  const rim = ([y, z]: Point): Vec3[] => {
    const half = 49.8 + 3 * Math.min(y / 34, 1);
    const width = 2 * half;
    const inside = Math.min(3.45, z - 0.45);
    return roundRect(width, z - inside, 0.42, 3).map(([x, d]) => [x - 4.3, y, d + (z + inside) / 2]);
  };
  const sections = profile.slice(0, -2).map(rim);
  const grille = [[-54.9, 9], [46.3, 9], [47.8, 26], [-56.4, 26]] as const;
  const frame = eased(plate(-54, 0, 45.5, 40, 1.4), -3.4, 3.45, { holes: [tray] });
  const points = frame.getAttribute("position");
  for (let i = 0; i < points.count; i++) {
    if (points.getZ(i) > 0) points.setZ(i, Math.min(3.45, heightAt(profile, points.getY(i)) - 0.3));
  }
  return [
    solid(shell, skin(sections.slice(0, 5)), place(), detail),
    solid(shell, skin(sections.slice(5)), place(), detail),
    body(shell, grille, 3.45, 4.55, { front: 0.42, holes: speaker }, place(), detail),
    solid(shell, softNormals(frame, 0.8), place(), detail),
    solid(shell, skin(sections), place(), { only: "drawing", weight: 0, plain: true }),
    flats("hole", speaker, place(0, 0, 3.8), detail),
    flats("hole", speaker, place(0, 0, 4.6), { tint: true, weight: 0, only: "drawing" }),
  ];
}

function front(): Piece[] {
  const strip = place(-5, 51.2, -2.25);
  const arrow: Point[] = [[-2, 2], [0, 4], [2, 2], [0.9, 2], [0.9, 0.6], [-0.9, 0.6], [-0.9, 2]];
  const face = filleted([[48.5, 40], [48.5, 46], [48.5, 51], ...sides.slice(2, 4), [-57, 51], [-57, 46], [-57, 40]], 5);
  const upper = eased(face, -3.4, 0, { front: 1.6, square: ([, y]) => y < 52, holes: [opening] });
  const points = upper.getAttribute("position");
  for (let i = 0; i < points.count; i++) {
    const y = points.getY(i);
    if (y < 51 && points.getZ(i) === 0) points.setZ(i, heightAt(profile, y));
  }
  return [
    solid(shell, softNormals(upper, 0.8), place(), detail),
    sheet(shell, outline, place(), { holes: [inset(opening, 1.55)], weight: 0.8, only: "drawing" }),
    ...chin(),
    body("case-dusk", side, -9, -3.4, { holes: [tray] }, place(), detail),
    sheet("case-dusk", opening, place(0, 0, -2.55), { tint: true, weight: 0 }),
    sheet("lcd-dark", display, place(0, 0, -2.45), { tint: true, weight: 0.35 }),
    sheet("newton-lcd", plate(-42.5, 65.4, 32.5, height - 13.65, 0.45, 2), place(0, 0, -2.25), { tint: true, weight: 0 }),
    sheet("newton-strip", plate(-37.5, 0, 37.5, 14.1, 0.5, 2), strip, { tint: true, weight: 0 }),
    flats("lcd-dark", [arrow, arrow.map(([x, y]): Point => [-x, 14 - y]), circle(1, 10, 0, 7)], strip, { tint: true, lift: 0.16 }),
    strokes("lcd-dark", [-31, -20, -9, 9, 20, 31].map((x) => [[x - 3, 4], [x + 3, 4]]), 0.55, strip, { tint: true }, 0.18),
  ];
}

/** Flattened pen with a narrow writing point and a band of ribs near the cap. */
export function messagePadPen(): Gadget {
  const end = roundRect(7.3, 6.3, 2.8, 4);
  return { pieces: [
    turned("case-dusk", [[0.32, 0], [0.55, 0.6], [0.65, 2.4], [2.6, 6.5], [3.05, 10]], place(), { weight: 0.5 }, 16, 10),
    upright("plastic-char", end, 9.8, 122.1, { front: 0.35, back: 0.45 }, { weight: 0.55 }),
    upright("case-dusk", roundRect(6.8, 5.8, 2.6, 3), 122.1, 123.4, {}, detail),
    upright("plastic-char", end, 123.4, 135.5, { front: 0.65 }, { weight: 0.5 }),
    ...Array.from({ length: 6 }, (_, i) => upright("case-dusk", roundRect(7.42, 6.35, 2.9, 3), 108 + i * 1.8, 108.65 + i * 1.8, {}, detail)),
  ] };
}

/** The open top of the pen channel slopes away from the barrel. */
function channel(): Piece[] {
  const wall = filleted([[48, 36], [54, 46, 10], [57, 59, 13], [57, 140, 1.8], [53.4, 147, 6], [50, 159, 16], [48, 176]], 4);
  const rim = filleted([[48, 36], [54, 46, 10], [57, 59, 13], [57, 140, 1.8], [56.1, 141], [56.1, 60, 11], [53.3, 47, 8], [48, 40]], 4);
  return [
    body(shell, wall, -5.1, -1.1, { front: 1.6, square: ([x]) => x <= 48.5 }, place(), { weight: 0.55 }),
    body(shell, wall, -15.9, -11.9, { back: 1.6, square: ([x]) => x <= 48.5 }, place(), { weight: 0.45 }),
    body(shell, rim, -12.4, -4.6, {}, place(), { weight: 0.4 }),
    body(shell, filleted([[48, 36], [54, 46, 10], [56, 54, 3], [48, 54]], 4), -12.3, -4.7, {}, place(), detail),
    bar("case-dusk", 0.9, 102, 6.9, 0.4, place(48.8, 95, -8.5), detail),
  ];
}

export function messagePadDoor(): Gadget {
  const cover = filleted([[-32.5, 0, 0.9], [32.5, 0, 0.9], [32.5, 73.6, 1.2], [-32.5, 73.6, 1.2]], 3);
  return { pieces: [
    body(shell, cover, 0, 1.9, { back: 0.55 }, place(), { weight: 0, plain: true }),
    ...[0, 1, 2, 3].map((i) => bar("plastic-grey", 9.8 - i * 0.55, 0.72, 0.55, 0.22, place(0, 14 + i * 2.3, -0.12), detail, 1)),
    stud("case-dusk", 1.7, 2.05, 0.55, facing.back(-24.5, 12, 0), detail, 14),
    ...[-1, 1].map((s) => bar("case-dusk", 1.1, 69, 1.3, 0.25, place(s * 31.5, 36.5, 2.3), detail, 1)),
    ...[-1, 1].map((s) => bar("case-dusk", 6, 3.5, 1.6, 0.3, place(s * 23, 69, 2.5), detail, 1)),
  ] };
}

/** The two pairs of AAA cells sit one behind the other. The outer pair is
 * visible under the retaining strip, with a second pair on the reverse. */
export function messagePadPack(): Gadget {
  const rows = [8.2, 20.8];
  const cells = [4.5, 13.3].flatMap((z) => rows.flatMap((y) => [
    rod("console-night", 4.25, 43, place(0, y, z, 0, 0, 90), { weight: 0.45, tint: true }, 20),
    rod("steel", 1.85, 1.4, place(22.2, y, z, 0, 0, 90), { weight: 0.3, tint: true }, 12),
    rod("steel", 3.8, 0.35, place(-21.6, y, z, 0, 0, 90), { weight: 0.3, tint: true }, 12),
  ]));
  return { pieces: [
    // The backing and the narrow rails wrap the two layers on their edges.
    body("case-dusk", plate(-29.6, 0, 29.6, 29, 1.1, 3), 8.78, 9.02, {}, place(), { weight: 0.4, plain: true }),
    ...cells,
    bar("alu-dark", 31, 27, 0.65, 0.25, place(0, 14.5, -0.1), { weight: 0.45, tint: true }, 1),
    ...[-1, 1].flatMap((s) => [
      bar("case-ink", 6.6, 29, 17.6, 0.6, place(s * 26.3, 14.5, 8.8), { weight: 0.45 }, 2),
      bar("case-ink", 46, 2.8, 17.6, 0.5, place(0, 14.5 + s * 13, 8.8), { weight: 0.45 }, 1),
      ...rows.map((y) => bar("steel", 3.4, 5.6, 0.55, 0.16, place(s * 27.5, y, -0.25), detail, 1)),
    ]),
    flats("gold", [spot(26, 5, 3, 4), spot(26, -5, 3, 4)], facing.back(0, 14.5, 0), { ...detail, lift: 0.7 }),
  ] };
}

/** Lower right edge. The narrow tongue stays at the foot when the shield lifts. */
export function messagePadPorts(): Gadget {
  const shape = plate(-6.4, 0, 6.4, 27, [1.4, 4.4, 4.4, 1.4], 3);
  return { pieces: [
    body("plastic-charcoal", shape, -0.8, 1.9, { front: 0.65 }, place(), { weight: 0.42 }),
    bar("case-dusk", 10.8, 1.4, 0.6, 0.22, place(0, 10, 1.95), detail, 1),
    ...[5, 19].map((y) => stud("case-dusk", 3.6, 1.4, 0.4, facing.back(0, y, -0.75), detail, 14)),
  ] };
}

function sockets(): Piece[] {
  const serial = facing.right(39, 24, -9.7);
  const power = facing.right(39, 10.2, -9.7);
  const mouths = [circle(5.6, 24, 0, 24), circle(3.7, 20, 0, 10.2)];
  return [
    body(shell, plate(-7.3, 4, 6.3, 33, 0.35, 2), 0, 5.5, { holes: mouths }, facing.right(39, 0, -9.7), detail),
    sheet("hole", circle(5.6, 24), serial, { ...detail, lift: 0.02 }),
    body("alu-dark", circle(5.6, 24), 0, 5, { holes: [circle(4.75, 24)] }, serial, detail),
    sheet("hole", circle(4.75, 24), serial, { ...detail, lift: 0.6 }),
    flats("steel", [[-2.3, 1.7], [0, 2.5], [2.3, 1.7], [-2.3, -0.4], [0, -0.4], [2.3, -0.4], [-1.2, -2.2], [1.2, -2.2]].map(([x, y]) => circle(0.39, 8, x, y)), serial, { ...detail, lift: 0.67 }),
    sheet("hole", circle(3.7, 20), power, { ...detail, lift: 0.02 }),
    stud("steel", 0.9, 4.6, 0.2, power, detail, 10),
  ];
}

function edges(): Piece[] {
  const slot = facing.top(-9, height, -10.4);
  const switchAt = facing.left(-57, 72, -8.5);
  const power = { names: ["power"], travel: 2.9 };
  return [
    sheet("hole", roundRect(56.2, 5.6, 0.55, 2), slot, { weight: 0.45 }),
    bar("plastic-charcoal", 52.4, 2.7, 0.7, 0.18, facing.top(-8, height, -10.4), detail, 1),
    sheet("black-glass", roundRect(24, 9.5, 0.55, 2), facing.top(33, height, -9.7), { weight: 0.42 }),
    ...crossScrew(facing.top(-47, height, -12), 1.5),
    bar("alu-dark", 3.1, 4.2, 3.2, 0.45, facing.top(-39, height + 0.3, -10.6), { weight: 0.48, tint: true, press: { names: ["eject"], travel: 1.5 } }, 1),
    bar("plastic-grey", 3.25, 11, 13.5, 0.45, place(-55.75, height - 11, -7.8), { weight: 0.42 }, 2),
    sheet("hole", roundRect(7, 16, 1.1, 2), switchAt, { weight: 0.4 }),
    bar("plastic-grey", 2.1, 6.8, 9.5, 0.55, place(-57.45, 73.8, -8.5, -90), { weight: 0.42, press: power }, 1),
    ...[0, 1, 2, 3].map((i) => bar("case-dusk", 0.47, 6.3, 0.7, 0.15, place(-58.55, 71.5 + i * 1.5, -8.5, -90), { ...detail, press: power }, 1)),
    ...sockets(),
  ];
}

function bay(): Piece[] {
  const floor = facing.back(-14.5, 37, -9);
  const panel = facing.back(-14.5, 53.5, -13);
  const coin = facing.back(-30.5, 56, -13);
  const reset = facing.back(7.5, 56, -13);
  return [
    sheet("hole", roundRect(65.5, 73.8, 0.35, 1), floor, { ...detail, holes: [spot(0, -19, 61, 31, 1.1, 3)] }),
    body("case-dusk", plate(-31, -19.5, 31, 19.5, 0.8, 2), 0, 4, {}, facing.back(-14.5, 53.5, -9), detail),
    sheet("plastic-charcoal", roundRect(23, 12, 0.7, 2), facing.back(-8.5, 55.5, -13), detail),
    sheet("hole", roundRect(14.4, 7.7, 0.3, 1), facing.back(-8, 40.5, -13), detail),
    bar("newton-latch", 1.3, 6.5, 7, 0.25, place(-8, 40.5, -13, 0, 90), { ...detail, press: { names: ["battery-lock"], travel: 3.2 } }, 1),
    sheet("hole", circle(11.8, 20), coin, detail),
    stud("alu-dark", 10.1, 0.56, 0.14, coin, detail, 20),
    bar("steel", 8.2, 2.1, 0.7, 0.2, facing.back(-30.5, 56, -13.5), detail, 1),
    sheet("hole", circle(2.3, 12), reset, detail),
    stud("plastic-grey", 1.1, 0.9, 0.15, reset, { ...detail, press: { names: ["reset"], travel: 0.55 } }, 10),
    ...[-1, 1].flatMap((s) => [
      ...crossScrew(facing.back(-14.5 + 28 * s, 70, -13), 1.45),
      ...crossScrew(facing.back(-14.5 + 28 * s, 36.7, -13), 1.45),
      bar("case-ink", 1.8, 27, 4.8, 0.3, facing.back(-14.5 + 31 * s, 18.5, -11.4), detail, 1),
      ...[0, 1, 2].map((i) => stud("steel", 2.9 - 0.4 * i, 0.75, 0.2, facing.right(-44.9 + i * 0.7, 18.5 + 6.5 * s, -8.5), detail, 10)),
    ]),
    sheet("newton-latch", circle(1.9, 10), facing.back(-30.5, 44.2, -13), detail),
    bar("case-dusk", 61, 1.2, 6.1, 0.25, place(-14.5, 1.1, -11.9), detail, 1),
    bar("steel", 7, 1.6, 2.3, 0.2, panel.clone().multiply(place(0, 18, 0.6)), detail, 1),
  ];
}

function rear(): Piece[] {
  const opening = filleted([sides[0], [46, 4], [39, 4], [39, 33], [48.4, 33], ...sides.slice(1), [-47.25, 0], [-47.25, 74, 1.3], [18.25, 74, 1.3], [18.25, 0]], 4);
  const lip = filleted([[-49, height - 8.75], [-5, height - 10.25, 280], [39, height - 8.75], [39, height - 0.15, 2.7], [-49, height - 0.15, 2.7]], 5);
  return [
    body(shell, opening, back, -9, { back: 1.75, square: ([x, y]) => y < 75 && x >= -47.25 && x <= 18.25 }, place(), { line: eased(outline, back, 0, { ends: [true, false] }), weight: 0.7 }),
    body("plastic-charcoal", lip, -18.2, -16.8, { back: 0.65 }, place(), detail),
    ...[-1, 1].map((s) => stud("case-dusk", 1.45, 0.85, 0.45, facing.back(-5 + s * 34, height - 4.75, -18.2), detail, 14)),
    stud("case-dusk", 1.7, 2.05, 0.55, facing.back(34, 12, back), detail, 14),
    ...[69, 166].flatMap((y) => crossScrew(facing.back(44, y, back), 1.6)),
    sheet("plastic-grey", circle(4.7, 18), facing.back(-5, 89, back), detail),
    ...crossScrew(facing.back(-5, 89, back - 0.1), 2.9),
    ...bay(),
  ];
}

export function messagePad(_lay?: Lay, state?: DeviceState): Doored {
  const model: Doored = { pieces: [...front(), ...channel(), ...edges(), ...rear()] };
  fitted(model, place(52.6, 45, -8.5), messagePadPen(), "stylus", state);
  // The holder lies behind the opaque chin in the front-facing drawing.
  const pack = messagePadPack();
  fitted(model, place(-14.5, 4, -14.4), { pieces: pack.pieces.map((p) => ({ ...p, ...detail })) }, "pack", state);
  fitted(model, place(-14.5, 0, back), messagePadDoor(), "battery", state, key);
  fitted(model, facing.right(46.5, 5, -8.5), messagePadPorts(), "ports", state, key);
  return model;
}
