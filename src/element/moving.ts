// The parts of a device that move in its 3D view: a lid turns about its hinge, a key goes down. Loaded only for a device that is doing something. A part is a node of its own in the file,
// with what moves it written beside it (build/kit.ts, `extras`); it follows the state in a short movement inside the view's own frames, or at once for a reader who asks for less motion.
// A press on a part is reported, and what the device does about it is the element's business.
import { type Camera, type Object3D, Raycaster, Vector2, Vector3 } from "three";
import { type DeviceState, openOf } from "../moving.ts";

interface Lid {
  node: Object3D;
  name: string;
  axis: Vector3;
  /** Radians when fully open, how far open it is in the file, where it is now and where it is going. */
  angle: number;
  built: number;
  now: number;
  goal: number;
}

/** The view, as far as its moving parts need it. */
export interface Stage {
  readonly canvas: HTMLCanvasElement;
  readonly camera: Camera;
  device: Object3D | null;
  step: ((dt: number) => boolean) | null;
  wake(): void;
}

/** Seconds a lid takes from shut to open. */
const LID_SECONDS = 0.45;

/** Takes charge of the moving parts of the device a view has loaded. `pressed` hears of a press on a part: its kind and its name. */
export function moveParts(stage: Stage, reduced: boolean, pressed: (kind: "open", name: string) => void): { set(state: DeviceState | undefined, atOnce?: boolean): void; dispose(): void } {
  const lids: Lid[] = [];
  stage.device?.traverse((node) => {
    const open = node.userData.open as { name: string; axis: [number, number, number]; angle: number; at: number } | undefined;
    if (open) lids.push({ node, name: open.name, axis: new Vector3(...open.axis), angle: (open.angle * Math.PI) / 180, built: open.at, now: open.at, goal: open.at });
  });
  const place = (lid: Lid) => lid.node.quaternion.setFromAxisAngle(lid.axis, lid.angle * (lid.now - lid.built));
  stage.step = (dt) => {
    let moved = false;
    for (const lid of lids) {
      if (lid.now === lid.goal) continue;
      const by = dt / LID_SECONDS;
      lid.now = Math.abs(lid.goal - lid.now) <= by ? lid.goal : lid.now + Math.sign(lid.goal - lid.now) * by;
      place(lid);
      moved = true;
    }
    if (moved) stage.wake();
    return moved;
  };
  // a press that does not turn the device: down and up at one spot, on a part that moves and is not hidden behind another
  let down: { x: number; y: number } | null = null;
  const onDown = (event: PointerEvent) => {
    down = { x: event.clientX, y: event.clientY };
  };
  const onUp = (event: PointerEvent) => {
    const from = down;
    down = null;
    if (!from || !stage.device || Math.hypot(event.clientX - from.x, event.clientY - from.y) > 5) return;
    const box = stage.canvas.getBoundingClientRect();
    const ray = new Raycaster();
    ray.setFromCamera(new Vector2(((event.clientX - box.left) / box.width) * 2 - 1, 1 - ((event.clientY - box.top) / box.height) * 2), stage.camera);
    for (let hit: Object3D | null = ray.intersectObject(stage.device, true)[0]?.object ?? null; hit; hit = hit.parent) {
      const lid = lids.find((each) => each.node === hit);
      if (lid) return pressed("open", lid.name);
    }
  };
  stage.canvas.addEventListener("pointerdown", onDown);
  stage.canvas.addEventListener("pointerup", onUp);
  return {
    set(state, atOnce = false) {
      for (const lid of lids) {
        lid.goal = openOf(state, lid.name);
        if (reduced || atOnce) {
          lid.now = lid.goal;
          place(lid);
        }
      }
      stage.wake();
    },
    dispose() {
      stage.step = null;
      stage.canvas.removeEventListener("pointerdown", onDown);
      stage.canvas.removeEventListener("pointerup", onUp);
    },
  };
}
