// Original 1989 handheld. Dimensions from HandheldShapes. The frontal layout and the
// rear openings are from Evan-Amos's five views. Travel and internal depths are estimates.
import { printed } from "./printed.ts";
import type { DeviceState } from "../../moving.ts";
import { doorOf, type Doored, opens } from "../doors.ts";
import type { Vec3 } from "../kit.ts";
import type { Lay } from "../placing.ts";
import { atDepth, bar, circle, dots, facing, inset, type Piece, place, type Point, pushed, roundRect, sheet, skin, solid, stud, turned } from "../solid.ts";
import { cellContacts, loadCells } from "./bays.ts";
import { button, dpad, facingOut } from "./controllers.ts";
import { layer } from "./flat-shell.ts";
import { both } from "./handhelds-wide.ts";
import { corners } from "./handhelds.ts";
import { pinJack, seam, slats } from "./parts.ts";

const shell = "console-iron-deep";
const trim = "case-dusk";
const fine = { weight: 0, only: "mesh" } as const;
const front = (x: number, y: number, z = 11.4) => facing.front(x, y, z);
const back = (x: number, y: number, z = -20) => facing.back(x, y, z);

// The ends turn in towards the middle, and the grip rolls over the edge into the back.
const outline = both([
  [0, 4], [56, 4], [62, 3.3], [104, 0.2], [111, 0], [117, 1.1], [122, 3.7],
  [126.4, 8.6], [130.5, 17], [133.6, 27], [135.8, 39], [136.5, 54], [135.8, 69],
  [133.6, 81], [130.5, 91], [126.4, 99.4], [122, 104.3], [117, 106.9], [111, 108],
  [104, 107.8], [62, 104.7], [56, 104], [0, 104],
]);
const batteryBay = corners(-56, 4, 28, 80, [0.8, 0.8, 0.8, 0.8], 2);
const slot = corners(-132, -93, 24, 84, [2, 2, 2, 2], 3);

function casing(): Piece[] {
  const lip = (z: number, by: number): Vec3[] => atDepth(inset(outline, by), z);
  const frontRings = [lip(-1.5, 0.4), lip(-0.8, 0.1), lip(7.8, 0), lip(9.6, 0.4), lip(10.5, 1.2), lip(11.4, 2.8)];
  const backRings = [lip(-9, 1.6), lip(-5, 0.4), lip(-2, 0.1)];
  const solidFront = skin(frontRings, 50, [false, true]);
  const grip = (shape: Point[]) => {
    const ring = (z: number, by: number) => atDepth(inset(shape, by), z);
    const outside = skin([ring(-21, 7), ring(-20, 6), ring(-17, 3), ring(-12, 1), ring(-7, 0)], 46);
    return solid(trim, outside, place(), { weight: 0.8, line: skin([ring(-21, 7), ring(-7, 0)]) });
  };
  const right = corners(60, 133.5, 2.5, 105.5, [30, 10, 10, 30], 6);
  const cap = corners(-130, -78, 3.5, 27, [5, 9, 12, 5], 5);
  return [
    solid(shell, solidFront, place(), { weight: 1.4, line: skin([lip(-9, 1.6), lip(-1.5, 0), lip(8, 0), lip(11.4, 2.8)]) }),
    solid("hole", skin([lip(-2.4, 0.7), lip(-1, 0.7)], 35, [false, false]), place(), fine),
    solid(trim, skin(backRings, 42, [false, false]), place(), { weight: 0.6, plain: true, only: "mesh" }),
    solid(trim, layer(inset(outline, 1.6), -9, -8.8, [batteryBay]), place(), fine),
    grip(right),
    grip(cap),
    grip(cap.map(([x, y]): Point => [x, 108 - y]).reverse()),
    // The back rolls off at the long sides, with the cell compartment recessed in its middle.
    solid(shell, layer(corners(-96, 96, 9, 99, [11, 11, 11, 11], 4), -20, -8.8, [batteryBay], [3, 0]), place(), { weight: 0.8, plain: true }),
    solid(trim, layer(corners(-135, -87, 6, 102, [6, 19, 19, 6], 5), -15.5, -8.8, [slot]), place(), { weight: 0.7, plain: true }),
    ...[-1, 1].flatMap((s) => [20, 88].map((y) => sheet("hole", circle(3.4, 16), back(s * 99, y, -21), fine))),
  ];
}

function display(): Piece[] {
  const surround = corners(-71, 80, 7.5, 100.5, [0.9, 0.9, 0.9, 0.9], 2);
  const plate: Point[] = [
    [-53, 16], [62, 16], [62, 92], [-53, 92], [-53, 66], [-43, 66], [-40, 64.8],
    [-39, 62], [-39, 46], [-40, 43.2], [-43, 42], [-53, 42],
  ];
  return [
    pushed(shell, surround, 0.8, 0.4, front(0, 0), { weight: 0.8 }, 1),
    pushed("console-iron", plate, 2.1, 0.4, front(0, 0, 12.1), { weight: 0.9 }, 1),
    sheet("plastic-gloss", roundRect(82.4, 68.6, 0.5, 1), front(4.5, 54, 14.2), { weight: 0.6 }),
    sheet("console-slab", roundRect(74.2, 47.8, 0.4, 1), front(4.5, 54, 14.32), { weight: 0.5 }),
    ...printed("shell-orange", "LYNX", 6, front(4.5, 83.2, 14.36), { wide: 34, lean: 0.3, weight: 0.2 }),
    ...printed("plastic-white", "ATARI", 2.8, front(4.5, 25, 14.36), { wide: 13, weight: 0.17 }),
    ...[-46, 55].flatMap((x) => [12, 96].map((y) => sheet("hole", circle(1.3, 12), front(x, y, 12.2), { weight: 0.3 }))),
  ];
}

function keys(): Piece[] {
  const pad = front(-89, 54);
  const action = [
    ["a", 114, 91], ["b", 95, 88], ["a-bottom", 114, 17], ["b-bottom", 95, 20],
  ] as const;
  const options = [
    ["on", -46.6, 61.5], ["off", -46.6, 46.5], ["option-1", 71.4, 69], ["pause", 71.4, 54], ["option-2", 71.4, 39],
  ] as const;
  const holes = Array.from({ length: 17 }, (_, j) => Array.from({ length: 12 + (j > 2 && j < 14 ? 1 : 0) }, (_, k): Point => [k * 3, 22.4 - j * 2.8]));
  return [
    stud(trim, 23, 1.6, 0.4, pad, { weight: 0.9 }, 36),
    stud("plastic-gloss", 15.6, 2, 0.4, pad, { weight: 0.5 }, 32),
    ...dpad("plastic-charcoal", 25, 8.6, 3.2, front(-89, 54, 13.4), { edge: 0.8, dip: 0, rise: 0.35, travel: 1.2 }),
    ...[45, 135, 225, 315].map((a) => pushed("console-iron", roundRect(1.6, 1.6, 0.2, 1), 0.6, 0.1, front(-89, 54, 13.4).multiply(place(0, 0, 0, 0, 0, a)).multiply(place(0, 11.7, 0)), fine, 1)),
    ...action.flatMap(([name, x, y]) => button(name, 1.1, "plastic-charcoal", 7.8, 2.8, front(x, y), { dome: -0.3, edge: 1.7 })),
    ...options.flatMap(([name, x, y]) => {
      const at = front(x, y, 12.2);
      return [
        sheet("hole", roundRect(11.6, 4.5, 2.2, 3), at, fine),
        pushed("rubber", roundRect(10.5, 3.8, 1.9, 3), 2.2, 0.7, at, { weight: 0.5, press: { names: [name], travel: 1.1 } }, 2),
      ];
    }),
    dots("hole", 0.63, holes, front(89, 54, 11.5), { seg: 8, only: "mesh" }),
    dots("hole", 0.65, holes.filter((_, j) => j % 4 === 0).map((row) => row.filter((_, k) => k % 3 === 0)), front(89, 54, 11.5), { only: "drawing" }),
  ];
}

function edges(): Piece[] {
  const wheel = (name: string, up: boolean): Piece[] => {
    const at = place(-58, up ? 99 : 9, -1.8, 0, 0, up ? 0 : 180);
    return [
      sheet("hole", roundRect(16, 5.4, 0.6, 2), up ? facing.top(-58, 104, -1.8) : facing.bottom(-58, 4, -1.8), fine),
      facingOut(turned("console-slate", [[6.6, -1.4], [6.6, 1.4]], at.clone().multiply(place(0, 0, 0, 90)), { weight: 0.4, press: { names: [name], travel: 1.5 } }, 16, 10), facing.right(-58, up ? 99 : 9, -1.8)),
    ];
  };
  return [
    ...wheel("volume", true), ...wheel("brightness", false),
    ...pinJack("console-disc", 2.7, 0.8, facing.top(-37, 104, 2.6), true),
    ...pinJack("console-disc", 2.5, 0.8, facing.top(-13, 104, 2.6)),
    ...pinJack("plastic-gloss", 3.5, 0.6, facing.top(7, 104, 2.6)),
  ];
}

function battery(): Piece[] {
  return [
    solid("console-slab", layer(corners(-57, 5, 27, 81, [1, 1, 1, 1], 2), -8.8, 10.8, [batteryBay]), place(), fine),
    bar("hole", 60, 52, 0.4, 0, place(-26, 54, 11), fine),
    ...[46, 62].map((y) => bar(trim, 60, 1, 29.4, 0.2, place(-26, y, -4), fine, 1)),
    ...cellContacts("atari-lynx", 4.75),
  ];
}

function bay(): Piece[] {
  return [
    // A card goes in from the left. The two guides lead to the sprung contacts.
    bar("hole", 48, 60, 3, 0, place(-112, 54, -10), fine),
    ...[24, 84].map((y) => bar("console-iron", 44, 3, 7, 0.4, place(-112, y, -12.4), fine, 1)),
    bar("console-slate", 7, 55, 4, 0.5, place(-93, 54, -12.4), fine, 1),
    slats("gold", 20, 2.54, 1, 4, 0, back(-93, 54, -14.5).multiply(place(0, 0, 0, 0, 0, 90)), fine),
    sheet("hole", roundRect(41, 58, 2, 3), back(-113, 54, -15.6), { only: "drawing", weight: 0.6 }),
  ];
}

export function atariLynx(_lay?: Lay, state?: DeviceState): Doored {
  const batteryDoor = [
    pushed(trim, roundRect(59.5, 51.5, 0.8, 2), 1.1, 0.3, back(-26, 54, -18.9), { weight: 0.8 }, 1),
    sheet("hole", roundRect(7, 12, 0.5, 1), back(-51.5, 54), fine),
    bar("console-slab", 2, 10, 1, 0.4, place(-54, 54, -20), fine, 1),
  ];
  const cardDoor = [
    solid(trim, skin([[-94, -15.5], [-94, -18], [-111, -21], [-123, -20], [-130, -16], [-134, -10], [-135, -6]].map(([x, z]) => [[x, 25, z], [x, 83, z], [x, 83, z + 2], [x, 25, z + 2]]), 46), place(), { weight: 0.9, plain: true }),
    ...[43, 66].map((y) => seam([[-16, 0], [-8, -1], [0, -1]], 0.6, back(-111, y, -21.5), fine)),
  ];
  const pieces = [...casing(), ...display(), ...keys(), ...edges(), ...battery(), ...bay()];
  const doors = [];
  for (const [name, cover] of [["battery", batteryDoor], ["card", cardDoor]] as const) {
    if (opens(state, name)) doors.push(doorOf("atari-lynx", name, state, { pieces: cover }));
    else pieces.push(...cover);
  }
  const model = { pieces, doors };
  loadCells(model, "atari-lynx", state);
  return model;
}
