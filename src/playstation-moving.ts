import type { Opening, Place, Plug, Pressing } from "./moving.ts";

// Both slot loaders seat the disc out of sight. The seating depths are estimates.
// The label faces left on the upright console and up on the horizontal one.
export const PLAYSTATION_PLACES: Record<string, Record<string, Place>> = {
  "psp-psp-1000": {
    pack: { at: [58, 37, -9.3], into: [0, 0, 1], up: [0, 1, 0], takes: ["psp-1000-battery"], own: true, refit: true, under: "battery", behind: true, sound: "plug" },
    disc: { at: [0, 37, -8.6], into: [0, 0, 1], up: [0, 1, 0], takes: ["umd"], under: "lid", behind: true, sound: "disc" },
  },
  "playstation-vita-pch-1000": {
    card: { at: [-16, 83.74, 4.6], into: [0, -1, 0], up: [0, 0, 1], takes: ["playstation-vita-game-card"], under: "card", behind: true, sound: "cartridge" },
  },
  "ps-one-scph-100": {
    disc: { at: [0, 33.6, 4], into: [0, -1, 0], up: [0, 0, 1], takes: ["compact-disc"], under: "lid", sound: "disc" },
  },
  "playstation-2-slim": {
    disc: { at: [45, 24, 5], into: [0, -1, 0], up: [0, 0, 1], takes: ["compact-disc"], under: "lid", sound: "disc" },
  },
  "playstation-3-original": {
    disc: { at: [84, 64, 23], into: [0, -1, 0], up: [0, 0, -1], takes: ["blu-ray-disc"], enclosed: true, sound: "disc" },
    // Estimated seating depths leave each card's grip accessible under the raised cover.
    "compactflash-card": { at: [-112, 58, 102], into: [0, 0, -1], up: [0, 1, 0], takes: ["compactflash-card"], under: "cards", holds: "cards", sound: "card-click" },
    "sd-card": { at: [-66, 58, 102], into: [0, 0, -1], up: [0, 1, 0], takes: ["sd-card"], under: "cards", holds: "cards", sound: "card-click" },
    "memory-stick": { at: [-33, 58, 102], into: [0, 0, -1], up: [0, 1, 0], takes: ["memory-stick"], under: "cards", holds: "cards", sound: "card-click" },
  },
  "playstation-5": {
    disc: { at: [26, 84, 47], into: [1, 0, 0], up: [0, 1, 0], takes: ["blu-ray-disc"], sound: "disc" },
    stand: { at: [-3, 0, -39], into: [0, 1, 0], up: [0, 0, -1], takes: ["playstation-5-stand"], sound: "plug" },
  },
};

export const PLAYSTATION_PLUGS: Record<string, Plug> = {
  "psp-1000-battery": { at: [0, 27, 0], into: [0, 0, 1], up: [0, 1, 0] },
  "memory-stick": { at: [0, 12, 0], into: [0, 1, 0], up: [0, 0, 1] },
  umd: { at: [0, 33.6, 0], into: [0, 0, -1], up: [0, 1, 0] },
  "playstation-vita-game-card": { at: [0, 30, 0], into: [0, -1, 0], up: [0, 0, 1] },
  "blu-ray-disc": { at: [0, 60, 0.6], into: [0, 0, -1], up: [0, 1, 0] },
  "playstation-5-stand": { at: [0, 14.5, 0], into: [0, 1, 0], up: [0, 0, -1] },
};

export const PLAYSTATION_OPENINGS: Record<string, Record<string, Opening>> = {
  // The upper rear corner lifts first. The cover then slides towards the
  // foot and out of the clips. The angle and both distances are estimates.
  "playstation-5": {
    left: { hinge: { at: [-35, 0, 128], axis: [0, 0.8, 0.6] }, angle: 1.8, angleFrom: null, slide: [-46, -38, 0], sound: "slide-switch" },
    right: { hinge: { at: [29, 0, 128], axis: [0, -0.8, -0.6] }, angle: 1.8, angleFrom: null, slide: [46, -38, 0], sound: "slide-switch" },
  },
  // The UMD tray pivots out at the lower edge. Travel is estimated.
  "psp-psp-1000": {
    lid: { hinge: { at: [0, 1.6, -10], axis: [-1, 0, 0] }, angle: 38, angleFrom: null, sound: "lid" },
    battery: { hinge: { at: [58, 37, -12], axis: [0, 1, 0] }, angle: 0, angleFrom: null, slide: [46, 0, -25], sound: "battery-door" },
    pack: { hinge: { at: [58, 37, -9.3], axis: [0, 1, 0] }, angle: 0, angleFrom: null, slide: [0, 0, -30], after: "battery", sound: "plug" },
    memory: { hinge: { at: [-83, 24, -10.8], axis: [0, 1, 0] }, angle: -86, angleFrom: null, sound: "lid" },
  },
  // The three small covers swing clear of their sockets. Angles estimated.
  "playstation-vita-pch-1000": {
    card: { hinge: { at: [-16, 83.6, 1.8], axis: [-1, 0, 0] }, angle: 105, angleFrom: null, sound: "lid" },
    accessory: { hinge: { at: [14, 83.6, 1.8], axis: [-1, 0, 0] }, angle: 105, angleFrom: null, sound: "lid" },
    memory: { hinge: { at: [42, -0.1, -4.6], axis: [1, 0, 0] }, angle: 100, angleFrom: null, sound: "lid" },
  },
  // The flap on the right end and the two small covers of the second Vita. Angles estimated.
  "playstation-tv-vita-tv": {
    card: { hinge: { at: [52.5, 3.2, -2], axis: [0, 0, 1] }, angle: -110, angleFrom: null, sound: "lid" },
  },
  "playstation-vita-pch-2000": {
    memory: { hinge: { at: [-48, 6.7, -7.6], axis: [1, 0, 0] }, angle: 100, angleFrom: null, sound: "lid" },
    card: { hinge: { at: [-16, 84.6, -1.6], axis: [1, 0, 0] }, angle: -105, angleFrom: null, sound: "lid" },
  },
  // The lid of the PS one turns up about its back edge. The angle is estimated.
  "ps-one-scph-100": {
    lid: { hinge: { at: [0, 36, -71], axis: [1, 0, 0] }, angle: -72, angleFrom: null, sound: "lid" },
  },
  // The ribbed cover of the super slim slides towards the left end. The distance is estimated.
  "playstation-2-slim": {
    lid: { hinge: { at: [50, 23, -76], axis: [1, 0, 0] }, angle: -68, angleFrom: null, sound: "lid" },
  },
  "playstation-3-super-slim": {
    lid: { hinge: { at: [-78, 58, 0], axis: [0, 1, 0] }, angle: 0, angleFrom: null, slide: [-92, 2, 0], sound: "slide-switch" },
  },
  // Hinge stop and distance out from the service bay are estimates.
  "playstation-3-original": {
    cards: { hinge: { at: [-81, 66, 98], axis: [-1, 0, 0] }, angle: 88, angleFrom: null, sound: "lid" },
    drive: { hinge: { at: [-162.5, 23, -24], axis: [0, 1, 0] }, angle: 0, angleFrom: null, slide: [-32, 0, 0], sound: "slide-switch" },
  },
};

export const PLAYSTATION_PRESSINGS: Record<string, Pressing> = {
  "playstation-5": { sound: "click-key" },
  "psp-psp-1000": { sound: "pad-button" },
  "playstation-vita-pch-1000": { sound: "pad-button" },
  "playstation-3-original": { sound: "flat-key" },
  "playstation-tv-vita-tv": { sound: "flat-key" },
  "ps-one-scph-100": { sound: "flat-key" },
  "playstation-2-slim": { sound: "flat-key" },
  "playstation-3-slim": { sound: "flat-key" },
  "playstation-3-super-slim": { sound: "flat-key" },
  "playstation-vita-pch-2000": { sound: "pad-button" },
};
