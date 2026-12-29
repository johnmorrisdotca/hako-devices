// What the 3D view frames and what it stands on: the box the camera is set by, and the ground's light, which is not there from below.
import { Box3, type Camera, Mesh, type Object3D, Sprite, type Texture, Vector3 } from "three";
import { trailing, type Vec3 } from "../framing.ts";

/** The box to frame: the device without the cords that trail off it and off what is plugged into it, and part of the way to their ends. A device whose file says it is seen from above is, whatever its height. */
export function framedBounds(device: Object3D): { min: Vec3; max: Vec3; flat: boolean } {
  // a device with parts that swing says what to frame, so that the view stays still while they move
  const own = device.userData.view as { min: Vec3; max: Vec3; flat: boolean } | undefined;
  if (own) {
    device.updateWorldMatrix(true, false);
    const room = new Box3(new Vector3(...own.min), new Vector3(...own.max)).applyMatrix4(device.matrixWorld);
    return { min: room.min.toArray(), max: room.max.toArray(), flat: own.flat };
  }
  const all = new Box3().setFromObject(device);
  const core = all.clone();
  const trails: [Object3D, Object3D][] = [];
  device.traverse((part) => {
    if (/^trail(-\d+)?$/.test(part.name) && part.parent) trails.push([part, part.parent]);
  });
  if (trails.length) {
    for (const [trail] of trails) trail.removeFromParent();
    core.setFromObject(device);
    for (const [trail, from] of trails) from.add(trail);
  }
  const framed = trailing(core.min.toArray(), core.max.toArray(), all.min.toArray(), all.max.toArray());
  return device.userData.seen === "above" ? { ...framed, flat: true } : framed;
}

/** The pools of light on the ground are drawn only for a camera above them. */
export function hideFromBelow(pools: readonly Object3D[], camera: Camera): void {
  for (const pool of pools) pool.visible = camera.position.y > pool.getWorldPosition(new Vector3()).y;
}

/** Gives back everything the graphics card holds for a scene: geometries, materials and every picture a material has (the model's own, not only the map). */
export function freeAll(scene: Object3D): void {
  scene.traverse((node) => {
    if (!(node instanceof Mesh || node instanceof Sprite)) return;
    node.geometry.dispose();
    for (const material of Array.isArray(node.material) ? node.material : [node.material]) {
      for (const value of Object.values(material)) if (value && (value as Texture).isTexture) (value as Texture).dispose();
      material.dispose();
    }
  });
}
