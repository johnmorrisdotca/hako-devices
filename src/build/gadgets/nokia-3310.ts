// The 2000 monochrome handset. H × W × D is 113 × 48 × 22 mm.
// Proportions from the blue front and the six grey views. The cover
// thicknesses, press travel, and battery dimensions are estimates.
import * as THREE from "three";
import { type DeviceState, openOf, placesOf } from "../../moving.ts";
import type { Doored } from "../doors.ts";
import type { Lay } from "../placing.ts";
import { atDepth, bar, circle, dots, facing, type Gadget, inset, type Piece, place, type Point, pushed, roundRect, sheet, skin, solid, stud } from "../solid.ts";
import { type CalculatorKey, type CapKind, flats, keypad, spot, strokes, words } from "./calculator-parts.ts";
import { plate } from "./flat-shell.ts";
import { cap, fitted } from "./organiser-parts.ts";
import { seam } from "./parts.ts";
import { body, crossScrew, eased } from "./pocket-parts.ts";

const key = "nokia-3310";
const shell = "phone-navy" as const;
const fine = { weight: 0.45, plain: true };
const hidden = { only: "mesh", weight: 0 } as const;
const white = "case-silver";
const face = 8.04;
const back = -11.3;

// One smooth half-profile, from the chin up to the crown. Each section
// shares the same stations, including the raised panel on the back.
function outline(segments = 5): Point[] {
  const slopes: [Point, Point, Point, Point][] = [
    [[0, 0], [15.4, 0], [19.8, 0.6], [20.6, 7.3]],
    [[20.6, 7.3], [22, 21.6], [24, 57], [24, 73]],
    [[24, 73], [24, 87], [22.9, 99], [21.5, 105.5]],
    [[21.5, 105.5], [20.25, 111.6], [15, 113], [0, 113]],
  ];
  const half = slopes.flatMap(([a, b, c, d]) => {
    const curve = new THREE.CubicBezierCurve(...[a, b, c, d].map(([x, y]) => new THREE.Vector2(x, y)) as [THREE.Vector2, THREE.Vector2, THREE.Vector2, THREE.Vector2]);
    return curve.getPoints(segments).slice(0, -1).map(({ x, y }): Point => [x, y]);
  });
  return [...half, [0, 113], ...half.slice(1).reverse().map(([x, y]): Point => [-x, y])];
}

const outer = outline();
const inner = inset(outer, 1.35);
const lens = plate(-17.15, 58.45, 17.15, 83.4, 1.85, 4);
const holes = [0, 1, 2, 3, 4].map(i => spot(0, 108 - 3.05 * i, 2.1, 0.96, 0.48, 2));
const nav: Point[] = [[-9.5, 52], [-8, 53.1], [-5, 53.65], [0, 53.9], [5, 53.65], [8, 53.1], [9.5, 52], [8.1, 50.1], [5.2, 48.8], [0, 48.2], [-5.2, 48.8], [-8.1, 50.1]];
const erase: Point[] = [[-16.6, 48.5], [-14.4, 50.3], [-12.5, 51.1], [-10.8, 49.6], [-7.6, 47.5], [-7.4, 46.6], [-10.1, 42.5], [-11.1, 42.6], [-14.6, 45.4]];
nav.reverse();
erase.reverse();
const rocker: Point[] = [[3.1, 40.3], [7.2, 41.4], [11.2, 43.6], [14.8, 46.5], [16.5, 49.3], [14.4, 51.2], [12.7, 51.4], [10.1, 49.4], [7, 47.8], [3.6, 46.7], [2.6, 46.1]];
const rockerAt = place(9.4, 45.8, face - 0.95, 0, 0, -55);
const rockerPlan = rocker.map(([x, y]): Point => {
  const p = new THREE.Vector3(x, y, 0).applyMatrix4(rockerAt.clone().invert());
  return [p.x, p.y];
});
const numberRows = ["123", "456", "789", "*0#"];
const numbers: CalculatorKey[] = numberRows.flatMap((row, j) => [...row].map((word, i) => {
  const col = i - 1;
  const name = word === "*" ? "star" : word === "#" ? "hash" : word;
  return {
    name, kind: "number", w: 9.75, h: 5.55, x: col * (14.1 - 0.47 * j),
    y: 34.2 - 8 * j + Math.abs(col) * 2.05, turn: col * 19,
    ...(word === "*" ? {} : { top: { word, high: 2.95, ink: "case-ink", thick: 0.52 } }),
  };
}));

function oval(w: number, h: number, count = 16): Point[] {
  return circle(1, count).map(([x, y]): Point => [x * w / 2, y * h / 2]);
}

function cutout(k: CalculatorKey): Point[] {
  const t = (k.turn ?? 0) * Math.PI / 180;
  return oval(k.w + 0.8, k.h + 0.8).map(([x, y]): Point => [
    k.x + x * Math.cos(t) - y * Math.sin(t),
    k.y + x * Math.sin(t) + y * Math.cos(t),
  ]);
}

const caps: CapKind = {
  ...cap(white, 2.5, 0.68, 2.6),
  made: ({ w, h }, plain) => {
    const points = oval(w, h, plain ? 9 : 18);
    const rings = plain ? [[1, 0], [0.94, 2.45]] : [[1, 0], [1, 1.2], [0.92, 1.94], [0.68, 2.36], [0.32, 2.49]];
    return skin(rings.map(([s, z]) => atDepth(points.map(([x, y]): Point => [s * x, s * y]), z)), 60);
  },
};

// The keypad and its soft backing sit inside the faceplate. The scrolling
// key is a single lever with an arm at each end, as on a direction pad.
function controls(): Piece[] {
  const at = place(0, 0, face - 0.95);
  const press = { names: ["up", "down"], travel: 0.65 };
  const star = numbers[9];
  const rays = [0, 60, 120].map(a => {
    const t = a * Math.PI / 180;
    const x = 1.5 * Math.cos(t);
    const y = 1.5 * Math.sin(t);
    return [[-x, -y], [x, y]] as Point[];
  });
  const piece = (name: string, points: Point[]) => pushed(white, inset(points, 0.36), 2.45, 0.65, at, { ...fine, tint: true, press: { names: [name], travel: 0.65 } }, 2);
  return [
    body("rubber", plate(-19, 5, 19, 54.6, 2.5, 3), face - 2.2, face - 1.05, {}, place(), hidden),
    ...keypad(numbers, { number: caps }, at, { weight: 0.4, plain: true, tint: true }),
    strokes("case-ink", rays, 0.43, place(star.x, star.y, face + 1.61), { press: { names: ["star"], travel: caps.travel } }),
    piece("navigate", nav),
    piece("clear", erase),
    ...words([{ word: "C", high: 3.2, ink: "case-ink", thick: 0.52, x: 0, y: 0 }], place(-12.2, 47, face + 1.5)).map(p => ({ ...p, press: { names: ["clear"], travel: 0.65 } })),
    strokes("wire-blue", [[[-4.2, 0.4], [-2, 0], [0, -0.1], [2, 0], [4.2, 0.4]]], 0.8, place(0, 51.4, face + 1.5), { press: { names: ["navigate"], travel: 0.65 } }),
    pushed(white, inset(rockerPlan, 0.36), 2.3, 0.48, rockerAt, { ...fine, tint: true, press }, 2),
    strokes("case-ink", [[[-1.35, 3.6], [0, 5], [1.35, 3.6]], [[-1.35, -3.6], [0, -5], [1.35, -3.6]]], 0.5, rockerAt, { press }, 2.3),
  ];
}

// The wall folds back into the cover to leave a hollow inside. The narrow
// inner return meets the flat underside of the faceplate, clear of the keys.
function rim(front: boolean): Piece {
  const direction = front ? 1 : -1;
  const height = front ? face : -back;
  const edge = front ? 2.9 : 4.1;
  const rings = (points: readonly Point[], n: number, depth: number) => atDepth(inset(points, n), direction * depth);
  const profile = (points: readonly Point[]) => [
    rings(points, 0, 0.11), rings(points, 0.13, height - edge),
    rings(points, 0.58, height - edge * 0.55), rings(points, 1.5, height - edge * 0.23),
    rings(points, edge, height), rings(points, edge, height - 1.3),
    rings(points, 1.35, height - edge), rings(points, 1.35, 0.11), rings(points, 0, 0.11),
  ];
  return solid(shell, skin(profile(outer), 55, [false, false]), place(), {
    weight: 1.1, crease: 80, line: skin(profile(outline(4)), 55, [false, false]),
  });
}

function surround(standalone: boolean): Piece[] {
  const edge: Point[] = [[0, 39.1], [5.3, 39.7], [11.5, 42.3], [16.5, 46.7], [19.1, 50.9], [20.8, 55.9], [21.5, 63.7], [21.8, 77], [21.2, 92], [19.7, 104.4], [17.8, 108.4], [11.7, 110.65], [0, 111.2]];
  const lower: Point[] = [[0, 48.5], [6, 49.3], [11.4, 51.9], [15.7, 56.4], [17.6, 60.9], [18.6, 66.5], [19.2, 77], [18.9, 92], [17.2, 104.4], [15.4, 107.6], [10.5, 109.1], [0, 109.5]];
  const around = (half: Point[]): Point[] => [...half, ...half.slice(1, -1).reverse().map(([x, y]): Point => [-x, y])];
  const trim = around(edge);
  const innerEdge = around(lower);
  const notches = [erase, rocker];
  return [
    body("console-pale", trim, face - 1.75, face + 0.2, { holes: [innerEdge, ...notches] }, place(), { weight: 0.35, plain: true, tint: true }),
    sheet("case-dusk", lens, place(0, 0, face - 0.3), { weight: 0.45, holes: [inset(lens, 0.75)] }),
    body(standalone ? "lens-grey" : "clear", lens, face - 1.34, face + 0.04, {}, place(), { weight: 0, ...(standalone ? {} : hidden) }),
    body("case-dusk", spot(0, 102, 3.8, 15.8, 1.5, 3), face - 1.55, face - 1.25, {}, place(), hidden),
    flats("hole", holes, place(0, 0, face + 0.06), { weight: 0 }),
  ];
}

export function nokiaFront(lay?: Lay): Gadget {
  const wells = [...numbers.map(cutout), nav, erase, rocker, ...holes];
  return { pieces: [
    rim(true),
    body(shell, inset(outer, 2.9), face - 1.3, face, { holes: [lens, ...wells] }, place(), { weight: 0.6, plain: true, line: eased(inset(outer, 2.9), face - 1.3, face, { holes: [lens] }) }),
    ...surround(!lay),
    ...controls(),
  ] };
}
function catchButton(): Piece[] {
  const at = facing.back(0, 5.6, back + 0.35);
  return [
    sheet("hole", roundRect(16.6, 4.6, 2, 4), facing.back(0, 5.6, back - 0.58), { weight: 0.35 }),
    pushed(white, roundRect(15.8, 3.85, 1.8, 5), 1.58, 0.42, at, { ...fine, tint: true, press: { names: ["release"], travel: 0.39 } }, 2),
    body("console-pale", plate(-7.3, 4, 7.3, 16, 2.2, 3), back + 1.27, back + 2.2, {}, place(), hidden),
    ...[-4.4, 4.4].flatMap(x => [
      stud("console-pale", 2.45, 1.55, 0.35, place(x, 12.4, back + 2), hidden, 14),
      sheet("hole", circle(1.25, 12), place(x, 12.4, back + 3.55), hidden),
    ]),
  ];
}

export function nokiaBack(): Gadget {
  const raised = plate(-18.4, 2.4, 18.4, 88.2, [6, 15, 15, 6], 5);
  const parts: Piece[] = [
    rim(false),
    body(shell, inset(outer, 4.1), back, back + 1.3, {}, place(), { weight: 1, plain: true }),
    body(shell, raised, back - 0.55, back + 0.1, { back: 0.3, steps: 2, holes: [spot(0, 5.6, 16.6, 4.6, 2, 4)] }, place(), { ...hidden }),
    ...catchButton(),
    body("case-dusk", plate(-10, 90, 10, 97, 1.4, 3), back + 1.2, back + 1.8, {}, place(), hidden),
    ...[-1, 1].flatMap(s => [12, 44, 53, 67, 106].map(y =>
      bar("case-dusk", 1.6, 4.5, 2.1, 0.2, place(s * (y < 20 || y > 100 ? 19 : 21.8), y, -2.15), hidden, 1))),
  ];
  return { pieces: parts };
}

export function nokiaBattery(): Gadget {
  const side = plate(-19.4, 0, 19.4, 53, 0.75, 3);
  const pad = facing.top(0, 53, 0);
  const pieces: Piece[] = [
    body("console-pale", side, -4.15, 4.15, { front: 0.45, back: 0.45, steps: 2 }, place(), { weight: 1.1 }),
    body("console-grey", plate(-19.4, 49.2, 19.4, 53, 0.65, 2), -4.18, 4.18, {}, place(), fine),
    sheet("case-dusk", roundRect(16.1, 6.6, 0.6, 2), pad, fine),
    ...[-5.4, -1.3, 1.3, 5.4].map(x => sheet("gold", spot(0, 0, 2.35, 5.2, 0.18, 1), facing.top(x, 53.1, 0), { weight: 0, tint: true })),
    ...[-1, 1].map(s => bar("console-pale", 1.25, 3, 4.8, 0.2, place(s * 19.6, 50.3), fine, 1)),
    seam([[-18.6, 1], [18.6, 1], [18.6, 48.8], [-18.6, 48.8], [-18.6, 1]], 0.35, facing.back(0, 0, -4.2), { mat: "grey-shade" }),
  ];
  return { pieces };
}

function screen(): Piece[] {
  const front = place(0, 0, 7.2);
  const lcd = plate(-16.4, 59, 16.4, 82.8, 1, 3);
  return [
    body("case-dusk", plate(-18, 56, 18, 86, 2, 3), 5.85, 7.05, {}, place(), fine),
    sheet("phone-lcd", lcd, front, { weight: 0.45, tint: true }),
    // Small signal and charge indicators on the 84 × 48 display.
    flats("hole", [-1, 1].flatMap(s => [0, 1, 2, 3].map(j => spot(s * 14.3, 80.45 - 3.4 * j, 1.3, 2.7))), place(0, 0, 7.27), { tint: true, weight: 0 }),
    body("console-pale", plate(-18.5, 86.4, 18.5, 110, 3, 3), 5.5, 6.3, {}, place(), hidden),
    stud("case-dusk", 6.5, 1.3, 0.4, place(0, 102, 6.25), fine, 20),
    stud("steel", 5.6, 0.48, 0.15, place(0, 102, 7.4), fine, 18),
    dots("hole", 0.56, [[[-3.8, 0], [-2.3, 0], [-0.8, 0], [0.8, 0], [2.3, 0], [3.8, 0]], [[-1.5, 1.5], [0, 1.5], [1.5, 1.5]], [[-1.5, -1.5], [0, -1.5], [1.5, -1.5]]], place(0, 102, 7.87), { seg: 8 }),
  ];
}

function bareFront(): Piece[] {
  const board = plate(-19.5, 4, 19.5, 55.5, 2.5, 3);
  const centres: Point[] = [...numbers.map(({ x, y }): Point => [x, y]), [-12.2, 47], [0, 51], [6, 43.6], [13, 48]];
  return [
    body("console-pale", board, 5.6, 6.1, {}, place(), fine),
    flats("case-silver", centres.map(([x, y]) => circle(2.9, 10, x, y)), place(0, 0, 6.14), { weight: 0.35 }),
    flats("console-silver", centres.map(([x, y]) => circle(2.1, 10, x, y)), place(0, 0, 6.24), hidden),
    ...[[-16.5, 7], [16.5, 7], [-18.1, 29.3], [18.1, 29.3], [-17.3, 107], [17.3, 107]].flatMap(([x, y]) => crossScrew(place(x, y, 6.32), 1.18)),
  ];
}

function bay(): Piece[] {
  const floor = facing.back(0, 0, -2.18);
  const rear = facing.back(0, 0, -9.45);
  const pieces: Piece[] = [
    body("console-pale", plate(-20.3, 83.1, 20.3, 110, [1, 4, 4, 1], 4), -9.8, -2, { back: 0.9 }, place(), fine),
    body("console-pale", plate(-19.7, 2.6, 19.7, 29.7, [4, 1, 1, 4], 3), -9.5, -2.1, { back: 0.5 }, place(), fine),
    ...[-1, 1].map(s => bar("console-pale", 1.65, 53.4, 7.45, 0.38, place(s * 20.4, 56.4, -5.8), fine, 1)),
    sheet("case-silver", plate(-19.5, 30, 19.5, 83, 1.2, 3), floor, fine),
    sheet("case-dusk", spot(0, 82.3, 15.6, 2.2, 0.35, 1), facing.back(0, 0, -6.1), fine),
    ...[-5.4, -1.3, 1.3, 5.4].map(x => bar("gold", 0.85, 2.9, 2.6, 0.22, place(x, 82.2, -6), fine, 1)),
    sheet("case-dusk", spot(15, 46.5, 5.8, 7.6, 2.4, 3), facing.back(0, 0, -2.26), fine),
    flats("gold", [0, 1, 2, 3].map(i => circle(0.72, 8, 13.9 + (i % 2) * 2, 45.2 + Math.floor(i / 2) * 2.4)), facing.back(0, 0, -2.34), { tint: true }),
    // SIM tray, spring contacts and the flexure that retains the back.
    sheet("case-silver", spot(0, 20.5, 19, 15.4, 1.2, 2), rear, fine),
    bar("case-dusk", 8.7, 13.1, 0.65, 0.4, place(0, 20.5, -9.6), fine, 1),
    ...[-1, 1].flatMap(s => [-2.65, 0, 2.65].map(x => bar("gold", 1.48, 3.75, 1, 0.48, place(x, 20.5 + s * 3.6, -10), fine, 1))),
    ...[-1, 1].map(s => pushed("console-silver", roundRect(6.6, 10.1, 1.5, 2), 0.9, 0.3, facing.back(s * 16.2, 22.9, -9.5), fine, 1)),
    bar("steel", 23.2, 2.5, 0.6, 0.2, place(0, 10.5, -9.75), fine, 1),
    bar("steel", 6.6, 5.2, 0.8, 0.32, place(0, 7.8, -9.85), fine, 1),
  ];
  return pieces;
}

function ends(): Piece[] {
  const power = facing.top(0, 112.36, 0);
  const sockets = facing.bottom(0, 0.47, -1.8);
  return [
    sheet("hole", roundRect(23.9, 6.6, 3.2, 4), power, fine),
    pushed("rubber", roundRect(22.5, 5.6, 2.7, 4), 0.97, 0.32, power, { ...fine, press: { names: ["power"], travel: 0.23 } }, 2),
    pushed("console-pale", roundRect(31.4, 9.5, 2.3, 3), 0.47, 0.16, sockets, fine, 2),
    ...[[-7.4, 2.4], [2.3, 1.75], [7.8, 0.85]].flatMap(([x, r]) => [
      sheet("case-silver", circle(r + 0.34, 14), facing.bottom(x, 0, -1.8), fine),
      sheet("hole", circle(r, 14), facing.bottom(x, -0.08, -1.8), { weight: 0 }),
    ]),
    ...[-4, -1.6].map(x => bar("gold", 1.35, 5.2, 0.4, 0, facing.bottom(x, -0.17, -1.8), hidden)),
    ...[-1, 1].flatMap(s => {
      const side = s < 0 ? facing.left(-22.9, 38, 0) : facing.right(22.9, 38, 0);
      return [
        pushed("console-pale", roundRect(5.5, 18.2, 2.7, 3), 0.85, 0.32, side, hidden, 2),
        sheet("case-ink", roundRect(2.6, 7.6, 1.1, 3), side.clone().multiply(place(0, 1.5, 0.88)), hidden),
      ];
    }),
    ...[17, 19.5, 22].map(y => sheet("hole", roundRect(4.5, 0.75, 0.36, 2), facing.right(21.5, y, 2.1), hidden)),
  ];
}

export function nokia3310(_lay?: Lay, state?: DeviceState): Doored {
  const model: Doored = { pieces: [
    body("case-silver", inset(inner, 0.8), -2.1, 5.6, { front: 0.9, back: 0.85 }, place(), { weight: 0.7 }),
    ...screen(), ...ends(),
    ...bareFront().map(p => state?.with?.front === "none" || openOf(state, "front") ? p : { ...p, only: "mesh" as const }),
    ...bay().map(p => ({ ...p, only: "mesh" as const })),
  ] };
  const places = placesOf(key);
  fitted(model, place(), nokiaFront({}), "front", state, key);
  fitted(model, place(), nokiaBack(), "back", state, key);
  fitted(model, place(0, places.battery.at[1] - 53, places.battery.at[2]), nokiaBattery(), "battery", state, key);
  for (const door of model.doors ?? []) {
    door.behind = places[door.name].behind;
    if (door.name !== "battery") door.pressed = state?.pressed ?? [];
  }
  return model;
}
