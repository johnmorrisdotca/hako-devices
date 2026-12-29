import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "vitest";
import { wholeDate } from "../scripts/wishlist-read.ts";
import { DEVICES } from "../src/catalogue.ts";
import { buildDevice } from "../src/build/index.ts";
import { SLAB_BODIES } from "../src/build/bodies.ts";
import { SLAB_ROWS } from "../src/slab-rows.ts";
import { PRO_CAMERAS } from "../src/build/tablets.ts";

test("everything in an iPad Pro's square of cameras sits inside the square", () => {
  for (const [name, { square, lenses, marks }] of Object.entries(PRO_CAMERAS)) {
    if (!square) continue;
    const spots = [...lenses, ...marks.map(([, across, down, r]) => [across, down, r] as const)];
    for (const [across, down, r] of spots) {
      for (const at of [across, down]) {
        assert.ok(at - r >= square.inset, `${name}: a part leaves the square at ${at}`);
        assert.ok(at + r <= square.inset + square.size, `${name}: a part leaves the square at ${at}`);
      }
    }
  }
});

test("every iPad Pro body is built", () => {
  const pros = DEVICES.filter((device) => device.key.startsWith("ipad-pro"));
  assert.equal(pros.length, 11);
  for (const device of pros) assert.ok(buildDevice(device.key), device.key);
});

const list = (): { key: string; family: string; brand: string; dimensionsMm: number[] | null; dimensionsSource: string | null; released?: string; discontinued?: string; lastUpdate?: string; supportEnded?: string; factsSources?: string[] }[] => JSON.parse(readFileSync("data/wishlist.json", "utf8"));
const slabLines = (entry: { family: string }) => /^(iPhone|iPad|Galaxy Tab|Galaxy S|Pixel$)/.test(entry.family);

test("a phone or tablet in the list has the longer side as its height, and it names its pages", () => {
  for (const entry of list().filter(slabLines)) {
    if (entry.dimensionsMm) {
      const [width, depth, height] = entry.dimensionsMm;
      assert.ok(height >= width && width > depth, `${entry.key}: ${entry.dimensionsMm.join(" x ")}`);
      assert.ok(entry.dimensionsSource, entry.key);
    }
  }
  const tabs = list().filter((entry) => entry.brand === "Samsung" && entry.family.startsWith("Galaxy Tab"));
  assert.equal(tabs.length, 88);
  for (const entry of tabs) assert.ok(entry.factsSources?.length, entry.key);
});

test("a date in the list is a whole date, in order", () => {
  for (const { key, released, discontinued, lastUpdate, supportEnded } of list()) {
    for (const date of [released, discontinued, lastUpdate, supportEnded]) if (date != null) assert.ok(wholeDate(date), `${key}: ${date}`);
    if (released && discontinued) assert.ok(released <= discontinued, key);
    if (released && lastUpdate) assert.ok(released <= lastUpdate, key);
    if (released && supportEnded) assert.ok(released <= supportEnded, key);
  }
});

test("every part of a phone's row sits on its body", () => {
  for (const body of SLAB_BODIES) {
    const device = DEVICES.find(({ key }) => key === body.key);
    assert.ok(device?.size, body.key);
    const [width, height] = body.landscape ? [device.size[1], device.size[0]] : device.size;
    for (const [x, y, r] of [...body.back.lenses, ...(body.back.flash ?? []), ...(body.back.mics ?? []), ...(body.back.lidar ? [body.back.lidar] : [])]) {
      assert.ok(x - r >= 0 && x + r <= width && y - r >= 0 && y + r <= height, `${body.key}: ${x}, ${y}`);
    }
    for (const [, at] of [...(body.left ?? []), ...(body.right ?? [])]) assert.ok(at > 0 && at < height, `${body.key}: ${at}`);
    for (const [, at] of [...(body.top ?? []), ...(body.bottom ?? [])]) assert.ok(at > 0 && at < width, `${body.key}: ${at}`);
    const [sw, sh, top] = body.screen;
    assert.ok(sw < width && top + sh < height, `${body.key}: its picture`);
  }
});

test("every iPhone in the list is drawn", () => {
  for (const entry of list().filter(({ family }) => family === "iPhone")) assert.ok((entry as unknown as { status: string }).status === "built", entry.key);
});

const pressNames = (bytes: Uint8Array) => {
  const data = new DataView(bytes.buffer, bytes.byteOffset);
  const json = JSON.parse(new TextDecoder().decode(bytes.subarray(20, 20 + data.getUint32(12, true))));
  const keys: { names: string[] }[] = json.nodes.find((each: { name: string }) => each.name === "press")?.extras.press ?? [];
  return keys.map((key) => key.names[0]).sort();
};

test("every phone and tablet drawn as a row has its row, and no two side keys share a name", () => {
  const rows = new Set(SLAB_ROWS.map(([key]) => key));
  for (const body of SLAB_BODIES) {
    assert.ok(rows.has(body.key), body.key);
    if (!/^(samsung-galaxy-tab|surface|google-nexus-(7|9|10)|google-pixel-tablet|ipad-(air-13-inch|mini-a20))/.test(body.key)) continue;
    const names = pressNames(buildDevice(body.key, { live: true }).glb().bytes);
    assert.equal(new Set(names).size, names.length, `${body.key}: ${names}`);
    assert.ok(names.includes("power"), `${body.key}: ${names}`);
  }
});

test("a tablet with nothing set is built with its keys as part of the body, and a held key moves", () => {
  const [plain, held] = [buildDevice("ipad-air-13-inch-m2"), buildDevice("ipad-air-13-inch-m2", { pressed: ["volume-up"] })];
  assert.ok(!plain.model.nodes.has("press"));
  assert.deepEqual(pressNames(held.glb().bytes), ["power", "volume-down", "volume-up"]);
});
