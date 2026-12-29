import assert from "node:assert/strict";
import { test } from "vitest";
import { buildDevice } from "../src/build/index.ts";
import { extent } from "../src/build/kit.ts";
import { stateFrom } from "../src/element/attributes.ts";
import { stepsBetween } from "../src/element/dial.ts";
import { movesBetween, pressedWords } from "../src/element/moves.ts";
import { pressingOf, stateOf } from "../src/moving.ts";

const [KEYBOARD, MOUSE, PAD] = ["macintosh-keyboard", "apple-usb-mouse", "snes-controller"];
const node = (attributes: Record<string, string>) => ({ getAttribute: (name: string) => attributes[name] ?? null }) as unknown as Element;

interface Key {
  names: string[];
  travel: number;
  mat: string;
  tris: number;
  ink?: [string, number];
  dir: number[];
  pivot?: { at: number[]; axis: number[]; angle: number };
  lean?: { at: number[]; arms: number[][]; reach: number; bends?: true };
  down?: string[];
}

/** A built file as a view reads it: its words, and the corners of each key in millimetres about the node's own point. */
function fileOf(bytes: Uint8Array) {
  const data = new DataView(bytes.buffer, bytes.byteOffset);
  const length = data.getUint32(12, true);
  const json = JSON.parse(new TextDecoder().decode(bytes.subarray(20, 20 + length)));
  const bin = bytes.byteOffset + 20 + length + 8;
  const press = json.nodes.find((each: { name: string }) => each.name === "press");
  const keys: Key[] = press?.extras.press ?? [];
  const used = new Map<string, number>();
  const corners = keys.map((key) => {
    const primitive = json.meshes[press.mesh].primitives.find((each: { material: number }) => json.materials[each.material].name === key.mat);
    const [index, position] = [json.accessors[primitive.indices], json.accessors[primitive.attributes.POSITION]];
    const [indexView, positionView] = [json.bufferViews[index.bufferView], json.bufferViews[position.bufferView]];
    const from = used.get(key.mat) ?? 0;
    used.set(key.mat, from + key.tris);
    const ids = new Set<number>();
    for (let i = from * 3; i < (from + key.tris) * 3; i++) ids.add(index.componentType === 5125 ? data.getUint32(20 + length + 8 + indexView.byteOffset + i * 4, true) : data.getUint16(20 + length + 8 + indexView.byteOffset + i * 2, true));
    const packed = new Int16Array(bytes.buffer.slice(bin + positionView.byteOffset, bin + positionView.byteOffset + positionView.byteLength));
    return [...ids].map((id) => [0, 1, 2].map((c) => (packed[id * 4 + c] / 32767) * press.scale[0] * 1000));
  });
  const counts = new Map<string, number>();
  for (const primitive of press ? json.meshes[press.mesh].primitives : []) counts.set(json.materials[primitive.material].name, json.accessors[primitive.indices].count / 3);
  return { json, keys, corners, counts };
}

const middle = (points: number[][]) => [0, 1, 2].map((c) => points.reduce((sum, p) => sum + p[c], 0) / points.length);

test("the PS3 touch controls stay flush and the mains rocker turns about its centre", () => {
  const key = "playstation-3-original";
  const rest = fileOf(buildDevice(key, { live: true }).glb().bytes);
  const pressed = fileOf(buildDevice(key, { pressed: ["power", "eject", "mains"] }).glb().bytes);
  for (const name of ["power", "eject"]) {
    const i = rest.keys.findIndex((part) => part.names.includes(name));
    assert.equal(rest.keys[i].travel, 0);
    assert.deepEqual(pressed.corners[i], rest.corners[i]);
  }
  const i = rest.keys.findIndex((part) => part.names.includes("mains"));
  const pivot = rest.keys[i].pivot;
  assert.ok(pivot);
  assert.deepEqual(pivot.axis, [0, 1, 0]);
  const shifts = rest.corners[i].map((point, j) => pressed.corners[i][j][2] - point[2]);
  assert.ok(Math.min(...shifts) < -2.5 && Math.max(...shifts) > 2.5);
  assert.ok(Math.abs(middle(pressed.corners[i])[2] - pivot.at[2]) < 0.01);
});

test("the pressed attribute: names with commas between them, and present, even empty, the device is built to move", () => {
  assert.deepEqual(stateFrom(node({ pressed: "shift, a" })), { pressed: ["shift", "a"], live: true });
  assert.deepEqual(stateFrom(node({ pressed: "" })), { live: true });
  assert.equal(stateFrom(node({})), undefined);
  assert.equal(stateOf({ pressed: [] }), undefined);
  assert.equal(pressedWords({ pressed: ["shift"] }, "a", true), "shift, a");
  assert.equal(pressedWords({ pressed: ["shift", "a"] }, "shift", false), "a");
  assert.equal(pressedWords({ pressed: ["a"] }, "a", true), "a");
  assert.equal(pressedWords(undefined, "a", false), "");
});

test("a keyboard built to move has every key by its own name in one node, and is the same picture as before while nothing is down", () => {
  const [plain, live] = [buildDevice(KEYBOARD), buildDevice(KEYBOARD, { live: true })];
  assert.ok(!plain.model.nodes.has("press"));
  const { keys, counts, json } = fileOf(live.glb().bytes);
  assert.equal(keys.length, 58);
  assert.equal(new Set(keys.map((key) => key.names[0])).size, 58);
  for (const name of ["a", "z", "1", "0", "shift", "shift-right", "space", "return", "enter", "option", "command", "caps-lock", "backquote", "backslash"]) assert.ok(keys.some((key) => key.names[0] === name), name);
  for (const key of keys) assert.equal(key.travel, 3.5);
  // the keys' triangles are the whole of the node's mesh, in the order they are written: that is how a view finds a key
  // the caps and what is written on them
  assert.equal(json.meshes[json.nodes.find((each: { name: string }) => each.name === "press").mesh].primitives.length, 2);
  for (const [mat, count] of counts) assert.equal(keys.reduce((sum, key) => sum + (key.mat === mat ? key.tris : 0) + (key.ink?.[0] === mat ? key.ink[1] : 0), 0), count, mat);
  assert.equal(live.svg(), plain.svg());
  assert.deepEqual(live.size, plain.size);
  assert.ok(live.glb().bytes.length < plain.glb().bytes.length + 8 * 1024, `${live.glb().bytes.length}`);
});

test("a key that is pressed is down by its travel along its own way, the others stay, and the picture is framed as before", () => {
  // in the drawing its top is lower by as much, and its foot stays in the well
  const [up, down] = [fileOf(buildDevice(KEYBOARD, { live: true }).glb().bytes), fileOf(buildDevice(KEYBOARD, { pressed: ["shift", "a"] }).glb().bytes)];
  for (const [i, key] of down.keys.entries()) {
    const [was, is] = [middle(up.corners[i]), middle(down.corners[i])];
    const gone = [0, 1, 2].map((c) => is[c] - was[c]);
    const held = key.names[0] === "shift" || key.names[0] === "a";
    assert.deepEqual(key.down, held ? key.names : undefined);
    for (let c = 0; c < 3; c++) assert.ok(Math.abs(gone[c] - (held ? -key.dir[c] * key.travel : 0)) < 0.02, `${key.names} ${gone}`);
  }
  // the keys go down into the tilted case, not straight down
  assert.ok(down.keys[0].dir[1] > 0.95 && down.keys[0].dir[1] < 1 && Math.abs(Math.hypot(...down.keys[0].dir) - 1) < 0.001);
  const [plain, pressed] = [buildDevice(KEYBOARD), buildDevice(KEYBOARD, { pressed: ["backspace", "backquote", "space"] })];
  const [was, is] = [extent(plain.model), extent(pressed.model)];
  for (let i = 0; i < 3; i++) assert.ok(Math.abs(was.view.min[i] - is.view.min[i]) < 0.01 && Math.abs(was.view.max[i] - is.view.max[i]) < 0.01 && Math.abs(was.centre.getComponent(i) - is.centre.getComponent(i)) < 0.01);
  assert.notEqual(pressed.svg(), plain.svg());
  assert.ok(pressed.svg().length < plain.svg().length + 2048, `${pressed.svg().length}`);
});

test("the round mouse's one button is the far end of its top, which bends down from the middle of the button's edge", () => {
  const [plain, live, held] = [buildDevice(MOUSE), buildDevice(MOUSE, { live: true }), buildDevice(MOUSE, { pressed: ["left"] })];
  const [up, down] = [fileOf(live.glb().bytes), fileOf(held.glb().bytes)];
  assert.deepEqual(up.keys.map((key) => key.names), [["left"]]);
  const [{ dir, lean, travel }] = up.keys;
  assert.deepEqual(dir, [0, 1, 0]);
  assert.deepEqual(lean?.arms, [[0, 0, -1]]);
  assert.equal(lean?.bends, true);
  // its far end is down by the whole travel, and nothing has moved on the near side of the line: the top stays one shell, with no gap and no step in its outline
  const gone = up.corners[0].map((was, k) => ({ out: -(was[2] - (lean?.at[2] ?? 0)), by: was[1] - down.corners[0][k][1], across: Math.hypot(was[0] - down.corners[0][k][0], was[2] - down.corners[0][k][2]) }));
  for (const each of gone) assert.ok(Math.abs(each.by - (travel * Math.max(0, each.out)) / (lean?.reach ?? 1)) < 0.02 && each.across < 0.01, JSON.stringify(each));
  assert.ok(Math.abs(Math.max(...gone.map((each) => each.by)) - travel) < 0.05);
  assert.ok(gone.some((each) => each.out < -30 && each.by === 0));
  assert.equal(live.svg(), plain.svg());
  assert.deepEqual(live.size, plain.size);
  assert.deepEqual(held.size, plain.size);
  assert.notEqual(held.svg(), live.svg());
});

test("a controller's buttons go down by name, and its direction pad leans towards the arm that is pressed, its marks with it", () => {
  const [up, down] = [fileOf(buildDevice(PAD, { live: true }).glb().bytes), fileOf(buildDevice(PAD, { pressed: ["a", "up"] }).glb().bytes)];
  const names = new Set(up.keys.flatMap((key) => key.names));
  for (const name of ["a", "b", "x", "y", "l", "r", "start", "select", "up", "down", "left", "right"]) assert.ok(names.has(name), name);
  for (const [mat, count] of up.counts) assert.equal(up.keys.reduce((sum, key) => sum + (key.mat === mat ? key.tris : 0) + (key.ink?.[0] === mat ? key.ink[1] : 0), 0), count, mat);
  const pads = up.keys.flatMap((key, i) => (key.lean ? [i] : []));
  assert.ok(pads.length > 1);
  for (const i of pads) {
    const { lean, dir, travel } = up.keys[i];
    if (!lean) continue;
    assert.deepEqual(lean, up.keys[pads[0]].lean);
    // every corner has gone down by its share of the way out along the arm: the far end by the whole travel, the near end up by as much
    for (const [k, was] of up.corners[i].entries()) {
      const share = [0, 1, 2].reduce((sum, c) => sum + lean.arms[0][c] * (was[c] - lean.at[c]), 0) / lean.reach;
      for (let c = 0; c < 3; c++) assert.ok(Math.abs(down.corners[i][k][c] - (was[c] - dir[c] * travel * share)) < 0.03, `${up.keys[i].names} ${k}`);
    }
  }
  const a = up.keys.findIndex((key) => key.names[0] === "a");
  assert.ok(Math.abs(middle(up.corners[a])[1] - middle(down.corners[a])[1] - up.keys[a].travel * up.keys[a].dir[1]) < 0.03);
  const b = up.keys.findIndex((key) => key.names[0] === "b");
  assert.ok(Math.abs(middle(up.corners[b])[1] - middle(down.corners[b])[1]) < 0.01);
  // the controller plugged into its console is not built to move: only the device itself is
  assert.ok(!buildDevice("super-nintendo-entertainment-system-sns-001", { live: true, with: { "controller-1": PAD } }).model.nodes.has("press"));
});

test("the page hears each key go down and come up, with the kind of sound the device's keys make", () => {
  assert.deepEqual(movesBetween(KEYBOARD, { live: true }, { live: true, pressed: ["a"] }), [{ kind: "press", name: "a", sound: "tactile-key" }]);
  assert.deepEqual(movesBetween(KEYBOARD, { pressed: ["shift", "a"] }, { pressed: ["shift"] }), [{ kind: "release", name: "a", sound: "tactile-key" }]);
  assert.deepEqual(movesBetween(MOUSE, undefined, { pressed: ["left"] }), [{ kind: "press", name: "left", sound: "shell-mouse" }]);
  assert.deepEqual(movesBetween(PAD, undefined, { pressed: ["a"] }), [{ kind: "press", name: "a", sound: "pad-button" }]);
  assert.equal(pressingOf("pi4"), undefined);
  assert.equal(pressingOf(KEYBOARD)?.typed?.Enter, "return");
});

test("a music player's wheel, the key in its middle and a finger sliding round it each have a sound of their own", () => {
  const press = (key: string, name: string) => movesBetween(key, { live: true }, { live: true, pressed: [name] })[0].sound;
  assert.deepEqual([press("ipod-classic-2007", "menu"), press("ipod-classic-2007", "select"), pressingOf("ipod-classic-2007")?.dial], ["player-wheel", "player-select", "scroll-tick"]);
  // the four keys above the third one's wheel only feel a touch
  assert.deepEqual([press("ipod-dock-connector", "menu"), press("ipod-dock-connector", "select")], ["scroll-tick", "player-select"]);
  const { bytes } = buildDevice("ipod-classic-2007", { live: true }).glb();
  const file = JSON.parse(new TextDecoder().decode(bytes.subarray(20, 20 + new DataView(bytes.buffer, bytes.byteOffset).getUint32(12, true))));
  const dials = file.nodes.flatMap((node: { extras?: { press?: { dial?: { inner: number; outer: number } }[] } }) => (node.extras?.press ?? []).flatMap((each) => each.dial ?? []));
  assert.equal(dials.length, 1);
  assert.ok(dials[0].inner > 6 && dials[0].outer === 19);
});

test("a finger round a wheel is counted in steps, 24 to a turn, the short way past the top", () => {
  const step = Math.PI / 12;
  assert.equal(stepsBetween(0, -step * 2.5).steps, 2);
  assert.equal(stepsBetween(0, step * 1.2).steps, -1);
  assert.equal(stepsBetween(0, step * 0.9).steps, 0);
  assert.equal(stepsBetween(-Math.PI + step * 0.6, Math.PI - step * 0.6).steps, 1);
  let at = Math.PI / 2;
  let steps = 0;
  for (let i = 1; i <= 100; i++) {
    const moved = stepsBetween(at, Math.PI / 2 - (i * Math.PI) / 50 - 1e-6);
    at = moved.at;
    steps += moved.steps;
  }
  assert.equal(steps, 24);
});

test("the Amiga 1000's keyboard has its 89 keys by name, its mouse two, and the case the key of its drive", () => {
  const names = (key: string) => fileOf(buildDevice(key, { live: true, wire: "none" }).glb().bytes).keys.map((each) => `${each.names.join()} ${each.travel}`);
  const keys = names("amiga-1000-keyboard");
  // the return key is two caps that go down together
  assert.equal(keys.length, 90);
  assert.equal(new Set(keys).size, 89);
  assert.ok(keys.every((each) => each.endsWith(" 4")));
  for (const name of ["escape", "f10", "help", "amiga", "amiga-right", "arrow-up", "numpad0", "numpad-enter", "space", "a", "1"]) assert.ok(keys.includes(`${name} 4`), name);
  assert.deepEqual(names("amiga-1000-mouse").sort(), ["left 1", "right 1"]);
  assert.deepEqual(names("amiga-1000"), ["eject 3"]);
  assert.notEqual(buildDevice("amiga-1000-keyboard", { pressed: ["help"] }).svg(), buildDevice("amiga-1000-keyboard").svg());
});

test("the first PlayStation controller has fourteen keys by name, four of them the direction keys, each a part of its own", () => {
  const names = fileOf(buildDevice("playstation-controller", { live: true, wire: "none" }).glb().bytes).keys.map((each) => `${each.names.join()} ${each.travel}`);
  assert.deepEqual([...new Set(names)].sort(), ["circle 1.5", "cross 1.5", "down 1.2", "l1 1.5", "l2 1.5", "left 1.2", "r1 1.5", "r2 1.5", "right 1.2", "select 1", "square 1.5", "start 1", "triangle 1.5", "up 1.2"]);
  assert.notEqual(buildDevice("playstation-controller", { pressed: ["cross"] }).svg(), buildDevice("playstation-controller").svg());
  assert.equal(pressingOf("playstation-controller")?.sound, "pad-button");
});

test("the pad with two sticks has the same fourteen keys, and its sticks and the key between them go down too", () => {
  const names = (key: string) => [...new Set(fileOf(buildDevice(key, { live: true, wire: "none" }).glb().bytes).keys.map((each) => `${each.names.join()} ${each.travel}`))].sort();
  assert.deepEqual(names("dualshock"), [...names("playstation-controller"), "analog 1", "l3 1", "r3 1"].sort());
  assert.notEqual(buildDevice("dualshock", { pressed: ["l3"] }).svg(), buildDevice("dualshock").svg());
  assert.equal(pressingOf("dualshock")?.sound, "pad-button");
});

test("the wireless pad of 2020 has nineteen keys by name, its touch pad and its two sticks among them, and no cord", () => {
  const PAD = "dualsense";
  const names = [...new Set(fileOf(buildDevice(PAD, { live: true }).glb().bytes).keys.map((each) => `${each.names.join()} ${each.travel}`))].sort();
  assert.deepEqual(names, ["circle 1.5", "create 0.8", "cross 1.5", "down 1", "home 0.6", "l1 1.2", "l2 7", "l3 1", "left 1", "mute 0.5", "options 0.8", "r1 1.2", "r2 7", "r3 1", "right 1", "square 1.5", "touchpad 0.6", "triangle 1.5", "up 1"]);
  for (const name of ["up", "touchpad", "r3", "cross"]) assert.notEqual(buildDevice(PAD, { pressed: [name] }).svg(), buildDevice(PAD).svg(), name);
  assert.equal(buildDevice(PAD, { wire: "none" }).svg(), buildDevice(PAD).svg());
  assert.equal(pressingOf(PAD)?.sound, "pad-button");
});

test("the Dreamcast controller has its keys, its two triggers, its cross and its stick by name", () => {
  const PAD = "dreamcast-controller";
  const names = [...new Set(fileOf(buildDevice(PAD, { live: true, wire: "none" }).glb().bytes).keys.map((each) => `${each.names.join()} ${each.travel}`))].sort();
  assert.deepEqual(names, ["a 1.2", "b 1.2", "l 9", "r 9", "start 0.8", "stick-up,stick-down,stick-left,stick-right 1.1", "up,down,left,right 1.2", "x 1.2", "y 1.2"]);
  assert.notEqual(buildDevice(PAD, { pressed: ["stick-left"] }).svg(), buildDevice(PAD).svg());
  assert.notEqual(buildDevice(PAD, { pressed: ["l"], wire: "none" }).glb().bytes.length, 0);
  assert.equal(pressingOf(PAD)?.sound, "pad-button");
});

test("the GameCube controller has its keys, its triggers and both sticks by name, and the console its three round keys", () => {
  const names = (key: string) => [...new Set(fileOf(buildDevice(key, { live: true, wire: "none" }).glb().bytes).keys.map((each) => `${each.names.join()} ${each.travel}`))].sort();
  assert.deepEqual(names("nintendo-gamecube-controller"), ["a 1.5", "b 1.2", "c-up,c-down,c-left,c-right 2.2", "l 5", "r 5", "start 0.8", "stick-up,stick-down,stick-left,stick-right 2.2", "up,down,left,right 1.2", "x 1.2", "y 1.2", "z 1"]);
  assert.notEqual(buildDevice("nintendo-gamecube-controller", { pressed: ["stick-left"] }).svg(), buildDevice("nintendo-gamecube-controller").svg());
  assert.notEqual(buildDevice("nintendo-gamecube-controller", { pressed: ["z"] }).svg(), buildDevice("nintendo-gamecube-controller").svg());
  assert.equal(pressingOf("nintendo-gamecube-controller")?.sound, "pad-button");
  assert.deepEqual(names("nintendo-gamecube"), ["open 1.5", "power 1.5", "reset 1.5"]);
  assert.deepEqual(names("dreamcast"), ["open 1.5", "power 1.5"]);
  assert.equal(pressingOf("dreamcast")?.sound, "pad-button");
});

test("DualShock 4 sticks turn about their bases and click straight down", () => {
  const build = (pressed: string[]) => fileOf(buildDevice("dualshock-4", { live: true, pressed }).glb().bytes);
  const rest = build([]);
  const tilted = build(["l-right", "r-up"]);
  const clicked = build(["l3", "r3"]);
  for (const name of ["l-right", "r-up"]) {
    const index = rest.keys.findIndex((key) => key.names.includes(name));
    const key = rest.keys[index];
    assert.ok(key.lean);
    const { at, arms } = key.lean;
    const arm = arms[key.names.indexOf(name)];
    const before = rest.corners[index];
    const after = tilted.corners[index];
    const dot = (a: number[], b: number[]) => a.reduce((sum, value, i) => sum + value * b[i], 0);
    const height = (point: number[]) => dot(point.map((value, i) => value - at[i]), key.dir);
    const shift = (i: number) => dot(after[i].map((value, j) => value - before[i][j]), arm);
    const cap = before.flatMap((p, i) => height(p) > 11 ? [shift(i)] : []);
    const stem = before.flatMap((p, i) => height(p) > 5 && height(p) < 7 ? [shift(i)] : []);
    assert.ok(cap.length && cap.every((distance) => distance > 2));
    assert.ok(stem.length && stem.every((distance) => distance > 0.5 && distance < 2));
    for (const [i, point] of before.entries()) {
      const radius = (p: number[]) => Math.hypot(...p.map((value, j) => value - at[j]));
      assert.ok(Math.abs(radius(point) - radius(after[i])) < 0.02);
      assert.ok(Math.abs(height(point) - height(clicked.corners[index][i]) - 0.95) < 0.02);
    }
  }
});

test("the Switch sticks can tilt and click independently, also on a reattached controller", () => {
  const host = "nintendo-switch";
  const attached = { "controller-1": "nintendo-switch-joy-con-left", "controller-2": "nintendo-switch-joy-con-right" };
  for (const withParts of [undefined, attached]) {
    const build = (pressed: string[]) => buildDevice(host, { with: withParts, pressed, live: true });
    const heights = (pressed: string[]) => {
      const model = build(pressed).model;
      const nodes = [...model.nodes.values()].filter((node) => node.extras?.press);
      return nodes.flatMap((node) => (node.parts.get("rubber") ?? []).flatMap((shape) => {
        const positions = shape.getAttribute("position");
        return Array.from({ length: positions.count }, (_, i) => positions.getX(i) + node.at[0] < -90 ? positions.getZ(i) : 0);
      }));
    };
    const rest = heights([]);
    const down = heights(["l3"]);
    const tilt = heights(["l-up"]);
    assert.ok(rest.length > 0);
    assert.ok(Math.abs(Math.max(...rest) - Math.max(...down) - 0.8) < 0.01);
    assert.ok(Math.max(...tilt) > Math.max(...rest) + 1);
    for (const name of ["l3", "l-up", "r3", "r-right", "a", "l"]) {
      assert.notEqual(build([name]).svg(), build([]).svg(), name);
    }
    // The rear triggers are hidden from the drawing's front view.
    assert.notDeepEqual(build(["zl"]).glb().bytes, build([]).glb().bytes);
  }
});

test("a phone's side keys are its power key and the two ends of its volume rocker, and a phone with nothing set is built as before", () => {
  const [plain, live, held] = [buildDevice("google-pixel-8"), buildDevice("google-pixel-8", { live: true }), buildDevice("google-pixel-8", { pressed: ["volume-up"] })];
  assert.ok(!plain.model.nodes.has("press"));
  const [up, down] = [fileOf(live.glb().bytes), fileOf(held.glb().bytes)];
  assert.deepEqual(up.keys.map((key) => key.names[0]).sort(), ["power", "volume-down", "volume-up"]);
  for (const [i, key] of down.keys.entries()) {
    const gone = [0, 1, 2].map((c) => middle(down.corners[i])[c] - middle(up.corners[i])[c]);
    const pressed = key.names[0] === "volume-up";
    for (let c = 0; c < 3; c++) assert.ok(Math.abs(gone[c] - (pressed ? -key.dir[c] * key.travel : 0)) < 0.02, `${key.names} ${gone}`);
  }
});
