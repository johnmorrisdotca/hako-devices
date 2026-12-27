// The hood leans back along the sides. Its outer rim, the recess for the
// overlay and the exposed face of the tube are three different openings.
import { filleted } from "../forms.ts";
import type { Vec3 } from "../kit.ts";
import { atDepth, type Piece, place, type Point, roundRect, sheet, skin, solid, surface } from "../solid.ts";
import { slats } from "./parts.ts";

const face = place(0, 215, 138.5, -3.3);
const rim = (w: number, h: number, r: number, depth: number) => atDepth(roundRect(w, h, r, 5), depth);
const closed = (ring: Vec3[]) => [...ring, ring[0]];

// The glass is slightly barrel-shaped in plan. A shallow crown in the
// middle falls away towards the black lip, including at the corners.
function glass(): Piece {
  const bow = (x: number, y: number): Point => [x * (1 - 0.05 * (y / 101) ** 2), y * (1 - 0.025 * (x / 77) ** 2)];
  const along = [-1, -0.97, -0.87, -0.72, -0.5, -0.25, 0, 0.25, 0.5, 0.72, 0.87, 0.97, 1];
  const rows = along.map((v) => along.map((u): Vec3 => {
    const corner = Math.max(0, (Math.abs(u) - 0.8) * (Math.abs(v) - 0.8));
    const [x, y] = bow(u * 77 * (1 - 1.4 * corner), v * 101 * (1 - 1.1 * corner));
    return [x, y, -65 - 9 * u * u - 11 * v * v - 5 * (u ** 8 + v ** 8)];
  }));
  const edge = roundRect(154, 202, 16, 4).map(([x, y]) => bow(x, y));
  return solid("plastic-stone-grey", surface(rows, 55), face, {
    line: sheet("console-pale", edge, place(0, 0, -66)).mesh,
    weight: 0.85, plain: true,
  });
}

export function screen(): Piece[] {
  const outer = roundRect(247.65, 260, 2.5, 2);
  const mouth = roundRect(231, 244, 11, 5);
  const walls = [
    rim(231, 244, 11, 0), rim(230, 243, 10.5, -1),
    rim(174, 222, 8, -55), rim(171, 220, 7, -58),
    rim(169, 218, 7, -59), rim(166, 215, 6, -60),
    rim(156, 207, 13, -71), rim(131, 182, 18, -94),
  ];
  const lip = (x: number, sign: number) => {
    const tab = filleted([[-10, 0], [-6, 2.5, 2], [6, 2.5, 2], [10, 0]], 3);
    const at = face.clone().multiply(place(x, sign * 110, -55, 0, 0, sign > 0 ? 180 : 0));
    return solid("console-night", skin([atDepth(tab, -2.5), atDepth(tab, 0)]), at, { weight: 0.5, plain: true });
  };
  return [
    // Side cheeks and inner flare share their front edge with the rim.
    solid("console-ash", skin([atDepth(outer, -115), atDepth(outer, -0.7), atDepth(roundRect(246.25, 258.6, 1.8, 2), 0)], 45, [true, false]), face, {
      line: skin([atDepth(outer, -115), atDepth(outer, 0)], 30, [true, false]), weight: 1.2, plain: true,
    }),
    sheet("console-ash", roundRect(246.25, 258.6, 1.8, 3), face, { holes: [mouth], lift: 0, weight: 0.75, plain: true }),
    solid("console-night", surface(walls.map(closed), 38), face, {
      line: surface([walls[0], walls[2]].map(closed)), weight: 0.55, plain: true,
    }),
    sheet("hole", roundRect(168, 218, 7, 4), face.clone().multiply(place(0, 0, -95)), { lift: 0, weight: 0, only: "mesh" }),
    sheet("console-night", roundRect(174, 222, 8, 3), face.clone().multiply(place(0, 0, -55)), { weight: 0.5, only: "drawing" }),
    glass(),
    ...[-1, 1].flatMap((sign) => [-51, 51].map((x) => lip(x, sign))),
    // The plain header strip runs under the rounded top.
    sheet("case-matte", roundRect(229, 10, 1, 2), place(0, 351, 122.2), { weight: 0.45, plain: true }),
    slats("console-mist", 2, 2.25, 1.7, 187, 0, place(18, 350, 122.4, 0, 0, 90), { weight: 0 }),
  ];
}
