// Tape on an open reel, standing on its rim with the front to the viewer.
import { circle, type Gadget, type Point, place, sheet, solid } from "../solid.ts";
import { layer } from "./flat-shell.ts";
import { seam } from "./parts.ts";

/** A point of the reel by how far it is from the middle and at what angle. */
const polar = (r: number, degrees: number): Point => [r * Math.cos((degrees * Math.PI) / 180), r * Math.sin((degrees * Math.PI) / 180)];

/** The 7-inch reel of the home tape recorder: clear flanges with three windows, three holes round the spindle and brown tape a quarter of an inch wide. The windows and holes are traced from a straight photograph. */
export function openReel(): Gadget {
  const R = 89;
  const at = place(0, R, 0);
  // one window: pointed towards the hub and round along the rim, then the same twice more round the reel
  const half: readonly (readonly [number, number])[] = [[29, 0], [30.5, 14], [39, 32], [55, 43], [63, 43], [67, 37], [68, 27], [68, 14], [68, 0]];
  const windows = [30, 150, 270].map((middle) => [...half.map(([r, a]) => polar(r, middle - a)), ...half.slice(1, -1).reverse().map(([r, a]) => polar(r, middle + a))]);
  const spindle = circle(4, 20, 0, 0);
  const holes = [30, 150, 270].map((a) => circle(4.6, 14, ...polar(16.5, a)));
  return {
    pieces: [
      // the flange behind, and the tape on the hub
      solid("pale-glass", layer(circle(R, 72, 0, 0), -5, -3.6, [...windows, spindle, ...holes]), at, { weight: 1.2 }),
      solid("tape-brown", layer(circle(72, 64, 0, 0), -3.6, 3.4, [circle(28, 40, 0, 0)]), at, { only: "mesh", weight: 0 }),
      sheet("tape-brown", circle(72, 64, 0, 0), place(0, R, 3.4), { only: "drawing", weight: 0.5, holes: [circle(28, 40, 0, 0)] }),
      // the flange in front is clear: its rim, its hub and the edges of its windows are what is seen of it
      solid("pale-glass", layer(circle(R, 72, 0, 0), 3.6, 5, [circle(84, 72, 0, 0)]), at, { weight: 1.2 }),
      solid("pale-glass", layer(circle(28, 40, 0, 0), 3.6, 5, [spindle, ...holes]), at, { weight: 0.8 }),
      ...windows.map((points) => seam([...points, points[0]], 1.1, place(0, R, 4.4), { mat: "pale-glass", weight: 0.6 })),
      ...[30, 150, 270].map((a) => seam([polar(3.8, a + 60), polar(8, a + 60)], 1.6, place(0, R, 5.02), { mat: "hole", weight: 0.4 })),
    ],
  };
}

export const REELS: Readonly<Record<string, () => Gadget>> = {
  "open-reel-tape-7-inch": openReel,
};
