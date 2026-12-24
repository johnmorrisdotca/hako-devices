// How a game cartridge is made, standing on its edge with the label to the front: a shell from its plans at each height, open at the foot round the edge of its board, and the skin of its front with real recesses.
import * as THREE from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import type { Material, Vec3 } from "../kit.ts";
import { bar, facing, type Piece, type Point, place, roundRect, sheet, shapeOf, skin, softNormals, type Solid, solid, type SolidOptions } from "../solid.ts";

/** One round end of a long slot, from `from` out to `to` across, on the right (1) or the left (-1). */
export const stadiumEnd = (side: number, from: number, to: number, r: number): Point[] => {
  const right: Point[] = [[from, -r], ...Array.from({ length: 9 }, (_, k): Point => [to - r + r * Math.sin((Math.PI * k) / 8), -r * Math.cos((Math.PI * k) / 8)]), [from, r]];
  return side > 0 ? right : right.map(([x, y]): Point => [-x, y]).reverse();
};

export const inMesh: SolidOptions = { only: "mesh", weight: 0 };

/** A shell seen from above at one height: its outline, [across, towards the viewer], anticlockwise. */
export type Plan = readonly Point[];
export interface Level {
  y: number;
  plan: Plan;
}

/** The outline of a flat shell seen from above between two sides: bevelled `wide` by `deep` at the front, eased at the back, and its front `dip` lower between the bevels, where the skin with the recesses lies. */
export const slabPlan = (x0: number, x1: number, back: number, front: number, [wide, deep]: readonly [number, number], dip: number): Plan => [
  [x1 - 0.8, back], [x1, back + 0.8], [x1, front - deep], [x1 - wide, front], [x1 - wide - 0.2, front - dip], [x0 + wide + 0.2, front - dip], [x0 + wide, front], [x0, front - deep], [x0, back + 0.8], [x0 + 0.8, back],
];
const at = (plan: Plan, y: number): Vec3[] => plan.map(([x, z]) => [x, y, z]);

/** Edges softer than this, in radians, are smoothed: the same over a whole shell, so that its foot and the rest meet in one shade. */
const SOFT = 0.6;

/** The foot of a shell round its open mouth, from the ground up to y1: its rim and its outside, and the inside of the mouth. */
function mouthOf(plan: Plan, hole: Plan, y1: number): readonly [THREE.BufferGeometry, THREE.BufferGeometry] {
  const rim = new THREE.ShapeGeometry(shapeOf(plan, [hole]));
  rim.deleteAttribute("uv");
  // drawn on [across, towards the viewer], seen from below
  rim.applyMatrix4(new THREE.Matrix4().set(1, 0, 0, 0, 0, 0, -1, 0, 0, 1, 0, 0, 0, 0, 0, 1));
  const walls = (points: Plan, inward: boolean) => {
    const g = skin([at(points, 0), at(points, y1)], 40, [false, false]);
    const p = g.getAttribute("position");
    // turned so that the outside faces out and the inside faces in, whatever way the open skin was turned
    // summed over the whole wall, since one face of a stepped outline may look towards its middle
    let sum = 0;
    for (let i = 0; i < p.count; i += 3) {
      const [a, b, c] = [0, 1, 2].map((k) => new THREE.Vector3().fromBufferAttribute(p, i + k));
      const normal = b.sub(a).cross(c.sub(a));
      sum += normal.x * a.x + normal.z * a.z;
    }
    const out = sum > 0;
    if (out === inward) for (let i = 0; i < p.count; i += 3) {
      const [u, v] = [1, 2].map((k) => new THREE.Vector3().fromBufferAttribute(p, i + k));
      p.setXYZ(i + 1, v.x, v.y, v.z);
      p.setXYZ(i + 2, u.x, u.y, u.z);
    }
    return softNormals(g, SOFT);
  };
  return [mergeGeometries([softNormals(rim.toNonIndexed(), 0.7), walls(plan, false)]), walls(hole, true)];
}

/** A shell from its levels, the first two of one plan and at least as far apart as its mouth is deep. In the mesh its front lies `dip` lower, under the skin with the recesses. `hole` is the open mouth of its foot, `deep` millimetres up. `sunk` millimetres of its foot are inside
 * the machine it stands in, and are left out. */
export function shell(mat: Material, dark: Material, made: (dip: number) => readonly Level[], dip: number, hole: Plan, deep: number, sunk: number): Piece[] {
  const over = (levels: readonly Level[]) => {
    const from = levels.findIndex((level) => level.y > sunk);
    return [{ ...levels[from - 1], y: sunk }, ...levels.slice(from)];
  };
  const body = (list: readonly Level[]) => skin(list.map(({ y, plan }) => at(plan, y)), (SOFT * 180) / Math.PI);
  const levels = made(dip);
  if (sunk > 0) return [solid(mat, body(over(levels)), place(), { weight: 1.8, line: body(over(made(0))) })];
  const [foot, inside] = mouthOf(levels[0].plan, hole, deep);
  return [
    solid(mat, mergeGeometries([foot, body([{ ...levels[0], y: deep }, ...levels.slice(1)])]), place(), { weight: 1.8, line: body(made(0)) }),
    solid(dark, inside, place(), { ...inMesh }),
    sheet("hole", hole, facing.bottom(0, deep, 0), { ...inMesh }),
  ];
}

/** A mouth with straight sides. */
export const straight = (half: number, z0: number, z1: number): Plan => [[half, z0], [half, z1], [-half, z1], [-half, z0]];

/** The edge of the board in the mouth: its card, `z` the middle of it, and its gold contacts on its `faces`. */
export const board = (parts: readonly (readonly [number, number])[], z: number, from: number, to: number, pitch: number, sunk: number, faces: readonly (1 | -1)[] = [1, -1]): Piece[] =>
  sunk > 0
    ? []
    : parts.flatMap(([x0, x1]): Piece[] => {
        const count = Math.round((x1 - x0) / pitch);
        const strips = Array.from({ length: count }, (_, i): Solid[] => faces.map((s) => sheet("gold", roundRect(pitch * 0.62, to - from - 0.8, 0, 1), (s > 0 ? facing.front : facing.back)((x0 + x1) / 2 + (i - (count - 1) / 2) * pitch, (from + to) / 2 + 0.2, z + s * 0.6), { lift: 0.08 }))).flat();
        return [
          bar("pcb-green", x1 - x0, to - from, 1.2, 0, place((x0 + x1) / 2, (from + to) / 2, z), { only: "mesh" }),
          solid("gold", mergeGeometries(strips.map((strip) => strip.mesh.clone().applyMatrix4(strip.at))), place(), { only: "mesh" }),
        ];
      });

/** Flat pieces drawn on the front laid over a face that bends across: each point goes to the face's own depth there, and an edge longer than 6 mm across is cut so that it can. */
export function draped(pieces: readonly Solid[], depth: (x: number) => number): Solid[] {
  const bend = (flat: THREE.BufferGeometry, frame: THREE.Matrix4) => {
    const g = flat.clone().applyMatrix4(frame);
    const p = g.getAttribute("position");
    const index = g.index ? [...g.index.array] : Array.from({ length: p.count }, (_, i) => i);
    let faces: Vec3[][] = [];
    for (let i = 0; i < index.length; i += 3) faces.push([0, 1, 2].map((k) => new THREE.Vector3().fromBufferAttribute(p, index[i + k]).toArray()));
    const long = (a: Vec3, b: Vec3) => Math.abs(a[0] - b[0]) > 6;
    const mid = (a: Vec3, b: Vec3): Vec3 => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2];
    // an edge is cut or not by its own length alone, so two faces that share one are cut alike
    for (let more = true; more; ) {
      more = false;
      faces = faces.flatMap((face) => {
        const k = [0, 1, 2].filter((i) => long(face[i], face[(i + 1) % 3]));
        if (k.length === 0) return [face];
        more = true;
        const turn = (i: number) => [face[i], face[(i + 1) % 3], face[(i + 2) % 3]];
        if (k.length === 1) {
          const [a, b, c] = turn(k[0]);
          return [[a, mid(a, b), c], [mid(a, b), b, c]];
        }
        if (k.length === 2) {
          const [a, b, c] = turn([0, 1, 2].find((i) => !k.includes((i + 2) % 3)) ?? 0);
          return [[mid(a, b), b, mid(b, c)], [a, mid(a, b), mid(b, c)], [a, mid(b, c), c]];
        }
        const [a, b, c] = face;
        return [[a, mid(a, b), mid(c, a)], [mid(a, b), b, mid(b, c)], [mid(c, a), mid(b, c), c], [mid(a, b), mid(b, c), mid(c, a)]];
      });
    }
    const bent = new THREE.BufferGeometry();
    bent.setAttribute("position", new THREE.Float32BufferAttribute(faces.flat().flatMap(([x, y, z]) => [x, y, z + depth(x)]), 3));
    return softNormals(bent, 0.7);
  };
  return pieces.map((piece) => ({ ...piece, mesh: bend(piece.mesh, piece.at), line: piece.line && bend(piece.line, piece.at), at: place() }));
}

/** The skin of a front with holes cut in it, `thick` over what is behind, in the mesh only: the recesses are real, and the drawing has the floor of each as a shape on the face. `runs` are parts of the outline's own edge, in its order, that are walls too: a hollow open at the foot, a notch from above. */
export function fascia(mat: Material, outline: readonly Point[], holes: readonly (readonly Point[])[], thick: number, runs: readonly (readonly Point[])[] = []): Solid[] {
  const wall = (points: readonly Point[], closed: boolean): Solid => {
    const out = points.slice(0, closed ? undefined : -1).flatMap(([x, y], i) => {
      const [u, v] = points[(i + 1) % points.length];
      return [x, y, 0, u, v, -thick, x, y, -thick, x, y, 0, u, v, 0, u, v, -thick];
    });
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(out, 3));
    return solid(mat, softNormals(g, 0.7), place(), { only: "mesh", weight: 0 });
  };
  return [sheet(mat, outline, place(), { holes, lift: 0, only: "mesh", weight: 0 }), ...holes.map((hole) => wall(hole, true)), ...runs.map((run) => wall([...run].reverse(), false))];
}

/** What lies on the floor of a recess: `low` under the face in the mesh, and on the face itself in the drawing, whose front has no recess for it to lie in. */
export const sunkIn = (pieces: readonly Solid[], low: number): Solid[] => pieces.map((piece) => ({ ...piece, mesh: piece.mesh.clone().translate(0, 0, -low), line: (piece.line ?? piece.mesh).clone().translate(0, 0, 0.1) }));
/** How far a label's paper stands off the floor of its recess, so that the two never fight in the depth of a picture taken from far away. */
export const PAPER = 0.25;

/** What of flat pieces is over a line across them, at `y` in their own frame: a label whose foot is inside its machine. */
export const above = (pieces: readonly Solid[], y: number): Solid[] => {
  const cut = (flat: THREE.BufferGeometry) => {
    const g = flat.index ? flat.toNonIndexed() : flat;
    const p = g.getAttribute("position");
    const out: number[] = [];
    for (let i = 0; i < p.count; i += 3) {
      const face = [0, 1, 2].map((k) => new THREE.Vector3().fromBufferAttribute(p, i + k));
      const kept = face.flatMap((a, k) => {
        const b = face[(k + 1) % 3];
        const cross = a.y < y !== b.y < y ? [a.clone().lerp(b, (y - a.y) / (b.y - a.y))] : [];
        return a.y < y ? cross : [a, ...cross];
      });
      for (let k = 2; k < kept.length; k++) for (const v of [kept[0], kept[k - 1], kept[k]]) out.push(v.x, v.y, v.z);
    }
    const made = new THREE.BufferGeometry();
    made.setAttribute("position", new THREE.Float32BufferAttribute(out, 3));
    return softNormals(made, 0.7);
  };
  const some = (g: THREE.BufferGeometry) => g.getAttribute("position").count > 0;
  return pieces.map((piece) => ({ ...piece, mesh: cut(piece.mesh), line: piece.line && cut(piece.line) })).filter((piece) => some(piece.mesh));
};
