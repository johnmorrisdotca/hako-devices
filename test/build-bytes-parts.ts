// Every device and part built twice gives the same bytes. The shares are run by build-bytes-1 and -2, so that CI can run them side by side.
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { test } from "vitest";
import { STYLE_NAMES } from "../src/index.ts";
import { SHARES } from "./catalogue-shares.ts";

const sha = (bytes: Uint8Array | string) => createHash("sha256").update(bytes).digest("hex");

export function sameBytes(from: number, to: number) {
  test.each(SHARES.filter(({ share }) => share >= from && share <= to))("same input, same bytes: each device and part, mesh and drawing, built twice ($share of 24)", ({ some }) => {
    const make = (): string[] =>
      some.flatMap((one) => {
        const built = one.make();
        return [sha(built.glb().bytes), ...STYLE_NAMES.map((style) => sha(built.svg(style)))];
      });
    assert.deepEqual(make(), make());
  });
}
