import type { Opening, Place, Plug, Pressing } from "./moving.ts";

// Each slot-loading drive seats the 120 mm disc out of sight. The label
// faces left on the upright console and up on the horizontal one.
export const PLAYSTATION_PLACES: Record<string, Record<string, Place>> = {
  "playstation-5": {
    disc: { at: [26, 84, 47], into: [1, 0, 0], up: [0, 1, 0], takes: ["blu-ray-disc"], sound: "disc" },
    stand: { at: [-3, 0, -39], into: [0, 1, 0], up: [0, 0, -1], takes: ["playstation-5-stand"], sound: "plug" },
  },
};

export const PLAYSTATION_PLUGS: Record<string, Plug> = {
  "blu-ray-disc": { at: [0, 60, 0.6], into: [0, 0, -1], up: [0, 1, 0] },
  "playstation-5-stand": { at: [0, 14.5, 0], into: [0, 1, 0], up: [0, 0, -1] },
};

export const PLAYSTATION_OPENINGS: Record<string, Record<string, Opening>> = {};

export const PLAYSTATION_PRESSINGS: Record<string, Pressing> = {
  "playstation-5": { sound: "click-key" },
};
