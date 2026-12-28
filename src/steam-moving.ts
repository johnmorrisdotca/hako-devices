import type { Opening, Place, Plug, WireFacts } from "./moving.ts";
import type { Pressing } from "./pressings.ts";

export const STEAM_WIRES: Record<string, WireFacts> = {
  "steam-controller-usb-cable": { length: 1500, lengthFrom: "https://www.01net.com/actualites/on-a-teste-le-steam-controller-la-manette-de-nouvelle-generation-signee-valve-923229.html", thick: 3.4, thickFrom: null },
  "steam-deck-ac-adapter": { length: 1500, lengthFrom: "https://www.steamdeck.com/en/tech/deck", thick: 3.6, thickFrom: null },
};

const cable = "steam-controller-usb-cable";
const port = (height: number, edge: number): Place => ({
  at: [0, height, edge], into: [0, 0, 1], up: [0, 1, 0], takes: [cable],
  rest: { at: [95, -135], turn: 0, coil: [0, -150] }, behind: true, sound: "plug",
});

const cell = (side: number): Place => ({
  at: [side * 51, 20.4, -4], into: [0, 0, 1], up: [0, 1, 0],
  takes: ["steam-controller-aa-cell"], under: "cover", own: true, refit: true, behind: true, sound: "plug",
});

export const STEAM_PLACES: Record<string, Record<string, Place>> = {
  "steam-controller": {
    usb: port(29.5, -55.5),
    cover: { at: [0, 16.3, -5], into: [0, 1, 0], up: [0, 0, -1], takes: ["steam-controller-battery-cover"], own: true, refit: true, behind: true, sound: "battery-door" },
    "cell-1": cell(-1),
    "cell-2": cell(1),
  },
  "steam-controller-extension": {
    usb: port(7, -22),
    receiver: { at: [0, 21, 14], into: [0, -1, 0], up: [0, 0, 1], takes: ["steam-controller-receiver"], sound: "plug" },
  },
  "valve-steam-deck-lcd": {
    // The labelled face is towards the screen. The last millimetre of the thumb edge shows.
    "microsd-card": { at: [80, 23.4, 55.65], into: [0, 0, -1], up: [0, 1, 0], takes: ["microsd-card"], depth: 13.85, behind: true, sound: "card-click" },
    power: { at: [54, 28, -58.5], into: [0, 0, 1], up: [0, 1, 0], takes: ["steam-deck-ac-adapter"], rest: { at: [125, -145], turn: 0, coil: [0, -162] }, tucked: true, sound: "plug" },
  },
};

export const STEAM_PLUGS: Record<string, Plug> = {
  [cable]: { at: [0, 0, 0], into: [0, 0, 1], up: [0, 1, 0], wired: true },
  "steam-controller-receiver": { at: [0, 3.8, 5], into: [0, 0, 1], up: [0, 1, 0] },
  "steam-controller-battery-cover": { at: [0, 10, 0], into: [0, -1, 0], up: [0, 0, 1] },
  "steam-controller-aa-cell": { at: [0, 7.25, 0], into: [1, 0, 0], up: [0, 1, 0] },
  "steam-deck-ac-adapter": { at: [0, 0, 0], into: [0, 0, 1], up: [0, 1, 0], wired: true },
};

const eject = (side: number): Opening => ({
  hinge: { at: [side * 51, 20.4, -4], axis: [0, 0, 1] }, angle: 0, angleFrom: null,
  slide: [-side * 18, 0, 0], lift: [0, -22, 0], after: "cover", sound: "plug",
});

export const STEAM_OPENINGS: Record<string, Record<string, Opening>> = {
  "steam-controller": {
    cover: { hinge: { at: [0, 16.3, -5], axis: [1, 0, 0] }, angle: 0, angleFrom: null,
      slide: [0, -8, 3], lift: [0, -37, 52], release: "release", sound: "lid" },
    "cell-1": eject(-1),
    "cell-2": eject(1),
  },
};

export const STEAM_PRESSINGS: Record<string, Pressing> = {
  "steam-controller": { sound: "pad-button" },
  "steam-controller-battery-cover": { sound: "pad-button" },
  "valve-steam-deck-lcd": { sound: "pad-button" },
};
