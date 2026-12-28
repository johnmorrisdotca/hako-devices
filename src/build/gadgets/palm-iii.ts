// The first monochrome Palm III, 1998, 81 × 18 × 119 mm. The curves are
// ours, from the proportions in the Old Organizers photographs. The hinge
// stops, button travel, battery lift and pen dimensions are estimates.
import type { DeviceState } from "../../moving.ts";
import { loadCells } from "./bays.ts";
import { doorOf, type Doored, opens } from "../doors.ts";
import { filleted } from "../forms.ts";
import type { Vec3 } from "../kit.ts";
import type { Lay } from "../placing.ts";
import { bar, circle, facing, type Gadget, inset, type Piece, place, type Point, rod, roundRect, sheet, skin, softNormals, solid, stud, surface } from "../solid.ts";
import { spot } from "./calculator-parts.ts";
import { plate } from "./flat-shell.ts";
import { buttons, cap, contacts, detail, digitizer, fitted, pen } from "./organiser-parts.ts";
import { body, crossScrew, eased, onLeft, onRight } from "./pocket-parts.ts";

const key = "palm-iii";
const shell = "plastic-charcoal";
const back = -14.5;
const sides = [
  [-35, 0, 2.5], [35, 0, 2.5], [38.9, 17, 6], [40.1, 36, 8],
  [40.5, 74, 8], [40.1, 113, 4], [39.7, 119, 2.8], [-39.7, 119, 2.8],
  [-40.1, 113, 4], [-40.5, 74, 8], [-40.1, 36, 8], [-38.9, 17, 6],
] as const;
const outline = filleted(sides, 5);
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

const bow = (x: number) => 1.05 * (1 - (x / 39.6) ** 2);

/** The lid bows across its width. The last few millimetres curve back over the foot. */
function lid(): Piece {
  const stations = [
    [0, 33, -1.6], [0.5, 34.5, -1.2], [2, 35.4, -0.7], [6, 36.3, -0.2],
    [16, 38, 0], [38, 39.3, 0], [68, 39.6, 0], [98, 39.3, 0],
    [111, 39.2, 0], [115, 39.2, 0], [117, 38.7, 0], [118, 37.5, 0],
  ];
  const sections = stations.map(([y, half, drop]) => {
    const face = (x: number): Vec3 => [x * half, y, drop + bow(x * half)];
    const row = Array.from({ length: 13 }, (_, i) => face(i / 6 - 1));
    return [...row, ...row.slice().reverse().map(([x, y, z]): Vec3 => [x, y, z + 1.1])];
  });
  return solid(shell, skin(sections), place(), { weight: 0.85, crease: 32 });
}

/** Two cheeks on the upper corners carry the hinge pins. */
export function palmCover(): Gadget {
  const arm = filleted([[10, 109, 2], [10, 116, 2.4], [7.5, 118, 1.8], [-1.2, 118, 1], [-1.4, 95, 1], [-0.2, 77, 1], [2, 95, 6]], 4);
  return { pieces: [
    lid(),
    solid("case-dusk", surface([96.5, 61.5].map((y) => Array.from({ length: 13 }, (_, i): Vec3 => {
      const x = (i - 6) * 28 / 6;
      return [x, y, bow(x) - 0.08];
    }))), place(), { weight: 0.4 }),
    ...[-1, 1].flatMap((s) => [
      body(shell, s > 0 ? arm : arm.map(([x, y]) => [-x, y] as const).reverse(), 39, 40.6, { front: 0.35, back: 0.35 }, place(0, 0, 0, 0, 90 * s, 0), { weight: 0.55 }),
      rod("case-dusk", 1.6, 3.5, place(s * 38.5, 112, -7.5, 0, 0, 90), { weight: 0.45 }, 18),
      stud("rubber", 1.5, 0.6, 0.25, facing.back(s * 30.5, 6, bow(30.5) - 0.2), { weight: 0.35 }, 16),
    ]),
  ] };
}

/** Round off the bottom of the case, bringing the front and back towards the seam. */
function tapered(face: ReturnType<typeof eased>): ReturnType<typeof eased> {
  const points = face.getAttribute("position");
  for (let i = 0; i < points.count; i++) {
    const y = points.getY(i);
    const z = points.getZ(i);
    const foot = Math.max(0, 1 - y / 12) ** 2;
    const end = Math.max(0, (y - 110) / 9) ** 2;
    points.setZ(i, z + (z + 7.2) * (-0.36 * foot - 0.13 * end));
  }
  return softNormals(face, 0.75);
}

function front(): Piece[] {
  const wells = centres.map(([x, y]) => circle(5.45, 24, x, y));
  const power = spot(-34.2, 14, 5.2, 10.6, 0.45, 2);
  const pad = place(0, 12.9, -0.55);
  return [
    solid(shell, tapered(eased(outline, -6.9, 0, {
      front: 2.1, square: ([x, y]) => x < -36 && y < 24, holes: [glass, ...wells, power],
    })), place(), { weight: 0.85, only: "mesh" }),
    sheet(shell, outline, place(), { holes: [inset(glass, 0.6)], only: "drawing", weight: 0.85 }),
    body("case-dusk", outline, -8.3, -6.9, {}, place(), detail),
    ...[...wells, power].map((well) => sheet("hole", well, place(0, 0, -1.05), detail)),
    ...digitizer(place(0, 26, -0.7), 60.8, 20, "palm-lcd", "palm-pad", true),
    ...buttons(place(0, 0, -0.95), centres, 8.85, cap("plastic-grey", 2.05, 0.5, 4.4), [
      { name: "power", x: -34.2, y: 14, w: 4.4, h: 9.8, kind: "power" },
    ], { power: cap("pilot-green", 1.9, 0.55, 0.5) }),
    sheet("hole", rocker, place(0, 12.9, 0), detail),
    body("plastic-grey", rocker, 0, 2.1, { front: 0.7 }, pad, { weight: 0.55, press: { names: ["up", "down"], travel: 0.65 } }),
    ...[-1, 1].map((s) => sheet("console-mist", [[-1.6, 0], [1.6, 0], [0, 2.1]], place(0, 12.9 + s * 4.3, 1.56, 0, 0, s < 0 ? 180 : 0), { ...detail, press: { names: ["up", "down"], travel: 0.65 } })),
    ...[-1, 1].map((s) => sheet("hole", circle(1.85, 20), s < 0 ? onLeft(-40, 113, -6) : onRight(40, 113, -6), { weight: 0.45 })),
  ];
}

/** The contrast wheel turns in the plane of the display. Only its toothed rim
 * shows through the cut-out in the left side of the rear shell. */
function contrast(): Piece[] {
  const rim = circle(7.6, 96).map(([x, y], i): Point => i % 3 === 0 ? [x * 0.96, y * 0.96] : [x, y]);
  return [
    body("case-dusk", rim, -12.3, -9.9, { front: 0.15, back: 0.15, steps: 1 }, place(-33, 56), {
      line: eased(circle(7.6, 24), -12.3, -9.9), weight: 0.4,
    }),
    stud("steel", 0.9, 0.6, 0.18, facing.back(-33, 56, -12.3), detail, 12),
  ];
}

function rear(): Piece[] {
  const battery = plate(-25.1, 15.7, 25.1, 40.9, 1.8, 3);
  const rim = filleted([
    [-35, 0, 2.5], [-11.5, 0], [-11.5, 15.5], [11.5, 15.5], [11.5, 0],
    [35, 0, 2.5], [38.9, 17, 6], [40.1, 36, 8],
    [40.5, 74, 8], [40.1, 113], [39.7, 119], [37.2, 119], [37.2, 15],
    [31.6, 15], [31.6, 119], [-39.7, 119, 2.8], [-40.1, 113, 4],
    [-40.5, 74, 8], [-40.4, 61.5], [-37.2, 61.5, 1.6], [-37.2, 50.5, 1.6],
    [-40.3, 50.5], [-40.1, 36, 8], [-38.9, 17, 6],
  ], 5);
  const batteryFloor = facing.back(0, 28.3, -9.2);
  return [
    solid(shell, tapered(eased(rim, back, -8.3, {
      back: 3.2, square: ([x, y]) => x > 30 || y > 117 || (x < -36 && y > 49 && y < 62) || (Math.abs(x) <= 11.5 && y <= 15.5), holes: [battery],
    })), place(), { line: tapered(eased(outline, back, 0, { ends: [true, false] })), weight: 0.8 }),
    body("case-dusk", plate(-40.2, 50.5, -37.1, 61.5, 1.5), back, -12.8, { back: 0.65 }, place(), detail),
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
    body("case-dusk", plate(-11.5, 0, 11.5, 15.5), -12.4, -8.3, { back: 0.5 }, place(), detail),
    ...[-1, 1].map((s) => bar("case-dusk", 3.4, 14.8, 2.8, 0.6, place(s * 13, 7.4, -13.7), detail, 1)),
    ...contacts(facing.back(0, 4, -12.46), 10, 1.95, 5.4),
  ];
}

export function palmIII(_lay?: Lay, state?: DeviceState): Doored {
  const model: Doored = { pieces: [...front(), ...rear()] };
  fitted(model, place(34.4, 15, -10.8), palmStylus(), "stylus", state);
  fitted(model, place(0, 16, back), palmDoor(), "battery", state, key);
  loadCells(model, key, state);
  fitted(model, place(0, 1, 1.5), palmCover(), "cover", state, key);
  const shutter = body(shell, plate(-11.2, 0.3, 11.2, 7.7, 0.5, 2), -14.6, -13.4, { back: 0.2 }, place(), { weight: 0.45 });
  for (const [name, pieces] of [["port", [shutter]], ["contrast", contrast()]] as const) {
    if (opens(state, name)) model.doors = [...(model.doors ?? []), doorOf(key, name, state, { pieces })];
    else model.pieces = [...model.pieces, ...pieces];
  }
  return model;
}
