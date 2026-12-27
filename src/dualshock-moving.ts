import type { Place, Plug, Pressing, WireFacts } from "./moving.ts";

export const DUALSHOCK_PRESSINGS: Record<string, Pressing> = {
  "dualshock-4": { sound: "pad-button" },
  "dualshock-3": { sound: "pad-button" },
};

export const DUALSHOCK_PLUGS: Record<string, Plug> = {
  "playstation-4-usb-cable": { at: [0, 0, 0], into: [0, 0, 1], up: [0, 1, 0], wired: true },
  "playstation-3-usb-cable": { at: [0, 0, 0], into: [0, 0, 1], up: [0, 1, 0], wired: true },
};

export const DUALSHOCK_PLACES: Record<string, Record<string, Place>> = {
  "dualshock-3": {
    charge: {
      at: [0, 12.88, -39.46], into: [0, 0.18433, 0.98286], up: [0, 0.98286, -0.18433],
      takes: ["playstation-3-usb-cable"], rest: { at: [89, -82], turn: 0, coil: [0, -117] }, sound: "plug", behind: true,
    },
  },
  "dualshock-4": {
    charge: {
      at: [0, 11.33, -48.43], into: [0, 0.15141, 0.98847], up: [0, 0.98847, -0.15141],
      takes: ["playstation-4-usb-cable"], rest: { at: [89, -82], turn: 0, coil: [0, -117] }, sound: "plug", behind: true,
    },
  },
};

// The launch box shows the coiled cable. Its length and gauge are estimates.
export const DUALSHOCK_WIRES: Record<string, WireFacts> = {
  "playstation-4-usb-cable": { length: 1500, lengthFrom: null, thick: 3.5, thickFrom: null },
  "playstation-3-usb-cable": { length: 1500, lengthFrom: null, thick: 3.5, thickFrom: null },
};
