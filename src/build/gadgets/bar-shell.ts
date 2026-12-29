import type { Material } from "../kit.ts";
import { circle, facing, inset, type Piece, place, type Point, roundRect, sheet, solid } from "../solid.ts";
import { body, eased } from "./pocket-parts.ts";
import type { Candybar } from "./candybar.ts";
import { middle, type PhoneKey } from "./phone-parts.ts";

export interface Mould {
  compact?: boolean;
  rise?: number;
  back?: number;
  well?: number;
  shoulder?: number;
  travel?: number;
  vents?: readonly Point[][];
  /** A socket on the foot, or a contact strip with a row of pins. */
  ports?: readonly (readonly [x: number, z: number, width: number, height?: number, pins?: number])[];
}

export const faceOf = (row: Candybar) => row.size[1] / 2 - (row.mould?.rise ?? 1.15);
export const rearOf = (row: Candybar) => -row.size[1] / 2 + (row.mould?.back ?? 0);

interface Panel {
  mat: Material;
  points: Point[];
  high: number;
}

/** The rim and the floor of each opening belong to the same panel. */
export function barShell(
  row: Candybar, outline: Point[], panels: readonly Panel[], stand: (x: number, y: number) => number,
  keys: readonly PhoneKey[], glass: Point[] | undefined, vents: readonly Point[][],
): Piece[] {
  const face = faceOf(row);
  const rear = rearOf(row);
  const [front, back] = row.round ?? [1.7, 2.4];
  const seam = (face + rear) / 2;
  const well = row.mould?.well ?? 0.16;
  const steps = row.mould?.compact ? 2 : 3;
  const pieces: Piece[] = [
    body(row.rear ?? row.shell, outline, rear, seam - 0.17, { back, front: 0.34, steps }, place(), { weight: 1.15 }),
    body("rubber", inset(outline, 0.42), seam - 0.21, seam + 0.21, {}, place(), { only: "mesh" }),
  ];
  const cuts = [
    ...keys.map((key) => inset(key.outline, -well)),
    ...(glass ? [inset(glass, -0.22)] : []),
    ...vents,
  ].map((points) => ({ points, z: stand(...middle(points)) }));
  for (const { mat, points, high } of [{ mat: row.shell, points: outline, high: 0 }, ...panels]) {
    const top = face + high;
    const floor = high ? face - 0.04 : seam + 0.17;
    const holes = cuts.filter((cut) => cut.z === top).map((cut) => cut.points);
    const edge = high ? Math.min(0.32, high * 0.8) : front;
    const how = { front: edge, back: high ? 0 : 0.34, steps: high ? 2 : steps };
    const base = high ? floor : top - 0.56;
    const mesh = eased(points, floor, top, { ...how, holes });
    pieces.push(solid(mat, mesh, place(), {
      weight: high ? 0.6 : 1.3, plain: !!high, tint: !!high,
      line: eased(points, floor, top),
    }));
    for (const hole of holes) pieces.push(sheet("hole", hole, place(0, 0, base), { lift: 0, only: "mesh" }));
  }
  for (const [x, z, width, height, pins] of row.mould?.ports ?? []) {
    const at = facing.bottom(x, 0, z);
    if (!height) {
      pieces.push(sheet("hole", circle(width / 2, 16), at, { weight: 0.45 }));
      continue;
    }
    const mouth = roundRect(width, height, Math.min(0.65, height * 0.35), 3);
    pieces.push(sheet("hole", mouth, at, { weight: 0.45 }));
    if (pins) for (let i = 0; i < pins; i++) {
      const dx = (i - (pins - 1) / 2) * (width - 2) / pins;
      pieces.push(sheet("gold", roundRect(0.42, height * 0.54, 0.09, 1), facing.bottom(x + dx, -0.09, z), { only: "mesh" }));
    }
  }
  return pieces;
}

export function glassOf(points: Point[], z: number, mat: Material): Piece {
  return sheet(mat, points, place(0, 0, z), { weight: 0.45, tint: true, lift: 0 });
}

