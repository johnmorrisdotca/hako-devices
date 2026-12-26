// Game consoles and handheld game machines, from the Game Boy family and the Famicom to the Xbox.
import { back, front, type MachineSpec } from "./spec.ts";

export const CONSOLES: Readonly<Record<string, MachineSpec>> = {
  // Wikipedia names width 325 mm, height 98 mm and depth 274 mm for the original. The curved shell is a box here. The disc slot, the front band and a row of rear ports follow the photographs. Places are not measured.
  "playstation-3-original": {
    size: [325, 274, 98],
    body: "plastic-char",
    corner: 8,
    marks: [
      front("slot", -20, 52, 160, 8),
      front("panel", 0, 36, 220, 10),
      front("dark", 0, 18, 240, 8),
      back("slot", -80, 28, 14, 8),
      back("slot", -40, 28, 18, 8),
      back("slot", 10, 28, 14, 8),
      back("slot", 50, 28, 16, 10),
      back("key", 110, 30, 16, 22),
    ],
  },
  // The article names height 74 mm, width 170 mm and depth 23 mm. A screen, a pad and face buttons, from a photograph. The back has a round door. Places are not measured. Printed names are not drawn.
  "psp-psp-1000": {
    size: [170, 23, 74],
    body: "plastic-char",
    corner: 8,
    marks: [
      front("lcd", 6, 46, 78, 44),
      front("key", -62, 48, 8, 8, { round: true, cols: 3, rows: 3, gap: 1 }),
      front("key", 62, 50, 8, 8, { round: true, cols: 3, rows: 3, gap: 1 }),
      front("key", -62, 22, 10, 10, { round: true }),
      back("dark", 0, 40, 52, 52, { round: true }),
      back("panel", 48, 36, 36, 40),
    ],
  },
  // The article names height 83.55 mm, width 182 mm and depth 18.6 mm for the PCH-1000. A screen, two sticks and buttons, from a photograph. No back photograph was opened, so the back is plain. Places are not measured.
  "playstation-vita-pch-1000": {
    size: [182, 18.6, 83.55],
    body: "plastic-char",
    corner: 8,
    marks: [
      front("lcd", 0, 46, 96, 52),
      front("key", -68, 52, 16, 16, { round: true }),
      front("key", 68, 40, 16, 16, { round: true }),
      front("key", -68, 28, 8, 8, { round: true }),
      front("key", 62, 62, 7, 7, { round: true, cols: 2, rows: 2, gap: 2 }),
    ],
  },
};
