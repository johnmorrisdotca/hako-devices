import type { Place, Plug, Pressing, WireFacts } from "./moving.ts";

export const DUALSHOCK_PRESSINGS: Record<string, Pressing> = {
  "dualshock-4": { sound: "pad-button" },
};

export const DUALSHOCK_PLUGS: Record<string, Plug> = {
  "playstation-4-usb-cable": { at: [0, 0, 0], into: [0, 0, 1], up: [0, 1, 0], wired: true },
};

export const DUALSHOCK_PLACES: Record<string, Record<string, Place>> = {
  "dualshock-4": {
    charge: {
      at: [0, 8.96, -48.8], into: [0, 0.175952626654941, 0.9843986352963047], up: [0, 0.9843986352963047, -0.175952626654941],
      takes: ["playstation-4-usb-cable"], rest: { at: [89, -82], turn: 0, coil: [0, -117] }, sound: "plug", behind: true,
    },
  },
};

// The launch box shows the coiled cable. Its length and gauge are estimates.
export const DUALSHOCK_WIRES: Record<string, WireFacts> = {
  "playstation-4-usb-cable": { length: 1500, lengthFrom: null, thick: 3.5, thickFrom: null },
};
