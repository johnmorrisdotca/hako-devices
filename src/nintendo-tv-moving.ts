import type { Opening, Place, Pressing } from "./moving.ts";

const slide = (x: number, z: number): Opening => ({
  hinge: { at: [0, 0, 0], axis: [0, 1, 0] },
  angle: 0,
  angleFrom: null,
  slide: [x, 0, z],
  sound: "slide-switch",
});

const dial = (x: number, z: number): Opening => ({
  hinge: { at: [x, 0, z], axis: [0, 1, 0] },
  angle: 270,
  angleFrom: null,
  sound: "wheel",
});

const controls = {
  "left-size": slide(0, -5),
  "right-size": slide(0, -5),
  speed: slide(0, -5),
  players: slide(0, -5),
  power: slide(0, -5),
};

const paddle = (side: number): Opening => ({
  hinge: { at: [side * 94, 21, 10], axis: [0, 1, 0] },
  angle: 0,
  angleFrom: null,
  slide: [0, 38, 0],
  sound: "plug",
});

const grip = (side: number): Opening => ({
  hinge: { at: [side * 100.4, 58, 0], axis: [0, 1, 0] },
  angle: 0,
  angleFrom: null,
  slide: [side * 28, 0, 0],
  sound: "magnet",
});

export const OPENINGS: Record<string, Record<string, Opening>> = {
  "nintendo-switch-2": {
    card: {
      hinge: { at: [70, 115.5, -5.1], axis: [1, 0, 0] },
      angle: -108,
      angleFrom: null,
      sound: "lid",
    },
    stand: {
      hinge: { at: [0, 54, -6], axis: [1, 0, 0] },
      angle: 60,
      angleFrom: null,
      sound: "lid",
    },
    "controller-1": grip(-1),
    "controller-2": grip(1),
  },
  "color-tv-game-6": {
    ...controls,
    game: slide(-12, 0),
    "left-dial": dial(-85, 4),
    "right-dial": dial(85, 4),
  },
  "color-tv-game-15": {
    ...controls,
    game: slide(0, 34),
    "controller-1": paddle(-1),
    "controller-2": paddle(1),
    "left-dial": dial(-94, -9),
    "right-dial": dial(94, -9),
  },
  "color-tv-game-block-breaker": {
    power: slide(0, -6),
    game: slide(23, 0),
    balls: slide(9, 0),
    dial: dial(74, 0),
  },
};

export const PLACES: Record<string, Record<string, Place>> = {
  "nintendo-switch-2": {
    card: {
      at: [70, 114.9, 0],
      into: [0, -1, 0],
      up: [0, 0, 1],
      takes: ["nintendo-switch-game-card"],
      depth: 31,
      under: "card",
      behind: true,
      sound: "cartridge",
    },
  },
};

export const PRESSINGS: Record<string, Pressing> = {
  "nintendo-switch-2": { sound: "pad-button" },
  "color-tv-game-6": { sound: "click-key" },
  "color-tv-game-15": { sound: "click-key" },
  "color-tv-game-block-breaker": { sound: "click-key" },
};
