import { roundButton } from "../buttons.ts";
import type { Material } from "../kit.ts";
import { circle, type Piece, place, type Press, sheet, solid, stud, turned } from "../solid.ts";
import { seam } from "./parts.ts";

type Frame = ReturnType<typeof place>;
interface StickStyle {
  rim: Material;
  well: Material;
  stem: Material;
  ring: Material;
  travel: number;
  segments: number;
  lip: number;
  capHeight: number;
  dish: number;
  rings: number[];
}

/** A stick in its eight-sided opening: the collar round the opening, the dark hollow, the ball it turns on, its stem and its cap. It leans towards the way it is pushed. */
export const stick = (name: string, mat: Material, at: Frame, collar: number, [ball, stem, cap, high]: readonly number[], rings: boolean, style?: StickStyle): Piece[] => {
  const press: Press = { names: ["up", "down", "left", "right"].map((way) => `${name}-${way}`), travel: style?.travel ?? 2.2 };
  const upright = at.clone().multiply(place(0, 0, 0, 90, 0, 0));
  const rim = style?.rim ?? "plastic-indigo";
  const well = style?.well ?? "hole";
  const core = style?.stem ?? mat;
  const lip = style?.lip ?? 1.6;
  const depth = style?.capHeight ?? 2.6;
  const segments = style?.segments ?? 24;
  const top = at.clone().multiply(place(0, 0, high - depth));
  return [
    turned(rim, [[collar + 2.6, 0], [collar + 1.4, lip], [collar, lip]], upright, { only: "mesh" }, 8, 8),
    sheet(well, circle(collar, 8), at, { weight: 0, lift: 0.1, only: "mesh" }),
    sheet(rim, circle(collar + 2.2, 8), at.clone().multiply(place(0, 0, lip)), { weight: 0.4, lift: 0, only: "drawing" }),
    sheet(well, circle(collar, 8), at.clone().multiply(place(0, 0, lip)), { weight: 0.4, lift: 0, only: "drawing" }),
    solid(mat, roundButton(cap, depth, { dome: style?.dish ?? (rings ? -0.5 : 0.6), edge: 1, seg: style?.segments }), top, { weight: 0.8, press, line: roundButton(cap, depth, { edge: 0.01, seg: style?.segments ?? 18 }) }),
    // the cap's underside, which shows when the stick leans
    sheet(mat, circle(cap, style?.segments ?? 28), top.clone().multiply(place(0, 0, 0, 180, 0, 0)), { weight: 0, lift: 0, only: "mesh", press }),
    turned(core, [[ball, 0.2], [ball * 0.86, 2], [stem + 1.2, 3.2], [stem, 4]], upright, { only: "mesh", press }, segments, 14),
    stud(core, stem, high - depth, 0, at, { weight: 0, only: "mesh", press }, style ? 10 : 14),
    ...(rings ? (style?.rings ?? [2.6, 4.6, 6.4]).map((r) => seam([...circle(r, 20), [r, 0]], 0.3, at.clone().multiply(place(0, 0, high - (style ? 0.2 : 0.35))), { mat: style?.ring ?? "pad-ash", weight: 0, only: "mesh", press })) : []),
  ];
};

