// Apple's small round and long things: the AirTag lying on its white face, the first Pencil standing on its cap and the HomePod mini.
import * as THREE from "three";
import { toCreasedNormals } from "three/addons/utils/BufferGeometryUtils.js";
import type { Material, Vec3 } from "../kit.ts";
import { type Gadget, type Piece, type Point, place, type SolidOptions, solid } from "../solid.ts";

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

/** The small speaker of 2020: a ball of fine knitted mesh, a little flattened, flat under and on top, with a glossy disc on top that is touched. Its outline is traced from a photograph. */
export function homePodMini(): Gadget {
  const [R, middle, up, top, foot] = [48.6, 40.8, 49.8, 84.3, 2.5];
  const radius = (y: number) => R * Math.sqrt(Math.max(0, 1 - ((y - middle) / up) ** 2));
  const ball: Point[] = Array.from({ length: 33 }, (_, k): Point => {
    const y = foot + (k / 32) * (top - foot);
    return [radius(y), y];
  });
  const rim = radius(top);
  // a thread of the mesh, crossing those that run the other way at the same angle all the way up
  const climb = (y: number) => Math.atanh((y - middle) / up);
  const [low, high] = [climb(foot + 0.5), climb(top - 0.2)];
  const thread = (k: number, way: 1 | -1, count: number, steps: number, out: number): Vec3[] =>
    Array.from({ length: steps + 1 }, (_, i): Vec3 => {
      const t = low + ((high - low) * i) / steps;
      const y = middle + up * Math.tanh(t);
      const angle = (2 * Math.PI * k) / count + way * t;
      return [(radius(y) + out) * Math.cos(angle), y, (radius(y) + out) * Math.sin(angle)];
    });
  // the threads of the mesh are flat strips lying on the ball, two triangles a step
  const strips: number[] = [];
  const normals: number[] = [];
  const outwards = ([x, y, z]: Vec3) => new THREE.Vector3(x / R ** 2, (y - middle) / up ** 2, z / R ** 2).normalize();
  for (const way of [1, -1] as const)
    for (let k = 0; k < 80; k++) {
      const line = thread(k, way, 80, 26, 0.25);
      const sides = line.map((at, i) => {
        const along = new THREE.Vector3(...line[Math.min(i + 1, line.length - 1)]).sub(new THREE.Vector3(...line[Math.max(i - 1, 0)]));
        const across = outwards(at).cross(along).setLength(0.42);
        return [-1, 1].map((side) => new THREE.Vector3(...at).addScaledVector(across, side));
      });
      for (let i = 0; i + 1 < line.length; i++)
        for (const [n, side] of [[i, 0], [i + 1, 0], [i + 1, 1], [i, 0], [i + 1, 1], [i, 1]]) {
          strips.push(...sides[n][side].toArray());
          normals.push(...outwards(line[n]).toArray());
        }
    }
  const mesh = new THREE.BufferGeometry();
  mesh.setAttribute("position", new THREE.Float32BufferAttribute(strips, 3));
  mesh.setAttribute("normal", new THREE.Float32BufferAttribute(normals, 3));
  // the drawing has a coarser net, on the side that faces the reader
  const lines = ([1, -1] as const).flatMap((way) => Array.from({ length: 36 }, (_, k) => thread(k, way, 36, 13, 0.4)));
  const room = new THREE.SphereGeometry(1, 16, 10).scale(R + 1.5, up, R + 1.5).translate(0, middle, 0);
  return {
    pieces: [
      turned("band-grey", [[0, 0], [radius(foot) - 2.5, 0], [radius(foot) - 0.6, 0.8], ...ball, [rim - 0.5, top + 0.1], [rim - 1.4, top - 0.2], [rim - 1.6, top - 1.2]], { weight: 1.4 }),
      solid("deck-well", mesh, place(), { only: "mesh", weight: 0, line: mesh }),
      solid("steel", room, place(), { only: "drawing", weight: 0, colour: "#66758d", pen: { lines, thick: 0.3, from: [0, middle, 0] } }),
      // the touch surface, a little sunk, with the light in its middle
      turned("pale-glass", [[rim - 1.6, top - 1.2], [0, top - 1.1]], { weight: 0.9 }),
      turned("deck-white", [[7, top - 1.12], [0, top - 1.05]], { weight: 0.4 }, 24),
    ],
  };
}

export const APPLE_SMALL: Readonly<Record<string, () => Gadget>> = {
  "apple-airtag-1st-generation": airTag,
  "apple-pencil-1st-generation": pencil,
  "homepod-mini": homePodMini,
};
