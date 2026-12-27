import type { Place, Plug, Pressing, WireFacts } from "./moving.ts";

const joystick = "thec64-mini-joystick";
const drive = "usb-flash-drive";

// The shoulder of the exposed USB-A plug. The stick lies along X, its cap off.
const usb: Plug = { at: [0, 0, 0], into: [0, 0, 1], up: [0, 1, 0], wired: true };
export const MINI_PLUGS: Record<string, Plug> = {
  [drive]: { at: [16.25, 4.5, 0], into: [1, 0, 0], up: [0, 1, 0] },
  [joystick]: usb,
};

export const MINI_WIRES: Record<string, WireFacts> = {
  [joystick]: {
    length: 1500, lengthFrom: "https://www.classicplastic.net/trt/issue015/",
    thick: 3.8, thickFrom: null,
  },
};

// The white tongues of the two side sockets are below the contacts.
export const C64_PORTS = [0.5, -16.5] as const;
function sidePort(index: number): Place {
  return {
    at: [100.2, 12.8, C64_PORTS[index]], into: [-1, 0, 0], up: [0, -1, 0],
    takes: [joystick, drive], controls: true, sound: "plug",
    rest: { at: [185 + 135 * index, 145], turn: 0, coil: index ? [320, -95] : [260, 30] },
  };
}

export const MINI_PLACES: Record<string, Record<string, Place>> = {
  "thec64-mini": { "controller-1": sidePort(0), "controller-2": sidePort(1) },
};

export const MINI_PRESSINGS: Record<string, Pressing> = {
  "thec64-mini": { sound: "click-key" },
  [joystick]: { sound: "pad-button", typed: { ArrowUp: "up", ArrowDown: "down", ArrowLeft: "left", ArrowRight: "right" } },
};
