import type { Place, Plug, Pressing, WireFacts } from "./moving.ts";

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

export const ORIGINAL_PLACES: Record<string, Record<string, Place>> = {
  [DUKE]: accessories(DUKE),
  [SMALL]: accessories(SMALL),
};

export const ORIGINAL_PRESSINGS: Record<string, Pressing> = {
  [DUKE]: { sound: "pad-button" },
  [SMALL]: { sound: "pad-button" },
};
