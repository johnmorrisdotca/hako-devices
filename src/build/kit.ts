// The parts box of the 3D views: a shared set of materials, shapes in millimetres, and the Box a device or part is drawn into. Every shape is drawn here
// from plain geometry. Only the eight branded cells carry their makers’ labels.
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { mergeGeometries, toCreasedNormals } from "three/addons/utils/BufferGeometryUtils.js";
import { isFlat, trailing, type Vec3 } from "../framing.ts";
import type { Material } from "./materials.ts";

export type { Vec3 };
export { MATERIALS, type Material, type MaterialSpec } from "./materials.ts";

const deg = (d: number) => (d * Math.PI) / 180;

interface BoxNode {
  at: Vec3;
  /** The turn of the frame the node was made in, which its parts take too. */
  linear: THREE.Matrix4;
  /** Turn from the shared mesh's frame to this copy's frame. */
  rotation?: THREE.Matrix4;
  uv: boolean;
  parts: Map<Material, THREE.BufferGeometry[]>;
  mesh?: string;
  /** What a view needs to know to move the node: written into the file with it. */
  extras?: Readonly<Record<string, unknown>>;
}

export interface PrintFace {
  /** "lid", "front", "side", "board" ... */
  id: string;
  /** From the face's own plane (x along the text, y up it, facing +z) to the device's millimetres. */
  world: THREE.Matrix4;
  w: number;
  h: number;
}

export interface AddOptions {
  node?: string;
  scale?: Vec3;
  frame?: THREE.Matrix4;
}

/** A device in the making: parts by node (a node the viewer may move) and by material, all in millimetres. `within` places what a function draws. */
export class Box {
  readonly name: string;
  readonly nodes = new Map<string, BoxNode>();
  readonly prints: PrintFace[] = [];
  /** The middle line of each cord drawn into it, in the device's millimetres, as it was laid. */
  readonly wires: Vec3[][] = [];
  /** Colours in place of a material's own, as #rrggbb: a plain label's. */
  readonly tints = new Map<Material, string>();
  /** Looked at from above whatever its height: a thing whose face is its top, such as a controller with grips that hang down. */
  seen?: "above";
  /** A loose cable is itself the subject, including the coil and both ends. */
  frameWire?: boolean;
  compactNormals?: boolean;
  /** The room the parts that swing take, shut and fully open. The view is framed on both, and its side is decided on the shut device, so that nothing turns or jumps while a part moves. */
  readonly swung = { shut: new THREE.Box3(), open: new THREE.Box3() };
  /** The room the parts that are pressed take while they are up: the view is framed on it too, so that a key going down moves nothing else. */
  readonly rest = new THREE.Box3();
  /** The battery cells in its places. They are drawn and are not in its mesh: the file says where each cell's own model goes (glb.ts). `at` is where that model stands and `room` what it takes there. */
  readonly held: { node: string; key: string; under?: string; at: THREE.Matrix4; room: THREE.BufferGeometry }[] = [];
  hold(key: string, under: string | undefined, at: THREE.Matrix4, room: THREE.BufferGeometry, node = "held"): this {
    this.held.push({ node, key, under, at: this.frame.clone().multiply(at), room });
    return this;
  }
  /** What a device's drawing reads for the same numbers as its mesh. */
  lidFrame?: THREE.Matrix4;
  lidLength?: number;
  lidScreen?: { w: number; h: number; z: number };
  panelFrame?: THREE.Matrix4;
  panelSize?: { W: number; H: number; T: number; chin: number };
  slabFacts?: { w: number; h: number; t: number; r: number; screen: [number, number]; frame: THREE.Matrix4; foot: number; stand: boolean; screenAt?: [number, number] };
  tvFacts?: { W: number; H: number; y0: number };
  windowSize?: { W: number; H: number; y0: number; bar: number };
  private frame = new THREE.Matrix4();

  constructor(name: string) {
    this.name = name;
    this.nodes.set("body", { at: [0, 0, 0], linear: new THREE.Matrix4(), uv: false, parts: new Map() });
  }

  /** Everything `draw` adds is placed by `frame`, inside any frame already in force. */
  within<T>(frame: THREE.Matrix4, draw: () => T): T {
    const before = this.frame;
    this.frame = before.clone().multiply(frame);
    try {
      return draw();
    } finally {
      this.frame = before;
    }
  }

  /** A node of its own, placed at `at`. Add parts around that point, or name an earlier node in `mesh` to reuse its whole shape and materials. A different orientation needs `rotate`. Returns the unique node name. */
  node(name: string, at: Vec3, { uv = false, extras, mesh, rotate }: { uv?: boolean; extras?: Readonly<Record<string, unknown>>; mesh?: string; rotate?: boolean } = {}): string {
    let id = name;
    for (let n = 2; this.nodes.has(id); n++) id = `${name}-${n}`;
    const point = new THREE.Vector3(...at).applyMatrix4(this.frame);
    const linear = new THREE.Matrix4().extractRotation(this.frame);
    const source = mesh === undefined ? undefined : this.nodes.get(mesh);
    if (mesh !== undefined && (!source || mesh === "body" || (!rotate && !source.linear.equals(linear)))) throw new Error(`no matching node mesh ${mesh}`);
    const rotation = source && !source.linear.equals(linear) ? linear.clone().multiply(source.linear.clone().invert()) : undefined;
    this.nodes.set(id, { ...(rotation ? { rotation } : {}), at: [point.x, point.y, point.z], linear, uv, parts: source?.parts ?? new Map(), mesh, ...(extras ? { extras } : {}) });
    return id;
  }

  /** Adds a shape of one material, moved to `at` and turned by `turn` (degrees, X then Y then Z). */
  add(material: Material, geometry: THREE.BufferGeometry, at: Vec3 = [0, 0, 0], turn: Vec3 = [0, 0, 0], options: AddOptions = {}): this {
    const { node = "body", scale, frame } = options;
    const holder = this.nodes.get(node);
    if (!holder) throw new Error(`no node ${node}`);
    if (holder.mesh !== undefined) throw new Error(`${node} reuses the mesh of ${holder.mesh}`);
    const g = geometry.index ? geometry.toNonIndexed() : geometry.clone();
    g.userData = { ...geometry.userData };
    for (const name of Object.keys(g.attributes))
      if (name !== "position" && name !== "normal" && !(holder.uv && name === "uv")) g.deleteAttribute(name);
    const m = new THREE.Matrix4().compose(
      new THREE.Vector3(...at),
      new THREE.Quaternion().setFromEuler(new THREE.Euler(deg(turn[0]), deg(turn[1]), deg(turn[2]), "XYZ")),
      new THREE.Vector3(...(scale ?? ([1, 1, 1] as Vec3))),
    );
    g.applyMatrix4(m);
    if (frame) g.applyMatrix4(frame);
    g.applyMatrix4(node === "body" ? this.frame : holder.linear);
    const bucket = holder.parts;
    const list = bucket.get(material);
    if (list) list.push(g);
    else bucket.set(material, [g]);
    return this;
  }

  /** Notes where a part that goes down when it is pressed stands when it is up: `shape` placed by `frame`. */
  rests(shape: THREE.BufferGeometry, frame: THREE.Matrix4): this {
    this.rest.union(new THREE.Box3().setFromBufferAttribute(shape.clone().applyMatrix4(this.frame.clone().multiply(frame)).getAttribute("position") as THREE.BufferAttribute));
    return this;
  }

  /** A direction of the frame in force, as a node made in it has it. */
  turned(direction: Vec3): Vec3 {
    return new THREE.Vector3(...direction).applyMatrix4(new THREE.Matrix4().extractRotation(this.frame)).toArray();
  }

  /** Notes the room of a part that turns about a hinge (`at`, `axis`): `shapes` are the part as it is built, and `shut` and `open` the turns, in radians, that carry it from there to each end of its way. */
  swing(shapes: readonly THREE.BufferGeometry[], at: Vec3, axis: Vec3, shut: number, open: number): this {
    const about = (turn: number) => new THREE.Matrix4().makeTranslation(...at).multiply(new THREE.Matrix4().makeRotationAxis(new THREE.Vector3(...axis), turn)).multiply(new THREE.Matrix4().makeTranslation(-at[0], -at[1], -at[2]));
    return this.roams(shapes, about(shut), about(open));
  }
  /** The same for any move: what carries the part from where it is built to each end of its way. */
  roams(shapes: readonly THREE.BufferGeometry[], shut: THREE.Matrix4, open: THREE.Matrix4): this {
    for (const [move, room] of [[shut, this.swung.shut], [open, this.swung.open]] as const)
      for (const shape of shapes) room.union(new THREE.Box3().setFromBufferAttribute(shape.clone().applyMatrix4(this.frame.clone().multiply(move)).getAttribute("position") as THREE.BufferAttribute));
    return this;
  }

  cord(points: readonly Vec3[]): this {
    this.wires.push(points.map((p) => new THREE.Vector3(...p).applyMatrix4(this.frame).toArray()));
    return this;
  }

  /** A face for the caller's print: clear until painted, `w` along its text and `h` up it, looking along `turn` (a plane faces +Z before turning). `extras` say which part it moves with. */
  printFace(id: string, at: Vec3, turn: Vec3, w: number, h: number, frame?: THREE.Matrix4, extras?: Readonly<Record<string, unknown>>): this {
    const local = new THREE.Matrix4().compose(
      new THREE.Vector3(...at),
      new THREE.Quaternion().setFromEuler(new THREE.Euler(deg(turn[0]), deg(turn[1]), deg(turn[2]), "XYZ")),
      new THREE.Vector3(1, 1, 1),
    );
    if (frame) local.premultiply(frame);
    const point = new THREE.Vector3().setFromMatrixPosition(local);
    const node = this.node(`print-${id}`, [point.x, point.y, point.z], { uv: true, extras });
    const plain = new THREE.PlaneGeometry(w, h);
    plain.applyMatrix4(new THREE.Matrix4().extractRotation(local));
    this.add("print", plain, [0, 0, 0], [0, 0, 0], { node });
    this.prints.push({ id, world: this.frame.clone().multiply(local), w, h });
    return this;
  }
}

/** The frame that turns a device by `degrees` round the upright axis. */
export const turnY = (degrees: number) => new THREE.Matrix4().makeRotationY(deg(degrees));
/** The frame that moves a part. */
export const moved = (x: number, y: number, z: number) => new THREE.Matrix4().makeTranslation(x, y, z);

// ---------------------------------------------------------------------------------------------------------------------------------
// Shapes (millimetres). Each returns a geometry centred on its own middle unless said otherwise.

export const box = (w: number, h: number, d: number) => new THREE.BoxGeometry(w, h, d);
export const rbox = (w: number, h: number, d: number, r: number, seg = 3) =>
  new RoundedBoxGeometry(w, h, d, seg, Math.min(r, w / 2 - 0.01, h / 2 - 0.01, d / 2 - 0.01));
/** An upright cylinder (along Y). */
export const cyl = (r: number, h: number, seg = 24, rTop = r) => new THREE.CylinderGeometry(rTop, r, h, seg);
/** A flat disc facing +Z. */
export const disc = (r: number, seg = 16) => new THREE.CircleGeometry(r, seg);
/** A flat rectangle facing +Z. */
export const plane = (w: number, h: number) => new THREE.PlaneGeometry(w, h);
/** A ring facing +Z. */
export const ring = (inner: number, outer: number, seg = 32) => new THREE.RingGeometry(inner, outer, seg);
/** A round wire through points in millimetres. */
export const tube = (points: Vec3[], r: number, seg = 18, sides = 5) =>
  new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points.map((p) => new THREE.Vector3(...p))), seg, r, sides, false);
export const torus = (r: number, tubeR: number, seg = 32, sides = 6) => new THREE.TorusGeometry(r, tubeR, sides, seg);
/** A profile of [radius, height] revolved round the upright axis. */
export function lathe(profile: readonly (readonly [number, number])[], seg = 20): THREE.BufferGeometry {
  const g = new THREE.LatheGeometry(profile.map(([r, y]) => new THREE.Vector2(Math.max(0, r), y)), seg);
  g.deleteAttribute("uv");
  g.computeVertexNormals();
  return g;
}

/** A squircle-ish rounded square path with true circular corners. */
export function roundedSquare(w: number, d: number, r: number, seg = 12): THREE.Shape {
  const s = new THREE.Shape();
  const hw = w / 2 - r;
  const hd = d / 2 - r;
  const corners = [
    [hw, hd, 0],
    [-hw, hd, 90],
    [-hw, -hd, 180],
    [hw, -hd, 270],
  ];
  corners.forEach(([cx, cy, start], i) => {
    for (let k = 0; k <= seg; k++) {
      const a = deg(start + (90 * k) / seg);
      const x = cx + r * Math.cos(a);
      const y = cy + r * Math.sin(a);
      if (i === 0 && k === 0) s.moveTo(x, y);
      else s.lineTo(x, y);
    }
  });
  s.closePath();
  return s;
}

/** A plate facing the front, centred. `edge` drops the rim. `rise` domes the middle. */
export function plate(w: number, h: number, d: number, edge: number, rise = 0): THREE.BufferGeometry {
  const cols = 10;
  const rows = 8;
  const pos: number[] = [];
  const idx: number[] = [];
  const id = (i: number, j: number, front: boolean) => (front ? 0 : (cols + 1) * (rows + 1)) + j * (cols + 1) + i;
  for (const front of [true, false]) {
    for (let j = 0; j <= rows; j++) {
      for (let i = 0; i <= cols; i++) {
        const x = -w / 2 + (w * i) / cols;
        const y = -h / 2 + (h * j) / rows;
        const u = (x / (w / 2)) ** 2 + (y / (h / 2)) ** 2;
        const rim = Math.min(1, Math.hypot(x / (w / 2), y / (h / 2)));
        const drop = rim > 0.82 ? edge * ((rim - 0.82) / 0.18) : 0;
        const z = front ? d / 2 + rise * Math.max(0, 1 - Math.min(1, u)) - drop : -d / 2;
        pos.push(x, y, z);
      }
    }
  }
  const quad = (a: number, b: number, c: number, d4: number) => idx.push(a, b, c, a, c, d4);
  for (let j = 0; j < rows; j++) {
    for (let i = 0; i < cols; i++) {
      const a = id(i, j, true);
      const b = id(i + 1, j, true);
      const c = id(i + 1, j + 1, true);
      const d4 = id(i, j + 1, true);
      quad(a, d4, c, b);
      const e = id(i, j, false);
      const f = id(i + 1, j, false);
      const g = id(i + 1, j + 1, false);
      const h4 = id(i, j + 1, false);
      quad(e, f, g, h4);
    }
  }
  const side = (i0: number, j0: number, i1: number, j1: number) => quad(id(i0, j0, true), id(i1, j1, true), id(i1, j1, false), id(i0, j0, false));
  for (let i = 0; i < cols; i++) {
    side(i, 0, i + 1, 0);
    side(i + 1, rows, i, rows);
  }
  for (let j = 0; j < rows; j++) {
    side(0, j + 1, 0, j);
    side(cols, j, cols, j + 1);
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  geometry.setIndex(idx);
  geometry.computeVertexNormals();
  return geometry;
}

/** A slab of `shape` (in the XZ plane, seen from above) `height` tall standing on y = 0, with rounded top and bottom edges and smooth normals. */
export function slab(shape: THREE.Shape, height: number, edge: number, { curve = 12, bevelSeg = 5 }: { curve?: number; bevelSeg?: number } = {}) {
  const g = new THREE.ExtrudeGeometry(shape, {
    depth: height - 2 * edge,
    bevelEnabled: edge > 0,
    bevelThickness: edge,
    bevelSize: edge,
    bevelOffset: -edge,
    bevelSegments: bevelSeg,
    curveSegments: curve,
  });
  g.rotateX(-Math.PI / 2);
  g.translate(0, edge, 0);
  g.deleteAttribute("uv");
  g.deleteAttribute("normal");
  return toCreasedNormals(g, deg(35));
}

/** A solid between two plans at two heights, for faceted tops: outlines of the same number of [x, z] points, seen from above, going the same way round. */
export function loft(low: [number, number][], high: [number, number][], y0: number, y1: number): THREE.BufferGeometry {
  const n = low.length;
  const pts: number[] = [];
  const quad = (a: number[], b: number[], c: number[], d: number[]) => pts.push(...a, ...b, ...c, ...a, ...c, ...d);
  const clockwise = low.reduce((sum, [x, z], i) => sum + (low[(i + 1) % n][0] - x) * (low[(i + 1) % n][1] + z), 0) > 0;
  const around = clockwise ? [...Array(n).keys()] : [...Array(n).keys()].reverse();
  for (let k = 0; k < n; k++) {
    const i = around[k];
    const j = around[(k + 1) % n];
    quad([low[i][0], y0, low[i][1]], [low[j][0], y0, low[j][1]], [high[j][0], y1, high[j][1]], [high[i][0], y1, high[i][1]]);
  }
  const cx = high.reduce((s, p) => s + p[0], 0) / n;
  const cz = high.reduce((s, p) => s + p[1], 0) / n;
  for (let k = 0; k < n; k++) {
    const i = around[k];
    const j = around[(k + 1) % n];
    pts.push(high[i][0], y1, high[i][1], high[j][0], y1, high[j][1], cx, y1, cz);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pts, 3));
  g.computeVertexNormals();
  return g;
}

export interface HolesOptions {
  at: Vec3;
  turn?: Vec3;
  cols: number;
  rows: number;
  pitch: [number, number];
  r: number;
  stagger?: boolean;
  keep?: (x: number, y: number, i: number, j: number) => boolean;
  material?: Material;
  seg?: number;
}

/** A grid of round holes (dark discs) on a face: centred on `at`, facing along `turn` (a disc faces +Z before turning). */
export function holes(boxModel: Box, { at, turn = [0, 0, 0], cols, rows, pitch, r, stagger = false, keep = () => true, material = "hole", seg = 10 }: HolesOptions): void {
  const placed = new THREE.Object3D();
  placed.position.set(...at);
  placed.rotation.set(deg(turn[0]), deg(turn[1]), deg(turn[2]), "XYZ");
  placed.updateMatrix();
  const parts: THREE.BufferGeometry[] = [];
  for (let j = 0; j < rows; j++)
    for (let i = 0; i < cols; i++) {
      const x = (i - (cols - 1) / 2) * pitch[0] + (stagger && j % 2 ? pitch[0] / 2 : 0);
      const y = (j - (rows - 1) / 2) * pitch[1];
      if (!keep(x, y, i, j)) continue;
      const g = disc(r, seg);
      g.translate(x, y, 0);
      parts.push(g.toNonIndexed());
    }
  if (parts.length === 0) return;
  const g = mergeGeometries(parts);
  g.applyMatrix4(placed.matrix);
  boxModel.add(material, g);
}

/** A pseudo-random number source with a seed, so a device is the same every time it is made. */
export function seeded(seed: number): () => number {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// ---------------------------------------------------------------------------------------------------------------------------------

export interface Extent {
  bounds: THREE.Box3;
  /** The same without a cord that trails off it: the device itself. */
  core: THREE.Box3;
  /** What the view is framed on. */
  view: { min: Vec3; max: Vec3; flat: boolean };
  /** Whether it has parts that swing: the view is then framed on more than what is built. */
  swings: boolean;
  /** The point the mesh is centred on: the middle of its footprint, on the ground. */
  centre: THREE.Vector3;
  /** The screen's middle when it has one. */
  screen: THREE.Vector3 | null;
}

/** A device's bounds in millimetres as drawn (every node at its point). */
export function extent(model: Box): Extent {
  const boundsOf = (test: (name: string) => boolean) => {
    const bounds = new THREE.Box3();
    for (const [name, node] of model.nodes)
      if (test(name))
        for (const list of node.parts.values())
          for (const g of list) {
            const c = g.clone();
            if (node.rotation) c.applyMatrix4(node.rotation);
            c.translate(...node.at);
            c.computeBoundingBox();
            if (c.boundingBox) bounds.union(c.boundingBox);
          }
    // a cell takes its room in the device, though its mesh is elsewhere
    for (const { node, at, room } of model.held) if (test(node)) bounds.union(new THREE.Box3().setFromBufferAttribute(room.clone().applyMatrix4(at).getAttribute("position") as THREE.BufferAttribute));
    return bounds;
  };
  const bounds = boundsOf(() => true);
  const core = model.nodes.has("trail") ? boundsOf((name) => !/^trail(-\d+)?$/.test(name)) : bounds;
  if (!model.rest.isEmpty()) for (const box of [bounds, core]) box.union(model.rest);
  const centre = new THREE.Vector3((core.min.x + core.max.x) / 2, bounds.min.y, (core.min.z + core.max.z) / 2);
  const hasScreen = [...model.nodes.keys()].some((name) => name.startsWith("screen-"));
  const screen = hasScreen ? boundsOf((name) => name.startsWith("screen-")).getCenter(new THREE.Vector3()) : null;
  // with parts that swing, the box to frame holds them shut and open, and the side it is seen from is the shut device's
  const swings = !model.swung.open.isEmpty();
  const still = swings ? boundsOf((name) => !/^(trail|open)(-|$)/.test(name) && !model.nodes.get(name)?.extras?.on).union(model.swung.shut) : core;
  const room = swings ? still.clone().union(model.swung.open) : core;
  // Give both ends of a loose lead room for the thick outline at the edge.
  const frame = model.frameWire ? bounds.clone().expandByScalar(0.04 * bounds.getSize(new THREE.Vector3()).length()) : room;
  const view = { ...trailing(frame.min.toArray(), frame.max.toArray(), bounds.clone().union(frame).min.toArray(), bounds.clone().union(frame).max.toArray()), flat: model.seen === "above" || isFlat(still.min.toArray(), still.max.toArray()) };
  return { bounds, core, view, centre, screen, swings };
}
