// Home consoles of the late seventies and the eighties from the United States, their corners solved from slanted photographs, two or more at once.
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import type { Material, Vec3 } from "../kit.ts";
import { atHeight, circle, facing, type Gadget, moveAll, type Piece, place, type Point, pushed, roundRect, sheet, skin, solid, type Solid, stud, surface, turned, wire } from "../solid.ts";
import { corners } from "./handhelds.ts";
import { seam } from "./parts.ts";

/** Printed wood on a face `w` wide, narrower at its top by `lean` on each side: the board and the dark lines of its grain. */
export function wood(w: number, h: number, lean: number, at: ReturnType<typeof place>): Solid[] {
  const half = (y: number) => w / 2 - (lean * (y + h / 2)) / h;
  const lines: Point[][] = [];
  for (let row = 0; row < 11; row++)
    for (let k = 0; k < 4; k++) {
      const y = -h / 2 + 1.4 + (row * (h - 2.8)) / 10;
      const from = -half(y) + 2 + (((row * 37 + k * 101) % 97) / 97) * (w * 0.8);
      const long = Math.min(half(y) - 3 - from, 34 + ((row * 53 + k * 29) % 61) * 1.6);
      const thick = 0.35 + ((row * 7 + k * 5) % 4) * 0.16;
      const bow = ((row + k) % 3) - 1;
      if (long > 14) lines.push([[from, y], [from + long * 0.3, y - thick + bow * 0.4], [from + long * 0.7, y - thick + bow * 0.5], [from + long, y], [from + long * 0.7, y + thick + bow * 0.5], [from + long * 0.3, y + thick + bow * 0.4]]);
    }
  const grain = lines.map((line) => sheet("wood-dark", line, at, { lift: 0.24 }));
  const few = grain.filter((_, i) => i % 8 === 1);
  return [
    sheet("wood-rose", [[half(-h / 2), -h / 2], [half(h / 2) + 0.4, h / 2 - 2], [half(h / 2) - 1.6, h / 2], [-half(h / 2) + 1.6, h / 2], [-half(h / 2) - 0.4, h / 2 - 2], [-half(-h / 2), -h / 2]], at, { weight: 0.7, lift: 0.14 }),
    { ...grain[0], weight: 0.2, mesh: mergeGeometries(grain.map((g) => g.mesh)), line: mergeGeometries(few.map((g) => g.mesh)) },
  ];
}

/** The brown one of 1979, two gold plates, wood before and behind, and its two controllers lying in their bays: 406 by 229 by 76 mm. */
export function intellivision(): Gadget {
  const shell: Material = "console-brown";
  const base: Material = "console-pitch";
  const UP = 2.6;
  const T = 67.5;
  const ring = ([y, x, z, r]: readonly [number, number, number, number]) => atHeight(roundRect(2 * x, 2 * z, r, 4), y);
  const body: readonly (readonly [number, number, number, number])[] = [[29.6, 200.4, 111, 4], [30, 202.4, 114, 4], [30.6, 203, 114.5, 4], [44, 200, 113.3, 4], [58, 196.8, 112, 4.4], [62, 195.6, 111.4, 4.8], [65, 194, 110, 5], [66.8, 192, 108, 5], [T, 189.6, 105.6, 5]];
  const foot: readonly (readonly [number, number, number, number])[] = [[0, 197.4, 88.6, 4], [1.4, 198.4, 89.6, 4], [26, 200, 97, 4], [30, 200.4, 98.4, 4]];
  const top = (x: number, z: number, y = T) => facing.top(x, y, z);
  const loop = (w: number, d: number, r: number, y: number, z = 0): Vec3[] => {
    const points = roundRect(w, d, r, 3).map(([x, up]): Vec3 => [x, y, z - up]);
    return [...points, points[0]];
  };
  const tray = (z: number): Piece[] => {
    const slope = [loop(374.6, 46.4, 5, T, z), loop(373.4, 45, 4.4, T - 0.7, z), loop(371.4, 43, 3.4, T - 2.6, z), loop(370.6, 42.2, 3, T - 3, z)];
    return [
      solid(shell, surface(slope, 50), place(), { weight: 0.6, line: surface([slope[0], slope[3]], 20) }),
      sheet("console-gold", roundRect(370.8, 42.4, 3, 3), top(0, z, T - 3), { weight: 0.5, lift: 0.02 }),
      seam([...roundRect(366.4, 38, 2.4, 3), [183.2, 0]], 0.6, top(0, z, T - 3), { weight: 0.2 }),
    ];
  };
  // a controller lying in its bay, its disc outwards: a slab whose end folds down over the side
  const pad = (side: number): Piece[] => {
    const slab = (grow: number, drop: number) => skin([[51.6, 201.6, 36, 3], [61, 199, 36, 3], [67, 197.2, 35.8, 3], [69, 195.6, 35, 3], [69.6, 193.6, 34, 3]].map(([y, x, z, r]) => atHeight(corners(43 - grow + Math.max(0, y - 67) * 0.4, x + grow - (grow > 0 ? 1.5 : 0), -z - grow, z + grow, [r, r, r, r], 3), y - drop)), 40);
    const frame = [loop(75, 56, 8, 69.4), loop(74, 55, 7.6, 71), loop(72, 53, 7, 71.6), loop(67, 48, 5, 71.6), loop(62.4, 43.4, 3, 69.9)];
    const keys = [-1.5, -0.5, 0.5, 1.5].flatMap((i) => [-1, 0, 1].map((j): Point => [i * 14.2, j * 13]));
    const turn = place(0, 0, 0, 0, side > 0 ? 0 : 180);
    return [
      solid("hole", slab(1.1, 1.6), turn, { weight: 0, only: "mesh" }),
      solid(shell, slab(0, 0), turn, { weight: 0.8 }),
      ...moveAll(place(side * 99.4, 0, 0), [
        solid("console-coal", surface(frame, 30), place(), { weight: 0.7, line: surface([frame[1], frame[3], frame[4]], 20) }),
        sheet("console-buff", roundRect(62.6, 43.6, 3, 2), top(0, 0, 69.9), { weight: 0 }),
        ...keys.map(([x, z]) => sheet("console-coal", roundRect(12.6, 11.4, 2.4, 2), top(x, z, 69.9), { weight: 0, lift: 0.12, only: "mesh" })),
        ...keys.map(([x, z]) => pushed("console-buff", roundRect(9.8, 8.8, 2.2, 2), 0.6, 0.25, top(x, z, 70), { weight: 0.3, group: `keys${side}`, line: sheet("console-buff", roundRect(10.6, 9.6, 2, 1), place()).mesh }, 1)),
      ]),
      turned(shell, [[23.4, 69.4], [22.6, 70.4], [20.8, 71], [20, 71], [19.6, 69.7]], place(side * 168.8, 0, 0), { weight: 0.6, only: "mesh" }, 36),
      sheet(shell, circle(23, 20), top(side * 168.8, 0, 70), { weight: 0.5, only: "drawing" }),
      sheet("hole", circle(19.8, 36), top(side * 168.8, 0, 70.96), { weight: 0.3, line: sheet("hole", circle(19.8, 20), place()).mesh }),
      stud("console-disc", 17.4, 2, 0.7, top(side * 168.8, 0, 71), { weight: 0.6, line: sheet("console-disc", circle(17.4, 20), place(0, 0, 0)).mesh.translate(0, 0, 2) }, 40),
    ];
  };
  const face = (y: number) => 114.5 - (y - 30.6) * 0.0912;
  const lean = (Math.atan(0.0912) * 180) / Math.PI;
  const board = (back: boolean) => (back ? facing.back(0, 45, -face(45)) : facing.front(0, 45, face(45))).multiply(place(0, 0, 0, -lean));
  const holes = [73.4, -73.4].map((up) => roundRect(374.6, 46.4, 5, 3).map(([x, y]): Point => [x, y + up]));
  const vents = (z: number): Solid => {
    const all = (seg: number) => Array.from({ length: 11 }, (_, i) => sheet("hole", roundRect(3.4, 21, seg ? 1.6 : 0, 2).map(([u, v]): Point => [u + (i - 5) * 5.9 - 0.4, v]), top(0, z), { lift: 0.16 }));
    return { ...all(1)[0], weight: 0.3, mesh: mergeGeometries(all(1).map((s) => s.mesh)), line: mergeGeometries(all(0).map((s) => s.mesh)) };
  };
  const pieces: Piece[] = moveAll(place(0, UP, 0), [
    ...[[-170, 74], [170, 74], [-170, -74], [170, -74]].map(([x, z]) => stud("rubber", 8, UP, 0.4, facing.bottom(x, 0, z), { weight: 0.3 }, 18)),
    // the cord behind, cut short, and the black foot
    wire("rubber", [[-97, 19, -92], [-97, 18.6, -112], [-97.4, 16, -122], [-98, 12, -125]], 2.6, { weight: 0.5 }, 10, 8),
    solid(base, skin(foot.map(ring), 40), place(), { weight: 1.2, line: skin([foot[0], foot[3]].map(ring), 30) }),
    solid("hole", skin([ring([29.4, 201, 112, 4]), ring([30.2, 201.4, 112.6, 4])], 30), place(), { weight: 0, only: "mesh" }),
    sheet("hole", roundRect(40, 14, 0.6, 1), facing.back(-89, 18, -95.2).multiply(place(0, 0, 0, 16)), { weight: 0.4 }),
    // the way in for the cartridge, on the right
    sheet("hole", roundRect(80, 20, 1, 2), facing.right(199.6, 16.6, 1), { weight: 0.7, lift: 0.5 }),
    seam([[-41.6, 5.6], [-41.6, 27.6], [39.6, 27.6], [39.6, 5.6]], 1.2, facing.right(200.2, 0, 0), { mat: "console-coal", weight: 0.4, only: "mesh" }),
    // the brown body, open above where the plates lie, its wood before and behind
    solid(shell, skin(body.map(ring), 45, [true, false]), place(), { weight: 1.2, line: skin([body[0], body[2], body[5], body[8]].map(ring), 20, [true, false]) }),
    sheet(shell, roundRect(379.2, 211.2, 5, 4), top(0, 0), { holes, lift: 0, weight: 0 }),
    ...wood(399, 27, 6, board(true)),
    ...wood(399, 27, 6, board(false)),
    ...tray(-73.4), ...tray(73.4),
    // the vents between the controllers, and the switches in the front plate
    vents(-23.6), vents(23.6),
    ...pad(-1), ...pad(1),
    sheet("hole", roundRect(93, 15.6, 4, 2), top(137, 80.6, T - 3), { weight: 0.6, lift: 0.4 }),
    pushed("plastic-black", roundRect(23, 12.6, 3, 2), 3.6, 0.8, top(105, 80.6, T - 2.8), { weight: 0.6 }),
    pushed("plastic-black", roundRect(29, 12.6, 3, 2), 1.4, 0.4, top(167, 80.6, T - 2.8), { weight: 0.5 }),
    pushed("plastic-black", roundRect(10, 12, 1.6, 2), 3.8, 0.8, top(167, 80.6, T - 2.8), { weight: 0.5 }),
  ]);
  return { pieces, prints: [{ id: "front", at: [-90, T + UP - 2.6, 73.4], turn: [-90, 0, 0], w: 150, h: 16 }] };
}
