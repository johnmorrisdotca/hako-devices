import assert from "node:assert/strict";
import { test } from "vitest";
import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { type ClockPart, clockTime, digitShows, handTurn, setClock } from "../src/clock.ts";
import { CLOCK_ROWS } from "../src/clock-rows.ts";
import { buildDevice } from "../src/build/index.ts";
import { stateOf } from "../src/moving.ts";

const KEYS = CLOCK_ROWS.map(([key]) => key);
const loaded = async (key: string, time?: string) => {
  const { bytes } = buildDevice(key, time ? { time } : undefined).glb();
  const { scene } = await new GLTFLoader().parseAsync(bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength) as ArrayBuffer, "");
  scene.updateMatrixWorld(true);
  return scene;
};
const partsOf = (scene: THREE.Object3D) => {
  const parts: { node: THREE.Object3D; part: ClockPart }[] = [];
  scene.traverse((node) => {
    if (node.userData.clock) parts.push({ node, part: node.userData.clock as ClockPart });
  });
  return parts;
};

test("a time is read as hours and minutes, with or without seconds, and nothing else is a time", () => {
  assert.deepEqual(clockTime("9:05"), { hours: 9, minutes: 5, seconds: 0 });
  assert.deepEqual(clockTime(" 21:05:30 "), { hours: 21, minutes: 5, seconds: 30 });
  assert.deepEqual(clockTime(new Date(2026, 0, 2, 3, 4, 5, 500)), { hours: 3, minutes: 4, seconds: 5.5 });
  for (const bad of ["24:00", "9:60", "9:5", "", "now", '"><script>', "12:00:61", new Date(Number.NaN), null, undefined]) assert.equal(clockTime(bad), null);
});

test("the hands turn clockwise, the hour hand creeping between the hours", () => {
  const at = { hours: 15, minutes: 30, seconds: 15.5 };
  assert.ok(Math.abs(handTurn("hour", at) - ((3 + 30.258333 / 60) / 12) * 2 * Math.PI) < 1e-4);
  assert.ok(Math.abs(handTurn("minute", at) - ((30 + 15.5 / 60) / 60) * 2 * Math.PI) < 1e-9);
  assert.equal(handTurn("second", at), Math.PI / 2);
  assert.ok(handTurn("sweep", at) > Math.PI / 2);
});

test("noon and midnight are twelve, and the first figure of a single hour stays dark", () => {
  for (const hours of [0, 12]) assert.ok(digitShows("hour", [12], { hours, minutes: 0, seconds: 0 }));
  assert.ok(!digitShows("hour-tens", [1], { hours: 9, minutes: 0, seconds: 0 }));
  assert.ok(digitShows("half", [1], { hours: 12, minutes: 0, seconds: 0 }));
  assert.ok(digitShows("near-hour", [1], { hours: 12, minutes: 40, seconds: 0 }));
  assert.ok(digitShows("fives", [8], { hours: 12, minutes: 44, seconds: 0 }));
});

test("a state keeps a time that can be read and drops one that cannot", () => {
  assert.deepEqual(stateOf({ time: "21:05" }), { time: "21:05" });
  assert.equal(stateOf({ time: '"><img>' }), undefined);
});

test.each(KEYS)("%s: setting its model to a time gives what building it at that time gives", async (key) => {
  const [set, built] = [await loaded(key), await loaded(key, "21:47:08")];
  const count = setClock(set, "21:47:08");
  assert.ok(count >= 2);
  set.updateMatrixWorld(true);
  const [a, b] = [partsOf(set), partsOf(built)];
  assert.equal(a.length, count);
  for (const { node, part } of a) {
    const twin = b.find((each) => each.node.name === node.name);
    assert.ok(twin, node.name);
    if ("unit" in part) assert.equal(node.visible, "unit" in twin.part && twin.part.shown, node.name);
    // a pendulum is built hanging straight, and only swings when it is set
    if ("swing" in part) continue;
    // the same points in the same places, a hand turned and a digit moved, to a twentieth of a millimetre
    const [p, q] = [new THREE.Box3().setFromObject(node, true), new THREE.Box3().setFromObject(twin.node, true)];
    assert.ok(p.min.distanceTo(q.min) < 5e-5 && p.max.distanceTo(q.max) < 5e-5, `${node.name} ${p.min.distanceTo(q.min)}`);
  }
});

test("a clock set twice, and set back, stands where it stood; a device that is no clock has nothing to set", async () => {
  const clock = await loaded("nixie-clock", "01:02:03");
  const before = partsOf(clock).map(({ node }) => node.position.toArray());
  setClock(clock, "23:59:59");
  setClock(clock, "23:59:59");
  setClock(clock, "01:02:03");
  for (const [i, { node }] of partsOf(clock).entries()) assert.ok(node.position.distanceTo(new THREE.Vector3(...before[i])) < 1e-9);
  assert.equal(setClock(clock, "soon"), 0);
  assert.equal(setClock(await loaded("tamagotchi-chain"), "12:00"), 0);
});

test("a drawing shows the time it is built at", () => {
  assert.notEqual(buildDevice("school-wall-clock", { time: "3:00" }).svg(), buildDevice("school-wall-clock").svg());
});
