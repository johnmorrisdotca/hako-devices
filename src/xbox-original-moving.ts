import type { Opening, Place, Plug, Pressing, WireFacts } from "./moving.ts";

export const DUKE = "xbox-controller-duke";
export const SMALL = "xbox-controller-s";
export const BREAKAWAY = "xbox-breakaway-cable";
export const UNIT = "xbox-memory-unit";

// The two sockets sit one above the other. The lead comes out below them.
// Depths and the length of the separately removable tail are estimates.
export const bays = {
  [DUKE]: { edge: -54, lower: 19, upper: 35, sleeve: 9 },
  [SMALL]: { edge: -41, lower: 18, upper: 34, sleeve: 8 },
};
export const cardDepth = 33;
export const tailLength = 145;
export const socketXs = [-104, -64, 64, 104] as const;
export const trayX = -62;
export const trayY = 76;
export const discZ = 55;
const wired = { at: [0, 0, 0], into: [0, 0, 1], up: [0, 1, 0], wired: true } as const;
export const ORIGINAL_PLUGS: Record<string, Plug> = {
  [DUKE]: wired,
  [SMALL]: wired,
  [BREAKAWAY]: wired,
  [UNIT]: { at: [0, 49, 0], into: [0, 1, 0], up: [0, 0, 1] },
};

export const ORIGINAL_WIRES: Record<string, WireFacts> = {
  // Nine feet including the short detachable lead. Both gauges are estimates.
  [DUKE]: { length: 2743.2, lengthFrom: "https://www.ifixit.com/Device/Xbox_Duke_Controller", thick: 4.5, thickFrom: null },
  // The later pad has its own estimate. The two photographs show the same plug.
  [SMALL]: { length: 2750, lengthFrom: null, thick: 4.2, thickFrom: null },
  [BREAKAWAY]: { length: tailLength, lengthFrom: null, thick: 4.5, thickFrom: null },
};

function accessories(key: keyof typeof bays): Record<string, Place> {
  const { edge, lower, upper } = bays[key];
  const slot = (y: number): Place => ({
    at: [0, y, edge + cardDepth], into: [0, 0, 1], up: [0, 1, 0],
    takes: [UNIT], depth: cardDepth, behind: true, sound: "plug",
  });
  return {
    "memory-card-1": slot(upper),
    "memory-card-2": slot(lower),
    // The joint follows the end of the cable, so the pad builds it in place.
    breakaway: { at: [0, 0, 0], into: [0, 0, 1], up: [0, 1, 0],
      takes: [BREAKAWAY], own: true, carried: true, sound: "plug" },
  };
}

// The pad rests on the table beyond its short breakaway lead. The slack
// rolls up beside it, out of the way of the disc tray.
const rest: readonly [number, number, number, number, number][] = [
  [-343, 466, 12, -371, 267], [-111, 667, 6, -185, 510],
  [111, 667, -6, 185, 510], [343, 466, -12, 371, 267],
];
const sockets = Object.fromEntries(socketXs.map((x, i) => {
  const [px, pz, turn, cx, cz] = rest[i];
  const slot: Place = {
    at: [x, 25, 123], into: [0, 0, -1], up: [0, 1, 0],
    takes: [DUKE, SMALL, BREAKAWAY], controls: true, sound: "plug",
    rest: { at: [px, pz], turn, coil: [cx, cz] },
  };
  return [`controller-${i + 1}`, slot];
}));

export const ORIGINAL_PLACES: Record<string, Record<string, Place>> = {
  xbox: {
    ...sockets,
    disc: { at: [trayX, trayY, discZ], into: [0, -1, 0], up: [0, 0, 1],
      takes: ["dvd"], under: "tray", carried: true, sound: "disc" },
  },
  [DUKE]: accessories(DUKE),
  [SMALL]: accessories(SMALL),
};

// Estimated from the exposed disc well and the short length retained
// in the drive when the tray is fully extended.
export const ORIGINAL_OPENINGS: Record<string, Record<string, Opening>> = {
  xbox: { tray: { hinge: { at: [trayX, trayY, 128], axis: [1, 0, 0] },
    angle: 0, angleFrom: null, slide: [0, 0, 139], sound: "tray" } },
};

export const ORIGINAL_PRESSINGS: Record<string, Pressing> = {
  xbox: { sound: "click-key" },
  [DUKE]: { sound: "pad-button" },
  [SMALL]: { sound: "pad-button" },
};
