import assert from "node:assert/strict";
import * as THREE from "three";
import { test } from "vitest";
import { DISCS } from "../src/build/gadgets/discs.ts";
import { RECORDS } from "../src/build/gadgets/records.ts";
import { buildDevice } from "../src/build/index.ts";
import { hasSticker } from "../src/moving.ts";

test("the label of a disc or a record lies above the face under it, on the front, and on the back where both sides are read", () => {
  const keys = [...Object.keys(DISCS), ...Object.keys(RECORDS)].filter(hasSticker);
  assert.equal(keys.length, 14);
  for (const key of keys) {
    for (const sticker of ["art", "plain"] as const) {
      const built = buildDevice(key, { sticker });
      const meshes = [...built.model.nodes].flatMap(([id, node]) => [...node.parts.values()].flat().map((geometry) => {
        const mesh = new THREE.Mesh(geometry);
        mesh.position.set(...node.at);
        mesh.updateMatrixWorld();
        mesh.name = id;
        return mesh;
      }));
      const box = new THREE.Box3();
      for (const mesh of meshes) box.expandByObject(mesh);
      const middle = box.getCenter(new THREE.Vector3());
      // how far out the label goes, and the hole in it
      const out = meshes.filter((mesh) => mesh.name === "sticker").flatMap((mesh) => {
        const p = mesh.geometry.getAttribute("position");
        return Array.from({ length: p.count }, (_, i) => new THREE.Vector3().fromBufferAttribute(p, i).applyMatrix4(mesh.matrixWorld)).map((v) => Math.hypot(v.x - middle.x, v.y - middle.y));
      });
      const [inner, outer] = [out.reduce((a, b) => Math.min(a, b)), out.reduce((a, b) => Math.max(a, b))];
      for (const way of ["laserdisc", ...Object.keys(RECORDS)].includes(key) ? [1, -1] : [1]) {
        for (let k = 0; k < 60; k++) {
          const [r, turn] = [inner + (outer - inner) * (0.06 + 0.88 * ((k * 7) % 12) / 11), k * 0.61];
          const ray = new THREE.Raycaster(new THREE.Vector3(middle.x + r * Math.cos(turn), middle.y + r * Math.sin(turn), middle.z + way * 10), new THREE.Vector3(0, 0, -way), 0, 10);
          const hits = ray.intersectObjects(meshes);
          const [label, face] = [hits.filter((hit) => hit.object.name === "sticker").at(-1), hits.find((hit) => hit.object.name !== "sticker")];
          const say = `${key}, ${sticker}, ${way > 0 ? "front" : "back"}, ${r.toFixed(1)} mm out`;
          assert.ok(label && face, say);
          assert.ok(face.distance - label.distance > 0.02, `${say}: the label's paper is ${(face.distance - label.distance).toFixed(3)} mm above the face`);
        }
      }
    }
  }
});
