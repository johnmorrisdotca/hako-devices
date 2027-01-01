import { bar, facing, type Gadget, moveAll, type Piece, place, type Point, roundRect, sheet, stud } from "../solid.ts";
import { body } from "./pocket-parts.ts";
import { button, coinSlot, tube } from "./arcade.ts";

const metal = "brushed-silver";
const black = "plastic-black";
const fine = { weight: 0.6, plain: true };
const mesh = { only: "mesh" } as const;

// Vertical lengths of grain on the four veneered faces, narrowing to a point at each end.
function veneer(width: number): Piece[] {
  const grain: Piece[] = [];
  for (let x = -width / 2 + 8; x < width / 2 - 6; x += 7 + Math.abs(Math.sin(x)) * 10) {
    const bend = 4 * Math.cos(x);
    const y = 47 * Math.sin(2 * x);
    const streak: Point[] = [[x, -82], [x + bend, y], [x, 82], [x + bend - 1.4 - Math.cos(x), y + 6]];
    grain.push(sheet("wood-rose", streak, place(), mesh));
  }
  return grain;
}

function controls(second: boolean): Piece[] {
  const key = (name: string) => second ? `p2-${name}` : name;
  return moveAll(place(0, 505, 244, -18), [
    bar(black, 327, 113, 56, 5, place(0, 0, -30), {}, 1),
    bar(metal, 311, 101, 4, 1.8, place(0, 0, -2), { weight: 0.8 }, 1),
    ...button(key("left"), "plastic-gloss", -106, 2, true),
    ...button(key("right"), "plastic-gloss", -59, 2, true),
    ...button(key("fire"), "console-red", 4, 2, true),
    ...button(key("start"), "plastic-white", 83, 2, true),
    ...[-137, 137].flatMap(x => [-35, 35].map(y => stud("steel", 3, 1, 0, place(x, y), mesh, 8))),
  ]);
}

function side(second: boolean): Piece[] {
  const pieces: Piece[] = [
    ...moveAll(place(0, 518, 215), veneer(780)),
    ...[-1, 1].flatMap(sign => [282, 305, 344, 361].map(x =>
      sheet("wood-dark", [[-1, -77], [3, 21], [1, 77], [-2, 20]], place(sign * x, 518, 216),
        { group: "grain", only: "drawing", weight: 0, plain: true }))),
    ...moveAll(facing.right(390, 518, 0), veneer(426)),
    ...controls(second),
    ...[-1, 1].flatMap(sign => [0, 1, 2, 3].map(i =>
      sheet("hole", roundRect(9, 67, 4, 3), place(sign * (205 + i * 21), 516, 216, 0, 0, -12),
        { group: "grilles", plain: true, weight: 0.45 }))),
    ...[0, 1, 2].map(i => bar("hole", 113, 6, 2, 0, place(-96, 336 + 14 * i, 178), mesh)),
    // Each end has a tubular upright, a T foot and two levelling pads.
    bar(black, 39, 420, 54, 3, place(397, 243, 0), {}, 1),
    bar(black, 52, 28, 541, 3, place(397, 24, 0), {}, 1),
    bar("steel", 45, 97, 62, 2, place(397, 390, 0), { weight: 0.8 }, 1),
    ...[-239, 239].map(z => bar("rubber", 44, 11, 36, 2, place(397, 5.5, z), fine, 1)),
  ];
  if (!second) pieces.push(...coinSlot(place(124, 505, 244, -18)));
  return moveAll(place(0, 0, 0, 0, second ? 180 : 0), pieces);
}

function clip(x: number, z: number): Piece[] {
  return moveAll(place(429 * x, 610, 279 * z), [
    bar(metal, 62, 2, 20, 0, place(-30 * x, 9, -9 * z), fine),
    bar(metal, 20, 2, 42, 0, place(-9 * x, 9, -40 * z), fine),
    bar(metal, 2, 22, 62, 0, place(0, -3, -30 * z), fine),
    bar(metal, 60, 22, 2, 0, place(-31 * x, -3, 0), fine),
    stud("steel", 3, 0.8, 0, place(-49 * x, -4, 1.2 * z, 0, z > 0 ? 0 : 180), mesh, 8),
  ]);
}

export function invadersTable(): Gadget {
  const aperture = roundRect(320, 415, 31);
  return {
    compactNormals: true,
    pieces: [
      bar(black, 694, 138, 356, 5, place(0, 369, 0), {}, 1),
      body("walnut-veneer", roundRect(780, 430, 3, 2), 435, 599, { holes: [roundRect(342, 426, 32)] }, facing.top(0, 0, 0), { weight: 1.6 }),
      ...side(false), ...side(true),
      body("black-glass", roundRect(850, 550, 9, 3), 599, 608, { holes: [aperture] }, facing.top(0, 0, 0), { weight: 1.4 }),
      ...tube("blocks", 282, facing.top(0, 593, 0)),
      bar("smoked-glass", 856, 10, 556, 3, place(0, 613, 0), mesh, 1),
      ...[-1, 1].flatMap(x => [-1, 1].flatMap(z => clip(x, z))),
    ],
  };
}
