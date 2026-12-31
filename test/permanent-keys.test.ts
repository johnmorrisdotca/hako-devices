import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "vitest";
import { itemAtPath, itemPath, pageItems } from "../demo/gallery-model.ts";

test("every released device key and part id keeps its permanent page", () => {
  const released = readFileSync(new URL("./permanent-keys.txt", import.meta.url), "utf8").trim().split("\n");
  const paths = new Map(pageItems().map((item) => [itemPath(item), item.id]));
  for (const id of released) {
    const path = id.startsWith("part:") ? `part/${id.slice(5)}/` : `device/${id}/`;
    assert.equal(paths.get(path), id, path);
    assert.equal(itemAtPath(path)?.id, id, path);
  }
});
