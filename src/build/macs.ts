// Parts that machines share. Fine perforations are painted by the viewer from a node named perf-<across>-<down>-<dot %>, so a field of thousands of holes costs
// four corners here.
import { type Box, type Material, plane, type Vec3 } from "./kit.ts";

import { drawPort, type PortKind } from "./ports.ts";

export function facePort(m: Box, face: number, x: number, y: number, kind: PortKind, colour?: Material) {
  drawPort(m, kind, [x, y, face], [0, face < 0 ? 180 : 0, 0], colour);
}

/** A field of perforations painted by the viewer: `across` by `down` holes on a w by h rectangle at `at`, looking along `turn`. */
export function perforation(m: Box, name: string, at: Vec3, turn: Vec3, w: number, h: number, across: number, down: number, dot: number, material: Material = "alu") {
  const id = `perf-${across}-${down}-${dot}-${name}`;
  const node = m.node(id, at, { uv: true });
  m.add(material, plane(w, h), [0, 0, 0], turn, { node });
}
