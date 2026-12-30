import type { DeviceState } from "../../moving.ts";
import { type CapRow, caps, capsOf } from "../caps.ts";
import { doorOf, type Doored, type Making, opens } from "../doors.ts";
import { filleted } from "../forms.ts";
import { atDepth, circle, facing, type Gadget, inset, moveAll, type Piece, place, type Point, rod, roundRect, sheet, skin, solid, stud } from "../solid.ts";
import { flats, spot } from "./calculator-parts.ts";
import { plate } from "./flat-shell.ts";
import { detail, fitted, pen } from "./organiser-parts.ts";
import { body } from "./pocket-parts.ts";

// The screen is the scale reference. The 6.8 inch diagonal gives 138.18 by 103.63 mm.
const plan = filleted([
  [0, -94, 115], [84, -108, 82], [133, -97, 39], [145, -68, 35],
  [143, 34, 62], [131, 90, 22], [109, 98, 19], [61, 95, 58], [0, 106, 152],
  [-61, 95, 58], [-109, 98, 19], [-131, 90, 22], [-143, 34, 62],
  [-145, -68, 35], [-133, -97, 39], [-84, -108, 82],
], 2);
const handle = filleted([
  [-58, 77, 9], [0, 81, 120], [58, 77, 9], [53, 90, 9],
  [0, 97, 110], [-53, 90, 9],
], 2);
const desk = filleted([
  [0, -87, 125], [77, -98, 60], [128, -87, 25], [132, -60, 28],
  [128, 14, 51], [108, 63, 18], [-108, 63, 18], [-128, 14, 51],
  [-132, -60, 28], [-128, -87, 25], [-77, -98, 60],
], 2);
const tray = filleted([
  [-99, 35, 5], [29, 35, 5], [45, 42, 5], [52, 44, 3],
  [39, 50, 4], [29, 48, 5], [-99, 48, 5],
], 2);

function keyboard(seen: boolean): Piece[] {
  const rows: CapRow[] = [
    { y: 45, deep: 13, keys: [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
      names: "escape f1 f2 f3 f4 f5 f6 f7 f8 f9 f10 f11 f12 light power".split(" ") },
    { y: 28.5, keys: [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2],
      names: "backquote 1 2 3 4 5 6 7 8 9 0 minus equal delete".split(" ") },
    { y: 10.5, keys: [1.5, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1.5],
      names: "tab q w e r t y u i o p bracket-left bracket-right backslash".split(" ") },
    { y: -7.5, keys: [1.75, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2.25],
      names: "caps-lock a s d f g h j k l semicolon quote return".split(" ") },
    { y: -25.5, keys: [2.25, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1.75, 1],
      names: "shift z x c v b n m comma period slash shift-right up".split(" ") },
    { y: -43.5, keys: [1.25, 1.25, 1.25, 5.5, 1.25, 1.5, 1, 1, 1],
      names: "control option command space command-right enter left down right".split(" ") },
  ];
  // seventy-odd caps are too many bytes for a drawing: it has their tops as flat shapes
  const tops = caps({
    unit: 15.6, across: 15, gap: 1.3, mat: "school-key", travel: 2.5, legends: "mac",
    shape: { high: 5.4, side: 1.15, front: 1.2, back: 1.2, round: 0.9 },
    rows: rows.map((row) => ({ deep: 17.8, ...row })),
  }, facing.top(0, 16.8, 27), { only: "mesh" });
  const layout = { unit: 15.6, across: 15, gap: 1.3, mat: "school-key" as const, shape: { high: 5.4, side: 1.15, front: 1.2, back: 1.2 }, rows: [] };
  const flat = rows.flatMap((row) => capsOf(layout, { deep: 17.8, ...row }).map(({ x, y, w, d }) => spot(x, y, w - 2.3, d - 2.4)));
  // under the shut lid no drawing shows them
  if (!seen) return tops;
  return [...tops, flats("school-key", flat, facing.top(0, 22.2, 27), { only: "drawing", weight: 0.4 })];
}

function stylus(): Gadget {
  const part = pen(132, 3.2, 12, "school-key", "school-rim", 15);
  return { pieces: [...part.pieces, rod("steel", 3.3, 19, place(0, 23.7, 0), detail, 16)] };
}

function lower(open: boolean): Piece[] {
  const horizontal = facing.top(0, 0, 0);
  const keyboardWell = plate(-118.2, -80, 118.2, 27, 6);
  const socket = circle(4.5, 16, -135, 1);
  const jack = facing.right(143.2, 13, -17);
  return [
    body("school-rim", inset(plan, 1.6), 0, 5, { steps: 2, back: 1.9, front: 1.1, holes: [handle] }, horizontal),
    body("school-shell", plan, 5, 17, { steps: 2, back: 1.8, front: 1.6, holes: [handle] }, horizontal),
    body("school-shell", inset(plan, 0.8), 17, 25, {
      steps: 2, front: 1.95, back: 0.7, holes: [handle, desk, socket],
    }, horizontal),
    body("school-rim", desk, 17, 20, { steps: 2, front: 0.8, holes: [keyboardWell, tray] }, horizontal),
    body("hole", keyboardWell, 16, 16.8, { front: 0.35 }, horizontal, detail),
    body("case-ink", tray, 16, 17.3, { front: 0.55 }, horizontal, detail),
    ...keyboard(open),
    // the pen's holder: a collar round a pit, open for the pen to stand in
    body("school-rim", circle(6.3, 18), -0.1, 1.3, { front: 0.55, holes: [circle(3.6, 16)] }, facing.top(-135, 24.8, -1), detail),
    body("hole", circle(4, 16, -135, 1), 17.1, 17.5, {}, horizontal, detail),
    body("school-rim", circle(6.2, 18), -1.3, 1.1, { front: 0.65, holes: [circle(3.6, 16)] }, jack, detail),
    sheet("hole", circle(3.6, 16), jack, detail),
    ...[-1, 1].map((s) => rod("school-rim", 5.9, 18, place(s * 108, 27, -65, 0, 0, 90), detail, 16)),
    rod("school-key", 3.1, 205, place(0, 27, -65, 0, 0, 90), detail, 14),
    body("school-rim", roundRect(35, 5.4, 2.4, 3), -1.5, 1.3, {
      front: 0.7, holes: [roundRect(21, 2.4, 1.1, 2)],
    }, place(0, 19, 94), detail),
    sheet("hole", roundRect(21, 2.4, 1.1, 2), place(0, 19, 94), detail),
  ];
}

const lid = filleted([
  [-103, 0, 4], [103, 0, 4], [109, 28, 48], [124, 100, 60],
  [123, 142, 23], [91, 161, 39], [57, 160, 39], [0, 155, 102],
  [-57, 160, 39], [-91, 161, 39], [-123, 142, 23], [-124, 100, 60],
  [-109, 28, 48],
], 2);

// The cover swells in the middle. The two curved joints follow the outer wings into the hinge.
function crown(): Piece[] {
  const crest = filleted([
    [-91, 2, 4], [91, 2, 4], [92, 34, 50], [85, 85, 60], [70, 135, 45],
    [68, 157, 10], [0, 152, 80], [-68, 157, 10], [-70, 135, 45],
    [-85, 85, 60], [-92, 34, 50],
  ], 2);
  const rings = [[0.66, -16.1], [0.82, -15.1], [0.95, -12.3], [0.99, -10.2], [1, -8.8]] as const;
  const dome = (layers: readonly (readonly [number, number])[]) =>
    skin(layers.map(([scale, z]) => atDepth(crest.filter((_, i) => i % 2 === 0).map(([x, y]): Point => [x * scale, 79 + (y - 79) * scale]), z)), 42, [true, false]);
  const pieces: Piece[] = [
    body("school-rim", lid, -8.8, -6, { steps: 2, back: 1.3 }, place(), detail),
    solid("school-shell", dome(rings), place(), { line: dome([rings[0], rings[4]]), weight: 0.75 }),
  ];
  for (const s of [-1, 1]) {
    const wing = filleted([
      [92.1, 2, 3], [102, 2, 3], [108, 29, 24], [122, 100, 48],
      [121, 141, 20], [91, 159, 22], [69, 157, 9], [71, 135, 45],
      [86, 85, 60], [93, 34, 50],
    ], 2);
    const side = wing.map(([x, y]): Point => [x * s, y]);
    pieces.push(body("school-shell", s === 1 ? side : side.reverse(), -12, -8.8, { steps: 2, back: 1.8 }, place(), detail));
  }
  return pieces;
}

function cover(): Piece[] {
  const frame = facing.bottom(0, 25.4, -65);
  const opening = plate(-74.4, 19, 74.4, 133, 4.8);
  const bezel = plate(-77.5, 16, 77.5, 136, 6.5);
  const glass = plate(-69.09, 24.18, 69.09, 127.82, 1.5);
  const pieces: Piece[] = [
    body("school-shell", lid, -6, 0, { steps: 2, front: 1.7, holes: [opening] }),
    ...crown(),
    body("school-rim", inset(opening, 0.6), -6, -1.45, { steps: 2, front: 0.75 }),
    body("school-key", bezel, -1.45, 0.68, { steps: 2, front: 0.85, holes: [inset(glass, -1.15)] }),
    sheet("black-glass", glass, place(0, 0, -1.4), { tint: true }),
    ...[-1, 1].flatMap((s) => [11, 144].map((y) =>
      stud("case-ink", 3.65, 1.65, 0.68, place(s * (y === 11 ? 82 : 106), y), detail, 14))),
    body("school-rim", spot(0, 151.5, 32, 7.2, 3.4), -1.6, 0.7, { front: 0.6 }, place(), detail),
    stud("school-key", 3.1, 2, 0.82, place(0, 151.5, 0.7), detail, 14),
    body("school-rim", roundRect(22, 6, 2.2, 3), -1, 1.8, { front: 0.8 }, facing.top(0, 155, -5.3), detail),
  ];
  return moveAll(frame, pieces);
}

function emate(_lay?: Parameters<Making>[0], state?: DeviceState): Doored {
  const model: Doored = { pieces: lower(opens(state, "lid")) };
  fitted(model, place(-96, 20.7, -41.5, 0, 0, -90), stylus(), "stylus", state);
  const pieces = cover();
  if (opens(state, "lid")) model.doors = [doorOf("emate-300", "lid", state, { pieces })];
  else model.pieces = [...model.pieces, ...pieces];
  return model;
}

export const EMATE_GADGETS: Record<string, Making> = {
  "emate-300": emate,
};
export const EMATE_PARTS: Record<string, Making> = { "emate-stylus": stylus };
