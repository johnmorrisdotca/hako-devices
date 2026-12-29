import type { Opening, Place, Plug, Pressing } from "./moving.ts";

// The camera is seen from the lens end. The left-hand end of the
// lens cover is its on position. Distances and swing are estimates.
const key = "apple-quicktake-100";
const hatch = "quicktake-100-battery-door";
const cell = "quicktake-100-aa";
const up = [0, 1, 0] as const;
const front = [0, 0, 1] as const;
const into = [0, 1, 0] as const;
const centre = [0, 0, 0] as const;

export const hatchPivot = [-33, 2, -11] as const;
export const cells = [
  [-54, 25, -11],
  [-39, 17, -11],
  [-39, 33, -11],
] as const;

const slide = (at: Opening["hinge"]["at"], travel: Opening["slide"]): Opening => ({
  hinge: { at, axis: up }, slide: travel, angle: 0, angleFrom: null, sound: "slide-switch",
});
export const QUICKTAKE_OPENINGS: Record<string, Record<string, Opening>> = {
  [key]: {
    cover: slide([-4, 30, 70], [-26, 0, 0]),
    port: slide([66, 22, 0], [0, 0, 29]),
    "battery-door": { hinge: { at: hatchPivot, axis: front }, angle: 105, angleFrom: null, sound: "battery-door" },
    "cell-1": { hinge: { at: cells[0], axis: up }, angle: 0, angleFrom: null, slide: [0, -57, 0], after: "battery-door", sound: "plug" },
    "cell-2": { hinge: { at: cells[1], axis: up }, angle: 0, angleFrom: null, slide: [0, -64, 0], after: "battery-door", sound: "plug" },
    "cell-3": { hinge: { at: cells[2], axis: up }, angle: 0, angleFrom: null, slide: [0, -56, 0], after: "cell-2", sound: "plug" },
  },
};
export const QUICKTAKE_PLUGS: Record<string, Plug> = {
  [hatch]: { at: centre, into, up: front },
  [cell]: { at: centre, into, up: front },
};

const battery = (i: number): Place => ({
  at: cells[i], into, up: i === 1 ? front : [0, 0, -1], own: true, refit: true,
  behind: true, takes: [cell], under: "battery-door", sound: "plug",
});
export const QUICKTAKE_PLACES: Record<string, Record<string, Place>> = {
  [key]: {
    "battery-door": { at: hatchPivot, into, up: front, own: true, refit: true, behind: true, takes: [hatch], sound: "battery-door" },
    "cell-1": battery(0), "cell-2": battery(1), "cell-3": battery(2),
  },
};
export const QUICKTAKE_PRESSINGS: Record<string, Pressing> = {
  [key]: { sound: "click-key" },
};
