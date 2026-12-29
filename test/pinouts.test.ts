import assert from "node:assert/strict";
import { type BufferGeometry, Box3, Vector3 } from "three";
import { test } from "vitest";
import { OLDER_PLUGS, olderNose, type OlderPlug } from "../src/build/gadgets/cable-plugs.ts";
import { PORTS, type PortKind, port } from "../src/build/ports.ts";

// The counts and places below are read off each connector's pinout drawing, not taken from the code: millimetres, seen from the front of the socket.
type At = readonly [number, number];
const row = (count: number, pitch: number, y: number, x = 0): At[] => Array.from({ length: count }, (_, i): At => [x + (i - (count - 1) / 2) * pitch, y]);
// half the width of a mini-DIN and of a full DIN shell
const mini = (places: readonly At[]): At[] => places.map(([u, v]): At => [u * 4.75, v * 4.75]);
const din = (angles: readonly number[]): At[] => angles.map((turn): At => [3.5 * Math.cos((turn * Math.PI) / 180), 3.5 * Math.sin((turn * Math.PI) / 180)]);
// S-Video and ADB: pins 4 and 3 above, closer together than 2 and 1 below
const four: At[] = [[-0.46, 0.38], [0.46, 0.38], [-0.57, -0.08], [0.57, -0.08]];
const nine: At[] = [[-0.45, 0.38], [-0.17, 0.38], [0.41, 0.38], [-0.55, -0.08], [-0.17, -0.08], [0.2, -0.08], [0.59, -0.08], [-0.17, -0.53], [0.2, -0.53]];
const signal = [1.905, 0, -1.905].flatMap((y) => row(8, 1.905, y, -3));
const HOLES: Partial<Record<PortKind, At[]>> = {
  "de-9-female": [...row(5, 2.74, 1.42), ...row(4, 2.74, -1.42)],
  // the middle row of a VGA is half a pitch to the right of the other two
  vga: [...row(5, 2.29, 1.98, -0.57), ...row(5, 2.29, 0, 0.57), ...row(5, 2.29, -1.98, -0.57)],
  "da-15": [...row(8, 2.74, 1.42), ...row(7, 2.74, -1.42)],
  "db-19": [...row(10, 2.74, 1.42), ...row(9, 2.74, -1.42)],
  "db-25": [...row(13, 2.76, 1.42), ...row(12, 2.76, -1.42)],
  "s-video": mini(four),
  adb: mini(four),
  ps2: mini([[-0.46, 0.38], [0.46, 0.38], [-0.58, -0.08], [0.58, -0.08], [-0.23, -0.53], [0.23, -0.53]]),
  "mini-din-8": mini([[-0.45, 0.38], [0, 0.38], [0.45, 0.38], [-0.56, -0.08], [0, -0.08], [0.56, -0.08], [-0.2, -0.53], [0.2, -0.53]]),
  "mini-din-9": mini(nine),
  geoport: mini(nine),
  // a DIN's arc of pins is over its middle, its key at the foot
  "din-5": din([180, 135, 90, 45, 0]),
  "din-6": [...din([90, 150, 30, 210, 330]), [0, 0]],
  "din-7": din([180, 135, 90, 45, 0, 225, 315]),
  "din-8": [...din([180, 135, 90, 45, 0, 225, 315]), [0, 0]],
  "dvi-d": signal,
  // the DVI-I alone has four more round its blade, which is to the right
  "dvi-i": [...signal, [7.15, 1.45], [10.05, 1.45], [7.15, -1.45], [10.05, -1.45]],
};

interface Loop { at: At; w: number; h: number }
/** The openings in a flat face: the edges one triangle alone has, gathered into rings, without the outline round them all. */
function openings(face: BufferGeometry): Loop[] {
  const p = face.getAttribute("position");
  const key = (i: number) => `${p.getX(i).toFixed(3)},${p.getY(i).toFixed(3)}`;
  const points = new Map<string, At>();
  for (let i = 0; i < p.count; i++) points.set(key(i), [p.getX(i), p.getY(i)]);
  const edges = new Map<string, [string, string]>();
  // an edge of one triangle may be two of its neighbours' when holes stand in a row, so each is cut at every point lying on it
  const along = (a: string, b: string): string[] => {
    const [[ax, ay], [bx, by]] = [points.get(a) as At, points.get(b) as At];
    const long = Math.hypot(bx - ax, by - ay);
    return [...points].flatMap(([name, [x, y]]): [number, string][] => {
      const far = ((x - ax) * (bx - ax) + (y - ay) * (by - ay)) / (long * long || 1);
      return far > -1e-6 && far < 1 + 1e-6 && Math.abs((x - ax) * (by - ay) - (y - ay) * (bx - ax)) <= 2e-3 * long ? [[far, name]] : [];
    }).sort((one, two) => one[0] - two[0]).map(([, name]) => name);
  };
  for (let i = 0; i < p.count; i += 3) for (let k = 0; k < 3; k++) {
    const cut = along(key(i + k), key(i + ((k + 1) % 3)));
    for (let n = 1; n < cut.length; n++) {
      const [a, b] = [cut[n - 1], cut[n]];
      const name = a < b ? `${a} ${b}` : `${b} ${a}`;
      if (edges.has(name)) edges.delete(name);
      else edges.set(name, [a, b]);
    }
  }
  const next = new Map<string, string[]>();
  for (const [a, b] of edges.values()) {
    next.set(a, [...(next.get(a) ?? []), b]);
    next.set(b, [...(next.get(b) ?? []), a]);
  }
  const seen = new Set<string>();
  const loops: Loop[] = [];
  for (const start of next.keys()) {
    if (seen.has(start)) continue;
    const ring: At[] = [];
    const todo = [start];
    while (todo.length) {
      const one = todo.pop() as string;
      if (seen.has(one)) continue;
      seen.add(one);
      ring.push(points.get(one) as At);
      todo.push(...(next.get(one) ?? []));
    }
    const [xs, ys] = [ring.map(([x]) => x), ring.map(([, y]) => y)];
    const [left, right, low, high] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)];
    loops.push({ at: [(left + right) / 2, (low + high) / 2], w: right - left, h: high - low });
  }
  return loops.sort((a, b) => b.w * b.h - a.w * a.h).slice(1);
}

const faceOf = (kind: PortKind): Loop[] => {
  const piece = port(kind).find((each) => each.mesh.userData.face);
  assert.ok(piece, `${kind} has no face with holes`);
  return openings(piece.mesh);
};
const near = (a: At, b: At, by: number) => Math.hypot(a[0] - b[0], a[1] - b[1]) <= by;
const round = (loop: Loop) => loop.w < 2.2 && loop.h < 2.2 && Math.abs(loop.w - loop.h) < 0.35;

test("every socket with pin holes has one for each contact of its pinout, where the pinout puts it", () => {
  for (const [kind, places] of Object.entries(HOLES) as [PortKind, At[]][]) {
    const holes = faceOf(kind).filter(round);
    assert.equal(holes.length, places.length, `${kind} has ${holes.length} holes`);
    for (const place of places) assert.ok(holes.some((hole) => near(hole.at, place, 0.3)), `${kind} has no hole at ${place[0].toFixed(2)}, ${place[1].toFixed(2)}`);
  }
});

test("the older Apple and SCSI sockets have as many holes as their connector has contacts", () => {
  // 30 and 45 pins in three rows, the 30 digital ones of an Apple Display Connector with four more round its blade, 50 in two
  for (const [kind, count] of [["hdi-30", 30], ["hdi-45", 45], ["adc", 34], ["scsi-hd50", 50]] as const) assert.equal(faceOf(kind).filter(round).length, count, kind);
});

test("the small Apple video sockets carry their flat contacts on wafers: 32, 34 and 14", () => {
  for (const [kind, count] of [["mini-dvi", 32], ["micro-dvi", 34], ["mini-vga", 14]] as const) {
    let quads = 0;
    for (const piece of port(kind)) if (piece.mat === "gold") {
      const p = piece.mesh.getAttribute("position");
      // the strips run back along the wafers, one a contact; the marks on the wafers' fronts are square to the face
      for (let i = 0; i < p.count; i += 6) {
        const depths = Array.from({ length: 6 }, (_, k) => p.getZ(i + k));
        if (Math.max(...depths) - Math.min(...depths) > 0.5) quads += 1;
      }
    }
    assert.equal(quads, count, kind);
  }
});

test("the keys, blades and slots of a face are openings in it", () => {
  const others = (kind: PortKind) => faceOf(kind).filter((loop) => !round(loop));
  for (const kind of ["s-video", "adb"] as const) assert.ok(others(kind).some((slot) => near(slot.at, [0, -2.85], 0.2) && slot.w > slot.h), `${kind} has its key slot below`);
  assert.ok(others("ps2").some((slot) => near(slot.at, [0, 0.95], 0.2) && slot.h > slot.w));
  for (const kind of ["dvi-d", "dvi-i"] as const) assert.ok(others(kind).some((slot) => slot.at[0] > 6 && slot.w > 4), `${kind} has its blade`);
  const mains = others("mains-c13");
  assert.equal(mains.length, 3);
  assert.ok(mains.every((slot) => slot.h > slot.w * 2));
  const scart = others("scart");
  assert.equal(scart.filter((slot) => slot.at[1] > 0).length, 10);
  // the twenty-first contact of the pinout is the shell, not a slot
  assert.equal(scart.filter((slot) => slot.at[1] < 0).length, 10);
  assert.ok(scart.every((slot) => slot.h > slot.w * 2));
});

test("no socket with holes draws a contact in gold on its face", () => {
  for (const kind of [...Object.keys(HOLES), "mains-c13", "scart", "rca"] as PortKind[])
    for (const piece of port(kind)) assert.notEqual(piece.mat, "gold", kind);
});

const centre = (mesh: BufferGeometry, at: Parameters<BufferGeometry["applyMatrix4"]>[0]) => new Box3().setFromBufferAttribute(mesh.clone().applyMatrix4(at).getAttribute("position") as never).getCenter(new Vector3());

test("every pin of a plug meets a hole of its socket, and its key or blade a slot", () => {
  const PLUGS = (Object.keys(HOLES) as OlderPlug[]).filter((kind) => kind in OLDER_PLUGS);
  assert.equal(PLUGS.length, Object.keys(HOLES).length, "every socket with a pinout here has its plug");
  for (const kind of PLUGS) {
    const openings_ = faceOf(kind);
    const holes = openings_.filter(round);
    const slots = openings_.filter((loop) => !round(loop));
    const nose = olderNose(kind).filter((piece) => piece.is === "solid");
    const pins = nose.filter((piece) => piece.mesh.userData.pin);
    assert.equal(pins.length, HOLES[kind]?.length, `${kind} has ${pins.length} pins`);
    for (const pin of pins) {
      // seen into the plug it is the socket turned about
      const { x, y } = centre(pin.mesh, pin.at);
      assert.ok(holes.some((hole) => near(hole.at, [-x, y], 0.3)), `a pin of ${kind} at ${x.toFixed(2)}, ${y.toFixed(2)} meets no hole`);
    }
    const keys = nose.filter((piece) => piece.mesh.userData.key);
    assert.ok(slots.length === 0 || keys.length > 0, `${kind} has no key`);
    for (const key of keys) {
      const { x, y } = centre(key.mesh, key.at);
      assert.ok(slots.some((slot) => near(slot.at, [-x, y], 0.3)), `the key of ${kind} meets no slot`);
    }
  }
});

test("a D-shaped plug that is screwed on has its two thumbscrews", () => {
  for (const kind of ["vga", "dvi-d", "dvi-i", "db-25"] as const) {
    const apart = (PORTS[kind] as { screws: number }).screws;
    const heads = olderNose(kind).filter((piece) => piece.is === "solid" && piece.mat === "steel" && Math.abs(Math.abs(centre(piece.mesh, piece.at).x) - apart / 2) < 0.01);
    assert.equal(heads.length, 4, kind);
  }
});
