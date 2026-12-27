import type { Opening, Pressing } from "./moving.ts";

const upright = { at: [0, 0, 0], axis: [0, 1, 0] } as const;
const manual = "https://trmm.net/curta/";

// Each setting pin travels through nine steps. The distances and folding stop
// are estimates. The crank turns clockwise as seen from above.
const settings = Object.fromEntries(Array.from({ length: 8 }, (_, i): [string, Opening] => [
  `setting-${i + 1}`, { hinge: upright, angle: 0, angleFrom: null, slide: [0, -20.7, 0], sound: "slide-switch" },
]));

export const POCKET_OPENINGS: Record<string, Record<string, Opening>> = {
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
  "curta-type-i": { sound: "click-key" },
};
