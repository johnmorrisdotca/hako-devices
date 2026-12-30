// Finds the flat dark patches of socket size on a built device: what a socket drawn as paint looks like. `node scripts/flat-patches.ts [key ...]` lists them.
import process from "node:process";
import { pathToFileURL } from "node:url";
import * as THREE from "three";
import { bored } from "../src/build/bore.ts";
import { buildDevice } from "../src/build/index.ts";
import { type Box, type Material, MATERIALS } from "../src/build/kit.ts";
import { PORTS } from "../src/build/ports.ts";
import { DEVICES } from "../src/catalogue.ts";

/** The long side of a socket's face, and the short one, in millimetres. */
const LONG: readonly [number, number] = [2.8, 62];
const SHORT: readonly [number, number] = [0.9, 20];
/** A patch is no thicker than this, and what it lies on is no further under it. */
const THICK = 0.7;
const UNDER = 1.2;
/** With its surroundings this far above it, it is the floor of a hole and not a patch. */
const POCKET = 0.8;
/** How far out the surroundings are looked at from. */
const FAR = 20;
const AROUND = [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [-1, 1], [1, -1], [-1, -1]] as const;

export type Side = "front" | "back" | "left" | "right" | "top" | "bottom";
export interface Patch {
  material: Material;
  side: Side;
  /** The middle, in the device's millimetres. */
  at: [number, number, number];
  long: number;
  short: number;
  /** How much of its smallest rectangle it covers: 1 square, .79 an ellipse. */
  fill: number;
  /** Whatever the builder's trace left on the geometry. */
  from?: string;
}

/** Glass is a screen or a lens. */
const GLASS = /glass|^lcd|^led-|^lens/;
const dark = (name: Material): boolean => {
  if (GLASS.test(name)) return false;
  const value = Number.parseInt(MATERIALS[name].color.slice(1), 16);
  return 0.21 * (value >> 16) + 0.72 * ((value >> 8) & 255) + 0.07 * (value & 255) < 62;
};

interface Triangle {
  a: THREE.Vector3;
  b: THREE.Vector3;
  c: THREE.Vector3;
  box: THREE.Box3;
  owner: object;
}

function trianglesOf(geometry: THREE.BufferGeometry, shift: THREE.Vector3): Triangle[] {
  const position = geometry.getAttribute("position");
  const made: Triangle[] = [];
  for (let i = 0; i + 2 < position.count; i += 3) {
    const [a, b, c] = [0, 1, 2].map((k) => new THREE.Vector3().fromBufferAttribute(position, i + k).add(shift));
    made.push({ a, b, c, box: new THREE.Box3().setFromPoints([a, b, c]), owner: geometry });
  }
  return made;
}

/** The triangles of one geometry, apart by the pieces that touch. */
function islands(triangles: readonly Triangle[]): Triangle[][] {
  const parent = triangles.map((_, i) => i);
  const root = (i: number): number => {
    while (parent[i] !== i) i = parent[i] = parent[parent[i]];
    return i;
  };
  const seen = new Map<string, number>();
  triangles.forEach((t, i) => {
    for (const p of [t.a, t.b, t.c]) {
      const key = `${Math.round(p.x * 50)},${Math.round(p.y * 50)},${Math.round(p.z * 50)}`;
      const other = seen.get(key);
      if (other === undefined) seen.set(key, i);
      else parent[root(i)] = root(other);
    }
  });
  const groups = new Map<number, Triangle[]>();
  triangles.forEach((t, i) => {
    const key = root(i);
    const list = groups.get(key);
    if (list) list.push(t);
    else groups.set(key, [t]);
  });
  return [...groups.values()];
}

/** How far a ray goes before it meets a triangle that is not of `skip`, up to `reach`. */
function hit(all: readonly Triangle[], from: THREE.Vector3, way: THREE.Vector3, reach: number, skip: ReadonlySet<Triangle>): number {
  const ray = new THREE.Ray(from, way);
  const sweep = new THREE.Box3().setFromPoints([from, from.clone().addScaledVector(way, reach)]);
  const to = new THREE.Vector3();
  let near = Number.POSITIVE_INFINITY;
  for (const t of all) {
    if (skip.has(t) || !sweep.intersectsBox(t.box) || !ray.intersectTriangle(t.a, t.b, t.c, false, to)) continue;
    const far = to.distanceTo(from);
    if (far <= reach && far < near) near = far;
  }
  return near;
}

function sideOf(n: THREE.Vector3): Side {
  const [x, y, z] = [Math.abs(n.x), Math.abs(n.y), Math.abs(n.z)];
  if (y >= x && y >= z) return n.y > 0 ? "top" : "bottom";
  if (x >= z) return n.x > 0 ? "right" : "left";
  return n.z > 0 ? "front" : "back";
}

/** The patch one island makes, or null when it is not one. */
function patchOf(island: readonly Triangle[], all: readonly Triangle[]): Omit<Patch, "material" | "from"> | null {
  const faces = island.map((t) => ({ t, n: t.b.clone().sub(t.a).cross(t.c.clone().sub(t.a)) }));
  // the way the patch faces: the direction most of its area looks, either way round
  let normal = new THREE.Vector3();
  let most = 0;
  for (const { n } of [...faces].sort((p, q) => q.n.lengthSq() - p.n.lengthSq()).slice(0, 24)) {
    if (n.lengthSq() < 1e-8) continue;
    const unit = n.clone().normalize();
    const area = faces.reduce((sum, f) => (Math.abs(f.n.dot(unit)) > f.n.length() * 0.97 ? sum + f.n.length() : sum), 0);
    if (area > most) [most, normal] = [area, unit];
  }
  if (most === 0) return null;
  const points = island.flatMap((t) => [t.a, t.b, t.c]);
  const along = points.map((p) => p.dot(normal));
  const [low, top] = [Math.min(...along), Math.max(...along)];
  if (top - low > THICK) return null;
  const u = (Math.abs(normal.y) > 0.9 ? new THREE.Vector3(1, 0, 0) : new THREE.Vector3(0, 1, 0)).cross(normal).normalize();
  const v = normal.clone().cross(u);
  const flat = points.map((p) => [p.dot(u), p.dot(v)] as const);
  let best = { area: Number.POSITIVE_INFINITY, turn: 0, a0: 0, a1: 0, b0: 0, b1: 0 };
  for (let degrees = 0; degrees < 90; degrees += 5) {
    const turn = (degrees * Math.PI) / 180;
    const [cos, sin] = [Math.cos(turn), Math.sin(turn)];
    const a = flat.map(([x, y]) => x * cos + y * sin);
    const b = flat.map(([x, y]) => y * cos - x * sin);
    const [a0, a1, b0, b1] = [Math.min(...a), Math.max(...a), Math.min(...b), Math.max(...b)];
    if ((a1 - a0) * (b1 - b0) < best.area - 1e-6) best = { area: (a1 - a0) * (b1 - b0), turn, a0, a1, b0, b1 };
  }
  const long = Math.max(best.a1 - best.a0, best.b1 - best.b0);
  const short = Math.min(best.a1 - best.a0, best.b1 - best.b0);
  if (long < LONG[0] || long > LONG[1] || short < SHORT[0] || short > SHORT[1]) return null;
  // half of what faces along the normal, both faces of a plate counted once
  const facing = faces.filter((f) => Math.abs(f.n.dot(normal)) > f.n.length() * 0.97);
  const sides = [1, -1].map((s) => facing.reduce((sum, f) => (f.n.dot(normal) * s > 0 ? sum + f.n.length() / 2 : sum), 0));
  const covered = Math.max(...sides);
  const [cos, sin] = [Math.cos(best.turn), Math.sin(best.turn)];
  const [ma, mb] = [(best.a0 + best.a1) / 2, (best.b0 + best.b1) / 2];
  const middle = u.clone().multiplyScalar(ma * cos - mb * sin).addScaledVector(v, ma * sin + mb * cos);
  const own = new Set(island);
  // the open side is the one nothing lies over, with something to lie on behind it
  for (const way of sides[0] >= sides[1] ? [1, -1] : [-1, 1]) {
    const out = normal.clone().multiplyScalar(way);
    const face = middle.clone().addScaledVector(normal, way > 0 ? top : low);
    if (hit(all, face.clone().addScaledVector(out, 0.03), out, 2.5, own) < Number.POSITIVE_INFINITY) continue;
    const back = out.clone().negate();
    if (hit(all, face.clone().addScaledVector(back, -0.05), back, top - low + UNDER, own) === Number.POSITIVE_INFINITY) continue;
    // the floor of a hole has walls close round it, thin or thick; a patch has its own face round it
    const walled = [0.15, 0.6].some((margin) => {
      const [ha, hb] = [(best.a1 - best.a0) / 2 + margin, (best.b1 - best.b0) / 2 + margin];
      return AROUND.filter(([sa, sb]) => {
        const [a, b] = [sa * ha, sb * hb];
        const from = face.clone().addScaledVector(u, a * cos - b * sin).addScaledVector(v, a * sin + b * cos).addScaledVector(out, FAR);
        return hit(all, from, back, FAR - POCKET, own) < Number.POSITIVE_INFINITY;
      }).length > 4;
    });
    if (walled) return null;
    const at = face.toArray().map((value) => Math.round(value * 10) / 10) as [number, number, number];
    return { side: sideOf(out), at, long: Math.round(long * 10) / 10, short: Math.round(short * 10) / 10, fill: Math.round((covered / 2 / Math.max(best.area, 1e-6)) * 200) / 100 };
  }
  return null;
}

/** Every flat dark patch of socket size that can be seen on a built device, keys and cords apart. */
export function flatPatches(model: Box): Patch[] {
  const all: Triangle[] = [];
  const candidates: { material: Material; geometry: THREE.BufferGeometry; shift: THREE.Vector3 }[] = [];
  for (const [name, node] of model.nodes) {
    if (/^(press|trail|sticker)/.test(name)) continue;
    const shift = new THREE.Vector3(...node.at);
    const cut = bored(node.parts);
    for (const list of cut.values()) for (const geometry of list) all.push(...trianglesOf(geometry, shift));
    for (const [material, list] of node.parts) {
      if (!dark(material)) continue;
      for (const geometry of list) {
        if (geometry.userData.inside || geometry.userData.port || geometry.userData.mouth !== undefined) continue;
        // a round mouth the shared code has opened is a hole already
        if (material === "hole" && !cut.get(material)?.includes(geometry) && geometry.userData.phones !== undefined) continue;
        candidates.push({ material, geometry, shift });
      }
    }
  }
  const found: Patch[] = [];
  for (const { material, geometry, shift } of candidates) {
    for (const island of islands(trianglesOf(geometry, shift))) {
      const patch = patchOf(island, all);
      const from = geometry.userData.from as string | undefined;
      // a plate with a face on each side, and two plates laid one on another, count once
      if (patch && !found.some((other) => other.side === patch.side && Math.hypot(...other.at.map((value, i) => value - patch.at[i])) < 0.8)) found.push({ material, ...patch, ...(from ? { from } : {}) });
    }
  }
  return found;
}

const FACES = Object.values(PORTS).filter(({ w, h }) => w >= 6 && Math.abs(w - h) >= 0.5);
const near = (a: number, b: number, by: number) => Math.abs(a - b) <= by;

/** The patches of the shape of a known socket. A round one is left out, which a screw matches as well, and more than two alike on a side, which are vents or keys. */
export function socketShaped(patches: readonly Patch[]): Patch[] {
  return patches.filter((patch) => patch.material === "hole" && FACES.some(({ w, h }) => near(patch.long, w, Math.max(0.5, w * 0.06)) && near(patch.short, h, Math.max(0.35, h * 0.09))) && patches.filter((other) => other.side === patch.side && near(other.long, patch.long, 0.29) && near(other.short, patch.short, 0.29)).length <= 2);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const keys = process.argv.length > 2 ? process.argv.slice(2) : DEVICES.map(({ key }) => key);
  for (const key of keys) for (const { from: _, ...patch } of flatPatches(buildDevice(key).model)) console.log(key, JSON.stringify(patch));
}
