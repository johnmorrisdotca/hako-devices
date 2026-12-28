import * as THREE from "three";
import { creased } from "./desk.ts";

/** A side outline ([z, y], seen from the right) pushed across x, `w` wide, centred on `x`. */
export function sideGeometry(points: readonly (readonly [number, number])[], w: number, edge: number): THREE.BufferGeometry {
  const shape = new THREE.Shape();
  points.forEach(([z, y], i) => {
    if (i === 0) shape.moveTo(z, y);
    else shape.lineTo(z, y);
  });
  shape.closePath();
  const g = new THREE.ExtrudeGeometry(shape, { depth: w - 2 * edge, bevelEnabled: edge > 0, bevelThickness: edge, bevelSize: edge, bevelOffset: -edge, bevelSegments: 1, curveSegments: 1 });
  // the outline's first axis is z and its second y, and its own depth runs across x
  g.applyMatrix4(new THREE.Matrix4().set(0, 0, 1, -w / 2 + edge, 0, 1, 0, 0, 1, 0, 0, 0, 0, 0, 0, 1));
  g.deleteAttribute("uv");
  g.deleteAttribute("normal");
  const flat = g.index ? g.toNonIndexed() : g;
  const count = flat.getAttribute("position").count;
  const positions = flat.getAttribute("position");
  // the matrix above mirrors the shape, so each triangle turns the other way round
  for (let i = 0; i < count; i += 3) {
    const x = positions.getX(i + 1);
    const y = positions.getY(i + 1);
    const z = positions.getZ(i + 1);
    positions.setXYZ(i + 1, positions.getX(i + 2), positions.getY(i + 2), positions.getZ(i + 2));
    positions.setXYZ(i + 2, x, y, z);
  }
  return creased(flat);
}
