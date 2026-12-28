// The GoPro HD HERO and HERO2, one body of 60 by 42 by 30 mm: a silver face with a small status screen over the round mode key, a round window beside it and the lens standing out at the top right, the shutter on
// top. And the HERO4 and HERO5 Session, a cube of 38 mm: a screwed front plate round a square lens window, the shutter on top and a door on the right. Outlines follow a photograph of a HERO2 and one of a HERO4
// Session in its frame. What neither shows, the backs, is left plain. Travel is an estimate.
import { bar, circle, facing, type Gadget, type Piece, place, type Point, roundRect, sheet, stud } from "../solid.ts";
import { boxMark, detail, fine, gridOf, holes, lensAt, main, ring, screenOff } from "./camera-parts.ts";
import { strokes } from "./calculator-parts.ts";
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

function early(): Gadget {
  const [W, H, R] = [60, 42, 4];
  const [BACK, FRONT] = [-15, 7];
  const at = place(0, 0, FRONT + 0.5);
  const press = { names: ["mode"], travel: 0.5 };
  const key = place(-17.6, 15.3, FRONT + 0.5);
  const lens = place(14.5, 28.3, FRONT + 0.4);
  return { pieces: [
    body("shell-silver", plate(-W / 2, 0, W / 2, H, R, 6), BACK, FRONT, { back: 1.2, front: 1.8, steps: 3 }, place(), main),
    body("alu", plate(-W / 2 + 2, 2, W / 2 - 2, H - 2, R - 1.4, 6), FRONT, FRONT + 0.5, { front: 0.25, steps: 1 }, place(), fine),
    // the status screen
    sheet("steel", roundRect(14, 15.2, 1.2, 3), place(-15.5, 30.7, FRONT + 0.5), { weight: 0.5, lift: 0.04 }),
    sheet("lcd-dark", roundRect(12.4, 13.6, 0.6, 2), place(-15.5, 30.7, FRONT + 0.5), { weight: 0.4, lift: 0.08 }),
    // the mode key
    sheet("steel", circle(4.3, 28), key, { weight: 0.5, lift: 0.04 }),
    stud("plastic-grey", 2.9, 0.9, 0.35, key, { ...fine, press }, 24),
    // the round window
    sheet("steel", circle(6.2, 32), place(-4.5, 13.4, FRONT + 0.5), { weight: 0.5, lift: 0.04 }),
    sheet("lens-grey", circle(4.9, 32), place(-4.5, 13.4, FRONT + 0.5), { weight: 0.4, lift: 0.08 }),
    // the lens, a black barrel on the face
    stud("matte-black", 10.2, 6.8, 0.8, lens, main, 40),
    sheet("plastic-charcoal", circle(9, 32), place(14.5, 28.3, FRONT + 7.2), { weight: 0.4, lift: 0.03 }),
    ...lensAt(14.5, 28.3, FRONT + 6.6, 5.6, 1.4),
    boxMark("matte-black", place(17, 8, FRONT + 0.55), 7),
    ...shutter(-17, H, -3, 4.6),
    // the sockets' cover on the right
    sheet("matte-black", roundRect(16, 22, 1.4, 3), facing.right(W / 2, 20, -4), { weight: 0.4, lift: 0.04 }),
    strokes("steel", [[[-27, 3.4], [-22, 3.4]]], 0.4, at, { weight: 0 }, 0.06),
  ] };
}

function session(): Gadget {
  const [S, R] = [38, 7.4];
  const [BACK, FRONT] = [-18, 17.2];
  const face = (up: number) => place(0, 19, FRONT + up);
  const screws: Point[] = [[-9, 15], [8, 15], [-15, 8], [-15, -6], [15, 2], [-9, -15], [9, -15], [15, -11]];
  const side = facing.right(S / 2, 19, -1);
  return { pieces: [
    body("case-matte", plate(-S / 2, 0, S / 2, S, R, 8), BACK, FRONT, { back: 2.6, front: 2.2, steps: 4 }, place(), main),
    body("matte-black", plate(-16.4, 2.6, 16.4, 35.4, 5.4, 6), FRONT, FRONT + 0.8, { front: 0.4, steps: 2 }, place(), fine),
    ...screws.flatMap(([x, y]): Piece[] => [
      sheet("case-matte", circle(1.25, 12, x, y), face(0.8), { weight: 0.3, lift: 0.04 }),
      sheet("hole", circle(0.55, 6, x, y), face(0.8), { ...detail, lift: 0.08 }),
    ]),
    ...holes(face(0.8), gridOf(3, 3, 1.5).map(([x, y]): Point => [x - 13.4, y + 13.4]), 0.4),
    sheet("plastic-charcoal", [[-9, 12], [11, 12], [12, 11], [12, -11], [11, -12], [-11, -12], [-12, -11], [-12, 9]], face(0.8), { weight: 0.6, lift: 0.08 }),
    sheet("black-glass", roundRect(21.6, 21.6, 1.6, 4), face(0.8), { weight: 0.4, lift: 0.12 }),
    ...lensAt(0, 19, FRONT + 0.95, 6, 0.6),
    ...shutter(0, S, 4, 5.4),
    // the sockets' door on the right, with its catch
    sheet("matte-black", roundRect(22, 24, 2, 3), side, { weight: 0.55, lift: 0.04 }),
    sheet("case-matte", roundRect(20.6, 22.6, 1.6, 3), side, { weight: 0.3, lift: 0.08 }),
    bar("matte-black", 0.6, 8, 3, 0.3, place(S / 2 + 0.3, 19, -9), fine, 1),
  ] };
}

export const GOPROS_EARLY = {
  "gopro-hd-hero": early,
  "gopro-hd-hero2": early,
  "gopro-hero4-session": session,
  "gopro-hero5-session": session,
};
