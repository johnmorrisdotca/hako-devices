// The metals, plastics and clear panes of pocket players and organisers, for the kit's table of materials. Each is a little deeper than in the photographs, because the light of the view lifts it.
import type { MaterialSpec } from "./materials.ts";

export const PLAYER_MATERIALS = {
  // the first pocket cassette player: its two metals, its keys, the orange key, the green sockets, the dark bay, and the smoked window
  "player-blue": { color: "#1d3a66", metal: 0.35, rough: 0.42 },
  "player-blue-shade": { color: "#102a58", metal: 0.2, rough: 0.55 },
  "player-silver": { color: "#8d8b86", metal: 0.5, rough: 0.42 },
  "player-silver-shade": { color: "#6a6863", metal: 0.4, rough: 0.5 },
  "player-key": { color: "#a4a5a6", metal: 0.65, rough: 0.34 },
  "player-key-shade": { color: "#5c5d5f", metal: 0.5, rough: 0.45 },
  "player-orange": { color: "#c65f00", metal: 0, rough: 0.42 },
  "player-green": { color: "#137a35", metal: 0, rough: 0.4 },
  "player-bay": { color: "#0a0b0c", metal: 0, rough: 0.7 },
  "player-bay-rib": { color: "#17191b", metal: 0, rough: 0.7 },
  "player-brass": { color: "#a07a35", metal: 0.6, rough: 0.38 },
  "player-smoke": { color: "#1a1c20", metal: 0, rough: 0.12, alpha: 0.38 },
  // the flat one of 1981
  "player-gunmetal": { color: "#463f37", metal: 0.45, rough: 0.42 },
  "player-gunmetal-shade": { color: "#2a2621", metal: 0.3, rough: 0.5 },
  "player-black": { color: "#111214", metal: 0.1, rough: 0.42 },
  "disc-shell": { color: "#191f22", metal: 0, rough: 0.43 },
  "disc-keys": { color: "#34393c", metal: 0.78, rough: 0.41, brush: "line" },
  "disc-switch": { color: "#02341d", metal: 0, rough: 0.33 },
  "recorder-shell": { color: "#908e87", metal: 0.72, rough: 0.39 },
  "recorder-edge": { color: "#e0e0da", metal: 0, rough: 0.47 },
  // the small player of 2005 and the picture on it
  "player-white": { color: "#b6b8b8", metal: 0, rough: 0.28 },
  // the pale wheel of the white player with video, under white signs
  "player-wheel-pale": { color: "#8c8f92", metal: 0, rough: 0.55 },
  "player-wheel": { color: "#727783", metal: 0, rough: 0.5 },
  "player-mirror": { color: "#9a9ea4", metal: 1, rough: 0.16 },
  "player-plate": { color: "#a9acb0", metal: 0.5, rough: 0.4 },
  "player-glass": { color: "#0d0e10", metal: 0, rough: 0.12 },
  "player-picture": { color: "#a9bac4", metal: 0, rough: 0.4 },
  "player-picture-head": { color: "#6d8494", metal: 0, rough: 0.4 },
  "player-picture-row": { color: "#175480", metal: 0, rough: 0.4 },
  "player-picture-ink": { color: "#1d2a36", metal: 0, rough: 0.5 },
} as const satisfies Record<string, MaterialSpec>;
