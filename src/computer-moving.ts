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

for (const key of ["ti-81", "ti-83-plus", "ti-83-plus-silver-edition", "ti-89"]) {
  const first = key === "ti-81";
  const back = first ? -19.1 : -18.1;
  const places: Record<string, Place> = {};
  const openings: Record<string, Opening> = {
    battery: {
      hinge: { at: [0, first ? 85 : 92, back], axis: [1, 0, 0] },
      angle: 0, angleFrom: null, slide: [0, first ? -5 : 5, 0], lift: [0, first ? -16 : 19, -30], sound: "battery-door",
    },
  };
  const cell = (name: string, takes: string, at: Place["at"], up: Place["up"]) => {
    places[name] = { at, into: [0, 0, 1], up, takes: [takes], own: true, refit: true, under: "battery", behind: true, sound: "plug" };
    openings[name] = { hinge: { at, axis: [0, 1, 0] }, angle: 0, angleFrom: null, slide: [0, 0, -22], after: "battery", sound: "plug" };
  };
  for (const [i, x] of [17.4, 5.8, -5.8, -17.4].entries()) {
    cell(`cell-${i + 1}`, "aaa-battery", [x, first ? 39.5 : 46, back + 7.3], [0, i % 2 ? 1 : -1, 0]);
  }
  cell("backup", "cr1616-battery", [-6.4, first ? 74.4 : 81.5, back + 4.2], [0, 1, 0]);
  COMPUTER_PLACES[key] = places;
  COMPUTER_OPENINGS[key] = openings;
}

export const COMPUTER_PRESSINGS: Record<string, Pressing> = {
  "atari-2600-darth-vader": { sound: "slide-switch" },
  "atari-2600-light-sixer": { sound: "slide-switch" },
  "atari-2600-cx2600-heavy-sixer": { sound: "slide-switch" },
  "atari-2600-jr": { sound: "slide-switch" },
  "atari-lynx-ii": { sound: "pad-button" },
};
