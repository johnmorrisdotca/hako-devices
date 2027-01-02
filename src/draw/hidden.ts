// What stands in a device, or opens in it, is painted after the device. Here is what of it the device hides all the same: a wall before it, a door that hangs over it. Worked out from the depth of the two meshes, one rule for every
// pair of things, so that nothing says of a pair which goes first.
import * as THREE from "three";
import { type Box, MATERIALS } from "../build/kit.ts";
import { type Drawing, H, W } from "./drawing.ts";
import { areaOf, type Cover, coverOf, type Flat, loopsOf, PH, PW, type Seen, thinnedLoop } from "./outline.ts";

/** A shape of a mesh and the point its node stands at. */
export interface Placed {
  shape: THREE.BufferGeometry;
  rotation?: THREE.Matrix4;
  at: readonly [number, number, number];
  /** Of a material one sees through. */
  clear: boolean;
}

/** A panel can carry the caller's print inside a case, like a disc on a sliding tray. */
export function hiddenPrint(d: Drawing, model: Box, id: string): Flat[][] {
  const node = model.nodes.get(`print-${id}`);
  if (!node?.extras?.on) return [];
  const face = (node.parts.get("print") ?? []).map(shape => ({ shape, at: node.at, clear: false }));
  const rider = model.nodes.get(node.extras.on as string);
  const panel = new Set([...rider?.parts.values() ?? []].flat());
  return hiddenBy(d, face, shapesOf(model).filter(({ shape }) => !panel.has(shape)));
}

/** Every shape of a mesh, but for the caller's clear print. */
export const shapesOf = (model: Box): Placed[] => [...model.nodes].flatMap(([, node]) => [...node.parts].flatMap(([mat, shapes]) => (mat === "print" ? [] : shapes.map((shape) => ({ shape, at: node.at, rotation: node.rotation, clear: ((MATERIALS[mat] as { alpha?: number }).alpha ?? 1) < 0.7 })))));

/** The shapes' depth over the whole picture. */
function depthOf(d: Drawing, placed: readonly Placed[]): Cover | null {
  const [v, view] = [new THREE.Vector3(), new THREE.Vector3()];
  const see = (p: THREE.BufferAttribute | THREE.InterleavedBufferAttribute, i: number, at: Placed["at"], rotation?: THREE.Matrix4): Seen => {
    v.fromBufferAttribute(p, i);
    if (rotation) v.applyMatrix4(rotation);
    v.set(v.x + at[0], v.y + at[1], v.z + at[2]);
    view.copy(v).applyMatrix4(d.camera.matrixWorldInverse);
    v.project(d.camera);
    return [((v.x + 1) / 2) * W, ((1 - v.y) / 2) * H, 1 / -view.z];
  };
  return coverOf(
    placed.flatMap(({ shape, at, rotation }) => {
      const p = shape.getAttribute("position");
      return Array.from({ length: p.count / 3 }, (_, i): [Seen, Seen, Seen] => [see(p, i * 3, at, rotation), see(p, i * 3 + 1, at, rotation), see(p, i * 3 + 2, at, rotation)]);
    }),
  );
}

/** Half pixels a line reaches past the edge it is drawn along. */
const LINE = 2;
/** Millimetres two faces may lie one before the other and still touch. */
const TOUCH = 1.5;

/** The part of the picture where `rest` hides `own`, as closed runs of points. */
export function hiddenBy(d: Drawing, own: readonly Placed[], rest: readonly Placed[]): Flat[][] {
  const [mine, theirs] = [depthOf(d, own), depthOf(d, rest)];
  if (!mine || !theirs) return [];
  const at = (cover: Cover, x: number, y: number) => (x < cover.x0 || y < cover.y0 || x >= cover.x0 + cover.w || y >= cover.y0 + cover.h ? 0 : cover.near[(y - cover.y0) * cover.w + x - cover.x0]);
  const around = (test: (x: number, y: number) => number, x: number, y: number) => {
    let most = 0;
    for (let dy = -LINE; dy <= LINE; dy++) for (let dx = -LINE; dx <= LINE; dx++) if (dx * dx + dy * dy <= LINE * LINE + 1) most = Math.max(most, test(x + dx, y + dy));
    return most;
  };
  const [x0, y0, x1, y1] = [Math.max(0, mine.x0 - 2 * LINE), Math.max(0, mine.y0 - 2 * LINE), Math.min(PW, mine.x0 + mine.w + 2 * LINE), Math.min(PH, mine.y0 + mine.h + 2 * LINE)];
  const w = x1 - x0;
  const before = new Uint8Array(w * (y1 - y0));
  for (let y = y0; y < y1; y++)
    for (let x = x0; x < x1; x++) {
      const front = at(theirs, x, y);
      if (front === 0) continue;
      // its own line runs a little past its edge, so what lies beside the edge counts too
      const near = at(mine, x, y) || around((u, v) => at(mine, u, v), x, y);
      if (near > 0 && 1 / front < 1 / near - TOUCH) before[(y - y0) * w + x - x0] = 1;
    }
  // the line along the edge of what stands in front stays whole
  const hidden = (x: number, y: number) => (x < x0 || y < y0 || x >= x1 || y >= y1 ? 0 : before[(y - y0) * w + x - x0]);
  const cells: number[][] = [];
  const id = (x: number, y: number) => y * (PW + 1) + x;
  for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) if (around(hidden, x, y)) cells.push([id(x, y), id(x + 1, y), id(x + 1, y + 1), id(x, y + 1)]);
  return loopsOf(cells)
    .map((loop) => loop.map((p): Flat => [((p % (PW + 1)) * W) / PW, (Math.floor(p / (PW + 1)) * H) / PH]))
    .filter((loop) => Math.abs(areaOf(loop)) > 6)
    .map((loop) => thinnedLoop(loop, 0.6));
}
