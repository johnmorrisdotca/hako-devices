import type { DeviceState } from "../../moving.ts";
import { doorOf, type Doored } from "../doors.ts";
import type { Lay } from "../placing.ts";
import { port } from "../ports.ts";
import { across, bar, circle, facing, type Piece, place, type Point, pushed, roundRect, sheet, skin, solid, stud } from "../solid.ts";
import { fine, grille, slidingTray, socket, vents } from "./console-wells.ts";
import { layer, plate } from "./flat-shell.ts";
import { face, well } from "./playstation-faces.ts";

const black = "plastic-gloss";
const slim = "slim-case";
const dark = "slim-front";
const graphite = "e-shell";

function rear(e: boolean, z: number): Piece[] {
  const at = (x: number, y: number) => facing.back(-x, y, -z + (x > -25 ? 1 : 0));
  const x = e ? 68 : 81;
  const bank = e ? 44 : 48;
  const w = e ? 97 : 116;
  const bits: Piece[] = [
    ...socket(at(-105, 21), roundRect(7, 3, 0.6, 2), 6),
    ...socket(at(-88, 20), e ? circle(9, 20) : plate(-11, -7, 11, 7, [5, 2, 2, 5], 2), 12,
      e ? [[0, 5], [-4, -2], [4, -2]] : [[-5, 0], [5, 0]]),
    ...port("hdmi", at(e ? 2 : 19, 20)),
    ...port("ethernet", at(bank, 25)),
    ...socket(at(bank, 38), roundRect(14, 6.8, 1, 2), 9, [[-4, 0], [-2, 0], [0, 0], [2, 0], [4, 0]]),
  ];
  const ports = e ? 2 : 3;
  for (let i = 0; i < ports; i++) bits.push(...port("usb-a", at(x, 20 + i * 9)));
  if (e) {
    bits.push(...port("audio", at(25, 19)));
  } else {
    bits.push(...socket(at(-14, 22), roundRect(10, 10, 0.7, 2), 8),
      ...socket(at(19, 34), plate(-15, -4.8, 15, 4.8, 1.5, 2), 11,
        Array.from({ length: 12 }, (_, i): Point => [(i - 5.5) * 2, 0])));
  }
  const panel = well(e ? 41 : 32, 31, w, 34, 2);
  return [
    face(e ? graphite : dark, plate(e ? -126 : -130, 8, e ? 126 : 130, 52, 1, 2), 2, [
      well(e ? 41 : 32, 31, w + 1, 35, 2.5),
    ], facing.back(0, 0, -z)),
    pushed("plastic-black", panel, 1, 0.4, facing.back(0, 0, -z + 2), fine, 1),
    ...bits,
  ];
}

function topGrille(e: boolean): Piece[] {
  // The E grille runs from the front edge to a diagonal at the rear.
  if (e) {
    const slots: Point[][] = [];
    for (let i = 0; i < 32; i++) {
      const y = -111 + i * 7;
      const right = Math.min(51, (111 - y) / 1.08 - 51);
      slots.push([[-51, y], [right, y + (right + 51) * 0.42],
        [right, y + (right + 51) * 0.42 + 3.2], [-51, y + 3.2]]);
    }
    const rim: Point[] = [[-52.5, -114], [53, -114], [53, 48], [-52.5, 117]];
    const at = facing.top(69, 70, 0);
    const surround: Point[] = [[-52.5, -117], [57, -117], [57, 117], [-52.5, 117],
      [53, 48], [53, -114], [-52.5, -114]];
    return [
      solid(graphite, layer(surround, -1.65, 0), at, fine),
      ...grille(graphite, at, rim, slots),
    ];
  }
  const slots: Point[][] = [];
  for (let i = 0; i < 18; i++) {
    const y = (i - 8.5) * 5;
    slots.push([[-62, y - 1.6], [62, y + 35.4], [62, y + 38.6], [-62, y + 1.6]]);
  }
  const rim: Point[] = [[-64, -47], [64, -9], [64, 84], [-64, 46]];
  const at = facing.top(45, 66.2, 19).multiply(place(0, 0, 0, 0, -1.8));
  return grille(slim, at, rim, slots);
}

function housing(e: boolean, w: number, d: number): Piece[] {
  const pieces: Piece[] = [];
  const mat = e ? graphite : slim;
  // The front and rear edges roll into the top and bottom. The slim shell
  // draws in between its ends, with the broadest part of the grille on the right.
  const sections = e ? [-w, 16, 16.5, w] : [-w, -110, -70, -36, -19, 109, w];
  const profile = (x: number, upper: boolean): Point[] => {
    const rise = e ? 0 : 6 * (1 - (x / w) ** 2);
    const y = upper ? 70 - rise : Math.min(rise, 4);
    const recess = upper && x >= (e ? 16.5 : -19) && x <= (e ? 126 : 109) ? 1.65 : 0;
    const t = upper ? -1 : 1;
    const r = e ? 10 : 4;
    return [
      [-d, y + t * r], [-d + 0.5, y + t * r * 0.6], [-d + r * 0.35, y + t * r * 0.22],
      [-d + r, y], [-d + r + 0.5, y - recess], [d - r - 0.5, y - recess],
      [d - r, y], [d - r * 0.35, y + t * r * 0.22],
      [d - 0.5, y + t * r * 0.6], [d, y + t * r], [d, upper ? 52 : 8], [-d, upper ? 52 : 8],
    ];
  };
  for (const upper of [true, false]) {
    const spans = e ? [sections.slice(0, 2), sections.slice(2)] : [sections];
    for (const span of spans) {
      const shell = span.map(x => across(profile(x, upper), x));
      pieces.push(solid(e && span[0] < 0 ? "e-polish" : mat, skin(shell, 48), place(), {
        plain: true, line: skin([shell[0], shell[shell.length - 1]]),
      }));
    }
  }
  for (const side of [-1, 1]) {
    const at = (side > 0 ? facing.right : facing.left)(side * (w + 1.5), 35, 0);
    pieces.push(...vents(black, at, e ? 40 : 44, 5.5, 55, 2.9));
  }
  return pieces;
}

function controls(e: boolean, d: number): Piece[] {
  const x = e ? 37 : 42;
  const y = e ? 42 : 35;
  const radius = e ? 6.6 : 14;
  const press = { names: ["power"], travel: e ? 0.65 : 0 };
  const eject = { names: ["eject"], travel: e ? 0.5 : 0 };
  const ex = e ? 21 : -105;
  const ey = e ? 42 : 56;
  const at = facing.front(x, y, d);
  const bits: Piece[] = [
    stud("plastic-gloss", radius + 1.8, 1, 0.4, at, fine, 24),
    stud("steel", radius, 1.5, 0.5, facing.front(x, y, d + 0.6), { press, plain: true }, 24),
    stud(dark, 3, 1, 0.4, facing.front(ex, ey, d), { press: eject }, 12),
    sheet("steel", [[-1.6, -0.5], [1.6, -0.5], [0, 1.6]], facing.front(ex, ey, d + 1), { ...fine, press: eject }),
    bar("steel", 3.2, 0.35, 0.2, 0.08, place(ex, ey - 1.3, d + 1.1), { ...fine, press: eject }, 1),
  ];
  return bits;
}

function console360(e: boolean, state?: DeviceState): Doored {
  const key = e ? "xbox-360-e" : "xbox-360-s";
  const w = e ? 126 : 130;
  const d = e ? 127.5 : 130;
  const mat = e ? graphite : dark;
  const tx = e ? -55 : -54;
  const ux = e ? 87 : 92;
  const uy = e ? 16 : 17;
  const uw = e ? 58 : 51;
  const uh = e ? 11 : 13;
  const cut = well(tx, 41, 135.6, 18.4, 3.5);
  const flap = well(ux, uy, uw + 1, uh + 1, 2);
  const fascia = e ? [
    face("e-polish", plate(-w, 8, 16, 52, 1, 2), 1, [cut], facing.front(0, 0, d), 0.4),
    face(mat, plate(16.5, 8, w, 52, 1, 2), 1, [flap], facing.front(0, 0, d), 0.4),
  ] : [];
  const pieces: Piece[] = [
    ...housing(e, w, d),
    face(mat, plate(-w, 8, w, 52, 1, 2), 2 * d - 2, [cut, flap], facing.front(0, 0, e ? d - 1 : d), 0.6),
    ...fascia,
    pushed("plastic-black", cut, 1, 0.4, facing.front(0, 0, d - 162), fine, 1),
    ...rear(e, d),
    ...topGrille(e),
    ...controls(e, d),
    pushed("plastic-black", flap, 3, 0.4, facing.front(0, 0, d - 9), fine, 1),
    ...port("usb-a", facing.front(ux - 10, uy, d - 6)),
    ...port("usb-a", facing.front(ux + 10, uy, d - 6)),
    pushed(mat, roundRect(8, uh - 1, 1.2, 2), 1.4, 0.4, facing.front(ux - uw / 2 - 5, uy, d - 0.6),
      { press: { names: ["sync"], travel: 0.6 }, weight: 0.5 }, 1),
  ];
  return {
    pieces,
    doors: [
      doorOf(key, "tray", state, slidingTray(key, state, e ? black : dark, d + 0.3)),
      doorOf(key, "usb", state, {
        pieces: [pushed(mat, roundRect(uw, uh, 1.5, 2), 2, 0.5, facing.front(ux, uy, d - 2), { plain: true }, 1)],
      }),
    ],
  };
}

export const xbox360S = (_lay?: Lay, state?: DeviceState) => console360(false, state);
export const xbox360E = (_lay?: Lay, state?: DeviceState) => console360(true, state);
