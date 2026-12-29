// What presses on the face of a music player: a wheel's keys and the key in its middle, a square-shouldered pad, round keys and a key below the picture. Each is drawn the same whether it is built to move or not.
import * as THREE from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import type { DeviceState } from "../moving.ts";
import { STROKES } from "./gadgets/letters.ts";
import { type Box, disc, type Material, roundedSquare, slab, type Vec3 } from "./kit.ts";
import type { SlabAdd } from "./tablets.ts";

/** A slab built to move: its box, the node its keys go in and what is written beside that node about each. */
export interface Moving {
  m: Box;
  frame: THREE.Matrix4;
  state: DeviceState;
  node: string;
  written: Record<string, unknown>[];
}

/**
 * A wheel: its middle from the top, its radius, the radius of the key in its middle, its material, how it is worked when it is not a click wheel ("touch": only the middle goes down; a number: the radius of a
 * ring of four keys round a wheel that turns), and the middle key's material when it is not the wheel's.
 */
export type Wheel = readonly [y: number, r: number, button: number, material?: Material, kind?: "touch" | number, middle?: Material];

/** A round key on the face: across and down, its radius and its name. */
export type RoundKey = readonly [x: number, y: number, r: number, name: string];

const TRAVEL = 0.28;
/** A pad with rounded shoulders: its middle from the top, how wide it is, its corner radius, the radius of the key in its middle, its material and the metal rim round it when it has one. */
export type Pad = readonly [y: number, wide: number, r: number, button: number, material: Material, rim?: Material];

/** A key below the picture: its middle from the top, widths at the top and foot, height and name. Equal widths allow a rounded key with a corner radius. */
export type FootKey = readonly [y: number, top: number, foot: number, h: number, name: string, radius?: number];

/** Up, down, left and right, the order a key with four names is written in. */
const ARMS = [[0, 1], [0, -1], [-1, 0], [1, 0]] as const;

const round = (value: number) => Math.round(value * 1000) / 1000;
const flat = (geometry: THREE.BufferGeometry) => {
  const made = geometry.index ? geometry.toNonIndexed() : geometry;
  made.deleteAttribute("uv");
  return made;
};
const shape = (points: readonly (readonly [number, number])[]) => flat(new THREE.ShapeGeometry(new THREE.Shape(points.map(([x, y]) => new THREE.Vector2(x, y)))));
const bar = (x: number, y: number, w: number, h: number) => flat(new THREE.PlaneGeometry(w, h).translate(x, y, 0));

/** The signs a wheel key can carry, `s` millimetres high, about their own middle. */
function sign(name: string, s: number): THREE.BufferGeometry[] {
  const half = s / 2;
  const head = (x: number, way: 1 | -1) => shape(way > 0 ? [[x - s * 0.32, -half], [x + s * 0.32, 0], [x - s * 0.32, half]] : [[x + s * 0.32, half], [x - s * 0.32, 0], [x + s * 0.32, -half]]);
  if (name === "next") return [head(-s * 0.5, 1), head(s * 0.15, 1), bar(s * 0.6, 0, s * 0.2, s)];
  if (name === "previous") return [head(s * 0.5, -1), head(-s * 0.15, -1), bar(-s * 0.6, 0, s * 0.2, s)];
  if (name === "back") return [shape([[-half, 0], [0, half], [0, half / 2], [half, half / 2], [half, -half / 2], [0, -half / 2], [0, -half]])];
  if (name === "play") return [head(-s * 0.45, 1), bar(s * 0.2, 0, s * 0.2, s), bar(s * 0.58, 0, s * 0.2, s)];
  const thick = s * 0.17;
  return [..."MENU"].flatMap((letter, i) =>
    STROKES[letter].flatMap((line) =>
      line.slice(1).map((end, j) => {
        const [x0, y0] = line[j];
        const [dx, dy] = [(end[0] - x0) * s * 0.9, (end[1] - y0) * s];
        return flat(new THREE.PlaneGeometry(Math.hypot(dx, dy) + thick, thick).rotateZ(Math.atan2(dy, dx)).translate((i - 1.5) * s + x0 * s * 0.9 + dx / 2, y0 * s + dy / 2, 0));
      }),
    ),
  );
}

/** One key: its surface and what is written on it, about `at`. One with four names leans towards the one that is down, by the whole travel `reach` out from its middle. */
function key(add: SlabAdd, moving: Moving | undefined, at: Vec3, names: readonly string[], parts: readonly (readonly [Material, THREE.BufferGeometry])[], reach?: number) {
  if (!moving) {
    for (const [material, geometry] of parts) add(material, geometry, at);
    return;
  }
  const { m, frame, state, node, written } = moving;
  const turn = new THREE.Matrix4().extractRotation(frame);
  const way = (x: number, y: number, z: number) => m.turned(new THREE.Vector3(x, y, z).applyMatrix4(turn).toArray() as Vec3).map(round);
  const down = names.filter((name) => state.pressed?.includes(name));
  const [surface, ink] = parts;
  const tris = (geometry: THREE.BufferGeometry) => geometry.getAttribute("position").count / 3;
  written.push({
    names,
    travel: TRAVEL,
    mat: surface[0],
    tris: tris(surface[1]),
    ...(ink ? { ink: [ink[0], tris(ink[1])] } : {}),
    dir: way(0, 0, 1),
    ...(reach ? { lean: { at: m.turned(new THREE.Vector3(...at).applyMatrix4(frame).toArray() as Vec3).map(round), arms: ARMS.map(([x, y]) => way(x, y, 0)), reach } } : {}),
    ...(down.length ? { down } : {}),
  });
  for (const [material, geometry] of parts) {
    const lowered = geometry.clone();
    const p = lowered.getAttribute("position");
    for (const name of down) {
      const arm = reach ? ARMS[names.indexOf(name)] : undefined;
      for (let i = 0; i < p.count; i++) p.setZ(i, p.getZ(i) - TRAVEL * (arm && reach ? (arm[0] * p.getX(i) + arm[1] * p.getY(i)) / reach : 1));
    }
    m.rests(geometry, frame.clone().multiply(new THREE.Matrix4().makeTranslation(...at)));
    m.add(material, lowered, at, [0, 0, 0], { node, frame });
  }
}

const ink = (wheel: Material): Material => (wheel === "plastic-black" || wheel === "front-glass" ? "player-silver" : wheel === "plastic-grey" || wheel === "player-wheel-pale" ? "plastic-white" : "player-silver-shade");
const annulus = (inner: number, outer: number) => flat(new THREE.RingGeometry(inner, outer, 64, 1));

/** A wheel about (x, y) on the face: the dark gap round its parts, its keys and their signs. */
export function drawWheel(add: SlabAdd, x: number, y: number, [, r, button, material = "plastic-white", kind, middle = material]: Wheel, moving?: Moving) {
  const outer = typeof kind === "number" ? kind : r;
  if (moving) {
    const { m, frame, written } = moving;
    const turn = new THREE.Matrix4().extractRotation(frame);
    const way = (v: Vec3) => m.turned(new THREE.Vector3(...v).applyMatrix4(turn).toArray() as Vec3).map(round);
    written.push({ names: [], dial: { at: m.turned(new THREE.Vector3(x, y, 0.42).applyMatrix4(frame).toArray() as Vec3).map(round), across: way([1, 0, 0]), up: way([0, 1, 0]), inner: button + 0.35, outer: r } });
  }
  add("alu-dark", disc(outer + 0.35, 64), [x, y, 0.12]);
  if (kind === "touch") add(material, annulus(button + 0.35, r), [x, y, 0.42]);
  else {
    const inner = typeof kind === "number" ? r + 0.4 : button + 0.35;
    if (typeof kind === "number") add(material, annulus(button + 0.35, r), [x, y, 0.42]);
    const at = (inner + outer) / 2;
    const s = Math.min(outer * 0.115, (outer - inner) * 0.42);
    const signs = (["menu", "play", "previous", "next"] as const).flatMap((name, i) => sign(name, s).map((geometry) => geometry.translate(ARMS[i][0] * at, ARMS[i][1] * at, 0.05)));
    // the four keys of a ring of their own are parted by a gap between each pair
    if (typeof kind === "number") for (const turn of [1, 3, 5, 7]) signs.push(flat(new THREE.PlaneGeometry(outer - inner, 0.3).translate(at, 0, 0.05).rotateZ((turn * Math.PI) / 4)));
    key(add, moving, [x, y, 0.42], ["menu", "play", "previous", "next"], [[material, annulus(inner, outer)], [ink(material), mergeGeometries(signs)]], outer);
  }
  key(add, moving, [x, y, 0.42], ["select"], [[middle, flat(new THREE.CircleGeometry(button, 48))]]);
}

/** A round key on the face about (x, y), with its sign. */
export function drawRoundKey(add: SlabAdd, x: number, y: number, [, , r, name]: RoundKey, material: Material, moving?: Moving) {
  add("alu-dark", disc(r + 0.35, 32), [x, y, 0.12]);
  key(add, moving, [x, y, 0.42], [name], [[material, flat(new THREE.CircleGeometry(r, 32))], [ink(material), mergeGeometries(sign(name, r * (name === "menu" ? 0.33 : 0.55)).map((geometry) => geometry.translate(0, 0, 0.05)))]]);
}

/** A pad about (x, y): it goes down towards any of its four sides, and its middle goes down by itself. */
export function drawPad(add: SlabAdd, x: number, y: number, [, wide, r, button, material, rim]: Pad, moving?: Moving) {
  const corner = Math.min(r, wide / 2 - 0.01);
  const outline = (more: number) => roundedSquare(wide + 2 * more, wide + 2 * more, Math.min(corner + more, wide / 2 + more - 0.01), 10);
  add("alu-dark", flat(new THREE.ShapeGeometry(outline(rim ? 1.1 : 0.35), 12)), [x, y, 0.12]);
  if (rim) add(rim, flat(new THREE.ShapeGeometry(outline(0.85), 12)), [x, y, 0.2]);
  const ring = outline(0);
  ring.holes.push(new THREE.Path().absarc(0, 0, button + 0.35, 0, Math.PI * 2, true));
  key(add, moving, [x, y, 0.42], ["up", "down", "left", "right"], [[material, flat(new THREE.ShapeGeometry(ring, 24))]], wide / 2);
  add("alu-dark", disc(button + 0.35, 48), [x, y, 0.14]);
  key(add, moving, [x, y, 0.42], ["select"], [[material, flat(new THREE.CircleGeometry(button, 48))]]);
}

/** A key below the picture, about (x, y). */
export function drawFootKey(add: SlabAdd, x: number, y: number, [, top, foot, h, name, radius]: FootKey, moving?: Moving) {
  if (radius && top === foot) {
    const rim = slab(roundedSquare(top, h, radius, 6), 0.6, 0.29, { bevelSeg: 2 });
    add("steel", rim, [x, y, -0.4], [90, 0, 0]);
    add("hole", new THREE.ShapeGeometry(roundedSquare(top - 0.5, h - 0.5, radius - 0.25, 6)), [x, y, 0.21]);
    const cap = slab(roundedSquare(top - 0.9, h - 0.9, radius - 0.45, 6), 0.65, 0.3, { bevelSeg: 2 });
    key(add, moving, [x, y, -0.18], [name], [["black-glass", cap.rotateX(Math.PI / 2)]]);
    return;
  }
  const at = (more: number) => shape([[-top / 2 - more, h / 2 + more], [-foot / 2 - more, -h / 2 - more], [foot / 2 + more, -h / 2 - more], [top / 2 + more, h / 2 + more]]);
  add("steel", at(0.4), [x, y, 0.2]);
  key(add, moving, [x, y, 0.42], [name], [["plastic-black", at(0)]]);
}
