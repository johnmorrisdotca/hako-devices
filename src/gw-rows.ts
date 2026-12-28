// The Game & Watch wide screens: one body in ten colourings, with a row for each game. The pictures on the glass are our own plain shapes.
import type { Material } from "./build/kit.ts";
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
  /** two buttons, a left and a right; four at the corners; or one on the left and two on the right */
  keys: "two" | "four" | "tennis";
  stripes?: boolean;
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
];

export const WATCH_PRESSINGS: Record<string, Pressing> = Object.fromEntries(WATCHES.map((watch) => [watch.key, { sound: "click-key" }]));
