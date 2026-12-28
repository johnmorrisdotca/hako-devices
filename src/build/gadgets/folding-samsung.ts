// Samsung's folding and sliding phones, one row each (folding.ts says how a row is read). Each face is measured in the pixels of a straight photograph of the open and
// the shut phone (data/drawn-from.json), turned upright where it leans; how a phone shares its depth between the halves and the travel of the keys are estimates.
import type { Folding } from "./folding.ts";

export const SAMSUNG_FOLDS: Readonly<Record<string, Folding>> = {
  // 2006. 99.5 x 49.5 x 14.1 mm. A grey slider: the screen and the call keys on the front half, number keys with blue signs under it.
  "samsung-e250": {
    wide: 49.5,
    base: {
      from: [322, 387, 1064, 338],
      half: [[322, 387], [450, 390], [480, 405], [490, 460], [489, 700], [482, 950], [470, 1025], [430, 1058], [322, 1064]],
      shell: "case-silver",
      plates: [["shell-titanium", [[322, 760], [458, 764], [466, 780], [458, 990], [440, 1000], [322, 1004]], 0.2]],
      holes: [[380, 1004, 390, 1014, 5]],
      keys: {},
      numbers: { x: [218, 312, 404], y: [813, 862, 911, 960], w: 80, h: 41, r: 0.2, mat: "case-silver", ink: "calc-print-white", print: 2.1, high: 0.6 },
      back: { seam: 0.6, plates: [["shell-titanium", 0.33, 0.53, 0.67, 0.545, 0.6], ["shell-titanium", 0.23, 0.83, 0.73, 0.895, 2.5], ["matte-black", 0.11, 0.915, 0.19, 0.95, 2], ["matte-black", 0.77, 0.925, 0.85, 0.96, 2]] },
    },
    part: {
      from: [314, 90, 772, 336],
      half: [[314, 90], [440, 92], [472, 104], [481, 150], [478, 400], [472, 700], [460, 748], [420, 768], [314, 772]],
      shell: "case-silver",
      plates: [["shell-titanium", [[314, 190], [446, 192], [452, 210], [448, 548], [314, 550]], 0.2], ["black-glass", [[314, 196], [438, 197], [445, 205], [444, 360], [440, 516], [432, 524], [314, 526]], 0.35]],
      marks: [["matte-black", [262, 116, 374, 142, 9]], ["shell-titanium", [232, 560, 398, 578, 9]]],
      lcd: [188, 208, 438, 516, 4],
      screen: "lit",
      keys: {
        "soft-left": { at: [200, 612, 72, 60], r: 0.15, sign: "dot", mat: "shell-titanium", ink: "button-blue", high: 0.5 },
        "soft-right": { at: [417, 621, 72, 60], r: 0.15, sign: "dot", mat: "shell-titanium", ink: "button-blue", high: 0.5 },
        send: { at: [205, 692, 74, 62], r: 0.25, sign: "send", ink: "console-green", mat: "shell-titanium", high: 0.5 },
        end: { at: [409, 708, 74, 62], r: 0.25, sign: "end", ink: "button-red", mat: "shell-titanium", high: 0.5 },
        c: { at: [309, 724, 114, 36], r: 0.25, sign: "c", mat: "shell-titanium", ink: "button-blue", high: 0.5 },
      },
      nav: { kind: "pad", at: [309, 646, 124, 108], r: 0.15, mat: "shell-titanium", mid: "console-night", ink: "case-ink" },
      sides: [["left", "volume-up", 260, 55], ["left", "volume-down", 320, 55]],
    },
  },
};
