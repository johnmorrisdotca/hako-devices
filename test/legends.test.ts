// What is written on the keys: every sign has its strokes, the writing stays on its key, and the space bar and the maker's own key are blank.
import assert from "node:assert/strict";
import { test } from "vitest";
import { inkOn, type LegendSet, legendGeometry, legendOf } from "../src/build/legends.ts";

const SETS: LegendSet[] = ["mac", "pc", "thinkpad", "pi", "compact", "ibook", "commodore", "commodore-128", "pet", "amiga", "phone", "thumbs", "reader"];
const NAMES = [
  ..."abcdefghijklmnopqrstuvwxyz0123456789",
  ..."escape tab caps-lock shift shift-right control option command return enter delete backspace fn alt f1 f12 minus equal bracket-left bracket-right backslash semicolon quote comma period slash backquote".split(" "),
  ..."arrow-left arrow-right arrow-up arrow-down numpad5 numpad-enter power eject meta star hash send end menu back run-stop clear-home insert-delete pound at asterisk plus colon restore commodore space search home size".split(" "),
];

test("every sign a keyboard names has its strokes, and all of the writing lies on its key", () => {
  for (const set of SETS)
    for (const name of NAMES) {
      const made = legendGeometry(name, 15, 15, set);
      assert.equal(made === null, legendOf(name, 15, set).length === 0, `${set} ${name}`);
      if (!made) continue;
      made.computeBoundingBox();
      const { min, max } = made.boundingBox ?? assert.fail();
      assert.ok(min.x >= -7.5 && max.x <= 7.5 && min.y >= -7.5 && max.y <= 7.5, `${set} ${name}`);
    }
});

test("a space bar and a key with the maker's mark are blank, and a letter is its capital", () => {
  for (const set of SETS.filter((each) => each !== "reader")) assert.deepEqual(legendOf("space", 15, set), [], set);
  assert.deepEqual(legendOf("commodore", 15, "commodore"), []);
  assert.equal(legendOf("q", 15, "mac")[0].says, "Q");
});

test("the writing is dark on a pale cap and pale on a dark one", () => {
  assert.equal(inkOn("plastic-white"), "case-ink");
  assert.equal(inkOn("key-pebble"), "case-ink");
  assert.equal(inkOn("plastic-charcoal"), "calc-print-white");
  assert.equal(inkOn("key-brown"), "calc-print-white");
});

test("a small keyboard has small writing", () => {
  const wide = (scale: number) => {
    const made = legendGeometry("m", 15, 15, "mac", { scale }) ?? assert.fail();
    made.computeBoundingBox();
    return (made.boundingBox?.max.x ?? 0) - (made.boundingBox?.min.x ?? 0);
  };
  assert.ok(wide(0.5) < wide(1) * 0.6);
});
