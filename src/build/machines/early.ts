// Handhelds, organisers, consoles, computers and earbuds: the machines first drawn here, one body each with marks on its face.
import { front, top, type MachineSpec } from "./spec.ts";

export const EARLY: Readonly<Record<string, MachineSpec>> = {
  "nokia-3310": {
    size: [48, 22, 113],
    body: "plastic-char",
    corner: 9,
    marks: [front("panel", 0, 84, 38, 34), front("lcd", 0, 85, 30, 22), front("key", 0, 58, 20, 7), front("key", 0, 30, 9, 5, { cols: 3, rows: 4, gap: 3 })],
  },
  "palm-iii": {
    size: [81, 18, 119],
    body: "plastic-char",
    corner: 7,
    marks: [front("lcd", 0, 74, 58, 58), front("dark", 0, 32, 60, 18), front("key", 0, 13, 10, 6, { cols: 4, rows: 1, gap: 6 })],
  },
  // The article labels height, width and depth. The list stores width, then depth, then height. A nearly straight photograph of the first one. A dark slab, a dark screen, a pen along the right edge and a speaker of small holes. No word.
  "messagepad-original-model": {
    size: [114.3, 19.1, 184.8],
    body: "plastic-black",
    corner: 16,
    shape: "shell",
    marks: [
      front("panel", 0, 164, 98, 8, { material: "plastic-char", out: 0.5 }),
      front("panel", -50, 112, 7, 96, { material: "plastic-char", out: 0.5 }),
      front("panel", 50, 112, 7, 96, { material: "plastic-char", out: 0.5 }),
      front("screen", 0, 114, 86, 92, { material: "black-glass", out: 0.2 }),
      front("key", 0, 74, 6, 4, { cols: 7, rows: 1, gap: 3.5, material: "plastic-grey", out: 0.55 }),
      front("key", 62, 108, 4, 120, { material: "plastic-grey", out: 0.2 }),
      front("key", 52, 166, 7, 7, { round: true, material: "plastic-grey", out: 0.55 }),
      front("key", 32, 28, 2.6, 2.6, { round: true, cols: 4, rows: 3, gap: 1.6, material: "alu-dark", out: 0.45 }),
    ],
  },
  // The museum page gives 80 x 115 x 10 mm, and the same page's inches (4.5 by 3.1 by 0.4, shorter and thinner) name the height, the width and the thickness. A metal slab, a green-grey screen, four round keys, a tall centre rocker and a dark cap. No word.
  "palm-v": {
    size: [80, 10, 115],
    body: "brushed-silver",
    corner: 8,
    shape: "shell",
    marks: [
      front("screen", 0, 74, 64, 64, { material: "lcd-grey", out: 0.25 }),
      front("slot", 0, 50, 58, 0.6, { material: "plastic-char", out: 0.4 }),
      front("key", -22, 46, 5, 4, { material: "plastic-black", out: 0.65 }),
      front("key", -8, 46, 6, 3.4, { material: "plastic-black", out: 0.65 }),
      front("key", 8, 46, 4.5, 4.5, { round: true, material: "plastic-black", out: 0.65 }),
      front("key", 22, 46, 5, 4, { material: "plastic-black", out: 0.65 }),
      front("key", -30, 26, 8, 8, { round: true, material: "plastic-char", out: 0.4 }),
      front("key", -16, 26, 8, 8, { round: true, material: "plastic-char", out: 0.4 }),
      front("key", 0, 26, 8, 16, { material: "plastic-black", out: 0.45 }),
      front("key", 16, 26, 8, 8, { round: true, material: "plastic-char", out: 0.4 }),
      front("key", 30, 26, 8, 8, { round: true, material: "plastic-char", out: 0.4 }),
      front("panel", 0, 8, 76, 14, { material: "plastic-black", out: 0.2 }),
      front("slot", -24, 110, 10, 3, { material: "plastic-char", out: 0.35 }),
      front("key", 22, 110, 8, 4, { material: "plastic-char", out: 0.4 }),
      front("key", 44, 72, 4, 64, { material: "plastic-char", out: 0.2 }),
    ],
  },
  "zx-spectrum-16k-48k": {
    size: [233, 144, 30],
    body: "plastic-black",
    corner: 3,
    marks: [top("key", 0, 22, 16, 14, { cols: 10, rows: 4, gap: 6 }), top("dark", 0, -52, 214, 4)],
  },
  "airpods-1": {
    size: [44.3, 21.3, 53.5],
    body: "plastic-white",
    corner: 8,
    marks: [front("dark", 0, 38, 37, 0.6), front("light", 0, 26, 2, 2, { round: true })],
  },
  "airpods-pro-1": {
    size: [60.6, 21.7, 45.2],
    body: "plastic-white",
    corner: 9,
    marks: [front("dark", 0, 30, 52, 0.6), front("light", 0, 18, 2, 2, { round: true })],
  },
  "airpods-max": { size: [168.6, 83.4, 187.3], body: "alu", corner: 16, marks: [], shape: "headphones" },
  "apple-vision-pro": { size: [190, 120, 110], body: "alu", corner: 26, marks: [], shape: "headset" },
  "game-boy-advance-agb-001": {
    size: [144.5, 24.5, 82],
    body: "plastic-grey",
    corner: 12,
    marks: [front("panel", 0, 44, 76, 56), front("lcd", 0, 44, 61, 41), front("key", -55, 48, 18, 6), front("key", -55, 48, 6, 18), front("key", 57, 53, 11, 11, { round: true }), front("key", 46, 41, 11, 11, { round: true }), front("dark", -56, 18, 6, 2, { cols: 2, rows: 1, gap: 8 })],
  },
  "nintendo-switch": {
    size: [238, 14, 102],
    body: "plastic-black",
    corner: 6,
    marks: [front("screen", 0, 51, 150, 90), front("key", -100, 72, 16, 16, { round: true }), front("key", 100, 42, 16, 16, { round: true }), front("key", -100, 38, 7, 7, { round: true, cols: 2, rows: 2, gap: 3 }), front("key", 100, 72, 7, 7, { round: true, cols: 2, rows: 2, gap: 3 })],
  },
  "playstation-5": {
    size: [104, 260, 390],
    body: "plastic-white",
    corner: 18,
    marks: [front("dark", 0, 195, 40, 370), front("slot", -36, 225, 3, 110), front("key", 36, 330, 8, 8, { round: true }), front("dark", 36, 60, 12, 5)],
  },
  "apple-tv-4k-1st-generation": {
    size: [98, 98, 35],
    body: "plastic-black",
    corner: 12,
    marks: [front("light", 40, 12, 2, 2, { round: true })],
  },
  dreamcast: {
    size: [190, 195.8, 75.5],
    body: "plastic-white",
    corner: 12,
    marks: [top("panel", 0, -20, 130, 130, { round: true }), top("key", 80, 58, 10, 10, { round: true }), front("dark", 0, 22, 28, 13, { cols: 4, rows: 1, gap: 12 })],
  },
};
