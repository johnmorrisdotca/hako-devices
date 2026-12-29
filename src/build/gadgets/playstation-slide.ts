import type { DeviceState } from "../../moving.ts";
import { type Doored, doorOf } from "../doors.ts";
import type { Lay } from "../placing.ts";
import { circle, facing, inset, type Piece, place, type Point, pushed, roundRect, sheet, solid } from "../solid.ts";
import { button, letter } from "./controllers.ts";
import { layer } from "./flat-shell.ts";
import { both } from "./handhelds-wide.ts";
import { seam } from "./parts.ts";
import { detail, jack, shoulders, socket } from "./playstation-controls.ts";
import { cap, face, glass, holes, pad, slider, thumb, well } from "./playstation-faces.ts";

const outline = both([
  [0, 0], [49, 0], [52, 0.7], [56, 5], [60, 13], [63, 23], [64, 34.5],
  [63, 46], [60, 56], [56, 64], [52, 68.3], [49, 69], [0, 69],
]);

function display(): Piece[] {
  const rim = inset(outline, 1.2);
  const at = (x: number, y: number) => facing.front(x, y, 8.25);
  const frame = well(0, 35.6, 88, 55.6, 1.1);
  const parts: Piece[] = [
    pushed("slide-shell", rim, 4, 1.1, place(0, 0, 3.3), { plain: true }, 2),
    face("slide-face", rim, 1.05, [frame], at(0, 0), 0.65),
    face("portable-black", frame, 0.8, [well(0, 37, 82, 46.2, 0.7)], facing.front(0, 0, 8), 0.4),
    ...glass(82, 46.2, facing.front(0, 37, 8.35)),
    ...button("home", 0.5, "slide-shell", 4.5, 0.75, at(-52, 15), { edge: 0.4, seg: 16 }),
  ];
  for (const side of [-1, 1]) {
    parts.push(...holes(at(side * 54, 46), 1.04, 1.95),
      sheet("console-silver", roundRect(2.9, 1.6, 0.7, 2), at(side * 55, 54), detail));
  }
  return parts;
}

function keys(): Piece[] {
  const pieces: Piece[] = [];
  for (const side of [-1, 1]) {
    const x = side * 35;
    const at = facing.front(x, 17.8, -0.5);
    pieces.push(
      sheet("brushed-silver", circle(14.7, 32), facing.front(x, 17.8, 0.15), { weight: 0.6, holes: [circle(12.9, 32)] }),
      ...pad(at, side < 0, 12.5, "slide-shell", "console-silver"),
    );
  }
  const stick = facing.front(-11, 11.5, -0.5);
  pieces.push(sheet("hole", circle(8.2, 22), stick, { weight: 0.4 }),
    ...thumb(stick, 5.3, "rubber", "stick"),
    sheet("hole", circle(8.7, 24), facing.front(11, 11.5, -0.5), { weight: 0.5 }));
  for (const side of [-1, 1]) {
    const name = side < 0 ? "start" : "select";
    const at = facing.front(11, 11.5, -0.45);
    const key: Point[] = Array.from({ length: 11 }, (_, i) => {
      const a = 0.14 + (Math.PI - 0.28) * i / 10;
      return [6.7 * Math.cos(a), side * 6.7 * Math.sin(a)];
    });
    const press = { names: [name], travel: 0.5 };
    pieces.push(pushed("slide-face", side < 0 ? key.reverse() : key, 1.2, 0.4, at, { press, weight: 0.45 }, 1),
      letter("console-silver", name.toUpperCase(), 1.55, 0.22, facing.front(11, 11.5 + side * 3.1, 0.8), { ...detail, press, step: 1.3 }));
  }
  return pieces;
}

function rear(): Piece[] {
  const pieces: Piece[] = [];
  for (const side of [-1, 1]) {
    const grip = both([[0, 0], [1.6, 0.5], [2.3, 2], [2.5, 5], [2.5, 37], [2, 40], [0, 42]])
      .map(([x, y]): Point => [x + side * (36 + 6 * Math.sin(y * Math.PI / 42)), y - 21]);
    pieces.push(pushed("slide-shell", grip, 1.55, 0.7, facing.back(0, 34.5, -6.7), { weight: 0.55, plain: true }, 2));
    for (const y of [10, 59]) {
      const at = facing.back(side * 47, y, -6.7);
      pieces.push(sheet("steel", circle(1.55, 14), at, detail));
      for (const angle of [45, -45]) pieces.push(seam([[-0.9, 0], [0.9, 0]], 0.32,
        at.clone().multiply(place(0, 0, 0.09, 0, 0, angle)), { mat: "console-slate", ...detail }));
    }
  }
  return pieces;
}

export function pspGo(_lay?: Lay, state?: DeviceState): Doored {
  const eye = circle(2.7, 16, -58, 3.5);
  const deck = inset(outline, 2.3);
  const wells = [circle(8.2, 20, -11, 11.5), circle(8.7, 24, 11, 11.5),
    ...[-35, 35].map((x) => circle(14.7, 32, x, 17.8))];
  const pieces: Piece[] = [
    pushed("slide-shell", inset(outline, 1.15), 5.7, 1.3, place(0, 0, -6.7), { plain: true }, 2),
    solid("brushed-silver", layer(outline, -1, 0.15, [deck], [0.45, 0.45]), place(), { weight: 0.6 }),
    face("slide-face", deck, 1.15, wells, facing.front(0, 0, 0.15)),
    solid("brushed-silver", layer(circle(5.2, 20, -58, 3.5), -1, 0.15, [eye], [0.45, 0.45]), place(), { weight: 0.5 }),
    ...keys(), ...rear(), ...shoulders(43, 67.4, -2, 19, "slide-shell"),
    ...jack(facing.bottom(-24, 0, -2)), ...socket(facing.bottom(0, 0, -2), 23, 3.4),
    ...slider("power", facing.right(63, 30, -2), "steel"),
    ...slider("wireless", facing.left(-63, 30, -2), "steel"),
  ];
  for (const x of [-17, 17]) {
    const key = cap(x < 0 ? "volume-down" : "volume-up", facing.top(x, 68, -2), 8, 3.2, "steel");
    const at = facing.top(x, 69.4, -2);
    const ink = { ...detail, mat: "console-slate" as const, press: key.press };
    pieces.push(key, seam([[-1.1, 0], [1.1, 0]], 0.3, at, ink));
    if (x > 0) pieces.push(seam([[0, -1.1], [0, 1.1]], 0.3, at, ink));
  }
  return { pieces, doors: [doorOf("psp-go-psp-n1000", "slide", state, { pieces: display() })] };
}
