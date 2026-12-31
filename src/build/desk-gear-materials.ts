// The plastics, foams, glasses and lights of what stands on a computer desk, for the kit's table of materials.
import type { MaterialSpec } from "./materials.ts";

export const DESK_GEAR_MATERIALS = {
  "monitor-shell": { color: "#1b1c1f", metal: 0, rough: 0.5 },
  "monitor-stand": { color: "#3a3d42", metal: 0.75, rough: 0.4 },
  "monitor-ring": { color: "#2a1050", metal: 0, rough: 0.4, glow: "#8a4bff", strength: 1.5 },
  // the plastic of an office in the 1990s, its darker mouldings and its keys
  "office-beige": { color: "#cfc6ae", metal: 0, rough: 0.6 },
  "office-beige-dark": { color: "#a89f88", metal: 0, rough: 0.62 },
  "office-key": { color: "#ded7c4", metal: 0, rough: 0.58 },
  "office-key-dark": { color: "#aaa393", metal: 0, rough: 0.6 },
  "bar-light": { color: "#e8dcc4", metal: 0, rough: 0.5, glow: "#ffe3b0", strength: 1.6 },
  // a keyboard lit under its keys
  "board-black": { color: "#1a1b1e", metal: 0.3, rough: 0.5 },
  "board-key": { color: "#24262a", metal: 0, rough: 0.6 },
  "board-key-dark": { color: "#17181b", metal: 0, rough: 0.6 },
  "board-key-red": { color: "#b8322c", metal: 0, rough: 0.55 },
  "board-glow": { color: "#0b2a52", metal: 0, rough: 0.5, glow: "#2f86ff", strength: 1.1 },
  "mouse-black": { color: "#1c1d20", metal: 0, rough: 0.52 },
  "mouse-seam": { color: "#050506", metal: 0, rough: 0.9 },
  "speaker-ash": { color: "#1f1e1d", metal: 0, rough: 0.66 },
  "speaker-cone": { color: "#2c2f33", metal: 0.15, rough: 0.62 },
  "speaker-dome": { color: "#8f959c", metal: 0.8, rough: 0.3 },
  "ear-foam": { color: "#141416", metal: 0, rough: 0.95 },
  "ear-shell": { color: "#2a2c30", metal: 0.4, rough: 0.4 },
  "modem-window": { color: "#160507", metal: 0, rough: 0.12 },
  "led-disk-red": { color: "#1a0303", metal: 0, rough: 0.3, glow: "#ff4b4b", strength: 1.2 },
  "rack-frame": { color: "#1a1b1d", metal: 0.6, rough: 0.5 },
  "rack-front": { color: "#2b2d31", metal: 0.6, rough: 0.45 },
  "rack-switch": { color: "#8d9298", metal: 0.7, rough: 0.42 },
  "tower-shell": { color: "#17181b", metal: 0.5, rough: 0.46 },
  "tower-inside": { color: "#0e0f11", metal: 0.3, rough: 0.6 },
  "tower-glass": { color: "#1a1f26", metal: 0, rough: 0.03, alpha: 0.16 },
  "tower-board": { color: "#121417", metal: 0, rough: 0.5 },
  "tower-fan": { color: "#4b5563", metal: 0, rough: 0.3, alpha: 0.75, glow: "#3a6cff", strength: 0.35 },
  "tower-ring": { color: "#1a1250", metal: 0, rough: 0.4, glow: "#5b5bff", strength: 1.7 },
  "tower-pink": { color: "#4d0f3c", metal: 0, rough: 0.4, glow: "#ff4bc8", strength: 1.5 },
} as const satisfies Record<string, MaterialSpec>;
