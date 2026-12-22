import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "vitest";
import { allItems, offeredItems, pickedItems, readPicks } from "../demo/gallery-model.ts";
import { readMachineTagIds, type MachineTagRow } from "../scripts/machine-tag-rules.ts";
import { type MachineList, machineList, machineText } from "../scripts/machines-read.ts";
import { aliasesOf, catalogue, findMachine } from "../src/index.ts";
import { facetCounts, findMachines, matchesPicks, type MachineTag, type MachineTagId, tagIdsOf, TAGS } from "../src/tags.ts";

const tags: readonly MachineTag[] = TAGS;
const byId = new Map(tags.map((tag) => [tag.id, tag]));
const rows = JSON.parse(readFileSync("data/wishlist.json", "utf8")) as (MachineTagRow & { brand: string; family: string })[];

test("machine kinds have unique IDs, all three languages and an acyclic hierarchy", () => {
  assert.equal(byId.size, tags.length);
  for (const tag of tags) {
    assert.match(tag.id, /^[a-z0-9]+(-[a-z0-9]+)*$/);
    assert.match(tag.reading, /^[ぁ-ゖー]+$/u);
    for (const language of ["en", "ja", "fr"] as const) {
      assert.ok(tag[language].trim(), `${tag.id} ${language}`);
      assert.ok(tag.search[language].length && tag.search[language].every((word) => word.trim()), `${tag.id} ${language}`);
    }
    const seen = new Set<MachineTagId>([tag.id]);
    for (let ancestor = tag.parent; ancestor !== undefined; ancestor = byId.get(ancestor)?.parent) {
      assert.ok(byId.has(ancestor), ancestor);
      assert.ok(!seen.has(ancestor), ancestor);
      seen.add(ancestor);
    }
  }
});

test("the catalogue and generated JSON carry every machine kind and its ancestors", () => {
  const source = new Map(rows.map((row) => [row.key, row]));
  const committed = readFileSync("data/machines.json", "utf8");
  const published = JSON.parse(committed) as MachineList;
  const entries = catalogue();
  const used = new Set<MachineTagId>();
  assert.equal(published.machines.length, entries.length);
  assert.ok(committed === machineText(machineList(rows, { name: published.package, version: published.version })), "Regenerate data/machines.json with pnpm machines");
  for (const [index, entry] of entries.entries()) {
    const { key, tagIds } = entry;
    const row = source.get(key);
    assert.ok(row, key);
    assert.ok(tagIds.length, key);
    assert.deepEqual(tagIds, [...new Set(tagIds)].sort(), key);
    assert.deepEqual(tagIds, readMachineTagIds(row), key);
    assert.deepEqual(published.machines[index].tagIds, tagIds, key);
    for (const id of tagIds) {
      const definition = byId.get(id);
      assert.ok(definition, id);
      assert.ok(!definition.parent || tagIds.includes(definition.parent), key);
      used.add(id);
    }
  }
  assert.deepEqual(used, new Set(byId.keys()));
  assert.deepEqual(tagIdsOf("trash-can"), tagIdsOf("mac-pro-late-2013"));
  assert.deepEqual(tagIdsOf("no-such-machine"), []);
  assert.equal(findMachine("trash-can"), entries.find(({ key }) => key === "mac-pro-late-2013"));
});

test("classification follows the record's form where a family contains several kinds", () => {
  assert.deepEqual(tagIdsOf("nextdimension"), ["expansion-board"]);
  assert.deepEqual(tagIdsOf("nuc-assembly-element"), ["carrier-board"]);
  assert.deepEqual(tagIdsOf("intel-cmcr1aba"), ["enclosure"]);
  assert.ok(tagIdsOf("nuc-compute-element").includes("compute-module"));
  assert.deepEqual(tagIdsOf("pi400"), ["computer", "desktop"]);
  assert.ok(tagIdsOf("pi4-pitft").includes("single-board-computer"));
  assert.ok(!tagIdsOf("nintendo-switch-lite").includes("home-console"));
  assert.ok(tagIdsOf("nintendo-switch").includes("home-console"));
  assert.deepEqual(tagIdsOf("entex-adventure-vision"), ["game-console", "tabletop"]);
  assert.deepEqual(tagIdsOf("samsung-galaxy-tabpro-s"), ["tablet"]);
  const badRow = { key: "future-device", formFactorGroup: "future", tags: { type: ["Future device"] } };
  assert.throws(() => readMachineTagIds(badRow), /no kind tag for type/);
  assert.throws(() => readMachineTagIds({ ...badRow, tags: {} }), /missing machine type/);
});

test("public and gallery search find kind names, readings and synonyms across brands", () => {
  const items = allItems();
  for (const [text, expected] of [
    ["ノートパソコン", "macbook"],
    ["のーとぱそこん", "macbook"],
    ["ﾉｰﾄﾊﾟｿｺﾝ", "macbook"],
    ["handheld console", "game-gear"],
    ["single-board computer", "pi4"],
    ["single board computer", "pi4"],
    ["SBC", "rpi-zero"],
    ["console de poche", "game-gear"],
    ["ecran", "next-megapixel-display"],
  ]) {
    assert.ok(findMachines(text).some(({ key }) => key === expected), text);
    assert.ok(offeredItems(items, "all", text).some(({ key }) => key === expected), text);
  }
  const makerOf = new Map(rows.map(({ key, brand }) => [key, brand]));
  for (const [query, id] of [
    ["ノートパソコン", "laptop"],
    ["handheld console", "handheld-console"],
    ["single-board computer", "single-board-computer"],
  ] as const) {
    const found = findMachines(query, { tag: id });
    const makers = new Set(found.map(({ key }) => makerOf.get(key)));
    assert.ok(makers.size > 1, query);
  }
  assert.ok(findMachines("パソコン").some(({ key }) => key === "mac-studio"));
  assert.ok(findMachines("mac").every(({ tagIds }) => !tagIds.includes("calculator")));
  assert.equal(findMachines("xylomuffin-9000").length, 0);
  assert.equal(offeredItems(items, "all", "xylomuffin-9000").length, 0);
  assert.equal(findMachines("   ").length, catalogue().length);
  assert.equal(offeredItems(items, "all", "").length, items.length);
});

test("existing names and aliases rank first, and kinds can combine with name words", () => {
  assert.equal(findMachines("Trash_Can")[0].key, "mac-pro-late-2013");
  assert.equal(findMachines("MacBook")[0].key, "macbook");
  assert.equal(offeredItems(allItems(), "all", "MacBook")[0].key, "macbook");
  assert.ok(aliasesOf("mac-pro-late-2013").includes("trash-can"));
  const laptops = findMachines("macbook notebook");
  assert.ok(laptops.length > 1);
  assert.ok(laptops.every(({ tagIds }) => tagIds.includes("laptop")));
  const singles = findMachines("シングルボードコンピューター");
  const families = new Map(rows.map(({ key, family }) => [key, family]));
  assert.equal(new Set(singles.slice(0, 5).map(({ key }) => families.get(key))).size, 5);
  assert.ok(offeredItems(allItems(), "planned", "laptop").every(({ status }) => status === "planned"));
});

test("tag picks combine with sourced facets and count each machine once per kind", () => {
  const query = "コンピューター";
  const picks = { maker: ["Apple"], tag: ["laptop", "desktop"] } as const;
  const results = findMachines(query, picks);
  assert.ok(results.some(({ key }) => key === "macbook"));
  assert.ok(results.some(({ key }) => key === "mac-studio"));
  assert.ok(results.every(({ key }) => matchesPicks(key, picks)));
  const offered = offeredItems(allItems(), "all", query);
  assert.deepEqual(new Set(pickedItems(offered, picks).map(({ key }) => key)), new Set(results.map(({ key }) => key)));
  assert.deepEqual(readPicks((name) => name === "f-tag" ? "laptop|desktop" : null), { tag: ["laptop", "desktop"] });
  const counts = facetCounts(["macbook", "macbook", "mac-studio", "pi4"], { tag: ["laptop"], maker: ["Apple"] });
  assert.equal(counts.tag.get("laptop"), 1);
  assert.equal(counts.tag.get("desktop"), 1);
  assert.equal(counts.tag.get("computer"), 2);
  assert.equal(counts.tag.get("single-board-computer"), undefined);
  assert.equal(counts.maker.get("Apple"), 1);
});
