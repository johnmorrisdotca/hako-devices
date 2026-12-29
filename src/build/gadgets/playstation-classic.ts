import type { DeviceState } from "../../moving.ts";
import { type Doored, doorOf } from "../doors.ts";
import type { Lay } from "../placing.ts";
import { bar, circle, facing, inset, type Piece, place, pushed, roundRect, sheet, turned } from "../solid.ts";
import { button, letter } from "./controllers.ts";
import { microMouth, microSocket } from "./dualshock-controls.ts";
import { plate } from "./flat-shell.ts";
import { both } from "./handhelds-wide.ts";
import { detail } from "./playstation-controls.ts";
import { face, glass, port, well } from "./playstation-faces.ts";

const shell = "pocket-shell";
const lower = both([[0, 0], [9, 0.5], [16, 1.8], [19, 3], [20.6, 4.6], [21, 6], [21, 35], [19, 35], [18.5, 31.5], [13, 30.5], [6, 30], [0, 29.8]]);
const upper = both([[0, 30.2], [6, 30.4], [13, 30.9], [18.1, 31.9], [18.5, 35.4], [21, 35.4], [21, 43],
  [20.7, 47], [19.6, 50.6], [17.8, 54.1], [15.2, 57.4], [11.8, 60.3], [8.2, 62.3], [4.3, 63.5], [0, 64]]);

function flap(): Piece[] {
  const buttons: [string, number, number, number][] = [
    ["up", -8, 20.6, 2.35], ["down", -8, 10.5, 2.35], ["left", -14.5, 15.8, 2.35],
    ["right", -1.5, 15.8, 2.35], ["action", 12, 16, 3.4],
  ];
  const openings = buttons.map(([, x, y, r]) => circle(r + 0.75, 18, x, y));
  const pieces: Piece[] = [
    pushed(shell, lower, 1.5, 0.65, place(0, 0, 3.2), { weight: 0.9, plain: true }, 2),
    face(shell, lower, 1.1, openings, facing.front(0, 0, 5.8), 0.5),
    sheet("console-mist", well(0, 14, 34, 23, 3), facing.back(0, 0, 3.2), detail),
  ];
  for (const [name, x, y, r] of buttons) {
    const at = facing.front(x, y, 4.7);
    pieces.push(sheet("console-mist", circle(r + 0.75, 18), at, detail),
      ...button(name, 0.6, "pocket-key", r, 2.1, at, { edge: 0.7, dome: 0.25, seg: 16 }));
  }
  return pieces;
}

export function pocketStation(_lay?: Lay, state?: DeviceState): Doored {
  const bezel = well(0, 44.6, 28.8, 24.6, 4.5);
  const window = well(0, 61.5, 11.4, 2.7, 1.3);
  const pieces: Piece[] = [
    pushed(shell, lower, 8.5, 1.5, place(0, 0, -6.75), { plain: true }, 2),
    pushed(shell, upper, 10.3, 1.6, place(0, 0, -6.75), { plain: true }, 2),
    face(shell, upper, 2.25, [bezel, window], facing.front(0, 0, 5.8), 1),
    face("pocket-rim", bezel, 1.5, [well(0, 44.2, 21.2, 20.8, 0.7)], facing.front(0, 0, 5.5), 0.4),
    ...glass(21.2, 20.8, facing.front(0, 44.2, 5.5), 0.7),
    pushed("pale-glass", inset(window, 0.15), 1.9, 0.55, place(0, 0, 3.6), detail, 2),
    sheet("console-slate", circle(0.9, 14), facing.front(0, 61.7, 5.5), detail),
    pushed("console-night", well(0, 8, 35, 12, 1), 1.1, 0.4, place(0, 0, 1.75), { weight: 0.5 }, 1),
    ...Array.from({ length: 8 }, (_, i) => sheet("pad-gold", well((i - 3.5) * 4, 7, 2.3, 8, 0.4), facing.front(0, 0, 2.85), detail)),
  ];
  return { pieces, doors: [doorOf("pocketstation", "cover", state, { pieces: flap() })] };
}

const grey = "classic-shell";
const base = "classic-base";

function classicSide(side: number): Piece[] {
  const x = side * 55.5;
  const top = facing.top(x, 31, 0);
  const keys: [string, number, number][] = side < 0 ? [["power", 32, 10.2], ["reset", 9, 4.8]] : [["open", 32, 10.2]];
  const pieces: Piece[] = [
    bar(grey, 37.5, 27, 103.5, 1.5, place(x, 15.5, 0.75), { plain: true }, 2),
    face(grey, roundRect(37.5, 105, 1.6, 2), 2, keys.map(([, z, r]) => circle(r + 1.1, 24, 0, -z)), top, 0.85),
  ];
  for (const [name, z, r] of keys) {
    const at = facing.top(x, 29, z);
    const press = { names: [name], travel: 0.85 };
    pieces.push(sheet("hole", circle(r + 1.1, 24), at, detail),
      ...button(name, 0.85, base, r, 2.55, at, { edge: 0.8, dome: 0.2, seg: 20 }),
      letter(name === "power" ? "sign-teal" : name === "open" ? "sign-sky" : "console-night", name.toUpperCase(),
        r > 5 ? 2.2 : 1.35, 0.28, facing.top(x, 31.76, z), { ...detail, press }));
  }
  if (side < 0) pieces.push(bar("console-night", 1.8, 1.6, 7.5, 0.5, place(x, 30.4, 48.7), detail, 1));
  const vents = Array.from({ length: 18 }, (_, i) => roundRect(2.2, 16, 0.65, 1).map(([u, v]): [number, number] => [u + (i - 8.5) * 5, v]));
  const sideFace = (side < 0 ? facing.left : facing.right)(side * 75.75, 14, 0);
  pieces.push(face(base, roundRect(94, 20, 1, 2), 1.5, vents, sideFace, 0.55),
    sheet("hole", roundRect(92, 18, 1, 2), sideFace, { ...detail, lift: -1.46 }));
  const rear = facing.back(x, 15.5, -52.5);
  const cut = side < 0 ? [inset(microMouth, -0.28).map(([u, v]): [number, number] => [u, v - 8.3])] : [well(0, -3.5, 33, 15, 1.4)];
  pieces.push(face(grey, roundRect(37.5, 27, 1.5, 2), 1.5, cut, rear, 0.7));
  if (side < 0) pieces.push(...microSocket(facing.back(x, 7.2, -52.5)));
  return pieces;
}

export function classic(_lay?: Lay, state?: DeviceState): Doored {
  const ports = [-18, 18];
  const plateFace = facing.front(0, 16, 52.5);
  const pieces: Piece[] = [
    bar(base, 147, 4, 103, 1.3, place(0, 2, 0), { weight: 0.7 }, 1),
    bar(grey, 72.6, 25, 102, 1.1, place(0, 15, 0), { plain: true }, 2),
    ...classicSide(-1), ...classicSide(1),
    bar(grey, 72.6, 2.5, 105, 0.9, place(0, 28.75, 0), { weight: 0.8 }, 1),
    sheet("hole", circle(44.8, 48), facing.top(0, 30, 0), detail),
    turned(grey, [[43.6, 27.6], [44, 28.4], [44, 31.5], [43.6, 32.5], [42.7, 33]], place(), { weight: 1.1, plain: true }, 48, 32),
    face(grey, roundRect(72.6, 27, 1.2, 2), 1.5, ports.map((x) => well(x, -3, 27, 14, 1.6)), plateFace),
    ...port("hdmi", facing.back(-18, 13, -52.7)),
    sheet("hole", well(-55.5, 12, 33, 15, 1.4), facing.back(0, 0, -51), detail),
  ];
  for (const [i, x] of ports.entries()) {
    const at = facing.front(x, 13, 51);
    pieces.push(sheet(base, roundRect(27, 14, 1.6, 2), at, detail),
      ...port("usb", facing.front(x, 12, 52.65)),
      sheet("hole", roundRect(24.5, 2.3, 0.5, 2), facing.front(x, 18, 51), { weight: 0.45 }),
      letter("console-night", String(i + 1), 3.4, 0.53, facing.front(x, 23.4, 52.5), detail));
  }
  const cover = pushed(grey, plate(-15.9, -6.9, 15.9, 6.9, 1, 2), 1.5, 0.55, facing.back(55.5, 12, -51.3), { weight: 0.6 }, 2);
  return { pieces, doors: [doorOf("playstation-classic", "cover", state, { pieces: [cover] })] };
}
