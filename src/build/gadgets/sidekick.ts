// Danger's Sidekicks (2002 to 2007): a wide handheld whose screen turns half a turn to uncover a keyboard, and the Slide's slides up. The lower body is read like a one-piece phone
// (candybar.ts), in the pixels of the photograph of the open phone named in data/drawn-from.json; the screen's half is measured on the same photograph.
// The depths, the backs and the travel of the keys are estimates. No marks are drawn.
import type { DeviceState } from "../../moving.ts";
import { SIDEKICK_PIVOTS } from "../../sidekick-moving.ts";
import { doorOf, type Doored, opens } from "../doors.ts";
import type { Material } from "../kit.ts";
import { moveAll, type Piece, place, type Point, sheet } from "../solid.ts";
import { candybar, type Candybar, type Cap } from "./candybar.ts";
import { plate } from "./flat-shell.ts";
import { body } from "./pocket-parts.ts";

interface Model {
  size: readonly [w: number, h: number];
  // the lower body's depth; the screen's half stands on it
  deep?: number;
  from: Candybar["from"];
  half: readonly Point[];
  shell: Material;
  panel: readonly [Material, readonly Point[]];
  cap: Material;
  ink: Material;
  other?: readonly [Material, Material, string];
  rows: NonNullable<Candybar["board"]>["rows"];
  key: readonly [w: number, h: number];
  sides: Readonly<Record<string, Cap>>;
  pad?: readonly [number, number, number, number];
  // the screen's half and its glass, open, in the photograph's pixels: the width, then the upper and lower edges
  lid: readonly [mat: Material, w: number, top: number, foot: number];
  // a screen that slides up instead of turning, and how far in mm
  slide?: number;
  // how thick the screen's half is
  thick?: number;
  glass: readonly [bezel: number, w: number, top: number, foot: number];
}

const rows = (xs: readonly (readonly [number, number])[], ys: readonly number[], foot: readonly number[]): Model["rows"] => [
  [ys[0], xs[0][0], xs[0][1], "1 2 3 4 5 6 7 8 9 0"],
  [ys[1], xs[1][0], xs[1][1], "q w e r t y u i o p"],
  [ys[2], xs[2][0], xs[2][1], "a s d f g h j k l delete"],
  [ys[3], xs[3][0], xs[3][1], "sym z x c v b n m period enter"],
  [ys[4], foot[0], foot[0], "shift"], [ys[4], foot[1], foot[1], "alt"], [ys[4], foot[2], foot[2], "at"], [ys[4], foot[3], foot[3], "space*2.8"], [ys[4], foot[4], foot[4], "comma"],
];

const hiptop: Model = {
  size: [114, 66], deep: 21, from: [250, 200, 445, 456],
  half: [[250, 200], [420, 202], [462, 222], [478, 300], [470, 390], [440, 430], [360, 444], [250, 447]],
  shell: "satin-grey", cap: "console-white", ink: "case-ink",
  panel: ["case-silver", [[250, 228], [380, 226], [430, 240], [436, 380], [400, 434], [250, 438]]],
  rows: rows([[121, 384], [103, 368], [118, 354], [130, 345]], [262, 297, 335, 376, 411], [116, 148, 181, 257, 332]),
  key: [28, 28],
  sides: {
    menu: { at: [50, 262, 40, 52], r: 0.3, sign: "menu", mat: "organiser-silver" },
    jump: { at: [46, 374, 40, 52], r: 0.5, sign: "dot", mat: "organiser-silver" },
    wheel: { at: [457, 298, 20, 58], r: 0.5, sign: "dash", mat: "case-ink" },
    back: { at: [458, 356, 34, 36], r: 0.3, sign: "c", mat: "organiser-silver" },
    ball: { at: [392, 388, 62, 62], r: 0.5, sign: "dot", mat: "console-white" },
  },
  lid: ["satin-grey", 334, 40, 240], glass: [14, 216, 54, 188],
};

const second: Model = {
  size: [130, 66], from: [250, 172, 378, 430],
  half: [[250, 172], [420, 172], [455, 184], [465, 240], [464, 318], [452, 362], [420, 375], [250, 378]],
  shell: "satin-grey", cap: "shell-graphite", ink: "calc-print-white",
  panel: ["case-black", [[250, 222], [393, 222], [396, 300], [386, 366], [250, 368]]],
  other: ["shell-graphite", "pilot-green", ""],
  rows: rows([[138, 356], [134, 352], [145, 362], [134, 358]], [240, 265, 293, 321, 350], [151, 177, 200, 248, 320]),
  key: [20, 17],
  sides: {
    menu: { at: [80, 205, 40, 30], r: 0.25, sign: "menu" },
    jump: { at: [72, 328, 40, 30], r: 0.25, sign: "dot" },
    cancel: { at: [420, 203, 42, 30], r: 0.25, sign: "c" },
    wheel: { at: [431, 266, 28, 66], r: 0.3, sign: "dash", mat: "case-ink" },
    done: { at: [428, 326, 40, 32], r: 0.25, sign: "enter" },
  },
  pad: [68, 268, 46, 56],
  lid: ["satin-grey", 286, 30, 228], glass: [22, 190, 70, 188],
};

const third: Model = {
  size: [130, 60], from: [205, 138, 310, 390],
  half: [[205, 138], [360, 138], [385, 150], [398, 190], [400, 250], [388, 292], [360, 306], [205, 309]],
  shell: "satin-grey", cap: "case-black", ink: "calc-print-white",
  panel: ["plastic-gloss", [[205, 190], [368, 190], [370, 250], [365, 306], [205, 308]]],
  other: ["pad-blue", "calc-print-white", "y u i h j k n m comma"],
  rows: rows([[124, 368], [123, 364], [132, 372], [122, 368]], [205, 228, 252, 277, 298], [146, 172, 197, 248, 318]),
  key: [20, 17],
  sides: {
    menu: { at: [62, 190, 34, 22], r: 0.4, sign: "menu" },
    jump: { at: [60, 262, 34, 24], r: 0.4, sign: "dot" },
    cancel: { at: [386, 186, 22, 26], r: 0.4, sign: "c" },
    ball: { at: [388, 218, 24, 24], r: 0.5, sign: "dot", mat: "console-white" },
    done: { at: [383, 263, 28, 28], r: 0.4, sign: "enter" },
  },
  pad: [40, 220, 46, 52],
  lid: ["plastic-gloss", 270, 20, 190], glass: [10, 200, 32, 140],
};

const lx: Model = {
  size: [130, 60], from: [250, 166, 363, 456],
  half: [[250, 166], [420, 166], [458, 176], [476, 220], [478, 300], [466, 342], [430, 360], [250, 363]],
  shell: "satin-navy", cap: "case-black", ink: "calc-print-white",
  panel: ["case-black", [[250, 212], [392, 212], [394, 300], [388, 352], [250, 355]]],
  other: ["disc-slate", "calc-print-white", "y u i h j k n m comma"],
  rows: rows([[133, 370], [129, 366], [140, 376], [126, 366]], [233, 258, 283, 309, 337], [145, 170, 197, 248, 328]),
  key: [20, 17],
  sides: {
    menu: { at: [68, 190, 36, 30], r: 0.2, sign: "menu" },
    jump: { at: [58, 313, 36, 30], r: 0.2, sign: "dot" },
    cancel: { at: [437, 190, 34, 34], r: 0.2, sign: "c" },
    send: { at: [434, 224, 34, 22], r: 0.3, sign: "send" },
    ball: { at: [443, 254, 26, 26], r: 0.5, sign: "dot", mat: "console-white" },
    end: { at: [434, 283, 34, 22], r: 0.3, sign: "end" },
    done: { at: [437, 316, 34, 30], r: 0.2, sign: "enter" },
  },
  pad: [57, 252, 46, 46],
  lid: ["satin-navy", 316, 14, 208], glass: [12, 240, 38, 176],
};

// 2009. The last one: plum metal, a wide black screen and grey round keys, the middle ones pink for the digits.
const lx2009: Model = {
  size: [130, 60], from: [512, 405, 842, 946],
  half: [[512, 405], [900, 408], [970, 430], [990, 620], [975, 800], [935, 838], [512, 845]],
  shell: "satin-plum", cap: "plastic-mid-grey", ink: "calc-print-white",
  panel: ["plastic-dove-grey", [[512, 533], [818, 536], [822, 745], [772, 815], [512, 818]]],
  other: ["jack-pink", "calc-print-white", "y u i h j k n m comma"],
  rows: rows([[264, 779], [244, 762], [261, 778], [244, 772]], [572, 625, 678, 732, 786], [294, 352, 411, 517, 679]),
  key: [42, 40],
  sides: {
    menu: { at: [104, 478, 58, 100], r: 0.2, sign: "menu" },
    jump: { at: [104, 770, 55, 78], r: 0.2, sign: "dot" },
    cancel: { at: [925, 478, 55, 76], r: 0.2, sign: "c" },
    send: { at: [930, 548, 54, 52], r: 0.2, sign: "send" },
    ball: { at: [933, 625, 62, 62], r: 0.5, sign: "dot", mat: "console-white" },
    end: { at: [930, 700, 54, 52], r: 0.2, sign: "end" },
    done: { at: [922, 772, 55, 78], r: 0.2, sign: "enter" },
  },
  pad: [90, 615, 86, 100],
  lid: ["satin-plum", 725, 80, 522], glass: [10, 660, 108, 496],
};

// 2007. The screen's half slides straight up over a blue keyboard.
const slider: Model = {
  size: [117, 61], deep: 17, from: [265, 159, 362, 390], slide: 40,
  half: [[265, 159], [430, 162], [455, 185], [461, 270], [452, 345], [425, 361], [265, 359]],
  shell: "plastic-gloss", cap: "case-black", ink: "calc-print-white",
  panel: ["satin-royal", [[265, 222], [396, 220], [399, 340], [380, 353], [265, 353]]],
  rows: rows([[174, 361], [168, 357], [180, 370], [168, 365]], [247, 268, 291, 312, 335], [183, 207, 226, 265, 312]),
  key: [17, 17],
  sides: {
    menu: { at: [104, 188, 28, 20], r: 0.3, sign: "menu" },
    jump: { at: [101, 321, 30, 30], r: 0.3, sign: "dot" },
    cancel: { at: [432, 186, 28, 26], r: 0.3, sign: "c" },
    send: { at: [433, 219, 26, 19], r: 0.3, sign: "send" },
    ball: { at: [434, 253, 30, 30], r: 0.5, sign: "dot", mat: "console-white" },
    end: { at: [435, 290, 26, 19], r: 0.3, sign: "end" },
    done: { at: [437, 323, 28, 26], r: 0.3, sign: "enter" },
  },
  lid: ["plastic-gloss", 270, 37, 215], glass: [8, 200, 58, 196],
};

// 2007 and 2008. The iD has the 3's half turn in a red case with a white screen half, the 2008 the LX's in lime; both keyboards follow those sisters.
const id: Model = { ...third, size: [130, 61], shell: "satin-red", lid: ["console-white", 270, 20, 190] };
const y2008: Model = { ...lx, size: [120, 57], shell: "satin-lime", lid: ["plastic-gloss", 316, 14, 208], thick: 3.8 };

// 2009. Motorola's Droid, drawn on its side as it is typed on: the screen slides up off flat square keys and a gold pad.
const droid: Model = {
  size: [115.8, 60], deep: 9, thick: 4, from: [366, 250, 586, 648], slide: 33,
  half: [[366, 250], [520, 250], [640, 251], [674, 252], [686, 258], [690, 268], [690, 290], [690, 417], [690, 544], [690, 566], [684, 578], [672, 584], [640, 585], [520, 586], [366, 586]],
  shell: "matte-black", cap: "case-black", ink: "calc-print-white",
  panel: ["plastic-gloss", [[366, 262], [520, 262], [640, 262], [664, 263], [671, 269], [672, 280], [672, 290], [672, 418], [672, 546], [672, 556], [671, 567], [664, 573], [640, 574], [520, 574], [366, 574]]],
  rows: [
    [447, 84, 512, "q w e r t y u i o p delete"],
    [482, 84, 512, "a s d f g h j k l slash enter"],
    [517, 84, 512, "shift z x c v b n m comma period shift-right"],
    [550, 132, 132, "alt"], [550, 174, 174, "sym"], [550, 214, 214, "at"], [550, 300, 300, "space*3"], [550, 385, 385, "slash"], [550, 428, 428, "enter"], [550, 470, 470, "alt"],
  ],
  key: [39, 31],
  sides: { gold: { at: [578, 490, 36, 56], r: 0.15, mat: "button-yellow" } },
  pad: [578, 490, 74, 94],
  lid: ["plastic-gloss", 615, 75, 396], glass: [10, 500, 108, 382],
};

function sidekick(key: keyof typeof SIDEKICK_PIVOTS | "sidekick-slide" | "motorola-droid", m: Model): (lay?: unknown, state?: DeviceState) => Doored {
  return (_lay, state) => {
    const [w, h] = m.size;
    const [, top, foot, wide] = m.from;
    const across = w / wide;
    const up = h / (foot - top);
    const deep = m.deep ?? 15;
    const base = candybar({
      coarse: 2.2, size: [w, deep, h], from: m.from, half: m.half, shell: m.shell, cap: m.cap, ink: m.ink, round: [1.6, 4],
      plates: [[m.panel[0], m.panel[1], 0.2]],
      keys: m.sides,
      nav: m.pad && { kind: "pad", at: m.pad, r: 0.3, mat: m.cap, ink: m.ink },
      board: { w: m.key[0], h: m.key[1], r: 0.4, mat: m.cap, ink: m.ink, other: m.other, print: 2.3, rows: m.rows, signs: { at: "letter", sym: "menu" } },
    });
    const face = deep / 2 - 1.15;
    const [mat, lw, lidTop, lidFoot] = m.lid;
    const [edge, gw, glassTop, glassFoot] = m.glass;
    const y = (v: number) => (foot - v) * up;
    const half = (lw * across) / 2;
    const g = (gw * across) / 2;
    const rim = plate(-half, y(lidFoot), half, y(lidTop), 5, 4);
    const over = face + 1.2 + (m.thick ?? 6.8);
    const slides = key === "sidekick-slide" || key === "motorola-droid";
    const lid: Piece[] = [
      body(mat, rim, face + 1.2, over, { front: 1, back: 0.4 }, place(), { weight: 1.1 }),
      sheet("plastic-gloss", plate(-g - edge * across, y(glassFoot) - edge * up, g + edge * across, y(glassTop) + edge * up, 3, 3), place(0, 0, over + 0.03), { tint: true, weight: 0.4 }),
      sheet("black-glass", plate(-g, y(glassFoot), g, y(glassTop), 0.6, 2), place(0, 0, over + 0.08), { tint: true, weight: 0.6 }),
    ];
    // measured open, built shut: half a turn about the pivot
    // a sliding screen is measured up and built down instead
    const shut = moveAll(slides ? place(0, -(m.slide ?? 0), 0) : place(0, 2 * SIDEKICK_PIVOTS[key], 0, 0, 0, 180), lid);
    const part = slides ? "slider" : "lid";
    if (!opens(state, part)) return { pieces: [...base.pieces, ...shut] };
    return { pieces: base.pieces, doors: [{ ...doorOf(key, part, state, { pieces: shut }), pressed: state?.pressed }] };
  };
}

export const SIDEKICK_GADGETS = {
  "sidekick-hiptop": sidekick("sidekick-hiptop", hiptop),
  "sidekick-color": sidekick("sidekick-color", { ...hiptop, shell: "satin-grey", lid: ["satin-grey", 334, 40, 240], panel: ["palm-silver", hiptop.panel[1]] }),
  "sidekick-ii": sidekick("sidekick-ii", second),
  "sidekick-3": sidekick("sidekick-3", third),
  "sidekick-lx": sidekick("sidekick-lx", lx),
  "sidekick-lx-2009": sidekick("sidekick-lx-2009", lx2009),
  "sidekick-slide": sidekick("sidekick-slide", slider),
  "sidekick-id": sidekick("sidekick-id", id),
  "sidekick-2008": sidekick("sidekick-2008", y2008),
  "motorola-droid": sidekick("motorola-droid", droid),
};
