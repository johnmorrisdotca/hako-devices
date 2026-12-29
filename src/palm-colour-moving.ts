import type { Opening, Place, Plug, Pressing } from "./moving.ts";

function slide(distance: number): Opening {
  return {
    hinge: { at: [0, 0, 0], axis: [0, 1, 0] },
    angle: 0, angleFrom: null, slide: [0, -distance, 0], sound: "slide-switch",
  };
}

export const OPENINGS: Record<string, Record<string, Opening>> = {
  "zire-71": { camera: slide(16) },
  "tungsten-t3": { slider: slide(22) },
  "tungsten-t": { slider: slide(20) },
  "emate-300": {
    lid: {
      hinge: { at: [0, 27, -65], axis: [-1, 0, 0] },
      angle: 108, angleFrom: null, sound: "laptop-lid",
    },
  },
};

const pen: Plug = { at: [0, 0, 0], into: [0, -1, 0], up: [0, 0, 1] };

export const PLUGS: Record<string, Plug> = {
  "lifedrive-stylus": pen,
  "palm-i705-stylus": pen,
  "tungsten-t3-stylus": pen,
  "emate-stylus": pen,
};

function holder(key: string, at: Place["at"]): Place {
  return { ...pen, at, takes: [key], own: true, behind: true, sound: "stylus" };
}

export const PLACES: Record<string, Record<string, Place>> = {
  lifedrive: { stylus: holder("lifedrive-stylus", [32, 20, -11]) },
  "palm-i705": { stylus: holder("palm-i705-stylus", [29, 14.5, -8.3]) },
  "tungsten-t3": { stylus: holder("tungsten-t3-stylus", [30, 1, -8]) },
  "emate-300": {
    stylus: {
      at: [-96, 20.7, -41.5], into: [-1, 0, 0], up: [0, 0, 1],
      takes: ["emate-stylus"], own: true, sound: "stylus",
    },
  },
};

const arrows = { ArrowUp: "up", ArrowDown: "down", ArrowLeft: "left", ArrowRight: "right" };
const handheld: Pressing = { sound: "click-key", typed: { ...arrows, Enter: "select" } };
const thumbs: Pressing = {
  sound: "thumb-key",
  typed: { ...arrows, ShiftLeft: "shift", ShiftRight: "shift", Backspace: "delete", Period: "point", AltLeft: "alt" },
};

export const PRESSINGS: Record<string, Pressing> = {
  "zire-71": handheld,
  "zire-72": handheld,
  "tungsten-e": handheld,
  "tungsten-e2": handheld,
  "tungsten-t3": handheld,
  "tungsten-c": thumbs,
  "palm-i705": { sound: "click-key", typed: { ArrowUp: "up", ArrowDown: "down" } },
  lifedrive: handheld,
  centro: thumbs,
  "emate-300": {
    sound: "old-laptop-key",
    typed: {
      ...arrows, Enter: "return", NumpadEnter: "enter", Backspace: "delete", ShiftLeft: "shift",
      ControlLeft: "control", AltLeft: "option", MetaLeft: "command", MetaRight: "command-right",
    },
  },
};
