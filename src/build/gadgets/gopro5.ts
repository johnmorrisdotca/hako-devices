// The GoPro body of the HERO5, 6 and 7 Black and the HERO of 2018, about 62 by 33 by 45 mm, without folding fingers: a small status screen beside a tall square lens cover in front, a large screen behind, the shutter
// on top, the mode key on the left, the sockets behind a small door on the right and the battery behind a door in the bottom. Outlines follow photographs of a HERO5 and of an open HERO6. Travel and swings are estimates.
import { HATCHES } from "../../camera-moving.ts";
import type { DeviceState } from "../../moving.ts";
import { doorOf, type Doored, opens } from "../doors.ts";
import type { Material } from "../kit.ts";
import type { Lay } from "../placing.ts";
import { bar, circle, facing, type Gadget, type Piece, place, type Point, roundRect, sheet } from "../solid.ts";
import { strokes } from "./calculator-parts.ts";
import { boxMark, detail, fine, hatch, lensAt, loadPack, main, powerSign, ring, screenOff, squareKey } from "./camera-parts.ts";
import { plate } from "./flat-shell.ts";
import { letter } from "./controllers.ts";
import { GOPRO_PACKS } from "./gopro.ts";
import { body } from "./pocket-parts.ts";

const [W, H, R] = [62, 45, 4];
const [BACK, FRONT, TIP] = [-16.5, 8.5, 16.5];
/** The middle band between the two plates, and the battery's room in its underside: from LEFT to RIGHT, up to ROOF. */
const [Z1, Z2] = [-13.6, 5.2];
const [LEFT, RIGHT, ROOF] = [-27.5, 4.5, 40];

const outline = plate(-W / 2, 0, W / 2, H, R, 6);
const band: Point[] = [...plate(-W / 2, 0, W / 2, H, R, 6), [LEFT, 0], [LEFT, ROOF], [RIGHT, ROOF], [RIGHT, 0]];

function shell(skin: Material): Piece[] {
  return [
    body(skin, outline, BACK, Z1, { back: 1.6, steps: 3 }, place(), main),
    // the sides have a ribbed finish, darker than the front
    body(skin, band, Z1, Z2, {}, place(), fine),
    body(skin, outline, Z2, FRONT, { front: 1.8, steps: 3 }, place(), main),
    // the battery's room, seen from below: its roof with the contacts and the card slot
    sheet("case-matte", roundRect(RIGHT - LEFT, Z2 - Z1, 0.5, 1), facing.bottom((LEFT + RIGHT) / 2, ROOF, (Z1 + Z2) / 2), { weight: 0.4, lift: 0.02 }),
    sheet("hole", roundRect(12, 1.3, 0.5, 2), facing.bottom(-6, ROOF, 2.6), { ...detail, lift: 0.08 }),
    // the speaker's slots underneath, in the shape of a diamond, and the little lamp slot
    ...[0.9, 2.4, 3.9, 5.4, 3.9, 2.4, 0.9].map((long, i) => sheet("hole", roundRect(1, long * 2, 0.45, 2), facing.bottom(12 + i * 1.8, 0, -4), { ...detail, lift: 0.05 })),
    sheet("hole", roundRect(3.4, 1.1, 0.5, 2), facing.bottom(25, 0, -4), { ...detail, lift: 0.05 }),
  ];
}

function front(skin: Material, mark: Material, lit: Material): Piece[] {
  const screen = place(-16, 24.6, FRONT);
  const [x, y] = [13.4, 29];
  const cover = plate(-2.5, 13.6, 30.4, 43.8, 5.5, 6);
  const up = TIP - 0.7;
  return [
    sheet("hole", roundRect(18.6, 18.6, 1.6, 3), screen, { weight: 0.55, lift: 0.04 }),
    sheet(lit, roundRect(17.2, 17.2, 1, 3), screen, { weight: 0.3, lift: 0.08 }),
    // the microphone's curved slot at the top corner
    strokes("hole", [Array.from({ length: 7 }, (_, i): Point => {
      const a = ((100 + i * 12) * Math.PI) / 180;
      return [-24.6 + 3.6 * Math.cos(a), 37.6 + 3.6 * Math.sin(a)];
    })], 0.9, place(0, 0, FRONT), { weight: 0.3 }, 0.05),
    boxMark(mark, place(14, 7.4, FRONT + 0.05), 6.4),
    body(skin, cover, FRONT, up, { front: 0.8, steps: 3 }, place(), main),
    sheet("matte-black", roundRect(29.6, 26.8, 3.8, 5), place(14, 28.7, up), { weight: 0.5, lift: 0.03 }),
    sheet("plastic-charcoal", roundRect(23.4, 21.6, 2, 4), place(x, y, up), { weight: 0.5, lift: 0.08 }),
    ...lensAt(x, y, up + 0.1, 7.2, 0.6),
  ];
}

const rear = (): Piece[] => screenOff(facing.back(0, 22.8, BACK), 55, 38, 3.6, 0.6);

function keys(): Piece[] {
  const on = facing.left(-W / 2, 14, -3);
  const press = { names: ["mode"], travel: 0.5 };
  return [
    ...squareKey("shutter", facing.top(-15, H - 0.1, -4), 12.8, 12.8, 1.1, { lines: ring(3.4), thick: 0.45, mat: "button-red" }, "case-matte", 0.7),
    ...squareKey("mode", on, 8.4, 8.4, 0.6, null),
    strokes("band-grey", powerSign(0, 1.1, 1.4), 0.34, on, { press, weight: 0 }, 0.63),
    letter("band-grey", "mode", 2.1, 0.26, on.clone().multiply(place(0, -2.1, 0.6)), { press, step: 1.36 }),
  ];
}

/** The door in the bottom, hinged by the speaker's slots, with its latch in the middle. */
function door(skin: Material): Gadget {
  const at = facing.bottom((LEFT + RIGHT) / 2, 0, (Z1 + Z2) / 2);
  return { pieces: [
    bar(skin, RIGHT - LEFT - 0.3, 1.5, Z2 - Z1 - 0.3, 0.3, place((LEFT + RIGHT) / 2, 0.75, (Z1 + Z2) / 2), fine, 1),
    sheet("hole", roundRect(8.6, 10.6, 1.8, 3), at, { weight: 0.5, lift: 0.04 }),
    sheet("matt-black", roundRect(7.4, 9.4, 1.4, 3), at, { weight: 0.3, lift: 0.08 }),
  ] };
}

/** The sockets on the right and the small door over them. */
function ports(): Piece[] {
  const at = facing.right(W / 2, 17.5, -4);
  return [
    sheet("hole", roundRect(15.4, 20.4, 2, 3), at, { weight: 0.3, lift: 0.02 }),
    sheet("steel", roundRect(3.6, 9.4, 1.6, 3), at.clone().multiply(place(-2.6, -3, 0)), { ...detail, lift: 0.06 }),
    sheet("steel", roundRect(3, 6.8, 0.6, 2), at.clone().multiply(place(3.2, 3, 0)), { ...detail, lift: 0.06 }),
  ];
}
function portDoor(skin: Material): Gadget {
  const at = facing.right(W / 2 + 0.8, 17.5, -4);
  return { pieces: [
    bar(skin, 0.9, 20.2, 15.2, 0.35, place(W / 2 + 0.35, 17.5, -4), fine, 1),
    sheet("hole", roundRect(8.4, 8.4, 1.8, 3), at, { weight: 0.45, lift: 0.04 }),
    sheet("matt-black", roundRect(7.2, 7.2, 1.4, 3), at, { weight: 0.3, lift: 0.08 }),
  ] };
}

function hero(key: string, skin: Material, mark: Material, lit: Material = "lcd-dark") {
  return (_lay?: Lay, state?: DeviceState): Doored => {
    const model: Doored = { pieces: [...shell(skin), ...front(skin, mark, lit), ...rear(), ...keys(), ...ports(), sheet("hole", circle(0.55, 8), facing.top(-5.6, H, -3), { weight: 0.3, lift: 0.05 })] };
    hatch(model, key, state, door(skin), false);
    const cover = portDoor(skin);
    if (opens(state, "port-door")) model.doors = [...(model.doors ?? []), doorOf(key, "port-door", state, cover)];
    else model.pieces = [...model.pieces, ...cover.pieces];
    loadPack(model, key, GOPRO_PACKS[HATCHES[key].battery](), state);
    return model;
  };
}

export const GOPROS_5 = {
  "gopro-hero5-black": hero("gopro-hero5-black", "rubber-ash", "band-grey"),
  "gopro-hero6-black": hero("gopro-hero6-black", "rubber-ash", "plastic-white"),
  "gopro-hero7-black": hero("gopro-hero7-black", "console-ash", "plastic-white"),
  "gopro-hero-2018": hero("gopro-hero-2018", "rubber-ash", "plastic-light-grey"),
};
