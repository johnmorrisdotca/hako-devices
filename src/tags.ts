// Every machine's tags, and the filters they make: `@johnmorrisdotca/hako-devices/tags`. Within one facet a machine needs any of the values picked; across facets, all of them. The table is its own
// entry point because it is large, and a page that only draws a device never loads it.
import { deviceByKey } from "./catalogue.ts";
import { findMachine } from "./find.ts";
import { machineSearchText, searchRows } from "./machine-search.ts";
import type { MachineTagId } from "./machine-tags.ts";
import { catalogue, type CatalogueEntry } from "./status.ts";
import { LINE_DATA, TAG_DATA, YEAR_DATA } from "./tags.data.ts";

export { type MachineTag, type MachineTagId, TAGS } from "./machine-tags.ts";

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

export type FacetId = (typeof FACETS)[number]["id"];
export type Tags = Partial<Record<FacetId, readonly string[]>>;
/** The sourced facets and the derived machine kinds available in the picker. */
export const FILTER_FACETS = [...FACETS, { id: "tag", title: "Device kind" }] as const;

export type FilterFacetId = (typeof FILTER_FACETS)[number]["id"];
export type Picks = Partial<Record<FilterFacetId, readonly string[]>>;

export type MachineSearchPicks = Tags & { tag?: MachineTagId | readonly MachineTagId[] };

const PART_WORDS: readonly [keyof NonNullable<ReturnType<typeof deviceByKey>>["parts"], string][] = [
  ["case", "Case"],
  ["hat", "Hat"],
  ["screen", "Screen"],
  ["cooler", "Cooler"],
];

/** What a machine is tagged with. A fact with no source is simply absent. A built device also says its ports and parts. */
export function tagsOf(key: string): Tags {
  const tags: Tags = TAG_DATA[key] ?? {};
  const device = deviceByKey(key);
  if (!device) return tags;
  const ports = [...new Set(device.ports.map((port) => port.kind))];
  const parts = PART_WORDS.filter(([field]) => device.parts[field]).map(([, word]) => word);
  return { ...tags, ...(ports.length ? { ports } : {}), ...(parts.length ? { parts } : {}) };
}

/** The machine-kind IDs for a key or alias, with broader tags included. */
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

/** Whether a machine has what was picked. */
export const matchesPicks = (key: string, picks: Picks): boolean => passes(filterValues(key), picks);

/** How many of these machines each value would show, given what is picked in the other facets, so a facet's own choices stay on offer. */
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

/** Find built and planned machines by name, key, alias or a kind in any of the
 * catalogue's languages. A blank query browses the catalogue. Picks match any
 * value within a facet and all picked facets. */
export function findMachines(text = "", { tag, ...facts }: MachineSearchPicks = {}): CatalogueEntry[] {
  const picks: Picks = typeof tag === "string" ? { ...facts, tag: [tag] } : { ...facts, tag };
  machineIndex ??= searchIndex();
  const rows = Object.values(picks).some((values) => values?.length)
    ? machineIndex.filter(({ key }) => matchesPicks(key, picks))
    : machineIndex;
  return searchRows(rows, text).map(({ entry }) => entry);
}

/** The product line of a drawn device, such as "Power Mac" or "iPhone", or null for a key that is not a drawn device. The other machines carry theirs on their row of the list (`headingOf`). */
export const lineOf = (key: string): string | null => LINE_DATA[key] ?? null;

/** The year a machine came out, or null where no sure year is known. */
export const yearOf = (key: string): number | null => YEAR_DATA[key] ?? null;

/** A span of years, both ends included. Leave an end out for no limit on that side. */
export interface YearRange {
  from?: number | null;
  to?: number | null;
}

const limit = (year: number | null | undefined): number | null => (typeof year === "number" && Number.isFinite(year) ? year : null);

/** Whether a machine came out in these years. With a limit set, a machine of unknown year is left out, because nothing says it belongs; with no limit, every machine passes. */
export function inYears(key: string, { from, to }: YearRange): boolean {
  const start = limit(from);
  const end = limit(to);
  if (start === null && end === null) return true;
  const year = yearOf(key);
  return year !== null && (start === null || year >= start) && (end === null || year <= end);
}

/** The first and last year among these machines, or null when none has a year. */
export function yearSpan(keys: readonly string[]): { from: number; to: number } | null {
  const years = keys.map(yearOf).filter((year): year is number => year !== null);
  return years.length ? { from: Math.min(...years), to: Math.max(...years) } : null;
}

const WEIGHTS: readonly string[] = ["Under 1 kg", "1 to 3 kg", "3 to 10 kg", "Over 10 kg"];
const BYTES: Readonly<Record<string, number>> = { KB: 1e3, MB: 1e6, GB: 1e9, TB: 1e12 };
const sizeOf = (value: string): number => {
  const [amount, unit] = value.split(" ");
  return Number(amount) * (BYTES[unit] ?? 1);
};

/** A facet's values in the order a reader expects: sizes and years as numbers, the rest with the commonest first. */
export function facetOrder(facet: FilterFacetId, counts: ReadonlyMap<string, number>): string[] {
  const values = [...counts.keys()];
  if (facet === "ram") return values.sort((a, b) => sizeOf(a) - sizeOf(b));
  if (facet === "weight") return values.sort((a, b) => WEIGHTS.indexOf(a) - WEIGHTS.indexOf(b));
  if (facet === "decade" || facet === "discontinued" || facet === "cores" || facet === "screen" || facet === "generation") return values.sort((a, b) => parseFloat(a) - parseFloat(b));
  return values.sort((a, b) => (counts.get(b) ?? 0) - (counts.get(a) ?? 0) || a.localeCompare(b, "en", { numeric: true }));
}
