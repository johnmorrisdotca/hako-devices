// The Insta360 X3, 46 by 33.1 by 114 mm as its maker states it: a dome lens near the top of each face, a screen and two keys on the front, knurled sides with the doors and two more keys. Its battery carries the
// door of its own room and comes out of the left side with it. Outlines follow photographs of an X3, one of them with the battery out; travel and the battery's size are estimates.
import { HATCHES } from "../../camera-moving.ts";
import type { DeviceState } from "../../moving.ts";
import { doorOf, type Doored, opens } from "../doors.ts";
import { bar, circle, facing, type Gadget, moveAll, type Piece, place, type Point, roundRect, sheet, stud } from "../solid.ts";
import { strokes } from "./calculator-parts.ts";
import { boxMark, detail, fine, holes, lensAt, loadPack, main, powerSign, ring, screenOff, squareKey } from "./camera-parts.ts";
import { plate } from "./flat-shell.ts";
import { STROKES } from "./letters.ts";
import { body } from "./pocket-parts.ts";

/** Half the width, the height, and the half thickness of the body; the grey band reaches BAND either side, the black plates make up the rest. */
const [W, H, D, BAND] = [23, 114, 11.3, 8.3];
/** The battery's room, open to the left side: in to IN, from FLOOR to ROOF, BAY either side of the middle. */
const [IN, FLOOR, ROOF, BAY] = [11.45, 9.2, 59, 6.4];

const outline = plate(-W, 0, W, H, 9, 6);
/** The same outline with the room let into its left edge, after the three corners that come before it. */
const notched: Point[] = [...outline.slice(0, 21), [-W, ROOF], [IN, ROOF], [IN, FLOOR], [-W, FLOOR], ...outline.slice(21)];

/** The knurl of the sides: fine crossing slants over a patch `w` by `h`. */
function knurl(at: ReturnType<typeof place>, w: number, h: number, pitch = 2.4): Piece {
  const lines: Point[][] = [];
  for (const s of [1, -1])
    for (let c = -(w + h) / 2; c <= (w + h) / 2; c += pitch) {
      const from = Math.max(-w / 2, -h / 2 - c), to = Math.min(w / 2, h / 2 - c);
      if (to - from > 0.6) lines.push([[s * from, from + c], [s * to, to + c]]);
    }
  return strokes("matt-black", lines, 0.28, at, { ...detail }, 0.03);
}
/** The groove round a panel let into a side. */
const groove = (at: ReturnType<typeof place>, w: number, h: number, r: number): Piece => strokes("hole", [[...roundRect(w, h, r, 3), roundRect(w, h, r, 3)[0]]], 0.4, at, {}, 0.08);
/** The sliding catch of a door: its square seat and the bar across it, `wide` across and `thin` along the way it slides. */
const catchOf = (at: ReturnType<typeof place>, wide: number, thin: number, upright: boolean): Piece[] => [
  sheet("hole", roundRect(upright ? wide + 0.8 : 6.4, upright ? 6.4 : wide + 0.8, 1.2, 3), at, { weight: 0.5, lift: 0.1 }),
  sheet("plastic-grey", roundRect(upright ? wide : thin, upright ? thin : wide, 0.5, 2), at, { weight: 0.45, lift: 0.18 }),
];

function shell(): Piece[] {
  return [
    body("case-matte", outline, -D, -BAND, { back: 1, steps: 2 }, place(), main),
    body("rubber-grey", outline, -BAND, -BAY, {}, place(), fine),
    body("rubber-grey", notched, -BAY, BAY, {}, place(), fine),
    body("rubber-grey", outline, BAY, BAND, {}, place(), fine),
    body("case-matte", outline, BAND, D, { front: 1, steps: 2 }, place(), main),
    sheet("matte-black", roundRect(2 * BAY, ROOF - FLOOR, 0.6, 2), facing.left(IN, (FLOOR + ROOF) / 2, 0), { weight: 0.4, lift: 0.02 }),
    knurl(facing.right(W, 57, 0), 2 * BAND - 0.6, 96),
    knurl(facing.left(-W, 82, 0), 2 * BAND - 0.6, 45),
    knurl(facing.top(0, H, 0), 27, 2 * BAND - 0.6),
    // the thread for a stick, underneath
    sheet("steel", circle(4.4, 28), facing.bottom(0, 0, 0), { weight: 0.5, lift: 0.04 }),
    sheet("hole", circle(3.2, 24), facing.bottom(0, 0, 0), { weight: 0.3, lift: 0.08 }),
  ];
}

/** The lens of one face: a tall dome in its ring. */
const lens = (): Piece[] => lensAt(0, 92.5, D, 9.85, 5.2, "matte-black");

function front(): Piece[] {
  const press = (name: string) => ({ names: [name], travel: 0.4 });
  const face = (x: number) => place(x, 10, D);
  const card = (dx: number, dy: number): Point[] => [...roundRect(2.6, 2.6, 0.7, 2), roundRect(2.6, 2.6, 0.7, 2)[0]].map(([x, y]): Point => [x + dx, y + dy]);
  return [
    ...lens(),
    ...screenOff(place(0, 46.5, D), 43, 57, 2, 1.2),
    boxMark("band-grey", place(0, 21.2, D + 0.14), 3.6),
    ...[["shutter", -10.5], ["mode", 10.5]].map(([name, x]) => stud("case-matte", 3.2, 0.4, 0.2, face(x as number), { ...fine, press: press(name as string) }, 24)),
    strokes("band-grey", ring(1.8), 0.55, face(-10.5), { press: press("shutter"), weight: 0 }, 0.42),
    strokes("band-grey", [card(-0.55, -0.55), card(0.65, 0.65)], 0.38, face(10.5), { press: press("mode"), weight: 0 }, 0.42),
    ...holes(face(0), [[0, 0]], 0.55),
    sheet("plastic-white", roundRect(7, 1.3, 0.6, 3), place(0, 2.8, D), { weight: 0.3, lift: 0.06 }),
  ];
}

function back(): Piece[] {
  return [
    ...moveAll(place(0, 0, 0, 0, 180, 0), lens()),
    ...holes(facing.back(0, 0, -D), [[0, 75], [0, 9.6]], 0.55),
    boxMark("band-grey", facing.back(0, 48, -D), 7),
    sheet("plastic-white", roundRect(7, 1.3, 0.6, 3), facing.back(0, 18.5, -D), { weight: 0.3, lift: 0.06 }),
  ];
}

/** The microphone's panel high on each side. */
const micPanel = (at: ReturnType<typeof place>): Piece[] => [
  groove(at, 13.4, 14.2, 2),
  sheet("hole", roundRect(4.2, 1.4, 0.7, 3), at, { weight: 0.4, lift: 0.1 }),
];

/** The right side: the microphone, the panel over the speaker, and the keys for power and for the quick menu. */
function right(): Piece[] {
  const at = (y: number) => facing.right(W, y, 0);
  const quick = { names: ["quick"], travel: 0.45 };
  return [
    ...micPanel(at(97.6)),
    groove(at(73.8), 11.2, 17.6, 1.6),
    sheet("hole", roundRect(1.1, 7.6, 0.5, 2), at(74), { weight: 0.4, lift: 0.1 }),
    sheet("hole", roundRect(2.2, 1.1, 0.5, 2), at(65.8), { ...detail, lift: 0.1 }),
    sheet("rubber-grey", roundRect(10.8, 28.4, 2.4, 4), at(46), { weight: 0.55, lift: 0.07 }),
    ...squareKey("power", at(53.2), 9, 11.2, 0.6, { lines: powerSign(0, -0.3, 1.9), thick: 0.45, mat: "band-grey" }, "rubber-grey", 0.45),
    ...squareKey("quick", at(38.6), 9, 11.2, 0.6, null, "rubber-grey", 0.45),
    strokes("band-grey", STROKES.Q.map((line) => line.map(([x, y]): Point => [x * 3.8, y * 3.8])), 0.45, at(38.6), { press: quick, weight: 0 }, 0.63),
  ];
}

/** The left side above the battery: the microphone, the gap over the cable's door, the socket, and the little tab under the battery. */
function left(): Piece[] {
  const at = (y: number) => facing.left(-W, y, 0);
  return [
    ...micPanel(at(97.6)),
    sheet("hole", roundRect(12.4, 2.3, 0.4, 2), at(83.6), { weight: 0.4, lift: 0.09 }),
    sheet("hole", roundRect(10.4, 15, 1.4, 3), at(73.8), { weight: 0.3, lift: 0.05 }),
    sheet("steel", roundRect(3.4, 9, 1.6, 3), at(72.5), { ...detail, lift: 0.08 }),
    sheet("matt-black", roundRect(9, 2.4, 0.8, 2), at(4.6), { weight: 0.5, lift: 0.1 }),
  ];
}

/** The cable's door, hinged at its top. */
function portDoor(): Gadget {
  const at = facing.left(-W - 0.3, 71.4, 0);
  return { pieces: [
    bar("rubber-grey", 0.5, 17.2, 12.4, 0.2, place(-W - 0.02, 73.8, 0), fine, 1),
    knurl(facing.left(-W - 0.27, 73.8, 0), 11, 15.6),
    groove(facing.left(-W - 0.27, 73.8, 0), 12.2, 17, 1),
    ...catchOf(at, 5.4, 2.1, true),
  ] };
}

/**
 * The battery as it lies on its own: long along x with its contacts at the +x end, its door a knurled plate on the +z side over a blue seal. It goes into the camera by the -z face.
 */
function x3Pack(): Gadget {
  const face = place(0, 6.8, 18.6);
  return { pieces: [
    body("matt-black", roundRect(49.4, 11.5, 1.2, 3), -16, 16, { back: 0.5, steps: 1 }, place(0, 6.8, 0), main),
    body("switch-turquoise", roundRect(54.6, 13, 3, 4), 15.6, 17.1, {}, place(0, 6.8, 0), fine),
    body("rubber-grey", roundRect(56, 13.6, 2.6, 4), 17.1, 18.6, { front: 0.5, steps: 2 }, place(0, 6.8, 0), main),
    knurl(face, 53, 11.4),
    groove(face, 55, 12.6, 2.2),
    ...[15.2, -15.4].flatMap((x) => catchOf(place(x, 6.8, 18.6), 5, 1.9, false)),
    sheet("plastic-white", roundRect(9, 17, 0.6, 2), facing.top(15, 12.55, -3), { weight: 0.5, lift: 0.05 }),
    ...[-12.6, -10.4, -8.2].map((z) => sheet("pad-gold", roundRect(1.3, 6, 0.3, 1), facing.right(24.7, 6.8, z), { weight: 0.35, lift: 0.06 })),
    ...[-12, 4].map((x) => sheet("hole", roundRect(9, 2, 0.6, 2), facing.back(x, 6.8, -16), { weight: 0.45, lift: 0.04 })),
  ] };
}

function x3(_lay?: unknown, state?: DeviceState): Doored {
  const key = "insta360-x3";
  const model: Doored = { pieces: [...shell(), ...front(), ...back(), ...right(), ...left()] };
  const cover = portDoor();
  if (opens(state, "port-door")) model.doors = [{ ...doorOf(key, "port-door", state, cover), behind: true }];
  else model.pieces = [...model.pieces, ...cover.pieces];
  loadPack(model, key, INSTA360_PACKS[HATCHES[key].battery](), state);
  return model;
}

export const INSTA360_PACKS: Readonly<Record<string, () => Gadget>> = {
  "insta360-x3-battery": x3Pack,
};

export const INSTA360S = {
  "insta360-x3": x3,
  ...INSTA360_PACKS,
};
