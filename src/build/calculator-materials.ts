// The plastics, plates and printing inks of pocket calculators, for the kit's table of materials. Each is a little deeper than in the photographs, because pale plastics wash out in the light of the view.
import type { MaterialSpec } from "./materials.ts";

export const CALCULATOR_MATERIALS = {
  // the red display one of 1976: its case, its plate and the fields printed on it, the gilt frame, and the dark red pane
  "calc-case": { color: "#101216", metal: 0, rough: 0.62 },
  "calc-plate": { color: "#a89c7c", metal: 0.15, rough: 0.5 },
  "calc-line": { color: "#85745a", metal: 0, rough: 0.6 },
  "calc-field": { color: "#8c7a5e", metal: 0, rough: 0.6 },
  "calc-brown": { color: "#523724", metal: 0, rough: 0.6 },
  "calc-gilt": { color: "#c09a45", metal: 0.55, rough: 0.35 },
  "calc-pane": { color: "#1f0307", metal: 0, rough: 0.9 },
  "calc-bay": { color: "#0a0407", metal: 0, rough: 0.85 },
  "calc-key": { color: "#0b0d11", metal: 0, rough: 0.8 },
  "calc-print": { color: "#14110d", metal: 0, rough: 0.7 },
  "calc-print-blue": { color: "#0f2657", metal: 0, rough: 0.7 },
  "led-digit": { color: "#a80a1c", metal: 0, rough: 0.6, glow: "#ff1830", strength: 1 },
  // the first pocket scientific one, of 1972
  "calc-soot": { color: "#111214", metal: 0, rough: 0.7 },
  "calc-umber": { color: "#16130f", metal: 0, rough: 0.8 },
  "calc-silver": { color: "#a9a795", metal: 0.5, rough: 0.4 },
  "calc-teal": { color: "#1a6276", metal: 0, rough: 0.55 },
  "calc-drab": { color: "#3a362f", metal: 0, rough: 0.6 },
  "calc-cream": { color: "#a4966a", metal: 0, rough: 0.6 },
  "calc-print-pale": { color: "#cfc79b", metal: 0, rough: 0.7 },
  "calc-garnet": { color: "#180506", metal: 0, rough: 0.9 },
  // the two flat ones of 1981 and 1982, which lie with their keys across: their black case and keys, their metal plates, and their gold and blue inks
  "calc-shell": { color: "#0e1014", metal: 0, rough: 0.8 },
  "calc-cap": { color: "#07080b", metal: 0, rough: 0.92 },
  "calc-brass": { color: "#a8925c", metal: 0.45, rough: 0.5 },
  "calc-brass-deep": { color: "#8a7a48", metal: 0.3, rough: 0.6 },
  "calc-steel": { color: "#808283", metal: 0.45, rough: 0.5 },
  "calc-steel-deep": { color: "#66686a", metal: 0.3, rough: 0.6 },
  "calc-bronze-line": { color: "#665a34", metal: 0.2, rough: 0.6 },
  "calc-white-line": { color: "#b9b9b4", metal: 0, rough: 0.7 },
  "calc-lcd": { color: "#7d7c6f", metal: 0, rough: 0.6 },
  "calc-lcd-ink": { color: "#1a2126", metal: 0, rough: 0.7 },
  "calc-amber": { color: "#8f5608", metal: 0, rough: 0.6 },
  "calc-sky": { color: "#136a86", metal: 0, rough: 0.6 },
  "calc-print-white": { color: "#cbc7b4", metal: 0, rough: 0.7 },
  "calc-print-gold": { color: "#b06408", metal: 0, rough: 0.7 },
  "calc-print-sky": { color: "#1c6489", metal: 0, rough: 0.7 },
} as const satisfies Record<string, MaterialSpec>;
