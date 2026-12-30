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
  "razr-v3": { d: 13.9, h: 93.6, barrel: 4.65, lid: 5.8, tall: 66, angle: 165 },
  startac: { d: 20, h: 93, barrel: 4.9, lid: 7.5, tall: 78, angle: 155 },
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

/** A modern folding phone: two thin halves shut one on the other. A book turns about an upright hinge at the left, a flip about a level one at the top of the lower half.
 *  The shut phone's width, depth and height, and the size of the open one along the fold, are the published ones. */
export interface SlabFold {
  wide: number;
  d: number;
  h: number;
  /** Across the hinge when open: the width of a book, the height of a flip. */
  open: number;
  flip?: true;
}
export const SLAB_FOLDS: Readonly<Record<string, SlabFold>> = {
  "surface-duo": { wide: 93.3, d: 9.9, h: 145.2, open: 185.3 },
  "surface-duo-2": { wide: 92.1, d: 11, h: 145.2, open: 184.5 },
  "google-pixel-fold": { wide: 79.5, d: 12.1, h: 139.7, open: 158.7 },
  "google-pixel-9-pro-fold": { wide: 77.1, d: 10.5, h: 155.2, open: 150.2 },
  "samsung-galaxy-z-fold2": { wide: 68, d: 16.8, h: 159.2, open: 128.2 },
  "samsung-galaxy-z-fold4": { wide: 67.1, d: 15.8, h: 155.1, open: 130.1 },
  "samsung-galaxy-z-fold7": { wide: 72.8, d: 8.9, h: 158.4, open: 143.2 },
  "samsung-galaxy-z-flip4": { wide: 71.9, d: 17.1, h: 84.9, open: 165.2, flip: true },
  "motorola-razr-2025": { wide: 74, d: 15.85, h: 88.1, open: 171.3, flip: true },
  "motorola-razr-plus-2025": { wide: 74, d: 15.3, h: 88.1, open: 171.4, flip: true },
};
/** How far the hinge stands beyond one half, and the middle of its axis. */
export function slabHinge({ wide, h, open, flip }: SlabFold): { spine: number; at: [number, number, number] } {
  const spine = Math.max(0.6, (flip ? h : wide) - open / 2);
  return { spine, at: flip ? [0, h - spine, 0] : [spine - wide / 2, 0, 0] };
}

const slide = (travel: number): Opening => ({
  hinge: { at: [0,0,0], axis: [1,0,0] }, angle: 0, angleFrom: null, slide: [0,-travel,0], sound: "slide-switch",
});
export const CURVED_SLIDE_RADIUS = 650;
export const SLIDERS = {
  "nokia-7110": { cover: slide(44) },
  "nokia-8110": { cover: {
    hinge: { at: [0, 60, CURVED_SLIDE_RADIUS], axis: [1, 0, 0] },
    angle: -77 * 180 / (Math.PI * CURVED_SLIDE_RADIUS), angleFrom: null, sound: "slide-switch",
  } },
  "nokia-8810": { cover: slide(40) },
  "nokia-8850": { cover: slide(37) },
  "nokia-7650": { slide: slide(44) },
  "nokia-8800": { slide: slide(-40) },
} satisfies Record<string, Record<string, Opening>>;

const sideways = (width: number, height: number, radius: number): { lid: Opening } => ({
  lid: {
    hinge: { at: [radius - width / 2, height / 2, 0], axis: [0, 1, 0] },
    angle: -115, angleFrom: null, sound: "flip",
  },
});
export const COMMUNICATORS = {
  "nokia-9000-communicator": sideways(64, 173, 4.6),
  "nokia-9110-communicator": sideways(56, 158, 3.4),
  "nokia-9210-communicator": sideways(56, 158, 3.4),
  "nokia-9500-communicator": sideways(57, 148, 3.3),
  "nokia-e90-communicator": sideways(57, 132, 3.2),
};

const bars: Readonly<Record<string, Readonly<Record<string, Opening>>>> = {
  "blackberry-torch-9800": {
    keyboard: { hinge: { at: [0, 0, 0], axis: [0, 1, 0] }, angle: 0, angleFrom: null, slide: [0, 37.5, 0], sound: "slide-switch" },
  },
  ...SLIDERS, ...COMMUNICATORS,
  "nokia-n70": { cover: slide(24) },
  "nokia-n73": { cover: slide(21) },
  "nokia-n82": { shutter: slide(10.6) },
  "nokia-7280": {
    slide: slide(18),
    wheel: { hinge: { at: [0,22.5,8.4], axis: [0,0,1] }, angle: 360, angleFrom: null, sound: "wheel" },
  },
  "n-gage-qd": {
    card: { hinge: { at: [0,0,-4.6], axis: [1,0,0] }, angle: 98, angleFrom: null, sound: "card-click" },
    cover: { ...slide(5), lift: [0,0,-19], sound: "battery-door" },
  },
};

export const PHONE_OPENINGS: Readonly<Record<string, Readonly<Record<string, Opening>>>> = { ...bars, ...Object.fromEntries(Object.entries(FOLDS).map(([key, fold]): [string, Readonly<Record<string, Opening>>] => {
  const opening: Opening = isHinged(fold)
    ? { hinge: { at: foldPlan(fold).at, axis: [1, 0, 0] }, angle: -fold.angle, angleFrom: null, sound: "flip" }
    : { hinge: { at: [0, 0, 0], axis: [1, 0, 0] }, angle: 0, angleFrom: null, slide: [0, fold.travel, 0], sound: "flip" };
  return [key, { [foldPart(fold)]: opening }];
}).concat(Object.entries(SLAB_FOLDS).map(([key, fold]) =>
  [key, { lid: { hinge: { at: slabHinge(fold).at, axis: fold.flip ? [1, 0, 0] : [0, 1, 0] }, angle: -180, angleFrom: null, sound: "flip" } as Opening }]),
  Object.entries({ "sony-ericsson-k750": -16, "sony-ericsson-w800": -16, "sony-ericsson-k800": 13 }).map(([key, distance]): [string, Readonly<Record<string, Opening>>] =>
    [key, { shutter: { hinge: { at: [0, 0, 0], axis: [0, 1, 0] }, angle: 0, angleFrom: null, slide: [distance, 0, 0], sound: "slide-switch" } }]))) };
