// The Apple Adjustable Keyboard (M1242): a main board in two halves that swing apart about the back, each with its palm rest, and one wide space bar across the front.
import { caps } from "../caps.ts";
import { doorOf, type Making, opens } from "../doors.ts";
import { atHeight, circle, facing, inset, type Piece, place, type Point, pushed, roundRect, sheet, skin, solid, stood, stud, trailing, wire } from "../solid.ts";
import { type Block, type Board, layoutOf } from "./apple-keyboards.ts";

const { atan2, PI } = Math;
const [BACK, FRONT, HIGH, LOW] = [-64, 61, 33.5, 20];
const top = (z: number) => HIGH + ((LOW - HIGH) * (z - BACK)) / (FRONT - BACK);
const slope = (atan2(HIGH - LOW, FRONT - BACK) * 180) / PI;
/** A frame lying on the top of the case at (x, z): +Z out of it, +Y towards the back. */
const on = (x: number, z: number, lift = 0) => facing.top(x, top(z) + lift, z).multiply(place(0, 0, 0, slope, 0, 0));
/** Points given as they lie on the desk, x to the right and z towards the typist, as an outline is built from. */
const plan = (points: readonly Point[]): Point[] => {
  const out: Point[] = points.map(([x, z]) => [x, -z]);
  // an outline is read anticlockwise, however it was written down
  const area = out.reduce((sum, [x, y], i) => sum + x * out[(i + 1) % out.length][1] - out[(i + 1) % out.length][0] * y, 0);
  return area < 0 ? out.reverse() : out;
};

const BOARD: Board = { size: [385.6, 159, LOW, HIGH], corner: 4, body: "console-pale", caps: "console-silver", well: "console-grey", shape: { high: 6.4, side: 1.8, front: 2.4, back: 1.2, dish: 0.5, round: 1.2 }, travel: 3.5, legends: "compact", blocks: [] };

/** The halves meet along the steps of the keys: between 5 and 6, T and Y, G and H, B and N. */
const JOINT: readonly Point[] = [[0, 36.6], [0, 17.5], [-9.5, 17.5], [-9.5, -1.5], [-14.3, -1.5], [-14.3, -20.6], [-23.8, -20.6]];

const LEFT_ROWS = ["backquote:1.25 1 2 3 4 5", "tab:1.75 q w e r t", "caps-lock:2 a s d f g", "shift:2.5 z x c v b", "control:1.25 option:1.25 command:1.5"];
const RIGHT_ROWS = ["_6.25 6 7 8 9 0 minus equal delete:1.75", "_6.75 y u i o p bracket-left bracket-right backslash:1.25", "_7 h j k l semicolon quote return:2", "_7.5 n m comma period slash shift-right:1.5 arrow-up", "_10.75 command-right:1.25 arrow-left arrow-right arrow-down"];

function shell(outline: readonly Point[]): Piece {
  const flat = plan(outline);
  const ring = (by: number, y: (z: number) => number) => atHeight(inset(flat, by), 0).map(([x, , z]) => [x, y(z), z] as [number, number, number]);
  return solid("console-pale", skin([ring(1.5, () => 0), ring(0, () => 1.4), ring(0, (z) => top(z) - 1.4), ring(1.4, (z) => top(z))], 32), place(), { weight: 1.5, crease: 18 });
}

const round = (x: number, z: number, name?: string): Piece[] => [
  sheet("console-grey", circle(6.4, 20), on(x, z), { weight: 0.5, only: "mesh" }),
  { ...stud("console-silver", 5.2, 2.2, 0.8, on(x, z), {}, 18), ...(name ? { press: { names: [name], travel: 1.2 } } : {}) },
];
const oval = (x: number, z: number, name?: string): Piece[] => [
  sheet("console-grey", roundRect(24, 10, 5, 4), on(x, z), { weight: 0.5, only: "mesh" }),
  { ...pushed("console-silver", roundRect(20, 6.4, 3.2, 3), 2, 0.8, on(x, z), { weight: 0.7 }), ...(name ? { press: { names: [name], travel: 1 } } : {}) },
];

/** A smooth line through the corners of an outline, `steps` pieces from one to the next. */
const curved = (points: readonly Point[], steps = 5): Point[] =>
  points.flatMap((from, i) => {
    const [before, to, after] = [-1, 1, 2].map((k) => points[(i + k + points.length) % points.length]);
    return Array.from({ length: steps }, (_, n): Point => {
      const t = n / steps;
      const along = (axis: 0 | 1) => from[axis] + (t * (to[axis] - before[axis]) + t * t * (2 * before[axis] - 5 * from[axis] + 4 * to[axis] - after[axis]) + t * t * t * (3 * from[axis] - 3 * to[axis] + after[axis] - before[axis])) / 2;
      return [along(0), along(1)];
    });
  });

/** A palm rest: a low shelf with a curved edge and a rounded rim, in front of its half. */
const REST: readonly Point[] = [[-188, 61], [-130, 65], [-67, 70], [-8, 79], [-2, 92], [-2, 156], [-10, 167], [-70, 157], [-126, 137], [-167, 109], [-187, 80]];
const rest = (side: 1 | -1): Piece => {
  const slab = (points: readonly Point[]) => stood("console-pale", plan(points.map(([x, z]) => [-side * x, z] as const)), 12, 4, place(), { weight: 1.2 });
  const [round, plain] = [slab(curved(REST)), slab(REST)];
  // the drawing keeps the plain corners, which keeps it small
  return { ...round, line: plain.line ?? plain.mesh };
};

function half(side: 1 | -1): Piece[] {
  // the left half is side -1: the right one's outline runs out to the other edge and shares the joint
  const outline: Point[] = side < 0
    ? [[-168, BACK], [-175, -62], [-192.6, 52], [-190, 57], [-184, 58.5], [-60, FRONT], [0, 57], ...JOINT, [-23.8, -56], [-100, -57]]
    : [[168, BACK], [175, -62], [192.6, 52], [190, 57], [184, 58.5], [60, FRONT], [0, 57], ...JOINT, [-23.8, -56], [100, -57]];
  const under: Point[] = side < 0
    ? [[-143.6, -40.3], [-23.8, -40.3], ...[...JOINT].reverse().slice(1), [-66, 36.6], [-66, 56.3], [-143.6, 56.3]]
    : [[143.6, -40.3], [-23.8, -40.3], ...[...JOINT].reverse().slice(1), [62, 36.6], [62, 56.3], [143.6, 56.3]];
  const block: Block = { x: 0, z: 8, across: 15, rows: side < 0 ? LEFT_ROWS : RIGHT_ROWS };
  return [
    shell(outline),
    sheet("console-grey", under.map(([x, z]) => [x, (8 - z) as number] as const), on(0, 8, 0.02), { weight: 0.6, only: "mesh" }),
    ...layoutOf(BOARD, block).flatMap((layout) => caps(layout, on(block.x, block.z, 0.1))),
    ...(side < 0 ? oval(-159, -27) : [...oval(116, -49, "power"), ...round(158, -31, "volume-down"), ...round(161, -13, "volume-up"), ...round(164, 5, "mute"), ...round(170, 38)]),
    rest(side),
  ];
}

export const adjustableKeyboard: Making = (_, state) => {
  const pieces: Piece[] = [
    // the cover over the hinge at the back, the bridge under the space bar and the space bar itself
    stood("console-pale", plan([[-84, -55], [-70, -64], [-44, -71], [-16, -74], [16, -74], [44, -71], [70, -64], [84, -55]]), 17, 5, place(), { weight: 1.2 }),
    stood("console-pale", plan([[-62, 40], [62, 40], [62, 66], [30, 72], [-30, 72], [-62, 66]]), 13, 3, place(), { weight: 1 }),
    { ...stood("console-silver", plan([[-65, 37], [65, 37], [67, 62], [46, 71], [20, 75], [-20, 75], [-46, 71], [-67, 62]]), 14, 4, place(0, 14, 0), { weight: 1.2 }), press: { names: ["space"], travel: 3 } },
    ...trailing([wire("plastic-dove-grey", [[140, 14, -61], [138, 3, -92], [92, 2.6, -100]], 2.6, { weight: 1 })]),
  ];
  const doors = [];
  for (const [name, side] of [["left-half", -1], ["right-half", 1]] as const) {
    if (!opens(state, name)) pieces.push(...half(side));
    else doors.push({ ...doorOf("apple-adjustable-keyboard", name, state, { pieces: half(side) }), pressed: state?.pressed ?? [] });
  }
  return { pieces, ...(doors.length ? { doors } : {}) };
};
