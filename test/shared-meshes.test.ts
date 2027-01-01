import assert from "node:assert/strict";
import { BoxGeometry, CylinderGeometry, Matrix4, type Mesh, PerspectiveCamera } from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { onTestFinished, test, vi } from "vitest";
import { Box, toGlb } from "../src/build/index.ts";
import { moveParts } from "../src/element/moving.ts";
import { framedBounds } from "../src/element/stage.ts";
import { bodyParts } from "../src/element/surfaces.ts";

const colours = ["plastic-white", "plastic-black"] as const;

function shelf(count: number, empty?: number) {
  const box = new Box("shelf");
  box.compactNormals = true;
  const cylinder = new CylinderGeometry(10, 10, 40, 48);
  const first = new Map<string, string>();
  for (let i = 0; i < count; i++) {
    if (i === empty) continue;
    const colour = colours[i % 2];
    const name = `slot-${i}`;
    const mesh = first.get(colour);
    const extras = { open: { name, axis: [0, 1, 0], angle: 0, slide: [0, 0, 30], at: 0 } };
    const node = box.node(name, [30 * (i % 10), 50 * Math.floor(i / 10), 0], { mesh, extras });
    if (mesh) continue;
    first.set(colour, node);
    box.add(colour, cylinder, [0, 20, 0], [0, 0, 0], { node });
    box.add("steel", new BoxGeometry(8, 2, 8), [0, 41, 0], [0, 0, 0], { node });
  }
  return toGlb(box);
}

async function read(bytes: Uint8Array) {
  const buffer = bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength) as ArrayBuffer;
  return (await new GLTFLoader().parseAsync(buffer, "")).scene;
}

function moving(device: Awaited<ReturnType<typeof read>>) {
  vi.stubGlobal("window", new EventTarget());
  const stage = { device, camera: new PerspectiveCamera(), canvas: new EventTarget() as HTMLCanvasElement, step: null, wake: vi.fn() };
  const parts = moveParts(stage, true, vi.fn());
  onTestFinished(() => {
    parts.dispose();
    vi.unstubAllGlobals();
  });
  return parts;
}

test("thirty named positions reuse two meshes, including their caps", async () => {
  const two = shelf(2);
  const { bytes, triangles, size } = shelf(30);
  assert.deepEqual(bytes, shelf(30).bytes);
  assert.deepEqual(size, [290, 20, 142]);
  assert.equal(triangles, two.triangles * 15);
  assert.ok(bytes.length < two.bytes.length * 1.5, `${bytes.length} against ${two.bytes.length}`);
  const length = new DataView(bytes.buffer, bytes.byteOffset).getUint32(12, true);
  const json = JSON.parse(new TextDecoder().decode(bytes.subarray(20, 20 + length)));
  assert.equal(json.meshes.length, 2);
  assert.equal(json.nodes.length, 30);
  const device = await read(bytes);
  assert.equal(device.children.length, 30);
  for (let i = 0; i < 30; i++) {
    const node = device.children[i];
    assert.equal(json.nodes[i].mesh, i % 2);
    assert.equal(node.name, `slot-${i}`);
    assert.equal(node.userData.open.name, node.name);
    assert.deepEqual(node.position.toArray(), [(30 * (i % 10) - 135) / 1000, 0.05 * Math.floor(i / 10), 0]);
    const parts = node.children as Mesh[];
    assert.deepEqual(parts.map((part) => (part.material as { name: string }).name), [colours[i % 2], "steel"]);
    assert.equal(parts[0].geometry, (device.children[i % 2].children[0] as Mesh).geometry);
  }
  assert.deepEqual(framedBounds(device).max.map((v) => Math.round(v * 1000)), [145, 142, 10]);
  assert.equal(bodyParts(device).length, 1);
});

test("leaving the first position empty keeps the other copies, and only the selected one slides", async () => {
  const device = await read(shelf(30, 0).bytes);
  assert.equal(device.children.length, 29);
  assert.equal(device.getObjectByName("slot-0"), undefined);
  const before = device.children.map((node) => node.position.clone());
  moving(device).set({ open: { "slot-12": 1 } });
  for (const [i, node] of device.children.entries()) {
    assert.equal(node.name, `slot-${i + 1}`);
    assert.equal(node.position.z, node.name === "slot-12" ? 0.03 : 0);
    assert.equal(node.position.x, before[i].x);
    assert.equal(node.position.y, before[i].y);
  }
});

test("pressing one copy only changes its own vertices", async () => {
  const box = new Box("keys");
  for (const name of ["left", "right"]) {
    const press = [{ names: [name], travel: 1, mat: "steel", tris: 12, dir: [0, 0, 1] }];
    const node = box.node(name, [name === "left" ? -20 : 20, 0, 0], { mesh: name === "right" ? "left" : undefined, extras: { press } });
    if (name === "left") box.add("steel", new BoxGeometry(10, 10, 10), [0, 0, 0], [0, 0, 0], { node });
  }
  const device = await read(toGlb(box).bytes);
  const [left, right] = device.children as Mesh[];
  assert.equal(left.geometry, right.geometry);
  const z = (part: Mesh) => part.geometry.getAttribute("position").getZ(0) * part.scale.z * 1000;
  const before = z(left);
  const parts = moving(device);
  parts.set({ pressed: ["right"] });
  assert.equal(z(left), before);
  assert.ok(Math.abs(z(right) - before + 1) < 0.001);
  parts.set({});
  assert.equal(z(right), before);
});

test("only a named mesh can be reused, with its original materials and orientation", () => {
  const box = new Box("parts");
  const shape = new BoxGeometry(10, 10, 10);
  for (const [name, material] of [["a", "steel"], ["b", "steel"], ["c", "plastic-black"]] as const) {
    box.add(material, shape, [0, 0, 0], [0, 0, 0], { node: box.node(name, [0, 0, 0]) });
  }
  const bytes = toGlb(box).bytes;
  const length = new DataView(bytes.buffer, bytes.byteOffset).getUint32(12, true);
  const json = JSON.parse(new TextDecoder().decode(bytes.subarray(20, 20 + length)));
  assert.equal(json.meshes.length, 3);
  assert.throws(() => box.node("d", [0, 0, 0], { mesh: "missing" }));
  assert.throws(() => box.node("d", [0, 0, 0], { mesh: "body" }));
  assert.throws(() => box.within(new Matrix4().makeRotationY(1), () => box.node("d", [0, 0, 0], { mesh: "a" })));
  const node = box.node("d", [0, 0, 0], { mesh: "a" });
  assert.throws(() => box.add("plastic-black", shape, [0, 0, 0], [0, 0, 0], { node }));
});
