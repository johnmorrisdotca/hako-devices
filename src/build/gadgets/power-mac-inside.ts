import { LOWER, UPPER } from "../../power-mac-moving.ts";
import { bar, circle, dots, grid, facing, type Piece, place, roundRect, sheet, stud, wire } from "../solid.ts";
import { mesh, plain, screw } from "./power-mac-frame.ts";

// The drive cage and supply stay in the case. The board and its card
// brackets turn with the right wall, even when the wall is part way down.
export function chassis(height: number, silver = false): Piece[] {
  const h = height - 36;
  const fan = facing.right(-73, silver ? 197 : 164, silver ? -118 : -36);
  return [
    bar("steel", 159, 109, 179, 0, place(-4, h - 56, -101), mesh, 1),
    ...[-1, 1].map((s) => bar("alu-dark", 5, 95, 192, 0, place(s * 82, h - 63, 95), mesh, 1)),
    bar("steel", 158, 32, 175, 0, place(0, h - 98, 103), mesh, 1),
    ...[h - 38, h - 80, h - 114].map((y) => bar("alu", 166, 3, 191, 0, place(0, y, 95), mesh)),
    bar("alu", 158, 12, 361, 0, place(-5, 39, 2), mesh, 1),
    bar("alu-dark", 104, 25, 148, 0, place(-20, 57, -96), mesh, 1),
    bar("steel", 98, 2, 140, 0, place(-20, 70, -96), mesh, 1),
    sheet("alu-dark", circle(37, 24), facing.top(-21, 71, -114), mesh),
    ...[-159, -37].flatMap((z) => [-61, 21].flatMap((x) => screw(facing.top(x, 71, z), 2))),
    sheet("hole", circle(58, 32), fan, mesh),
    ...[51, 42, 33, 24].map((r) => sheet("steel", circle(r, 24), fan, { ...mesh, holes: [circle(r - 2, 24)], lift: 0.4 })),
    ...[0, 45, 90, 135].map((angle) => bar("steel", 110, 2, 1, 0, fan.clone().multiply(place(0, 0, 0.5, 0, 0, angle)), mesh)),
    sheet("plastic-char", circle(17, 16), fan, { ...mesh, lift: 0.8 }),
    ...[-1, 1].map((s) => wire("wire-black", [[-60, 297, -106], [-50, 259, -103], [-29, 194, -116], [-42, 96, -93], [-24 + 4 * s, 77, -48]], 1.8, mesh, 11, 5)),
    wire("wire-red", [[-61, 297, -99], [-44, 242, -97], [-19, 150, -87], [-23, 83, -56]], 1.6, mesh, 10, 5),
  ];
}

export function logicBoard(graphite = false, silver = false): Piece[] {
  const at = facing.left(98, 0, 0);
  const chip = (y: number, z: number, w: number, h: number) => bar("chip", 3, h, w, 0, place(89, y, z), mesh);
  return [
    bar("steel", 4, 347, 377, 0, place(101, 215, 0), mesh, 1),
    bar("pcb-green", 3, 295, 326, 0, place(92, 205, -22), plain),
    ...[70, 340].flatMap((y) => [-168, 121].flatMap((z) => screw(facing.left(90.5, y, z), 3))),
    ...(silver ? [111, 97, 83] : [112, 98, 84, 70]).flatMap((z) => [
      bar("plastic-char", 8, 133, 8, 0, place(87, 246, z), graphite ? mesh : plain),
      bar("pcb-green", 28, 131, 2, 0, place(70, 246, z), mesh),
      ...[190, 302].map((y) => bar("plastic-white", 12, 6, 9, 0, place(84, y, z), mesh)),
    ]),
    ...(silver ? [90, 109, 128, 147, 166] : [75, 94, 113, 132]).map((y) => bar("plastic-white", 10, 8, 132, 0, place(86, y, -109), graphite ? mesh : plain)),
    bar("pcb-green", 86, 2, 161, 0, place(45, silver ? 166 : graphite ? 158 : 132, -96), plain),
    bar("steel", 1, 18, 134, 0, place(3, silver ? 165 : graphite ? 157 : 131, -111), mesh),
    bar("chip", 31, 4, 33, 0, place(54, silver ? 169 : graphite ? 161 : 135, -104), mesh),
    bar("steel", 6, silver ? 107 : 60, silver ? 97 : 62, 0, place(86, silver ? 267 : 164, silver ? -55 : 4), mesh),
    ...Array.from({ length: 10 }, (_, i) => bar("alu", graphite ? 43 : 27, silver ? 105 : 58, 2, 0, place(graphite ? 62 : 70, silver ? 267 : 164, silver ? -98 + i * 9 : -23 + i * 6), mesh)),
    ...[[-60, 234, 33], [-99, 202, 30], [9, 254, 34], [40, 200, 18], [-30, 289, 21]].map(([z, y, w]) => chip(y, z, w, w)),
    ...[209, 221, 233, 245, 257, 269, 281].map((y) => chip(y, -131, 24, 7)),
    ...[155, 171, 187].map((y) => bar("plastic-char", 10, 8, 55, 0, place(85, y, -145), mesh)),
    ...[0, 1, 2, 3].map((i) => stud("alu", 4, 8, 0, at.clone().multiply(place(24 + 12 * i, 218, 7)), mesh, 8)),
    bar("steel", 15, 178, 31, 0, place(81, 252, -177), mesh, 1),
    bar("plastic-white", 10, 60, 18, 0, place(86, 92, 92), mesh, 1),
  ];
}

// In the MDD the two optical units sit below the supply. The blue board
// carries a much larger fin stack and a small fan at the front of the door.
export function mirrorChassis(): Piece[] {
  return [
    bar("steel", 157, 103, 180, 0, place(-7, 344, 97), mesh),
    ...[LOWER, UPPER].flatMap((y) => [
      bar("alu-dark", 158, 35, 6, 0, place(-4, y, 35), mesh),
      bar("steel", 4, 39, 160, 0, place(84, y, 106), mesh),
      dots("hole", 1.7, grid(8, 4, 5, 5, { stagger: true }), facing.right(86.3, y, 154), { ...mesh, seg: 4 }),
      bar("alu-dark", 1, 5, 20, 0, place(86.5, y, 64), mesh),
      bar("steel", 4, 40, 158, 0, place(-82, y, 107), mesh),
      bar("steel", 160, 2, 166, 0, place(0, y + 21, 105), mesh),
      bar("steel", 160, 2, 166, 0, place(0, y - 21, 105), mesh),
    ]),
    bar("alu-dark", 112, 147, 33, 0, place(-24, 295, -152), mesh),
    bar("steel", 98, 137, 3, 0, place(-24, 295, -134), mesh),
    bar("alu", 24, 140, 102, 0, place(-48, 298, -127), mesh),
    bar("steel", 2, 137, 98, 0, place(-35, 298, -127), mesh),
    sheet("silk", roundRect(72, 79, 4, 2), facing.right(-33.9, 317, -127), mesh),
    ...[-168, -87].map((z) => bar("alu-dark", 27, 148, 5, 0, place(-33, 296, z), mesh)),
    bar("steel", 150, 4, 338, 0, place(-6, 39, 0), mesh),
    ...[-138, -10].map((z) => bar("alu-dark", 102, 28, 111, 0, place(-12, 58, z), mesh)),
    ...[0, 1, 2].map((i) => bar("steel", 5, 98, 112, 0, place(-54 + 40 * i, 92, 111), mesh)),
    wire("wire-black", [[-32, 149, 98], [-15, 118, 64], [-48, 73, 34], [-42, 50, -93]], 2.5, mesh, 8, 5),
  ];
}

export function mirrorBoard(): Piece[] {
  const fan = facing.left(80, 207, 135);
  return [
    bar("steel", 4, 347, 377, 0, place(101, 215, 0), mesh),
    bar("pcb-blue", 3, 302, 277, 0, place(92, 211, -46), plain),
    ...[264, 283, 302, 321, 340].map((y) => bar("plastic-char", 8, 8, 130, 0, place(86, y, -110), mesh)),
    bar("pcb-green", 85, 2, 164, 0, place(47, 265, -98), plain),
    ...[220, 231, 242, 253].map((y) => bar("plastic-char", 10, 7, 132, 0, place(86, y, -110), mesh)),
    bar("alu-dark", 82, 116, 115, 0, place(49, 147, -94), plain),
    ...Array.from({ length: 16 }, (_, i) => bar("alu", 79, 119, 2, 0, place(45, 147, -146 + 7 * i), mesh)),
    ...[220, 231, 242, 253].map((y) => bar("pcb-green", 31, 2, 119, 0, place(72, y, -111), mesh)),
    ...[-148, -76].map((z) => bar("steel", 3, 4, 13, 0, place(90, 344, z), mesh)),
    ...[115, 152, 185, 210, 238, 296, 320].map((y) => bar("chip", 4, 17, 16, 0, place(89, y, 34), mesh)),
    ...[-21, 17, 55].map((z) => bar("chip", 5, 22, 25, 0, place(88, 154, z), mesh)),
    bar("plastic-char", 18, 61, 59, 0, place(90, 207, 135), mesh),
    sheet("steel", circle(25, 20), fan, { ...mesh, holes: [circle(22, 20)] }),
    sheet("steel", circle(14, 16), fan, mesh),
    ...[0, 45, 90, 135].map((angle) => bar("steel", 50, 1, 1, 0, fan.clone().multiply(place(0, 0, 0.5, 0, 0, angle)), mesh)),
  ];
}
