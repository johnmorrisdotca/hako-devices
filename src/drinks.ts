import type { Opening, Place, Plug } from "./moving.ts";

export const MACHINES = ["drinks-machine-30", "drinks-machine-30-white", "drinks-machine-30-blue",
  "drinks-machine-slim", "drinks-machine-slim-white", "drinks-machine-slim-blue",
] as const;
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
  "drink-pet-280": [63, 148],
};

export const DRINK_ROWS = [
  [MACHINES[0], "30-choice drinks machine (red) / 自動販売機 30種類（赤）", "classics", [1190, 768, 1830], {}],
  [MACHINES[1], "30-choice drinks machine (white) / 自動販売機 30種類（白）", "classics", [1190, 768, 1830], {}],
  [MACHINES[2], "30-choice drinks machine (blue) / 自動販売機 30種類（青）", "classics", [1190, 768, 1830], {}],
  [MACHINES[3], "Slim drinks machine (red) / 小型自動販売機（赤）", "classics", null, {}],
  [MACHINES[4], "Slim drinks machine (white) / 小型自動販売機（白）", "classics", null, {}],
  [MACHINES[5], "Slim drinks machine (blue) / 小型自動販売機（青）", "classics", null, {}],
  [DRINKS[0], "Slim can (250 ml) / 細缶（250 ml）", "classics", null, {}],
  [DRINKS[1], "Can (350 ml) / 缶（350 ml）", "classics", null, {}],
  [DRINKS[2], "Aluminium bottle (500 ml) / アルミボトル（500 ml）", "classics", null, {}],
  [DRINKS[3], "PET bottle (500 ml) / ペットボトル（500 ml）", "classics", null, {}],
  [DRINKS[4], "PET bottle (280 ml) / ペットボトル（280 ml）", "classics", null, {}],
] as const;

export const SHELVES = [1500, 1230, 960] as const;
export const RETURN = { name: "return", travel: 12 };
export const PRICES = [130, 150, 180, 180, 130] as const;
export const CHUTE_FLOOR = 157;
const designs = [
  [0,"coffee"], [1,"tangerine"], [2,"broth"], [3,"sea"], [4,"salt"],
  [0,"snow"], [1,"peach"], [2,"moon"], [3,"sky"], [4,"bloom"], [4,"rain"], [0,"star"],
] as const;
export type Design = typeof designs[number][1];
export const DEFAULT_DESIGNS = Object.fromEntries(DRINKS.map((key,i) => [key, designs[i][1]])) as Record<Drink, Design>;
const stock = [
  [3, 8, 4, 1, 6, 2, 7, 3, 9, 0],
  [6, 10, 4, 8, 7, 2, 1, 6, 5, 11],
  [3, 9, 1, 2, 7, 10, 0, 5, 11, 8],
] as const;
function choices(rows: readonly (readonly number[])[], soldOut: readonly number[]) {
  return rows.flatMap((row, shelf) => row.map((index, column) => {
    const [kind, design] = designs[index];
    const number = row.length * shelf + column + 1;
    const x = (column - (row.length-1)/2) * 104;
    const y = SHELVES[shelf];
    return {
      button: `drink-${number}`, place: `sample-${number}`, drink: DRINKS[kind], design,
      at: [x, y, 292] as const, pressAt: [x+19, y - 23, 378] as const, travel: 2.5,
      price: PRICES[kind],
      lamp: soldOut.includes(number) ? "sold-out" : number > rows.length*row.length-4 ? "hot" : "cold",
    };
  }));
}

export const CHOICES = choices(stock,[14,29]);
const wide = {
  width: 1190, choices: CHOICES, shelves: SHELVES, bays: 9,
  chute: -210, mouth: 600, print: { x: -132, width: 716 },
};
const slim = {
  width: 780, choices: choices([[3,8,4,1,6,2],[7,9,10,0,5,11]],[8]), shelves: SHELVES.slice(0,2), bays: 5,
  chute: -140, mouth: 380, print: { x: -120, width: 350 },
};
export function layout(key: string) {
  const base = key.startsWith("drinks-machine-slim") ? slim : wide;
  const bottom = base.shelves[base.shelves.length-1] - 50;
  return {
    ...base, half: base.width/2, offset: (base.width-1190)/2, window: base.width-90,
    height: 1764-bottom, center: (1764+bottom)/2,
  };
}

const upright = { into: [0, 0, 1], up: [0, 1, 0] } as const;
export const DRINK_PLUGS: Record<string, Plug> = Object.fromEntries(DRINKS.map(key =>
  [key, { ...upright, at: [0, 0, 0] }],
));
function places(key: string) {
  const { choices, chute } = layout(key);
  const slots: Record<string, Place> = {
    chute: { at: [chute-110, CHUTE_FLOOR, 261], into: [0, 0, 1], up: [1, 0, 0], takes: DRINKS, under: "flap", carried: true },
  };
  for (const choice of choices) {
    slots[choice.place] = {
      ...upright, at: [...choice.at], takes: DRINKS,
      own: true, carried: true, under: "door", window: true,
    };
  }
  return slots;
}

function openings(key: string): Record<string, Opening> {
  const { half, chute } = layout(key);
  return {
    door: { hinge: { at: [5-half, 930, 221], axis: [0, 1, 0] }, angle: -100, angleFrom: null, sound: "lid" },
    flap: { hinge: { at: [chute, 360, 366], axis: [1, 0, 0] }, angle: 58, angleFrom: null, sound: "flip" },
  };
}

export const DRINK_PLACES = Object.fromEntries(MACHINES.map(key => [key, places(key)]));
export const DRINK_OPENINGS = Object.fromEntries(MACHINES.map(key => [key, openings(key)]));
export const DRINK_PRESSINGS = Object.fromEntries(MACHINES.map(key => [key, { sound: "click-key", own: { return: "slide-switch" } } as const]));
export const DRINK_WIRES = Object.fromEntries(MACHINES.map(key => [key, { length: 1800, thick: 7, lengthFrom: null, thickFrom: null }]));
