// The words printed on the Game & Watch games, in our own plain letters: the series' mark as three lines of words, the game's name and the labels beside the keys.
import type { Material } from "../kit.ts";
import { type Piece, place, roundRect, sheet } from "../solid.ts";
import { written } from "./calculator-letters.ts";
import { printed, type Setting } from "./printed.ts";

type At = ReturnType<typeof place>;

/** A word about a point of a face, its capitals `high` tall. */
export const label = (ink: Material, word: string, high: number, at: At, setting: Setting = {}): Piece[] => printed(ink, word, high, at, { weight: 0.17, ...setting });

/** "GAME", "&" and "WATCH" one under another, leaning, on a small plate `w` wide. */
export function badge(at: At, w = 13, plate: Material = "plastic-light-grey", ink: Material = "plastic-black"): Piece[] {
  const k = w / 13;
  const set = { lean: 0.2, weight: 0.21 };
  const up = (v: number) => at.clone().multiply(place(0, v * k, 0.04));
  return [
    sheet(plate, roundRect(w, w * 0.9, 1.3 * k, 2), at, { weight: 0.5 }),
    ...label(ink, "GAME", 2.8 * k, up(3.7), { ...set, wide: 9.6 * k }),
    ...label(ink, "&", 2.8 * k, up(0), set),
    ...label(ink, "WATCH", 2.8 * k, up(-3.7), { ...set, wide: 10.4 * k }),
  ];
}

/** A word with a thin line running out from each end of it to `span` across, as along the frame round a screen. */
export function ruled(ink: Material, word: string, high: number, span: number, at: At): Piece[] {
  const xs = written(word, high).flat().map(([x]) => x);
  const half = (Math.max(...xs) - Math.min(...xs)) / 2 + 1.4;
  const rule = span / 2 - half;
  return [...label(ink, word, high, at), ...(rule > 1 ? [-1, 1].map((s) => sheet(ink, roundRect(rule, 0.22, 0.1, 1), at.clone().multiply(place(s * (half + rule / 2), 0, 0.02)), { weight: 0, only: "mesh" })) : [])];
}

const NAMES: Readonly<Record<string, string>> = {
  "mario-s-cement-factory": "MARIO'S CEMENT FACTORY",
  "mario-s-bombs-away": "MARIO'S BOMBS AWAY",
  "mickey-and-donald": "MICKEY & DONALD",
  "donkey-kong-jr": "DONKEY KONG JR.",
  "super-mario-bros": "SUPER MARIO BROS.",
  "mario-bros": "MARIO BROS.",
  "donkey-kong-ii": "DONKEY KONG II",
  lifeboat: "LIFE BOAT",
};

/** A game's name as its case prints it, from its key. */
export function gameName(key: string): string {
  const plain = key.replace("game-and-watch-", "").replace(/-[a-z]{2}-\d+$/, "");
  return NAMES[plain] ?? plain.replaceAll("-", " ").toUpperCase();
}
