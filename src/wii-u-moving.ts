import type { Opening, Place, Plug, Pressing, WireFacts } from "./moving.ts";

// WUP-005. The cover lifts from its screw end before the tabs slide out.
// Travel, positions and the lead gauge are estimates.
export const WII_U_WIRES: Record<string, WireFacts> = {
  "wii-u-ac-adapter": { length: 1000, thick: 4.4, thickFrom: null, lengthFrom: "https://www.lucklessheaven.com/wii-u-hardware" },
  "wii-u-gamepad-adapter": { length: 900, thick: 3.2, thickFrom: null, lengthFrom: "https://www.lucklessheaven.com/wii-u-hardware" },
  "wii-u-pro-cable": {
    length: 2000, thick: 3.5, thickFrom: null,
    lengthFrom: "https://support.nintendo.com/jp/manual/wiiu/accessories/pdf/MAA-WUP-A-RC-JPN.pdf#page=13",
  },
};

export const WII_U_PRESSINGS: Record<string, Pressing> = {
  "wii-u": { sound: "click-key" },
  "wii-u-gamepad": { sound: "pad-button" },
  "wii-u-pro-controller": { sound: "pad-button" },
};

export const WII_U_PLUGS: Record<string, Plug> = {
  "wii-u": { at: [86, 23, 0], into: [1, 0, 0], up: [0, 1, 0] },
  "wii-u-battery-drawer": { at: [0, 0, 0], into: [-1, 0, 0], up: [0, 1, 0] },
  "wii-u-coin-cell": { at: [0, 0, 0], into: [0, 1, 0], up: [0, 0, -1] },
  "wii-optical-disc": { at: [0, 60, 0.6], into: [0, 1, 0], up: [0, 0, 1] },
  "wii-u-optical-disc": { at: [0, 60, 0.6], into: [0, 1, 0], up: [0, 0, 1] },
  "wii-u-ac-adapter": { at: [0, 0, 0], into: [0, 0, 1], up: [0, 1, 0], wired: true },
  "wii-u-gamepad": { at: [0, 25, 66.7], into: [0, 0, 1], up: [0, 1, 0] },
  "wii-u-gamepad-door": { at: [0, 0, 0], into: [0, 1, 0], up: [0, 0, -1] },
  "wii-u-gamepad-battery": { at: [0, 0, 0], into: [0, 1, 0], up: [0, 0, -1] },
  "wii-u-stylus": { at: [0, 0, 0], into: [0, -1, 0], up: [0, 0, 1] },
  "wii-u-gamepad-adapter": { at: [0, 0, 0], into: [0, 0, 1], up: [0, 1, 0], wired: true },
  "wii-u-pro-cable": { at: [0, 0, 0], into: [0, 0, 1], up: [0, 1, 0], wired: true },
  "wii-u-pro-battery-door": { at: [0, 0, 0], into: [0, 1, 0], up: [0, 0, -1] },
  "wii-u-pro-battery": { at: [0, 0, 0], into: [0, 1, 0], up: [0, 0, -1] },
};

export const WII_U_PLACES: Record<string, Record<string, Place>> = {
  "wii-u": {
    disc: {
      at: [9, 32, 68], into: [0, 0, -1], up: [0, 1, 0], takes: ["wii-u-optical-disc", "wii-optical-disc"],
      enclosed: true, carried: true, sound: "disc",
    },
    "sd-card": {
      at: [-8, 11.2, 123.5], into: [0, 0, -1], up: [0, 1, 0], takes: ["sd-card"], under: "flap", sound: "card-click",
    },
    battery: { at: [85, 7, 101], into: [-1, 0, 0], up: [0, 1, 0], takes: ["wii-u-battery-drawer"], own: true, refit: true, sound: "plug" },
    power: {
      at: [65, 12, -134.25], into: [0, 0, 1], up: [0, 1, 0], takes: ["wii-u-ac-adapter"],
      rest: { at: [120, -232], turn: 0, coil: [-5, -240] }, behind: true, sound: "plug",
    },
  },
  "wii-u-battery-drawer": {
    cell: { at: [-14, 1.3, 0], into: [0, 1, 0], up: [0, 0, -1], takes: ["wii-u-coin-cell"], own: true, refit: true, sound: "plug" },
  },
  "wii-u-vertical-stand": {
    console: { at: [0, 8, 0], into: [0, -1, 0], up: [1, 0, 0], takes: ["wii-u"], sound: "plug" },
  },
  "wii-u-gamepad": {
    charge: {
      at: [-60, 26, -66.7], into: [0, 0, 1], up: [0, 1, 0], takes: ["wii-u-gamepad-adapter"],
      rest: { at: [120, -145], turn: 0, coil: [0, -151] }, behind: true, sound: "plug",
    },
    pen: {
      at: [82, 13.8, 24.4], into: [0, 0, 1], up: [0, -1, 0], takes: ["wii-u-stylus"],
      own: true, refit: true, behind: true, sound: "plug",
    },
    door: {
      at: [0, 14.4, 12], into: [0, 1, 0], up: [0, 0, -1], takes: ["wii-u-gamepad-door"],
      own: true, refit: true, behind: true, sound: "plug",
    },
    battery: {
      at: [0, 16.8, 12], into: [0, 1, 0], up: [0, 0, -1], takes: ["wii-u-gamepad-battery"],
      own: true, refit: true, behind: true, under: "door", sound: "plug",
    },
  },
  "wii-u-gamepad-cradle": {
    controller: { at: [0, 9, 2], into: [0, -0.866025, 0.5], up: [0, 0.5, 0.866025], takes: ["wii-u-gamepad"], sound: "plug" },
    charge: {
      at: [0, 14, -35], into: [0, 0, 1], up: [0, 1, 0], takes: ["wii-u-gamepad-adapter"],
      rest: { at: [99, -90], turn: 0, coil: [-15, -115] }, behind: true, sound: "plug",
    },
  },
  "wii-u-gamepad-stand": {
    controller: { at: [0, 11, 2], into: [0, -0.866025, 0.5], up: [0, 0.5, 0.866025], takes: ["wii-u-gamepad"], sound: "plug" },
  },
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
  "wii-u": {
    flap: { hinge: { at: [14, 4.2, 133], axis: [1, 0, 0] }, angle: 94, angleFrom: null, sound: "lid" },
    disc: { hinge: { at: [9, 32, 68], axis: [1, 0, 0] }, angle: 0, angleFrom: null, slide: [0, 0, 101], sound: "disc" },
    battery: { hinge: { at: [85, 7, 101], axis: [1, 0, 0] }, angle: 0, angleFrom: null, slide: [34, 0, 0], sound: "battery-door" },
  },
  "wii-u-gamepad": {
    volume: { hinge: { at: [58, 26, -66], axis: [1, 0, 0] }, angle: 0, angleFrom: null, slide: [12, 0, 0], sound: "slide-switch" },
    pen: { hinge: { at: [82, 11, -66], axis: [1, 0, 0] }, angle: 0, angleFrom: null, slide: [0, 0, -93], sound: "stylus" },
    door: {
      hinge: { at: [0, 15, -21], axis: [1, 0, 0] }, angle: 25, angleFrom: null,
      slide: [0, -22, 73], sound: "lid",
    },
    battery: {
      hinge: { at: [0, 18, -17], axis: [1, 0, 0] }, angle: 22, angleFrom: null,
      slide: [0, -42, 24], after: "door", sound: "plug",
    },
  },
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
