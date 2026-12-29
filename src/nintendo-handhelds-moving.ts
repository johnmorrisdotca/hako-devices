import type { Opening, Place, Pressing } from "./moving.ts";

const lite = "nintendo-ds-lite-usg-001";
const dsi = "nintendo-dsi-twl-001";
const xl = "nintendo-dsi-xl-utl-001";
const silver = "game-boy-advance-sp-ags-001";
const blue = "game-boy-advance-sp-ags-101";
const micro = "game-boy-micro-oxy-001";
const light = "game-boy-light-mgb-101";
const mini = "pokemon-mini";

function lid(depth: number, base: number, high: number, angle = 155): Opening {
  const radius = (high - base) / 2;
  return {
    hinge: { at: [0, base + radius, radius - depth / 2], axis: [-1, 0, 0] },
    angle, angleFrom: null, sound: "lid",
  };
}

function sd(width: number, y: number, z: number): Opening {
  return { hinge: { at: [width / 2, y, z], axis: [0, 1, 0] }, angle: 105, angleFrom: null, sound: "lid" };
}

function stylus(width: number, y: number, z: number): Opening {
  return {
    hinge: { at: [width / 2, y, z], axis: [1, 0, 0] }, angle: 0, angleFrom: null,
    slide: [width * 0.65 + 4, 0, 0], sound: "stylus",
  };
}

const sp = { lid: lid(84, 14.2, 24.4, 165) };

export const OPENINGS: Record<string, Record<string, Opening>> = {
  [lite]: {
    lid: lid(73.9, 12.7, 21.5),
    stylus: stylus(133, 5.8, -15),
    dust: {
      hinge: { at: [0, 5.8, 36.95], axis: [0, 1, 0] }, angle: 0, angleFrom: null,
      slide: [0, 0, 12], lift: [0, 0, 27], sound: "plug",
    },
  },
  [dsi]: { lid: lid(74.9, 11.2, 18.8), sd: sd(136.9, 5.4, -26), stylus: stylus(136.9, 5.4, 7) },
  [xl]: { lid: lid(91.4, 12, 21), sd: sd(161, 5.8, -32), stylus: stylus(161, 5.8, 7) },
  [silver]: sp,
  [blue]: sp,
  [micro]: {
    battery: {
      hinge: { at: [-40, 0, 0], axis: [1, 0, 0] }, angle: 0, angleFrom: null,
      slide: [-4, 0, 0], lift: [0, -15, 0], sound: "battery-door",
    },
    faceplate: {
      hinge: { at: [-49, 15.5, 0], axis: [0, 0, 1] }, angle: 12, angleFrom: null,
      slide: [12, 22, 0], sound: "memory-clip",
    },
  },
  [light]: {
    contrast: {
      hinge: { at: [-34.5, 82.5, 7.3], axis: [0, 0, 1] }, angle: 180, angleFrom: null, sound: "wheel",
    },
    volume: {
      hinge: { at: [34.5, 89.5, 7.3], axis: [0, 0, 1] }, angle: 210, angleFrom: null, sound: "wheel",
    },
    battery: {
      hinge: { at: [0, 34, -13.5], axis: [1, 0, 0] }, angle: 0, angleFrom: null,
      slide: [0, -5, 0], lift: [0, 0, -20], release: "release", sound: "battery-door",
    },
    "cell-1": {
      hinge: { at: [0, 25.4, -4.9], axis: [0, 1, 0] }, angle: 0, angleFrom: null,
      slide: [0, -18, -25], after: "battery", sound: "plug",
    },
    "cell-2": {
      hinge: { at: [0, 40.6, -4.9], axis: [0, 1, 0] }, angle: 0, angleFrom: null,
      slide: [0, 18, -25], after: "battery", sound: "plug",
    },
  },
};

function card(depth: number, y: number): Place {
  return {
    at: [0, y, -depth / 2], into: [0, 0, 1], up: [0, 1, 0],
    takes: ["nintendo-ds-game-card"], depth: 34, behind: true, sound: "cartridge",
  };
}

function memory(width: number, y: number, z: number): Place {
  return {
    at: [width / 2 - 1.3, y, z], into: [-1, 0, 0], up: [0, 1, 0],
    takes: ["sd-card"], depth: 24, under: "sd", sound: "card-click",
  };
}

function advance(y: number, z: number): Place {
  return {
    at: [0, y, z], into: [0, 0, -1], up: [0, -1, 0],
    takes: ["game-boy-advance-cartridge"], depth: 28.4, sound: "cartridge",
  };
}

export const PLACES: Record<string, Record<string, Place>> = {
  [lite]: { card: card(73.9, 5.8), cartridge: { ...advance(5.8, 36.95), holds: "dust" } },
  [dsi]: { card: card(74.9, 5.4), "sd-card": memory(136.9, 5.4, -12) },
  [xl]: { card: card(91.4, 5.8), "sd-card": memory(161, 5.8, -18) },
  [silver]: { cartridge: advance(5.8, 41) },
  [blue]: { cartridge: advance(5.8, 41) },
  [micro]: { cartridge: advance(5.4, 24) },
  [light]: {
    "cell-1": {
      at: [0, 25.4, -4.9], into: [0, 0, 1], up: [-1, 0, 0], takes: ["aa-battery"],
      own: true, refit: true, under: "battery", behind: true, sound: "plug",
    },
    "cell-2": {
      at: [0, 40.6, -4.9], into: [0, 0, 1], up: [1, 0, 0], takes: ["aa-battery"],
      own: true, refit: true, under: "battery", behind: true, sound: "plug",
    },
    cartridge: {
      at: [0, 114, -8.5], into: [0, -1, 0], up: [0, 0, -1],
      takes: ["game-boy-cartridge"], depth: 45, behind: true, sound: "cartridge",
    },
  },
};

export const PRESSINGS: Record<string, Pressing> = {
  [lite]: { sound: "pad-button" },
  [dsi]: { sound: "pad-button" },
  [xl]: { sound: "pad-button" },
  [silver]: { sound: "pad-button" },
  [blue]: { sound: "pad-button" },
  [micro]: { sound: "pad-button" },
  [light]: { sound: "pad-button" },
  [mini]: { sound: "pad-button" },
};
