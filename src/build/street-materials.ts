// The enamel, light and labels of a drinks machine on a street and of the outside half of an air conditioner, for the kit's table of materials.
import type { MaterialSpec } from "./materials.ts";

export const STREET_MATERIALS = {
  "drinks-white": { color: "#e9ebea", metal: 0, rough: 0.28 },
  "drinks-red": { color: "#b3131b", metal: 0, rough: 0.24 },
  "drinks-dark": { color: "#22262b", metal: 0.1, rough: 0.4 },
  "drinks-light": { color: "#f4faff", metal: 0, rough: 0.6, glow: "#dcefff", strength: 0.85 },
  "drinks-digits": { color: "#ff5a2a", metal: 0, rough: 0.4, glow: "#ff4a1c", strength: 1.6 },
  "drinks-cold": { color: "#1767c4", metal: 0, rough: 0.35, glow: "#0f55b4", strength: 0.4 },
  "drinks-hot": { color: "#d62a20", metal: 0, rough: 0.35, glow: "#c0180f", strength: 0.4 },
  "drinks-sea": { color: "#0f5fa8", metal: 0, rough: 0.35 },
  "drinks-ice": { color: "#7cc7e8", metal: 0, rough: 0.35 },
  "drink-tea": { color: "#3f8a3a", metal: 0, rough: 0.3 },
  "drink-amber": { color: "#8a4a16", metal: 0, rough: 0.2 },
  "drink-orange": { color: "#ee8a1c", metal: 0, rough: 0.26 },
  "drink-water": { color: "#b9dcea", metal: 0, rough: 0.12 },
  "drink-can": { color: "#c4c8cc", metal: 1, rough: 0.26 },
  "cooler-shell": { color: "#dcd8cc", metal: 0, rough: 0.42 },
  "cooler-fan": { color: "#4a4e52", metal: 0, rough: 0.45 },
  "cooler-fins": { color: "#a9adb0", metal: 0.9, rough: 0.45 },
} as const satisfies Record<string, MaterialSpec>;
