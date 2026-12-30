import assert from "node:assert/strict";
import { test } from "vitest";
import { STYLE_NAMES } from "../src/index.ts";
import { SHARES } from "./catalogue-shares.ts";

test.each(SHARES)("each mesh is under 300 KB and each drawing under 14 KB, in every style ($share of 24)", ({ some }) => {
  for (const { name, make } of some) {
    const built = make();
    assert.ok(built.glb().bytes.byteLength < 300 * 1024, `${name}: ${built.glb().bytes.byteLength}`);
    for (const style of STYLE_NAMES) assert.ok(built.svg(style).length < 14 * 1024, `${name} ${style}`);
  }
});
