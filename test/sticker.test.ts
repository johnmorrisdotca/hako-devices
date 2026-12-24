import assert from "node:assert/strict";
import { test } from "vitest";
import { attributesFromOptions, optionsFromAttributes } from "../src/attrs.ts";
import { buildDevice } from "../src/build/index.ts";
import { stateFrom } from "../src/element/attributes.ts";
import { deviceByKey } from "../src/index.ts";
import { hasSticker, STICKERED, stateOf } from "../src/moving.ts";

const node = (attributes: Record<string, string>) => ({ getAttribute: (name: string) => attributes[name] ?? null }) as unknown as Element;
const nodesOf = (key: string, state?: Parameters<typeof buildDevice>[1]) => [...buildDevice(key, state).model.nodes.keys()];
const same = (a: Uint8Array, b: Uint8Array) => a.length === b.length && a.every((byte, i) => byte === b[i]);

test("the sticker attribute: the picture is what a device has with nothing set, plain may have a colour, and anything else is left out", () => {
  assert.equal(stateFrom(node({ sticker: "art" })), undefined);
  assert.equal(stateFrom(node({ sticker: "purple" })), undefined);
  assert.deepEqual(stateFrom(node({ sticker: "none" })), { sticker: "none" });
  assert.deepEqual(stateFrom(node({ sticker: "plain" })), { sticker: "plain" });
  assert.deepEqual(stateFrom(node({ sticker: "plain: #2f6fb0" })), { sticker: "plain", stickerColour: "#2f6fb0" });
  assert.deepEqual(stateFrom(node({ sticker: "plain: nonsense" })), { sticker: "plain" });
  assert.equal(stateOf({ sticker: "art", stickerColour: "#2f6fb0" }), undefined);
  const options = optionsFromAttributes((name) => ({ key: "game-boy-cartridge", sticker: "plain: #2f6fb0" })[name] ?? null);
  assert.deepEqual(attributesFromOptions(options), { key: "game-boy-cartridge", sticker: "plain: #2f6fb0" });
});

test("a label is a part of its own: with its picture, plain, in a colour, or taken off, and the device keeps its size", () => {
  for (const key of STICKERED) {
    assert.ok(deviceByKey(key), key);
    const [art, plain, blue, none] = [undefined, { sticker: "plain" }, { sticker: "plain", stickerColour: "#2f6fb0" }, { sticker: "none" }].map((state) => buildDevice(key, state as Parameters<typeof buildDevice>[1]));
    assert.ok(art.model.nodes.has("sticker"), key);
    assert.ok(!none.model.nodes.has("sticker"), key);
    assert.deepEqual(none.printAreas(), [], `${key}: no words without a label`);
    assert.ok(art.printAreas().includes("sticker"), key);
    for (const each of [plain, blue, none]) for (const [i, size] of each.size.entries()) assert.ok(Math.abs(size - art.size[i]) < 0.2, key);
    assert.equal(new Set([art, plain, blue, none].map((each) => each.svg())).size, 4, key);
    assert.ok(blue.svg().includes("#2f6fb0") && !plain.svg().includes("#2f6fb0"), key);
    assert.ok(!same(plain.glb().bytes, blue.glb().bytes), key);
    assert.ok(same(art.glb().bytes, buildDevice(key, { sticker: "art" }).glb().bytes), key);
  }
});

test("a device with no label stays as it is whatever is asked", () => {
  assert.equal(hasSticker("snes-controller"), false);
  assert.equal(buildDevice("snes-controller", { sticker: "none" }).svg(), buildDevice("snes-controller").svg());
});

test("a cartridge in its console keeps its label", () => {
  const cartridges = { "super-famicom": "super-famicom-cartridge", "family-computer-famicom": "famicom-cartridge", "game-boy-dmg-01": "game-boy-cartridge" };
  for (const [host, cartridge] of Object.entries(cartridges)) {
    assert.ok(nodesOf(host, { with: { cartridge } }).includes("sticker"), host);
    assert.ok(!nodesOf(host, { with: { cartridge }, sticker: "none" }).includes("sticker"), host);
  }
});
