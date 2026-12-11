// Cassette players.
import { front, top, type MachineSpec } from "./spec.ts";

export const PLAYERS: Readonly<Record<string, MachineSpec>> = {
  // M+ gives 13.6 by 8.9 by 2.8 cm and names no axes. The mesh stands window-forward: 136 mm across, 28 mm thick and 89 mm tall, after the photograph that lays the silver edge along the top. The body is that silver. A blue door, a cassette window with two hubs and the orange button sit on the front, and the jacks sit on the silver band above the door. Four keys and two wheels sit on the top. No rear panel was opened, so the back is plain. Places are not measured.
  "sony-tps-l2": {
    size: [136, 28, 89],
    body: "shell-silver",
    corner: 3,
    marks: [
      front("panel", 0, 36, 130, 68, { material: "plastic-blue" }),
      front("dark", 12, 38, 62, 36, { out: 0.7 }),
      front("dark", -2, 38, 8, 8, { round: true, material: "steel", out: 1.3 }),
      front("dark", 26, 38, 8, 8, { round: true, material: "steel", out: 1.3 }),
      front("key", -48, 28, 16, 12, { material: "shell-orange-panel", out: 0.7 }),
      front("slot", -40, 78, 6, 6, { round: true, out: 0.4 }),
      front("slot", -26, 78, 6, 6, { round: true, out: 0.4 }),
      top("key", -16, 4, 18, 14, { cols: 4, rows: 1, gap: 3, material: "alu-dark", out: 0.6 }),
      top("key", 48, 4, 10, 10, { round: true, material: "steel", out: 0.6 }),
      top("key", 62, 4, 10, 10, { round: true, material: "steel", out: 0.6 }),
    ],
  },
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
