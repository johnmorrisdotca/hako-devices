import assert from "node:assert/strict";
import { test } from "vitest";
import { deviceByKey } from "../src/index.ts";
import { HELD_KEYS, isHeld, lowestView } from "../src/moving.ts";

test("what is held in the hand turns nearly right round, and what stands on a table keeps its limit", () => {
  for (const key of ["nintendo-64-controller", "snes-controller", "game-boy-dmg-01", "apple-usb-mouse", "amazon-kindle", "iphone-15"]) assert.ok(isHeld(key), key);
  for (const key of ["super-nintendo-entertainment-system-sns-001", "playstation-scph-1000", "commodore-64", "macintosh-keyboard", "pi4", "no-such-device"]) assert.ok(!isHeld(key), key);
  for (const key of HELD_KEYS) assert.ok(deviceByKey(key), key);
  assert.equal(lowestView(true), 175);
  assert.equal(lowestView(false), 108);
});
