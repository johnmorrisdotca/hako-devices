import assert from "node:assert/strict";
import { readFileSync, writeFileSync } from "node:fs";
import { test } from "vitest";
import { HAKO_STRINGS, hakoLanguageOf, hakoSay } from "../src/strings.ts";

const braces = (line: string) => [...line.matchAll(/\{(\w+)\}/g)].map((found) => found[1]).sort();

for (const language of ["ja", "fr"] as const)
  test(`${language === "ja" ? "Japanese" : "French"} has every English line, none empty, with the same braces`, () => {
    assert.deepEqual(Object.keys(HAKO_STRINGS[language]), Object.keys(HAKO_STRINGS.en));
    for (const [name, line] of Object.entries(HAKO_STRINGS.en)) {
      const said = HAKO_STRINGS[language][name as keyof typeof HAKO_STRINGS.en];
      assert.notEqual(said.trim(), "", name);
      assert.deepEqual(braces(said), braces(line), name);
    }
  });

test("a tag picks its language, and braces are filled in", () => {
  assert.deepEqual(["ja", "ja-JP", "JA", "en", "en-GB", "fr", "fr-CA", "FR", "de", "", null, undefined].map(hakoLanguageOf), [
    "ja",
    "ja",
    "ja",
    "en",
    "en",
    "fr",
    "fr",
    "fr",
    "en",
    "en",
    "en",
    "en",
  ]);
  assert.equal(hakoSay("en", "ruler", { mm: 200 }), "A ruler 200 millimetres long");
  assert.equal(hakoSay("ja", "comingSoon", { name: "Mac mini" }), "Mac mini：準備中");
  assert.equal(hakoSay("fr", "comingSoon", { name: "Mac mini" }), "Mac mini\u00a0: bientôt disponible");
});

for (const [code, name] of [
  ["ja", "Japanese"],
  ["fr", "French"],
] as const)
  test(`docs/strings-${code}.md lists every line beside its English (UPDATE_DOCS=1 rewrites it)`, () => {
    const rows = Object.keys(HAKO_STRINGS.en).map(
      (line) =>
        `| \`${line}\` | ${HAKO_STRINGS.en[line as keyof typeof HAKO_STRINGS.en]} | ${HAKO_STRINGS[code][line as keyof typeof HAKO_STRINGS.en]} |`,
    );
    const made = `# Hako Devices' words, in English and ${name}

Made from \`src/strings.ts\`; a test fails if the two differ, so this list is never out of date. These are the words the
elements say themselves. A machine's name is a product name and is never translated.

**The ${name} has not yet been reviewed by a native reader.** If a line reads wrongly or unnaturally, please say so with
the line's name. \`{mm}\` and \`{name}\` are filled in when shown.

| Name | English | ${name} |
| --- | --- | --- |
${rows.join("\n")}
`;
    if (process.env.UPDATE_DOCS === "1") writeFileSync(`docs/strings-${code}.md`, made);
    assert.equal(readFileSync(`docs/strings-${code}.md`, "utf8"), made);
  });
