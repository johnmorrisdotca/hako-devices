// The pads lie face up. Distances in mm and travel estimates from the disassembly views.
import type { Opening, Place, Plug, Pressing, WireFacts } from "./moving.ts";

// The draft is available as a guest of the Remote while its standalone drawing awaits review.
export const NUNCHUK_WIRE: WireFacts = {
  length: 900, lengthFrom: "https://support.nintendo.com/jp/manual/wiiu/accessories/pdf/MAA-RVL-A-F-JPN.pdf#page=4",
  thick: 3.1, thickFrom: null,
};

const remote = "wii-remote";
const nunchuk = "wii-nunchuk";
const classic = "wii-classic-controller";
const extension: Plug = { at: [0, 0, 0], into: [0, 0, 1], up: [0, 1, 0], wired: true };
const door = "wii-remote-battery-door";
const strap = "wii-remote-strap";
const strapPoint: Plug = { at: [0, 0, 0], into: [0, 0, -1], up: [0, 1, 0] };
const pro = "nintendo-switch-pro-controller";
const rear = "switch-pro-rear-cover";
const pack = "switch-pro-battery";
const left = "switch-pro-left-grip";
const right = "switch-pro-right-grip";
const back: Plug = { at: [0, 0, 0], into: [0, 1, 0], up: [0, 0, -1] };
const rearPart = (key: string, at: Place["at"]): Place => ({ ...back, at, takes: [key], own: true, behind: true, sound: "plug" });

export const PAD_PLACES: Record<string, Record<string, Place>> = {
  [remote]: {
    // The extension place starts empty. The attached controller answers to presses.
    extension: {
      ...strapPoint,
      at: [0, 16.7, 74.4],
      takes: [nunchuk, classic],
      controls: true,
      rest: { at: [-70, 236], turn: 180, coil: [-124, 149] },
      sound: "plug",
    },
    battery: { ...rearPart(door, [0, 0, 0]), refit: true },
    strap: { ...strapPoint, at: [5, 6.7, 74], takes: [strap], own: true, refit: true, sound: "plug" },
  },
  [pro]: {
    left: rearPart(left, [-56, 0, 18]),
    right: rearPart(right, [56, 0, 18]),
    cover: rearPart(rear, [0, 0, 0]),
    battery: { ...rearPart(pack, [0, 22, -18]), under: "cover" },
  },
};

export const PAD_PLUGS: Record<string, Plug> = {
  [nunchuk]: extension,
  [classic]: extension,
  [door]: back,
  [strap]: strapPoint,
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

// The stopper runs along the straight, doubled section of the webbing.
const slider: Opening = {
  hinge: { at: [47, -5, -10], axis: [0, 1, 0] },
  angle: 0, angleFrom: null, slide: [0, 0, -28], sound: "slide-switch",
};

export const PAD_OPENINGS: Record<string, Record<string, Opening>> = {
  [strap]: { slider },
  [remote]: {
    slider: { ...slider, hinge: { ...slider.hinge, at: [52, 1.7, 64] } },
    battery: { hinge: { at: [0, 3, -19], axis: [1, 0, 0] }, angle: 92, angleFrom: null, slide: [0, -11, 15], sound: "battery-door" },
  },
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
  [nunchuk]: { sound: "pad-button" },
  [classic]: { sound: "pad-button" },
  [remote]: { sound: "pad-button" },
  [door]: { sound: "click-key" },
  [pro]: { sound: "pad-button" },
};
