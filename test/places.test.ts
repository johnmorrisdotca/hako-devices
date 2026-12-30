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
const RESTING = [...HOSTS, ...Object.keys(WIRES), "macintosh-keyboard", "apple-usb-mouse", "playstation-scph-1000", "nes-controller", "amazon-kindle", "nas-2bay", "pi400"];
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
const EARPHONES = [["game-gear", ["#222f43", "#401d2b", "#1e2636"]], ["nintendo-3ds-ctr-001", ["#32363f", "#0d121d"]], ["nomad", ["#444c58"]], ["sony-wm-2", ["#172030"]], ["ipod-shuffle-1st-generation", ["#484e57"]], ["playstation-vita-pch-2000", ["#323b4b", "#0c111c"]], ["neo-geo-pocket", ["#232f44"]], ["neo-geo-pocket-color", ["#232f44"]], ["psp-go-psp-n1000", ["#323842"]]] as const;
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
  "banana-pi-bpi-r64 usb-a": ["#2d384c"],
  "banana-pi-bpi-r64 ethernet": ["#323842", "#2d384c"],
  "banana-pi-bpi-w2 headphones": ["#54575b", "#393d45"],
  "xserve-g4-cluster-node firewire-400": ["#182132"],
  "xserve-g5-cluster-node firewire-400": ["#182132"],
  ...Object.fromEntries(["xserve-slot-load", "xserve-g4-cluster-node", "xserve-g5", "xserve-g5-cluster-node", "xserve-late-2006"].map((host) => [`${host} usb-a`, ["#182132"]])),
  ...Object.fromEntries(["xserve-late-2006", "xserve-early-2008", "xserve-2009"].map((host) => [`${host} ethernet`, ["#182132"]])),
  // with a cable in, this console's thin front edge is one shade off as well
  "xbox-one-s usb-a": ["#8d9096"], "xbox-one-s hdmi": ["#8d9096"], "xbox-one-s ethernet": ["#141c2d", "#8d9096"], "xbox-one-s toslink": ["#141c2d", "#8d9096"],
  "xserve-slot-load vga": ["#182132"],
  "pc-engine-duo-turboduo headphones": ["#18202f", "#1a1e24"], "pc-engine-gt-turboexpress headphones": ["#243044", "#263144", "#113334"], "valve-steam-deck-lcd headphones": ["#0b111b"],
  "computer-tv-game rca": ["#18101b"], "sony-hitbit-hb-75 centronics-36": ["#18202f"], "panasonic-fs-a1gt-turbor centronics-36": ["#ff4b4b"],
  "sony-hitbit-hb-75 rca": ["#18202f"], "amazon-fire-tv-cube-1st-generation headphones": ["#0d121d", "#161f30"], "amazon-fire-tv-cube-3rd-generation headphones": ["#0d121d", "#161f30"],
  "valve-steam-deck-oled headphones": ["#0b111b"], "rio-pmp300 headphones": ["#283345", "#263144", "#243044"], "sony-mz-1 headphones": ["#0d121c"],
  "creative-zen-micro headphones": ["#383242", "#1e2126"], "iriver-h320 headphones": ["#1e2126", "#404650", "#1f1118"], "apple-bandai-pippin headphones": ["#212429", "#32363f"], "iriver-h320 usb-a": ["#404650"], "iriver-h320 mini-usb": ["#404650"], "roku-streambar-pro-9101 hdmi": ["#f4f7ff"], "roku-streambar-pro-9101 toslink": ["#f4f7ff"], "sandisk-sansa-clip headphones": ["#1b4c6f"],
};

// in parts, so that no one test grows with the catalogue
const PARTS_OF_HOSTS = Array.from({ length: 24 }, (_, part) => ({ part: part + 1, some: HOSTS.filter((_, i) => i % 24 === part) }));

test.each(PARTS_OF_HOSTS)("an object in a place takes no part away from the drawing of its host ($part of 24)", ({ some }) => {
  const fills = (svg: string) => new Set([...svg.matchAll(/fill="(#[0-9a-f]{6})"/g)].map(([, fill]) => fill));
  // with a cartridge in, the Famicom is seen from lower down, and its vents lie behind the red band
  // and with its mouse beside it the Amiga 1000 is drawn smaller, too small for the lamp on its front
  const hidden: Readonly<Record<string, readonly string[]>> = {
    "family-computer-famicom cartridge": ["#141c2d"], "vectrex storage": ["#141c2d", "#161f30"], "vectrex controller-1": ["#151e2f", "#68838a"], "vectrex controller-2": ["#151e2f", "#68838a"], "amiga-1000 mouse": ["#d3201c"], ...GAMECUBE_TONES, ...SOCKET_TONES,
    // the well of the tracker is seen only with its steel back off
    "apple-airtag-1st-generation back": ["#38404f"],
    "apple-airtag-2nd-generation back": ["#38404f"],
    // a cell covers the dark of its empty place, and the Pilot's cover covers its cells
    "xbox-360-aa-holder cell-2": ["#0c111c"], "pilot-1000 battery": ["#54423c"],
    // with its cell lifted out the Palm III is drawn a little smaller, too small for one facet by its cover's pin
    "palm-iii cell-1 open=1": ["#343e4f"],
    // the cartridge stands over the top loader's open slot; with a pad in front, it and the small Super NES are drawn smaller and lose their darkest small shades
    "nes-101-top-loader cartridge": ["#182132", "#0e141e", "#263247"],
    "nes-101-top-loader controller-1": ["#1a1e24", "#182132", "#0e141e", "#263247", "#0b111b"], "nes-101-top-loader controller-2": ["#1a1e24", "#182132", "#0e141e", "#263247", "#0b111b"],
    "super-nes-sns-101 controller-1": ["#1e1f44"], "super-nes-sns-101 controller-2": ["#1e1f44"],
    // the cord stands out behind the Xserve, which is drawn smaller and loses its darkest small shade
    ...Object.fromEntries(["xserve-late-2006", "xserve-early-2008", "xserve-2009"].map((host) => [`${host} mains-c14`, ["#182132"]])),
    // what is under a cover or a battery door is seen only with it off
    "nokia-3310 front": ["#2e333b"], "nokia-3310 back": ["#2e333b", "#1e2126", "#404650", "#222834"],
    // the shut cover of the m100 and its sisters hides the writing strip and the keys' rims
    ...Object.fromEntries(["palm-m100", "palm-m105", "palm-m125", "palm-m130"].map((host) => [`${host} cover`, ["#647960", "#1f212b"]])),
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
