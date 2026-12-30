// BlackBerrys, Treos, Palms and Motorola's first Pageboy (candybar.ts says how a row is read), each measured in the pixels of the photograph named in
// data/drawn-from.json. A case shared with a sister takes its row and changes what differs.
import type { Candybar } from "./candybar.ts";
import { SLAB_BARS } from "./candybar-slabs.ts";
import { TREO_BARS } from "./candybar-treo.ts";

/** The 7100 series' keys: two letters to a digit, and a narrow column at each side. */
const sureType = (x: readonly [number, number, number], y: readonly [number, number, number, number], w: number, h: number): Candybar["numbers"] => ({
  x, y, w, h, r: 0.25, abc: ["", "ER", "TY", "UI", "DF", "GH", "JK", "CV", "BN", "M"], letters: "beside", mat: "console-white", ink: "case-ink",
});
const sureSides = (left: number, right: number, y: readonly [number, number, number, number], w: number, h: number): NonNullable<Candybar["keys"]> => ({
  qw: { at: [left, y[0], w, h], r: 0.25, word: "QW" }, as: { at: [left, y[1], w, h], r: 0.25, word: "AS" }, zx: { at: [left, y[2], w, h], r: 0.25, word: "ZX" },
  shift: { at: [left, y[3], w, h], r: 0.25, sign: "shift" },
  op: { at: [right, y[0], w, h], r: 0.25, word: "OP" }, l: { at: [right, y[1], w, h], r: 0.25, word: "L" }, del: { at: [right, y[2], w, h], r: 0.25, word: "DEL" },
  enter: { at: [right, y[3], w, h], r: 0.25, sign: "enter" },
});

const palmIII = SLAB_BARS["palm-iiic"] as Candybar;
/** The Palm VII: the III's face in black, with the aerial that lifts at its right. */
const seven = (word: string): Candybar => ({ ...palmIII, size: [82.5, 19, 133.3], shell: "plastic-char", screen: "palm-lcd", word: [word, 232, 433, "calc-print-white", 110], antenna: [610, 26, 190, "matte-black"] });

export const HANDHELD_BARS: Readonly<Record<string, Candybar>> = {
  // 2002. 115 x 75 x 24 mm. Nextel's: a charcoal case with a silver face round a green screen, a stub aerial and a keyboard of oval keys.
  "blackberry-6510": {
    coarse: 2,
    size: [75, 24, 115],
    from: [362, 140, 668, 365],
    half: [[362, 140], [490, 143], [530, 160], [545, 200], [540, 420], [530, 520], [520, 610], [495, 648], [430, 665], [362, 668]],
    shell: "plastic-char",
    cap: "console-white",
    ink: "case-ink",
    plates: [["console-silver", [[362, 150], [452, 152], [508, 176], [534, 200], [528, 420], [505, 432], [362, 436]], 0.3]],
    window: ["plastic-gloss", [218, 212, 505, 418, 6]],
    lcd: [224, 219, 499, 400, 3],
    screen: "palm-lcd",
    holes: [[336, 166, 346, 184, 3], [357, 166, 367, 184, 3], [378, 166, 388, 184, 3]],
    word: ["BlackBerry", 362, 204, "case-ink", 92],
    board: {
      w: 29, h: 31, r: 0.5, bow: -6, mat: "console-white", ink: "case-ink", print: 2,
      rows: [
        [483, 212, 512, "q w e r t y u i o p"],
        [518, 214, 514, "a s d f g h j k l delete"],
        [553, 220, 510, "sym z x c v b n m period enter"],
        [590, 286, 286, "shift"],
        [589, 366, 366, "space*2.6"],
        [589, 440, 440, "alt*1.2"],
      ],
      signs: { sym: "dot" },
    },
    keys: {},
    antenna: [248, 28, 135, "matte-black"],
    sides: [["right", "jog", 245, 62]],
  },
  // 2004. 119 x 58 x 19 mm. A silver rim round a slate face, a colour screen in a white frame and the first two-letter keyboard.
  "blackberry-7100t": {
    coarse: 2,
    size: [58, 19, 119],
    from: [318, 40, 885, 500],
    half: [[318, 40], [470, 44], [540, 60], [566, 110], [568, 400], [562, 640], [540, 780], [470, 866], [318, 885]],
    shell: "console-silver",
    cap: "bezel-slate",
    ink: "calc-print-white",
    plates: [["bezel-slate", [[318, 62], [470, 66], [522, 84], [542, 130], [542, 620], [520, 700], [318, 720]], 0.2], ["console-white", [[318, 170], [510, 170], [516, 600], [318, 604]], 0.3], ["console-silver", [[318, 92], [404, 96], [392, 130], [318, 130]], 0.4]],
    window: ["plastic-gloss", [126, 224, 510, 582, 6]],
    lcd: [134, 232, 502, 574, 3],
    screen: "lit",
    word: ["BlackBerry", 318, 197, "case-ink", 150],
    numbers: sureType([232, 318, 404], [682, 724, 766, 808], 74, 34),
    keys: {
      send: { at: [150, 640, 76, 30], r: 0.25, sign: "send", ink: "pilot-green" },
      home: { at: [318, 644, 150, 34], r: 0.25, sign: "dot" },
      end: { at: [486, 640, 76, 30], r: 0.25, sign: "end", ink: "button-red" },
      ...sureSides(150, 486, [682, 724, 766, 808], 70, 34),
    },
    sides: [["right", "jog", 330, 110]],
  },
  // 2005. 115 x 56 x 18 mm. Silver sides on a black face, a tall screen, three keys under it and the two-letter keyboard.
  "blackberry-7130": {
    coarse: 2,
    size: [56, 18, 115],
    from: [238, 8, 892, 398],
    half: [[238, 8], [402, 14], [430, 40], [440, 100], [440, 800], [428, 870], [390, 890], [238, 892]],
    shell: "console-silver",
    cap: "case-black",
    ink: "calc-print-white",
    plates: [["matte-black", [[238, 14], [396, 18], [400, 70], [398, 860], [370, 886], [238, 888]], 0.3]],
    window: ["plastic-gloss", [58, 176, 398, 558, 8]],
    lcd: [66, 184, 390, 548, 4],
    screen: "lit",
    holes: [[190, 94, 290, 104, 4]],
    marks: [["led-power", [334, 44, 348, 70, 6]]],
    word: ["BlackBerry", 228, 138, "calc-print-white", 116],
    numbers: sureType([152, 228, 304], [655, 702, 749, 796], 72, 40),
    keys: {
      send: { at: [108, 601, 112, 28], r: 0.2, sign: "send", ink: "pilot-green" },
      home: { at: [228, 601, 76, 28], r: 0.2, sign: "dot" },
      end: { at: [350, 601, 108, 28], r: 0.2, sign: "end", ink: "button-red" },
      ...sureSides(82, 372, [655, 702, 749, 796], 68, 40),
    },
    sides: [["right", "volume-up", 130, 56], ["right", "volume-down", 200, 56], ["left", "key", 380, 70]],
  },
  // 2005. 110 x 69.5 x 19.5 mm. A broad slate blue body, a black face round a wide screen and a whole keyboard. Read from a photograph taken at a slant.
  "blackberry-8700": {
    coarse: 2,
    size: [69.5, 19.5, 110],
    from: [347, 0, 1100, 695],
    half: [[347, 0], [560, 10], [648, 58], [695, 180], [690, 700], [668, 965], [608, 1062], [500, 1095], [347, 1100]],
    shell: "satin-gunmetal",
    cap: "case-black",
    ink: "calc-print-white",
    plates: [["plastic-gloss", [[347, 36], [556, 46], [628, 90], [650, 180], [648, 680], [347, 690]], 0.3]],
    window: ["plastic-gloss", [90, 172, 604, 596, 8]],
    lcd: [106, 186, 588, 584, 4],
    screen: "lit",
    holes: [[296, 64, 398, 78, 6]],
    word: ["BlackBerry", 347, 130, "calc-print-white", 150],
    keys: {
      send: { at: [140, 648, 130, 40], r: 0.5, sign: "send", ink: "pilot-green" },
      menu: { at: [347, 650, 130, 30], r: 0.5, sign: "menu" },
      end: { at: [554, 648, 130, 40], r: 0.5, sign: "end", ink: "button-red" },
    },
    board: {
      w: 50, h: 46, r: 0.45, bow: -22, mat: "case-black", ink: "calc-print-white", print: 2.2,
      other: ["console-silver", "case-ink", "e r t d f g x c v"],
      rows: [
        [742, 82, 612, "q w e r t y u i o p"],
        [808, 82, 612, "a s d f g h j k l delete"],
        [874, 82, 612, "alt z x c v b n m period enter"],
        [940, 158, 158, "shift*1.4"],
        [942, 240, 240, "0"],
        [944, 347, 347, "space*3"],
        [942, 456, 456, "sym"],
        [940, 540, 540, "shift-right*1.4"],
      ],
      signs: { sym: "dot" },
    },
    sides: [["right", "jog", 300, 120], ["right", "key", 450, 70]],
  },
  // 2006. The Treo 700p's case with Windows Mobile's keys round the pad.
  "treo-700w": {
    ...(TREO_BARS["treo-700p"] as Candybar),
    shell: "plastic-char",
    keys: {
      "soft-left": { at: [342, 767, 110, 36], r: 0.4, turn: -6, sign: "dash" },
      "soft-right": { at: [638, 768, 112, 36], r: 0.4, turn: 6, sign: "dash" },
      send: { at: [303, 814, 58, 52], r: 0.3, turn: -10, sign: "send", ink: "pilot-green" },
      start: { at: [374, 829, 58, 52], r: 0.3, turn: -5, sign: "home" },
      ok: { at: [606, 830, 60, 52], r: 0.3, turn: 5, word: "OK" },
      end: { at: [678, 815, 58, 52], r: 0.3, turn: 10, sign: "end", ink: "button-red" },
    },
  },
  // 2007. The Treo 680's case without the stub: a silver face in a wine red shell.
  "treo-755p": {
    ...(TREO_BARS["treo-680"] as Candybar),
    size: [58, 21, 112],
    shell: "satin-wine",
    plates: [["alu", [[252, 158], [335, 160], [394, 170], [404, 200], [404, 590], [360, 608], [252, 612]], 0.3]],
    antenna: undefined,
  },
  // 2005. A small white Palm in a thin black rim: the screen over its writing strip, two buttons and a round pad.
  "palm-z22": {
    coarse: 2,
    size: [68, 15, 106],
    from: [414, 46, 1164, 746],
    half: [[414, 46], [640, 50], [724, 74], [772, 130], [784, 300], [778, 900], [762, 1062], [702, 1142], [600, 1163], [414, 1166]],
    shell: "console-white",
    rear: "matte-black",
    cap: "console-white",
    ink: "case-ink",
    window: ["plastic-gloss", [164, 170, 662, 848, 10]],
    lcd: [178, 182, 654, 660, 4],
    screen: "lit",
    word: ["palm", 414, 96, "case-silver", 104],
    keys: {
      home: { at: [212, 712, 56, 50], r: 0.3, sign: "home", mat: "plastic-gloss", ink: "calc-print-white" },
      menu: { at: [212, 795, 56, 50], r: 0.3, sign: "menu", mat: "plastic-gloss", ink: "calc-print-white" },
      apps: { at: [614, 712, 56, 50], r: 0.5, sign: "c", mat: "plastic-gloss", ink: "calc-print-white" },
      find: { at: [616, 795, 56, 50], r: 0.5, sign: "dot", mat: "plastic-gloss", ink: "calc-print-white" },
      calendar: { at: [215, 1024, 118, 76], r: 0.5, sign: "calendar" },
      contacts: { at: [614, 1024, 118, 76], r: 0.5, sign: "book" },
      power: { at: [86, 958, 22, 46], r: 0.4, mat: "pilot-green" },
    },
    nav: { kind: "pad", at: [416, 1022, 210, 172], r: 0.45, mat: "console-white", ink: "case-ink" },
  },
  "palm-vii": seven("Palm VII"),
  "palm-viix": seven("Palm VIIx"),
  // 2002. A steel blue Palm with a radio aerial and a keyboard of small round keys under a square screen.
  "tungsten-w": {
    coarse: 2,
    size: [78, 17, 137],
    from: [344, 352, 854, 334],
    half: [[344, 352], [490, 354], [508, 372], [511, 500], [507, 780], [492, 830], [432, 852], [344, 856]],
    shell: "satin-steel",
    cap: "console-white",
    ink: "case-ink",
    window: ["plastic-gloss", [213, 407, 473, 674, 6]],
    lcd: [224, 418, 462, 662, 3],
    screen: "lit",
    word: ["TUNGSTEN W", 436, 388, "calc-print-white", 80],
    board: {
      w: 20, h: 21, r: 0.5, mat: "console-white", ink: "case-ink", print: 1.7,
      rows: [
        [691, 217, 472, "q w e r t y u i o p"],
        [723, 217, 472, "a s d f g h j k l delete"],
        [754, 217, 472, "shift z x c v b n m period enter"],
        [787, 228, 228, "alt*1.8"],
        [787, 270, 270, "sym*1.5"],
        [787, 345, 345, "space*3.6"],
        [787, 414, 414, "comma*1.5"],
        [787, 455, 455, "at*1.5"],
      ],
      signs: { sym: "menu" },
    },
    keys: {
      calendar: { at: [239, 824, 30, 24], r: 0.5, sign: "calendar" },
      contacts: { at: [288, 832, 30, 24], r: 0.5, sign: "book" },
      todo: { at: [400, 832, 30, 24], r: 0.5, sign: "dash" },
      memo: { at: [448, 824, 30, 24], r: 0.5, sign: "letter" },
    },
    nav: { kind: "pad", at: [344, 830, 46, 44], r: 0.5, mat: "console-silver", ink: "case-ink" },
    antenna: [468, 36, 56, "matte-black"],
  },
  // 1970s. The first Pageboy: two sockets, a thumbwheel and a red button on a bright strip, the ribs it sounds through and a leather covered battery.
  "motorola-pageboy": {
    coarse: 2,
    size: [76, 28, 124],
    from: [488, 144, 1530, 853],
    half: [[488, 144], [800, 145], [850, 146], [904, 182], [910, 300], [915, 420], [905, 440], [860, 444], [859, 660], [857, 880], [848, 902], [846, 1200], [843, 1490], [828, 1528], [780, 1531], [488, 1532]],
    shell: "plastic-char",
    cap: "case-black",
    ink: "calc-print-white",
    plates: [["alu", [[488, 146], [848, 148], [876, 230], [868, 424], [488, 422]], 0.3], ["case-carbon", [[488, 900], [800, 902], [840, 904], [842, 930], [838, 1200], [834, 1480], [830, 1506], [800, 1512], [488, 1516]], 0.6]],
    holes: [[200, 172, 262, 214, 24], [318, 172, 380, 214, 24], [432, 166, 650, 226, 6], ...Array.from({ length: 17 }, (_, i): readonly [number, number, number, number, number] => [134 + i * 42, 440, 150 + i * 42, 872, 6])],
    word: ["MOTOROLA PAGEBOY", 488, 360, "case-ink", 660],
    keys: { call: { at: [750, 166, 76, 60], r: 0.5, mat: "button-red" } },
    antenna: [476, 200, 64, "alu"],
  },
};
