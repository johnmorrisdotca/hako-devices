import { PRESSINGS as NINTENDO_WATCH_PRESSINGS } from "./nintendo-watch-moving.ts";
import { PLACES as NINTENDO_WATCH_PLACES } from "./nintendo-watch-moving.ts";
import { OPENINGS as NINTENDO_WATCH_OPENINGS } from "./nintendo-watch-moving.ts";
import { PRESSINGS as NINTENDO_TV_PRESSINGS } from "./nintendo-tv-moving.ts";
import { PLACES as NINTENDO_TV_PLACES } from "./nintendo-tv-moving.ts";
import { OPENINGS as NINTENDO_TV_OPENINGS } from "./nintendo-tv-moving.ts";
import { PRESSINGS as NINTENDO_HANDHELDS_PRESSINGS } from "./nintendo-handhelds-moving.ts";
import { PLACES as NINTENDO_HANDHELDS_PLACES } from "./nintendo-handhelds-moving.ts";
import { OPENINGS as NINTENDO_HANDHELDS_OPENINGS } from "./nintendo-handhelds-moving.ts";
import { OPENINGS as LATE_OPENINGS, PLACES as LATE_PLACES, PRESSINGS as LATE_PRESSINGS } from "./nintendo-late-moving.ts";
import { FOLD_OPENINGS, FOLD_PLACES, FOLDS } from "./handheld-rows.ts";
// The rails and card slots of the 2017 handheld, its detachable controls and the smaller handheld.
// Coordinates are in millimetres from the middle of each foot, with the screen facing +Z.
import type { Opening, Place, Plug, Pressing } from "./moving.ts";

const left = "nintendo-switch-joy-con-left";
const right = "nintendo-switch-joy-con-right";
const pair = "nintendo-switch-joy-con";
const grip = "nintendo-switch-joy-con-grip";
const tablet = "nintendo-switch";
const lite = "nintendo-switch-lite";

const rails = (x: number, y: number): Record<string, Place> => ({
  "controller-1": { at: [-x, y, 0], into: [0, -1, 0], up: [0, 0, 1], takes: [left], own: true, sound: "plug" },
  "controller-2": { at: [x, y, 0], into: [0, -1, 0], up: [0, 0, 1], takes: [right], own: true, sound: "plug" },
});

const card = (x: number, y: number): Place => ({
  at: [x, y, 0], into: [0, -1, 0], up: [0, 0, 1], takes: ["nintendo-switch-game-card"],
  depth: 31, under: "card", behind: true, sound: "cartridge",
});

export const NINTENDO_PLACES: Record<string, Record<string, Place>> = {
  ...NINTENDO_WATCH_PLACES,
  ...NINTENDO_TV_PLACES,
  ...NINTENDO_HANDHELDS_PLACES,
  ...LATE_PLACES,
  [tablet]: {
    ...rails(86.5, 96),
    card: card(64.5, 100.6),
    "microsd-card": { at: [64, 5.4, -3.55], into: [0, 1, 0], up: [0, 0, -1], takes: ["microsd-card"], depth: 11, behind: true, under: "stand", sound: "card-click" },
  },
  [grip]: rails(20.5, 96),
  [lite]: {
    card: card(55, 89.8),
    "microsd-card": { at: [74, 5.4, -3.55], into: [0, 1, 0], up: [0, 0, -1], takes: ["microsd-card"], depth: 11, behind: true, under: "sd", sound: "card-click" },
  },
  ...FOLD_PLACES,
  "nintendo-2ds-ftr-001": { card: { at: [-14, 9, -63.5], into: [0, 0, 1], up: [0, 1, 0], takes: ["nintendo-3ds-game-card", "nintendo-ds-game-card"], depth: 34, behind: true, sound: "cartridge" } },
};

export const NINTENDO_PLUGS: Record<string, Plug> = {
  "game-boy-advance-battery-door": { at: [0, 0, 0], into: [0, 0, 1], up: [0, 1, 0] },
  [left]: { at: [16.5, 96, 0], into: [0, -1, 0], up: [0, 0, 1] },
  [right]: { at: [-16.5, 96, 0], into: [0, -1, 0], up: [0, 0, 1] },
  "nintendo-switch-game-card": { at: [0, 31, 0], into: [0, -1, 0], up: [0, 0, 1] },
};

const flap = (x: number, y: number): Opening => ({
  hinge: { at: [x, y, -5.6], axis: [1, 0, 0] }, angle: -108, angleFrom: null, sound: "lid",
});

export const NINTENDO_OPENINGS: Record<string, Record<string, Opening>> = {
  ...NINTENDO_WATCH_OPENINGS,
  ...NINTENDO_TV_OPENINGS,
  ...NINTENDO_HANDHELDS_OPENINGS,
  ...LATE_OPENINGS,
  "game-boy-advance-agb-001": {
    battery: { hinge: { at: [0, 2.7, -16.8], axis: [1, 0, 0] }, angle: -95, angleFrom: null, sound: "battery-door" },
    volume: { hinge: { at: [54.3, 15.5, -2.6], axis: [0, 0, 1] }, angle: 210, angleFrom: null, sound: "wheel" },
  },
  [tablet]: {
    card: flap(64.5, 101.5),
    stand: { hinge: { at: [64, 51, -5.6], axis: [1, 0, 0] }, angle: 56, angleFrom: null, sound: "lid" },
  },
  [lite]: {
    card: flap(55, 90.7),
    sd: { hinge: { at: [65, 4, -5.3], axis: [0, 1, 0] }, angle: 108, angleFrom: null, sound: "lid" },
  },
  ...FOLD_OPENINGS,
};

export const NINTENDO_PRESSINGS: Record<string, Pressing> = {
  ...NINTENDO_WATCH_PRESSINGS,
  ...NINTENDO_TV_PRESSINGS,
  ...NINTENDO_HANDHELDS_PRESSINGS,
  ...LATE_PRESSINGS,
  [tablet]: { sound: "pad-button" },
  [left]: { sound: "pad-button" },
  [right]: { sound: "pad-button" },
  [pair]: { sound: "pad-button" },
  [grip]: { sound: "pad-button" },
  [lite]: { sound: "pad-button" },
  "game-boy-advance-agb-001": { sound: "pad-button" },
  ...Object.fromEntries(FOLDS.map((m) => [m.key, { sound: "pad-button" as const }])),
  "nintendo-2ds-ftr-001": { sound: "pad-button" },
};
