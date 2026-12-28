// Apple's small round and long things: the AirTag lying on its white face, the first Pencil standing on its cap and the HomePod mini.
import * as THREE from "three";
import { toCreasedNormals } from "three/addons/utils/BufferGeometryUtils.js";
import type { Material, Vec3 } from "../kit.ts";
import { type Gadget, type Piece, type Point, place, type SolidOptions, solid, wire } from "../solid.ts";

/** A shape turned on a lathe about the upright axis, from its (radius, height) profile going up. */
const turned = (mat: Material, profile: readonly Point[], more: SolidOptions = {}, seg = 48): Piece => {
  const lathe = (round: number) => {
    const g = new THREE.LatheGeometry(profile.map(([x, y]) => new THREE.Vector2(x, y)), round).toNonIndexed();
    g.deleteAttribute("uv");
    return toCreasedNormals(g, (40 * Math.PI) / 180);
  };
  return solid(mat, lathe(seg), place(), { line: lathe(24), weight: 1.2, ...more });
};

/** The tracker of 2021: a white dome under, a polished steel disc on top and the white ring between them. */
export function airTag(): Gadget {
  return {
    pieces: [
      turned("plastic-white", [[0, 0], [7, 0.12], [11.5, 0.6], [14.2, 1.6], [15.6, 2.9], [15.95, 4.1], [15.7, 5.2], [14.7, 5.95], [13.3, 6.15], [12.6, 5.9]]),
      turned("steel", [[12.7, 5.85], [12.2, 6.55], [10.4, 7.25], [7, 7.75], [3.5, 7.95], [0, 8]], { weight: 0.9 }),
    ],
  };
}

/** The first Pencil of 2015 with its cap on: the cap, the polished band, the long round body and the pointed tip. The lengths are measured on a photograph taken from above. */
export function pencil(): Gadget {
  const R = 4.45;
  return {
    pieces: [
      turned("plastic-white", [[0, 0], [3, 0], [3.9, 0.3], [R - 0.1, 1], [R, 2], [R, 21]], {}, 32),
      turned("alu", [[R - 0.25, 21], [R, 21.2], [R, 26.8], [R - 0.25, 27]], { weight: 0.8 }, 32),
      turned("plastic-white", [[R, 27], [R, 153], [3.9, 157], [1.9, 168]], {}, 32),
      turned("deck-white", [[1.9, 168], [1.75, 168.6], [0.65, 175], [0.35, 175.6], [0, 175.8]], { weight: 0.8 }, 24),
    ],
  };
}

/** The small speaker of 2020: a ball of woven cloth, flat under and on top, with a smooth disc on top that is touched. Its outline is traced from a photograph. */
export function homePodMini(): Gadget {
  const [R, middle, up, top] = [48.6, 40.8, 49.8, 84.3];
  const radius = (y: number) => R * Math.sqrt(Math.max(0, 1 - ((y - middle) / up) ** 2));
  const ball: Point[] = Array.from({ length: 29 }, (_, k): Point => {
    const y = 2.5 + (k / 28) * (top - 2.5);
    return [radius(y), y];
  });
  const rim = radius(top);
  // the weave: threads that run round the ball one way, and as many the other
  const thread = (k: number, way: 1 | -1, count: number, steps: number): Vec3[] =>
    Array.from({ length: steps + 1 }, (_, i): Vec3 => {
      const y = 4 + (i / steps) * (top - 6);
      const angle = (2 * Math.PI * k) / count + (way * (y - middle)) / 34;
      return [(radius(y) + 0.1) * Math.cos(angle), y, (radius(y) + 0.1) * Math.sin(angle)];
    });
  const weave = (count: number, steps: number, more: SolidOptions, thick: number): Piece[] => ([1, -1] as const).flatMap((way) => Array.from({ length: count }, (_, k) => wire("card-ash", thread(k, way, count, steps), thick, more, steps, 3)));
  return {
    pieces: [
      turned("plastic-white", [[0, 0], [radius(2.5) - 2.5, 0], [radius(2.5) - 0.6, 0.8], ...ball, [rim - 1.2, top - 0.4]], { weight: 1.4 }),
      // the touch surface, a little sunk, with the light in its middle
      turned("deck-white", [[rim - 1.2, top - 0.4], [rim - 4, top - 1.5], [0, top - 1.5]], { weight: 0.6 }),
      turned("card-ash", [[7, top - 1.5], [6, top - 1.3], [0, top - 1.3]], { weight: 0.4 }, 24),
      ...weave(30, 12, { only: "mesh", weight: 0 }, 0.34),
      ...weave(9, 8, { only: "drawing", weight: 0.3 }, 0.1),
    ],
  };
}

export const APPLE_SMALL: Readonly<Record<string, () => Gadget>> = {
  "apple-airtag-1st-generation": airTag,
  "apple-pencil-1st-generation": pencil,
  "homepod-mini": homePodMini,
};
