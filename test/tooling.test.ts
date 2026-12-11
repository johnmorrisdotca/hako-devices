import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { test } from "vitest";

test("a TypeScript suppression explains the expected error and cannot disable checking a whole file", () => {
  const directives = /^\s*(?:\/\/\/?|\/\*+|\*)\s*@ts-(nocheck|expect-error)\b([^\r\n]*)/gm;
  const paths = execFileSync("git", ["ls-files", "-z"], { encoding: "utf8" }).split("\0").filter((path) => /\.[cm]?[jt]sx?$/.test(path));
  const problems = paths.flatMap((path) =>
    [...readFileSync(path, "utf8").matchAll(directives)]
      .filter(([, directive, comment]) => directive === "nocheck" || comment.replace(/\*\/\s*$/, "").trim().length < 3)
      .map(([, directive]) => `${path}: @ts-${directive}`),
  );
  assert.deepEqual(problems, []);
});
