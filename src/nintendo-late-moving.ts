import type { Opening, Place, Pressing } from "./moving.ts";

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
    "controller-1": { at: [19, 25, 102], into: [0, 0, -1], up: [0, 1, 0], takes: ["nes-controller"], sound: "plug" },
    "controller-2": { at: [42, 25, 102], into: [0, 0, -1], up: [0, 1, 0], takes: ["nes-controller"], sound: "plug" },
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
