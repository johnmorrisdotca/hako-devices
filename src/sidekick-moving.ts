// Parts that move over a phone's face. The Sidekicks' screens turn half a turn in their own plane, from over the keyboard to above it, round a point measured
// on the open phone (build/gadgets/sidekick.ts). The flips of the first Treos, the Kyocera and the Ericssons swing on their hinges, and the Pre's screen
// slides up (build/gadgets/lid-bars.ts).
import type { Opening } from "./moving.ts";

export const SIDEKICK_PIVOTS = { "sidekick-hiptop": 56, "sidekick-color": 56, "sidekick-ii": 56, "sidekick-3": 51, "sidekick-lx": 53.5, "sidekick-lx-2009": 52.2, "sidekick-id": 51.9, "sidekick-2008": 50.8 } as const;

/** Where each flip is hinged, up the body and out from its middle, and how far it swings: a head hinge lifts it over the top, a foot hinge lets it fall. */
const FLIPS = {
  "treo-180": [101.5, 8.4, -165], "treo-180g": [101.5, 8.4, -165],
  "treo-270": [101.5, 9.4, -165], "treo-300": [101.5, 9.4, -165], "treo-90": [101.5, 7.4, -165],
  "kyocera-qcp-6035": [3, 9.9, 165], "ericsson-t18": [2.5, 10.9, 165], "ericsson-t28": [3, 5.4, 165], "ericsson-t39": [3, 8.2, 165], "ericsson-r380": [7, 11.6, 165],
  microtac: [3, 14.2, 165],
} as const;

export const OPENINGS: Record<string, Record<string, Opening>> = {
  ...Object.fromEntries(Object.entries(SIDEKICK_PIVOTS).map(([key, y]) => [key, { lid: { hinge: { at: [0, y, 6.4], axis: [0, 0, 1] }, angle: 180, angleFrom: null, sound: "lid" } }])),
  ...Object.fromEntries(Object.entries(FLIPS).map(([key, [y, z, angle]]) => [key, { lid: { hinge: { at: [0, y, z], axis: [1, 0, 0] }, angle, angleFrom: null, sound: "lid" } }])),
  // the V70's cover turns half round its round head, whose middle is this far up
  v70: { lid: { hinge: { at: [0, 71.68, 9], axis: [0, 0, 1] }, angle: 180, angleFrom: null, sound: "lid" } },
  "sidekick-slide": { slider: { hinge: { at: [0, 0, 0], axis: [0, 1, 0] }, angle: 0, angleFrom: null, slide: [0, 40, 0], sound: "slide-switch" } },
  "motorola-droid": { slider: { hinge: { at: [0, 0, 0], axis: [0, 1, 0] }, angle: 0, angleFrom: null, slide: [0, 33, 0], sound: "slide-switch" } },
  "palm-pre": { slider: { hinge: { at: [0, 0, 0], axis: [0, 1, 0] }, angle: 0, angleFrom: null, slide: [0, 32, 0], sound: "slide-switch" } },
};
