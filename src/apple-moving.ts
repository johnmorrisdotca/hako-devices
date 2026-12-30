// Placement dimensions and travel are estimates. The Digital Crowns turn
// continuously. One turn represents a full sweep in the viewer.
import type { Opening, Place, Plug, Pressing, WireFacts } from "./moving.ts";

const cell = "https://www.chargerlab.com/teardown-of-apple-vision-pro-battery/";
// The computer's cable is captive. The length and gauge are estimates
// based on the six-foot separation in the setup guide.
export const APPLE_WIRES: Readonly<Record<string, WireFacts>> = {
  "twentieth-anniversary-macintosh": { length: 1800, thick: 7, lengthFrom: null, thickFrom: null },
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

// The panel rests ten degrees back. The manual allows a five-degree
// forward tilt to fifteen degrees back. Its normal also locates the media.
export const TAM_TILT = 10;
const a = TAM_TILT * Math.PI / 180;
const c = Math.cos(a);
const s = Math.sin(a);
const towards = [0, s, c] as const;
const normal = [0, c, -s] as const;
const atPanel = (x: number, y: number, z: number) => [x, 32 + y * c + z * s, 101 - y * s + z * c] as const;
const grille = (x: number): Place => ({ at: atPanel(x, 205, 0), into: towards, up: normal, takes: ["tam-speaker-grille"], own: true, sound: "plug" });

export const APPLE_PLUGS: Readonly<Record<string, Plug>> = {
  "tam-bass-unit": plug,
  "tam-speaker-grille": plug,
  "floppy-disk-3-5-inch": { at: [0, 94, 0], into: up, up: front },
  "airpods-max-headband": plug,
  "airpods-max-cushion": plug,
  "vision-pro-solo-knit-band": plug,
  "vision-pro-light-seal": plug,
  "vision-pro-light-seal-cushion": plug,
  "vision-pro-battery": plug,
  "vision-pro-power-cable": { ...plug, wired: true },
};

export const APPLE_PLACES: Readonly<Record<string, Readonly<Record<string, Place>>>> = {
  "twentieth-anniversary-macintosh": {
    left: grille(-175), right: grille(175),
    disc: { at: atPanel(0, 82, -6.4), into: [0, -s, -c], up: [0, -c, s], takes: ["compact-disc"], under: "lid", sound: "disc" },
    floppy: { at: atPanel(126, 93, -21), into: [-1, 0, 0], up: towards, takes: ["floppy-disk-3-5-inch"], enclosed: true, sound: "floppy" },
    bass: { at: [550, 0, -172], into: front, up, takes: ["tam-bass-unit"], sound: "plug" },
  },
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
  "performa-display": {
    stand: { hinge: { at: [0, 49, 108.3], axis: [1, 0, 0] }, angle: 39, angleFrom: null, sound: "lid" },
  },
  // the two halves swing apart about the back, 30 degrees between them
  "apple-adjustable-keyboard": {
    "left-half": { hinge: { at: [0, 10, -58], axis: [0, 1, 0] }, angle: -15, angleFrom: null, sound: "lid" },
    "right-half": { hinge: { at: [0, 10, -58], axis: [0, 1, 0] }, angle: 15, angleFrom: null, sound: "lid" },
  },
  "twentieth-anniversary-macintosh": {
    lid: { hinge: { at: atPanel(0, 3, 0), axis: [1, 0, 0] }, angle: 100, angleFrom: null, sound: "lid" },
  },
  "tam-bass-unit": {
    level: { hinge: { at: [-40, 18, 45], axis: [0, -1, 0] }, angle: -270, angleFrom: null, sound: "wheel" },
    voltage: { hinge: { at: [27, 26, -54], axis: [1, 0, 0] }, angle: 0, angleFrom: null, slide: [7, 0, 0], sound: "slide-switch" },
  },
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
  "twentieth-anniversary-macintosh": { sound: "click-key" },
  "airpods-max": { sound: "click-key" },
  "apple-airpods-max-usb-c": { sound: "click-key" },
  "apple-vision-pro": { sound: "click-key" },
};
