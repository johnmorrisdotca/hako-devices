// The words printed on a device, its maker's and model's names among them, are drawn as outlines in our own plain letters: no id, material or metadata carries a name, and there is no picture logo. Only the eight named cells carry their makers’ labels.
import assert from "node:assert/strict";
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { test } from "vitest";
import { DEVICES, PARTS, STYLE_NAMES } from "../src/index.ts";
import { buildDevice, buildPart, MATERIALS } from "../src/build/index.ts";

const CELL_NAMES = /duracell|energizer/i;
const CELLS = new Set([
  "duracell-aa", "duracell-aaa", "duracell-c", "duracell-d",
  "energizer-aa", "energizer-aaa", "energizer-c", "energizer-d",
]);

const BRANDS = /apple|macbook|imac|ipad|iphone|raspberry|\bpi[- ]?red\b|synology|diskstation|adafruit|pitft|intel\b|nuc\b|argon|waveshare|fire ?tv|android|bravia|sony|google|amazon|nintendo|sega|sinclair|texas ?instruments|bandai|unipi|hotaru|firefly/i;

const walk = (folder: string): string[] =>
  readdirSync(folder).flatMap((name) => {
    const path = join(folder, name);
    return statSync(path).isDirectory() ? walk(path) : [path];
  });

// in parts, so that no one test grows with the catalogue
const EVERYTHING = [...DEVICES.map(({ key }) => ({ name: key, build: () => buildDevice(key) })), ...Object.keys(PARTS).map((id) => ({ name: id, build: () => buildPart(id) }))];
const QUARTERS = Array.from({ length: 4 }, (_, quarter) => ({ quarter: quarter + 1, some: EVERYTHING.filter((_, i) => i % 4 === quarter) }));

test.each(QUARTERS)("only the eight named cell meshes may carry their makers’ names, in any style ($quarter of 4)", ({ some }) => {
  const each = (name: string, built: ReturnType<typeof buildPart>) => {
    const { bytes } = built.glb();
    const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
    const file = JSON.parse(new TextDecoder().decode(bytes.subarray(20, 20 + view.getUint32(12, true))));
    // a place names the cell's own model that goes there: the name of a file, not a mark on this one
    for (const node of file.nodes) delete node.extras?.holds;
    const json = JSON.stringify(file);
    if (!CELLS.has(name)) assert.doesNotMatch(json, CELL_NAMES, name);
    assert.ok(!BRANDS.test(json), `${name}.glb: ${BRANDS.exec(json)?.[0]}`);
    for (const style of STYLE_NAMES) {
      const svg = built.svg(style);
      assert.doesNotMatch(svg, CELL_NAMES, name);
      assert.ok(!BRANDS.test(svg), `${name} ${style}: ${BRANDS.exec(svg)?.[0]}`);
      assert.ok(!svg.includes("<text"), `${name} ${style} carries words of its own`);
      assert.ok(!svg.includes("<image"), `${name} ${style} carries a picture`);
    }
  };
  for (const { name, build } of some) each(name, build());
});

test("no material is named for a product or a mark", () => {
  for (const name of Object.keys(MATERIALS)) assert.ok(!BRANDS.test(name) && !CELL_NAMES.test(name) && name !== "logo", name);
});

test("only the cell label file may draw the two additional marks", () => {
  const banned = /appleMark|appleShapes|appleDot|raspberryMark|printedBerry|flower|(?<!black|bpi-m2-|[Rr]asp)berry|"logo"|paintPrint\([^)]*true/;
  for (const file of [...walk("src/build"), ...walk("src/draw"), ...walk("src/element")]) {
    const text = readFileSync(file, "utf8");
    if (file !== join("src", "build", "gadgets", "cell-label.ts")) assert.doesNotMatch(text, CELL_NAMES, file);
    assert.ok(!banned.test(text), `${file}: ${banned.exec(text)?.[0]}`);
  }
});

test("nothing private: no project word, no owner's address, no home, in the source or the demo", () => {
  const banned = /hotaru|hotarutv|\bowner's\b|the owner|10\.0\.0\.|192\.168\.|relay's|\/Users\/john|Projects\/backups/i;
  const docs = [...walk("docs").filter((file) => file.endsWith(".md")), "data/wishlist.json"];
  for (const file of [...walk("src"), ...walk("demo"), ...docs, "README.md", "NOTICE.md", "CONTRIBUTING.md", "SECURITY.md"]) {
    const text = readFileSync(file, "utf8");
    assert.ok(!banned.test(text), `${file}: ${banned.exec(text)?.[0]}`);
  }
});

test("the README says whose the trademarks are", () => {
  const readme = readFileSync("README.md", "utf8");
  assert.match(readme, /All trademarks belong to their owners/);
  assert.match(readme, /not affiliated/);
});
