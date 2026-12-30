import assert from "node:assert/strict";
import * as THREE from "three";
import { test } from "vitest";
import { attributesFromOptions, optionsFromAttributes } from "../src/attrs.ts";
import { GADGETS } from "../src/build/gadgets/index.ts";
import { buildDevice } from "../src/build/index.ts";
import { extent, type Vec3 } from "../src/build/kit.ts";
import { guestsOf, seated } from "../src/build/placing.ts";
import { wireLength } from "../src/build/wire.ts";
import { paintOrder } from "../src/draw/solid.ts";
import { stateFrom } from "../src/element/attributes.ts";
import { movesBetween } from "../src/element/moves.ts";
import { GADGET_PLACES } from "../src/gadget-rows.ts";
import { deviceByKey } from "../src/index.ts";
import { HOSTS, placesOf, plugOf, settled, stateOf, WIRES } from "../src/moving.ts";

const SNES = "super-nintendo-entertainment-system-sns-001";
const same = (a: Uint8Array, b: Uint8Array) => a.length === b.length && a.every((byte, i) => byte === b[i]);
const nodesOf = (key: string, state?: Parameters<typeof buildDevice>[1]) => [...buildDevice(key, state).model.nodes.keys()];

test("the PS3 reader takes three cards together and the drive hides its disc", () => {
  const key = "playstation-3-original";
  const cards = { "compactflash-card": "compactflash-card", "sd-card": "sd-card", "memory-stick": "memory-stick" };
  const reader = buildDevice(key, { with: cards });
  const full = buildDevice(key, { with: { ...cards, disc: "blu-ray-disc" } });
  assert.deepEqual(reader.model.nodes.get("open-cards")?.extras?.open, buildDevice(key, { open: { cards: 1 } }).model.nodes.get("open-cards")?.extras?.open);
  assert.ok(full.glb().bytes.length > reader.glb().bytes.length && full.glb().bytes.length < 300 * 1024);
  for (const style of ["thin", "thick"] as const) {
    assert.equal(full.svg(style), reader.svg(style));
    assert.ok(full.svg(style).length < 14 * 1024);
  }
});

test("a state that says nothing is no state: shut, nothing pressed, nothing in its places, the wire on", () => {
  assert.equal(stateOf(undefined), undefined);
  assert.equal(stateOf({}), undefined);
  assert.equal(stateOf({ open: 0, pressed: [], with: {}, wire: "full" }), undefined);
  assert.equal(stateOf({ open: { lid: 0 } }), undefined);
  assert.deepEqual(stateOf({ open: 0, wire: "none" }), { wire: "none" });
  assert.deepEqual(stateOf({ with: { cartridge: "snes-cartridge" }, pressed: [] }), { with: { cartridge: "snes-cartridge" } });
});

// in parts, so that no one test grows with the catalogue
const RESTING = [...HOSTS, ...Object.keys(WIRES), "macintosh-keyboard", "apple-usb-mouse", "playstation-scph-1000", "amazon-kindle", "nas-2bay", "pi400"];
const QUARTERS = Array.from({ length: 4 }, (_, quarter) => ({ quarter: quarter + 1, some: RESTING.filter((_, i) => i % 4 === quarter) }));

test.each(QUARTERS)("a device built in its resting state is the device built with no state, byte for byte: its mesh and both drawings ($quarter of 4)", ({ some }) => {
  const resting = { open: 0, pressed: [], with: {}, wire: "full" } as const;
  for (const key of some) {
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
      assert.ok(Math.abs(Math.hypot(...place.into) - 1) < 1e-4, `${host} ${name}`);
      assert.ok(Math.abs(Math.hypot(...place.up) - 1) < 1e-4, `${host} ${name}`);
      assert.ok(Math.abs(place.into[0] * place.up[0] + place.into[1] * place.up[1] + place.into[2] * place.up[2]) < 1e-4, `${host} ${name}`);
      // a console of solids other than the Famicom has its sockets, and nothing is drawn for them yet
      assert.ok(place.takes.length > 0 || (host in GADGET_PLACES && host !== "family-computer-famicom"), `${host} ${name}`);
      for (const object of place.takes) assert.ok(plugOf(object), `${host} ${name}: ${object}`);
    }
  }
  assert.deepEqual(Object.keys(placesOf(SNES)), ["controller-1", "controller-2", "cartridge"]);
  assert.deepEqual(placesOf("snes-controller"), {});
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

test("the Nintendo cords keep their length from the sleeve to the back of the plug in every socket", () => {
  for (const { pad, hosts, from, back, expected } of [
    { pad: "nes-controller", hosts: ["nintendo-entertainment-system-nes-001", "nes-101-top-loader"], from: [-26.2, 9.2, -26.9], back: 33, expected: 2273 },
    { pad: "snes-controller", hosts: [SNES, "super-nes-sns-101"], from: [-0.5, 6.8, -33.2], back: 33, expected: 2305 },
    { pad: "super-famicom-controller", hosts: ["super-famicom"], from: [-0.5, 6.8, -33.2], back: 33, expected: 900 },
    { pad: "nintendo-64-controller", hosts: ["nintendo-64"], from: [0, 34, -83], back: 32, expected: 1880 },
  ] as const) {
    const { length, lengthFrom, thick } = WIRES[pad];
    assert.equal(length, expected, pad);
    if (pad === "super-famicom-controller") assert.equal(lengthFrom, null);
    else assert.ok(lengthFrom, pad);
    const check = (points: Vec3[], start: THREE.Vector3) => {
      assert.ok(Math.abs(wireLength(points) - expected) < 0.1, pad);
      assert.ok(new THREE.Vector3(...points[0]).distanceTo(start) < 0.01, pad);
      assert.ok(points.some(([, y]) => Math.abs(y - thick / 2) < 0.01), pad);
    };
    const alone = buildDevice(pad);
    const bare = buildDevice(pad, { wire: "none" });
    const sleeve = new THREE.Vector3(from[0], from[1], from[2]);
    assert.equal(alone.model.wires.length, 1);
    check(alone.model.wires[0], sleeve);
    if (pad === "nes-controller") {
      const points = alone.model.wires[0];
      const turn = (62 * Math.PI) / 180;
      const end = new THREE.Vector3(64 - back * Math.sin(turn), 10.9, -90 - back * Math.cos(turn));
      assert.ok(new THREE.Vector3(...points[points.length - 1]).distanceTo(end) < 0.01, pad);
      assert.equal(alone.model.nodes.get("trail")?.parts.get("plastic-char")?.length, 7);
      assert.ok(extent(alone.model).bounds.min.y >= -0.001);
    }
    for (const style of ["thin", "thick"] as const) {
      assert.ok(alone.svg(style).includes('<path id="w'), pad);
      assert.ok(!bare.svg(style).includes('<path id="w'), pad);
    }
    for (const host of hosts) {
      const sockets = Object.entries(placesOf(host)).filter(([, place]) => place.takes.includes(pad));
      assert.equal(sockets.length, host === "nintendo-64" ? 4 : 2, host);
      const fitted = { with: Object.fromEntries(sockets.map(([name]) => [name, pad])) };
      const full = buildDevice(host, fitted);
      const clean = buildDevice(host, { ...fitted, wire: "none" });
      assert.equal(full.model.wires.length, sockets.length, host);
      assert.equal(clean.model.wires.length, 0, host);
      assert.ok(![...clean.model.nodes.keys()].some((name) => name.startsWith("trail")), host);
      assert.deepEqual(clean.size, full.size, host);
      if (host === "super-famicom") assert.ok(clean.size[1] > 400);
      const guests = guestsOf(host, fitted);
      for (const [i, [name, socket]] of sockets.entries()) {
        const points = full.model.wires[i];
        check(points, sleeve.clone().applyMatrix4(guests[i].frame));
        const end = new THREE.Vector3(...socket.at).addScaledVector(new THREE.Vector3(...socket.into), -back);
        if (host === "nintendo-64") end.y -= 1.5;
        assert.ok(new THREE.Vector3(...points[points.length - 1]).distanceTo(end) < 0.01, name);
        if (pad === "nes-controller") assert.equal(full.model.nodes.get(i ? "trail-2" : "trail")?.parts.get("plastic-char")?.length, 7, name);
      }
      for (const style of ["thin", "thick"] as const) {
        assert.equal(full.svg(style).match(/<path id="w/g)?.length, sockets.length, host);
        assert.ok(!clean.svg(style).includes('<path id="w'), host);
      }
    }
  }
});

test("the two Famicom pads lose their short leads with the wire", () => {
  for (const pad of ["famicom-controller-1", "famicom-controller-2"]) {
    assert.equal(WIRES[pad], undefined, pad);
    const full = buildDevice(pad);
    const clean = buildDevice(pad, { wire: "none" });
    assert.ok(full.model.nodes.has("trail"), pad);
    assert.ok(!clean.model.nodes.has("trail"), pad);
    assert.deepEqual(clean.size, full.size, pad);
    for (const style of ["thin", "thick"] as const) assert.ok(full.svg(style).length > clean.svg(style).length, pad);
  }
});

test("a cartridge stands in the slot, and only what is outside the machine is built", () => {
  const empty = buildDevice(SNES);
  const full = buildDevice(SNES, { with: { cartridge: "snes-cartridge" } });
  const slot = placesOf(SNES).cartridge;
  // the label turns over the cartridge's top edge
  assert.ok(Math.abs(full.size[2] - (slot.at[1] - (slot.depth ?? 0) + 88)) < 0.15);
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

// with a controller on the table before it the GameCube is drawn smaller and seen from another height: the black plate on its lid is drawn in another tone, and the smallest shades (a key's rim, a foot) are not the ones they were
const GAMECUBE_TONES: Readonly<Record<string, readonly string[]>> = { "nintendo-gamecube controller-1": ["#0d121c", "#1e2127"] };

// a plug fills its socket, and a loose cord makes the drawing smaller: what goes is the dark inside of the socket and the smallest shades
const EARPHONES = [["game-gear", ["#222f43", "#401d2b", "#1e2636"]], ["nintendo-3ds-ctr-001", ["#32363f", "#0d121d"]], ["nomad", ["#444c58"]], ["sony-wm-2", ["#172030"]], ["ipod-shuffle-1st-generation", ["#484e57"]], ["playstation-vita-pch-2000", ["#323b4b", "#0c111c"]], ["psp-go-psp-n1000", ["#323842"]]] as const;
const DARK = ["#222f43"];
const DEEP = ["#0c111c", "#222f43"];
const NAS: readonly (readonly [key: string, usb: readonly string[], ethernet: readonly string[]])[] = [
  ...["ds118", "ds119j", "ds120j"].map((model) => [model, DARK, DARK] as const),
  ...["ds218j", "ds218play", "ds220j"].map((model) => [model, DEEP, DARK] as const),
  ["ds720-plus", DEEP, DEEP],
];
const SOCKET_TONES: Readonly<Record<string, readonly string[]>> = {
  ...Object.fromEntries(EARPHONES.map(([host, tones]) => [`${host} headphones`, tones])),
  ...Object.fromEntries(NAS.flatMap(([model, usb, ethernet]) => [[`synology-${model} usb-a`, usb], [`synology-${model} ethernet`, ethernet]])),
  "airpods-max lightning": ["#212d42"],
  "xserve-g4-cluster-node firewire-400": ["#182132"],
  "xserve-g5-cluster-node firewire-400": ["#182132"],
  ...Object.fromEntries(["xserve-slot-load", "xserve-g4-cluster-node", "xserve-g5", "xserve-g5-cluster-node", "xserve-late-2006"].map((host) => [`${host} usb-a`, ["#182132"]])),
  ...Object.fromEntries(["xserve-late-2006", "xserve-early-2008", "xserve-2009"].map((host) => [`${host} ethernet`, ["#182132"]])),
  // with a cable in, this console's thin front edge is one shade off as well
  "xbox-one-s usb-a": ["#8d9096"], "xbox-one-s hdmi": ["#8d9096"], "xbox-one-s ethernet": ["#141c2d", "#8d9096"],
};

// in parts, so that no one test grows with the catalogue
const PARTS_OF_HOSTS = Array.from({ length: 24 }, (_, part) => ({ part: part + 1, some: HOSTS.filter((_, i) => i % 24 === part) }));

test.each(PARTS_OF_HOSTS)("an object in a place takes no part away from the drawing of its host ($part of 24)", ({ some }) => {
  const fills = (svg: string) => new Set([...svg.matchAll(/fill="(#[0-9a-f]{6})"/g)].map(([, fill]) => fill));
  // with a cartridge in, the Famicom is seen from lower down, and its vents lie behind the red band
  // and with its mouse beside it the Amiga 1000 is drawn smaller, too small for the lamp on its front
  const hidden: Readonly<Record<string, readonly string[]>> = {
    "family-computer-famicom cartridge": ["#141c2d"], "amiga-1000 mouse": ["#d3201c"], ...GAMECUBE_TONES, ...SOCKET_TONES,
    // the well of the tracker is seen only with its steel back off
    "apple-airtag-1st-generation back": ["#38404f"],
    // a cell covers the dark of its empty place, and the Pilot's cover covers its cells
    "xbox-360-aa-holder cell-2": ["#0c111c"], "pilot-1000 battery": ["#54423c"],
    // with its cell lifted out the Palm III is drawn a little smaller, too small for one facet by its cover's pin
    "palm-iii cell-1 open=1": ["#343e4f"],
    // the cartridge stands over the top loader's open slot; with a pad in front, it and the small Super NES are drawn smaller and lose their darkest small shades
    "nes-101-top-loader cartridge": ["#182132", "#0e141e", "#263247"],
    "nes-101-top-loader controller-1": ["#1a1e24", "#182132", "#0e141e", "#263247", "#0b111b"], "nes-101-top-loader controller-2": ["#1a1e24", "#182132", "#0e141e", "#263247", "#0b111b"],
    "super-nes-sns-101 controller-1": ["#1e1f44"], "super-nes-sns-101 controller-2": ["#1e1f44"],
    // what is under a cover or a battery door is seen only with it off
    "nokia-3310 front": ["#2e333b"], "nokia-3310 back": ["#2e333b", "#1e2126", "#404650", "#222834"],
  };
  for (const host of some)
    for (const [name, place] of Object.entries(placesOf(host)))
      for (const object of place.takes)
        for (const open of place.under ? [0, 1] : [0]) {
          // compare the same lid or door position, with the device's own object giving way
          const fitted = settled(host, { wire: "none", open, with: { [name]: object } });
          const alone = buildDevice(host, { wire: "none", open: fitted?.open, ...(place.own ? { with: { [name]: "none" } } : {}) });
          const now = fills(buildDevice(host, fitted).svg());
          assert.deepEqual([...fills(alone.svg())].filter((fill) => !now.has(fill)), hidden[`${host} ${name} open=${open}`] ?? hidden[`${host} ${name}`] ?? [], `${host} ${name} open=${open}`);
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

test("the Famicom's own controllers give way to what is named for their places", () => {
  const FAMICOM = "family-computer-famicom";
  const [own, none, other] = [undefined, "none", "famicom-controller-1"].map((what) => buildDevice(FAMICOM, what ? { with: { "controller-1": what } } : undefined));
  const left = ({ model }: typeof own) => new THREE.Box3().setFromObject(new THREE.Group().add(...[...model.nodes.values()].flatMap(({ parts }) => [...(parts.get("plate-gold") ?? [])].map((geometry) => new THREE.Mesh(geometry))))).min.x;
  assert.ok(left(own) < -75 && left(none) > -70, "the gold plate at the left goes with the controller");
  assert.ok(none.glb().triangles < own.glb().triangles && none.svg().length < own.svg().length);
  // the object stands where the console's own stood, and there is one of them
  for (const i of [0, 1, 2]) assert.ok(Math.abs(other.size[i] - own.size[i]) < 1.5, `${other.size} ${own.size}`);
  const count = (built: typeof own) => built.svg().length;
  assert.ok(count(other) > count(none));
  assert.deepEqual(movesBetween(FAMICOM, undefined, { with: { "controller-1": "none" } }), [{ kind: "out", name: "controller-1", sound: "plug" }]);
  assert.deepEqual(movesBetween(FAMICOM, { with: { "controller-1": "none" } }, undefined), [{ kind: "in", name: "controller-1", sound: "plug" }]);
  assert.deepEqual(movesBetween(SNES, undefined, { with: { cartridge: "none" } }), []);
});

test("both Famicom leads meet their controller outlets and the fitted leads reach the rear sleeves", () => {
  const host = "family-computer-famicom";
  const consolePieces = GADGETS[host]().pieces;
  for (const [name, pad] of Object.entries({ "controller-1": "famicom-controller-1", "controller-2": "famicom-controller-2" })) {
    const pieces = GADGETS[pad]().pieces;
    const outlet = pieces.find((piece) => piece.is === "solid" && piece.mat === "hole" && Math.abs(piece.at.elements[12]) > 59);
    const loose = pieces.find((piece) => piece.is === "solid" && piece.trails);
    const fitted = consolePieces.find((piece) => piece.is === "solid" && piece.cordOf === name);
    assert.ok(outlet?.is === "solid" && loose?.is === "solid" && loose.mesh instanceof THREE.TubeGeometry, pad);
    assert.ok(fitted?.is === "solid" && fitted.mesh instanceof THREE.TubeGeometry, name);
    const start = new THREE.Vector3().setFromMatrixPosition(outlet.at);
    assert.ok(loose.mesh.parameters.path.getPoint(0).distanceTo(start) < 0.01, pad);
    const { frame } = guestsOf(host, { with: { [name]: pad } })[0];
    const path = fitted.mesh.parameters.path;
    assert.ok(path.getPoint(0).distanceTo(start.applyMatrix4(frame)) < 0.01, name);
    const sleeve = consolePieces.find((piece) => piece.is === "solid" && piece.mat === "rubber-ash" && Math.sign(piece.at.elements[12]) === Math.sign(start.x));
    assert.ok(sleeve?.is === "solid", name);
    assert.ok(path.getPoint(1).distanceTo(new THREE.Vector3(0, 0, 5).applyMatrix4(sleeve.at)) < 0.01, name);
  }
});

test("the cord of a controller that is taken out goes with it, on its own side, and both go without a wire", () => {
  const FAMICOM = "family-computer-famicom";
  const cords = (state?: Parameters<typeof buildDevice>[1]) => {
    const boxes = [...buildDevice(FAMICOM, state).model.nodes.values()].flatMap(({ parts }) => (parts.get("rubber") ?? []).map((geometry) => new THREE.Box3().setFromBufferAttribute(geometry.getAttribute("position") as THREE.BufferAttribute)));
    // the feet are rubber too, and lie flat on the ground
    return boxes.filter((box) => box.max.y > 20).map((box) => Math.sign(box.min.x)).sort();
  };
  assert.deepEqual(cords(), [-1, 1]);
  assert.deepEqual(cords({ with: { "controller-1": "none" } }), [1]);
  assert.deepEqual(cords({ with: { "controller-2": "none" } }), [-1]);
  assert.deepEqual(cords({ with: { "controller-1": "famicom-controller-1" } }), [-1, 1]);
  assert.deepEqual(cords({ wire: "none" }), []);
  const withPads = { with: { "controller-1": "famicom-controller-1", "controller-2": "famicom-controller-2" } };
  const full = buildDevice(FAMICOM, withPads);
  const clean = buildDevice(FAMICOM, { ...withPads, wire: "none" });
  assert.deepEqual(cords({ ...withPads, wire: "none" }), []);
  for (const style of ["thin", "thick"] as const) assert.notEqual(full.svg(style), clean.svg(style));
});

test("the PlayStation takes a controller in each socket, with its whole cord, whose length is an estimate", () => {
  const [CONSOLE, PAD] = ["playstation-scph-1000", "playstation-controller"];
  const near = (points: readonly Vec3[]) => assert.ok(Math.abs(wireLength(points) - WIRES[PAD].length) <= WIRES[PAD].length * 0.02, `${wireLength(points)}`);
  assert.equal(WIRES[PAD].lengthFrom, null);
  const alone = buildDevice(PAD);
  assert.equal(alone.model.wires.length, 1);
  near(alone.model.wires[0]);
  assert.equal(buildDevice(PAD, { wire: "none" }).model.wires.length, 0);
  const both = buildDevice(CONSOLE, { with: { "controller-1": PAD, "controller-2": PAD } });
  assert.equal(both.model.wires.length, 2);
  for (const [i, name] of ["controller-1", "controller-2"].entries()) {
    near(both.model.wires[i]);
    // the cord ends at the back of its plug, which stands out of the socket on the front
    const end = both.model.wires[i][both.model.wires[i].length - 1];
    const { at } = placesOf(CONSOLE)[name];
    assert.ok(Math.abs(end[0] - at[0]) < 1 && Math.abs(end[1] - at[1]) < 1 && end[2] > at[2], `${end}`);
  }
  assert.equal(buildDevice(CONSOLE, { with: { "controller-1": PAD }, wire: "none" }).model.wires.length, 0);
  // the console alone is the same as before
  assert.equal(buildDevice(CONSOLE, {}).svg(), buildDevice(CONSOLE).svg());
});

test("the PlayStation takes the pad with two sticks in each socket too, with its longer cord, whose length a museum states", () => {
  const [CONSOLE, PAD] = ["playstation-scph-1000", "dualshock"];
  const near = (points: readonly Vec3[]) => assert.ok(Math.abs(wireLength(points) - WIRES[PAD].length) <= WIRES[PAD].length * 0.02, `${wireLength(points)}`);
  assert.notEqual(WIRES[PAD].lengthFrom, null);
  const alone = buildDevice(PAD);
  assert.equal(alone.model.wires.length, 1);
  near(alone.model.wires[0]);
  assert.equal(buildDevice(PAD, { wire: "none" }).model.wires.length, 0);
  const both = buildDevice(CONSOLE, { with: { "controller-1": "playstation-controller", "controller-2": PAD } });
  assert.equal(both.model.wires.length, 2);
  near(both.model.wires[1]);
  near(buildDevice(CONSOLE, { with: { "controller-1": PAD } }).model.wires[0]);
  // it is looked at from above, as the flat pads are, though its sticks make it taller
  assert.equal(alone.model.seen, "above");
});

test("the Dreamcast controller has its whole cord, and takes a memory unit without its cap in each of its two slots", () => {
  const PAD = "dreamcast-controller";
  const alone = buildDevice(PAD);
  assert.equal(alone.model.wires.length, 1);
  assert.ok(Math.abs(wireLength(alone.model.wires[0]) - WIRES[PAD].length) <= WIRES[PAD].length * 0.02, `${wireLength(alone.model.wires[0])}`);
  assert.equal(alone.model.seen, "above");
  assert.deepEqual(Object.keys(placesOf(PAD)), ["memory-unit-1", "memory-unit-2"]);
  const bare = buildDevice(PAD, { wire: "none" });
  assert.equal(bare.model.wires.length, 0);
  const bytes = (key: string, state?: Parameters<typeof buildDevice>[1]) => buildDevice(key, state).glb().bytes.length;
  const [whole, capless] = [bytes("dreamcast-vmu"), bytes("dreamcast-vmu", { with: { cap: "none" } })];
  for (const name of ["memory-unit-1", "memory-unit-2"]) {
    // the unit is in the mesh, but for its cap, which would not fit in the bay
    const inside = bytes(PAD, { wire: "none", with: { [name]: "dreamcast-vmu" } }) - bytes(PAD, { wire: "none" });
    assert.ok(inside > capless * 0.85 && inside < (whole + capless) / 2, `${name}: ${inside}, between ${capless} and ${whole}`);
  }
  // the screen of the unit in the upper slot shows in the window
  assert.notEqual(buildDevice(PAD, { wire: "none", with: { "memory-unit-1": "dreamcast-vmu" } }).svg(), bare.svg());
  assert.throws(() => buildDevice(PAD, { with: { "memory-unit-1": "gd-rom" } }), /does not go into/);
});

test("the Dreamcast takes its controller in each of its four sockets, with its whole cord, and its disc on the hub under the lid", () => {
  const [CONSOLE, PAD] = ["dreamcast", "dreamcast-controller"];
  const names = ["controller-1", "controller-2", "controller-3", "controller-4"];
  const all = buildDevice(CONSOLE, { with: Object.fromEntries(names.map((name) => [name, PAD])) });
  assert.equal(all.model.wires.length, 4);
  for (const [i, name] of names.entries()) {
    assert.ok(Math.abs(wireLength(all.model.wires[i]) - WIRES[PAD].length) <= WIRES[PAD].length * 0.02, `${wireLength(all.model.wires[i])}`);
    // the cord ends at the back of its plug, which stands out of the socket on the front
    const end = all.model.wires[i][all.model.wires[i].length - 1];
    const { at } = placesOf(CONSOLE)[name];
    assert.ok(Math.abs(end[0] - at[0]) < 1 && Math.abs(end[1] - at[1]) < 1 && end[2] > at[2], `${end}`);
  }
  assert.equal(buildDevice(CONSOLE, { with: { "controller-3": PAD }, wire: "none" }).model.wires.length, 0);
  // a disc under the shut lid is out of sight; with the lid open it shows
  const open = buildDevice(CONSOLE, { with: { disc: "gd-rom" }, open: 1 }).svg();
  assert.notEqual(open, buildDevice(CONSOLE, { open: 1 }).svg());
  assert.notEqual(open, buildDevice(CONSOLE, { with: { disc: "gd-rom" } }).svg());
  assert.deepEqual(placesOf(CONSOLE).disc.under, "lid");
  assert.throws(() => buildDevice(CONSOLE, { with: { disc: "gamecube-game-disc" } }));
  // the console alone is the same as with no state, and no taller than the list says
  assert.equal(buildDevice(CONSOLE, {}).svg(), buildDevice(CONSOLE).svg());
  const { bounds } = extent(buildDevice(CONSOLE).model);
  assert.ok(Math.abs(bounds.max.y - bounds.min.y - 75.5) < 0.6 && Math.abs(bounds.max.x - bounds.min.x - 190) < 1.5 && Math.abs(bounds.max.z - bounds.min.z - 195.8) < 1.5, JSON.stringify(bounds));
});

test("the GameCube takes its controller in each of its four sockets, with its whole cord, and its small disc on the hub under the lid", () => {
  const [CONSOLE, PAD] = ["nintendo-gamecube", "nintendo-gamecube-controller"];
  const near = (points: readonly Vec3[]) => assert.ok(Math.abs(wireLength(points) - WIRES[PAD].length) <= WIRES[PAD].length * 0.02, `${wireLength(points)}`);
  const alone = buildDevice(PAD);
  assert.equal(alone.model.wires.length, 1);
  near(alone.model.wires[0]);
  assert.equal(alone.model.seen, "above");
  assert.equal(buildDevice(PAD, { wire: "none" }).model.wires.length, 0);
  const names = ["controller-1", "controller-2", "controller-3", "controller-4"];
  const all = buildDevice(CONSOLE, { with: Object.fromEntries(names.map((name) => [name, PAD])) });
  assert.equal(all.model.wires.length, 4);
  for (const [i, name] of names.entries()) {
    near(all.model.wires[i]);
    // the cord ends at the back of its plug, which stands out of the socket on the front
    const end = all.model.wires[i][all.model.wires[i].length - 1];
    const { at } = placesOf(CONSOLE)[name];
    assert.ok(Math.abs(end[0] - at[0]) < 1 && Math.abs(end[1] - at[1]) < 1 && end[2] > at[2], `${end}`);
  }
  assert.equal(buildDevice(CONSOLE, { with: { "controller-2": PAD }, wire: "none" }).model.wires.length, 0);
  // a disc under the shut lid is out of sight; with the lid open it shows
  const shut = buildDevice(CONSOLE, { with: { disc: "gamecube-game-disc" } }).svg();
  const open = buildDevice(CONSOLE, { with: { disc: "gamecube-game-disc" }, open: 1 }).svg();
  assert.notEqual(open, buildDevice(CONSOLE, { open: 1 }).svg());
  assert.notEqual(open, shut);
  assert.deepEqual(placesOf(CONSOLE).disc.under, "lid");
  // a memory card goes into each slot under the sockets, and shows
  for (const name of ["memory-card-1", "memory-card-2"]) {
    assert.deepEqual(placesOf(CONSOLE)[name].takes, ["gamecube-memory-card"]);
    assert.notEqual(buildDevice(CONSOLE, { with: { [name]: "gamecube-memory-card" } }).svg(), buildDevice(CONSOLE).svg());
  }
  // the console alone is the same as with no state
  assert.equal(buildDevice(CONSOLE, {}).svg(), buildDevice(CONSOLE).svg());
});
