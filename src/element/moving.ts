// The parts of a device that move in its 3D view: a lid turns about its hinge, a key goes down. Loaded only for a device that is doing something. A part is a node of its own in the file,
// with what moves it written beside it (build/kit.ts, `extras`); it follows the state in a short movement inside the view's own frames, or at once for a reader who asks for less motion.
// A press on a part is reported, and what the device does about it is the element's business.
import { type BufferAttribute, type BufferGeometry, type Camera, type Intersection, Mesh, type Object3D, Raycaster, Vector2, Vector3 } from "three";
import { type Dial, dialsOf, dialling } from "./dial.ts";
import { coverTravel, type DeviceState, openingTravel, openOf, type Pressing } from "../moving.ts";
import { foldingLead } from "./vectrex.ts";

interface Lid {
  node: Object3D;
  name: string;
  axis: Vector3;
  /** For a part that slides: how far it goes, in its parent's own lengths, and where it stands in the file. */
  slide: Vector3 | null;
  lift?: Vector3;
  release?: string;
  after?: string;
  rest: Vector3;
  /** Radians when fully open, how far open it is in the file, where it is now and where it is going. */
  angle: number;
  built: number;
  now: number;
  goal: number;
}

/** A key, a button or a direction pad: some triangles of the one mesh all keys of a material share. Each of its names moves its corners by a shift of their own; a pad has four, one towards each arm. */
interface Key {
  names: readonly string[];
  mesh: Mesh;
  from: number;
  to: number;
  ids: number[];
  rest: Float32Array;
  shifts: Float32Array[];
  arms: Vector3[];
  clickRadius: number;
  about: Vector3;
  pivot?: { axis: Vector3; angle: number };
  now: number[];
  goal: number[];
}

interface Written {
  names: string[];
  travel: number;
  mat: string;
  tris: number;
  /** What is written on it and goes down with it: its ink and its triangles. */
  ink?: [string, number];
  dir: [number, number, number];
  pivot?: { at: [number, number, number]; axis: [number, number, number]; angle: number };
  lean?: { at: [number, number, number]; arms: [number, number, number][]; reach: number; bends?: true; click?: number; tilt?: number };
  down?: string[];
  dial?: unknown;
}

/** The keys of a node as the file wrote them (build/solid.ts, `gadgetMesh`): in the node's own millimetres, which its scale turns into the mesh's packed numbers. */
function keysOf(node: Object3D): Key[] {
  const meshes = new Map<string, Mesh>();
  node.traverse((each) => {
    if ((each as Mesh).isMesh) meshes.set(((each as Mesh).material as { name: string }).name, each as Mesh);
  });
  const mm = node.scale.x * 1000;
  const used = new Map<string, number>();
  const keys: Key[] = [];
  for (const part of (node.userData.press as Written[]).flatMap((each) => (each.ink ? [each, { ...each, mat: each.ink[0], tris: each.ink[1] }] : [each]))) {
    const mesh = meshes.get(part.mat);
    const from = used.get(part.mat) ?? 0;
    used.set(part.mat, from + part.tris);
    const index = mesh?.geometry.index;
    if (!mesh || !index) continue;
    const at = mesh.geometry.getAttribute("position");
    const ids = [...new Set(Array.from({ length: part.tris * 3 }, (_, i) => index.getX(from * 3 + i)))];
    const dir = new Vector3(...part.dir);
    const about = new Vector3(...(part.pivot?.at ?? part.lean?.at ?? [0, 0, 0]));
    const arms = (part.lean?.arms ?? []).map((arm) => new Vector3(...arm));
    const p = new Vector3();
    const pivot = part.pivot && { axis: new Vector3(...part.pivot.axis), angle: part.pivot.angle };
    const shifts = pivot ? [] : part.names.map((_, j) => {
      const shift = new Float32Array(ids.length * 3);
      const tilt = part.lean?.tilt;
      const axis = tilt && arms[j] ? new Vector3().crossVectors(dir, arms[j]).normalize() : undefined;
      ids.forEach((id, k) => {
        p.fromBufferAttribute(at, id).multiplyScalar(mm);
        if (axis && tilt) {
          const from = p.sub(about).clone();
          p.applyAxisAngle(axis, tilt).sub(from).divideScalar(mm).toArray(shift, k * 3);
          return;
        }
        const out = part.lean && arms[j] ? arms[j].dot(p.sub(about)) / part.lean.reach : 1;
        // a shell that bends stays where it is on the near side of its line
        const share = part.lean?.bends ? Math.max(0, out) : out;
        const travel = arms[j] ? part.travel : (part.lean?.click ?? part.travel);
        dir.clone().multiplyScalar((-travel * share) / mm).toArray(shift, k * 3);
      });
      return shift;
    });
    const now = part.names.map((name) => (part.down?.includes(name) ? 1 : 0));
    const rest = new Float32Array(ids.length * 3);
    ids.forEach((id, k) => {
      if (pivot) {
        p.fromBufferAttribute(at, id).multiplyScalar(mm).sub(about).applyAxisAngle(pivot.axis, -pivot.angle * now[0]).add(about).divideScalar(mm).toArray(rest, k * 3);
        return;
      }
      for (let c = 0; c < 3; c++) rest[k * 3 + c] = at.getComponent(id, c) - shifts.reduce((sum, shift, j) => sum + now[j] * shift[k * 3 + c], 0);
    });
    const clickRadius = part.lean?.click ? part.lean.reach / (2 * mm) : 0;
    keys.push({ names: part.names, mesh, from, to: from + part.tris, ids, rest, shifts, arms, clickRadius, about: about.divideScalar(mm), pivot, now, goal: [...now] });
  }
  return keys;
}

/** The view, as far as its moving parts need it. */
export interface Stage {
  readonly canvas: HTMLCanvasElement;
  readonly camera: Camera;
  device: Object3D | null;
  step: ((dt: number) => boolean) | null;
  wake(): void;
  /** Hears that a door is being opened, to bring what it hid (element/held.ts). */
  opened?(name: string): unknown;
}

/** Seconds a lid takes from shut to open, and a key from up to down. */
const LID_SECONDS = 0.45;
const KEY_SECONDS = 0.05;

/** Takes charge of the moving parts of the device a view has loaded. `pressed` hears of a press on a part: its kind and its name. A lid is opened or shut by a press that ends where it began; a key is down for as long as it is held. */
export function moveParts(stage: Stage, reduced: boolean, pressed: (kind: "open" | "press" | "release" | "turn", name: string) => void): { set(state: DeviceState | undefined, atOnce?: boolean): void; has(name: string): boolean; dispose(): void } {
  const lids: Lid[] = [];
  const keys: Key[] = [];
  const riders: Object3D[] = [];
  const dials: Dial[] = [];
  // A lid moves its node, but keys and the folding lead edit vertices. Give only those edits their own buffers.
  const seen = new Set<BufferGeometry>();
  const shared = new Set<BufferGeometry>();
  stage.device?.traverse((node) => {
    if (!(node instanceof Mesh)) return;
    if (seen.has(node.geometry)) shared.add(node.geometry);
    seen.add(node.geometry);
  });
  stage.device?.traverse((node) => {
    const open = node.userData.open as { name: string; axis: [number, number, number]; angle: number; slide?: [number, number, number]; lift?: [number, number, number]; release?: string; after?: string; at: number } | undefined;
    if (open) lids.push({
      node, name: open.name, axis: new Vector3(...open.axis), slide: open.slide ? new Vector3(...open.slide).divideScalar(1000) : null,
      lift: open.lift && new Vector3(...open.lift).divideScalar(1000), release: open.release, after: open.after,
      rest: node.position.clone(), angle: (open.angle * Math.PI) / 180, built: open.at, now: open.at, goal: open.at,
    });
    if (node.userData.press) {
      node.traverse((part) => {
        if (part instanceof Mesh && shared.has(part.geometry)) part.geometry = part.geometry.clone();
      });
      keys.push(...keysOf(node));
      dials.push(...dialsOf(node));
    }
    if (node.userData.on) riders.push(node);
  });
  // the caller's words on a lid go with it, and so does a part that is carried by another and moves on it: its way is then measured in the carrier's own scale
  for (const rider of riders) {
    const host = lids.find((lid) => lid.node.name === rider.userData.on)?.node;
    if (!host) continue;
    host.attach(rider);
    const carried = lids.find((lid) => lid.node === rider);
    if (!carried) continue;
    carried.rest.copy(rider.position);
    // The file gives the hinge direction in the built pose, before attachment.
    carried.axis.applyQuaternion(host.quaternion.clone().invert());
    carried.slide?.divide(host.scale);
    carried.lift?.divide(host.scale);
  }
  const lead = lids.some((lid) => lid.name === "storage") ? foldingLead(stage.device, shared) : undefined;
  const place = (lid: Lid) => {
    if (lid.name === "storage") lead?.(lid.now);
    if (lid.slide && lid.lift) {
      const now = coverTravel(lid.now);
      const built = coverTravel(lid.built);
      lid.node.position.copy(lid.rest).addScaledVector(lid.slide, now.slide - built.slide).addScaledVector(lid.lift, now.lift - built.lift);
      return;
    }
    const combined = !!lid.slide && lid.angle !== 0;
    const [turn, slide] = openingTravel(lid.now, combined, lid.release);
    const [builtTurn, builtSlide] = openingTravel(lid.built, combined, lid.release);
    if (lid.slide) lid.node.position.copy(lid.rest).addScaledVector(lid.slide, slide - builtSlide);
    if (lid.angle) lid.node.quaternion.setFromAxisAngle(lid.axis, lid.angle * (turn - builtTurn));
  };
  const catches = new Map(lids.filter(lid => lid.release).map(lid => [lid.release, lid]));
  const lower = (key: Key) => {
    const at = key.mesh.geometry.getAttribute("position") as BufferAttribute;
    const point = new Vector3();
    const cover = catches.get(key.names[0]);
    const held = cover ? coverTravel(cover.now).release : 0;
    key.ids.forEach((id, k) => {
      if (key.pivot) {
        point.fromArray(key.rest, k * 3).sub(key.about).applyAxisAngle(key.pivot.axis, key.pivot.angle * key.now[0]).add(key.about);
        at.setXYZ(id, point.x, point.y, point.z);
        return;
      }
      const corner = [0, 1, 2].map((c) => key.rest[k * 3 + c] + key.shifts.reduce((sum, shift, j) => sum + Math.max(held, key.now[j]) * shift[k * 3 + c], 0));
      at.setXYZ(id, corner[0], corner[1], corner[2]);
    });
    at.needsUpdate = true;
  };
  stage.step = (dt) => {
    let moved = false;
    for (const lid of lids) {
      if (lid.now === lid.goal) continue;
      // Wait for the cover on the way out and for its contents on the way in.
      if (lids.some(other => (lid.after === other.name && other.now < 1) || (other.after === lid.name && other.now > 0))) continue;
      const by = dt / LID_SECONDS;
      lid.now = Math.abs(lid.goal - lid.now) <= by ? lid.goal : lid.now + Math.sign(lid.goal - lid.now) * by;
      place(lid);
      moved = true;
    }
    for (const key of keys) {
      if (key.now.every((now, j) => now === key.goal[j]) && !(moved && catches.has(key.names[0]))) continue;
      const by = dt / KEY_SECONDS;
      key.now = key.now.map((now, j) => (Math.abs(key.goal[j] - now) <= by ? key.goal[j] : now + Math.sign(key.goal[j] - now) * by));
      lower(key);
      moved = true;
    }
    if (moved) stage.wake();
    return moved;
  };
  // a press that does not turn the device: down and up at one spot, on a part that moves and is not hidden behind another. The end of a press is heard on the window, because a page's own controls may take the pointer from the canvas
  let down: { x: number; y: number } | null = null;
  let held: string | null = null;
  const aim = (event: PointerEvent): Raycaster => {
    const box = stage.canvas.getBoundingClientRect();
    const ray = new Raycaster();
    ray.setFromCamera(new Vector2(((event.clientX - box.left) / box.width) * 2 - 1, 1 - ((event.clientY - box.top) / box.height) * 2), stage.camera);
    return ray;
  };
  const under = (event: PointerEvent): Intersection | undefined => (stage.device ? aim(event).intersectObject(stage.device, true)[0] : undefined);
  const lift = () => {
    if (held !== null) pressed("release", held);
    held = null;
  };
  const hold = (name: string) => {
    held = name;
    pressed("press", name);
  };
  const named = (key: Key, hit: Intersection): string => {
    const spot = key.mesh.worldToLocal(hit.point.clone()).sub(key.about);
    const arm = key.arms.reduce((best, axis, j) => (axis.dot(spot) > key.arms[best].dot(spot) ? j : best), 0);
    return key.names[key.clickRadius && key.arms[arm].dot(spot) < key.clickRadius ? key.arms.length : arm];
  };
  const dial = dialling(stage.canvas, dials, (event) => aim(event).ray, (way) => pressed("turn", way));
  // a key goes down under the pointer and the device does not turn with it: this hears of the press before the view does
  const onDown = (event: PointerEvent) => {
    down = { x: event.clientX, y: event.clientY };
    const hit = keys.length ? under(event) : undefined;
    const key = hit && keys.find((each) => each.mesh === hit.object && (hit.faceIndex ?? -1) >= each.from && (hit.faceIndex ?? -1) < each.to);
    const press = key && hit ? named(key, hit) : undefined;
    if (hit && dial.start(event, hit.point, press === undefined ? undefined : () => hold(press), lift)) {
      down = null;
      return;
    }
    if (press === undefined) return;
    down = null;
    event.stopImmediatePropagation();
    stage.canvas.setPointerCapture(event.pointerId);
    hold(press);
  };
  const onUp = (event: PointerEvent) => {
    lift();
    const from = down;
    down = null;
    if (!from || Math.hypot(event.clientX - from.x, event.clientY - from.y) > 5) return;
    for (let hit: Object3D | null = under(event)?.object ?? null; hit; hit = hit.parent) {
      const lid = lids.find((each) => each.node === hit);
      if (lid) return pressed("open", lid.name);
    }
  };
  stage.canvas.addEventListener("pointerdown", onDown, true);
  window.addEventListener("pointerup", onUp, true);
  window.addEventListener("pointercancel", lift, true);
  return {
    has: (name) => keys.some((key) => key.names.includes(name)),
    set(state, atOnce = false) {
      for (const lid of lids) {
        lid.goal = openOf(state, lid.name);
        if (lid.goal > 0) stage.opened?.(lid.name);
        if (reduced || atOnce) {
          lid.now = lid.goal;
          place(lid);
        }
      }
      for (const key of keys) {
        key.goal = key.names.map((name) => (state?.pressed?.includes(name) ? 1 : 0));
        if (reduced || atOnce) {
          key.now = [...key.goal];
          lower(key);
        }
      }
      stage.wake();
    },
    dispose() {
      stage.step = null;
      dial.dispose();
      stage.canvas.removeEventListener("pointerdown", onDown, true);
      window.removeEventListener("pointerup", onUp, true);
      window.removeEventListener("pointercancel", lift, true);
    },
  };
}

/** The name of the key of a drawn keyboard that one of the reader's own keys presses (`KeyboardEvent.code`). */
export const keyName = (code: string, typed: Pressing["typed"] = {}): string => typed[code] ?? (/^(Key|Digit)(.)$/.exec(code)?.[2] ?? code.replace(/([a-z])([A-Z])/g, "$1-$2")).toLowerCase();

/** The reader's own keyboard pressing a drawn one: `press` hears each key go down and come up, by its name. Nothing while they write in a field; a key still down when the page loses the keyboard comes up. Returns what stops it. */
export function typing(typed: Pressing["typed"], press: (name: string, down: boolean) => void): () => void {
  const held = new Set<string>();
  const onBlur = () => {
    for (const name of held) press(name, false);
    held.clear();
  };
  const onKey = (event: KeyboardEvent) => {
    const name = keyName(event.code, typed);
    const down = event.type === "keydown";
    const field = event.target instanceof HTMLElement && (event.target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(event.target.tagName));
    // while the command key is held a Mac does not say when another key comes up
    if (!down && event.code.startsWith("Meta")) return onBlur();
    if (down ? field || held.has(name) : !held.has(name)) return;
    if (down) held.add(name);
    else held.delete(name);
    press(name, down);
  };
  window.addEventListener("keydown", onKey);
  window.addEventListener("keyup", onKey);
  window.addEventListener("blur", onBlur);
  return () => {
    window.removeEventListener("keydown", onKey);
    window.removeEventListener("keyup", onKey);
    window.removeEventListener("blur", onBlur);
  };
}
