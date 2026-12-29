import assert from "node:assert/strict";
import { Box3, Euler, Matrix4 } from "three";
import { test } from "vitest";
import { SLAB_BODIES } from "../src/build/bodies.ts";
import { Box, buildDevice } from "../src/build/index.ts";
import { slabOptions } from "../src/build/slab-body.ts";
import type { SlabAdd } from "../src/build/tablets.ts";
import { WATCH_BODIES } from "../src/build/watch-bodies.ts";
import { DEVICES } from "../src/catalogue.ts";

function parts(key: string) {
  const body = SLAB_BODIES.find((row) => row.key === key);
  const size = DEVICES.find((row) => row.key === key)?.size;
  assert.ok(body && size);
  const [w, h, t] = size;
  const options = slabOptions(body, [w, h, t], "phone");
  const shapes: { material: string; bounds: Box3 }[] = [];
  const add: SlabAdd = (material, geometry, at, turn = [0, 0, 0]) => {
    geometry.computeBoundingBox();
    const rotation = new Euler(...turn.map((angle) => angle * Math.PI / 180));
    const matrix = new Matrix4().makeRotationFromEuler(rotation).setPosition(...at);
    const bounds = geometry.boundingBox!.applyMatrix4(matrix);
    shapes.push({ material, bounds });
  };
  options.back!(add, { w, h, t }, new Box(key), new Matrix4());
  return { shapes, body, w, h, t };
}

test("a separate rim stands on the plate at each lens position", () => {
  for (const key of ["iphone-17-pro", "iphone-18-pro-max", "google-pixel-8-pro", "samsung-galaxy-s24-ultra", "samsung-galaxy-s26-ultra", "ipad-air-13-inch-m2"]) {
    const { shapes, body, w, h, t } = parts(key);
    const { plateau, rise, lenses } = body.back;
    assert.ok(rise);
    if (plateau) assert.ok(shapes.some(({ bounds }) => Math.abs(bounds.min.z + t + plateau[5]) < 0.001 && bounds.max.z >= -t));
    for (const [x, y, r] of lenses) {
      const up = plateau && x >= plateau[0] && x <= plateau[0] + plateau[2] && y >= plateau[1] && y <= plateau[1] + plateau[3] ? plateau[5] : 0;
      const [cx, cy] = body.landscape ? [y - w / 2, h - x] : [w / 2 - x, h - y];
      const total = up ? rise : body.back.separateRise ?? rise;
      const rim = shapes.find(({ bounds }) => Math.abs(bounds.min.x - cx + r) < 0.001 && Math.abs(bounds.max.y - cy - r) < 0.001 && Math.abs(bounds.min.z + t + total) < 0.001);
      assert.ok(rim, key);
      assert.ok(rim.bounds.max.z >= -t - up && rim.bounds.max.z < -t - up + 0.1, key);
      const glass = shapes.find(({ material, bounds }) => material === "black-glass" && Math.abs(bounds.min.x - cx + r * 0.86) < 0.001 && bounds.min.z > rim.bounds.min.z && bounds.max.z < rim.bounds.max.z);
      assert.ok(glass, key);
    }
  }
});

test("the same camera row produces identical bytes", () => {
  const build = () => buildDevice("iphone-17-pro").glb().bytes;
  assert.deepEqual(build(), build());
});

test("watch domes keep their radius, projection and glass", () => {
  for (const watch of WATCH_BODIES) {
    const { shapes, t } = parts(watch.key);
    const r = watch.back.lenses[0][2];
    const rise = watch.back.rise!;
    const ring = shapes.find(({ material, bounds }) => material === "steel" && Math.abs(bounds.min.z + t + rise - 0.02) < 0.001);
    assert.ok(ring, watch.key);
    assert.ok(Math.abs(ring.bounds.max.x - ring.bounds.min.x - 2 * r) < 0.001);
    assert.ok(Math.abs(ring.bounds.max.z + t - 0.02) < 0.001);
    assert.ok(shapes.some(({ material, bounds }) => material === "alu-dark" && Math.abs(bounds.min.z + t + rise + 0.012) < 0.001));
  }
});

test("slabs with cameras fit the size limit", () => {
  const keys = SLAB_BODIES.filter(({ back, sensorDome }) => back.lenses.length && !sensorDome).map(({ key }) => key);
  keys.push("ipad-air", ...DEVICES.filter(({ key }) => key.startsWith("ipad-pro")).map(({ key }) => key));
  const sizes = keys.map((key) => [key, buildDevice(key).glb().bytes.length] as const);
  assert.deepEqual(sizes.filter(([, size]) => size >= 307200), []);
});
