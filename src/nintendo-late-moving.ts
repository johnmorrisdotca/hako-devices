import type { Opening, Place, Pressing } from "./moving.ts";

export function nesSocket(x: number, y: number, side: -1 | 1): Place {
  return {
    at: [x, y, 102], into: [0, 0, -1], up: [0, 1, 0], takes: ["nes-controller"],
    rest: { at: [side * 80, 270], turn: 0, coil: [side * 155, 190] }, sound: "plug",
  };
}

// The sockets follow the curve between the two front feet.
export const FOOT = { x: 97, z: 62, r: 33 };
export const JOIN = 66;
const WAVE = 3.25;
const joinZ = FOOT.z + Math.sqrt(FOOT.r ** 2 - (FOOT.x - JOIN) ** 2);
export const frontZ = (x: number) => joinZ + WAVE * (1 + Math.cos((Math.PI * x) / JOIN));
export const frontTurn = (x: number) => Math.atan(((WAVE * Math.PI) / JOIN) * Math.sin((Math.PI * x) / JOIN));
export const controllerXs = [-51, -27.5, 27.5, 51];

function nintendo64Socket(x: number, rest: Place["rest"]): Place {
  const turn = frontTurn(x);
  return {
    at: [x, 26.2, frontZ(x)], into: [-Math.sin(turn), 0, -Math.cos(turn)], up: [0, 1, 0],
    takes: ["nintendo-64-controller"], rest, sound: "plug",
  };
}

export const nintendo64Sockets = {
  "controller-1": nintendo64Socket(controllerXs[0], { at: [-270, 260], turn: 0, coil: [-330, 110] }),
  "controller-2": nintendo64Socket(controllerXs[1], { at: [-90, 300], turn: 0, coil: [-175, 156] }),
  "controller-3": nintendo64Socket(controllerXs[2], { at: [90, 300], turn: 0, coil: [175, 156] }),
  "controller-4": nintendo64Socket(controllerXs[3], { at: [270, 260], turn: 0, coil: [330, 110] }),
};

export const OPENINGS: Record<string, Record<string, Opening>> = {
  "super-nes-sns-101": {
    door: { hinge: { at: [0, 57.9, -64], axis: [1, 0, 0] }, angle: 90, angleFrom: null, sound: "lid" },
    front: { hinge: { at: [0, 57.9, -42], axis: [1, 0, 0] }, angle: -90, angleFrom: null, sound: "lid" },
  },
  "super-nes-classic-edition": {
    flap: { hinge: { at: [0, 9, 66.5], axis: [1, 0, 0] }, angle: 105, angleFrom: null, sound: "lid" },
  },
  "virtual-boy": {
    focus: { hinge: { at: [0, 250, 9], axis: [0, 1, 0] }, angle: 100, angleFrom: null, sound: "wheel" },
    spacing: { hinge: { at: [0, 250, -13], axis: [0, 1, 0] }, angle: 0, angleFrom: null, slide: [7, 0, 0], sound: "slide-switch" },
    volume: { hinge: { at: [86, 188, 20], axis: [0, 0, 1] }, angle: 210, angleFrom: null, sound: "wheel" },
  },
};

export const PLACES: Record<string, Record<string, Place>> = {
  "nes-101-top-loader": {
    cartridge: { at: [0, 157, -46], into: [0, -1, 0], up: [0, 0, 1], takes: ["nes-cartridge"], depth: 23, sound: "cartridge" },
    "controller-1": nesSocket(19, 25, -1),
    "controller-2": nesSocket(42, 25, 1),
  },
  "super-nes-sns-101": {
    cartridge: { at: [0, 59, -53], into: [0, -1, 0], up: [0, 0, 1], takes: ["snes-cartridge"], depth: 22, holds: "door", sound: "cartridge" },
    "controller-1": { at: [-33, 19, 111], into: [0, 0, -1], up: [0, 1, 0], takes: ["snes-controller"], rest: { at: [-80, 256], turn: 8, coil: [-140, 180] }, sound: "plug" },
    "controller-2": { at: [33, 19, 111], into: [0, 0, -1], up: [0, 1, 0], takes: ["snes-controller"], rest: { at: [80, 256], turn: -8, coil: [140, 180] }, sound: "plug" },
  },
  "wii-family-edition-rvl-101": {
    disc: { at: [0, 32, 98.5], into: [0, 0, -1], up: [0, 1, 0], takes: ["wii-optical-disc"], depth: 120, enclosed: true, sound: "disc" },
  },
};

export const PRESSINGS: Record<string, Pressing> = {
  "nes-101-top-loader": { sound: "slide-switch" },
  "super-nes-sns-101": { sound: "slide-switch" },
  "nes-classic-edition": { sound: "pad-button" },
  "super-nes-classic-edition": { sound: "slide-switch" },
  "wii-family-edition-rvl-101": { sound: "pad-button" },
};
