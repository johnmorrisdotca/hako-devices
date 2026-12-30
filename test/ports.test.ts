import assert from "node:assert/strict";
import * as THREE from "three";
import { test } from "vitest";
import { bored, type Socket } from "../src/build/bore.ts";
import { Box, box } from "../src/build/kit.ts";
import { drawPort, PORTS, port, type PortKind } from "../src/build/ports.ts";

// Opening width, height and depth in millimetres, written out a second time so that a change to the table is seen.
const sizes: Record<PortKind, readonly [number, number, number]> = {
  phones: [3.6, 3.6, 14],
  audio: [3.6, 3.6, 14],
  "usb-a": [12.5, 5.1, 11],
  "usb-b": [8.45, 7.8, 9],
  "usb-c": [8.34, 2.56, 6.5],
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
  "de-9": [16.92, 8.36, 6],
  "de-9-female": [16.33, 7.9, 6],
  vga: [16.33, 7.9, 6],
  "da-15": [24.66, 7.9, 6],
  "db-19": [30.6, 7.9, 6],
  "db-25": [38.38, 7.9, 6],
  "db-25-male": [38.96, 8.36, 6],
  "centronics-36": [47, 9, 8],
  "scsi-50": [60, 9, 8],
  "scsi-hd50": [36, 5.6, 6],
  "hdi-30": [17.5, 10, 7],
  "dvi-i": [28.7, 11.4, 6],
  "dvi-d": [28.7, 11.4, 6],
  "mini-dvi": [16.5, 5.4, 5],
  "micro-dvi": [9.5, 4.6, 5],
  "mini-vga": [10.6, 4.2, 5],
  "surface-connect": [22, 4.2, 3.5],
  adc: [34, 10, 7],
  "hdi-45": [41, 8.6, 6],
  aaui: [14.5, 5.6, 6],
  esata: [11.6, 4.6, 6.6],
  scart: [47.2, 16.5, 10],
  adb: [9.5, 9.5, 8],
  "s-video": [9.5, 9.5, 8],
  "ps2": [9.5, 9.5, 8],
  "mini-din-8": [9.5, 9.5, 8],
  "mini-din-9": [9.5, 9.5, 8],
  geoport: [9.5, 9.5, 8],
  "din-5": [13.2, 13.2, 9],
  "din-6": [13.2, 13.2, 9],
  "din-7": [13.2, 13.2, 9],
  "din-8": [13.2, 13.2, 9],
  "din-13": [13.2, 13.2, 9],
  "din-14": [13.2, 13.2, 9],
  rca: [8.3, 8.3, 9],
  bnc: [9.7, 9.7, 9],
  coax: [6.6, 6.6, 8],
  "mini-toslink": [3.6, 3.6, 14],
  toslink: [6.6, 6.6, 9],
  "rj-11": [9.85, 6.6, 9],
  kensington: [7, 3, 6],
  expresscard: [34.2, 5.2, 14],
  "pc-card": [54.4, 5.2, 14],
  compactflash: [43, 3.5, 12],
  smartmedia: [37.4, 1.2, 12],
  "memory-stick": [21.7, 2.9, 12],
  "memory-stick-duo": [20.2, 1.8, 10],
  "mains-c6": [17.6, 14.5, 12],
  "mains-c8": [17.6, 9, 12],
  "mains-c14": [27.4, 19.8, 16],
  "mac-mini-dc": [13, 7, 9],
  "mains-c13": [27.4, 19.8, 16],
};

const down = new THREE.Vector3(0, 0, -1);
const bounds = (g: THREE.BufferGeometry) => {
  g.computeBoundingBox();
  return g.boundingBox!;
};

function cut(kind: PortKind) {
  const m = new Box("socket");
  m.add("case-black", box(90, 40, 40), [0, 0, -20]);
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
    assert.ok(Math.abs(size.y - h - (kind === "ethernet" || kind === "rj-11" ? 1.5 : 0)) < 0.06);
    assert.ok(through(0.01, 0.02));
    assert.ok(!through(w / 2 + 0.1, 0));
    assert.ok(Math.abs(Math.min(...opened.get("hole")!.map((g) => bounds(g).min.z)) + deep) < 0.001);
    const shaded = /hdmi|usb|ethernet|rj-11|displayport|mini-dp/.test(kind);
    assert.ok(opened.has(kind === "mains-c8" ? "plastic-black" : shaded ? "port-metal" : "steel") && opened.has(shaded || kind === "mains-c8" ? "hole" : "plastic-gloss"));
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
      // (the rim of a shaded socket is of the same dim metal as its contacts, and starts at the face)
      assert.ok((opened.get(shaded ? "port-metal" : "gold") ?? []).every((g) => g.userData.inside && bounds(g).max.z < (shaded ? 0.001 : 0)));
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
  const pins = (kind: PortKind) => (cut(kind).opened.get("port-metal") ?? cut(kind).opened.get("gold"))![0].getAttribute("position").count / 6;
  assert.equal(pins("usb-a"), 4);
  assert.equal(pins("usb-c"), 24);
  assert.equal(pins("firewire-400"), 6);
  assert.equal(pins("firewire-800"), 9);
  assert.equal(pins("dock-30"), 30);
  assert.equal(pins("lightning"), 8);
  // eight springs, each seen from both sides
  assert.equal(pins("ethernet"), 16);
  assert.equal(cut("magsafe").opened.get("gold")!.length, 5);
  assert.ok(!cut("lightning").opened.has("plastic-black"));
  const blue = port("usb-a", undefined, "usb-blue");
  assert.ok(blue.some((part) => part.mat === "usb-blue"));
  assert.equal(blue.find((part) => part.mat === "port-metal")!.mesh.getAttribute("position").count / 6, 9);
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

test("a row that names a page names a web page", () => {
  for (const row of Object.values(PORTS)) if ("page" in row) assert.ok(row.page.startsWith("https://"));
});
