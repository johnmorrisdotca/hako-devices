// Mesh and drawing share the same plain solids. Millimetres: x across, y up from the desk, z towards the viewer.
import * as THREE from "three";
import { type ClockMove, clockSolid } from "./clock-nodes.ts";
import { type Box, cyl, disc, type Material, rbox, torus, tube, type Vec3 } from "./kit.ts";
import { type LitOptions, litScreen, type ScreenKind } from "./screens.ts";
import { type Label, SPARE_INKS } from "./sticker.ts";
import { type Curls, type Laid, springGeometry, wireGeometry } from "./wire.ts";

export type Point = readonly [number, number];
export interface Solid {
  is: "solid";
  mat: Material;
  mesh: THREE.BufferGeometry;
  /** A plainer geometry for the drawing: the same body with square edges where the mesh has fine rounded ones. */
  line?: THREE.BufferGeometry;
  at: THREE.Matrix4;
  /** The drawing's outline: 1.6 to 2.4 is a body's own line, below that a detail's. 0 leaves the outline out. */
  weight: number;
  /** An edge sharper than this many degrees gets a line of its own in the drawing. */
  crease: number;
  /** Solids of one group are written as one path, which keeps a keyboard a small file. */
  group?: string;
  /** A finer line for the edges inside the outline. */
  inner?: number;
  /** A line round the faces that catch the light, in place of one along each edge: the top of a key. */
  tops?: number;
  /** Drawn as one flat shape with an outline, without its shades and edges: a cord, a small stud. */
  plain?: boolean;
  /** In the mesh only, when it is too fine for a drawing, or in the drawing only. */
  only?: "mesh" | "drawing";
  /** The key, button or pad it is a part of. */
  press?: Press;
  writing?: { mat: Material; mesh: THREE.BufferGeometry }; // on a key, in its own frame: it goes down with it
  /** A cord or its plug, trailing off the device: drawn, but the view is framed on what is left without it. */
  trails?: boolean;
  /** A part of the label (build/sticker.ts): in a node of its own in the mesh. */
  sticker?: boolean;
  /** A part of what the device has in one of its places from the start: left out when the place is asked for something else. */
  gives?: string;
  /** A cord round the device itself, of what is in the place it names: left out when that is taken out, and in a device shown without its wire. */
  cordOf?: string;
  held?: { key?: string; under?: string }; // of a battery cell: drawn, but not in the mesh; the piece with a key marks where the cell's own model goes, and takes its room
  tint?: boolean; // printed: one flat shape in its material's own colour in the drawing
  lettering?: boolean; // a printed word made of filled strokes: the drawing keeps even its smallest ones
  pen?: { lines: readonly (readonly Vec3[])[]; thick: number; from?: Vec3 }; // writing: strokes drawn as lines in the material's colour, not as outlines of the mesh; `line` is then the room it takes; `from` is the middle of a round body they lie on, whose far side they are left off
  /** A colour in place of the material's own, as #rrggbb. */
  colour?: string;
  clock?: ClockMove; // a hand, a digit or a pendulum of a clock: a node of its own in the mesh, which the time moves
  /** The same solid as the keys it is made of, each on its own with its name, placed by `at`: taken in its place in a device built to move. */
  split?: (at: THREE.Matrix4) => readonly Solid[];
  /** In a device built to move, a part that is pressed: where it stands when it is up, where it is now (`at` is where the drawing has it), how it goes down, and which of its names are down as it is built. */
  rest?: { at: THREE.Matrix4; to: THREE.Matrix4; going: Going; down: readonly string[] };
}
/** How a part goes down when it is pressed: along `dir`; one that leans goes down about `at` towards an arm, one for each of its names, by the whole travel `reach` out along it. In the device's millimetres. */
export interface Going {
  dir: Vec3;
  pivot?: { at: Vec3; axis: Vec3; angle: number };
  lean?: { at: Vec3; arms: readonly Vec3[]; reach: number; bends?: true; click?: number; tilt?: number };
}
/** What goes down when it is pressed: its name and its travel in millimetres, back along its own +Z. Solids of one name move together. A direction pad has the names of its four arms and tilts towards one. */
export interface Press {
  names: readonly string[];
  travel: number;
  /** A stick's fifth name presses its centre straight down by this many millimetres. */
  click?: number;
  /** A stick turns about its local origin by this many radians, or by the arc of its travel at the cap rim if true. */
  tilt?: number | true;
  /** A rocker turns this many degrees about its local Y axis through the origin. */
  rock?: number;
  /** A shell that bends down from a line and does not go straight down: a point of that line and the way out from it, on its own face, and how far out the whole travel is reached. What is not out past the line stays. */
  tips?: { at: Point; towards: Point; reach: number };
}
/** A field of small round holes or studs on a face: rows of points in the face's own plane, facing +Z before `at`. */
export interface Dots {
  is: "dots";
  mat: Material;
  r: number;
  rows: readonly (readonly Point[])[];
  at: THREE.Matrix4;
  seg: number;
  only?: "mesh" | "drawing";
  trails?: boolean;
  gives?: string;
}

/** A lit face the viewer paints. */
export interface Lit extends Pick<LitOptions, "pixels" | "face"> {
  is: "lit";
  w: number;
  h: number;
  radius: number;
  kind: ScreenKind;
  at: THREE.Matrix4;
}

/** A device's whole cord, lying on the table as build/wire.ts laid it: a small tube in the mesh and one line in the drawing, behind everything else. It trails off the device. */
export interface Cable {
  is: "cable";
  mat: Material;
  points: readonly Vec3[];
  coil: Laid["coil"];
  r: number;
  sides?: number;
  /** Wound in curls, like a telephone's. */
  curls?: Curls;
  at: THREE.Matrix4;
  only?: "mesh" | "drawing";
  trails: true;
}

export type Piece = Solid | Dots | Lit | Cable;

export interface Gadget {
  pieces: readonly Piece[];
  frameWire?: boolean;
  /** Its label, which can be plain or left off. */
  sticker?: Label;
  /** Where the caller's own words can go: its first is the main one. */
  prints?: readonly { id: string; at: Vec3; turn: Vec3; w: number; h: number }[];
}
const rad = (degrees: number) => (degrees * Math.PI) / 180;
/** A place and a turn in degrees, X then Y then Z. */
export const place = (x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0): THREE.Matrix4 =>
  new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(rad(rx), rad(ry), rad(rz), "XYZ")), new THREE.Vector3(1, 1, 1));
/** The frame of a face: what is drawn facing +Z, its up along +Y, lies on that face at (x, y, z). On the top, up points away from the viewer; on the bottom, towards them. */
export const facing = {
  front: (x: number, y: number, z: number) => place(x, y, z),
  back: (x: number, y: number, z: number) => place(x, y, z, 0, 180, 0),
  right: (x: number, y: number, z: number) => place(x, y, z, 0, 90, 0),
  left: (x: number, y: number, z: number) => place(x, y, z, 0, -90, 0),
  top: (x: number, y: number, z: number) => place(x, y, z, -90, 0, 0),
  bottom: (x: number, y: number, z: number) => place(x, y, z, 90, 0, 0),
};

export type SolidOptions = Partial<Pick<Solid, "weight" | "crease" | "group" | "inner" | "tops" | "plain" | "only" | "line" | "press" | "writing" | "trails" | "split" | "tint" | "pen" | "lettering" | "colour" | "cordOf">>;
export const solid = (mat: Material, mesh: THREE.BufferGeometry, at: THREE.Matrix4 = place(), more: SolidOptions = {}): Solid => ({ is: "solid", mat, mesh, at, weight: 0.8, crease: 30, ...more });
/** The cord and the plug of a device: they trail off it. */
export const trailing = (pieces: readonly Piece[]): Piece[] => pieces.map((piece) => (piece.is === "lit" ? piece : { ...piece, trails: true }));
/** A laid wire as a piece, `thick` across. */
export const cable = (mat: Material, wire: Laid, thick: number, curls?: Curls): Cable => ({ is: "cable", mat, points: wire.points, coil: wire.coil, r: thick / 2, curls, at: place(), trails: true });
/** Every piece placed again by `frame`, for a part that leans or turns as one. */
export const moveAll = (frame: THREE.Matrix4, pieces: readonly Piece[]): Piece[] => pieces.map((piece) => ({ ...piece, at: frame.clone().multiply(piece.at) }));

/** A rounded rectangle about its middle, anticlockwise from its right side. `seg` straight pieces to a corner. */
export function roundRect(w: number, h: number, r: number, seg = 5): Point[] {
  const pts: Point[] = [];
  const q = Math.min(r, w / 2, h / 2);
  if (q <= 0) return [[w / 2, -h / 2], [w / 2, h / 2], [-w / 2, h / 2], [-w / 2, -h / 2]];
  for (const [cx, cy, a0] of [
    [w / 2 - q, h / 2 - q, 0],
    [-w / 2 + q, h / 2 - q, 90],
    [-w / 2 + q, -h / 2 + q, 180],
    [w / 2 - q, -h / 2 + q, 270],
  ])
    for (let k = 0; k <= seg; k++) {
      const a = rad(a0 + (90 * k) / seg);
      pts.push([cx + q * Math.cos(a), cy + q * Math.sin(a)]);
    }
  return pts;
}
export const circle = (r: number, seg = 32, x = 0, y = 0): Point[] => Array.from({ length: seg }, (_, k) => [x + r * Math.cos((2 * Math.PI * k) / seg), y + r * Math.sin((2 * Math.PI * k) / seg)] as Point);

/** An outline moved inwards by `by` (its corners mitred), for a chamfer: the same number of points, in the same order. Anticlockwise. */
export function inset(points: readonly Point[], by: number | ((point: Point) => number)): Point[] {
  const n = points.length;
  return points.map((p, i) => {
    const a = points[(i - 1 + n) % n];
    const b = points[(i + 1) % n];
    const unit = (x: number, y: number): Point => {
      const l = Math.hypot(x, y) || 1;
      return [x / l, y / l];
    };
    const [ux, uy] = unit(p[0] - a[0], p[1] - a[1]);
    const [vx, vy] = unit(b[0] - p[0], b[1] - p[1]);
    const [mx, my] = unit(-uy - vy, ux + vx);
    const reach = Math.max(0.35, mx * -uy + my * ux);
    const d = (typeof by === "number" ? by : by(p)) / reach;
    return [p[0] + mx * d, p[1] + my * d];
  });
}

/** Points of an outline as three.js reads one, with holes. */
export function shapeOf(points: readonly Point[], holes: readonly (readonly Point[])[] = []): THREE.Shape {
  const s = new THREE.Shape(points.map(([x, y]) => new THREE.Vector2(x, y)));
  for (const hole of holes) s.holes.push(new THREE.Path(hole.map(([x, y]) => new THREE.Vector2(x, y))));
  return s;
}

/** Normals smoothed over edges softer than `angle`, each face counting by its size: a large flat face next to a thin bevel stays one even colour, and the bevel takes the whole turn. */
export function softNormals(g: THREE.BufferGeometry, angle: number): THREE.BufferGeometry {
  const p = g.getAttribute("position");
  const least = Math.cos(angle);
  const at = new Map<string, number[]>();
  const big: THREE.Vector3[] = [];
  const unit: THREE.Vector3[] = [];
  const keyOf = (i: number) => `${Math.round(p.getX(i) * 500)},${Math.round(p.getY(i) * 500)},${Math.round(p.getZ(i) * 500)}`;
  for (let i = 0; i < p.count; i += 3) {
    const [a, b, c] = [0, 1, 2].map((k) => new THREE.Vector3().fromBufferAttribute(p, i + k));
    const n = b.sub(a).cross(c.sub(a));
    big.push(n);
    unit.push(n.clone().normalize());
    for (let k = 0; k < 3; k++) at.set(keyOf(i + k), [...(at.get(keyOf(i + k)) ?? []), i / 3]);
  }
  const out = new Float32Array(p.count * 3);
  for (let i = 0; i < p.count; i++) {
    const own = unit[Math.floor(i / 3)];
    const sum = new THREE.Vector3();
    for (const f of at.get(keyOf(i)) ?? []) if (unit[f].dot(own) >= least) sum.add(big[f]);
    (sum.lengthSq() > 0 ? sum.normalize() : sum.copy(own)).toArray(out, i * 3);
  }
  g.setAttribute("normal", new THREE.BufferAttribute(out, 3));
  return g;
}

/** A solid skinned over outlines of the same number of 3D points, each closed, the ends capped. Smooth where it bends less than `smooth` degrees. `flat` ends are fans from their middle. */
export function skin(sections: readonly (readonly Vec3[])[], smooth = 35, ends: readonly [boolean, boolean] = [true, true]): THREE.BufferGeometry {
  const out: number[] = [];
  const n = sections[0].length;
  const tri = (a: Vec3, b: Vec3, c: Vec3) => {
    // a section that closes to a point leaves triangles with no area
    const u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]];
    const v = [c[0] - a[0], c[1] - a[1], c[2] - a[2]];
    if (Math.hypot(u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]) > 1e-7) out.push(...a, ...b, ...c);
  };
  for (let s = 0; s + 1 < sections.length; s++)
    for (let k = 0; k < n; k++) {
      const [a, b, c, d] = [sections[s][k], sections[s][(k + 1) % n], sections[s + 1][(k + 1) % n], sections[s + 1][k]];
      tri(a, b, c);
      tri(a, c, d);
    }
  const cap = (points: readonly Vec3[], flip: boolean) => {
    // the outline's own plane decides how it is cut into triangles, so a waisted end is right too
    const [ax, ay] = planeAxes(points);
    const flat = points.map((p) => new THREE.Vector2(p[0] * ax[0] + p[1] * ax[1] + p[2] * ax[2], p[0] * ay[0] + p[1] * ay[1] + p[2] * ay[2]));
    const turned = THREE.ShapeUtils.isClockWise(flat);
    for (const [i, j, k] of THREE.ShapeUtils.triangulateShape(turned ? [...flat].reverse() : flat, [])) {
      const at = (m: number) => points[turned ? n - 1 - m : m];
      if (turned === flip) tri(at(i), at(j), at(k));
      else tri(at(i), at(k), at(j));
    }
  };
  if (ends[0]) cap(sections[0], true);
  if (ends[1]) cap(sections[sections.length - 1], false);
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(out, 3));
  return softNormals(outward(g), rad(smooth));
}

/** Two directions across the plane of a closed outline. */
function planeAxes(points: readonly Vec3[]): [Vec3, Vec3] {
  const normal = new THREE.Vector3();
  points.forEach((p, i) => {
    const q = points[(i + 1) % points.length];
    normal.x += (p[1] - q[1]) * (p[2] + q[2]);
    normal.y += (p[2] - q[2]) * (p[0] + q[0]);
    normal.z += (p[0] - q[0]) * (p[1] + q[1]);
  });
  normal.normalize();
  const across = new THREE.Vector3(Math.abs(normal.x) > 0.9 ? 0 : 1, Math.abs(normal.x) > 0.9 ? 1 : 0, 0).cross(normal).normalize();
  const up = normal.clone().cross(across);
  return [across.toArray(), up.toArray()];
}

/** A closed solid turned right side out: its volume is above nothing. */
function outward(g: THREE.BufferGeometry): THREE.BufferGeometry {
  const p = g.getAttribute("position");
  const [a, b, c] = [new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3()];
  let volume = 0;
  for (let i = 0; i < p.count; i += 3) {
    a.fromBufferAttribute(p, i);
    b.fromBufferAttribute(p, i + 1);
    c.fromBufferAttribute(p, i + 2);
    volume += a.dot(b.clone().cross(c));
  }
  if (volume >= 0) return g;
  for (let i = 0; i < p.count; i += 3) {
    b.fromBufferAttribute(p, i + 1);
    c.fromBufferAttribute(p, i + 2);
    p.setXYZ(i + 1, c.x, c.y, c.z);
    p.setXYZ(i + 2, b.x, b.y, b.z);
  }
  return g;
}
/** A plan seen from above ([across, away from the viewer]) lifted to a height. */
export const atHeight = (points: readonly Point[], y: number): Vec3[] => points.map(([x, z]) => [x, y, -z] as Vec3);
/** An outline [x, y] facing the viewer at a depth. */
export const atDepth = (points: readonly Point[], z: number): Vec3[] => points.map(([x, y]) => [x, y, z] as Vec3);
/** A side outline ([z, y]) at a place across the machine. */
export const across = (points: readonly Point[], x: number): Vec3[] => points.map(([z, y]) => [x, y, z] as Vec3);

/** An outline pushed out along +Z from 0 to `depth`, its two rims eased by `edge`: rounded in the mesh, square in the drawing. */
export function pushed(mat: Material, points: readonly Point[], depth: number, edge: number, at: THREE.Matrix4 = place(), more: SolidOptions = {}, steps = 3): Solid {
  const e = Math.min(edge, depth / 2 - 0.001);
  const line = skin([atDepth(points, 0), atDepth(points, depth)]);
  if (e <= 0) return solid(mat, line, at, { weight: 1.6, ...more });
  const rims: Vec3[][] = [];
  for (let k = 0; k <= steps; k++) {
    const a = (Math.PI / 2) * (k / steps);
    rims.push(atDepth(inset(points, e * (1 - Math.sin(a))), e * (1 - Math.cos(a))));
  }
  const far = [...rims].reverse().map((rim) => rim.map(([x, y, z]) => [x, y, depth - z] as Vec3));
  return solid(mat, skin([...rims, ...far], 40), at, { weight: 1.6, line, ...more });
}

/** A plan outline standing on y = 0 of its frame, `height` tall. */
export const stood = (mat: Material, plan: readonly Point[], height: number, edge: number, at: THREE.Matrix4 = place(), more: SolidOptions = {}, steps = 3): Solid =>
  pushed(mat, plan, height, edge, at.clone().multiply(place(0, 0, 0, -90, 0, 0)), more, steps);

/** A rounded box about its middle: w across, h up, d deep. */
export const bar = (mat: Material, w: number, h: number, d: number, r: number, at: THREE.Matrix4 = place(), more: SolidOptions = {}, seg = 2): Solid =>
  solid(mat, r > 0 ? rbox(w, h, d, r, seg) : new THREE.BoxGeometry(w, h, d), at, { line: new THREE.BoxGeometry(w, h, d), ...more });

/** A flat shape on a face, a hair above it. */
export function sheet(mat: Material, points: readonly Point[], at: THREE.Matrix4, more: SolidOptions & { holes?: readonly (readonly Point[])[]; lift?: number } = {}): Solid {
  const { holes = [], lift = 0.06, ...rest } = more;
  const g = new THREE.ShapeGeometry(shapeOf(points, holes));
  g.deleteAttribute("uv");
  g.translate(0, 0, lift);
  return solid(mat, g, at, { weight: 0.7, ...rest });
}

/** A rounded w by h patch bent round an upright cylinder of radius `round`, standing `height` off it. Its frame's origin is on the cylinder's face, +Z outwards. */
export function patch(mat: Material, w: number, h: number, r: number, round: number, height: number, at: THREE.Matrix4 = place(), more: SolidOptions = {}): Solid {
  const q = Math.min(r, w / 2 - 0.001, h / 2 - 0.001);
  const xs: number[] = [];
  for (let k = 0; k <= 4; k++) xs.push(-w / 2 + q * (1 - Math.cos((Math.PI / 2) * (k / 4))));
  const flat = Math.max(2, Math.ceil((w - 2 * q) / (round * 0.12)));
  for (let k = 1; k < flat; k++) xs.push(-w / 2 + q + ((w - 2 * q) * k) / flat);
  xs.push(...xs.slice(0, 5).map((x) => -x).reverse());
  const on = (x: number, y: number, out: number): Vec3 => [(round + out) * Math.sin(x / round), y, (round + out) * Math.cos(x / round) - round];
  const half = (x: number) => h / 2 - q + Math.sqrt(Math.max(0, q * q - Math.max(0, Math.abs(x) - (w / 2 - q)) ** 2));
  const out: number[] = [];
  const quad = (a: Vec3, b: Vec3, c: Vec3, d: Vec3) => out.push(...a, ...b, ...c, ...a, ...c, ...d);
  for (let i = 0; i + 1 < xs.length; i++) {
    const [x0, x1] = [xs[i], xs[i + 1]];
    const [h0, h1] = [half(x0), half(x1)];
    quad(on(x0, -h0, height), on(x1, -h1, height), on(x1, h1, height), on(x0, h0, height));
    if (height > 0.12) {
      quad(on(x0, h0, height), on(x1, h1, height), on(x1, h1, -0.1), on(x0, h0, -0.1));
      quad(on(x1, -h1, height), on(x0, -h0, height), on(x0, -h0, -0.1), on(x1, -h1, -0.1));
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(out, 3));
  return solid(mat, softNormals(g, rad(40)), at, { weight: 0.7, ...more });
}

/** A surface through a grid of points, each row as long as the others, seen from the side its rows turn anticlockwise about. */
export function surface(rows: readonly (readonly Vec3[])[], smooth = 40): THREE.BufferGeometry {
  const out: number[] = [];
  const corner = (a: Vec3, b: Vec3, c: Vec3) => {
    const [u, v] = [new THREE.Vector3(...b).sub(new THREE.Vector3(...a)), new THREE.Vector3(...c).sub(new THREE.Vector3(...a))];
    if (u.cross(v).length() > 1e-7) out.push(...a, ...b, ...c);
  };
  for (let j = 0; j + 1 < rows.length; j++)
    for (let i = 0; i + 1 < rows[j].length; i++) {
      const [a, b, c, d] = [rows[j][i], rows[j][i + 1], rows[j + 1][i + 1], rows[j + 1][i]];
      corner(a, b, c);
      corner(a, c, d);
    }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(out, 3));
  return softNormals(g, rad(smooth));
}

/** An upright turned body from its profile of [radius, height], from the bottom up. */
export function turned(mat: Material, profile: readonly Point[], at: THREE.Matrix4 = place(), more: SolidOptions = {}, seg = 40, drawn = 28): Solid {
  const body = (count: number) => skin(profile.map(([r, y]) => circle(Math.max(r, 0.001), count).map(([x, z]) => [x, y, z] as Vec3)), 32);
  return solid(mat, body(seg), at, { weight: 1.6, line: body(drawn), ...more });
}
/** A round ring lying flat, `r` to the middle of its wire. */ export const torusRing = (r: number, thick: number, seg = 32): THREE.BufferGeometry => torus(r, thick, seg, 8).rotateX(Math.PI / 2);
/** A round pin or button facing +Z from 0 to `height`, its rim eased by `edge`. */
export const stud = (mat: Material, r: number, height: number, edge: number, at: THREE.Matrix4 = place(), more: SolidOptions = {}, seg = 28): Solid => pushed(mat, circle(r, seg), height, edge, at, { weight: 0.7, ...more }, 2);
/** An upright rod about its middle. */ export const rod = (mat: Material, r: number, length: number, at: THREE.Matrix4 = place(), more: SolidOptions = {}, seg = 12): Solid => solid(mat, cyl(r, length, seg), at, { line: cyl(r, length, 10), ...more });

/** A wire through points, `r` thick. */
export const wire = (mat: Material, points: readonly Vec3[], r: number, more: SolidOptions = {}, seg = points.length * 5, sides = 8): Solid =>
  solid(mat, tube([...points] as Vec3[], r, seg, sides), place(), { line: tube([...points] as Vec3[], r, Math.min(seg, 24), 5), crease: 80, plain: true, ...more });
export const dots = (mat: Material, r: number, rows: Dots["rows"], at: THREE.Matrix4, more: { seg?: number; only?: "mesh" | "drawing" } = {}): Dots => ({ is: "dots", mat, r, rows, at, seg: 10, ...more });
/** Rows of points over a w by h field, `keep` choosing among them. */
export function grid(cols: number, rows: number, px: number, py: number, { stagger = false, keep = () => true }: { stagger?: boolean; keep?: (x: number, y: number) => boolean } = {}): Point[][] {
  return Array.from({ length: rows }, (_, j) => Array.from({ length: cols }, (_, i) => [(i - (cols - 1) / 2) * px + (stagger && j % 2 ? px / 2 : 0), ((rows - 1) / 2 - j) * py] as Point).filter(([x, y]) => keep(x, y))).filter((row) => row.length > 0);
}
export const lit = (w: number, h: number, at: THREE.Matrix4, { radius = 0, kind = "desktop", pixels, face }: { radius?: number; kind?: ScreenKind; pixels?: readonly [number, number]; face?: THREE.BufferGeometry } = {}): Lit => ({ is: "lit", w, h, radius, kind, pixels, face, at });
/** The arms of a direction pad, in the order of their names (`arms` in gadgets/controllers.ts): up, down, left, right, across and up its own face. */
const ARMS: readonly Point[] = [[0, 1], [0, -1], [-1, 0], [1, 0]];
/** The move that takes a part down by `by` for one of its names: straight down, or leaning towards that arm. */
export function downBy(going: Going, by: number, index: number): THREE.Matrix4 {
  const n = new THREE.Vector3(...going.dir);
  if (going.lean?.click && index === going.lean.arms.length) by = going.lean.click;
  if (!going.lean?.arms[index]) return new THREE.Matrix4().makeTranslation(-n.x * by, -n.y * by, -n.z * by);
  const a = new THREE.Vector3(...going.lean.arms[index]);
  if (going.lean.tilt) {
    const turn = new THREE.Matrix4().makeRotationAxis(n.cross(a).normalize(), going.lean.tilt);
    const pivot = new THREE.Vector3(...going.lean.at);
    return turn.setPosition(pivot.clone().sub(pivot.applyMatrix4(turn)));
  }
  const k = by / going.lean.reach;
  const c = a.dot(new THREE.Vector3(...going.lean.at));
  // every point goes down by its share of the way out along the arm
  return new THREE.Matrix4().set(1 - k * n.x * a.x, -k * n.x * a.y, -k * n.x * a.z, k * n.x * c, -k * n.y * a.x, 1 - k * n.y * a.y, -k * n.y * a.z, k * n.y * c, -k * n.z * a.x, -k * n.z * a.y, 1 - k * n.z * a.z, k * n.z * c, 0, 0, 0, 1);
}
/** Split the keys for motion. A pad's marks lean with its first solid. A key sinks into its well in the mesh and shortens in the drawing. */
export function moving(gadget: Gadget, pressed: readonly string[] = []): Gadget {
  const pieces = gadget.pieces.flatMap((piece): readonly Piece[] => (piece.is === "solid" && piece.split ? piece.split(piece.at) : [piece]));
  return {
    ...gadget,
    pieces: pieces.map((piece) => {
      if (piece.is !== "solid" || !piece.press) return piece;
      const { names, travel, tips, rock, tilt } = piece.press;
      const pad = names.length > 1 ? ((pieces.find((each) => each.is === "solid" && each.press?.names.join() === names.join()) as Solid | undefined) ?? piece) : piece;
      const frame = (x: number, y: number, z: number, w: 0 | 1) => new THREE.Vector4(x, y, z, w).applyMatrix4(pad.at).toArray().slice(0, 3) as Vec3;
      const box = new THREE.Box3().setFromBufferAttribute((pad.line ?? pad.mesh).getAttribute("position") as THREE.BufferAttribute);
      const going: Going = { dir: frame(0, 0, 1, 0) };
      if (names.length > 1) going.lean = { at: frame(0, 0, 0, 1), arms: ARMS.map(([x, y]) => frame(x, y, 0, 0)), reach: Math.max(box.max.x, box.max.y) };
      if (going.lean && piece.press.click) going.lean.click = piece.press.click;
      if (going.lean && tilt) going.lean.tilt = tilt === true ? travel / going.lean.reach : tilt;
      if (tips) going.lean = { at: frame(tips.at[0], tips.at[1], 0, 1), arms: [frame(tips.towards[0], tips.towards[1], 0, 0)], reach: tips.reach, bends: true };
      const down = names.filter((name) => pressed.includes(name));
      if (rock) {
        going.pivot = { at: frame(0, 0, 0, 1), axis: frame(0, 1, 0, 0), angle: rad(rock) };
        const at = down.length ? piece.at.clone().multiply(place(0, 0, 0, 0, rock)) : piece.at;
        return { ...piece, at, rest: { at: piece.at, to: at, going, down } };
      }
      if (tips) {
        const bent = (shape: THREE.BufferGeometry) => {
          const made = shape.clone();
          const p = made.getAttribute("position");
          for (let i = 0; i < p.count; i++) p.setZ(i, p.getZ(i) - (travel * Math.max(0, (p.getX(i) - tips.at[0]) * tips.towards[0] + (p.getY(i) - tips.at[1]) * tips.towards[1])) / tips.reach);
          return made;
        };
        return down.length ? { ...piece, mesh: bent(piece.mesh), line: piece.line && bent(piece.line), rest: { at: piece.at, to: piece.at, going, down } } : { ...piece, rest: { at: piece.at, to: piece.at, going, down } };
      }
      const [to, at] = [piece.at.clone(), piece.at.clone()];
      for (const name of down) {
        to.premultiply(downBy(going, travel, names.indexOf(name)));
        if (going.lean) at.copy(to);
        else at.multiply(new THREE.Matrix4().makeScale(1, 1, Math.max(0.12, 1 - travel / Math.max(box.max.z, 0.01))));
      }
      return { ...piece, at, rest: { at: piece.at, to, going, down } };
    }),
  };
}
/** One machine's mesh from its solids. In a device built to move, what is pressed is one node, `press`, and beside it is written which of its triangles are which key and how each goes down. */
export function gadgetMesh(m: Box, gadget: Gadget): Box {
  if (gadget.frameWire) m.frameWire = true;
  const trail = gadget.pieces.some((piece) => piece.is !== "lit" && piece.trails) ? m.node("trail", [0, 0, 0]) : "body";
  const label = gadget.pieces.some((piece) => piece.is === "solid" && piece.sticker) ? m.node("sticker", [0, 0, 0]) : "body";
  const keys = gadget.pieces.filter((piece): piece is Solid => piece.is === "solid" && piece.rest !== undefined && piece.only !== "drawing");
  // A plug's keys travel with its lead and stay outside the bounds of the handset.
  const short = (v: Vec3) => m.turned(v).map((each) => Math.round(each * 1000) / 1000);
  const keyNode = (name: string, pieces: Solid[]) => {
    const written = pieces.map(({ press, rest, mat, mesh, writing }) => ({
      ...{ names: press?.names, travel: press?.travel, mat },
      tris: (mesh.index ?? mesh.getAttribute("position")).count / 3,
      ...(writing ? { ink: [writing.mat, writing.mesh.getAttribute("position").count / 3] } : {}),
      dir: short(rest?.going.dir ?? [0, 0, 1]),
      ...(rest?.going.pivot ? { pivot: { at: short(rest.going.pivot.at), axis: short(rest.going.pivot.axis), angle: rest.going.pivot.angle } } : {}),
      ...(rest?.going.lean ? { lean: { ...rest.going.lean, at: short(rest.going.lean.at), arms: rest.going.lean.arms.map(short) } } : {}),
      ...(rest?.down.length ? { down: rest.down } : {}),
    }));
    return written.length ? m.node(name, [0, 0, 0], { extras: { press: written } }) : "body";
  };
  const press = keyNode("press", keys.filter((piece) => !piece.trails));
  const plug = keyNode("trail", keys.filter((piece) => piece.trails));
  for (const piece of gadget.pieces) {
    if (piece.is !== "lit" && piece.only === "drawing") continue;
    if (piece.is === "solid" && piece.clock) { clockSolid(m, piece, piece.clock); continue; }
    if (piece.is === "solid" && piece.held) { if (piece.held.key) m.hold(piece.held.key, piece.held.under, piece.at, piece.mesh); continue; }
    if (piece.is === "solid" && piece.rest) {
      for (const { mat, mesh } of [piece, ...(piece.writing ? [piece.writing] : [])]) m.add(mat, mesh, [0, 0, 0], [0, 0, 0], { node: piece.trails ? plug : press, frame: piece.rest.to });
      if (!piece.trails) m.rests(piece.mesh, piece.rest.at);
      continue;
    }
    if (piece.is === "solid" && (piece.sticker || (piece.colour && piece.mat.startsWith("ink-")))) {
      // a material has one colour in a mesh, so the second label in a picture takes a spare ink where the first has the same one in another colour
      const ink = piece.colour ? [piece.mat, ...SPARE_INKS].find((mat) => (m.tints.get(mat) ?? piece.colour) === piece.colour) : piece.mat;
      if (!ink) throw new Error(`No ink left for ${piece.mat} in ${piece.colour}.`);
      if (piece.colour) m.tints.set(ink, piece.colour);
      m.add(ink, piece.mesh, [0, 0, 0], [0, 0, 0], { node: piece.sticker ? label : "body", frame: piece.at });
      continue;
    }
    if (piece.is !== "lit" && piece.trails) {
      const to = { node: trail, frame: piece.at };
      if (piece.is === "cable") {
        m.add(piece.mat, piece.curls ? springGeometry(piece.points, piece.curls, piece.r) : wireGeometry(piece.points, piece.r, piece.sides), [0, 0, 0], [0, 0, 0], to);
        m.within(piece.at, () => m.cord(piece.points));
      } else if (piece.is === "solid") m.add(piece.mat, piece.mesh, [0, 0, 0], [0, 0, 0], to);
      else for (const row of piece.rows) for (const [x, y] of row) m.add(piece.mat, disc(piece.r, piece.seg), [x, y, 0.06], [0, 0, 0], to);
      continue;
    }
    m.within(piece.at, () => {
      if (piece.is === "solid") m.add(piece.mat, piece.mesh);
      else if (piece.is === "lit") litScreen(m, [0, 0, 0], [0, 0, 0], piece.w, piece.h, { radius: piece.radius, kind: piece.kind, pixels: piece.pixels, face: piece.face });
      else for (const row of piece.rows) for (const [x, y] of row) m.add(piece.mat, disc(piece.r, piece.seg), [x, y, 0.06]);
    });
  }
  for (const print of gadget.prints ?? []) m.printFace(print.id, print.at, print.turn, print.w, print.h);
  return m;
}
