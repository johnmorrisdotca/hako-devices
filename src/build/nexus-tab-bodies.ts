// Google's Nexus tablets. Sizes are from each model's Wikipedia article; where things are is read from photographs of each model (data/drawn-from.json). No marks.
import type { SlabBody } from "./slab-body.ts";

export const NEXUS_TAB_BODIES: readonly SlabBody[] = [
  // 2012: the first Nexus 7, with a dimpled black back and a silver rim, and no back camera.
  { key: "google-nexus-7-2012", shell: "shell-silver", r: 11, edge: 3, screen: [94.2, 150.8, 23.8, 0.8], front: { camera: [60, 8.5, 2] }, back: { lenses: [], patches: [[30.54, 184.98, 60, 2.11, 0.86, "hole"]], panels: [[1.6, 195.3, "matte-black", 1.6, 9.8]] }, right: [["button", 31, 13, "power"], ["button", 55, 25, "volume"]], bottom: [["jack", 103, 3.5], ["micro-usb", 60]] },
  // 2013: the second Nexus 7, narrower, with a back camera.
  { key: "google-nexus-7-2013", shell: "plastic-grey", r: 9, edge: 2.6, screen: [94.2, 150.8, 24.6, 0.8], front: { camera: [80.7, 14.4, 1.7] }, back: { rise: 0.5, lenses: [[13.07, 10.6, 5.25]], patches: [[35.19, 1, 44.35, 2.49, 0.98, "hole"], [33.48, 197.63, 16.5, 2, 0.73, "hole"], [63.41, 197.63, 16.5, 2, 0.73, "hole"]] }, right: [["button", 30, 13, "power"], ["button", 58, 25, "volume"]], top: [["jack", 89, 3.5]], bottom: [["micro-usb", 57]] },
];
