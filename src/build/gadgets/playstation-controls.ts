// Handheld controls shared by the two front faces. Button travel is estimated.
import { filleted } from "../forms.ts";
import type { Material } from "../kit.ts";
import { circle, facing, inset, type Piece, place, type Point, pushed, roundRect, sheet, skin, solid, atDepth, turned } from "../solid.ts";
import { button, letter } from "./controllers.ts";
import { shapeKeys } from "./controllers-sony.ts";
import { seam } from "./parts.ts";
import { earphones } from "../bore.ts";

export const detail = { weight: 0, only: "mesh" } as const;
type Frame = ReturnType<typeof place>;
const dark = "plastic-gloss";

export function directions(at: Frame, scale: number): Piece[] {
  const key = filleted([[3.8, 10, 1.3], [-3.8, 10, 1.3], [-3.8, 5.9, 1], [0, 2.2, 0.6], [3.8, 5.9, 1]], 2)
    .map(([x, y]): Point => [x * scale, y * scale]);
  return ["up", "left", "down", "right"].flatMap((name, i) => {
    const frame = at.clone().multiply(place(0, 0, 0, 0, 0, i * 90));
    const press = { names: [name], travel: 0.75 };
    return [
      sheet("hole", inset(key, -0.4), frame, detail),
      pushed(dark, key, 1.75, 0.6, frame, { weight: 0.55, press, plain: true }, 2),
      seam([[-1.1, 7.3], [0, 8.6], [1.1, 7.3]], 0.35, frame.clone().multiply(place(0, 0, 1.82)), { mat: "console-silver", ...detail, press }),
    ];
  });
}

export function actions(at: Frame, distance: number, radius: number, ink?: Material): Piece[] {
  return shapeKeys(dark, at, distance, radius, 1.8, true, ink).map((piece) => {
    if (piece.is !== "solid" || !piece.press) return piece;
    const press = { ...piece.press, travel: 0.8 };
    if (!piece.tint) return { ...piece, press, weight: 0.55, plain: true };
    const scale = radius / 5;
    return { ...piece, press, mesh: piece.mesh.clone().scale(scale, scale, 1), weight: 0 };
  });
}

export function oval(name: string, at: Frame, w: number, h: number, word?: string): Piece[] {
  const key = roundRect(w, h, h / 2 - 0.1, 3);
  const press = { names: [name], travel: 0.5 };
  return [
    sheet("hole", inset(key, -0.45), at, detail),
    pushed(dark, key, 1, 0.4, at, { weight: 0.45, press, plain: true }, 1),
    ...(word ? [letter("console-silver", word, 1.45, 0.21, at.clone().multiply(place(0, 0, 1.05)), { ...detail, press, step: 1.22 })] : []),
  ];
}

export function shoulders(centre: number, height: number, depth: number, width: number, mat: Material): Piece[] {
  return [-1, 1].flatMap((side) => {
    const frame = facing.top(side * centre, height, depth);
    const press = { names: [side < 0 ? "l" : "r"], travel: 0.5 };
    const profile = roundRect(width, 7.2, 3, 4);
    const body = skin([atDepth(profile, -2), atDepth(profile, 0.7), atDepth(inset(profile, 0.6), 1.6)], 40);
    return [
      sheet("hole", inset(profile, -0.45), frame, detail),
      solid(mat, body, frame, { weight: 0.7, press, plain: true }),
    ];
  });
}

export function stick(at: Frame): Piece[] {
  const turn = at.clone().multiply(place(0, 0, 0, 90));
  return [
    sheet("hole", circle(8.4, 28), at, { weight: 0.6 }),
    turned("stick-steel", [[8.2, 0], [7.7, 0.65], [7, 0.65], [6.8, 0]], turn, detail, 28),
    turned("plastic-black", [[6.8, 0.15], [5.5, 1], [3.3, 1.4], [3.3, 3.8], [5.6, 4.3]], turn, detail, 24),
    turned("rubber", [[5.6, 4.1], [6.2, 4.6], [6.2, 5.7], [5.8, 6.2], [5, 6.3], [3, 6.1], [0.2, 6]], turn, { weight: 0.55, plain: true }, 28, 16),
  ];
}

export function socket(at: Frame, width: number, height: number): Piece[] {
  return [
    sheet("steel", roundRect(width + 1.2, height + 1, 0.6, 2), at, { weight: 0.5 }),
    sheet("hole", roundRect(width, height, 0.35, 1), at, { weight: 0.35, lift: 0.15 }),
    sheet("console-slate", roundRect(width - 2, 0.9, 0.2, 1), at, { ...detail, lift: 0.22 }),
  ];
}

export function jack(at: Frame): Piece[] {
  return [
    sheet("steel", circle(3.1, 20), at, { weight: 0.45 }),
    earphones(sheet("hole", circle(2.1, 20), at, { weight: 0.3, lift: 0.12 })),
  ];
}

export function topKey(name: string, at: Frame): Piece[] {
  return button(name, 0.55, "steel", 2.35, 0.9, at, { edge: 0.3, seg: 14 });
}
