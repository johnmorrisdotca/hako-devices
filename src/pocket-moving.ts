import { PHONES_PRESSINGS } from "./phones-moving.ts";
import { PHONES_PLACES } from "./phones-moving.ts";
import { PHONES_OPENINGS } from "./phones-moving.ts";
import type { Opening, Place, Plug, Pressing } from "./moving.ts";

const upright = { at: [0, 0, 0], axis: [0, 1, 0] } as const;
const manual = "https://trmm.net/curta/";

// Each setting pin travels through nine steps. The distances and folding stop
// are estimates. The crank turns clockwise as seen from above.
const settings = Object.fromEntries(Array.from({ length: 8 }, (_, i): [string, Opening] => [
  `setting-${i + 1}`, { hinge: upright, angle: 0, angleFrom: null, slide: [0, -20.7, 0], sound: "slide-switch" },
]));

export const POCKET_OPENINGS: Record<string, Record<string, Opening>> = {
  ...PHONES_OPENINGS,
  "nokia-3310": {
    // Service manual p. 3. Hold the catch, slide towards the head, then
    // lift the cover clear. The distances and the battery angle are estimates.
    back: { hinge: upright, angle: 0, angleFrom: null, release: "release", slide: [0, 5, 0], lift: [0, 41, -40], sound: "slide-switch" },
    front: { hinge: { at: [0, 109, 2], axis: [-1, 0, 0] }, angle: 14, angleFrom: null, slide: [0, -38, 15], sound: "lid" },
    battery: { hinge: { at: [0, 83, -6], axis: [1, 0, 0] }, angle: 18, angleFrom: null, slide: [0, -32, -16], after: "back", sound: "plug" },
  },
  // The pack slides towards the foot, then lifts clear. The distances are estimates.
  "nokia-5110": {
    battery: { hinge: upright, angle: 0, angleFrom: null, slide: [0, -8, 0], lift: [0, -6, -40], sound: "battery-door" },
  },
  "curta-type-i": {
    ...settings,
    reverse: { hinge: upright, angle: 0, angleFrom: null, slide: [0, -3.3, 0], sound: "slide-switch" },
    carriage: { hinge: upright, angle: 0, angleFrom: null, slide: [0, 3.2, 0], sound: "slide-switch" },
    shift: { hinge: upright, angle: 100, angleFrom: manual, sound: "wheel" },
    subtract: { hinge: upright, angle: 0, angleFrom: null, slide: [0, 2.6, 0], sound: "slide-switch" },
    crank: { hinge: upright, angle: -360, angleFrom: manual, sound: "wheel" },
    clear: { hinge: upright, angle: -360, angleFrom: manual, sound: "wheel" },
    fold: { hinge: { at: [14, 85, 2.47], axis: [0, 1, 0] }, angle: -108, angleFrom: null, sound: "lid" },
  },
};

export const POCKET_PRESSINGS: Record<string, Pressing> = {
  ...PHONES_PRESSINGS,
  "nokia-3310": { sound: "phone-key", typed: {
    Enter: "navigate", Backspace: "clear", ArrowUp: "up", ArrowDown: "down", NumpadMultiply: "star",
    ...Object.fromEntries(Array.from({ length: 10 }, (_, n) => [`Numpad${n}`, String(n)])),
  } },
  "nokia-3310-front-cover": { sound: "phone-key" },
  "nokia-3310-back-cover": { sound: "click-key" },
  "curta-type-i": { sound: "click-key" },
};

const front = { at: [0, 0, 0], into: [0, 0, -1], up: [0, 1, 0] } as const;
const back = { at: [0, 0, 0], into: [0, 0, 1], up: [0, 1, 0] } as const;
const pack = { at: [0, 100, -6], into: [0, 1, 0], up: [0, 0, 1] } as const;
const battery = { at: [0, 53, 0], into: [0, 1, 0], up: [0, 0, 1] } as const;

export const POCKET_PLACES: Record<string, Record<string, Place>> = {
  ...PHONES_PLACES,
  "nokia-3310": {
    front: { ...front, takes: ["nokia-3310-front-cover"], own: true, sound: "plug" },
    back: { ...back, takes: ["nokia-3310-back-cover"], own: true, behind: true, sound: "plug" },
    battery: { ...battery, at: [0, 83, -6], takes: ["nokia-3310-battery"], own: true, under: "back", behind: true, sound: "plug" },
  },
  "nokia-5110": {
    battery: { ...pack, takes: ["nokia-5110-battery"], own: true, behind: true, sound: "battery-door" },
  },
};

export const POCKET_PLUGS: Record<string, Plug> = {
  "nokia-3310-front-cover": front,
  "nokia-3310-back-cover": back,
  "nokia-3310-battery": battery,
  "nokia-5110-battery": pack,
};
