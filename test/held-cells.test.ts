import assert from "node:assert/strict";
import { Box3, type Object3D, Vector3 } from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { test } from "vitest";
import { buildDevice, type Built, buildPart } from "../src/build/index.ts";
import { extent } from "../src/build/kit.ts";
import { holding } from "../src/element/held.ts";
import { DEVICES } from "../src/index.ts";
import { type DeviceState, placesOf } from "../src/moving.ts";
import { PARTS } from "../src/parts.ts";
import { roundSize } from "../src/round-cells.ts";

const coin = /^(cr1616|sr44sw)-/;
const cellPlaces = (key: string) => Object.entries(placesOf(key)).filter(([, slot]) => roundSize(slot.takes[0]) || coin.test(slot.takes[0])).map(([name]) => name);
const hosts = [...DEVICES.map(({ key }) => key), ...Object.keys(PARTS)].filter((key) => cellPlaces(key).length);
const build = (key: string, state?: DeviceState): Built => (Object.hasOwn(PARTS, key) ? buildPart(key) : buildDevice(key, state));
const parsed = async (built: Built): Promise<Object3D> => {
  const { bytes } = built.glb();
  return (await new GLTFLoader().parseAsync(bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength) as ArrayBuffer, "")).scene;
};

test("no device file carries a cell, shut or opened", () => {
  assert.ok(["ti-84-plus", "wii-remote", "xbox-360-controller", "xbox-360-aa-holder"].every((key) => hosts.includes(key)), hosts.join());
  for (const key of hosts) {
    const emptied = Object.fromEntries(cellPlaces(key).map((name) => [name, "none"]));
    for (const state of Object.hasOwn(PARTS, key) ? [undefined] : [undefined, { live: true }, { open: 1 }, { live: true, cells: "energizer" as const }]) {
      const built = build(key, state);
      // the same triangles as with every cell taken out
      if (!Object.hasOwn(PARTS, key)) assert.equal(built.glb().triangles, build(key, { ...state, with: emptied }).glb().triangles, `${key} ${JSON.stringify(state)}`);
      assert.ok(built.glb().bytes.byteLength <= 300 * 1024, `${key} ${JSON.stringify(state)} ${built.glb().bytes.byteLength}`);
    }
  }
});

test("each cell's own model is loaded once when its door opens, and stands where the cell is drawn", async () => {
  for (const [key, door] of [["ti-84-plus", "battery"], ["palm-iii", "battery"], ["wii-remote", "battery"], ["messagepad-original-model", "battery"], ["xbox-360-controller", "battery"]]) {
    const built = buildDevice(key, { live: true });
    const device = await parsed(built);
    const loads: string[] = [];
    const cells = holding((cell) => {
      loads.push(cell);
      return parsed(buildDevice(cell));
    }, () => undefined);
    await cells.into(device);
    const behind = built.model.held.filter(({ under }) => under).length;
    assert.ok(behind >= 2, `${key} ${behind}`);
    assert.equal(loads.length, new Set(built.model.held.filter(({ under }) => !under).map((cell) => cell.key)).size, `${key} shut ${loads}`);
    await cells.opened(door);
    await cells.opened(door);
    await cells.opened("backup-cover");
    assert.deepEqual([...loads].sort(), [...new Set(built.model.held.map((cell) => cell.key))].sort(), key);

    device.updateMatrixWorld(true);
    const places: Object3D[] = [];
    device.traverse((node) => { if (node.userData.holds) places.push(node); });
    const stood = places.flatMap((place) => place.children.filter((child) => child.type === "Group"));
    assert.equal(stood.length, built.model.held.length, key);
    const { centre } = extent(built.model);
    const found = stood.map((cell) => new Box3().setFromObject(cell, true));
    for (const { at, room, key: model } of built.model.held) {
      const drawn = new Box3().setFromBufferAttribute(room.clone().applyMatrix4(at).getAttribute("position") as never);
      drawn.min.sub(centre).divideScalar(1000);
      drawn.max.sub(centre).divideScalar(1000);
      const off = Math.min(...found.map((box) => Math.max(box.min.distanceTo(drawn.min), box.max.distanceTo(drawn.max))));
      assert.ok(off < 0.0004, `${key} ${model} ${off * 1000} mm off`);
    }
    assert.ok(new Vector3().copy(found[0].max).sub(found[0].min).length() > 0.01, key);
  }
});
