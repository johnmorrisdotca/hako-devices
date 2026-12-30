// The Sony Ericsson bars, one row each (candybar.ts says how a row is read), measured in the pixels of the photograph named in data/drawn-from.json.
import type { Candybar } from "./candybar.ts";

export const SONY_ERICSSON_BARS: Readonly<Record<string, Candybar>> = {
  // 2003. 102 x 44 x 19 mm. A small flat bar: black round the screen and the joystick, brushed silver below with keys like pills.
  "sony-ericsson-t610": {
    size: [44, 19, 102],
    from: [362, 65, 1444, 600],
    word: ["Sony Ericsson", 370, 217, "calc-print-white", 321],
    half: [[362, 65], [500, 68], [600, 76], [642, 102], [656, 200], [660, 400], [662, 900], [658, 1200], [650, 1380], [620, 1428], [500, 1440], [362, 1444]],
    shell: "console-silver",
    cap: "console-night",
    ink: "calc-print-white",
    round: [1.4, 3],
    plates: [["plastic-gloss", [[362, 68], [500, 71], [598, 80], [638, 104], [653, 200], [658, 400], [660, 860], [658, 888], [640, 896], [500, 896], [362, 896]], 0.3], ["alu", [[362, 800], [420, 816], [458, 860], [462, 920], [430, 972], [362, 994], [296, 972], [266, 920], [270, 860], [306, 816]], 0.4]],
    lcd: [148, 280, 578, 782, 6],
    screen: "lit",
    holes: [[262, 124, 462, 160, 18]],
    keys: {
      "soft-left": { poly: [[126, 866], [152, 840], [278, 828], [290, 842], [264, 890], [128, 892]], sign: "dash" },
      "soft-right": { poly: [[598, 866], [572, 838], [448, 830], [438, 844], [462, 890], [596, 892]], sign: "dash" },
      back: { poly: [[128, 918], [262, 922], [286, 962], [174, 962], [136, 944]], sign: "back" },
      c: { poly: [[598, 918], [464, 922], [440, 962], [552, 962], [590, 944]], sign: "c" },
    },
    nav: { kind: "stick", at: [364, 894, 100, 100], mat: "console-silver" },
    numbers: { x: [199, 366, 533], y: [1046, 1132, 1218, 1306], drop: [-14, -10, -6, -3], w: 122, h: 60, r: 0.5, mat: "console-silver", ink: "case-ink", print: 2.5, high: 0.7 },
    power: [480, 50],
    sides: [["left", "volume-up", 300, 80], ["left", "volume-down", 390, 80], ["right", "camera", 890, 60]],
    back: { camera: [0.5, 0.2, 4.4], flash: [0.34, 0.22, 2], seam: 0.34, plates: [["plastic-gloss", 0.03, 0.02, 0.97, 0.34, 4]] },
  },
  // 2002. 101 x 48 x 19.5 mm. A pale grey bar with a steel-blue crown, a small joystick in a chrome vee and slanted oval keys lit blue.
  "sony-ericsson-t68i": {
    size: [48, 19.5, 101],
    from: [555, 100, 1376, 610],
    half: [[555, 100], [650, 108], [780, 140], [820, 180], [842, 280], [856, 400], [860, 500], [850, 700], [828, 850], [814, 1000], [806, 1100], [810, 1250], [820, 1330], [790, 1362], [700, 1376], [555, 1378]],
    shell: "console-white",
    cap: "console-silver",
    ink: "console-blue",
    plates: [["shell-blue", [[555, 102], [660, 112], [776, 150], [810, 260], [816, 400], [800, 620], [784, 760], [700, 772], [632, 800], [620, 860], [555, 930]], 0.4]],
    window: ["bezel", [338, 390, 776, 746, 34]],
    lcd: [360, 418, 750, 722, 8],
    screen: "lit",
    holes: [[478, 214, 642, 262, 22]],
    keys: {
      send: { poly: [[312, 770], [420, 790], [470, 830], [496, 904], [430, 870], [326, 838]], sign: "send", ink: "case-ink" },
      end: { poly: [[798, 770], [690, 790], [640, 830], [614, 904], [680, 870], [784, 838]], sign: "end" },
      menu: { at: [362, 892, 110, 52], r: 0.5, turn: 16, sign: "menu" },
      c: { at: [715, 898, 118, 52], r: 0.5, turn: -16, sign: "c" },
    },
    nav: { kind: "stick", at: [539, 838, 72, 72], mat: "console-night" },
    numbers: { x: [378, 532, 690], y: [978, 1058, 1138, 1218], drop: -6, lean: -18, w: 134, h: 52, r: 0.5, print: 2.4, high: 0.8 },
    sides: [["left", "volume-up", 300, 70], ["left", "volume-down", 384, 70]],
    back: { seam: 0.2, speaker: [0.5, 0.2, 1] },
  },
};
