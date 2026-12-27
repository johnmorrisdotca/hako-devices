import type { DeviceState } from "../../moving.ts";
import { placesOf, plugOf } from "../../moving.ts";
import { type Doored, doorOf, opens } from "../doors.ts";
import { type Lay, seated } from "../placing.ts";
import { atDepth, bar, circle, facing, type Gadget, inset, type Piece, place, type Point, pushed, roundRect, sheet, skin, solid, turned } from "../solid.ts";
import { button } from "./controllers.ts";
import { layer } from "./flat-shell.ts";
import { eased } from "./handhelds-wide.ts";
import { fitted } from "./organiser-parts.ts";
import { hdmiSocket, seam, slats, usbSocket } from "./parts.ts";
import { crossScrew } from "./pocket-parts.ts";
import { cardSlot } from "./usb-parts.ts";
import { fine } from "./wii-u-controls.ts";
import { loadDisc } from "./wii-u-media.ts";

const key = "wii-u";
const gloss = "plastic-gloss";
const black = "matte-black";
const nose = 134.25;
const front = (x: number, y: number, z = nose) => facing.front(x, y, z);
const back = (x: number, y: number) => facing.back(x, y, -nose);
const side = (z: number, y: number) => facing.right(86, y, z);

// The ends roll into the deck and the floor. The front cap and
// the main case have the same cross section, separated by a narrow joint.
const half: Point[] = [[0, 23], [78, 23], [80.5, 22.6], [82.8, 20.8], [84.4, 17.2], [85.5, 11], [86, 0]];
const section: Point[] = [
  ...half, ...half.slice(0, -1).reverse().map(([x, y]): Point => [x, -y]),
  ...half.slice(1).map(([x, y]): Point => [-x, -y]), ...half.slice(1, -1).reverse().map(([x, y]): Point => [-x, y]),
].reverse();
const cutout = (x: number, y: number, w: number, h: number, r: number) =>
  roundRect(w, h, r, 4).map(([a, b]): Point => [a + x, b + y - 23]);
const slot = cutout(9, 32, 132, 5.6, 2.7);
const flap = cutout(13, 11, 84, 14.8, 1.6);

function shell(): Piece[] {
  const on = (z: number, shrink = 0) => atDepth(inset(section, shrink), z);
  const box = skin([on(-nose + 1, 0.6), on(-nose + 1.6), on(5)], 65);
  const drive = cutout(9, 32, 124, 3.5, 1.5);
  const deck = layer(section, 5, 119.6, [drive], [0, 0.3]);
  const cap = solid(gloss, layer(section, 119.9, nose, [slot, flap]), place(0, 23), { weight: 0.65, plain: true, crease: 70, line: skin([on(119.9), on(nose)], 70) });
  const hole = (x: number, y: number, w: number, h: number, depth: number) =>
    bar("hole", w, h, depth, 0, place(x, y, 120 + depth / 2), fine);
  return [
    solid(gloss, box, place(0, 23), { weight: 1.15, plain: true, crease: 70 }),
    solid(gloss, deck, place(0, 23), { weight: 0, plain: true, crease: 70 }),
    cap, hole(13, 11, 84, 14.7, 4.3),
    ...[29.8, 34.2].map(y => bar("hole", 128, 0.8, 13.5, 0, place(9, y, 126.9), fine)),
    ...[30.17, 33.83].map(y => bar("hole", 124, 0.25, 115, 0, place(9, y, 62.4), fine)),
    sheet("hole", roundRect(131, 5.3, 2.5, 3), front(9, 32, 134.25), { only: "drawing", weight: 0.42 }),
    solid(black, layer(inset(section, 0.35), 119.3, 120, [drive]), place(0, 23), fine),
    solid(black, skin([on(-nose, 0.55), on(-nose + 2, 0.5)]), place(0, 23), { plain: true, weight: 0.55 }),
    ...[-1, 1].map(s => seam([[-132, 0], [119.4, 0]], 0.34, facing.top(s * 72, 46, 0).multiply(place(0, 0, 0, 0, 0, 90)), { weight: 0.4 })),
    ...[-1, 1].flatMap(s => [-115, 113].map(z =>
      bar("rubber", 18, 1.7, 4, 0.7, place(s * 59, -0.65, z), { plain: true, weight: 0.45 }, 1))),
    sheet("plastic-charcoal", roundRect(90, 24, 1.5, 2), facing.bottom(0, -0.05, -106), fine),
    ...[-1, 1].map(s => sheet("plastic-char", roundRect(7, 5, 0.5, 2), facing.bottom(s * 74, -0.05, 109), fine)),
  ];
}

function reader(): Piece[] {
  const well = front(13, 11, 124.3);
  const opening = roundRect(84, 14.8, 1.6, 4);
  return [
    sheet("plastic-char", opening, well, fine),
    sheet("hole", opening, front(13, 11), { weight: 0.32, only: "drawing" }),
    ...[23, 42].flatMap(x => usbSocket(front(x, 11, 124.45)).map(p => ({ ...p, only: "mesh" as const }))),
    ...[13, 32.5].map(x => bar(black, 1.2, 13, 7.4, 0.25, place(x, 11, 128), fine, 1)),
    sheet("console-night", roundRect(35, 10, 1, 2), front(-8, 11.2, 124.5), fine),
    cardSlot(front(-8, 11.2, 124.65), 25, 3.3, fine),
    ...[-12, -9, -6, -3, 0].map(x => bar("gold", 1.5, 0.25, 3, 0, place(x, 10, 125.6), fine)),
    ...button("sync", 0.45, "wire-red", 1.85, 0.9, front(-37, 10), { edge: 0.3, seg: 14 }),
    ...button("power", 0.7, black, 4.7, 1.2, front(-70, 9.4), { edge: 0.5, seg: 20 }),
    pushed(black, roundRect(11.3, 6.3, 3, 4), 1.1, 0.45, front(-70, 28.4), { weight: 0.55, press: { names: ["eject"], travel: 0.65 } }, 1),
    ...[19, 37].map(y => sheet(y === 19 ? "led-blue" : "plastic-dove-grey", circle(0.9, 12), front(-70, y), fine)),
    seam(circle(2, 18).slice(6, 17), 0.44, front(-70, 9.4, 135.47), { ...fine, press: { names: ["power"], travel: 0.7 }, mat: "plastic-white" }),
    sheet("plastic-white", roundRect(0.55, 2.4, 0.14, 1), front(-70, 11, 135.5), { ...fine, press: { names: ["power"], travel: 0.7 } }),
    sheet("plastic-white", [[-1.8, -0.75], [1.8, -0.75], [0, 1.15]], front(-70, 29.2, 135.4), { ...fine, press: { names: ["eject"], travel: 0.65 } }),
    sheet("plastic-white", roundRect(3.8, 0.42, 0.1, 1), front(-70, 27.3, 135.4), { ...fine, press: { names: ["eject"], travel: 0.65 } }),
  ];
}

function cover(): Gadget {
  return { pieces: [
    pushed(black, roundRect(83.2, 14, 1.4, 4), 1.6, 0.35, front(13, 11, 132.65), { weight: 0.65, plain: true }, 1),
    sheet("hole", roundRect(13, 0.95, 0.35, 2), front(13, 17.5, 134.25), fine),
    ...[-25, 51].map(x => bar(black, 3, 2, 2, 0.3, place(x, 4.3, 132.6), fine, 1)),
  ] };
}

function vents(): Piece[] {
  const grilles = (z: number, y: number, rows: number) =>
    Array.from({ length: rows }, (_, i) => slats("hole", 4, 13.4, 12.2, 3.1, 0, side(z, y + 4.2 * i), { ...fine, lift: 0.16 }));
  return [
    ...[0, 1].map(i => slats("hole", 4, 13.2, 12, 3, 0, facing.top(65 + 4 * i, 46, -49).multiply(place(0, 0, 0, 0, 0, 90)), { weight: 0.32 })),
    ...grilles(39, 9, 4), ...grilles(-53, 10, 7),
    ...[39, -53].map(z => sheet("hole", roundRect(52, z > 0 ? 15 : 28, 0.5, 1), side(z, z > 0 ? 15.3 : 22.6), { only: "drawing", weight: 0.4 })),
    seam([[-70, -14], [70, -14], [70, 14], [-70, 14], [-70, -14]], 0.45, side(-7, 23), fine),
    ...[-113, 110].map(z => sheet("hole", roundRect(14.5, 5.6, 2.6, 4), side(z, 23), fine)),
    ...[-113, 110].map(z => sheet("plastic-char", roundRect(11.8, 3.8, 1.6, 3), side(z, 23), { ...fine, lift: 0.16 })),
    ...[-75, 75].map(z => sheet("plastic-char", roundRect(7, 6, 0.7, 2), side(z, 28), fine)),
  ];
}

export function powerSocket(at: ReturnType<typeof place>): Piece[] {
  const outer: Point[] = [[-8, -4], [-6, -5.6], [8, -5.6], [8, 5.6], [-6, 5.6], [-8, 4]];
  return [
    sheet("pad-gold", outer, at, { weight: 0.4 }),
    sheet("hole", inset(outer, 1), at, { ...fine, lift: 0.13 }),
    ...[-3.5, 3.5].map(x => sheet("steel", circle(1.25, 12, x), at, { ...fine, lift: 0.22 })),
  ];
}

function rear(): Piece[] {
  const air = back(-31, 22);
  return [
    ...powerSocket(back(65, 12)),
    sheet(black, roundRect(26, 12, 1, 2), back(37, 12), fine),
    sheet("hole", [[-10, -4], [10, -4], [10, 2], [7, 4], [-7, 4], [-10, 2]], back(37, 12), { ...fine, lift: 0.16 }),
    ...Array.from({ length: 6 }, (_, i) => sheet("steel", roundRect(1, 2, 0.2, 1), back(29 + i * 3, 12), { ...fine, lift: 0.24 })),
    sheet("wire-red", roundRect(10, 7, 0.9, 2), back(37, 28), fine),
    sheet("hole", roundRect(7.2, 4.4, 0.5, 2), back(37, 28), { ...fine, lift: 0.15 }),
    ...hdmiSocket(back(10, 12)),
    ...[15, 24].flatMap(y => usbSocket(back(-66, y))),
    sheet("hole", roundRect(42, 39, 1, 2), air, { weight: 0.55 }),
    ...Array.from({ length: 7 }, (_, i) => slats("hole", 3, 13.1, 11.6, 4.6, 0, back(-31, 5.8 + i * 5.4), { ...fine, lift: 0.15 })),
    ...[-13, 0, 13].map(x => sheet("plastic-charcoal", roundRect(0.9, 38, 0, 1), back(x - 31, 22), { ...fine, lift: 0.25 })),
    ...Array.from({ length: 6 }, (_, i) => sheet("plastic-charcoal", roundRect(40, 0.95, 0, 1), back(-31, 8.5 + i * 5.4), { ...fine, lift: 0.29 })),
  ];
}

export const coinCell = (): Gadget => ({ pieces: [
  turned("steel", [[0, 0], [8.7, 0], [8.9, 0.25], [8.9, 0.55], [9.6, 0.7], [10, 1.1], [10, 2.7], [9.65, 3.2], [0, 3.2]], place(), { plain: true }, 36),
  turned("rubber", [[8.9, 0.3], [9.6, 0.5], [9.6, 0.7], [8.9, 0.62]], place(), fine, 28),
] });

export function drawer(_lay?: Lay, state?: DeviceState): Doored {
  const model: Doored = { pieces: [
    bar(black, 28, 1.5, 25, 0.65, place(-13, 0.75, 0), { plain: true }, 1),
    bar("plastic-char", 1.2, 4.8, 24, 0.35, place(-26, 3.5, 0), fine, 1),
    ...[-11.5, 11.5].map(z => bar(black, 26, 4.8, 1.5, 0.3, place(-13, 2.6, z), fine, 1)),
    pushed(black, roundRect(27, 9.7, 1.6, 3), 2.4, 0.5, facing.right(0, 0.75, 0), { plain: true }, 1),
    ...crossScrew(facing.right(2.4, 0.7, 0), 1.7),
    sheet("steel", circle(7, 18), facing.top(-14, 1.52, 0), fine),
  ] };
  fitted(model, place(-14, 1.5, 0), coinCell(), "cell", state);
  return model;
}

export function verticalStand(): Gadget {
  const outline: Point[] = [[-43, 0], [43, 0], [43, 2], [34, 9], [25, 31], [22, 32], [21, 16], [17, 9], [0, 8], [-17, 9], [-21, 16], [-22, 32], [-25, 31], [-34, 9], [-43, 2]];
  return { pieces: [-110, 110].flatMap(z => [
    solid(black, skin([atDepth(eased(outline), z - 8), atDepth(eased(outline), z + 8)], 44), place(), { plain: true }),
    bar("rubber", 43, 1, 12, 0.35, place(0, 7.8, z), fine, 1),
    ...[-32, 32].map(x => bar("rubber", 14, 1.1, 11, 0.35, place(x, -0.5, z), fine, 1)),
  ]) };
}

export function wiiU(_lay?: Lay, state?: DeviceState): Doored {
  const model: Doored = { pieces: [
    ...shell(), ...reader(), ...vents(), ...rear(),
    sheet("hole", roundRect(28, 10, 1.5, 2), side(101, 7.7), fine),
  ] };
  const door = cover();
  if (opens(state, "flap")) model.doors = [doorOf(key, "flap", state, door)];
  else model.pieces = [...model.pieces, ...door.pieces];
  const bay = placesOf(key).battery;
  const plug = plugOf(bay.takes[0]);
  if (plug) fitted(model, seated(bay, plug), drawer(), "battery", state, key);
  loadDisc(model, state);
  return model;
}
