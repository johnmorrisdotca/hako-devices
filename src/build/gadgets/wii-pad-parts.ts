// The RVL-004 and RVL-005 share the ball, stem and lip supported by their stick wells.
// As on the GameCube, the arm names are in the order of the four directions.
import { roundButton } from "../buttons.ts";
import type { Material } from "../kit.ts";
import { circle, type Piece, place, type Press, sheet, solid, stud, turned } from "../solid.ts";
import { seam } from "./parts.ts";

export const detail = { only: "mesh", weight: 0 } as const;
export const white = "console-white";
export const ivory = "plastic-white";

export function thumb(
  name: string,
  at: ReturnType<typeof place>,
  radius: number,
  high: number,
  octagonal = false,
  compact = false,
): Piece[] {
  const press: Press = { names: ["up", "down", "left", "right"].map((way) => `${name}-${way}`), travel: 1.65 };
  const collar = octagonal ? 8 : 24;
  const upright = at.clone().multiply(place(0, 0, 0, 90));
  const cap = at.clone().multiply(place(0, 0, high - 2.8));
  const mat: Material = "console-white";
  const segments = compact ? 14 : 22;
  return [
    sheet("pad-dove", circle(radius + (compact ? 3.4 : 2.1), collar), at, { weight: 0.55 }),
    turned(
      white,
      [
        [radius + (compact ? 3.4 : 2.1), 0],
        [radius + (compact ? 2.9 : 1.6), 0.6],
        [radius + 0.7, 0.5],
      ],
      upright,
      detail,
      collar,
    ),
    sheet("pad-ash", circle(radius + (compact ? 2.2 : 0.9), collar), at, { ...detail, lift: 0.1 }),
    solid(mat, roundButton(radius, 2.8, { dome: -0.28, edge: 1.15, seg: segments }), cap, {
      weight: 0.75,
      press,
      line: roundButton(radius, 2.8, { edge: 0.1, seg: compact ? 12 : 16 }),
    }),
    sheet(mat, circle(radius, compact ? 14 : 20), cap.clone().multiply(place(0, 0, 0, 180)), { ...detail, press, lift: 0 }),
    turned(
      ivory,
      [
        [radius + 0.35, -0.6],
        [radius, 0.7],
        [radius - 0.9, 2.4],
        [4.3, 3.9],
        [3.8, 4.8],
      ],
      upright,
      { ...detail, press },
      compact ? 12 : 20,
    ),
    stud(ivory, 3.7, high - 2.7, compact ? 0 : 0.25, at, { ...detail, press }, compact ? 10 : 14),
    seam([...circle(radius - 1.45, 20), [radius - 1.45, 0]], 0.33, at.clone().multiply(place(0, 0, high - 0.2)), {
      ...detail,
      press,
      mat: "pad-grey",
    }),
  ];
}
