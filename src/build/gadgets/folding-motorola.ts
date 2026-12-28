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
  // 2003. 89 x 49 x 24.8 mm. A silver shell with a stub of an aerial, a small blue screen and a camera outside, a round pad with a blue key in it.
  "motorola-v500": {
    wide: [49, 46.5],
    hinge: [["console-silver", -24.5, -15.5], ["console-silver", -15.2, 15.2], ["console-silver", 15.5, 24.5]],
    base: {
      from: [345, 662, 1312, 400],
      half: [[345, 664], [470, 668], [510, 690], [532, 720], [544, 780], [546, 900], [541, 1050], [527, 1150], [500, 1232], [460, 1282], [400, 1306], [345, 1312]],
      shell: "console-silver",
      ink: "console-blue",
      antenna: [489, 46, 130, "matt-black"],
      plates: [["brushed-silver", [[345, 700], [470, 706], [510, 730], [524, 800], [522, 1050], [505, 1170], [470, 1230], [420, 1262], [345, 1270]], 0.25]],
      holes: [[339, 1198, 351, 1210, 6]],
      keys: {
        "soft-left": { at: [262, 745, 80, 52], r: 0.4, sign: "dot", ink: "console-blue", high: 0.6 },
        menu: { at: [355, 736, 62, 46], r: 0.4, sign: "menu", ink: "case-ink", high: 0.6 },
        "soft-right": { at: [450, 745, 80, 52], r: 0.4, sign: "dot", ink: "console-blue", high: 0.6 },
        end: { at: [235, 822, 56, 74], r: 0.25, sign: "end", ink: "button-red", high: 0.7 },
        send: { at: [468, 825, 56, 74], r: 0.25, sign: "send", ink: "console-green", high: 0.7 },
      },
      nav: { kind: "pad", at: [352, 826, 140, 136], r: 0.5, mid: "button-blue", ink: "case-ink" },
      numbers: { x: [235, 342, 450], y: [935, 993, 1048, 1116], drop: [-22, -12, -6, -10], w: 80, h: 50, r: 0.2, print: 2.3, high: 0.7 },
      sides: [["left", "volume-up", 800, 70], ["left", "volume-down", 880, 70], ["right", "camera", 830, 70]],
      back: { seam: 0.7 },
    },
    part: {
      from: [361, -5, 598, 378],
      half: [[361, -5], [430, 0], [500, 40], [534, 90], [548, 150], [550, 450], [540, 540], [500, 578], [470, 586], [468, 598], [361, 598]],
      shell: "console-silver",
      plates: [["screen-glass", [[361, 120], [455, 122], [512, 140], [524, 200], [520, 478], [500, 522], [361, 532]], 0.25]],
      marks: [["sheen-gold", [247, 75, 273, 101, 13]], ["sheen-gold", [449, 75, 475, 101, 13]], ["sheen-gold", [215, 532, 241, 558, 13]], ["sheen-gold", [472, 536, 498, 562, 13]], ["brushed-silver", [329, 23, 393, 87, 32]]],
      holes: [[283, 15, 297, 90, 7], [425, 15, 439, 90, 7]],
      lcd: [245, 192, 480, 495, 4],
      screen: "lit",
      keys: {},
    },
    outer: {
      from: [386, 345, 1210, 515],
      plates: [["brushed-silver", 234, 350, 532, 1118, 140], ["screen-glass", 240, 530, 526, 686, 12], ["case-silver", 302, 940, 392, 1030, 45], ["case-silver", 268, 388, 344, 448, 30]],
      camera: [388, 438, 46],
    },
  },
  // 2005. 87 x 49 x 20 mm. A round black pebble with a silver hinge cap, keys in a flat black face with silver waves between the rows.
  "pebl-u6": {
    wide: [49, 47.5],
    hinge: [["brushed-silver", -16, -10], ["brushed-silver", -9.8, 9.8], ["brushed-silver", 10, 16]],
    base: {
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
    },
    part: {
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
    hinge: [["shell-silver", -22.5, -14.5], ["shell-silver", -14.2, 14.2], ["shell-silver", 14.5, 22.5]],
    base: {
      from: [394, 632, 1278, 312],
      half: [[394, 634], [500, 636], [535, 645], [543, 690], [540, 900], [546, 1080], [548, 1190], [532, 1248], [480, 1270], [394, 1278]],
      shell: "shell-silver",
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
      back: { seam: 0.74 },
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
