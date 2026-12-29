// Motorola's folding phones, one row each (folding.ts says how a row is read). Each half is measured in the pixels of a straight photograph of the open and the shut
// phone (data/drawn-from.json), turned upright where it leans; how a phone shares its depth between the halves and the travel of the keys are estimates.
import type { Folding } from "./folding.ts";
import type { Point } from "../solid.ts";
import { band } from "./phone-parts.ts";

/** The silver waves between the PEBL's rows of keys, on the left and on the right. */
const waves = ([890, 950, 1007, 1062] as const).flatMap((y) => {
  const left: Point[] = [[198, y - 6], [225, y - 4], [252, y + 12], [285, y + 40], [316, y + 46]];
  const right: Point[] = [[342, y + 46], [374, y + 40], [405, y + 14], [435, y], [470, y - 4]];
  return [left, right].map((line) => ["console-silver", band(line, 6), 0.25] as const);
});

export const MOTOROLA_FOLDS: Readonly<Record<string, Folding>> = {
  // 2004. 98 x 53 x 13.9 mm shut, about 160 open. Two thin silver halves, one etched keypad plate with a round ring, a thick chin under it, a window outside the lid.
  "razr-v3": {
    wide: 53,
    hinge: [["brushed-silver", -25.3, -19.8], ["brushed-silver", -19.5, 19.2], ["brushed-silver", 19.5, 25.3]],
    base: {
      from: [472, 813, 1645, 524],
      half: [[472, 813], [700, 813], [718, 820], [722, 850], [724, 1100], [724, 1350], [728, 1500], [726, 1560], [714, 1606], [688, 1630], [620, 1642], [472, 1645]],
      shell: "brushed-silver",
      cap: "alu",
      ink: "calc-print-white",
      round: [1.6, 2.4],
      plates: [
        ["alu-dark", [[472, 848], [672, 848], [682, 860], [682, 1360], [662, 1396], [600, 1404], [472, 1406]], 0.2],
        ["brushed-silver", [[472, 1468], [600, 1464], [690, 1452], [724, 1440], [728, 1500], [726, 1560], [714, 1606], [688, 1630], [620, 1642], [472, 1645]], 1.1],
      ],
      holes: [0, 1, 2, 3, 4, 5, 6].map((i) => [394 + i * 24, 1456, 404 + i * 24, 1494, 5] as const),
      keys: {
        "soft-left": { at: [345, 896, 112, 46], r: 0.3, sign: "dot", mat: "alu", high: 0.4 },
        clear: { at: [472, 898, 130, 46], r: 0.3, sign: "dash", mat: "alu", high: 0.4 },
        "soft-right": { at: [599, 896, 112, 46], r: 0.3, sign: "dot", mat: "alu", high: 0.4 },
        web: { at: [325, 981, 82, 70], r: 0.2, sign: "home", mat: "alu", high: 0.4 },
        mail: { at: [616, 981, 82, 70], r: 0.2, sign: "letter", mat: "alu", high: 0.4 },
        send: { at: [325, 1060, 82, 70], r: 0.2, sign: "send", mat: "alu", ink: "console-green", high: 0.4 },
        end: { at: [616, 1060, 82, 70], r: 0.2, sign: "end", mat: "alu", ink: "button-red", high: 0.4 },
        nav: { at: [470, 1025, 196, 196], r: 0.5, mat: "alu", high: 0.35 },
        select: { at: [470, 1025, 82, 82], r: 0.5, mat: "brushed-silver", high: 0.6 },
      },
      numbers: { x: [320, 470, 621], y: [1155, 1225, 1294, 1362], w: 140, h: 58, r: 0.25, mat: "alu", ink: "calc-print-white", print: 3.2, high: 0.3 },
    },
    part: {
      from: [472, 62, 715, 524],
      half: [[472, 62], [560, 64], [640, 72], [692, 86], [714, 112], [721, 160], [722, 400], [720, 690], [704, 714], [472, 715]],
      shell: "brushed-silver",
      round: [1.4, 2],
      plates: [["alu-dark", [[472, 136], [560, 142], [648, 160], [672, 196], [674, 680], [650, 702], [472, 704]], 0.2]],
      marks: [["brushed-silver", [448, 66, 496, 114, 24]]],
      holes: [[298, 110, 344, 120, 5], [352, 102, 428, 114, 6], [516, 102, 592, 114, 6], [600, 110, 646, 120, 5]],
      lcd: [284, 204, 660, 690, 18],
      screen: "lit",
      keys: {},
    },
    outer: {
      from: [479, 302, 1336, 830],
      plates: [
        ["brushed-silver", 352, 96, 606, 272, 44],
        ["plastic-black", 366, 122, 592, 256, 30],
        ["bezel", 173, 395, 785, 875, 44],
        ["screen-glass", 317, 502, 640, 780, 8],
        ["alu", 404, 1008, 550, 1154, 73],
        ["plastic-black", 420, 1221, 537, 1245, 12],
      ],
      camera: [481, 182, 32],
    },
  },
  // 1996. About 93 x 52 x 20 mm shut. A black bar with a short barrel and an antenna stub; its lid ends in a round earpiece and shuts over the keys and the red display.
  startac: {
    wide: 52,
    hinge: [["plastic-char", -26, -17.8], ["plastic-char", -17.4, 17.4], ["plastic-char", 17.8, 26]],
    base: {
      from: [448, 864, 1590, 457],
      half: [[448, 864], [640, 866], [670, 880], [677, 910], [675, 1100], [670, 1400], [661, 1496], [642, 1552], [594, 1582], [448, 1590]],
      shell: "plastic-char",
      ink: "calc-print-white",
      round: [3, 4],
      plates: [["black-glass", [[282, 904], [614, 904], [619, 916], [619, 1108], [606, 1120], [290, 1120], [277, 1108], [277, 916]], 0.3]],
      marks: [
        ...[0, 1, 2, 3, 4].map((i) => ["lid-red", [390 + i * 44, 958, 418 + i * 44, 1002, 0]] as const),
        ...[0, 1, 2, 3].map((i) => ["lid-red", [434 + i * 44, 1022, 462 + i * 44, 1064, 0]] as const),
        ...[0, 1, 2, 3, 4].map((i) => ["console-green", [308 + i * 62, 1084, 326 + i * 62, 1098, 0]] as const),
      ],
      keys: {
        rcl: { at: [308, 1438, 74, 42], r: 0.5, word: "RCL", mat: "plastic-black", high: 0.7 },
        sto: { at: [398, 1438, 74, 42], r: 0.5, word: "STO", mat: "plastic-black", high: 0.7 },
        clr: { at: [488, 1438, 74, 42], r: 0.5, word: "CLR", mat: "plastic-black", high: 0.7 },
        send: { at: [578, 1438, 74, 42], r: 0.5, word: "SND", mat: "plastic-black", ink: "console-green", high: 0.7 },
        pwr: { at: [350, 1497, 74, 42], r: 0.5, word: "PWR", mat: "plastic-black", high: 0.7 },
        fcn: { at: [443, 1497, 74, 42], r: 0.5, word: "FCN", mat: "plastic-black", high: 0.7 },
        end: { at: [535, 1497, 74, 42], r: 0.5, word: "END", mat: "plastic-black", ink: "button-red", high: 0.7 },
      },
      numbers: { x: [327, 448, 566], y: [1171, 1236, 1303, 1371], w: 98, h: 46, r: 0.5, mat: "plastic-black", ink: "calc-print-white", print: 2.4, high: 0.7 },
      antenna: [672, 40, 120, "rubber"],
    },
    part: {
      from: [456, 50, 795, 498],
      half: [[456, 50], [560, 56], [642, 80], [692, 116], [705, 165], [700, 320], [690, 600], [680, 778], [660, 795], [456, 795]],
      shell: "plastic-char",
      round: [4, 3],
      plates: [
        ["case-black", [[456, 74], [580, 84], [662, 122], [692, 180], [672, 254], [590, 298], [456, 312]], 0.9],
        ["plastic-black", [[456, 655], [575, 655], [598, 690], [580, 736], [456, 738]], 0.25],
      ],
      holes: [[449, 212, 461, 224, 6], [434, 239, 446, 251, 6], [464, 239, 476, 251, 6], [419, 264, 431, 276, 6], [449, 266, 461, 278, 6], [479, 264, 491, 276, 6]],
      keys: {},
    },
  },
  // 2005. 87 x 49 x 20 mm. A round black pebble with a silver hinge cap, keys in a flat black face with silver waves between the rows.
  "pebl-u6": {
    wide: [49, 47.5],
    hinge: [["brushed-silver", -16, -10], ["brushed-silver", -9.8, 9.8], ["brushed-silver", 10, 16]],
    base: {
      coarse: 1.8,
      from: [334, 660, 1290, 384],
      half: [[334, 662], [440, 664], [480, 676], [505, 710], [520, 760], [522, 830], [512, 960], [504, 1100], [488, 1180], [455, 1248], [405, 1282], [334, 1290]],
      shell: "case-black",
      ink: "calc-print-white",
      round: [3.5, 6],
      plates: waves,
      holes: [[268, 1150, 362, 1158, 4]],
      keys: {
        "soft-left": { at: [255, 748, 76, 42], r: 0.45, sign: "dash", mat: "case-black", ink: "calc-print-white", high: 0.5 },
        menu: { at: [344, 738, 40, 30], r: 0.45, sign: "dash", mat: "case-black", ink: "calc-print-white", high: 0.5 },
        "soft-right": { at: [433, 757, 76, 42], r: 0.45, sign: "dash", mat: "case-black", ink: "calc-print-white", high: 0.5 },
        web: { at: [231, 794, 68, 40], r: 0.3, sign: "home", mat: "case-black", high: 0.5 },
        mail: { at: [449, 806, 68, 40], r: 0.3, sign: "letter", mat: "case-black", high: 0.5 },
        send: { at: [228, 853, 66, 52], r: 0.4, sign: "send", mat: "case-black", ink: "console-green", high: 0.5 },
        end: { at: [445, 866, 66, 52], r: 0.4, sign: "end", mat: "case-black", ink: "button-red", high: 0.5 },
      },
      nav: { kind: "pad", at: [337, 828, 124, 126], r: 0.5, mat: "case-black", ink: "calc-print-white" },
      numbers: { x: [228, 335, 432], y: [921, 979, 1037, 1095], mat: "case-black", ink: "calc-print-white", w: 84, h: 42, r: 0.3, print: 2.3, high: 0.4 },
      sides: [["left", "volume-up", 800, 60], ["left", "volume-down", 870, 60], ["right", "camera", 830, 70]],
      back: { plates: [["plastic-black", 0.36, 0.09, 0.66, 0.135, 2], ["sheen-gold", 0.41, 0.31, 0.62, 0.42, 5], ["matte-black", 0.28, 0.84, 0.56, 0.87, 1.2]] },
    },
    part: {
      coarse: 1.8,
      from: [355, 12, 606, 372],
      half: [[355, 12], [430, 24], [490, 55], [525, 100], [540, 165], [541, 320], [533, 520], [520, 578], [495, 602], [355, 606]],
      shell: "case-black",
      round: [3, 5],
      plates: [["black-glass", [[355, 198], [500, 202], [514, 240], [508, 560], [355, 572]], 0.25]],
      marks: [["plastic-black", [272, 44, 446, 132, 44]], ["console-silver", [324, 52, 388, 116, 32]], ["console-silver", [180, 208, 204, 232, 3]], ["console-silver", [509, 212, 533, 236, 3]]],
      holes: [[296, 80, 312, 96, 8], [398, 80, 414, 96, 8]],
      lcd: [240, 248, 468, 533, 3],
      screen: "lit",
      keys: {},
    },
    outer: {
      from: [309, 270, 1200, 600],
      plates: [["plastic-black", 167, 370, 387, 1092, 108], ["screen-glass", 227, 558, 340, 860, 8], ["brushed-silver", 251, 899, 279, 927, 14]],
      camera: [253, 1040, 22],
    },
  },
  // 2006. 103 x 45 x 16 mm. A tall thin shell of pale blue metal and glossy black: the cap under the keys stays out from under the lid.
  "motorola-krzr-k1": {
    wide: 45,
    hinge: [["shell-silver", -20.5, -13.2], ["shell-silver", -13, 13], ["shell-silver", 13.2, 20.5]],
    base: {
      from: [394, 632, 1278, 312],
      half: [[394, 634], [500, 636], [535, 645], [543, 690], [540, 900], [546, 1080], [548, 1190], [532, 1248], [480, 1270], [394, 1278]],
      shell: "shell-silver",
      rear: "case-black",
      ink: "calc-print-white",
      round: [2, 3.5],
      plates: [
        ["black-glass", [[394, 652], [514, 650], [520, 700], [523, 1038], [490, 1062], [394, 1066]], 0.25],
        ["black-glass", [[394, 1128], [470, 1120], [546, 1102], [547, 1190], [530, 1246], [480, 1268], [394, 1274]], 0.3],
      ],
      marks: [["case-silver", [360, 1162, 428, 1230, 34]]],
      holes: [[390, 1092, 400, 1102, 5]],
      keys: {
        "soft-left": { at: [306, 694, 60, 34], r: 0.4, sign: "dot", mat: "black-glass", ink: "calc-print-white", high: 0.45 },
        "soft-right": { at: [477, 690, 60, 34], r: 0.4, sign: "dot", mat: "black-glass", ink: "calc-print-white", high: 0.45 },
        web: { at: [298, 752, 46, 46], r: 0.3, sign: "home", mat: "black-glass", high: 0.45 },
        back: { at: [482, 744, 46, 46], r: 0.3, sign: "c", mat: "black-glass", high: 0.45 },
        send: { at: [299, 812, 52, 44], r: 0.3, sign: "send", mat: "black-glass", ink: "console-green", high: 0.45 },
        end: { at: [481, 804, 52, 44], r: 0.3, sign: "end", mat: "black-glass", ink: "button-red", high: 0.45 },
      },
      nav: { kind: "pad", at: [391, 748, 138, 138], r: 0.5, mat: "shell-silver", mid: "case-silver", ink: "calc-print-white" },
      numbers: { x: [306, 405, 488], y: [859, 908, 958, 1008], mat: "black-glass", ink: "calc-print-white", w: 76, h: 38, r: 0.15, print: 2.3, high: 0.4 },
      sides: [["left", "volume-up", 730, 60], ["left", "volume-down", 800, 60], ["right", "camera", 760, 70]],
      back: { seam: 0.72, plates: [["brushed-silver", 0.27, 0.07, 0.63, 0.115, 1], ["case-silver", 0.35, 0.33, 0.62, 0.43, 6], ["matte-black", 0.26, 0.885, 0.64, 0.91, 0.8]] },
    },
    part: {
      from: [377, 40, 548, 310],
      half: [[377, 40], [470, 42], [506, 56], [520, 90], [524, 300], [528, 530], [520, 546], [377, 548]],
      shell: "shell-silver",
      plates: [["black-glass", [[377, 98], [492, 100], [503, 130], [506, 470], [494, 495], [377, 498]], 0.25]],
      marks: [["case-silver", [355, 115, 399, 159, 22]]],
      holes: [[332, 102, 422, 108, 3]],
      lcd: [281, 182, 488, 447, 3],
      screen: "lit",
      keys: {},
    },
    outer: {
      from: [461, 165, 940, 425],
      plates: [["black-glass", 320, 185, 610, 942, 45], ["screen-glass", 382, 455, 569, 620, 6], ["matte-black", 330, 928, 606, 946, 6]],
      camera: [481, 220, 20],
    },
  },
};
