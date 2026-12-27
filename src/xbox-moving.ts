import type { Opening, Place, Plug, Pressing } from "./moving.ts";

const holder = { at: [0, 19, -11], into: [0, 1, 0], up: [0, 0, -1] } as const;

export const XBOX_PLUGS: Record<string, Plug> = {
  "xbox-360-aa-holder": holder,
};

export const XBOX_PLACES: Record<string, Record<string, Place>> = {
  "xbox-360-controller": {
    battery: { ...holder, takes: ["xbox-360-aa-holder"], own: true, behind: true, sound: "plug" },
  },
};

export const XBOX_OPENINGS: Record<string, Record<string, Opening>> = {
  "xbox-360-controller": {
    // Press the catch at the shoulder end, lift that end, then pull
    // the two cells clear of the spring contacts. Distances estimated.
    battery: { hinge: { at: [0, 19, 15], axis: [1, 0, 0] }, angle: 18, angleFrom: null, release: "release",
      slide: [0, -30, -46], sound: "plug" },
  },
};

export const XBOX_PRESSINGS: Record<string, Pressing> = {
  "xbox-360-controller": { sound: "pad-button" },
  "xbox-360-aa-holder": { sound: "click-key" },
};
