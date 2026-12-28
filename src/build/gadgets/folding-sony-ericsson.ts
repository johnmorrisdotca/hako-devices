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
  // 2007. 99 x 47 x 14 mm. A white slider on a black back: the front goes up off orange number keys.
  "sony-ericsson-w580": {
    wide: 47,
    base: {
      from: [280, 523, 1150, 278],
      half: [[280, 523], [398, 525], [413, 560], [415, 700], [414, 900], [411, 1100], [394, 1142], [280, 1150]],
      shell: "case-black",
      rear: "console-white",
      plates: [["console-white", [[280, 540], [386, 542], [390, 1096], [376, 1132], [280, 1138]], 0.25]],
      keys: {},
      numbers: { x: [212, 271, 330], y: [940, 981, 1021, 1061], w: 56, h: 28, r: 0.45, mat: "shell-orange", ink: "calc-print-white", print: 2, high: 0.6 },
      back: { seam: 0.5, plates: [["case-silver", 0.62, 0.8, 0.74, 0.86, 3]] },
    },
    part: {
      from: [275, 303, 930, 274],
      half: [[275, 303], [386, 303], [401, 320], [408, 420], [407, 700], [405, 898], [386, 926], [275, 930]],
      shell: "console-white",
      holes: [[249, 352, 257, 362, 4], [270, 351, 278, 361, 4], [291, 350, 299, 360, 4], [312, 349, 320, 359, 4]],
      lcd: [194, 420, 376, 700, 4],
      screen: "lit",
      keys: {
        "soft-left": { at: [197, 779, 62, 36], r: 0.45, sign: "dash", mat: "brushed-silver", high: 0.5 },
        back: { at: [199, 818, 62, 36], r: 0.45, sign: "back", mat: "brushed-silver", high: 0.5 },
        "soft-right": { at: [380, 748, 58, 36], r: 0.45, sign: "dash", mat: "brushed-silver", high: 0.5 },
        c: { at: [383, 787, 58, 36], r: 0.45, sign: "c", mat: "brushed-silver", high: 0.5 },
        walkman: { at: [206, 866, 34, 34], r: 0.5, sign: "dot", mat: "console-white", ink: "shell-orange", high: 0.5 },
        activity: { at: [377, 835, 34, 34], r: 0.5, sign: "menu", mat: "console-white", high: 0.5 },
      },
      nav: { kind: "pad", at: [295, 822, 108, 118], r: 0.5, mat: "brushed-silver", mid: "shell-orange", ink: "case-ink" },
      sides: [["left", "volume-up", 430, 55], ["left", "volume-down", 495, 55]],
    },
  },
  // 2008. 100 x 47 x 14 mm. A sandy gold slider: two curved pods of keys about a round one, hexagonal number keys, a camera and the music key panel behind.
  "sony-ericsson-w595": {
    wide: 47,
    base: {
      from: [298, 350, 1050, 350],
      half: [[298, 350], [440, 352], [462, 370], [468, 600], [467, 1018], [445, 1048], [298, 1052]],
      shell: "shell-titanium",
      holes: [[424, 908, 438, 922, 7]],
      keys: {},
      numbers: { x: [212, 293, 374], y: [843, 888, 934, 981], w: 74, h: 33, r: 0.3, mat: "case-silver", ink: "calc-print-white", print: 2.1, high: 0.6 },
      back: { camera: [0.23, 0.09, 3.6], seam: 0.81, plates: [["matte-black", 0.57, 0.052, 0.78, 0.074, 0.8], ["case-silver", 0.69, 0.17, 0.84, 0.44, 3.4]] },
    },
    part: {
      from: [305, 132, 812, 346],
      half: [[305, 132], [450, 134], [470, 152], [473, 450], [470, 700], [466, 795], [450, 812], [305, 815]],
      shell: "shell-titanium",
      holes: [[275, 173, 325, 182, 4], [199, 173, 211, 185, 6]],
      lcd: [170, 222, 424, 562, 4],
      screen: "lit",
      keys: {
        "soft-left": { at: [198, 645, 62, 24], r: 0.4, sign: "dash", mat: "case-silver", high: 0.5 },
        send: { at: [187, 685, 46, 42], r: 0.35, sign: "send", mat: "console-night", high: 0.5 },
        activity: { at: [200, 721, 62, 24], r: 0.4, sign: "menu", mat: "case-silver", high: 0.5 },
        "soft-right": { at: [388, 646, 62, 24], r: 0.4, sign: "dash", mat: "case-silver", high: 0.5 },
        end: { at: [399, 686, 46, 42], r: 0.35, sign: "end", mat: "console-night", high: 0.5 },
        c: { at: [384, 722, 62, 24], r: 0.4, sign: "c", mat: "case-silver", high: 0.5 },
      },
      nav: { kind: "pad", at: [293, 685, 116, 120], r: 0.5, mat: "case-silver", mid: "console-night", ink: "case-ink" },
      sides: [["right", "volume-up", 468, 55], ["right", "volume-down", 530, 55]],
    },
  },
};
