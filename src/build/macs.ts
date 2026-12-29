// Parts that machines share. Fine perforations are painted by the viewer from a node named perf-<across>-<down>-<dot %>, so a field of thousands of holes costs
// four corners here.
import * as THREE from "three";
import { type Box, type Material, plane, type Vec3 } from "./kit.ts";

import { drawPort, type PortKind } from "./ports.ts";

export function facePort(m: Box, face: number, x: number, y: number, kind: PortKind, colour?: Material) {
  drawPort(m, kind, [x, y, face], [0, face < 0 ? 180 : 0, 0], colour);
}

/** A rectangle left open in a field, for a socket behind it: its middle from the field's middle, its width and its height. */
export type Opening = readonly [x: number, y: number, w: number, h: number];

function field(w: number, h: number, openings: readonly Opening[]) {
  if (!openings.length) return plane(w, h);
  const rect = (path: THREE.Path, x: number, y: number, wide: number, tall: number) => path.moveTo(x - wide / 2, y - tall / 2).lineTo(x + wide / 2, y - tall / 2).lineTo(x + wide / 2, y + tall / 2).lineTo(x - wide / 2, y + tall / 2);
  const shape = new THREE.Shape();
  rect(shape, 0, 0, w, h);
  shape.holes = openings.map(([x, y, wide, tall]) => {
    const hole = new THREE.Path();
    rect(hole, x, y, wide, tall);
    return hole;
  });
  const g = new THREE.ShapeGeometry(shape);
  const at = g.getAttribute("position");
  const uv = g.getAttribute("uv");
  for (let i = 0; i < at.count; i++) uv.setXY(i, at.getX(i) / w + 0.5, at.getY(i) / h + 0.5);
  return g;
}

/** A field of perforations painted by the viewer: `across` by `down` holes on a w by h rectangle at `at`, looking along `turn`. */
export function perforation(m: Box, name: string, at: Vec3, turn: Vec3, w: number, h: number, across: number, down: number, dot: number, material: Material = "alu", openings: readonly Opening[] = []) {
  const id = `perf-${across}-${down}-${dot}-${name}`;
  const node = m.node(id, at, { uv: true });
  m.add(material, field(w, h, openings), [0, 0, 0], turn, { node });
}
