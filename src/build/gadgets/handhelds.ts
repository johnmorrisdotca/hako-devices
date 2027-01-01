// Handheld consoles of the nineties, standing up. Faces are traced from straight-on photographs of the machine or of its open case, backs measured from slanted ones.
import type { DeviceState } from "../../moving.ts";
import { type Doored, doorOf } from "../doors.ts";
import type { Lay } from "../placing.ts";
import { cellContacts, loadCells } from "./bays.ts";
import { layer } from "./flat-shell.ts";
import { own } from "../ports-own.ts";
import { printed } from "./printed.ts";
import type { Material, Vec3 } from "../kit.ts";
import { atDepth, bar, circle, dots, facing, inset, type Piece, place, type Point, pushed, roundRect, sheet, skin, solid, stud } from "../solid.ts";
import { crossOf } from "./consoles-early.ts";
import { seam } from "./parts.ts";
import { earphones } from "../bore.ts";

/** An outline between two corners with a radius for each: right-top, left-top, left-bottom, right-bottom. Anticlockwise. */
export function corners(x0: number, x1: number, y0: number, y1: number, r: readonly [number, number, number, number], seg = 5): Point[] {
  const middles: Point[] = [[x1 - r[0], y1 - r[0]], [x0 + r[1], y1 - r[1]], [x0 + r[2], y0 + r[2]], [x1 - r[3], y0 + r[3]]];
  return middles.flatMap(([x, y], c) =>
    Array.from({ length: seg + 1 }, (_, i): Point => {
      const a = (Math.PI / 2) * (c + i / seg);
      return [x + r[c] * Math.cos(a), y + r[c] * Math.sin(a)];
    }),
  );
}

/** A slab standing up, from a depth to another, with both rims eased. */
const slab = (mat: Material, outline: readonly Point[], back: number, front: number, ease: number, bay: Point[], floor: number) => [
  solid(mat, layer(outline, back, floor, [bay], [ease, 0]), place(), { only: "mesh" }),
  solid(mat, skin([atDepth(outline, floor), atDepth(outline, front - ease), atDepth(inset(outline, ease * 0.3), front - ease * 0.3), atDepth(inset(outline, ease), front)], 50), place(), {
    weight: 1.6,
    line: skin([atDepth(outline, back), atDepth(outline, front)], 30),
  }),
];

/** A cross pad and round keys, standing on the face. */
const ARMS = { names: ["up", "down", "left", "right"], travel: 0.9 };
export const pad = (mat: Material, wide: number, arm: number, at: ReturnType<typeof place>, high = 1.6): Piece[] => [
  sheet("hole", crossOf(wide + 1.6, arm + 1.6), at, { weight: 0.4 }),
  pushed(mat, crossOf(wide, arm), high, 0.7, at, { weight: 0.7, press: ARMS }),
  sheet("hole", circle(arm * 0.28, 16), at.clone().multiply(place(0, 0, high)), { weight: 0, lift: 0.05, only: "mesh", press: ARMS }),
];
export const key = (name: string, mat: Material, r: number, at: ReturnType<typeof place>, high = 1.2): Piece[] => [sheet("hole", circle(r + 0.5, 28), at, { weight: 0, only: "mesh" }), stud(mat, r, high, 0.6, at, { weight: 0.7, press: { names: [name], travel: high * 0.7 } }, 28)];

/** Holes sorted into the rows they stand in, which is how a drawing sets them. */
export const rowsOf = (points: readonly Point[]): Point[][] => [...new Set(points.map(([, y]) => y))].map((y) => points.filter((p) => p[1] === y));

/** The hump of the back: the bay of the batteries and the cartridge, its foot wider than its top, sloping at its lower end. */
const hump = (mat: Material, x: number, y0: number, y1: number, from: number, to: number, slope: number, r: number, bay: Point[]) => {
  const ring = (z: number, by: number, low: number): Vec3[] => atDepth(corners(-x + by, x - by, y0 + low, y1, [0.6, 0.6, r, r], 4), z);
  const outside = [ring(to, 2.4, slope), ring(to + 0.8, 1, slope - 1.4), ring(to + 2.4, 0.6, slope - 3), ring(from, 0, 0)];
  return solid(mat, skin([atDepth(bay, from), atDepth(bay, to), ...outside], 40, [false, false]), place(), { weight: 1, line: skin(outside, 40) });
};

/** The slim one of 1996, in silver: 78 by 128 by 25 mm, with one big round corner. */
export function gameBoyPocket(_lay?: Lay, state?: DeviceState): Doored {
  const [w, H, F, B] = [38.8, 127.6, 11, -2.4];
  const BACK = -12.65;
  const shell: Material = "case-silver";
  const face = (x: number, y: number, out = 0) => facing.front(x, y, F + out);
  const rear = (x: number, y: number, out = 0) => facing.back(x, y, BACK - out);
  const plate = (x: number, y: number, out = 0) => facing.back(x, y, B - out);
  // read off the open case, straight from behind
  const HOLES: readonly Point[] = [[167, 1225], [214, 1225], [143, 1248], [190, 1248], [238, 1248], [167, 1272], [214, 1272], [261, 1272], [143, 1295], [190, 1295], [238, 1295], [285, 1295], [167, 1318], [214, 1318], [261, 1318], [190, 1342], [238, 1342], [285, 1342], [214, 1366], [261, 1366]];
  const holes = HOLES.map(([u, v]): Point => [(498 - u) * 0.0928, (1433 - v) * 0.0943]);
  const dimples = holes.map(([x, y]): Point => [x - 2.2, y]).filter(([x]) => x < 33);
  const host = "game-boy-pocket-mgb-001";
  const bay = corners(-29.2, 29.2, 24.3, 52.6, [1.4, 1.4, 1.4, 1.4], 4);
  const door = [
    solid(shell, layer(inset(bay, 0.2), BACK, BACK + 1.1, [], [0.25, 0]), place(), { weight: 0.6 }),
    pushed("console-mist", roundRect(12, 8.8, 0.8, 2), 0.35, 0.1, rear(0, 20.9), { weight: 0.4 }, 1),
    pushed("case-silver", roundRect(8.4, 3, 0.4, 1), 0.5, 0.2, rear(0, 21.4, 0.35), { weight: 0.4 }),
  ];
  const model: Doored = {
    doors: [{ ...doorOf(host, "battery", state, { pieces: door }), behind: true }],
    pieces: [
      hump(shell, 32, 6.5, 109, B, BACK, 10, 5, bay),
      ...slab(shell, corners(-w, w, 0, H, [2.4, 2.4, 2, 13]), B, F, 1.4, bay, -0.45),
      seam([[2, 3], [2, H - 3]], 0.4, facing.left(-w, 0, 0), { weight: 0.4 }),
      seam([[-2, 14], [-2, H - 3]], 0.4, facing.right(w, 0, 0), { weight: 0.4 }),
      // the window and its picture
      sheet("console-white", corners(-35.4, 35.3, 59.4, 120.8, [2, 2, 2, 6.5]), face(0, 0), { weight: 0.8 }),
      sheet("hole", roundRect(53.4, 47.8, 0.6, 1), face(0.4, 91.2, 0.1), { weight: 0.5 }),
      sheet("lcd-pale", roundRect(52.6, 47, 0.3, 1), face(0.4, 91.2, 0.2), { weight: 0 }),
      ...printed("case-ink", "GAME BOY", 3.4, face(-13.5, 63.6, 0.1), { wide: 20 }),
      sheet("case-ink", roundRect(12.4, 4.6, 0.6, 2), face(5.4, 63.3, 0.1), { weight: 0.3 }),
      ...printed("case-silver", "pocket", 3.4, face(5.4, 63.6, 0.2), { wide: 10 }),
      ...printed("plastic-mid-grey", "Nintendo", 3.6, face(0, 53.6, 0.1), { wide: 19, weight: 0.17 }),
      ...printed("case-ink", "SELECT", 2.3, face(-7.6, 13.6)),
      ...printed("case-ink", "START", 2.3, face(7, 13.6)),
      ...printed("case-ink", "B", 2.8, face(13.5, 31)),
      ...printed("case-ink", "A", 2.8, face(27.4, 35.4)),
      ...pad("case-ink", 20.6, 7, face(-22.5, 40.7)),
      ...key("a", "case-ink", 4.9, face(27.4, 43.1)),
      ...key("b", "case-ink", 4.9, face(13.5, 38.6)),
      ...[5.7, -5.75].flatMap((x) => [sheet("hole", roundRect(9.8, 4.6, 2.2, 4), face(x, 18.8), { weight: 0, only: "mesh" as const }), pushed("case-ink", roundRect(9, 3.8, 1.8, 4), 1, 0.5, face(x, 18.8), { weight: 0.6, press: { names: [x > 0 ? "start" : "select"], travel: 0.6 } })]),
      dots("hole", 0.62, rowsOf(holes), face(0, 0, 0.05), { seg: 10 }),
      dots("console-mist", 0.55, [dimples], face(0, 0, 0.05), { seg: 10, only: "mesh" }),
      // the wheels and sockets of the two long edges, the switch on top and the two sockets below
      ...([[1, 90, 16, "case-ink"], [-1, 93, 12, "steel"], [-1, 80, 10, "case-ink"]] as const).flatMap(([s, y, long, mat]) => {
        const at = s > 0 ? facing.right(w, y, 3.4) : facing.left(-w, y, 3.4);
        // the steel one is the socket for the link cable; the other two are wheels
        if (mat === "steel") return own(roundRect(long, 6.4, 0.8, 1), at.clone().multiply(place(0, 0, 0, 0, 0, 90)), { pins: [3, 3], weight: 0.5 });
        return [sheet("hole", roundRect(6.4, long, 0.8, 1), at, { weight: 0.5 }), pushed(mat, roundRect(4.4, long - 3, 0.6, 1), 0.7, 0.2, at, { weight: 0.4 })];
      }),
      sheet("hole", roundRect(9, 3, 0.6, 1), facing.top(-26, H, 5), { weight: 0.4 }),
      pushed("case-ink", roundRect(4, 2.4, 0.5, 1), 1.1, 0.3, facing.top(-27.4, H, 5), { weight: 0.5, press: { names: ["power"], travel: 0.6 } }),
      earphones(sheet("hole", circle(2.4, 20), facing.bottom(4.5, 0, 4.4), { weight: 0.4 })),
      ...own(circle(1.7, 18), facing.bottom(-5.8, 0, 4.4), { pins: [1], weight: 0.4 }),
      // the back: the cartridge's plate with its two grooves, the slot, the label, the battery door
      seam([[-29.4, 109], [-29.4, H - 1]], 0.4, plate(0, 0), { weight: 0.4 }),
      seam([[29.4, 109], [29.4, H - 1]], 0.4, plate(0, 0), { weight: 0.4 }),
      ...[-14, 14].map((x) => sheet("console-mist", roundRect(1.2, 13, 0.5, 2), plate(x, 117.6), { weight: 0.3 })),
      ...own(roundRect(57, 8.6, 0.4, 1), facing.top(0, 109, -7.4), { pins: [32], deep: 10, weight: 0.5 }),
      sheet("console-white", roundRect(54, 39, 1.6, 3), rear(0, 76.6), { weight: 0.4 }),
      ...cellContacts(host, 6.95),
      bar(shell, 58, 0.6, 8, 0.2, place(0, 38.4, -4.45), { only: "mesh" }, 1),
      ...[[33.4, 112, B], [-33.4, 112, B], [35.2, 68.8, B], [-35.2, 68.8, B]].flatMap(([x, y, z]) => [sheet("console-mist", circle(2.6, 20), facing.back(x, y, z), { weight: 0.4 }), sheet("gold", circle(1.7, 16), facing.back(x, y, z), { weight: 0, lift: 0.12 })]),
    ],
    prints: [{ id: "front", at: [-12, 63, F + 0.3], turn: [0, 0, 0], w: 40, h: 5 }],
  };
  loadCells(model, host, state);
  return model;
}

/** The colour one of 1998, in plain purple: 80 by 132 by 28 mm, its lower end and the foot of its window an arc. */
export function gameBoyColor(_lay?: Lay, state?: DeviceState): Doored {
  const [w, H, F, B] = [40, 132, 12.2, -3];
  const BACK = -14;
  const face = (x: number, y: number, out = 0) => facing.front(x, y, F + out);
  const rear = (x: number, y: number, out = 0) => facing.back(x, y, BACK - out);
  const plate = (x: number, y: number, out = 0) => facing.back(x, y, B - out);
  // the lower end bows 4 mm, and so does the foot of the window
  const bowed = (points: readonly Point[], half: number, deep: number, below: number): Point[] => points.map(([x, y]) => [x, y < below ? y - deep * (1 - (x / half) ** 2) : y]);
  const arc = (x0: number, x1: number, y: number, count: number) => Array.from({ length: count }, (_, i): Point => [x0 + ((x1 - x0) * (i + 1)) / (count + 1), y]);
  const between = (x: number, y0: number, y1: number, top: number, low: number): Point[] => {
    const round = corners(-x, x, y0, y1, [top, top, low, low], 4);
    return [...round.slice(0, 15), ...arc(-x + low, x - low, y0, 7), ...round.slice(15)];
  };
  const outline = bowed(between(w, 4.4, H, 3, 5), w, 4.4, 12);
  const window = bowed(between(35.4, 67.8, 125.4, 3, 2), 35.4, 2.6, 70);
  const rings: Point[] = [[0, 1], [4.4, 7], [7.4, 13], [10, 17]].flatMap(([r, count]) => Array.from({ length: count }, (_, i): Point => [r * Math.cos((2 * Math.PI * (i + 0.5)) / count), r * Math.sin((2 * Math.PI * (i + 0.5)) / count)])).filter(([x, y]) => x < 9.6 && y > -9.6);
  const host = "game-boy-color-cgb-001";
  const bay = corners(-28.4, 28.4, 19.8, 52, [3.4, 3.4, 5, 5], 4);
  const door = [
    solid("case-grape", layer(inset(bay, 0.2), BACK, BACK + 1.1, [], [0.25, 0]), place(), { weight: 0.6 }),
    seam([...roundRect(30, 9, 0.6, 1), [15, 3.9]], 0.3, rear(0, 40), { weight: 0.3 }),
    pushed("case-grape", roundRect(9, 3.4, 0.6, 1), 0.7, 0.2, rear(0, 21.8), { weight: 0.4 }),
  ];
  const model: Doored = {
    doors: [{ ...doorOf(host, "battery", state, { pieces: door }), behind: true }],
    pieces: [
      hump("case-grape", 32, 8, 110, B, BACK, 11, 6, bay),
      ...slab("case-grape", outline, B, F, 1.8, bay, 2.2),
      ...[1, -1].map((s) => seam([[-s * 1, 14], [-s * 1, H - 3]], 0.4, s > 0 ? facing.right(w, 0, 0) : facing.left(-w, 0, 0), { weight: 0.4 })),
      sheet("bezel", window, face(0, 0), { weight: 0.8 }),
      sheet("hole", roundRect(46.6, 40.6, 0.5, 1), face(0, 98.6, 0.1), { weight: 0.5 }),
      sheet("lcd-pale", roundRect(45.8, 39.8, 0.3, 1), face(0, 98.6, 0.2), { weight: 0 }),
      sheet("lid-red", circle(0.9, 14), face(-31.6, 106.6, 0.1), { weight: 0 }),
      ...printed("console-mist", "POWER", 1.7, face(-29.8, 102.6, 0.1)),
      ...printed("console-mist", "GAME BOY", 3.5, face(-9, 73.8, 0.1), { wide: 22, weight: 0.17 }),
      ...([["C", "button-red"], ["O", "button-blue"], ["L", "console-green"], ["O", "shell-orange"], ["R", "pcb-cyan"]] as const).flatMap(([sign, ink], i) => printed(ink, sign, 4.2, face(6.4 + i * 3.6, 73.8, 0.1), { weight: 0.2 })),
      ...printed("console-mist", "Nintendo", 3.8, face(0, 59.5, 0.1), { wide: 21, weight: 0.17 }),
      ...pad("case-ink", 19.2, 7, face(-23.1, 43.7)),
      ...key("a", "case-ink", 4.7, face(28, 45.9), 1.4),
      ...key("b", "case-ink", 4.7, face(13.8, 41.4), 1.4),
      ...[5.9, -5.7].flatMap((x) => [seam([...roundRect(11, 7, 3.2, 3), [5.5, -0.3]], 0.4, face(x, 22.3), { weight: 0.4 }), pushed("case-ink", roundRect(7.4, 3.4, 1.6, 4), 1, 0.4, face(x, 22.3), { weight: 0.6, press: { names: [x > 0 ? "start" : "select"], travel: 0.6 } })]),
      dots("hole", 0.62, [rings], face(25.7, 16, 0.05), { seg: 10, only: "mesh" }),
      dots("hole", 0.45, [-1.5, -0.5, 0.5, 1.5].map((j) => [-1.5, -0.5, 0.5, 1.5].map((i): Point => [i * 5.4, j * 5.4]).filter(([x, y]) => Math.hypot(x, y) < 10)), face(25.7, 16, 0.05), { only: "drawing" }),
      // the dark window of the light link on top, the switch on the right, the link socket and the wheel on the left
      sheet("bezel", roundRect(13.4, 6, 0.6, 1), facing.top(-23, H, 5), { weight: 0.5 }),
      sheet("hole", roundRect(5, 18, 0.8, 1), facing.right(w, 96, 5), { weight: 0.5 }),
      pushed("case-ink", roundRect(3.6, 8, 0.6, 1), 1, 0.3, facing.right(w, 92.4, 5), { weight: 0.5, press: { names: ["power"], travel: 0.6 } }),
      // the link socket and, below it, the wheel
      ...own(roundRect(11, 6.4, 0.8, 1), facing.left(-w, 96, 4.6).multiply(place(0, 0, 0, 0, 0, 90)), { pins: [3, 3], weight: 0.5 }),
      sheet("hole", roundRect(6.4, 9, 0.8, 1), facing.left(-w, 83, 4.6), { weight: 0.5 }),
      pushed("case-ink", roundRect(4.4, 6, 0.6, 1), 0.7, 0.2, facing.left(-w, 83, 4.6), { weight: 0.4 }),
      earphones(sheet("hole", circle(2.4, 20), facing.bottom(5.6, 0.1, 5), { weight: 0.4 })),
      ...own(circle(1.7, 18), facing.bottom(-5.6, 0.1, 5), { pins: [1], weight: 0.4 }),
      // the back
      ...own(roundRect(57, 8.6, 0.4, 1), facing.top(0, 110, -8.4), { pins: [32], deep: 10, weight: 0.5 }),
      ...cellContacts(host, 3.15),
      bar("case-grape", 56, 0.6, 8, 0.2, place(0, 36, -1.8), { only: "mesh" }, 1),
      ...[[34.6, 114], [-34.6, 114], [35.6, 66], [-35.6, 66]].flatMap(([x, y]) => [sheet("case-ink", circle(2.4, 20), plate(x, y), { weight: 0.4 }), sheet("gold", circle(1.6, 16), plate(x, y), { weight: 0, lift: 0.12 })]),
    ],
    prints: [{ id: "front", at: [0, 71.4, F + 0.3], turn: [0, 0, 0], w: 40, h: 5 }],
  };
  loadCells(model, host, state);
  return model;
}
