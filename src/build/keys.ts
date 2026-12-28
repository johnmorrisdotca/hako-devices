// One key builder. A layout is data: rows of unit widths, a gap, and an optional smile, in the spirit of a keyboard-layout file. The cap shape is built once per profile and scaled onto each key. No letters.
// A keypad's caps are a millimetre high (placeKeys). A keyboard's stand tall, taper to their tops and lean row by row (placeCaps).
import * as THREE from "three";
import { toCreasedNormals } from "three/addons/utils/BufferGeometryUtils.js";
import { type Box, box, type Material } from "./kit.ts";

export type CapProfile = "flat" | "domed" | "dished" | "sculpted";
export type CapStuff = "rubber" | "plastic" | "metal";

export interface KeyFret {
  y: number;
  w: number;
  h: number;
}

export interface KeyRow {
  y: number;
  h: number;
  gap: number;
  /** Widths in units of `u`. */
  keys: number[];
  smile?: number;
  profile?: CapProfile;
  stuff?: CapStuff;
  /** How far the whole row sits to the right of the middle, in millimetres. */
  x?: number;
  /** A tall cap's top leans this many degrees towards the front of the keyboard, so the rows are sculpted. */
  lean?: number;
  /** How much taller this row's tall caps stand. */
  rise?: number;
  /** A tall cap's own material. */
  material?: Material;
  /** What each key is called, left to right: the keys can then be pressed one by one. */
  names?: readonly string[];
}

/** A tall keyboard cap: its height, and how far its top sits inside its foot at the sides, at the front (the layout's lower edge) and at the back. */
export interface CapShape {
  height: number;
  inset: readonly [number, number, number];
  /** The foot's corner radius. */
  round?: number;
  /** How deep the middle of the top is dished. */
  dish?: number;
  material: Material;
  /** How far a key goes down, in millimetres. */
  travel?: number;
}

export interface KeyLayout {
  /** Millimetres in one unit of width. */
  u: number;
  rows: KeyRow[];
  frets?: KeyFret[];
}

export interface PlacedKey {
  x: number;
  y: number;
  w: number;
  h: number;
  profile: CapProfile;
  stuff: CapStuff;
  lean?: number;
  rise?: number;
  material?: Material;
  name?: string;
}

const PROFILES: readonly CapProfile[] = ["flat", "domed", "dished", "sculpted"];
const STUFF: Readonly<Record<CapStuff, Material>> = { rubber: "rubber", plastic: "plastic-grey", metal: "alu" };

const caps = new Map<CapProfile, THREE.BufferGeometry>();

function heightAt(profile: CapProfile, x: number, y: number): number {
  const r = Math.min(1, Math.hypot(x / 0.5, y / 0.5));
  const rim = r > 0.78 ? 0.08 * ((r - 0.78) / 0.22) : 0;
  if (profile === "flat") return 0.16 - rim;
  if (profile === "domed") return 0.1 + 0.18 * Math.max(0, 1 - r * r) - rim;
  if (profile === "dished") return 0.26 - 0.12 * Math.max(0, 1 - r * r) - rim;
  return 0.08 + 0.2 * (y + 0.5) + 0.05 * Math.max(0, 1 - r * r) - rim;
}

/** A unit cap, one millimetre across, facing up the Z axis. Built once. */
function unitCap(profile: CapProfile): THREE.BufferGeometry {
  const kept = caps.get(profile);
  if (kept) return kept;
  const cols = 6;
  const rows = 4;
  const pos: number[] = [];
  const idx: number[] = [];
  const id = (i: number, j: number, front: boolean) => (front ? 0 : (cols + 1) * (rows + 1)) + j * (cols + 1) + i;
  for (const front of [true, false]) {
    for (let j = 0; j <= rows; j++) {
      for (let i = 0; i <= cols; i++) {
        const x = -0.5 + i / cols;
        const y = -0.5 + j / rows;
        pos.push(x, y, front ? heightAt(profile, x, y) : -0.12);
      }
    }
  }
  const quad = (a: number, b: number, c: number, d: number) => idx.push(a, b, c, a, c, d);
  for (const front of [true, false]) {
    for (let j = 0; j < rows; j++) {
      for (let i = 0; i < cols; i++) {
        const a = id(i, j, front);
        const b = id(i + 1, j, front);
        const c = id(i + 1, j + 1, front);
        const d = id(i, j + 1, front);
        if (front) quad(a, b, c, d);
        else quad(a, d, c, b);
      }
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  g.setIndex(idx);
  g.computeVertexNormals();
  caps.set(profile, g);
  return g;
}

function isProfile(value: unknown): value is CapProfile {
  return typeof value === "string" && PROFILES.includes(value as CapProfile);
}

function isStuff(value: unknown): value is CapStuff {
  return value === "rubber" || value === "plastic" || value === "metal";
}

/** Reads a layout object. A bad field is refused, so a file cannot quietly drop a row. */
export function parseLayout(raw: unknown): KeyLayout {
  if (!raw || typeof raw !== "object") throw new Error("a layout is an object");
  const body = raw as { u?: unknown; rows?: unknown; frets?: unknown };
  if (typeof body.u !== "number" || body.u <= 0) throw new Error("a layout needs a unit size");
  if (!Array.isArray(body.rows) || body.rows.length === 0) throw new Error("a layout needs rows");
  const rows: KeyRow[] = body.rows.map((row, index) => {
    if (!row || typeof row !== "object") throw new Error(`row ${index} is not an object`);
    const item = row as Partial<KeyRow>;
    if (typeof item.y !== "number" || typeof item.h !== "number" || item.h <= 0) throw new Error(`row ${index} needs a height`);
    if (typeof item.gap !== "number" || item.gap < 0) throw new Error(`row ${index} needs a gap`);
    if (!Array.isArray(item.keys) || item.keys.length === 0 || item.keys.some((key) => typeof key !== "number" || key <= 0)) throw new Error(`row ${index} needs widths`);
    if (item.profile !== undefined && !isProfile(item.profile)) throw new Error(`row ${index} has a bad profile`);
    if (item.stuff !== undefined && !isStuff(item.stuff)) throw new Error(`row ${index} has a bad material`);
    const tall = { ...(typeof item.x === "number" ? { x: item.x } : {}), ...(typeof item.lean === "number" ? { lean: item.lean } : {}), ...(typeof item.rise === "number" ? { rise: item.rise } : {}), ...(typeof item.material === "string" ? { material: item.material } : {}) };
    return { y: item.y, h: item.h, gap: item.gap, keys: item.keys, smile: item.smile, profile: item.profile, stuff: item.stuff, ...tall };
  });
  return { u: body.u, rows, frets: Array.isArray(body.frets) ? (body.frets as KeyFret[]) : undefined };
}

/** Every key's place, centred, with the smile already in the y. */
export function keyPlacements(layout: KeyLayout): PlacedKey[] {
  const placed: PlacedKey[] = [];
  for (const row of layout.rows) {
    const widths = row.keys.map((key) => key * layout.u);
    const span = widths.reduce((sum, width) => sum + width, 0) + row.gap * (widths.length - 1);
    let x = -span / 2;
    const tall = { ...(row.lean !== undefined ? { lean: row.lean } : {}), ...(row.rise !== undefined ? { rise: row.rise } : {}), ...(row.material !== undefined ? { material: row.material } : {}) };
    for (const [index, width] of widths.entries()) {
      const center = x + width / 2;
      const along = span > 0 ? center / (span / 2) : 0;
      const smile = (row.smile ?? 0) * (1 - Math.min(1, along * along));
      placed.push({ x: center + (row.x ?? 0), y: row.y - smile, w: width, h: row.h, profile: row.profile ?? "domed", stuff: row.stuff ?? "plastic", ...tall, ...(row.names ? { name: row.names[index] } : {}) });
      x += width + row.gap;
    }
  }
  return placed;
}

/** Why a layout will not sit on a body this wide. Empty means it fits and nothing overlaps. */
export function layoutProblems(layout: KeyLayout, bodyWidth: number): string[] {
  const problems: string[] = [];
  const placed = keyPlacements(layout);
  if (placed.length === 0) problems.push("no keys");
  for (const key of placed) {
    if (Math.abs(key.x) + key.w / 2 > bodyWidth / 2 + 0.2) problems.push(`a key at ${key.x.toFixed(1)} hangs off the body`);
  }
  for (let i = 0; i < placed.length; i++) {
    for (let j = i + 1; j < placed.length; j++) {
      const a = placed[i];
      const b = placed[j];
      if (!a || !b) continue;
      const clear = Math.abs(a.x - b.x) > (a.w + b.w) / 2 - 0.05 || Math.abs(a.y - b.y) > (a.h + b.h) / 2 - 0.05;
      if (!clear) problems.push(`keys at ${a.y.toFixed(1)} and ${b.y.toFixed(1)} overlap`);
    }
  }
  return problems;
}

/** Puts the layout on a body. One cap mesh per profile, scaled onto each key. */
export function placeKeys(target: Box, layout: KeyLayout, z: number): void {
  for (const key of keyPlacements(layout)) {
    target.add(STUFF[key.stuff], unitCap(key.profile), [key.x, key.y, z], [0, 0, 0], { scale: [key.w, key.h, 1.6] });
  }
  for (const fret of layout.frets ?? []) target.add("alu", box(fret.w, fret.h, 0.3), [0, fret.y, z + 0.15]);
}

/** The four corners of a tall cap's top, from its front left round to its back left, around the key's own middle: the mesh and the drawing both read it. */
export function capTop(key: PlacedKey, shape: CapShape): [number, number, number][] {
  const [side, front, back] = shape.inset;
  const height = shape.height + (key.rise ?? 0);
  const slope = Math.tan(((key.lean ?? 0) * Math.PI) / 180);
  const x = key.w / 2 - side;
  const y0 = -key.h / 2 + front;
  const y1 = key.h / 2 - back;
  const middle = (y0 + y1) / 2;
  const z = (y: number) => height + slope * (y - middle);
  return [[-x, y0, z(y0)], [x, y0, z(y0)], [x, y1, z(y1)], [-x, y1, z(y1)]];
}

const tallCaps = new Map<string, THREE.BufferGeometry>();

/** A rounded rectangle from (x0, y0) to (x1, y1), `seg` steps a corner, at a height that follows the lean. */
function capRing(x0: number, y0: number, x1: number, y1: number, r: number, seg: number, z: (y: number) => number): [number, number, number][] {
  const radius = Math.max(0.01, Math.min(r, (x1 - x0) / 2 - 0.01, (y1 - y0) / 2 - 0.01));
  const pts: [number, number, number][] = [];
  for (const [cx, cy, a0] of [[x1 - radius, y1 - radius, 0], [x0 + radius, y1 - radius, 90], [x0 + radius, y0 + radius, 180], [x1 - radius, y0 + radius, 270]])
    for (let k = 0; k <= seg; k++) {
      const a = ((a0 + (90 * k) / seg) * Math.PI) / 180;
      const y = cy + radius * Math.sin(a);
      pts.push([cx + radius * Math.cos(a), y, z(y)]);
    }
  return pts;
}

/** One tall cap standing on z = 0 and facing +Z: a foot, a shoulder a little under the top, and the top, dished when the shape says so. */
export function tallCap(key: PlacedKey, shape: CapShape): THREE.BufferGeometry {
  const id = [key.w, key.h, key.lean ?? 0, key.rise ?? 0, shape.height, ...shape.inset, shape.round ?? 1.2, shape.dish ?? 0].join(",");
  const kept = tallCaps.get(id);
  if (kept) return kept;
  const top = capTop(key, shape);
  const r = shape.round ?? 1.2;
  const seg = 2;
  const edge = Math.min(0.7, shape.height / 4);
  const slope = Math.tan(((key.lean ?? 0) * Math.PI) / 180);
  const middle = (top[0][1] + top[2][1]) / 2;
  const height = top[0][2] - slope * (top[0][1] - middle);
  const lid = (drop: number) => (y: number) => height - drop + slope * (y - middle);
  const rings = [
    capRing(-key.w / 2, -key.h / 2, key.w / 2, key.h / 2, r, seg, () => 0),
    capRing(top[0][0] - edge, top[0][1] - edge, top[1][0] + edge, top[2][1] + edge, r, seg, lid(edge)),
    capRing(top[0][0], top[0][1], top[1][0], top[2][1], Math.max(0.3, r - edge * 0.5), seg, lid(0)),
  ];
  const n = rings[0].length;
  const pos: number[] = [];
  for (let i = 0; i + 1 < rings.length; i++)
    for (let k = 0; k < n; k++) {
      const a = rings[i][k];
      const b = rings[i][(k + 1) % n];
      const c = rings[i + 1][(k + 1) % n];
      const d = rings[i + 1][k];
      pos.push(...a, ...b, ...c, ...a, ...c, ...d);
    }
  const last = rings[rings.length - 1];
  // a long bar has no dish
  const centre = [0, middle, height - (key.w > key.h * 2.6 ? 0 : (shape.dish ?? 0))];
  for (let k = 0; k < n; k++) pos.push(...centre, ...last[k], ...last[(k + 1) % n]);
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  const made = toCreasedNormals(g, (40 * Math.PI) / 180);
  tallCaps.set(id, made);
  return made;
}

/** Puts a keyboard's tall caps on the plane the caller's frame gives: x across, y towards the back row, the caps rising along +Z. */
export function placeCaps(target: Box, layout: KeyLayout, shape: CapShape): void {
  for (const key of keyPlacements(layout)) target.add(key.material ?? shape.material, tallCap(key, shape), [key.x, key.y, 0]);
}

/** A keyboard of a machine that is built to move: each key with a name is written into the node `press`, with how it goes down beside it (as build/solid.ts writes them), and one that is pressed is down by its travel. */
export function pressCaps(m: Box, piece: { layout: KeyLayout; cap: CapShape; frame: THREE.Matrix4 }, pressed: readonly string[], keys: { node?: string; written: object[] }) {
  const { layout, cap, frame } = piece;
  const travel = cap.travel ?? 3.5;
  const dir = m.within(frame, () => m.turned([0, 0, 1])).map((each) => Math.round(each * 1000) / 1000);
  for (const key of keyPlacements(layout)) {
    const mat = key.material ?? cap.material;
    const shape = tallCap(key, cap);
    const at = frame.clone().multiply(new THREE.Matrix4().makeTranslation(key.x, key.y, 0));
    if (!key.name) {
      m.add(mat, shape, [0, 0, 0], [0, 0, 0], { frame: at });
      continue;
    }
    keys.node ??= m.node("press", [0, 0, 0], { extras: { press: keys.written } });
    const down = pressed.includes(key.name);
    keys.written.push({ names: [key.name], travel, mat, tris: shape.getAttribute("position").count / 3, dir, ...(down ? { down: [key.name] } : {}) });
    m.add(mat, shape, [0, 0, 0], [0, 0, 0], { node: keys.node, frame: down ? at.clone().multiply(new THREE.Matrix4().makeTranslation(0, 0, -travel)) : at });
    m.rests(shape, at);
  }
}
