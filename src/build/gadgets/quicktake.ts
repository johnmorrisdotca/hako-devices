// The original 100, 1994. Dimensions and control layout from the
// Macintosh guide, pp. 3, 5, 10, 12 and 55. The saved photographs
// give the proportions of the grip and the openings.
import { port } from "../ports.ts";
import { CubicBezierCurve, Vector2 } from "three";
import { type DeviceState, openOf } from "../../moving.ts";
import { cells, hatchPivot } from "../../quicktake-moving.ts";
import { doorOf, type Doored, opens } from "../doors.ts";
import { cellAlong } from "./batteries.ts";
import { heightAt } from "../forms.ts";
import type { Vec3 } from "../kit.ts";
import type { Lay } from "../placing.ts";
import { loadCells } from "./bays.ts";
import { bar, circle, facing, type Gadget, inset, type Piece, place, type Point, roundRect, sheet, solid, stud, surface, turned } from "../solid.ts";
import { flats, spot, strokes } from "./calculator-parts.ts";
import { written } from "./calculator-letters.ts";
import { layer, plate } from "./flat-shell.ts";
import { detail, fitted } from "./organiser-parts.ts";
import { body, crossScrew } from "./pocket-parts.ts";
import { tub } from "./usb-parts.ts";

const key = "apple-quicktake-100";
const shell = "plastic-charcoal";
const shade = "plastic-char";
const dark = "plastic-char";
const fine = { plain: true, weight: 0.6 };
const main = { plain: true, weight: 1.45 };
const nose = 66.8;
const heel = -72.3;
const f = facing.front;
const rear = facing.back;
const top = facing.top;
const bottom = facing.bottom;
const side = facing.right;

// The rounded grip has a full semicircular end. The bridge slopes
// towards the squared-off side with its own smaller corner radii.
function arc(x: number, y: number, r: number, a: number, b: number, count: number): Point[] {
  return Array.from({ length: count + 1 }, (_, i): Point => {
    const t = a + (b - a) * i / count;
    return [x + r * Math.cos(t), y + r * Math.sin(t)];
  });
}
const curve = (a: Point, b: Point, c: Point, d: Point, n = 6): Point[] =>
  new CubicBezierCurve(new Vector2(...a), new Vector2(...b), new Vector2(...c), new Vector2(...d))
    .getPoints(n).slice(1).map(({ x, y }) => [x, y]);
const grip = arc(-40, 27.5, 27.5, Math.PI / 2, Math.PI * 1.5, 12);
const ridge: Point[] = [[0, 51.5], ...curve([0, 51.5], [-14, 52], [-23, 55], [-40, 55], 6)];
const base: Point[] = [
  [-40, 0], [50, 0], ...curve([50, 0], [57, 0], [59, 5], [61, 8], 4),
  [63, 8], ...curve([63, 8], [67, 11], [67.5, 20], [67.5, 27.5], 4),
  ...curve([67.5, 27.5], [67.5, 43], [66, 49], [60, 50.5], 5),
  ...ridge,
  ...grip.slice(1, -1),
];
const lower = grip.slice(6);
const socketCut: Point[] = [[63, 8], [64, 12.5], [60, 12.5], [60, 31.5], [67.4, 31.5]];
const cut = base.flatMap(([x, y]): Point[] => {
  if (x === 63 && y === 8) return socketCut;
  if (x > 63 && y < 31.5) return [];
  return [[x, y]];
});
const opening: Point[] = [
  [-33, 0], [50, 0], ...cut.slice(2, cut.findIndex(([x]) => x < -50)),
  ...arc(-40, 27.5, 27.5, 0.65 * Math.PI, Math.PI, 7),
  [-63, 27.5], [-63, 41], [-31.6, 41], [-31.6, 3], [-33, 2.4],
];
const lip = plate(-26, 13, 26, 30.5, 1, 3);

function housing(model: string): Piece[] {
  const front = body(shell, base, 27.5, nose, { front: 2.6, steps: 2, smooth: 0.6 }, place(), main);
  const back = body(shell, base, heel, -40.5, { back: 3.7, steps: 2, smooth: 0.6 }, place(), main);
  const middle = body(shell, opening, -40.5, 18.5, { smooth: 0.6 }, place(), main);
  const end = body(shell, cut, 18.5, 27.5, { smooth: 0.6 }, place(), main);
  const fore = inset(base, 2.3);
  const aft = inset(base, 3.6);
  return [
    front, back, middle, end,
    // Each end plate is inset just inside the moulding.
    body(shell, fore, nose - 0.4, nose + 0.4, { front: 0.35, steps: 1 }, place(), fine),
    body(shell, aft, heel - 0.85, heel + 0.1, { back: 0.42, steps: 1 }, place(), { ...fine, weight: 0.85 }),
    ...[-1, 1].map(s => sheet("hole", roundRect(41, 0.32, 0), side(67.47, 27.5, s * 47), detail)),
    ...[-1, 1].map(s => sheet("hole", roundRect(42, 0.32, 0), facing.left(-67.47, 27.5, s * 43 - 8), detail)),
    // A shallow step along the top separates the broad grip from the bridge.
    ...bridge(model),
    ...[-49, -24, 1, 26, 51].map(z => {
      const groove = plate(-0.36, -9, 0.36, 9, 0.3, 2);
      return sheet(shade, groove, place(-58.2, 48.1, z, -90, 0, -42), { ...fine, weight: 0.25, only: "mesh" });
    }),
    ...crossScrew(bottom(59, 8.1, 59), 1.3),
    ...crossScrew(bottom(0, 0, 14), 1.4),
  ];
}

// Follow the rise of the grip across the top, with the dark join
// curving away from the shutter as it approaches the front.
function bridge(model: string): Piece[] {
  const points: Point[] = [[-8, 61], ...curve([-8, 61], [-9, 20], [-18, -31], [-29, -64], 14)];
  const edge = (offset: number) => points.map(([x, z]): Vec3 => [x + offset, heightAt(ridge, x + offset) + 0.06, -z]);
  const mesh = surface([edge(-0.3), edge(0.3)]);
  // the model word on the top, read from the back of the camera
  const word = strokes("key-chalk", written(model, 4.4), 0.55, top(25, 51.55, 44).multiply(place(0, 0, 0, 0, 0, 180)), { weight: 0.25, only: "mesh" }, 0.05);
  return [solid(shade, mesh, place(), { ...fine, weight: 0.3, only: "mesh" }), word];
}

// Controls on the raised edge of the grip and on the rear panel.
function shutter(): Piece[] {
  const profile: Point[] = [[0, -16], [0, 16], ...curve([0, 16], [-15, 16], [-15, -16], [0, -16], 10)];
  const at = place(-10.5, heightAt(ridge, -10.5) - 0.1, -34, -90, 6, 0);
  const cap = body(dark, profile, 0, 2.4, { front: 0.7, steps: 2 }, at, {
    ...fine, press: { names: ["shutter"], travel: 1.2 },
  });
  return [
    sheet("hole", inset(profile, -0.45), at, { weight: 0.35 }),
    cap,
    sheet("button-red", roundRect(3.4, 5.2, 1.4, 3), top(17, 51.4, 63), { ...fine, tint: true }),
  ];
}

function lens(): Piece[] {
  const at = f(-30, 30, 67.2);
  const ring = (r: number, depth: number, mat: "plastic-char" | "hole" | "front-glass" | "lens-grey") =>
    stud(mat, r, depth, 0, at, { ...fine, weight: 0.38 }, 14);
  const sensor = (y: number, r: number) => [
    stud(shade, r + 1, 1, 0.3, f(18, y, 67.1), { ...fine, only: "mesh" }, 12),
    sheet("hole", circle(r, 16), f(18, y, 68.2), { weight: 0.3 }),
    sheet("lens-grey", circle(r * 0.6, 12), f(18, y, 68.3), detail),
  ];
  const lamp = f(45, 29.5, 70.4);
  const face = roundRect(27, 18.6, 2.2, 3);
  return [
    sheet(shade, circle(12.3, 18), f(-4, 30, 67.25), { weight: 0.35 }),
    ring(11, 0.35, dark), ring(10.5, 0.5, "hole"), ring(9.7, 0.65, "lens-grey"),
    ring(9, 0.78, dark), ring(8.1, 0.85, "front-glass"),
    sheet("lens-grey", circle(1.8, 14), f(-31.5, 31, 68.05), { ...detail, lift: 0.03 }),
    ...sensor(30, 5.3), ...sensor(18, 2.1), ...sensor(42, 2.1),
    body(shell, plate(30, 10, 64, 49.5, [10, 7, 3, 3], 4), 66.3, 71, { front: 2.1, steps: 2 }, place(), fine),
    sheet("alu-dark", face, lamp, { ...fine, lift: 0.64 }),
    sheet("pale-glass", inset(face, 1.25), lamp, { ...fine, lift: 0.78 }),
    flats("steel", Array.from({ length: 13 }, (_, i) => spot(i * 1.85 - 11, 0, 0.65, 15.5)), lamp, { ...detail, lift: 0.85, only: "mesh" }),
    sheet("band-grey", roundRect(18, 3.7, 0.7, 1), lamp, { ...detail, lift: 0.94 }),
  ];
}

// The aperture travels from the blind recess to the camera lens.
// The lower edge steps around the pair of light-meter windows.
function lensCover(): Gadget {
  const plate: Point[] = [
    [-21.5, 10.5], [16, 10.5], ...curve([16, 10.5], [27, 10.5], [27, 15], [27, 18]),
    ...curve([27, 18], [24, 24], [24, 36], [27, 42]),
    ...curve([27, 42], [27, 47], [23, 49.5], [16, 49.5]),
    [-21.5, 49.5], ...arc(-21.5, 30, 19.5, Math.PI / 2, 1.5 * Math.PI, 12).slice(1, -1),
  ];
  const hole = circle(12.5, 32, -4, 30);
  const at = f(0, 0, 68.6);
  const panel = body(shell, plate, 0, 3.5, { front: 1.4, steps: 2, holes: [hole] }, at, main);
  const lip = solid(shade, layer(circle(13.2, 32, -4, 30), 3.3, 3.6, [hole]), at, fine);
  const ribs = [10, 12.8, 15.6].map(x => [[x, 23], [x + 0.65, 29], [x + 0.65, 32], [x, 37]] as Point[]);
  return { pieces: [
    panel, lip,
    strokes(dark, ribs, 0.75, at, { weight: 0.3, only: "mesh" }, 3.65),
    bar("plastic-char", 6.5, 1.6, 2.5, 0.4, place(-17, 10.5, 67.4), detail, 1),
  ] };
}

function eyepiece(): Piece[] {
  const at = place(18, 29.5, heel - 0.65, -90);
  const cup: Point[] = [
    [9, 0], [12, 0], [14.2, 1.1], [16, 3], [18.6, 7.9], [18.8, 9.5],
    [17.9, 10.2], [16.7, 10.2], [16.1, 8], [14, 4.9], [10, 3], [9, 3],
  ];
  return [
    turned("rubber", cup, at, { ...fine, weight: 1.1 }, 16, 22),
    stud("plastic-black", 9.4, 3.2, 0.3, rear(18, 29.5, heel), fine, 24),
    sheet("hole", circle(7.4, 20), rear(18, 29.5, heel - 3.2), { weight: 0.45 }),
    sheet("lens-grey", circle(6.3, 20), rear(18, 29.5, heel - 3.4), { weight: 0.4 }),
    sheet("front-glass", circle(5.3, 20), rear(18, 29.5, heel - 3.55), { weight: 0.3 }),
    sheet("lens-grey", circle(2.4, 14), rear(18, 29.5, heel - 3.75), detail),
    ...crossScrew(rear(39, 29, heel - 0.85), 1.2),
  ];
}

function controls(state?: DeviceState): Piece[] {
  const face = rear(-30, 29.5, heel - 0.9);
  const panel = roundRect(19.2, 26, 1.2, 3);
  const pieces: Piece[] = [
    ...eyepiece(),
    solid("plastic-char", tub(panel, inset(panel, 1.2), 2.6, 2.5), rear(-30, 29.5, heel + 1.5), fine),
    sheet("lcd-grey", inset(panel, 1.4), face, { ...fine, lift: 0.3 }),
    ...[["flash", -9, 38], ["erase", -9, 21], ["resolution", -50, 38], ["timer", -50, 21]].flatMap(([name, x, y]) => {
      const at = rear(Number(x), Number(y), heel - 0.8);
      const r = name === "erase" ? 1.3 : 2.7;
      return [
        sheet("hole", circle(r + 0.8, 16), at, { weight: 0.36 }),
        stud(dark, r, 1.9, 0.65, at, { ...fine, press: { names: [String(name)], travel: 0.8 } }, 16),
      ];
    }),
  ];
  if (openOf(state, "cover") > 0.8) {
    // A fresh counter, a charged battery and the small resolution bars.
    const marks: Point[][] = [
      ...[-1, 1].map(s => spot(1.5, 3 + s * 3, 3.4, 0.7)),
      ...[-1, 1].map(s => spot(1.5 + s * 1.7, 3, 0.7, 5.9)),
      ...[-2, 0, 2].map(x => spot(x, -4, 1.45, 2.1)),
      spot(3.6, -4, 0.8, 0.9), spot(5, 9, 2.6, 0.8), spot(5, 7.6, 2.6, 0.8),
    ];
    pieces.push(flats("plastic-char", marks, face, { tint: true, lift: 0.45 }));
  }
  return pieces;
}

function sockets(): Piece[] {
  const at = side(60.1, 0, 0);
  const serial = side(60.5, 22, -17);
  const power = side(60.5, 22, 3);
  const contacts = [[-2.5, 2], [0, 2], [2.5, 2], [-3, 0], [0, 0], [3, 0], [-1.65, -2.25], [1.65, -2.25]];
  return [
    sheet(dark, lip, at, fine),
    sheet("steel", circle(6.9, 20), serial, fine),
    sheet("hole", circle(5.9, 20), serial, { ...fine, lift: 0.15 }),
    ...contacts.map(([x, y]) => sheet("band-grey", circle(0.52, 8, x, y), serial, { ...detail, lift: 0.2, only: "mesh" })),
    sheet("steel", circle(4.5, 18), power, fine),
    ...port("barrel", power),
    sheet(shade, plate(-25, 13, 25, 14, 0.25, 1), side(60.3, 0, 0), detail),
    bar(shell, 5.7, 1.2, 52, 0, place(63.4, 12.5, 0), fine),
    bar(shell, 5.7, 1.2, 52, 0, place(63.4, 31.1, 0), fine),
  ];
}

function portCover(): Gadget {
  const at = side(63.5, 22, 0);
  const ribs = [-21, -18, -15].map(x => [[x, -5], [x - 0.65, 0], [x, 5]] as Point[]);
  return { pieces: [
    body(shell, roundRect(52, 16.95, 1, 3), 0, 2.8, { front: 0.65, steps: 2 }, at, { ...fine, weight: 0.75 }),
    strokes(shade, ribs, 0.65, at, { weight: 0.4, only: "mesh" }, 2.88),
  ] };
}

// An AA cell is upright in its own view. The terminal points along
// +Z here, so the two ways of seating it preserve the polarity.
export const quicktakeCell = (): Gadget => ({ pieces: cellAlong("aa", place(0, 0, 0, 90)) });

export function quicktakeHatch(): Gadget {
  const [x, y] = hatchPivot;
  const outer = [...lower, [-33, 0], [-33, 2.4], [-40, 2.4], ...arc(-40, 27.5, 25.1, 1.5 * Math.PI, Math.PI, 9).slice(1)];
  const profile = outer.map(([a, b]): Point => [a - x, b - y]);
  const panel = body(shell, profile, -29.4, 29.4, { front: 0.45, back: 0.45, steps: 1, smooth: 0.6 }, place(), main);
  return { pieces: [
    panel,
    ...[-1, 1].map(s => stud("steel", 1.5, 2.2, 0, (s > 0 ? f : rear)(0, 0, s * 29), detail, 12)),
    bar(shade, 4, 2.6, 11, 0.5, place(-32.2, 24.8, 0), fine, 1),
    bar("plastic-char", 2, 2.3, 9, 0.4, place(-33.5, 25.8, 0), fine, 1),
    ...[-17, 17].map(z => bar("plastic-mid-grey", 16, 2.2, 1.2, 0.3, place(-14, 2.2, z), detail, 1)),
  ] };
}

function compartment(): Piece[] {
  const pieces: Piece[] = [
    // The bands add 0.07 mm to the radius of each cell.
    bar("plastic-char", 27, 0.6, 57, 0, place(-47, 40.7, -11), fine),
    bar("plastic-char", 1.6, 29, 57, 0, place(-30.8, 25, -11), fine),
    bar("plastic-grey", 1.2, 8, 57, 0, place(-62, 35, -11), fine),
    bar("plastic-char", 1, 24, 7, 0, place(-61.9, 24, -11), detail),
    bar("plastic-char", 0.3, 1.4, 7, 0, place(-46.5, 8, -11), fine),
    ...[-1, 1].map(s => bar("plastic-char", 28, 31, 1, 0, place(-46, 24, -11 + s * 28.5), fine)),
    ...[-1, 1].map(s => stud(shade, 2.1, 2.5, 0, (s > 0 ? f : rear)(-33, 2, -11 + s * 29), detail, 12)),
  ];
  for (const [i, [x, y, z]] of cells.entries()) {
    const s = i === 1 ? 1 : -1;
    const positive = s > 0 ? f(x, y, z + 25.3) : rear(x, y, z - 25.3);
    const negative = s > 0 ? rear(x, y, z - 25.3) : f(x, y, z + 25.3);
    pieces.push(
      stud("steel", 3.6, 2.5, 0, positive, fine, 12),
      ...[0, 1, 2].map(j => stud("steel", 2.8 - j * 0.55, 0.85, 0, negative.clone().multiply(place(0, 0, j * 0.85)), detail, 10)),
    );
  }
  return pieces;
}

function underside(): Piece[] {
  const socket = bottom(0, -0.15, 5);
  return [
    sheet("alu-dark", circle(6.45, 22), socket, fine),
    sheet("hole", circle(3.35, 20), socket, { ...fine, lift: 0.18 }),
    ...[-29, 32].flatMap(x => [
      sheet("hole", roundRect(10, 13, 4, 3), bottom(x, 0, -60), fine),
      bar("plastic-char", 8, 1.4, 2, 0.3, place(x, 0.5, -58.5), fine, 1),
    ]),
  ];
}

export function quicktake(_lay?: Lay, state?: DeviceState, name = "QuickTake 100"): Doored {
  const model: Doored = {
    pieces: [...housing(name), ...lens(), ...shutter(), ...controls(state), ...sockets(), ...compartment(), ...underside()],
  };
  for (const [name, part] of [["cover", lensCover()], ["port", portCover()]] as const) {
    if (opens(state, name)) model.doors = [...(model.doors ?? []), doorOf(key, name, state, part)];
    else model.pieces = [...model.pieces, ...part.pieces];
  }
  const refitted = state?.with?.["battery-door"] === "quicktake-100-battery-door" && opens(state, "battery-door");
  const placed = refitted ? { ...state, with: undefined } : state;
  fitted(model, place(...hatchPivot), quicktakeHatch(), "battery-door", placed, key);
  for (const door of model.doors ?? []) if (door.name === "battery-door") door.behind = true;
  loadCells(model, key, state);
  return model;
}

export const QUICKTAKE = {
  "apple-quicktake-100": quicktake,
  "apple-quicktake-150": (lay?: Lay, state?: DeviceState) => quicktake(lay, state, "QuickTake 150"),
  "apple-quicktake-100-plus": (lay?: Lay, state?: DeviceState) => quicktake(lay, state, "QuickTake 100 Plus"),
  "quicktake-100-battery-door": quicktakeHatch,
  "quicktake-100-aa": quicktakeCell,
};
