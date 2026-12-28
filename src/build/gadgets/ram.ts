// The memory modules of the PC, each one row of data for the stick of boards.ts: where its keys are, how many contacts it has, its chips and its label. All are traced from straight photographs; every label is our own.
import type { Lay } from "../placing.ts";
import { circle, type Gadget, type Piece, type Point, place, sheet, solid } from "../solid.ts";
import { type Area, BOARD, type Stick, stick } from "./boards.ts";
import { layer, plate } from "./flat-shell.ts";
import { seam } from "./parts.ts";

const H = BOARD / 2;
const row = <T>(count: number, make: (k: number) => T): T[] => Array.from({ length: count }, (_, k) => make(k));
/** Chips of one size standing in a row, by their left edges. */
const chipRow = (lefts: readonly number[], wide: number, y0: number, y1: number): Area[] => lefts.map((x): Area => [x, y0, x + wide, y1]);
/** The small parts in a row between the chips and the contacts. */
const small = (long: number, y: number, count: number): Area[] => row(count, (k): Area => [6 + (k * (long - 13)) / (count - 1), y, 7.4 + (k * (long - 13)) / (count - 1), y + 1.2]);

/** A metal cover over the chips of one face and the same behind: its outline, and how thick each side is. */
const cover = (long: number, outline: readonly Point[], thick: number, mat: "shell-graphite" | "alu"): Piece[] =>
  ([1, -1] as const).map((side) => solid(mat, layer(outline, side > 0 ? H + 1.1 : -H - 1.1 - thick, side > 0 ? H + 1.1 + thick : -H - 1.1, [], side > 0 ? [0, 0.4] : [0.4, 0]), place(-long / 2, 0, 0), { weight: side > 0 ? 1.2 : 0.6 }));
const rule = (long: number, points: readonly Point[], z: number, width = 0.6): Piece => seam(points, width, place(-long / 2, 0, z), { mat: "hole", weight: 0.4 });

/** A round half notch or screw hole ringed with metal. */
const rivet = (long: number, x: number, y: number, z: number): Piece => sheet("contact-gold", circle(2.1, 14, x, y), place(-long / 2, 0, z), { holes: [circle(1.1, 14, x, y)], lift: 0.02, weight: 0.4 });

/** The heat spreader of our own: notched along its top, with slits and a light bar. */
const SPREADER: Point[] = [[1, 4.5], [132.35, 4.5], [132.35, 34], [125, 42], [97, 42], [91, 37], [42, 37], [36, 42], [8, 42], [1, 34]];

const dimm = (data: Partial<Stick> & Pick<Stick, "notch" | "contacts" | "chips" | "label" | "colours">): Stick => ({
  long: 133.35, high: 30, rise: 0, latches: [[15.4, 18.8]], latchDeep: 2, holes: [[2.3, 2.5, 1.3], [131.05, 2.5, 1.3]], pitch: 1, finger: [0.65, 2.6], parts: small(133.35, 4.4, 30), traces: [], ...data,
});

export const STICKS: Readonly<Record<string, Stick>> = {
  // 30 contacts, nine chips, a half notch in the left edge alone
  "simm-30-pin": { long: 88.9, high: 21.3, rise: 0, notch: [-1, 0, 0], latches: [], left: [[3.3, 6.6]], latchDeep: 1.8, holes: [[3.3, 10.5, 1.6], [85.6, 10.5, 1.6]], contacts: [[7.6, 30], [7.6, 0]], pitch: 2.54, finger: [1.8, 2.5], chips: chipRow(row(9, (k) => 6.6 + k * 8.9), 7.3, 3.4, 19.6), chip: 2.4, parts: [], traces: [], mat: "rainbow-green", label: [16, 8.5, 62, 15], colours: ["#3d5a80", "#ee9b4a"] },
  // 72 contacts in two halves round a middle notch
  "simm-72-pin": { long: 107.95, high: 18.6, rise: 0, notch: [53.3, 3.1, 2.8], latches: [], latchDeep: 0, holes: [[2.8, 10.4, 1.75], [104.3, 10.2, 1.75]], contacts: [[5.4, 36], [56.2, 36]], pitch: 1.27, finger: [1, 3], chips: [[16.3, 5.8, 44, 17.4], [63.6, 5.8, 91, 17.4]], chip: 2.4, parts: [...small(107.95, 16.6, 4), [8, 8, 9.4, 9.2], [97, 7, 98.4, 8.2], [97, 10, 98.4, 11.2], [97, 13, 98.4, 14.2]], traces: [], label: [19, 8, 41, 15], colours: ["#2f6d5a", "#e8c547"] },
  // 168 contacts and two keys
  "dimm-sdram": dimm({ high: 29.4, notch: [24.4, 3.2, 3], also: [67.8, 3.2, 3], latches: [[16.4, 20]], latchDeep: 2.8, contacts: [[9.6, 10], [27, 74]], pitch: 0.5, finger: [0.32, 2.4], chips: chipRow([5.6, 21.5, 37.4, 53.2, 69, 85, 100.8, 116.4], 10.2, 6.9, 29), mat: "rainbow-green", label: [8, 14, 46, 23], colours: ["#7a3b69", "#f2a65a"] }),
  "dimm-ddr": dimm({ notch: [73.4, 2.4, 2.8], latches: [[8.8, 11.6], [16.4, 19.6]], latchDeep: 1.8, holes: [[1.6, 2.5, 1.2], [131.7, 2.5, 1.2]], contacts: [[6.2, 52], [76, 40]], pitch: 1.27, finger: [0.9, 2.4], chips: chipRow([5.6, 19.8, 34, 48.3, 73.9, 87.9, 101.4, 116.1], 10, 7.1, 29), label: [21, 13, 57, 23], colours: ["#1f4e79", "#e4572e"] }),
  "dimm-ddr2": dimm({ notch: [70.6, 2, 3.8], latches: [[8.2, 11.6], [15.4, 18.8]], contacts: [[5, 64], [72.8, 56]], chips: chipRow([5.1, 19, 33.1, 47.3, 77.5, 91.6, 105.8, 119.7], 8.5, 11.6, 23.4), mat: "card-blue", label: [9, 12.5, 51, 22.5], colours: ["#b23a48", "#f4d35e"] }),
  "dimm-ddr3": dimm({ notch: [54.6, 2, 3.9], latches: [[8.6, 11], [17.3, 19.4]], contacts: [[5.2, 48], [57, 72]], finger: [0.75, 2.4], chips: chipRow([9, 24, 39, 54, 71.5, 86.6, 101.6, 116.6], 8.1, 12.7, 23.9), mat: "pcb-black", label: [8, 11.5, 66, 23.5], colours: ["#1b6e8a", "#f0a202"] }),
  // 288 contacts, its chips low down and the power parts in the middle
  "dimm-ddr5": dimm({ high: 31.25, notch: [68.1, 1.8, 3.3], latches: [[10.6, 13.5], [21.9, 25]], latchDeep: 1.3, holes: [[1.6, 3.1, 0.9], [131.75, 3.1, 0.9]], contacts: [[3.2, 73], [69.4, 71]], pitch: 0.88, finger: [0.55, 2.2], chips: [...chipRow([3.3, 15.4, 26.9, 38.1, 85.3, 96.6, 107.9, 119.2], 10, 5.1, 16), [64.6, 20.2, 69.4, 25]], parts: [...small(133.35, 3.6, 24), ...row(4, (k): Area => [61 + k * 3, 26.4, 62.8 + k * 3, 28]), [61, 20.6, 63.4, 24.6], [70.6, 20.6, 73, 24.6], [61, 17.2, 63.4, 19.4], [70.6, 17.2, 73, 19.4]], label: [86, 7, 126, 14.5], colours: ["#4b3f72", "#f6ae2d"] }),
  // the laptop module of DDR5: 262 contacts, its chips in two rows each side of the power parts
  "so-dimm-ddr5": { long: 69.6, high: 30, rise: 0, notch: [33.6, 1.1, 3.8], latches: [[17.9, 22.1]], latchDeep: 1.7, holes: [[1.45, 6, 0.9], [68.15, 6, 0.9]], contacts: [[1.4, 63], [34.9, 67]], pitch: 0.5, finger: [0.33, 2.5], chips: [...chipRow([3.3, 14.6, 45.1, 56.3], 10.2, 17.7, 28.6), ...chipRow([3.3, 14.6, 45.1, 56.3], 10.2, 6.2, 17), [32.6, 20, 37, 24.4]], parts: [...row(6, (k): Area => [27.4, 15.4 + k * 2.2, 29.8, 16.6 + k * 2.2]), ...row(5, (k): Area => [40.2, 15.4 + k * 2.2, 42.6, 16.6 + k * 2.2]), [31, 14.6, 34.6, 18.4], [35.6, 14.6, 39.2, 18.4], [31.6, 26, 35, 28.6], [36.6, 26.6, 40.6, 28.4]], traces: [], label: [9.4, 7.2, 62.6, 16.4], colours: ["#2b6a6c", "#e76f51"] },
  // the Rambus module of 1999 wears a metal cover, with two keys near its middle
  "rimm-rdram": dimm({ high: 32.6, notch: [55.5, 2.6, 3.4], also: [78.5, 2.6, 3.4], latches: [[15.7, 20.4]], latchDeep: 3.2, holes: [[1.5, 2.6, 0.9], [131.85, 2.6, 0.9]], contacts: [[5, 46], [81.6, 47]], finger: [0.65, 3], chips: [], parts: [], label: [18, 16, 72, 24], colours: ["#355070", "#eaac8b"], chip: 2.9, over: [
    ...cover(133.35, [[3, 5.6], [50, 5.6], [51.4, 9.6], [54.4, 11.6], [57.4, 9.6], [58.8, 5.6], [75.6, 5.6], [77, 9.6], [80, 11.6], [83, 9.6], [84.4, 5.6], [127.4, 5.6], [128.6, 6.8], [128.6, 30.8], [127.4, 32], [3, 32], [2.8, 30.8], [2.8, 6.8]], 1.8, "alu"),
    rule(133.35, [[9, 26], [11, 28], [122, 28], [124, 26], [124, 15], [122, 13], [88, 13], [86, 15], [48, 15], [46, 13], [11, 13], [9, 15], [9, 26]], H + 2.9),
    ...[[6.4, 29], [126.9, 29], [54.4, 8], [80, 8]].map(([x, y]) => rivet(133.35, x, y, H + 2.9)),
  ] }),
  "dimm-heat-spreader": dimm({ high: 31.25, notch: [60.96, 1.6, 3.9], latches: [[8.1, 10.8], [14.8, 17.8]], holes: [[1.9, 2.6, 0.75], [131.45, 2.6, 0.75]], contacts: [[3.55, 66], [63.4, 78]], pitch: 0.85, finger: [0.6, 2.6], chips: [], parts: [], chip: 3.3, label: [46, 16, 88, 30], colours: ["#9d2933", "#f0b545"], over: [
    ...cover(133.35, SPREADER, 2.2, "shell-graphite"),
    ...[0, 1, 2, 3].flatMap((k) => [rule(133.35, [[10 + k * 7, 9], [20 + k * 7, 30]], H + 3.3, 1.6), rule(133.35, [[123.35 - k * 7, 9], [113.35 - k * 7, 30]], H + 3.3, 1.6)]),
    solid("pale-glass", layer(plate(43, 37, 90, 40.5, 1, 3), -2.4, 2.4), place(-133.35 / 2, 0, 0), { weight: 0.8 }),
  ] }),
};

export const RAM: Readonly<Record<string, (lay?: Lay) => Gadget>> = Object.fromEntries(Object.entries(STICKS).map(([key, data]) => [key, () => stick(data)]));
