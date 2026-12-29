import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "vitest";
import { catalogue, DEVICES } from "../src/index.ts";
import { TAG_DATA } from "../src/tags.data.ts";
import { isModelPage, MODEL_KINDS, nameStates, tagProblems, type TagRow } from "../scripts/tag-rules.ts";
import { datesOf, facetCounts, facetOrder, FACETS, inYears, matchesPicks, tagsOf, yearOf, yearSpan } from "../src/tags.ts";
import { readDates, readYears } from "../scripts/wishlist-read.ts";

const keys = catalogue().map((entry) => entry.key);

test("every machine has a brand and a type", () => {
  for (const key of keys) {
    const tags = tagsOf(key);
    assert.equal(tags.maker?.length, 1, `${key} brand`);
    assert.equal(tags.type?.length, 1, `${key} type`);
  }
});

test("the table holds the list's tags and nothing but what a facet names", () => {
  const facets = new Set<string>(FACETS.map((facet) => facet.id));
  for (const [key, tags] of Object.entries(TAG_DATA)) for (const facet of Object.keys(tags)) assert.ok(facets.has(facet), `${key}: ${facet}`);
  const raw = JSON.parse(readFileSync("data/wishlist.json", "utf8")) as { key: string; brand: string; tags: { type: string[] } }[];
  for (const entry of raw) {
    assert.deepEqual(TAG_DATA[entry.key]?.type, entry.tags.type, entry.key);
    assert.deepEqual(TAG_DATA[entry.key]?.maker, [entry.brand], entry.key);
  }
});

test("a machine must have one of the values picked in each facet", () => {
  assert.ok(matchesPicks("pi4", { maker: ["Raspberry Pi"], cpu: ["Cortex-A72", "Cortex-A76"] }));
  assert.ok(!matchesPicks("pi4", { maker: ["Raspberry Pi"], cpu: ["Cortex-A76"] }));
  assert.ok(matchesPicks("pi4", {}));
  assert.ok(!matchesPicks("pi4", { maker: ["Apple"] }));
});

test("a plain Pi Zero is on the list with its decade, its memory and cores, and no CPU until a page names the chip", () => {
  assert.ok(keys.includes("rpi-zero"));
  assert.equal(tagsOf("rpi-zero").cpu, undefined);
  assert.deepEqual(tagsOf("rpi-zero").cores, ["1"]);
  assert.deepEqual(tagsOf("rpi-zero").ram, ["512 MB"]);
  assert.deepEqual(tagsOf("rpi-zero").decade, ["2010s"]);
  assert.deepEqual(tagsOf("pi4").cpu, ["Cortex-A72"]);
  assert.deepEqual(tagsOf("pi4").cores, ["4"]);
});

test("a built device also says its ports and parts", () => {
  assert.ok(tagsOf("pi4").ports?.includes("usb-c"));
  assert.ok(tagsOf("pi4-argon").parts?.includes("Case"));
  assert.equal(tagsOf("pi4").parts, undefined);
  const device = DEVICES.find((entry) => entry.ports.length > 0);
  assert.ok(device && tagsOf(device.key).ports?.length);
});

test("a count is what picking that value would show, and a facet's own picks do not narrow it", () => {
  const picks = { maker: ["Apple"] };
  const counts = facetCounts(keys, picks);
  for (const [value, count] of counts.cpuMaker) assert.equal(count, keys.filter((key) => matchesPicks(key, { ...picks, cpuMaker: [value] })).length, value);
  assert.ok((counts.maker.get("Nintendo") ?? 0) > 0, "another brand stays on offer");
});

test("a machine carries the rest of its facts where a source gives them", () => {
  assert.ok(tagsOf("macintosh-xl").weight?.length);
  assert.deepEqual(tagsOf("iphone-4").os, ["iOS"]);
  const third = catalogue().find((entry) => entry.name === "AirPods (3rd generation)");
  assert.ok(third);
  assert.deepEqual(tagsOf(third.key).generation, ["3"]);
});

test("the other makers' lines are on the list, each with a type", () => {
  for (const key of ["fire-tv-stick-4k", "pixel-7", "nexus-5", "jetson-nano"]) assert.ok(keys.includes(key) || keys.some((k) => k.endsWith(key)), key);
  const stick = keys.find((k) => k.endsWith("fire-tv-stick-4k"));
  assert.deepEqual(tagsOf(stick ?? "").type, ["Streaming device"]);
});

test("values read in a sensible order", () => {
  const counts = facetCounts(keys, {});
  const ram = facetOrder("ram", counts.ram);
  assert.ok(ram.indexOf("512 MB") < ram.indexOf("1 GB"));
  assert.ok(ram.indexOf("1 GB") < ram.indexOf("16 GB"));
  const decades = facetOrder("decade", counts.decade);
  assert.ok(decades.indexOf("1980s") < decades.indexOf("2020s"));
  const cores = facetOrder("cores", counts.cores);
  assert.ok(cores.indexOf("2") < cores.indexOf("12"));
  const weights = facetOrder("weight", counts.weight);
  assert.ok(weights.indexOf("Under 1 kg") < weights.indexOf("Over 10 kg"));
  const brands = facetOrder("maker", counts.maker);
  assert.equal(brands[0], "Apple");
});

const rows = (): TagRow[] => JSON.parse(readFileSync("data/wishlist.json", "utf8"));
const row = (tags: TagRow["tags"], more: Partial<TagRow> = {}): TagRow => ({ key: "x", name: "Thing", year: 2001, dimensionsSource: null, tags, ...more });

test("every tag in the list is a known kind and names its page", () => {
  assert.deepEqual(tagProblems(rows()), []);
});

test("a tag with no source fails", () => {
  assert.deepEqual(tagProblems([row({ os: ["Windows"] })]), ["x: os has no source"]);
  assert.deepEqual(tagProblems([row({ wireless: ["Wi-Fi"] }, { tagsSource: "https://example.org/a", dimensionsSource: "https://example.org/b" })]), ["x: wireless has no source"]);
  assert.deepEqual(tagProblems([row({ colour: ["Black"], weight: ["Under 1 kg"], discontinued: ["2005"] })]), ["x: colour has no source", "x: weight has no source", "x: discontinued has no source"]);
  assert.deepEqual(tagProblems([row({ cpu: ["Z80"] })]), ["x: cpu has no source"]);
});

test("a tag with a page passes, and a source that is not a page does not", () => {
  const page = "https://example.org/spec";
  assert.deepEqual(tagProblems([row({ os: ["Windows"], discontinued: ["2005"] }, { tagSources: { os: [page], discontinued: [page] } })]), []);
  assert.deepEqual(tagProblems([row({ cpu: ["Z80"] }, { tagsSource: page })]), []);
  assert.deepEqual(tagProblems([row({ cpu: ["Z80"] }, { dimensionsSource: page })]), []);
  assert.deepEqual(tagProblems([row({ os: ["Windows"] }, { tagSources: { os: ["from memory"] } })]), ["x: os has a source that is not a page address"]);
});

test("an unknown tag kind fails", () => {
  assert.deepEqual(tagProblems([row({ flavour: ["Vanilla"] })]), ["x: flavour is not a tag kind"]);
});

test("a source for a tag the machine does not have, and a bad value, fail", () => {
  assert.deepEqual(tagProblems([row({}, { tagSources: { os: ["https://example.org/a"] } })]), ["x: tagSources names os, which the machine does not have"]);
  assert.deepEqual(tagProblems([row({ discontinued: ["soon"] }, { tagSources: { discontinued: ["https://example.org/a"] } })]), ["x: discontinued is not a four-digit year"]);
  assert.deepEqual(tagProblems([row({ os: [] }, { tagSources: { os: ["https://example.org/a"] } })]), ["x: os has no values"]);
  assert.deepEqual(tagProblems([row({ decade: ["1990s"] })]), ["x: decade is not the decade of 2001"]);
});

test("a generation or a screen size may be read from the name, and only the name", () => {
  assert.deepEqual(tagProblems([row({ generation: ["3"] }, { name: "iPad (3rd generation)" })]), []);
  assert.deepEqual(tagProblems([row({ generation: ["4"] }, { name: "iPad (3rd generation)" })]), ["x: generation has no source"]);
  assert.ok(nameStates("screen", "13-inch", "MacBook Pro (13-inch, Late 2011)"));
  assert.ok(!nameStates("screen", "13-inch", "Raspberry Pi with the 2.13-inch e-paper hat"));
});

test("a family's page is not a model's: a later revision keeps no fact its own page does not give", () => {
  for (const key of ["atari-2600-jr", "atari-lynx-ii"]) {
    const tags = tagsOf(key);
    for (const kind of ["os", "wireless", "weight", "colour", "discontinued"] as const) assert.equal(tags[kind], undefined, `${key} ${kind}`);
  }
});

test("the new kinds come with the list's facts", () => {
  assert.deepEqual(tagsOf("ipad-2").colour, ["Black", "White"]);
  assert.deepEqual(tagsOf("ipad-2").discontinued, ["2014"]);
  assert.deepEqual(tagsOf("macintosh-iifx").discontinued, ["1992"]);
  assert.deepEqual(tagsOf("macbook-air-early-2008").os, ["Mac OS X"]);
  assert.deepEqual(tagsOf("pi4").wireless, ["Wi-Fi", "Bluetooth"]);
  assert.deepEqual(tagsOf("wii-u").wireless, ["Wi-Fi", "Bluetooth"]);
  for (const id of ["discontinued", "colour"] as const) assert.ok(FACETS.some((facet) => facet.id === id), id);
  const counts = facetCounts(keys, {});
  for (const id of ["os", "wireless", "weight", "colour", "discontinued"] as const) assert.ok(counts[id].size >= 3, id);
});

test("years read in order, and every value a machine has is offered", () => {
  const counts = facetCounts(keys, {});
  const years = facetOrder("discontinued", counts.discontinued);
  assert.ok(years.indexOf("1992") < years.indexOf("2014"));
  assert.equal(years.length, counts.discontinued.size);
});

test("a machine's CPU, cores and memory rest on a page about that machine, never a series, a list or a family", () => {
  const apple = "https://support.apple.com/en-us/112025";
  assert.ok(isModelPage("Mac Pro (Late 2013)", apple));
  assert.ok(isModelPage("Wii U", "https://en.wikipedia.org/wiki/Wii_U"));
  assert.ok(isModelPage("Mac Pro (2023)", "https://en.wikipedia.org/wiki/Mac_Pro_(2023)"));
  assert.ok(isModelPage("Apple Watch Series 4 (40 mm)", "https://en.wikipedia.org/wiki/Apple_Watch_Series_4"));
  assert.ok(isModelPage("Xbox", "https://en.wikipedia.org/wiki/Xbox_(console)"));
  assert.ok(isModelPage("Game Boy Advance (AGB-001)", "https://en.wikipedia.org/wiki/Game_Boy_Advance"));
  assert.ok(!isModelPage("Mac mini (M1, 2020)", "https://en.wikipedia.org/wiki/Mac_Mini"));
  assert.ok(!isModelPage("Xbox 360 S", "https://en.wikipedia.org/wiki/Xbox_360_(console)"));
  assert.ok(!isModelPage("Atari 2600 Jr.", "https://en.wikipedia.org/wiki/Atari_2600"));
  assert.ok(!isModelPage("Mac mini (Late 2012)", "https://en.wikipedia.org/wiki/Mac_Mini"));
  assert.ok(!isModelPage("iPhone 5s", "https://en.wikipedia.org/wiki/List_of_iPhone_models"));
  assert.ok(!isModelPage("Surface Pro 7", "https://en.wikipedia.org/wiki/Microsoft_Surface"));
  assert.ok(!isModelPage("Apple Watch Series 4", "https://developer.apple.com/accessories/Accessory-Design-Guidelines.pdf"));
  const found = (rowTags: TagRow["tags"], more: Partial<TagRow> = {}) => tagProblems([row(rowTags, more)]);
  for (const kind of MODEL_KINDS) {
    const family = "https://en.wikipedia.org/wiki/Atari_2600";
    assert.deepEqual(found({ [kind]: ["x"] }, { name: "Atari 2600 Jr.", tagsSource: family }), [`x: ${kind} rests on a page that is not about Atari 2600 Jr.: ${family}`]);
    assert.deepEqual(found({ [kind]: ["x"] }, { name: "Atari 2600 Jr.", tagSources: { [kind]: [family] } }), [`x: ${kind} rests on a page that is not about Atari 2600 Jr.: ${family}`]);
    assert.deepEqual(found({ [kind]: ["x"] }, { name: "Atari 2600", tagsSource: family }), []);
  }
  // a size's page can be a family's: only the tag's own pages are held to it
  assert.deepEqual(found({ cpu: ["Z80"] }, { name: "Atari 2600 Jr.", tagSources: { cpu: ["https://example.org/jr"] }, dimensionsSource: "https://en.wikipedia.org/wiki/Atari_2600" }), []);
});

test("the Mac Pro steel tower says what the 2023 Mac Pro has, not a tower from before", () => {
  const tags = tagsOf("mac-pro");
  assert.deepEqual(tags.cpu, ["Apple M2 Ultra"]);
  assert.deepEqual(tags.cores, ["24"]);
  assert.deepEqual(tags.ram, ["64 GB", "128 GB", "192 GB"]);
  assert.deepEqual(tags.decade, ["2020s"]);
});

test("a machine's year comes from its row, and a year the row doubts stays blank", () => {
  const rows = JSON.parse(readFileSync("data/wishlist.json", "utf8")) as { key: string; year: number | null; notes?: string }[];
  const years = readYears(rows);
  for (const row of rows) assert.equal(yearOf(row.key), years[row.key] ?? null, row.key);
  assert.equal(yearOf("no-such-machine"), null);
  assert.deepEqual(readYears([{ key: "a", year: 1999, notes: "Year not confirmed against a source." }, { key: "b", year: 1999, notes: "Year from memory, not found." }, { key: "c", year: 1999, notes: "" }, { key: "d", year: null }]), { c: 1999 });
  // every decade tag beside a year agrees with it
  for (const [key, year] of Object.entries(years)) {
    const decade = tagsOf(key).decade;
    if (decade) assert.deepEqual(decade, [`${Math.floor(year / 10) * 10}s`], key);
  }
});

test("a sourced release date supplies a missing year unless the row doubts it", () => {
  const model = { key: "x", name: "Thing 2", released: "2011-03-11", factsSources: ["https://en.wikipedia.org/wiki/Thing_2"] };
  assert.deepEqual(readYears([model]), { x: 2011 });
  assert.deepEqual(readYears([{ ...model, year: null }]), { x: 2011 });
  assert.deepEqual(readYears([{ ...model, year: 2011, notes: "Year not confirmed." }]), {});
  assert.deepEqual(readYears([{ ...model, factsSources: ["https://en.wikipedia.org/wiki/Thing"] }]), {});
});

test("the dates stay with the machine that has them, even when two machines share a mesh", () => {
  const rows = JSON.parse(readFileSync("data/wishlist.json", "utf8")) as Parameters<typeof readDates>[0];
  const dates = readDates(rows);
  const blank = { released: null, discontinued: null, lastUpdate: null, supportEnded: null };
  for (const row of rows) assert.deepEqual(datesOf(row.key), { ...blank, ...dates[row.key] }, row.key);
  assert.deepEqual(datesOf("ipad-2"), { released: "2011-03-11", discontinued: "2014-03-18", lastUpdate: "2019-07-22", supportEnded: null });
  assert.deepEqual(datesOf("ipad-mini-2"), { released: "2013-11-12", discontinued: "2017-03-21", lastUpdate: "2026-01-26", supportEnded: null });
  assert.deepEqual(datesOf("ipad-mini-3"), { released: null, discontinued: "2015-09-09", lastUpdate: "2026-01-26", supportEnded: null });
  assert.deepEqual(datesOf("macintosh-iifx"), blank);
  assert.deepEqual(datesOf("toString"), blank);
});

test("a date needs a page, and the last update alone gives no end to support", () => {
  const model = { key: "x", name: "Thing 2", lastUpdate: "2019-07-22", supportEnded: "2020-01-01" };
  assert.deepEqual(readDates([model]), {});
  assert.deepEqual(readDates([{ ...model, factsSources: ["from memory"] }]), {});
  assert.deepEqual(readDates([{ ...model, released: "2011-03-11", factsSources: ["https://en.wikipedia.org/wiki/Thing"] }]), {});
  assert.deepEqual(readDates([{ ...model, released: "2011-03-11", factsSources: ["http://en.wikipedia.org/wiki/Thing"] }]), {});
  const sourced = { ...model, factsSources: ["https://example.org/thing-2"] };
  assert.deepEqual(readDates([{ ...sourced, discontinued: "2014", lastUpdate: "2019-07" }]), {});
  assert.deepEqual(readDates([{ ...sourced, lastUpdate: "2019-02-29" }]), {});
  assert.deepEqual(readDates([{ ...sourced, lastUpdate: "2020-02-29" }]), { x: { lastUpdate: "2020-02-29" } });
  assert.deepEqual(readDates([{ ...sourced, supportSource: "https://en.wikipedia.org/wiki/Thing" }]), { x: { lastUpdate: "2019-07-22" } });
  assert.deepEqual(readDates([{ ...sourced, supportSource: "https://en.wikipedia.org/wiki/Thing_2" }]), { x: { lastUpdate: "2019-07-22", supportEnded: "2020-01-01" } });
});

test("a range can use the year sales ended or the year of the last update", () => {
  const sales = { field: "discontinued", from: 1992, to: 2014 } as const;
  assert.ok(inYears("macintosh-iifx", sales));
  assert.ok(inYears("ipad-2", sales));
  assert.ok(!inYears("ipad-2", { ...sales, to: 2013 }));
  assert.ok(!inYears("pi4", { field: "discontinued", to: 2030 }));
  assert.ok(inYears("pi4", { field: "discontinued" }));
  assert.ok(inYears("ipad-2", { field: "lastUpdate", from: 2019, to: 2019 }));
  assert.ok(!inYears("ipad-2", { field: "supportEnded", to: 2020 }));
  assert.deepEqual(yearSpan(["ipad-2", "macintosh-iifx", "pi4"], "discontinued"), { from: 1992, to: 2014 });
  assert.deepEqual(yearSpan(["ipad-2", "pi4"], "lastUpdate"), { from: 2019, to: 2019 });
  assert.equal(yearSpan(["ipad-2"], "supportEnded"), null);
});

test("a span of years keeps both ends, and unknown years only with no limit", () => {
  const dated = keys.filter((key) => yearOf(key) !== null);
  const blank = keys.find((key) => yearOf(key) === null) as string;
  const upTo2010 = keys.filter((key) => inYears(key, { to: 2010 }));
  assert.ok(upTo2010.length > 100);
  assert.ok(upTo2010.every((key) => (yearOf(key) as number) <= 2010));
  assert.equal(upTo2010.length, dated.filter((key) => (yearOf(key) as number) <= 2010).length);
  const one = dated[0];
  const year = yearOf(one) as number;
  assert.equal(inYears(one, { from: year, to: year }), true);
  assert.equal(inYears(one, { from: year + 1 }), false);
  assert.equal(inYears(one, { to: year - 1 }), false);
  assert.equal(inYears(blank, { from: 1900 }), false);
  assert.equal(inYears(blank, {}), true);
  assert.equal(inYears(blank, { from: null, to: undefined }), true);
  assert.equal(inYears(blank, { from: Number.NaN }), true);
  const span = yearSpan(keys);
  assert.ok(span && span.from < 1980 && span.to >= 2020);
  assert.equal(yearSpan([blank]), null);
});
