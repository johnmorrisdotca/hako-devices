import type { Opening, Pressing } from "./moving.ts";

/** The round door of the coin laundry's washing machine, on its hinge at the left. */
export const HOME_OPENINGS: Record<string, Record<string, Opening>> = {
  "coin-laundry-washer": { door: { hinge: { at: [-232, 560, 366], axis: [0, -1, 0] }, angle: 150, angleFrom: null } },
};

/** The buttons of the arcade cabinet and the taps of the water cooler, and how they sound. */
export const HOME_PRESSINGS: Record<string, Pressing> = { "arcade-cabinet": { sound: "click-key" }, "water-cooler": { sound: "click-key" } };
