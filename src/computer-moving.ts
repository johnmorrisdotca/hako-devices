// The moving parts of consoles, computers and boards listed in computer-rows.ts that belong to no family's own file.
import type { Opening, Place } from "./moving.ts";
import type { Pressing } from "./pressings.ts";

const WOODGRAIN: Record<string, Place> = {
  cartridge: { at: [0, 85.0526, -32], into: [0, -0.8660254, -0.5], up: [0, -0.5, 0.8660254], takes: ["atari-2600-cartridge"], depth: 21, sound: "cartridge" },
};

export const COMPUTER_PLACES: Record<string, Record<string, Place>> = {
  "atari-2600-darth-vader": WOODGRAIN,
  "atari-2600-light-sixer": WOODGRAIN,
  "atari-2600-cx2600-heavy-sixer": WOODGRAIN,
  "atari-2600-jr": {
    cartridge: { at: [0, 44, -26], into: [0, -1, 0], up: [0, 0, 1], takes: ["atari-2600-cartridge"], depth: 21, sound: "cartridge" },
  },
};

export const COMPUTER_OPENINGS: Record<string, Record<string, Opening>> = {
  // the cell cover slides down and off; its travel is an estimate
  "atari-lynx-ii": {
    battery: { hinge: { at: [0, 23.5, -22], axis: [1, 0, 0] }, angle: 0, angleFrom: null, slide: [0, -44, 0], sound: "battery-door" },
  },
};

export const COMPUTER_PRESSINGS: Record<string, Pressing> = {
  "atari-2600-darth-vader": { sound: "slide-switch" },
  "atari-2600-light-sixer": { sound: "slide-switch" },
  "atari-2600-cx2600-heavy-sixer": { sound: "slide-switch" },
  "atari-2600-jr": { sound: "slide-switch" },
  "atari-lynx-ii": { sound: "pad-button" },
};
