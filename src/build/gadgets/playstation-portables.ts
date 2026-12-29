import type { DeviceState } from "../../moving.ts";
import { type Doored, doorOf } from "../doors.ts";
import type { Material } from "../kit.ts";
import type { Lay } from "../placing.ts";
import { bar, circle, facing, inset, type Piece, place, type Point, pushed, roundRect, sheet, solid, stud } from "../solid.ts";
import { letter } from "./controllers.ts";
import { layer } from "./flat-shell.ts";
import { both } from "./handhelds-wide.ts";
import { seam } from "./parts.ts";
import { detail, jack, shoulders, socket } from "./playstation-controls.ts";
import { cap, face, glass, holes, pad, slider, thumb, well } from "./playstation-faces.ts";

const slim = "psp-slim-and-lite-psp-2000";
const blue = "psp-3000";
const street = "psp-street-psp-e1000";
type Model = typeof slim | typeof blue | typeof street;

function outline(white: boolean): Point[] {
  if (white) return both([
    [0, 0], [61, 0], [66, 1], [75, 1], [79, 3], [83, 12], [85.5, 22],
    [86, 34], [85, 45], [82, 56], [78, 64], [74, 68], [63, 69], [59, 72], [0, 72],
  ]);
  return both([
    [0, 0], [56, 0], [59, 0.6], [62, 4], [65, 5], [75, 5], [78, 6.5],
    [82, 15], [84, 24], [84.5, 34], [83.5, 45], [81, 55], [77, 63],
    [74, 66], [64, 66], [61, 67], [58, 70.5], [56, 71], [0, 71],
  ]);
}

function keys(model: Model, z: number, mat: Material): Piece[] {
  const white = model === street;
  const ink = white ? "console-slate" : "console-silver";
  const y = white ? 6.6 : 6.2;
  const row = (name: string, x: number, width: number, word?: string): Piece[] => {
    const at = facing.front(x, y, z);
    const key = cap(name, at, width, 4.2, mat);
    const front = facing.front(x, y, z + 1.35);
    const marks = { ...detail, press: key.press };
    const parts: Piece[] = [sheet("hole", roundRect(width + 0.8, 5, 2, 2), at, detail), key];
    if (word) parts.push(letter(ink, word, 1.55, 0.21, front, { ...marks, step: 1.27 }));
    if (name.startsWith("volume")) {
      parts.push(seam([[-1.2, 0], [1.2, 0]], 0.3, front, { ...marks, mat: ink }));
      if (name === "volume-up") parts.push(seam([[0, -1.2], [0, 1.2]], 0.3, front, { ...marks, mat: ink }));
    }
    if (name === "display") parts.push(sheet(ink, roundRect(2.7, 1.9, 0.35, 2), front, { ...marks, holes: [roundRect(2.1, 1.3, 0.2, 2)] }));
    if (name === "sound") parts.push(seam([[-0.5, -0.7], [-0.5, 1.2], [0.9, 0.7], [0.9, 0.2]], 0.27, front, { ...marks, mat: ink }),
      sheet(ink, circle(0.5, 10, -0.95, -0.75), front, marks));
    return parts;
  };
  return [
    ...row("home", -49, 10, model === slim ? "HOME" : undefined),
    ...row("volume-down", -36, 5.5), ...row("volume-up", -24, 5.5),
    letter(ink, "VOL", 1.55, 0.22, facing.front(-30, y, z), detail),
    ...row("display", 18, 5.5), ...row("sound", 26, 5.5),
    ...row("select", 37, 10, "SELECT"), ...row("start", 48, 10, "START"),
    ...(model === blue ? [sheet("hole", circle(0.8, 12), facing.front(-14, y, z), detail)] : []),
  ];
}

export function portable(model: Model, state?: DeviceState): Doored {
  const white = model === street;
  const height = white ? 73 : 71;
  const mid = height / 2;
  const depth = white ? 21.5 : 19;
  const z = depth / 2 - 2.5;
  const rear = -depth / 2;
  const shell = white ? "portable-white" : model === blue ? "portable-blue" : "portable-black";
  const back: Material = model === blue ? "portable-back" : shell;
  const key = model === blue ? "portable-key" : shell;
  const rim = white ? shell : "brushed-silver";
  const shape = outline(white);
  const screen = well(0, 39, 96, 54, 0.9);
  const stick = circle(6.6, 20, -66, 20);
  const deck = well(0, 6.4, 112, 8, 3.8);
  const tray = well(0, mid, 72, height - 3, 2);
  const bay = well(0, mid, 66, 68, 2);
  const eye = well(-68, 8.9, 12, 4.8, 2.2);
  const strap = white ? [] : [eye];
  const floor = rear + 5.8;
  const front = (x: number, y: number) => facing.front(x, y, z);
  const cut = [screen, stick, ...strap, ...[left, right].map((x) => circle(13.7, 24, x, 41))];
  if (white) cut.push(deck);
  const pieces: Piece[] = [
    solid(rim, layer(shape, rear + 1.8, floor, [bay, ...strap]), place(), { ...detail, plain: true }),
    solid(rim, layer(shape, floor, z - 3.2, strap), place(), { weight: 0.75, plain: true }),
    face(shell, shape, 3.2, cut, front(0, 0), 1.2),
    ...glass(96, 54, front(0, 39), 0.9),
    sheet("hole", stick, front(0, 0), { ...detail, lift: -0.7 }),
    ...thumb(facing.front(-66, 20, z - 0.6), 6, key, "stick"),
    ...shoulders(66, height - 1.6, 0, 21, rim),
    ...keys(model, white ? z - 0.3 : z, key),
    solid(back, layer(shape, rear, rear + 1.8, [tray, ...strap], [1.1, 0]), place(), { weight: 0.7, plain: true }),
    sheet("console-night", roundRect(65, 67, 2, 2), facing.back(0, mid, floor), { weight: 0.6 }),
    stud("steel", 6, 1.7, 0.4, facing.back(0, mid, floor), { weight: 0.4 }, 16),
    ...[-1, 1].map((side) => bar("steel", 1.5, 60, 2.4, 0.4, place(side * 33, mid, floor - 1.2), detail, 1)),
  ];
  if (white) pieces.push(sheet(shell, deck, front(0, 0), { lift: -0.35 }), ...holes(front(-55, 58), 0.95, 1.9),
    cap("power", facing.top(-37, 72, 0), 11, 4.5, "console-silver"));
  for (const x of [left, right]) {
    const at = facing.front(x, 41, z - 0.6);
    pieces.push(sheet(shell, circle(13.7, 24), at, { weight: 0.5 }),
      ...pad(at, x < 0, 13, key, white ? "console-slate" : "console-silver"));
    if (!white) {
      pieces.push(sheet("hole", roundRect(4.6, 2.4, 1.1, 2), front(x * 0.8, 57), detail));
      for (const y of [19, 26]) pieces.push(sheet("console-silver", circle(0.7, 10), front(x * 1.19, y), detail));
    }
  }
  if (!white) {
    pieces.push(
      ...jack(facing.bottom(-46, 0, 0)), ...socket(facing.bottom(-36, 0, 0), 10, 4),
      sheet("button-yellow", circle(3.3, 18), facing.bottom(68, 5, 0), detail),
      sheet("hole", circle(2.3, 16), facing.bottom(68, 5, 0), { ...detail, lift: 0.12 }),
      ...slider("power", facing.right(84, 24, 0), "case-silver"),
      letter("console-silver", "POWER", 1.65, 0.22, front(76, 26), detail),
      letter("console-silver", "HOLD", 1.65, 0.22, front(76, 19), detail),
    );
  }
  const lid: Piece[] = [
    pushed(back, inset(tray, 0.45), 1.6, 0.5, place(0, 0, rear), { weight: 0.75, plain: true }, 2),
    sheet("console-cinder", roundRect(64, 65, 9, 3), facing.front(0, mid, rear + 1.6), detail),
  ];
  if (!white) {
    lid.push(sheet("brushed-silver", circle(23, 40), facing.back(0, mid, rear), {
      weight: 0.55, holes: [circle(model === blue ? 20.8 : 18.5, 40)],
    }));
    if (model === blue) for (const y of [10, 60]) pieces.push(sheet("hole", circle(1.65, 14), facing.back(71, y, rear), detail));
  }
  return { pieces, doors: [doorOf(model, "lid", state, { pieces: lid })] };
}

const left = -66;
const right = 66;
export const psp2000 = (_lay?: Lay, state?: DeviceState) => portable(slim, state);
export const psp3000 = (_lay?: Lay, state?: DeviceState) => portable(blue, state);
export const pspStreet = (_lay?: Lay, state?: DeviceState) => portable(street, state);
