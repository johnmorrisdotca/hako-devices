// The words printed on the phones, tablets and readers that are rows of numbers, in plain letters. A front word is measured from the left and from the top of the slab; a back word the same as seen from behind.
import type { Material } from "./kit.ts";

export type SlabWord = readonly [face: "front" | "back", word: string, x: number, y: number, high: number, material: Material, turn?: number];

export const SLAB_WORDS: Readonly<Record<string, readonly SlabWord[]>> = {
  "samsung-galaxy-note": [["front", "SAMSUNG", 41.5, 11.2, 2.4, "steel"], ["back", "SAMSUNG", 41.5, 46, 4.2, "steel"]],
  "samsung-galaxy-s": [["front", "SAMSUNG", 32.1, 11.6, 2.8, "steel"], ["back", "with", 24.5, 42.9, 1.5, "plastic-white"], ["back", "Google", 34, 42.6, 3.2, "plastic-white"], ["back", "SAMSUNG", 32.1, 92.6, 3.5, "steel"]],
  "samsung-galaxy-s-ii": [["front", "SAMSUNG", 33.05, 9.8, 2.3, "steel"], ["back", "8.0", 39.8, 19.5, 1.8, "plastic-white"], ["back", "MEGA", 39.8, 21.6, 1, "plastic-white"], ["back", "GALAXY S II", 33.05, 46.5, 3.6, "steel"]],
  "samsung-galaxy-s-iii": [["front", "SAMSUNG", 35.3, 9.6, 2.4, "steel"], ["back", "SAMSUNG", 35.3, 40.7, 3.3, "brushed-silver"]],
  "samsung-galaxy-s4": [["front", "SAMSUNG", 34.9, 9.1, 2.5, "grey-shade"], ["back", "SAMSUNG", 34.9, 41.6, 3.5, "grey-shade"]],
  "samsung-galaxy-s5": [["front", "SAMSUNG", 36.25, 9.8, 2.5, "grey-shade"], ["back", "SAMSUNG", 36.25, 43, 3.4, "grey-shade"]],
  "samsung-galaxy-s6": [["front", "SAMSUNG", 35.25, 11, 2.6, "steel"], ["back", "SAMSUNG", 35.25, 43.6, 3.3, "plastic-white"]],
  "samsung-galaxy-s7": [["front", "SAMSUNG", 34.8, 9.1, 2.7, "steel"], ["back", "SAMSUNG", 34.8, 47, 3.5, "plastic-white"], ["back", "MADE IN VIETNAM BY SAMSUNG", 34.8, 121.5, 1.1, "plastic-white"]],
  "samsung-galaxy-s8": [["back", "SAMSUNG", 34.05, 51.5, 3.4, "plastic-white"]],
  "samsung-galaxy-s10": [["back", "SAMSUNG", 35.2, 52.6, 3.2, "grey-shade"]],
  "samsung-galaxy-tab-7-7": [["front", "SAMSUNG", 66.5, 9, 3, "steel"], ["back", "SAMSUNG", 66.5, 52, 6, "steel"]],
  "samsung-galaxy-tab-s-8-4": [["front", "SAMSUNG", 62.8, 9, 3, "steel"], ["back", "SAMSUNG", 62.8, 62, 7, "steel"]],
  "samsung-galaxy-tab-s-10-5": [["front", "SAMSUNG", 123.6, 9.5, 3.4, "grey-shade"], ["back", "SAMSUNG", 123.6, 56, 8, "grey-shade"]],
  "google-nexus-5x": [["back", "nexus", 36.3, 92, 9, "grey-shade", -90]],
  "google-nexus-6": [["back", "nexus", 41.5, 96, 10, "band-grey", -90]],
  "google-nexus-10": [["back", "nexus", 132, 92, 17, "band-grey"]],
  "amazon-kindle-paperwhite": [["front", "kindle", 58.5, 154, 5.4, "band-grey"], ["back", "kindle", 58.5, 80, 13, "plastic-black"]],
  "nook-1st-edition": [["front", "nook", 62, 10, 6.4, "grey-shade"], ["front", "BARNES&NOBLE", 62, 187, 3.4, "grey-shade"]],
  "messagepad-2000": [["front", "Newton", 59.7, 19, 7, "band-grey"], ["front", "MessagePad 2000", 59.7, 190, 4.6, "band-grey"]],
  "samsung-galaxy-s20": [["back", "SAMSUNG", 34.6, 130.5, 3.5, "steel"]],
  "samsung-galaxy-s21": [["back", "SAMSUNG", 35.6, 121.4, 3.6, "grey-shade"]],
  "samsung-galaxy-s23": [["back", "SAMSUNG", 35.5, 114.1, 2.9, "steel"]],
  "samsung-galaxy-note-ii": [["front", "SAMSUNG", 40.3, 9.1, 3.4, "steel"]],
  "samsung-galaxy-note-4": [["back", "SAMSUNG", 39.3, 52.2, 5.1, "steel"]],
  "samsung-galaxy-note7": [["back", "SAMSUNG", 36.8, 52.2, 4.6, "steel"]],
};
