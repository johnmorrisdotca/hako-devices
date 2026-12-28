// Nokia's folding phones, one row each (folding.ts says how a row is read). Each half is measured in the pixels of a straight photograph of the open and the shut
// phone (data/drawn-from.json), scaled to 1658 pixels across and straightened; how a phone shares its depth between the halves and the travel of the keys are estimates.
import type { Folding } from "./folding.ts";

export const NOKIA_FOLDS: Readonly<Record<string, Folding>> = {
  // 2006. 92 x 48 x 20 mm. A gold and silver shell, a blue-grey bed round a gold key pad, square keys that touch, a small screen outside under a clear ring.
  "nokia-6131": {
    wide: 47.6,
    hinge: [["sheen-gold", -23.8, -14.5], ["console-silver", -14.3, 14.3], ["sheen-gold", 14.5, 23.8]],
    base: {
      from: [886, 1085, 2055, 568],
      half: [[886, 1085], [1100, 1087], [1160, 1095], [1170, 1150], [1170, 1500], [1162, 1800], [1148, 1920], [1115, 1990], [1050, 2035], [960, 2052], [886, 2055]],
      shell: "console-silver",
      rear: "sheen-gold",
      cap: "sheen-gold",
      ink: "calc-print-white",
      plates: [["shell-granite", [[886, 1135], [1095, 1140], [1140, 1170], [1150, 1260], [1148, 1800], [1132, 1900], [1080, 1945], [970, 1965], [886, 1968]], 0.3]],
      keys: {
        "soft-left": { at: [737, 1240, 92, 78], r: 0.3, sign: "dash", ink: "console-blue", high: 0.6 },
        "soft-right": { at: [1040, 1240, 92, 78], r: 0.3, sign: "dash", ink: "console-blue", high: 0.6 },
        send: { at: [731, 1358, 92, 82], r: 0.3, sign: "send", high: 0.6 },
        end: { at: [1046, 1362, 92, 82], r: 0.3, sign: "end", high: 0.6 },
      },
      nav: { kind: "pad", at: [881, 1304, 190, 182], r: 0.25, mat: "sheen-gold", ink: "console-blue" },
      numbers: { x: [732, 883, 1031], y: [1478, 1593, 1710, 1826], w: 140, h: 104, r: 0.2, ink: "console-blue", print: 2.4, high: 0.6 },
      sides: [["left", "volume-up", 1330, 90], ["left", "volume-down", 1440, 90]],
      back: { seam: 0.78, plates: [["case-silver", 0.27, 0.1, 0.67, 0.175, 2.4], ["matte-black", 0.29, 0.11, 0.65, 0.165, 2]] },
    },
    part: {
      from: [890, 55, 978, 562],
      half: [[890, 55], [1000, 59], [1075, 70], [1122, 95], [1150, 140], [1164, 230], [1171, 450], [1171, 700], [1171, 915], [1150, 945], [1078, 955], [1074, 978], [890, 978]],
      shell: "console-silver",
      rear: "sheen-gold",
      plates: [["sheen-gold", [[890, 100], [1060, 105], [1100, 130], [1120, 200], [1122, 400], [1122, 860], [1100, 900], [1074, 925], [1072, 976], [890, 976]], 0.25]],
      marks: [["matte-black", [808, 138, 930, 198, 28]], ["sheen-gold", [830, 148, 908, 188, 16]]],
      holes: [[860, 163, 878, 173, 4]],
      lcd: [678, 314, 1086, 872, 8],
      screen: "lit",
      keys: {},
    },
    outer: {
      from: [890, 362, 1832, 846],
      plates: [["pale-glass", 590, 378, 1132, 1610, 200], ["sheen-gold", 655, 420, 1076, 1456, 150], ["screen-glass", 665, 794, 1056, 1282, 8]],
      camera: [775, 520, 52],
    },
  },
};
