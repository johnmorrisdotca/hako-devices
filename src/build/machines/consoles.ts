// Game consoles and handheld game machines, from the Game Boy family and the Famicom to the Xbox.
import { back, front, type MachineSpec } from "./spec.ts";

export const CONSOLES: Readonly<Record<string, MachineSpec>> = {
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
