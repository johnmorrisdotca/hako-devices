// The cabinet, cloth and plastics of an old television, a pocket one and a drawing toy, for the kit's table of materials.
import type { MaterialSpec } from "./materials.ts";

export const RETRO_HOME_MATERIALS = {
  "tv-wood": { color: "#4e2512", metal: 0, rough: 0.22 },
  "tv-wood-grain": { color: "#32150a", metal: 0, rough: 0.28 },
  "tv-wood-edge": { color: "#27100a", metal: 0, rough: 0.2 },
  "tv-mask": { color: "#cdb98a", metal: 0.1, rough: 0.46 },
  "tv-gilt": { color: "#c39a4c", metal: 1, rough: 0.28 },
  "tv-cloth": { color: "#8a6a3c", metal: 0, rough: 0.95 },
  "tv-cloth-thread": { color: "#c8a25a", metal: 0.35, rough: 0.6 },
  "tv-knob": { color: "#2a140c", metal: 0, rough: 0.16 },
  "pocket-silver": { color: "#a9adb2", metal: 0.85, rough: 0.34, brush: "line" },
  "toy-blue": { color: "#1f6fb5", metal: 0, rough: 0.2 },
  "toy-blue-dark": { color: "#174f84", metal: 0, rough: 0.28 },
  "toy-yellow": { color: "#f2c230", metal: 0, rough: 0.24 },
  "toy-powder": { color: "#b4b8b4", metal: 0.35, rough: 0.55 },
  "toy-line": { color: "#5d615e", metal: 0.2, rough: 0.6 },
} as const satisfies Record<string, MaterialSpec>;
