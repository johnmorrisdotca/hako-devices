// Reads data/wishlist.json into the catalogue's entries: for a machine with no mesh yet, a key, a name, its shelf, maker and family; for a real machine a built mesh already covers, which mesh. Nothing
// else of the file goes in the package: its sizes and sources stay in data/.
import type { CoveredDevice, PlannedDevice } from "../src/wishlist.ts";
import type { MachineDates } from "../src/tags.ts";
import { isModelPage } from "./tag-rules.ts";
import { type MachineTagRow, readMachineTagIds } from "./machine-tag-rules.ts";

const SHELF_OF_PHASE: Readonly<Record<number, string>> = { 1: "phones", 2: "consoles", 3: "computers", 4: "apple", 5: "microsoft", 7: "raspberry-pi", 8: "tv", 9: "android", 10: "boards", 11: "mini-pcs", 12: "next", 13: "calculators", 14: "music", 15: "laptops", 16: "headsets", 17: "gadgets", 18: "readers", 19: "nas" };

/** The tags of every machine, built ones too, for src/tags.data.ts: the facts that stay facts when the sizes and sources stay in data/. */
export function readTags(data: unknown, colours: Readonly<Record<string, readonly { name: string }[]>> = {}): Record<string, Record<string, readonly string[]>> {
  const tags: Record<string, Record<string, readonly string[]>> = {};
  for (const raw of data as (RawEntry & { tags: Record<string, readonly string[]> })[]) {
    const own = colours[raw.key];
    tags[raw.key] = { maker: [raw.brand], ...raw.tags, ...(own?.length ? { colour: own.map(({ name }) => name) } : {}) };
  }
  return tags;
}

/** A row's notes that say its year is not a sourced release year: one nobody confirmed, one from memory, or the day a maker put a page online. */
const UNSURE_YEAR = /\byear (?:not confirmed|from memory)|year not (?:found|confirmed)|year itself is unconfirmed|treat as unconfirmed|the year is when/i;

/** The release year of every machine that has a sure one, for src/tags.data.ts. A year its own row doubts stays out: a blank, not a guess. */
export function readYears(data: unknown, dates = readDates(data as readonly DateRow[])): Record<string, number> {
  const years: Record<string, number> = {};
  for (const raw of data as { key: string; year?: number | null; notes?: string }[]) {
    if (UNSURE_YEAR.test(raw.notes ?? "")) continue;
    const released = dates[raw.key]?.released;
    if (raw.year) years[raw.key] = raw.year;
    else if (released) years[raw.key] = Number(released.slice(0, 4));
  }
  return years;
}

interface DateRow extends Partial<MachineDates> {
  key: string;
  name: string;
  factsSources?: readonly string[];
  supportSource?: string;
}

export function wholeDate(date: string | null | undefined): date is string {
  if (!date || !/^\d{4}-\d{2}-\d{2}$/.test(date)) return false;
  const day = new Date(date);
  return Number.isFinite(day.getTime()) && day.toISOString().slice(0, 10) === date;
}

const modelPage = (name: string, page: string) => /^https?:\/\/\S+$/.test(page) && isModelPage(name, page);

/** A last update can be followed by another. An end to support needs its own page. */
export function readDates(rows: readonly DateRow[]): Record<string, Partial<MachineDates>> {
  const dates: Record<string, Partial<MachineDates>> = {};
  for (const row of rows) {
    const own: Partial<MachineDates> = {};
    if (row.factsSources?.some((page) => modelPage(row.name, page))) {
      for (const field of ["released", "discontinued", "lastUpdate"] as const) {
        if (wholeDate(row[field])) own[field] = row[field];
      }
    }
    if (wholeDate(row.supportEnded) && row.supportSource && modelPage(row.name, row.supportSource)) {
      own.supportEnded = row.supportEnded;
    }
    if (Object.keys(own).length) dates[row.key] = own;
  }
  return dates;
}

/** The aliases of every machine that has any, for src/aliases.data.ts. */
export function readAliases(data: unknown): Record<string, readonly string[]> {
  const aliases: Record<string, readonly string[]> = {};
  for (const raw of data as { key: string; aliases?: readonly string[] }[]) if (raw.aliases?.length) aliases[raw.key] = raw.aliases;
  return aliases;
}

const ALIAS_FORMAT = /^[a-z0-9]+(-[a-z0-9]+)*$/;

/** What is wrong with the aliases of the list, one line each: an alias that is not lowercase kebab-case ASCII, one that is another machine's key, one that two machines share, or one repeated on a machine. */
export function aliasProblems(data: readonly { key: string; aliases?: readonly string[] }[]): string[] {
  const keys = new Set(data.map((raw) => raw.key));
  const owner = new Map<string, string>();
  const problems: string[] = [];
  for (const { key, aliases = [] } of data) {
    for (const alias of aliases) {
      if (!ALIAS_FORMAT.test(alias)) problems.push(`${key}: "${alias}" is not lowercase kebab-case ASCII`);
      else if (alias === key) problems.push(`${key}: "${alias}" is its own key`);
      else if (keys.has(alias)) problems.push(`${key}: "${alias}" is the key of another machine`);
      else if (owner.has(alias)) problems.push(`${key}: "${alias}" is also an alias of ${owner.get(alias)}`);
      else owner.set(alias, key);
    }
  }
  return problems;
}

interface RawEntry extends MachineTagRow {
  name: string;
  brand: string;
  family: string;
  phase: number;
  status: "planned" | "built";
  notes: string;
}

export function readWishlist(data: unknown, built: ReadonlySet<string>): { planned: PlannedDevice[]; covered: CoveredDevice[] } {
  if (!Array.isArray(data)) throw new Error("data/wishlist.json is not a list of machines");
  const planned: PlannedDevice[] = [];
  const covered: CoveredDevice[] = [];
  for (const raw of data as RawEntry[]) {
    if (built.has(raw.key)) continue;
    const shelf = SHELF_OF_PHASE[raw.phase];
    if (!shelf) throw new Error(`${raw.key} is on no shelf: phase ${raw.phase}`);
    const place = { family: raw.family, shelf, maker: raw.brand, tagIds: readMachineTagIds(raw) };
    if (raw.status === "planned") planned.push({ key: raw.key, name: raw.name, ...place, status: "planned" });
    else {
      const mesh = /Covered by the built mesh ([\w-]+)/.exec(raw.notes)?.[1] ?? raw.formFactorGroup;
      if (!built.has(mesh)) throw new Error(`${raw.key} is built, and its mesh ${mesh} is not in the catalogue`);
      covered.push({ key: raw.key, name: raw.name, ...place, mesh, status: "built" });
    }
  }
  return { planned, covered };
}
