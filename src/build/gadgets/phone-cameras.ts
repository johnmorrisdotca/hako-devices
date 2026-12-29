import type { Material } from "../kit.ts";
import { bar, circle, dots, facing, grid, moveAll, type Piece, place, type Point, pushed, roundRect, sheet, stud } from "../solid.ts";
import { body } from "./pocket-parts.ts";
import { band, curved } from "./phone-parts.ts";

const detail = { only: "mesh", plain: true } as const;
const rim = { weight: 0.45, plain: true, tint: true } as const;

// The rear coordinates run right as seen from behind, up from the foot.
const behind = (rear: number, pieces: Piece[]) => moveAll(facing.back(0, 0, rear), pieces);

function lens(x: number, y: number, z: number, r: number, metal: Material): Piece[] {
  const frame = place(x, y, z);
  return [
    body(metal, circle(r, 24), 0, 0.56, { holes: [circle(r * 0.81, 20)], front: 0.26, steps: 2 }, frame, rim),
    stud("plastic-black", r * 0.82, 0.22, 0.1, frame, detail, 20),
    stud("alu-dark", r * 0.62, 0.24, 0.1, frame, detail, 18),
    stud("black-glass", r * 0.5, 0.29, 0.13, frame, rim, 16),
    stud("glass-navy", r * 0.31, 0.32, 0.14, frame, detail, 12),
    sheet("player-glass", circle(r * 0.16, 12), place(x, y, z + 0.34), detail),
  ];
}

function lamp(x: number, y: number, z: number, long: number, wide: number, twin: boolean): Piece[] {
  return [
    bar("plastic-black", wide + 0.6, long + 0.6, 0.42, 0.2, place(x, y, z + 0.1), detail, 1),
    bar("player-mirror", wide, long, 0.63, 0.3, place(x, y, z + 0.23), rim, 1),
    bar("glass-frost", wide - 0.4, long - 0.5, 0.3, 0.14, place(x, y, z + 0.53), detail, 1),
    ...[-1, 1].map((s) => stud(twin ? "glass-cream" : "glass-frost", wide * 0.34, 0.16, 0.07, place(x, y + s * long * 0.2, z + 0.63), detail, 12)),
  ];
}

export function silverBack(rear: number): Piece[] {
  const arc: Point[] = [[-10.3, 86.3], [-7.1, 88.9], [-3, 90.5], [1.5, 90.9], [6.1, 89.6]];
  return behind(rear, [
    pushed("alu-dark", roundRect(42.2, 64.6, 5.2, 3), 0.32, 0.15, place(0, 34.7, -0.1), detail, 1),
    pushed("player-silver", roundRect(41.7, 64.1, 5, 3), 0.52, 0.25, place(0, 34.7, -0.08), rim, 2),
    stud("plastic-char", 17.2, 0.57, 0.25, place(0, 76, -0.04), rim, 32),
    stud("steel", 13.5, 0.49, 0.23, place(0, 76, 0.48), rim, 28),
    pushed("hole", band(arc, 1.35), 0.2, 0.09, place(0, 0, 0.44), detail),
    bar("player-mirror", 6.6, 6, 0.82, 0.38, place(0, 68, 1.19), rim, 1),
    bar("player-silver-shade", 5.4, 4.7, 0.32, 0.15, place(0, 67.6, 1.51), detail, 1),
    ...lens(0, 76, 0.96, 7.3, "player-mirror"),
    stud("alu-dark", 3.2, 0.58, 0.23, place(-15.5, 74.4, 0.47), detail, 16),
    stud("player-key", 2.85, 0.53, 0.23, place(-15.5, 74.4, 0.6), rim, 16),
    sheet("hole", [[-16, 74], [-15, 74], [-15, 75], [-16, 75]], place(0, 0, 1.12), detail),
    stud("player-mirror", 4.1, 0.95, 0.32, place(14.2, 72.1, 0.44), rim, 20),
    stud("glass-gold", 2.6, 0.44, 0.19, place(14.2, 72.1, 1.23), detail, 16),
    stud("glass-cream", 1.6, 0.34, 0.13, place(14.2, 72.1, 1.52), detail, 14),
  ]);
}

export function slidingBack(rear: number, pale: boolean): Piece[] {
  const housing = pale ? "player-white" : "plastic-char";
  return behind(rear, [
    pushed(housing, roundRect(41.6, 51, 4.6, 3), 0.52, 0.25, place(0, 28, -0.1), rim, 2),
    bar("plastic-black", 37.6, 26, 0.73, 0.35, place(0, 74, 0.21), rim, 1),
    bar(housing, 36.8, 24.9, 0.6, 0.28, place(0, 74, 0.51), detail, 1),
    ...[-1, 1].map((s) => bar("alu-dark", 33.2, 0.9, 0.42, 0.19, place(1, 74 + s * 11.3, 0.89), detail, 1)),
    ...lens(-7, 74, 0.78, 6.6, "steel"),
    ...lamp(19.5, 74, 0, 12.5, 3.1, true),
    dots("hole", 0.45, grid(9, 3, 1.6, 1.6, { stagger: true }), place(0, 92, 0), { seg: 7, only: "mesh" }),
  ]);
}

export function slidingCover(rear: number, pale: boolean): Piece[] {
  return behind(rear, [
    bar(pale ? "shell-orange" : "shell-graphite", 16.8, 25.5, 1.22, 0.58, place(-7, 74, 2.03), rim, 1),
    bar("player-mirror", 1.1, 14, 0.58, 0.27, place(0.1, 74, 2.55), detail, 1),
    ...[-1, 1].map((s) => bar("plastic-char", 15.8, 0.78, 0.64, 0.3, place(-7, 74 + s * 11.2, 1.29), detail, 1)),
  ]);
}

export function flashBack(rear: number): Piece[] {
  return behind(rear, [
    pushed("plastic-charcoal", roundRect(42.3, 43, 3.5, 3), 0.46, 0.22, place(0, 24, -0.11), rim, 2),
    bar("plastic-black", 31, 46, 0.5, 0.24, place(0, 69, 0.15), detail, 1),
    bar("plastic-charcoal", 29.8, 45.2, 0.64, 0.3, place(0, 69, 0.35), rim, 1),
    ...[47.8, 90.2].map((y) => bar("plastic-black", 32.4, 1.3, 0.54, 0.23, place(0, y, 0.65), detail, 1)),
    bar("plastic-black", 19.3, 27.2, 0.54, 0.25, place(2.7, 71, 0.62), detail, 1),
    ...lens(4.5, 76.5, 0.85, 7.2, "player-mirror"),
    stud("player-mirror", 3.25, 0.43, 0.2, place(7.3, 62.2, 0.79), rim, 18),
    stud("glass-bronze", 1, 0.38, 0.18, place(1.1, 61.4, 0.81), detail, 12),
    ...lamp(17.3, 71.2, 0, 19.5, 3.7, false),
    stud("plastic-char", 3.35, 0.42, 0.18, place(17.3, 86.5, -0.04), rim, 16),
    sheet("hole", circle(0.65, 10), place(17.3, 86.5, 0.38), detail),
    dots("hole", 0.62, grid(9, 6, 1.78, 1.83), place(3.2, 97.5, 0), { seg: 8, only: "mesh" }),
  ]);
}

export function flashCover(rear: number): Piece[] {
  const outline = curved([[-7.9, 51], [-7.1, 48], [-4.5, 47.2], [9, 47.2], [11.7, 48], [12.4, 51], [12.4, 86.9], [11.7, 90], [9, 90.8], [-4.5, 90.8], [-7.1, 90], [-7.9, 86.9]], 16);
  return behind(rear, [
    body("plastic-graphite", outline, 1.55, 2.9, { front: 0.64, back: 0.33, steps: 2 }, place(), rim),
    bar("player-mirror", 1.4, 24, 0.78, 0.36, place(11.6, 69, 2.68), rim, 1),
    ...[47.8, 90.2].map((y) => bar("alu-dark", 18, 0.85, 0.75, 0.32, place(2.3, y, 1.31), detail, 1)),
  ]);
}

export function musicBack(rear: number): Piece[] {
  const panel = curved([[20.5, 55], [20.5, 55], [16, 50], [6.7, 48], [-3, 50.5], [-10.7, 57.8], [-13.2, 68], [-10.7, 78], [-3, 85.4], [6.7, 87.8], [16, 85.7], [20.5, 81], [20.5, 81]], 15);
  const seam = band([[-20.4, 37.3], [-14, 32.6], [-6, 28.7], [3, 26.7], [12, 27.2], [20.4, 29.6]], 0.42);
  return behind(rear, [
    pushed("plastic-black", seam, 0.21, 0.09, place(0, 0, -0.06), rim),
    body("plastic-gloss", panel, -0.1, 0.78, { front: 0.36, steps: 2 }, place(), rim),
    ...lens(6.7, 68, 0.75, 7.8, "shell-space-grey"),
    ...lamp(17.3, 68, 0.76, 15.3, 4, true),
    ...[60.4, 68, 75.6].flatMap((y) => [
      stud("plastic-grey", 2.9, 0.43, 0.2, place(-6, y, 0.64), rim, 16),
      dots("hole", 0.36, grid(5, 5, 1.07, 0.93, { stagger: true, keep: (x, dy) => x * x + dy * dy < 5.5 }), place(-6, y, 1.07), { seg: 6, only: "mesh" }),
    ]),
    stud("shell-orange", 3.45, 0.7, 0.32, place(-6.2, 83.2, 0.58), rim, 18),
  ]);
}
