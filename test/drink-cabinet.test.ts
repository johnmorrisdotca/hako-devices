import assert from "node:assert/strict";
import { Box3, Line3, Mesh, PerspectiveCamera, Quaternion, Vector3 } from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { test, vi } from "vitest";
import { turnedOpen } from "../src/build/doors.ts";
import { buildDevice, type DeviceState } from "../src/build/index.ts";
import { wireLength } from "../src/build/wire.ts";
import { CHOICES, CHUTE_FLOOR, DRINKS, layout, MACHINES, SHELVES } from "../src/drinks.ts";
import { moveParts, type Stage } from "../src/element/moving.ts";
import { openingsOf } from "../src/moving.ts";
import { STYLE_NAMES } from "../src/styles.ts";

const key = MACHINES[0];
const model = (state?: DeviceState) => buildDevice(key,state).model;
type Model = ReturnType<typeof model>;

function boxes(m: Model, name: string, material?: string) {
  const node = m.nodes.get(name);
  assert.ok(node,name);
  return [...node.parts].flatMap(([mat,parts]) => {
    if (material && material !== mat) return [];
    return parts.map(g => {
      g.computeBoundingBox();
      const box = g.boundingBox?.clone();
      assert.ok(box);
      if (node.rotation) box.applyMatrix4(node.rotation);
      return box.translate(new Vector3(...node.at));
    });
  });
}

function bounds(m: Model, name: string, material?: string) {
  const box = new Box3();
  for (const part of boxes(m,name,material)) box.union(part);
  assert.ok(!box.isEmpty(),name);
  return box;
}

function find(parts: Box3[], x: number, y: number, z: number) {
  const part = parts.find(b => b.containsPoint(new Vector3(x,y,z)));
  assert.ok(part, `Missing part at ${x}, ${y}, ${z}`);
  return part;
}

test("stock channels, gates and ramp lead to the feed opening behind the door", () => {
  const m = model({open:{door:1}});
  const steel = boxes(m,"body","drink-steel");
  const dark = boxes(m,"body","drink-trim");
  const bank = find(steel,0,550,0);
  for (let i=0; i<9; i++) {
    const x = -540+90*i;
    assert.ok(find(steel,x,1100,0).intersectsBox(bank));
    assert.equal(find(dark,x+45,506,150).max.y,bank.min.y);
  }
  assert.ok(find(steel,270,1100,0).intersectsBox(bank));
  assert.ok(find(steel,408,1100,-141).intersectsBox(find(dark,408,1300,-71)));
  const ramp = find(steel,-210,294,4);
  const lip = find(steel,-210,227,202);
  assert.ok(lip.intersectsBox(ramp));
  assert.ok(lip.max.z >= 219 && lip.max.y > 228 && lip.max.y < 233);
  const shut = model();
  const panel = boxes(shut,"open-door","drink-steel");
  const liner = find(panel,0,955,219);
  assert.ok(find(panel,393,657,208).intersectsBox(liner));
  const lock = find(panel,554,500,208);
  assert.ok(lock.intersectsBox(liner));
  assert.ok(find(boxes(shut,"open-door","drink-trim"),578,500,187).intersectsBox(lock));
});

test("the case, shelves and rear fittings meet their supports in both widths", () => {
  for (const machine of [MACHINES[0],MACHINES[3]]) {
    const {width,half,window,center,offset,bays} = layout(machine);
    const m = buildDevice(machine).model;
    const steel = boxes(m,"body","drink-steel");
    const dark = boxes(m,"body","drink-trim");
    const shell = boxes(m,"body","drink-red");
    const back = find(dark,0,955,-172);
    const pitch = bays === 9 ? 90 : 80;
    for (let i=0;i<=bays;i++) {
      const x = 55-half+i*pitch;
      const bay = find(steel,x,1100,0);
      assert.equal(bay.min.z,back.max.z);
      if (i<bays) {
        const gate = find(dark,x+pitch/2,506,150);
        assert.equal(gate.min.x,bay.max.x);
        assert.equal(gate.max.x,find(steel,x+pitch,1100,0).min.x);
      }
    }
    assert.equal(find(steel,408+offset,1100,-141).min.z,back.max.z);
    const rear = find(shell,0,955,-378);
    for (const y of [1150,289]) {
      const panel = find(steel.filter(b=>b.max.z===-384),0,y,-384);
      const edge = find(steel,0,y+panel.getSize(new Vector3()).y/2,-381);
      assert.equal(edge.min.z,panel.max.z);
      assert.equal(edge.max.z,rear.min.z);
    }
    const vent = width-250;
    const backing = find(dark,0,289,-379.5);
    const jamb = find(steel,vent/2,289,-382);
    for (let i=0;i<11;i++) {
      const slat = find(steel,0,190+i*20,-382.5);
      assert.equal(slat.max.x,jamb.max.x);
      assert.equal(slat.min.x,-jamb.max.x);
    }
    for (const x of [-vent/4,vent/4]) {
      const hub = find(steel.filter(b=>b.max.z===-379.5 && b.min.z===-383.5),x,289,-382);
      const disc = find(dark.filter(b=>b.min.z===-380.5),x,289,-380);
      assert.equal(hub.max.z,backing.min.z);
      assert.equal(disc.max.z,backing.min.z);
      assert.equal(steel.filter(b => b.min.z === -381.5 && b.intersectsBox(hub)).length,5);
    }
    const liner = find(boxes(m,"open-door","drink-steel"),0,center,219);
    assert.equal(bounds(m,"open-door","drink-wall").min.z,liner.max.z);
    const strip = bounds(m,"open-door","drink-strip");
    for (const side of [-1,1]) {
      const mount = find(boxes(m,"open-door","drink-steel"),side*(window/2-5),1750,318);
      assert.ok(mount.intersectsBox(strip));
      assert.ok(mount.intersectsBox(find(boxes(m,"open-door","drink-red"),0,1808,318)));
    }
    const intake = find(boxes(m,"open-door","drink-trim"),0,118,360);
    assert.equal(intake.min.z,find(boxes(m,"open-door","drink-red"),0,955,360).max.z);
    for (const side of [-1,1]) {
      const edge = find(shell,side*(half-17),955,170);
      const gap = liner.min.z-edge.max.z;
      assert.ok(gap>=2 && gap<=5);
      const hinge = openingsOf(machine).door.hinge.at;
      for (let angle=0;angle<=100;angle++) {
        const z = hinge[2]+(side*half-hinge[0])*Math.sin(angle*Math.PI/180)-2*Math.cos(angle*Math.PI/180);
        if (side<0) assert.ok(z>edge.max.z);
      }
    }
  }
});

test("the flap clears the back and all five drinks throughout its swing", () => {
  const shut = model();
  const door = boxes(shut,"open-door","drink-trim");
  const floor = find(door,-210,152,300);
  const roof = find(door,-210,366,300);
  const flap = openingsOf(key).flap;
  const moving = boxes(shut,"open-flap");
  const pin = find(moving,-210,363,366);
  for (const x of [-512,92]) {
    const side = find(door,x,240,300);
    const bearing = find(boxes(shut,"open-door","drink-steel"),x,360,366);
    assert.equal(side.min.y,floor.max.y);
    assert.equal(side.max.y,roof.min.y);
    assert.ok(bearing.intersectsBox(side) && bearing.intersectsBox(pin));
  }
  const back = find(boxes(shut,"open-door","hole"),-210,198,222);
  for (const chute of DRINKS) {
    const m = model({with:{chute}});
    const drink = bounds(m,"chute");
    const holder = m.nodes.get("chute");
    assert.ok(holder);
    assert.equal(holder.extras?.on,"open-door");
    assert.ok(Math.abs(drink.min.y-CHUTE_FLOOR)<0.001,chute);
    assert.ok(drink.min.z > back.max.z && drink.max.z < floor.max.z);
    for (let degrees=0; degrees<=flap.angle; degrees++) {
      const turn = turnedOpen(flap,degrees/flap.angle);
      // Enclose the drink in a cylinder about its long axis, then measure the
      // distance from its centre to the swept rectangles in the flap's frame.
      const center = new Vector3(...holder.at);
      const radius = Math.max(drink.max.y-center.y,center.y-drink.min.y,drink.max.z-center.z,center.z-drink.min.z);
      center.applyMatrix4(turn.clone().invert());
      for (const part of moving) {
        assert.ok(part.distanceToPoint(center)>radius,chute);
        const swept = part.clone().applyMatrix4(turn);
        assert.ok(swept.min.z > back.max.z);
        assert.ok(swept.min.y > floor.max.y);
      }
    }
  }
});

test("both ends of the flap pin stay in their bearings when the door is already open", async () => {
  vi.stubGlobal("window", new EventTarget());
  try {
    for (const machine of [MACHINES[0],MACHINES[3]]) {
      const { door, flap } = openingsOf(machine);
      const { mouth } = layout(machine);
      for (const built of [{door:0,flap:0},{door:1,flap:0},{door:1,flap:1}]) {
        const bytes = buildDevice(machine,{open:built}).glb().bytes;
        const device = (await new GLTFLoader().parseAsync(bytes.slice().buffer,"")).scene;
        const carrier = device.getObjectByName("open-door");
        const rider = device.getObjectByName("open-flap");
        assert.ok(carrier && rider);
        const pin = rider.children.find(part => part instanceof Mesh && part.material.name === "drink-steel");
        assert.ok(pin instanceof Mesh);
        const vertices = pin.geometry.getAttribute("position");
        const stage: Stage = { device, camera: new PerspectiveCamera(), canvas: new EventTarget() as HTMLCanvasElement, step: null, wake: vi.fn() };
        const parts = moveParts(stage,false,vi.fn());
        try {
          // Locate the actual pin ends in the door's frame, independent of the
          // export's footprint centre and of the flap's own pivot metadata.
          const axis = new Vector3(...flap.hinge.axis).transformDirection(turnedOpen(door,built.door));
          const points = Array.from({length:vertices.count},(_,i) => new Vector3().fromBufferAttribute(vertices,i));
          const ends = [-1,1].map(side => {
            const bearing = new Vector3(...flap.hinge.at).addScaledVector(new Vector3(...flap.hinge.axis),side*(mouth/2+4))
              .applyMatrix4(turnedOpen(door,built.door)).sub(new Vector3(...door.hinge.at)).multiplyScalar(0.001);
            const seat = carrier.worldToLocal(bearing.add(carrier.getWorldPosition(new Vector3())));
            const far = Math.max(...points.map(p => side*p.dot(axis)));
            const end = new Box3().setFromPoints(points.filter(p => far-side*p.dot(axis)<0.0001)).getCenter(new Vector3());
            return {seat,end};
          });
          const check = () => {
            for (const {seat,end} of ends) {
              const error = pin.localToWorld(end.clone()).distanceTo(carrier.localToWorld(seat.clone()));
              assert.ok(error < 0.00005, `${machine} from ${JSON.stringify(built)}: ${error*1000} mm`);
            }
          };
          check();
          for (const open of [{door:1,flap:0},{door:1,flap:1},{door:0,flap:1},{door:0,flap:0},{door:1,flap:0}]) {
            parts.set({open});
            while (stage.step?.(0.05)) check();
            check();
            const turn = (open.flap-built.flap)*flap.angle*Math.PI/180;
            assert.ok(rider.quaternion.angleTo(new Quaternion().setFromAxisAngle(axis,turn)) < 1e-6);
          }
        } finally {
          parts.dispose();
        }
      }
    }
  } finally {
    vi.unstubAllGlobals();
  }
});

test("the glass, shelves and samples meet at every rail", () => {
  const m = model();
  const steel = boxes(m,"open-door","drink-steel");
  const trim = boxes(m,"open-door","drink-trim");
  const wall = bounds(m,"open-door","drink-wall");
  const glass = boxes(m,"open-door","drink-glass");
  for (const [i,y] of SHELVES.entries()) {
    const shelf = find(steel,0,y-3,292);
    assert.equal(shelf.min.z,wall.max.z);
    assert.equal(shelf.max.z,glass[i].min.z);
    assert.equal(shelf.max.y,glass[i].min.y);
    assert.equal(find(trim,0,y-10,352).max.y,y);
    assert.equal(glass[i].max.y,i ? SHELVES[i-1]-44 : wall.max.y);
    for (const x of [-548,548]) assert.ok(find(trim,x,y+50,354).intersectsBox(glass[i]));
    for (const choice of CHOICES.filter(c => c.at[1]===y)) {
      const sample = bounds(m,choice.place);
      assert.equal(sample.min.y,shelf.max.y);
      assert.ok(sample.min.z > shelf.min.z && sample.max.z < shelf.max.z);
      assert.ok(sample.max.y < glass[i].max.y);
    }
  }
});

test("payment fittings sit on the panel, with a pocket and finger space", () => {
  const m = model({live:true});
  const steel = boxes(m,"open-door","drink-steel");
  const trim = boxes(m,"open-door","drink-trim");
  const holes = boxes(m,"open-door","hole");
  const panel = find(trim,393,649,371);
  assert.equal(find(holes,366,790,373).min.z,panel.max.z);
  const reader = bounds(m,"open-door","drink-light");
  assert.equal(reader.min.z,panel.max.z);
  for (const [x,y,depth] of [[330,706,13],[393,622,13],[427,482,16]]) {
    const recess = find(trim,x,y,374);
    assert.equal(recess.max.z,377);
    assert.equal(recess.min.z,377-depth);
    assert.equal(find(holes,x,y,377-depth).max.z,recess.min.z);
  }
  const lip = find(steel,427,453,373);
  assert.equal(lip.max.y,458);
  assert.ok(lip.max.z > 377 && reader.max.x < lip.min.x);
  const grip = find(steel,555,650,381);
  for (const y of [593,707]) {
    const mount = find(steel,555,y,370);
    assert.equal(mount.max.z,grip.min.z);
    assert.equal(mount.min.z,363);
  }
  assert.equal(grip.min.z-find(trim,555,650,363).max.z,14);
  for (const machine of [key,MACHINES[3]]) {
    const x = 555+layout(machine).offset;
    const cabinet = buildDevice(machine).model;
    const plate = boxes(cabinet,"open-door","drink-trim");
    const edge = find(plate,x,642,361.5);
    assert.equal(edge.min.z,find(boxes(cabinet,"open-door","drink-red"),x,642,360).max.z);
    assert.equal(edge.max.z,find(plate,x,642,363).min.z);
  }
  assert.equal(find(steel,554,500,364).max.z,find(holes,554,500,369).min.z);
  assert.equal(bounds(m,"press").min.z,find(holes,462,705,372).max.z);
});

test("each cap stays inside its well and moves in both line drawings", () => {
  const shut = buildDevice(key,{live:true});
  const original = STYLE_NAMES.map(s=>shut.svg(s));
  const m = shut.model;
  for (const {button,travel} of CHOICES) {
    const plate = bounds(m,`price-${button}`,"drink-light");
    const rim = bounds(m,`price-${button}`,"drink-trim");
    const lamp = bounds(m,`lamp-${button}`);
    const up = bounds(m,button);
    assert.equal(lamp.min.z,plate.max.z);
    assert.equal(rim.min.z,plate.max.z);
    assert.ok(up.min.z-travel > plate.max.z && up.min.z-travel < rim.max.z);
    assert.ok(up.max.z-travel > rim.max.z);
    const pressed = buildDevice(key,{pressed:[button]});
    assert.equal(bounds(pressed.model,button).min.z,up.min.z-travel);
    for (const [i,style] of STYLE_NAMES.entries()) assert.notEqual(pressed.svg(style),original[i],button);
  }
},60000);

test("the base, hinge leaves and plug meet and the lifted cord clears its coil", () => {
  const m = model();
  const trim = boxes(m,"body","drink-trim");
  const steel = boxes(m,"body","drink-steel");
  const base = find(trim,0,57,0);
  assert.equal(base.max.y,find(boxes(m,"body","drink-red"),0,98,0).min.y);
  for (const x of [-510,510]) {
    for (const z of [-321,280]) {
      const foot = find(trim,x,18,z);
      assert.equal(foot.min.y,0);
      assert.equal(foot.max.y,base.min.y);
      assert.ok(foot.intersectsBox(base) || foot.intersectsBox(find(steel,x,57,236)));
    }
  }
  for (const y of [245,970,1670]) {
    const leaf = find(steel,-585,y,203);
    assert.ok(leaf.min.z<=188);
    assert.ok(leaf.intersectsBox(find(steel,-590,y,221)));
    assert.ok(leaf.intersectsBox(find(boxes(m,"open-door","drink-steel"),-575,y,229)));
  }
  const plug = find(boxes(m,"trail","drink-trim"),193,12,-820);
  assert.equal(plug.min.y,0);
  for (const z of [-826,-814]) assert.equal(find(boxes(m,"trail","drink-steel"),174,12,z).max.x,plug.min.x);
  const points = m.wires[0];
  assert.ok(Math.abs(wireLength(points)-1800)<0.01);
  assert.deepEqual(points[0],[350,118,-384]);
  assert.deepEqual(points.at(-1),[225,12,-820]);
  const path = points.map(p=>new Vector3(...p));
  const runs = path.slice(1).map((p,i)=>new Line3(path[i],p));
  for (const [i,a] of runs.entries()) {
    let along = 0;
    for (const b of runs.slice(i+1)) {
      if (along > 10) assert.ok(a.distanceSqToLine3(b)>49);
      along += b.distance();
    }
  }
});

test("a replacement brings its own price and lamp, and the loaded GLB reuses the upright meshes", async () => {
  const m = model({with:{"sample-14":DRINKS[0]}});
  assert.equal(m.nodes.get("price-drink-14")?.parts,m.nodes.get("price-drink-10")?.parts);
  assert.equal(m.nodes.get("lamp-drink-14")?.parts,m.nodes.get("lamp-drink-10")?.parts);
  const bytes = buildDevice(key,{live:true,with:{chute:DRINKS[3]}}).glb().bytes;
  const buffer = bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.byteLength) as ArrayBuffer;
  const { scene } = await new GLTFLoader().parseAsync(buffer,"");
  for (const prefix of ["","label-"]) {
    const shelf = scene.getObjectByName(`${prefix}sample-1`);
    const chute = scene.getObjectByName(`${prefix}chute`);
    assert.ok(shelf && chute);
    assert.ok(new Vector3(0,1,0).applyQuaternion(chute.quaternion).distanceTo(new Vector3(1,0,0))<0.00001);
    const meshes = (part: typeof chute) => part.children.map(child=>"geometry" in child && child.geometry);
    assert.ok(meshes(chute).length>0);
    assert.ok(meshes(chute).every((g,i)=>g && g===meshes(shelf)[i]));
  }
});

test("live and loaded states stay within both budgets", () => {
  const pressed = CHOICES.map(c=>c.button);
  for (const state of [
    {live:true},
    {live:true,pressed},
    {open:{flap:1},with:{chute:DRINKS[3]}},
    ...DRINKS.map(chute=>({live:true,pressed,open:{door:1,flap:1},with:{chute}})),
  ]) {
    const built = buildDevice(key,state);
    const size = built.glb().bytes.length;
    assert.ok(size<300000,String(size));
    for (const style of STYLE_NAMES) assert.ok(Buffer.byteLength(built.svg(style))<14000,style);
  }
},60000);
