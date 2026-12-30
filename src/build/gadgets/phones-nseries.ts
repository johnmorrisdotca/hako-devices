// Nokia's later N-series, the 770 tablet and the Cityman 900, drawn from photographs. Sliding and folding ones are drawn open.
import { type Gadget, place, type Point, stud, wire } from "../solid.ts";
import { faced } from "./consoles-nine.ts";
import { back } from "./consoles-later.ts";
import { printed } from "./printed.ts";
import { panel } from "./computers-retro.ts";
import { shot, slabbed } from "./phone-halves.ts";

const lens = (x: number, y: number, z: number, r: number) => [
  stud("alu", r, 1.6, 0.4, back(x, y, z), {}, 24), stud("black-glass", r * 0.7, 2, 0.3, back(x, y, z), {}, 24),
];

export function nokia770(): Gadget {
  const tablet = shot([141, 19, 79], [468, 98, 539, 834], 26, "console-night", {
    plates: [["console-night", [[468, 108], [780, 108], [830, 130], [842, 200], [842, 440], [826, 505], [780, 530], [468, 530]], 0.3]],
    lcd: [215, 166, 771, 497, 4], screen: "lit",
    marks: [["case-silver", [53, 165, 90, 470, 18]], ["case-silver", [846, 165, 883, 470, 18]]],
    holes: [[92, 168, 156, 186, 6]],
    keys: {
      back: { at: [153, 357, 62, 32], r: 0.4, sign: "back", mat: "nas-champagne", ink: "case-ink" },
      menu: { at: [153, 401, 62, 32], r: 0.4, sign: "menu", mat: "nas-champagne", ink: "case-ink" },
      home: { at: [156, 445, 62, 32], r: 0.4, sign: "home", mat: "nas-champagne", ink: "case-ink" },
    },
    nav: { kind: "pad", at: [136, 281, 96, 96], r: 0.2, mat: "nas-champagne", ink: "case-ink" },
  });
  return { pieces: [...tablet.at(), ...tablet.says("calc-print-white", "NOKIA", 4.4, 737, 125)] };
}

export function nokiaN8(): Gadget {
  const phone = shot([59, 13, 113.5], [484, 3, 1862, 957], 90, "shell-graphite", {
    cap: "console-silver", ink: "case-ink",
    plates: [["console-night", [[484, 140], [820, 140], [890, 170], [908, 250], [908, 1620], [885, 1700], [800, 1720], [484, 1720]], 0.4]],
    lcd: [132, 294, 838, 1554, 4], screen: "lit",
    marks: [["lens-grey", [804, 190, 866, 252, 31]], ["lens-grey", [726, 196, 758, 228, 16]]],
    holes: [[446, 68, 522, 80, 4]],
    keys: { menu: { at: [214, 1799, 172, 46], r: 0.5, mat: "alu", ink: "case-ink" } },
    sides: [["right", "volume-up", 420, 120], ["right", "volume-down", 570, 120], ["right", "shutter", 1500, 130]],
  });
  return {
    pieces: [
      ...phone.at(),
      ...phone.says("calc-print-white", "NOKIA", 3.6, 495, 220, 0.4), ...phone.says("console-grey", "N8", 2.4, 155, 220, 0.4),
      panel("shell-graphite", 0, 83, -7.2, 34, 30, 7, 0.4), ...lens(0, 87, -7.5, 8), panel("alu", 0, 71, -7.9, 16, 5, 1.5, 0.2),
      ...printed("console-grey", "NOKIA", 5, back(0, 55, -6.6), { only: "mesh" }),
    ],
  };
}

export function nokiaN80(): Gadget {
  // the photograph of it open: 839 pixels to the 50 mm of its width
  const screen = shot([50, 15, 99], [455, 30, 1693, 839], 70, "case-silver", {
    cap: "console-silver", ink: "case-ink", blind: true,
    plates: [["console-silver", [[455, 215], [720, 215], [790, 250], [815, 330], [815, 1620], [770, 1665], [455, 1690]], 0.3], ["console-night", [[455, 295], [770, 295], [790, 340], [780, 1130], [740, 1160], [455, 1160]], 0.5]],
    lcd: [130, 334, 752, 1110, 14], screen: "lit",
    marks: [["lens-grey", [598, 105, 694, 200, 30]]],
    holes: [[400, 190, 432, 208, 5]],
    keys: {
      "soft-left": { at: [210, 1322, 170, 100], r: 0.25, sign: "dash" }, "soft-right": { at: [655, 1322, 170, 100], r: 0.25, sign: "dash" },
      send: { at: [212, 1442, 170, 100], r: 0.25, sign: "send" }, end: { at: [653, 1442, 170, 100], r: 0.25, sign: "end" },
      edit: { at: [200, 1558, 130, 74], r: 0.4, sign: "letter" }, media: { at: [345, 1566, 140, 74], r: 0.3, sign: "menu" },
      apps: { at: [520, 1566, 160, 74], r: 0.3, sign: "home" }, c: { at: [672, 1556, 130, 74], r: 0.4, sign: "c" },
    },
    nav: { kind: "pad", at: [428, 1370, 224, 224], r: 0.3, mat: "alu", ink: "case-ink" },
  });
  const pad = shot([49, 10, 95], [462, 616, 2205, 822], 90, "plastic-char", {
    cap: "console-night", ink: "calc-print-white",
    keys: {},
    numbers: { x: [265, 470, 690], y: [1735, 1850, 1958, 2062], w: 200, h: 96, r: 0.15, print: 2.4 },
  });
  const low = (2205 - 1693) * (50 / 839);
  return { pieces: [...pad.at(0, -7), ...screen.at(low, 5.5), ...screen.says("console-grey", "NOKIA", 3, 410, 248), ...screen.says("case-ink", "N80", 2.2, 160, 130, 0.05)] };
}

export function nokiaN90(): Gadget {
  const lid = slabbed([51, 11, 102], 7, "case-silver", {
    blind: true,
    plates: [["console-night", [[0, 9], [18, 9], [22, 15], [22, 78], [18, 86], [0, 87]], 0.4]],
    lcd: [-17.5, 14, 17.5, 57, 1], screen: "lit",
    holes: [[-5, 4, 5, 5.6, 0.8]],
    keys: { "lid-left": { at: [-15, 9, 7, 3], r: 0.5, sign: "dash" }, "lid-right": { at: [15, 9, 7, 3], r: 0.5, sign: "dash" } },
  });
  const base = slabbed([51, 13, 98], 9, "case-silver", {
    plates: [["console-night", [[0, 8], [19, 8], [23, 16], [21, 76], [14, 83], [0, 84]], 0.4]],
    keys: {
      "soft-left": { at: [-14, 17, 8, 5], r: 0.3, sign: "dash" }, "soft-right": { at: [14, 17, 8, 5], r: 0.3, sign: "dash" },
      send: { at: [-14, 24, 8, 5], r: 0.3, sign: "send" }, end: { at: [14, 24, 8, 5], r: 0.3, sign: "end" },
      edit: { at: [-13, 32, 8, 5], r: 0.4, sign: "letter" }, media: { at: [0, 34, 8, 5], r: 0.4, sign: "menu" }, c: { at: [13, 32, 8, 5], r: 0.4, sign: "c" },
    },
    nav: { kind: "pad", at: [0, 21, 17, 17], r: 0.5, mat: "alu", ink: "case-ink" },
    numbers: { x: [-12, 0, 12], y: [43, 51, 59, 68], w: 11, h: 6.6, r: 0.2, print: 2.2, drop: -1 },
  });
  return {
    pieces: [
      ...base.at(0, 0), ...lid.at(99, -1),
      wire("plastic-black", [[-21, 99, 0], [21, 99, 0]], 4.6, {}, 16),
      wire("alu", [[-31, 84, 1], [-31, 99, 1]], 8, {}, 24), stud("black-glass", 6, 1.5, 0.5, place(-31, 84, 1, 90, 0, 0), {}, 24),
      ...lid.says("console-grey", "NOKIA", 3.6, 0, 72), ...lid.says("case-ink", "N90", 2.2, -17, 4.5, 0.05),
    ],
  };
}

export function nokiaN91(): Gadget {
  const phone = shot([55, 22, 113], [262, 21, 891, 426], 36, "console-brown", {
    cap: "console-brown", ink: "calc-print-white",
    plates: [["console-night", halfPlate(262, 47, 434, 512, 24), 0.4], ["nas-champagne", halfPlate(262, 668, 385, 806, 26), 0.5]],
    lcd: [127, 178, 400, 497, 4], screen: "black-glass",
    holes: [[232, 74, 292, 88, 6]],
    keys: {
      "soft-left": { at: [173, 552, 62, 22], r: 0.5 }, "soft-right": { at: [358, 552, 62, 22], r: 0.5 },
      send: { at: [173, 590, 62, 22], r: 0.5, sign: "send" }, end: { at: [358, 590, 62, 22], r: 0.5, sign: "end" },
      edit: { at: [262, 568, 54, 56], r: 0.3, mat: "nas-champagne" },
      play: { at: [264, 684, 100, 30], r: 0.3, word: "▶∣∣", mat: "nas-champagne", ink: "case-ink" },
      previous: { at: [178, 736, 40, 70], r: 0.3, word: "∣◀", mat: "nas-champagne", ink: "case-ink" },
      next: { at: [350, 736, 40, 70], r: 0.3, word: "▶∣", mat: "nas-champagne", ink: "case-ink" },
      stop: { at: [264, 786, 60, 22], r: 0.3, sign: "dot", mat: "nas-champagne", ink: "case-ink" },
      center: { at: [264, 737, 106, 56], r: 0.3, mat: "nas-champagne" },
      music: { at: [356, 678, 64, 34], r: 0.5, turn: -35, mat: "nas-champagne" },
    },
    marks: [["case-silver", [116, 618, 408, 638, 10]]],
    sides: [["right", "volume-up", 170, 70], ["right", "volume-down", 250, 70]],
  });
  return { pieces: [...phone.at(), ...phone.says("console-grey", "NOKIA", 4, 264, 143, 0.4), ...phone.says("console-grey", "N91", 2.4, 138, 84, 0.4)] };
}

/** A right half for a cover with round corners between two heights. */
function halfPlate(mid: number, top: number, right: number, foot: number, r: number): Point[] {
  return [[mid, top], [right - r, top], [right - r * 0.3, top + r * 0.3], [right, top + r], [right, foot - r], [right - r * 0.3, foot - r * 0.3], [right - r, foot], [mid, foot]];
}

export function nokiaN93(): Gadget {
  // open in the landscape way: the screen's half stands behind the keys, the camera's barrel to the left
  const keys = slabbed([98, 16, 54], 9, "shell-graphite", {
    blind: true,
    keys: {
      send: { at: [-38, 10, 10, 7], r: 0.3, sign: "send" }, end: { at: [-27, 10, 10, 7], r: 0.3, sign: "end" },
      "soft-left": { at: [-38, 43, 10, 7], r: 0.3, sign: "dash" }, "soft-right": { at: [-27, 43, 10, 7], r: 0.3, sign: "send" },
      c: { at: [-15, 10, 8, 7], r: 0.3, sign: "c" }, media: { at: [-15, 20, 8, 7], r: 0.3, sign: "menu" }, edit: { at: [-15, 32, 8, 7], r: 0.3, sign: "letter" }, apps: { at: [-15, 43, 8, 7], r: 0.3, sign: "home" },
      ...Object.fromEntries(["1", "2", "3", "4", "5", "6", "7", "8", "9", "star", "0", "hash"].map((name, i) => [name, {
        at: [-1 + 10.6 * Math.floor(i / 3), 42 - 10.6 * (i % 3), 9.8, 9.8] as const, r: 0.2,
        says: [{ word: name === "star" ? "*" : name === "hash" ? "#" : name, high: 3, turn: 90, ink: "calc-print-white" as const }],
      }])),
    },
    nav: { kind: "pad", at: [-32, 26, 19, 19], r: 0.3, mat: "alu", ink: "case-ink" },
  });
  const lid = slabbed([94, 9, 55], 16, "console-night", {
    blind: true,
    plates: [["plastic-gloss", [[0, 3], [30, 3], [43, 8], [45, 27], [43, 47], [30, 52], [0, 52]], 0.4]],
    lcd: [-29, 7, 24, 47, 1], screen: "lit",
    keys: { "lid-left": { at: [37, 12, 4, 9], r: 0.5, sign: "dash" }, "lid-right": { at: [37, 43, 4, 9], r: 0.5, sign: "dash" } },
  });
  const barrel = [
    wire("plastic-graphite", [[-64, 27, 0], [-42, 27, 0]], 13, {}, 32),
    wire("alu", [[-66, 27, 0], [-63, 27, 0]], 13.6, {}, 32),
    stud("black-glass", 10, 2, 0.6, place(-66, 27, 0, 0, -90, 0), {}, 32), stud("lens-grey", 4.5, 2.6, 0.5, place(-66, 27, 0, 0, -90, 0), {}, 24),
  ];
  return {
    pieces: [
      ...keys.at(0, 0, 3), ...lid.at(56, 3, 1), ...barrel,
      wire("plastic-black", [[-44, 55, 2], [40, 55, 2]], 4, {}, 16),
      ...faced("console-peach", "NOKIA", 4, -37, 84, 6.3), ...faced("console-grey", "N93", 3, -37, 68, 6.3),
    ],
  };
}

export function nokiaN95(): Gadget {
  const phone = slabbed([53, 17, 99], 7, "case-silver", {
    cap: "console-silver", ink: "case-ink", blind: true,
    plates: [["case-dusk", [[0, 2], [21, 2], [25, 6], [25, 66], [21, 70], [0, 72]], 0.3]],
    lcd: [-20, 9, 20, 62, 1], screen: "lit",
    marks: [["lens-grey", [9, 2.4, 17, 7.6, 2]]],
    holes: [[-4, 4, 4, 5.4, 0.7]],
    keys: {
      "soft-left": { at: [-18, 78, 11, 6], r: 0.3, sign: "dash" }, "soft-right": { at: [18, 78, 11, 6], r: 0.3, sign: "dash" },
      send: { at: [-18, 85, 11, 6], r: 0.3, sign: "send" }, end: { at: [18, 85, 11, 6], r: 0.3, sign: "end" },
      menu: { at: [-8, 81.5, 8, 12], r: 0.35, sign: "home" }, media: { at: [8, 81.5, 8, 12], r: 0.35, sign: "menu" },
      edit: { at: [-8, 93, 12, 4], r: 0.4, sign: "letter" }, c: { at: [8, 93, 12, 4], r: 0.4, sign: "c" },
    },
    nav: { kind: "pad", at: [0, 82, 14, 14], r: 0.25, mat: "alu", ink: "case-ink" },
  });
  const pad = slabbed([52, 8, 76], 7, "case-dusk", {
    cap: "console-silver", ink: "case-ink",
    keys: {},
    numbers: { x: [-12.5, 0, 12.5], y: [52, 58.5, 65, 71], w: 12.2, h: 5.8, r: 0.25, print: 2.4 },
  });
  return { pieces: [...pad.at(0, -8.5), ...phone.at(31, 4), ...phone.says("calc-print-white", "NOKIA", 3.4, 0, 70), ...phone.says("calc-print-white", "N95", 2.2, -16, 5, 0.4)] };
}

export function nokiaN97(): Gadget {
  const deck = slabbed([117, 9, 55], 9, "plastic-gloss", {
    cap: "console-night", ink: "calc-print-white",
    keys: {},
    board: { w: 7.2, h: 6.6, r: 0.25, print: 2.4, rows: [[30, -29, 52, "q w e r t y u i o p"], [38, -26, 49, "a s d f g h j k l"], [46, -22, 45, "shift z x c v b n m enter"]] },
    nav: { kind: "pad", at: [-46, 40, 15, 15], r: 0.3 },
  });
  const lid = slabbed([117, 8, 55], 9, "shell-graphite", {
    blind: true,
    plates: [["plastic-gloss", [[0, 1.5], [52, 1.5], [57, 8], [57, 47], [52, 53.5], [0, 53.5]], 0.4]],
    lcd: [-40, 5, 37, 49, 1], screen: "lit",
    marks: [["lens-grey", [-52, 14, -47, 19, 2.5]]],
    holes: [[-51, 27, -49.6, 44, 0.7]],
    keys: {
      end: { at: [47, 12, 8, 6], r: 0.4, sign: "end", mat: "plastic-gloss", ink: "calc-print-red" },
      send: { at: [47, 27, 8, 6], r: 0.4, sign: "send", mat: "plastic-gloss", ink: "calc-print-leaf" },
      menu: { at: [47, 43, 5, 11], r: 0.5, mat: "alu" },
    },
  });
  return { pieces: [...deck.at(0, -3), ...lid.at(34, 9, 0, 34), ...faced("calc-print-white", "NOKIA", 3.4, -38, 80, 17.6)] };
}

export function nokiaN900(): Gadget {
  const keys = shot([111, 9, 68.8], [478, 145, 703, 908], 46, "plastic-graphite", {
    cap: "console-night", ink: "calc-print-white",
    keys: {},
    board: { w: 54, h: 45, r: 0.12, print: 2.6, rows: [[551, 119, 827, "sym q w e r t y u i o p question delete"], [602, 119, 827, "tab a s d f g h j k l comma apostrophe enter"], [649, 119, 827, "shift y x c v b n m space*2 period left right"]] },
  });
  const lid = shot([110.9, 9, 53.8], [476, 37, 475, 895], 54, "console-night", {
    blind: true,
    plates: [["plastic-gloss", [[476, 48], [860, 50], [905, 80], [915, 160], [915, 390], [895, 450], [850, 465], [476, 468]], 0.4]],
    lcd: [156, 85, 793, 441, 4], screen: "black-glass",
    holes: [[108, 228, 120, 276, 5]],
  });
  const up = (703 - 475) * (111 / 908);
  return { pieces: [...keys.at(0, -3.5), ...lid.at(up, 5.5), ...lid.says("calc-print-white", "NOKIA", 3.6, 212, 59, 0.4), ...lid.says("calc-print-white", "N900", 2.4, 776, 62, 0.4)] };
}

export function nokia5800(): Gadget {
  const phone = slabbed([51.7, 15.5, 111], 10, "shell-graphite", {
    plates: [["plastic-gloss", [[0, 2], [19, 2], [24, 8], [24, 100], [20, 108], [0, 109]], 0.4]],
    lcd: [-19.8, 15, 19.8, 86, 1], screen: "lit",
    marks: [["lens-grey", [12, 4, 17, 9, 2.5]]],
    holes: [[-6, 4, 6, 5.4, 0.7]],
    keys: {
      send: { at: [-14, 97, 13, 5], r: 0.4, sign: "send", mat: "plastic-graphite" },
      menu: { at: [0, 98, 12, 5], r: 0.4, sign: "home", mat: "alu", ink: "case-ink" },
      end: { at: [14, 97, 13, 5], r: 0.4, sign: "end", mat: "plastic-graphite" },
    },
    sides: [["right", "volume-up", 24, 9], ["right", "volume-down", 34, 9], ["right", "shutter", 92, 8]],
    back: { camera: [0.5, 0.14, 4], flash: [0.5, 0.23, 1.6] },
  });
  return { pieces: [...phone.at(), ...phone.says("calc-print-white", "NOKIA", 3, -12, 11.5), ...phone.says("console-grey", "XpressMusic", 2.2, 9, 11.5)] };
}

export function mobiraCityman900(): Gadget {
  const rubber = "plastic-char";
  const phone = slabbed([43, 79, 183], 4, rubber, {
    cap: "nas-champagne", ink: "case-ink",
    plates: [["console-brown", [[0, 40], [16, 40], [18, 44], [18, 150], [15, 154], [0, 155]], 0.6]],
    lcd: [-14, 85, 9, 93, 0.6], screen: "lcd-olive",
    marks: [...[50, 54, 58, 62, 66].map((y): readonly ["hole", readonly [number, number, number, number, number]] => ["hole", [-12, y, 8, y + 1.6, 0.8]])],
    keys: Object.fromEntries(["1", "2", "3", "4", "5", "6", "7", "8", "9", "star", "0", "hash", "c", "send", "end", "mem", "abc", "power"].map((name, i) => [name, {
      at: [-11 + 11 * (i % 3), 101 + 9 * Math.floor(i / 3), 8.6, 5.8] as const, r: 0.15, word: name === "star" ? "*" : name === "hash" ? "#" : name === "send" || name === "end" || name === "power" ? undefined : name.toUpperCase(),
      sign: name === "send" ? "send" as const : name === "end" ? "end" as const : name === "power" ? "power" as const : undefined,
    }])),
  });
  return {
    pieces: [
      ...phone.at(),
      wire("plastic-black", [[6, 182, 0], [6, 200, 0]], 7, {}, 24),
      wire("plastic-black", [[6, 199, 0], [6, 318, 0]], 3.6, {}, 16),
      stud("plastic-black", 4.4, 12, 1.5, place(6, 312, 0, -90, 0, 0), {}, 16),
      ...phone.says("calc-print-white", "MOBIRA", 4.2, -3, 97),
      ...faced("console-grey", "Cityman", 3, 0, 14, 39.5 - 1.15), ...faced("console-grey", "900", 3, 0, 8, 39.5 - 1.15),
    ],
  };
}

export const NSERIES_PHONES = {
  "nokia-770-internet-tablet": nokia770,
  "nokia-n8": nokiaN8,
  "nokia-n80": nokiaN80,
  "nokia-n90": nokiaN90,
  "nokia-n91": nokiaN91,
  "nokia-n93": nokiaN93,
  "nokia-n95": nokiaN95,
  "nokia-n97": nokiaN97,
  "nokia-n900": nokiaN900,
  "nokia-5800-xpressmusic": nokia5800,
  "mobira-cityman-900": mobiraCityman900,
};
