import type { Opening, Place, Plug, Pressing, WireFacts } from "./moving.ts";

const up = [0, 1, 0] as const;
const down = [0, -1, 0] as const;
const back = [0, 0, -1] as const;
const front = [0, 0, 1] as const;
const left = [-1, 0, 0] as const;
const dock = "sony-ac-d50";
const carrier = "sony-ebp-9lc";
const d50 = "sony-d-50";
export const cdCentre = [0, 32.25, -1] as const;
export const cdHinge = [0, 35, -64.5] as const;

// Angles, slide distances and key travel are estimates from the open and closed views.
export const PLAYER_OPENINGS: Record<string, Record<string, Opening>> = {
  [carrier]: {
    door: { hinge: { at: [0, 0, 15], axis: left }, angle: 0, slide: [0, 0, 5], lift: [0, -12, 85], angleFrom: null, sound: "lid" },
  },
  [d50]: {
    lid: { hinge: { at: cdHinge, axis: left }, angle: 74, angleFrom: null, sound: "lid" },
    power: { hinge: { at: [8, 6.8, 66], axis: up }, angle: 0, slide: [4.2, 0, 0], angleFrom: null, sound: "slide-switch" },
    volume: { hinge: { at: [44, 6.8, 57.5], axis: up }, angle: 160, angleFrom: null, sound: "wheel" },
  },
};

export const PLAYER_PLACES: Record<string, Record<string, Place>> = {
  [carrier]: {
    door: { at: [0, 0, 15], into: up, up: back, takes: ["sony-ebp-9lc-door"], own: true, refit: true, behind: true, sound: "plug" },
  },
  [d50]: {
    disc: { at: cdCentre, into: down, up: front, takes: ["compact-disc"], under: "lid", window: true, carried: true, sound: "disc" },
    power: { at: [0, 10.5, -66.25], into: front, up, takes: [dock], behind: true, sound: "plug" },
    carrier: { at: [0, 0, 0], into: up, up: back, takes: [carrier], behind: true, sound: "plug" },
  },
};
export const PLAYER_PLUGS: Record<string, Plug> = {
  [dock]: { at: [0, 14.5, 26], into: front, up },
  [carrier]: { at: [0, 31, 30], into: up, up: back },
  "sony-ebp-9lc-door": { at: [0, 0, 0], into: up, up: back },
};
export const PLAYER_WIRES: Record<string, WireFacts> = {
  [dock]: { length: 1500, lengthFrom: null, thick: 4.2, thickFrom: null },
};
export const PLAYER_PRESSINGS: Record<string, Pressing> = {
  [carrier]: { sound: "click-key" },
  [d50]: { sound: "click-key" },
};
