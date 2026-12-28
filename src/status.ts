// Built or planned: the catalogue with the list beside it. A planned machine has a name and a family, and no shape. A real machine a built mesh covers is built, and draws that mesh.
import { DEVICES, deviceByKey, type Device } from "./catalogue.ts";
import { COVERED, type CoveredDevice, PLANNED, type PlannedDevice } from "./wishlist.ts";

/**
 * Any machine of the catalogue: built, covered by a built mesh, or planned.
 *
 * @example
 * ```ts
 * import { findMachine, type CatalogueEntry } from "@johnmorrisdotca/hako-devices";
 * const entry: CatalogueEntry | undefined = findMachine("pi4");
 * console.log(entry?.status); // built
 * ```
 */
export type CatalogueEntry = Device | CoveredDevice | PlannedDevice;

/**
 * The list's shelves, in the order the gallery shows them. Each holds families, named by `headingOf`.
 *
 * @example
 * ```ts
 * import { SHELVES } from "@johnmorrisdotca/hako-devices";
 * console.log(SHELVES[0].title); // Apple
 * ```
 */
export const SHELVES: readonly { id: string; title: string }[] = [
  { id: "apple", title: "Apple" },
  { id: "next", title: "NeXT: every model" },
  { id: "microsoft", title: "Microsoft" },
  { id: "raspberry-pi", title: "Raspberry Pi" },
  { id: "android", title: "Android phones and tablets" },
  { id: "tv", title: "TV sticks and boxes" },
  { id: "boards", title: "Other small boards" },
  { id: "mini-pcs", title: "Mini PCs" },
  { id: "consoles", title: "Game consoles" },
  { id: "phones", title: "Retro phones and PDAs" },
  { id: "computers", title: "Retro home computers" },
  { id: "calculators", title: "Calculators" },
  { id: "music", title: "Personal music" },
  { id: "readers", title: "E-readers" },
  { id: "headsets", title: "Headsets" },
  { id: "laptops", title: "Laptops" },
  { id: "gadgets", title: "Other gadgets" },
  { id: "nas", title: "NAS boxes" },
];

/**
 * A family's name on its shelf: "Nintendo DS", "Ericsson T series". A shelf with one maker, or a family that names its maker, needs no more.
 *
 * @param options The machine's `shelf`, `maker` and `family`.
 * @returns The family's name on its shelf, with the maker in front where the shelf holds several makers.
 * @example
 * ```ts
 * import { headingOf } from "@johnmorrisdotca/hako-devices";
 * console.log(headingOf({ shelf: "consoles", maker: "Nintendo", family: "DS" })); // Nintendo DS
 * ```
 */
export function headingOf({ shelf, maker, family }: Pick<CoveredDevice | PlannedDevice, "shelf" | "maker" | "family">): string {
  return shelf === "apple" || shelf === "next" || shelf === "microsoft" || shelf === "raspberry-pi" || family.includes(maker) ? family : `${maker} ${family}`;
}

/**
 * Every machine: the built ones, the real machines they cover, then those still to come.
 *
 * @returns The built devices, then the covered machines, then the planned ones.
 * @example
 * ```ts
 * import { catalogue, catalogueCounts } from "@johnmorrisdotca/hako-devices";
 * console.log(catalogue().length === catalogueCounts().total); // true
 * ```
 */
export const catalogue = (): readonly CatalogueEntry[] => [...DEVICES, ...COVERED, ...PLANNED];

/**
 * "built", "planned", or null for a key on no list.
 *
 * @param key A catalogue key. An alias or an old name is not looked up, except a renamed device's old key.
 * @returns `"built"`, `"planned"`, or `null` for a key on no list.
 * @example
 * ```ts
 * import { statusOf } from "@johnmorrisdotca/hako-devices";
 * console.log(statusOf("pi4"), statusOf("messagepad-110"), statusOf("nothing")); // built planned null
 * ```
 */
export function statusOf(key: string): "built" | "planned" | null {
  if (deviceByKey(key) || COVERED.some((entry) => entry.key === key)) return "built";
  return PLANNED.some((entry) => entry.key === key) ? "planned" : null;
}

/**
 * The catalogue key of the mesh that draws a machine, or null when none does yet.
 *
 * @param key A catalogue key.
 * @returns The key of the device whose mesh draws it, or `null` when none does yet.
 * @example
 * ```ts
 * import { meshOf } from "@johnmorrisdotca/hako-devices";
 * console.log(meshOf("apple-tv-hd")); // apple-tv-4k-1st-generation
 * console.log(meshOf("messagepad-110")); // null
 * ```
 */
export function meshOf(key: string): string | null {
  if (deviceByKey(key)) return key;
  return COVERED.find((entry) => entry.key === key)?.mesh ?? null;
}

/**
 * How many machines are built, covered ones included, and how many are still planned.
 *
 * @returns The `built`, `planned` and `total` counts.
 * @example
 * ```ts
 * import { catalogueCounts } from "@johnmorrisdotca/hako-devices";
 * const { built, planned, total } = catalogueCounts();
 * console.log(built + planned === total); // true
 * ```
 */
export function catalogueCounts(): { built: number; planned: number; total: number } {
  const built = DEVICES.length + COVERED.length;
  return { built, planned: PLANNED.length, total: built + PLANNED.length };
}
