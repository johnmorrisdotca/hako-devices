// The Insta360 ONE X, 48 by 28 by 115 mm as its maker states it: a soft black body with round sides, a dome lens near the top of each face, a round screen over two round keys on the front, the battery behind a door
// on the right side, the cable's socket open on the left and the thread for a stick in a slotted foot. Outlines follow review photographs; the battery's shape follows a photograph of a replacement made to fit it.
// The thickness under the domes, the travel and the places read off photographs taken at an angle are estimates.
import { port } from "../ports.ts";
import { HATCHES } from "../../camera-moving.ts";
import type { DeviceState } from "../../moving.ts";
import type { Doored } from "../doors.ts";
import { bar, circle, facing, type Gadget, moveAll, type Piece, place, type Point, roundRect, sheet, stud } from "../solid.ts";
import { boxMark, detail, fine, hatch, holes, lensAt, loadPack, main, packOf } from "./camera-parts.ts";
import { plate } from "./flat-shell.ts";
import { body } from "./pocket-parts.ts";

/** Half the width, the height, and half the thickness under the domes; EASE is how far the faces round into the sides. */
const [W, H, D, EASE] = [24, 115, 11, 4.4];
/** The battery's room, open to the right side: in to IN, from FLOOR to ROOF, ROOM either side of the middle. */
const [IN, FLOOR, ROOF, ROOM] = [-11.2, 39.6, 77.4, 5.9];

const outline = plate(-W, 0, W, H, 11, 6);
/** The same outline with the room let into its right edge, after the corner that comes before it. */
const notched: Point[] = [...outline.slice(0, 7), [W, FLOOR], [IN, FLOOR], [IN, ROOF], [W, ROOF], ...outline.slice(7)];

function shell(): Piece[] {
  return [
    body("case-matte", outline, -D, -ROOM, { back: EASE, steps: 3 }, place(), main),
    body("case-matte", notched, -ROOM, ROOM, {}, place(), fine),
    body("case-matte", outline, ROOM, D, { front: EASE, steps: 3 }, place(), main),
    sheet("matte-black", roundRect(2 * ROOM, ROOF - FLOOR, 0.6, 2), facing.right(IN, (FLOOR + ROOF) / 2, 0), { weight: 0.4, lift: 0.02 }),
  ];
}

const lens = (): Piece[] => lensAt(0, 92, D, 8.6, 3, "matte-black");

function front(): Piece[] {
  const key = (name: string, y: number, r: number): Piece[] => [
    sheet("hole", circle(r + 0.6, 32), place(0, y, D), { weight: 0.5, lift: 0.04 }),
    stud("case-matte", r, 0.5, 0.25, place(0, y, D), { ...fine, press: { names: [name], travel: 0.5 } }, 32),
  ];
  return [
    ...lens(),
    ...holes(place(0, 0, D), [[0, 105.5]], 0.55),
    sheet("hole", circle(11.2, 48), place(0, 66.5, D), { weight: 0.7, lift: 0.05 }),
    sheet("black-glass", circle(10.6, 48), place(0, 66.5, D), { weight: 0.3, lift: 0.09 }),
    ...key("shutter", 46, 6.4),
    ...key("power", 29.5, 4.3),
    sheet("plastic-white", roundRect(5.6, 1, 0.5, 3), place(0, 18.8, D), { weight: 0.3, lift: 0.05 }),
    ...holes(place(0, 0, D), [[0, 12]], 0.45),
  ];
}

function back(): Piece[] {
  return [
    ...moveAll(place(0, 0, 0, 0, 180, 0), lens()),
    sheet("led-green", roundRect(5.6, 1, 0.5, 3), facing.back(0, 60, -D), { weight: 0.3, lift: 0.05 }),
    boxMark("band-grey", facing.back(0, 34, -D - 0.05), 7),
    ...holes(facing.back(0, 0, -D), [[0, 7]], 0.5),
  ];
}

/** The speaker's long slot on top, the socket on the left, and the slotted foot with its four screws round the thread. */
function ends(): Piece[] {
  const top = facing.top(0, H, 0), usb = facing.left(-W, 26.5, 0), foot = facing.bottom(0, 0, 0);
  return [
    sheet("hole", roundRect(25, 7.4, 3.6, 6), top, { weight: 0.5, lift: 0.04 }),
    sheet("plastic-charcoal", roundRect(24.2, 6.6, 3.2, 6), top, { weight: 0.4, lift: 0.08 }),
    ...holes(top, Array.from({ length: 5 }, (_, i): Point => [(i - 2) * 1.8, 0]), 0.45),
    sheet("hole", roundRect(8.4, 23, 4, 6), usb, { weight: 0.5, lift: 0.04 }),
    sheet("plastic-charcoal", roundRect(7.6, 22.2, 3.6, 6), usb, { weight: 0.4, lift: 0.08 }),
    // The cable type is estimated from the opening.
    ...port("micro-usb", usb.clone().multiply(place(0, 0, 0, 0, 0, 90))),
    sheet("plastic-charcoal", roundRect(26, 13.4, 6.4, 6), foot, { weight: 0.6, lift: 0.05 }),
    ...[-9.6, -7.6, -5.6, 5.6, 7.6, 9.6].map((x) => sheet("hole", roundRect(0.9, 7, 0.4, 2), facing.bottom(x, 0, 0), { weight: 0.25, lift: 0.1 })),
    ...[[-11, -3.4], [-11, 3.4], [11, -3.4], [11, 3.4]].map(([x, z]) => sheet("steel", circle(0.9, 10, x, z), foot, { ...detail, lift: 0.12 })),
    sheet("steel", circle(3.9, 28), foot, { weight: 0.45, lift: 0.1 }),
    sheet("hole", circle(2.9, 24), foot, { weight: 0.3, lift: 0.14 }),
  ];
}

/** The battery door: a long plate on the right side, hinged at its top, with its sliding catch near the foot. */
function door(): Gadget {
  const at = facing.right(W + 0.62, 45, 0);
  return { pieces: [
    bar("case-matte", 1.1, 47, 12.6, 0.5, place(W + 0.05, 58.6, 0), fine, 1),
    // the pad inside that presses on the battery
    sheet("rubber-grey", roundRect(7, 36, 1, 2), facing.left(W - 0.5, 58.6, 0), { weight: 0.4, lift: 0.02 }),
    sheet("hole", roundRect(9.4, 4, 1.4, 3), at, { weight: 0.5, lift: 0.04 }),
    sheet("plastic-charcoal", roundRect(8, 1.7, 0.7, 2), at.clone().multiply(place(0, -0.6, 0)), { weight: 0.4, lift: 0.14 }),
  ] };
}

function oneX(_lay?: unknown, state?: DeviceState): Doored {
  const key = "insta360-one-x";
  const model: Doored = { pieces: [...shell(), ...front(), ...back(), ...ends()] };
  hatch(model, key, state, door(), false);
  loadPack(model, key, INSTA360_ONE_PACKS[HATCHES[key].battery](), state);
  return model;
}

export const INSTA360_ONE_PACKS: Readonly<Record<string, () => Gadget>> = {
  "insta360-one-x-battery": () => packOf("insta360-one-x-battery", "matt-black", "plastic-charcoal", "plastic-charcoal", 3),
};

export const INSTA360_ONES = {
  "insta360-one-x": oneX,
  ...INSTA360_ONE_PACKS,
};
