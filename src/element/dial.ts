// A wheel that a finger slides round, as on a music player: it says each step of the way, and tells a slide from a press on its edge. Loaded with the parts that move (moving.ts).
import { type Object3D, type Ray, Vector3 } from "three";

/** A wheel's ring: the node it is written beside, its middle, its two directions on the face, and the ring's two radii, in that node's own packed numbers. */
export interface Dial {
  node: Object3D;
  at: Vector3;
  across: Vector3;
  up: Vector3;
  inner: number;
  outer: number;
}

type Way = "clockwise" | "counter-clockwise";

/** One step round the wheel: 24 to a turn. */
const STEP = Math.PI / 12;
/** How long a finger rests on the edge before it is a press and not the start of a slide, and how long a short tap holds the key down, in milliseconds. */
const REST = 130;
const TAP = 80;

/** The wheels a file wrote beside a node (build/wheel.ts). */
export function dialsOf(node: Object3D): Dial[] {
  const mm = node.scale.x * 1000;
  return (node.userData.press as { dial?: { at: [number, number, number]; across: [number, number, number]; up: [number, number, number]; inner: number; outer: number } }[]).flatMap(({ dial }) =>
    dial ? [{ node, at: new Vector3(...dial.at).divideScalar(mm), across: new Vector3(...dial.across), up: new Vector3(...dial.up), inner: dial.inner / mm, outer: dial.outer / mm }] : [],
  );
}

/** The steps between two angles about a wheel, the short way round, and the angle the last of them ended on. Clockwise is positive, as the reader sees it. */
export function stepsBetween(from: number, to: number): { steps: number; at: number } {
  const turn = Math.PI * 2;
  const by = ((((from - to + Math.PI) % turn) + turn) % turn) - Math.PI;
  const steps = Math.trunc(by / STEP) || 0;
  return { steps, at: from - steps * STEP };
}

/** Follows a pointer round the wheels of a view. `start` says whether a press began on one: `press` is what its edge does there, if anything, and `lift` lets go of it. */
export function dialling(canvas: HTMLCanvasElement, dials: readonly Dial[], rayOf: (event: PointerEvent) => Ray, turned: (way: Way) => void): { start(event: PointerEvent, point: Vector3, press: (() => void) | undefined, lift: () => void): boolean; dispose(): void } {
  let on: { dial: Dial; id: number; angle: number; slid: boolean; press?: () => void; lift: () => void } | null = null;
  let rest = 0;
  let tap = 0;
  /** Where on a wheel's face the pointer is, even when it has slid off the ring. */
  const angleOf = (dial: Dial, event: PointerEvent): number | null => {
    const ray = rayOf(event).clone().applyMatrix4(dial.node.matrixWorld.clone().invert());
    const out = new Vector3().crossVectors(dial.across, dial.up);
    const slope = ray.direction.dot(out);
    if (Math.abs(slope) < 1e-6) return null;
    const spot = ray.at(dial.at.clone().sub(ray.origin).dot(out) / slope, new Vector3()).sub(dial.at);
    return Math.atan2(spot.dot(dial.up), spot.dot(dial.across));
  };
  const onMove = (event: PointerEvent) => {
    if (!on || event.pointerId !== on.id) return;
    const angle = angleOf(on.dial, event);
    if (angle === null) return;
    const { steps, at } = stepsBetween(on.angle, angle);
    if (steps === 0) return;
    on.angle = at;
    if (!on.slid) {
      on.slid = true;
      clearTimeout(rest);
      on.lift();
    }
    for (let i = Math.abs(steps); i > 0; i--) turned(steps > 0 ? "clockwise" : "counter-clockwise");
  };
  const onEnd = (event: PointerEvent) => {
    if (!on || event.pointerId !== on.id) return;
    const { slid, press, lift } = on;
    on = null;
    clearTimeout(rest);
    if (event.type === "pointercancel" || slid || !press) return;
    // a tap too short to have gone down yet goes down now, and comes up a moment later
    press();
    tap = window.setTimeout(lift, TAP);
  };
  // a finger on a wheel does not scroll the page
  const onTouch = (event: TouchEvent) => {
    if (on) event.preventDefault();
  };
  if (dials.length) {
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onEnd);
    window.addEventListener("pointercancel", onEnd);
    canvas.addEventListener("touchstart", onTouch, { passive: false });
  }
  return {
    start(event, point, press, lift) {
      const dial = dials.find(({ node, at, across, up, inner, outer }) => {
        const spot = node.worldToLocal(point.clone()).sub(at);
        const away = Math.hypot(spot.dot(across), spot.dot(up));
        return away > inner && away < outer && Math.abs(spot.dot(new Vector3().crossVectors(across, up))) < outer * 0.1;
      });
      const angle = dial && angleOf(dial, event);
      if (!dial || typeof angle !== "number") return false;
      event.stopImmediatePropagation();
      canvas.setPointerCapture(event.pointerId);
      on = { dial, id: event.pointerId, angle, slid: false, press, lift };
      if (press)
        rest = window.setTimeout(() => {
          if (!on) return;
          on.press = undefined;
          press();
        }, REST);
      return true;
    },
    dispose() {
      clearTimeout(rest);
      clearTimeout(tap);
      on = null;
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onEnd);
      window.removeEventListener("pointercancel", onEnd);
      canvas.removeEventListener("touchstart", onTouch);
    },
  };
}
