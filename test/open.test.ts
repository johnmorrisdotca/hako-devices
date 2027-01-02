import assert from "node:assert/strict";
import { test } from "vitest";
import { buildDevice } from "../src/build/index.ts";
import { assembleBase } from "../src/build/assemble.ts";
import { turnedOpen } from "../src/build/doors.ts";
import { DoubleSide, Mesh, MeshBasicMaterial, Raycaster, Vector3 } from "three";
import { GADGETS } from "../src/build/gadgets/index.ts";
import { extent } from "../src/build/kit.ts";
import { stateFrom } from "../src/element/attributes.ts";
import { frameFor } from "../src/framing.ts";
import { movesBetween, openWords } from "../src/element/moves.ts";
import { openingsOf, openOf, placesOf, settled, stateOf } from "../src/moving.ts";
import { cellKeys, ROUND_SIZES } from "../src/round-cells.ts";

const PLAYSTATION = "playstation-scph-1000";
const jsonOf = (bytes: Uint8Array) => JSON.parse(new TextDecoder().decode(bytes.subarray(20, 20 + new DataView(bytes.buffer, bytes.byteOffset).getUint32(12, true))));
const node = (attributes: Record<string, string>) => ({ getAttribute: (name: string) => attributes[name] ?? null }) as unknown as Element;

test("how far a part is open: one number for all, or a number by name, kept between 0 and 1", () => {
  assert.equal(openOf(undefined, "lid"), 0);
  assert.equal(openOf({ open: 0.4 }, "lid"), 0.4);
  assert.equal(openOf({ open: { lid: 1 } }, "lid"), 1);
  assert.equal(openOf({ open: { lid: 1 } }, "tray"), 0);
  assert.equal(openOf({ open: 7 }, "lid"), 1);
  assert.equal(openOf({ open: Number.NaN }, "lid"), 0);
});

test("a battery opens its cover, goes out and fits back in the same place with a sound", () => {
  for (const [key, name, part] of [
    ["psp-psp-1000", "pack", "psp-1000-battery"],
    ["amazon-kindle", "pack", "amazon-kindle-battery"],
    ["neo-geo-pocket-color", "backup", "cr2032-battery"],
    ["game-and-watch-spitball-sparky-bu-201", "cell-1", "lr44-battery"],
    ["game-and-watch-crab-grab-ud-202", "cell-2", "lr44-battery"],
    ["hp-12c", "cell-1", "lr44-battery"],
    ["hp-15c", "cell-3", "lr44-battery"],
    ["ti-83", "backup", "cr1616-battery"],
    ["ti-84-plus", "backup", "sr44sw-battery"],
  ] as const) {
    const slot = placesOf(key)[name];
    assert.deepEqual(slot.takes, [part], key);
    const state = { live: true, open: { [name]: 1 } };
    const opened = settled(key, state);
    assert.equal(openOf(opened, slot.under ?? "battery"), 1, key);
    const node = `open-${name}`;
    const motion = buildDevice(key, state).model.nodes.get(node)?.extras?.open as { at: number; sound: string } | undefined;
    assert.ok(motion, key);
    assert.equal(motion.at, 1, key);
    assert.equal(motion.sound, "plug", key);
    const empty = { with: { [name]: "none" } };
    const back = { with: { [name]: part } };
    assert.ok(!buildDevice(key, { ...state, ...empty }).model.nodes.has(node), key);
    assert.deepEqual(buildDevice(key, { ...state, ...back }).model.nodes.get(node)?.extras?.open, motion, key);
    assert.deepEqual(movesBetween(key, undefined, empty), [{ name, kind: "out", sound: "plug" }], key);
    assert.deepEqual(movesBetween(key, empty, back), [{ name, kind: "in", sound: "plug" }], key);
  }
});

test("handheld cells clear the open bay and meet both contacts", () => {
  const material = new MeshBasicMaterial({ side: DoubleSide });
  for (const [key, size, directions] of [
    ["atari-lynx", "aa", [-1, 1, -1, 1, -1, 1]],
    ["game-boy-pocket-mgb-001", "aaa", [-1, 1]],
    ["game-boy-color-cgb-001", "aa", [-1, 1]],
    ["neo-geo-pocket-color", "aa", [1, -1]],
    ["wonderswan", "aa", [1]],
    ["wonderswan-color", "aa", [1]],
    ["swancrystal", "aa", [1]],
  ] as const) {
    const cells = Object.entries(placesOf(key)).filter(([name]) => name.startsWith("cell-"));
    const { high, across } = ROUND_SIZES[size];
    assert.deepEqual(cells.map(([, slot]) => slot.up[key === "neo-geo-pocket-color" ? 1 : 0]), directions, key);
    const model = GADGETS[key](undefined, { live: true });
    const cover = model.doors?.find(door => door.name === "battery");
    assert.ok(cover, key);
    const carrier = directions.length === 1;
    const meshes = (carrier ? cover : model).pieces.flatMap(piece => {
      if (piece.is !== "solid" || piece.only === "drawing" || piece.held) return [];
      const mesh = new Mesh(piece.mesh, material);
      mesh.name = piece.mat;
      mesh.applyMatrix4(piece.at);
      mesh.updateMatrixWorld();
      return [mesh];
    });
    for (const [name, slot] of cells) {
      assert.deepEqual(slot.takes, cellKeys(size), key);
      assert.equal(openOf(settled(key, { open: { [name]: 1 } }), "battery"), 1, key);
      const cell = model.doors?.find(door => door.name === name);
      assert.ok(cell && cell.on === (carrier ? cover : undefined), key);
      const middle = new Vector3(...slot.at);
      const into = new Vector3(...slot.into);
      const floor = new Raycaster(middle.clone().addScaledVector(into, -50), into).intersectObjects(meshes)[0];
      assert.ok(floor && floor.distance >= 50 + across / 2, key);
      for (const sign of [-1, 1]) {
        const hit = new Raycaster(middle, new Vector3(...slot.up).multiplyScalar(sign)).intersectObjects(meshes)[0];
        assert.equal(hit?.object.name, "steel", key);
        assert.ok(Math.abs(hit.distance - high / 2) < 0.01, key);
      }
    }
  }
});

test("the inner Lynx cells wait for the cell above them, unless it has been taken out", () => {
  const key = "atari-lynx";
  const first = settled(key, { open: 1 / 3 });
  const second = settled(key, { open: 2 / 3 });
  assert.equal(openOf(first, "battery"), 1);
  for (let i = 1; i <= 3; i++) {
    const outer = `cell-${i}`;
    const inner = `cell-${i + 3}`;
    assert.equal(openOf(first, outer), 0);
    assert.equal(openOf(second, outer), 1);
    assert.equal(openOf(second, inner), 0);
    const open = { [inner]: 1 };
    const one = settled(key, { open });
    assert.equal(openOf(one, outer), 1);
    assert.equal(openOf(one, `cell-${i % 3 + 1}`), 0);
    const missing = settled(key, { open, with: { [outer]: "none" } });
    assert.equal(openOf(missing, "battery"), 1);
    assert.equal(openOf(missing, outer), 0);
  }
});

test("the four AAA cells alternate, and the backup cell waits for both covers", () => {
  for (const key of ["ti-83", "ti-84-plus"]) {
    const cells = Object.entries(placesOf(key)).filter(([name]) => name.startsWith("cell-"));
    assert.deepEqual(cells.map(([, cell]) => cell.up[1]), [1, -1, 1, -1], key);
    const first = settled(key, { open: 1 / 3 });
    const next = settled(key, { open: 2 / 3 });
    assert.equal(openOf(first, "battery"), 1, key);
    assert.equal(openOf(first, "backup-cover"), 0, key);
    assert.equal(openOf(next, "backup-cover"), 1, key);
    assert.equal(openOf(next, "backup"), 0, key);
    for (const [name, cell] of cells) {
      assert.deepEqual(cell.takes, cellKeys("aaa"), key);
      assert.equal(openOf(first, name), 0, key);
      assert.equal(openOf(next, name), 1, key);
    }
    const shut = openWords(key, { open: 1 }, "battery", 0);
    assert.ok(shut.includes("backup-cover: 0") && shut.includes("backup: 0"), key);
  }
});

test("an empty battery slot stays still and only sounds when a cell goes in or out", () => {
  const key = "ti-83";
  const read = (open: string) => stateFrom(node({ key, open, with: "cell-1: none" }));
  const shut = read("0");
  const open = read("1");
  assert.equal(openOf(open, "cell-1"), 0);
  assert.equal(openOf(open, "cell-2"), 1);
  assert.equal(openOf(read("cell-1: 1"), "battery"), 0);
  assert.ok(!movesBetween(key, shut, open).some(move => move.name === "cell-1"));
  const missing = { with: { "cell-1": "none" } };
  assert.deepEqual(movesBetween(key, missing, { ...missing, open: { "cell-1": 1 } }), []);
  const full = settled(key, { live: true, open: 1 });
  assert.deepEqual(movesBetween(key, open, full), [{ name: "cell-1", kind: "in", sound: "plug" }]);
  assert.deepEqual(movesBetween(key, full, open), [{ name: "cell-1", kind: "out", sound: "plug" }]);
});

test("the QuickTake's upper cell waits for the lower one to come out", () => {
  const key = "apple-quicktake-100";
  const open = settled(key, { live: true, open: { "cell-3": 1 } });
  assert.equal(openOf(open, "battery-door"), 1);
  assert.equal(openOf(open, "cell-2"), 1);
  assert.equal(openOf(open, "cell-1"), 0);
  const { model } = assembleBase({ base: key }, { ok: true, issues: [], stack: null, turn: 0, size: null }, open);
  for (const [name, after, at, travel] of [
    ["cell-1", "battery-door", 0, -57],
    ["cell-2", "battery-door", 1, -64],
    ["cell-3", "cell-2", 1, -56],
  ] as const) {
    const cell = model.nodes.get(`open-${name}`);
    assert.ok(cell && model.held.some((held) => held.node === `open-${name}`), name);
    const motion = cell.extras?.open as { after: string; at: number; slide: number[] };
    assert.equal(motion.after, after, name);
    assert.equal(motion.at, at, name);
    assert.deepEqual(motion.slide, [0, travel, 0], name);
  }
  const empty = settled(key, { open: { "cell-3": 1 }, with: { "cell-2": "none" } });
  assert.equal(openOf(empty, "battery-door"), 1);
  assert.equal(openOf(empty, "cell-2"), 0);
  assert.deepEqual(movesBetween(key, undefined, { with: { "cell-3": "none" } }), [{ name: "cell-3", kind: "out", sound: "plug" }]);
});

test("the launch PS5 plates lift at the rear before sliding down, even with the stand and disc fitted", () => {
  const key = "playstation-5";
  for (const [name, sign] of [["left", -1], ["right", 1]] as const) {
    const plate = openingsOf(key)[name];
    const corner = new Vector3(sign * 30, 365, -128);
    const at = (open: number) => corner.clone().applyMatrix4(turnedOpen(plate, open));
    const lifted = at(0.25);
    assert.ok(sign * (lifted.x - corner.x) > 10);
    assert.ok(Math.abs(lifted.y - corner.y) < 1);
    assert.ok(at(0.5).y < lifted.y && at(1).y < at(0.5).y);
  }
  const withBoth = { stand: "playstation-5-stand", disc: "blu-ray-disc" };
  const built = buildDevice(key, { live: true, with: withBoth });
  assert.ok(built.glb().bytes.length < 300 * 1024);
  assert.ok(built.svg().length < 14 * 1024 && built.svg("thick").length < 14 * 1024);
});

test("the 3310 releases the catch and slides its back up before lifting the battery from the foot", () => {
  const key = "nokia-3310";
  const { back, battery } = openingsOf(key);
  const foot = new Vector3(0, 5.6, -11);
  const at = (open: number) => foot.clone().applyMatrix4(turnedOpen(back, open));
  assert.ok(at(0.2).y > foot.y && at(0.2).z === foot.z);
  assert.ok(at(0.5).z < foot.z && at(1).z < at(0.5).z);
  const top = new Vector3(...battery.hinge.at);
  const lift = turnedOpen(battery, 0.25);
  assert.ok(top.clone().applyMatrix4(lift).distanceTo(top) < 0.001);
  assert.ok(new Vector3(0, 30, -6).applyMatrix4(lift).z < -6);

  const sliding = buildDevice(key, { live: true, open: { back: 0.2 } });
  const catchKey = jsonOf(sliding.glb().bytes).nodes.find((part: { extras?: { on?: string } }) => part.extras?.on === "open-back").extras.press[0];
  assert.deepEqual(catchKey.down, ["release"]);
  assert.deepEqual(settled(key, { open: 0.5 })?.open, { front: 0.5, back: 1, battery: 0 });
  assert.deepEqual(settled(key, { open: { battery: 1 } })?.open, { front: 0, back: 1, battery: 1 });
  assert.equal(openOf(settled(key, { open: { battery: 1 }, with: { back: "none" } }), "back"), 0);
  assert.equal(openWords(key, { open: 1 }, "back", 0), "back: 0, front: 1, battery: 0");
});

test("every part that opens turns about an axis one long, and an angle nobody states is marked as an estimate", () => {
  const { lid } = openingsOf(PLAYSTATION);
  assert.equal(Math.hypot(...lid.hinge.axis), 1);
  assert.ok(lid.angle > 0 && lid.angle <= 180);
  assert.equal(lid.angleFrom, null);
  assert.deepEqual(openingsOf("pi4"), {});
  assert.equal(placesOf(PLAYSTATION).disc.under, "lid");
});

test("a part that slides: shut it is built as before, open it stands a stated distance further, and nothing turns", () => {
  for (const [key, name] of Object.entries({ "usb-stick-slider": "plug", "floppy-disk-3-5-inch": "shutter", "zip-disk": "shutter", minidisc: "shutter" })) {
    const part = openingsOf(key)[name];
    assert.equal(part.angle, 0, key);
    assert.ok(Math.hypot(...(part.slide ?? [0, 0, 0])) > 5, key);
    const [plain, shut, open] = [buildDevice(key), buildDevice(key, { open: 0 }), buildDevice(key, { open: 1 })];
    assert.equal(shut.svg(), plain.svg(), key);
    assert.notEqual(open.svg(), plain.svg(), key);
    const written = (built: typeof shut) => jsonOf(built.glb().bytes).nodes.find((each: { name: string }) => each.name === `open-${name}`)?.extras.open;
    assert.equal(written(plain), undefined, key);
    assert.deepEqual([written(open).at, written(open).slide], [1, part.slide], key);
  }
});

test("the open attribute: alone it is fully open, a number is that far, names give each part its own, and at 0 the device is still built to move", () => {
  assert.deepEqual(stateFrom(node({ open: "" })), { open: 1, live: true });
  assert.deepEqual(stateFrom(node({ open: "0.5" })), { open: 0.5, live: true });
  assert.deepEqual(stateFrom(node({ open: "0" })), { live: true });
  assert.deepEqual(stateFrom(node({ open: "lid: 1, tray: 0" })), { open: { lid: 1, tray: 0 }, live: true });
  assert.equal(stateOf({ open: 0 }), undefined);
  assert.equal(openWords(PLAYSTATION, { open: 1 }, "lid", 0), "0");
});

test("a shut PlayStation built to move has its lid as a part of its own, with its hinge beside it, and looks as before from outside", () => {
  const [plain, live] = [buildDevice(PLAYSTATION), buildDevice(PLAYSTATION, { live: true })];
  assert.ok(!plain.model.nodes.has("open-lid"));
  const lid = jsonOf(live.glb().bytes).nodes.find((each: { name: string }) => each.name === "open-lid");
  assert.deepEqual(lid.extras, { open: { name: "lid", axis: [-1, 0, 0], angle: 55, at: 0, sound: "lid" } });
  assert.deepEqual(live.size, plain.size);
  assert.ok(live.glb().bytes.length < 300 * 1024);
});

test("an open lid stands up behind the well, and the device is seen from the same side and framed on the same box, shut or open", () => {
  const [shut, open] = [buildDevice(PLAYSTATION, { live: true }), buildDevice(PLAYSTATION, { open: 1 })];
  const top = (built: typeof shut) => extent(built.model).bounds.max.y;
  assert.ok(Math.abs(top(shut) - 60) < 0.5, `${top(shut)}`);
  // a lid 170 mm across, turned up 55 degrees about its back edge
  assert.ok(Math.abs(top(open) - (54 + 170 * Math.sin((55 * Math.PI) / 180))) < 6, `${top(open)}`);
  assert.notEqual(open.svg(), shut.svg());
  const [was, is, plain] = [extent(shut.model).view, extent(open.model).view, extent(buildDevice(PLAYSTATION).model).view];
  assert.equal(is.flat, plain.flat);
  assert.equal(was.flat, plain.flat);
  for (let i = 0; i < 3; i++) assert.ok(Math.abs(was.min[i] - is.min[i]) < 0.01 && Math.abs(was.max[i] - is.max[i]) < 0.01, `${was.min} ${is.min} ${was.max} ${is.max}`);
  // the direction the camera looks from is the same in every state, and the same as for the device with nothing set
  const direction = (built: typeof shut) => {
    const { view, screen } = extent(built.model);
    const f = frameFor(view.min, view.max, screen ? screen.toArray() : null, 320 / 220, view.flat);
    return f.position.map((v, i) => (v - f.target[i]) / f.distance);
  };
  const first = direction(buildDevice(PLAYSTATION));
  for (const state of [{ live: true }, { open: 0.5 }, { open: 1 }, { open: 1, with: { disc: "compact-disc" } }]) for (const [i, v] of direction(buildDevice(PLAYSTATION, state)).entries()) assert.ok(Math.abs(v - first[i]) < 1e-9, JSON.stringify(state));
  assert.deepEqual(jsonOf(open.glb().bytes).scenes[0].extras.view.flat, plain.flat);
  assert.equal(jsonOf(buildDevice(PLAYSTATION).glb().bytes).scenes[0].extras, undefined);
  assert.ok(open.svg().length < 17 * 1024, `${open.svg().length}`);
});

test("a disc under a shut lid is in the mesh and not in the drawing; under an open lid it shows", () => {
  const disc = { disc: "compact-disc" };
  const [empty, shut, open] = [buildDevice(PLAYSTATION, { live: true }), buildDevice(PLAYSTATION, { live: true, with: disc }), buildDevice(PLAYSTATION, { open: 1, with: disc })];
  assert.equal(shut.svg(), empty.svg());
  assert.ok(shut.glb().triangles > empty.glb().triangles);
  assert.notEqual(open.svg(), buildDevice(PLAYSTATION, { open: 1 }).svg());
  assert.throws(() => buildDevice(PLAYSTATION, { with: { disc: "snes-cartridge" } }), /does not go into the place "disc"/);
  // at every angle the lid is painted after the disc, which it may reach over: the drawing with a disc is the one without, with the disc put in before the lid
  for (const amount of [0.25, 0.5, 0.75, 1]) {
    const [without, withDisc] = [buildDevice(PLAYSTATION, { open: amount }).svg(), buildDevice(PLAYSTATION, { open: amount, with: disc }).svg()];
    let [head, tail] = [0, 0];
    while (without[head] === withDisc[head]) head++;
    while (without[without.length - 1 - tail] === withDisc[withDisc.length - 1 - tail] && tail < without.length - head) tail++;
    assert.ok(withDisc.length > without.length && head + tail >= without.length - 40, `${amount}: ${head} ${tail} ${without.length}`);
    assert.ok(tail > 300 && without.slice(without.length - tail).includes("<path"), `${amount}: the lid is not painted after the disc (${tail})`);
  }
});

test("what a page hears when a state changes: the lid, then what went in or out, then keys", () => {
  assert.deepEqual(movesBetween(PLAYSTATION, undefined, { open: 1 }), [{ kind: "open", name: "lid", sound: "lid" }]);
  assert.deepEqual(movesBetween(PLAYSTATION, { open: 1 }, { live: true }), [{ kind: "shut", name: "lid", sound: "lid" }]);
  assert.deepEqual(movesBetween(PLAYSTATION, { open: 1 }, { open: 1, with: { disc: "compact-disc" } }), [{ kind: "in", name: "disc", sound: "disc" }]);
  assert.deepEqual(movesBetween(PLAYSTATION, { open: 1 }, { open: 1 }), []);
  assert.deepEqual(movesBetween("pi4", undefined, { pressed: ["a"] }), [{ kind: "press", name: "a", sound: null }]);
});

test("each Switch keeps its game-card flap and microSD cover independently movable", () => {
  const withCards = { card: "nintendo-switch-game-card", "microsd-card": "microsd-card" };
  for (const [key, cover] of [["nintendo-switch", "stand"], ["nintendo-switch-lite", "sd"]]) {
    assert.equal(placesOf(key).card.under, "card");
    assert.equal(placesOf(key)["microsd-card"].under, cover);
    for (const [card, sd] of [[0, 0], [1, 0], [0, 1], [0.5, 0.5], [1, 1]]) {
      const built = buildDevice(key, { live: true, open: { card, [cover]: sd }, with: withCards });
      const nodes = jsonOf(built.glb().bytes).nodes;
      const opened = (name: string) => nodes.find((part: { name: string }) => part.name === `open-${name}`)?.extras.open.at;
      assert.deepEqual([opened("card"), opened(cover)], [card, sd], key);
    }
  }
});

test("the doors over the slots of consoles: shut a console looks as it does with nothing set, a cartridge holds its door open, and nothing turns the view", () => {
  const consoles = { "family-computer-famicom": "famicom-cartridge", "super-famicom": "super-famicom-cartridge", "super-nintendo-entertainment-system-sns-001": "snes-cartridge", "nintendo-entertainment-system-nes-001": "nes-cartridge" };
  for (const [key, cartridge] of Object.entries(consoles)) {
    const { door } = openingsOf(key);
    assert.equal(Math.hypot(...door.hinge.axis), 1, key);
    const [plain, shut, open] = [buildDevice(key), buildDevice(key, { live: true }), buildDevice(key, { open: 1 })];
    for (let i = 0; i < 3; i++) assert.ok(Math.abs(plain.size[i] - shut.size[i]) < 1.5, `${key}: ${plain.size} ${shut.size}`);
    assert.notEqual(shut.svg(), open.svg(), key);
    const written = (built: typeof shut) => jsonOf(built.glb().bytes).nodes.find((each: { name: string }) => each.name === "open-door")?.extras.open;
    assert.equal(written(plain), undefined, key);
    assert.deepEqual([written(shut).at, written(open).at], [0, 1], key);
    for (const built of [shut, open]) {
      assert.equal(extent(built.model).view.flat, extent(plain.model).view.flat, key);
      assert.ok(built.glb().bytes.length < 300 * 1024, key);
    }
    const inside = buildDevice(key, { with: { cartridge } });
    const holds = placesOf(key).cartridge.holds === "door";
    assert.equal(holds, key !== "nintendo-entertainment-system-nes-001");
    // without `open`, the cartridge of the NES is out of sight under its flap
    assert.equal(written(inside)?.at, holds ? 1 : undefined, key);
    if (holds) assert.equal(buildDevice(key, { open: 0, with: { cartridge } }).svg(), inside.svg(), key);
  }
  assert.deepEqual(stateFrom(node({ key: "super-famicom", with: "cartridge: super-famicom-cartridge" })), { with: { cartridge: "super-famicom-cartridge" }, open: { door: 1 } });
});

test("a caller's words on the flap of the NES turn with it", () => {
  const nodes = (state: Parameters<typeof buildDevice>[1]) => jsonOf(buildDevice("nintendo-entertainment-system-nes-001", state).glb().bytes).nodes as { name: string; translation: number[]; extras?: { on?: string } }[];
  const [shut, open] = [{ live: true }, { open: 1 }].map((state) => nodes(state).find((each) => each.name.startsWith("print-")));
  assert.equal(shut?.extras?.on, "open-door");
  assert.ok((open?.translation[1] ?? 0) > (shut?.translation[1] ?? 0));
});

test("what stands in a console is cut where a wall or a door is before it", () => {
  const nes = "nintendo-entertainment-system-nes-001";
  const cut = (state: Parameters<typeof buildDevice>[1]) => buildDevice(nes, state).svg().match(/<clipPath id="(cut-[a-z0-9]+)"/g)?.length ?? 0;
  assert.equal(cut(undefined), 0);
  assert.ok(cut({ open: 1, with: { cartridge: "nes-cartridge" } }) >= 1);
  assert.equal(buildDevice(nes, { with: { cartridge: "nes-cartridge" } }).svg(), buildDevice(nes).svg());
});
