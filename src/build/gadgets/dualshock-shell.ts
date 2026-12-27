// A wireless pad in millimetres, face up and the player towards +Z. The
// curves run around the right grip and up the inside to the bridge.
import * as THREE from "three";
import type { Vec3 } from "../kit.ts";
import { swell } from "../shell.ts";
import { type Gadget, moveAll, type Piece, place, type Point, solid, surface } from "../solid.ts";
import { chain, cut, mended, outlineOf, type Post, posts, type Ring, type Shell, within, worked } from "./controller-shell.ts";
import { curveAt, ease, part } from "./controllers-gamecube.ts";
import { detail } from "./playstation-controls.ts";

export type Side = -1 | 1;
export const sides = [-1, 1] as const;
export const fade = (v: number) => ease(part(v));
type Curve = Parameters<typeof posts>[0];

interface Pad {
  plan: Curve;
  rim: Shell;
  top: Shell;
  bottom: Shell;
  roll: Shell;
  splitDrawing?: boolean;
  // The trigger wells are open at the far edge and underneath.
  well?: readonly [number, number, number, number];
  tip?: (x: number) => number;
}

function outline(plan: Curve, step: number, turn: number) {
  const half = posts(plan, step, turn);
  const back = half.slice(1, -1).reverse().map(({ at: [x, z], way: [dx, dz] }): Post =>
    ({ at: [-x, z], way: [-dx, dz] }));
  return [...half, ...back];
}

const rings: readonly Ring[] = [
  [0, 0, 1], [0.45, 0.07, 1], [1.7, 0.17, 1], [4.3, 0.31, 1], [8.2, 0.52, 1], [13, 0.79, 1],
];

/** Cut the upper skin along a slanted join. The dark strip and the dull
 * grip end share the same vertices all the way down to the side seam. */
function gripEnds(plan: Point[][], tip: (x: number) => number) {
  const shift = (parts: Point[][], sign: number) =>
    parts.map((face) => face.map(([x, z]): Point => [x, z + sign * tip(x)]));
  const [upper, ends] = cut(shift(plan, -1), 1, 0);
  const [seam, tips] = cut(ends, 1, 0.5);
  return { upper: shift(upper, 1), seam: shift(seam, 1), tips: shift(tips, 1) };
}

/** Give both skins the same points at the seam. The underside turns further
 * under the grips than it does at the flat bridge. */
export function shell(pad: Pad) {
  const edge = outline(pad.plan, pad.tip ? 5 : 4, 12);
  const inside = within(outlineOf(edge));
  const height = (face: Shell, radius: Shell): Shell => (x, z, d = inside(x, z)) => {
    const rim = pad.rim(x, z);
    return rim + (face(x, z) - rim) * swell(d, radius(x, z));
  };
  const top = height(pad.top, pad.roll);
  const under = height(pad.bottom, (x, z) => 9 + 7 * fade((Math.abs(x) - 32) / 15) * fade((z + 28) / 26));
  const body = worked(edge);
  const plan = body.flat(rings, 6);
  const ends = pad.tip && gripEnds(plan, pad.tip);
  body.lift(ends?.upper ?? plan, top, 1);
  const crown = body.done();
  const pieces: Piece[] = [solid("plastic-black", crown, place(), detail)];
  if (ends) {
    body.lift(ends.seam, top, 1);
    pieces.push(solid("hole", body.done(), place(), detail));
    body.lift(ends.tips, top, 1);
    pieces.push(solid("matte-black", body.done(), place(), detail));
  }
  if (!pad.well) {
    body.lift(plan, under, -1);
    pieces.push(solid("matte-black", body.done(), place(), detail));
  } else {
    const [inner, outer, end, depth] = pad.well;
    const roof: Shell = (x, z, d = inside(x, z)) =>
      Math.min(pad.rim(x, z), under(x, z, d) + depth * part(d / 1.5));
    const [far, near] = cut(plan, 1, end);
    const [left, rest] = cut(far, 0, -inner);
    const [middle, right] = cut(rest, 0, inner);
    const [outsideL, wellL] = cut(left, 0, -outer);
    const [wellR, outsideR] = cut(right, 0, outer);
    const corners = sides.flatMap((s): Point[] => [[s * inner, end], [s * outer, end]]);
    const belly = mended([...near, ...middle, ...outsideL, ...outsideR], corners);
    body.lift(belly, under, -1);
    const base = body.done();
    for (const [s, well] of [[-1, wellL], [1, wellR]] as const) {
      body.lift(well, roof, -1);
      for (const x of [inner, outer]) {
        const edge = (parts: Point[][]) => chain(parts, 0, s * x, -100, end);
        body.wall(edge(belly), under, edge(well), roof, [x === inner ? s : -s, 0]);
      }
      const span = (parts: Point[][]) => chain(parts, 1, end, s < 0 ? -outer : inner, s < 0 ? -inner : outer);
      body.wall(span(belly), under, span(well), roof, [0, -1]);
    }
    pieces.push(solid("matte-black", base, place(), detail), solid("hole", body.done(), place(), detail));
  }
  // Keep the long rounded edge smooth in the drawing and omit the buried
  // well walls. A coarser skin follows the same height functions.
  const sketch = worked(outline(pad.plan, pad.tip ? 4 : 5.5, pad.tip ? 8 : 14));
  const coarse = sketch.flat(pad.tip ? [[0, 0, 1], [1, 0.1, 1], [5, 0.4, 1], [10, 0.7, 1]] : [[0, 0, 1], [3, 0.25, 1], [9, 0.68, 1]], 10);
  sketch.lift(coarse, top, 1);
  // A steep inner grip can hide part of the underside from the drawing's
  // camera. Paint the top over that edge so it cannot leave a stray stroke.
  const upper = pad.splitDrawing || pad.tip ? sketch.done() : undefined;
  sketch.lift(coarse, under, -1);
  pieces.push(
    solid("plastic-black", sketch.done(), place(), { only: "drawing", weight: pad.tip ? 0 : upper ? 0.9 : 1.4, crease: 180 }),
    ...(upper ? [solid("plastic-black", upper, place(), { only: "drawing", weight: pad.tip ? 1.4 : 1.3, crease: 180 })] : []),
  );
  // A narrow dark join runs around the rim. It is broken by each shoulder.
  const strip = (offset: number) => [...edge, edge[0]].map(({ at: [x, z], way: [dx, dz] }): Vec3 =>
    [x - 0.08 * dx, pad.rim(x, z) + offset, z - 0.08 * dz]);
  pieces.push(solid("hole", surface([strip(0.22), strip(-0.22)]), place(), detail));
  return { pieces, top, under };
}

/** The pad rests on the lower triggers and the back of each grip. Find the
 * supporting line in profile and turn the entire assembly onto it. */
export function onTable(pieces: Piece[]): Gadget {
  const profile = new Map<number, Point>();
  const p = new THREE.Vector3();
  for (const piece of pieces) {
    if (piece.is !== "solid" || piece.only === "drawing") continue;
    const points = piece.mesh.getAttribute("position");
    for (let i = 0; i < points.count; i++) {
      p.fromBufferAttribute(points, i).applyMatrix4(piece.at);
      const slot = Math.round(2 * p.z);
      if (p.y < (profile.get(slot)?.[1] ?? Infinity)) profile.set(slot, [p.z, p.y]);
    }
  }
  const base: Point[] = [];
  for (const point of [...profile.values()].sort(([a], [b]) => a - b)) {
    while (base.length > 1) {
      const [a, b] = base.slice(-2);
      if ((b[0] - a[0]) * (point[1] - b[1]) > (b[1] - a[1]) * (point[0] - b[0])) break;
      base.pop();
    }
    base.push(point);
  }
  const index = base.findIndex(([z]) => z > 0);
  const [[z0, y0], [z1, y1]] = base.slice(index - 1, index + 1);
  const angle = Math.atan2(y1 - y0, z1 - z0);
  const lift = z0 * Math.sin(angle) - y0 * Math.cos(angle);
  return { pieces: moveAll(place(0, lift, 0, angle * 180 / Math.PI), pieces) };
}

/** A smooth profile along the grip, blending into the shorter middle. */
export const blend = (middle: readonly Point[], grip: readonly Point[], start: number, span: number): Shell =>
  (x, z) => {
    const level = curveAt(middle, Math.min(z, middle[middle.length - 1][0] - 0.001));
    return level + (curveAt(grip, Math.min(z, grip[grip.length - 1][0] - 0.001)) - level) * fade((Math.abs(x) - start) / span);
  };
