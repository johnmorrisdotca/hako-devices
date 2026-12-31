// More clocks with digits: figures that shine through wood, one that throws the time at the ceiling, a kitchen timer, a folding travel alarm, a glowing pod of the 1970s and a clock that says the
// time in words. Our own designs of ordinary kinds, for no maker in particular. Sizes are in millimetres: x across from the middle, y up from the table, z towards the reader.
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import * as THREE from "three";
import type { ClockTime } from "../../clock.ts";
import { cut, digits, type Frame, grain, on, sevenBar, timeOf, upTo } from "../clock/parts.ts";
import type { Making } from "../doors.ts";
import type { Material } from "../kit.ts";
import { bar, circle, dots, facing, grid, type Piece, place, pushed, rod, roundRect, sheet, solid, stood, stud, turned } from "../solid.ts";
import { barClock, into, press, sleeve } from "./clocks-lit.ts";
import { printed } from "./printed.ts";
import { chip, hoop, lens, louvres, lying } from "./projector-parts.ts";

/** The two dots between the hours and the minutes. */
const colon = (ink: Material, x: number, apart: number, size: number, face: Frame): Piece[] => [apart, -apart].map((y) => sheet(ink, roundRect(size, size, size / 5), on(face, x + y * 0.1, y), { lift: 0.3, weight: 0, tint: true }));
const seconds = (time: ClockTime, face: Frame, ink: Material, xs: readonly [number, number], y: number, [w, h, t]: readonly [number, number, number], depth: number): Piece[] =>
  ([["second-tens", upTo(6)], ["second-ones", upTo(10)]] as const).flatMap(([unit, values], k) => digits(unit, values, time, into(face, depth), (value) => [sevenBar(ink, value, w, h, t, on(face, xs[k], y), { lift: 0.3 })]));
const half = (time: ClockTime, face: Frame, ink: Material, x: number, y: number, high: number, depth: number): Piece[] =>
  (["AM", "PM"] as const).flatMap((word, k) => digits("half", [k], time, into(face, depth), () => printed(ink, word, high, on(face, x, y, 0.25), { weight: 0.17, only: undefined })));

export const wooden: Making = (_lay, state) => {
  const time = timeOf(state);
  const [w, h, d] = [150, 70, 70];
  const face = place(0, h / 2 + 1.5, d / 2);
  const ends = [facing.left(-w / 2, h / 2 + 1.5, 0), facing.right(w / 2, h / 2 + 1.5, 0)];
  return {
    pieces: [
      ...[-1, 1].flatMap((i) => [-1, 1].map((k) => stood("rubber", circle(5, 14), 2, 0.4, place(i * 60, 0, k * 24), { only: "mesh" }))), bar("clock-oak", w, h, d, 1.6, place(0, h / 2 + 1.5, 0), { weight: 2 }, 3),
      grain("clock-oak-grain", w - 5, h - 5, 46, face, { seed: 31, thick: 0.7 }), grain("clock-oak-grain", w - 5, d - 5, 40, facing.top(0, h + 1.5, 0), { seed: 32, thick: 0.7 }), ...ends.map((at, k) => grain("clock-oak-grain", d - 6, h - 6, 26, at, { seed: 33 + k, thick: 1 })),
      ...barClock(time, face, { ink: "clock-digit-white", xs: [-44, -19, 14, 39], w: 16, h: 30, t: 3.4, depth: 8 }), ...colon("clock-digit-white", -2.5, 6, 3.4, face),
      ...[-16, 0, 16].map((x, k) => stud("clock-oak-grain", 3, 1.4, 0.5, facing.back(x, 20, -d / 2), { weight: 0.5, ...press(["set", "up", "down"][k]!, 0.8) }, 16)), ...printed("clock-oak-grain", "SET   +    -", 3, facing.back(0, 29, -d / 2 - 0.1)), sleeve(44, 16, -d / 2),
    ],
  };
};

export const projectionClock: Making = (_lay, state) => {
  const time = timeOf(state);
  const face = place(0, 43, 25, -12, 0, 0);
  const pane = on(face, -2, 3, 1.5);
  const arm = place(76, 50, -2, -58, 0, 0);
  return {
    pieces: [
      // a wedge that leans back, its dark crystal lit blue
      ...[-1, 1].flatMap((i) => [-1, 1].map((k) => stood("rubber", circle(4.4, 14), 2, 0.4, place(i * 52, 0, k * 18 - 2), { only: "mesh" }))), pushed("plastic-white", roundRect(140, 78, 10, 6), 32, 4, on(face, 0, 0, -32), { weight: 2 }, 3), stood("plastic-white", roundRect(132, 46, 8, 4), 8, 2, place(0, 1.6, 2), { weight: 1.2 }),
      chip("plastic-gloss", roundRect(124, 62, 5, 4), 1.4, 0.5, on(face, 0, 1), { weight: 0.8 }), sheet("clock-lcd-dark", roundRect(114, 50, 2, 3), pane, { weight: 0.4, lift: 0.05 }),
      ...barClock(time, on(pane, 0, 5), { ink: "clock-lcd-pale", xs: [-43, -24, 2, 21], w: 13.4, h: 26, t: 2.8, depth: 8 }), ...colon("clock-lcd-pale", -11, 5.4, 3, on(pane, 0, 5)), ...seconds(time, pane, "clock-lcd-pale", [38, 47], -0.8, [6.6, 12, 1.5], 8), ...half(time, pane, "clock-lcd-pale", 43, 14, 5, 8),
      ...printed("clock-lcd-pale", "ALARM  6:30     TEMP  21", 3.6, on(pane, 0, -17.6, 0.2), { weight: 0.14 }), ...printed("dial-grey", "PROJECTION ALARM", 2.6, on(face, 0, -33.6, 0.1)),
      bar("plastic-grey", 70, 5, 16, 2, on(face, -6, 40, -16), { weight: 0.8, ...press("snooze", 1.4) }),
      // the turning head at the side, with the lens that throws the time
      lying("plastic-white", [[0.1, 0], [21, 0], [22, 1], [22, 7], [21, 8], [0.1, 8]], place(68, 50, -4, 0, 90, 0), { weight: 0.9 }, 40, 24), lying("plastic-white", [[0.1, -20], [15, -20], [17, -18], [17, 14], [15, 17], [11, 18]], place(92, 50, -4).multiply(place(0, 0, 0, -58, 0, 0)), { weight: 1.4 }, 40, 24), rod("plastic-white", 10, 16, place(80, 50, -4, 0, 0, 90), { weight: 0.7 }, 24), ...lens(arm.clone().multiply(place(16, 0, 17)), 11.6, 8, { light: "clock-digit-red", ribs: 24, seg: 32 }),
      ...["SET", "LIGHT", "THROW"].map((name, k) => chip("plastic-grey", roundRect(13, 5, 2, 3), 1.6, 0.5, facing.back(-30 + 24 * k, 40, -16).multiply(place(0, 0, 0, 12, 0, 0)), { weight: 0.5, ...press(name.toLowerCase(), 0.8) })), sleeve(-44, 14, -18),
    ],
  };
};

export const kitchenTimer: Making = (_lay, state) => {
  const time = timeOf(state);
  const face = place(0, 41, 6, -16, 0, 0);
  const front = on(face, 0, 0, 9);
  const pane = on(front, 0, 10, 0.4);
  const knob = (x: number, y: number, w: number, name: string, mat: Material): Piece[] => [chip(mat, roundRect(w, 11, 5, 4), 3, 1, on(front, x, y, -0.4), { weight: 0.6, ...press(name.toLowerCase(), 1.4) }), ...printed("plastic-white", name, 3.2, on(front, x, y, 2.7))];
  return {
    pieces: [
      // a round disc on a leg folded out behind it, with two magnets for the refrigerator's door
      lying("clock-timer", [[0.1, -8], [36, -8], [39.4, -6], [41, -2], [41, 3], [39.4, 7], [36, 9], [0.1, 9]], face, { weight: 2 }, 72, 36), hoop("clock-timer-key", [[40.4, -1], [41.5, -1], [41.5, 1], [40.4, 1], [40.4, -1]], face, { weight: 0.5 }, 72, 36),
      sheet("plastic-char", roundRect(62, 25, 4, 4), on(front, 0, 10), { weight: 0.5, lift: 0.1 }), sheet("clock-lcd", roundRect(58, 21, 2, 3), pane, { weight: 0.4 }), ...[-13.6, -2, 13.6].map((x) => sevenBar("clock-lcd-ghost", "all", 9, 16, 1.8, on(pane, x - (x === -2 ? 2.4 : 0), 0), { only: "mesh", lift: 0.12 })),
      ...barClock(time, pane, { ink: "clock-lcd-ink", xs: [-24.4, -13.6, 2.6, 13.6], w: 9, h: 16, t: 1.8, depth: 8 }), ...colon("clock-lcd-ink", -5.4, 3.2, 1.9, pane), ...half(time, pane, "clock-lcd-ink", 23.6, 5, 3.4, 8), ...printed("clock-lcd-ink", "CLOCK", 1.9, on(pane, 23.6, -5.6, 0.2)),
      ...knob(-19, -11, 16, "MIN", "clock-timer-key"), ...knob(0, -11, 16, "SEC", "clock-timer-key"), ...knob(19, -11, 16, "CLR", "plastic-grey"), ...knob(0, -26, 36, "START STOP", "dial-red"), sheet("clock-glass", roundRect(62, 25, 4, 4), on(front, 0, 10, 0.8), { only: "mesh" }),
      chip("clock-timer", roundRect(26, 44, 4, 3), 2.4, 0.7, place(0, 21, -20, -28 + 180, 0, 0), { weight: 0.9 }), ...[-20, 20].map((x) => stud("clock-steel", 7, 1.2, 0.4, facing.back(0, 0, 0).premultiply(on(face, x, 14, -8)), { weight: 0.5 }, 24)), dots("hole", 0.9, grid(5, 5, 3, 3, { keep: (x, y) => Math.hypot(x, y) < 7 }), facing.back(0, 0, 0).premultiply(on(face, 0, -22, -8)), { seg: 6 }),
    ],
  };
};

export const travelClock: Making = (_lay, state) => {
  const time = timeOf(state);
  // the case stands open like a tent: the clock leans back on its lid
  const face = place(0, 34, 14, -20, 0, 0);
  const lid = place(0, 34, -17.6, 20, 0, 0);
  const pane = on(face, 0, 5, 3);
  const stitch = (at: Frame, w: number, h: number): Piece => solid("clock-inlay", dashes(w, h), at, { only: "mesh" });
  return {
    pieces: [
      pushed("clock-leather", roundRect(96, 70, 6, 4), 9, 1.6, on(face, 0, 0, -9), { weight: 1.8 }), chip("clock-leather", roundRect(96, 70, 6, 4), 4, 1, on(lid, 0, 0, -2), { weight: 1.4 }), rod("clock-leather-edge", 3.4, 88, place(0, 67.6, -1.6, 0, 0, 90), { weight: 0.8 }, 20), ...[-34, 34].map((x) => rod("clock-brass", 3.9, 12, place(x, 67.6, -1.6, 0, 0, 90), { weight: 0.5 }, 20)),
      // the gilt frame and the crystal in it
      stitch(on(face, 0, 0, 0.1), 90, 64), cut("clock-brass", roundRect(82, 54, 4, 4), [roundRect(74, 46, 2.4, 3)], 2.4, on(face, 0, 0, -0.4), { weight: 0.9 }), sheet("plastic-gloss", roundRect(74, 46, 2.4, 3), face, { weight: 0.5, lift: 0.4 }), sheet("clock-lcd", roundRect(66, 27, 1.6, 3), pane, { weight: 0.4, lift: -2.4 }),
      ...((lcd) => [...[-14.4, 0.8, 13.6].map((x) => sevenBar("clock-lcd-ghost", "all", 9.6, 18, 1.9, on(lcd, x, 1), { only: "mesh", lift: 0.12 })), ...barClock(time, on(lcd, 0, 1), { ink: "clock-lcd-ink", xs: [-26, -14.4, 1.2, 13], w: 9.6, h: 18, t: 1.9, depth: 5 }), ...colon("clock-lcd-ink", -6.6, 3.8, 2, on(lcd, 0, 1)), ...half(time, lcd, "clock-lcd-ink", 26, 7.6, 3.6, 5), ...seconds(time, lcd, "clock-lcd-ink", [23.4, 28.8], -3.6, [3.8, 7.4, 0.8], 5)])(on(face, 0, 5, 0.6)),
      ...["ALARM", "SET", "LIGHT"].flatMap((name, k) => [chip("clock-brass", roundRect(15, 4.4, 2, 3), 1.4, 0.5, on(face, -22 + 22 * k, -14.6, 0.4), { weight: 0.5, ...press(name.toLowerCase(), 0.7) }), ...printed("dial-grey", name, 1.8, on(face, -22 + 22 * k, -19.6, 0.5))]),
      // the inside and the clasp of the lid
      chip("clock-leather-edge", roundRect(88, 62, 4, 3), 0.6, 0.2, on(lid, 0, 0, 2), { weight: 0.5 }), stud("clock-brass", 4, 2, 0.8, facing.back(0, 0, 0).premultiply(on(lid, 0, -28, -2)), { weight: 0.5 }, 20),
    ],
  };
};

/** Small flat oblongs, each [x, y, wide, tall], as one shape. */
const flatBoxes = (list: readonly (readonly [number, number, number, number])[]) => mergeGeometries(list.map(([x, y, w, h]) => { const g = new THREE.PlaneGeometry(w, h).translate(x, y, 0).toNonIndexed(); g.deleteAttribute("uv"); return g; }));
/** Stitches along the edge of a round-cornered card. */
function dashes(w: number, h: number) {
  const across = upTo(Math.round(w / 4)).flatMap((k) => [-1, 1].map((i) => [-w / 2 + 2 + 4 * k, (i * h) / 2, 2.4, 0.5] as const));
  const along = upTo(Math.round(h / 4)).flatMap((k) => [-1, 1].map((i) => [(i * w) / 2, -h / 2 + 2 + 4 * k, 0.5, 2.4] as const));
  return flatBoxes([...across, ...along]);
}

export const fluorescentClock: Making = (_lay, state) => {
  const time = timeOf(state);
  const y = 66;
  const face = place(0, y, 34, -8, 0, 0);
  const [w, h] = [196, 96];
  return {
    pieces: [
      // a rounded pod on a trumpet foot; its mouth is a deep smoked pane
      turned("clock-chrome", [[0.1, 0], [58, 0], [62, 2], [61, 5], [40, 9], [22, 14], [16, 22], [16, 30]], place(0, 0, 0), { weight: 1.2 }, 56, 28), turned("rubber", [[50, -0.2], [57, 0.4]], place(), { only: "mesh" }, 40),
      pushed("clock-pod", roundRect(w, h, h / 2 - 1, 12), 84, 22, on(face, 0, 0, -84), { weight: 2 }, 5), cut("clock-pod", roundRect(w - 40, h - 40, 27, 10), [roundRect(w - 52, h - 52, 21, 10)], 5, on(face, 0, 0, -1), { weight: 1 }), cut("clock-chrome", roundRect(w - 52, h - 52, 21, 10), [roundRect(w - 56, h - 56, 19, 10)], 3, on(face, 0, 0, 0.4), { weight: 0.6 }),
      sheet("clock-pod-pane", roundRect(w - 52, h - 52, 21, 10), face, { weight: 0.5, lift: 0.2 }),
      ...((lit) => [...barClock(time, lit, { ink: "clock-tube-teal", xs: [-50, -32, -8, 10], w: 11.4, h: 23, t: 2, depth: 10 }), ...colon("clock-tube-teal", -20, 5, 2.4, lit), ...colon("clock-tube-teal", 22, 5, 2.4, lit), ...seconds(time, lit, "clock-tube-teal", [34, 52], 0, [11.4, 23, 2], 10), ...upTo(6).map((k) => sheet("nixie-wire", roundRect(122, 0.14, 0), on(lit, 0, -12.5 + 5 * k), { only: "mesh", lift: 0.24 }))])(on(face, 0, 0, 0.1)),
      // three keys on top, the vents and the cord behind
      ...[-26, 0, 26].map((x, k) => stud("clock-chrome", 6, 6, 1.6, facing.top(x, y + h / 2 - 7.4, -8), { weight: 0.6, ...press(["fast", "slow", "alarm"][k]!, 2) }, 24)), ...louvres("clock-pod", 70, 26, 5, facing.back(0, y, -52).multiply(place(0, 0, 0, 8, 0, 0)), { out: 2 }), sleeve(-30, y - 20, -48),
    ],
  };
};

// ten rows of twelve letters; the ones between the words spell a few things from the sea
const LETTERS = ["ITKISHALFTEN", "QUARTERSTIDE", "TWENTYKFIVEM", "WAVEPASTOTOB", "ONETWOTHREEK", "FOURFIVESIXA", "SEVENEIGHTUP", "NINETENSHELL", "ELEVENTWELVE", "CORALOCLOCKS"];
type Word = readonly [row: number, from: number, long: number];
const FIVES: readonly (readonly [readonly number[], Word])[] = [[[6], [0, 5, 4]], [[2, 10], [0, 9, 3]], [[3, 9], [1, 0, 7]], [[4, 5, 7, 8], [2, 0, 6]], [[1, 5, 7, 11], [2, 7, 4]], [[5, 1, 2, 3, 4, 6], [3, 4, 4]], [[7, 8, 9, 10, 11], [3, 9, 2]], [[0], [9, 5, 6]]];
const NEAR: readonly Word[] = [[4, 0, 3], [4, 3, 3], [4, 6, 5], [5, 0, 4], [5, 4, 4], [5, 8, 3], [6, 0, 5], [6, 5, 5], [7, 0, 4], [7, 4, 3], [8, 0, 6], [8, 6, 6]];

export const wordClock: Making = (_lay, state) => {
  const time = timeOf(state);
  const size = 230;
  const [dx, dy] = [16.4, 18.6];
  // it leans back a little on a foot of steel
  const face = place(0, size / 2 + 4, 12, -8, 0, 0);
  const letter = (mat: Material, row: number, col: number, more: { only?: "mesh"; lift: number }): Piece[] => printed(mat, LETTERS[row]![col]!, 9.4, on(face, (col - 5.5) * dx, (4.5 - row) * dy, more.lift), { weight: 0.15, only: more.only });
  const word = ([row, from, long]: Word) => upTo(long).flatMap((k) => letter("clock-digit-white", row, from + k, { lift: 0.5 })) as ReturnType<typeof printed>;
  const away = into(face, 7);
  return {
    pieces: [
      pushed("clock-word-face", roundRect(size, size, 3, 3), 14, 1, on(face, 0, 0, -14), { weight: 2 }), cut("clock-steel", roundRect(size + 3, size + 3, 4, 3), [roundRect(size - 1, size - 1, 3, 3)], 15, on(face, 0, 0, -14.4), { weight: 1 }),
      ...LETTERS.flatMap((line, row) => upTo(line.length).flatMap((col) => letter("clock-word-out", row, col, { only: "mesh", lift: 0.1 }))),
      ...word([0, 0, 2]), ...word([0, 3, 2]), ...FIVES.flatMap(([is, place]) => digits("fives", [is], time, away, () => word(place))), ...NEAR.flatMap((where, k) => digits("near-hour", [k + 1], time, away, () => word(where))),
      // four lamps in the corners, the foot and the lead
      ...[-1, 1].flatMap((i) => [-1, 1].map((k) => sheet("clock-digit-white", circle(1.3, 12), on(face, i * 105, k * 105), { weight: 0, tint: true, lift: 0.2 }))), chip("clock-steel", roundRect(130, 90, 4, 3), 3, 0.8, place(0, 44, -28, 180 - 24, 0, 0), { weight: 1 }), chip("plastic-char", roundRect(30, 9, 3, 3), 3, 0.8, facing.back(0, 0, 0).premultiply(on(face, 70, 60, -14.4)), { weight: 0.5, ...press("set", 1) }), sleeve(-60, 40, -8),
    ],
  };
};
