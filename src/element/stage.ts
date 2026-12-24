// What the 3D view frames and what it stands on: the box the camera is set by, and the ground's light, which is not there from below.
import { Box3, type Camera, type Object3D, Vector3 } from "three";
import { trailing, type Vec3 } from "../framing.ts";

/** The box to frame: the device without the cord that trails off it, and a third of the way to the cord's end. */
export function framedBounds(device: Object3D): { min: Vec3; max: Vec3 } {
  const all = new Box3().setFromObject(device);
  const core = all.clone();
  const trail = device.getObjectByName("trail");
  const from = trail?.parent;
  if (trail && from) {
    trail.removeFromParent();
    core.setFromObject(device);
    from.add(trail);
  }
  return trailing(core.min.toArray(), core.max.toArray(), all.min.toArray(), all.max.toArray());
}

/** The pools of light on the ground are drawn only for a camera above them. */
export function hideFromBelow(pools: readonly Object3D[], camera: Camera): void {
  for (const pool of pools) pool.visible = camera.position.y > pool.getWorldPosition(new Vector3()).y;
}
