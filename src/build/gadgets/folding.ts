// The telephones that fold or slide: two halves, each drawn by the bar builder (candybar.ts) from its own photograph, and one of them moving. How it moves is phone-moving.ts.
import { type DeviceState, openOf } from "../../moving.ts";
import { CLEAR, type Fold, foldPart, foldPlan, isHinged } from "../../phone-moving.ts";
import { doorOf, type Doored } from "../doors.ts";
import type { Material } from "../kit.ts";
import { circle, moveAll, type Piece, place, type Point, pushed, roundRect, sheet, turned } from "../solid.ts";
import { type Candybar, candybar } from "./candybar.ts";
import { oval } from "./phone-parts.ts";

/** One half, measured like a bar; its depth and height come from the fold. */
export type Half = Omit<Candybar, "size">;

export interface Folding {
  /** The widths of the two halves, in millimetres: one figure when they are alike. */
  wide: number | readonly [base: number, part: number];
  /** The half that stays. A flip's is measured with the phone open, its own foot and top. */
  base: Half;
  /** The half that moves, as it looks from the side the keys are on: a flip's inside, a slider's front. A communicator's is its outside, with the telephone's keys. */
  part: Half;
  /** The barrel of the hinge, in pieces: each a material and where it begins and ends across, in millimetres from the middle. */
  hinge?: readonly (readonly [mat: Material, from: number, to: number])[];
  /** What the face that is outside when shut carries: the back of a flip's lid, or the front of a slider. */
  outer?: Face;
  /** What the back of a sliding half carries, seen from behind once it is up: a camera, a mirror, a light. */
  under?: Face;
}

/** A face as a straight photograph of the shut phone shows it: the pixel of its middle line, of the top and foot of the lid, and the lid's width. */
export interface Face {
  from: readonly [middle: number, top: number, foot: number, wide: number];
  /** Flat covers and windows, one over the other in the order given: a material, a box and the radius of its corners, in pixels. */
  plates?: readonly (readonly [mat: Material, x0: number, y0: number, x1: number, y1: number, r: number])[];
  /** A lens in its ring, and a light: the middle and the radius. */
  camera?: readonly [x: number, y: number, r: number];
  flash?: readonly [x: number, y: number, r: number];
}

/** The features of an outer face on the shut lid, which spans `low` to `high` and stands at `z`. */
export function outside(face: Face, wide: number, low: number, high: number, z: number): Piece[] {
  const [mid, top, foot, broad] = face.from;
  const [across, up] = [wide / broad, (high - low) / (foot - top)];
  const spot = (x: number, y: number): [number, number] => [(x - mid) * across, high - (y - top) * up];
  let at = z - 0.05;
  const out: Piece[] = (face.plates ?? []).map(([mat, x0, y0, x1, y1, r]) => {
    const [x, y] = spot((x0 + x1) / 2, (y0 + y1) / 2);
    const plate = pushed(mat, roundRect((x1 - x0) * across, (y1 - y0) * up, r * across, 6), 0.2, 0.08, place(x, y, at), { weight: 0.55, plain: true, tint: true }, 2);
    at += 0.12;
    return plate;
  });
  if (face.camera) {
    const [x, y] = spot(face.camera[0], face.camera[1]);
    const r = face.camera[2] * across;
    out.push(turned("case-silver", [[0.1, 0], [r * 1.35, 0], [r * 1.3, 0.5], [r * 1.05, 0.55], [r, 0.3], [0.1, 0.3]], place(x, y, at, 90), { weight: 0.6, plain: true }, 24, 18));
    out.push(sheet("black-glass", oval(0, 0, r, r, 20), place(x, y, at + 0.34), { weight: 0.3, lift: 0.04 }), sheet("lens-grey", oval(0, 0, r * 0.4, r * 0.4, 10), place(x, y, at + 0.4), { weight: 0, only: "mesh" }));
  }
  if (face.flash) {
    const [x, y] = spot(face.flash[0], face.flash[1]);
    const r = face.flash[2] * across;
    out.push(pushed("pale-glass", oval(0, 0, r, r, 16), 0.3, 0.1, place(x, y, at), { weight: 0.4, plain: true, tint: true }, 2));
  }
  return out;
}

/** The outline round some points that has no hollows, anticlockwise. */
function hull(points: readonly Point[]): Point[] {
  const turns = (o: Point, a: Point, b: Point): number => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
  const side = (from: readonly Point[]): Point[] => {
    const out: Point[] = [];
    for (const p of from) {
      while (out.length > 1 && turns(out[out.length - 2], out[out.length - 1], p) <= 0) out.pop();
      out.push(p);
    }
    return out.slice(0, -1);
  };
  const sorted = [...points].sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  return [...side(sorted), ...side([...sorted].reverse())];
}

/** A knuckle of the hinge from `from` to `to` across: the barrel round the axis at (z, y), and the neck that fills it down into its half, from `back` to `front` in depth. */
function knuckle(mat: Material, [from, to]: readonly [number, number], [z, y, r]: readonly [number, number, number], [back, front, foot]: readonly [number, number, number]): Piece {
  const profile = hull([...circle(r, 28, z, y), [back, foot], [front, foot]]);
  return pushed(mat, profile, to - from, 0.7, place(to, 0, 0, 0, -90), { weight: 1.2 }, 2);
}

/** A bar of this size whose keys stand on a face at `z`. Its body is `thick`, behind that face. */
function half(row: Half, wide: number, thick: number, tall: number, y: number, z: number): Piece[] {
  const depth = thick + 1.15;
  return moveAll(place(0, y, z - (depth / 2 - 1.15)), candybar({ ...row, ...(row.numbers && { numbers: { ...row.numbers, fine: true } }), size: [wide, depth, tall] }).pieces);
}

export function folding(key: string, fold: Fold, row: Folding, state?: DeviceState): Doored {
  const [wide, own] = typeof row.wide === "number" ? [row.wide, row.wide] : row.wide;
  const name = foldPart(fold);
  const shut = openOf(state, name) === 0;
  const { face } = foldPlan(fold);
  const hinged = isHinged(fold);
  // the body that stays: up to the barrel on a hinge, the whole height under a slide
  const tall = hinged ? fold.h - 2 * fold.barrel - 0.2 : fold.h;
  const base = half(row.base, wide, fold.d - CLEAR - (hinged ? fold.lid : fold.part), tall, 0, face);
  // keys under a shut half are left out of the drawing, which would otherwise paint them and then paint over them
  const [low, high] = hinged ? [tall - fold.tall, tall] : [fold.from, fold.from + fold.tall];
  const covered = (piece: Piece): Piece => {
    if (!shut || piece.is !== "solid" || !piece.press) return piece;
    const y = piece.at.elements[13];
    return y > low + 2 && y < high - 2 ? { ...piece, only: "mesh" } : piece;
  };
  let body = base.map(covered);
  let part: Piece[];
  if (hinged) {
    const [y, z] = [fold.h - fold.barrel, face + CLEAR / 2];
    const r = fold.barrel;
    // each knuckle grows out of its half: the outer ones out of the half that stays, the middle one out of the lid
    const knuckles = (row.hinge ?? [[row.base.shell, -wide * 0.3, wide * 0.3] as const]).map(([mat, from, to]) => {
      const lids = from < 0 && to > 0;
      const [back, front] = lids ? [face + CLEAR + 0.05, face + CLEAR + fold.lid - 0.4] : [0.4 - fold.d / 2, face - 0.05];
      return { lids, piece: knuckle(mat, [from, to], [z, y, r], [back, front, tall - 1.8]) };
    });
    body = [...body, ...knuckles.filter(({ lids }) => !lids).map(({ piece }) => piece)];
    // drawn open and flat above the hinge, then turned down about it to where it shuts
    const flat = half({ ...row.part, blind: true }, own, fold.lid, fold.tall, y + fold.barrel + 0.2, face);
    part = [...moveAll(place(0, y, z).multiply(place(0, 0, 0, 180)).multiply(place(0, -y, -z)), flat), ...knuckles.filter(({ lids }) => lids).map(({ piece }) => piece)];
    if (row.outer) part = [...part, ...outside(row.outer, own, low, high, face + CLEAR + fold.lid)];
  } else {
    part = half({ ...row.part, blind: true }, own, fold.part, fold.tall, fold.from, face + CLEAR + fold.part);
    if (row.outer) part = [...part, ...outside(row.outer, own, low, high, face + CLEAR + fold.part)];
    // turned about the upright, so that its photograph's left is the phone's right
    if (row.under) part = [...part, ...moveAll(place(0, 0, face + CLEAR, 0, 180), outside(row.under, own, low, high, 0))];
  }
  if (hinged && fold.lies) {
    const lying = place(0, fold.d / 2, fold.h / 2, -90);
    body = moveAll(lying, body);
    part = moveAll(lying, part);
  }
  const door = doorOf(key, name, state, { pieces: part });
  return { pieces: body, doors: [{ ...door, pressed: state?.pressed ?? (state?.live ? [] : undefined) }] };
}
