import type { Vec3 } from "../kit.ts";
import type { Gadget, Piece, Point } from "../solid.ts";
import { atHeight, circle, facing, place, pushed, roundRect, sheet, skin, solid, stood, turned } from "../solid.ts";
import { fine, socket } from "./console-wells.ts";
import { layer, plate } from "./flat-shell.ts";
import { face, well } from "./playstation-faces.ts";
import { port } from "../ports.ts";

const cream = "odyssey-cream";
const dark = "odyssey-top";
const wood = "odyssey-wood";

function base(): Piece[] {
  const foot = (w: number, d: number, y: number) => atHeight(roundRect(w, d, 3, 2), y);
  const rows = [foot(302, 197, 0), foot(305, 199, 1.2), foot(323, 212, 20), foot(324, 213, 21)];
  const edge = roundRect(330, 220, 1.8, 2);
  const sockets = [-72, 60].map(x => well(x, 91, 18, 16, 0.8));
  return [
    solid("matte-black", skin(rows), place(), { plain: true, line: skin([rows[0], rows[3]]) }),
    stood(cream, edge, 2, 0.7, place(0, 21, 0), { plain: true }, 1),
    stood(wood, edge, 11, 0.5, place(0, 23, 0), { plain: true }, 1),
    stood(cream, edge, 2, 0.7, place(0, 34, 0), fine, 1),
    solid(cream, layer(edge, 36, 39, [...sockets, well(16, 91, 12, 11, 0.7), circle(5.5, 16, -23, 91)], [0, 0.7]),
      facing.top(0, 0, 0), { plain: true, line: skin([foot(330, 220, 36), foot(330, 220, 39)]) }),
    ...port("barrel", place(-114, 13, -103.7, -20, 180)),
  ];
}

function crown(): Piece[] {
  // The two side cheeks flare out over the deck. They leave the middle of
  // the front open, with the dark insert bending down to the card mouth.
  const body = (w: number, d: number, y: number, cut: number) => {
    const edge = plate(-w / 2, -d / 2, w / 2, d / 2, 3.5, 2);
    return atHeight([...edge, [-46, -d / 2], [-46, -cut], [46, -cut], [46, -d / 2]], y);
  };
  const rows = [body(266, 157, 39, 59), body(260, 151, 40, 60), body(255, 146, 44, 62),
    body(250, 140, 52, 64), body(244, 135, 88, 63)];
  const pieces: Piece[] = [
    solid(cream, skin(rows, 46), place(), { plain: true, line: skin([rows[0], rows[4]]) }),
    stood(dark, roundRect(234, 125, 1.8, 2), 1.3, 0.5, place(0, 88, 0), { plain: true }, 1),
    face(cream, roundRect(242, 133, 3.5, 2), 2, [roundRect(235, 126, 1.8, 2)], facing.top(0, 90, 0), 0.6),
  ];
  const sides: Point[] = [[40, 75], [41.5, 71], [45, 68.5], [55, 68], [88, 66.5], [89.3, 65]];
  const insert = sides.map(([y, z]): Vec3[] => [
    [-45, y, z], [45, y, z], [45, y, z - 4], [-45, y, z - 4],
  ]);
  pieces.push(solid(dark, skin(insert, 50), place(), { plain: true, line: skin([insert[0], insert[5]]) }),
    pushed(dark, roundRect(91, 19, 3, 2), 2, 0.5, facing.top(0, 38, 73), { plain: true }, 1),
    sheet("hole", roundRect(82, 3.2, 0.6, 2), facing.top(0, 40.05, 76), fine));
  return pieces;
}

function connectors(): Piece[] {
  const pieces: Piece[] = [];
  for (const x of [-72, 60, 16]) {
    const small = x === 16;
    const pins: Point[] = [];
    for (let i = 0; i < (small ? 2 : 4); i++) {
      for (let j = 0; j < (small ? 2 : 3); j++) {
        pins.push([(i - (small ? 0.5 : 1.5)) * 3, (j - (small ? 0.5 : 1)) * 3]);
      }
    }
    pieces.push(...socket(facing.top(x, 39, -91), roundRect(small ? 12 : 18, small ? 11 : 16, 0.8, 2), 8, pins));
  }
  pieces.push(...socket(facing.top(-23, 39, -91), circle(5.5, 16), 6));
  for (const x of [-47, 37]) {
    pieces.push(turned("matte-black", [[7.4, 0], [7.6, 1.2], [7.2, 2.6], [5.5, 3.4], [4.6, 15],
      [4.2, 16], [3.7, 16.4]], place(x, 39, -91), { plain: true }, 20, 12),
      ...socket(facing.top(x, 55.4, -91), circle(3.2, 12), 2.5));
  }
  return pieces;
}

export function odyssey(): Gadget {
  return { pieces: [...base(), ...crown(), ...connectors()] };
}
