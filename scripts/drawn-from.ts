// How each shape was drawn, one line to a mesh, in data/drawn-from.json: from which kind of reference, and which pages show the photographs. The machine list gives only the kind; the pages stay in data/.
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

/**
 * `traced`: at least one view's outline or parts follow a photograph of the device. `measured`: positions and sizes were read off photographs or the maker's drawings.
 * `looked-at`: photographs were looked at and nothing was measured on them. `no-picture`: drawn from published sizes and a description alone.
 */
export const METHODS = ["traced", "measured", "looked-at", "no-picture"] as const;

/** What the machine list says of a shape: one of the methods, or `not-recorded` for a shape drawn before this was kept. */
export type DrawnFrom = (typeof METHODS)[number] | "not-recorded";

export interface DrawnRecord {
  method: (typeof METHODS)[number];
  /** The views that follow a photograph, such as `front`: for `traced` alone. */
  traced?: string[];
  /** The page of each photograph used, never the photograph itself. */
  photos: string[];
  /** Photographer and licence in the same order as the pages. */
  credits?: string[];
}

export const DRAWN_FROM = join(dirname(fileURLToPath(import.meta.url)), "..", "data", "drawn-from.json");

export const readDrawnFrom = (): Record<string, DrawnRecord> => JSON.parse(readFileSync(DRAWN_FROM, "utf8")) as Record<string, DrawnRecord>;

/** The licence of each photograph's page, so the share-alike ones can be listed at any time. `not stated` where its page gives none. */
export const PHOTO_LICENCES = join(dirname(DRAWN_FROM), "photo-licences.json");
export const readPhotoLicences = (): Record<string, string> => JSON.parse(readFileSync(PHOTO_LICENCES, "utf8")) as Record<string, string>;

// `node scripts/drawn-from.ts` lists the shapes redrawn at least once that have no record, to fill in as each is next drawn from a photograph.
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const { readLedger } = await import("./revisions.ts");
  const drawn = readDrawnFrom();
  const unrecorded = Object.entries(readLedger()).filter(([key, entries]) => entries.length > 1 && drawn[key] === undefined).map(([key]) => key);
  console.log(`${unrecorded.join("\n")}\n${unrecorded.length} redrawn without a record`);
}
