// Clocks with digits: a bedside clock radio with red figures, a radio of the 1970s with turning cards, a clock of glow tubes and a small quartz one for the desk. Our own designs of ordinary kinds, for no
// maker in particular; data/drawn-from.json says which of them followed a photograph. Sizes are in millimetres: x across from the middle, y up from the table, z towards the reader.
import * as THREE from "three";
import type { ClockTime } from "../../clock.ts";
import { digits, type Frame, grain, on, sevenBar, timeOf, upTo } from "../clock/parts.ts";
import { type Hand, inked, write } from "../clock/figures.ts";
import type { Making } from "../doors.ts";
import type { Material, Vec3 } from "../kit.ts";
import { atHeight, bar, circle, dots, facing, grid, type Piece, place, type Point, pushed, rod, roundRect, sheet, skin, solid, stood, stud, turned } from "../solid.ts";
import { printed } from "./printed.ts";

/** The way out of sight for a digit on `face`: straight back into the case. */
export const into = (face: Frame, depth: number): Vec3 => new THREE.Vector3(0, 0, -depth).transformDirection(face).multiplyScalar(depth).toArray() as Vec3;
/** Four figures of seven bars, hours and minutes, each at its x on the face. */
const HOURS_MINUTES = [["hour-tens", [1]], ["hour-ones", upTo(10)], ["minute-tens", upTo(6)], ["minute-ones", upTo(10)]] as const;
interface Bars {
  ink: Material;
  xs: readonly number[];
  w: number;
  h: number;
  t: number;
  depth: number;
}
export const barClock = (time: ClockTime, face: Frame, { ink, xs, w, h, t, depth }: Bars): Piece[] =>
  HOURS_MINUTES.flatMap(([unit, values], i) => digits(unit, values, time, into(face, depth), (value) => [sevenBar(ink, value, w, h, t, on(face, xs[i]), { lift: 0.3 })]));
/** A plan standing at a height: w across, from z `back` to `front`. */
const plan = (w: number, back: number, front: number, r: number, y: number): Vec3[] => atHeight(roundRect(w, front - back, r, 8).map(([x, z]): Point => [x, z - (front + back) / 2]), y);
export const press = (name: string, travel = 1.2) => ({ press: { names: [name], travel } });
/** Where a mains cord leaves the back of a case. */
export const sleeve = (x: number, y: number, z: number): Piece => turned("rubber", [[0.1, 0], [4, 0], [4, 5], [2.6, 14], [0.1, 14]], place(x, y, z, -90, 0, 0), { weight: 0.6 }, 16, 12);

export const ledRadio: Making = (_lay, state) => {
  const time = timeOf(state);
  const shell = skin([plan(170, -66, 66, 26, 4), plan(178, -70, 70, 28, 7), plan(180, -71, 71, 28, 13), plan(178, -70, 57.5, 28, 45), plan(172, -67, 53, 27, 51), plan(160, -61, 46, 24, 55.5), plan(146, -54, 39, 20, 57)], 50);
  // the front leans back by the slope of the shell between its fourth and third outlines
  const lean = -(Math.atan2(13.5, 32) * 180) / Math.PI;
  const front = place(0, 29, 64.6, lean, 0, 0);
  const pane = on(front, -4, 4.6, 0.9);
  const top = facing.top(0, 57, 0);
  const caps = [[-62, "ALARM 1"], [-40, "ALARM 2"], [-18, "TIME"], [4, "HOUR"], [26, "MIN"]] as const;
  return {
    pieces: [
      solid("plastic-black", shell, place(), { weight: 2 }),
      solid("rubber", skin([plan(166, -64, 63, 25, 0), plan(170, -66, 66, 26, 4.2)]), place(), { weight: 0.8 }),
      // the seam of the two halves
      solid("hole", skin([plan(180.4, -71.2, 71.2, 28, 12.4), plan(180.4, -71.2, 71.2, 28, 13)]), place(), { weight: 0, only: "mesh" }),
      pushed("plastic-gloss", roundRect(146, 31.5, 7), 0.9, 0.4, on(front, 0, 0), { weight: 0.8 }),
      sheet("clock-red-pane", roundRect(92, 19, 2), pane, { weight: 0.5 }),
      ...barClock(time, pane, { ink: "clock-digit-red", xs: [-24, -9, 12, 27], w: 9.6, h: 15, t: 2.1, depth: 5 }),
      sheet("clock-digit-red", circle(1.1, 12, 1.8, 3), pane, { lift: 0.3, weight: 0, tint: true }), sheet("clock-digit-red", circle(1.1, 12, 1.2, -3), pane, { lift: 0.3, weight: 0, tint: true }),
      ...digits("half", [1], time, into(pane, 5), () => [sheet("clock-digit-red", circle(1.1, 12, -38, 4.6), pane, { lift: 0.3, weight: 0, tint: true })]),
      ...printed("dial-grey", "PM", 2.4, on(front, -59, 9, 0.9)), ...printed("dial-grey", "ALARM", 2.4, on(front, -61, 0.6, 0.9)),
      ...printed("dial-grey", "AM 53   60  70   90 110  140 170", 2.1, on(front, -8, -8, 0.9)), ...printed("dial-grey", "FM 88   92  96   102 104  106 108", 2.1, on(front, -8, -12, 0.9)), ...printed("dial-grey", "MHz", 2.1, on(front, 58, -12, 0.9)), ...printed("dial-grey", "x10 kHz", 2.1, on(front, 58, -8, 0.9)),
      sheet("dial-red", roundRect(0.7, 9, 0.2), on(front, -17, -10, 0.9), { weight: 0, tint: true, lift: 0.1 }),
      dots("hole", 1, grid(29, 13, 4.2, 4.2, { stagger: true, keep: (x, y) => Math.abs(x) < 60 && Math.abs(y) < 25 }), on(top, 0, 22), { seg: 6 }),
      sheet("hole", roundRect(124, 13, 3), on(top, -10, -24), { lift: 0.05, weight: 0.5 }),
      ...caps.map(([x, name]) => pushed("plastic-gloss", roundRect(18, 6, 3), 3, 1, on(top, x, -24), { weight: 0.6, ...press(name.toLowerCase().replace(" ", "-")) })),
      pushed("plastic-gloss", roundRect(48, 9, 4), 4, 1.4, on(top, 0, -11.5), { weight: 0.7, ...press("snooze", 2) }),
      ...caps.map(([x, name]) => printed("dial-grey", name, 1.7, on(top, x, -32))).flat(), ...printed("dial-grey", "SNOOZE", 1.9, on(top, 38, -11.5)),
      // the wheels for the volume and the station, let into the right side
      ...[-22, 14].map((z) => solid("plastic-gloss", new THREE.CylinderGeometry(13, 13, 5, 40).toNonIndexed(), place(77.6, 26, z), { weight: 0.6 })),
      ...[-22, 14].map((z) => sheet("hole", roundRect(30, 7, 2), on(facing.right(88.8, 26, z)), { weight: 0.4, only: "mesh", lift: 0.05 })),
      sleeve(-60, 16, -70),
    ],
  };
};

const CARD: Hand = { thick: 0.17, thin: 0.145, wide: 0.92, gap: 0.05 };
/** A card in its window: the leaf, the figures on it, the fold across its middle and its pins. */
function cards(unit: "hour" | "minute-tens" | "minute-ones", values: readonly number[], w: number, h: number, high: number, time: ClockTime, face: Frame): Piece[] {
  return [
    sheet("flip-gap", roundRect(w + 2, h + 2, 1), face, { lift: 0.02, weight: 0.4 }),
    ...upTo(3).map((k) => bar("flip-card", w, 0.7, 0.5, 0, on(face, 0, -h / 2 - 0.3 + 0.1 * k, 1.6 - 0.5 * k), { only: "mesh" })),
    pushed("flip-card", roundRect(w, h / 2 - 0.25, 0.8), 1.2, 0.2, on(face, 0, h / 4 + 0.12, 0.6), { weight: 0.5 }, 1), pushed("flip-card", roundRect(w, h / 2 - 0.25, 0.8), 1.2, 0.2, on(face, 0, -h / 4 - 0.12, 0.6), { weight: 0.5 }, 1),
    ...digits(unit, values, time, into(face, 5), (value) => [inked("flip-ink", [[write(`${value}`, high, CARD), place()]], on(face, 0, 0, 1.8))]),
    sheet("flip-gap", roundRect(w, 0.45, 0), on(face, 0, 0, 2), { weight: 0, tint: true }),
    ...[-1, 1].map((side) => bar("dial-grey", 0.7, 2.6, 0.6, 0, on(face, (side * (w - 0.7)) / 2, 0, 2.1), { only: "mesh" })),
  ];
}

export const flipRadio: Making = (_lay, state) => {
  const time = timeOf(state);
  const [w, h, z] = [268, 84, 76];
  const front = place(0, h / 2 + 5, z);
  const top = facing.top(0, h + 5, 0);
  const window = on(front, -66, -4, 0.4);
  const dial = on(front, 92, -2, 0.4);
  const at = (k: number, r: number): Frame => on(dial, r * Math.sin((k * Math.PI) / 180), r * Math.cos((k * Math.PI) / 180), 0.3);
  const spun = (word: string, k: number, r: number) => printed("flip-ink", word, 3, at(k, r).multiply(place(0, 0, 0, 0, 0, -k)));
  return {
    pieces: [
      // the walnut case on its dark plinth, with a slatted grille and the grain running across
      bar("plastic-black", w - 40, 6, 130, 1.5, place(0, 3, -6), { weight: 0.8 }),
      bar("clock-walnut", w, h, 2 * z - 6, 5, place(0, h / 2 + 5, -3), { weight: 2 }, 3),
      grain("clock-walnut-grain", w - 14, 2 * z - 20, 44, on(top, 0, 2), { seed: 4, thick: 0.7, keep: (x, y) => x > 46 || Math.abs(y) > 58 }),
      ...[-1, 1].map((side) => grain("clock-walnut-grain", 2 * z - 22, h - 14, 20, side < 0 ? facing.left(-w / 2, h / 2 + 5, -3) : facing.right(w / 2, h / 2 + 5, -3), { seed: 9 + side, thick: 0.7 })),
      sheet("hole", roundRect(172, 112, 2), on(top, -40, 4), { weight: 0.8 }),
      ...upTo(17).map((k) => bar("plastic-char", 170, 3.4, 2.4, 0.8, on(top, -40, 56 - k * 6.5, 0.6), { group: "slats", weight: 0.5 }, 1)),
      // the front: a brushed frame about a black glossy panel
      pushed("clock-steel", roundRect(w - 2, h - 1, 5), 4, 1.2, on(front, 0, 0, -3.6), { weight: 1.4 }),
      pushed("black-glass", roundRect(w - 10, h - 9, 3), 0.8, 0.3, on(front, 0, 0, 0), { weight: 0.8 }),
      ...printed("flip-ink", "FM-AM DIGITAL CLOCK RADIO", 3.2, on(front, -72, 28, 0.8)),
      sheet("flip-card", roundRect(112, 44, 2), on(window, 0, 0, 0.45), { weight: 0.6 }), sheet("dial-grey", roundRect(113, 45, 2), on(window, 0, 0, 0.42), { weight: 0, tint: true, holes: [roundRect(112, 44, 2)] }),
      ...cards("hour", upTo(12).map((k) => k + 1), 27, 27, 18, time, on(window, -27, 2, 0.5)),
      ...[4, -4].map((y) => sheet("flip-ink", circle(1.3, 14, -10, y + 2), on(window, 0, 0, 0.5), { weight: 0, tint: true })),
      ...cards("minute-tens", upTo(6), 16, 27, 18, time, on(window, 1.5, 2, 0.5)), ...cards("minute-ones", upTo(10), 16, 27, 18, time, on(window, 19.5, 2, 0.5)),
      ...upTo(9).map((k) => bar("plastic-black", 1.4, 28, 1.4, 0.4, on(window, 35 + 2.4 * k, 2, 0.9), { group: "ribs", weight: 0.3 }, 1)),
      ...digits("half", [0], time, into(window, 5), () => printed("flip-ink", "AM", 3, on(window, 33.5, -16, 0.5), { only: undefined })), ...digits("half", [1], time, into(window, 5), () => printed("flip-ink", "PM", 3, on(window, 33.5, -16, 0.5), { only: undefined })),
      sheet("clock-glass", roundRect(112, 44, 2), on(window, 0, 0, 3.6), { only: "mesh" }),
      // the volume
      ...printed("flip-ink", "VOLUME", 3.2, on(front, 23, 26, 0.8)), ...printed("flip-ink", "min", 2.6, on(front, 10, -19, 0.8)), ...printed("flip-ink", "max", 2.6, on(front, 37, -19, 0.8)),
      ...upTo(11).map((k) => sheet("flip-ink", roundRect(0.6, 3, 0), on(front, 23, 2, 0.8).multiply(place(0, 0, 0, 0, 0, 135 - 27 * k)).multiply(place(0, 17.5)), { weight: 0, tint: true, group: "ticks" })),
      stud("plastic-char", 12, 13, 1.2, on(front, 23, 2, 0.8), { weight: 0.9 }), stud("matte-black", 9.6, 0.5, 0.2, on(front, 23, 2, 13.7), { weight: 0.5 }), sheet("flip-ink", roundRect(0.9, 7, 0.2), on(front, 23, 8, 14.2), { weight: 0, tint: true }),
      // the round dial of the stations, lit from behind
      sheet("flip-ink", roundRect(62.8, 62.8, 3), on(dial, 0, 0, 0.42), { holes: [roundRect(62, 62, 3)], weight: 0, tint: true }),
      sheet("dial-lamp", circle(17, 48), on(dial, 0, 0, 0.45), { weight: 0.5 }),
      ...["88", "92", "96", "100", "104", "108"].flatMap((word, k) => spun(word, -100 + 40 * k, 25)), ...["160", "120", "80", "60", "54"].flatMap((word, k) => spun(word, 125 + 27.5 * k, 25)),
      ...printed("flip-card", "FM", 5, on(dial, 0, 5.5, 0.55)), ...printed("flip-card", "AM", 5, on(dial, 0, -5.5, 0.55)),
      stud("clear", 15, 1, 0.4, on(dial, 0, 0, 0.6), { only: "mesh" }), sheet("dial-red", roundRect(0.8, 26, 0), on(dial, 0, 0, 1.9).multiply(place(0, 0, 0, 0, 0, -38)).multiply(place(0, 15)), { weight: 0, tint: true }),
      // the two switches on the metal plate behind the panel
      sheet("clock-steel", roundRect(62, 32, 2), on(top, 88, -46), { weight: 0.7 }), ...[74, 102].flatMap((x) => [sheet("flip-gap", roundRect(5, 13, 2), on(top, x, -46, 0.05), { weight: 0.4 }), rod("clock-chrome", 2.6, 11, place(x, h + 10, 43), { ...press(x === 74 ? "power" : "band") })]),
      ...printed("dial-ink", "POWER", 2.6, on(top, 74, -58, 0.05)), ...printed("dial-ink", "BAND", 2.6, on(top, 102, -58, 0.05)),
      sleeve(-90, 22, -z),
    ],
  };
};

/** A glow tube on its socket: the glass, the fine mesh at the back of it and the figure that is lit. */
function tube(unit: "hour-tens" | "hour-ones" | "minute-tens" | "minute-ones" | "second-tens" | "second-ones", count: number, x: number, y: number, time: ClockTime): Piece[] {
  const middle = place(x, y + 25, 0);
  const lit: Hand = { thick: 0.085, thin: 0.085, wide: 0.86 };
  return [
    turned("clock-brass", [[13.6, 0], [13.6, 2.4], [12.6, 3.4], [11.4, 3.4]], place(x, y, 0), { weight: 0.6, plain: true }, 20, 14),
    turned("plastic-black", [[10.6, 2], [10.6, 8], [9.8, 9]], place(x, y, 0), { weight: 0.5, plain: true }, 20, 12),
    ...digits(unit, upTo(count), time, [0, -44, 0], (value) => [inked("nixie-glow", [[write(`${value}`, 21, lit), place()]], middle)]),
    ...upTo(6).map((k) => sheet("nixie-wire", roundRect(0.14, 29, 0), on(middle, -7.5 + 3 * k, 0, -3.4), { only: "mesh" })), ...upTo(8).map((k) => sheet("nixie-wire", roundRect(15.2, 0.14, 0), on(middle, 0, -14 + 4 * k, -3.4), { only: "mesh" })),
    ...[14.6, -14.6].map((up) => stud("nixie-wire", 8.4, 0.5, 0, place(x, y + 25 + up, 0, -90, 0, 0), { only: "mesh" }, 14)),
    turned("nixie-glass", [[11, 3], [11, 40], [10.4, 44], [8.2, 47.4], [4.6, 49.6], [1.6, 50.6], [1, 53], [0.1, 53.8]], place(x, y, 0), { weight: 0.9, plain: true }, 22, 14),
  ];
}

export const nixieClock: Making = (_lay, state) => {
  const time = timeOf(state);
  const [w, h, d] = [236, 30, 78];
  const xs = [-92, -63, -22, 7, 48, 77].map((x) => x + 7.5);
  const units = [["hour-tens", 2], ["hour-ones", 10], ["minute-tens", 6], ["minute-ones", 10], ["second-tens", 6], ["second-ones", 10]] as const;
  return {
    pieces: [
      ...[-1, 1].flatMap((i) => [-1, 1].map((k) => stud("rubber", 6, 3, 0.4, place(i * 98, 0, k * 26, -90, 0, 0), { only: "mesh" }, 12))),
      bar("clock-walnut", w, h, d, 3, place(0, h / 2 + 2.6, 0), { weight: 1.9 }, 4),
      grain("clock-walnut-grain", w - 8, h - 6, 28, facing.front(0, h / 2 + 2.6, d / 2), { seed: 21, thick: 0.7 }), grain("clock-walnut-grain", w - 8, d - 8, 36, facing.top(0, h + 2.6, 0), { seed: 22, thick: 0.7 }), ...[-1, 1].map((i) => grain("clock-walnut-grain", d - 8, h - 6, 12, i < 0 ? facing.left(-w / 2, h / 2 + 2.6, 0) : facing.right(w / 2, h / 2 + 2.6, 0), { seed: 25 + i, thick: 0.8 })),
      // a brass plate let into the wood, with a tube standing in each of its six holes
      pushed("clock-brass-old", roundRect(214, 40, 5), 1.2, 0.4, facing.top(0, h + 2.4, 0), { weight: 0.8 }),
      ...[-1, 1].flatMap((i) => [-1, 1].map((k) => stud("clock-brass", 1.8, 0.9, 0.3, facing.top(i * 102, h + 3.6, k * 15), { weight: 0.4 }, 14))),
      ...units.flatMap(([unit, count], i) => tube(unit, count, xs[i], h + 3.6, time)),
      // two small neon lamps between the pairs
      ...[xs[1] + 20.5, xs[3] + 20.5].flatMap((x) => [19, 32].map((y) => turned("nixie-glow", [[0.1, -2], [1.7, -1.2], [1.7, 1.2], [0.1, 2]], place(x, h + 3.6 + y, 0), { weight: 0.3 }, 12, 10))),
      ...[xs[1] + 20.5, xs[3] + 20.5].map((x) => turned("nixie-glass", [[3, 0], [3, 36], [2, 39], [0.1, 40]], place(x, h + 3.6, 0), { weight: 0.5 }, 16, 12)),
      stud("clock-brass", 6, 6, 1, facing.back(70, h / 2 + 2.6, -d / 2), { weight: 0.6, ...press("set", 2) }), sleeve(-60, 12, -d / 2),
    ],
  };
};

export const lcdClock: Making = (_lay, state) => {
  const time = timeOf(state);
  const lean = -14;
  // the face leans back on a foot folded out behind it
  const face = place(0, 36.6, 9, lean, 0, 0);
  const glass = on(face, 0, 1.6, 8.3);
  const small = { ink: "clock-lcd-ink" as const, w: 4.6, h: 8, t: 0.95 };
  const seconds = [["second-tens", upTo(6), 28.4], ["second-ones", upTo(10), 34.8]] as const;
  return {
    pieces: [
      pushed("plastic-white", roundRect(104, 72, 9, 8), 14, 3, on(face, 0, 0, -7), { weight: 1.9 }, 4),
      pushed("clock-steel", roundRect(94, 50, 4), 0.9, 0.3, on(face, 0, 1.6, 6.9), { weight: 0.7 }),
      sheet("plastic-char", roundRect(88, 44, 2.5), on(face, 0, 1.6, 7.9), { weight: 0.5 }), sheet("clock-lcd", roundRect(82, 34, 1), on(glass, 0, 3), { weight: 0.5 }),
      ...[-19, 0, 18].map((x) => sevenBar("clock-lcd-ghost", "all", 11.5, 21, 2.3, on(glass, x - 1.5, 4), { only: "mesh", lift: 0.12 })),
      ...barClock(time, on(glass, 0, 4), { ink: "clock-lcd-ink", xs: [-33.5, -20.5, -1.5, 13.5], w: 11.5, h: 21, t: 2.3, depth: 6 }),
      ...[4, -4].map((y) => sheet("clock-lcd-ink", roundRect(2.2, 2.2, 0.2).map(([a, b]): Point => [a - 11.2 + y * 0.1, b + y + 4]), glass, { lift: 0.3, weight: 0, tint: true })),
      ...seconds.flatMap(([unit, values, x]) => digits(unit, values, time, into(glass, 6), (value) => [sevenBar(small.ink, value, small.w, small.h, small.t, on(glass, x, -2.5), { lift: 0.3 })])),
      ...(["AM", "PM"] as const).flatMap((word, k) => digits("half", [k], time, into(glass, 6), () => printed("clock-lcd-ink", word, 3.6, on(glass, 31.5, 10.5, 0.25), { weight: 0.18, only: undefined }))),
      ...printed("dial-grey", "QUARTZ", 2.4, on(face, 0, -17, 8)), ...printed("dial-grey", "SNOOZE", 2.2, on(face, 0, 29.8, 7)),
      sheet("clock-glass", roundRect(88, 44, 2.5), on(face, 0, 1.6, 9), { only: "mesh" }),
      bar("plastic-grey", 58, 4, 8, 1.4, on(face, 0, 37, 0), { weight: 0.8, press: { names: ["snooze"], travel: 1 } }),
      ...["MODE", "SET", "LIGHT"].flatMap((name, k) => [pushed("plastic-grey", roundRect(16, 4.4, 2), 1.6, 0.6, on(face, -26 + 26 * k, -28.2, 7), { weight: 0.5, ...press(name.toLowerCase(), 0.8) }), ...printed("dial-grey", name, 1.7, on(face, -26 + 26 * k, -32.8, 7))]),
      // the foot, and the door of the battery
      pushed("plastic-white", roundRect(60, 54, 5), 3, 0.8, place(0, 27.6, -13, -152, 0, 0), { weight: 1.2 }),
      sheet("dial-grey", roundRect(40, 22, 2), on(face, 0, 14, -7).multiply(place(0, 0, 0, 0, 180, 0)), { holes: [roundRect(39.2, 21.2, 1.8)], weight: 0, only: "mesh" }),
    ],
  };
};
