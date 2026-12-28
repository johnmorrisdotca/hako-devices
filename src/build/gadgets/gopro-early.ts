// The GoPro HD HERO and HERO2, one body of 60 by 42 by 30 mm: a silver face with a small status screen over the round mode key, a round window beside it and the lens standing out at the top right, the shutter on
// top, two jacks and a mini USB socket on the right, and on the back the long expansion port beside a door that comes off the battery. And the HERO4 and HERO5 Session, a cube of 38 mm: a screwed front plate round
// a square lens window, the shutter and a small status screen on top, a key on the back and a door on the right over the card and the socket. Fronts follow a photograph of a HERO2 and one of a HERO4 Session in
// its frame. The backs, doors and sockets are placed after the maker's manuals and a teardown of a HERO2, by eye. Travel and swings are estimates.
import { HATCHES } from "../../camera-moving.ts";
import type { DeviceState } from "../../moving.ts";
import { doorOf, type Doored, opens } from "../doors.ts";
import type { Lay } from "../placing.ts";
import { bar, circle, facing, type Gadget, type Piece, place, type Point, roundRect, sheet, stud } from "../solid.ts";
import { strokes } from "./calculator-parts.ts";
import { boxMark, detail, fine, gridOf, hatch, holes, lensAt, loadPack, main, packOf, ring, squareKey } from "./camera-parts.ts";
import { plate } from "./flat-shell.ts";
import { body } from "./pocket-parts.ts";

/** A round shutter key on top, with its red ring. */
function shutter(x: number, y: number, z: number, r: number): Piece[] {
  const top = facing.top(x, y, z);
  const press = { names: ["shutter"], travel: 0.6 };
  return [
    sheet("hole", circle(r + 0.5, 28), top, { weight: 0.4, lift: 0.03 }),
    stud("case-matte", r, 1.1, 0.4, top, { ...fine, press }, 28),
    strokes("button-red", ring(r * 0.55), 0.45, top, { press, weight: 0 }, 1.13),
  ];
}

const [W, H, R] = [60, 42, 4];
/** The back, the floor of the battery's room and the face. */
const [BACK, BAY, FRONT] = [-15, -5.8, 7];
/** The door over the battery, as its outline on the back: all of it but the strip with the expansion port. */
const DOOR = plate(-29, 1, 21.6, 41, 2.6, 4);

function back(second: boolean): Piece[] {
  const port = facing.back(25.6, 21.5, BACK);
  return [
    sheet("matte-black", roundRect(48, 37, 1.6, 3), facing.back(-3.7, 21, BAY), { weight: 0.3, lift: 0.02 }),
    sheet("hole", roundRect(3.6, 22.6, 1, 3), port, { weight: 0.5, lift: 0.04 }),
    sheet("steel", roundRect(1.4, 20, 0.6, 2), port, { ...detail, lift: 0.08 }),
    // the door's edge
    strokes("band-grey", [[...DOOR, DOOR[0]].map(([x, y]): Point => [-x, y])], 0.4, facing.back(0, 0, BACK), { weight: 0.3 }, 0.04),
    // the HERO2 has a light on its back too
    ...(second ? [sheet("steel", circle(1.9, 20), facing.back(25.8, 36.4, BACK), { weight: 0.45, lift: 0.04 }), sheet("lens-grey", circle(1.2, 16), facing.back(25.8, 36.4, BACK), { weight: 0.3, lift: 0.08 })] : []),
  ];
}

/** The door over the battery, with the step at its foot that a thumb catches. */
function door(): Gadget {
  return { pieces: [
    body("shell-silver", plate(-28.85, 1.15, 21.45, 40.85, 2.5, 4), BACK - 0.05, BACK + 1.3, { back: 0.35, steps: 1 }, place(), fine),
    sheet("steel", roundRect(13, 2.2, 1, 3), facing.back(-3.7, 3.6, BACK - 0.05), { weight: 0.55, lift: 0.04 }),
  ] };
}

/** The right side: a jack, the mini USB socket and a second jack. And on the left the mini HDMI socket. */
function sockets(): Piece[] {
  const at = facing.right(W / 2, 21, -5);
  return [
    ...[12.4, -12.4].flatMap((v) => [
      sheet("steel", circle(2.5, 24, 0, v), at, { weight: 0.45, lift: 0.04 }),
      sheet("hole", circle(1.7, 20, 0, v), at, { ...detail, lift: 0.08 }),
    ]),
    sheet("steel", roundRect(4.2, 8.6, 1, 3), at, { weight: 0.45, lift: 0.04 }),
    sheet("hole", roundRect(2.4, 6.8, 0.6, 2), at, { ...detail, lift: 0.08 }),
    sheet("steel", roundRect(3, 10.6, 0.8, 2), facing.left(-W / 2, 20.5, -4), { weight: 0.45, lift: 0.04 }),
    sheet("hole", roundRect(1.4, 9, 0.5, 2), facing.left(-W / 2, 20.5, -4), { ...detail, lift: 0.08 }),
  ];
}

function hero(key: string, second: boolean) {
  return (_lay?: Lay, state?: DeviceState): Doored => {
    const at = place(0, 0, FRONT + 0.5);
    const press = { names: ["mode"], travel: 0.5 };
    const mode = place(-17.6, 15.3, FRONT + 0.5);
    const lens = place(14.5, 28.3, FRONT + 0.4);
    const model: Doored = { pieces: [
      body("shell-silver", plate(-W / 2, 0, W / 2, H, R, 6), BACK, BAY, { back: 1.2, steps: 2, holes: [DOOR] }, place(), main),
      body("shell-silver", plate(-W / 2, 0, W / 2, H, R, 6), BAY, FRONT, { front: 1.8, steps: 3 }, place(), main),
      body("alu", plate(-W / 2 + 2, 2, W / 2 - 2, H - 2, R - 1.4, 6), FRONT, FRONT + 0.5, { front: 0.25, steps: 1 }, place(), fine),
      // the status screen
      sheet("steel", roundRect(14, 15.2, 1.2, 3), place(-15.5, 30.7, FRONT + 0.5), { weight: 0.5, lift: 0.04 }),
      sheet("lcd-dark", roundRect(12.4, 13.6, 0.6, 2), place(-15.5, 30.7, FRONT + 0.5), { weight: 0.4, lift: 0.08 }),
      // the mode key
      sheet("steel", circle(4.3, 28), mode, { weight: 0.5, lift: 0.04 }),
      stud("plastic-grey", 2.9, 0.9, 0.35, mode, { ...fine, press }, 24),
      // the round window
      sheet("steel", circle(6.2, 32), place(-4.5, 13.4, FRONT + 0.5), { weight: 0.5, lift: 0.04 }),
      sheet("lens-grey", circle(4.9, 32), place(-4.5, 13.4, FRONT + 0.5), { weight: 0.4, lift: 0.08 }),
      // the lens, a black barrel on the face
      stud("matte-black", 10.2, 6.8, 0.8, lens, main, 40),
      sheet("plastic-charcoal", circle(9, 32), place(14.5, 28.3, FRONT + 7.2), { weight: 0.4, lift: 0.03 }),
      ...lensAt(14.5, 28.3, FRONT + 6.6, 5.6, 1.4),
      boxMark("matte-black", place(17, 8, FRONT + 0.55), 7),
      ...shutter(-17, H, -3, 4.6),
      ...sockets(),
      ...back(second),
      // underneath: the speaker's three slots and a small hole
      strokes("hole", [0, 1, 2].map((i): Point[] => [[4.6 + i * 2.1, -1.8], [5.6 + i * 2.1, 1.8]]), 0.7, facing.bottom(0, 0, -7.4), { weight: 0.35 }, 0.05),
      sheet("hole", circle(1.5, 16), facing.bottom(24.6, 0, 1.6), { ...detail, lift: 0.05 }),
      strokes("steel", [[[-27, 3.4], [-22, 3.4]]], 0.4, at, { weight: 0 }, 0.06),
    ] };
    hatch(model, key, state, door(), true);
    loadPack(model, key, GOPRO_HD_PACKS[HATCHES[key].battery](), state);
    return model;
  };
}

/** The door on the Session's right side, hinged at its front edge, with its catch near the back. */
function sideDoor(half: number): Gadget {
  const at = facing.right(half + 0.75, 19, -1.6);
  return { pieces: [
    bar("case-matte", 0.7, 23.4, 21.4, 0.3, place(half + 0.35, 19, -1.6), fine, 1),
    sheet("matte-black", roundRect(3, 8, 1.2, 3), at.clone().multiply(place(7, 0, 0)), { weight: 0.5, lift: 0.04 }),
    sheet("case-matte", roundRect(1.2, 5.6, 0.5, 2), at.clone().multiply(place(7, 0, 0)), { weight: 0.3, lift: 0.08 }),
  ] };
}

/** What is under that door: the socket of the cable over the slot of the card. The HERO4's is a micro-USB socket, lying; the HERO5's a USB-C one, upright. */
function under(half: number, upright: boolean): Piece[] {
  const at = facing.right(half, 19, -1.6);
  const socket = at.clone().multiply(place(-3, 5, 0));
  const card = at.clone().multiply(place(-1, -4.6, 0));
  const [w, h] = upright ? [3.4, 9] : [8.2, 3.2];
  return [
    sheet("matte-black", roundRect(21, 23, 1.6, 3), at, { weight: 0.4, lift: 0.02 }),
    sheet("steel", roundRect(w, h, 1.4, 3), socket, { weight: 0.45, lift: 0.05 }),
    sheet("hole", roundRect(w - 1.4, h - 1.4, 0.8, 2), socket, { ...detail, lift: 0.09 }),
    sheet("steel", roundRect(13, 2.6, 0.6, 2), card, { weight: 0.45, lift: 0.05 }),
    sheet("hole", roundRect(11.4, 1.2, 0.4, 2), card, { ...detail, lift: 0.09 }),
  ];
}

/** The back of a Session: the key at its foot, the microphone's holes beside it and the light's curve in the other corner. */
function rearOfSession(deep: number): Piece[] {
  const at = facing.back(0, 0, -deep);
  return [
    ...squareKey("mode", facing.back(-0.6, 5.6, -deep), 10, 5.6, 0.5, null),
    ...holes(facing.back(8.8, 5, -deep), gridOf(3, 3, 1.5), 0.4),
    strokes("band-grey", [Array.from({ length: 7 }, (_, i): Point => {
      const a = ((288 + i * 9) * Math.PI) / 180;
      return [7.4 + 7.6 * Math.cos(a), 10.6 + 7.6 * Math.sin(a)];
    })], 0.9, at, { weight: 0.3 }, 0.05),
  ];
}

function session(key: string, deep: number, upright: boolean) {
  return (_lay?: Lay, state?: DeviceState): Doored => {
    const [S, R] = [38, 7.4];
    const FACE = 17.2;
    const face = (up: number) => place(0, 19, FACE + up);
    const screws: Point[] = [[-9, 15], [8, 15], [-15, 8], [-15, -6], [15, 2], [-9, -15], [9, -15], [15, -11]];
    const model: Doored = { pieces: [
      body("case-matte", plate(-S / 2, 0, S / 2, S, R, 8), -deep, FACE, { back: 2.6, front: 2.2, steps: 4 }, place(), main),
      body("matte-black", plate(-16.4, 2.6, 16.4, 35.4, 5.4, 6), FACE, FACE + 0.8, { front: 0.4, steps: 2 }, place(), fine),
      ...screws.flatMap(([x, y]): Piece[] => [
        sheet("case-matte", circle(1.25, 12, x, y), face(0.8), { weight: 0.3, lift: 0.04 }),
        sheet("hole", circle(0.55, 6, x, y), face(0.8), { ...detail, lift: 0.08 }),
      ]),
      ...holes(face(0.8), gridOf(3, 3, 1.5).map(([x, y]): Point => [x - 13.4, y + 13.4]), 0.4),
      strokes("band-grey", [Array.from({ length: 6 }, (_, i): Point => {
        const a = ((22 + i * 9) * Math.PI) / 180;
        return [6.6 + 9.4 * Math.cos(a), 6.6 + 9.4 * Math.sin(a)];
      })], 0.9, face(0.8), { weight: 0.3 }, 0.06),
      sheet("plastic-charcoal", [[-9, 12], [11, 12], [12, 11], [12, -11], [11, -12], [-11, -12], [-12, -11], [-12, 9]], face(0.8), { weight: 0.6, lift: 0.08 }),
      sheet("black-glass", roundRect(21.6, 21.6, 1.6, 4), face(0.8), { weight: 0.4, lift: 0.12 }),
      ...lensAt(0, 19, FACE + 0.95, 6, 0.6),
      ...shutter(0, S, 4.6, 5.4),
      // the status screen on top, behind the shutter
      sheet("hole", roundRect(22.6, 8, 1.4, 3), facing.top(0, S, -7.4), { weight: 0.55, lift: 0.04 }),
      sheet("lcd-dark", roundRect(21.2, 6.6, 0.9, 2), facing.top(0, S, -7.4), { weight: 0.35, lift: 0.08 }),
      ...under(S / 2, upright),
      ...rearOfSession(deep),
    ] };
    const cover = sideDoor(S / 2);
    if (opens(state, "port-door")) model.doors = [...(model.doors ?? []), doorOf(key, "port-door", state, cover)];
    else model.pieces = [...model.pieces, ...cover.pieces];
    return model;
  };
}

/** The flat battery of the HD HERO and HERO2, as it is on its own. */
export const GOPRO_HD_PACKS: Readonly<Record<string, () => Gadget>> = {
  "gopro-hd-hero-battery": () => packOf("gopro-hd-hero-battery", "matt-black", "plastic-white", "plastic-grey", 3),
};

export const GOPROS_EARLY = {
  "gopro-hd-hero": hero("gopro-hd-hero", false),
  "gopro-hd-hero2": hero("gopro-hd-hero2", true),
  "gopro-hero4-session": session("gopro-hero4-session", 18, false),
  "gopro-hero5-session": session("gopro-hero5-session", 16, true),
  ...GOPRO_HD_PACKS,
};
