import type { Opening, Place, Plug, Pressing, WireFacts } from "./moving.ts";

// WUP-005. The cover lifts from its screw end before the tabs slide out.
// Travel, positions and the lead gauge are estimates.
export const WII_U_WIRES: Record<string, WireFacts> = {
  "wii-u-pro-cable": {
    length: 2000, thick: 3.5, thickFrom: null,
    lengthFrom: "https://support.nintendo.com/jp/manual/wiiu/accessories/pdf/MAA-WUP-A-RC-JPN.pdf#page=13",
  },
};

export const WII_U_PRESSINGS: Record<string, Pressing> = {
  "wii-u-pro-controller": { sound: "pad-button" },
};

export const WII_U_PLUGS: Record<string, Plug> = {
  "wii-u-pro-cable": { at: [0, 0, 0], into: [0, 0, 1], up: [0, 1, 0], wired: true },
  "wii-u-pro-battery-door": { at: [0, 0, 0], into: [0, 1, 0], up: [0, 0, -1] },
  "wii-u-pro-battery": { at: [0, 0, 0], into: [0, 1, 0], up: [0, 0, -1] },
};

export const WII_U_PLACES: Record<string, Record<string, Place>> = {
  "wii-u-pro-controller": {
    charge: {
      at: [0, 26, -44.5], into: [0, 0, 1], up: [0, 1, 0], takes: ["wii-u-pro-cable"],
      rest: { at: [92, -92], turn: 0, coil: [0, -145] }, behind: true, sound: "plug",
    },
    door: {
      at: [0, 14.8, -11], into: [0, 1, 0], up: [0, 0, -1], takes: ["wii-u-pro-battery-door"],
      own: true, refit: true, behind: true, sound: "plug",
    },
    battery: {
      at: [0, 17.4, -6], into: [0, 1, 0], up: [0, 0, -1], takes: ["wii-u-pro-battery"],
      own: true, refit: true, behind: true, under: "door", sound: "plug",
    },
  },
};

export const WII_U_OPENINGS: Record<string, Record<string, Opening>> = {
  "wii-u-pro-controller": {
    door: {
      hinge: { at: [0, 15, 11.8], axis: [1, 0, 0] }, angle: -28, angleFrom: null,
      slide: [0, -21, -42], sound: "lid",
    },
    battery: {
      hinge: { at: [-21, 21, -6], axis: [0, 0, 1] }, angle: -21, angleFrom: null,
      slide: [37, -27, 0], after: "door", sound: "plug",
    },
  },
};
