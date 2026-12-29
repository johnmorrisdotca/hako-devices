// The PowerBooks before the G4, one row for each body and what a model changes of it. Dark grey, deep, with a trackball under the keys.
import type { LaptopSpec } from "./laptop.ts";

// The PowerBook 140 to 180c: one case, a hinge of five barrels with the speaker in the middle one, the ball between two curved buttons.
const PB_100: LaptopSpec = {
  size: [285.8, 236.2, 57.1], radius: 8, shell: "shell-slate", lid: 22, open: 112, hinge: [16, 218], frame: "shell-slate",
  keys: { u: 18.6, gap: 2.2, layout: "powerbook", top: 32, well: "tray", cap: "shell-slate", rise: 3, travel: 2.4, legends: "ibook", over: { "ball-button": { rise: 4.6 }, "front-button": { rise: 5 } } },
  ball: { z: 158, r: 14, gap: 2 }, buttonGap: 1.8,
  barrels: { r: 9.5, lift: 6.5, parts: [[-129, -99], [-97, -46], [-44, 44], [46, 97], [99, 129]], slots: 20 },
  plates: [{ x: 0, z: 27, w: 266, d: 6, h: 2.5, material: "shell-slate" }, { x: 0, z: 127.5, w: 278, d: 4, h: 2, material: "shell-slate" }],
  lidPanel: { w: 232, ends: 48, middle: 72 }, grooves: { w: 250, n: 22 }, slide: true,
  left: [["vent", 100, { long: 30 }]], right: [["floppy", 81]], rear: [["door", 9, 177], ["lock", 208], ["jack", 272]],
  // the 9.8-inch screen; the colour models have smaller ones
  screen: [211, 132], chin: 58,
};

// The PowerBook 100: smaller and thinner, with no floppy drive, a smaller ball and two round knobs under the screen.
const PB_100_SMALL: LaptopSpec = {
  ...PB_100, size: [279.4, 215.9, 45.7], hinge: [14, 200], keys: { ...PB_100.keys, top: 22 }, ball: { z: 148, r: 12, gap: 2 },
  barrels: { r: 9, lift: 6, parts: [[-126, -92], [-90, -48], [48, 90], [92, 126]] },
  plates: [{ x: 0, z: 17, w: 260, d: 6, h: 2.5, material: "shell-slate" }, { x: 0, z: 117.5, w: 272, d: 4, h: 2, material: "shell-slate" }],
  lidPanel: undefined, grooves: undefined,
  lidPlates: [54, 76].map((x) => ({ x, z: 31, w: 17, d: 17, h: 3, r: 8.5, material: "plastic-char" as const })),
  right: [], rear: [["jack", 258]],
  // the 9-inch screen
  screen: [194, 121], chin: 45,
};
// The PowerBook 150: the 140's case with the 9.5-inch screen. Its back was not seen, so only the power socket is drawn there.
const PB_150: LaptopSpec = { ...PB_100, rear: [["jack", 272]], screen: [193, 145], chin: 45 };

// The PowerBook 190 and 5300: a square trackpad with a button under it, function keys, two sliders beside the screen and the speaker under it.
const PB_5300: LaptopSpec = {
  size: [292.1, 215.9, 55.9], radius: 12, shell: "plastic-charcoal", lid: 21, open: 110, hinge: [12, 200], lidWidth: 278, frame: "plastic-charcoal", latch: true,
  keys: { u: 18.4, gap: 2.2, layout: "powerbook-pad", last: "power", top: 18, well: "tray", cap: "plastic-char", rise: 2.6, travel: 2, legends: "ibook", over: { "front-button": { cap: "plastic-charcoal", rise: 1.2 } } },
  pad: { w: 52, d: 43, gap: 43, mat: "plastic-black" },
  barrels: { r: 7, parts: [[-137, -79], [74, 137]] },
  // the seams of the palm rest about the trackpad, and the sleep light
  plates: [{ x: -27, z: 170, w: 0.7, d: 88, h: 0.15, material: "hole" }, { x: 27, z: 170, w: 0.7, d: 88, h: 0.15, material: "hole" }, { x: -45, z: 198, w: 11, d: 3.5, h: 0.2, material: "hole" }],
  // the bridge under the screen with its two name plates, and the brightness and contrast sliders
  lidPlates: [
    { x: 0, z: 11, w: 150, d: 22, h: 1, material: "plastic-charcoal" },
    { x: -44, z: 11, w: 35, d: 9, h: 1.5, material: "plastic-black" }, { x: 44, z: 11, w: 35, d: 9, h: 1.5, material: "plastic-black" },
    { x: 123, z: 74, w: 5, d: 25, h: 1.8, material: "plastic-black" }, { x: 123, z: 38, w: 5, d: 25, h: 1.8, material: "plastic-black" },
  ],
  lidHoles: [{ cols: 4, rows: 4, z: 11, h: 1 }],
  left: [["pccard", 105]], right: [["floppy", 150]], rear: [["jack", 23], ["door", 34, 118], ["ir", 241]],
  // the 10.4-inch screen; the grey-scale models have the 9.5-inch one
  screen: [211, 158], chin: 28,
};
const PB_5300_GREY: LaptopSpec = { ...PB_5300, size: [292.1, 215.9, 50.8], lid: 16, screen: [193, 145], chin: 34 };

// The PowerBook Duo: a thin case with the 140's keys made smaller, round contrast and brightness keys beside the speaker under the screen.
const DUO_KEYS = {
  u: 17, gap: 2, layout: "powerbook", top: 21, well: "tray", cap: "shell-slate", rise: 2.6, travel: 2, legends: "ibook",
  buttons: {
    "ball-button": [[-23, 86], [23, 86], [22, 112], [15, 111], [11, 104], [0, 101], [-11, 104], [-15, 111], [-22, 112]],
    "front-button": [[-30, 157], [18, 157], [18, 188], [-30, 188]],
  },
  // the buttons are the case's colour, whatever the keys are
  over: { "ball-button": { cap: "shell-slate", rise: 2.6 }, "front-button": { cap: "shell-slate", rise: 2.6 } },
} as const;
const roundKey = (x: number, z: number) => ({ x, z, w: 5.4, d: 5.4, h: 1.6, r: 2.7, material: "plastic-black" as const });
// the flat bar under the screen, which ends below a picture `chin` up, and the two bumpers at the top
const duoLid = (chin: number) => [{ x: 0, z: chin / 2, w: 184, d: chin - 6, h: 0.6, material: "shell-slate" as const }, { x: -93, z: 173, w: 15, d: 6, h: 1.4, r: 2.8, material: "rubber" as const }, { x: 93, z: 173, w: 15, d: 6, h: 1.4, r: 2.8, material: "rubber" as const }];
const DUO: LaptopSpec = {
  size: [276.9, 215.9, 35.6], radius: 9, shell: "shell-slate", lid: 12, open: 108, hinge: [9, 200], frame: "shell-slate",
  keys: DUO_KEYS, ball: { z: 140, r: 11.5 },
  barrels: { r: 4.5, parts: [[-137, -76], [-76, -20], [-20, 44], [44, 103], [103, 137]] },
  // the power key behind the keyboard and the sleep light at the front
  plates: [{ x: 92, z: 11, w: 20, d: 5.5, h: 1.6, r: 2.6, material: "shell-slate" }, { x: 28, z: 196, w: 11, d: 3.5, h: 0.2, material: "hole" }],
  // the four round keys
  lidPlates: [...duoLid(46), roundKey(115, 22), roundKey(129, 22), roundKey(115, 12), roundKey(129, 12)],
  // the speaker in the margin left of the picture, outside it
  lidHoles: [{ x: -118, cols: 7, rows: 7, z: 24, h: 0 }],
  slide: true,
  // the 9-inch screen; the colour models have another
  screen: [194, 121], chin: 46,
};
// the colour models have the speaker right of the picture with two round keys under it
const DUO_COLOUR: LaptopSpec = { ...DUO, size: [276.9, 215.9, 38.1], lid: 14, screen: [171, 128], chin: 40, lidPlates: [...duoLid(40), roundKey(112, 30), roundKey(112, 18)], lidHoles: [{ x: 112, cols: 7, rows: 9, z: 66, h: 0 }] };
// the 2300c has a trackpad where the others have the ball
// its keys are light grey, and its two round keys are over the speaker
const DUO_2300: LaptopSpec = {
  ...DUO_COLOUR, keys: { ...DUO_KEYS, cap: "plastic-stone-grey", buttons: { "front-button": DUO_KEYS.buttons["front-button"] } }, ball: undefined, pad: { w: 50, d: 38, gap: 42, mat: "plastic-black" }, screen: [193, 145], chin: 30,
  lidPlates: [...duoLid(30), roundKey(118, 72), roundKey(118, 61)], lidHoles: [{ x: 118, cols: 7, rows: 7, z: 36, h: 0 }],
};

// The PowerBook 1400: the 5300's keys with a long speaker behind them and a disc drive in the front.
const PB_1400: LaptopSpec = {
  // wider at the front than at the hinge, and the lid wider at its top than at its foot
  outline: {
    base: { side: [[0, 6], [0.15, 7], [0.4, 4], [0.65, 3], [0.85, 0], [1, 2]], back: 5, front: 9 },
    lid: { side: [[0, 7], [0.5, 3.5], [1, 0]], back: 4, front: 10, bow: 3.5 },
  },
  size: [292, 229, 54], radius: 12, shell: "plastic-charcoal", lid: 18, open: 110, hinge: [14, 212], frame: "plastic-charcoal", latch: true,
  keys: { u: 18, gap: 2.2, layout: "powerbook-pad", last: "power", top: 37, well: "tray", cap: "plastic-char", rise: 2.6, travel: 2, legends: "ibook", buttons: { "front-button": [[-26, 166], [26, 166], [26, 185], [-26, 185]] }, over: { "front-button": { cap: "plastic-charcoal", rise: 1.2 } } },
  pad: { w: 54, d: 47, gap: 38, mat: "plastic-black" },
  barrels: { r: 6, parts: [[-106, -60], [62, 108]] },
  plates: [
    ...[17, 21, 25, 29].map((z) => ({ x: 0, z, w: 252, d: 1.3, h: 0.2, material: "hole" as const })),
    { x: -27, z: 184, w: 0.7, d: 88, h: 0.15, material: "hole" }, { x: 27, z: 184, w: 0.7, d: 88, h: 0.15, material: "hole" },
  ],
  lidPlates: [
    { x: -74, z: 12, w: 44, d: 9, h: 0.8, material: "plastic-black" }, { x: 74, z: 12, w: 44, d: 9, h: 0.8, material: "plastic-black" },
    { x: 131, z: 90, w: 5, d: 22, h: 1.8, material: "plastic-black" }, { x: 131, z: 58, w: 5, d: 22, h: 1.8, material: "plastic-black" },
  ],
  slot: [68, 128],
  // the 11.3-inch screen
  screen: [230, 172], chin: 28,
};

// The PowerBook 500: round in front, a speaker in each top corner of the lid, function keys and a trackpad with its button.
const PB_500: LaptopSpec = {
  // round in front, with a slightly bowed top edge on the lid
  outline: { base: { side: [[0, 0], [1, 0]], back: 10, front: 28, bow: 4 }, lid: { side: [[0, 0], [1, 0]], back: 8, front: 16, bow: 5 } },
  size: [292.1, 246.4, 58.4], radius: 22, shell: "plastic-blue-grey", lid: 20, open: 110, hinge: [16, 222], frame: "plastic-blue-grey", bare: true,
  keys: { u: 18.4, gap: 2.2, layout: "powerbook-pad", last: "power", top: 36, well: "tray", cap: "shell-slate", rise: 2.8, travel: 2.2, legends: "ibook", buttons: { "front-button": [[-30, 162], [30, 162], [28, 184], [10, 188], [-10, 188], [-28, 184]] }, over: { "front-button": { cap: "plastic-blue-grey", rise: 1.4 } } },
  pad: { w: 58, d: 42, gap: 54, mat: "shell-slate" },
  barrels: { r: 6, parts: [[-138, -104], [-102, 102], [104, 138]], material: "plastic-char" },
  lidPlates: [
    { x: 0, z: 213, w: 30, d: 10, h: 2, r: 1, material: "shell-slate" },
    { x: 111, z: 32, w: 7, d: 22, h: 2, material: "shell-slate" }, { x: 123, z: 32, w: 7, d: 22, h: 2, material: "shell-slate" },
  ],
  lidHoles: [-122, 122].map((x) => ({ x, cols: 7, rows: 6, z: 203, h: 0 })),
  right: [["floppy", 130]],
  // the 9.5-inch screen; the 550c has a larger one
  screen: [193, 145], chin: 45,
};

/** A line of small slots in the deck where a speaker is: its middle, across and from the back edge. */
const slots = (x: number, z: number, w: number) => [-8, -4, 0, 4, 8].map((dz) => ({ x, z: z + dz, w, d: 1.3, h: 0.2, material: "hole" as const }));
// The PowerBook 3400c and the first G3: a thick case, four speakers, two of them in the back corners of the deck.
const PB_3400: LaptopSpec = {
  size: [292.1, 241.3, 61], radius: 14, shell: "plastic-charcoal", lid: 18, open: 108, hinge: [14, 224], frame: "plastic-charcoal", latch: true,
  keys: { u: 18.4, gap: 2.2, layout: "powerbook-pad", last: "power", top: 42, well: "tray", cap: "plastic-char", rise: 2.6, travel: 2, legends: "ibook", buttons: { "front-button": [[-27, 164], [27, 164], [27, 186], [-27, 186]] }, over: { "front-button": { cap: "plastic-charcoal", rise: 1.2 } } },
  pad: { w: 54, d: 44, gap: 40, mat: "plastic-black" },
  barrels: { r: 6, parts: [[-112, -62], [62, 112]] },
  plates: [
    ...slots(-112, 29, 50), ...slots(112, 29, 50),
    { x: -24, z: 31, w: 22, d: 6, h: 1.2, material: "plastic-black" }, { x: 24, z: 31, w: 22, d: 6, h: 1.2, material: "plastic-black" },
    { x: -28, z: 201, w: 0.7, d: 78, h: 0.15, material: "hole" }, { x: 28, z: 201, w: 0.7, d: 78, h: 0.15, material: "hole" }, { x: -46, z: 222, w: 11, d: 3.5, h: 0.2, material: "hole" },
  ],
  lidPlates: [{ x: -62, z: 13, w: 46, d: 9, h: 0.8, material: "plastic-black" }, { x: 62, z: 13, w: 46, d: 9, h: 0.8, material: "plastic-black" }],
  // the 12.1-inch screen
  screen: [246, 185], chin: 28,
};
// The PowerBook G3 of 1998: wide and black with rounded sides, a kidney-shaped button under a rounded trackpad.
// The base's soft waist, traced from the FireWire model's photograph; estimated for the G3 Series.
const G3_BASE = { side: [[0, 1], [0.25, 3.3], [0.4, 3.8], [0.72, 0], [0.86, 1], [1, 4]] as const, back: 10, front: 16, bow: 5 };
const PB_G3: LaptopSpec = {
  outline: { base: G3_BASE, lid: { side: [[0, 6], [0.2, 3], [0.48, 7], [0.75, 2], [0.9, 0], [1, 3]], back: 16, front: 14 } },
  size: [322.6, 264.2, 50.8], radius: 34, shell: "matt-black", lid: 17, open: 108, hinge: [20, 240], frame: "matt-black", latch: true,
  keys: { u: 18.6, gap: 2.2, layout: "powerbook-pad", last: "power", top: 48, well: "tray", cap: "plastic-black", rise: 2.6, travel: 2, legends: "ibook", buttons: { "front-button": [[-36, 173], [-20, 167], [0, 173], [20, 167], [36, 173], [37, 185], [28, 193], [0, 189], [-28, 193], [-37, 185]] }, over: { "front-button": { cap: "plastic-char", rise: 2 } } },
  pad: { w: 62, d: 44, gap: 50, mat: "plastic-char" },
  barrels: { r: 6, parts: [[-92, 92]] },
  plates: [...slots(-128, 36, 40), ...slots(128, 36, 40), { x: 0, z: 34, w: 16, d: 6, h: 1.2, r: 2.8, material: "plastic-black" }],
  // the 13.3-inch screen
  screen: [270, 203], chin: 24,
};

// The PowerBook 2400c: a small case with function keys, a trackpad and a button that reaches round its front corners.
const PB_2400: LaptopSpec = {
  size: [266.7, 215.9, 48.3], radius: 12, shell: "plastic-charcoal", lid: 14, open: 110, hinge: [12, 204], frame: "plastic-charcoal", latch: true,
  keys: { u: 17.6, gap: 2.2, layout: "powerbook-pad", last: "power", top: 22, well: "tray", cap: "plastic-char", rise: 2.6, travel: 2, legends: "ibook", buttons: { "front-button": [[-39, 147], [-34, 147], [-25, 160], [26, 160], [34, 147], [39, 147], [54, 175], [44, 181], [-44, 181], [-53, 175]] }, over: { "front-button": { cap: "plastic-charcoal", rise: 1.2 } } },
  pad: { w: 59, d: 47, gap: 35, mat: "plastic-black" },
  barrels: { r: 7, parts: [[-102, -72], [72, 102]] },
  // the two round keys behind the keyboard at the left
  plates: [-94, -84].map((x) => ({ x, z: 13, w: 6, d: 6, h: 1.2, r: 3, material: "plastic-black" as const })),
  lidPlates: [{ x: -34, z: 15, w: 36, d: 7, h: 0.8, material: "plastic-black" }, { x: 34, z: 15, w: 36, d: 7, h: 0.8, material: "plastic-black" }],
  // the 10.4-inch screen
  screen: [211, 158], chin: 32,
};

export const POWERBOOKS: Readonly<Record<string, LaptopSpec>> = {
  ...Object.fromEntries(["140", "145", "145b", "160", "165", "170", "180"].map((model) => [`macintosh-powerbook-${model}`, PB_100])),
  "macintosh-powerbook-165c": { ...PB_100, screen: [192, 120], chin: 70 },
  "macintosh-powerbook-180c": { ...PB_100, size: [285.8, 236.2, 59.4], screen: [171, 128], chin: 62 },
  "macintosh-powerbook-100": PB_100_SMALL,
  "macintosh-powerbook-150": PB_150,
  "macintosh-powerbook-2400c-180": PB_2400,
  ...Object.fromEntries(["210", "250", "280"].map((model) => [`macintosh-powerbook-duo-${model}`, DUO])),
  "macintosh-powerbook-duo-230": { ...DUO, keys: { ...DUO_KEYS, cap: "plastic-stone-grey" } },
  "macintosh-powerbook-duo-270c": DUO_COLOUR,
  "macintosh-powerbook-duo-280c": DUO_COLOUR,
  "macintosh-powerbook-duo-2300c-100": DUO_2300,
  ...Object.fromEntries(["1400c-117", "1400c-133", "1400cs-117", "1400c-166", "1400cs-133", "1400cs-166"].map((model) => [`macintosh-powerbook-${model}`, PB_1400])),
  ...Object.fromEntries(["520", "520c", "540", "540c", "500-with-powerpc"].map((model) => [`macintosh-powerbook-${model}`, PB_500])),
  // the 550c was black, with the 10.4-inch screen
  "macintosh-powerbook-550c": { ...PB_500, shell: "plastic-charcoal", frame: "plastic-charcoal", keys: { ...PB_500.keys, cap: "plastic-char", over: { "front-button": { cap: "plastic-charcoal", rise: 1.4 } } }, screen: [211, 158], chin: 36 },
  ...Object.fromEntries(["180", "200", "240"].map((model) => [`macintosh-powerbook-3400c-${model}`, PB_3400])),
  "powerbook-g3-1997": PB_3400,
  "powerbook-g3-series": PB_G3,
  // the FireWire model is thinner, with the 14.1-inch screen and bronze-coloured keys
  "powerbook-firewire": { ...PB_G3, outline: { base: G3_BASE, lid: { side: [[0, 4], [0.25, 0.5], [0.45, 1.8], [0.72, 0], [1, 1.5]], back: 16, front: 10 } }, keys: { ...PB_G3.keys, cap: "key-brown" }, size: [322.6, 264.2, 43.2], lid: 14, screen: [287, 215], chin: 17 },
  "macintosh-powerbook-190": PB_5300_GREY,
  "macintosh-powerbook-190cs": PB_5300,
  "macintosh-powerbook-5300-100": PB_5300_GREY,
  ...Object.fromEntries(["5300c-100", "5300ce-117", "5300cs-100"].map((model) => [`macintosh-powerbook-${model}`, PB_5300])),
};
