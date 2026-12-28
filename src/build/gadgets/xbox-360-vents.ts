// The two exhaust fans sit behind a split perforated rear panel. The
// end grilles are grey, and the broad white faces have narrow vent strips.
import { bar, circle, dots, facing, grid, type Piece, place, type Point, roundRect, sheet } from "../solid.ts";
import { base, left, mesh, right, top } from "./xbox-360-case.ts";

// Small apertures are two triangles each. Their corners sit on the
// diagonals of the rows and the two faces share the same spacing.
function holes(mat: "hole" | "console-grey", radius: number, rows: Point[][], at: ReturnType<typeof place>): Piece[] {
  const r = radius * 0.86;
  return rows.flatMap(row => row.map(([x, y]) => sheet(mat, [[x - r, y - r], [x + r, y - r], [x + r, y + r], [x - r, y + r]], at, mesh)));
}

export function vents(): Piece[] {
  const sides: Piece[] = [];
  for (const x of [left + 17, right - 17]) {
    for (const up of [true, false]) {
      const y = up ? top : base;
      if (up) sides.push(dots("console-grey", 1.8, grid(2, 9, 8, 20.5), facing.top(x, y(x), -2), { only: "drawing" }));
      for (let i = -2; i <= 2; i++) {
        const a = x + i * 3.8;
        const at = up ? facing.top(a, y(a), -2) : facing.bottom(a, y(a), -2);
        const row = grid(1, 25, 0, 7.5, { keep: (_, z) => up || Math.abs(z) < 70 || i < 0 });
        sides.push(...holes("console-grey", 1.35, row, at));
      }
    }
  }
  const rear = facing.back(27, 42, -129);
  const exhaust = [-40, 40].map(x => sheet("console-silver", circle(32, 24, x), rear, { ...mesh, lift: 0.025 }));
  const end = facing.right(right, 42, -3);
  const grille = roundRect(239, 74, 11, 4);
  const blank = facing.left(left, 42, 86.6);
  return [
    ...sides, ...exhaust,
    ...[-1, 1].flatMap(side => holes("hole", 2.05, grid(20, 4, 7.5, 6, { stagger: true }),
      rear.clone().multiply(place(0, side * 15, 0.06)))),
    sheet("pad-ash", grille, end, { weight: 0.5, lift: 0.09, tint: true, colour: "#596373" }),
    dots("hole", 2.6, grid(19, 6, 11.8, 11.5, { stagger: true }), facing.right(right + 0.4, 42, -3), { only: "drawing" }),
    ...holes("hole", 1.9, grid(29, 9, 7.8, 7.6, { stagger: true, keep: (x, y) => Math.abs(x) < 85 || Math.abs(y) < 21 }),
      end.clone().multiply(place(0, 0, 0.1))),
    ...[-1, 1].flatMap(i => [-1, 1].map(j =>
      bar("pad-dove", 17, 7, 1.4, 0, facing.right(right - 0.7, 42 + 26 * i, -3 + 93 * j), mesh, 1))),
    sheet("pad-ash", roundRect(36.8, 74, 8, 4), blank, { ...mesh, lift: 0.09 }),
    ...holes("hole", 1.5, grid(6, 11, 5.3, 6, { stagger: true, keep: (x, y) => Math.abs(x) < 12 || Math.abs(y) < 25 }), blank.clone().multiply(place(0, 0, 0.1))),
    ...holes("hole", 1.4, grid(14, 11, 5.7, 6, { stagger: true, keep: (x, y) =>
      (Math.abs(x - 12) > 16 || Math.abs(y + 18) > 9) && (x < 14 || Math.abs(y) > 17) }),
      facing.left(left - 0.39, 42, 27)),
  ];
}
