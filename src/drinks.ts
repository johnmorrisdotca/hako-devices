import type { Opening, Place, Plug } from "./moving.ts";

export const MACHINES = ["drinks-machine-30", "drinks-machine-30-white", "drinks-machine-30-blue"] as const;
export const DRINKS = [
  "drink-can-250", "drink-can-350", "drink-aluminium-500", "drink-pet-500", "drink-pet-280",
] as const;
export type Drink = typeof DRINKS[number];

// Estimated outside diameter and height including the closure, in mm.
export const SIZES: Record<Drink, readonly [number, number]> = {
  "drink-can-250": [53, 134],
  "drink-can-350": [66, 122],
  "drink-aluminium-500": [66, 198],
  "drink-pet-500": [66, 208],
  "drink-pet-280": [58, 148],
};

export const DRINK_ROWS = [
  [MACHINES[0], "30-choice drinks machine (red) / 自動販売機 30種類（赤）", "classics", [1190, 768, 1830], {}],
  [MACHINES[1], "30-choice drinks machine (white) / 自動販売機 30種類（白）", "classics", [1190, 768, 1830], {}],
  [MACHINES[2], "30-choice drinks machine (blue) / 自動販売機 30種類（青）", "classics", [1190, 768, 1830], {}],
  [DRINKS[0], "Slim can (250 ml) / 細缶（250 ml）", "classics", null, {}],
  [DRINKS[1], "Can (350 ml) / 缶（350 ml）", "classics", null, {}],
  [DRINKS[2], "Aluminium bottle (500 ml) / アルミボトル（500 ml）", "classics", null, {}],
  [DRINKS[3], "PET bottle (500 ml) / ペットボトル（500 ml）", "classics", null, {}],
  [DRINKS[4], "PET bottle (280 ml) / ペットボトル（280 ml）", "classics", null, {}],
] as const;

export const SHELVES = [1500, 1230, 960] as const;
export const RETURN = { name: "return", travel: 12 };
const designs = [
  [0,"coffee"], [1,"tangerine"], [2,"broth"], [3,"sea"], [4,"salt"],
  [0,"snow"], [1,"peach"], [2,"moon"], [3,"sky"], [4,"flower"], [4,"rain"], [0,"star"],
] as const;
export type Design = typeof designs[number][1];
export const DEFAULT_DESIGNS = Object.fromEntries(DRINKS.map((key,i) => [key, designs[i][1]])) as Record<Drink, Design>;
const stock = [
  [3, 8, 4, 1, 6, 2, 7, 3, 9, 0],
  [6, 10, 4, 8, 7, 2, 1, 6, 5, 11],
  [3, 9, 1, 2, 7, 10, 0, 5, 11, 8],
] as const;
export const CHOICES = stock.flatMap((row, shelf) => row.map((index, column) => {
  const [kind, design] = designs[index];
  const number = 10 * shelf + column + 1;
  const x = (column - 4.5) * 104;
  const y = SHELVES[shelf];
  return {
    button: `drink-${number}`, place: `sample-${number}`, drink: DRINKS[kind], design,
    at: [x, y, 292] as const, pressAt: [x+19, y - 23, 378] as const, travel: 2.5,
    price: [130, 150, 180, 180, 130][kind],
    lamp: number === 14 || number === 29 ? "sold-out" : number >= 27 ? "hot" : "cold",
  };
}));

const upright = { into: [0, 0, 1], up: [0, 1, 0] } as const;
export const DRINK_PLUGS: Record<string, Plug> = Object.fromEntries(DRINKS.map(key =>
  [key, { ...upright, at: [0, 0, 0] }],
));
const places: Record<string, Place> = {
  chute: { at: [-320, 191, 284], into: [0, 0, 1], up: [1, 0, 0], takes: DRINKS, under: "flap", carried: true },
};
for (const choice of CHOICES) {
  places[choice.place] = {
    ...upright, at: [choice.at[0], choice.at[1], choice.at[2]], takes: DRINKS,
    own: true, carried: true, under: "door", window: true,
  };
}
const openings: Record<string, Opening> = {
  door: { hinge: { at: [-590, 930, 221], axis: [0, 1, 0] }, angle: -100, angleFrom: null, sound: "lid" },
  flap: { hinge: { at: [-210, 320, 366], axis: [1, 0, 0] }, angle: 84, angleFrom: null, sound: "flip" },
};
export const DRINK_PLACES = Object.fromEntries(MACHINES.map(key => [key, places]));
export const DRINK_OPENINGS = Object.fromEntries(MACHINES.map(key => [key, openings]));
export const DRINK_PRESSINGS = Object.fromEntries(MACHINES.map(key => [key, { sound: "click-key", own: { return: "slide-switch" } } as const]));
export const DRINK_WIRES = Object.fromEntries(MACHINES.map(key => [key, { length: 1800, thick: 7, lengthFrom: null, thickFrom: null }]));
