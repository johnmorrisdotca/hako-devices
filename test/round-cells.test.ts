import assert from "node:assert/strict";
import { Vector3 } from "three";
import { test } from "vitest";
import { attributesFromOptions, optionsFromAttributes } from "../src/attrs.ts";
import { brandedCell } from "../src/build/gadgets/branded-cells.ts";
import { DRAFT_GADGETS } from "../src/build/gadgets/index.ts";
import { buildDevice, type Built } from "../src/build/index.ts";
import { guestsOf } from "../src/build/placing.ts";
import type { Piece } from "../src/build/solid.ts";
import { stateFrom } from "../src/element/attributes.ts";
import { movesBetween } from "../src/element/moves.ts";
import { deviceByKey, STYLE_NAMES } from "../src/index.ts";
import { machineSearchText } from "../src/machine-search.ts";
import { HOSTS, openingsOf, placesOf } from "../src/moving.ts";
import { BRANDED_CELLS, CELL_MAKES, cellKeys, COPPER, hasRoundCells, ROUND_SIZES, roundSize } from "../src/round-cells.ts";
import { tagsOf } from "../src/tags.ts";

function withinLimits(key: string, built: Built) {
  const bytes = built.glb().bytes.byteLength;
  assert.ok(bytes <= 300 * 1024, `${key} ${bytes} bytes`);
  for (const style of STYLE_NAMES) {
    const length = built.svg(style).length;
    assert.ok(length <= 14 * 1024, `${key} ${style} ${length} bytes`);
  }
}

function points(piece: Piece) {
  assert.ok(piece.is === "solid");
  const pos = piece.mesh.getAttribute("position");
  return Array.from({ length: pos.count }, (_, i) => new Vector3().fromBufferAttribute(pos, i));
}

const radius = ({ x, z }: Vector3) => Math.hypot(x, z);

test("the eight batteries are listed beside the plain sizes and found in both languages", () => {
  assert.equal(BRANDED_CELLS.length, 8);
  for (const { key, size, name, ja, make } of BRANDED_CELLS) {
    const cell = deviceByKey(key);
    assert.ok(cell, key);
    assert.equal(cell.family, deviceByKey(`${size}-battery`)?.family);
    assert.deepEqual(cell.size, deviceByKey(`${size}-battery`)?.size);
    assert.equal(cell.name, name);
    assert.deepEqual(tagsOf(key).type, ["Battery"]);
    assert.deepEqual(tagsOf(key).maker, [make === COPPER ? "Duracell" : "Energizer"]);
    const { hay } = machineSearchText(name, key);
    assert.ok(hay.includes(ja.toLowerCase()) && hay.includes("alkaline"), key);
    const built = buildDevice(key);
    cell.size?.forEach((mm, i) => { assert.ok(Math.abs(built.size[i] - mm) < 0.15, `${key} ${built.size}`); });
    withinLimits(key, built);
  }
});

test("the button rises from the seal and the negative plate stands proud of the groove", () => {
  for (const { key, size, make } of BRANDED_CELLS) {
    const { high, rise, button, plate, across } = ROUND_SIZES[size];
    const [can, rim, contact, cap, seal, vent, gap] = brandedCell(make, size).pieces;
    const body = high - rise;
    assert.ok(points(can).some((p) => p.y > 1 && p.y < 1.5 && radius(p) < across / 2 - 0.2), key);
    assert.ok(points(rim).some((p) => Math.abs(p.y - body) < 0.001 && radius(p) < across * 0.45), key);
    assert.ok(points(contact).some((p) => p.y === 0 && radius(p) < plate / 2), key);
    assert.ok(points(contact).some((p) => Math.abs(radius(p) - plate / 2) < 0.001), key);
    assert.ok(points(cap).some((p) => Math.abs(p.y - high) < 0.001 && radius(p) < button / 2), key);
    assert.ok(points(cap).some((p) => Math.abs(radius(p) - button / 2) < 0.001 && p.y > body), key);
    assert.ok(points(seal).some((p) => p.y < body && radius(p) > button / 2), key);
    assert.ok(points(vent).some((p) => p.y > body && radius(p) > button / 2), key);
    assert.ok(points(gap).every((p) => p.y < body), key);
  }
});

test("every printed triangle clears the can and stays between the rolled edges", () => {
  for (const { key, size, make } of BRANDED_CELLS) {
    const { across, high, rise } = ROUND_SIZES[size];
    for (const compact of [false, true]) {
      const r = across / 2 - (compact ? 0.1 : 0.05);
      const print = brandedCell(make, size, compact).pieces.slice(compact ? 4 : 7);
      assert.ok(print.some((part) => part.is === "solid" && part.tint && !part.only), key);
      for (const part of print) {
        const vertices = points(part);
        assert.ok(vertices.length > 0, key);
        for (let i = 0; i < vertices.length; i += 3) {
          const triangle = vertices.slice(i, i + 3);
          assert.ok(triangle.every((p) => p.y > 1.56 && p.y < high - rise - 0.61), key);
          assert.ok(triangle.every((p) => radius(p) < r + 0.22), key);
          // The distance to a tangent bounds the whole face, even between its vertices.
          const [a, b, c] = triangle.map(({ x, z }) => new Vector3(x, 0, z).normalize());
          const [left, right] = [[a, b], [b, c], [c, a]].reduce((widest, pair) =>
            pair[0].dot(pair[1]) < widest[0].dot(widest[1]) ? pair : widest);
          const normal = left.clone().add(right).normalize();
          assert.ok(triangle.every((p) => p.dot(normal) > r), key);
        }
      }
    }
  }
});

test("the element reads the cell choice and omits the default from its state", () => {
  for (const cells of [...CELL_MAKES, "other", '"><img src=x>']) {
    const attrs = attributesFromOptions({ key: "palm-iii", cells });
    const getAttribute = (name: string) => attrs[name] ?? null;
    assert.equal(optionsFromAttributes(getAttribute).cells, cells);
    const state = stateFrom({ getAttribute } as unknown as Element);
    assert.equal(state?.cells, cells === "plain" || cells === "energizer" ? cells : undefined);
  }
});

const modelOf = (cells: (typeof CELL_MAKES)[number], size: string) => (cells === "plain" ? `${size}-battery` : `${cells}-${size}`);

test("each round bay takes the three makes, keeps the positive end in place and makes the same sound", () => {
  const hosts = HOSTS.filter((key) => hasRoundCells(placesOf(key)));
  assert.ok(hosts.includes("palm-iii") && hosts.includes("wii-remote"));
  assert.ok(hosts.includes("messagepad-original-model") && hosts.includes("xbox-360-controller"));
  for (const host of new Set([...hosts, "apple-quicktake-100", "steam-controller"])) {
    const slots = Object.entries(placesOf(host)).filter(([, slot]) => roundSize(slot.takes[0]));
    assert.ok(slots.length, host);
    for (const [name, slot] of slots) {
      const size = roundSize(slot.takes[0]);
      assert.ok(size, host);
      const empty = { with: { [name]: "none" } };
      assert.deepEqual(movesBetween(host, undefined, empty), [{ kind: "out", name, sound: "plug" }]);
      for (const key of cellKeys(size)) {
        const refit = { with: { [name]: key } };
        const [guest] = guestsOf(host, refit);
        const positive = new Vector3(0, ROUND_SIZES[size].high, 0).applyMatrix4(guest.frame);
        const end = new Vector3(...slot.at).addScaledVector(new Vector3(...slot.up), ROUND_SIZES[size].high / 2);
        assert.ok(positive.distanceTo(end) < 0.001, `${host} ${name} ${key}`);
        assert.deepEqual(movesBetween(host, empty, refit), [{ kind: "in", name, sound: "plug" }]);
      }
      for (const wrong of cellKeys(size === "aaa" ? "aa" : "aaa")) {
        assert.throws(() => guestsOf(host, { with: { [name]: wrong } }), /does not go into the place/);
      }
    }
    for (const cells of CELL_MAKES) {
      if (!deviceByKey(host)) {
        const model = DRAFT_GADGETS[host](undefined, { live: true, cells });
        const pieces = [...model.pieces, ...(model.doors ?? []).flatMap((door) => door.pieces)];
        assert.ok(slots.every(([, slot]) => pieces.some((part) => part.is === "solid" && part.held?.key === modelOf(cells, roundSize(slot.takes[0]) as string))), host);
        continue;
      }
      const built = buildDevice(host, { live: true, cells });
      for (const [name, slot] of slots) {
        const node = host === "xbox-360-controller" ? "open-battery" : openingsOf(host)[name] ? `open-${name}` : "held";
        const model = modelOf(cells, roundSize(slot.takes[0]) as string);
        assert.ok(built.model.held.some((cell) => cell.node === node && cell.key === model), `${host} ${name} ${cells}`);
      }
      withinLimits(`${host} ${cells}`, built);
    }
  }
});

test("a single replacement overrides the choice behind the door and can be removed again", () => {
  const key = "palm-iii";
  const fitted = buildDevice(key, { live: true, cells: "energizer", with: { "cell-1": "aaa-battery" } });
  const held = (built: Built, node: string) => built.model.held.find((cell) => cell.node === node)?.key;
  assert.equal(held(fitted, "open-cell-1"), "aaa-battery");
  assert.equal(held(fitted, "open-cell-2"), "energizer-aaa");
  const empty = buildDevice(key, { live: true, with: { "cell-1": "none" } });
  assert.ok(!empty.model.nodes.has("open-cell-1"));
  assert.equal(held(empty, "open-cell-2"), "duracell-aaa");
});
