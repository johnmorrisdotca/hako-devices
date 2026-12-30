// The GoPro body of the HERO3, 3+ and 4, 59 by 41 mm and about 30 mm with its lens: a silver face with a small status screen over a round mode key, the lens standing out beside them, the shutter on top. The HERO3 and 3+
// keep the battery behind a cover that comes off the back, the HERO4 behind a door in the bottom. Outlines follow photographs of a HERO3 and of an opened HERO4. Travel, swings and the back are estimates.
import { port } from "../ports.ts";
import { HATCHES } from "../../camera-moving.ts";
import type { DeviceState } from "../../moving.ts";
import type { Doored } from "../doors.ts";
import type { Lay } from "../placing.ts";
import { bar, circle, facing, type Gadget, type Piece, place, type Point, roundRect, sheet, stud } from "../solid.ts";
import { strokes } from "./calculator-parts.ts";
import { DEVICE_WORDS } from "./device-words.ts";
import { boxMark, detail, fine, hatch, lensAt, loadPack, main, packOf, powerSign, ring, screenOff, squareKey } from "./camera-parts.ts";
import { letter } from "./controllers.ts";
import { plate } from "./flat-shell.ts";
import { body } from "./pocket-parts.ts";

const [W, H, R] = [59, 41, 3.4];
const [BACK, FRONT] = [-15, 6];
/** The HERO4's battery room, open to the underside. */
const [Z1, Z2, LEFT, RIGHT, ROOF] = [-10.8, 1.4, -24.5, 7.5, 36.5];
/** The cover over the HERO3's battery, as its outline on the back. */
const COVER = plate(-23.6, 4.4, 11.6, 35.6, 1.6, 3);

const outline = plate(-W / 2, 0, W / 2, H, R, 6);
const notched: Point[] = [...outline, [LEFT, 0], [LEFT, ROOF], [RIGHT, ROOF], [RIGHT, 0]];

function shell(three: boolean): Piece[] {
  const face = body("alu", plate(-W / 2 + 1, 1, W / 2 - 1, H - 1, R - 0.8, 6), FRONT, FRONT + 0.5, { front: 0.25, steps: 1 }, place(), main);
  if (three) {
    return [
      body("case-matte", outline, BACK, -3.4, { back: 1.4, steps: 2, holes: [COVER] }, place(), main),
      body("case-matte", outline, -3.4, FRONT, { front: 1, steps: 2 }, place(), main),
      // the floor of the battery's room
      sheet("matte-black", roundRect(34.6, 30.6, 1.2, 3), facing.back(-6, 20, -3.45), { weight: 0.3, lift: 0.02 }),
      face,
    ];
  }
  return [
    body("case-matte", outline, BACK, Z1, { back: 1.4, steps: 2 }, place(), main),
    body("case-matte", notched, Z1, Z2, {}, place(), fine),
    body("case-matte", outline, Z2, FRONT, { front: 1, steps: 2 }, place(), main),
    sheet("matte-black", roundRect(RIGHT - LEFT, Z2 - Z1, 0.5, 1), facing.bottom((LEFT + RIGHT) / 2, ROOF, (Z1 + Z2) / 2), { weight: 0.4, lift: 0.02 }),
    // the ribs slanting down each side
    ...[-W / 2, W / 2].map((x) => strokes("plastic-charcoal", Array.from({ length: 14 }, (_, i): Point[] => [[-9 + i * 0.65, 5 + i * 2], [-3 + i * 0.65, 9 + i * 2]]), 0.45, (x < 0 ? facing.left : facing.right)(x, 0, -4.5), { weight: 0 }, 0.04)),
    face,
  ];
}

function front(device: string): Piece[] {
  const at = place(0, 0, FRONT + 0.5);
  const press = { names: ["mode"], travel: 0.4 };
  const key = place(-18, 9.6, FRONT + 0.5);
  return [
    ...screenOff(place(-18.4, 27, FRONT + 0.55), 15, 16.4, 1.2, 0.7),
    ...[34, 20].map((y) => strokes("plastic-white", [[[-28.2, y], [-26.6, y]]], 0.5, at, { weight: 0 }, 0.14)),
    sheet("hole", circle(6.5, 28), key, { weight: 0.5, lift: 0.04 }),
    stud("alu", 6, 0.8, 0.3, key, { ...fine, press }, 28),
    strokes("matte-black", powerSign(0, 1.2, 1.7), 0.36, key, { press, weight: 0 }, 0.84),
    letter("matte-black", "mode", 2.2, 0.26, key.clone().multiply(place(0, -2.3, 0.82)), { press, step: 1.36 }),
    // the lens, a black tube on its round foot
    stud("matte-black", 13.4, 1.2, 0.4, place(14.6, 25.4, FRONT + 0.4), fine, 36),
    stud("plastic-charcoal", 11.6, 8.1, 0.6, place(14.6, 25.4, FRONT + 0.4), main, 36),
    sheet("hole", circle(9.4, 32), place(14.6, 25.4, FRONT + 8.5), { weight: 0.4, lift: 0.03 }),
    ...lensAt(14.6, 25.4, FRONT + 8, 5.6, 1),
    ...(DEVICE_WORDS[device] ? [] : [boxMark("matte-black", place(16, 6.6, FRONT + 0.55), 6.4)]),
  ];
}

function rear(three: boolean, screen: boolean): Piece[] {
  if (screen) return screenOff(facing.back(0, 20.5, BACK), 52, 34, 2.4, 0.8);
  // the connector for a pack on the back, under its blank cover
  const at = three ? facing.back(-21, 20, BACK) : facing.back(0, 12, BACK);
  return [sheet("hole", roundRect(three ? 6 : 24, three ? 22 : 7, 1, 2), at, { weight: 0.45, lift: 0.04 }), sheet("matte-black", roundRect(three ? 4.6 : 22.4, three ? 20.4 : 5.6, 0.8, 2), at, { ...detail, lift: 0.08 })];
}

const keys = (): Piece[] => [
  ...squareKey("shutter", facing.top(-17, H - 0.1, -3), 11.5, 10, 1.2, { lines: ring(2.8), thick: 0.45, mat: "button-red" }, "case-matte", 0.7),
  ...squareKey("settings", facing.left(-W / 2, 29, -3), 7, 7, 0.6, null),
];

/** The sockets on the right: the card, the small picture socket and the cable. */
function ports(): Piece[] {
  const at = facing.right(W / 2, 20, -4);
  return [
    ...port("microsd", at.clone().multiply(place(-3.6, 6, 0, 0, 0, 90))),
    ...port("micro-hdmi", at.clone().multiply(place(2.6, 6, 0, 0, 0, 90))),
    ...port("mini-usb", at.clone().multiply(place(0, -7, 0, 0, 0, 90))),
  ];
}

function door(three: boolean): Gadget {
  if (three) {
    return { pieces: [
      body("case-matte", COVER, BACK, BACK + 1.4, { back: 0.3, steps: 1 }, place(), fine),
      sheet("plastic-charcoal", roundRect(9, 3, 1.2, 3), facing.back(-6, 33, BACK), { weight: 0.5, lift: 0.05 }),
    ] };
  }
  return { pieces: [
    bar("case-matte", RIGHT - LEFT - 0.3, 1.5, Z2 - Z1 - 0.3, 0.3, place((LEFT + RIGHT) / 2, 0.75, (Z1 + Z2) / 2), fine, 1),
    sheet("hole", roundRect(7, 8, 1.4, 3), facing.bottom(LEFT + 7, 0, (Z1 + Z2) / 2), { weight: 0.5, lift: 0.04 }),
  ] };
}

function hero(key: string, three: boolean, screen = false) {
  return (_lay?: Lay, state?: DeviceState): Doored => {
    const model: Doored = { pieces: [...shell(three), ...front(key), ...rear(three, screen), ...keys(), ...ports()] };
    hatch(model, key, state, door(three), three);
    loadPack(model, key, GOPRO4_PACKS[HATCHES[key].battery](), state);
    return model;
  };
}

export const GOPRO4_PACKS: Readonly<Record<string, () => Gadget>> = {
  "gopro-hero3-battery": () => packOf("gopro-hero3-battery", "matt-black", "plastic-grey"),
  "gopro-hero4-battery": () => packOf("gopro-hero4-battery", "matt-black", "band-navy"),
};

export const GOPROS_4 = {
  "gopro-hero3-black": hero("gopro-hero3-black", true),
  "gopro-hero3-plus-black": hero("gopro-hero3-plus-black", true),
  "gopro-hero4-black": hero("gopro-hero4-black", false),
  "gopro-hero4-silver": hero("gopro-hero4-silver", false, true),
  ...GOPRO4_PACKS,
};
