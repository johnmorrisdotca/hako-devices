// The woods, metals, dials and lit digits of clocks, for the kit's table of materials.
import type { MaterialSpec } from "./materials.ts";

export const CLOCK_MATERIALS = {
  // a mantel clock's stained mahogany, its darker grain, its moulding and the pale strings let into it
  "clock-mahogany": { color: "#3b170c", metal: 0, rough: 0.24 },
  "clock-mahogany-grain": { color: "#260d06", metal: 0, rough: 0.3 },
  "clock-mahogany-edge": { color: "#1c0a06", metal: 0, rough: 0.2 },
  "clock-inlay": { color: "#b06a2c", metal: 0, rough: 0.34 },
  // the walnut foil of a plastic case, and its grain
  "clock-walnut": { color: "#4a2f1c", metal: 0, rough: 0.46 },
  "clock-walnut-grain": { color: "#2f1c10", metal: 0, rough: 0.52 },
  "clock-oak": { color: "#a8743c", metal: 0, rough: 0.42 },
  "clock-oak-grain": { color: "#7d5126", metal: 0, rough: 0.48 },
  "clock-chrome": { color: "#dfe3e8", metal: 1, rough: 0.09 },
  "clock-steel": { color: "#b9bec5", metal: 1, rough: 0.28, brush: "line" },
  "clock-brass": { color: "#cf9f4e", metal: 1, rough: 0.18 },
  "clock-brass-old": { color: "#a87c35", metal: 1, rough: 0.36 },
  // dials: silvered, white card, cream enamel, and what is printed on them
  "dial-silver": { color: "#bdbdb6", metal: 0.75, rough: 0.46 },
  "dial-white": { color: "#efeee8", metal: 0, rough: 0.6 },
  "dial-cream": { color: "#e8dfc6", metal: 0, rough: 0.55 },
  "dial-ink": { color: "#14130f", metal: 0, rough: 0.55 },
  "dial-grey": { color: "#8b8b86", metal: 0, rough: 0.6 },
  "dial-red": { color: "#b3161a", metal: 0, rough: 0.4 },
  "dial-lume": { color: "#8fc07a", metal: 0, rough: 0.6 },
  "hand-black": { color: "#0c0c0e", metal: 0.2, rough: 0.3 },
  "hand-bronze": { color: "#4d3a22", metal: 0.8, rough: 0.38 },
  /** The glass over a dial. */
  "clock-glass": { color: "#8d979c", metal: 0, rough: 0.03, alpha: 0.05 },
  /** The red pane over lit digits and the digits. */
  "clock-red-pane": { color: "#150305", metal: 0, rough: 0.16 },
  "clock-digit-red": { color: "#2a0306", metal: 0, rough: 0.6, glow: "#ff0a1e", strength: 1.25 },
  "clock-digit-green": { color: "#58ffd0", metal: 0, rough: 0.5, glow: "#35f0bd", strength: 1.4 },
  // the cards of a flip clock
  "flip-card": { color: "#121214", metal: 0, rough: 0.58 },
  "flip-ink": { color: "#eeece4", metal: 0, rough: 0.6 },
  "flip-gap": { color: "#040404", metal: 0, rough: 0.9 },
  "dial-lamp": { color: "#3d6f85", metal: 0, rough: 0.5, glow: "#3d9cc6", strength: 0.55 },
  // the glow of a number tube, its mesh and wires, and its glass
  "nixie-glow": { color: "#2a0d03", metal: 0, rough: 0.6, glow: "#ff4a0c", strength: 2.3 },
  "nixie-wire": { color: "#4b4038", metal: 0.6, rough: 0.5 },
  "nixie-glass": { color: "#6b5a50", metal: 0, rough: 0.03, alpha: 0.12, glow: "#ff5a1c", strength: 0.12 },
  // a quiet liquid crystal: its face, its digits and the shadow of the ones that are out
  "clock-lcd": { color: "#a3ac93", metal: 0, rough: 0.38 },
  "clock-lcd-ink": { color: "#15190f", metal: 0, rough: 0.45 },
  "clock-lcd-ghost": { color: "#98a188", metal: 0, rough: 0.4 },
  // white figures that shine through a skin of wood, pale blue ones on a dark crystal, and a word clock's letters in the dark
  "clock-digit-white": { color: "#fff6e4", metal: 0, rough: 0.6, glow: "#fff0d2", strength: 1.3 },
  "clock-lcd-dark": { color: "#0b1c3f", metal: 0, rough: 0.2, glow: "#123c8c", strength: 0.35 },
  "clock-lcd-pale": { color: "#dcebff", metal: 0, rough: 0.5, glow: "#cfe4ff", strength: 1.1 },
  "clock-tube-teal": { color: "#1c8f78", metal: 0, rough: 0.5, glow: "#27d6a8", strength: 0.9 },
  "clock-word-out": { color: "#34363a", metal: 0, rough: 0.6 },
  "clock-word-face": { color: "#0b0c0e", metal: 0, rough: 0.22 },
  "clock-pod": { color: "#d8541c", metal: 0, rough: 0.2 },
  "clock-pod-pane": { color: "#071210", metal: 0, rough: 0.08 },
  "clock-leather": { color: "#5b2018", metal: 0, rough: 0.7 },
  "clock-leather-edge": { color: "#3d140f", metal: 0, rough: 0.72 },
  "clock-timer": { color: "#e9ece9", metal: 0, rough: 0.34 },
  "clock-timer-key": { color: "#2f8f7a", metal: 0, rough: 0.42 },
  // a cuckoo clock's carved wood, dark to light, and its bone hands
  "cuckoo-wood": { color: "#5c3318", metal: 0, rough: 0.6 },
  "cuckoo-dark": { color: "#351b0c", metal: 0, rough: 0.58 },
  "cuckoo-leaf": { color: "#7a4a24", metal: 0, rough: 0.56 },
  "cuckoo-bone": { color: "#e9dcbd", metal: 0, rough: 0.5 },
  "cuckoo-cone": { color: "#4a2a17", metal: 0, rough: 0.5 },
  // a station's dial, lit from behind, and a ginger cat
  "dial-bright": { color: "#f4f4ef", metal: 0, rough: 0.4, glow: "#fffdf2", strength: 0.18 },
  "cat-ginger": { color: "#d07a2c", metal: 0, rough: 0.34 },
  "cat-stripe": { color: "#96491a", metal: 0, rough: 0.36 },
  "cat-cream": { color: "#f3e6cf", metal: 0, rough: 0.36 },
  "cat-eye": { color: "#cfe08a", metal: 0, rough: 0.12 },
  "cat-nose": { color: "#c96a62", metal: 0, rough: 0.4 },
} as const satisfies Record<string, MaterialSpec>;
