import { BRANDED_CELLS } from "./round-cells.ts";
import { aliasesOf, findMachine } from "./find.ts";
import { type MachineTagId, TAGS } from "./machine-tags.ts";

// Fold French accents and width variants, while keeping Japanese voicing marks.
const normalText = (text: string): string =>
  text.toLowerCase().normalize("NFKD").replace(/(\p{Script=Latin})\p{M}+/gu, "$1").normalize("NFC").replace(/\p{Pd}/gu, "-").trim();

const TAG_SEARCH_TERMS = new Map(
  TAGS.map(({ id, en, ja, fr, reading, search }) => [id, normalText([id, en, ja, fr, reading, ...search.en, ...search.ja, ...search.fr].join(" "))]),
);
const tagHayByIds = new Map<string, string>();

// A short Latin word must be a whole word of a tag's terms: "mac" is not "machine".
const inTags = (tagHay: string, word: string): boolean =>
  /^[a-z0-9]{1,3}$/.test(word) ? ` ${tagHay} `.includes(` ${word} `) : tagHay.includes(word);

export function machineSearchText(name: string, key: string, tagIds: readonly MachineTagId[] = []) {
  const tagKey = tagIds.join(" ");
  let tagHay = tagHayByIds.get(tagKey);
  if (tagHay === undefined) {
    tagHay = tagIds.map((id) => TAG_SEARCH_TERMS.get(id)).join(" ");
    tagHayByIds.set(tagKey, tagHay);
  }
  const cell = BRANDED_CELLS.find((each) => each.key === key);
  const words = cell ? [cell.ja, "alkaline dry cell 1.5 V"] : [];
  return { hay: normalText([name, key, ...words, ...aliasesOf(key)].join(" ")), nameText: normalText(name), tagHay };
}

interface SearchRow {
  key: string;
  nameText: string;
  family: string | null;
  hay: string;
  tagHay: string;
}

/** Match all words. Exact names and aliases come first, followed by other name
 * matches, then tag matches with one representative per family before variants. */
export function searchRows<Row extends SearchRow>(rows: readonly Row[], text: string): Row[] {
  const query = normalText(text);
  if (!query) return [...rows];
  const words = query.split(/\s+/);
  const exactKey = /^[ -~]+$/.test(query) ? findMachine(query)?.key : undefined;
  const exact: Row[] = [];
  const named: Row[] = [];
  const tagged: { row: Row; position: number }[] = [];
  const familySizes = new Map<string, number>();
  for (const row of rows) {
    if (row.key === exactKey || row.key === query || row.nameText === query) exact.push(row);
    else if (words.every((word) => row.hay.includes(word))) named.push(row);
    else if (words.every((word) => row.hay.includes(word) || inTags(row.tagHay, word))) {
      const family = row.family ?? row.key;
      const position = familySizes.get(family) ?? 0;
      familySizes.set(family, position + 1);
      tagged.push({ row, position });
    }
  }
  tagged.sort((a, b) => a.position - b.position);
  return [...exact, ...named, ...tagged.map(({ row }) => row)];
}
