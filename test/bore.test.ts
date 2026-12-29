import assert from "node:assert/strict";
import * as THREE from "three";
import { test } from "vitest";
import { bored, mouth, phones, type Socket } from "../src/build/bore.ts";
import { buildDevice } from "../src/build/index.ts";
import { box, disc, type Material } from "../src/build/kit.ts";

type Parts = ReadonlyMap<Material, THREE.BufferGeometry[]>;

/** The parts as meshes seen from both sides, so that a ray meets every wall. */
const solid = (parts: Parts) =>
  [...parts.values()].flat().map((geometry) => new THREE.Mesh(geometry, new THREE.MeshBasicMaterial({ side: THREE.DoubleSide })));
/** How far a ray goes before it meets something. */
const reach = (meshes: THREE.Mesh[], from: THREE.Vector3, way: THREE.Vector3) => new THREE.Raycaster(from, way).intersectObjects(meshes)[0]?.distance ?? Number.POSITIVE_INFINITY;

// as a device's parts are by the time they are cut: every triangle its own three corners
const dot = (r: number, x: number, z = 0.02) => disc(r, 18).toNonIndexed().translate(x, 0, z);
const slab = (holes: THREE.BufferGeometry[], material: Material = "case-black"): Parts =>
  new Map<Material, THREE.BufferGeometry[]>([
    [material, [box(60, 20, 10).toNonIndexed().translate(0, 0, -5)]],
    ["hole", holes],
  ]);
const DOWN = new THREE.Vector3(0, 0, -1);

test("a headphone socket is a hole: nothing on its axis until the floor, and the far side is whole", () => {
  const sockets: Socket[] = [];
  const meshes = solid(bored(slab([phones(dot(1.8, 0))]), (socket) => sockets.push(socket)));
  for (const [x, y] of [
    [0.01, 0.02],
    [1, 0.6],
    [-0.9, -1.1],
  ]) {
    const far = reach(meshes, new THREE.Vector3(x, y, 5), DOWN);
    assert.ok(far > 5 + 8 && far < 5 + 10, `${x},${y}: ${far}`);
    assert.ok(Math.abs(reach(meshes, new THREE.Vector3(x, y, -20), new THREE.Vector3(0, 0, 1)) - 10) < 0.01);
  }
  // round the mouth the surface is as it was
  for (let k = 0; k < 16; k++) {
    const turn = (Math.PI * k) / 8 + 0.05;
    assert.ok(Math.abs(reach(meshes, new THREE.Vector3(2.3 * Math.cos(turn), 2.3 * Math.sin(turn), 5), DOWN) - 5) < 0.05);
  }
  assert.equal(sockets.length, 1);
  assert.equal(sockets[0].kind, "phones");
  assert.ok(sockets[0].at.length() < 0.05 && sockets[0].into.distanceTo(DOWN) < 0.001);
});

test("a socket of another shape is opened as deep as it is marked", () => {
  const shape = new THREE.ShapeGeometry(new THREE.Shape([new THREE.Vector2(-4, -1), new THREE.Vector2(4, -1), new THREE.Vector2(4, 1), new THREE.Vector2(-4, 1)]), 1).toNonIndexed();
  // a mouth needs enough corners to be read as one
  const parts = slab([mouth(mergedTwice(shape), 6).translate(0, 0, 0.02)]);
  const far = reach(solid(bored(parts)), new THREE.Vector3(3, 0.5, 5), DOWN);
  assert.ok(Math.abs(far - 11) < 0.1, String(far));
});

test("dots that are no socket stay as they are drawn", () => {
  const screws = slab([-20, -10, 10, 20].map((x) => dot(2.2, x)));
  assert.equal(bored(screws), screws);
  const small = slab([dot(1.2, 0)]);
  assert.equal(bored(small), small);
  const pupil = slab([dot(2, 0)], "black-glass");
  assert.ok(Math.abs(reach(solid(bored(pupil)), new THREE.Vector3(0.01, 0.02, 5), DOWN) - 4.98) < 0.01);
});

test("on real devices, curved edges and all, a plug goes in and the skin round the socket is whole", () => {
  const keys = ["ipod-classic-2007", "ipod-nano-7th-generation", "iphone-6", "google-nexus-5", "ipad-air-2", "nintendo-switch", "game-gear", "sony-wm-2", "macbook-air-13", "lenovo-thinkpad-x220", "pi4", "mac-mini-m1"];
  for (const key of keys) {
    let found = 0;
    for (const [, node] of buildDevice(key).model.nodes) {
      const sockets: Socket[] = [];
      const meshes = solid(bored(node.parts, (socket) => sockets.push(socket)));
      for (const socket of sockets) {
        if (socket.kind !== "phones" && socket.kind !== "audio") continue;
        found++;
        const way = socket.into;
        const across = new THREE.Vector3(Math.abs(way.y) > 0.9 ? 1 : 0, Math.abs(way.y) > 0.9 ? 0 : 1, 0).cross(way).normalize();
        const up = way.clone().cross(across);
        const from = (side: number, high: number) => socket.at.clone().addScaledVector(way, -3).addScaledVector(across, side).addScaledVector(up, high);
        const deep = reach(meshes, from(0.02, 0.03), way) - 3;
        assert.ok(deep > 2.5, `${key}: something ${deep} mm down the socket`);
        for (let k = 0; k < 8; k++) {
          const turn = (Math.PI * k) / 4 + 0.1;
          const rim = reach(meshes, from((socket.r + 0.2) * Math.cos(turn), (socket.r + 0.2) * Math.sin(turn)), way) - 3;
          assert.ok(rim < 2.5, `${key}: open beside the socket, ${rim}`);
        }
      }
    }
    assert.ok(found > 0, `${key} has no socket`);
  }
});

/** A flat shape with each triangle drawn four times smaller, so that it has the corners of a rounded one. */
function mergedTwice(shape: THREE.BufferGeometry): THREE.BufferGeometry {
  const from = shape.getAttribute("position");
  const out: number[] = [];
  for (let i = 0; i < from.count; i += 3) {
    const [a, b, c] = [0, 1, 2].map((k) => new THREE.Vector3().fromBufferAttribute(from, i + k));
    const [d, e, f] = [a.clone().lerp(b, 0.5), b.clone().lerp(c, 0.5), c.clone().lerp(a, 0.5)];
    for (const p of [a, d, f, d, b, e, f, e, c, d, e, f]) out.push(p.x, p.y, p.z);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(out, 3));
  return g;
}
