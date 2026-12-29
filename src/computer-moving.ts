// The moving parts of consoles, computers and boards listed in computer-rows.ts that belong to no family's own file.
import { typedKeys } from "./atari-keys.ts";
import type { Opening, Place } from "./moving.ts";
import type { Pressing } from "./pressings.ts";

const WOODGRAIN: Record<string, Place> = {
  cartridge: { at: [0, 85.0526, -32], into: [0, -0.8660254, -0.5], up: [0, -0.5, 0.8660254], takes: ["atari-2600-cartridge"], depth: 21, sound: "cartridge" },
};

function boardCard(at: Place["at"], into: Place["into"], up: Place["up"], full = false): Record<string, Place> {
  const name = full ? "sd-card" : "microsd-card";
  return { [name]: { at, into, up, takes: [name], depth: full ? 19.5 : 13, behind: up[1] < 0, sound: "card-click" } };
}

export const COMPUTER_PLACES: Record<string, Record<string, Place>> = {
  "banana-pi-bpi-m1": boardCard([-35, -2.4, -2], [1, 0, 0], [0, -1, 0], true),
  "banana-pi-bpi-m2-zero": boardCard([-28, 1.7, -2], [1, 0, 0], [0, 1, 0]),
  "banana-pi-bpi-m2-ultra": boardCard([-42.5, -1.7, 0], [1, 0, 0], [0, -1, 0]),
  "banana-pi-bpi-m2-berry": boardCard([-39, -1.7, -1], [1, 0, 0], [0, -1, 0]),
  "banana-pi-bpi-m2-magic": boardCard([13, -1.7, 22.2], [0, 0, -1], [0, -1, 0]),
  "banana-pi-bpi-m3": boardCard([-42.5, -1.7, 0], [1, 0, 0], [0, -1, 0]),
  "banana-pi-bpi-m4": boardCard([-41.5, -1.7, 0], [1, 0, 0], [0, -1, 0]),
  "banana-pi-bpi-m5": boardCard([-38, -1.7, 0], [1, 0, 0], [0, -1, 0]),
  "banana-pi-bpi-m6": boardCard([42, -1.7, 0], [-1, 0, 0], [0, -1, 0]),
  "banana-pi-bpi-p2-zero": boardCard([15, -1.7, 21.75], [0, 0, -1], [0, -1, 0]),
  "orange-pi-r1": {
    "microsd-card": { at: [27.4, -1.7, -4.1], into: [-1, 0, 0], up: [0, -1, 0], takes: ["microsd-card"], depth: 11, sound: "card-click" },
  },
  "orange-pi-prime": {
    "microsd-card": { at: [16, 1.7, -30.3], into: [0, 0, 1], up: [0, 1, 0], takes: ["microsd-card"], depth: 11, behind: true, sound: "card-click" },
  },
  "beagleboard-org-beagleplay": {
    "microsd-card": { at: [38, 1.7, -3.2], into: [-1, 0, 0], up: [0, 1, 0], takes: ["microsd-card"], depth: 11, sound: "card-click" },
  },
  "beagleboard-org-beaglebone": {
    "microsd-card": { at: [-44.7, -1.7, 6.05], into: [1, 0, 0], up: [0, -1, 0], takes: ["microsd-card"], depth: 11, sound: "card-click" },
  },
  "beagleboard-org-beaglebone-black": {
    "microsd-card": { at: [-44.7, -1.7, 6.05], into: [1, 0, 0], up: [0, -1, 0], takes: ["microsd-card"], depth: 11, sound: "card-click" },
  },
  "atari-400": {
    cartridge: { at: [0, 68, -51], into: [0, -1, 0], up: [0, 0, 1], takes: [], depth: 26, under: "lid", sound: "cartridge" },
  },
  "atari-800xl": {
    cartridge: { at: [0, 51.26, -61.69], into: [0, -1, 0], up: [0, 0, 1], takes: [], depth: 22, under: "front-flap", sound: "cartridge" },
  },
  "atari-520st": {
    cartridge: { at: [-235, 32, -75], into: [1, 0, 0], up: [0, 1, 0], takes: [], depth: 5, behind: true, sound: "cartridge" },
  },
  "atari-2600-darth-vader": WOODGRAIN,
  "atari-2600-light-sixer": WOODGRAIN,
  "atari-2600-cx2600-heavy-sixer": WOODGRAIN,
  "atari-2600-jr": {
    cartridge: { at: [0, 44, -26], into: [0, -1, 0], up: [0, 0, 1], takes: ["atari-2600-cartridge"], depth: 21, sound: "cartridge" },
  },
};

export const COMPUTER_OPENINGS: Record<string, Record<string, Opening>> = {
  "atari-400": {
    lid: { hinge: { at: [0, 111, -107], axis: [1, 0, 0] }, angle: -95, angleFrom: null, sound: "lid" },
  },
  "atari-800xl": {
    "front-flap": { hinge: { at: [0, 47.47, -51.07], axis: [1, 0, 0] }, angle: -90, angleFrom: null, sound: "flip" },
    "rear-flap": { hinge: { at: [0, 52.32, -72.93], axis: [1, 0, 0] }, angle: 90, angleFrom: null, sound: "flip" },
  },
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
  "atari-400": { sound: "flat-key", typed: typedKeys("400") },
  "atari-800xl": { sound: "desk-key", typed: typedKeys("xl") },
  "atari-520st": { sound: "desk-key", typed: typedKeys("st") },
  "atari-2600-darth-vader": { sound: "slide-switch" },
  "atari-2600-light-sixer": { sound: "slide-switch" },
  "atari-2600-cx2600-heavy-sixer": { sound: "slide-switch" },
  "atari-2600-jr": { sound: "slide-switch" },
  "atari-lynx-ii": { sound: "pad-button" },
};
