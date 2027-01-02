import { Matrix4, Vector3 } from "three";
import { Box } from "./kit.ts";
import { gadgetMesh, moving, type Solid } from "./solid.ts";

export interface DoorInstance {
  name: string;
  shape: string;
  at: Matrix4;
  pieces: readonly Solid[];
  extras?: Readonly<Record<string, unknown>>;
}

export function placeInstances(m: Box, panel: string, instances: readonly DoorInstance[], pose: Matrix4, open: Matrix4, pressed?: readonly string[]): void {
  const shapes = new Map<string, string>();
  for (const { name, at, pieces, shape, extras } of instances) {
    const frame = pose.clone().multiply(at);
    const mesh = shapes.get(shape);
    const part = { ...extras, on: panel };
    // Keep the key's name and down state on the node. The shared cap is always at rest.
    const key = pieces.find(piece => piece.press)?.press;
    if (key && pressed) {
      const act = moving({ pieces }, pressed);
      const controls = new Box("key");
      controls.within(frame, () => gadgetMesh(controls, act));
      Object.assign(part, controls.nodes.get("press")?.extras);
      if (pressed.includes(key.names[0])) frame.multiply(new Matrix4().makeTranslation(0, 0, -key.travel));
    }
    const node = m.within(frame, () => m.node(name, [0, 0, 0], { mesh, rotate: true, extras: part }));
    if (!mesh) {
      shapes.set(shape, node);
      for (const piece of pieces) {
        if (piece.only !== "drawing") m.add(piece.mat, piece.mesh, undefined, undefined, { node, frame: piece.at });
      }
    }
    const holder = m.nodes.get(node);
    if (!holder) throw new Error(`Missing instance ${node}`);
    const home = new Vector3().setFromMatrixPosition(at);
    const here = new Matrix4().makeTranslation(...holder.at);
    if (holder.rotation) here.multiply(holder.rotation);
    const toHome = pose.clone().invert().multiply(here);
    toHome.setPosition(home);
    m.roams([...holder.parts.values()].flat(), toHome, open.clone().multiply(toHome));
  }
}
