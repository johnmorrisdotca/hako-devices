// The memory card that is a small console: a screen, a direction pad, four buttons, and a plug under a cap that comes off. Traced from straight-on photographs with the cap on and off. Its back has no photograph and is plain; how thick it is comes from its size.
import type { Material } from "../kit.ts";
import type { Lay } from "../placing.ts";
import { circle, facing, type Gadget, inset, type Piece, type Point, place, pushed, roundRect, sheet, type Solid, solid, stud } from "../solid.ts";
import { arms, button, letter, roundCross } from "./controllers.ts";
import { layer, plate } from "./flat-shell.ts";
import { seam } from "./parts.ts";

/** How thick the case is: with the keys on it, 16 mm. */
const T = 14.4;
const HALF = 23.5;
/** Where the cap meets the body: how high it is at the sides, and how much higher in the middle. */
const [NECK, BOW] = [68, 4.4];
/** A bow between two seams, from the right to the left: `rise` higher in the middle than at `y`. */
const bow = (y: number, rise: number, half = 18, count = 16): Point[] =>
  Array.from({ length: count + 1 }, (_, k): Point => {
    const x = half - (2 * half * k) / count;
    return [x, y + rise * (1 - (x / half) ** 2)];
  });
/** A slab with its middle at x = 0, from the back to the front, both rims eased in steps. */
const slab = (mat: Material, outline: readonly Point[], edge: number, weight = 1.6): Solid[] => {
  const h = T / 2;
  return [solid(mat, layer(outline, -h, h, [], [edge, edge]), place(), { weight, line: layer(outline, -h, h) })];
};
/** A round dent for a finger that lies half on the cap and half on the body: the part of it inside y0 to y1. */
const dent = (keep: (y: number, x: number) => boolean): Point[] => circle(4.7, 48, 0, 72.4).filter(([x, y]) => keep(y, x));
const neck = (x: number) => NECK + BOW * (1 - (x / 18) ** 2);

/** The cap, its own foot at `down`: two walls and a rim, hollow, so that the plug has room in it. */
function capPieces(down: number): Piece[] {
  const h = T / 2;
  const mat: Material = "unit-white";
  const top: Point[] = [[23.2, 73.8], [22.6, 75.6], [21.2, 76.5], [18.4, 76.7], [18, 76.3], ...bow(76.3, 3.7).slice(1, -1), [-18, 76.3], [-18.4, 76.7], [-21.2, 76.5], [-22.6, 75.6], [-23.2, 73.8]];
  const foot = [...bow(NECK + 0.15, BOW)].reverse();
  const face: Point[] = [[23.3, NECK + 0.15], ...top, [-23.3, NECK + 0.15], ...foot];
  const rim: Point[] = [[23.3, NECK + 0.15], ...top, [-23.3, NECK + 0.15], [-22, NECK + 0.15], [-21.8, 74.6], [-20.6, 75.4], [-17.6, 75.6], [-15.4, 76.9], [15.4, 76.9], [17.6, 75.6], [20.6, 75.4], [21.8, 74.6], [22, NECK + 0.15]];
  const at = place(0, -down, 0);
  const upper = dent((y, x) => y > neck(x) + 0.2);
  const line = solid(mat, layer(face, -h, h), at).mesh;
  return [
    solid(mat, layer(face, h - 1.3, h, [], [0, 1.1]), at, { weight: 1.6, line }),
    solid(mat, layer(face, -h, -h + 1.3, [], [1.1, 0]), at, { weight: 0, only: "mesh" }),
    solid(mat, layer(rim, -h + 1.25, h - 1.25), at, { weight: 0, only: "mesh" }),
    ...([1, -1] as const).map((side) => seam([[side * 18, neck(18) + 0.4], [side * 18, 76.2]], 0.3, place(0, -down, h), { mat: "unit-shade", weight: 0.4 })),
    sheet("unit-shade", upper, place(0, -down, h), { weight: 0.4, lift: 0.02 }),
  ];
}

/** The unit as it stands, its cap on. `bare`, it is in a slot of the controller: its cap is off, and a drawing shows only its screen, which is all that the controller's window lets through. */
export function memoryUnit(bare = false): Gadget {
  const h = T / 2;
  const mat: Material = "unit-white";
  const front = (x: number, y: number, out = 0) => facing.front(x, y, h + out);
  const side: Point[] = [[22.3, 5.5], [HALF, 7.6], [HALF, NECK]];
  const lower = Array.from({ length: 19 }, (_, k): Point => [-22.3 + (44.6 * k) / 18, 5.5 * ((-22.3 + (44.6 * k) / 18) / 22.3) ** 2]);
  const outline: Point[] = [...lower.slice(0, -1), ...side, ...bow(NECK, BOW), ...side.map(([x, y]): Point => [-x, y]).reverse().slice(0, 2)];
  const glass = roundRect(29, 25.3, 0.9, 3);
  const ring = roundRect(30.6, 26.9, 1.2, 3);
  // what the cap covers: a step of the case, and two dark plugs side by side with their contacts behind a slot
  const step: Point[] = [[22.6, NECK - 1], [22.6, 71.4], [22, 72.2], [-22, 72.2], [-22.6, 71.4], [-22.6, NECK - 1]];
  const plugs = ([1, -1] as const).flatMap((s): Piece[] => [
    solid("plug-grey", layer(s > 0 ? plate(0.45, 72, 14.8, 76.4, 0.4, 2) : plate(-14.8, 72, -0.45, 76.4, 0.4, 2), -4, 4, [], [0.3, 0.3]), place(), { weight: 1 }),
    sheet("hole", roundRect(12.2, 2.6, 0.3, 1), facing.top(s * 7.6, 76.4, 0), { weight: 0.4, lift: 0.02 }),
    ...Array.from({ length: 7 }, (_, k) => sheet("gold", roundRect(0.9, 1.3, 0, 1), facing.top(s * 7.6 + (k - 3) * 1.6, 76.4, 0.4), { only: "mesh", weight: 0, lift: 0.04 })),
  ]);
  const cap = (bare ? [] : capPieces(0)).map((piece): Piece => (piece.is === "solid" ? { ...piece, gives: "cap" } : piece));
  const [px, py] = [-11.7, 18.4];
  const hidden = (piece: Piece): Piece => (bare && piece.is === "solid" && piece.mat !== "unit-glass" ? { ...piece, only: "mesh" } : piece);
  return {
    pieces: [
      ...plugs,
      solid(mat, layer(step, -6.4, 6.4, [], [0.6, 0.6]), place(), { weight: 0.8 }),
      ...slab(mat, outline, 1.1),
      solid("unit-shade", layer(inset(outline, -0.03), -0.1, 0.1), place(), { only: "mesh", weight: 0 }),
      ...([1, -1] as const).map((s) => seam([[s * 18, 3.8], [s * 18, NECK - 0.2]], 0.35, front(0, 0), { mat: "unit-shade", weight: 0.4 })),
      ...([1, -1] as const).map((s) => seam([[s * 18, 3.8], [s * 18, NECK - 0.2]], 0.35, facing.back(0, 0, -h), { mat: "unit-shade", weight: 0, only: "mesh" })),
      sheet("unit-shade", dent((y, x) => y < neck(x) - 0.2), front(0, 0), { weight: 0.4, lift: 0.02 }),
      sheet("unit-shade", ring, front(0, 43.3), { weight: 0.4, lift: 0.02 }),
      sheet("hole", inset(ring, 0.4), front(0, 43.3), { weight: 0, lift: 0.04, only: "mesh" }),
      sheet("unit-glass", glass, front(0, 43.3), { weight: 0.5, lift: 0.06 }),
      // the pad is a round plate with a cross standing on it
      sheet("hole", circle(6.9, 36), front(px, py), { weight: 0.4, lift: 0.03 }),
      stud("unit-key-shade", 6.4, 1, 0.4, front(px, py), { weight: 0.7, press: arms(0.7) }, 36),
      pushed("unit-key", roundCross(12.4, 5, 0.9), 1.6, 0.5, front(px, py), { weight: 0.6, press: arms(0.7) }),
      sheet("unit-white", circle(0.4, 12), front(px, py, 1.6), { weight: 0, lift: 0.03, only: "mesh", press: arms(0.7) }),
      ...button("a", 1, "unit-key", 3.1, 1.5, front(4.9, 15.5), { dome: 0.25, edge: 0.5 }),
      ...button("b", 1, "unit-key", 3.1, 1.5, front(15, 16.9), { dome: 0.25, edge: 0.5 }),
      ...button("sleep", 0.7, "unit-key", 1.6, 1, front(1.3, 23.3), { dome: 0.15, edge: 0.35 }),
      ...button("mode", 0.7, "unit-key", 1.6, 1, front(8.8, 23.3), { dome: 0.15, edge: 0.35 }),
      letter("card-ash-shade", "A", 2, 0.35, front(3.8, 9.4)),
      letter("card-ash-shade", "B", 2, 0.35, front(13.9, 10.8)),
      ...cap,
    ].map(hidden),
    prints: [{ id: "front", at: [0, 62, h], turn: [0, 0, 0], w: 26, h: 5 }],
  };
}

/** The cap on its own, standing on its open edge. */
export const memoryUnitCap = (): Gadget => ({ pieces: capPieces(NECK + 0.15) });

export const VMU: Readonly<Record<string, (lay?: Lay) => Gadget>> = {
  "dreamcast-vmu": (lay) => memoryUnit(lay?.sunk !== undefined),
  "dreamcast-vmu-cap": () => memoryUnitCap(),
};
