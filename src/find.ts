// Finding a machine by its key or by an alias: "trash-can" and "mac-pro-late-2013" are the same Mac Pro. An alias belongs to one machine and is never another machine's key.
import { ALIAS_DATA } from "./aliases.data.ts";
import { RENAMED_IDS } from "./renamed.ts";
import { catalogue, type CatalogueEntry } from "./status.ts";

let byName: Map<string, CatalogueEntry> | undefined;

/**
 * The other names a machine goes by, lowercase kebab-case.
 *
 * @param key A machine's catalogue key.
 * @returns Its aliases. An empty list for a machine with none and for a key on no list.
 * @example
 * ```ts
 * import { aliasesOf } from "@johnmorrisdotca/hako-devices";
 * console.log(aliasesOf("rpi-zero").includes("raspberry-pi-zero")); // true
 * ```
 */
export const aliasesOf = (key: string): readonly string[] => (Object.hasOwn(ALIAS_DATA, key) ? ALIAS_DATA[key] : undefined) ?? [];

/**
 * The machine a key or an alias names, or `undefined`. The text is lowercased and spaces, underscores and the like become hyphens, so "Trash Can" finds "trash-can". A key wins over an alias, though no alias is a key.
 *
 * @param keyOrAlias A catalogue key or an alias, in any case, with spaces or hyphens.
 * @returns The machine, or `undefined` when nothing goes by that name.
 * @example
 * ```ts
 * import { findMachine } from "@johnmorrisdotca/hako-devices";
 * console.log(findMachine("Trash Can")?.key); // mac-pro-late-2013
 * ```
 */
export function findMachine(keyOrAlias: string): CatalogueEntry | undefined {
  if (!byName) {
    byName = new Map();
    const entries = catalogue();
    for (const entry of entries) byName.set(entry.key, entry);
    for (const entry of entries) for (const alias of aliasesOf(entry.key)) byName.set(alias, entry);
    for (const [old, now] of Object.entries(RENAMED_IDS)) byName.set(old, byName.get(now)!);
  }
  return byName.get(keyOrAlias.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, ""));
}
