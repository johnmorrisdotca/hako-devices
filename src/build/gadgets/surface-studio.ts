// The Surface Studio of 2016, which the 2 and the 2+ repeat outside: a thin 28-inch display on two chrome arms over a flat square base.
// Seen from the front only: the arms' run and the hinges are estimates, and the base's sockets are left off.
import type { Making } from "../doors.ts";
import { bar, lit, type Piece, place, sheet, circle, roundRect, stud } from "../solid.ts";

const plain = { weight: 0.55, plain: true };
const fine = { only: "mesh", weight: 0 } as const;

function studio(): { pieces: Piece[] } {
  const w = 637.3;
  const h = 438.9;
  const t = 12.5;
  const face = place(0, 48 + h / 2 * Math.cos(Math.PI / 36), -19, -5);
  const on = (x: number, y: number, z: number) => face.clone().multiply(place(x, y, z));
  const arm = Math.hypot(150, 86);
  return { pieces: [
    bar("shell-silver", w, h, t, 4, face, { weight: 1.5 }),
    sheet("black-glass", roundRect(w - 2.4, h - 2.4, 3, 3), on(0, 0, t / 2), { weight: 0.8, lift: 0.1 }),
    lit(592, 395, on(0, 0, t / 2 + 0.3), { radius: 1.5 }),
    sheet("hole", circle(2, 10), on(0, h / 2 - 11, t / 2), { ...fine, lift: 0.3 }),
    ...[-22, 22].map((x) => sheet("case-ink", circle(1.3, 8), on(x, h / 2 - 11, t / 2), { ...fine, lift: 0.3 })),
    ...[-1, 1].flatMap((side) => [
      bar("brushed-silver", 20, arm, 11, 4, place(side * 104, 104, -67, Math.atan2(86, 150) * 180 / Math.PI), { weight: 1 }),
      stud("brushed-silver", 10, 26, 1.5, place(side * 104 - 13, 31, -110, 0, 90), plain, 20),
      stud("brushed-silver", 10, 26, 1.5, place(side * 104 - 13, 178, -25, 0, 90), plain, 20),
    ]),
    bar("shell-silver", 250, 31, 220, 7, place(0, 16.5, -35), { weight: 1.2 }, 3),
    bar("case-ink", 236, 1.6, 206, 0.5, place(0, 0.8, -35), plain),
  ] };
}

export const SURFACE_STUDIO: Readonly<Record<string, Making>> = { "surface-studio": studio };
