// The Game & Watch wide screens: one body in ten colourings, with a row for each game. The pictures on the glass are our own plain shapes.
import type { Material } from "./build/kit.ts";
import type { Opening } from "./moving.ts";
import type { Pressing } from "./pressings.ts";

/** A shape on the glass, in millimetres from the screen's middle: a box, a round or a three-cornered one. */
export type Mark = readonly ["box" | "round" | "peak", Material, number, number, number, number];

export interface Watch {
  key: string;
  shell: Material;
  plate: Material;
  /** the raised middle round the screen */
  mount: Material;
  trim: Material;
  button: Material;
  /** two buttons, a left and a right; four at the corners; one on the left and two on the right; a cross of four, or a side by side pair, on the left with one button on the right */
  keys: "two" | "four" | "tennis" | "cross" | "pair";
  /** the word under the one button of a cross or a pair */
  word?: string;
  stripes?: boolean;
  art: readonly Mark[];
}

/** One of the silver series: its case and keys, two or four, and the words over four keys when they have no numbers. */
export interface Silver {
  key: string;
  shell: Material;
  button: Material;
  keys: "two" | "four";
  words?: readonly [string, string];
  art: readonly Mark[];
}

const sea: readonly Mark[] = [-11, -13.5, -15.5].map((y, i): Mark => ["box", "console-blue", (i - 1) * 3, y, 46 - i * 5, 0.8]);
const palm = (x: number): Mark[] => [["box", "console-brown", x, -1, 1.2, 15], ["peak", "console-green", x - 3, 7, 8, 3.4], ["peak", "console-green", x + 3, 7, 8, 3.4], ["peak", "console-green", x, 9.6, 6, 3]];
const row = (n: number, make: (i: number) => Mark): Mark[] => Array.from({ length: n }, (_, i) => make(i));

export const WATCHES: readonly Watch[] = [
  { key: "game-and-watch-parachute-pr-21", shell: "console-red", plate: "plate-gold", mount: "plate-gold", trim: "console-red", button: "button-red", keys: "two", art: [...sea, ...palm(-21), ...palm(21), ["peak", "lcd-dark", 0, 9, 11, 5], ["box", "lcd-dark", 0, 3.5, 2, 3.5]] },
  { key: "game-and-watch-octopus-oc-22", shell: "console-red", plate: "plate-gold", mount: "plate-gold", trim: "console-red", button: "button-red", keys: "two", art: [...sea, ["box", "console-brown", -19, 11, 14, 3], ["round", "lcd-dark", 4, -5, 11, 9], ...row(4, (i) => ["box", "lcd-dark", -8 + i * 8, -12, 1.6, 8]), ["box", "console-brown", 21, -8, 7, 6]] },
  { key: "game-and-watch-popeye-pp-23", shell: "shell-midnight-green", plate: "brushed-silver", mount: "brushed-silver", trim: "shell-midnight-green", button: "button-magenta", keys: "two", art: [...sea, ["box", "lcd-dark", 0, -8, 17, 3], ["peak", "lcd-dark", -6, -3, 8, 6], ...row(5, (i) => ["round", "lcd-dark", -18 + i * 9, 8 + (i % 2) * 4, 3, 3])] },
  { key: "game-and-watch-chef-fp-24", shell: "console-red", plate: "plate-gold", mount: "plate-gold", trim: "console-red", button: "button-red", keys: "two", art: [...row(3, (i) => ["box", "console-scarlet", 0, -9 - i * 3, 50 - i * 2, 0.6]), ["round", "lcd-dark", 0, -3, 12, 4], ["box", "lcd-dark", 10, -3, 9, 1.2], ...row(3, (i) => ["round", "console-scarlet", -8 + i * 8, 6 + (i % 2) * 5, 4, 4]), ["box", "console-green", -23, 2, 4, 9]] },
  { key: "game-and-watch-mickey-mouse-mc-25", shell: "console-scarlet", plate: "console-cream", mount: "console-cream", trim: "console-scarlet", button: "button-red", keys: "four", art: [...[-1, 1].flatMap((s): Mark[] => [["box", "console-brown", s * 19, 5, 12, 1.2], ["box", "console-brown", s * 19, -5, 12, 1.2], ["round", "lcd-dark", s * 17, 8, 3, 4], ["round", "lcd-dark", s * 17, -2, 3, 4]]), ["box", "console-green", 0, -14, 40, 2.4]] },
  { key: "game-and-watch-egg-eg-26", shell: "case-ink", plate: "plate-gold", mount: "plate-gold", trim: "case-ink", button: "button-red", keys: "four", art: [...[-1, 1].flatMap((s): Mark[] => [["box", "console-brown", s * 19, 6, 13, 1.2], ["box", "console-brown", s * 19, -3, 13, 1.2], ["round", "lcd-dark", s * 18, 9, 2.6, 3.6], ["round", "lcd-dark", s * 13, 0, 2.6, 3.6]]), ["round", "lcd-dark", 0, -9, 9, 7]] },
  { key: "game-and-watch-fire-fr-27", shell: "console-blue", plate: "plate-gold", mount: "plate-gold", trim: "console-blue", button: "button-red", keys: "two", art: [["box", "console-brown", -22, -1, 8, 28], ...row(4, (i) => ["box", "lcd-pale", -22, -8 + i * 6, 4, 3]), ["peak", "console-scarlet", -20, 14, 6, 5], ["box", "console-green", 0, -15, 44, 1.6], ["box", "lcd-dark", 19, -10, 11, 7], ["round", "lcd-dark", 16, -13.5, 3, 3], ["round", "lcd-dark", 22, -13.5, 3, 3], ["box", "lcd-dark", -2, -5, 10, 1.4]] },
  { key: "game-and-watch-turtle-bridge-tl-28", shell: "console-cream", plate: "plastic-gloss", mount: "brushed-silver", trim: "console-cream", button: "button-red", keys: "two", stripes: true, art: [...sea, ...row(4, (i) => ["round", "console-green", -13 + i * 9, -7, 7, 3.6]), ["box", "console-brown", -23, -2, 7, 3], ["box", "console-brown", 23, -2, 7, 3], ["round", "lcd-dark", -22, 3, 3, 5]] },
  { key: "game-and-watch-fire-attack-id-29", shell: "newton-latch", plate: "plastic-gloss", mount: "brushed-silver", trim: "newton-latch", button: "button-red", keys: "four", stripes: true, art: [["box", "newton-latch", 0, -9, 34, 10], ["peak", "console-scarlet", 0, 0, 28, 8], ["box", "console-brown", 0, -11, 7, 6], ...[-1, 1].flatMap((s): Mark[] => [["box", "console-brown", s * 21, -2, 1.2, 8], ["peak", "console-scarlet", s * 21, 4, 4, 4]])] },
  { key: "game-and-watch-snoopy-tennis-sp-30", shell: "shell-violet", plate: "console-cream", mount: "brushed-silver", trim: "shell-violet", button: "button-magenta", keys: "tennis", art: [["box", "lcd-dark", -2, -5, 0.8, 18], ...row(4, (i) => ["box", "lcd-dark", -2, -12 + i * 4, 3, 0.5]), ["round", "lcd-dark", -14, -2, 5, 8], ["round", "lcd-dark", 14, -6, 5, 8], ["round", "lcd-dark", 4, 7, 2.4, 2.4], ["box", "console-green", 0, -15, 46, 1.6]] },
  // the new wide screens: the wide screen's body in a pale case with a coloured face
  { key: "game-and-watch-donkey-kong-jr-dj-101", shell: "console-cream", plate: "console-lagoon", mount: "console-silver", trim: "console-cream", button: "button-red", keys: "cross", word: "JUMP", art: [["box", "console-brown", 0, 13, 40, 0.9], ["box", "console-brown", -12, -2, 24, 0.9], ["box", "console-brown", 8, -10, 26, 0.9], ["box", "console-green", -18, 5, 1, 14], ["box", "console-green", 3, 4, 1, 17], ["round", "lcd-dark", -19, 14, 6, 6], ["box", "console-scarlet", 19, -4, 5, 7], ["round", "lcd-dark", -4, -7, 4, 5]] },
  { key: "game-and-watch-manhole-nh-103", shell: "console-cream", plate: "console-blue", mount: "console-silver", trim: "console-cream", button: "button-red", keys: "four", art: [...[-1, 1].flatMap((s): Mark[] => [["box", "console-blue", s * 16, 6, 13, 1.2], ["box", "console-blue", s * 16, -7, 13, 1.2], ["box", "console-scarlet", s * 16, 4, 13, 2.4], ["box", "console-scarlet", s * 16, -9, 13, 2.4]]), ["box", "console-blue", 0, 6, 9, 1.2], ["box", "lcd-dark", -3, -2, 2, 6], ["round", "lcd-dark", -3, 2.5, 3, 3]] },
  { key: "game-and-watch-mario-s-cement-factory-ml-102", shell: "console-cream", plate: "console-scarlet", mount: "console-silver", trim: "console-cream", button: "button-red", keys: "pair", word: "OPEN", art: [["peak", "button-magenta", -9, 13, 9, 5], ["peak", "button-magenta", 9, 13, 9, 5], ["box", "button-magenta", -9, -2, 1, 26], ["box", "button-magenta", 9, -2, 1, 26], ...row(4, (i) => ["box", "console-blue", i < 2 ? -20 : 20, i % 2 ? -4 : 5, 4, 6]), ["round", "lcd-dark", -22, -13, 6, 5], ["round", "lcd-dark", 22, -13, 6, 5]] },
  { key: "game-and-watch-tropical-fish-tf-104", shell: "console-cream", plate: "console-gold", mount: "console-silver", trim: "console-cream", button: "button-magenta", keys: "two", art: [["box", "console-aqua", 0, 9, 46, 0.7], ["box", "console-aqua", -20, -2, 7, 20], ["box", "console-aqua", 20, -2, 7, 20], ["round", "console-green", -12, -13, 9, 4], ["round", "console-green", 12, -13, 9, 4], ["round", "lcd-dark", -4, 0, 6, 4], ["peak", "lcd-dark", 1, 0, 4, 4], ["round", "lcd-dark", 8, -6, 5, 3.4]] },
  { key: "game-and-watch-super-mario-bros-ym-105", shell: "console-cream", plate: "key-sky", mount: "console-cream", trim: "console-cream", button: "button-red", keys: "cross", word: "JUMP", art: [["box", "console-green", 0, -14, 50, 3], ...row(4, (i) => ["box", "console-brown", -6 + i * 4, -2, 3.6, 3.6]), ["box", "console-green", 18, -9, 7, 8], ["round", "lcd-dark", -16, -7, 4, 4], ["box", "lcd-dark", -16, -11, 3, 4], ["round", "console-scarlet", 8, 8, 4, 4]] },
  { key: "game-and-watch-balloon-fight-bf-107", shell: "console-cream", plate: "button-jade", mount: "console-white", trim: "console-cream", button: "button-magenta", keys: "cross", word: "EJECT", art: [["box", "console-blue", 0, -14, 52, 2.4], ["round", "button-magenta", -8, 7, 4.4, 5.4], ["round", "button-magenta", -4, 8, 4.4, 5.4], ["box", "lcd-dark", -6, 0, 3, 7], ["box", "lcd-dark", 14, 4, 6, 2], ["round", "console-blue", 17, 9, 5, 6], ["round", "lcd-dark", -18, -5, 3, 3]] },
  { key: "game-and-watch-mario-the-juggler-mb-108", shell: "console-cream", plate: "console-yellow", mount: "console-white", trim: "console-cream", button: "button-red", keys: "two", art: [["box", "console-green", 0, -14, 52, 4], ["round", "console-scarlet", -1, 0, 8, 7], ["box", "console-blue", -1, -7, 7, 7], ["round", "lcd-dark", -11, 6, 3.4, 3.4], ["round", "lcd-dark", 0, 10, 3.4, 3.4], ["round", "lcd-dark", 10, 6, 3.4, 3.4], ["box", "console-green", 20, -9, 6, 8]] },
  { key: "game-and-watch-climber-dr-106", shell: "console-cream", plate: "promo-salmon", mount: "console-white", trim: "console-cream", button: "button-magenta", keys: "cross", word: "JUMP", art: [["box", "lcd-dark", 0, -14, 52, 1.2], ["box", "lcd-dark", -17, 6, 16, 1.2], ["box", "lcd-dark", 18, 6, 8, 1.2], ["box", "lcd-dark", -5, -4, 8, 1.2], ["round", "console-blue", -16, 11, 9, 4], ["round", "console-blue", 9, 10, 10, 4], ["round", "lcd-dark", -2, -8, 4, 4], ["box", "lcd-dark", -2, -11, 3, 4]] },
];

const figure = (x: number, y: number): Mark[] => [["round", "lcd-dark", x, y + 3, 3.6, 3.6], ["box", "lcd-dark", x, y - 1, 3, 5], ["box", "lcd-dark", x - 1.6, y - 5.5, 1.2, 4], ["box", "lcd-dark", x + 1.6, y - 5.5, 1.2, 4]];

export const SILVERS: readonly Silver[] = [
  { key: "game-and-watch-ball-ac-01", shell: "console-red", button: "button-red", keys: "two", art: [...figure(0, -2), ["box", "lcd-dark", -6, -3, 9, 1.2], ["box", "lcd-dark", 6, -3, 9, 1.2], ...row(5, (i) => ["round", "lcd-dark", -12 + i * 6, 6 + (i === 2 ? 3 : i % 2 === 0 ? -1 : 1.5), 2.6, 2.6])] },
  { key: "game-and-watch-flagman-fl-02", shell: "player-orange", button: "button-red", keys: "four", art: [...figure(0, -2), ...row(4, (i) => ["box", "lcd-dark", i < 2 ? -13 : 13, i % 2 ? -5 : 4, 5, 5]), ["box", "lcd-dark", -7, 3, 8, 0.9], ["box", "lcd-dark", 7, -3, 8, 0.9]] },
  { key: "game-and-watch-vermin-mt-03", shell: "console-cream", button: "player-orange", keys: "two", art: [...figure(0, 1), ...row(5, (i) => ["box", "lcd-dark", -14 + i * 7, -6, 4, 0.9]), ...row(3, (i) => ["peak", "lcd-dark", -12 + i * 12, -8, 3.4, 3])] },
  { key: "game-and-watch-fire-rc-04", shell: "player-blue", button: "button-red", keys: "two", art: [["box", "lcd-dark", -15, 0, 6, 20], ["peak", "lcd-dark", -12, 10, 4, 4], ...figure(-4, -4), ...figure(8, -4), ["box", "lcd-dark", 2, -5, 9, 1], ["round", "lcd-dark", -6, 6, 3, 3], ["box", "lcd-dark", 15, -5, 7, 6]] },
  { key: "game-and-watch-judge-ip-05", shell: "shell-midnight-green", button: "button-red", keys: "four", words: ["HIT", "DODGE"], art: [...figure(-7, -1), ...figure(7, -1), ["box", "lcd-dark", -4, 3, 1, 6], ["box", "lcd-dark", -4, 6, 4, 2.4], ["box", "lcd-dark", 4, 3, 1, 6], ["box", "lcd-dark", 4, 6, 4, 2.4]] },
];

/** A multi screen: two halves with a screen each. The lower one has the keys, a direction pad with one key or two keys. */
export interface Multi {
  key: string;
  shell: Material;
  face: Material;
  /** the two coloured panels beside the lower screen, and the plates under them that the keys stand in */
  upper: Material;
  keyPlate: Material;
  pill: Material;
  button: Material;
  /** the other keys, when they are not the colour of the direction pad */
  other?: Material;
  /** the metal face of the lid */
  plate: Material;
  /** a direction pad and one key; two round keys; an upright rocker and a lying one; two round keys each side */
  keys: "pad" | "pair" | "rockers" | "four";
  /** the word under the one key beside a direction pad; empty for a pad on its own */
  action?: string;
  /** the words under four keys: the left two, then the right two */
  words?: readonly [string, string, string, string];
  /** the game's name as printed over the upper screen */
  title?: string;
  start?: boolean;
  lower: readonly Mark[];
  upper2: readonly Mark[];
  cover: readonly Mark[];
}

const ledge = (y: number, x = 0, w = 40): Mark => ["box", "console-brown", x, y, w, 1.2];
const ladder = (x: number, y: number, h: number): Mark[] => [["box", "console-brown", x - 2, y, 0.6, h], ["box", "console-brown", x + 2, y, 0.6, h], ...row(4, (i) => ["box", "console-brown", x, y - h / 2 + (i + 0.5) * (h / 4), 4, 0.5])];
const pot = (x: number, y: number): Mark[] => [["box", "console-brown", x, y, 3.2, 2.6], ["peak", "console-green", x, y + 3, 4, 3.4]];

export const MULTIS: readonly Multi[] = [
  {
    key: "game-and-watch-donkey-kong-dk-52", shell: "shell-tangerine", face: "shell-tangerine", upper: "shell-tangerine", keyPlate: "console-silver", pill: "plastic-black", button: "plastic-black", plate: "plate-gold", keys: "pad", start: true,
    lower: [ledge(-11, 0, 50), ledge(1, -5), ledge(12, 6), ...ladder(15, -5, 11), ["box", "console-brown", -22, -13, 3, 4], ["peak", "console-scarlet", -22, -9, 3, 4], ...figure(-9, -4)],
    upper2: [ledge(-10, 6), ["box", "console-brown", -19, 4, 13, 1.2], ["round", "lcd-dark", -19, 9, 9, 8], ...figure(14, -3), ["box", "lcd-dark", 4, 10, 0.6, 9], ["round", "lcd-dark", 4, 5, 3, 3]],
    cover: [["round", "console-brown", -18, 0, 11, 14], ["box", "plate-gold", -18, 0, 11, 1], ["box", "plate-gold", -18, 4, 9, 1], ["box", "plate-gold", -18, -4, 9, 1], ["box", "console-brown", 10, -8, 30, 1.4]],
  },
  {
    key: "game-and-watch-green-house-gh-54", shell: "key-green", face: "console-cream", upper: "key-green", keyPlate: "console-cream", pill: "key-green", button: "key-green", plate: "plate-gold", keys: "pad", action: "SPRAY",
    lower: [...ladder(0, -1, 26), ledge(6, -15, 14), ledge(6, 15, 14), ledge(-7, -15, 14), ...pot(-17, 9), ...pot(-11, 9), ...pot(13, 9), ...pot(-15, -4), ...pot(16, -4), ledge(-14, 0, 50)],
    upper2: [ledge(-10, -15, 18), ledge(-10, 15, 18), ...pot(0, 8), ...pot(-22, 3), ...pot(22, 3), ...figure(-8, -3), ["box", "console-blue", 0, 12, 46, 0.6], ["box", "console-blue", 0, 5, 0.6, 8]],
    cover: [["round", "console-scarlet", 0, 2, 7, 7], ["box", "console-green", 0, -5, 6, 7], ["peak", "console-green", -10, -2, 9, 8], ["peak", "console-green", 10, -2, 9, 8], ["box", "console-brown", 0, -10, 24, 1.4]],
  },
  {
    key: "game-and-watch-donkey-kong-ii-jr-55", shell: "shell-cocoa", face: "console-cream", upper: "shell-cocoa", keyPlate: "console-cream", pill: "plastic-white", button: "plastic-black", plate: "plate-gold", keys: "pad", action: "JUMP",
    lower: [ledge(8, -4, 40), ledge(-4, 4, 40), ledge(-13, 0, 50), ["box", "console-green", 16, 1, 0.8, 17], ["box", "console-green", -19, -8, 0.8, 9], ...figure(-8, -8), ["box", "console-scarlet", -20, 12, 5, 4]],
    upper2: [ledge(8, 0, 44), ...row(4, (i) => ["box", "console-blue", -12 + i * 8, -1, 0.7, 17]), ...row(4, (i) => ["round", "lcd-dark", -12 + i * 8, -10, 2.6, 2.2]), ...figure(19, -4), ["box", "console-green", -22, -2, 2, 22]],
    cover: [["round", "console-brown", -14, 0, 13, 15], ["round", "console-scarlet", 12, 1, 6, 8], ["box", "console-brown", 4, -9, 36, 1.4]],
  },
  {
    key: "game-and-watch-oil-panic-op-51", shell: "console-cream", face: "console-cream", upper: "console-cream", keyPlate: "console-silver", pill: "plastic-black", button: "plastic-black", plate: "plate-gold", keys: "pair",
    lower: [["box", "console-blue", 0, 2, 18, 12], ["box", "lcd-pale", -4, 2, 5, 4], ["box", "lcd-pale", 4, 2, 5, 4], ["box", "console-scarlet", 0, 10, 9, 3], ...row(3, (i) => ["box", "console-scarlet", -8 + i * 8, -10, 6, 3.4]), ledge(-13, 0, 50)],
    upper2: [["box", "console-blue", -8, 6, 8, 6], ["peak", "console-brown", 16, 3, 5, 8], ledge(-10, 0, 44), ...figure(-14, -3), ...row(4, (i) => ["round", "lcd-dark", -15 + i * 10, 12 - (i % 2) * 3, 1.4, 2.2])],
    cover: [["box", "console-blue", 0, 0, 16, 12], ["peak", "console-scarlet", 0, 9, 20, 6], ["round", "lcd-dark", 18, -4, 6, 8], ["box", "console-brown", 0, -9, 36, 1.4]],
  },
  {
    key: "game-and-watch-zelda-zl-65", shell: "key-green", face: "console-cream", upper: "console-cream", keyPlate: "console-cream", pill: "console-cream", button: "button-red", other: "plastic-black", plate: "plate-gold", keys: "pad", action: "ATTACK",
    lower: [...row(4, (i) => ["peak", "console-brown", -19 + i * 13, 9, 9, 7]), ledge(-12, 0, 50), ...figure(-6, -4), ["box", "lcd-dark", -1, -3, 6, 0.9], ["round", "console-green", 12, -4, 7, 8], ["peak", "console-scarlet", 20, -8, 4, 5]],
    upper2: [["box", "console-brown", 0, -2, 22, 14], ...row(3, (i) => ["box", "console-brown", -9 + i * 9, 7, 5, 4]), ["round", "lcd-dark", 0, -5, 7, 9], ...row(2, (i) => ["peak", "console-green", -20 + i * 40, -6, 8, 12])],
    cover: [["peak", "console-green", -10, 1, 16, 14], ["peak", "console-green", 10, 1, 16, 14], ["peak", "console-green", 0, 9, 14, 12], ["box", "console-brown", 0, -9, 36, 1.4]],
  },
  // the later multi screens: read from photographs of each one lying open
  {
    key: "game-and-watch-mickey-and-donald-dm-53", title: "MICKEY & DONALD", shell: "console-scarlet", face: "console-cream", upper: "console-cream", keyPlate: "console-silver", pill: "console-cream", button: "button-red", other: "plastic-black", plate: "plate-gold", keys: "rockers",
    lower: [["box", "console-scarlet", 17, -6, 9, 7], ["round", "lcd-dark", 14, -12, 4, 4], ["round", "lcd-dark", 21, -12, 4, 4], ...ladder(-8, -2, 22), ...figure(-19, -4), ledge(-13, 0, 50)],
    upper2: [["box", "console-brown", 4, 2, 22, 22], ...row(3, (i) => ["box", "lcd-pale", 4, -5 + i * 7, 16, 3]), ...figure(-15, -4), ["box", "console-blue", 17, -9, 8, 3]],
    cover: [["round", "lcd-dark", -10, 1, 9, 10], ["round", "console-blue", 10, 1, 9, 10], ["box", "console-brown", 0, -9, 36, 1.4]],
  },
  {
    key: "game-and-watch-pinball-pb-59", title: "PINBALL", shell: "plastic-black", face: "console-cream", upper: "plastic-black", keyPlate: "plastic-black", pill: "plastic-black", button: "plastic-black", plate: "plate-gold", keys: "pair",
    lower: [...[-1, 1].flatMap((s): Mark[] => [["box", "console-blue", s * 10, -9, 13, 1.6], ["peak", "console-scarlet", s * 18, -3, 7, 8]]), ["round", "lcd-dark", 0, 4, 4, 4], ["round", "console-scarlet", -8, 9, 7, 7], ["round", "console-scarlet", 8, 9, 7, 7]],
    upper2: [...row(3, (i) => ["round", "console-scarlet", -13 + i * 13, 5, 9, 9]), ...row(3, (i) => ["round", "lcd-pale", -13 + i * 13, 5, 4, 4]), ["box", "console-blue", 0, -8, 40, 2], ["round", "lcd-dark", 6, -1, 3, 3]],
    cover: [["round", "console-scarlet", 0, 1, 14, 14], ["round", "lcd-pale", 0, 1, 6, 6], ["box", "console-brown", 0, -10, 36, 1.4]],
  },
  {
    key: "game-and-watch-black-jack-bj-60", title: "BLACK JACK", shell: "console-red", face: "console-cream", upper: "console-scarlet", keyPlate: "console-cream", pill: "console-scarlet", button: "button-red", other: "console-silver", plate: "plate-gold", keys: "four", words: ["DOUBLE DOWN", "BET x10 / HIT", "ENTER", "BET x1 / STAND"],
    lower: [...row(5, (i) => ["box", "lcd-pale", -20 + i * 10, -3, 8, 12]), ["box", "console-green", 0, 9, 48, 6], ["round", "lcd-dark", -10, 12, 3, 3]],
    upper2: [...row(5, (i) => ["box", "lcd-pale", -20 + i * 10, -7, 8, 11]), ["box", "console-scarlet", -10, 6, 24, 7], ["round", "button-magenta", 14, 8, 6, 8], ["round", "console-green", -22, 10, 5, 5]],
    cover: [["box", "console-cream", -6, 1, 10, 15], ["box", "lcd-pale", 7, -1, 10, 15], ["round", "console-scarlet", -6, 1, 4, 5], ["round", "lcd-dark", 7, -1, 4, 5]],
  },
  {
    key: "game-and-watch-squish-mg-61", title: "SQUISH", shell: "shell-mint", face: "console-cream", upper: "console-cream", keyPlate: "console-cream", pill: "console-cream", button: "button-red", other: "plastic-black", plate: "plate-gold", keys: "rockers",
    lower: [...[-1, 1].flatMap((s): Mark[] => [["box", "console-aqua", s * 21, 0, 8, 22], ["box", "console-brown", 0, s * 14, 32, 1.2]]), ...figure(0, -1)],
    upper2: [["box", "console-aqua", -18, 11, 13, 7], ["box", "console-aqua", 18, 11, 13, 7], ["box", "console-brown", 0, 12, 10, 8], ["box", "console-brown", -19, -2, 9, 8], ["box", "console-brown", 19, -2, 9, 8], ["box", "console-blue", 0, -11, 11, 9], ...figure(-4, 0)],
    cover: [["box", "console-aqua", 0, 1, 18, 14], ["round", "lcd-dark", -4, 3, 3, 3], ["round", "lcd-dark", 4, 3, 3, 3], ["box", "lcd-dark", 0, -3, 10, 1.4]],
  },
  {
    key: "game-and-watch-bomb-sweeper-bd-62", title: "BOMB SWEEPER", shell: "console-green", face: "console-cream", upper: "console-cream", keyPlate: "console-cream", pill: "console-cream", button: "button-red", other: "plastic-black", plate: "plate-gold", keys: "pad", action: "",
    lower: [...row(20, (i) => ["box", "console-brown", -18 + (i % 5) * 9, -9 + Math.floor(i / 5) * 6, 6, 3.6]), ...figure(-21, 5)],
    upper2: [["box", "console-scarlet", -4, 2, 30, 1.4], ["round", "console-scarlet", -15, -6, 10, 10], ["round", "console-scarlet", 8, -6, 10, 10], ["box", "console-scarlet", -4, 10, 14, 1.4], ["round", "lcd-dark", 18, 6, 5, 5]],
    cover: [["round", "lcd-dark", -2, -1, 13, 13], ["box", "console-brown", 5, 6, 8, 2], ["peak", "console-scarlet", 10, 9, 6, 6]],
  },
  {
    key: "game-and-watch-safebuster-jb-63", title: "SAFEBUSTER", shell: "console-scarlet", face: "console-cream", upper: "console-cream", keyPlate: "console-cream", pill: "console-cream", button: "button-red", other: "plastic-black", plate: "plate-gold", keys: "pair",
    lower: [["box", "console-brown", 0, -12, 46, 1.4], ["box", "console-blue", -17, 2, 8, 18], ["box", "console-blue", 17, 2, 8, 18], ...figure(0, -4), ["round", "lcd-dark", -7, 9, 4, 4]],
    upper2: [["box", "console-brown", 8, 0, 20, 20], ["round", "console-silver", 8, 0, 9, 9], ...figure(-15, -5), ["box", "console-blue", 0, 12, 46, 1]],
    cover: [["box", "console-brown", 0, 0, 18, 16], ["round", "console-silver", 0, 0, 8, 8], ["box", "lcd-dark", 0, 0, 1, 7]],
  },
  {
    key: "game-and-watch-gold-cliff-mv-64", title: "GOLD CLIFF", shell: "console-blue", face: "console-cream", upper: "console-cream", keyPlate: "console-cream", pill: "console-cream", button: "button-red", other: "plastic-black", plate: "plate-gold", keys: "pad", action: "JUMP",
    lower: [ledge(-12, 0, 50), ledge(-2, -10, 24), ledge(8, 8, 28), ...ladder(10, -5, 13), ...figure(-12, -6), ["round", "lcd-dark", 17, 12, 5, 5]],
    upper2: [ledge(-10, 6, 30), ledge(2, -8, 30), ledge(12, 4, 36), ["box", "console-green", -21, -3, 5, 20], ["peak", "plate-gold", 18, -5, 9, 8], ...figure(2, -4)],
    cover: [["peak", "plate-gold", -6, -1, 20, 14], ["peak", "plate-gold", 9, -4, 14, 9], ["box", "console-brown", 0, -10, 36, 1.4]],
  },
];

/** A multi screen with its two screens side by side: a rocker of two keys on each half, or one round key, and the mode keys on the right one. */
export interface Side {
  key: string;
  shell: Material;
  face: Material;
  /** the coloured strip along the foot of each half */
  panel: Material;
  button: Material;
  plate: Material;
  /** one round key on each half, left and right, in place of the two rockers */
  round?: boolean;
  /** a direction pad on the left half and one round key on the right, with the word under it */
  pad?: string;
  left: readonly Mark[];
  right: readonly Mark[];
  cover: readonly Mark[];
}

const pipes: readonly Mark[] = [ledge(-9, 0, 46), ledge(2, -6, 34), ledge(12, 6, 34)];

export const SIDES: readonly Side[] = [
  {
    key: "game-and-watch-mario-bros-mw-56", shell: "shell-plum", face: "console-cream", panel: "shell-plum", button: "button-red", plate: "plate-gold",
    left: [...pipes, ...figure(-18, -4), ["box", "console-brown", -6, -5, 6, 4], ["box", "console-brown", 8, 6, 6, 4], ["round", "console-scarlet", 19, -12, 6, 6]],
    right: [...pipes, ...figure(18, -4), ["box", "console-brown", 6, -5, 6, 4], ["box", "console-brown", -8, 6, 6, 4], ["box", "console-blue", -20, 8, 7, 9]],
    cover: [["box", "console-brown", 0, 0, 14, 10], ["box", "lcd-pale", 0, 1, 14, 1], ["round", "console-scarlet", -16, 0, 10, 10], ["round", "console-green", 16, 0, 10, 10]],
  },
  {
    key: "game-and-watch-lifeboat-tc-58", shell: "player-orange", face: "console-cream", panel: "player-orange", button: "plastic-black", plate: "plate-gold", round: true,
    left: [...sea, ["box", "console-cream", 12, -3, 24, 9], ["box", "console-scarlet", 16, 5, 4, 7], ["round", "lcd-dark", 16, 12, 6, 5], ...palm(-20)],
    right: [...sea, ["box", "console-cream", -12, -3, 24, 9], ["box", "console-scarlet", -16, 5, 4, 7], ["round", "lcd-dark", -4, 10, 8, 10], ["box", "console-brown", 21, -4, 8, 18], ["peak", "console-green", 21, 10, 8, 5]],
    cover: [["box", "console-cream", 0, -1, 26, 8], ["peak", "console-scarlet", 0, 6, 10, 7], ["box", "console-blue", 0, -8, 40, 2]],
  },
  {
    key: "game-and-watch-rain-shower-lp-57", shell: "shell-navy", face: "console-cream", panel: "shell-navy", button: "button-red", plate: "plate-gold", pad: "MOVE",
    left: [["box", "console-brown", 0, -3, 46, 0.6], ["box", "console-brown", 0, 6, 46, 0.6], ["box", "console-scarlet", 14, -6, 13, 12], ["box", "console-green", -20, 4, 7, 14], ...figure(3, 0)],
    right: [["box", "console-brown", 0, -3, 46, 0.6], ["box", "console-brown", 0, 6, 46, 0.6], ["box", "console-scarlet", -14, -6, 13, 12], ["box", "console-blue", 8, -2, 1.2, 22], ["box", "console-green", 21, 4, 7, 14], ...figure(-2, 9)],
    cover: [["round", "console-blue", -8, 2, 7, 9], ["round", "console-blue", 2, -3, 7, 9], ["round", "console-blue", 12, 3, 7, 9]],
  },
];

const lidAt = (at: readonly [number, number, number], axis: readonly [number, number, number]): Record<string, Opening> => ({ lid: { hinge: { at: [...at], axis: [...axis] }, angle: 180, angleFrom: null, sound: "lid" } });

export const WATCH_OPENINGS: Record<string, Record<string, Opening>> = Object.fromEntries([...MULTIS.map((multi) => [multi.key, lidAt([0, 12.3, -34.4], [-1, 0, 0])]), ...SIDES.map((side) => [side.key, lidAt([-42.5, 13, 0], [0, 0, 1])])]);

const COLOUR = ["super-mario-bros", "the-legend-of-zelda"].map((game) => ({ key: `game-and-watch-${game}-35th-anniversary-edition` }));
export const WATCH_PRESSINGS: Record<string, Pressing> = Object.fromEntries([...WATCHES, ...SILVERS, ...MULTIS, ...SIDES, ...COLOUR].map((watch) => [watch.key, { sound: "click-key" }]));
