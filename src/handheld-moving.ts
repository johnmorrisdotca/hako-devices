import type { Opening, Place, Plug, Pressing } from "./moving.ts";

const rear = { at: [0, 0, 0], into: [0, 0, 1], up: [0, 1, 0] } as const;
const cell = { at: [0, 5.8, 0], into: [0, 0, 1], up: [0, 1, 0] } as const;
const chain = { at: [0, 0, 0], into: [0, -1, 0], up: [0, 0, 1] } as const;

const clasp: Opening = { hinge: { at: [0, 0, 0], axis: [0, 1, 0] }, angle: 0, angleFrom: null, slide: [0, 0, 3.4], sound: "click-key" };

// The screw cover lifts off before the two button cells. All travels are estimates.
export const HANDHELD_OPENINGS: Record<string, Record<string, Opening>> = {
  "bandai-tamagotchi": {
    back: { hinge: { at: [0, 0, 0], axis: [0, 1, 0] }, angle: 0, angleFrom: null, slide: [0, 0, -12], lift: [0, -40, -12], sound: "lid" },
    clasp,
  },
  "tamagotchi-chain": {
    clasp,
  },
};

export const HANDHELD_PLACES: Record<string, Record<string, Place>> = {
  "bandai-tamagotchi": {
    chain: { ...chain, at: [0, 54, -9], takes: ["tamagotchi-chain"], own: true, refit: true, sound: "plug" },
    back: { ...rear, takes: ["tamagotchi-battery-door"], own: true, refit: true, behind: true, sound: "plug" },
    "cell-1": { ...cell, at: [-6.7, 19, -10.6], takes: ["tamagotchi-lr44"], own: true, refit: true, behind: true, under: "back", sound: "plug" },
    "cell-2": { ...cell, at: [6.7, 19, -10.6], takes: ["tamagotchi-lr44"], own: true, refit: true, behind: true, under: "back", sound: "plug" },
  },
};

export const HANDHELD_PLUGS: Record<string, Plug> = {
  "tamagotchi-chain": chain,
  "tamagotchi-battery-door": rear,
  "tamagotchi-lr44": cell,
};

export const HANDHELD_PRESSINGS: Record<string, Pressing> = {
  "bandai-tamagotchi": { sound: "rubber-key" },
};
