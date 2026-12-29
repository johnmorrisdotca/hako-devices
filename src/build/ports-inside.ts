// What stands inside the older sockets: pins or pin holes, the insert of a round connector, the blades of a mains inlet and the screw posts beside a D-shaped shell. Sizes and places are estimates within each connector's own opening.
import * as THREE from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import type { Material } from "./materials.ts";
import type { Opening, PortKind } from "./ports.ts";
import { circle, inset, type Point, roundRect } from "./solid.ts";

interface Into {
  /** A block of the outline, from the floor of the socket to `front` under the face. */
  insert(mat: Material, points: Point[], front: number, bevel: number): void;
  add(mat: Material, mesh: THREE.BufferGeometry): void;
}

/** A dot of four corners: few enough that the hole cutter never takes it for a socket of its own. */
function dot(x: number, y: number, z: number, size: number): THREE.BufferGeometry {
  return new THREE.PlaneGeometry(size, size).translate(x, y, z);
}
/** The same pin in one triangle, for a device close to its size limit. */
function speck(x: number, y: number, z: number, size: number): THREE.BufferGeometry {
  const s = size * 0.65;
  const corners = new THREE.BufferGeometry().setFromPoints([[0, s], [-s, -s * 0.6], [s, -s * 0.6]].map(([u, v]) => new THREE.Vector3(x + u, y + v, z)));
  corners.computeVertexNormals();
  return corners;
}
export const rows = (pins: readonly number[], w: number, h: number): Point[] => {
  const pitch = (w - 3.6) / Math.max(...pins);
  const gap = Math.min(2.4, (h - 2.6) / Math.max(1, pins.length - 1));
  return pins.flatMap((count, row) =>
    Array.from({ length: count }, (_, i): Point => [(i - (count - 1) / 2) * pitch, ((pins.length - 1) / 2 - row) * gap]));
};
/** A pin standing out of the floor, seen as two crossed blades. */
function pin(x: number, y: number, from: number, to: number, size: number): THREE.BufferGeometry[] {
  return [0, Math.PI / 2].map((turn) =>
    new THREE.PlaneGeometry(to - from, size).rotateY(Math.PI / 2).rotateZ(turn).translate(x, y, (from + to) / 2));
}
// a flat blade of a mains inlet: its two sides and its end
function blade(x: number, y: number, from: number, to: number): THREE.BufferGeometry {
  const sides = [-1, 1].map((side) => new THREE.PlaneGeometry(to - from, 4).rotateY(side * Math.PI / 2).translate(x + side * 0.6, y, (from + to) / 2));
  return mergeGeometries([...sides, new THREE.PlaneGeometry(1.2, 4).translate(x, y, to)].map((plane) => plane.toNonIndexed()));
}
function ringWall(radius: number, from: number, to: number, sides: number): THREE.BufferGeometry {
  return new THREE.CylinderGeometry(radius, radius, to - from, sides, 1, true).rotateX(Math.PI / 2).translate(0, 0, (from + to) / 2).toNonIndexed();
}
const flat = (inner: number, outer: number, z: number, sides: number) => new THREE.RingGeometry(inner, outer, sides).translate(0, 0, z).toNonIndexed();

// Pin places of the round connectors, as parts of the radius of the shell, seen from the front of the socket. The mini-DIN places follow the Commons
// pinout diagrams of 4, 6 and 9 pins; the 13 and 14 pin ones are estimates.
const FOUR: readonly Point[] = [[-0.46, 0.38], [0.46, 0.38], [-0.58, -0.08], [0.58, -0.08]];
const NINE: readonly Point[] = [[-0.45, 0.39], [-0.16, 0.39], [0.43, 0.39], [-0.55, -0.07], [-0.16, -0.07], [0.22, -0.07], [0.61, -0.07], [-0.16, -0.53], [0.22, -0.53]];
/** Pins of a DIN socket on their circle of 7 mm, at these angles. */
const din = (angles: readonly number[], middle = false): Point[] => [
  ...angles.map((turn): Point => [0.53 * Math.cos((turn * Math.PI) / 180), 0.53 * Math.sin((turn * Math.PI) / 180)]),
  ...(middle ? [[0, 0] as Point] : []),
];
const SEVEN = [135, 180, 225, 270, 315, 0, 45];
const ROWS_OF_DIN: readonly Point[] = [[-0.3, 0.55], [0, 0.6], [0.3, 0.55], [-0.55, 0.24], [-0.18, 0.24], [0.18, 0.24], [0.55, 0.24], [-0.55, -0.12], [-0.18, -0.12], [0.18, -0.12], [0.55, -0.12]];
export const ROUND: Partial<Record<PortKind, readonly Point[]>> = {
  adb: FOUR,
  "s-video": FOUR,
  ps2: [...FOUR, [-0.24, -0.54], [0.24, -0.54]],
  "mini-din-8": [[-0.45, 0.39], [0, 0.39], [0.45, 0.39], [-0.55, -0.07], [0, -0.07], [0.55, -0.07], [-0.2, -0.53], [0.2, -0.53]],
  "mini-din-9": NINE,
  geoport: NINE,
  "din-5": din([180, 225, 270, 315, 0]),
  "din-6": din([150, 210, 270, 330, 30], true),
  "din-7": din(SEVEN),
  "din-8": din(SEVEN, true),
  "din-13": [...ROWS_OF_DIN, [-0.22, -0.48], [0.22, -0.48]],
  "din-14": [...ROWS_OF_DIN, [-0.3, -0.45], [0, -0.52], [0.3, -0.45]],
};
// The keyway of a mini-DIN: middle up, width and height, again as parts of the radius.
const KEYS: Partial<Record<PortKind, readonly [number, number, number]>> = {
  adb: [-0.61, 0.5, 0.28], "s-video": [-0.61, 0.5, 0.28], ps2: [0.2, 0.31, 0.56],
};

export function filling(kind: PortKind, { w, h, deep, pins, male }: Opening, colour: Material, { insert, add }: Into, sides: number) {
  const dots = (places: readonly Point[], z: number, size: number, mat: Material) =>
    places.length && add(mat, mergeGeometries(places.map(([x, y]) => (sides < 24 ? speck : dot)(x, y, z, size))));
  const x = w / 2;
  const y = h / 2;
  if (pins) {
    const places = rows(pins, w, h);
    const d: Point[] = [[x - h * 0.24 - 0.8, -y + 0.8], [x - 0.95, y - 0.8], [0.95 - x, y - 0.8], [h * 0.24 + 0.8 - x, -y + 0.8]];
    const face = kind.includes("dvi") || kind === "adc" || kind === "hdi-45" || kind === "hdi-30" ? roundRect(w - 1.6, h - 1.6, 0.4, 1) : d;
    if (male) {
      insert(colour, face, -deep + 1.6, 0.1);
      if (sides < 24) dots(places.map(([u, v]): Point => [u * 0.96, v]), -deep + 1.62, 0.7, "gold");
      else add("gold", mergeGeometries(places.flatMap(([u, v]) => pin(u * 0.96, v, -deep + 1.6, -1.2, 0.7))));
    } else {
      // the blade at one side of a DVI, and the four analogue pins round it on the kind that has them
      const blade = kind.includes("dvi") || kind === "adc" ? x - 2.6 : 0;
      insert(colour, face, -0.7, 0.1);
      dots(places.map(([u, v]): Point => [blade ? u * 0.74 - 2 : u, v]), -0.68, Math.min(0.8, (w - 3.6) / Math.max(...pins) * 0.6), "gold");
      if (blade) add("steel", new THREE.PlaneGeometry(3.4, 0.6).translate(blade, 0, -0.67));
      if (kind === "dvi-i" || kind === "adc") dots([[blade - 1.1, 1.5], [blade + 1.1, 1.5], [blade - 1.1, -1.5], [blade + 1.1, -1.5]], -0.67, 0.8, "gold");
    }
    return;
  }
  const places = ROUND[kind];
  if (places) {
    const r = x - 0.9;
    const mini = w < 11;
    insert(colour, circle(r, sides), -0.8, 0.1);
    dots(places.map(([u, v]): Point => [u * x, v * x]), -0.78, mini ? 0.75 : 1.2, "gold");
    // the keyway: in the insert of a mini-DIN, at the foot of the shell of a DIN
    const [up, wide, tall] = KEYS[kind] ?? (mini ? [-0.74, 0.34, 0.16] : [-0.8, 0.36, 0.14]);
    add("plastic-mid-grey", new THREE.PlaneGeometry(wide * x, tall * x).translate(0, up * x, -0.775));
    add("hole", new THREE.PlaneGeometry(wide * x - 0.3, tall * x - 0.3).translate(0, up * x, -0.77));
    add("steel", ringWall(r + 0.35, -deep, -0.9, sides));
  } else if (kind === "rca") {
    // a collar standing proud of the face, in the colour of its channel
    add("steel", ringWall(4.9, 0, 1.8, sides));
    add("steel", flat(4.15, 4.9, 1.8, sides));
    add(colour, flat(1.6, 4.15, -0.3, sides));
    add("gold", ringWall(1.6, -4, -0.3, Math.min(16, sides)));
  } else if (kind === "bnc") {
    add("steel", ringWall(x, 0, 7, sides));
    add("steel", flat(3.9, x, 7, sides));
    for (const u of [-x - 0.5, x + 0.5]) add("steel", ringWall(0.8, 3, 5, 6).translate(u, 0, 0));
    add("plastic-white", flat(0.9, x - 0.9, -0.3, sides));
  } else if (kind === "coax") {
    for (const [radius, from, to] of [[4.75, 0, 1.2], [4.4, 1.2, 5.4]] as const) add("steel", ringWall(radius, from, to, 24));
    add("steel", flat(3.3, 4.75, 1.2, 24));
    add("steel", flat(3.3, 4.4, 5.4, 24));
    add("plastic-white", flat(0.8, 3.3, -0.3, 24));
  } else if (kind === "toslink") {
    insert("plastic-gloss", roundRect(w - 1.2, h - 1.2, 0.5, 1), -1.2, 0.2);
    add("led-red", dot(0, 0, -1.18, 1));
  } else if (kind === "mini-toslink") {
    add("led-red", dot(0, 0, -deep + 0.05, 1.2));
  } else if (kind === "mains-c14") {
    for (const [u, v] of [[-7, -2], [0, 2], [7, -2]] as const) add("steel", blade(u, v, -deep, -2.5));
  } else if (kind === "mains-c13") {
    insert("plastic-black", inset(roundRect(w - 1, h - 1, 1.5, 1), 0.4), -1.5, 0.3);
    for (const [u, v] of [[-7, -2], [0, 2], [7, -2]] as const) {
      add("hole", new THREE.PlaneGeometry(2.2, 5.6).translate(u, v, -1.46));
      add("gold", new THREE.PlaneGeometry(0.6, 4).translate(u, v, -1.44));
    }
  } else if (kind === "mains-c8") {
    for (const u of [-4.3, 4.3]) add("steel", ringWall(1.2, -deep, -2, 8).translate(u, 0, 0));
  } else if (kind === "mains-c6") {
    for (const [u, v] of [[-5, -2.25], [5, -2.25], [0, 2.25]] as const) add("steel", ringWall(1.3, -deep, -2, 8).translate(u, v, 0));
  } else if (kind === "scart") {
    insert("plastic-black", roundRect(w - 5, h - 5, 0.5, 1), -1.5, 0.2);
    for (const v of [-1.8, 1.8]) dots(Array.from({ length: v > 0 ? 11 : 10 }, (_, i): Point => [(i - (v > 0 ? 5 : 4.5)) * 3.7, v]), -1.48, 1.2, "gold");
  }
}

/** The two threaded posts a D-shaped plug screws to, proud of the face beside its shell. */
export function posts(apart: number, radius: number): [Material, THREE.BufferGeometry][] {
  return [-1, 1].flatMap((side): [Material, THREE.BufferGeometry][] => {
    const at = (side * apart) / 2;
    return [
      ["steel", ringWall(radius, 0, 2.2, 6).translate(at, 0, 0)],
      ["steel", flat(radius * 0.46, radius, 2.2, 6).translate(at, 0, 0)],
      ["hole", dot(at, 0, 1.6, radius * 0.75)],
    ];
  });
}
