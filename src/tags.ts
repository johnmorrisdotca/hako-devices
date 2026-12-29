// Every machine's tags, and the filters they make: `@johnmorrisdotca/hako-devices/tags`. Within one facet a machine needs any of the values picked; across facets, all of them. The table is its own
// entry point because it is large, and a page that only draws a device never loads it.
import { deviceByKey } from "./catalogue.ts";
import { findMachine } from "./find.ts";
import { machineSearchText, searchRows } from "./machine-search.ts";
import type { MachineTagId } from "./machine-tags.ts";
import { catalogue, type CatalogueEntry } from "./status.ts";
import * as tables from "./tags.data.ts";

const { LINE_DATA, TAG_DATA, YEAR_DATA } = tables;

export { type MachineTag, type MachineTagId, TAGS } from "./machine-tags.ts";

/**
 * The facts a machine can be filtered by, with their titles.
 *
 * @example
 * ```ts
 * import { FACETS } from "@johnmorrisdotca/hako-devices/tags";
 * console.log(FACETS[0].id, FACETS[0].title); // maker Brand
 * ```
 */
export const FACETS = [
  { id: "maker", title: "Brand" },
  { id: "type", title: "Type" },
  { id: "decade", title: "Decade" },
  { id: "discontinued", title: "Discontinued" },
  { id: "cpuMaker", title: "CPU maker" },
  { id: "cpu", title: "CPU" },
  { id: "cores", title: "Cores" },
  { id: "ram", title: "Memory" },
  { id: "os", title: "Operating system" },
  { id: "screen", title: "Screen" },
  { id: "ports", title: "Ports" },
  { id: "wireless", title: "Wireless" },
  { id: "weight", title: "Weight" },
  { id: "colour", title: "Colour" },
  { id: "generation", title: "Generation" },
  { id: "parts", title: "Parts" },
] as const;

/**
 * The id of a sourced or derived fact.
 *
 * @example
 * ```ts
 * import type { FacetId } from "@johnmorrisdotca/hako-devices/tags";
 * const facet: FacetId = "cpu";
 * console.log(facet); // cpu
 * ```
 */
export type FacetId = (typeof FACETS)[number]["id"];
/**
 * A machine's values by facet. A fact nobody has sourced is absent.
 *
 * @example
 * ```ts
 * import { tagsOf, type Tags } from "@johnmorrisdotca/hako-devices/tags";
 * const tags: Tags = tagsOf("pi4");
 * console.log(tags.cpu?.join()); // Cortex-A72
 * ```
 */
export type Tags = Partial<Record<FacetId, readonly string[]>>;
/**
 * The sourced facets and the derived machine kinds available in the picker.
 *
 * @example
 * ```ts
 * import { FILTER_FACETS } from "@johnmorrisdotca/hako-devices/tags";
 * console.log(FILTER_FACETS.at(-1)?.title); // Device kind
 * ```
 */
export const FILTER_FACETS = [...FACETS, { id: "tag", title: "Device kind" }] as const;

/**
 * A facet of the picker: one of `FACETS`, or `"tag"` for the kind of machine.
 *
 * @example
 * ```ts
 * import type { FilterFacetId } from "@johnmorrisdotca/hako-devices/tags";
 * const facet: FilterFacetId = "tag";
 * console.log(facet); // tag
 * ```
 */
export type FilterFacetId = (typeof FILTER_FACETS)[number]["id"];
/**
 * The values picked in each facet.
 *
 * @example
 * ```ts
 * import { matchesPicks, type Picks } from "@johnmorrisdotca/hako-devices/tags";
 * const picks: Picks = { maker: ["Raspberry Pi"], tag: ["single-board-computer"] };
 * console.log(matchesPicks("pi4", picks)); // true
 * ```
 */
export type Picks = Partial<Record<FilterFacetId, readonly string[]>>;

/**
 * What `findMachines` filters by. `tag` takes one kind or several.
 *
 * @example
 * ```ts
 * import { findMachines, type MachineSearchPicks } from "@johnmorrisdotca/hako-devices/tags";
 * const picks: MachineSearchPicks = { tag: "laptop", maker: ["Apple"] };
 * console.log(findMachines("", picks).length > 0); // true
 * ```
 */
export type MachineSearchPicks = Tags & { tag?: MachineTagId | readonly MachineTagId[] };

const PART_WORDS: readonly [keyof NonNullable<ReturnType<typeof deviceByKey>>["parts"], string][] = [
  ["case", "Case"],
  ["hat", "Hat"],
  ["screen", "Screen"],
  ["cooler", "Cooler"],
];

/**
 * What a machine is tagged with. A fact with no source is simply absent. A built device also says its ports and parts.
 *
 * @param key A machine's catalogue key.
 * @returns Its values by facet. A built device also lists its ports and parts. An empty object when nothing is known.
 * @example
 * ```ts
 * import { tagsOf } from "@johnmorrisdotca/hako-devices/tags";
 * console.log(tagsOf("pi4").maker?.join()); // Raspberry Pi
 * ```
 */
export function tagsOf(key: string): Tags {
  const tags: Tags = (Object.hasOwn(TAG_DATA, key) ? TAG_DATA[key] : undefined) ?? {};
  const device = deviceByKey(key);
  if (!device) return tags;
  const ports = [...new Set(device.ports.map((port) => port.kind))];
  const parts = PART_WORDS.filter(([field]) => device.parts[field]).map(([, word]) => word);
  return { ...tags, ...(ports.length ? { ports } : {}), ...(parts.length ? { parts } : {}) };
}

/**
 * The machine-kind IDs for a key or alias, with broader tags included.
 *
 * @param key A key or an alias.
 * @returns The kinds of the machine, or an empty list for a name on no list.
 * @example
 * ```ts
 * import { tagIdsOf } from "@johnmorrisdotca/hako-devices/tags";
 * console.log(tagIdsOf("pi4").join()); // computer,single-board-computer
 * ```
 */
export const tagIdsOf = (key: string): readonly MachineTagId[] => findMachine(key)?.tagIds ?? [];

function filterValues(key: string): Picks {
  return { ...tagsOf(key), tag: tagIdsOf(key) };
}

const passes = (values: Picks, picks: Picks, skip?: FilterFacetId): boolean =>
  FILTER_FACETS.every(({ id }) => {
    const wanted = picks[id];
    if (id === skip || !wanted?.length) return true;
    return wanted.some((value) => values[id]?.includes(value));
  });

/**
 * Whether a machine has what was picked.
 *
 * @param key A machine's catalogue key.
 * @param picks The values picked. Any value of a facet will do, and every picked facet must pass.
 * @returns Whether the machine passes.
 * @example
 * ```ts
 * import { matchesPicks } from "@johnmorrisdotca/hako-devices/tags";
 * console.log(matchesPicks("pi4", { maker: ["Apple"] })); // false
 * ```
 */
export const matchesPicks = (key: string, picks: Picks): boolean => passes(filterValues(key), picks);

/**
 * How many of these machines each value would show, given what is picked in the other facets, so a facet's own choices stay on offer.
 *
 * @param keys The machines to count.
 * @param picks What is picked now. A facet's own picks are ignored when counting it.
 * @returns For each facet, how many machines have each value.
 * @example
 * ```ts
 * import { facetCounts } from "@johnmorrisdotca/hako-devices/tags";
 * console.log(facetCounts(["pi4", "pi5", "mac-studio"], {}).maker.get("Raspberry Pi")); // 2
 * ```
 */
export function facetCounts(keys: readonly string[], picks: Picks): Record<FilterFacetId, Map<string, number>> {
  const counts = Object.fromEntries(FILTER_FACETS.map(({ id }) => [id, new Map<string, number>()])) as Record<FilterFacetId, Map<string, number>>;
  for (const key of new Set(keys)) {
    const values = filterValues(key);
    for (const { id } of FILTER_FACETS) {
      if (!passes(values, picks, id)) continue;
      for (const value of values[id] ?? []) counts[id].set(value, (counts[id].get(value) ?? 0) + 1);
    }
  }
  return counts;
}

function searchIndex() {
  return catalogue().map((entry) => ({
    entry,
    key: entry.key,
    family: `${TAG_DATA[entry.key]?.maker?.[0] ?? ""}/${"shelf" in entry ? entry.family : lineOf(entry.key) ?? entry.key}`,
    ...machineSearchText(entry.name, entry.key, entry.tagIds),
  }));
}
let machineIndex: ReturnType<typeof searchIndex> | undefined;

/**
 * Find built and planned machines by name, key, alias or a kind in any of the
 * catalogue's languages. A blank query browses the catalogue. Picks match any
 * value within a facet and all picked facets.
 *
 * @param text What was typed: a name, a key, an alias or a kind of machine. Blank browses the list.
 * @param options The picks to filter by: facets, and `tag` for the kind.
 * @returns The matches, exact names first.
 * @example
 * ```ts
 * import { findMachines } from "@johnmorrisdotca/hako-devices/tags";
 * console.log(findMachines("trash can")[0].key); // mac-pro-late-2013
 * ```
 */
export function findMachines(text = "", { tag, ...facts }: MachineSearchPicks = {}): CatalogueEntry[] {
  const picks: Picks = typeof tag === "string" ? { ...facts, tag: [tag] } : { ...facts, tag };
  machineIndex ??= searchIndex();
  const rows = Object.values(picks).some((values) => values?.length)
    ? machineIndex.filter(({ key }) => matchesPicks(key, picks))
    : machineIndex;
  return searchRows(rows, text).map(({ entry }) => entry);
}

/**
 * The product line of a drawn device, such as "Power Mac" or "iPhone", or null for a key that is not a drawn device. The other machines carry theirs on their row of the list (`headingOf`).
 *
 * @param key A drawn device's key.
 * @returns Its product line, or `null` for a key that is not a drawn device.
 * @example
 * ```ts
 * import { lineOf } from "@johnmorrisdotca/hako-devices/tags";
 * console.log(lineOf("pi4"), lineOf("nothing")); // Raspberry Pi null
 * ```
 */
export const lineOf = (key: string): string | null => (Object.hasOwn(LINE_DATA, key) ? LINE_DATA[key] : undefined) ?? null;

/**
 * Whole dates in YYYY-MM-DD form. A missing date is null.
 *
 * @example
 * ```ts
 * import { datesOf, type MachineDates } from "@johnmorrisdotca/hako-devices/tags";
 * const dates: MachineDates = datesOf("ipad-2");
 * console.log(dates.discontinued); // 2014-03-18
 * ```
 */
export interface MachineDates {
  released: string | null;
  discontinued: string | null;
  lastUpdate: string | null;
  supportEnded: string | null;
}

/**
 * The dates recorded for this model. The last update is the latest one on record.
 * Only a source that gives an end to updates can set supportEnded.
 *
 * @param key A machine's catalogue key.
 * @returns Whole dates, with null for each unknown date.
 * @example
 * ```ts
 * import { datesOf } from "@johnmorrisdotca/hako-devices/tags";
 * console.log(datesOf("ipad-2").lastUpdate); // 2019-07-22
 * ```
 */
export function datesOf(key: string): MachineDates {
  const dates = Object.hasOwn(tables.DATE_DATA, key) ? tables.DATE_DATA[key] : undefined;
  return {
    released: dates?.released ?? null,
    discontinued: dates?.discontinued ?? null,
    lastUpdate: dates?.lastUpdate ?? null,
    supportEnded: dates?.supportEnded ?? null,
  };
}

/**
 * Which event to look for in a range of years.
 *
 * @example
 * ```ts
 * import type { YearField } from "@johnmorrisdotca/hako-devices/tags";
 * const field: YearField = "discontinued";
 * ```
 */
export type YearField = keyof MachineDates;

/**
 * The year a machine came out, or null where no sure year is known.
 *
 * @param key A machine's catalogue key.
 * @returns The year it came out, or `null` where no sure year is known.
 * @example
 * ```ts
 * import { yearOf } from "@johnmorrisdotca/hako-devices/tags";
 * console.log(yearOf("pi4"), yearOf("nothing")); // 2019 null
 * ```
 */
export const yearOf = (key: string): number | null => (Object.hasOwn(YEAR_DATA, key) ? YEAR_DATA[key] : undefined) ?? null;

function eventYear(key: string, field: YearField = "released"): number | null {
  if (field === "released") return yearOf(key);
  const date = datesOf(key)[field];
  if (date) return Number(date.slice(0, 4));
  if (field !== "discontinued") return null;
  const years = Object.hasOwn(TAG_DATA, key) ? TAG_DATA[key].discontinued : undefined;
  return years?.length === 1 ? Number(years[0]) : null;
}

/**
 * A span of years, both ends included. Leave an end out for no limit on that side.
 *
 * @example
 * ```ts
 * import { inYears, type YearRange } from "@johnmorrisdotca/hako-devices/tags";
 * const range: YearRange = { from: 2019, to: 2020 };
 * console.log(inYears("pi4", range)); // true
 * ```
 */
export interface YearRange {
  field?: YearField;
  from?: number | null;
  to?: number | null;
}

const limit = (year: number | null | undefined): number | null => (typeof year === "number" && Number.isFinite(year) ? year : null);

/**
 * Whether the chosen event fell in these years. With no limit, every machine passes.
 *
 * @param key A machine's catalogue key.
 * @param options The event (release by default) and the first and last year, both included. Either year may be left out.
 * @returns Whether the event fell in the range. With a limit set, a machine of unknown year does not pass.
 * @example
 * ```ts
 * import { inYears } from "@johnmorrisdotca/hako-devices/tags";
 * console.log(inYears("pi4", { from: 2020 })); // false
 * ```
 */
export function inYears(key: string, { field, from, to }: YearRange): boolean {
  const start = limit(from);
  const end = limit(to);
  if (start === null && end === null) return true;
  const year = eventYear(key, field);
  return year !== null && (start === null || year >= start) && (end === null || year <= end);
}

/**
 * The first and last year among these machines, or null when none has a year.
 *
 * @param keys The machines to look at.
 * @param field The event to look for. Defaults to release.
 * @returns The first and last year among them, or `null` when none has a year.
 * @example
 * ```ts
 * import { yearSpan } from "@johnmorrisdotca/hako-devices/tags";
 * console.log(JSON.stringify(yearSpan(["pi4", "pi5"]))); // {"from":2019,"to":2023}
 * console.log(yearSpan([])); // null
 * ```
 */
export function yearSpan(keys: readonly string[], field: YearField = "released"): { from: number; to: number } | null {
  const years = keys.map((key) => eventYear(key, field)).filter((year): year is number => year !== null);
  return years.length ? { from: Math.min(...years), to: Math.max(...years) } : null;
}

const WEIGHTS: readonly string[] = ["Under 1 kg", "1 to 3 kg", "3 to 10 kg", "Over 10 kg"];
const BYTES: Readonly<Record<string, number>> = { KB: 1e3, MB: 1e6, GB: 1e9, TB: 1e12 };
const sizeOf = (value: string): number => {
  const [amount, unit] = value.split(" ");
  return Number(amount) * (BYTES[unit] ?? 1);
};

/**
 * A facet's values in the order a reader expects: sizes and years as numbers, the rest with the commonest first.
 *
 * @param facet Which facet the values belong to.
 * @param counts Each value with its number of machines, as `facetCounts` gives it.
 * @returns The values in reading order: sizes, weights and years from small to large, others commonest first.
 * @example
 * ```ts
 * import { facetOrder } from "@johnmorrisdotca/hako-devices/tags";
 * console.log(facetOrder("ram", new Map([["1 GB", 1], ["512 MB", 2]])).join()); // 512 MB,1 GB
 * ```
 */
export function facetOrder(facet: FilterFacetId, counts: ReadonlyMap<string, number>): string[] {
  const values = [...counts.keys()];
  if (facet === "ram") return values.sort((a, b) => sizeOf(a) - sizeOf(b));
  if (facet === "weight") return values.sort((a, b) => WEIGHTS.indexOf(a) - WEIGHTS.indexOf(b));
  if (facet === "decade" || facet === "discontinued" || facet === "cores" || facet === "screen" || facet === "generation") return values.sort((a, b) => parseFloat(a) - parseFloat(b));
  return values.sort((a, b) => (counts.get(b) ?? 0) - (counts.get(a) ?? 0) || a.localeCompare(b, "en", { numeric: true }));
}
