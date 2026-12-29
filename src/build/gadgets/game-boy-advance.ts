// AGB-001. The face and the battery swell use separate curves. The cartridge
// fits behind the link socket, with its artwork against the back of the case.
import { printed } from "./printed.ts";
import { loadCells } from "./bays.ts";
import { type DeviceState, placesOf } from "../../moving.ts";
import { doorOf, type Doored, opens } from "../doors.ts";
import type { Lay } from "../placing.ts";
import { atDepth, bar, circle, facing, type Gadget, inset, type Piece, place, type Point, pushed, roundRect, sheet, skin, solid, stud } from "../solid.ts";
import { button, dpad, facingOut, letter, roundCross } from "./controllers.ts";
import { layer } from "./flat-shell.ts";
import { both, eased } from "./handhelds-wide.ts";
import { corners } from "./handhelds.ts";
import { cells, fitted } from "./organiser-parts.ts";
import { slats } from "./parts.ts";
import { earphones } from "../bore.ts";

const key = "game-boy-advance-agb-001";
const shell = "advance-indigo";
const ivory = "advance-ivory";
const fine = { only: "mesh", weight: 0 } as const;
const front = (x: number, y: number, z = 6.2) => facing.front(x, y, z);
const back = (x: number, y: number, z = -11.2) => facing.back(x, y, z);
const outline = eased(both([
  [0, 0], [16, 0], [27, 0.8], [36, 2.7], [41, 5.4], [47, 7.7], [61, 11.5],
  [67, 14.2], [70.2, 17.4], [72, 22.3], [72.25, 29.5], [71.9, 40], [70.5, 54],
  [68.2, 67.1], [66.5, 71.9], [64.5, 73.5], [56, 74.6], [47.2, 77.3],
  [39, 81.2], [35, 82], [0, 82],
]));
const glass = eased(both([
  [0, 7.4], [12, 7.9], [25, 10.1], [34, 13.5], [39, 17.7], [40, 22.7],
  [39.9, 39.5], [38.3, 65.5], [37.5, 70.4], [34, 73.3], [26, 74.7], [13, 75.8], [0, 76.1],
]));
const bay = corners(-31.2, 31.2, 4.6, 39.2, [2, 2, 2, 2], 3);

function casework(): Piece[] {
  const rim = (z: number, insetBy: number) => atDepth(inset(outline, insetBy), z);
  const rear = eased(both([[0, 0.6], [25, 1.6], [33, 3.2], [36, 5.2], [36.8, 36], [35.8, 40], [34, 41.5], [0, 41.5]]));
  const slot = placesOf(key).cartridge;
  const [x, y, z] = slot.at;
  const guide = (s: number) => place(s * 31.3, y - 14.2, z);
  const cutout = (by: number, depth: number) => {
    const edge = inset(outline, by);
    const right = outline.findIndex(([u, v]) => u < 34 && v > 80);
    return atDepth([...edge.slice(0, right), [28.9, 82 - by], [28.9, 53.4], [-28.9, 53.4],
      [-28.9, 82 - by], ...edge.slice(edge.length - right)], depth);
  };
  return [
    solid(shell, skin([rim(-1.2, 0.3), rim(0.2, 0.3), rim(0.45, 0), rim(3.5, 0), rim(5.2, 0.6), rim(6.2, 2)], 50), place(), {
      weight: 1.6, line: skin([rim(-1.2, 0.3), rim(5, 0), rim(6.2, 1.5)]),
    }),
    solid(shell, skin([cutout(5.5, -10.9), cutout(3, -10.3), cutout(1.2, -8), cutout(0, -4), cutout(0, -1.2)], 50), place(), {
      weight: 0.8, line: skin([rim(-10.9, 4.5), rim(-1.2, 0.3)]),
    }),
    // Recess the battery compartment into the lower back. The ribs flank the cells.
    solid(shell, layer(rear, -18.3, -10.4, [bay], [0.9, 0]), place(), {
      weight: 0.8, plain: true, line: skin([atDepth(rear, -18.3), atDepth(rear, -8)]),
    }),
    ...[-1, 1].flatMap((s) => [
      bar(shell, 6, 28.4, 10.1, 0.65, guide(s), fine, 1),
      bar(shell, 7.2, 5, 9.6, 0.6, place(34.7 * s, 79.25, -6), fine, 1),
      solid(shell, skin([atDepth(corners(-16, 16, 5.8, 49, [7, 7, 7, 7], 4), -9.2),
        atDepth(corners(-12, 12, 5.3, 45, [6, 6, 5, 5], 4), -11.8),
        atDepth(corners(-8, 8, 5.1, 42, [5, 5, 5, 5], 4), -14.2),
        atDepth(corners(-3.3, 3.3, 4.7, 40, [3, 3, 3, 3], 4), -17.7)], 55), place(35 * s, 0, 0), fine),
      bar("case-ink", 1.5, 28, 1.3, 0, place(29.2 * s, y - 14.3, z - 3.5), fine),
    ]),
    bar("case-ink", 57.5, 1.8, 9.5, 0.3, place(x, y - 29.4, z), fine, 1),
    slats("gold", 32, 1.5, 0.75, 1.1, 0, facing.top(x, y - 28.45, z), { ...fine, lift: 0.09 }),
    bar(shell, 61, 28.5, 1.3, 0.4, place(x, y - 14.25, z - 5.55), fine, 1),
    sheet("hole", roundRect(57.5, 9.4, 0.45, 2), facing.top(x, y - 0.1, z), { weight: 0.6, only: "drawing" }),
    sheet("case-grape", roundRect(47, 15.6, 0.8, 3), back(0, 73.4, -12.2), fine),
    sheet("plastic-char", roundRect(70, 12.2, 1, 3), back(0, 46.5, -12.7), fine),
    ...[-1, 1].flatMap((s) => [
      ...[[35, 79.5], [49, 70.2], [66.4, 19.7]].flatMap(([u, v]) => [
        sheet("hole", circle(2.25, 16), back(u * s, v), fine),
        sheet("steel", circle(1.25, 12), back(u * s, v, -11.35), fine),
      ]),
    ]),
    sheet("hole", roundRect(3, 4.8, 0.8, 2), facing.left(-71.8, 29, -3), fine),
  ];
}

function display(): Piece[] {
  const frame = (z: number, by: number) => atDepth(inset(glass, by), z);
  const window = roundRect(63.8, 42.6, 0.6, 2);
  return [
    solid("bezel", skin([frame(6.15, 0), frame(6.55, 0), frame(6.95, 0.5)], 36), place(), { weight: 1.05, plain: true }),
    sheet("hole", inset(window, -0.65), front(0, 43.8, 6.96), fine),
    sheet("advance-lcd", window, front(0, 43.8, 6.99), { weight: 0.55 }),
    ...printed("plastic-white", "GAME BOY", 4, front(-9, 15, 7), { wide: 27, weight: 0.2 }),
    ...printed("plastic-white", "ADVANCE", 3, front(15.5, 14.6, 7), { wide: 19, lean: 0.25, weight: 0.18 }),
    ...printed("console-mist", "Nintendo", 3, front(0, 78.8, 6.3), { wide: 16, weight: 0.17 }),
    sheet("hole", circle(1.6, 16), front(46.6, 66.2), { weight: 0.45 }),
    sheet("plastic-grey", circle(1.15, 12), front(46.6, 66.2, 6.32), fine),
  ];
}

function faceButtons(): Piece[] {
  const cross = front(-55.6, 48.9);
  const slots = [-1, 0, 1, 2, 3].map((i) => front(52.2, 20.8 + i * 3.25).multiply(place(0, 0, 0, 0, 0, 15)));
  return [
    sheet("hole", roundCross(20.6, 7.4, 0.65), cross, fine),
    ...dpad(ivory, 19.2, 6.7, 2.4, cross, { travel: 0.9, dip: 0.55, dimple: 1.8, edge: 0.7, rise: 0.2 }),
    ...[0, 90, 180, 270].map((a) => sheet("plastic-light-grey", [[-1.6, 0], [0, 2.4], [1.6, 0]],
      cross.clone().multiply(place(0, 0, 2.57, 0, 0, a)).multiply(place(0, 5.3)), { ...fine, press: { names: ["up", "down", "left", "right"], travel: 0.9 } })),
    ...([["a", 61, 53.4], ["b", 47.7, 48.6]] as const).flatMap(([name, x, y]) => {
      const at = front(x, y);
      return [
        ...button(name, 0.95, ivory, 4.7, 2.5, at, { edge: 0.8, dome: 0.22, seg: 22 }),
        letter("plastic-light-grey", name.toUpperCase(), 4.1, 0.45, at.clone().multiply(place(0, 0, 2.76)), { ...fine, press: { names: [name], travel: 0.95 } }),
      ];
    }),
    ...["start", "select"].flatMap((name, i) => {
      const at = front(-51.8, 30.5 - i * 8.2).multiply(place(0, 0, 0, 0, 0, -14));
      return [
        sheet("case-grape", roundRect(14.5, 5.6, 2.8, 4), at, { weight: 0.5 }),
        ...button(name, 0.75, ivory, 2.4, 1.95, at.clone().multiply(place(4.5, 0, 0.1)), { edge: 0.65, seg: 16 }),
      ];
    }),
    ...slots.map((at) => sheet("hole", roundRect(16.2, 1.05, 0.52, 2), at, { weight: 0.42 })),
  ];
}

function edges(): Piece[] {
  const link = facing.top(-4, 82, 2.1);
  const power = facing.bottom(-48, 7.8, -2.4).multiply(place(0, 0, 0, 0, 0, -14));
  const jack = facing.bottom(42.3, 5.5, -2.6).multiply(place(0, 0, 0, 0, 0, 16));
  const sides: Point[] = [[39, 80.7], [43, 80.2], [59, 77.2], [65.2, 74.7], [68, 71.2], [69.2, 65], [68, 64], [65.5, 69.9], [53, 73.9], [44, 76.7]];
  return [
    ...[-1, 1].flatMap((s) => {
      const points = eased(s > 0 ? sides : sides.map(([x, y]): Point => [-x, y]).reverse());
      const shoulder = pushed(ivory, points, 10.8, 1.8, place(0, -0.8, -8.7), { weight: 0.8 }, 3);
      const at = facing.top(52 * s, 78.8, -3.5);
      return [
        { ...facingOut(shoulder, at), press: { names: [s < 0 ? "l" : "r"], travel: 0.85 } },
        sheet("hole", roundRect(5.2, 5.3, 0.5, 2), facing.top(26 * s, 82, 1.6), { weight: 0.5 }),
        solid(ivory, skin([[-6.5, 0], [-5.4, 0.65], [-3.4, 1], [0.6, 1], [1.9, 0.6], [2.4, 0]].map(([z, t]) => atDepth(
          eased(both([[0, -23], [1.3, -22.5], [1.8, -19], [1.9, -12], [1.9, 0], [1.9, 12], [1.4, 21], [0, 23]]))
            .map(([x, y]): Point => [x * t + s * (0.9 - 1.9 * (y / 23) ** 2), y]), z)), 45),
          place(68.9 * s, 42.7, 0, 0, 0, s * 5.3), fine),
      ];
    }),
    sheet("hole", [[-5.8, -2.5], [5.8, -2.5], [5.8, 1.2], [4.2, 2.5], [-4.2, 2.5], [-5.8, 1.2]], link, { weight: 0.6 }),
    sheet("plastic-grey", roundRect(8.8, 1.1, 0.3, 2), link, { ...fine, lift: 0.1 }),
    slats("gold", 6, 1.25, 0.55, 0.8, 0, link, { ...fine, lift: 0.16 }),
    bar(shell, 15, 2.2, 7.6, 0.55, place(-48, 8.8, -2.4, 0, 0, -14), fine, 1),
    sheet("hole", roundRect(12.7, 4.4, 0.7, 2), power, { weight: 0.5 }),
    { ...facingOut(pushed("plastic-black", roundRect(7.7, 3.5, 0.8, 2), 1.15, 0.35, power.clone().multiply(place(-2.3, 0)), { weight: 0.55 }, 1),
      place(-50, 7.8, -2.4, 0, -90, -14)), press: { names: ["power"], travel: 4.5 } },
    sheet("hole", circle(3.1, 18), jack, { weight: 0.5 }),
    sheet("steel", circle(2.5, 16), jack, { ...fine, lift: 0.12 }),
    earphones(sheet("hole", circle(1.8, 16), jack, { ...fine, lift: 0.18 })),
    sheet("hole", roundRect(11.8, 3.2, 0.6, 2), facing.bottom(54.3, 9.3, -2.6).multiply(place(0, 0, 0, 0, 0, 16)), { weight: 0.5 }),
  ];
}

export function advanceDoor(): Gadget {
  const plate = corners(-32.4, 32.4, 0, 37, [2.2, 2.2, 1.2, 1.2], 4);
  const face = facing.back(0, 0, 0);
  return { pieces: [
    pushed(shell, plate, 1.5, 0.5, face, { weight: 0.9 }, 2),
    sheet("case-grape", roundRect(36, 10.5, 0.5, 2), facing.back(0, 18, -1.5), { weight: 0.5 }),
    sheet("hole", roundRect(13, 5.1, 0.7, 2), facing.back(0, 34.3, -1.5), fine),
    bar(shell, 9, 3.1, 1.9, 0.4, place(0, 34.4, -0.9), { weight: 0.5 }, 1),
    ...[-1, 1].map((s) => bar(shell, 5, 2.3, 2.1, 0.3, place(s * 20, 1, 1), fine, 1)),
  ] };
}

export function gameBoyAdvance(_lay?: Lay, state?: DeviceState): Doored {
  const model: Doored = { pieces: [
    ...casework(), ...display(), ...faceButtons(), ...edges(),
    ...cells(0, 21.9, -10.95, 61, 33.6),
    ...[13.5, 30.3].map((y) => sheet("case-ink", roundRect(55, 14.2, 1.7, 2), back(0, y, -11.3), fine)),
    bar("case-grape", 53, 1.2, 5.5, 0.3, place(0, 22, -13.4), fine, 1),
  ] };
  fitted(model, place(0, 2.7, -16.8), advanceDoor(), "battery", state, key);
  loadCells(model, key, state);
  const wheel = [
    stud("plastic-black", 7, 2.6, 0.35, front(54.3, 15.5, -3.9), { weight: 0.4 }, 28),
    ...Array.from({ length: 28 }, (_, i) => {
      const a = i * Math.PI / 14;
      return bar("plastic-grey", 0.42, 1, 1.9, 0, place(54.3 + 7 * Math.cos(a), 15.5 + 7 * Math.sin(a), -2.6, 0, 0, i * 180 / 14 - 90), fine);
    }),
  ];
  if (opens(state, "volume")) model.doors = [...(model.doors ?? []), doorOf(key, "volume", state, { pieces: wheel })];
  else model.pieces = [...model.pieces, ...wheel];
  return model;
}
