// The pads lie face up. Distances in mm and travel estimates from the disassembly views.
import type { Opening, Place, Plug, Pressing } from "./moving.ts";

const pro = "nintendo-switch-pro-controller";
const rear = "switch-pro-rear-cover";
const pack = "switch-pro-battery";
const left = "switch-pro-left-grip";
const right = "switch-pro-right-grip";
const back: Plug = { at: [0, 0, 0], into: [0, 1, 0], up: [0, 0, -1] };
const rearPart = (key: string, at: Place["at"]): Place => ({ ...back, at, takes: [key], own: true, behind: true, sound: "plug" });

export const PAD_PLACES: Record<string, Record<string, Place>> = {
  [pro]: {
    left: rearPart(left, [-56, 0, 18]),
    right: rearPart(right, [56, 0, 18]),
    cover: rearPart(rear, [0, 0, 0]),
    battery: { ...rearPart(pack, [0, 22, -18]), under: "cover" },
  },
};

export const PAD_PLUGS: Record<string, Plug> = {
  [rear]: back,
  [pack]: back,
  [left]: back,
  [right]: back,
};

const sleeve = (side: number): Opening => ({
  hinge: { at: [side * 56, 0, 18], axis: [0, 1, 0] },
  angle: 0,
  angleFrom: null,
  slide: [side * 13, -14, 45],
  sound: "slide-switch",
});

export const PAD_OPENINGS: Record<string, Record<string, Opening>> = {
  [pro]: {
    left: sleeve(-1),
    right: sleeve(1),
    cover: { hinge: { at: [0, 22, 20], axis: [1, 0, 0] }, angle: 0, angleFrom: null, slide: [0, -34, 56], sound: "lid" },
    battery: {
      hinge: { at: [-21, 22, -18], axis: [0, 0, 1] },
      angle: -16,
      angleFrom: null,
      slide: [0, -15, -25],
      after: "cover",
      sound: "plug",
    },
  },
};

export const PAD_PRESSINGS: Record<string, Pressing> = {
  [pro]: { sound: "pad-button" },
};
