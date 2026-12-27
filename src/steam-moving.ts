import type { Opening, Place, Plug, WireFacts } from "./moving.ts";
import type { Pressing } from "./pressings.ts";

export const STEAM_WIRES: Record<string, WireFacts> = {
  "steam-deck-ac-adapter": { length: 1500, lengthFrom: "https://www.steamdeck.com/en/tech/deck", thick: 3.6, thickFrom: null },
};

export const STEAM_PLACES: Record<string, Record<string, Place>> = {
  "valve-steam-deck-lcd": {
    // The labelled face is towards the screen. The last millimetre of the thumb edge shows.
    "microsd-card": { at: [80, 23.4, 55.65], into: [0, 0, -1], up: [0, 1, 0], takes: ["microsd-card"], depth: 13.85, behind: true, sound: "cartridge" },
    power: { at: [54, 28, -58.5], into: [0, 0, 1], up: [0, 1, 0], takes: ["steam-deck-ac-adapter"], rest: { at: [125, -145], turn: 0, coil: [0, -162] }, tucked: true, sound: "plug" },
  },
};

export const STEAM_PLUGS: Record<string, Plug> = {
  "steam-deck-ac-adapter": { at: [0, 0, 0], into: [0, 0, 1], up: [0, 1, 0], wired: true },
};

export const STEAM_OPENINGS: Record<string, Record<string, Opening>> = {};

export const STEAM_PRESSINGS: Record<string, Pressing> = {
  "valve-steam-deck-lcd": { sound: "pad-button" },
};
