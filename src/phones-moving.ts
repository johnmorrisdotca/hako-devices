import type { Opening, Place, Pressing } from "./moving.ts";

export const PHONES_OPENINGS: Record<string, Record<string, Opening>> = {};
export const PHONES_PLACES: Record<string, Record<string, Place>> = {};

export const PHONES_PRESSINGS: Record<string, Pressing> = {
  "samsung-galaxy-note20": { sound: "click-key" },
  "samsung-galaxy-s7": { sound: "click-key" },
  "samsung-galaxy-s9": { sound: "click-key" },
  "google-nexus-5x": { sound: "click-key" },
};
