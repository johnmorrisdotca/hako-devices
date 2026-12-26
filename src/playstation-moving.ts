import type { Opening, Place, Plug, Pressing } from "./moving.ts";

// Each slot-loading drive seats the 120 mm disc out of sight. The label
// faces left on the upright console and up on the horizontal one.
export const PLAYSTATION_PLACES: Record<string, Record<string, Place>> = {
  "playstation-3-original": {
    disc: { at: [84, 64, 23], into: [0, -1, 0], up: [0, 0, -1], takes: ["blu-ray-disc"], sound: "disc" },
  },
  "playstation-5": {
    disc: { at: [26, 84, 47], into: [1, 0, 0], up: [0, 1, 0], takes: ["blu-ray-disc"], sound: "disc" },
    stand: { at: [-3, 0, -39], into: [0, 1, 0], up: [0, 0, -1], takes: ["playstation-5-stand"], sound: "plug" },
  },
};

export const PLAYSTATION_PLUGS: Record<string, Plug> = {
  "blu-ray-disc": { at: [0, 60, 0.6], into: [0, 0, -1], up: [0, 1, 0] },
  "playstation-5-stand": { at: [0, 14.5, 0], into: [0, 1, 0], up: [0, 0, -1] },
};

export const PLAYSTATION_OPENINGS: Record<string, Record<string, Opening>> = {
  // Hinge stop and distance out from the service bay are estimates.
  "playstation-3-original": {
    cards: { hinge: { at: [-81, 66, 98], axis: [-1, 0, 0] }, angle: 88, angleFrom: null, sound: "lid" },
    drive: { hinge: { at: [-162.5, 23, -24], axis: [0, 1, 0] }, angle: 0, angleFrom: null, slide: [-32, 0, 0], sound: "slide-switch" },
  },
};

export const PLAYSTATION_PRESSINGS: Record<string, Pressing> = {
  "playstation-5": { sound: "click-key" },
  "playstation-3-original": { sound: "flat-key" },
};
