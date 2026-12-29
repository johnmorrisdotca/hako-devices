import type { Vec3 } from "../kit.ts";
import { bar, circle, facing, type Gadget, lit, type Piece, place, type Point, pushed, roundRect, sheet, skin, solid } from "../solid.ts";
import { button } from "./controllers.ts";
import { seam } from "./parts.ts";
import { detail } from "./playstation-controls.ts";
import { cap, face, pad, thumb } from "./playstation-faces.ts";

// Sections of the grips, from the rounded tips to the shoulder housing.
// Each row gives height, centre across, width, back, front and the lip of the white shell.
const sections = [
  [0, 151, 14, -53, -29, 150], [2, 151, 23, -61, -21, 148],
  [12, 151, 34, -64, -8, 143], [35, 151, 44, -54, 6, 141],
  [61, 150, 52, -45, 16, 139], [77, 149, 56, -41, 20, 142],
  [91, 149, 58, -38, 20, 138], [103, 149, 58, -35, 20, 132],
  [119, 150, 55, -33, 20, 133], [135, 150, 49, -29, 20, 134],
  [142, 149, 40, -26, 19, 135], [145, 148, 33, -23, 17, 136],
];

function grip(side: number): Piece[] {
  const rows = sections.map(([y, x, width, back, front, lip]) => {
    const left = x - width / 2;
    const right = x + width / 2;
    const mid = (back + front) / 2;
    const r = width / 2;
    const cut = Math.max(left + 3, lip);
    const local: Point[] = [
      [cut, front], [right - r * 0.38, front], [right - r * 0.14, front - 2],
      [right - 0.6, front - 6], [right, mid], [right - r * 0.18, back + 6],
      [right - r * 0.55, back + 1], [x, back], [left + r * 0.4, back + 3],
      [left + 1, mid - 6], [left, mid], [left + 1, front - 8], [left + 3, front - 3], [cut - 1.5, front],
    ];
    return local.map(([u, z]): Vec3 => [side * u, y, z]);
  });
  const outward = (row: Vec3[]) => side < 0 ? row.reverse() : row;
  const dark = rows.map((row) => outward([row[13], ...row.slice(8, 13)]));
  const white = rows.map((row) => outward([...row.slice(0, 9), row[13]]));
  const light = rows.map((row) => outward([row[13], row[0], [row[0][0], row[0][1], row[0][2] - 1]]));
  const body = (profile: Vec3[][]) => skin(profile.filter((_, i) => i % 3 === 0 || i === profile.length - 1));
  const pieces: Piece[] = [
    solid("console-night", skin(dark, 45), place(), { plain: true, weight: 0.8, line: body(dark) }),
    solid("pocket-shell", skin(white, 45), place(), { plain: true, weight: 1.1, line: body(white) }),
    solid("sign-sky", skin(light, 40), place(), detail),
  ];
  const shoulder = side < 0 ? "l" : "r";
  for (const [i, z] of [8, -14].entries()) {
    const at = facing.top(side * 150, 143, z);
    const name = shoulder + (i + 1);
    const press = { names: [name], travel: i ? 2.8 : 1.3 };
    const shape = roundRect(30, i ? 15 : 12, 5, 3);
    pieces.push(pushed("console-night", shape, i ? 9 : 5, 1.6, at, { weight: 0.7, plain: true, press }, 2));
  }
  const at = facing.front(side * 152, 110, 20);
  pieces.push(...pad(at, side < 0, 14.4, "pocket-key", "console-slate"));
  const stick = facing.front(side * 128, 78, 20.5);
  pieces.push(
    face("console-night", circle(16.5, 24), 1.5, [circle(15, 24)], facing.front(side * 128, 78, 21.5), 0.7),
    sheet("hole", circle(15, 24), stick, { weight: 0.5 }),
    ...thumb(stick, 11.8, "rubber", shoulder + "3", true),
    cap(side < 0 ? "create" : "options", facing.front(side * 138, 133, 20), 5.6, 10, "pocket-key"),
    ...button(side < 0 ? "home" : "mute", 0.65, "console-cinder", 4.7, 1.55, facing.front(side * 119, 128, 20), { seg: 16, edge: 0.55 }),
  );
  if (side > 0) pieces.push(sheet("pad-yellow", roundRect(10, 2.4, 1, 2), facing.front(119, 119, 20), detail));
  return pieces;
}

export function portal(): Gadget {
  const rim = roundRect(216, 130, 7, 3);
  const front = facing.front(0, 76, 20);
  const pieces: Piece[] = [
    pushed("console-night", rim, 21, 2, facing.front(0, 76, -3), { plain: true }, 2),
    face("portable-black", rim, 2, [roundRect(179, 101, 1.8, 2)], front, 1),
    lit(177.6, 99.9, facing.front(0, 76, 19.85), { kind: "panel", pixels: [1920, 1080], radius: 1.2 }),
    ...[-1, 1].map((side) => bar("console-night", 31, 103, 47, 2, place(side * 119, 86, -3.5), { weight: 0.65 }, 2)),
    ...grip(-1), ...grip(1),
  ];
  for (const [i, name] of ["power", "link", "volume-down", "volume-up"].entries()) {
    const x = [-96, -77, 78, 95][i];
    const at = facing.top(x, 141, 8);
    const key = cap(name, at, 13, 5, "console-slate");
    pieces.push(key);
    if (i > 1) {
      const mark = facing.top(x, 142.4, 8);
      const ink = { ...detail, mat: "console-silver" as const, press: key.press };
      pieces.push(seam([[-2, 0], [2, 0]], 0.45, mark, ink));
      if (i === 3) pieces.push(seam([[0, -2], [0, 2]], 0.45, mark, ink));
    }
  }
  return { pieces };
}
