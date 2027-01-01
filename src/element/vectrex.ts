import { BufferAttribute, type BufferGeometry, Mesh, type Object3D } from "three";
import { storedCable } from "../build/gadgets/vectrex-wire.ts";
import { springGeometry } from "../build/wire.ts";

/** Only the coiled lead of the folding panel bends. The elbow stays at
 * the socket while the sleeve follows the hinge. The cable is the one
 * rubber primitive on the trail node, in the node's own millimetres. */
export function foldingLead(device: Object3D | null, shared: ReadonlySet<BufferGeometry>) {
  const trail = device?.getObjectByName("trail");
  const lead = trail?.children.find((p): p is Mesh => p instanceof Mesh && !Array.isArray(p.material) && p.material.name === "rubber");
  if (!lead || !trail) return;
  if (shared.has(lead.geometry)) lead.geometry = lead.geometry.clone();
  const mesh = lead.geometry;
  const size = trail.scale.x * 1000;
  // The straight tails take a few more or fewer samples as the coil bends.
  // Reserve room once and reuse the same GPU buffers for every swing.
  const count = 4 * (48 + 10 * 41 + 2);
  const position = new BufferAttribute(new Float32Array(3 * count), 3);
  const normal = new BufferAttribute(new Float32Array(3 * count), 3);
  mesh.setAttribute("position", position);
  mesh.setAttribute("normal", normal);
  mesh.setIndex(new BufferAttribute(new Uint16Array(6 * count), 1));
  return (open: number) => {
    const { at, r, points, curls } = storedCable(open);
    if (!curls) return;
    const shape = springGeometry(points, curls, r).applyMatrix4(at).scale(1 / size, 1 / size, 1 / size);
    position.array.set(shape.getAttribute("position").array);
    normal.array.set(shape.getAttribute("normal").array);
    const index = shape.getIndex();
    if (!index || !mesh.index) return;
    mesh.index.array.set(index.array);
    mesh.setDrawRange(0, index.count);
    position.needsUpdate = normal.needsUpdate = mesh.index.needsUpdate = true;
  };
}
