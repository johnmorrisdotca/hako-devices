// Printed words: no two letters touch, however little room a word has, and no two words on a line run together.
import assert from "node:assert/strict";
import { test } from "vitest";
import { written } from "../src/build/gadgets/calculator-letters.ts";
import { letter } from "../src/build/gadgets/controllers.ts";
import { DEVICE_WORDS } from "../src/build/gadgets/device-words.ts";
import { apart, inked, spaced } from "../src/build/gadgets/ink.ts";
import { SLAB_WORDS } from "../src/build/slab-words.ts";
import { place } from "../src/build/solid.ts";

const WORDS = [...new Set([
  ...Object.values(DEVICE_WORDS).flat().map((spot) => spot[1]),
  ...Object.values(SLAB_WORDS).flat().map((row) => row[1].replace(/^\[(.*)\]$/, "$1")),
  "GoPro", "Raspberry", "OSMO ACTION", "Master System II",
])];

const signs = (word: string) => [...word].filter((sign) => !" ^|√".includes(sign));

test("every printed word keeps its letters apart, at its own width and squeezed", { timeout: 120_000 }, () => {
  const touching: string[] = [];
  for (const word of WORDS) {
    const xs = written(word, 4).flat().map(([x]) => x);
    for (const part of [1, 0.35]) {
      const set = spaced(word, 4, (Math.max(...xs) - Math.min(...xs)) * part || undefined, 0.17);
      const alone = signs(word).reduce((sum, sign) => sum + inked(written(sign, set.high), set.thick).length, 0);
      if (inked(set.lines, set.thick).length !== alone) touching.push(`${word} at ${part}`);
    }
  }
  assert.deepEqual(touching, []);
});

test("a switch's name set in even steps keeps its letters apart", () => {
  for (const [word, wide] of [["DIFFICULTY", 24], ["TV TYPE", 24], ["VIDEO COMPUTER SYSTEM", undefined]] as const) {
    const g = letter("console-white", word, 3.7, 3.7 * 0.21, place(), { step: 3.7 * 0.9, wide }).mesh;
    const index = g.getIndex()?.array ?? [];
    const root = Array.from({ length: g.getAttribute("position").count }, (_, i) => i);
    const of = (i: number): number => (root[i] === i ? i : of(root[i]));
    for (let i = 0; i < index.length; i += 3) for (const other of [index[i + 1], index[i + 2]]) root[of(other)] = of(index[i]);
    assert.equal(new Set([...index].map(of)).size, signs(word).length, word);
  }
});

test("words that would run together on one line are moved apart", () => {
  // the names on the front of the Nomad, side by side
  const words = [
    { face: "front", x: 28, y: 90, long: 9.3, high: 2, down: false },
    { face: "front", x: 41.8, y: 88, long: 17.5, high: 5.9, down: false },
    { face: "front", x: 28, y: 20, long: 9.3, high: 2, down: false },
  ];
  apart(words);
  const [left, right, other] = words;
  assert.ok(right.x - right.long / 2 - (left.x + left.long / 2) >= 1 - 1e-9);
  assert.equal(other.x, 28);
});
