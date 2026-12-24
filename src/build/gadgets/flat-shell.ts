// Flat cases standing on their edge with the label to the front: a middle, and a thin skin on each side with the recesses cut out of it. What goes right through is a real hole.
import * as THREE from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import type { Material } from "../kit.ts";
import { inset, type Piece, type Point, place, type Solid, shapeOf, sheet, softNormals, solid } from "../solid.ts";
import type { Laying } from "./label-art.ts";

/** How thick the skin of a case is that its recesses are cut out of. */
export const SKIN = 0.35;

/** The same outline seen from the other side of a case `wide` across, still anticlockwise. */
export const mirrored = (points: readonly Point[], wide: number): Point[] => points.map(([x, y]): Point => [wide - x, y]).reverse();
/** A box with round corners from its two corners: one radius, or one for each corner from the lower right round to the lower left. */
export function plate(x0: number, y0: number, x1: number, y1: number, r: number | readonly [number, number, number, number] = 0, seg = 4): Point[] {
  const [a, b, c, d] = typeof r === "number" ? [r, r, r, r] : r;
  const corner = (x: number, y: number, q: number, from: number): Point[] =>
    q <= 0 ? [[x, y]] : Array.from({ length: seg + 1 }, (_, k): Point => {
      const t = ((from + (90 * k) / seg) * Math.PI) / 180;
      return [x + q * Math.cos(t), y + q * Math.sin(t)];
    });
  return [...corner(x1 - a, y0 + a, a, -90), ...corner(x1 - b, y1 - b, b, 0), ...corner(x0 + c, y1 - c, c, 90), ...corner(x0 + d, y0 + d, d, 180)];
}
/** A slot with round ends, upright. */
export const slot = (x: number, y0: number, y1: number, wide: number, seg = 8): Point[] => plate(x - wide / 2, y0, x + wide / 2, y1, wide / 2, seg);

/** One flat layer from z0 to z1, its outline anticlockwise, with holes in it, and its edge taken off by `low` at z0 and `high` at z1. */
export function layer(outline: readonly Point[], z0: number, z1: number, holes: readonly (readonly Point[])[] = [], [low, high]: readonly [number, number] = [0, 0]): THREE.BufferGeometry {
  const out: number[] = [];
  const walls = (a: readonly Point[], za: number, b: readonly Point[], zb: number, inward = false) => {
    for (let i = 0; i < a.length; i++) {
      const j = (i + 1) % a.length;
      const [p, q, r, s] = [[...a[i], za], [...a[j], za], [...b[j], zb], [...b[i], zb]];
      out.push(...(inward ? [p, r, q, p, s, r] : [p, q, r, p, r, s]).flat());
    }
  };
  const [below, above] = [low > 0 ? inset(outline, low) : outline, high > 0 ? inset(outline, high) : outline];
  if (low > 0) walls(below, z0, outline, z0 + low);
  walls(outline, z0 + low, outline, z1 - high);
  if (high > 0) walls(outline, z1 - high, above, z1);
  for (const hole of holes) walls(hole, z0, hole, z1, true);
  for (const [points, z, up] of [[below, z0, false], [above, z1, true]] as const) {
    const flat = new THREE.ShapeGeometry(shapeOf(points, holes)).toNonIndexed().getAttribute("position");
    for (let i = 0; i < flat.count; i += 3) for (const k of up ? [0, 1, 2] : [0, 2, 1]) out.push(flat.getX(i + k), flat.getY(i + k), z);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(out, 3));
  return softNormals(g, 0.6);
}

interface Side {
  /** The outline of the skin, where it is not that of the case. */
  outline?: readonly Point[];
  holes?: readonly (readonly Point[])[];
}
export interface Flat {
  mat: Material;
  /** How far across it is: outlines are given from its lower left corner, and it stands with its middle at 0. */
  wide: number;
  thick: number;
  outline: readonly Point[];
  /** How thick the skins are, and how much is taken off the edges of the case. */
  skin?: number;
  edge?: number;
  through?: readonly (readonly Point[])[];
  /** What of `through` is open in a drawing too, where nothing lies inside: all of it unless this says. */
  open?: readonly (readonly Point[])[];
  front?: Side;
  /** The other side, its outlines as they are seen from the front. */
  back?: Side;
  weight?: number;
}

/** Whether a point is inside an outline. */
const inside = (outline: readonly Point[], x: number, y: number): boolean =>
  outline.reduce((within, [x0, y0], i) => {
    const [x1, y1] = outline[(i + 1) % outline.length];
    return y0 > y !== y1 > y && x < x0 + ((y - y0) * (x1 - x0)) / (y1 - y0) ? !within : within;
  }, false);

/** A case. In a drawing it is one body with its through holes, and the recesses of its front are lines on it. */
export function flatCase({ mat, wide, thick, outline, skin = SKIN, edge = 0.3, through = [], open = through, front = {}, back = {}, weight = 1.6 }: Flat): Piece[] {
  const h = thick / 2;
  // what goes through the floor of a recess is no hole of the skin that the recess is cut out of
  const cuts = ({ outline: edgeOf = outline, holes = [] }: Side) => {
    const boxes = holes.map((points) => [Math.min(...points.map(([x]) => x)), Math.max(...points.map(([x]) => x)), Math.min(...points.map(([, y]) => y)), Math.max(...points.map(([, y]) => y))]);
    return [...through.filter((points) => points.every(([x, y]) => inside(edgeOf, x, y)) && !boxes.some(([x0, x1, y0, y1]) => points.every(([x, y]) => x > x0 && x < x1 && y > y0 && y < y1))), ...holes];
  };
  // a hole that reaches the edge of its skin would be filled in part: such a recess is a dent in the outline of the skin
  for (const { outline: edgeOf = outline, holes = [] } of [front, back])
    for (const [x, y] of holes.flat()) if (!inside(edgeOf, x, y)) throw new Error(`a hole of a flat case reaches its edge at ${x}, ${y}`);
  const mesh = mergeGeometries([
    layer(outline, -h + skin, h - skin, through),
    layer(front.outline ?? outline, h - skin, h, cuts(front), [0, edge]),
    layer(back.outline ?? outline, -h, -h + skin, cuts(back), [edge, 0]),
  ]);
  const at = place(-wide / 2, 0, 0);
  return [
    solid(mat, mesh, at, { weight, line: layer(outline, -h, h, open) }),
    ...[...(front.outline ? [front.outline] : []), ...(front.holes ?? [])].map((points) => sheet(mat, points, place(-wide / 2, 0, h), { only: "drawing", weight: 0.6 })),
  ];
}

/** A flat part lying on a side of the case, its outline as it is seen from the front: from `low` to `high` over that side's face. */
export const onSide = (mat: Material, wide: number, thick: number, side: 1 | -1, outline: readonly Point[], low: number, high: number, holes: readonly (readonly Point[])[] = [], weight = 0.7): Piece => {
  const [a, b] = side > 0 ? [thick / 2 + low, thick / 2 + high] : [-thick / 2 - high, -thick / 2 - low];
  const edge = Math.min(0.12, (high - low) / 2);
  const at = place(-wide / 2, 0, 0);
  return side > 0
    ? solid(mat, layer(outline, a, b, holes, [0, edge]), at, { weight, line: sheet(mat, outline, place(0, 0, b), { holes }).mesh.translate(0, 0, b) })
    : solid(mat, layer(outline, a, b, holes, [edge, 0]), at, { only: "mesh", weight: 0 });
};

/** Lays a label with its middle at (x, y) from the lower left corner on the floor of its recess, `low` under the face, its inks as much closer together as `thin` says. In a drawing the face has no recess, and the label lies on it. */
export const laid = (wide: number, x: number, y: number, face: number, low = SKIN, thin = 0.5): Laying => (pieces) =>
  pieces.map((piece: Solid) => ({ ...piece, mesh: piece.mesh.clone().scale(1, 1, thin).translate(0, 0, 0.06 - low), line: (piece.line ?? piece.mesh).clone().translate(0, 0, 0.08), at: place(x - wide / 2, y, face) }));
