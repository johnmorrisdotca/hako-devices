import assert from "node:assert/strict";
import * as THREE from "three";
import { test } from "vitest";
import { GADGETS } from "../src/build/gadgets/index.ts";
import { buildDevice } from "../src/build/index.ts";
import type { Piece, Solid } from "../src/build/solid.ts";
import { STICKERED } from "../src/moving.ts";

const solids = (pieces: readonly Piece[]) => pieces.filter((piece): piece is Solid => "mesh" in piece && piece.only !== "mesh");
/** The shapes a drawing is made from, where they stand. */
const drawn = (pieces: readonly Piece[], name: string) => solids(pieces).map((piece) => {
  const mesh = new THREE.Mesh((piece.line ?? piece.mesh).clone().applyMatrix4(piece.at), new THREE.MeshBasicMaterial({ side: THREE.DoubleSide }));
  mesh.name = name;
  return mesh;
});

test("a line drawing shows the paper of a label and its picture, and the device does not lie over them", () => {
  for (const key of STICKERED) {
    const { pieces, sticker } = GADGETS[key]();
    assert.ok(sticker, key);
    const [paper, ...shapes] = solids(sticker.art);
    const svg = buildDevice(key).svg();
    assert.ok(svg.includes(`fill="${paper.colour}"`), `${key}: the paper is in the drawing`);
    assert.ok(shapes.some((shape) => shape.colour !== paper.colour && svg.includes(`fill="${shape.colour}"`)), `${key}: a shape of the picture is in the drawing`);
    const rest = drawn(pieces, "device");
    const [a, b, c] = [0, 1, 2].map(() => new THREE.Vector3());
    for (const [which, some] of [["paper", [paper]], ["picture", shapes]] as const) {
      let [seen, under] = [0, 0];
      for (const mesh of drawn(some, "label")) {
        const flat = mesh.geometry.index ? mesh.geometry.toNonIndexed() : mesh.geometry;
        const p = flat.getAttribute("position");
        for (let i = 0; i < p.count; i += 3 * Math.max(1, Math.floor(p.count / 90))) {
          for (const [k, corner] of [a, b, c].entries()) corner.fromBufferAttribute(p, i + k);
          const looks = b.clone().sub(a).cross(c.clone().sub(a)).normalize();
          if (looks.lengthSq() < 0.5) continue;
          const middle = a.clone().add(b).add(c).divideScalar(3);
          const over = new THREE.Raycaster(middle.addScaledVector(looks, 0.001), looks, 0, 3).intersectObjects(rest).length > 0;
          if (over) under++;
          else seen++;
        }
      }
      // a label bent over an edge may touch its case there
      assert.ok(seen > 2 * under, `${key}: ${under} of ${seen + under} places of the ${which} lie under a part of the device`);
    }
  }
});

test("the whole of a label's paper lies above the device in the mesh, from its corners to its middle", () => {
  const wrong: string[] = [];
  for (const key of STICKERED) {
    const { pieces, sticker } = GADGETS[key]();
    assert.ok(sticker, key);
    const laid = (piece: Solid) => new THREE.Mesh(piece.mesh.clone().applyMatrix4(piece.at), new THREE.MeshBasicMaterial({ side: THREE.DoubleSide }));
    // a clear window over a label hides nothing of it
    const body = pieces.filter((piece): piece is Solid => "mesh" in piece && piece.only !== "drawing" && piece.mat !== "clear").map(laid);
    const [paper] = sticker.plain;
    const g = laid(paper).geometry;
    const flat = g.index ? g.toNonIndexed() : g;
    const p = flat.getAttribute("position");
    g.computeBoundingBox();
    const step = (g.boundingBox as THREE.Box3).getSize(new THREE.Vector3()).length() / 14;
    const [a, b, c] = [0, 1, 2].map(() => new THREE.Vector3());
    const covered: string[] = [];
    let count = 0;
    for (let i = 0; i < p.count; i += 3) {
      for (const [k, corner] of [a, b, c].entries()) corner.fromBufferAttribute(p, i + k);
      const looks = b.clone().sub(a).cross(c.clone().sub(a)).normalize();
      if (looks.lengthSq() < 0.5) continue;
      const many = Math.max(1, Math.ceil(Math.max(a.distanceTo(b), b.distanceTo(c), c.distanceTo(a)) / step));
      for (let u = 0; u < many; u++)
        for (let v = 0; v < many - u; v++) {
          // just inside the three corners, and evenly between them
          const [s, t] = [u + 0.05, v + 0.05].map((n) => n / many);
          const at = a.clone().multiplyScalar(1 - s - t).addScaledVector(b, s).addScaledVector(c, t);
          count++;
          const hit = new THREE.Raycaster(at.clone().addScaledVector(looks, 0.001), looks, 0, 3).intersectObjects(body)[0];
          if (hit) covered.push(`${at.toArray().map((n) => n.toFixed(1))} under ${hit.distance.toFixed(2)} mm`);
        }
    }
    if (covered.length) wrong.push(`${key}: ${covered.length} of ${count} places are covered: ${covered.slice(0, 3).join("; ")}`);
  }
  assert.deepEqual(wrong, []);
});
