// The DJI body of the Osmo Action 3, 4 and 5 Pro, 70.5 by 44.2 by 32.8 mm: a square colour screen on the front beside the lens in its ribbed ring, a large screen behind, the shutter on top, the quick-switch key over
// the cable's door on the right and the battery door on the left. Outlines follow photographs of an Action 3 and a 5 Pro and the drawings in the Action 3's manual. The three differ as photographs of each show:
// the Action 3 is dark grey with orange rings and two slots on top, the Action 4 black with a red shutter ring, a thin gold ring round the lens and eight holes on top, the 5 Pro black with red rings and four slots.
// Travel and swings are estimates.
import { HATCHES } from "../../camera-moving.ts";
import type { DeviceState } from "../../moving.ts";
import { doorOf, type Doored, opens } from "../doors.ts";
import type { Material } from "../kit.ts";
import type { Lay } from "../placing.ts";
import { bar, circle, facing, type Gadget, type Piece, place, type Point, roundRect, sheet, stud } from "../solid.ts";
import { strokes } from "./calculator-parts.ts";
import { boxMark, detail, fine, gridOf, hatch, holes, lensAt, loadPack, main, packOf, powerSign, ring, screenOff, squareKey } from "./camera-parts.ts";
import { plate } from "./flat-shell.ts";
import { STROKES } from "./letters.ts";
import { body } from "./pocket-parts.ts";

const [W, H, R] = [70.5, 43.4, 4];
const [BACK, FRONT, TIP] = [-16.4, 12, 16.4];
/** The battery's room, open to the left side: in to IN, from FLOOR to ROOF, from Z1 to Z2. */
const [IN, FLOOR, ROOF, Z1, Z2] = [2.2, 4, 40.4, -10, 3];
const [LX, LY, LR] = [17.7, 28.6, 14.4];

const outline = plate(-W / 2, 0, W / 2, H, R, 6);
/** The same outline with the room let into its left edge, after the three corners that come before it. */
const notched: Point[] = [...outline.slice(0, 21), [-W / 2, ROOF], [IN, ROOF], [IN, FLOOR], [-W / 2, FLOOR], ...outline.slice(21)];

/** What tells the three apart: the colour of the body, of the ring round the lens and of the one on the shutter, and the openings of the microphone on top. */
interface Look {
  skin: Material;
  lens: Material;
  shutter: Material;
  mics: () => Piece[];
}

/** Slots across the top, at `xs`, each `long` from front to back. */
const slots = (xs: readonly number[], long: number, z: number): Piece[] => xs.map((x) => sheet("hole", roundRect(1.5, long, 0.7, 2), facing.top(x, H, z), { weight: 0.3, lift: 0.04 }));

function shell(skin: Material): Piece[] {
  return [
    body(skin, outline, BACK, Z1, { back: 1.4, steps: 2 }, place(), main),
    body(skin, notched, Z1, Z2, {}, place(), fine),
    body(skin, outline, Z2, FRONT, { front: 1.4, steps: 2 }, place(), main),
    sheet("matte-black", roundRect(Z2 - Z1, ROOF - FLOOR, 0.6, 2), facing.left(IN, (FLOOR + ROOF) / 2, (Z1 + Z2) / 2), { weight: 0.4, lift: 0.02 }),
    // the two slots underneath that a mount clicks into
    ...[-16, 16].map((x) => sheet("hole", roundRect(9, 5.4, 1, 2), facing.bottom(x, 0, -2), { weight: 0.3, lift: 0.04 })),
  ];
}

function front(lens: Material): Piece[] {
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
    strokes(lens, [ring(9.8)[0]], 0.34, place(LX, LY, TIP), { weight: 0 }, 0.12),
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
  const side = facing.right(W / 2, 31.4, -3);
  const quick = { names: ["quick-switch"], travel: 0.5 };
  return [
    sheet("hole", circle(7.6, 28), top, { weight: 0.4, lift: 0.03 }),
    stud("case-matte", 7, 0.9, 0.35, top, { ...fine, press }, 28),
    strokes(line, ring(3.8), 0.6, top, { press, weight: 0 }, 0.93),
    ...squareKey("quick-switch", side, 10, 12.4, 0.6, null),
    strokes("band-grey", powerSign(0, 2.4, 2), 0.4, side, { press: quick, weight: 0 }, 0.63),
    strokes("band-grey", ["Q", "S"].flatMap((name, i) => STROKES[name].map((line) => line.map(([x, y]): Point => [x * 2.8 + (i - 0.5) * 2.4, y * 2.8 - 3]))), 0.34, side, { press: quick, weight: 0 }, 0.63),
  ];
}

/** The sliding catch of a door, with its arrow and the bar it slides to. */
function latch(at: ReturnType<typeof place>, up: boolean): Piece[] {
  const s = up ? 1 : -1;
  return [
    sheet("hole", roundRect(8, 8.4, 1.6, 3), at, { weight: 0.5, lift: 0.1 }),
    sheet("plastic-charcoal", roundRect(6.6, 7, 1.2, 3), at, { weight: 0.3, lift: 0.16 }),
    sheet("band-grey", [[-1.5, -0.5 * s], [1.5, -0.5 * s], [0, 1.8 * s]], at, { ...detail, lift: 0.22 }),
    sheet("band-grey", roundRect(3, 0.55, 0.25, 1), at.clone().multiply(place(0, -1.8 * s, 0)), { ...detail, lift: 0.22 }),
  ];
}

/** The battery door: the left side, hinged along its foot, with its catch. */
function door(skin: Material): Gadget {
  const at = facing.left(-W / 2 - 0.55, 24, (Z1 + Z2) / 2);
  return { pieces: [
    bar(skin, 1.2, ROOF - FLOOR - 0.2, Z2 - Z1 - 0.2, 0.4, place(-W / 2 + 0.05, (FLOOR + ROOF) / 2, (Z1 + Z2) / 2), fine, 1),
    ...latch(at.clone().multiply(place(0, -8, 0)), true),
  ] };
}

/** The cable's socket under the quick-switch key, and its door. */
const socket = (): Piece[] => [
  sheet("hole", roundRect(11, 17, 1.6, 3), facing.right(W / 2, 14.4, -3), { weight: 0.3, lift: 0.02 }),
  sheet("steel", roundRect(3.4, 9, 1.6, 3), facing.right(W / 2, 14.4, -3), { ...detail, lift: 0.06 }),
];
function portDoor(skin: Material): Gadget {
  const at = facing.right(W / 2 + 0.85, 11, -3);
  return { pieces: [
    bar(skin, 0.9, 17.6, 11.6, 0.4, place(W / 2 + 0.4, 14.4, -3), fine, 1),
    ...latch(at, false),
  ] };
}

function action(key: string, { skin, lens, shutter, mics }: Look) {
  return (_lay?: Lay, state?: DeviceState): Doored => {
    const model: Doored = { pieces: [...shell(skin), ...mics(), ...front(lens), ...screenOff(facing.back(0, 21.8, BACK), 62, 38, 3, 0.8), ...keys(shutter), ...socket()] };
    hatch(model, key, state, door(skin), false);
    const cover = portDoor(skin);
    if (opens(state, "port-door")) model.doors = [...(model.doors ?? []), doorOf(key, "port-door", state, cover)];
    else model.pieces = [...model.pieces, ...cover.pieces];
    loadPack(model, key, OSMO_PACKS[HATCHES[key].battery](), state);
    return model;
  };
}

/** The first Osmo Action, 65 by 42 by 35 mm with its lens: grey, the small front screen on the left, the lens's knurled ring rising past the top on the right with the microphone's grille under it, the shutter
 * and the power key on top and the quick-switch key on the right. Places follow photographs of one. Its battery door does not open: no photograph shows it open. */
function first(): Gadget {
  const [w, h] = [65, 42];
  const [back, face] = [-17.5, 10];
  const [x, y, r] = [16.6, 27.6, 15.2];
  const ribs = Array.from({ length: 36 }, (_, i): Point[] => {
    const a = (i * Math.PI) / 18;
    return [[(r - 1.6) * Math.cos(a), (r - 1.6) * Math.sin(a)], [(r - 0.2) * Math.cos(a), (r - 0.2) * Math.sin(a)]];
  });
  const power = facing.top(20, h, -3);
  const off = { names: ["power"], travel: 0.4 };
  const shot = facing.top(-17, h, -3);
  const press = { names: ["shutter"], travel: 0.7 };
  const side = facing.right(w / 2, 30, -4);
  const quick = { names: ["quick-switch"], travel: 0.5 };
  return { pieces: [
    body("console-ash", plate(-w / 2, 0, w / 2, h, 5, 6), back, face, { back: 1.4, front: 1.6, steps: 3 }, place(), main),
    ...screenOff(place(-14.6, 21.4, face + 0.05), 29, 33, 3, 2.6),
    stud("alu-dark", r, 7.5, 0.7, place(x, y, face), main, 44),
    strokes("case-matte", ribs, 0.7, place(x, y, face + 7.5), { weight: 0 }, 0.04),
    sheet("plastic-black", circle(r - 2, 40), place(x, y, face + 7.5), { weight: 0.5, lift: 0.08 }),
    ...lensAt(x, y, face + 7, 6.6, 0.8),
    // the name plate, left blank, and the microphone's grille under the lens
    sheet("matte-black", roundRect(21, 3.4, 0.8, 2), place(17, 10.6, face), { weight: 0.5, lift: 0.04 }),
    ...Array.from({ length: 15 }, (_, i) => sheet("hole", roundRect(0.75, 3.8, 0.3, 1), place(7.2 + i * 1.4, 5.8, face), { weight: 0.3, lift: 0.04 })),
    boxMark("band-grey", place(-24.5, 6.2, face + 0.2), 3.6),
    ...screenOff(facing.back(0, 21, back), 62, 39, 3.4, 4.4),
    sheet("hole", circle(6, 28), shot, { weight: 0.4, lift: 0.03 }),
    stud("case-matte", 5.4, 0.9, 0.35, shot, { ...fine, press }, 28),
    sheet("button-red", circle(1.1, 16), shot.clone().multiply(place(0, 0, 0.93)), { weight: 0, lift: 0.02, press }),
    sheet("hole", roundRect(3, 1.2, 0.6, 2), facing.top(-4, h, -3), { weight: 0.3, lift: 0.04 }),
    sheet("hole", circle(0.4, 8), facing.top(8, h, -3), { weight: 0.3, lift: 0.04 }),
    ...squareKey("power", power, 9.6, 10, 0.6, null),
    strokes("band-grey", powerSign(0, -0.4, 2), 0.4, power, { press: off, weight: 0 }, 0.63),
    ...squareKey("quick-switch", side, 9, 10, 0.6, null),
    strokes("band-grey", ["Q", "S"].flatMap((name, i) => STROKES[name].map((line) => line.map(([u, v]): Point => [u * 2.8 + (i - 0.5) * 2.4, v * 2.8]))), 0.34, side, { press: quick, weight: 0 }, 0.63),
    sheet("matte-black", roundRect(14, 16, 1.6, 3), facing.right(w / 2, 12, -4), { weight: 0.45, lift: 0.04 }),
    sheet("matte-black", roundRect(14, 30, 1.6, 3), facing.left(-w / 2, 20, -4), { weight: 0.45, lift: 0.04 }),
  ] };
}

export const OSMO_PACKS: Readonly<Record<string, () => Gadget>> = {
  "dji-osmo-action-battery": () => packOf("dji-osmo-action-battery", "matt-black", "plastic-charcoal"),
};

export const OSMOS = {
  "dji-osmo-action": first,
  "dji-osmo-action-3": action("dji-osmo-action-3", { skin: "console-ash", lens: "player-orange", shutter: "player-orange", mics: () => slots([20, 24], 6, -3) }),
  "dji-osmo-action-4": action("dji-osmo-action-4", { skin: "case-matte", lens: "pad-gold", shutter: "button-red", mics: () => holes(facing.top(22, H, -5), gridOf(4, 2, 2.4), 0.6) }),
  "dji-osmo-action-5-pro": action("dji-osmo-action-5-pro", { skin: "case-matte", lens: "button-red", shutter: "button-red", mics: () => slots([17.8, 20.6, 23.4, 26.2], 3.2, -7.4) }),
  ...OSMO_PACKS,
};
