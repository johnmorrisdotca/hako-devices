import assert from "node:assert/strict";
import * as THREE from "three";
import { test } from "vitest";
import { attributesFromOptions, optionsFromAttributes } from "../src/attrs.ts";
import { buildDevice } from "../src/build/index.ts";
import { extent, type Vec3 } from "../src/build/kit.ts";
import { guestsOf, seated } from "../src/build/placing.ts";
import { wireLength } from "../src/build/wire.ts";
import { paintOrder } from "../src/draw/solid.ts";
import { stateFrom } from "../src/element/attributes.ts";
import { GADGET_PLACES } from "../src/gadget-rows.ts";
import { deviceByKey } from "../src/index.ts";
import { HOSTS, placesOf, plugOf, stateOf, WIRES } from "../src/moving.ts";

const SNES = "super-nintendo-entertainment-system-sns-001";
const same = (a: Uint8Array, b: Uint8Array) => a.length === b.length && a.every((byte, i) => byte === b[i]);
const nodesOf = (key: string, state?: Parameters<typeof buildDevice>[1]) => [...buildDevice(key, state).model.nodes.keys()];

test("a state that says nothing is no state: shut, nothing pressed, nothing in its places, the wire on", () => {
  assert.equal(stateOf(undefined), undefined);
  assert.equal(stateOf({}), undefined);
  assert.equal(stateOf({ open: 0, pressed: [], with: {}, wire: "full" }), undefined);
  assert.equal(stateOf({ open: { lid: 0 } }), undefined);
  assert.deepEqual(stateOf({ open: 0, wire: "none" }), { wire: "none" });
  assert.deepEqual(stateOf({ with: { cartridge: "snes-cartridge" }, pressed: [] }), { with: { cartridge: "snes-cartridge" } });
});

test("a device built in its resting state is the device built with no state, byte for byte: its mesh and both drawings", () => {
  const resting = { open: 0, pressed: [], with: {}, wire: "full" } as const;
  for (const key of [...HOSTS, ...Object.keys(WIRES), "macintosh-keyboard", "apple-usb-mouse", "playstation-scph-1000", "nes-controller", "amazon-kindle", "nas-2bay", "pi400"]) {
    const [plain, rested] = [buildDevice(key), buildDevice(key, resting)];
    assert.ok(same(plain.glb().bytes, rested.glb().bytes), `${key}: mesh`);
    assert.equal(rested.svg(), plain.svg(), `${key}: drawing`);
    assert.equal(rested.svg("thick"), plain.svg("thick"), `${key}: thick drawing`);
  }
});

test("every place and every object that goes into one says a way in and a way up at right angles, and names what exists", () => {
  for (const host of HOSTS) {
    assert.ok(deviceByKey(host), host);
    for (const [name, place] of Object.entries(placesOf(host))) {
      assert.equal(Math.hypot(...place.into), 1, `${host} ${name}`);
      assert.equal(Math.hypot(...place.up), 1, `${host} ${name}`);
      assert.equal(place.into[0] * place.up[0] + place.into[1] * place.up[1] + place.into[2] * place.up[2], 0, `${host} ${name}`);
      // a console of solids other than the Famicom has its sockets, and nothing is drawn for them yet
      assert.ok(place.takes.length > 0 || (host in GADGET_PLACES && host !== "family-computer-famicom"), `${host} ${name}`);
      for (const object of place.takes) assert.ok(plugOf(object), `${host} ${name}: ${object}`);
    }
  }
  assert.deepEqual(Object.keys(placesOf(SNES)), ["controller-1", "controller-2", "cartridge"]);
  assert.deepEqual(placesOf("pi4"), {});
});

test("an object's point lies on its place, turned the way the place says", () => {
  const place = placesOf(SNES)["controller-1"];
  const plug = plugOf("snes-controller");
  assert.ok(plug);
  const frame = seated(place, plug);
  const at = new THREE.Vector3(...plug.at).applyMatrix4(frame);
  const into = new THREE.Vector3(...plug.into).transformDirection(frame);
  const up = new THREE.Vector3(...plug.up).transformDirection(frame);
  assert.ok(at.distanceTo(new THREE.Vector3(...place.at)) < 1e-9);
  assert.ok(into.distanceTo(new THREE.Vector3(...place.into)) < 1e-9);
  assert.ok(up.distanceTo(new THREE.Vector3(...place.up)) < 1e-9);
});

test("the SNES controller has its whole wire, as long as its data says within 2 per cent: alone, and plugged into either socket", () => {
  const { length } = WIRES["snes-controller"];
  const near = (points: readonly Vec3[]) => assert.ok(Math.abs(wireLength(points) - length) <= length * 0.02, `${wireLength(points)}`);
  const alone = buildDevice("snes-controller");
  assert.equal(alone.model.wires.length, 1);
  near(alone.model.wires[0]);
  assert.ok(alone.size[1] < 66, `${alone.size}`);
  const both = buildDevice(SNES, { with: { "controller-1": "snes-controller", "controller-2": "snes-controller" } });
  assert.equal(both.model.wires.length, 2);
  both.model.wires.forEach(near);
  // each wire ends at the back of its plug, which is in its socket on the front of the console
  for (const [wire, name] of [[both.model.wires[0], "controller-1"], [both.model.wires[1], "controller-2"]] as const) {
    const socket = placesOf(SNES)[name].at;
    const end = wire[wire.length - 1];
    assert.ok(Math.hypot(end[0] - socket[0], end[1] - socket[1], end[2] - (socket[2] + 33)) < 0.01, `${name}: ${end}`);
  }
  assert.deepEqual([...both.model.nodes.keys()], ["body", "trail", "trail-2"]);
  const { core, bounds } = extent(both.model);
  assert.ok(core.max.z > 280 && bounds.min.x < core.min.x, "the picture is framed on the console and the controllers, not on their wires");
});

test("a cartridge stands in the slot, and only what is outside the machine is built", () => {
  const empty = buildDevice(SNES);
  const full = buildDevice(SNES, { with: { cartridge: "snes-cartridge" } });
  const slot = placesOf(SNES).cartridge;
  assert.equal(full.size[2], Math.round((slot.at[1] - (slot.depth ?? 0) + 88) * 10) / 10);
  assert.equal(full.size[0], empty.size[0]);
  assert.deepEqual(full.printAreas(), empty.printAreas());
  assert.ok(full.svg().length > empty.svg().length);
});

test("shown without its wire, a device has no wire and no plug and is otherwise itself", () => {
  for (const key of Object.keys(WIRES)) {
    const [full, clean] = [buildDevice(key), buildDevice(key, { wire: "none" })];
    assert.ok(nodesOf(key).includes("trail"), key);
    assert.ok(!nodesOf(key, { wire: "none" }).includes("trail"), key);
    assert.equal(clean.model.wires.length, 0, key);
    assert.deepEqual(clean.size, full.size, key);
    assert.ok(clean.svg().length < full.svg().length && !clean.svg().includes("<use"), key);
  }
  const beside = buildDevice(SNES, { with: { "controller-1": "snes-controller" }, wire: "none" });
  assert.deepEqual([...beside.model.nodes.keys()], ["body"]);
  assert.ok(beside.size[1] > 400, "the controller still lies in front of its console");
});

test("a place that is not there, or an object that does not fit it, is refused in words", () => {
  assert.throws(() => buildDevice(SNES, { with: { "controller-9": "snes-controller" } }), /has no place "controller-9": it has controller-1, controller-2, cartridge/);
  assert.throws(() => buildDevice(SNES, { with: { cartridge: "snes-controller" } }), /does not go into the place "cartridge".*it takes snes-cartridge/);
  assert.throws(() => buildDevice("snes-controller", { with: { cartridge: "snes-cartridge" } }), /has no place "cartridge"\./);
  assert.deepEqual(guestsOf(SNES, undefined), []);
});

test("the element reads `with` and `wire`, and they are options like the others", () => {
  const node = (attributes: Record<string, string>) => ({ getAttribute: (name: string) => attributes[name] ?? null }) as unknown as Element;
  assert.equal(stateFrom(node({})), undefined);
  assert.equal(stateFrom(node({ wire: "full", with: " " })), undefined);
  assert.deepEqual(stateFrom(node({ with: "controller-1: snes-controller, cartridge:snes-cartridge ,", wire: "none" })), { with: { "controller-1": "snes-controller", cartridge: "snes-cartridge" }, wire: "none" });
  const read = (name: string): string | null => ({ key: SNES, with: "cartridge: snes-cartridge", wire: "none" })[name] ?? null;
  const options = optionsFromAttributes(read);
  assert.deepEqual(options, { key: SNES, with: "cartridge: snes-cartridge", wire: "none" });
  assert.deepEqual(attributesFromOptions(options), { key: SNES, with: "cartridge: snes-cartridge", wire: "none" });
});

test("pieces that stand behind each other in a ring are painted before the piece that lies on them", () => {
  // 1, 2 and 3 in a ring, 0 on top of 1, and 4 behind them all
  const behind = [new Set([1]), new Set([3, 4]), new Set([1, 4]), new Set([2, 4]), new Set<number>()];
  const order = paintOrder(behind);
  assert.equal(order[0], 4);
  assert.ok(order.indexOf(0) > order.indexOf(1));
  assert.deepEqual(paintOrder([new Set(), new Set([0]), new Set([0])]), [0, 1, 2]);
});

test("an object in a place takes no part away from the drawing of its host", () => {
  const fills = (svg: string) => new Set([...svg.matchAll(/fill="(#[0-9a-f]{6})"/g)].map(([, fill]) => fill));
  // with a cartridge in, the Famicom is seen from lower down, and its vents lie behind the red band
  // and with its mouse beside it the Amiga 1000 is drawn smaller, too small for the lamp on its front
  const hidden: Readonly<Record<string, readonly string[]>> = { "family-computer-famicom cartridge": ["#141c2d", "#232f44"], "amiga-1000 mouse": ["#d3201c"] };
  for (const host of HOSTS)
    for (const [name, place] of Object.entries(placesOf(host)))
      for (const object of place.takes) {
        const now = fills(buildDevice(host, { with: { [name]: object }, wire: "none", ...(place.under ? { open: 1 } : {}) }).svg());
        assert.deepEqual([...fills(buildDevice(host).svg())].filter((fill) => !now.has(fill)), hidden[`${host} ${name}`] ?? [], `${host} ${name}`);
      }
});

test("what is on a device's back is painted first, and the device over it", () => {
  const [alone, full] = [buildDevice("game-boy-dmg-01"), buildDevice("game-boy-dmg-01", { with: { cartridge: "game-boy-cartridge" } })].map((each) => each.svg());
  assert.ok(full.length > alone.length);
  assert.equal(full.slice(-300), alone.slice(-300));
});

test("the Amiga 1000 takes its keyboard, in front of it or in the room under it, and its mouse, each with its whole cord", () => {
  const [CASE, KEYS, MOUSE] = ["amiga-1000", "amiga-1000-keyboard", "amiga-1000-mouse"];
  const near = (points: readonly Vec3[], key: string) => assert.ok(Math.abs(wireLength(points) - WIRES[key].length) <= WIRES[key].length * 0.02, `${key}: ${wireLength(points)}`);
  for (const key of [KEYS, MOUSE]) {
    const alone = buildDevice(key);
    assert.equal(alone.model.wires.length, 1);
    near(alone.model.wires[0], key);
    assert.equal(buildDevice(key, { wire: "none" }).model.wires.length, 0);
  }
  // nobody states the length of the keyboard's cord, and the record says so
  assert.equal(WIRES[KEYS].lengthFrom, null);
  assert.ok(WIRES[MOUSE].lengthFrom);
  for (const place of ["keyboard", "garage"]) {
    const set = buildDevice(CASE, { with: { [place]: KEYS, mouse: MOUSE } });
    assert.equal(set.model.wires.length, 2);
    near(set.model.wires[0], KEYS);
    near(set.model.wires[1], MOUSE);
    // the keyboard's cord ends behind the case, at the back of its plug in the socket there; the mouse's at the right side
    const [cord, lead] = set.model.wires.map((wire) => wire[wire.length - 1]);
    assert.ok(cord[2] < placesOf(CASE)[place].at[2] && Math.abs(cord[0] - placesOf(CASE)[place].at[0]) < 1, `${cord}`);
    assert.ok(lead[0] > placesOf(CASE).mouse.at[0], `${lead}`);
    assert.equal(buildDevice(CASE, { with: { [place]: KEYS, mouse: MOUSE }, wire: "none" }).model.wires.length, 0);
  }
  // the keyboard is lower than the room under the case is high, and narrower than the room between the two walls
  const keys = buildDevice(KEYS, { wire: "none" });
  assert.ok(keys.size[2] < 33 && keys.size[0] < 451 - 2 * 15, `${keys.size}`);
  assert.throws(() => buildDevice(CASE, { with: { mouse: KEYS } }), /does not go into the place "mouse"/);
});
