import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { toJapanese } from "../demo/words.ts";
import { allItems, KINDS, YEAR_LABELS } from "../demo/gallery-model.ts";
import { WORDS } from "../scripts/page-words.ts";
import { BOARDS, check, CHOICE_SLOTS, fillNeeded, nearestWorking, PARTS, PRESETS, whatFits, type Description } from "../src/index.ts";
import { FILTER_FACETS, tagsOf } from "../src/tags.ts";

const japanese = /[\u3040-\u30ff\u3400-\u9fff]/;

describe("the demo in Japanese", () => {
  it("names each date and the year picker", () => {
    for (const word of [...Object.values(YEAR_LABELS), "Year for", "Year range"]) expect(toJapanese(word)).toMatch(japanese);
  });

  it("says every kind, part, preset and type of machine", () => {
    const parts = Object.values(PARTS).filter((part) => part.kind !== "board");
    const types = allItems().flatMap((item) => (item.part ? [] : (tagsOf(item.key).type ?? []))).filter((type) => type !== "NAS" && type !== "PDA");
    const words = [...KINDS.map((kind) => kind.title), ...parts.map((part) => part.name), ...PRESETS.map((preset) => preset.name), ...FILTER_FACETS.map((facet) => facet.title).filter((title) => title !== "CPU" && title !== "Operating system" && title !== "Device kind"), ...types];
    expect([...new Set(words)].filter((word) => !japanese.test(toJapanese(word)))).toEqual([]);
  });

  it("says every message the builder can show", () => {
    const messages = new Set<string>();
    const starts: Description[] = [...PRESETS.map((preset) => preset.description), ...Object.keys(BOARDS).map((board) => ({ board }) as Description)];
    for (const start of starts) {
      for (const slot of CHOICE_SLOTS) {
        for (const option of whatFits(start, slot)) {
          if (option.why) messages.add(option.why);
          const asked = { ...start, [slot]: option.id ?? undefined } as Description;
          const settled = nearestWorking(asked, slot);
          for (const change of [...settled.changes, ...fillNeeded(asked).changes]) messages.add(change.message);
          for (const issue of [...check(asked).issues, ...settled.report.issues]) messages.add(issue.message);
        }
      }
    }
    // whole devices given things they cannot take
    const odd = [
      { base: "mac-mini", case: "plate", drives: ["ssd-25"], stand: "desk" },
      { base: "nas-2bay", drives: ["ssd-25", "ssd-25", "ssd-25"] },
      { board: "pi5", base: "iphone" },
      { board: "pi5", stand: "desk", riser: -1 },
      {},
    ] as unknown as Description[];
    for (const description of odd) for (const issue of check(description).issues) messages.add(issue.message);
    expect(messages.size).toBeGreaterThan(20);
    // no line keeps an English "the …", or starts with an English part word
    expect([...messages].map(toJapanese).filter((said) => !japanese.test(said) || /\bthe [a-z]|^(case|hat|screen|cooler|stand|drives?)は/.test(said))).toEqual([]);
  });

  it("has a Japanese word for every word the page asks for", () => {
    const html = readFileSync(new URL("../demo/index.html", import.meta.url), "utf8");
    const keys = [...html.matchAll(/data-say(?:-label|-placeholder|-title)?="(\w+)"/g)].map((found) => found[1]);
    expect(keys.filter((key) => !(key in WORDS.ja) || !(key in WORDS.en))).toEqual([]);
  });
});
