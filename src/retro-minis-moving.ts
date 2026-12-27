import type { Place, Plug, Pressing, WireFacts } from "./moving.ts";

const joystick = "thec64-mini-joystick";
const pad = "thea500-mini-gamepad";
const mouse = "thea500-mini-mouse";
const accessories = [joystick, pad, mouse, "usb-flash-drive"];
const drive = "usb-flash-drive";

// The shoulder of the exposed USB-A plug. The stick lies along X, its cap off.
const usb: Plug = { at: [0, 0, 0], into: [0, 0, 1], up: [0, 1, 0], wired: true };
export const MINI_PLUGS: Record<string, Plug> = {
  [drive]: { at: [16.25, 4.5, 0], into: [1, 0, 0], up: [0, 1, 0] },
  [joystick]: usb, [pad]: usb, [mouse]: usb,
};

export const MINI_WIRES: Record<string, WireFacts> = {
  [mouse]: { length: 1800, lengthFrom: "https://plaionreplai.com/products/thea500-mini", thick: 3.2, thickFrom: null },
  [pad]: { length: 1800, lengthFrom: "https://plaionreplai.com/products/thea500-mini", thick: 3.7, thickFrom: null },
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
    takes: accessories, controls: true, sound: "plug",
    // Keep the first stick's ball clear of a drive in the other port in the drawing.
    rest: { at: [215 + 135 * index, 145], turn: 0, coil: index ? [320, -105] : [260, 10] },
  };
}

// The 2022 model has the three USB tongues up. The middle lead has
// room for a third control behind the console, between the two outer runs.
export const A500_PORTS = [-50, -30.5, -11] as const;
function rearPort(index: number, at: [number, number], coil: [number, number]): Place {
  return {
    at: [A500_PORTS[index], 13, -73.2], into: [0, 0, 1], up: [0, 1, 0],
    takes: accessories, controls: true, sound: "plug", behind: true,
    rest: { at, coil, turn: 0 },
  };
}

export const MINI_PLACES: Record<string, Record<string, Place>> = {
  "thec64-mini": { "controller-1": sidePort(0), "controller-2": sidePort(1) },
  "thea500-mini": {
    "controller-1": rearPort(0, [-220, 135], [-255, -30]),
    "controller-2": rearPort(2, [190, 135], [165, -30]),
    "controller-3": rearPort(1, [-110, -225], [25, -380]),
  },
};

const directions = { ArrowUp: "up", ArrowDown: "down", ArrowLeft: "left", ArrowRight: "right" };
export const MINI_PRESSINGS: Record<string, Pressing> = {
  "thec64-mini": { sound: "click-key" },
  "thea500-mini": { sound: "click-key" },
  [mouse]: { sound: "mouse-button" },
  [pad]: { sound: "pad-button", typed: directions },
  [joystick]: { sound: "pad-button", typed: directions },
};
