// The enamel, fan and fins of the outside half of an air conditioner, for the kit's table of materials.
import type { MaterialSpec } from "./materials.ts";

export const STREET_MATERIALS = {
  "cooler-shell": { color: "#dcd8cc", metal: 0, rough: 0.42 },
  "cooler-fan": { color: "#4a4e52", metal: 0, rough: 0.45 },
  "cooler-fins": { color: "#a9adb0", metal: 0.9, rough: 0.45 },
} as const satisfies Record<string, MaterialSpec>;
