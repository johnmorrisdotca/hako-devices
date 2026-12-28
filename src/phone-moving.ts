// How the telephones that fold or slide open: one row of numbers each, read by the builder (build/gadgets/folding.ts) and by the element, with no three.js.
// The depth and height are the shut phone's published ones; how a phone shares them between its halves, how wide its barrel is and how far it opens are estimates.
import type { Opening } from "./moving.ts";

/** A lid on a hinge: a flip, a clamshell, or a communicator lying flat. */
export interface Hinged {
  /** The shut phone's depth and height, standing, in millimetres. */
  d: number;
  h: number;
  /** The radius of the hinge's barrel, the lid's thickness and the lid's height. */
  barrel: number;
  lid: number;
  tall: number;
  /** How far the lid turns from shut, in degrees. */
  angle: number;
  /** A phone that lies on its back and opens like a small laptop. */
  lies?: true;
}
/** A half that slides along the phone: a screen that goes up, or a cover over the keys that goes down. */
export interface Sliding {
  d: number;
  h: number;
  /** The moving half's thickness, the height of its foot while shut, its own height, and how far it goes (down when negative). */
  part: number;
  from: number;
  tall: number;
  travel: number;
}
export type Fold = Hinged | Sliding;
export const isHinged = (fold: Fold): fold is Hinged => "barrel" in fold;

export const FOLDS: Readonly<Record<string, Fold>> = {
  "nokia-6131": { d: 20, h: 92, barrel: 5, lid: 8, tall: 76, angle: 162 },
  "pebl-u6": { d: 20, h: 87, barrel: 4.6, lid: 8, tall: 75, angle: 160 },
  "motorola-krzr-k1": { d: 16, h: 103, barrel: 4.6, lid: 6, tall: 76, angle: 162 },
  "sony-ericsson-z530": { d: 24, h: 90, barrel: 5.6, lid: 10, tall: 72, angle: 158 },
  "sony-ericsson-z710": { d: 23, h: 88, barrel: 5.5, lid: 10, tall: 70, angle: 158 },
  "sony-ericsson-w580": { d: 14, h: 99, part: 6.5, from: 0, tall: 99, travel: 36 },
  "samsung-e250": { d: 13.5, h: 99.5, part: 6.2, from: 0, tall: 99.5, travel: 40 },
  "samsung-e900": { d: 15.6, h: 93, part: 7, from: 0, tall: 93, travel: 36 },
  "sony-ericsson-w595": { d: 13, h: 100, part: 6, from: 0, tall: 100, travel: 33 },
};

/** The gap between the face that has the keys and the half that shuts or slides over it. */
export const CLEAR = 1.2;

/** Where a fold's halves and hinge are, standing: the depth of the plane the keys stand on, and the axis of the hinge. */
export function foldPlan(fold: Fold): { face: number; at: [number, number, number] } {
  const own = isHinged(fold) ? fold.lid : fold.part;
  const face = -fold.d / 2 + (fold.d - CLEAR - own);
  if (!isHinged(fold)) return { face, at: [0, 0, 0] };
  const [y, z] = [fold.h - fold.barrel, face + CLEAR / 2];
  // lying on its back, what was up is away from the viewer and what was the front is up
  return { face, at: fold.lies ? [0, z + fold.d / 2, fold.h / 2 - y] : [0, y, z] };
}

/** The part of a folding or sliding phone that moves: its name, and how. */
export const foldPart = (fold: Fold): "lid" | "cover" => (isHinged(fold) ? "lid" : "cover");

export const PHONE_OPENINGS: Readonly<Record<string, Readonly<Record<string, Opening>>>> = Object.fromEntries(Object.entries(FOLDS).map(([key, fold]) => {
  const opening: Opening = isHinged(fold)
    ? { hinge: { at: foldPlan(fold).at, axis: [1, 0, 0] }, angle: -fold.angle, angleFrom: null, sound: "flip" }
    : { hinge: { at: [0, 0, 0], axis: [1, 0, 0] }, angle: 0, angleFrom: null, slide: [0, fold.travel, 0], sound: "flip" };
  return [key, { [foldPart(fold)]: opening }];
}));
