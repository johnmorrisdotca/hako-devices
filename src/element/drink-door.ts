import { BufferGeometry, Float32BufferAttribute, type Material, Mesh, Object3D } from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";

// The file shares each design between its places. Expand the packed coordinates
// only in the view, where one draw per material saves more than mesh sharing.
export function batchDrinkDoor(device: Object3D): void {
  const door = device.getObjectByName("open-door");
  if (!door?.children.some(child => child instanceof Mesh && child.material.name === "drink-wall")) return;

  device.updateMatrixWorld(true);
  const inverse = door.matrixWorld.clone().invert();
  const groups = new Map<Material, BufferGeometry[]>();
  const collect = (node: Object3D) => {
    node.traverse(part => {
      if (!(part instanceof Mesh)) return;
      const geometry = new BufferGeometry();
      for (const name of ["position", "normal"]) {
        const source = part.geometry.getAttribute(name);
        const attribute = new Float32BufferAttribute(new Float32Array(source.count * 3), 3);
        for (let i = 0; i < source.count; i++) attribute.setXYZ(i, source.getX(i), source.getY(i), source.getZ(i));
        geometry.setAttribute(name, attribute);
      }
      geometry.setIndex(part.geometry.index);
      geometry.applyMatrix4(inverse.clone().multiply(part.matrixWorld));
      const group = groups.get(part.material) ?? [];
      group.push(geometry);
      groups.set(part.material, group);
    });
  };

  collect(door);
  door.clear();
  for (const node of [...device.children]) {
    if (node.userData.on !== door.name || !/^(?:label-)?sample-\d+$|^(?:price|lamp)-drink-\d+$/.test(node.name)) continue;
    collect(node);
    // Keep the named place and its metadata for callers inspecting the stock.
    const place = new Object3D().copy(node, false);
    device.remove(node);
    device.add(place);
  }
  for (const [material, parts] of groups) {
    const geometry = mergeGeometries(parts);
    if (!geometry) throw new Error(`Could not join ${material.name} on the drinks door`);
    door.add(new Mesh(geometry, material));
  }
}
