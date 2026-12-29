// NeXT's keyboard and laser printer, Apple's Wireless Keyboard of 2003, its Silentype and Dot Matrix printers and the QuickTake 200,
// drawn from photographs. Sizes are in millimetres: across from the middle, up from the table, plans as (x, how far towards the viewer).
import type { Material } from "../kit.ts";
import { bar, type Gadget, place, type Point, sheet, stud, wire } from "../solid.ts";
import { keyboard } from "./apple-keyboards.ts";
import { back, feet, front, on, slab, sockets, top } from "./consoles-later.ts";
import { panel } from "./computers-retro.ts";
import { plate } from "./flat-shell.ts";
import { body } from "./pocket-parts.ts";
import { printed } from "./printed.ts";

const flatTop = (mat: Material, word: string, high: number, x: number, y: number, z: number, turn = 0) => printed(mat, word, high, top(x, y + 0.3, z), { turn, only: "mesh" });
const faced = (mat: Material, word: string, high: number, x: number, y: number, z: number) => printed(mat, word, high, front(x, y, z + 0.5), { only: "mesh" });
const press = (name: string) => ({ press: { names: [name], travel: 1 } });
const soft = (x: number, z: number, w: number, d: number, r: number | readonly [number, number, number, number]): Point[] => plate(x - w / 2, -z - d / 2, x + w / 2, -z + d / 2, r, 8);
/** A side profile, (z towards the viewer, y up), drawn across from x0 to x1. */
export const across = (mat: Material, profile: readonly Point[], x0: number, x1: number, edge = 3) =>
  body(mat, [...profile].reverse().map(([z, y]): Point => [-z, y]), x0, x1, { front: edge, back: edge, steps: 2 }, place(0, 0, 0, 0, 90, 0), { plain: true });

export function nextKeyboard(): Gadget {
  const black = "console-night";
  const unit = 19;
  return keyboard({
    size: [470, 172, 16, 34], corner: 7, body: black, caps: "console-coal", well: "console-pitch", shape: { high: 6.4, side: 2, front: 2.6, back: 1.2, dish: 0.5, round: 1 }, travel: 3, legends: "compact", unit,
    blocks: [
      { x: -76, z: 6, across: 15, rows: ["escape 1 2 3 4 5 6 7 8 9 0 minus equal backslash backspace", "tab:1.5 q w e r t y u i o p bracket-left bracket-right delete:1.5", "control:1.75 a s d f g h j k l semicolon quote return:2.25", "shift:2.25 z x c v b n m comma period slash shift-right:2.75", "alt:1.5 meta:1.5 space:9 meta-right:1.5 alt-right:1.5"] },
      { x: 186, z: 6, across: 4, rows: ["numpad-equal numpad-divide numpad-multiply numpad-subtract", "numpad7 numpad8 numpad9 numpad-add", "numpad4 numpad5 numpad6 _1", "numpad1 numpad2 numpad3 numpad-enter:1:2", "numpad0:2 numpad-decimal"] },
    ],
    extra: (at2) => [
      // the screen and sound keys round the green power key, and the four arrows under them
      ...([["brightness-down", 84, -38], ["brightness-up", 118, -38], ["volume-down", 84, -20], ["volume-up", 118, -20]] as const).map(([name, x, z]) => stud("console-coal", 7, 5, 1.6, at2(x, z), press(name), 24)),
      stud("console-green", 7.6, 5.4, 1.6, at2(101, -30), press("power"), 24),
      ...([["arrow-up", 101, 8], ["arrow-left", 86, 24], ["arrow-right", 116, 24], ["arrow-down", 101, 40]] as const).map(([name, x, z]) => body("console-coal", plate(-7, -7, 7, 7, 2.4, 4), 0, 5, { front: 1.2, back: 0.3 }, at2(x, z), press(name))),
      // the raised bar along the back with the name
      body(black, plate(-224, -9, 74, 9, 5, 6), 0, 6, { front: 2.5, back: 0.3, steps: 2 }, at2(0, -66), { plain: true }),
      ...printed("console-pale", "NeXT", 8, at2(101, -62, 0.6), { only: "mesh" }),
      ...printed("console-pale", "Command", 4, at2(-76, 57, 0.6), { only: "mesh" }),
      wire("console-night", [[-40, 22, -86], [-42, 12, -104], [-20, 4, -118], [20, 3, -112], [60, 3, -130]], 2.6, { weight: 1 }),
    ],
  });
}

export function nextPrinter(): Gadget {
  const slate = "phone-navy";
  const [w, d, h] = [262, 330, 150];
  return {
    pieces: [
      ...[-1, 1].flatMap((x) => [-1, 1].map((z) => slab("console-night", soft(x * 108, z * 140, 34, 30, 8), 0, 12, 2))),
      slab(slate, soft(0, 0, w, d, 12), 10, 46, 4),
      body(slate, soft(0, 0, w, d, 16), 48, h, { front: 7, back: 1, steps: 3 }, top(0, 0, 0), { plain: true }),
      slab("console-pitch", soft(0, 0, w - 6, d - 6, 12), 44, 50, 1),
      sheet("console-night", soft(0, -4, w - 34, d - 60, 8), top(0, h, 0), { weight: 0.5, lift: 0.1 }),
      // the paper cassette standing out to the left, in two steps
      slab(slate, soft(-w / 2 - 50, -6, 104, 220, 4), 40, 54, 2),
      slab("console-pitch", soft(-w / 2 - 118, -6, 56, 196, 3), 42, 48, 1.5),
      ...[-40, 30].map((z) => sheet("console-pale", soft(-w / 2 - 66, z, 3, 40, 1), top(0, 54, 0), { weight: 0.3, lift: 0.3 })),
      // the tray for the printed sheets at the right, with its notch
      ...[-78, 60].map((z) => slab("console-night", soft(w / 2 + 46, z, 96, z < 0 ? 62 : 70, 3), 64, 70, 1.5)),
      slab("console-night", soft(w / 2 + 14, -10, 32, 76, 3), 64, 70, 1.5),
      ...flatTop("console-pale", "NeXT", 16, -70, h, 126),
      stud("console-green", 3, 1.4, 0.5, front(96, 116, d / 2)),
      ...sockets("centronics-36", [back(-50, 80, -d / 2 - 0.2)]),
      ...sockets("mains-c14", [back(70, 76, -d / 2 - 0.2)]),
    ],
  };
}

export function appleWirelessKeyboard(): Gadget {
  const unit = 18.6;
  return keyboard({
    size: [440, 168, 12, 26], corner: 12, body: "frosted", caps: "console-silver", well: "console-mist", shape: { high: 5.6, side: 1.8, front: 2, back: 1.2, dish: 0.5, round: 1.4 }, travel: 3, legends: "compact", unit,
    blocks: [
      { x: -68, z: 8, across: 15, rows: ["escape _0.5 f1 f2 f3 f4 _0.25 f5 f6 f7 f8 _0.25 f9 f10 f11 f12", "backquote 1 2 3 4 5 6 7 8 9 0 minus equal backspace:2", "tab:1.5 q w e r t y u i o p bracket-left bracket-right backslash:1.5", "caps-lock:1.75 a s d f g h j k l semicolon quote return:2.25", "shift:2.25 z x c v b n m comma period slash shift-right:2.75", "control:1.5 alt:1.25 meta:1.5 space:6.5 meta-right:1.5 alt-right:1.25 control-right:1.5"] },
      { x: 101, z: 8, across: 3, rows: ["f13 f14 f15", "fn home page-up", "delete end page-down", "_3", "_1 arrow-up _1", "arrow-left arrow-down arrow-right"] },
      { x: 173, z: 8, across: 4, rows: ["f16 f17 f18 f19", "numpad-clear numpad-equal numpad-divide numpad-multiply", "numpad7 numpad8 numpad9 numpad-subtract", "numpad4 numpad5 numpad6 numpad-add", "numpad1 numpad2 numpad3 numpad-enter:1:2", "numpad0:2 numpad-decimal"] },
    ],
    extra: (at2) => [
      sheet("console-silver", plate(-211, -74, 211, 74, 8, 6), at2(0, 0), { weight: 0.6, only: "mesh" }),
      stud("console-pale", 2.4, 1, 0.4, at2(96, -62)),
      ...printed("console-mist", "Apple Wireless Keyboard", 4, at2(-120, -77, 0.6), { only: "mesh" }),
    ],
  });
}

export function silentype(): Gadget {
  const cream = "console-buff";
  const [w, d] = [340, 236];
  const z = d / 2;
  return {
    pieces: [
      across(cream, [[z, 8], [z, 62], [z - 14, 82], [-z, 82], [-z, 8]], -w / 2 + 14, w / 2 - 14, 4),
      // the brown cover over the back, with the red window and the slot the paper leaves by
      across("console-brown", [[-6, 82], [-14, 104], [-z, 104], [-z, 82]], -w / 2 + 14, w / 2 - 14, 4),
      ...[-w / 2 + 25, w / 2 - 25].map((x) => across(cream, [[z - 30, 82], [z - 44, 90], [-14, 90], [-14, 82]], x - 11, x + 11, 2)),
      on("console-red", soft(0, 26, 252, 34, 2), 82, 0.3), on("hole", soft(0, 14, 236, 5, 1), 82, 0.6),
      on("console-silver", soft(0, 32, 226, 3, 1), 82, 0.6),
      // the knob on the right side, the name plate on the face
      stud("console-night", 24, 22, 4, place(w / 2 - 14, 68, -10, 0, 90, 0), press("feed"), 40),
      panel("console-brown", -106, 28, z, 70, 19, 3, 0.2), ...faced("console-white", "silentype", 8, -110, 28, z + 0.2),
      ...(["console-green", "console-yellow", "console-orange", "console-red", "console-blue"] as const).map((mat, i) => sheet(mat, [[-4, -1.2], [4, -1.2], [4, 1.2], [-4, 1.2]], front(-78, 33 - i * 2.4, z + 0.6), { weight: 0, lift: 0.1, only: "mesh" })),
      wire("console-night", [[w / 2 - 15, 46, -z + 20], [w / 2 + 14, 40, -z + 6], [w / 2 + 12, 6, -z - 16], [w / 2 + 40, 4, -z - 30]], 4, { weight: 1 }),
      sheet("console-night", plate(-70, 30, 70, 68, 3, 4), back(20, 0, -z - 0.2), { weight: 0.5, lift: 0.2 }),
      ...printed("console-white", "SILENTYPE PRINTER", 6, back(20, 58, -z - 0.5), { only: "mesh" }),
      ...feet(w - 40, d - 20),
    ],
  };
}

export function dotMatrixPrinter(): Gadget {
  const cream = "console-buff";
  const [w, d] = [393.7, 279.4];
  const z = d / 2;
  return {
    pieces: [
      across(cream, [[z - 8, 6], [z, 20], [z, 34], [z - 12, 40], [-z, 40], [-z, 6]], -w / 2 + 10, w / 2 - 10, 4),
      // the face with its switches and lamps, leaning back, and the deck behind it
      across(cream, [[z - 6, 38], [z - 24, 86], [-z, 86], [-z, 38]], -w / 2 + 6, w / 2 - 6, 4),
      panel("console-night", 0, 58, z - 12, 280, 20, 2, 0.6),
      ...faced("console-white", "SEL      FE      POWER", 5.4, -76, 58, z - 11.6),
      ...[-112, -70, -36].map((x) => stud("console-green", 3.4, 1.4, 0.5, front(x, 52, z - 11.5))),
      ...[60, 92, 124].map((x, i) => body("console-pale", plate(x - 10, 52, x + 10, 64, 1.5, 3), z - 14, z - 8, { front: 1, back: 0.2 }, place(), press(["select", "line-feed", "form-feed"][i]))),
      // the raised sides, the smoked cover over the head and the paper guide behind
      ...[-1, 1].map((i) => across(cream, [[z - 40, 84], [z - 60, 112], [-z, 112], [-z, 84]], i * 172 - 22, i * 172 + 22, 3)),
      across("console-night", [[20, 86], [4, 121], [-70, 121], [-84, 86]], -140, 140, 4),
      on("console-pitch", soft(0, z - 58, 268, 24, 3), 86, 0.3),
      on("console-mist", soft(0, -112, 290, 36, 3), 86, 0.3),
      panel("console-silver", -128, 76, z - 20, 76, 16, 3, 0.6), ...faced("console-night", "apple", 9, -128, 76, z - 19.4),
      stud("console-brown", 22, 20, 4, place(w / 2 - 8, 76, -40, 0, 90, 0), press("platen"), 40),
      ...sockets("db-25", [back(-90, 50, -z - 0.2)]),
      ...sockets("mains-c14", [back(120, 40, -z - 0.2)]),
      ...feet(w - 40, d - 30),
    ],
  };
}

export function quicktakeTwoHundred(): Gadget {
  const dark = "console-iron";
  const [w, h, t] = [132, 72, 48];
  return {
    pieces: [
      body(dark, plate(-w / 2 + 14, 0, w / 2, h, [10, 14, 8, 8], 8), -t, 0, { front: 5, back: 3, steps: 3 }, place(), { plain: true }),
      // the grip, deeper than the body, and its ribbed pad
      body("console-pitch", plate(-w / 2, 0, -w / 2 + 32, h - 2, [6, 6, 16, 16], 8), -t + 2, 11, { front: 9, back: 2, steps: 3 }, place(), { plain: true }),
      // the belt of the front, the badge and the lens
      body("console-night", plate(-34, 20, 62, 58, 18, 8), -1, 3, { front: 2, back: 0.3, steps: 2 }, place(), { plain: true }),
      panel("console-night", -18, 40, 3, 20, 24, 9, 0.2),
      stud("console-coal", 18, 8, 2, front(28, 38, 2), {}, 48), stud("console-night", 13, 10, 1, front(28, 38, 2), {}, 48), stud("hole", 8.6, 11, 0.6, front(28, 38, 2), {}, 40),
      ...faced("console-silver", "QuickTake 200", 6, 32, 10, 0),
      // on top the shutter, the dial and the zoom keys
      stud("console-silver", 7, 4, 1.4, top(-46, h - 2.5, -8), press("shutter"), 32),
      stud("console-night", 14, 6, 1.4, top(-38, h - 1, -30), press("mode"), 40),
      ...[10, 24].map((x, i) => bar("console-pitch", 10, 4, 7, 1.6, place(x, h + 1, -22), press(i === 0 ? "wide" : "tele"))),
      // behind: the screen with its lid and catch, and the maker's name
      sheet("console-night", plate(-34, 14, 34, 62, 5, 6), back(10, 0, -t - 0.3), { weight: 0.6, lift: 0.2 }),
      sheet("hole", plate(-24, 20, 24, 56, 2, 4), back(14, 0, -t - 0.3), { weight: 0.5, lift: 0.5 }),
      ...printed("console-silver", "Apple", 6, back(8, 8, -t - 0.6), { only: "mesh" }),
      sheet("console-pitch", plate(-7, -22, 7, 22, 6, 6), back(-46, 36, -t - 0.3), { weight: 0.4, lift: 0.3 }),
    ],
  };
}

export const DESK_PERIPHERALS = {
  "next-keyboard": nextKeyboard,
  "next-laser-printer": nextPrinter,
  "apple-wireless-keyboard-2003": appleWirelessKeyboard,
  silentype,
  "dot-matrix-printer": dotMatrixPrinter,
  "apple-quicktake-200": quicktakeTwoHundred,
};
