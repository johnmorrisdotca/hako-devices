import type { Point } from "../solid.ts";
import type { Candybar, Cap, Numbers } from "./candybar.ts";
import { oval, PHONE_SIGNS } from "./phone-parts.ts";

const oldRows = [115, 127, 139, 151];
const oldNumber = (y: number, x: number): Point[] => [
  [x - 3.5, y - 3], [x + 6, y - 3], [x + 6.3, y - 2.6], [x + 6.3, y + 2.6],
  [x + 6, y + 3], [x - 3.5, y + 3], [x - 5.5, y + 2.1], [x - 6.4, y], [x - 5.5, y - 2.1],
];

const early: Candybar = {
  size: [60, 45, 195], from: [0, 0, 179, 60],
  half: [[0, 0], [15, 0.5], [22, 1.6], [27, 5], [29, 11], [30, 33], [30, 145], [29.8, 169], [28, 175], [24, 177.6], [14, 178.7], [0, 179]],
  shell: "plastic-grey", rear: "plastic-char", cap: "case-ink", ink: "calc-print-white",
  round: [4.2, 6.5], coarse: 1.5, antenna: [-8, 7, 16, "plastic-black"],
  mould: {
    rise: 1.6, back: 0.5, shoulder: 0.68, travel: 0.75, well: 0.24,
    ports: [[18, 0, 6.6]],
    vents: [
      ...[-1, 0, 1].map((i) => oval(i * 2.7, 162 - i * 2.7, 5.5, 0.78, 16, 45)),
      oval(2.5, 10.5, 4.1, 0.78, 16, 45),
    ],
  },
  plates: [
    ["plastic-char", [[0, 32], [16, 32.9], [22, 34.5], [24, 37.5], [24, 62], [22, 65], [15, 66], [0, 66.5]], 0.48],
    ["player-silver-shade", [[0, 34.2], [10.8, 34.3], [11.7, 34.9], [11.7, 38.3], [11, 38.9], [0, 39]], 0.66],
  ],
  lcd: [-19.7, 40, 19.7, 63.5, 2.4], screen: "palm-pad",
  keys: {
    power: { at: [-18, 78, 6.9, 6.9], r: 0.5, sign: "power", ink: "calc-print-orange", high: 1.5 },
    abc: { at: [-7.5, 78, 9, 7.2], r: 0.44, word: "ABC", high: 1.5 },
    menu: { at: [6.5, 78, 11, 7.2], r: 0.44, word: "MENU", high: 1.5 },
    c: { at: [-18, 89, 8.6, 7.1], r: 0.44, word: "C", high: 1.5 },
    recall: { at: [-7.5, 89, 7, 7], r: 0.5, word: "R", high: 1.5 },
    memory: { at: [6.5, 89, 7, 7], r: 0.5, word: "M", high: 1.5 },
    send: { poly: oldNumber(101.5, -8), sign: "send", high: 1.5, ink: "calc-print-pale" },
    end: { poly: oldNumber(101.5, -8).map(([x, y]): Point => [-x, y]), sign: "end", high: 1.5, ink: "calc-print-orange" },
  },
  nav: { kind: "rocker", at: [18, 83.5, 7.1, 18.5], r: 0.46 },
  numbers: {
    x: [-15, 0, 15], y: [115, 127, 139, 151], w: 12.6, h: 6, high: 1.55, print: 3.7, fine: true,
    abc: ["oqz", "", "abc", "def", "ghi", "jkl", "mn", "prs", "tuv", "wxy"],
    shapes: {
      left: oldRows.map((y) => oldNumber(y, -15)),
      middle: oldRows.map((y): Point[] => [[-6.2, y - 3], [6.2, y - 3], [6.2, y + 3], [-6.2, y + 3]]),
    },
    legends: {
      "1": [{ word: "1", high: 3.7, at: [-2.2, 0] }],
      star: [{ lines: PHONE_SIGNS.star(3.3), thick: 0.45, at: [-2.2, 0] }],
      hash: [{ word: "#", high: 3.6, at: [-2.2, 0] }],
    },
  },
};

function compact(butterfly: boolean): Candybar {
  const shell = butterfly ? "clamshell-indigo" : "console-blue";
  const silver = "player-plate";
  const wing = (s: number): Point[] => [
    [s * 5.9, 52.4], [s * 8.1, 50.7], [s * 11.1, 50.6], [s * 13.6, 51.3],
    [s * 11.8, 54.8], [s * 7.6, 58], [s * 5.9, 56.1],
  ];
  const soft = (s: number): Point[] => [
    [s * 5.6, 49.8], [s * 8.9, 47.8], [s * 12.3, 47.4], [s * 13.4, 49.5],
    [s * 11.7, 51.2], [s * 8.1, 51.8],
  ];
  const handset = (s: number): Point[] => [
    [s * 5.8, 54], [s * 9.5, 54], [s * 13.6, 52.3], [s * 12.3, 55.5],
    [s * 9.6, 58.5], [s * 5.5, 60.1], [s * 4.1, 59.4],
  ];
  const call = (s: number): Cap => ({
    poly: butterfly ? wing(s) : handset(s), mat: silver, sign: s < 0 ? "send" : "end", high: 0.92,
  });
  const numbers: Numbers = {
    x: [-12.6, 0, 12.6], y: [65, 72, 79, 86], w: 10.4, h: 4.9, lean: -12, drop: [1.4, 1.2, 1, 0.8],
    r: 0.5, print: 2.25, fine: true, high: 1.02, mat: "console-silver", ink: "case-ink",
  };
  return {
    size: [44.5, 17.4, 101.5], from: [0, 0, 101.5, 44.5],
    half: [[0, 0], [15, 0.2], [19.5, 0.9], [21.3, 3], [22, 10], [22.25, 28], [21.8, 50], [21.3, 77], [21, 96.2], [20.2, 99.6], [17.6, 101], [0, 101.5]],
    shell, rear: "phone-navy", cap: "plastic-gloss", ink: "calc-print-white", coarse: 1.45,
    mould: { rise: 1.52, back: 0.45, shoulder: 0.42, well: 0.13, ports: [[-6, 0, 3.6], [3, 0, 9, 2.4, 6]] },
    round: [1.6, 2.8],
    plates: [
      [silver, [[0, 1.2], [17.2, 1.9], [19.3, 4], [19.9, 16], [19.4, 31], [17.8, 42], [15.5, 51], [11.4, 58], [6.3, 61], [0, 61.8]], 0.32],
      ["plastic-gloss", [[0, 1.5], [15.2, 2], [17.2, 4], [17.8, 15], [17.4, 30], [16.6, 39], [15.6, 44], [14.3, 45], [8.3, 45.2], [0, 45.3]], 0.5],
      ["phone-navy", [[0, 90.8], [7.6, 92], [12.6, 95.6], [14.5, 99.2], [0, 99.6]], 0.3],
    ],
    lcd: [-14.2, 22, 14.2, 43.8, 1.7], screen: butterfly ? "console-blue" : "black-glass",
    holes: [[-9, 7.5, -8, 8.5, 0.49], [-6, 6.1, -5, 7.1, 0.49], [-3, 5.4, -2, 6.4, 0.49], [-0.5, 5.2, 0.5, 6.2, 0.49],
      [2, 5.4, 3, 6.4, 0.49], [5, 6.1, 6, 7.1, 0.49], [8, 7.5, 9, 8.5, 0.49], [-2, 8, -1, 9, 0.49], [1, 8, 2, 9, 0.49]],
    keys: {
      "soft-left": { poly: butterfly ? [[-13, 46.5], [-9, 46], [-5.8, 47], [-5.7, 49.4], [-9.5, 48.3], [-13, 49]] : soft(-1), sign: "backslash", ink: "calc-print-sky" },
      "soft-right": { poly: butterfly ? [[13, 46.5], [9, 46], [5.8, 47], [5.7, 49.4], [9.5, 48.3], [13, 49]] : soft(1), sign: "slash", ink: "calc-print-sky" },
      send: call(-1), end: call(1),
    },
    nav: { kind: "rocker", at: [0, 54.4, 10, 10.8], r: 0.5, mat: "plastic-gloss", ink: "player-silver" },
    numbers, power: [11, 5.5], sides: [["left", "volume-up", 19, 6.5], ["left", "volume-down", 27, 6.5]],
  };
}

export const LATE_BARS: Readonly<Record<string, Candybar>> = {
  "nokia-1011": early,
  "nokia-8210": compact(false),
  "nokia-8250": compact(true),
};
