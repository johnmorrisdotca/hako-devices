// The plainer cartridge shells: one outline seen from the front and one thickness, with an open foot round the edge of the board, a recess for the label and holes that go right through.
import * as THREE from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import type { Material } from "../kit.ts";
import { facing, type Piece, type Point, place, sheet, type Solid, type SolidOptions, solid } from "../solid.ts";
import { above, board, inMesh, PAPER, sunkIn } from "./cartridge-shell.ts";
import { layer } from "./flat-shell.ts";
import type { Laying } from "./label-art.ts";

export interface FlatCart {
  mat: Material;
  shade: Material;
  /** Its outline from the front, anticlockwise, its middle at 0 and its foot at 0. */
  outline: readonly Point[];
  thick: number;
  /** How much is taken off the edges of its two faces. */
  edge?: number;
  /** What goes right through it: the loop of a handle. */
  holes?: readonly (readonly Point[])[];
  /** Where the label lies, and how deep. */
  recess?: readonly Point[];
  dip?: number;
  /** Hollows of its back, as they are seen from the front, and how deep they are. */
  back?: readonly (readonly Point[])[];
  backDip?: number;
  /** The open foot: its two ends, how far up it goes, and from where to where it is deep. */
  mouth?: { x: readonly [number, number]; high: number; z: readonly [number, number] };
  /** The edges of the boards in it: the ends of each part, the depth of each board, the pitch of the contacts and where they begin. */
  boards?: { parts: readonly (readonly [number, number])[]; z: readonly number[]; pitch: number; from?: number; faces?: readonly (1 | -1)[] };
  /** How much of its foot is inside the machine it stands in, and is left out. */
  sunk?: number;
}

/** What of an outline is over a height. */
export function over(points: readonly Point[], y: number): Point[] {
  return points.flatMap((a, i): Point[] => {
    const b = points[(i + 1) % points.length];
    const cross: Point[] = a[1] < y !== b[1] < y ? [[a[0] + ((b[0] - a[0]) * (y - a[1])) / (b[1] - a[1]), y]] : [];
    return a[1] < y ? cross : [a, ...cross];
  });
}
/** An outline, anticlockwise, from the right end of its foot round to the left one. */
function fromFoot(points: readonly Point[]): Point[] {
  const low = Math.min(...points.map(([, y]) => y));
  const feet = points.flatMap(([x, y], i) => (y < low + 1e-6 ? [{ x, i }] : []));
  const { i } = feet.reduce((a, b) => (b.x > a.x ? b : a));
  return [...points.slice(i), ...points.slice(0, i)];
}
/** An outline with a notch cut up into its foot, along another outline that stands on the same line. */
export const notched = (points: readonly Point[], cut: readonly Point[]): Point[] => [...fromFoot(points), ...fromFoot(cut).reverse()];

/** A shell and what is in its foot. In a drawing it is one body with its through holes, and the recess a line on its face. */
export function flatCart({ mat, shade, outline, thick, edge = 0.6, holes = [], recess, dip = 0.6, back = [], backDip = 1, mouth, boards, sunk = 0 }: FlatCart): Piece[] {
  const h = thick / 2;
  const whole = over(outline, sunk);
  const paper = recess && over(recess, sunk);
  const low = recess && sunk > Math.min(...recess.map(([, y]) => y));
  const [front, behind] = [Math.max(recess ? dip : 0, edge + 0.05), Math.max(back.length ? backDip : 0, edge + 0.05)];
  const open = mouth && sunk === 0 ? mouth : null;
  const middle: readonly (readonly [number, number, readonly Point[]])[] = open
    ? [[behind - h, open.z[0], whole], [open.z[0], open.z[1], notched(whole, [[open.x[0], 0], [open.x[1], 0], [open.x[1], open.high], [open.x[0], open.high]])], [open.z[1], h - front, whole]]
    : [[behind - h, h - front, whole]];
  const skin = paper && low ? notched(whole, paper) : whole;
  const mesh = mergeGeometries([
    ...middle.map(([z0, z1, points]) => layer(points, z0, z1, holes)),
    layer(skin, h - front, h, [...holes, ...(paper && !low ? [paper] : [])], [0, edge]),
    layer(whole, -h, behind - h, [...holes, ...back], [edge, 0]),
  ]);
  return [
    solid(mat, mesh, place(), { weight: 1.6, line: layer(whole, -h, h, holes) }),
    ...(paper ? [...(front > dip ? [sheet(mat, paper, place(0, 0, h - dip), { lift: 0, ...inMesh })] : []), sheet(shade, paper, place(0, 0, h), { weight: 0.7, only: "drawing" })] : []),
    ...back.map((points) => sheet(shade, points, place(0, 0, behind - h).multiply(place(0, 0, 0, 0, 180, 0)).multiply(new THREE.Matrix4().makeScale(-1, 1, 1)), { lift: 0, only: "drawing", weight: 0.5 })),
    ...(open ? [sheet("hole", [[open.x[0], -open.z[1]], [open.x[1], -open.z[1]], [open.x[1], -open.z[0]], [open.x[0], -open.z[0]]].map(([x, z]): Point => [x, -z]).reverse(), facing.bottom(0, open.high, 0), { ...inMesh })] : []),
    ...(open && boards ? boards.z.flatMap((z) => board(boards.parts, z, boards.from ?? 2, open.high, boards.pitch, sunk, boards.faces)) : []),
  ];
}

/** Lays a label with its middle at (x, y) in its recess, and leaves out what of it is inside a machine. */
export const laidIn = (x: number, y: number, thick: number, dip: number, sunk = 0): Laying => (pieces) =>
  sunkIn(sunk > 0 ? above(pieces, sunk - y) : pieces, dip - PAPER).map((piece) => ({ ...piece, at: facing.front(x, y, thick / 2) }));

/** Many thin lines on one face, as one piece: grooves and the gaps of a case. Each is from one point to another. */
export function grooves(mat: Material, ends: readonly (readonly [number, number, number, number])[], wide: number, at: THREE.Matrix4, more: SolidOptions = {}): Solid[] {
  if (!ends.length) return [];
  const flat = ends.map(([x0, y0, x1, y1]) => {
    const l = Math.hypot(x1 - x0, y1 - y0) || 1;
    const [nx, ny] = [((y0 - y1) / l) * (wide / 2), ((x1 - x0) / l) * (wide / 2)];
    return sheet(mat, [[x0 - nx, y0 - ny], [x1 - nx, y1 - ny], [x1 + nx, y1 + ny], [x0 + nx, y0 + ny]], place(), { lift: 0.06 }).mesh;
  });
  return [solid(mat, mergeGeometries(flat), at, { weight: 0.3, ...more })];
}

/** A shape seen from above, [across, towards the viewer], standing between two heights, its upper and lower edges taken off. */
export const upright = (points: readonly Point[], y0: number, y1: number, edge = 0.3): THREE.BufferGeometry => layer(points.map(([x, z]): Point => [x, -z]).reverse(), y0, y1, [], [edge, edge]).rotateX(-Math.PI / 2);
