// The GoPro MAX, 64 by 69 by 25 mm with a lens standing out on each face: a square microphone cover beside each lens, the screen under the lens on the back, the shutter on top, the power and mode key and the
// speaker's holes on the right and the battery's door on the left. Places follow two photographs of a MAX. The door does not open yet. Travel is an estimate.
import { bar, circle, facing, type Gadget, type Piece, place, type Point, roundRect, sheet, stud } from "../solid.ts";
import { boxMark, detail, fine, gridOf, holes, lensAt, main, powerSign, ring, screenOff, squareKey } from "./camera-parts.ts";
import { strokes } from "./calculator-parts.ts";
import { plate } from "./flat-shell.ts";
import { body } from "./pocket-parts.ts";

const [W, H, R] = [64, 69, 10];
const [BACK, FRONT] = [-12.5, 12.5];

/** One face's lens in its collar, standing 8 mm out, and the microphone's square cover beside it. */
function eye(at: (up: number) => ReturnType<typeof place>): Piece[] {
  const lens = at(0).multiply(place(12, 17.5, 0));
  const mic = at(0).multiply(place(-17, 18.5, 0));
  return [
    stud("case-matte", 13.6, 3.2, 1, lens, main, 40),
    stud("matte-black", 11, 6.4, 1.4, lens, fine, 40),
    sheet("hole", circle(8.6, 36), lens.clone().multiply(place(0, 0, 6.4)), { weight: 0.4, lift: 0.03 }),
    stud("front-glass", 7.4, 8, 3.4, lens, { ...fine, weight: 0.5 }, 36),
    sheet("lens-grey", circle(2.6, 20), lens.clone().multiply(place(0, 0, 8)), { weight: 0.4, lift: 0.05 }),
    sheet("hole", circle(1.6, 16), lens.clone().multiply(place(0, 0, 8)), { ...detail, lift: 0.09 }),
    sheet("matte-black", roundRect(13, 13, 2, 3), mic, { weight: 0.55, lift: 0.04 }),
    ...holes(mic, gridOf(4, 4, 2.3), 0.55),
  ];
}

function max(): Gadget {
  const front = (up: number) => place(0, H / 2, FRONT + up);
  const back = (up: number) => facing.back(0, H / 2, BACK - up);
  const right = facing.right(W / 2, H / 2, 0);
  const key = right.clone().multiply(place(0, -17, 0));
  const press = { names: ["mode"], travel: 0.4 };
  const top = facing.top(-14, H, -2);
  const shoot = { names: ["shutter"], travel: 0.6 };
  return { pieces: [
    body("case-matte", plate(-W / 2, 0, W / 2, H, R, 8), BACK, FRONT, { back: 2.4, front: 2.4, steps: 3 }, place(), main),
    ...eye(front),
    ...eye(back),
    boxMark("band-grey", front(0.1).multiply(place(-8, -20, 0)), 10),
    ...screenOff(back(0.05).multiply(place(0, -12, 0)), 55, 36, 4, 1.6),
    // the shutter on top, with its red ring
    sheet("hole", circle(6, 28), top, { weight: 0.4, lift: 0.03 }),
    stud("case-matte", 5.4, 1, 0.35, top, { ...fine, press: shoot }, 28),
    strokes("button-red", ring(3.2), 0.5, top, { press: shoot, weight: 0 }, 1.03),
    // the right side: the speaker's holes over the power and mode key
    ...holes(right.clone().multiply(place(0, 6, 0)), gridOf(5, 4, 2.6), 0.55),
    ...squareKey("mode", key, 9.6, 11, 0.6, null),
    strokes("band-grey", powerSign(0, 0.6, 1.8), 0.34, key, { press, weight: 0 }, 0.63),
    // the left side: the battery's door with its catch
    sheet("matte-black", roundRect(21, 44, 2, 3), facing.left(-W / 2, 27, 0), { weight: 0.55, lift: 0.04 }),
    sheet("case-matte", roundRect(19.6, 42.6, 1.6, 3), facing.left(-W / 2, 27, 0), { weight: 0.3, lift: 0.08 }),
    bar("matte-black", 1, 8, 7, 0.4, place(-W / 2 - 0.3, 26, 0), fine, 1),
    sheet("hole", roundRect(4.6, 5.6, 1, 2), facing.left(-W / 2 - 0.8, 26, 0), { weight: 0.4, lift: 0.04 }),
    ...([-18, 18] as const).map((x) => sheet("hole", roundRect(9, 5, 1, 2), facing.bottom(x, 0, 0), { weight: 0.3, lift: 0.04 })),
  ] };
}

export const GOPRO_MAX = { "gopro-max": max };
