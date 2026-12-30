// Google's Nexus tablets. Sizes are from each model's Wikipedia article; where things are is read from photographs of each model (data/drawn-from.json). No marks.
import type { SlabBody } from "./slab-body.ts";

export const NEXUS_TAB_BODIES: readonly SlabBody[] = [
  // 2012: the first Nexus 7, with a dimpled black back and a silver rim, and no back camera.
  { key: "google-nexus-7-2012", shell: "shell-silver", r: 11, edge: 3, screen: [94.2, 150.8, 23.8, 0.8], front: { camera: [60, 8.5, 2] }, back: { lenses: [], patches: [[30.54, 184.98, 60, 2.11, 0.86, "hole"]], panels: [[1.6, 195.3, "matte-black", 1.6, 9.8]] }, right: [["button", 31, 13, "power"], ["button", 55, 25, "volume"]], bottom: [["jack", 103, 3.5], ["micro-usb", 60]] },
  // 2013: the second Nexus 7, narrower, with a back camera.
  { key: "google-nexus-7-2013", shell: "plastic-charcoal", r: 9, edge: 2.6, screen: [94.2, 150.8, 24.6, 0.8], front: { camera: [80.7, 14.4, 1.7] }, back: { rise: 0.5, lenses: [[13.07, 10.6, 5.25]], patches: [[35.19, 1, 44.35, 2.49, 0.98, "hole"], [33.48, 197.63, 16.5, 2, 0.73, "hole"], [63.41, 197.63, 16.5, 2, 0.73, "hole"]] }, right: [["button", 30, 13, "power"], ["button", 58, 25, "volume"]], top: [["jack", 89, 3.5]], bottom: [["micro-usb", 57]] },
  // 2014: the Nexus 9, black, with 4:3 picture and speaker slots on the face.
  { key: "google-nexus-9", shell: "matte-black", r: 10, edge: 1.8, screen: [135.6, 180.8, 23.7, 0.8], front: { camera: [76.8, 11, 1.6], speakers: [[52, 1.6, 5.5], [52, 1.6, 222.8]] }, back: { rise: 0.9, lenses: [[13, 13, 4.8]], flash: [[13, 24, 1.9]] }, right: [["button", 34, 12, "power"], ["button", 72, 28, "volume"]], bottom: [["micro-usb", 76.84]] },
  // 2012: the Nexus 10, held wide, soft black all over, a speaker slot at each end of the face.
  { key: "google-nexus-10", shell: "matte-black", r: 22, edge: 3.4, wide: true, screen: [216.6, 135.4, 21.1, 0.8], front: { camera: [131.95, 9.5, 2], speakers: [[3, 62, 88.8, 8], [3, 62, 88.8, 255.9]] }, back: { rise: 0.4, lenses: [[131.95, 15, 4.5]], flash: [[145, 15, 2]] }, top: [["button", 26, 13, "power"], ["button", 50, 22, "volume"]], left: [["micro-usb", 98]], right: [["jack", 62, 3.5]] },
  // 2023: the Pixel Tablet, held wide: an even pale frame, speakers at both ends and four contacts for its stand in the back.
  { key: "google-pixel-tablet", shell: "tube-ivory", face: "tube-ivory", paleDrawing: true, r: 14, edge: 2.6, wide: true, screen: [235.9, 147.4, 10.8, 3], front: { camera: [129, 5.4, 1.5] }, back: { rise: 0.6, lenses: [[20, 19, 4.6]], contacts: [[117, 84.5, 1.8], [125, 84.5, 1.8], [133, 84.5, 1.8], [141, 84.5, 1.8]] }, top: [["button", 24, 15, "power"]], right: [["button", 24, 24, "volume"], ["grille", 56, 26], ["usb-c", 84.5], ["grille", 120, 26]], left: [["grille", 56, 26], ["grille", 120, 26]] },
];
