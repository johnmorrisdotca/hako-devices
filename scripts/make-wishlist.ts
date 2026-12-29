// Writes src/wishlist.data.ts and the other src/*.data.ts tables from data/wishlist.json. Run it when the list changes (`pnpm wishlist`); a test keeps the two equal. The JSON is read, never edited here.
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { DEVICES } from "../src/catalogue.ts";
import { colourProblems, type ColourListRow, type ColourRow, colourTable, readColours } from "./colour-rules.ts";
import type { MachineTagId } from "../src/machine-tags.ts";
import { type MachineTagRow, readMachineTagIds } from "./machine-tag-rules.ts";
import { tagProblems, type TagRow } from "./tag-rules.ts";
import { aliasProblems, readAliases, readDates, readTags, readWishlist, readYears } from "./wishlist-read.ts";

interface Raw extends MachineTagRow {
  name: string;
  brand: string;
  family: string;
  year: number | null;
  dimensionsMm: number[] | null;
  phase: number;
  status: string;
}

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const data = JSON.parse(readFileSync(join(root, "data", "wishlist.json"), "utf8")) as Raw[];
const problems = aliasProblems(data as { key: string; aliases?: string[] }[]);
if (problems.length) throw new Error(`aliases in data/wishlist.json:\n${problems.join("\n")}`);
const tagIssues = tagProblems(data as unknown as TagRow[]);
if (tagIssues.length) throw new Error(`tags in data/wishlist.json:\n${tagIssues.slice(0, 40).join("\n")}${tagIssues.length > 40 ? `\n... and ${tagIssues.length - 40} more` : ""}`);
const colourRows = JSON.parse(readFileSync(join(root, "data", "colours.json"), "utf8")) as ColourRow[];
const colourList = data as unknown as ColourListRow[];
const colourIssues = colourProblems(colourRows, colourList, new Set(DEVICES.map((device) => device.key)));
if (colourIssues.length) throw new Error(`colours in data/colours.json:\n${colourIssues.slice(0, 40).join("\n")}${colourIssues.length > 40 ? `\n... and ${colourIssues.length - 40} more` : ""}`);
const colours = readColours(colourRows, colourList);
const drawnKeys = new Set(DEVICES.map((device) => device.key));
const { planned, covered } = readWishlist(data, drawnKeys);
const datesByKey = readDates(data);
// Share each distinct tag list. Typed references keep the large row arrays simple to type-check.
const tagSets = new Map<string, number>();
function tagSet(ids: readonly MachineTagId[]): string {
  const json = JSON.stringify(ids);
  if (!tagSets.has(json)) tagSets.set(json, tagSets.size);
  return `TAG_SETS[${tagSets.get(json)}]`;
}
const entryLines = (list: readonly { tagIds: readonly MachineTagId[] }[]) =>
  list.map(({ tagIds, ...entry }) => `  ${JSON.stringify(entry).slice(0, -1)},"tagIds":${tagSet(tagIds)}},`).join("\n");
const drawnLines = data.filter((row) => drawnKeys.has(row.key)).map((row) => `  ${JSON.stringify(row.key)}: ${tagSet(readMachineTagIds(row))},`).join("\n");
const coveredLines = entryLines(covered);
const plannedLines = entryLines(planned);
writeFileSync(
  join(root, "src", "wishlist.data.ts"),
  `// The list of machines, from data/wishlist.json by scripts/make-wishlist.ts: names and kind tags. Those with no mesh yet show under one "Coming soon" picture; a real machine a built mesh
// covers shows that mesh. Do not edit: run \`pnpm wishlist\`.
import type { MachineTagId } from "./machine-tags.ts";
import type { CoveredDevice, PlannedDevice } from "./wishlist.ts";

const TAG_SETS: readonly (readonly MachineTagId[])[] = [
${[...tagSets.keys()].map((json) => `  ${json},`).join("\n")}
];

export const DRAWN_TAG_IDS: Readonly<Record<string, readonly MachineTagId[]>> = {
${drawnLines}
};

/**
 * The real machines that a built mesh draws.
 *
 * @example
 * \`\`\`ts
 * import { COVERED } from "@johnmorrisdotca/hako-devices";
 * console.log(COVERED.every((machine) => machine.status === "built")); // true
 * \`\`\`
 */
export const COVERED: readonly CoveredDevice[] = [
${coveredLines}
];

/**
 * The machines still to be drawn. Each has a name and a family, and no shape.
 *
 * @example
 * \`\`\`ts
 * import { PLANNED } from "@johnmorrisdotca/hako-devices";
 * console.log(PLANNED.every((machine) => machine.status === "planned")); // true
 * \`\`\`
 */
export const PLANNED: readonly PlannedDevice[] = [
${plannedLines}
];
`,
);
writeFileSync(
  join(root, "src", "tags.data.ts"),
  `// Every machine's tags, from data/wishlist.json by scripts/make-wishlist.ts. Do not edit: run \`pnpm wishlist\`.
export const TAG_DATA: Readonly<Record<string, Readonly<Partial<Record<string, readonly string[]>>>>> = {
${Object.entries(readTags(data, colours)).map(([key, tags]) => `  ${JSON.stringify(key)}: ${JSON.stringify(tags)},`).join("\n")}
};

/** The year each machine came out. A machine with no sure year is not here. */
export const YEAR_DATA: Readonly<Record<string, number>> = {
${Object.entries(readYears(data, datesByKey)).map(([key, year]) => `  ${JSON.stringify(key)}: ${year},`).join("\n")}
};

/** Whole dates with a source on the machine's row. */
export const DATE_DATA: Readonly<Record<string, Partial<Record<"released" | "discontinued" | "lastUpdate" | "supportEnded", string>>>> = {
${Object.entries(datesByKey).map(([key, dates]) => `  ${JSON.stringify(key)}: ${JSON.stringify(dates)},`).join("\n")}
};

/** The product line of each drawn device ("Power Mac", "iPhone"), as the list gives it. A machine the list only covers or plans has its line on its row in wishlist.data.ts. */
export const LINE_DATA: Readonly<Record<string, string>> = {
${data.filter((entry) => drawnKeys.has(entry.key)).map((entry) => `  ${JSON.stringify(entry.key)}: ${JSON.stringify(entry.family)},`).join("\n")}
};
`,
);

const colourData = colourTable(colours);
writeFileSync(
  join(root, "src", "colours.data.ts"),
  `// Every machine's colours and the pages that say so, from data/colours.json and data/wishlist.json by scripts/make-wishlist.ts. Do not edit: run \`pnpm wishlist\`.
export const COLOUR_PAGES: readonly string[] = [
${colourData.pages.map((page) => `  ${JSON.stringify(page)},`).join("\n")}
];

export const COLOUR_DATA: Readonly<Record<string, readonly { name: string; pages: readonly number[]; swatch?: string; swatchPage?: number; drawing?: string }[]>> = {
${Object.entries(colourData.data).map(([key, entries]) => `  ${JSON.stringify(key)}: ${JSON.stringify(entries)},`).join("\n")}
};
`,
);

writeFileSync(
  join(root, "src", "aliases.data.ts"),
  `// Every machine's aliases, from data/wishlist.json by scripts/make-wishlist.ts. Do not edit: run \`pnpm wishlist\`.
export const ALIAS_DATA: Readonly<Record<string, readonly string[]>> = {
${Object.entries(readAliases(data)).map(([key, aliases]) => `  ${JSON.stringify(key)}: ${JSON.stringify(aliases)},`).join("\n")}
};
`,
);

// docs/wishlist.md: the counts, and the machines by phase. The words around them are written by hand.
const PHASES: Readonly<Record<number, string>> = { 1: "Retro phones and PDAs", 2: "Game consoles", 3: "Retro home computers", 4: "Apple", 5: "Microsoft", 6: "What is built today", 7: "Raspberry Pi", 8: "TV sticks and boxes", 9: "Android phones and tablets", 10: "Other small boards", 11: "Mini PCs", 12: "NeXT", 13: "Calculators", 14: "Personal music", 15: "Laptops", 16: "Headsets", 17: "Other gadgets", 18: "E-readers", 19: "NAS" };
const builtGroups = new Set(data.filter((entry) => entry.status === "built").map((entry) => entry.formFactorGroup));
const shapes = (rows: readonly Raw[]) => new Set(rows.filter((entry) => entry.status === "planned" && !builtGroups.has(entry.formFactorGroup)).map((entry) => entry.formFactorGroup)).size;
const sized = (rows: readonly Raw[]) => rows.filter((entry) => entry.dimensionsMm).length;
const groupBy = <K,>(rows: readonly Raw[], by: (entry: Raw) => K) => {
  const found = new Map<K, Raw[]>();
  for (const entry of rows) found.set(by(entry), [...(found.get(by(entry)) ?? []), entry]);
  return found;
};
const phases = Object.keys(PHASES).map(Number);
const of = (phase: number) => data.filter((entry) => entry.phase === phase);
const countLines = ["## Counts", "", "| Phase | Group | Machines | Shapes to build | With a sourced size |", "|---|---|---:|---:|---:|"];
for (const phase of phases) {
  countLines.push(`| **${phase}** | **${PHASES[phase]}** | **${of(phase).length}** | **${shapes(of(phase))}** | **${sized(of(phase))}** |`);
  const rows = [...groupBy(of(phase), (entry) => ([1, 2, 3].includes(phase) ? entry.brand : entry.family))].sort((a, b) => b[1].length - a[1].length);
  for (const [name, list] of rows) countLines.push(`|  | ${name} | ${list.length} | ${shapes(list)} | ${sized(list)} |`);
}
countLines.push(`|  | **Total** | **${data.length}** | **${shapes(data)}** | **${sized(data)}** |`);
const machineLines = ["## The machines", ""];
for (const phase of phases) {
  machineLines.push(`### Phase ${phase}: ${PHASES[phase]} (${of(phase).length} machines, ${shapes(of(phase))} shapes to build)`, "");
  const rows = [...groupBy(of(phase), (entry) => `${entry.brand}|${entry.family}`)].sort(([a], [b]) => (a < b ? -1 : 1));
  for (const [id, list] of rows) {
    const [brand, family] = id.split("|");
    machineLines.push(`**${family.includes(brand) || [4, 5, 6, 7, 11].includes(phase) ? family : `${brand} ${family}`}** (${list.length} machines, ${shapes(list)} shapes)`, "");
    const named = [...list].sort((a, b) => (a.year ?? 9999) - (b.year ?? 9999) || (a.name < b.name ? -1 : 1)).map((entry) => {
      const dated = entry.year && !entry.name.includes(String(entry.year)) ? `${entry.name} (${entry.year})` : entry.name;
      return entry.status === "built" ? `${dated} *built*` : dated;
    });
    machineLines.push(`${named.join(", ")}.`, "");
  }
}
const docPath = join(root, "docs", "wishlist.md");
const doc = readFileSync(docPath, "utf8");
const built = data.filter((entry) => entry.status === "built").length;
writeFileSync(
  docPath,
  doc
    .replace(/\*\*\d+ machines\. \d+ distinct shapes still to build\. \d+ entries are already built(.*?) \d+ entries have a sourced size; the other \d+ are/s, (_all, words: string) => `**${data.length} machines. ${shapes(data)} distinct shapes still to build. ${built} entries are already built${words} ${sized(data)} entries have a sourced size; the other ${data.length - sized(data)} are`)
    .replace(/the \d+ devices in this package/, `the ${DEVICES.length} devices in this package`)
    .replace(/## Counts\n.*?(?=\nA shape shared across two rows)/s, countLines.join("\n") + "\n")
    .replace(/## The machines\n.*$/s, machineLines.join("\n")),
);
console.log(`wishlist: ${planned.length} planned, ${covered.length} covered by a built mesh`);
