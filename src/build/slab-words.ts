// The words printed on the phones, tablets and readers that are rows of numbers, in plain letters. A front word is measured from the left and from the top of the slab; a back word the same as seen from behind.
import type { Material } from "./kit.ts";

export type SlabWord = readonly [face: "front" | "back", word: string, x: number, y: number, high: number, material: Material, turn?: number];

export const SLAB_WORDS: Readonly<Record<string, readonly SlabWord[]>> = {
  "samsung-galaxy-note": [["front", "SAMSUNG", 41.5, 11.2, 2.4, "steel"], ["back", "SAMSUNG", 41.5, 46, 4.2, "steel"]],
  "samsung-galaxy-tab-7-7": [["front", "SAMSUNG", 66.5, 9, 3, "steel"], ["back", "SAMSUNG", 66.5, 52, 6, "steel"]],
  "samsung-galaxy-tab-s-8-4": [["front", "SAMSUNG", 62.8, 9, 3, "steel"], ["back", "SAMSUNG", 62.8, 62, 7, "steel"]],
  "samsung-galaxy-tab-s-10-5": [["front", "SAMSUNG", 123.6, 9.5, 3.4, "grey-shade"], ["back", "SAMSUNG", 123.6, 56, 8, "grey-shade"]],
  "google-nexus-5x": [["back", "nexus", 36.3, 92, 9, "grey-shade", -90]],
  "google-nexus-6": [["back", "nexus", 41.5, 96, 10, "band-grey", -90]],
  "google-nexus-10": [["back", "nexus", 132, 92, 17, "band-grey"]],
  "amazon-kindle-paperwhite": [["front", "kindle", 58.5, 154, 5.4, "band-grey"], ["back", "kindle", 58.5, 80, 13, "plastic-black"]],
  "nook-1st-edition": [["front", "nook", 62, 10, 6.4, "grey-shade"], ["front", "BARNES&NOBLE", 62, 187, 3.4, "grey-shade"]],
  "messagepad-2000": [["front", "Newton", 59.7, 19, 7, "band-grey"], ["front", "MessagePad 2000", 59.7, 190, 4.6, "band-grey"]],
};
