// Cassette players.
import { front, top, type MachineSpec } from "./spec.ts";

export const PLAYERS: Readonly<Record<string, MachineSpec>> = {
  // Radiomuseum names width 30 mm, height 109 mm and depth 80 mm. The photograph shows the control face far wider than 30 mm, so the list stays blank. The mesh uses 80 mm across, 30 mm thick and 109 mm tall, in the silver of that photograph. A cassette window with two hubs, and the keys along the right. The belt holder and the battery case are not part of the body. No back photograph was opened, so the back is plain. Places are not measured.
  "sony-wm-2": {
    size: [80, 30, 109],
    body: "shell-silver",
    corner: 4,
    marks: [
      front("panel", 28, 58, 22, 62),
      front("dark", -12, 54, 44, 50, { out: 0.6 }),
      front("dark", -22, 54, 7, 7, { round: true, material: "steel", out: 1.2 }),
      front("dark", -2, 54, 7, 7, { round: true, material: "steel", out: 1.2 }),
      front("slot", -8, 96, 5, 5, { round: true, out: 0.4 }),
      front("slot", 6, 96, 5, 5, { round: true, out: 0.4 }),
      front("key", 28, 80, 12, 12, { round: true, material: "steel", out: 0.6 }),
      front("key", 28, 62, 16, 8, { material: "alu", out: 0.6 }),
      front("key", 28, 48, 16, 8, { material: "alu", out: 0.6 }),
      front("key", 28, 34, 16, 8, { material: "alu", out: 0.6 }),
    ],
  },
};
