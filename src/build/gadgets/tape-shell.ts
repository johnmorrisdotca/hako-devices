// What the tape cassettes share: hubs with their teeth, the tape through a window, a label with a hole in it, and the cases of video tapes with a lid along the upper edge. Everything is given from the lower left corner as it is seen from the front, and stands with its middle at 0.
import * as THREE from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import type { Material } from "../kit.ts";
import { circle, type Piece, type Point, place, sheet, type Solid, solid } from "../solid.ts";
import { type Flat, flatCase, laid, layer, mirrored, plate } from "./flat-shell.ts";
import type { Laying } from "./label-art.ts";

/** What of an outline is inside another that bulges nowhere inwards, both anticlockwise. */
export const cutTo = (points: readonly Point[], window: readonly Point[]): Point[] =>
  window.reduce<Point[]>((kept, [x0, y0], i) => {
    const [x1, y1] = window[(i + 1) % window.length];
    const side = ([x, y]: Point) => (x1 - x0) * (y - y0) - (y1 - y0) * (x - x0);
    return kept.flatMap((a, k): Point[] => {
      const b = kept[(k + 1) % kept.length];
      const [s, t] = [side(a), side(b)];
      const cross: Point[] = s > 0 !== t > 0 && Math.abs(s - t) > 1e-9 ? [[a[0] + ((b[0] - a[0]) * s) / (s - t), a[1] + ((b[1] - a[1]) * s) / (s - t)]] : [];
      return s > 0 ? [a, ...cross] : cross;
    });
  }, [...points]);

/** The opening of a hub: round, with teeth that reach `deep` into it, each `wide` across. */
export function toothed(x: number, y: number, r: number, deep: number, count: number, wide: number, from = 90): Point[] {
  const half = Math.asin(wide / 2 / r);
  const arc = count > 8 ? 1 : 4;
  return Array.from({ length: count }, (_, k) => ((from + (360 * k) / count) * Math.PI) / 180).flatMap((a): Point[] => {
    const at = (t: number, q: number): Point => [x + q * Math.cos(t), y + q * Math.sin(t)];
    const inner = Math.asin(wide / 2 / (r - deep));
    const next = a + (2 * Math.PI) / count - half;
    return [at(a - half, r), at(a - inner, r - deep), at(a + inner, r - deep), ...Array.from({ length: arc }, (_, i) => at(a + half + ((next - a - half) * i) / arc, r))];
  });
}

/** A hub that can be seen through: a ring round its opening, `deep` to each side of the middle of a case with its face at h. */
export const hub = (mat: Material, wide: number, h: number, x: number, y: number, r: number, opening: readonly Point[], deep: number): Solid =>
  solid(mat, layer(circle(r, 40, x, y), -deep, deep, [opening], [0.15, 0.15]), place(-wide / 2, 0, 0), { weight: 0.6, line: sheet(mat, circle(r, 40, x, y), place(), { holes: [opening], lift: 0 }).mesh.translate(0, 0, h + 0.03) });

/** What lies behind a window in the face of a case, from the back to the front, on the floor `low` under the face, and the clear pane over it. */
export function behindPane(wide: number, h: number, low: number, window: readonly Point[], floor: Material, seen: readonly { mat: Material; of: readonly Point[] }[], pane: Material = "clear"): Piece[] {
  const at = place(-wide / 2, 0, 0);
  const step = Math.min(0.06, (low - 0.3) / (seen.length + 2));
  const shown = [{ mat: floor, of: window }, ...seen.map(({ mat, of }) => ({ mat, of: cutTo(of, window) }))].filter(({ of }) => of.length > 2);
  return [
    ...shown.map(({ mat, of }, i) => solid(mat, sheet(mat, of, place(), { lift: 0 }).mesh.translate(0, 0, h - low + step * (i + 1)), at, { weight: 0.5, line: sheet(mat, of, place(), { lift: 0 }).mesh.translate(0, 0, h + 0.02 * (i + 1)) })),
    sheet(pane, window, place(-wide / 2, 0, h - 0.15), { lift: 0, only: "mesh", weight: 0 }),
  ];
}

/** Flat things on the back of a case, given as they are seen from the front. */
export const onBack = (wide: number, h: number, mat: Material, points: readonly Point[], out = 0.02): Solid => sheet(mat, mirrored(points, wide), place(wide / 2, 0, -h, 0, 180, 0), { only: "mesh", lift: out, weight: 0 });
/** A well in the back with a hub in it, not seen through: its white face, the teeth and the hole. */
export const well = (wide: number, h: number, low: number, x: number, y: number, r: number, open: readonly Point[], mat: Material = "plastic-white"): Piece[] => [
  onBack(wide, h, mat, circle(r, 40, x, y), 0.05 - low),
  onBack(wide, h, "hole", open, 0.1 - low),
];

/** Lays a label like `laid`, with a hole in its paper, given from the middle of the label. */
export const laidRound = (wide: number, x: number, y: number, h: number, low: number, paper: readonly Point[], holes: readonly (readonly Point[])[]): Laying => ([base, ...inks]) =>
  laid(wide, x, y, h, low)([{ ...base, mesh: sheet(base.mat, paper, place(), { lift: 0, holes }).mesh, line: undefined }, ...inks]);

/** A shape seen from the side, [towards the viewer, up], from x0 to x1. */
export function sideways(points: readonly Point[], x0: number, x1: number): THREE.BufferGeometry {
  const turned = points.map(([z, y]): Point => [-z, y]);
  const area = turned.reduce((sum, [x, y], i) => sum + x * turned[(i + 1) % turned.length][1] - turned[(i + 1) % turned.length][0] * y, 0);
  return layer(area > 0 ? turned : turned.reverse(), x0, x1, [], [0.2, 0.2]).rotateY(Math.PI / 2);
}

export interface Lidded extends Omit<Flat, "outline"> {
  high: number;
  /** The round of its two lower corners. */
  r: number;
  shade: Material;
  lidMat?: Material;
  /** How far the lid comes down over the face, and its two cheeks down the sides, and how thick the cheeks are. */
  band: number;
  cheek: number;
  side: number;
  /** How deep the room behind the lid is, and how wide the block at each end of it. */
  mouth: number;
  post: number;
  /** What is cut out of the back along the lid: [from, to, how deep]. */
  gaps?: readonly (readonly [number, number, number])[];
}
/** A case with a lid along its upper edge that swings up over the face, and the tape across the room behind it. */
export function liddedCase({ high: H, r, shade, lidMat, band, cheek, side, mouth, post, gaps = [], ...flat }: Lidded): { pieces: Piece[]; lid: Piece[] } {
  const { mat, wide: W, thick } = flat;
  const h = thick / 2;
  const [wall, top] = [1.4, H - 1.5];
  const at = place(-W / 2, 0, 0);
  const [step, low] = [H - cheek - 0.4, H - mouth];
  const [L, R] = [side + 0.2, W - side - 0.2];
  const corner = plate(0, 0, W, 9, [r, 0, 0, r], 4).filter(([, y]) => y < 9);
  const [right, left] = [corner.filter(([x]) => x > W / 2), corner.filter(([x]) => x < W / 2)];
  const below = (y: number): Point[] => [...right, [W, step], [R, step], [R, y], [L, y], [L, step], [0, step], ...left];
  const back = gaps.reduce<Point[]>((points, [x0, x1, deep]) => [...points, [x1, top], [x1, top - deep], [x0, top - deep], [x0, top]], []);
  const [body, ...lines] = flatCase({ ...flat, outline: below(low) }) as Solid[];
  const pieces: Piece[] = [
    { ...body, line: layer(below(H - band - 0.2), -h, h) },
    ...lines,
    solid(mat, mergeGeometries([
      layer([[L, low], [R, low], [R, H - band - 0.2], [L, H - band - 0.2]], h - wall, h),
      layer([[L, low], [R, low], [R, top], ...back, [L, top]], -h, wall - h),
      ...[[L, L + post], [R - post, R]].map(([x0, x1]) => layer([[x0, low], [x1, low], [x1, top], [x0, top]], wall - h, h - wall)),
    ]), at, { only: "mesh", weight: 0 }),
    solid(shade, layer([[L + post, low], [R - post, low], [R - post, low + 0.1], [L + post, low + 0.1]], wall - h, h - wall), at, { only: "mesh", weight: 0 }),
    // the tape across the room, a little under the lid
    solid("tape-brown", layer([[L + post, top - 1.4], [R - post, top - 1.4], [R - post, top - 1.2], [L + post, top - 1.2]], wall - h + 0.9, h - wall - 0.9), at, { only: "mesh", weight: 0 }),
  ];
  const q = Math.min(6, h);
  const [cz, cy] = [h - q, H - cheek + q];
  const arc = Array.from({ length: 9 }, (_, k): Point => [cz + q * Math.cos(-(Math.PI * k) / 8), cy + q * Math.sin(-(Math.PI * k) / 8)]);
  const sideOf: Point[] = [[h, H], [h, cy], ...arc.slice(1), [cz - q, H - Math.min(cheek - q, band)], [-h, H - Math.min(cheek - 8, band * 0.7)], [-h, H]];
  const lid: Piece[] = [
    solid(lidMat ?? mat, mergeGeometries([sideways([[h, H - band], [h, H - 0.5], [h - 0.5, H], [0.5 - h, H], [-h, H - 0.5], [-h, H - 1.4], [h - 1.4, H - 1.4], [h - 1.4, H - band]], 0, W), sideways(sideOf, 0, side), sideways(sideOf, W - side, W)]), at, { weight: 1.2 }),
  ];
  return { pieces, lid };
}
