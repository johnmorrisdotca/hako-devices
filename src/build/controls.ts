// The parts game controllers share, as pieces for build/desk.ts: a round button, a direction pad, a thumb stick and the end of a cord. Each stands on the height `y` of the face it is on; on a
// leaning face give the face's `frame`, and x, y and z are then that frame's.
import type * as THREE from "three";
import { onFace, type Piece } from "./desk.ts";
import type { Material, Vec3 } from "./kit.ts";

/** A round button `r` wide that stands `rise` out of its face, its top domed by `dome` (a negative `dome` is a dish). */
export const roundButton = (mat: Material, x: number, z: number, y: number, r: number, { rise = 2.4, dome = 0.7, frame }: { rise?: number; dome?: number; frame?: THREE.Matrix4 } = {}): Piece => ({
  is: "turned",
  mat,
  x,
  z,
  frame,
  points: [
    [0, y - 2],
    [r, y - 2],
    [r, y + rise - Math.abs(dome) - 0.4],
    [r - 0.5, y + rise - Math.max(dome, 0)],
    [r * 0.6, y + rise - Math.max(dome, 0) * 0.36 + Math.min(dome, 0) * 0.64],
    [0, y + rise + Math.min(dome, 0)],
  ],
  seg: r > 8 ? 32 : 20,
  sides: r > 8 ? 20 : 12,
  fine: true,
  rims: [y + rise - Math.max(dome, 0)],
});

/** A direction pad: a cross `span` across with arms `wide`, standing `rise` out of its face, and the dimple in its middle. */
export const directionPad = (mat: Material, x: number, z: number, y: number, { span = 24, wide = 8, rise = 3.5, frame }: { span?: number; wide?: number; rise?: number; frame?: THREE.Matrix4 } = {}): Piece[] => [
  { is: "block", mat, x, z, w: span, d: wide, y0: y - 1.5, y1: y + rise, fine: true, frame },
  { is: "block", mat, x, z, w: wide, d: span, y0: y - 1.5, y1: y + rise, fine: true, frame },
  onFace("top", y + rise, frame).round("dark", x, z, wide * 0.5, { mat }),
];

/** A thumb stick: its stem, and a cap `cap` wide with a dished top `rise` over the face. */
export const thumbStick = (x: number, z: number, y: number, { cap = 9, stem = 4.5, rise = 12, capMat = "rubber-grey", stemMat = "rubber-grey", frame }: { cap?: number; stem?: number; rise?: number; capMat?: Material; stemMat?: Material; frame?: THREE.Matrix4 } = {}): Piece[] => [
  {
    is: "turned",
    mat: stemMat,
    x,
    z,
    frame,
    points: [
      [0, y - 1],
      [stem + 1.6, y - 1],
      [stem, y + 1.6],
      [stem, y + rise - 3],
      [0, y + rise - 3],
    ],
    seg: 16,
    sides: 12,
    fine: true,
  },
  {
    is: "turned",
    mat: capMat,
    x,
    z,
    frame,
    points: [
      [0, y + rise - 4.6],
      [cap * 0.7, y + rise - 4.6],
      [cap, y + rise - 3],
      [cap, y + rise - 1],
      [cap - 0.9, y + rise],
      [cap * 0.6, y + rise - 0.5],
      [0, y + rise - 1.1],
    ],
    seg: 28,
    sides: 14,
    fine: true,
    rims: [y + rise],
  },
];

/** The end of a cord: a short clean piece from where it leaves the body to `to`, sagging a little, and the thicker sleeve it leaves through. */
export const cordEnd = (from: Vec3, to: Vec3, { r = 2.2, mat = "wire-black" }: { r?: number; mat?: Material } = {}): Piece[] => {
  const along = (t: number, sag: number): Vec3 => [from[0] + (to[0] - from[0]) * t, from[1] + (to[1] - from[1]) * t - sag, from[2] + (to[2] - from[2]) * t];
  return [
    { is: "tube", mat, points: [from, along(0.22, 0)], r: r * 1.7 },
    { is: "tube", mat, points: [from, along(0.3, 0), along(0.65, r), to], r },
  ];
};
