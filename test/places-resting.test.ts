import assert from "node:assert/strict";
import { test } from "vitest";
import { buildDevice } from "../src/build/index.ts";
import { HOSTS, WIRES } from "../src/moving.ts";

const same = (a: Uint8Array, b: Uint8Array) => a.length === b.length && a.every((byte, i) => byte === b[i]);

// in parts, so that no one test grows with the catalogue
const RESTING = [...HOSTS, ...Object.keys(WIRES), "macintosh-keyboard", "apple-usb-mouse", "playstation-scph-1000", "nes-controller", "amazon-kindle", "nas-2bay", "pi400"];
const QUARTERS = Array.from({ length: 4 }, (_, quarter) => ({ quarter: quarter + 1, some: RESTING.filter((_, i) => i % 4 === quarter) }));

test.each(QUARTERS)("a device built in its resting state is the device built with no state, byte for byte: its mesh and both drawings ($quarter of 4)", ({ some }) => {
  const resting = { open: 0, pressed: [], with: {}, wire: "full" } as const;
  for (const key of some) {
    const [plain, rested] = [buildDevice(key), buildDevice(key, resting)];
    assert.ok(same(plain.glb().bytes, rested.glb().bytes), `${key}: mesh`);
    assert.equal(rested.svg(), plain.svg(), `${key}: drawing`);
    assert.equal(rested.svg("thick"), plain.svg("thick"), `${key}: thick drawing`);
  }
});
