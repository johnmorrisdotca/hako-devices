// Samsung's Galaxy Tab tablets with a home key, and the earlier ones without. Sizes are from each model's article; the fronts are read from photographs of each model
// (data/drawn-from.json). A back or an edge that no photograph shows follows a sister model of the same years. No marks.
import type { SlabBody } from "./slab-body.ts";

/** The keys down the right edge and the sockets of the small tablets held upright. */
const upright = (w: number) => ({
  right: [["button", 36, 11, "power"], ["button", 60, 22, "volume"], ["tray", 92, 16]],
  top: [["jack", w * 0.3, 3.5]],
  bottom: [["grille", w * 0.3, 11], ["micro-usb", w / 2], ["grille", w * 0.7, 11]],
}) as const;

/** A white tablet's back: plain, inside its silver rim, the camera in the middle near the top. */
const whiteBack = (w: number, h: number, speaker = true): SlabBody["back"] => ({
  rise: 0.5,
  lenses: [[w / 2, 12, 4.2]],
  panels: [[1.4, h - 2.8, "plastic-white", 1.4, 10]],
  ...(speaker ? { slots: [[w / 2 - 14, h - 13, 28, 2.2, 1.1]] as const } : {}),
});

const lite: SlabBody = { key: "samsung-galaxy-tab-3-lite-7-0", shell: "shell-silver", face: "plastic-white", paleDrawing: true, r: 12, edge: 3.6, screen: [89.89, 153.41, 19, 0.8], front: { receiver: [15, 1.6, 9], key: [182.5, 14, 4.6, 2.3] }, back: { ...whiteBack(116.4, 193.4), lenses: [[58.2, 13, 4.2]] }, ...upright(116.4) };

/** The wide tablets of 2011: a black front in a silver rim, a pale back. */
const first = (key: string, w: number, h: number, screen: SlabBody["screen"]): SlabBody => ({
  key,
  shell: "shell-silver",
  r: 11,
  edge: 3,
  wide: true,
  screen,
  front: { camera: [w / 2, screen[2] / 2, 1.5] },
  back: { rise: 0.5, lenses: [[w / 2 - 6, 11, 4]], flash: [[w / 2 + 6, 11, 2.2]], panels: [[1.4, h - 2.8, "plastic-white", 1.4, 9]] },
  top: [["button", 36, 13, "power"], ["button", 62, 24, "volume"], ["tray", 92, 18], ["jack", w - 40, 3.5]],
  bottom: [["dock-30", w / 2]],
});

/** The wide tablets of 2014 with a home key under the picture, speakers in the two sides and the keys along the top. */
const home = (key: string, shell: SlabBody["shell"], face: SlabBody["face"], back: "plastic-white" | "leather-black", w: number, h: number, screen: SlabBody["screen"], r: number): SlabBody => ({
  key,
  shell,
  face,
  paleDrawing: face !== undefined,
  r,
  edge: 2.4,
  wide: true,
  screen,
  front: { camera: [w / 2 - 14, screen[2] / 2, 1.5], key: [h - (h - screen[2] - screen[1]) / 2, 15, 5, 1.8] },
  back: { rise: 0.6, lenses: [[w / 2, 12, 4.4]], flash: [[w / 2 + 10, 12, 2]], panels: [[1.2, h - 2.4, back, 1.2, r - 1]] },
  top: [["button", 34, 11, "power"], ["button", 58, 22, "volume"]],
  left: [["grille", h / 2, 28]],
  right: [["grille", h / 2 - 24, 28], ["micro-usb", h / 2 + 12]],
});

export const SAMSUNG_TAB_HOME_BODIES: readonly SlabBody[] = [
  first("samsung-galaxy-tab-8-9", 230.9, 157.8, [191.7, 119.8, 19, 0.8]),
  first("samsung-galaxy-tab-10-1", 256.7, 175.3, [217.55, 135.97, 19.6, 0.8]),
  { ...first("samsung-galaxy-tab-10-1v", 246.2, 170.4, [217.55, 135.97, 17.2, 0.8]), r: 8, edge: 4 },
  { key: "samsung-galaxy-tab-3-7-0", shell: "shell-silver", face: "plastic-white", paleDrawing: true, r: 12, edge: 3.6, screen: [89.89, 153.41, 17, 0.8], front: { camera: [78, 8.5, 1.4], receiver: [15, 1.6, 8.5], key: [178.5, 14, 4.6, 2.3] }, back: whiteBack(111.1, 188), ...upright(111.1) },
  { key: "samsung-galaxy-tab-3-8-0", shell: "shell-silver", face: "plastic-white", paleDrawing: true, r: 13, edge: 3, screen: [107.7, 172.3, 18.7, 0.8], front: { camera: [46, 8, 1.5], receiver: [15, 1.6, 8], key: [200.5, 17, 5, 2.5] }, back: whiteBack(123.8, 209.8), ...upright(123.8) },
  lite,
  { ...lite, key: "samsung-galaxy-tab-3-v" },
  { ...lite, key: "samsung-galaxy-tab-3-ve" },
  { ...lite, key: "samsung-galaxy-tab-e-lite-7-0" },
  { key: "samsung-galaxy-tab-4-7-0", shell: "shell-silver", face: "plastic-white", paleDrawing: true, r: 8, edge: 2.8, screen: [94.2, 150.8, 18, 0.8], front: { camera: [78, 7.5, 1.4], receiver: [15, 1.6, 8], key: [178, 15, 4.8, 1.6] }, back: whiteBack(107.9, 186.9), ...upright(107.9) },
  { key: "samsung-galaxy-tab-4-8-0", shell: "shell-silver", face: "plastic-white", paleDrawing: true, r: 9, edge: 2.6, screen: [107.7, 172.3, 18.8, 0.8], front: { camera: [86, 8, 1.4], receiver: [15, 1.6, 8.5], key: [200.5, 16, 5, 1.7] }, back: whiteBack(124, 210), ...upright(124) },
  home("samsung-galaxy-tab-4-10-1-tab-4-education", "shell-silver", "plastic-white", "plastic-white", 243.4, 176.4, [217.55, 135.97, 19.5, 0.8], 12),
  { key: "samsung-galaxy-tab-pro-8-4", shell: "shell-silver", face: "plastic-white", paleDrawing: true, r: 9, edge: 2.4, screen: [113.1, 180.9, 18.5, 0.8], front: { camera: [97, 8, 1.6], receiver: [15, 1.6, 9], key: [209.5, 14, 4.6, 1.5] }, back: { rise: 0.6, lenses: [[64.25, 13, 4.4]], flash: [[75, 13, 2]], panels: [[1.2, 216.6, "plastic-white", 1.2, 8]] }, ...upright(128.5) },
  home("samsung-galaxy-tab-pro-10-1", "shell-graphite", undefined, "leather-black", 243.1, 171.4, [217.55, 135.97, 16.5, 0.8], 9),
  home("samsung-galaxy-tab-pro-12-2", "shell-graphite", undefined, "leather-black", 295.4, 203.7, [262.8, 164.2, 18, 0.8], 9),
  // 2015: the small Tab S2, on the body of the large one.
  { key: "samsung-galaxy-tab-s2-8-0", shell: "shell-silver", face: "plastic-white", paleDrawing: true, r: 9, edge: 1.6, screen: [121.9, 162.6, 17.5, 0.8], front: { camera: [88, 7.5, 1.3], key: [189, 14, 5, 2.4] }, back: { plateau: [61.4, 5, 12, 12, 3, 0.7, "alu"], rise: 1.1, lenses: [[67.4, 11, 3.6]], contacts: [[36, 22, 2.7], [36, 176, 2.7]] }, right: [["button", 30, 11, "power"], ["button", 57, 22, "volume"]], top: [["grille", 30, 16], ["grille", 105, 16]], bottom: [["jack", 30, 3.5], ["micro-usb", 67.4]] },
  { key: "samsung-galaxy-tab-s2-8-0-2016", shell: "shell-silver", face: "plastic-white", paleDrawing: true, r: 9, edge: 1.6, screen: [121.9, 162.6, 17.5, 0.8], front: { camera: [88, 7.5, 1.3], key: [189, 14, 5, 2.4] }, back: { plateau: [61.4, 5, 12, 12, 3, 0.7, "alu"], rise: 1.1, lenses: [[67.4, 11, 3.6]], contacts: [[36, 22, 2.7], [36, 176, 2.7]] }, right: [["button", 30, 11, "power"], ["button", 57, 22, "volume"]], top: [["grille", 30, 16], ["grille", 105, 16]], bottom: [["jack", 30, 3.5], ["micro-usb", 67.4]] },
  // 2016: the Tab A with a pen, taller and narrower than the one without.
  { key: "samsung-galaxy-tab-a-10-1-with-s-pen-2016", shell: "shell-graphite", r: 9, edge: 3, screen: [135.97, 217.55, 13.5, 1], front: { camera: [82.1, 4, 1.3], key: [238.2, 16, 5, 2.4] }, back: { plateau: [70, 11, 24, 12, 3.5, 0.7, "alu-dark"], rise: 1, lenses: [[76, 17, 4.4]], flash: [[88, 17, 2.4]] }, right: [["button", 32, 11, "power"], ["button", 62, 20, "volume"], ["tray", 105, 24]], top: [["jack", 30, 3.5]], bottom: [["micro-usb", 82.1], ["round", 148, 5.5]] },
  // 2017: the Tab S3, glass in front and behind.
  { key: "samsung-galaxy-tab-s3", shell: "matte-black", r: 11, edge: 1.4, landscape: true, screen: [147.83, 197.1, 19.8, 0.8], front: { camera: [103, 9.5, 1.5], key: [227, 15, 5, 2.4] }, back: { plateau: [72.5, 7, 24, 12, 4, 0.7, "plastic-gloss"], rise: 1, lenses: [[79, 13, 4.2]], flash: [[90, 13, 2]], panels: [[1.2, 234.6, "plastic-gloss", 1.2, 10]], contacts: [[163, 110, 1.4], [163, 118, 1.4], [163, 126, 1.4]] }, right: [["button", 30, 11, "power"], ["button", 57, 22, "volume"], ["tray", 110, 22]], top: [["grille", 28, 22], ["jack", 68, 3.5], ["grille", 141, 22]], bottom: [["grille", 28, 22], ["usb-c", 84.5], ["grille", 141, 22]] },
  // 2018: the Tab S4, the first without a home key.
  { key: "samsung-galaxy-tab-s4", shell: "shell-graphite", r: 9, edge: 1.4, landscape: true, screen: [141.35, 226.16, 11.5, 3], front: { camera: [88, 5.8, 1.5], speakers: [[1.6, 1.6, 5.8, 72]] }, back: { plateau: [70, 6.5, 24, 12, 4, 0.7, "plastic-gloss"], rise: 1, lenses: [[76.5, 12.5, 4.2]], flash: [[87.5, 12.5, 2]], panels: [[1.2, 246.9, "plastic-gloss", 1.2, 8]] }, right: [["button", 32, 11, "power"], ["button", 58, 22, "volume"], ["tray", 110, 22]], top: [["grille", 27, 20], ["jack", 62, 3.5], ["grille", 137, 20]], bottom: [["grille", 27, 20], ["usb-c", 82.15], ["grille", 137, 20]] },
  // 2019: the Tab S6, with a groove behind where the pen clings.
  { key: "samsung-galaxy-tab-s6", shell: "shell-cool-grey", r: 9, edge: 1.2, landscape: true, screen: [141.35, 226.16, 9.2, 3], front: { camera: [79.75, 4.6, 1.3] }, back: { plateau: [7, 8, 12, 27, 5.5, 0.7, "alu-dark"], rise: 1.1, lenses: [[13, 15, 3.9], [13, 27, 3.9]], flash: [[24, 15, 1.7]], patches: [[22, 34, 8, 140, 3.5, "alu-dark"]] }, right: [["button", 32, 11, "power"], ["button", 58, 22, "volume"], ["tray", 110, 22]], top: [["grille", 27, 20], ["grille", 132, 20]], bottom: [["grille", 27, 20], ["usb-c", 79.75], ["grille", 132, 20]] },
  // 2016: the TabPro S, a flat white tablet of three by two.
  { key: "samsung-galaxy-tabpro-s", shell: "shell-silver", r: 9, edge: 1.6, wide: true, screen: [253.6, 169.1, 14.8, 1], front: { camera: [145.15, 7.4, 1.6] }, back: { rise: 0.6, lenses: [[145.15, 13, 4.4]], flash: [[157, 13, 2]], panels: [[1.2, 196.4, "plastic-white", 1.2, 8]] }, top: [["button", 34, 11, "power"]], right: [["button", 42, 22, "volume"], ["jack", 100, 3.5], ["usb-c", 120]] },
  // Drawn on their sisters: the Tab 7.7 on the 7.0 Plus, the Tab S 8.4 and 10.5 on the Tab Pro of their sizes, with the two snaps for a cover on the back.
  { key: "samsung-galaxy-tab-7-7", shell: "shell-silver", r: 11, edge: 2.6, screen: [103.6, 165.8, 15.4, 1], front: { camera: [98, 7.6, 1.6] }, back: { rise: 0.5, lenses: [[24, 17, 5.2]], flash: [[35, 17, 2.3]] }, right: [["button", 28, 11, "power"], ["button", 54, 22, "volume"]], bottom: [["dock-30", 66.5]] },
  { key: "samsung-galaxy-tab-s-8-4", shell: "shell-silver", face: "plastic-white", paleDrawing: true, r: 9, edge: 1.6, screen: [113.1, 180.9, 16, 0.8], front: { camera: [92, 8, 1.5], receiver: [15, 1.6, 8.4], key: [204.8, 14, 4.6, 1.5] }, back: { rise: 0.6, lenses: [[62.8, 13, 4.2]], flash: [[73.5, 13, 2]], contacts: [[28, 34, 3], [28, 168, 3]], panels: [[1.2, 210.4, "plastic-white", 1.2, 8]] }, ...upright(125.6) },
  { ...home("samsung-galaxy-tab-s-10-5", "shell-silver", "plastic-white", "plastic-white", 247.3, 177.3, [226.2, 141.4, 16.5, 0.8], 9), edge: 1.6 },
];
