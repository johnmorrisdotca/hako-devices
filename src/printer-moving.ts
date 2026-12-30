import type { Opening, Pressing } from "./moving.ts";

const hinge = (y: number, z: number, angle = -90): Opening => ({
  hinge: { at: [0, y, z], axis: [1, 0, 0] }, angle, angleFrom: null, sound: "lid",
});
const slide = (x: number, z: number): Opening => ({
  hinge: { at: [0, 0, 0], axis: [1, 0, 0] }, angle: 0, angleFrom: null, slide: [x, 0, z], sound: "tray",
});

const laser = {
  lid: hinge(189, -189, -65),
  tray: slide(-124, 0),
};
const laserII = {
  lid: { hinge: { at: [136, 105, 0], axis: [0, 0, 1] }, angle: -55, angleFrom: null, sound: "lid" } satisfies Opening,
  tray: slide(244, 0),
};
const upright = {
  cover: hinge(121, 96, -105),
  tray: slide(0, 139),
  extension: { ...slide(0, 119), after: "tray" },
};

export const PRINTER_OPENINGS: Record<string, Record<string, Opening>> = {
  imagewriter: { cover: hinge(114, -96, -98) },
  "imagewriter-ii": { cover: hinge(122, -43, -100) },
  "imagewriter-lq": { cover: hinge(117, -3, -95) },
  laserwriter: laser,
  "laserwriter-plus": laser,
  "laserwriter-iisc": laserII,
  "laserwriter-iint": laserII,
  "laserwriter-iintx": laserII,
  "laserwriter-iif": laserII,
  "laserwriter-iig": laserII,
  stylewriter: {
    cover: hinge(155, 58, -98), tray: hinge(10, 71, 90),
    extension: { ...slide(0, 0), slide: [0, 77, 0], after: "tray" },
  },
  "stylewriter-ii": upright,
  "stylewriter-1200": upright,
  "color-stylewriter-1500": upright,
  "portable-stylewriter": { cover: hinge(45, -79, -105) },
  "color-stylewriter-2500": { cover: hinge(150, -46, -70), tray: slide(0, 92) },
  "color-stylewriter-4500": { cover: hinge(196, -110, -60) },
  "color-stylewriter-2400": { cover: hinge(150, -46, -70), tray: slide(0, 92) },
  "color-stylewriter-2200": { cover: hinge(52, -74, -105) },
};

export const PRINTER_PRESSINGS: Record<string, Pressing> = {
  imagewriter: { sound: "click-key" },
  "imagewriter-ii": { sound: "flat-key" },
  "imagewriter-lq": { sound: "flat-key" },
  laserwriter: { sound: "click-key" },
  "laserwriter-plus": { sound: "click-key" },
  stylewriter: { sound: "click-key" },
  "stylewriter-ii": { sound: "click-key" },
  "stylewriter-1200": { sound: "click-key" },
  "color-stylewriter-1500": { sound: "click-key" },
  "portable-stylewriter": { sound: "flat-key" },
  "color-stylewriter-2500": { sound: "click-key" },
  "color-stylewriter-4500": { sound: "click-key" },
  "color-stylewriter-2400": { sound: "click-key" },
  "color-stylewriter-2200": { sound: "click-key" },
};
