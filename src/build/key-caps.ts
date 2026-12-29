// The low caps of a modern keyboard (a laptop's, a computer in a keyboard's): each with its sides and top, standing over the deck, and in the live view a part of its
// own that goes down.
import * as THREE from "three";
import type { DeviceState } from "../moving.ts";
import { type Box, type Material, plane } from "./kit.ts";
import type { LaptopKey } from "./laptop-keys.ts";
import { inked, inkOn, type LegendSet, legendGeometry } from "./legends.ts";

/** A button of any plan `h` high, standing on y = 0, its corners [x, z] about its middle, `grow` times as large. */
function shaped(outline: readonly (readonly [number, number])[], h: number, grow = 1): THREE.BufferGeometry {
  const g = new THREE.ExtrudeGeometry(new THREE.Shape(outline.map(([x, z]) => new THREE.Vector2(x * grow, -z * grow))), { depth: h, bevelEnabled: false });
  g.rotateX(-Math.PI / 2);
  g.deleteAttribute("uv");
  return g;
}

/** A cap `w` by `d` and `h` high, standing on y = 0: a rounded plan, its sides leaning in to a flat top. */
function keyCap(w: number, d: number, h: number, r: number): THREE.BufferGeometry {
  const ring = (inset: number, y: number) => {
    const points: number[][] = [];
    const radius = Math.max(0.3, Math.min(r, w / 2, d / 2) - inset);
    const hw = w / 2 - inset - radius;
    const hd = d / 2 - inset - radius;
    for (const [sx, sz, from] of [
      [1, 1, 0],
      [-1, 1, 90],
      [-1, -1, 180],
      [1, -1, 270],
    ])
      for (let k = 0; k <= 2; k++) {
        const a = ((from + 45 * k) * Math.PI) / 180;
        points.push([sx * hw + radius * Math.cos(a), y, sz * hd + radius * Math.sin(a)]);
      }
    return points;
  };
  const low = ring(0, 0);
  const high = ring(Math.min(0.55, h * 0.45), h);
  const at: number[] = [];
  const n = low.length;
  for (let i = 0; i < n; i++) {
    const j = (i + 1) % n;
    at.push(...low[i], ...high[j], ...low[j], ...low[i], ...high[i], ...high[j]);
    if (i > 0 && i < n - 1) at.push(...high[0], ...high[i + 1], ...high[i]);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(at, 3));
  g.computeVertexNormals();
  return g;
}

export interface CapRow {
  /** How high a cap stands and how far it goes down. */
  rise: number;
  travel: number;
  cap: Material;
  /** The gap a cap stands in, seen round it. */
  around?: Material;
  /** Whose words are written on the caps. */
  legends?: LegendSet;
  /** Keys with a colour or a height of their own, by name. */
  over?: Readonly<Partial<Record<string, { cap?: Material; rise?: number }>>>;
}

/** Puts a cap on every key of a keyboard, on the plane y = 0 of `deck`. With a state that is live or has keys pressed, each is written into the node `press`. */
export function placeKeys(m: Box, keys: readonly LaptopKey[], deck: THREE.Matrix4, { rise: each, travel, cap: plain, around, legends, over }: CapRow, state?: DeviceState) {
  const moving = state?.live || state?.pressed;
  const written: object[] = [];
  let node: string | undefined;
  const dir = m.within(deck, () => m.turned([0, 1, 0])).map((each) => Math.round(each * 1000) / 1000);
  for (const key of keys) {
    if (key.strip) continue;
    const { cap = plain, rise = each } = over?.[key.name] ?? {};
    if (key.outline) m.add("hole", shaped(key.outline, 0.15, 1.05), [key.x, 0, key.z], [0, 0, 0], { frame: deck });
    else if (around) m.add(around, plane(key.w + 1.1, key.d + 1.1), [key.x, 0, key.z], [-90, 0, 0], { frame: deck });
    const shape = key.outline ? shaped(key.outline, rise) : keyCap(key.w, key.d, rise, 1.8);
    const up = deck.clone().multiply(new THREE.Matrix4().makeTranslation(key.x, 0, key.z));
    const legend = legends && legendGeometry(key.name, key.w, key.d, legends)?.rotateX(-Math.PI / 2).translate(0, rise + 0.03, 0);
    if (!moving) {
      m.add(cap, shape, [0, 0, 0], [0, 0, 0], { frame: up });
      if (legend) m.add(inkOn(cap), legend, [0, 0, 0], [0, 0, 0], { frame: up });
      continue;
    }
    node ??= m.node("press", [0, 0, 0], { extras: { press: written } });
    const down = state.pressed?.includes(key.name);
    const frame = down ? deck.clone().multiply(new THREE.Matrix4().makeTranslation(key.x, -travel, key.z)) : up;
    written.push({ names: [key.name], travel, mat: cap, tris: shape.getAttribute("position").count / 3, ...inked(cap, legend), dir, ...(down ? { down: [key.name] } : {}) });
    m.add(cap, shape, [0, 0, 0], [0, 0, 0], { node, frame });
    if (legend) m.add(inkOn(cap), legend, [0, 0, 0], [0, 0, 0], { node, frame });
    m.rests(shape, up);
  }
}
