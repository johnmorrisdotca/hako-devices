import type { Opening, Place, Plug, Pressing } from "./moving.ts";

const holder = { at: [0, 19, -11], into: [0, 1, 0], up: [0, 0, -1] } as const;

// Horizontal launch console. The hard disk connector faces inwards, and the
// optical disc is seated on the tray in its closed position.
const drive = { at: [-136.6, 24, 39], into: [1, 0, 0], up: [0, 1, 0] } as const;
export const XBOX_PLUGS: Record<string, Plug> = {
  "xbox-360-hard-drive": { ...drive, at: [0, 24, 39] },
  "xbox-360-aa-holder": holder,
};

export const XBOX_PLACES: Record<string, Record<string, Place>> = {
  "xbox-360-original": {
    drive: { ...drive, takes: ["xbox-360-hard-drive"], own: true, carried: true, sound: "plug" },
    disc: { at: [-50, 54, 54], into: [0, -1, 0], up: [0, 0, 1],
      takes: ["dvd", "compact-disc", "cd-r"], under: "tray", carried: true, sound: "disc" },
  },
  "xbox-360-controller": {
    battery: { ...holder, takes: ["xbox-360-aa-holder"], own: true, carried: true, behind: true, sound: "plug" },
  },
};

export const XBOX_OPENINGS: Record<string, Record<string, Opening>> = {
  "xbox-360-original": {
    // The drive tips clear of the rear lip before coming free.
    // All angles and distances are estimated from the launch hardware.
    drive: { hinge: { at: [-136.6, 42, -124], axis: [0, -1, 0] }, angle: 16, angleFrom: null,
      slide: [-42, 0, 30], release: "release", sound: "plug" },
    tray: { hinge: { at: [-50, 55, 124], axis: [1, 0, 0] }, angle: 0, angleFrom: null,
      slide: [0, 0, 141], sound: "tray" },
    usb: { hinge: { at: [120, 42, 124], axis: [0, 1, 0] }, angle: 88, angleFrom: null, sound: "lid" },
    "memory-1": { hinge: { at: [-70, 28.9, 123], axis: [1, 0, 0] }, angle: 88, angleFrom: null, sound: "lid" },
    "memory-2": { hinge: { at: [-24, 28.9, 123], axis: [1, 0, 0] }, angle: 88, angleFrom: null, sound: "lid" },
  },
  "xbox-360-controller": {
    // Press the catch at the shoulder end, lift that end, then pull
    // the two cells clear of the spring contacts. Distances estimated.
    battery: { hinge: { at: [0, 19, 15], axis: [1, 0, 0] }, angle: 18, angleFrom: null, release: "release",
      slide: [0, -30, -46], sound: "plug" },
  },
};

export const XBOX_PRESSINGS: Record<string, Pressing> = {
  "xbox-360-original": { sound: "click-key" },
  "xbox-360-hard-drive": { sound: "click-key" },
  "xbox-360-controller": { sound: "pad-button" },
  "xbox-360-aa-holder": { sound: "click-key" },
};
