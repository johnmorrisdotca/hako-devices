import assert from "node:assert/strict";
import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { test } from "vitest";
import { buildDevice } from "../src/build/index.ts";
import { foldLid, turnPart } from "../src/turning.ts";

const PARTS = {
  "film-projector-16mm": ["reel-feed", "reel-take-up", "sprocket-upper", "sprocket-lower"],
  "slide-projector": ["tray"],
  "coin-laundry-washer": ["drum"],
  "gaming-tower": ["fan-1", "fan-2", "fan-3", "fan-back", "fan-cooler"],
  "gaming-mouse": ["wheel"],
  "drinks-machine-white": ["flap"],
  "air-conditioner-outdoor-unit": ["fan"],
  "round-tube-television": ["knob-volume", "knob-channel", "knob-contrast", "knob-brightness"],
} as const;

for (const [key, names] of Object.entries(PARTS))
  test(`${key}: each part that turns is one part of the model, about an axis of length one`, () => {
    const nodes = [...buildDevice(key).model.nodes.entries()].filter(([, node]) => node.extras?.turn);
    assert.deepEqual(nodes.map(([name]) => name).sort(), [...names].sort());
    for (const [name, { extras }] of nodes) {
      const { name: said, axis } = (extras?.turn ?? {}) as { name: string; axis: readonly number[] };
      assert.equal(said, name);
      assert.ok(Math.abs(Math.hypot(...axis) - 1) < 1e-4, `${name}: ${axis}`);
    }
  });

test("turnPart turns the part it names about its axis, and says when there is none", () => {
  const set: number[][] = [];
  const quaternion = { set: (...each: number[]) => set.push(each) };
  const model = { children: [{ children: [{ userData: { turn: { name: "drum", axis: [0, 0, 1] as const } }, quaternion }] }, { userData: { turn: { name: "tray", axis: [0, 1, 0] as const } }, quaternion }] };
  assert.equal(turnPart(model, "drum", Math.PI), 1);
  assert.deepEqual(set[0].map((each) => Math.round(each * 1e6) / 1e6), [0, 0, 1, 0]);
  assert.equal(turnPart(model, "reel-feed", 1), 0);
  assert.equal(set.length, 1);
});

for (const key of ["macbook-pro-16-black", "lenovo-thinkpad-t480"])
  test(`${key}: its lid shuts onto the base with its picture and its print, and opens again to where it stood`, async () => {
    const { bytes } = buildDevice(key).glb();
    const { scene } = await new GLTFLoader().parseAsync(bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength) as ArrayBuffer, "");
    const size = () => {
      scene.updateMatrixWorld(true);
      return new THREE.Box3().setFromObject(scene, true).getSize(new THREE.Vector3());
    };
    const before = size();
    assert.ok(before.y > 0.2);
    assert.equal(foldLid(scene, 0), 3);
    const shut = size();
    assert.ok(shut.y < 0.03, `${shut.y}`);
    // the picture lies between the lid and the keys
    const box = (name: string) => new THREE.Box3().setFromObject(scene.getObjectByName(name) as THREE.Object3D, true);
    const screen = scene.children.flatMap((each) => [each, ...each.children]).find(({ name }) => name.startsWith("screen-"));
    assert.ok(screen && box(screen.name).max.y < box("lid").max.y);
    assert.equal(foldLid(scene, 1), 3);
    assert.ok(size().distanceTo(before) < 1e-5);
  });
