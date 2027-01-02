import assert from "node:assert/strict";
import { Vector2, Vector3 } from "three";
import { test } from "vitest";
import { buildDevice, type DeviceState } from "../src/build/index.ts";
import { drink } from "../src/build/gadgets/drink-bottles.ts";
import { CHOICES, DRINKS, layout, MACHINES, SIZES } from "../src/drinks.ts";
import { openingsOf, placesOf } from "../src/moving.ts";
import { STYLE_NAMES } from "../src/styles.ts";

const machine = (state?: DeviceState) => buildDevice(MACHINES[0], state).model;
const slot = (model: ReturnType<typeof machine>, name: string) => {
  const node = model.nodes.get(name);
  assert.ok(node, name);
  return node;
};

test("each of the thirty buttons is beneath its own drink, and each shape is shared", () => {
  const model = machine({ live: true });
  const places = placesOf(MACHINES[0]);
  assert.equal(Object.keys(places).length, 31);
  assert.equal(CHOICES.length, 30);
  const samples = new Set();
  const labels = new Map<string, ReturnType<typeof slot>["parts"]>();
  const counts = new Map<string, number>();
  const buttons = new Set();
  const lamps = new Set();
  const plates = new Set();
  for (const [index, choice] of CHOICES.entries()) {
    const button = `drink-${index + 1}`;
    const place = `sample-${index + 1}`;
    const item = slot(model, place);
    const key = slot(model, button);
    const x = (index % 10 - 4.5) * 104;
    const y = 1500 - 270 * Math.floor(index / 10);
    assert.deepEqual(places[place].at, [x,y,292]);
    assert.deepEqual(item.at, places[place].at);
    assert.deepEqual(key.at, [x+19,y-23,378]);
    assert.equal(key.extras?.place, place);
    assert.equal(item.extras?.button, button);
    assert.equal(item.extras?.key, choice.drink);
    assert.deepEqual(places[place].takes, DRINKS);
    assert.deepEqual(key.extras?.press, [{ names: [button], travel: 2.5, mat: "drink-steel", tris: 108, dir: [0,0,1] }]);
    samples.add(item.parts);
    const label = slot(model, `label-${place}`);
    assert.deepEqual(label.at, item.at);
    assert.equal(label.extras?.on, "open-door");
    assert.equal(label.parts, labels.get(choice.design) ?? label.parts);
    labels.set(choice.design, label.parts);
    counts.set(choice.design, (counts.get(choice.design) ?? 0) + 1);
    buttons.add(key.parts);
    lamps.add(slot(model, `lamp-${button}`).parts);
    plates.add(slot(model, `price-${button}`).parts);
  }
  assert.deepEqual([samples.size,buttons.size,lamps.size,plates.size],[5,1,3,3]);
  assert.equal(new Set(labels.values()).size, 12);
  assert.ok(Math.max(...counts.values()) <= 3);
});

test("the slim case has two stocked rows of six, each with its own control and label", () => {
  const key = MACHINES[3];
  const { choices } = layout(key);
  const places = placesOf(key);
  assert.equal(Object.keys(places).length,13);
  assert.equal(choices.length,12);
  assert.equal(new Set(choices.map(c=>c.design)).size,12);
  const built = buildDevice(key,{live:true, with:{chute:DRINKS[4]}});
  const m = built.model;
  for (const [i,choice] of choices.entries()) {
    const sample = slot(m,`sample-${i+1}`);
    const button = slot(m,`drink-${i+1}`);
    const x = (i%6-2.5)*104;
    const y = i<6 ? 1500 : 1230;
    assert.deepEqual(sample.at,[x,y,292]);
    assert.deepEqual(button.at,[x+19,y-23,378]);
    assert.equal(button.extras?.place,choice.place);
    assert.equal(sample.extras?.button,choice.button);
    assert.equal(sample.extras?.key,choice.drink);
    assert.equal(slot(m,`label-${choice.place}`).extras?.on,"open-door");
    assert.ok(m.nodes.has(`lamp-${choice.button}`) && m.nodes.has(`price-${choice.button}`));
  }
  assert.equal(slot(m,"chute").extras?.on,"open-door");
  assert.equal(slot(m,"open-flap").extras?.on,"open-door");
  assert.equal(slot(m,"press").extras?.on,"open-door");
  assert.equal(m.wires.length,1);
  assert.deepEqual(openingsOf(key).door.hinge.at,[-385,930,221]);
  assert.deepEqual(openingsOf(key).flap.hinge.at,[-140,360,366]);
  const open = buildDevice(key,{open:{door:1,flap:1},with:{chute:DRINKS[3]},pressed:["drink-12","return"]});
  assert.ok(slot(open.model,"sample-12").at[2]>800);
  assert.ok(open.glb().bytes.length<300000);
  for (const style of STYLE_NAMES) assert.ok(Buffer.byteLength(open.svg(style))<14000);
});

test("every triangle of every stroke clears the paper and stays within the front 100 degrees", () => {
  for (const { drink: key, design } of CHOICES) {
    const radius = SIZES[key][0] / 2 + 0.04;
    for (const small of [true, false]) {
      const art = drink(key, small, design).sticker?.art;
      assert.ok(art);
      for (const stroke of art.slice(2,-1)) {
        const pos = stroke.mesh.getAttribute("position");
        assert.ok(stroke.pen);
        const segments = stroke.pen.lines.reduce((sum,line) => sum + line.length - 1, 0);
        assert.ok(pos.count >= 6 * segments, design);
        for (let i = 0; i < pos.count; i += 3) {
          const points = [i, i+1, i+2].map(j => new Vector2(pos.getX(j), pos.getZ(j)));
          const angles = points.map(p => Math.atan2(p.x, p.y));
          const low = Math.min(...angles);
          const high = Math.max(...angles);
          assert.ok(low >= -Math.PI * 50 / 180 && high <= Math.PI * 50 / 180, design);
          // A tangent separates the entire triangle from the cylinder if all three corners clear it.
          const middle = (low + high) / 2;
          const normal = new Vector2(Math.sin(middle), Math.cos(middle));
          assert.ok(points.every(p => p.dot(normal) > radius), design);
        }
      }
    }
  }
});

test("a vacant shelf, a different drink and a bottle lying behind the flap", () => {
  const model = machine({ with: { "sample-1": "none", "sample-2": DRINKS[0], chute: DRINKS[3] } });
  assert.ok(!model.nodes.has("sample-1"));
  assert.ok(!model.nodes.has("label-sample-1"));
  assert.ok(model.nodes.has("drink-1"));
  assert.equal(slot(model,"sample-2").extras?.key,DRINKS[0]);
  assert.equal(slot(model,"sample-2").parts,slot(model,"sample-10").parts);
  assert.equal(slot(model,"label-sample-2").parts,slot(model,"label-sample-10").parts);
  const chute = slot(model,"chute");
  assert.equal(chute.extras?.key,DRINKS[3]);
  assert.equal(placesOf(MACHINES[0]).chute.under,"flap");
  const up = new Vector3(0,1,0).transformDirection(chute.linear);
  assert.deepEqual(up.toArray(),[1,0,0]);
  assert.throws(() => machine({ with: { "sample-1": "pi4" } }));
});

test("the flap hinges on the door, and the lever slides down independently of the buttons", () => {
  const { door, flap } = openingsOf(MACHINES[0]);
  assert.deepEqual(door.hinge, { at: [-590,930,221], axis: [0,1,0] });
  assert.deepEqual(flap.hinge, { at: [-210,360,366], axis: [1,0,0] });
  assert.deepEqual([door.angle,flap.angle],[-100,58]);
  const shut = machine({ live: true });
  const open = machine({ open: { door: 1, flap: 1 } });
  assert.equal(slot(open,"open-flap").extras?.on,"open-door");
  assert.ok(slot(open,"sample-30").at[2] > 1200);
  assert.deepEqual(slot(open,"label-sample-30").at, slot(open,"sample-30").at);
  const held = machine({ pressed: ["return","drink-4"] });
  const lever = (model: typeof held) => {
    const mesh = slot(model,"press").parts.get("drink-steel")?.[0];
    assert.ok(mesh);
    mesh.computeBoundingBox();
    assert.ok(mesh.boundingBox);
    return mesh.boundingBox.max.y;
  };
  assert.equal(lever(shut)-lever(held),12);
  assert.equal(slot(shut,"drink-4").at[2]-slot(held,"drink-4").at[2],2.5);
  assert.deepEqual(slot(shut,"drink-5").at,slot(held,"drink-5").at);
});

test("the drinks and each colour of the cabinet fit the budgets and build twice alike", () => {
  for (const key of [...MACHINES,...DRINKS]) {
    const built = buildDevice(key);
    const again = buildDevice(key);
    const bytes = built.glb().bytes;
    assert.ok(bytes.length < 300_000, key);
    assert.deepEqual(bytes,again.glb().bytes);
    if (key.startsWith("drinks-machine")) {
      assert.deepEqual(built.size,[key.startsWith('drinks-machine-slim') ? 780 : 1190,768,1830]);
      assert.deepEqual(built.printAreas(),["front"]);
    }
    for (const style of STYLE_NAMES) {
      const svg = built.svg(style);
      assert.ok(Buffer.byteLength(svg) < 14_000, key);
      assert.equal(svg,again.svg(style));
    }
  }
});
