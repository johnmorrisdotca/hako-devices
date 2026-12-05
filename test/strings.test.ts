import assert from "node:assert/strict";
import { readFileSync, writeFileSync } from "node:fs";
import { test } from "node:test";
import { HAKO_STRINGS, hakoLanguageOf, hakoSay } from "../src/strings.ts";

const braces = (line: string) => [...line.matchAll(/\{(\w+)\}/g)].map((found) => found[1]).sort();

test("Japanese has every English line, none empty, with the same braces", () => {
  assert.deepEqual(Object.keys(HAKO_STRINGS.ja), Object.keys(HAKO_STRINGS.en));
  for (const [name, line] of Object.entries(HAKO_STRINGS.en)) {
    const ja = HAKO_STRINGS.ja[name as keyof typeof HAKO_STRINGS.ja];
    assert.notEqual(ja.trim(), "", name);
    assert.deepEqual(braces(ja), braces(line), name);
  }
});

test("a tag picks its language, and braces are filled in", () => {
  assert.deepEqual(["ja", "ja-JP", "JA", "en", "en-GB", "fr", "", null, undefined].map(hakoLanguageOf), [
    "ja",
    "ja",
    "ja",
    "en",
    "en",
    "en",
    "en",
    "en",
    "en",
  ]);
  assert.equal(hakoSay("en", "ruler", { mm: 200 }), "A ruler 200 millimetres long");
  assert.equal(hakoSay("ja", "comingSoon", { name: "Mac mini" }), "Mac mini：準備中");
});

test("docs/strings-ja.md lists every line beside its English (UPDATE_DOCS=1 rewrites it)", () => {
  const rows = Object.keys(HAKO_STRINGS.en).map(
    (name) =>
      `| \`${name}\` | ${HAKO_STRINGS.en[name as keyof typeof HAKO_STRINGS.en]} | ${HAKO_STRINGS.ja[name as keyof typeof HAKO_STRINGS.ja]} |`,
  );
  const made = `# Hako Devices' words, in English and Japanese

Made from \`src/strings.ts\`; a test fails if the two differ, so this list is never out of date. These are the words the
elements say themselves. A machine's name is a product name and is never translated.

**The Japanese has not yet been reviewed by a native reader.** If a line reads wrongly or unnaturally, please say so with
the line's name. \`{mm}\` and \`{name}\` are filled in when shown.

| Name | English | Japanese |
| --- | --- | --- |
${rows.join("\n")}
`;
  if (process.env.UPDATE_DOCS === "1") writeFileSync("docs/strings-ja.md", made);
  assert.equal(readFileSync("docs/strings-ja.md", "utf8"), made);
});
