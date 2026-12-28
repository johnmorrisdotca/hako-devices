// Sony Ericsson's folding and sliding phones, one row each (folding.ts says how a row is read). Each face is measured in the pixels of a photograph of the open and
// the shut phone (data/drawn-from.json), turned upright where it leans; how a phone shares its depth between the halves and the travel of the keys are estimates.
import type { Folding } from "./folding.ts";

export const SONY_ERICSSON_FOLDS: Readonly<Record<string, Folding>> = {
  // 2006. 90 x 47 x 24 mm. A silver shell, round keys on a white face, a small screen and a camera with a round mirror outside.
  "sony-ericsson-z530": {
    wide: [47, 44],
    hinge: [["console-silver", -23.5, -10], ["console-silver", -9.8, 9.8], ["console-silver", 10, 23.5]],
    base: {
      from: [323, 560, 1076, 320],
      half: [[323, 562], [450, 562], [466, 580], [472, 660], [478, 800], [483, 1000], [470, 1045], [430, 1070], [323, 1076]],
      shell: "console-silver",
      plates: [["console-white", [[323, 620], [382, 622], [430, 645], [460, 690], [465, 800], [472, 995], [450, 1035], [400, 1050], [323, 1052]], 0.25]],
      marks: [["case-silver", [280, 988, 380, 1014, 12]], ["matte-black", [306, 992, 326, 1008, 8]]],
      keys: {
        "soft-left": { at: [224, 678, 42, 42], r: 0.5, sign: "dash", mat: "console-white", high: 0.6 },
        "soft-right": { at: [408, 678, 42, 42], r: 0.5, sign: "dash", mat: "console-white", high: 0.6 },
        back: { at: [224, 741, 42, 42], r: 0.5, sign: "back", mat: "console-white", high: 0.6 },
        c: { at: [411, 739, 42, 42], r: 0.5, sign: "c", mat: "console-white", high: 0.6 },
        activity: { at: [219, 1000, 34, 34], r: 0.5, sign: "menu", mat: "console-white", high: 0.5 },
        power: { at: [438, 998, 32, 32], r: 0.5, sign: "power", mat: "console-white", high: 0.5 },
      },
      nav: { kind: "pad", at: [318, 711, 108, 108], r: 0.5, mat: "console-silver", mid: "case-silver", ink: "case-ink" },
      numbers: { x: [238, 320, 404], y: [808, 855, 900, 944], w: 62, h: 46, r: 0.5, mat: "case-silver", ink: "calc-print-white", print: 2.2, high: 0.6 },
      sides: [["left", "volume-up", 650, 55], ["left", "volume-down", 715, 55]],
      back: { seam: 0.48, speaker: [0.5, 0.16, 18], plates: [] },
    },
    part: {
      from: [312, 28, 502, 290],
      half: [[312, 28], [420, 32], [446, 52], [454, 100], [456, 300], [453, 440], [430, 482], [380, 499], [312, 502]],
      shell: "console-silver",
      plates: [["case-silver", [[312, 50], [430, 56], [441, 90], [441, 380], [420, 420], [312, 430]], 0.2], ["black-glass", [[312, 112], [412, 114], [412, 372], [312, 372]], 0.35]],
      marks: [["brushed-silver", [210, 401, 416, 447, 22]]],
      holes: [[284, 62, 296, 74, 6], [306, 62, 318, 74, 6], [328, 62, 340, 74, 6]],
      lcd: [220, 126, 404, 360, 3],
      screen: "lit",
      keys: {},
    },
    outer: {
      from: [325, 150, 925, 450],
      plates: [["brushed-silver", 259, 205, 379, 325, 60], ["brushed-silver", 190, 395, 496, 752, 40], ["screen-glass", 234, 470, 452, 640, 6], ["console-silver", 240, 668, 470, 745, 22]],
      camera: [320, 265, 28],
      flash: [376, 318, 27],
    },
  },
};
