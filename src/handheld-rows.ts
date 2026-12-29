// The folding handhelds of the 3DS family: what differs from one to the next, in millimetres. Places read from straight and near straight photographs, corrected for the lens by the four corners of a screen.
// Across is from the middle; on the lower half the second number is from the back towards the player, on the lid it is up from the hinge. Pure data, and no three.js.
import type { Material } from "./build/kit.ts";
import type { Opening, Place } from "./moving.ts";

export type Spot = readonly [number, number];

/** A round key, its word beside it when it has one. */
export interface Round { at: Spot; r: number }

export interface Fold {
  key: string;
  /** width and depth shut, the height of the lower half and the whole height */
  w: number; d: number; base: number; high: number;
  shell: Material;
  /** the outside of the lid, when it is not the shell's */
  crown?: Material;
  /** a band of colour round the lid's outer face */
  rim?: Material;
  /** the hinge: how far behind the middle it lies, and how far the lid reaches from it */
  hinge: number; reach: number;
  /** the radius of the corners at the back and at the front */
  round: readonly [number, number];
  lower: Spot; lowerAt: number;
  upper: Spot; upperAt: number;
  /** the plate round the lower screen: half its width, its back and its front edge */
  plate: readonly [number, number, number];
  pad: Spot; padRing: number;
  cross: Spot;
  nub?: Spot;
  /** X, Y, A and B about this spot */
  faces: Spot; faceR: number; spread: number;
  faceMat: Material;
  letters: readonly [Material, Material, Material, Material];
  /** the colours of the four keys, when each has its own */
  faceMats?: readonly [Material, Material, Material, Material];
  crossMat: Material;
  /** START and SELECT as round keys, or SELECT, HOME and START as three flat keys under the screen */
  menu: { round: readonly [Spot, Spot] } | { strip: number };
  home?: Spot;
  power: { deck: Spot } | { front: number };
  /** the front edge: the headphone socket, the pen's end, the card's slot */
  jack: number; pen?: number;
  card: { front: number } | { back: number };
  shoulders: readonly Material[];
  second: boolean;
  speakers?: Spot;
  speaker: "five" | "seven" | "none";
  /** the two cameras outside and how far up they stand */
  outer?: Spot;
  slider3d: boolean;
  volume: "lid" | "base";
}

const faces: readonly [Material, Material, Material, Material] = ["plastic-white", "plastic-white", "plastic-white", "plastic-white"];

export const FOLDS: readonly Fold[] = [
  {
    key: "new-nintendo-3ds-ktr-001", w: 142, d: 80.6, base: 11.5, high: 21.6, shell: "console-ash", hinge: 32.4, reach: 72.7, round: [3, 9],
    lower: [67.7, 50.8], lowerAt: 0.9, upper: [84.6, 50.8], upperAt: 34.4, plate: [37.8, -28.6, 37.1],
    pad: [-52.8, -10.9], padRing: 10.9, cross: [-52.9, 13.8], nub: [44.3, -20.2], faces: [52.7, -3.6], faceR: 4, spread: 7.7,
    faceMat: "console-ash", faceMats: ["button-blue", "button-green", "button-red", "button-yellow"], letters: faces, crossMat: "console-ash",
    menu: { round: [[43.7, 19.6], [43.7, 27.8]] }, home: [0, 32.6], power: { front: 35 }, jack: 0, pen: 12.7, card: { front: -36 },
    shoulders: ["console-ash"], second: true, speakers: [58, 44], speaker: "five", outer: [17.5, 65], slider3d: true, volume: "lid",
  },
  {
    key: "new-nintendo-3ds-xl-red-001", w: 160, d: 93.5, base: 11.4, high: 21.5, shell: "case-cobalt", hinge: 37.25, reach: 84, round: [3.5, 12],
    lower: [84.9, 63.7], lowerAt: 2.25, upper: [106.2, 63.8], upperAt: 39.9, plate: [46.4, -33.8, 44.8],
    pad: [-61.2, -15.9], padRing: 10.5, cross: [-61.2, 8.4], nub: [52.2, -24.2], faces: [61, -7.8], faceR: 4.3, spread: 8.1,
    faceMat: "case-cobalt", letters: ["button-blue", "console-green", "button-scarlet", "console-yellow"], crossMat: "case-cobalt",
    menu: { round: [[52.5, 16.8], [52.8, 26.3]] }, home: [0, 39.7], power: { front: 50 }, jack: 0, pen: 30, card: { front: -46 },
    shoulders: ["case-cobalt"], second: true, speakers: [66.8, 46.6], speaker: "five", outer: [20, 76.5], slider3d: true, volume: "lid",
  },
  {
    key: "nintendo-3ds-xl-spr-001", w: 156, d: 93, base: 11.8, high: 22, shell: "console-ash", hinge: 37.5, reach: 84, round: [5, 13],
    lower: [84.9, 63.7], lowerAt: 2.1, upper: [106.2, 63.8], upperAt: 39.9, plate: [46, -33.6, 45.2],
    pad: [-61.2, -15.3], padRing: 10.5, cross: [-60.8, 11.1], faces: [60.5, -9.3], faceR: 4.3, spread: 7.7,
    faceMat: "console-night", letters: faces, crossMat: "console-night",
    menu: { strip: 40.6 }, power: { deck: [53.4, 35.4] }, jack: -54, card: { back: -8 },
    shoulders: ["console-ash"], second: false, speakers: [66.6, 43.6], speaker: "seven", outer: [20, 76.5], slider3d: true, volume: "base",
  },
  {
    key: "new-nintendo-2ds-xl-jan-001", w: 159.4, d: 86.4, base: 11.6, high: 20.8, shell: "console-night", rim: "console-lagoon", hinge: 36.8, reach: 80, round: [9, 14],
    lower: [84.9, 63.7], lowerAt: 6.5, upper: [106.2, 63.8], upperAt: 42, plate: [46, -28.5, 41.5],
    pad: [-61.9, -15.7], padRing: 10, cross: [-62.3, 11.8], nub: [53.7, -20.5], faces: [61.7, -2.4], faceR: 4.6, spread: 8.4,
    faceMat: "console-lagoon", letters: ["console-aqua", "console-aqua", "console-aqua", "console-aqua"], crossMat: "console-lagoon",
    menu: { round: [[53.1, 22.8], [53.2, 32.5]] }, home: [0, 40], power: { deck: [-55.5, 33.2] }, jack: 0, pen: 28, card: { front: -40 },
    shoulders: ["console-lagoon"], second: true, speaker: "none", slider3d: false, volume: "base",
  },
];

/** The lid turns about the hinge at the height of the lower half's top, to 155 degrees: an estimate from photographs of them open. */
export const FOLD_OPENINGS: Record<string, Record<string, Opening>> = Object.fromEntries(
  FOLDS.map((m) => [m.key, { lid: { hinge: { at: [0, m.base + 0.15, -m.hinge], axis: [-1, 0, 0] }, angle: 155, angleFrom: null, sound: "lid" } }]),
);

/** The height of the card's slot above the desk. */
export const CARD_HIGH = 5.4;

export const FOLD_PLACES: Record<string, Record<string, Place>> = Object.fromEntries(
  FOLDS.map((m) => {
    const front = "front" in m.card;
    const x = "front" in m.card ? m.card.front : m.card.back;
    return [m.key, { card: { at: [x, CARD_HIGH, front ? m.d / 2 : -m.d / 2], into: [0, 0, front ? -1 : 1], up: [0, 1, 0], takes: ["nintendo-3ds-game-card", "nintendo-ds-game-card"], depth: 34, behind: !front, sound: "cartridge" } satisfies Place }];
  }),
);
