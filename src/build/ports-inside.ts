// What stands inside the older sockets: pins, or an insert with a hole for each pin and the slot its key goes into, the blades of a mains inlet and the screw posts beside a D-shaped shell. A hole is dark inside. Depths are estimates.
import * as THREE from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import type { Material } from "./materials.ts";
import type { Opening, PortKind } from "./ports.ts";
import { analogue, contacts, core, roundHole, roundKind, slots } from "./ports-pins.ts";
import { atDepth, circle, inset, type Point, roundRect, shapeOf, skin } from "./solid.ts";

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

const face = (points: readonly Point[], holes: readonly (readonly Point[])[], z: number) => new THREE.ShapeGeometry(shapeOf(points, holes)).translate(0, 0, z).toNonIndexed();

/** The wall of a round hole, seen from inside it. */
function lining(x: number, y: number, r: number, from: number, to: number, sides: number): THREE.BufferGeometry {
  const wall = ringWall(r, from, to, sides).translate(x, y, 0);
  const position = wall.getAttribute("position");
  const normal = wall.getAttribute("normal");
  // turned inside out: each triangle wound the other way and each normal looking at the axis
  for (let i = 0; i < position.count; i += 3) for (const attribute of [position, normal]) {
    const [u, v, w] = [attribute.getX(i + 1), attribute.getY(i + 1), attribute.getZ(i + 1)];
    attribute.setXYZ(i + 1, attribute.getX(i + 2), attribute.getY(i + 2), attribute.getZ(i + 2));
    attribute.setXYZ(i + 2, u, v, w);
  }
  for (let i = 0; i < normal.count; i++) normal.setXYZ(i, -normal.getX(i), -normal.getY(i), -normal.getZ(i));
  return wall;
}

/** The dark walls of a key slot, going in from the face: `points` runs anticlockwise. Without them one looks past the slot at the metal round the insert. */
function slotWall(points: readonly Point[], from: number, to: number): THREE.BufferGeometry {
  const corners = points.flatMap(([ax, ay], i) => {
    const [bx, by] = points[(i + 1) % points.length];
    return [[ax, ay, to], [bx, by, from], [ax, ay, from], [ax, ay, to], [bx, by, to], [bx, by, from]].map(([x, y, z]) => new THREE.Vector3(x, y, z));
  });
  const wall = new THREE.BufferGeometry().setFromPoints(corners);
  wall.computeVertexNormals();
  return wall;
}

/** An insert whose face has a hole for each contact and each slot, dark behind: `points` is its outline, `front` how far its face is under the socket's. */
function holed(colour: Material, points: readonly Point[], front: number, deep: number, round: readonly Point[], r: number, other: readonly Point[][], add: Into["add"], sides: number, dark = sides >= 24) {
  const full = sides >= 24;
  // eight corners read as round; where a device is close to its size limit, six, and five on a socket with rows of them
  const corners = full ? 8 : round.length > 9 || sides < 16 ? 5 : 6;
  const holes = [...round.map(([u, v]) => roundHole(u, v, r, corners)), ...other];
  const skinned = face(points, holes, -front);
  // the test of each kind reads its holes off this face
  skinned.userData.face = true;
  add(colour, skinned);
  if (full) add(colour, skin([atDepth([...points], -deep), atDepth([...points], -front)], 65, [false, false]));
  // every hole has its wall; a socket of many pins has a plainer one, to keep to a device's size limit
  if (full) for (const [u, v] of round) add(colour, lining(u, v, r, -front - 1.2, -front, round.length <= 9 ? corners : 5));
  // (a D-shaped socket close to the limit leaves this out: its shell is shallow and dark behind the holes)
  if (dark) add("hole", face(points, [], -front - 1.3));
}

export function filling(kind: PortKind, row: Opening, colour: Material, { insert, add }: Into, sides: number) {
  const { w, h, deep, pins, male } = row;
  const dots = (places: readonly Point[], z: number, size: number, mat: Material) =>
    places.length && add(mat, mergeGeometries(places.map(([x, y]) => (sides < 24 ? speck : dot)(x, y, z, size))));
  const x = w / 2;
  const y = h / 2;
  const found = contacts(kind, row);
  const mini = roundKind(kind);
  if (mini === "mini") {
    // the core stands alone in its shell, with a dark gap all round for the plug's own shell
    holed(colour, core(kind, w), 0.8, deep, found?.places ?? [], found?.hole ?? 0.6, slots(kind, row), add, sides, true);
    for (const slot of slots(kind, row)) add("hole", slotWall(slot, -2.1, -0.8));
    add("steel", ringWall(0.91 * x, -deep, -0.1, sides));
    add("steel", flat(0.91 * x, x - 0.02, -0.1, sides));
    // the three gaps in the shell's rim that the plug's springs catch in
    add("hole", mergeGeometries([60, 180, 300].map((turn) =>
      new THREE.PlaneGeometry(0.08 * x, 0.24 * x).rotateZ((turn - 90) * Math.PI / 180).translate(0.955 * x * Math.cos(turn * Math.PI / 180), 0.955 * x * Math.sin(turn * Math.PI / 180), -0.08).toNonIndexed())));
  } else if (mini === "full") {
    holed(colour, circle(x - 0.9, sides), 0.8, deep, found?.places ?? [], found?.hole ?? 0.95, [], add, sides, true);
    // (the inner shell of metal is left off a device close to its size limit)
    if (sides >= 24) add("steel", ringWall(x - 0.55, -deep, -0.1, sides));
    if (sides >= 24) add("steel", flat(x - 0.55, x - 0.02, -0.1, sides));
    // the key of the shell, at its foot
    add("steel", new THREE.PlaneGeometry(0.2 * x, 0.16 * x).translate(0, -(x - 0.55 - 0.07 * x), -0.6));
  } else if (pins || kind === "dvi-i" || kind === "dvi-d") {
    const d: Point[] = [[x - h * 0.24 - 0.8, -y + 0.8], [x - 0.95, y - 0.8], [0.95 - x, y - 0.8], [h * 0.24 + 0.8 - x, -y + 0.8]];
    const outline = kind.includes("dvi") || kind === "adc" || kind === "hdi-45" || kind === "hdi-30" || kind === "mac-mini-dc" ? roundRect(w - 1.6, h - 1.6, kind === "mac-mini-dc" ? 2 : 0.4, 1) : d;
    const places = found?.places ?? [];
    if (male) {
      insert(colour, outline, -deep + 1.6, 0.1);
      if (sides < 24) dots(places, -deep + 1.62, 0.7, "gold");
      else add("gold", mergeGeometries(places.flatMap(([u, v]) => pin(u, v, -deep + 1.6, -1.2, 0.8))));
    } else {
      holed(colour, outline, 0.7, deep, places, found?.hole ?? 0.5, [...slots(kind, row), ...analogue(kind).map(([u, v]) => roundHole(u, v, 0.55, sides < 24 ? 5 : 6))], add, sides);
    }
  } else if (kind === "rca") {
    // a collar standing proud of the face, in the colour of its channel, and one dark hole in the middle
    add("steel", ringWall(4.9, 0, 1.8, sides));
    add("steel", flat(4.15, 4.9, 1.8, sides));
    add(colour, flat(1.6, 4.15, -0.3, sides));
    add("steel", lining(0, 0, 1.6, -3, -0.3, Math.min(12, sides)));
    add("hole", new THREE.CircleGeometry(1.6, 12).translate(0, 0, -3).toNonIndexed());
  } else if (kind === "bnc") {
    add("steel", ringWall(x, 0, 7, sides));
    add("steel", flat(3.9, x, 7, sides));
    for (const u of [-x - 0.5, x + 0.5]) add("steel", ringWall(0.8, 3, 5, 6).translate(u, 0, 0));
    add("plastic-white", flat(0.9, x - 0.9, -0.3, sides));
    add("hole", new THREE.CircleGeometry(0.9, 8).translate(0, 0, -2.5).toNonIndexed());
  } else if (kind === "coax") {
    for (const [radius, from, to] of [[4.75, 0, 1.2], [4.4, 1.2, 5.4]] as const) add("steel", ringWall(radius, from, to, 24));
    add("steel", flat(3.3, 4.75, 1.2, 24));
    add("steel", flat(3.3, 4.4, 5.4, 24));
    add("plastic-white", flat(0.8, 3.3, -0.3, 24));
    add("hole", new THREE.CircleGeometry(0.8, 8).translate(0, 0, -2.5).toNonIndexed());
  } else if (kind === "toslink") {
    insert("plastic-gloss", roundRect(w - 1.2, h - 1.2, 0.5, 1), -1.2, 0.2);
    add("led-red", dot(0, 0, -1.18, 1));
  } else if (kind === "mini-toslink") {
    add("led-red", dot(0, 0, -deep + 0.05, 1.2));
  } else if (kind === "mains-c14") {
    for (const [u, v] of [[-7, -2], [0, 2], [7, -2]] as const) add("steel", blade(u, v, -deep, -2.5));
  } else if (kind === "mains-c13") {
    holed("plastic-black", inset(roundRect(w - 1, h - 1, 1.5, 1), 0.4), 1.5, deep, [], 0, slots(kind, row), add, sides);
  } else if (kind === "mains-c8") {
    // two thin round pins
    for (const u of [-4.3, 4.3]) for (const part of [ringWall(1.15, -deep, -2, 8), new THREE.CircleGeometry(1.15, 8).translate(0, 0, -2).toNonIndexed()]) add("steel", part.translate(u, 0, 0));
  } else if (kind === "mains-c6") {
    for (const [u, v] of [[-5, -2.25], [5, -2.25], [0, 2.25]] as const) add("steel", ringWall(1.3, -deep, -2, 8).translate(u, v, 0));
  } else if (kind === "scart") {
    // its narrow side is slanted, as its outline is
    holed("plastic-black", [[x - 2.5, -y + 2.5], [x - 2.5, y - 2.5], [-x + 2.5, y - 2.5], [-x + 2.5 + h * 0.2, -y + 2.5]], 1.5, deep, [], 0, slots(kind, row), add, sides);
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
