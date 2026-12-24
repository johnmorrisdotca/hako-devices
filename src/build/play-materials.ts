// The plastics of controllers and of the things that go into a console, for the kit's table of materials.
import type { MaterialSpec } from "./materials.ts";

export const PLAY_MATERIALS = {
  "button-scarlet": { color: "#a3100c", metal: 0, rough: 0.28 },
  "famicom-red": { color: "#680807", metal: 0, rough: 0.3 },
  "red-shade": { color: "#33050a", metal: 0, rough: 0.5 },
  "pad-gold": { color: "#ab935f", metal: 0.3, rough: 0.42 },
  "plate-ink": { color: "#0f1213", metal: 0, rough: 0.6 },
  "pad-grey": { color: "#8f8f8c", metal: 0, rough: 0.6 },
  "pad-dove": { color: "#6d6c70", metal: 0, rough: 0.6 },
  "pad-ash": { color: "#606260", metal: 0, rough: 0.6 },
  "plug-grey": { color: "#3a3a3b", metal: 0, rough: 0.7 },
  "pad-blue": { color: "#0e2f8c", metal: 0, rough: 0.35 },
  "pad-green": { color: "#0f6a34", metal: 0, rough: 0.35 },
  "pad-yellow": { color: "#dd9a00", metal: 0, rough: 0.35 },
  "button-lavender": { color: "#8379c4", metal: 0, rough: 0.35 },
  "button-violet": { color: "#38207a", metal: 0, rough: 0.35 },
  "console-soot": { color: "#111112", metal: 0, rough: 0.88 },
  "console-cinder": { color: "#1c1c1e", metal: 0, rough: 0.88 },
  "console-rib": { color: "#29292b", metal: 0, rough: 0.85 },
  "console-slab": { color: "#1e1e20", metal: 0, rough: 0.85 },
  "atari-black": { color: "#181717", metal: 0, rough: 0.9 },
  "atari-smooth": { color: "#121212", metal: 0, rough: 0.85 },
  "atari-grain": { color: "#0f0f10", metal: 0, rough: 0.9 },
  "atari-smoke": { color: "#4a2f05", metal: 0, rough: 0.3 },
} as const satisfies Record<string, MaterialSpec>;
