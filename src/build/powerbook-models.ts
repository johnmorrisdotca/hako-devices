// The PowerBooks before the G4, one row for each body and what a model changes of it. Dark grey, deep, with a trackball under the keys.
import type { LaptopSpec } from "./laptop.ts";

// The PowerBook 140 to 180c: one case, a hinge of five barrels with the speaker in the middle one, the ball between two curved buttons.
const PB_100: LaptopSpec = {
  size: [285.8, 236.2, 57.1], radius: 8, shell: "shell-slate", lid: 22, open: 112, hinge: [16, 218], frame: "shell-slate",
  keys: { u: 18.6, gap: 2.2, layout: "powerbook", top: 32, well: "tray", cap: "shell-slate", rise: 3, travel: 2.4, legends: "ibook", over: { "ball-button": { rise: 3.4 }, "front-button": { rise: 3.8 } } },
  ball: { z: 158, r: 14 },
  barrels: { r: 8.5, parts: [[-128, -98], [-98, -45], [-45, 45], [45, 98], [98, 128]], slots: 20 },
  plates: [{ x: 0, z: 27, w: 266, d: 6, h: 2.5, material: "shell-slate" }, { x: 0, z: 127.5, w: 278, d: 4, h: 2, material: "shell-slate" }],
  lidPanel: { w: 232, ends: 48, middle: 72 }, grooves: { w: 250, n: 22 }, slide: true,
  left: [["vent", 100, { long: 30 }]], right: [["floppy", 81]], rear: [["door", 9, 177], ["lock", 208], ["jack", 272]],
  // the 9.8-inch screen; the colour models have smaller ones
  screen: [211, 132], chin: 58,
};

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
  lidHoles: { cols: 4, rows: 4, z: 11, h: 1 },
  left: [["card", 105]], right: [["floppy", 150]], rear: [["jack", 23], ["door", 34, 118], ["ir", 241]],
  // the 10.4-inch screen; the grey-scale models have the 9.5-inch one
  screen: [211, 158], chin: 28,
};
const PB_5300_GREY: LaptopSpec = { ...PB_5300, size: [292.1, 215.9, 50.8], lid: 16, screen: [193, 145], chin: 34 };

export const POWERBOOKS: Readonly<Record<string, LaptopSpec>> = {
  ...Object.fromEntries(["140", "145", "145b", "160", "165", "170", "180"].map((model) => [`macintosh-powerbook-${model}`, PB_100])),
  "macintosh-powerbook-165c": { ...PB_100, screen: [192, 120], chin: 70 },
  "macintosh-powerbook-180c": { ...PB_100, size: [285.8, 236.2, 59.4], screen: [171, 128], chin: 62 },
  "macintosh-powerbook-190": PB_5300_GREY,
  "macintosh-powerbook-190cs": PB_5300,
  "macintosh-powerbook-5300-100": PB_5300_GREY,
  ...Object.fromEntries(["5300c-100", "5300ce-117", "5300cs-100"].map((model) => [`macintosh-powerbook-${model}`, PB_5300])),
};
