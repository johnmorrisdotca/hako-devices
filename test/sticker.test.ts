import assert from "node:assert/strict";
import * as THREE from "three";
import { test } from "vitest";
import { attributesFromOptions, optionsFromAttributes } from "../src/attrs.ts";
import { GADGETS } from "../src/build/gadgets/index.ts";
import { buildDevice } from "../src/build/index.ts";
import { guestsOf } from "../src/build/placing.ts";
import type { Piece } from "../src/build/solid.ts";
import { stateFrom } from "../src/element/attributes.ts";
import { deviceByKey } from "../src/index.ts";
import { HOSTS, hasSticker, placesOf, plugOf, STICKERED, stateOf } from "../src/moving.ts";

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
  const cartridges = { "super-famicom": "super-famicom-cartridge", "super-nintendo-entertainment-system-sns-001": "snes-cartridge", "nintendo-64": "nintendo-64-cartridge", "family-computer-famicom": "famicom-cartridge", "game-boy-dmg-01": "game-boy-cartridge", "mega-drive-genesis-model-1": "mega-drive-cartridge", "master-system-original": "master-system-cartridge", "game-gear": "game-gear-cartridge", "atari-7800": "atari-2600-cartridge" };
  for (const [host, cartridge] of Object.entries(cartridges)) {
    assert.ok(nodesOf(host, { with: { cartridge } }).includes("sticker"), host);
    assert.ok(!nodesOf(host, { with: { cartridge }, sticker: "none" }).includes("sticker"), host);
  }
  // the whole label of a Game Boy Advance cartridge is inside its console
  assert.ok(!nodesOf("game-boy-advance-agb-001", { with: { cartridge: "game-boy-advance-cartridge" } }).includes("sticker"));
});

/** Hosts whose slots take a card whole or nearly so, its label with it. */
const WHOLE: readonly string[] = ["usb-c-hub", "usb-card-reader", "neo-geo-pocket", "neo-geo-pocket-color", "nintendo-ds-ntr-001", "nintendo-3ds-ctr-001", "nintendo-gamecube", "nintendo-switch", "nintendo-switch-lite", "nintendo-switch-2", "nintendo-ds-lite-usg-001", "nintendo-dsi-twl-001", "nintendo-dsi-xl-utl-001", "valve-steam-deck-lcd", "wii-family-edition-rvl-101", "nintendo-3ds-xl-spr-001", "nintendo-2ds-ftr-001", "new-nintendo-3ds-ktr-001", "new-nintendo-3ds-xl-red-001", "new-nintendo-2ds-xl-jan-001"];

test("a label in its console lies in front of its cartridge's face, and nothing of it is under the edge of the slot", () => {
  const places = HOSTS.flatMap((host) => Object.entries(placesOf(host)).flatMap(([name, place]) =>
    // A carried disc is part of its tray. Its travel is checked in xbox-360.test.ts.
    place.carried ? [] :
    place.takes.filter(hasSticker).flatMap((key) => {
      const state = { with: { [name]: key }, open: 1 };
      const [{ lay }] = guestsOf(host, state);
      if (GADGETS[key](lay).sticker) return [{ host, name, place, key, lay }];
      // A fully seated cartridge or an enclosed disc can leave its label out.
      assert.ok(!nodesOf(host, state).includes("sticker"), `${key} in ${host}`);
      return [];
    }),
  ));
  assert.ok(places.length >= 12);
  for (const { host, name, place, key, lay } of places) {
    const [at, into, out] = [place.at, place.into, place.up].map((v) => new THREE.Vector3(...v));
    const say = `${key} in ${host}`;
    // no part that opens stands before the label, so everything is open
    const meshes = (state: Parameters<typeof buildDevice>[1]) =>
      [...buildDevice(host, state).model.nodes].flatMap(([id, node]) =>
        [...node.parts.values()].flat().map((geometry) => {
          const mesh = new THREE.Mesh(geometry);
          mesh.position.set(...node.at);
          mesh.updateMatrixWorld();
          mesh.name = id;
          return mesh;
        }),
      );
    const [all, empty] = [meshes({ with: { [name]: key }, open: 1 }), meshes({ open: 1 })];
    const [a, b, c] = [0, 1, 2].map(() => new THREE.Vector3());
    let seen = 0;
    // how far each point is from the end that goes in, whichever way up the object stands on its own
    const plug = plugOf(key) ?? place;
    const inwards = new THREE.Vector3(...plug.into);
    const reach = (pieces: readonly Piece[]) => pieces.flatMap((piece) => {
      if (!("mesh" in piece)) return [];
      const p = (piece.line ?? piece.mesh).clone().applyMatrix4(piece.at).getAttribute("position");
      return Array.from({ length: p.count }, (_, i) => new THREE.Vector3().fromBufferAttribute(p, i).dot(inwards));
    });
    const foot = place.depth && !WHOLE.includes(host) ? reach(GADGETS[key]().pieces).reduce((most, each) => Math.max(most, each)) : 0;
    // a top loader's slot takes only the foot of a cartridge whose plug point is higher up, so its edge lies that much further in
    const below = place.depth && !WHOLE.includes(host) && plugOf(key) ? Math.max(0, foot - new THREE.Vector3(...plug.at).dot(inwards) - place.depth) : 0;
    for (const mesh of all.filter((each) => each.name === "sticker")) {
      const p = mesh.geometry.getAttribute("position");
      // a few of the triangles of each colour
      for (let i = 0; i < p.count; i += 3 * Math.max(1, Math.floor(p.count / 36))) {
        for (const [k, corner] of [a, b, c].entries()) {
          corner.fromBufferAttribute(p, i + k).applyMatrix4(mesh.matrixWorld);
          if (place.depth && !WHOLE.includes(host)) assert.ok(corner.clone().sub(at).dot(into) < below + 0.01, `${say}: a piece of the label is under the slot's edge`);
        }
        const middle = a.clone().add(b).add(c).divideScalar(3);
        // a label lies on the front, or on the end that stands out of the slot
        const looks = b.clone().sub(a).cross(c.clone().sub(a)).normalize();
        const way = [out, into.clone().negate()].find((each) => looks.dot(each) > 0.9);
        if (!way) continue;
        const ray = new THREE.Raycaster(middle.clone().addScaledVector(way, 1.5), way.clone().negate(), 0, 3);
        const [first] = ray.intersectObjects(all);
        // the console's own case may cover a part of it, as a Game Boy's does
        if (first && ray.intersectObjects(empty).some((each) => Math.abs(each.distance - first.distance) < 0.001)) continue;
        assert.equal(first?.object.name, "sticker", `${say}: the label is behind its cartridge's face`);
        seen++;
      }
    }
    assert.ok(seen > 5, say);
    const { depth } = place;
    if (!depth || WHOLE.includes(host)) continue;
    for (const each of reach(GADGETS[key](lay).sticker?.art ?? [])) assert.ok(foot - each > depth - 0.01, `${say}: the drawing shows the label under the slot's edge`);
  }
});
