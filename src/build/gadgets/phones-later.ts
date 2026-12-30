// Siemens's, Sony Ericsson's, HTC's, Samsung's and Google's telephones, drawn from photographs. Sliding and folding ones are drawn open.
import { type Gadget, type Piece, place, stud, wire } from "../solid.ts";
import { faced } from "./consoles-nine.ts";
import { back, front } from "./consoles-later.ts";
import { printed } from "./printed.ts";
import { halfOf, shot, slabbed } from "./phone-halves.ts";

/** Forty letters are too many for a drawing: those of this ink are in the model only. */
const modelled = (pieces: readonly Piece[], ink: string): Piece[] => pieces.map((piece) => (piece.is !== "lit" && piece.mat === ink ? { ...piece, only: "mesh" as const } : piece));

export function siemensS10(): Gadget {
  const phone = shot([46, 22, 147], [480, 232, 1380, 360], 40, "shell-slate", {
    cap: "console-night", ink: "calc-print-white",
    plates: [["plastic-gloss", [[480, 408], [655, 412], [652, 740], [630, 778], [480, 780]], 0.5], ["plastic-gloss", [[480, 270], [540, 282], [572, 340], [560, 400], [480, 412]], 0.8]],
    lcd: [356, 501, 600, 710, 16], screen: "lcd-olive",
    holes: [0, 1, 2, 3, 4].map((i): [number, number, number, number, number] => [438 + i * 19, 328, 446 + i * 19, 394, 4]),
    keys: {
      "soft-left": { at: [407, 782, 117, 41], r: 0.5, sign: "dot" }, "soft-right": { at: [554, 782, 117, 41], r: 0.5, sign: "dot" },
      book: { at: [393, 849, 79, 51], r: 0.5, sign: "book" }, menu: { at: [563, 849, 79, 51], r: 0.5, sign: "menu" },
      end: { at: [395, 935, 100, 58], r: 0.5, sign: "end" }, send: { at: [563, 935, 100, 58], r: 0.5, sign: "send" },
    },
    numbers: { x: [376, 480, 582], y: [1014, 1088, 1161, 1237], w: 82, h: 55, r: 0.5, letters: "under", print: 2.4 },
    antenna: [615, 62, 184, "plastic-black"],
    sides: [["left", "volume-up", 420, 80], ["left", "volume-down", 530, 40]],
  });
  return { pieces: [...phone.at(), ...phone.says("button-blue", "SIEMENS", 3, 482, 474, 0.55), ...phone.says("console-grey", "S10 D", 2.2, 480, 849, 0.05)] };
}

export function siemensS35(): Gadget {
  const phone = shot([46, 20, 118], [479, 12, 1260, 508], 185, "shell-graphite", {
    cap: "console-slate", ink: "calc-print-white",
    plates: [["case-silver", [[479, 36], [560, 50], [640, 110], [690, 230], [696, 700], [680, 1100], [640, 1200], [560, 1240], [479, 1246]], 0.6]],
    lcd: [307, 320, 637, 595, 22], screen: "lcd-grey",
    keys: {
      "soft-left": { at: [371, 679, 168, 43], r: 0.4, sign: "dot" }, "soft-right": { at: [592, 672, 168, 43], r: 0.4, sign: "dot" },
      book: { at: [340, 782, 80, 74], r: 0.5, sign: "book" }, send: { at: [487, 776, 98, 94], r: 0.5, sign: "send" }, end: { at: [630, 771, 80, 74], r: 0.5, sign: "end" },
    },
    numbers: { x: [360, 492, 620], y: [878, 954, 1031, 1101], w: 107, h: 53, r: 0.5, drop: -5, print: 2.4 },
    sides: [["left", "volume-up", 480, 90], ["left", "volume-down", 580, 60]],
  }, 130);
  const ear = Array.from({ length: 33 }, (_, i): [number, number, number] => {
    const a = (i / 32) * 2 * Math.PI;
    return [8 * Math.cos(a), 118 - 12 + 8 * Math.sin(a), 10 - 0.3];
  });
  return { pieces: [...phone.at(), wire("console-grey", ear, 0.6, {}, 8), ...phone.says("case-ink", "SIEMENS", 3.4, 466, 255, 0.65), ...phone.says("case-ink", "S 35", 2.6, 481, 630, 0.65)] };
}

export function siemensSk65(): Gadget {
  const phone = shot([45, 17, 117], [256, 9, 497, 188], 34, "shell-graphite", {
    cap: "console-night", ink: "calc-print-white",
    plates: [["plastic-gloss", [[256, 17], [320, 18], [338, 28], [342, 60], [342, 460], [332, 482], [300, 490], [256, 492]], 0.3]],
    lcd: [195, 121, 322, 292, 3], screen: "lit",
    holes: [[232, 24, 282, 32, 3], [242, 58, 272, 64, 2]],
    keys: {
      send: { at: [202, 342, 14, 45], r: 0.3, sign: "send", ink: "calc-print-leaf" }, end: { at: [315, 342, 14, 45], r: 0.3, sign: "end" },
    },
    nav: { kind: "pad", at: [259, 349, 70, 56], r: 0.3, mat: "plastic-gloss", ink: "calc-print-white" },
    numbers: { x: [199, 259, 318], y: [399, 421, 443, 466], w: 55, h: 20, r: 0.3, drop: -13, print: 1.8 },
  });
  // the keyboard swivelled across behind it, a wing to each side
  const wings = shot([115, 8, 45], [256, 159, 347, 479], 50, "case-silver", {
    cap: "console-night", ink: "calc-print-red", blind: true, compact: true, coarse: 2.6,
    plates: [["plastic-gloss", [[256, 168], [470, 168], [486, 200], [480, 325], [450, 338], [256, 340]], 0.25]],
    board: { w: 26, h: 26, r: 0.2, print: 1.8, rows: [[190, 49, 155, "q w e r t"], [226, 39, 145, "a s d f g"], [269, 39, 140, "z x c v b"], [312, 49, 88, "shift alt"], [190, 357, 460, "y u i o p"], [226, 364, 464, "h j k l comma"], [269, 370, 461, "n m question period delete"], [312, 411, 453, "fn enter"]] },
  });
  return { pieces: [...modelled(wings.at((497 - 347) * (117 / 488), -7), "calc-print-red"), ...phone.at(0, 4.6), ...phone.says("console-mist", "SIEMENS", 3.4, 259, 86, 0.35), ...phone.says("console-grey", "SK65", 2, 259, 305, 0.35)] };
}

export function siemensSl55(): Gadget {
  const phone = shot([45, 14, 72], [483, 95, 872, 493], 150, "case-silver", {
    cap: "swan-wine", ink: "calc-print-white", blind: true,
    plates: [["swan-wine", [[483, 108], [550, 115], [620, 160], [665, 260], [687, 420], [672, 580], [620, 660], [560, 700], [483, 712]], 0.5]],
    lcd: [305, 256, 660, 498, 14], screen: "lcd-grey",
    holes: [[438, 130, 530, 142, 6], [430, 156, 540, 170, 7]],
    keys: { send: { at: [368, 728, 110, 42], r: 0.5, turn: 32, sign: "send", mat: "alu", ink: "case-ink" }, end: { at: [600, 718, 110, 42], r: 0.5, turn: -32, sign: "end", mat: "alu", ink: "case-ink" } },
    nav: { kind: "pad", at: [485, 672, 168, 116], r: 0.5 },
  }, 190);
  const pad = shot([44, 9, 74], [486, 396, 1192, 527], 130, "case-silver", {
    cap: "swan-wine", ink: "calc-print-white",
    numbers: { x: [359, 489, 618], y: [926, 995, 1076, 1155], w: 125, h: 64, r: 0.3, drop: -23, print: 2.4 },
  }, 160);
  const low = (1192 - 872) * (72 / 777);
  return { pieces: [...pad.at(0, -5), ...phone.at(low, 6.5), ...phone.says("console-white", "SIEMENS", 3, 476, 220, 0.55), ...phone.says("console-white", "SL55", 2.8, 484, 525, 0.55)] };
}

export function siemensSx1(): Gadget {
  const side = (names: readonly string[], x: number, turn: number) => Object.fromEntries(names.map((name, i) => [name, {
    at: [x, [300, 441, 571, 708, 857, 998][i], 70, 122] as const, r: 0.2, turn: turn * (i - 2.5),
    says: [{ word: name === "star" ? "*" : name === "hash" ? "#" : name, high: 3, ink: "calc-print-sky" as const }],
  }]));
  const soft = (x: number, y: number, sign: "dot" | "send" | "end" | "menu" | "shift" | "c", w = 150, h = 100) => ({ at: [x, y, w, h] as const, r: 0.3, sign, mat: "plastic-gloss" as const, ink: "calc-print-sky" as const });
  const phone = shot([56, 19, 109], [479, 23, 1723, 886], 120, "phone-navy", {
    plates: [["plastic-gloss", [[479, 36], [700, 48], [830, 130], [850, 240], [845, 1100], [760, 1180], [479, 1200]], 0.4]],
    lcd: [193, 269, 761, 975, 6], screen: "lit",
    marks: [["case-silver", [316, 105, 630, 190, 42]]],
    keys: {
      ...side(["1", "2", "3", "4", "5", "star"], 82, 1.6), ...side(["6", "7", "8", "9", "0", "hash"], 884, -1.6),
      "soft-left": soft(248, 1191, "dot", 190), "soft-right": soft(700, 1191, "dot", 190),
      send: soft(242, 1334, "send", 190, 130), end: soft(700, 1344, "end", 190, 130),
      apps: soft(473, 1418, "menu", 190, 170), shift: soft(300, 1512, "shift"), c: soft(658, 1516, "c"),
    },
    nav: { kind: "pad", at: [470, 1212, 170, 190], r: 0.5, mat: "alu-dark", ink: "calc-print-sky" },
  }, 200);
  return { pieces: [...phone.at(), ...phone.says("console-peach", "SIEMENS", 3.6, 469, 1025, 0.45)] };
}

export function sonyEricssonP800(): Gadget {
  const phone = shot([59, 27, 117], [418, 0, 1440, 724], 230, "case-silver", {
    cap: "console-silver", ink: "case-ink",
    plates: [["plastic-mid-grey", [[418, 165], [690, 175], [755, 200], [745, 1100], [700, 1180], [418, 1185]], 0.4]],
    lcd: [128, 206, 723, 1020, 10], screen: "lcd-grey",
    holes: [[328, 36, 510, 56, 10]],
    keys: { "soft-left": { at: [230, 1290, 150, 70], r: 0.5, sign: "dot" }, "soft-right": { at: [606, 1290, 150, 70], r: 0.5, sign: "dot" } },
    sides: [["left", "jog", 420, 150], ["left", "back", 640, 90], ["right", "power", 200, 80], ["right", "shutter", 1180, 90]],
    back: { camera: [0.5, 0.12, 4] },
  }, 110);
  return { pieces: [...phone.at(), ...phone.says("case-ink", "Sony Ericsson", 3.4, 409, 125, 0.05)] };
}

export function sonyEricssonP910(): Gadget {
  const phone = shot([58, 24, 113], [490, 121, 1144, 522], 90, "case-silver", {
    cap: "console-silver", ink: "case-ink", blind: true,
    plates: [["plastic-mid-grey", [[490, 320], [690, 325], [712, 350], [712, 985], [690, 1005], [490, 1008]], 0.5]],
    lcd: [301, 368, 674, 938, 3], screen: "lit",
    holes: [[440, 150, 540, 166, 8]],
    sides: [["left", "jog", 420, 100], ["left", "back", 560, 60]],
  });
  const flip = shot([56, 9, 50], [490, 1196, 1537, 504], 40, "case-silver", {
    cap: "console-silver", ink: "case-ink",
    board: { w: 44, h: 52, r: 0.2, print: 2, rows: [[1275, 288, 692, "q w e r t z u i o p"], [1347, 288, 692, "a s d f g h j k l enter"], [1422, 288, 692, "comma y x c v b n m period delete"], [1488, 340, 645, "shift space*4 123"]] },
  });
  return {
    pieces: [
      ...flip.at(-50, -5), ...phone.at(9, 1),
      wire("case-silver", [[-23, 4, 0], [23, 4, 0]], 5, {}, 24),
      ...phone.says("calc-print-white", "Sony Ericsson", 3, 486, 232, 0.05),
    ],
  };
}

export function xperiaX1(): Gadget {
  const top = slabbed([110, 8, 53], 7, "case-silver", {
    cap: "plastic-graphite", ink: "calc-print-white", blind: true,
    plates: [["console-silver", halfOf(0, 1.5, 53, 51.5, 4), 0.3], ["plastic-gloss", halfOf(0, 5.5, 34.5, 47.5, 1.5), 0.55]],
    lcd: [-33, 7, 32, 46, 1], screen: "black-glass",
    marks: [["plastic-graphite", [36, 2, 52, 51, 2]]],
    holes: [[-49.5, 14, -47.5, 39, 1]],
    keys: {
      send: { at: [44, 8, 9, 8], r: 0.3, sign: "send", ink: "calc-print-leaf" }, end: { at: [44, 45, 9, 8], r: 0.3, sign: "end" },
      "soft-left": { at: [39, 17, 3, 7], r: 0.4 }, "soft-right": { at: [39, 36, 3, 7], r: 0.4 },
    },
    nav: { kind: "pad", at: [45, 26.5, 12, 16], r: 0.15, mat: "plastic-black" },
  });
  const deck = slabbed([110, 8.7, 53], 7, "case-silver", {
    cap: "console-white", ink: "case-ink", compact: true, coarse: 2,
    board: { w: 7.4, h: 4.6, r: 0.2, print: 2, rows: [[35.5, -34, 46, "tab q w e r t y u i o p delete"], [40.5, -37, 39, "sym a s d f g h j k l enter"], [45.5, -34, 40, "shift at z x c v b n m comma period"], [50.3, -31, 34, "fn alt space*5 question period ok"]] },
  });
  return { pieces: [...deck.at(0, -4.4), ...top.at(22, 4.4), ...printed("case-ink", "Sony Ericsson", 2.4, front(-40, 48.5, 4.4 + 4 - 0.55), { turn: 90, only: "mesh" }), ...faced("console-grey", "XPERIA", 2.6, 34, 48.5, 8)] };
}

export function xperiaPlay(): Gadget {
  const screen = slabbed([119, 9, 62], 20, "plastic-gloss", {
    cap: "case-silver", ink: "case-ink", blind: true,
    lcd: [-42, 5, 44, 56, 1], screen: "black-glass",
    marks: [["lens-grey", [-50, 40, -47, 43, 1.5]]],
    keys: Object.fromEntries(["search", "menu", "home", "back"].map((name, i) => [name, { at: [52, 14 + 11.5 * i, 3.6, 10.4] as const, r: 0.3 }])),
  });
  const round = (x: number, y: number, name: string, mark: string | [number, number][]) => [name, { at: [x, y, 7.6, 7.6] as const, r: 0.5, says: [typeof mark === "string" ? { word: mark, high: 3, ink: "case-ink" as const } : { lines: [mark], thick: 0.35, ink: "case-ink" as const }], mat: "console-mist" as const }] as const;
  const ring = Array.from({ length: 17 }, (_, i): [number, number] => [1.5 * Math.cos((i / 8) * Math.PI), 1.5 * Math.sin((i / 8) * Math.PI)]);
  const pad = slabbed([119, 8, 62], 20, "plastic-black", {
    cap: "console-mist", ink: "case-ink",
    plates: [["case-silver", [[0, 2], [48, 2], [55, 8], [56, 50], [48, 60], [0, 60]], 0.4]],
    keys: Object.fromEntries([
      round(-43, 27.5, "up", "▲"), round(-43, 45.5, "down", "▼"), round(-52, 36.5, "left", "◀"), round(-34, 36.5, "right", "▶"),
      round(43, 27.5, "triangle", [[-1.6, -1], [0, 1.6], [1.6, -1], [-1.6, -1]]), round(43, 45.5, "cross", "×"), round(34, 36.5, "square", [[-1.3, -1.3], [1.3, -1.3], [1.3, 1.3], [-1.3, 1.3], [-1.3, -1.3]]), round(52, 36.5, "circle", ring),
      ["ps", { at: [-52, 54, 6, 5] as const, r: 0.3 }], ["menu", { at: [-38, 54, 7, 4] as const, r: 0.5 }],
      ["select", { at: [26, 55, 7, 4] as const, r: 0.5 }], ["start", { at: [40, 55, 7, 4] as const, r: 0.5 }],
      ["stick-left", { at: [-13, 43, 16, 16] as const, r: 0.5, mat: "case-silver" as const }], ["stick-right", { at: [13, 43, 16, 16] as const, r: 0.5, mat: "case-silver" as const }],
    ]),
  });
  return {
    pieces: [
      ...pad.at(0, -4.5), ...screen.at(30, 4.5),
      ...faced("calc-print-white", "Sony Ericsson", 3, -51, 61, 7.3),
    ],
  };
}

export function htcDream(): Gadget {
  const lid = shot([80, 9, 53.5], [389, 66, 394, 568], 34, "console-white", {
    blind: true,
    lcd: [184, 87, 601, 361, 4], screen: "lit",
    holes: [[120, 147, 130, 262, 5]],
  }, 6);
  const chin = shot([24.6, 14, 55.4], [750, 307, 647, 151], 50, "console-white", {
    cap: "console-white", ink: "case-ink",
    keys: {
      menu: { at: [697, 470, 24, 90], r: 0.5 },
      end: { at: [746, 355, 32, 48], r: 0.35, sign: "end" }, back: { at: [746, 417, 32, 48], r: 0.35, sign: "back" },
      trackball: { at: [746, 468, 38, 38], r: 0.5, mat: "console-grey", high: 1.8 },
      home: { at: [746, 521, 32, 48], r: 0.35, sign: "home" }, send: { at: [746, 575, 32, 48], r: 0.35, sign: "send" },
    },
  });
  const deck = shot([94, 8, 41], [389, 394, 645, 576], 24, "case-silver", {
    cap: "console-white", ink: "case-ink", compact: true, coarse: 2.6,
    board: { w: 36, h: 32, r: 0.3, print: 2.2, rows: [[439, 214, 588, "1 2 3 4 5 6 7 8 9 0"], [485, 196, 570, "a z e r t y u i o p"], [527, 214, 588, "q s d f g h j k l delete"], [571, 192, 586, "menu w x c v b n m comma enter*1.4"], [614, 212, 560, "shift alt search at space*2.4 period alt shift"]] },
  });
  const spot = 0.163;
  return {
    pieces: [
      ...modelled(deck.at(0, -4.5), "case-ink"), ...lid.at((645 - 394) * spot, 4.5, (389 - 465) * spot), ...chin.at(-0.3, 2, (750 - 465) * spot),
      ...faced("console-grey", "htc", 3.6, -52, 72, 8.1),
    ],
  };
}

export function galaxyFold(): Gadget {
  const phone = shot([117.9, 6.9, 160.9], [430, 11, 1152, 839], 80, "shell-graphite", {
    plates: [["plastic-black", [[430, 28], [520, 28], [560, 42], [590, 95], [620, 104], [790, 106], [816, 130], [816, 1105], [790, 1130], [430, 1132]], 0.15]],
    lcd: [48, 110, 812, 1108, 30], screen: "lit",
    marks: [["lens-grey", [588, 46, 628, 86, 20]], ["lens-grey", [648, 46, 688, 86, 20]]],
    sides: [["right", "volume-up", 290, 130], ["right", "power", 440, 70]],
    back: { camera: [0.12, 0.08, 5] },
  });
  return { pieces: [...phone.at(), wire("alu-dark", [[0, 1, 2.4], [0, 2.6, 2.4]], 5, {}, 8), ...printed("case-silver", "SAMSUNG", 6, back(-29, 40, -3.5), { only: "mesh" })] };
}

export function galaxyZFlip(): Gadget {
  const phone = shot([73.6, 7.2, 167.3], [483, 18, 1934, 844], 110, "glass-rose", {
    plates: [["plastic-black", [[483, 40], [810, 40], [875, 65], [890, 130], [890, 1840], [870, 1895], [800, 1912], [483, 1914]], 0.2]],
    lcd: [100, 46, 866, 1906, 40], screen: "lit",
    marks: [["lens-grey", [462, 84, 504, 126, 21]]],
    holes: [[440, 24, 526, 32, 3]],
    sides: [["right", "volume-up", 420, 220], ["right", "power", 800, 130]],
    back: { camera: [0.2, 0.08, 4.4], seam: 0.5, plates: [["plastic-gloss", 0.08, 0.04, 0.6, 0.13, 5]] },
  });
  const fold = (1934 - 1000) * (167.3 / 1916);
  return { pieces: [...phone.at(), ...[-1, 1].map((s) => stud("alu-dark", 1.8, 0.4, 0.15, place(s * 35.4, fold, 2.5), {}, 12))] };
}

export function pixelElevenFold(): Gadget {
  const phone = slabbed([150.4, 5.2, 155.2], 9, "nas-champagne", {
    plates: [["plastic-black", [[0, 2], [68, 2], [72.5, 7], [73, 148], [68, 153], [0, 153]], 0.15]],
    lcd: [-70.5, 4, 70.5, 151, 7], screen: "lit",
    marks: [["lens-grey", [35, 7, 39.4, 11.4, 2.2]]],
    sides: [["right", "power", 36, 12], ["right", "volume-up", 58, 22]],
  });
  return {
    pieces: [
      ...phone.at(),
      wire("alu-dark", [[0, 0.8, 1.6], [0, 2.4, 1.6]], 4, {}, 8),
      ...[0, 1].flatMap((row) => [0, 1, 2].map((i) => stud("black-glass", 4.6, 1.2, 0.4, back(58 - 12 * i, 138 + 12 * row - 12, -2.6), {}, 20))),
    ],
  };
}

export const LATER_PHONES = {
  "siemens-s10": siemensS10,
  "siemens-s35": siemensS35,
  "siemens-sk65": siemensSk65,
  "siemens-sl55": siemensSl55,
  "siemens-sx1": siemensSx1,
  "sony-ericsson-p800": sonyEricssonP800,
  "sony-ericsson-p910": sonyEricssonP910,
  "sony-ericsson-xperia-x1": xperiaX1,
  "sony-ericsson-xperia-play": xperiaPlay,
  "htc-dream": htcDream,
  "samsung-galaxy-fold": galaxyFold,
  "samsung-galaxy-z-flip": galaxyZFlip,
  "google-pixel-11-pro-fold": pixelElevenFold,
};
