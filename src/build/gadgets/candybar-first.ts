// The IBM Simon (1994) and the Motorola Timeport L7089 (1999), one row each (candybar.ts says how a row is read), measured in the pixels of the photograph named in data/drawn-from.json.
import type { Candybar } from "./candybar.ts";

export const FIRST_BARS: Readonly<Record<string, Candybar>> = {
  // 203 x 64 x 38 mm. A long black brick with a raised ear piece, one tall touch screen and a switch at the foot.
  "ibm-simon": {
    coarse: 1.6,
    size: [64, 38, 203],
    from: [603, 142, 1648, 525],
    word: ["Simon", 482, 1497, "calc-print-white", 236],
    half: [[603, 142], [780, 146], [825, 175], [832, 400], [838, 600], [855, 1100], [866, 1580], [850, 1630], [790, 1646], [603, 1648]],
    shell: "case-black",
    round: [2.5, 5],
    plates: [["shell-graphite", [[603, 152], [778, 156], [792, 200], [792, 432], [770, 446], [603, 448]], 2]],
    marks: [["case-black", [466, 164, 740, 424, 130]]],
    holes: [[589, 254, 603, 268, 7], [569, 272, 583, 286, 7], [609, 272, 623, 286, 7], [589, 288, 603, 302, 7], [551, 288, 565, 302, 7], [627, 288, 641, 302, 7], [569, 304, 583, 318, 7], [609, 304, 623, 318, 7]],
    window: ["plastic-gloss", [398, 484, 718, 1362, 8]],
    lcd: [414, 502, 702, 1344, 2],
    screen: "palm-lcd",
    keys: { power: { at: [686, 1448, 164, 52], r: 0.5 } },
    antenna: [749, 48, 112, "rubber"],
    sides: [["left", "volume-up", 1130, 90], ["left", "volume-down", 1240, 90]],
  },
  // 120 x 44 x 23 mm, its stub aside. A grey body under a black mask, round keys on a silver pad.
  "timeport-l7089": {
    coarse: 1.6,
    size: [44, 23, 120],
    from: [253, 232, 1392, 425],
    half: [[253, 232], [330, 240], [395, 266], [430, 310], [450, 385], [468, 600], [466, 900], [458, 1100], [440, 1262], [400, 1350], [330, 1384], [253, 1392]],
    shell: "disc-slate",
    plates: [["plastic-black", [[253, 298], [330, 312], [398, 360], [434, 450], [446, 700], [432, 780], [392, 798], [253, 804]], 0.4]],
    window: ["plastic-gloss", [92, 412, 414, 628, 14]],
    lcd: [100, 420, 408, 620, 4],
    screen: "palm-lcd",
    holes: [[216, 288, 290, 298, 4], [206, 318, 300, 328, 4]],
    cap: "console-night",
    ink: "calc-print-white",
    keys: {
      c: { at: [108, 752, 66, 66], r: 0.5, sign: "c" },
      menu: { at: [253, 766, 132, 76], r: 0.5, word: "Menu" },
      ok: { at: [388, 752, 66, 66], r: 0.5, word: "OK" },
      mail: { at: [118, 892, 116, 52], r: 0.5, turn: 8, sign: "letter" },
      back: { at: [374, 894, 116, 52], r: 0.5, turn: -8, sign: "up" },
      power: { at: [148, 1306, 68, 68], r: 0.5, sign: "power" },
    },
    nav: { kind: "rocker", at: [250, 890, 90, 124], r: 0.4, mat: "console-night", ink: "calc-print-white" },
    numbers: { x: [115, 250, 386], y: [1000, 1075, 1150, 1224], w: 108, h: 52, r: 0.5, drop: -7, print: 2.1 },
    antenna: [400, 72, 196, "plastic-black"],
    sides: [["left", "volume-up", 440, 80], ["left", "volume-down", 540, 80]],
    back: { seam: 0.35, speaker: [0.5, 0.12, 5] },
  },
};
