import { bar, circle, dots, facing, grid, type Piece, place, sheet } from "../solid.ts";
import type { Candybar, Cap, Numbers } from "./candybar.ts";
import { flashBack, flashCover, musicBack, silverBack, slidingBack, slidingCover } from "./phone-cameras.ts";

const glass = { compact: true, blind: true, screen: "black-glass", coarse: 1.5 } as const;
const digits = {
  x: [-12, 0, 12], symbols: "phone", fine: true, print: 2.4, high: 0.8,
  abc: ["", "", "ABC", "DEF", "GHI", "JKL", "MNO", "PQRS", "TUV", "WXYZ"],
} as const;
const shortcut: Cap["says"] = [{
  lines: [[[-1.4, 0.6], [0.4, 0.6], [0.4, -0.7], [-1.4, -0.7], [-1.4, 0.6]], [[-0.6, -0.1], [1.3, 1.2]], [[0.25, 1.2], [1.3, 1.2], [1.3, 0.2]]],
  thick: 0.24,
}];
const stick = { kind: "stick", click: true, mat: "player-mirror", mid: "alu-dark" } as const;

const silver: Candybar = {
  ...glass,
  size: [46.5, 19.5, 99], from: [0, 0, 99, 46.5], rearRise: 1.6,
  half: [[0, 0], [13, 0.4], [19.6, 2.1], [22.4, 6.3], [23.25, 14], [23.25, 81], [22.4, 92.5], [19, 97.4], [11, 98.7], [0, 99]],
  shell: "player-silver", rear: "calc-steel", cap: "player-plate", ink: "case-ink", round: [2, 2.8],
  plates: [["calc-steel", [[0, 1.6], [13, 2], [18.6, 3.5], [20.2, 7], [20.2, 53], [19, 56], [8, 56], [5, 57.1], [0, 58]], 0.38]],
  window: ["shell-midnight-green", [-18.1, 12.4, 18.1, 52.6, 1.1]],
  lcd: [-16.4, 14, 16.4, 51.1, 0.65],
  trim: [
    ["steel", [-10.8, 1.8, 10.8, 5.6, 1.7], 0.5],
    ["plastic-char", [-19.4, 52.9, 19.4, 64.1, 2.2], 0.45],
    ["player-mirror", [-7.3, 51.3, 7.3, 65.9, 7.3], 0.72],
    ["alu-dark", [-5.4, 53.2, 5.4, 64, 5.4], 0.84],
    ["plastic-char", [-17.9, 65.6, -6.4, 93.6, 1.8], 0.22],
    ["plastic-char", [-5.7, 65.6, 5.7, 93.6, 1.8], 0.22],
    ["plastic-char", [6.4, 65.6, 17.9, 93.6, 1.8], 0.22],
    ["alu-dark", [-13.6, 94, 13.6, 98.1, 1.25], 0.37],
  ],
  holes: [[-9.7, 2.5, 9.7, 4.6, 1]],
  keys: {
    "soft-left": { at: [-13.4, 55.9, 10.6, 5.1], sign: "dash", high: 0.72 },
    "soft-right": { at: [13.4, 55.9, 10.6, 5.1], sign: "dash", high: 0.72 },
    back: { at: [-13.4, 61.3, 10.6, 5.1], sign: "back", high: 0.72 },
    c: { at: [13.4, 61.3, 10.6, 5.1], sign: "c", high: 0.72 },
  },
  nav: { ...stick, at: [0, 58.6, 6.6, 6.6] },
  numbers: { ...digits, x: [-12.1, 0, 12.1], y: [69.2, 76.1, 83, 89.9], w: 10.8, h: 6.5, r: 0.21, mat: "player-key", stripe: "glass-frost" },
  sides: [["left", "camera", 26, 9], ["right", "volume-up", 17, 6.6], ["right", "volume-down", 24, 6.6]],
  fittings: silverBack,
};

function slider(pale: boolean): Candybar {
  const keys = pale ? "player-white" : "plastic-charcoal";
  const accent = pale ? "player-orange" : "plastic-gloss";
  return {
    ...glass,
    size: [46, 20.5, 100], from: [0, 0, 100, 46], rearRise: 2.35,
    half: [[0, 0], [15, 0.5], [20.5, 1.9], [22.5, 4.1], [23, 9], [23, 88], [22.1, 95], [19.6, 97.9], [11, 99.6], [0, 100]],
    shell: pale ? "player-white" : "shell-graphite", rear: pale ? "shell-orange" : "alu-dark", cap: keys,
    ink: pale ? "case-ink" : "calc-print-white", round: [1.65, 2.3],
    plates: [[pale ? "console-white" : "plastic-gloss", [[0, 1.3], [15, 1.9], [19.4, 3.4], [20.2, 6], [20.2, 49.3], [19.2, 51.7], [16.3, 52.4], [0, 52.4]], 0.32]],
    lcd: [-16.1, 10.3, 16.1, 45.5, 0.55], window: [pale ? "alu-dark" : "plastic-black", [-17.6, 9.1, 17.6, 46.6, 1.1]],
    trim: [
      ["plastic-black", [-20, 46.9, 20, 52.4, 1.2], 0.41],
      ["plastic-black", [-17.1, 53.4, -9, 59.3, 1.3], 0.22],
      ["plastic-black", [9, 53.4, 17.1, 59.3, 1.3], 0.22],
      ["plastic-black", [-18.6, 60.1, 18.6, 88.9, 2], 0.22],
      ["plastic-black", [-7, 48.3, 7, 62.3, 7], 0.49],
      ["player-mirror", [-4.9, 50.4, 4.9, 60.2, 4.9], 0.73],
      ["alu-dark", [-3.7, 51.6, 3.7, 59, 3.7], 0.8],
      [pale ? "shell-orange" : "plastic-grey", [-10.3, 89.5, 10.3, 98.2, 1.2], 0.34],
    ],
    holes: [[-3.8, 2.7, -2, 4.5, 0.9], [-0.9, 2.7, 0.9, 4.5, 0.9], [2, 2.7, 3.8, 4.5, 0.9]],
    keys: {
      "soft-left": { at: [-13.1, 49.7, 12.7, 4.8], r: 0.14, sign: "dash", mat: accent, ink: "calc-print-white", high: 0.75 },
      "soft-right": { at: [13.1, 49.7, 12.7, 4.8], r: 0.14, sign: "dash", mat: accent, ink: "calc-print-white", high: 0.75 },
      menu: {
        poly: [[-6.3, 47.4], [-5.8, 47.1], [5.8, 47.1], [6.3, 47.4], [6.3, 51.2], [5.6, 51.1], [3.3, 49.4], [0, 48.7], [-3.3, 49.4], [-5.6, 51.1], [-6.3, 51.2]],
        says: shortcut, mat: accent, ink: "calc-print-white", high: 0.73,
      },
      back: { at: [-13, 56.35, 7.4, 5.1], sign: "back", r: 0.2, high: 0.82 },
      c: { at: [13, 56.35, 7.4, 5.1], sign: "c", r: 0.2, high: 0.82 },
    },
    nav: { ...stick, at: [0, 55.3, 4.6, 4.6] },
    numbers: {
      ...digits, x: [-12.25, 0, 12.25], y: [63.9, 71, 78.1, 85.2], w: 11.85, h: 6.7, r: 0.11, stripe: pale ? "steel" : "glass-frost",
      firstMiddle: [[-5.9, 61], [-5.2, 60.6], [-3, 62], [0, 62.6], [3, 62], [5.2, 60.6], [5.9, 61], [5.9, 66.7], [5.4, 67.2], [-5.4, 67.2], [-5.9, 66.7]],
    },
    power: [10, 4.5, true],
    sides: [["left", "music", 22, 5.7], ["right", "volume-up", 21, 7], ["right", "volume-down", 28.3, 7], ["right", "camera", 79, 10.5]],
    fittings: (rear) => slidingBack(rear, pale),
    shutter: (rear) => slidingCover(rear, pale),
  };
}

function flashFittings(rear: number): Piece[] {
  return [
    ...flashBack(rear),
    bar("steel", 10, 89, 0.42, 0.2, facing.right(23.46, 55, 0), { only: "mesh" }, 1),
    bar("plastic-char", 8.7, 86.6, 0.42, 0.2, facing.right(23.58, 55, 0), { only: "mesh" }, 1),
    bar("plastic-black", 3.6, 18.5, 0.32, 0.15, facing.right(23.68, 77.55, 0), { only: "mesh" }, 1),
    bar("plastic-black", 3.6, 9.6, 0.32, 0.15, facing.right(23.68, 13, 0), { only: "mesh" }, 1),
    bar("alu-dark", 4.4, 12.4, 0.94, 0.43, facing.right(23.75, 42.5, 0), { plain: true }, 1),
    sheet("hole", circle(0.68, 10), facing.right(23.8, 66, 0), { only: "mesh" }),
    sheet("hole", circle(0.79, 12), facing.top(-2.6, 106, 0), { weight: 0.35 }),
  ];
}

const flash: Candybar = {
  ...glass,
  size: [47, 20, 106], from: [0, 0, 106, 47], rearRise: 2.35,
  half: [[0, 0], [17.5, 0.6], [21.6, 1.4], [23.3, 3.3], [23.5, 8], [23.5, 96], [23.2, 102], [21.3, 104.6], [15, 105.7], [0, 106]],
  shell: "plastic-black", rear: "plastic-charcoal", cap: "plastic-grey", ink: "calc-print-white", round: [1.75, 1.85],
  plates: [["plastic-gloss", [[0, 10.2], [15.6, 10.6], [17.8, 12], [18.2, 15.4], [18.2, 59.2], [17.5, 61.9], [0, 62.2]], 0.37]],
  window: ["steel", [-15.95, 14.1, 15.95, 56.2, 1.6]], lcd: [-15.4, 14.65, 15.4, 55.65, 1.25],
  trim: [
    ["alu-dark", [-9.1, 4.2, 9.1, 8.4, 2], 0.4],
    ["plastic-char", [-9.9, 56.6, 9.9, 62.1, 1.25], 0.65],
    ["plastic-black", [-18.2, 60.8, 18.2, 71.9, 1.8], 0.31],
    ["plastic-charcoal", [-8.4, 60.5, 8.4, 72.1, 4.6], 0.44],
    ["plastic-black", [-17.5, 72.4, 17.5, 100.1, 1.8], 0.23],
  ],
  marks: [["black-glass", [4.4, 4.5, 8, 8.1, 1.8]]],
  keys: {
    "game-left": { at: [-14.7, 6.4, 5.4, 1.7], r: 0.46, mat: "plastic-gloss", high: 0.62, sign: "dash", ink: "alu-dark" },
    "game-right": { at: [14.7, 6.4, 5.4, 1.7], r: 0.46, mat: "plastic-gloss", high: 0.62, sign: "dash", ink: "alu-dark" },
    "soft-left": { at: [-12.3, 62.8, 9.8, 3.8], sign: "dash", r: 0.13, high: 0.73 },
    "soft-right": { at: [12.3, 62.8, 9.8, 3.8], sign: "dash", r: 0.13, high: 0.73 },
    back: { at: [-11.2, 68, 6.9, 5.8], sign: "back", r: 0.19, high: 0.73 },
    c: { at: [11.2, 68, 6.9, 5.8], sign: "c", r: 0.19, high: 0.73 },
    music: { at: [-16.2, 67.3, 3.1, 5.2], r: 0.18, high: 0.85, says: [{ lines: [[[-1, -0.7], [-1, 0.35], [-0.55, 0.9], [0.55, 0.9], [1, 0.35], [1, -0.7]], [[-0.65, -0.75], [-0.65, 0]], [[0.65, -0.75], [0.65, 0]]], thick: 0.25 }] },
    menu: { at: [16.2, 67.3, 3.1, 5.2], r: 0.18, high: 0.85, says: shortcut },
  },
  nav: { kind: "pad", at: [0, 66.4, 15.4, 10.8], r: 0.4, mat: "plastic-graphite", mid: "player-mirror", centre: 0.36 },
  numbers: { ...digits, x: [-11.45, 0, 11.45], y: [75.9, 82.8, 89.7, 96.6], w: 11.1, h: 6.5, r: 0.16, mat: "plastic-charcoal" },
  power: [11.6, 4.8, true],
  sides: [["right", "volume-up", 24.5, 8.5], ["right", "volume-down", 33.4, 8.5], ["right", "camera", 78.5, 8.7], ["right", "focus", 93, 8.5]],
  fittings: (rear) => [
    ...flashFittings(rear),
    dots("hole", 0.26, grid(20, 4, 0.82, 0.78, { stagger: true, keep: (x, y) => Math.hypot(x - 6.2, y) > 1.85 }), place(0, 99.7, 8.85), { seg: 6, only: "mesh" }),
  ],
  shutter: flashCover,
};

const musicKeys: Numbers = { ...digits, x: [-12.25, 0, 12.25], y: [71.2, 77, 82.8, 88.6], w: 10.6, h: 4.2, r: 0.49, print: 2.25, high: 0.79 };

const music: Candybar = {
  ...glass,
  size: [46, 19.5, 100], from: [0, 0, 100, 46], rearRise: 1.15,
  half: [[0, 0], [13.7, 0.5], [20.5, 1.9], [22.5, 3.7], [23, 8], [23, 91], [22.6, 96], [19.8, 98.1], [12, 99.6], [0, 100]],
  shell: "plastic-char", rear: "shell-dark-blue", cap: "plastic-graphite", ink: "calc-print-white", round: [1.9, 2.1],
  plates: [
    ["glass-navy", [[0, 4.7], [4.8, 3.1], [12.8, 3.3], [17.6, 4.4], [19, 7.7], [19.1, 48.7], [18.4, 52], [16, 53.7], [0, 54.1]], 0.4],
    ["plastic-gloss", [[0, 91.8], [7.5, 92.6], [11.1, 94.1], [11.8, 96.1], [11.5, 98.7], [0, 99]], 0.27],
  ],
  window: ["phone-navy", [-16.3, 8.6, 16.3, 48.5, 0.8]], lcd: [-15.8, 9.15, 15.8, 48, 0.55],
  holes: [[-4.6, 3.1, 4.6, 4.4, 0.6]],
  marks: [["plastic-char", [9, 3.6, 10.7, 5.3, 0.85]]],
  trim: [
    ["plastic-gloss", [-20.9, 52.5, -7.1, 66.3, 6.9], 0.32],
    ["plastic-gloss", [7.1, 52.5, 20.9, 66.3, 6.9], 0.32],
    ["plastic-charcoal", [-9.2, 50.2, 9.2, 68.6, 9.2], 0.57],
    ["player-mirror", [-7.6, 51.8, 7.6, 67, 7.6], 0.66],
  ],
  keys: {
    "soft-left": { poly: [[-17.8, 54.8], [-16.2, 53.6], [-13, 53.2], [-10.1, 54.6], [-9.2, 56.1], [-9.5, 58.8], [-15, 59], [-16.2, 56.5]], sign: "dash", mat: "plastic-black", high: 0.74 },
    "soft-right": { poly: [[17.8, 54.8], [16.2, 53.6], [13, 53.2], [10.1, 54.6], [9.2, 56.1], [9.5, 58.8], [15, 59], [16.2, 56.5]], sign: "dash", mat: "plastic-black", high: 0.74 },
    back: { poly: [[-17.8, 64], [-16.2, 65.2], [-13, 65.6], [-10.1, 64.2], [-9.2, 62.7], [-9.5, 60], [-15, 59.8], [-16.2, 62.3]], sign: "back", mat: "plastic-black", high: 0.74 },
    c: { poly: [[17.8, 64], [16.2, 65.2], [13, 65.6], [10.1, 64.2], [9.2, 62.7], [9.5, 60], [15, 59.8], [16.2, 62.3]], sign: "c", mat: "plastic-black", high: 0.74 },
    music: { poly: [[-19.1, 55.2], [-20.4, 57.3], [-20.6, 59.4], [-20.4, 61.5], [-19.1, 63.6], [-16.9, 62.4], [-15.7, 59.4], [-16.9, 56.4]], mat: "shell-orange", high: 0.92 },
    menu: { poly: [[19.1, 55.2], [20.4, 57.3], [20.6, 59.4], [20.4, 61.5], [19.1, 63.6], [16.9, 62.4], [15.7, 59.4], [16.9, 56.4]], mat: "shell-orange", high: 0.92, says: [{ lines: [[[-1.1, 1.1], [1.1, -1.1]], [[-1.1, -1.1], [1.1, 1.1]]], thick: 0.35 }] },
  },
  nav: { kind: "pad", at: [0, 59.4, 14.2, 14.2], mat: "steel", mid: "player-mirror", centre: 0.38, ink: "alu-dark", media: true },
  numbers: musicKeys,
  sides: [["left", "music-control", 17, 5.4], ["right", "volume-up", 18, 6.5], ["right", "volume-down", 25, 6.5], ["right", "camera", 64, 8.4]],
  fittings: musicBack,
};

export const CAMERA_BARS: Readonly<Record<string, Candybar>> = {
  "sony-ericsson-k700": silver,
  "sony-ericsson-k750": slider(false),
  "sony-ericsson-w800": slider(true),
  "sony-ericsson-k800": flash,
  "sony-ericsson-w810": music,
};
