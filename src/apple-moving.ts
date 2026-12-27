// Placement dimensions and travel are estimates. The Digital Crowns turn
// continuously. One turn represents a full sweep in the viewer.
import type { Opening, Place, Plug, Pressing, WireFacts } from "./moving.ts";

const cell = "https://www.chargerlab.com/teardown-of-apple-vision-pro-battery/";
export const APPLE_WIRES: Readonly<Record<string, WireFacts>> = {
  "vision-pro-power-cable": { length: 1200, lengthFrom: cell, thick: 3.7, thickFrom: cell },
};

const up = [0, 1, 0] as const;
const front = [0, 0, 1] as const;
const back = [0, 0, -1] as const;
const centre = [0, 0, 0] as const;
const plug = { at: centre, into: front, up };
const dial = (at: Opening["hinge"]["at"]): Opening => ({ hinge: { at, axis: [-1, 0, 0] }, angle: -240, angleFrom: null, sound: "wheel" });
const crown = (at: Opening["hinge"]["at"]): Opening => ({ hinge: { at, axis: up }, angle: 360, angleFrom: null, sound: "wheel" });

const side = (s: number) => ({ at: [s * 48, 51, 0] as const, into: [s * 0.9396926207859084, -0.3420201433256687, 0] as const,
  up: [s * 0.3420201433256687, 0.9396926207859084, 0] as const, takes: ["airpods-max-cushion"], own: true, behind: true, sound: "plug" as const });
const headphones: Record<string, Place> = {
  band: { at: centre, into: front, up, takes: ["airpods-max-headband"], own: true, behind: true, sound: "plug" },
  left: side(1), right: side(-1),
};
const headphoneMotion: Record<string, Opening> = {
  crown: { ...crown([-74.5, 93.5, 17]), hinge: { at: [-74.5, 93.5, 17], axis: [-0.3420201433256687, 0.9396926207859084, 0] } },
  band: { hinge: { at: centre, axis: up }, angle: 0, angleFrom: null, slide: [0, 26, 0], sound: "slide-switch" },
};

export const APPLE_PLUGS: Readonly<Record<string, Plug>> = {
  "airpods-max-headband": plug,
  "airpods-max-cushion": plug,
  "vision-pro-solo-knit-band": plug,
  "vision-pro-light-seal": plug,
  "vision-pro-light-seal-cushion": plug,
  "vision-pro-battery": plug,
  "vision-pro-power-cable": { ...plug, wired: true },
};

export const APPLE_PLACES: Readonly<Record<string, Readonly<Record<string, Place>>>> = {
  "airpods-max": headphones,
  "apple-airpods-max-usb-c": headphones,
  "apple-vision-pro": {
    band: { at: [0, 50, -88], into: front, up, takes: ["vision-pro-solo-knit-band"], own: true, behind: true, sound: "plug" },
    seal: { at: [0, 50, 0], into: front, up, takes: ["vision-pro-light-seal"], own: true, behind: true, sound: "plug" },
    cushion: { at: [0, 50, 0], into: front, up, takes: ["vision-pro-light-seal-cushion"], own: true, behind: true, sound: "plug" },
    battery: { at: [175, 0, -30], into: front, up, takes: ["vision-pro-battery"], sound: "plug" },
    cable: { at: [88.85, 50, -88], into: [-1, 0, 0], up, takes: ["vision-pro-power-cable"], rest: { at: [175, 42], turn: 0, coil: [243, -95] }, sound: "plug" },
  },
  "vision-pro-battery": {
    cable: { at: [0, 9.5, 72], into: back, up, takes: ["vision-pro-power-cable"], rest: { at: [0, 72], turn: 0, coil: [100, 68] }, sound: "plug" },
  },
};

export const APPLE_OPENINGS: Readonly<Record<string, Readonly<Record<string, Opening>>>> = {
  "airpods-max": headphoneMotion,
  "apple-airpods-max-usb-c": headphoneMotion,
  "apple-vision-pro": {
    crown: crown([-57, 89.1, 5]),
    dial: dial([-87.8, 50, -88]),
  },
  "vision-pro-solo-knit-band": {
    dial: dial([-87.8, 0, 0]),
  },
};

export const APPLE_PRESSINGS: Readonly<Record<string, Pressing>> = {
  "airpods-max": { sound: "click-key" },
  "apple-airpods-max-usb-c": { sound: "click-key" },
  "apple-vision-pro": { sound: "click-key" },
};
