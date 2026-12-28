// Parts that machines share. Fine perforations are painted by the viewer from a node named perf-<across>-<down>-<dot %>, so a field of thousands of holes costs
// four corners here.
import { type Box, type Material, plane, rbox, type Vec3 } from "./kit.ts";

/** A port mouth on a face looking along +Z (front) or -Z (back): a dark rounded hole `w` by `h` at (x, y). */
export function mouth(m: Box, face: number, x: number, y: number, w: number, h: number, r = Math.min(w, h) / 2 - 0.05) {
  const back = face < 0;
  m.add("hole", rbox(w, h, 1, Math.max(0.05, r), 3), [x, y, face + (back ? 0.32 : -0.32)]);
}

/** A field of perforations painted by the viewer: `across` by `down` holes on a w by h rectangle at `at`, looking along `turn`. */
export function perforation(m: Box, name: string, at: Vec3, turn: Vec3, w: number, h: number, across: number, down: number, dot: number, material: Material = "alu") {
  const id = `perf-${across}-${down}-${dot}-${name}`;
  const node = m.node(id, at, { uv: true });
  m.add(material, plane(w, h), [0, 0, 0], turn, { node });
}
