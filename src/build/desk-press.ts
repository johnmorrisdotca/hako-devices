// The buttons of a machine drawn from desk pieces: in a device built to move, each is written into the node `press` as build/solid.ts writes its own.
import * as THREE from "three";
import { type Box, Box as KitBox, type Vec3 } from "./kit.ts";
import { downBy } from "./solid.ts";

/** What a piece is part of when it is pressed: the names of what it answers to and its travel, down its frame's own height. A direction pad has the names of its four arms and leans about `at`, `reach` from there to the end of an arm. */
export interface DeskPress {
  names: readonly string[];
  travel: number;
  lean?: { at: Vec3; reach: number };
}
const ARMS: readonly Vec3[] = [[0, 0, -1], [0, 0, 1], [-1, 0, 0], [1, 0, 0]];
const short = (v: THREE.Vector3): Vec3 => v.toArray().map((each) => Math.round(each * 1000) / 1000) as Vec3;

/** Puts one piece, which `draw` draws into a box of its own, where it stands or, pressed, where it goes. */
export function pressPiece(m: Box, press: DeskPress, frame: THREE.Matrix4, pressed: readonly string[], keys: { node?: string; written: object[] }, draw: (own: Box) => void) {
  const own = new KitBox("key");
  draw(own);
  const way = (v: Vec3) => new THREE.Vector3(...v).transformDirection(frame);
  const lean = press.lean && { at: short(new THREE.Vector3(...press.lean.at).applyMatrix4(frame)), arms: ARMS.map((arm) => short(way(arm))), reach: press.lean.reach };
  const going = { dir: short(way([0, 1, 0])), ...(lean ? { lean } : {}) };
  const down = press.names.filter((name) => pressed.includes(name));
  const to = new THREE.Matrix4();
  for (const name of down) to.premultiply(downBy(going, press.travel, press.names.indexOf(name)));
  keys.node ??= m.node("press", [0, 0, 0], { extras: { press: keys.written } });
  for (const [mat, shapes] of own.nodes.get("body")?.parts ?? [])
    for (const shape of shapes) {
      keys.written.push({ names: press.names, travel: press.travel, mat, tris: (shape.index ?? shape.getAttribute("position")).count / 3, ...going, ...(down.length ? { down } : {}) });
      m.add(mat, shape, [0, 0, 0], [0, 0, 0], { node: keys.node, frame: to });
      m.rests(shape, new THREE.Matrix4());
    }
}
