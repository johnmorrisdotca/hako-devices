import type { Opening, Place } from "./moving.ts";

export const MEDIA_PLACES: Record<string, Record<string, Place>> = {
  "cd-jewel-case": {
    disc: { at: [7, 62.5, 1.2], into: [0, 0, -1], up: [0, -1, 0], takes: ["compact-disc"], under: "lid", sound: "disc" },
  },
};

// the lid of the case turns about the hinge at the left, like the cover of a book
export const MEDIA_OPENINGS: Record<string, Record<string, Opening>> = {
  "cd-jewel-case": { lid: { hinge: { at: [-68, 62.5, 2.5], axis: [0, -1, 0] }, angle: 165, angleFrom: null, sound: "lid" } },
};
