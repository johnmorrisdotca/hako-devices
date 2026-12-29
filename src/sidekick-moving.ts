// The Sidekicks' screens turn half a turn in their own plane, from over the keyboard to above it. The point they turn round is measured on the open phone (build/gadgets/sidekick.ts).
import type { Opening } from "./moving.ts";

export const SIDEKICK_PIVOTS = { "sidekick-hiptop": 56, "sidekick-color": 56, "sidekick-ii": 56, "sidekick-3": 51, "sidekick-lx": 53.5 } as const;

export const OPENINGS: Record<string, Record<string, Opening>> = Object.fromEntries(
  Object.entries(SIDEKICK_PIVOTS).map(([key, y]) => [key, { lid: { hinge: { at: [0, y, 6.4], axis: [0, 0, 1] }, angle: 180, angleFrom: null, sound: "lid" } }]),
);
