import type { Material, Vec3 } from "../kit.ts";
import type { PadKey } from "./pad.ts";

export type MarkKind = "screen" | "lcd" | "dark" | "panel" | "slot" | "key" | "light";

export interface Mark {
  face: "front" | "top" | "back";
  kind: MarkKind;
  /** Across the machine from its middle. */
  x: number;
  /** Up the front from the desk, or along the top from its middle towards the viewer. */
  y: number;
  w: number;
  h: number;
  /** A round mark: `w` is its diameter. */
  round?: boolean;
  /** A mark in a material of its own. The kind still decides the drawing. */
  material?: Material;
  /** How far the mark stands out from its face, so one mark can sit on another. */
  out?: number;
  /** A block of marks, centred on (x, y). */
  cols?: number;
  rows?: number;
  gap?: number;
  /** How far the middle of a row sits below its ends, so the row smiles. */
  bow?: number;
}

export interface MachineSpec {
  size: readonly [number, number, number];
  body: Material;
  corner: number;
  marks: readonly Mark[];
  /** A rod rising from the top. The length is a drawing, not a measured axis. */
  antenna?: number;
  /** Not one block: its own shape, in its size. */
  shape?: "headphones" | "headset" | "can" | "dynatac" | "flip" | "shell";
  /** Hinge, up from the desk, on the open phone the marks were measured on. */
  hinge?: number;
  /** How far the lid leans back from upright. 20 degrees is open at about 160. */
  lean?: number;
  /** Thickness of the lower half. The size's depth is the closed phone. */
  half?: number;
  /** Thickness of the lid, when it is not the same as the lower half. */
  lidThick?: number;
  /** A thicker lip at the bottom, this tall. */
  chin?: number;
  /** On a phone that folds: how wide that lip is, how much thicker than the half and how round its corners, when the flap above is narrower than it. */
  lip?: readonly [wide: number, deeper: number, round: number];
  /** How wide the two halves are, when the lip is wider. */
  halves?: number;
  /** How far each side tucks in at the middle, for a waisted shell. */
  waist?: number;
  /** The word printed on the lid: how tall its capitals are and how far right of the middle it stands. */
  word?: readonly [string, number, number, Material];
  /** The keys on the front, which can be pressed. */
  pad?: readonly PadKey[];
}

/** Points along the band over the head of a pair of headphones, or round the back of a headset. */
export function bandPoints(shape: "headphones" | "headset", w: number, d: number, h: number): Vec3[] {
  const points: Vec3[] = [];
  for (let i = 0; i <= 16; i++) {
    const t = (Math.PI * i) / 16;
    if (shape === "headphones") points.push([(w / 2 - 17) * Math.cos(t), 100 + (h - 100 - 6) * Math.sin(t), 0]);
    else points.push([(w / 2 - 6) * Math.cos(t), h / 2, -d / 6 - (d / 3 + d / 6 - 6) * Math.sin(t)]);
  }
  return points;
}

export const front = (kind: MarkKind, x: number, y: number, w: number, h: number, more: Partial<Mark> = {}): Mark => ({ face: "front", kind, x, y, w, h, ...more });
export const back = (kind: MarkKind, x: number, y: number, w: number, h: number, more: Partial<Mark> = {}): Mark => ({ face: "back", kind, x, y, w, h, ...more });
export const top = (kind: MarkKind, x: number, y: number, w: number, h: number, more: Partial<Mark> = {}): Mark => ({ face: "top", kind, x, y, w, h, ...more });
