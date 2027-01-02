import assert from "node:assert/strict";
import { Mesh, type Object3D, Vector2, Vector3 } from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { test } from "vitest";
import { batchDrinkDoor, buildDevice, type DeviceState } from "../src/build/index.ts";
import { DRINKS, layout, MACHINES } from "../src/drinks.ts";

async function load(key: string, state?: DeviceState) {
  const bytes = buildDevice(key,state).glb().bytes;
  return (await new GLTFLoader().parseAsync(bytes.slice().buffer,"")).scene;
}

interface Face {
  material: string;
  normal: Vector3;
  points: Vector3[];
  flat: Vector2[];
  min: Vector2;
  max: Vector2;
}

// A common edge is a joint. Only positive-area intersection counts.
function overlap(a: Face, b: Face) {
  if (a.min.x >= b.max.x || a.max.x <= b.min.x || a.min.y >= b.max.y || a.max.y <= b.min.y) return false;
  if (a.normal.dot(b.normal) < 0.999999) return false;
  for (const [one, other] of [[a,b],[b,a]]) {
    if (other.points.some(p => Math.abs(one.normal.dot(p.clone().sub(one.points[0]))) > 0.04)) return false;
    for (let i=0; i<3; i++) {
      const axis = one.flat[i].clone().sub(one.flat[(i+1)%3]).normalize();
      axis.set(-axis.y,axis.x);
      const first = one.flat.map(p=>axis.dot(p));
      const second = other.flat.map(p=>axis.dot(p));
      if (Math.min(Math.max(...first),Math.max(...second)) - Math.max(Math.min(...first),Math.min(...second)) < 0.001) return false;
    }
  }
  return true;
}

function conflicts(scene: Object3D) {
  // Work in millimetres, allowing for the two independent 16-bit node scales.
  scene.updateMatrixWorld(true);
  const planes = new Map<string,Face[]>();
  const faults = new Set<string>();
  scene.traverse(node => {
    if (!(node instanceof Mesh)) return;
    const { geometry, material } = node;
    const pos = geometry.getAttribute("position");
    const index = geometry.index;
    const vertices = Array.from({length:pos.count},(_,i) =>
      new Vector3().fromBufferAttribute(pos,i).applyMatrix4(node.matrixWorld).multiplyScalar(1000));
    for (let i=0; i<index.count; i+=3) {
      const points = [vertices[index.getX(i)],vertices[index.getX(i+1)],vertices[index.getX(i+2)]];
      const [a,b,c] = points;
      const normal = b.clone().sub(a).cross(c.clone().sub(a));
      if (normal.lengthSq()<1e-10) continue;
      normal.normalize();
      const abs = normal.toArray().map(Math.abs);
      const axis = abs.indexOf(Math.max(...abs));
      if (normal.getComponent(axis)<0) normal.negate();
      const flat = points.map(p=>new Vector2(p.getComponent((axis+1)%3),p.getComponent((axis+2)%3)));
      const min = new Vector2(Infinity,Infinity);
      const max = new Vector2(-Infinity,-Infinity);
      for (const p of flat) {
        min.min(p);
        max.max(p);
      }
      const face = {material: material.name,normal,points,flat,min,max};
      const distance = Math.floor(normal.dot(a)*10);
      const direction = normal.toArray().map(n=>Math.round(n*100)).join(",");
      for (const d of [distance-1,distance,distance+1]) {
        const group = planes.get(`${direction}:${d}`);
        if (!group) continue;
        for (const other of group) {
          if (face.material === other.material || !overlap(face,other)) continue;
          const where = a.clone().add(b).add(c).divideScalar(3).round().toArray();
          faults.add(`${node.name} ${face.material}/${other.material} at ${where} normal ${direction}`);
        }
      }
      const key = `${direction}:${distance}`;
      const list = planes.get(key) ?? [];
      list.push(face);
      planes.set(key,list);
    }
  });
  return [...faults];
}

test("no different finishes occupy the same area in the exported drinks or cabinets", async () => {
  for (const key of DRINKS) assert.deepEqual(conflicts(await load(key)),[],key);
  for (const key of MACHINES) {
    const pressed = [...layout(key).choices.map(c=>c.button),"return"];
    const states: DeviceState[] = [
      {}, {live:true}, {pressed}, {open:{door:1}}, {open:{flap:1}},
      {open:{door:1,flap:1}}, {live:true,pressed,open:{door:1,flap:1}},
      ...DRINKS.map(chute=>({live:true,pressed,open:{door:1,flap:1},with:{chute}})),
      {with:{"sample-1":DRINKS[0],chute:DRINKS[3]}},
    ];
    for (const state of states) assert.deepEqual(conflicts(await load(key,state)),[],`${key} ${JSON.stringify(state)}`);
  }
},180000);

function rendered(scene: Object3D) {
  const draws = new Map<string,number>();
  scene.traverse(node => {
    if (!(node instanceof Mesh)) return;
    const name = node.material.name;
    draws.set(name,(draws.get(name) ?? 0) + node.geometry.index.count);
  });
  return draws;
}

test("the viewer draws the fixed display once per material and keeps the controls and swaps", async () => {
  for (const key of [MACHINES[0],MACHINES[3]]) {
    const {choices} = layout(key);
    for (const state of [{}, {live:true,pressed:["drink-1","return"],with:{"sample-1":DRINKS[0],"sample-2":"none"}}]) {
      const scene = await load(key,state);
      const before = rendered(scene);
      const door = scene.getObjectByName("open-door");
      assert.ok(door);
      const keycap = scene.getObjectByName("drink-1");
      assert.ok(keycap instanceof Mesh);
      const original = keycap.geometry;
      const sample = scene.getObjectByName("sample-1");
      assert.ok(sample);
      const label = scene.getObjectByName("label-sample-1");
      assert.ok(label);
      const light = scene.getObjectByName("lamp-drink-1");
      assert.ok(light instanceof Mesh);
      const name = light.material.name;
      batchDrinkDoor(scene);
      assert.deepEqual(rendered(scene),before);
      assert.equal(door.children.length,rendered(door).size);
      if (!state.live) assert.equal(door.children.length,29);
      assert.equal(scene.getObjectByName("drink-1"),keycap);
      assert.equal(keycap.geometry,original);
      assert.equal(scene.getObjectByName("sample-1")?.userData.key,state.with?.["sample-1"] ?? choices[0].drink);
      assert.equal(scene.getObjectByName("label-sample-1")?.children.length,0);
      assert.ok(door.children.some(child => child instanceof Mesh && child.material.name===name));
      if (state.live) {
        assert.equal(name,"drink-cold");
        assert.equal(scene.getObjectByName("sample-2"),undefined);
        assert.ok(scene.getObjectByName("press"));
      } else {
        let draws = 0;
        scene.traverse(node => { if (node instanceof Mesh) draws++; });
        assert.equal(draws,choices.length === 30 ? 67 : 49);
      }
      for (const button of choices) assert.ok(scene.getObjectByName(button.button) instanceof Mesh);
      for (const name of ["open-flap","trail","print-front"]) assert.ok(scene.getObjectByName(name));
      batchDrinkDoor(scene);
      assert.deepEqual(rendered(scene),before);
    }
  }
},30000);
