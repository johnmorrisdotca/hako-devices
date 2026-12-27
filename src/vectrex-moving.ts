import type { DeviceState, Opening, Place, Plug, Pressing, WireFacts } from "./moving.ts";

const pad = "vectrex-controller";
// The manual gives the sequence of storage and the socket order. The positions
// and sweeps are measured from photographs. The plug is on the right for player one.
const socket = (x: number, side: 1 | -1): Place => ({
  at: [x, 55, 61], into: [0, 0, -1], up: [0, 1, 0], takes: [pad],
  rest: { at: [side * 107, 241], turn: -side * 6, coil: [side * 78, 175] },
  controls: true, sound: "plug",
});

export const VECTREX_PLACES: Record<string, Record<string, Place>> = {
  vectrex: {
    storage: {
      at: [0, 42.9, 114], into: [0, 0, -1], up: [0, 1, 0],
      takes: [pad], own: true, refit: true, carried: true, controls: true, sound: "plug",
    },
    "controller-1": socket(65, 1),
    "controller-2": socket(15, -1),
    cartridge: {
      at: [127.5, 36, 8], into: [-1, 0, 0], up: [0, 1, 0],
      takes: ["vectrex-cartridge"], depth: 29.5, sound: "cartridge",
    },
  },
};

export const VECTREX_PLUGS: Record<string, Plug> = {
  [pad]: { at: [0, 0, 0], into: [0, 0, 1], up: [0, 1, 0], wired: true },
  "vectrex-cartridge": { at: [0, 29.5, 0], into: [0, -1, 0], up: [0, 0, 1] },
};

export const VECTREX_OPENINGS: Record<string, Record<string, Opening>> = {
  vectrex: {
    storage: { hinge: { at: [0, 10, 124], axis: [1, 0, 0] }, angle: 90, angleFrom: null, sound: "lid" },
    volume: { hinge: { at: [36, 28, 61], axis: [0, 0, -1] }, angle: 270, angleFrom: null, sound: "wheel" },
    brightness: { hinge: { at: [55, 234, -146.05], axis: [0, 0, 1] }, angle: 270, angleFrom: null, sound: "wheel" },
  },
};

export const VECTREX_PRESSINGS: Record<string, Pressing> = {
  vectrex: { sound: "pad-button" },
  [pad]: { sound: "pad-button" },
};

// The 1983 review gives about two feet stretched. These are estimates of
// the slack run (measured along the coil) and the gauge of one strand.
export const VECTREX_WIRES: Record<string, WireFacts> = {
  [pad]: { length: 315, lengthFrom: null, thick: 3.5, thickFrom: null },
};

/** The supplied panel comes out of its bay when either plug is used.
 * A second panel is a separate guest at the other port. */
export function vectrexState(state: DeviceState): DeviceState {
  const fitted = state.with?.["controller-1"] === pad || state.with?.["controller-2"] === pad;
  if (!fitted) return state;
  return { ...state, with: { ...state.with, storage: "none" } };
}
