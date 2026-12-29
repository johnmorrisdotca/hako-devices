// Where the parts of the machines described as solids go, and what opens on them. Pure data, and no three.js.

/** Where a part that plugs into another machine meets it, in the part's own millimetres (from the middle of its foot): the place, the way it goes in and which way is up. */
export const GADGET_PLUGS: Readonly<Record<string, { at: readonly [number, number, number]; into: readonly [number, number, number]; up: readonly [number, number, number] }>> = {
  "nes-controller": { at: [-24, 11, -76], into: [0, 0, -1], up: [0, 1, 0] },
  "famicom-controller-1": { at: [0, 0, 0], into: [0, -1, 0], up: [0, 0, -1] },
  "famicom-controller-2": { at: [0, 0, 0], into: [0, -1, 0], up: [0, 0, -1] },
};

/** The places of a machine that such a part goes into, in the machine's own millimetres, written the same way: the part's place, way in and way up fall on these. */
export const GADGET_PLACES: Readonly<Record<string, Readonly<Record<string, (typeof GADGET_PLUGS)[string]>>>> = {
  "atari-400": {
    "controller-1": { at: [-69, 25, 139], into: [0, 0, -1], up: [0, 1, 0] },
    "controller-2": { at: [-23, 25, 139], into: [0, 0, -1], up: [0, 1, 0] },
    "controller-3": { at: [23, 25, 139], into: [0, 0, -1], up: [0, 1, 0] },
    "controller-4": { at: [69, 25, 139], into: [0, 0, -1], up: [0, 1, 0] },
  },
  "atari-800xl": {
    "controller-1": { at: [187.5, 19, 44], into: [-1, 0, 0], up: [0, 1, 0] },
    "controller-2": { at: [187.5, 19, 4], into: [-1, 0, 0], up: [0, 1, 0] },
  },
  "atari-520st": {
    "controller-1": { at: [-235, 18, 68], into: [1, 0, 0], up: [0, 1, 0] },
    "controller-2": { at: [-235, 18, 28], into: [1, 0, 0], up: [0, 1, 0] },
  },
  "family-computer-famicom": {
    "controller-1": { at: [-62, 34, -19], into: [1, 0, 0], up: [0, 1, 0] },
    "controller-2": { at: [62, 34, -19], into: [-1, 0, 0], up: [0, 1, 0] },
  },
  "atari-5200-two-port": {
    "controller-1": { at: [-78.4, 32.6, 174], into: [0, 0, -1], up: [0, 1, 0] },
    "controller-2": { at: [75.2, 32.6, 174], into: [0, 0, -1], up: [0, 1, 0] },
  },
  "atari-5200-four-port": {
    "controller-1": { at: [-78.4, 32.6, 174], into: [0, 0, -1], up: [0, 1, 0] },
    "controller-2": { at: [-27.1, 32.6, 174], into: [0, 0, -1], up: [0, 1, 0] },
    "controller-3": { at: [24, 32.6, 174], into: [0, 0, -1], up: [0, 1, 0] },
    "controller-4": { at: [75.2, 32.6, 174], into: [0, 0, -1], up: [0, 1, 0] },
  },
  "atari-7800": {
    "controller-1": { at: [-45, 20, 93], into: [0, 0, -1], up: [0, 1, 0] },
    "controller-2": { at: [45, 20, 93], into: [0, 0, -1], up: [0, 1, 0] },
  },
  "amiga-cd32": {
    "controller-1": { at: [-147.2, 14.6, -66], into: [1, 0, 0], up: [0, 1, 0] },
    "controller-2": { at: [-147.2, 14.6, -34], into: [1, 0, 0], up: [0, 1, 0] },
  },
};

/** The lids and doors that open: the group of solids that moves (its name), a point on the hinge, the hinge's direction and how far it turns, in degrees. */
export const GADGET_LIDS: Readonly<Record<string, Readonly<Record<string, { at: readonly [number, number, number]; axis: readonly [number, number, number]; turn: number }>>>> = {
  "atari-5200-four-port": { lid: { at: [0, 88, -148], axis: [1, 0, 0], turn: -82 } },
  "amiga-cd32": { lid: { at: [0, 57, -104], axis: [1, 0, 0], turn: -72 } },
};
