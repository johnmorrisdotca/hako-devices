// Phones with a part that moves over the face: the flips of the first Treos, the Kyocera QCP-6035 and the Ericssons, and the Palm Pre's sliding screen.
// The body under it is read like any one-piece phone (candybar.ts) from the photograph named in data/drawn-from.json; depths, hinges and what a shut
// part hides are estimates. No marks are drawn.
import { doorOf, type Making, opens } from "../doors.ts";
import type { Material } from "../kit.ts";
import { type Piece, place, type Point, roundRect, sheet, stud } from "../solid.ts";
import { candybar, type Candybar } from "./candybar.ts";
import { plate } from "./flat-shell.ts";
import { body } from "./pocket-parts.ts";
import { printed } from "./printed.ts";

/** A phone built from its row, with its moving part built shut over it. */
function lidded(key: string, row: Candybar, part: (front: number) => Piece[], door = "lid"): Making {
  return (_lay, state) => {
    const base = candybar(row);
    const cover = part(row.size[1] / 2);
    if (!opens(state, door)) return { pieces: [...base.pieces, ...cover] };
    return { pieces: base.pieces, doors: [{ ...doorOf(key, door, state, { pieces: cover }), pressed: state?.pressed }] };
  };
}

/** A key on a flip: a small raised pill with its figure. */
function flipKey(name: string, word: string, mat: Material, ink: Material, x: number, y: number, w: number, h: number, z: number): Piece[] {
  const press = { names: [name], travel: 0.4 };
  return [
    body(mat, plate(-w / 2, -h / 2, w / 2, h / 2, Math.min(w, h) / 2 - 0.05, 3), 0, 0.9, { front: 0.4 }, place(x, y, z), { weight: 0.4, press }),
    ...(word ? printed(ink, word, Math.min(2.6, h * 0.7), place(x, y, z + 0.94), { weight: 0.1 }).map((piece): Piece => ({ ...piece, press })) : []),
  ];
}

/** A flip: its plate, with a clear window left open through it, and the rod it turns on. */
function flip(mat: Material, shape: readonly Point[], z: number, window: Point[] | null, hinge: readonly [y: number, wide: number]): Piece[] {
  return [
    body(mat, shape, z + 0.2, z + 2.4, { front: 0.9, back: 0.3, holes: window ? [window] : [] }, place(), { weight: 1.1 }),
    body(mat, plate(-hinge[1] / 2, hinge[0] - 2, hinge[1] / 2, hinge[0] + 2, 1.9, 3), z - 1.6, z + 2.4, { front: 1.2, back: 0.4 }, place(), { weight: 0.6 }),
  ];
}

const treoBoard: Candybar["board"] = {
  w: 46, h: 42, r: 0.5, bow: -10, mat: "matte-black", ink: "calc-print-white", print: 1.9,
  rows: [
    [628, 80, 610, "q w e r t y u i o p"],
    [692, 80, 610, "a s d f g h j k l delete"],
    [756, 80, 610, "shift z x c v b n m period enter"],
    [820, 215, 215, "alt*1.3"],
    [820, 345, 345, "space*3"],
    [820, 475, 475, "sym*1.3"],
  ],
  signs: { sym: "menu" },
};

/** The first Treos in mm × 10: a square screen over a keyboard of round keys, four buttons and a rocker at the foot. */
const treo = (deep: number, tall: number, shell: Material, cap: Material, aerial = true): Candybar => ({
  coarse: 2,
  size: [69, deep, tall],
  from: [345, 0, 1040, 690],
  half: [[345, 0], [520, 8], [650, 40], [688, 150], [690, 300], [682, 700], [668, 900], [620, 990], [500, 1035], [345, 1040]],
  shell,
  cap,
  ink: "case-ink",
  window: ["plastic-gloss", [95, 90, 595, 560, 12]],
  lcd: [118, 112, 572, 538, 4],
  screen: "lit",
  board: treoBoard,
  keys: {
    calendar: { at: [92, 918, 76, 54], r: 0.5, turn: 14, sign: "calendar" },
    address: { at: [185, 958, 76, 54], r: 0.5, turn: 8, sign: "book" },
    mail: { at: [505, 958, 76, 54], r: 0.5, turn: -8, sign: "letter" },
    home: { at: [598, 918, 76, 54], r: 0.5, turn: -14, sign: "home" },
  },
  nav: { kind: "rocker", at: [345, 950, 116, 112], r: 0.5, mat: cap },
  antenna: aerial ? [580, 70, 140, "matte-black"] : undefined,
});

/** The Treo's flip, hinged at the head of the screen: it shuts over screen and keys and leaves the buttons bare. */
const treoFlip = (mat: Material, clear: boolean) => (front: number): Piece[] => [
  ...flip(mat, plate(-32.5, 17, 32.5, 101, 6, 4), front,
    clear ? plate(-28, 22, 28, 88, 3, 3) : plate(-24, 48, 24, 96, 2, 3), [101.5, 56]),
  ...printed("calc-print-white", "treo", 3.2, place(19, 101.5, front + 2.45), { weight: 0.15 }),
  sheet("hole", roundRect(8, 1.6, 0.8, 2), place(0, clear ? 94 : 99, front + 2.45), { weight: 0.3 }),
];

const kyocera: Candybar = {
  coarse: 2,
  size: [64, 19, 128],
  from: [372, 45, 455, 186],
  half: [[372, 45], [420, 48], [452, 66], [465, 110], [462, 300], [456, 420], [432, 452], [372, 455]],
  shell: "satin-gunmetal",
  cap: "matte-black",
  ink: "calc-print-white",
  window: ["plastic-gloss", [310, 134, 448, 342, 8]],
  lcd: [318, 142, 440, 262, 3],
  screen: "palm-lcd",
  marks: [["palm-lcd", [334, 268, 428, 332, 4]]],
  holes: [[362, 70, 388, 80, 4]],
  word: ["KYOCERA", 372, 104, "case-ink", 80],
  keys: {
    home: { at: [322, 284, 18, 18], r: 0.5, sign: "home" },
    menu: { at: [322, 318, 18, 18], r: 0.5, sign: "menu" },
    calc: { at: [440, 284, 18, 18], r: 0.5, sign: "dot" },
    find: { at: [440, 318, 18, 18], r: 0.5, sign: "book" },
    calendar: { at: [314, 372, 26, 28], r: 0.5, turn: 12, sign: "calendar" },
    phone: { at: [346, 379, 26, 28], r: 0.5, turn: 6, sign: "send" },
    todo: { at: [412, 379, 26, 28], r: 0.5, turn: -6, sign: "dash" },
    memo: { at: [444, 372, 26, 28], r: 0.5, turn: -12, sign: "letter" },
  },
  nav: { kind: "rocker", at: [379, 376, 30, 46], r: 0.5, mat: "matte-black" },
  antenna: [452, 22, 40, "matte-black"],
};

/** The Kyocera's flip carries its telephone keys and shuts over the lower half of the Palm screen. */
function kyoceraFlip(front: number): Piece[] {
  const k = (name: string, word: string, x: number, y: number, w = 10.5, h = 5) => flipKey(name, word, "matte-black", "calc-print-white", x, y, w, h, front + 2.4);
  return [
    ...flip("satin-gunmetal", plate(-27, 4, 27, 73, [8, 3, 3, 8], 4), front, null, [3, 44]),
    ...k("send", "talk", -15, 66.5), ...k("clear", "C", 0, 66.5), ...k("end", "end", 15, 66.5),
    ...["1", "2 abc", "3 def", "4 ghi", "5 jkl", "6 mno", "7 pqrs", "8 tuv", "9 wxyz", "*", "0", "#"].flatMap((word, i) =>
      k(word.split(" ")[0], word, ((i % 3) - 1) * 15, 59 - Math.floor(i / 3) * 7.2)),
    ...[-20, -10, 10, 20].flatMap((x, i) => k(["voice", "web", "mail", "speaker"][i], "", x, 27, 6.4, 6.4)),
  ];
}

const phoneKeys = (top: number, step: number, x: readonly [number, number, number], w: number, h: number): Candybar["numbers"] => ({
  x, y: [top, top + step, top + 2 * step, top + 3 * step], w, h, r: 0.5, letters: "beside",
});

const t28: Candybar = {
  coarse: 2,
  size: [49, 10, 97],
  from: [228, 190, 685, 245],
  half: [[228, 190], [322, 194], [345, 212], [350, 300], [346, 450], [338, 640], [322, 680], [228, 685]],
  shell: "pcb-black-blue",
  cap: "matte-black",
  ink: "calc-print-white",
  window: ["plastic-gloss", [122, 298, 334, 418, 34]],
  lcd: [132, 330, 306, 408, 4],
  screen: "palm-lcd",
  holes: [[196, 232, 206, 268, 5], [222, 236, 232, 272, 5], [248, 240, 258, 276, 5]],
  word: ["ERICSSON", 228, 314, "calc-print-white", 76],
  keys: {
    yes: { at: [152, 440, 74, 28], r: 0.5, turn: -14, word: "YES" },
    no: { at: [288, 446, 74, 28], r: 0.5, turn: 14, word: "NO" },
    up: { at: [166, 474, 40, 26], r: 0.5, turn: -20, sign: "left" },
    clear: { at: [218, 468, 40, 30], r: 0.5, sign: "c" },
    down: { at: [270, 482, 40, 26], r: 0.5, turn: 20, sign: "right" },
  },
  numbers: phoneKeys(505, 37, [138, 213, 290], 46, 26),
  antenna: [178, 60, 130, "matte-black"],
  sides: [["left", "volume-up", 250, 40]],
};

// The T18's keys are under its flip, laid out as the T28's are.
const t18: Candybar = {
  ...t28,
  size: [49, 21.6, 84],
  from: [452, 285, 1105, 477],
  half: [[452, 285], [640, 290], [684, 308], [690, 420], [688, 800], [682, 1040], [664, 1092], [620, 1105], [452, 1108]],
  shell: "satin-steel",
  window: ["plastic-gloss", [262, 494, 642, 612, 8]],
  lcd: [272, 504, 632, 602, 3],
  holes: [[356, 376, 368, 388, 6], [378, 368, 390, 380, 6], [400, 362, 412, 374, 6]],
  word: ["ERICSSON", 440, 470, "calc-print-white", 140],
  keys: {
    yes: { at: [300, 690, 130, 52], r: 0.5, turn: -14, word: "YES" },
    no: { at: [604, 690, 130, 52], r: 0.5, turn: 14, word: "NO" },
    up: { at: [332, 752, 72, 44], r: 0.5, turn: -20, sign: "left" },
    clear: { at: [452, 738, 72, 52], r: 0.5, sign: "c" },
    down: { at: [572, 752, 72, 44], r: 0.5, turn: 20, sign: "right" },
  },
  numbers: phoneKeys(812, 66, [305, 452, 599], 90, 46),
  antenna: [537, 76, 210, "matte-black"],
  sides: [["left", "volume-up", 470, 70]],
};
const t18Flip = (front: number): Piece[] => flip("satin-steel", plate(-23.8, 2.5, 23.8, 48, [3, 6, 6, 3], 4), front, null, [2.5, 30]);

/** The T28's flip: thin, hinged along the foot, shut over the keys with the screen left bare. */
const t28Flip = (front: number): Piece[] => [
  ...flip("pcb-black-blue", plate(-22.5, 4, 22.5, 50, [6, 3, 3, 6], 4), front, null, [3, 40]),
  ...printed("calc-print-white", "T28", 3, place(0, 3, front + 2.45), { weight: 0.15 }),
  ...[-1, 0, 1].map((i) => sheet("hole", roundRect(1.2, 4, 0.6, 2), place(i * 3, 9, front + 2.45), { weight: 0.3 })),
];

const t39: Candybar = {
  coarse: 2,
  size: [46, 15.5, 96],
  from: [230, 0, 960, 460],
  half: [[230, 0], [360, 10], [430, 60], [460, 190], [445, 500], [430, 850], [385, 945], [230, 960]],
  shell: "shell-blue",
  cap: "shell-blue",
  ink: "case-ink",
  plates: [["case-silver", [[230, 24], [356, 40], [424, 110], [436, 200], [424, 320], [230, 330]], 0.3]],
  window: ["plastic-gloss", [78, 116, 382, 308, 26]],
  lcd: [96, 134, 364, 292, 4],
  screen: "palm-lcd",
  holes: [[170, 50, 190, 80, 8], [220, 45, 240, 75, 8], [270, 50, 290, 80, 8]],
  word: ["ERICSSON", 230, 99, "case-ink", 150],
  keys: {
    yes: { at: [110, 400, 100, 52], r: 0.5, turn: -12, word: "YES" },
    no: { at: [350, 400, 100, 52], r: 0.5, turn: 12, word: "NO" },
    up: { at: [160, 468, 70, 40], r: 0.5, sign: "left" },
    clear: { at: [230, 444, 66, 48], r: 0.5, sign: "c" },
    down: { at: [300, 468, 70, 40], r: 0.5, sign: "right" },
  },
  numbers: phoneKeys(548, 90, [112, 230, 348], 88, 58),
  antenna: [378, 90, 140, "alu-dark"],
};

/** The T39's flip: the pale blue front with its notched head, shut over the keys. */
const t39Flip = (front: number): Piece[] => [
  ...flip("shell-blue", [[-21, 7], [-17, 3], [17, 3], [21, 7], [22, 55], [15, 60], [6, 63], [0, 58], [-6, 63], [-15, 60], [-22, 55]], front, null, [3, 36]),
  stud("case-ink", 2, 0.5, 0.2, place(0, 33, front + 2.4), { weight: 0.3 }, 16),
  ...[-1, 1].map((s) => sheet("hole", roundRect(1, 3, 0.5, 2), place(s * 2, 45, front + 2.45, 0, 0, s * -30), { weight: 0.3 })),
];

const r380: Candybar = {
  coarse: 2,
  size: [50, 22.4, 130],
  from: [250, 0, 1300, 500],
  half: [[250, 0], [420, 10], [478, 60], [500, 200], [495, 700], [485, 1150], [440, 1280], [250, 1300]],
  shell: "pcb-black-blue",
  cap: "matte-black",
  ink: "calc-print-white",
  window: ["plastic-gloss", [78, 200, 422, 1130, 20]],
  lcd: [98, 224, 402, 1104, 4],
  screen: "palm-lcd",
  holes: [[200, 80, 300, 100, 9]],
  word: ["ERICSSON", 250, 160, "calc-print-white", 190],
  keys: {},
  antenna: [400, 85, 150, "matte-black"],
  sides: [["left", "volume-up", 330, 90], ["left", "volume-down", 440, 90]],
};

/** The R380's flip is the whole telephone keypad, with a window for the head of the long screen. */
function r380Flip(front: number): Piece[] {
  const k = (name: string, word: string, x: number, y: number, w = 11, h = 6.4) => flipKey(name, word, "matte-black", "calc-print-white", x, y, w, h, front + 2.4);
  return [
    ...flip("pcb-black-blue", plate(-23, 8, 23, 112, [10, 4, 4, 10], 4), front, plate(-17, 86, 17, 108, 3, 3), [7, 40]),
    ...k("yes", "YES", -13, 76), ...k("no", "NO", 13, 76), ...k("up", "", 0, 79, 9, 5), ...k("down", "", 0, 70, 9, 5),
    ...["1", "2 abc", "3 def", "4 ghi", "5 jkl", "6 mno", "7 pqrs", "8 tuv", "9 wxyz", "*", "0", "#"].flatMap((word, i) =>
      k(word.split(" ")[0], word, ((i % 3) - 1) * 14, 60 - Math.floor(i / 3) * 11)),
  ];
}

const pre: Candybar = {
  coarse: 2,
  size: [59.5, 9.5, 101],
  from: [298, 0, 1010, 595],
  half: [[298, 0], [470, 12], [560, 70], [595, 220], [590, 780], [560, 930], [450, 1000], [298, 1010]],
  shell: "plastic-gloss",
  cap: "matte-black",
  ink: "calc-print-white",
  board: {
    w: 42, h: 40, r: 0.4, bow: 12, mat: "matte-black", ink: "calc-print-white", print: 1.8,
    other: ["button-yellow", "case-ink", "sym"],
    rows: [
      [748, 70, 526, "q w e r t y u i o p"],
      [805, 70, 526, "a s d f g h j k l delete"],
      [862, 70, 526, "sym z x c v b n m comma enter"],
      [919, 135, 135, "shift"],
      [919, 195, 195, "0"],
      [919, 300, 300, "space*3"],
      [919, 405, 405, "period"],
      [919, 468, 468, "alt*1.3"],
    ],
    signs: { sym: "dot" },
  },
  keys: {},
};

/** The Pre's screen half: a gloss black pebble that slides up off the keyboard. */
function preTop(front: number): Piece[] {
  const shape = plate(-29.5, 0.5, 29.5, 100.5, [20, 14, 14, 20], 6);
  const z = front + 0.4;
  return [
    body("plastic-gloss", shape, z, z + 6, { front: 2.6, back: 0.6 }, place(), { weight: 1.3 }),
    sheet("black-glass", roundRect(44, 66, 3, 4), place(0, 58, z + 6.05), { tint: true, weight: 0.6 }),
    sheet("hole", roundRect(11, 1.8, 0.9, 3), place(0, 96, z + 6.05), { weight: 0.4 }),
    stud("case-silver", 2.8, 0.9, 0.35, place(0, 12, z + 6), { weight: 0.5, press: { names: ["home"], travel: 0.4 } }, 20),
    ...printed("calc-print-white", "Palm", 3, place(-19, 93.5, z + 6.08), { weight: 0.15 }),
  ];
}

// 1989. Motorola's first MicroTAC: the earpiece in a dish, a dark window for the red figures, cream keys on a grey field and a flip hinged at the foot.
const microtac: Candybar = {
  coarse: 2,
  size: [58, 27.6, 141],
  from: [580, 540, 1110, 234],
  half: [[580, 540], [682, 541], [695, 556], [697, 760], [697, 1090], [686, 1108], [580, 1110]],
  shell: "matte-black",
  cap: "console-white",
  ink: "case-ink",
  plates: [["plastic-char", [[470, 690], [688, 690], [688, 790], [470, 790]], 0.15], ["case-black", [[540, 562], [600, 562], [632, 590], [632, 660], [600, 690], [540, 690], [508, 660], [508, 590]], 0.2], ["plastic-char", [[488, 830], [662, 830], [670, 1066], [490, 1066]], 0.2]],
  window: ["plastic-gloss", [478, 698, 680, 782, 6]],
  holes: [[552, 598, 562, 606, 3], [566, 598, 576, 606, 3], [580, 598, 590, 606, 3], [552, 614, 562, 622, 3], [566, 614, 576, 622, 3], [580, 614, 590, 622, 3], [552, 630, 562, 638, 3], [566, 630, 576, 638, 3], [580, 630, 590, 638, 3]],
  numbers: { x: [524, 579, 641], y: [851, 891, 930, 969], w: 46, h: 28, r: 0.5, letters: "beside", mat: "console-white", ink: "case-ink" },
  keys: {
    recall: { at: [512, 1010, 30, 28], r: 0.5, word: "MR" },
    store: { at: [556, 1010, 30, 28], r: 0.5, word: "M+" },
    clear: { at: [601, 1010, 30, 28], r: 0.5, word: "C" },
    send: { at: [647, 1011, 32, 32], r: 0.5, sign: "send", mat: "button-red", ink: "calc-print-white" },
    power: { at: [512, 1048, 30, 28], r: 0.5, sign: "power" },
    up: { at: [555, 1048, 30, 28], r: 0.5, sign: "up" },
    menu: { at: [599, 1048, 30, 28], r: 0.5, sign: "menu" },
    end: { at: [644, 1048, 30, 28], r: 0.5, sign: "end" },
  },
  antenna: [668, 42, 90, "matte-black"],
};

/** The MicroTAC's flip, whose name is read on its inner face as it hangs open. */
const microtacFlip = (front: number): Piece[] => [
  ...flip("matte-black", plate(-28, 3, 28, 72, [3, 7, 7, 3], 4), front, null, [3, 40]),
  ...printed("calc-print-white", "MOTOROLA", 4.2, place(0, 58, front + 0.16, 180), { weight: 0.15 }),
];

/** The Treo 180 is the 270 with a grey screen; the 180g has a writing area where the keyboard is. */
// the listed depth is over the shut flip, which stands 2.4 mm proud of the case
const treo180: Candybar = { ...treo(16, 109, "satin-gunmetal", "satin-gunmetal"), screen: "palm-lcd" };
const treo180g: Candybar = { ...treo180, board: undefined, plates: [["case-silver", [[345, 600], [588, 600], [588, 838], [345, 838]], 0.3], ["palm-lcd", [[345, 620], [568, 620], [568, 818], [345, 818]], 0.4]] };

export const LID_BAR_GADGETS: Record<string, Making> = {
  "treo-180": lidded("treo-180", treo180, treoFlip("satin-gunmetal", true)),
  "treo-180g": lidded("treo-180g", treo180g, treoFlip("satin-gunmetal", true)),
  "treo-270": lidded("treo-270", treo(18, 104, "satin-gunmetal", "satin-gunmetal"), treoFlip("satin-gunmetal", false)),
  "treo-300": lidded("treo-300", treo(18, 104, "case-silver", "case-silver"), treoFlip("case-silver", false)),
  "treo-90": lidded("treo-90", treo(14, 108, "case-silver", "console-silver", false), treoFlip("case-dusk", true)),
  "kyocera-qcp-6035": lidded("kyocera-qcp-6035", kyocera, kyoceraFlip),
  "ericsson-t18": lidded("ericsson-t18", t18, t18Flip),
  "ericsson-t28": lidded("ericsson-t28", t28, t28Flip),
  "ericsson-t39": lidded("ericsson-t39", t39, t39Flip),
  "ericsson-r380": lidded("ericsson-r380", r380, r380Flip),
  "palm-pre": lidded("palm-pre", pre, preTop, "slider"),
  microtac: lidded("microtac", microtac, microtacFlip),
};
