// The Palm Treo bars with a whole keyboard (candybar.ts says how a row is read), measured in the pixels of the photograph named in data/drawn-from.json.
import type { Candybar } from "./candybar.ts";

export const TREO_BARS: Readonly<Record<string, Candybar>> = {
  // 2004. 112 x 58 x 23 mm with its stub. A silver body, a square colour screen, a chrome belt of keys round a four-way key and a curved keyboard.
  "treo-650": {
    coarse: 2,
    size: [58, 23, 112],
    from: [368, 250, 1442, 625],
    half: [[368, 250], [520, 250], [640, 258], [670, 274], [682, 400], [686, 600], [682, 1000], [686, 1200], [676, 1330], [640, 1392], [560, 1426], [450, 1440], [368, 1442]],
    shell: "console-silver",
    cap: "console-white",
    ink: "case-ink",
    plates: [["alu", [[368, 992], [520, 980], [672, 970], [666, 1060], [600, 1150], [500, 1166], [368, 1172]], 0.3]],
    window: ["plastic-gloss", [98, 436, 634, 968, 14]],
    lcd: [120, 462, 612, 946, 6],
    screen: "lit",
    marks: [["console-mist", [258, 276, 472, 336, 30]]],
    holes: [[322, 290, 396, 308, 9]],
    keys: {
      send: { at: [124, 1082, 62, 76], r: 0.5, turn: -20, sign: "send" },
      end: { at: [617, 1078, 62, 76], r: 0.5, turn: 20, sign: "end" },
      home: { at: [204, 1048, 100, 40], r: 0.5, turn: 10, sign: "home" },
      menu: { at: [530, 1046, 100, 40], r: 0.5, turn: -10, sign: "menu" },
      calendar: { at: [200, 1104, 54, 62], r: 0.5, sign: "calendar" },
      mail: { at: [537, 1102, 58, 66], r: 0.5, sign: "letter" },
    },
    nav: { kind: "pad", at: [366, 1094, 188, 120], r: 0.5, mat: "console-silver", ink: "case-ink" },
    board: {
      w: 48, h: 58, r: 0.5, lean: 20, bow: -44, alt: "case-ink", print: 2.2,
      other: ["shell-dark-blue", "calc-print-white", "e r t d f g x c v 0"],
      rows: [
        [1218, 100, 640, "q:/ w:+ e:1 r:2 t:3 y:( u:) i:@ o p"],
        [1283, 102, 640, "a:& s:- d:4 f:5 g:6 h:$ j:! k:: l:' delete"],
        [1350, 104, 640, "sym z:* x:7 c:8 v:9 b:# n:? m:, period enter"],
        [1386, 182, 182, "shift*1.7"],
        [1405, 280, 280, "0*1.2"],
        [1402, 380, 380, "space*2.8"],
        [1397, 493, 493, "alt*1.3"],
        [1382, 570, 570, "shift-right*1.4"],
      ],
    },
    antenna: [130, 108, 176, "console-mist"],
    power: [460, 56],
    sides: [["left", "volume-up", 500, 70], ["left", "volume-down", 580, 70]],
    back: { camera: [0.5, 0.13, 3.4], seam: 0.3, speaker: [0.3, 0.13, 3], plates: [["case-silver", 0.08, 0.32, 0.92, 0.95, 8]] },
  },
};
