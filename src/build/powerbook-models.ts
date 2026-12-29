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

export const POWERBOOKS: Readonly<Record<string, LaptopSpec>> = {
  ...Object.fromEntries(["140", "145", "145b", "160", "165", "170", "180"].map((model) => [`macintosh-powerbook-${model}`, PB_100])),
  "macintosh-powerbook-165c": { ...PB_100, screen: [192, 120], chin: 70 },
  "macintosh-powerbook-180c": { ...PB_100, size: [285.8, 236.2, 59.4], screen: [171, 128], chin: 62 },
};
