import type { QnapRow } from "../../qnap-rows.ts";
import type { Material } from "../kit.ts";
import { atDepth, circle, inset, type Piece, place, type Point, pushed, roundRect, sheet, skin, solid, type SolidOptions, surface } from "../solid.ts";
import { letter } from "./controllers.ts";
import { scale } from "./nas-face.ts";

export const fine = { only: "mesh", weight: 0 } as const;
export type Frame = ReturnType<typeof place>;
export const shift = (at: Frame, x = 0, y = 0, z = 0, turn = 0) => at.clone().multiply(place(x, y, z, 0, 0, turn));
export const offset = (points: readonly Point[], x: number, y: number): Point[] => points.map(([u, v]) => [x + u, y + v]);

export function face(row: QnapRow, back: boolean, frame: Frame) {
  const s = scale(back ? row.rear : row.front, row.size[0], row.size[2]);
  return {
    ...s, frame,
    at: ([x, y]: Point, z = 0, turn = 0) => shift(frame, s.x(x), s.y(y), z, turn),
  };
}
export type Face = ReturnType<typeof face>;

export function label(at: Frame, word: string, height: number, ink: Material = "grey-shade") {
  return letter(ink, word, height, height * 0.13, at, { ...fine, step: height * 0.88 });
}

// The openings a socket's own collar covers: a wall round one is never seen.
const collared = new WeakSet<Point[]>();

/** Openings in thin sheet metal, cut without walls of their own. */
export const shallow = new WeakSet<Point[]>();

// A face with a bevel and turned-in edges. Only the outside and the larger openings need ink.
export function panel(mat: Material, outline: Point[], holes: Point[][], depth: number, edge: number, at: Frame, ink: Point[][] = []): Piece[] {
  const rim = inset(outline, edge);
  const sides = (p: Point[], q: Point[], end: number) => {
    const loop = (points: Point[], z: number) => atDepth([...points, points[0]], z);
    return surface([loop(p, end), loop(p, -edge), loop(q, 0)], 50);
  };
  return [
    solid(mat, sides(outline, rim, -depth), at, { line: skin([atDepth(outline, -depth), atDepth(rim, 0)], 35, [false, false]), weight: 0.8 }),
    sheet(mat, rim, at, { holes, lift: 0, line: sheet(mat, rim, at, { holes: ink, lift: 0 }).mesh, weight: 0.7 }),
    ...holes.filter((p) => !collared.has(p) && !shallow.has(p)).map((p) => {
      const loop = [...p, p[0]];
      return solid(mat, surface([atDepth(loop, 0), atDepth(loop, -depth)], 55), at, fine);
    }),
  ];
}

export interface Cutouts {
  holes: Point[][];
  pieces: Piece[];
}
export const cuts = (): Cutouts => ({ holes: [], pieces: [] });

// The collar meets the actual cut in the panel. The dark wall continues behind it to the back of the socket.
export function socket(c: Cutouts, at: Frame, centre: Point, mouth: Point[], depth: number, rim: Material, width = 0.5, turn = 0, more: SolidOptions = {}) {
  const outer = inset(mouth, -width);
  const [x, y] = centre;
  const hole = offset(turn ? outer.map(([u, v]): Point => turn > 0 ? [-v, u] : [v, -u]) : outer, x, y);
  collared.add(hole);
  c.holes.push(hole);
  const f = shift(at, x, y, 0, turn);
  const inside = inset(mouth, 0.16);
  const loop = (p: Point[], z: number) => atDepth([...p, p[0]], z);
  c.pieces.push(
    sheet(rim, outer, f, { holes: [mouth], lift: 0, weight: 0.5, ...more }),
    solid("plastic-black", surface([loop(mouth, 0), loop(inside, -0.3), loop(inside, -depth)], 40), f, { ...fine, ...more }),
    sheet("hole", inside, shift(f, 0, 0, -depth), { lift: 0, ...fine, ...more }),
  );
  return f;
}

export function usb(c: Cutouts, at: Frame, centre: Point, upright: boolean, tongue: Material, more: SolidOptions = {}) {
  const f = socket(c, at, centre, roundRect(12.6, 5.3, 0.65, 1), 11, "steel", 0.4, upright ? 90 : 0, more);
  c.pieces.push(pushed(tongue, roundRect(11.3, 1.7, 0.36, 1), 9.9, 0.32, shift(f, 0, 1.35, -11), { weight: 0.25, ...more }, 1));
  for (const x of [-3.6, -1.2, 1.2, 3.6]) {
    c.pieces.push(sheet("gold", roundRect(0.9, 5, 0.2, 1), shift(f, x, 0.5, -4.2).multiply(place(0, 0, 0, 90)), { ...fine, ...more }));
  }
}

export function screw(c: Cutouts, s: Face, p: Point, stud = false, r = stud ? 2.15 : 2.85, drive?: "slot" | "cross", finish: Material = "steel") {
  const f = socket(c, s.frame, [s.x(p[0]), s.y(p[1])], circle(r, drive ? 10 : 8), 1.7, "steel", 0.28, 0, drive ? fine : {});
  if (stud) return;
  const cross: Point[] = [[0.4, -1.55], [0.4, -0.4], [1.55, -0.4], [1.55, 0.4], [0.4, 0.4], [0.4, 1.55],
    [-0.4, 1.55], [-0.4, 0.4], [-1.55, 0.4], [-1.55, -0.4], [-0.4, -0.4], [-0.4, -1.55]];
  const head = circle(r - 0.38, drive ? 10 : 8);
  const slot = drive === "slot" ? roundRect(r * 1.49, 0.85, 0.2, 1) : cross.map(([x, y]): Point => [x * r / 2.85, y * r / 2.85]);
  if (drive) {
    c.pieces.push(sheet(finish, head, shift(f, 0, 0, -0.55, drive === "slot" ? -25 : 0), { holes: [slot], ...fine }));
    return;
  }
  c.pieces.push(sheet("steel", head, shift(f, 0, 0, -0.6), { holes: [slot], ...fine }));
}
