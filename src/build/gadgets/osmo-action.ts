// The DJI body of the Osmo Action 3, 4 and 5 Pro, 70.5 by 44.2 by 32.8 mm: a square colour screen on the front beside the lens in its ribbed ring, a large screen behind, the shutter on top, the quick-switch key over
// the cable's door on the right and the battery door on the left. Outlines follow photographs of an Action 3 and a 5 Pro and the drawings in the Action 3's manual. Travel and swings are estimates.
import { HATCHES } from "../../camera-moving.ts";
import type { DeviceState } from "../../moving.ts";
import { doorOf, type Doored, opens } from "../doors.ts";
import type { Material } from "../kit.ts";
import type { Lay } from "../placing.ts";
import { bar, circle, facing, type Gadget, type Piece, place, type Point, roundRect, sheet, stud } from "../solid.ts";
import { strokes } from "./calculator-parts.ts";
import { boxMark, detail, fine, hatch, lensAt, loadPack, main, packOf, powerSign, ring, screenOff, squareKey } from "./camera-parts.ts";
import { plate } from "./flat-shell.ts";
import { body } from "./pocket-parts.ts";

const [W, H, R] = [70.5, 43.4, 4];
const [BACK, FRONT, TIP] = [-16.4, 12, 16.4];
/** The battery's room, open to the left side: in to IN, from FLOOR to ROOF, from Z1 to Z2. */
const [IN, FLOOR, ROOF, Z1, Z2] = [2.2, 4, 40.4, -10, 3];
const [LX, LY, LR] = [17.7, 28.6, 14.4];

const outline = plate(-W / 2, 0, W / 2, H, R, 6);
/** The same outline with the room let into its left edge, after the three corners that come before it. */
const notched: Point[] = [...outline.slice(0, 21), [-W / 2, ROOF], [IN, ROOF], [IN, FLOOR], [-W / 2, FLOOR], ...outline.slice(21)];

function shell(skin: Material): Piece[] {
  return [
    body(skin, outline, BACK, Z1, { back: 1.4, steps: 2 }, place(), main),
    body(skin, notched, Z1, Z2, {}, place(), fine),
    body(skin, outline, Z2, FRONT, { front: 1.4, steps: 2 }, place(), main),
    sheet("matte-black", roundRect(Z2 - Z1, ROOF - FLOOR, 0.6, 2), facing.left(IN, (FLOOR + ROOF) / 2, (Z1 + Z2) / 2), { weight: 0.4, lift: 0.02 }),
    // the two slots underneath that a mount clicks into
    ...[-16, 16].map((x) => sheet("hole", roundRect(9, 5.4, 1, 2), facing.bottom(x, 0, -2), { weight: 0.3, lift: 0.04 })),
    ...[20, 24].map((x) => sheet("hole", roundRect(1.6, 6, 0.7, 2), facing.top(x, H, 0), { weight: 0.3, lift: 0.04 })),
  ];
}

function front(line: Material): Piece[] {
  const at = place(0, 0, FRONT);
  const ribs = Array.from({ length: 44 }, (_, i): Point[] => {
    const a = (i * Math.PI) / 22;
    return [[12.6 * Math.cos(a), 12.6 * Math.sin(a)], [13.9 * Math.cos(a), 13.9 * Math.sin(a)]];
  });
  const plateAt = place(19.4, 7, FRONT);
  return [
    ...screenOff(place(-18, 21.6, FRONT + 0.05), 31, 36.6, 2, 2),
    boxMark("band-grey", place(-27.4, 6.4, FRONT + 0.14), 4.4),
    sheet("led-green", roundRect(1.4, 2.6, 0.6, 3), place(-6, 6.4, FRONT), { weight: 0, lift: 0.14 }),
    stud("matte-black", LR, TIP - FRONT, 0.8, place(LX, LY, FRONT), main, 40),
    strokes("plastic-charcoal", ribs, 0.5, place(LX, LY, TIP), { weight: 0 }, 0.04),
    sheet("plastic-black", circle(11.6, 40), place(LX, LY, TIP), { weight: 0.5, lift: 0.08 }),
    strokes(line, [ring(9.8)[0]], 0.34, place(LX, LY, TIP), { weight: 0 }, 0.12),
    ...lensAt(LX, LY, TIP - 0.5, 5.6, 0.6),
    // the plate under the lens, with its two tiny holes
    sheet("matte-black", roundRect(26, 7, 2, 4), plateAt, { weight: 0.6, lift: 0.06 }),
    sheet("hole", circle(0.5, 8, -11, 0), plateAt, { ...detail, lift: 0.1 }),
    sheet("hole", circle(0.5, 8, 11, 0), plateAt, { ...detail, lift: 0.1 }),
  ];
}

function keys(line: Material): Piece[] {
  const top = facing.top(-18.8, H, -2);
  const press = { names: ["shutter"], travel: 0.7 };
  const side = facing.right(W / 2, 31, -3);
  return [
    sheet("hole", circle(7.6, 28), top, { weight: 0.4, lift: 0.03 }),
    stud("case-matte", 7, 0.9, 0.35, top, { ...fine, press }, 28),
    strokes(line, ring(3.8), 0.6, top, { press, weight: 0 }, 0.93),
    ...squareKey("quick-switch", side, 10, 10, 0.6, null),
    strokes("band-grey", powerSign(0, 0, 2), 0.4, side, { press: { names: ["quick-switch"], travel: 0.5 }, weight: 0 }, 0.63),
  ];
}

/** The battery door: the left side, hinged along its foot, with its catch. */
function door(skin: Material): Gadget {
  const at = facing.left(-W / 2 - 0.55, 24, (Z1 + Z2) / 2);
  return { pieces: [
    bar(skin, 1.2, ROOF - FLOOR - 0.2, Z2 - Z1 - 0.2, 0.4, place(-W / 2 + 0.05, (FLOOR + ROOF) / 2, (Z1 + Z2) / 2), fine, 1),
    sheet("hole", roundRect(8.4, 8.4, 1.4, 3), at, { weight: 0.5, lift: 0.1 }),
    sheet("plastic-charcoal", roundRect(6.8, 6.8, 1, 3), at, { weight: 0.3, lift: 0.16 }),
  ] };
}

/** The cable's socket under the quick-switch key, and its door. */
const socket = (): Piece[] => [
  sheet("hole", roundRect(11, 17, 1.6, 3), facing.right(W / 2, 14.4, -3), { weight: 0.3, lift: 0.02 }),
  sheet("steel", roundRect(3.4, 9, 1.6, 3), facing.right(W / 2, 14.4, -3), { ...detail, lift: 0.06 }),
];
function portDoor(skin: Material): Gadget {
  const at = facing.right(W / 2 + 0.85, 16.4, -3);
  return { pieces: [
    bar(skin, 0.9, 17.6, 11.6, 0.4, place(W / 2 + 0.4, 14.4, -3), fine, 1),
    sheet("plastic-charcoal", roundRect(5.4, 5.4, 1, 3), at, { weight: 0.45, lift: 0.05 }),
  ] };
}

function action(key: string, skin: Material, line: Material) {
  return (_lay?: Lay, state?: DeviceState): Doored => {
    const model: Doored = { pieces: [...shell(skin), ...front(line), ...screenOff(facing.back(0, 21.8, BACK), 62, 38, 3, 0.8), ...keys(line), ...socket()] };
    hatch(model, key, state, door(skin), false);
    const cover = portDoor(skin);
    if (opens(state, "port-door")) model.doors = [...(model.doors ?? []), doorOf(key, "port-door", state, cover)];
    else model.pieces = [...model.pieces, ...cover.pieces];
    loadPack(model, key, OSMO_PACKS[HATCHES[key].battery](), state);
    return model;
  };
}

export const OSMO_PACKS: Readonly<Record<string, () => Gadget>> = {
  "dji-osmo-action-battery": () => packOf("dji-osmo-action-battery", "matt-black", "plastic-charcoal"),
};

export const OSMOS = {
  "dji-osmo-action-3": action("dji-osmo-action-3", "console-ash", "player-orange"),
  "dji-osmo-action-4": action("dji-osmo-action-4", "console-ash", "player-orange"),
  "dji-osmo-action-5-pro": action("dji-osmo-action-5-pro", "case-matte", "button-red"),
  ...OSMO_PACKS,
};
