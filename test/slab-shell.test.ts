import assert from "node:assert/strict";
import * as THREE from "three";
import { test } from "vitest";
import { buildDevice } from "../src/build/index.ts";
import { slabShell } from "../src/build/slab-shell.ts";

const shape = { w: 70, h: 146, r: 10, t: 8, back: 2.5, front: 1.4, line: 0.6 };

const points = (g: THREE.BufferGeometry) => Array.from({ length: g.getAttribute("position").count }, (_, i) => new THREE.Vector3().fromBufferAttribute(g.getAttribute("position"), i));

test("the front is part of the body: one line round them both, and nothing lies over or overhangs", () => {
  const { body, front } = slabShell(shape);
  const key = (p: THREE.Vector3) => p.toArray().map((v) => v.toFixed(4)).join();
  const onLine = (g: THREE.BufferGeometry) => new Set(points(g).filter((p) => Math.abs(p.z + shape.line) < 1e-6).map(key));
  assert.deepEqual([...onLine(front)].sort(), [...onLine(body)].sort());
  assert.ok(onLine(front).size > 60);
  // seen from the side, the skin only draws in from the side wall towards the front face
  const material = new THREE.MeshBasicMaterial({ side: THREE.DoubleSide });
  const meshes = [new THREE.Mesh(body, material), new THREE.Mesh(front, material)];
  let last = Number.POSITIVE_INFINITY;
  for (let z = -shape.front; z < -0.001; z += 0.05) {
    const hit = new THREE.Raycaster(new THREE.Vector3(100, 0.3, z), new THREE.Vector3(-1, 0, 0)).intersectObjects(meshes)[0];
    assert.ok(hit, `nothing at ${z}`);
    assert.ok(hit.point.x <= last + 1e-3, `the front overhangs at ${z}`);
    last = hit.point.x;
  }
  for (const g of [body, front]) {
    const box = new THREE.Box3().setFromPoints(points(g));
    assert.ok(box.max.x <= shape.w / 2 + 1e-4 && box.max.y <= shape.h / 2 + 1e-4);
  }
});

test("an iPod's face goes round the front edge and down the side before the steel back starts", () => {
  const built = buildDevice("ipod-classic-2007").model;
  const facts = built.slabFacts;
  assert.ok(facts);
  const back = facts.frame.clone().invert();
  const depth = (material: "alu" | "steel") => {
    const parts = built.nodes.get("body")?.parts.get(material) ?? [];
    return Math.min(...parts.flatMap((g) => points(g).map((p) => p.applyMatrix4(back)).filter((p) => Math.abs(p.x) > facts.w / 2 - 0.01).map((p) => p.z)));
  };
  assert.ok(depth("alu") < -3 && depth("alu") > -facts.t / 2, String(depth("alu")));
});
