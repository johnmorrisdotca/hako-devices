// Samsung's Galaxy Tab A of 2015 and 2016. Sizes are from each model's article; the fronts are read from photographs of the Tab A 9.7 and 7.0 (data/drawn-from.json),
// and the backs follow their sisters of the same years. No marks.
import type { SlabBody } from "./slab-body.ts";

/** A Tab A of 2015: four by three, a home key under the picture, a plain back with the camera in the middle. */
const four = (key: string, w: number, h: number, screen: SlabBody["screen"]): SlabBody => ({
  key,
  shell: "shell-graphite",
  r: 9,
  edge: 2.6,
  screen,
  front: { camera: [w * 0.72, screen[2] / 2, 1.4], key: [h - (h - screen[2] - screen[1]) / 2, 13, 5, 2.4] },
  back: { rise: 0.6, lenses: [[w / 2, 12, 4.2]] },
  right: [["button", 30, 11, "power"], ["button", 57, 22, "volume"], ["tray", 100, 18]],
  top: [["grille", w * 0.3, 14], ["grille", w * 0.7, 14]],
  bottom: [["jack", w * 0.25, 3.5], ["micro-usb", w / 2]],
});

export const SAMSUNG_TAB_A_BODIES: readonly SlabBody[] = [
  { ...four("samsung-galaxy-tab-a-8-0-2015", 137.9, 208.3, [121.9, 162.6, 21, 0.8]) },
  { ...four("samsung-galaxy-tab-a-8-0-with-s-pen-2015", 137.9, 208.4, [121.9, 162.6, 21, 0.8]), bottom: [["jack", 34.5, 3.5], ["micro-usb", 68.95], ["round", 122, 5]] },
  { ...four("samsung-galaxy-tab-a-9-7-2015", 166.8, 242.5, [147.83, 197.1, 22, 0.8]), landscape: true },
  { ...four("samsung-galaxy-tab-a-9-7-with-s-pen-2015", 166.8, 242.5, [147.83, 197.1, 22, 0.8]), landscape: true, bottom: [["jack", 41.7, 3.5], ["micro-usb", 83.4], ["round", 148, 5]] },
  // 2016: the small Tab A, white, with a home key.
  { key: "samsung-galaxy-tab-a-7-0-2016", shell: "shell-silver", face: "plastic-white", paleDrawing: true, r: 9, edge: 3, screen: [94.2, 150.8, 18, 0.8], front: { camera: [78, 8.5, 1.4], receiver: [15, 1.6, 8.5], key: [177.9, 14, 4.8, 2.2] }, back: { rise: 0.5, lenses: [[54.4, 12, 4.2]], panels: [[1.4, 184.1, "plastic-white", 1.4, 8]], slots: [[40, 172, 28, 2.2, 1.1]] }, right: [["button", 36, 11, "power"], ["button", 60, 22, "volume"], ["tray", 92, 16]], top: [["jack", 32, 3.5]], bottom: [["micro-usb", 54.4]] },
  // 2025 and 2026: the large FE+ and S+, on the pattern of their smaller and larger sisters.
  { key: "samsung-galaxy-tab-s10-fe-plus", shell: "shell-cool-grey", r: 11, edge: 1, wide: true, screen: [282.1, 176.3, 9.2, 4], front: { camera: [150.3, 4, 1.3] }, back: { rise: 1.1, lenses: [[286, 12.8, 5.3]], mics: [[275.5, 12.8, 0.6]], patches: [[2.4, 5, 1.6, 184.7, 0.8, "glass-blue"], [296.6, 5, 1.6, 184.7, 0.8, "glass-blue"]] }, top: [["button", 227, 16, "volume"], ["button", 247, 11, "power"]], right: [["usb-c", 97.35]] },
  { key: "samsung-galaxy-tab-s12-plus", shell: "shell-space-grey", r: 9, edge: 1.2, wide: true, screen: [271.4, 169.6, 9.1, 3], front: { camera: [144.75, 4.9, 1.3] }, back: { rise: 1.1, lenses: [[262.5, 14, 4.2], [274.5, 14, 4.2]], flash: [[252.5, 14, 2]], patches: [[149.5, 10, 76, 8, 3.6, "plastic-char"]] }, top: [["button", 46, 14, "power"], ["button", 75, 22, "volume"]], right: [["usb-c", 93.9]] },
];
