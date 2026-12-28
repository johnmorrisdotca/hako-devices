// Nokia N95-1, RM-159. The 2007 silver and plum handset, with a
// 2.6-inch 4:3 display and a BL-5F pack. All travels are estimates.
import { type DeviceState, openOf, placesOf } from "../../moving.ts";
import { doorOf, type Doored, opens } from "../doors.ts";
import { filleted } from "../forms.ts";
import type { Lay } from "../placing.ts";
import { bar, circle, dots, facing, type Gadget, grid, inset, type Piece, place, type Point, type Press, pushed, roundRect, sheet, stud } from "../solid.ts";
import { type CalculatorKey, type CapKind, flats, keypad, spot, strokes } from "./calculator-parts.ts";
import { plate } from "./flat-shell.ts";
import { cap, contacts, detail, fitted } from "./organiser-parts.ts";
import { pinJack } from "./parts.ts";
import { body, crossScrew, eased } from "./pocket-parts.ts";

const key = "nokia-n95";
const silver = "console-silver";
const plum = "case-dusk";
const trim = "steel";
const fine = { plain: true, weight: 0.45 };
const face = -0.65;
const deck = -6.45;
const rear = -18.5;
const numbers = ["123", "456", "789", "*0#"];

function numberPad(): Piece[] {
  const keys: CalculatorKey[] = numbers.flatMap((row, j) => [...row].map((word, i) => ({
    name: word === "*" ? "star" : word === "#" ? "hash" : word,
    x: (i - 1) * 11.65, y: 22.35 - 5.65 * j + Math.abs(i - 1) * 0.45,
    w: 11.36, h: 5.36, kind: "number",
    ...(word === "*" ? {} : { top: { word, high: 2.65, thick: 0.4, ink: "case-ink", fine: true } }),
  })));
  // The four rows follow the shallow curve of the lower edge.
  const caps: CapKind = { ...cap(silver, 1.02, 0.4, 0.7), well: 0.14,
    made: ({ w, h }, line) => eased(roundRect(w, h, 0.68, line ? 1 : 2), 0, 1.02, { front: line ? 0 : 0.36, steps: 2 }) };
  return [
    body("case-ink", plate(-17.7, 1.9, 17.7, 25.8, 1.3, 2), deck, deck + 0.22, {}, place(), fine),
    ...keypad(keys, { number: caps }, place(0, 0, deck + 0.22), { weight: 0.32, plain: true }),
    strokes("case-ink", [[[-1.35, 0], [1.35, 0]], [[-0.75, 1.12], [0.75, -1.12]], [[-0.75, -1.12], [0.75, 1.12]]], 0.35,
      place(keys[9].x, keys[9].y, deck + 1.27), { ...detail, press: { names: ["star"], travel: 0.4 } }),
    ...[-1, 1].map(s => bar("case-silver", 5.3, 23.5, 0.77, 0.3, place(s * 20.25, 13.7, deck + 0.38), detail, 1)),
    bar(trim, 45.4, 1.1, 1.35, 0.36, place(0, 1.35, deck + 0.64), fine, 1),
  ];
}

function mediaPad(): Piece[] {
  const buttons: CalculatorKey[] = ["previous", "stop", "play", "next"].map((name, i) => ({
    name, kind: "media", x: (i - 1.5) * 9.9, y: 92.7, w: 9.58, h: 7.85,
  }));
  const marks: Point[][] = [
    [[-16.6, 1.25], [-16.6, -1.25]], [[-15, 1.25], [-16.35, 0], [-15, -1.25]],
    [[-13.2, 1.25], [-14.55, 0], [-13.2, -1.25]],
    [[-6.1, -1.1], [-6.1, 1.1], [-3.9, 1.1], [-3.9, -1.1], [-6.1, -1.1]],
    [[3.3, -1.25], [3.3, 1.25], [4.9, 0], [3.3, -1.25]], [[5.9, 1.25], [5.9, -1.25]], [[7, 1.25], [7, -1.25]],
    [[16.6, 1.25], [16.6, -1.25]], [[15, 1.25], [16.35, 0], [15, -1.25]],
    [[13.2, 1.25], [14.55, 0], [13.2, -1.25]],
  ];
  return [
    body("case-ink", plate(-20.2, 88.5, 20.2, 96.9, 1.6, 3), deck, deck + 0.17, {}, place(), fine),
    ...keypad(buttons, { media: { ...cap("plastic-black", 0.76, 0.32, 1.1), well: 0.13 } }, place(0, 0, deck + 0.17), { weight: 0.32, plain: true }),
    ...buttons.map(({ name }, i) => strokes("plastic-white", marks.slice(...([[0,3],[3,4],[4,7],[7,10]][i] as [number, number])), 0.42,
      place(0, 92.7, deck + 0.94), { ...detail, press: { names: [name], travel: 0.32 } })),
  ];
}

function navigation(): Piece[] {
  const surround = spot(0, 12.4, 41.25, 18.7, 4.2, 4);
  const nav = roundRect(13.85, 13.9, 3.3, 4);
  const select = roundRect(5.9, 5.75, 1.45, 3);
  const at = place(0, 12.95, face + 0.18);
  const dir: Press = { names: ["up", "down", "left", "right"], travel: 0.45, tilt: true };
  const keys: CalculatorKey[] = [
    { name: "menu", x: -11.2, y: 13.3, w: 8.2, h: 12.4, kind: "side" },
    { name: "multimedia", x: 11.2, y: 13.3, w: 8.2, h: 12.4, kind: "side" },
    { name: "edit", x: -7.2, y: 5, w: 11.3, h: 3.05, kind: "soft" },
    { name: "clear", x: 7.2, y: 5, w: 11.3, h: 3.05, kind: "soft", top: { word: "C", high: 1.9, ink: "case-ink", thick: 0.32, fine: true } },
    ...[-1, 1].flatMap((s): CalculatorKey[] => [
      { name: s < 0 ? "soft-left" : "soft-right", x: s * 17.9, y: 16.8, w: 4.4, h: 7.65, kind: "soft" },
      { name: s < 0 ? "call" : "end", x: s * 17.9, y: 8.2, w: 4.4, h: 7.65, kind: "soft" },
    ]),
  ];
  const caps = { side: { ...cap(silver, 1.12, 0.4, 2.1), well: 0.12 }, soft: { ...cap(trim, 1.18, 0.4, 1.2), well: 0.12 } };
  const marks: Point[][] = [[[-0.8, 5.1], [0.8, 5.1]], [[-0.8, -5.1], [0.8, -5.1]], [[-5.1, -0.8], [-5.1, 0.8]], [[5.1, -0.8], [5.1, 0.8]]];
  return [
    body("case-ink", surround, face - 0.1, face + 0.18, {}, place(), fine),
    ...keypad(keys, caps, place(0, 0, face + 0.18), { weight: 0.38, plain: true }),
    body(silver, nav, 0, 1.32, { holes: [inset(select, -0.32)], front: 0.35, steps: 2 }, at, { ...fine, press: dir }),
    pushed(trim, select, 1.6, 0.42, at, { ...fine, press: { names: ["select"], travel: 0.4 } }, 2),
    strokes("case-ink", marks, 0.5, at, { ...detail, press: dir }, 1.34),
    ...[-1, 1].flatMap(s => [
      strokes("button-blue", [[[0, -1.6], [0, 1.2], [-s * 0.8, 1.7]]], 0.48, place(s * 17.9, 16.8, face + 1.42), { ...detail, press: { names: [s < 0 ? "soft-left" : "soft-right"], travel: 0.4 } }),
      strokes(s < 0 ? "button-green" : "button-red", [[[0, 1.7], [0, -1.2], [-s * 1, -1.7]]], 0.68, place(s * 17.9, 8.2, face + 1.42), { ...detail, press: { names: [s < 0 ? "call" : "end"], travel: 0.4 } }),
    ]),
  ];
}

function display(): Piece[] {
  const panel = plate(-24.1, 0, 24.1, 99, [3, 2.3, 2.3, 3], 5);
  const glass = spot(0, 59.8, 40.55, 54.05, 1.1, 3);
  const frame = inset(glass, -0.68);
  const camera = place(14.1, 94.4, face);
  const ear = place(0, 94.25, face);
  return [
    body(silver, panel, -5.1, face, { front: 0.96, back: 0.65, steps: 2 }, place(), { weight: 1.5, plain: true }),
    body(trim, panel, -5.42, -4.86, {}, place(), fine),
    body("case-silver", frame, face - 0.1, face + 0.18, {}, place(), fine),
    sheet("black-glass", glass, place(0, 0, face + 0.19), { tint: true, weight: 0.5 }),
    sheet("hole", roundRect(7.45, 2.55, 0.65, 3), ear, fine),
    dots(trim, 0.2, grid(10, 3, 0.65, 0.58), place(0, 94.25, face + 0.08), { seg: 6, only: "mesh" }),
    sheet("case-dusk", roundRect(2.9, 2.9, 0.58, 3), place(7.6, 94.4, face + 0.08), fine),
    pushed(trim, roundRect(7.4, 7.45, 1.85, 4), 0.72, 0.28, camera, fine, 2),
    sheet("black-glass", roundRect(6.4, 6.45, 1.5, 4), place(14.1, 94.4, face + 0.78), fine),
    stud("lens-grey", 1.78, 0.16, 0.04, place(14.1, 94.4, face + 0.8), fine, 16),
    sheet("hole", circle(0.96, 14), place(14.1, 94.4, face + 0.99), fine),
    ...[-1, 1].flatMap(s => [
      bar("case-silver", 1.15, 95.6, 0.6, 0.18, place(s * 21.85, 49.5, -5.65), detail, 1),
      ...[3.8, 95.2].flatMap(y => crossScrew(facing.back(s * 20.4, y, -5.44), 0.98)),
    ]),
    ...navigation(),
  ];
}

const cameraY = 72;
const cameraR = 18.25;

// At the rear the two halves slide sideways behind the fixed silver ring.
// The knurled rim and the shutter move together through a short arc.
function camera(state?: DeviceState): Piece[] {
  const centre = facing.back(0, cameraY, rear);
  const lens = roundRect(13.35, 13.35, 3.15, 4);
  const light = spot(-11.3, 0, 6.8, 6.7, 1.3, 3);
  const open = openOf(state, "lens");
  return [
    stud("case-ink", cameraR + 0.85, 0.44, 0.12, centre, fine, 32),
    stud("case-silver", cameraR, 0.78, 0.26, centre, fine, 32),
    body(trim, circle(17.7, 32), 0.65, 1.34, { holes: [lens, light] }, centre, fine),
    sheet("black-glass", lens, centre, { ...fine, lift: 0.83 }),
    stud("lens-grey", 5.35, 0.27, 0.08, facing.back(0, cameraY, rear - 0.86), fine, 20),
    stud("case-black", 3.65, 0.24, 0.07, facing.back(0, cameraY, rear - 1.05), fine, 20),
    sheet("button-yellow", inset(light, 0.72), centre, { ...fine, lift: 1.1 }),
    sheet("console-white", inset(light, 1.9), centre, { ...detail, lift: 1.16 }),
    ...[-1, 1].map(s => {
      const halves = plate(0, -6.6, 6.7, 6.6, [2.75, 2.75, 0, 0], 3);
      const position = facing.back(0, cameraY, rear - 1.2).multiply(place(s * (0.08 + open * 6.55), 0, 0, 0, 0, s === 1 ? 0 : 180));
      return body("case-ink", halves, 0, 0.34, {}, position, { ...fine, only: "mesh" });
    }),
  ];
}

function grip(): Gadget {
  const centre = facing.back(0, cameraY, rear - 1.35);
  const rim = circle(17.6, 32);
  return { pieces: [
    body("case-silver", rim, 0, 0.46, { holes: [circle(15.5, 32)] }, centre, fine),
    ...Array.from({ length: 7 }, (_, i) => bar(trim, 0.65, 2.4, 0.58, 0.12,
      centre.clone().multiply(place(0, 0, 0, 0, 0, 32 + 4.6 * i)).multiply(place(0, 16.3, 0.57)), detail, 1)),
  ] };
}

const cover = filleted([
  [-21.7, 3.4, 2.2], [21.7, 3.4, 2.2], [21.7, 55.7, 2.3], [14.2, 55.7, 1.4],
  [10.3, 53.4], [5.2, 52.6], [0, 52.2], [-5.2, 52.6], [-10.3, 53.4],
  [-14.2, 55.7, 1.4], [-21.7, 55.7, 2.3],
], 3);
const latch = spot(0, 6.6, 11.8, 4.1, 1.1, 3);
const well = plate(-20.95, 7.15, 20.95, 51.85, 1.35, 3);

export function n95Back(): Gadget {
  return { pieces: [
    body(plum, cover, rear - 0.35, rear + 1.35, { holes: [latch], back: 0.42, steps: 2 }, place(), { weight: 1, plain: true }),
    ...[-1, 1].flatMap(s => [12.5, 32.3, 47.8].map(y => bar("case-ink", 1.25, 4.25, 1.52, 0.14, place(s * 20.8, y, rear + 2), detail, 1))),
    ...[-1, 1].map(s => bar("case-ink", 5.2, 1.5, 1.35, 0.2, place(s * 14, 52.6, rear + 1.8), detail, 1)),
  ] };
}

export function n95Battery(): Gadget {
  const at = facing.top(0, 43.6, 0);
  return { pieces: [
    body("plastic-charcoal", plate(-20.3, 0, 20.3, 43.5, 1, 3), -3.25, 3.25, { front: 0.35, back: 0.35, steps: 2 }, place(), fine),
    bar("case-ink", 39.3, 3.2, 6.58, 0.3, place(0, 41.8), fine, 1),
    ...contacts(at, 3, 3.4, 3.45),
    ...[-1, 1].map(s => bar("case-ink", 1.25, 2.85, 3.5, 0.1, place(s * 20.25, 40.5), detail, 1)),
    sheet("plastic-char", spot(0, 20.3, 38, 37, 0.75, 3), facing.back(0, 0, -3.28), fine),
  ] };
}

function bay(): Piece[] {
  const floor = facing.back(0, 0, -10.15);
  const tray = facing.back(10, 36, -10.4);
  const latchAt = facing.back(0, 6.6, -17.4);
  return [
    body("case-ink", plate(-25.6, 1, 25.6, 97.6, 3, 4), -17.1, deck, { holes: [well], back: 0.6, steps: 2 }, place(), { ...fine, only: "mesh" }),
    body(plum, plate(-25.6, 1, 25.6, 97.6, 3, 4), rear, -17.1, { holes: [inset(cover, -0.28)], back: 0.75, steps: 2 }, place(), detail),
    body("case-ink", plate(-25.6, 1, 25.6, 97.6, 3, 4), -10.1, deck, {}, place(), fine),
    sheet("case-silver", well, floor, detail),
    sheet("case-dusk", roundRect(19.6, 16, 1.3, 3), tray, fine),
    body("case-silver", roundRect(19.2, 15.8, 1.1, 3), 0, 0.47, { holes: [roundRect(9, 11, 0.7, 2)] }, tray, fine),
    flats("gold", [-2.5, 2.5].flatMap(x => [-3.45, 0, 3.45].map(y => spot(x, y, 2.1, 1.5, 0.4, 2))), tray, { ...detail, lift: 0.23 }),
    ...contacts(facing.bottom(0, 51.8, -13.55), 3, 3.4, 3.4),
    ...[-1, 1].map(s => bar("case-silver", 0.78, 2.4, 4.3, 0.15, place(s * 19.8, 49.7, -13.8), detail, 1)),
    sheet("hole", latch, facing.back(0, 0, -17.2), detail),
    pushed(trim, roundRect(10.65, 3.4, 1.15, 3), 1.7, 0.35, latchAt, { ...fine, press: { names: ["release"], travel: 0.54 } }, 2),
  ];
}

function edges(): Piece[] {
  const at = (side: number, y: number, z = -12.6) => side > 0 ? facing.right(25.6, y, z) : facing.left(-25.6, y, z);
  const keyAt = (name: string, y: number, height: number) => [
    sheet("hole", roundRect(5.6, height + 0.48, 1.1, 3), at(1, y), detail),
    pushed("case-ink", roundRect(5.1, height, 1.05, 3), 0.68, 0.22, at(1, y), { ...fine, press: { names: [name], travel: 0.46 } }, 2),
  ];
  const port = facing.bottom(0, 1, -12.4);
  const mini: Point[] = [[-3.74, -1.55], [3.74, -1.55], [3.74, 0.32], [2.9, 1.52], [-2.9, 1.52], [-3.74, 0.32]];
  return [
    ...[-1, 1].flatMap(s => [
      sheet("hole", roundRect(6.2, 9.7, 1.2, 3), at(s, 84.8), fine),
      sheet(trim, roundRect(5.7, 9.2, 1.1, 3), at(s, 84.8), { ...detail, lift: 0.08 }),
      dots("hole", 0.72, grid(3, 4, 1.63, 2.08), at(s, 84.8).multiply(place(0, 0, 0.16)), { seg: 8 }),
    ]),
    ...pinJack("case-ink", 3.38, 0.65, at(-1, 63.5)),
    sheet("black-glass", roundRect(4.1, 11, 1, 3), at(-1, 42), fine),
    ...keyAt("shutter", 15.6, 12.7), ...keyAt("gallery", 32.2, 8.65),
    sheet("hole", roundRect(5.1, 14.2, 1.2, 3), at(1, 64.2), detail),
    pushed(trim, roundRect(4.6, 13.5, 1, 3), 0.68, 0.23, at(1, 64.2), { ...fine, press: { names: ["volume-up", "volume-down"], travel: 0.42, tilt: true } }, 2),
    ...[-1, 1].map(s => sheet("case-ink", roundRect(2.2, 0.53, 0.16, 1), at(1, 64.2 + s * 4.2).multiply(place(0, 0, 0.7)), { ...detail, press: { names: ["volume-up", "volume-down"], travel: 0.42, tilt: true } })),
    ...pinJack("case-silver", 2.1, 0.35, facing.bottom(-17, 1, -12.5)),
    sheet("hole", mini, port, fine),
    sheet("case-silver", roundRect(5.5, 0.55, 0.15, 1), port, { ...detail, lift: 0.12 }),
    ...[-2, -1, 0, 1, 2].map(i => sheet("gold", roundRect(0.36, 0.25, 0.1, 1), port.clone().multiply(place(i * 1.05, 0.37, 0.17)), detail)),
    sheet("hole", roundRect(1.6, 3.6, 0.65, 3), facing.bottom(19.4, 1, -12.8), fine),
    sheet("hole", circle(0.67, 12), facing.bottom(12.8, 1, -12.8), detail),
    pushed("rubber", roundRect(9.8, 3.2, 1.3, 3), 1.55, 0.3, facing.top(0, 97.2, -12), { ...fine, press: { names: ["power"], travel: 0.48 } }, 2),
  ];
}

function cardCover(): Gadget {
  const at = facing.left(-25.62, 15.5, -11.55);
  return { pieces: [
    pushed(plum, roundRect(6.4, 13.6, 0.76, 3), 0.65, 0.18, at, fine, 1),
    bar("case-silver", 4.5, 1.4, 0.54, 0.15, facing.left(-26.2, 10.6, -11.55), detail, 1),
  ] };
}

export function n95(_lay?: Lay, state?: DeviceState): Doored {
  const model: Doored = { pieces: [
    ...bay(), ...edges(), ...camera(state), ...numberPad(), ...mediaPad(),
    sheet("hole", roundRect(2.4, 11.9, 0.55, 3), facing.left(-25.63, 15.5, -10.15), fine),
    ...[-1, 1].map(s => bar("case-silver", 1.8, 59.4, 1.2, 0.28, place(s * 21.5, 56, -5.86), detail, 1)),
    ...[-1, 1].flatMap(s => [26.4, 85.6].map(y => bar("case-ink", 2.8, 1.35, 1.1, 0.18, place(s * 21.5, y, -5.9), detail, 1))),
  ] };
  const places = placesOf(key);
  fitted(model, place(), n95Back(), "back", state, key);
  fitted(model, place(...places.battery.at), n95Battery(), "battery", state, key);
  for (const door of model.doors ?? []) door.behind = true;
  for (const [name, part] of [["lens", grip()], ["card", cardCover()]] as const) {
    if (opens(state, name)) {
      const door = doorOf(key, name, state, part);
      door.behind = true;
      model.doors = [...(model.doors ?? []), door];
    } else model.pieces = [...model.pieces, ...part.pieces];
  }
  if (opens(state, "keypad") || opens(state, "media")) {
    const keypad = doorOf(key, "keypad", state, { pieces: [] });
    const media = doorOf(key, "media", state, { pieces: display() });
    media.on = keypad;
    media.pressed = state?.pressed;
    model.doors = [...(model.doors ?? []), keypad, media];
  } else model.pieces = [...model.pieces, ...display()];
  return model;
}
