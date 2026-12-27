import { keyPlacements } from "../keys.ts";
import type { Material } from "../kit.ts";
import { circle, type Piece, place, type Press, pushed, roundRect, sheet, turned } from "../solid.ts";
import { stick } from "./controller-stick.ts";
import { button, letter } from "./controllers.ts";

export const fine = { weight: 0, only: "mesh" } as const;
export const sides = [-1, 1] as const;
type Frame = ReturnType<typeof place>;

// The cap, stem and ball turn about the same point below the opening.
// Each stick has four directions and a separate axial click.
export function thumb(at: Frame, side: string, stem: Material, radius: number, height: number): Piece[] {
  const press: Press = {
    names: ["up", "down", "left", "right"].map(way => side + "-" + way).concat(side + "3"),
    travel: 2.7, tilt: 0.22, click: 0.85,
  };
  const pivot = at.clone().multiply(place(0, 0, -1.5));
  const cup = at.clone().multiply(place(0, 0, 0, 90));
  const collar = radius + 3.6;
  const head = 3.9;
  const keys = stick(side, "rubber", at, collar, [collar - 1, 4.8, radius, height], false, {
    rim: "matte-black", well: "hole", stem, ring: "rubber", travel: 2.7, segments: 16,
    lip: 2.2, capHeight: head, dish: -0.46, rings: [],
  });
  const moving = keys.filter(piece => piece.is === "solid" && piece.press).map(piece =>
    piece.is === "solid" ? { ...piece, press } : piece);
  const cap = moving[0];
  if (cap.is === "solid") {
    cap.mesh.translate(0, 0, height - head + 1.5);
    cap.at = pivot;
    cap.line = turned("rubber", [[4.8, 1.5], [4.8, height - head + 1.5], [radius, height - head + 1.5], [radius, height + 1.5]], place(), {}, 16, 16).mesh.rotateX(Math.PI / 2);
    cap.plain = true;
  }
  return [
    turned("matte-black", [[collar + 3, 0], [collar + 2.5, 0.8], [collar + 1, 2.6], [collar, 3.2], [collar - 0.4, 3.2], [collar - 0.4, 0]], cup, fine, 20),
    sheet("hole", circle(collar, 26), at, { weight: 0.45 }),
    ...moving,
  ];
}

// The four caps form a diamond. The letter and the dome move together.
export function actions(at: Frame, pitch: number, radius: number, ink: readonly Material[]): Piece[] {
  const diameter = 2 * radius;
  const keys = keyPlacements({ u: diameter, rows: [
    { y: pitch, h: diameter, gap: 0, keys: [1] },
    { y: 0, h: diameter, gap: 2 * pitch - diameter, keys: [1, 1] },
    { y: -pitch, h: diameter, gap: 0, keys: [1] },
  ] });
  return keys.flatMap(({ x, y }, i) => {
    const name = ["y", "x", "b", "a"][i];
    const base = at.clone().multiply(place(x, y));
    const press = { names: [name], travel: 0.95 };
    return [
      ...button(name, press.travel, "plastic-gloss", radius, 2.3, base, { edge: 0.7, seg: 12, dome: 0.36, gap: 0.5 }),
      letter(ink[i], name.toUpperCase(), radius * 0.84, 0.48, base.clone().multiply(place(0, 0, 2.68)), { ...fine, press }),
    ];
  });
}

export function menu(at: Frame, name: string, width: number, height: number, travel = 0.6): Piece[] {
  const shape = roundRect(width, height, height * 0.47, 2);
  return [
    sheet("hole", roundRect(width + 1, height + 1, height / 2 + 0.3, 3), at, fine),
    pushed("plastic-char", shape, 1.2, 0.4, at, { weight: 0.45, press: { names: [name], travel } }, 1),
  ];
}
