import assert from "node:assert/strict";
import * as THREE from "three";
import { test } from "vitest";
import { bored, type Socket } from "../src/build/bore.ts";
import { Box, box } from "../src/build/kit.ts";
import { drawPort, PORTS, port, type PortKind } from "../src/build/ports.ts";

// Millimetres, from the standard, not checked. The sound jacks and unlisted depths are estimates.
const sizes: Record<PortKind, readonly [number, number, number]> = {
  phones: [3.6, 3.6, 14],
  audio: [3.6, 3.6, 14],
  "usb-a": [12.5, 5.1, 11],
  "usb-b": [8.45, 7.8, 9],
  "usb-c": [8.94, 3.26, 6.5],
  "mini-usb": [6.9, 3.1, 6],
  "micro-usb": [6.9, 1.85, 5],
  "micro-usb-3": [12.3, 1.85, 5],
  "micro-usb-a": [6.9, 1.85, 5],
  "micro-usb-ab": [6.9, 1.85, 5],
  lightning: [6.8, 1.6, 6.7],
  "dock-30": [21.5, 2.4, 5],
  "firewire-400": [11, 5.5, 8],
  "firewire-800": [9.7, 5.6, 8],
  hdmi: [14, 4.55, 8],
  "mini-hdmi": [10.5, 2.45, 6],
  "micro-hdmi": [6.4, 2.8, 5],
  displayport: [16.1, 4.8, 8],
  "mini-dp": [7.5, 4.6, 6],
  ethernet: [11.7, 8, 9],
  magsafe: [16.5, 5.2, 2],
  sd: [24.5, 2.4, 12],
  microsd: [11.3, 1.2, 7],
  barrel: [6.4, 6.4, 9],
};

const down = new THREE.Vector3(0, 0, -1);
const bounds = (g: THREE.BufferGeometry) => {
  g.computeBoundingBox();
  return g.boundingBox!;
};

function cut(kind: PortKind) {
  const m = new Box("socket");
  m.add("case-black", box(60, 40, 40), [0, 0, -20]);
  drawPort(m, kind, [0, 0, 0]);
  const parts = m.nodes.get("body")!.parts;
  const rim = bounds(parts.get("hole")![0]);
  const sockets: Socket[] = [];
  const opened = bored(parts, (socket) => sockets.push(socket));
  const caseMesh = new THREE.Mesh(opened.get("case-black")![0], new THREE.MeshBasicMaterial({ side: THREE.DoubleSide }));
  const through = (x: number, y: number) =>
    new THREE.Raycaster(new THREE.Vector3(x, y, 1), down).intersectObject(caseMesh)[0].distance > 2;
  return { rim, sockets, opened, through };
}

for (const kind of Object.keys(PORTS) as PortKind[]) {
  test(`${kind} opens into the case and reports the plug axis`, () => {
    const [w, h, deep] = sizes[kind];
    const { rim, sockets, opened, through } = cut(kind);
    const size = rim.getSize(new THREE.Vector3());
    assert.ok(Math.abs(size.x - w) < 0.06);
    assert.ok(Math.abs(size.y - h - (kind === "ethernet" ? 1.5 : 0)) < 0.06);
    assert.ok(through(0.01, 0.02));
    assert.ok(!through(w / 2 + 0.1, 0));
    assert.ok(Math.abs(bounds(opened.get("hole")![0]).min.z + deep) < 0.001);
    assert.ok(opened.has("steel") && opened.has("plastic-gloss"));
    assert.equal(sockets.length, 1);
    assert.equal(sockets[0].kind, kind);
    assert.ok(sockets[0].at.length() < 0.001);
    assert.ok(sockets[0].into.distanceTo(down) < 0.001);
    assert.ok(Math.abs(sockets[0].r - w / 2) < 0.001);
    if (kind === "phones" || kind === "audio") return;
    if (kind === "barrel") {
      const pin = opened.get("steel")!.find((g) => bounds(g).max.z < -0.5)!;
      assert.ok(Math.abs(bounds(pin).getSize(new THREE.Vector3()).x - 2.1) < 0.001);
    } else {
      assert.ok(opened.get("gold")!.every((g) => g.userData.inside && bounds(g).max.z < 0));
      if ("tongue" in PORTS[kind]) assert.ok(opened.get("plastic-black")![0].userData.inside);
    }
  });
}

test("the clip and the step cut only the part of the face they occupy", () => {
  const net = cut("ethernet");
  assert.ok(net.through(2.9, -5.4));
  assert.ok(!net.through(3.1, -5.4));
  const step = cut("micro-usb-3");
  assert.ok(step.through(-3, -0.8));
  assert.ok(!step.through(3, -0.8));
});

test("contacts follow the tongue or the wall", () => {
  const pins = (kind: PortKind) => cut(kind).opened.get("gold")![0].getAttribute("position").count / 6;
  assert.equal(pins("usb-a"), 4);
  assert.equal(pins("usb-c"), 24);
  assert.equal(pins("firewire-400"), 6);
  assert.equal(pins("firewire-800"), 9);
  assert.equal(pins("dock-30"), 30);
  assert.equal(pins("lightning"), 8);
  assert.equal(pins("ethernet"), 8);
  assert.equal(cut("magsafe").opened.get("gold")!.length, 5);
  assert.ok(!cut("lightning").opened.has("plastic-black"));
  const blue = port("usb-a", undefined, "usb-blue");
  assert.ok(blue.some((part) => part.mat === "usb-blue"));
  assert.equal(blue.find((part) => part.mat === "gold")!.mesh.getAttribute("position").count / 6, 9);
});

test("the slim magnetic socket keeps its five pins and reports the smaller width", () => {
  const m = new Box("slim");
  m.add("case-black", box(60, 40, 40));
  drawPort(m, "magsafe", [0, 0, 20], [0, 0, 0], undefined, true);
  const parts = m.nodes.get("body")!.parts;
  const size = bounds(parts.get("hole")![0]).getSize(new THREE.Vector3());
  assert.ok(Math.abs(size.x - 16) < 0.01 && Math.abs(size.y - 4) < 0.01);
  const sockets: Socket[] = [];
  const opened = bored(parts, (socket) => sockets.push(socket));
  assert.equal(opened.get("gold")!.length, 5);
  assert.equal(sockets[0].kind, "magsafe");
  assert.equal(sockets[0].r, 8);
});

test("a turned socket reports the face and direction in the device frame", () => {
  const m = new Box("side");
  m.add("case-black", box(60, 40, 40));
  drawPort(m, "ethernet", [30, 4, 2], [0, 90, 90]);
  const sockets: Socket[] = [];
  bored(m.nodes.get("body")!.parts, (socket) => sockets.push(socket));
  assert.equal(sockets.length, 1);
  assert.ok(sockets[0].at.distanceTo(new THREE.Vector3(30, 4, 2)) < 0.001);
  assert.ok(sockets[0].into.distanceTo(new THREE.Vector3(-1, 0, 0)) < 0.001);
});
