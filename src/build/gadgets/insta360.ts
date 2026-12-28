// The Insta360 X3, 46 by 33.1 by 114 mm as its maker states it, and the ONE X2, 46.2 by 29.8 by 113 mm: a dome lens near the top of each face, knurled sides, and on the front a tall screen with two keys (X3)
// or a round screen over one key (X2), and the X4, 46 by 37.6 by 123.6 mm, with slanted ribs behind. The battery of each carries the door of its own room and comes out of the left side with it. Outlines follow
// photographs of each and the maker's manual for the X4; travel and the batteries' sizes are estimates, and so is the thickness of the X2's body under its domes.
import { HATCHES } from "../../camera-moving.ts";
import type { DeviceState } from "../../moving.ts";
import { doorOf, type Doored, opens } from "../doors.ts";
import type { Material } from "../kit.ts";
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

/** The ONE X2: half its width, its height, half the thickness under the domes, and the grey band's reach; then the room of its battery. */
const [W2, H2, D2, BAND2] = [23.1, 113, 10.8, 8.2];
const [IN2, FLOOR2, ROOF2, BAY2] = [14.2, 10, 65.6, 5.4];

const outline2 = plate(-W2, 0, W2, H2, 8, 6);
const notched2: Point[] = [...outline2.slice(0, 21), [-W2, ROOF2], [IN2, ROOF2], [IN2, FLOOR2], [-W2, FLOOR2], ...outline2.slice(21)];

/** A face of the X2: the dark grey plate inside its black rim, on the face at z = D2, and the lens. */
const face2 = (): Piece[] => [
  sheet("plastic-charcoal", plate(-20, 2.6, 20, 110.4, 6.4, 6), place(0, 0, D2), { weight: 0.6, lift: 0.05 }),
  ...lensAt(0, 91.1, D2 + 0.05, 9.5, 4, "rubber-grey"),
];

function body2(): Piece[] {
  const side = 2 * BAND2 - 0.6;
  return [
    body("matte-black", outline2, -D2, -BAND2, { back: 0.9, steps: 2 }, place(), main),
    body("rubber-grey", outline2, -BAND2, -BAY2, {}, place(), fine),
    body("rubber-grey", notched2, -BAY2, BAY2, {}, place(), fine),
    body("rubber-grey", outline2, BAY2, BAND2, {}, place(), fine),
    body("matte-black", outline2, BAND2, D2, { front: 0.9, steps: 2 }, place(), main),
    sheet("matte-black", roundRect(2 * BAY2, ROOF2 - FLOOR2, 0.6, 2), facing.left(IN2, (FLOOR2 + ROOF2) / 2, 0), { weight: 0.4, lift: 0.02 }),
    knurl(facing.right(W2, 56.5, 0), side, 96),
    knurl(facing.left(-W2, 97.6, 0), side, 15),
    knurl(facing.top(0, H2, 0), 29, side),
    sheet("steel", circle(4.4, 28), facing.bottom(0, 0, 0), { weight: 0.5, lift: 0.04 }),
    sheet("hole", circle(3.2, 24), facing.bottom(0, 0, 0), { weight: 0.3, lift: 0.08 }),
  ];
}

function front2(): Piece[] {
  const press = { names: ["shutter"], travel: 0.6 };
  return [
    ...face2(),
    sheet("hole", circle(14.3, 48), place(0, 53.5, D2), { weight: 0.7, lift: 0.09 }),
    sheet("black-glass", circle(13.7, 48), place(0, 53.5, D2), { weight: 0.3, lift: 0.13 }),
    ...holes(place(0, 0, D2), [[0, 75.2]], 0.6),
    sheet("hole", circle(6.1, 32), place(0, 21.9, D2), { weight: 0.5, lift: 0.09 }),
    stud("plastic-charcoal", 5.3, 0.45, 0.25, place(0, 21.9, D2 + 0.05), { ...fine, press }, 32),
    sheet("plastic-white", roundRect(6.4, 1.2, 0.6, 3), place(0, 9.6, D2), { weight: 0.3, lift: 0.09 }),
  ];
}

function back2(): Piece[] {
  return [
    ...moveAll(place(0, 0, 0, 0, 180, 0), face2()),
    ...holes(facing.back(0, 0, -D2), [[0, 75.6], [0, 10.1]], 0.55),
    boxMark("band-grey", facing.back(0, 49, -D2 - 0.05), 7),
    sheet("switch-turquoise", roundRect(6.4, 1.2, 0.6, 3), facing.back(0, 22.6, -D2), { weight: 0.3, lift: 0.09 }),
  ];
}

/** The round microphone in its dimple, high on each side. */
const mic2 = (at: ReturnType<typeof place>): Piece[] => [
  sheet("plastic-grey", circle(1.9, 16), at, { weight: 0.4, lift: 0.08 }),
  sheet("hole", circle(0.6, 8), at, { weight: 0.3, lift: 0.12 }),
];

/** The right side: the microphone, the speaker's oval with its row of holes, and the key for power. */
function right2(): Piece[] {
  const at = (y: number) => facing.right(W2, y, 0);
  return [
    ...mic2(at(103)),
    sheet("plastic-charcoal", roundRect(8.4, 17.6, 4.2, 6), at(74.6), { weight: 0.55, lift: 0.07 }),
    groove(at(74.6), 2.6, 10.4, 1.3),
    ...holes(at(74.6), Array.from({ length: 6 }, (_, i): Point => [0, (i - 2.5) * 1.45]), 0.42),
    ...squareKey("power", at(51.2), 9, 10.4, 0.6, { lines: powerSign(0, -0.3, 2), thick: 0.45, mat: "plastic-white" }, "plastic-charcoal", 0.45),
  ];
}

/** The left side above the battery: the microphone, the socket under its door, and the flat bars under each door. */
function left2(): Piece[] {
  const at = (y: number) => facing.left(-W2, y, 0);
  return [
    ...mic2(at(103)),
    sheet("hole", roundRect(10, 14.6, 1.4, 3), at(79.4), { weight: 0.3, lift: 0.05 }),
    sheet("steel", roundRect(3.4, 9, 1.6, 3), at(79.4), { ...detail, lift: 0.08 }),
    ...[68.9, 5.9].map((y) => sheet("plastic-grey", roundRect(13, 2.6, 0.5, 2), at(y), { weight: 0.5, lift: 0.1 })),
  ];
}

function portDoor2(): Gadget {
  return { pieces: [
    bar("rubber-grey", 0.5, 18.4, 13, 0.2, place(-W2 - 0.02, 79.5, 0), fine, 1),
    knurl(facing.left(-W2 - 0.27, 79.5, 0), 11.6, 17),
    groove(facing.left(-W2 - 0.27, 79.5, 0), 12.8, 18.2, 0.8),
    ...catchOf(facing.left(-W2 - 0.3, 75.4, 0), 5.6, 2.2, true),
  ] };
}

/** The battery of an X2 or X4 as it lies on its own, long along x: the block, its seal and the camera's door with its two catches on the +z face. `print` is what is on its broad face. */
function doorPack(long: number, wide: number, catches: readonly number[], seal: Material, print: (top: ReturnType<typeof place>) => Piece): Gadget {
  const face = place(0, wide / 2, 20.4);
  return { pieces: [
    body("matt-black", roundRect(long - 4.6, wide - 3, 1, 3), -17, 17, { back: 0.5, steps: 1 }, place(0, wide / 2, 0), main),
    body(seal, roundRect(long - 1, wide - 0.6, 2, 4), 17, 18.6, {}, place(0, wide / 2, 0), fine),
    body("rubber-grey", roundRect(long, wide, 1.6, 4), 18.6, 20.4, { front: 0.4, steps: 1 }, place(0, wide / 2, 0), main),
    knurl(face, long - 2.6, wide - 2),
    groove(face, long - 1, wide - 1, 1.2),
    ...catches.flatMap((x) => catchOf(place(x, wide / 2, 20.4), 5.6, 2.2, false)),
    print(facing.top(0, wide - 1.5, 0)),
  ] };
}

function x2(_lay?: unknown, state?: DeviceState): Doored {
  const key = "insta360-one-x2";
  const model: Doored = { pieces: [...body2(), ...front2(), ...back2(), ...right2(), ...left2()] };
  const cover = portDoor2();
  if (opens(state, "port-door")) model.doors = [{ ...doorOf(key, "port-door", state, cover), behind: true }];
  else model.pieces = [...model.pieces, ...cover.pieces];
  loadPack(model, key, INSTA360_PACKS[HATCHES[key].battery](), state);
  return model;
}

/** The X4: half its width, its height, half the thickness under the domes and the grey band's reach; then the room of its battery. */
const [W4, H4, D4, BAND4] = [23, 123.6, 13.15, 9.8];
const [IN4, FLOOR4, ROOF4, BAY4] = [14.2, 10.2, 70.7, 6.2];

const outline4 = plate(-W4, 0, W4, H4, 9.5, 6);
const notched4: Point[] = [...outline4.slice(0, 21), [-W4, ROOF4], [IN4, ROOF4], [IN4, FLOOR4], [-W4, FLOOR4], ...outline4.slice(21)];

/** The X4's taller dome in the mount for its guard, with the mount's two ears. */
const lens4 = (): Piece[] => [
  ...lensAt(0, 104.6, D4, 10.9, 5.6, "matte-black"),
  ...[-14.9, 14.9].map((x) => bar("matte-black", 2.4, 7, 1.6, 0.8, place(x, 104.6, D4 + 0.8), fine, 1)),
];

function body4(): Piece[] {
  const side = 2 * BAND4 - 0.6;
  return [
    body("case-matte", outline4, -D4, -BAND4, { back: 1.1, steps: 2 }, place(), main),
    body("rubber-grey", outline4, -BAND4, -BAY4, {}, place(), fine),
    body("rubber-grey", notched4, -BAY4, BAY4, {}, place(), fine),
    body("rubber-grey", outline4, BAY4, BAND4, {}, place(), fine),
    body("case-matte", outline4, BAND4, D4, { front: 1.1, steps: 2 }, place(), main),
    sheet("matte-black", roundRect(2 * BAY4, ROOF4 - FLOOR4, 0.6, 2), facing.left(IN4, (FLOOR4 + ROOF4) / 2, 0), { weight: 0.4, lift: 0.02 }),
    knurl(facing.right(W4, 61.8, 0), side, 104),
    knurl(facing.left(-W4, 104, 0), side, 20),
    knurl(facing.top(0, H4, 0), 26, side),
    sheet("steel", circle(4.4, 28), facing.bottom(0, 0, 0), { weight: 0.5, lift: 0.04 }),
    sheet("hole", circle(3.2, 24), facing.bottom(0, 0, 0), { weight: 0.3, lift: 0.08 }),
  ];
}

function front4(): Piece[] {
  const press = (name: string) => ({ names: [name], travel: 0.4 });
  const face = (x: number) => place(x, 9.7, D4);
  const card = (dx: number, dy: number): Point[] => [...roundRect(2.6, 2.6, 0.7, 2), roundRect(2.6, 2.6, 0.7, 2)[0]].map(([x, y]): Point => [x + dx, y + dy]);
  return [
    ...lens4(),
    ...holes(place(0, 0, D4), [[0, 85]], 0.6),
    ...screenOff(place(0, 49.2, D4), 42, 62.6, 2, 1),
    boxMark("band-grey", place(0, 22.4, D4 + 0.14), 3.6),
    ...[["shutter", -9.8], ["lens", 9.8]].map(([name, x]) => stud("case-matte", 3.2, 0.4, 0.2, face(x as number), { ...fine, press: press(name as string) }, 24)),
    strokes("band-grey", ring(1.8), 0.55, face(-9.8), { press: press("shutter"), weight: 0 }, 0.42),
    strokes("band-grey", [card(-0.55, -0.55), card(0.65, 0.65)], 0.38, face(9.8), { press: press("lens"), weight: 0 }, 0.42),
    sheet("plastic-white", roundRect(7.6, 1.3, 0.6, 3), place(0, 2.2, D4), { weight: 0.3, lift: 0.06 }),
  ];
}

/** The X4's back: the slanted ribs a hand grips, the plate our mark stands on, the light and two pinholes. */
function back4(): Piece[] {
  const [w, h, at] = [38, 80, facing.back(0, 43, -D4)];
  const ribs: Point[][] = [];
  for (let c = -(w + h) / 2; c <= (w + h) / 2; c += 4.2) {
    const from = Math.max(-w / 2, -h / 2 - c), to = Math.min(w / 2, h / 2 - c);
    if (to - from > 3) ribs.push([[from, from + c], [to, to + c]]);
  }
  return [
    ...moveAll(place(0, 0, 0, 0, 180, 0), lens4()),
    strokes("plastic-charcoal", ribs, 1.7, at, { ...detail }, 0.05),
    bar("case-matte", 7.4, 28, 0.6, 1.4, place(0, 58.4, -D4 - 0.2), fine, 1),
    boxMark("band-grey", facing.back(0, 58.4, -D4 - 0.5), 5.4),
    ...holes(facing.back(0, 0, -D4), [[0, 82.8], [0, 9.9]], 0.55),
    sheet("plastic-white", roundRect(6.4, 1.2, 0.6, 3), facing.back(0, 17.3, -D4), { weight: 0.3, lift: 0.12 }),
  ];
}

/** The microphone's long panel high on each side. */
const micPanel4 = (at: ReturnType<typeof place>): Piece[] => [
  groove(at, 15, 21.4, 2),
  sheet("hole", roundRect(4.2, 1.6, 0.8, 3), at.clone().multiply(place(0, -2, 0)), { weight: 0.4, lift: 0.1 }),
];

function sides4(): Piece[] {
  const right = (y: number) => facing.right(W4, y, 0), left = (y: number) => facing.left(-W4, y, 0);
  const quick = { names: ["quick"], travel: 0.45 };
  return [
    ...micPanel4(right(108)),
    ...micPanel4(left(108)),
    // the speaker's panel
    groove(right(84), 15, 21, 2),
    sheet("hole", roundRect(1.3, 7.6, 0.6, 2), right(84), { weight: 0.4, lift: 0.1 }),
    sheet("rubber-grey", roundRect(14, 32, 3, 4), right(53), { weight: 0.55, lift: 0.07 }),
    ...squareKey("power", right(61.4), 11.2, 11.6, 0.6, { lines: powerSign(0, -0.3, 2), thick: 0.45, mat: "band-grey" }, "rubber-grey", 0.45),
    ...squareKey("quick", right(44), 11.2, 11.6, 0.6, null, "rubber-grey", 0.45),
    strokes("band-grey", STROKES.Q.map((line) => line.map(([x, y]): Point => [x * 3.8, y * 3.8])), 0.45, right(44), { press: quick, weight: 0 }, 0.63),
    // on the left, the socket under its door and the flat bar between the doors
    sheet("hole", roundRect(11, 15, 1.4, 3), left(84.8), { weight: 0.3, lift: 0.05 }),
    sheet("steel", roundRect(3.4, 9, 1.6, 3), left(84.8), { ...detail, lift: 0.08 }),
    sheet("plastic-grey", roundRect(14.4, 2.5, 0.5, 2), left(74.6), { weight: 0.5, lift: 0.1 }),
  ];
}

function portDoor4(): Gadget {
  return { pieces: [
    bar("rubber-grey", 0.5, 17.2, 14.4, 0.2, place(-W4 - 0.02, 84.8, 0), fine, 1),
    knurl(facing.left(-W4 - 0.27, 84.8, 0), 13, 15.8),
    groove(facing.left(-W4 - 0.27, 84.8, 0), 14.2, 17, 0.8),
    ...catchOf(facing.left(-W4 - 0.3, 82.9, 0), 5.6, 2.2, true),
  ] };
}

function x4(_lay?: unknown, state?: DeviceState): Doored {
  const key = "insta360-x4";
  const model: Doored = { pieces: [...body4(), ...front4(), ...back4(), ...sides4()] };
  const cover = portDoor4();
  if (opens(state, "port-door")) model.doors = [{ ...doorOf(key, "port-door", state, cover), behind: true }];
  else model.pieces = [...model.pieces, ...cover.pieces];
  loadPack(model, key, INSTA360_PACKS[HATCHES[key].battery](), state);
  return model;
}

export const INSTA360_PACKS: Readonly<Record<string, () => Gadget>> = {
  "insta360-x3-battery": x3Pack,
  // the X2's print is left as plain lines; the X4's manual speaks of a sticker with a barcode
  "insta360-one-x2-battery": () => doorPack(59.6, 13, [19, -19.4], "switch-turquoise", (top) => strokes("band-grey", [-9, -5, -1, 3, 7].map((z, i): Point[] => [[-20, z], [i % 2 ? 12 : 20, z]]), 0.6, top, { ...detail }, 0.05)),
  "insta360-x4-battery": () => doorPack(65, 14.5, [18.6, -18.7], "matt-black", (top) => sheet("plastic-white", roundRect(20, 9, 0.6, 2), top, { weight: 0.5, lift: 0.05 })),
};

export const INSTA360S = {
  "insta360-x3": x3,
  "insta360-one-x2": x2,
  "insta360-x4": x4,
  ...INSTA360_PACKS,
};
