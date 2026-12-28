// The launch hard drive. Its 20 GB case hooks under the lip at the back.
// The removable assembly is drawn in the same orientation as the console.
import { bar, circle, dots, facing, type Gadget, grid, type Piece, place, type Point, pushed, roundRect, sheet, skin, solid } from "../solid.ts";
import { button } from "./controllers.ts";
import { layer, plate } from "./flat-shell.ts";
import { left, mesh } from "./xbox-360-case.ts";

const ash = "pad-ash";
const trim = "stick-steel";
const end = 66;
const cap: Point[] = [
  [-124, 0], [end, 0], [end, -3.6], [52, -3.6], [46, -4.6], [41, -7.8],
  [36, -12.6], [31, -15.4], [24, -16.5], [-118, -16.5], [-122, -15.3], [-124, -12],
];
// The two rear corners turn into the straight edges of the drive.
const rim = (y: number, inset: number) => cap.map(([z, x]): [number, number, number] =>
  [x, y, z + inset * Math.min(1, Math.max(0, (-z - 104) / 15))]);

export function hardDrive(): Gadget {
  const side = facing.left(-16.5, 42, -43);
  const socket = facing.right(0, 24, 39);
  const catchAt = facing.left(-3.6, 42, 58);
  const pieces: Piece[] = [
    solid(ash, skin([rim(4.5, 13), rim(5.5, 8), rim(8, 4), rim(12, 1.2), rim(17, 0),
      rim(67, 0), rim(72, 1.2), rim(76, 4), rim(78.5, 8), rim(79.5, 13)], 46), place(), { weight: 1.1, plain: true }),
    sheet("plastic-mid-grey", roundRect(109, 32, 15, 5), side, { weight: 0.6, lift: 0.15 }),
    pushed("player-mirror", roundRect(96, 22, 10.5, 5), 1.4, 0.6, side, { plain: true, weight: 0.7 }, 1),
    ...button("release", 1.1, ash, 6.1, 1.6, catchAt, { edge: 0.5, seg: 16 }),
    bar("plug-grey", 5.5, 12, 3, 0, facing.right(0, 42, -121.5), mesh),
    bar("plug-grey", 4, 12, 3, 0, facing.right(0, 42, 62), mesh),
    bar("pad-dove", 23, 12, 0.9, 0, facing.right(0, 42, 53), { weight: 0.4, plain: true }),
    dots("hole", 1.7, grid(4, 5, 12, 11, { stagger: true }), facing.right(0, 42, -89), { only: "drawing" }),
    ...grid(8, 9, 6.3, 6.6, { stagger: true, keep: (x, y) => Math.abs(x) < 10 || Math.abs(y) > 19 || x < -16 })
      .flatMap(row => row.map(([x, y]) => sheet("hole", circle(1.6, 5, x, y), facing.right(0, 42, -89), mesh))),
    solid(trim, layer(roundRect(25, 10.8, 2, 2), 0, 5.2, [roundRect(21.6, 7.6, 1.5, 2)]), socket, { weight: 0.7, plain: true }),
    bar("plug-grey", 20.5, 5.7, 5.5, 0, socket, mesh),
    ...Array.from({ length: 12 }, (_, i) => bar("pad-gold", 0.8, 3.5, 0.5, 0, facing.right(5.5, 24, 48.9 - i * 1.8), mesh)),
  ];
  return { pieces };
}

export function driveBay(): Piece[] {
  const at = facing.left(left, 42, -29);
  const socket = facing.left(left, 24, 39);
  const seat = facing.left(left, 42, 56);
  const socketHole = roundRect(26.4, 12, 2, 3);
  const catchHole = roundRect(20, 18, 8, 4);
  const holes = [
    plate(54.8, -24, 81.2, -12, 2, 3),
    plate(75, -9, 95, 9, 8, 4),
    plate(-96, -7, -88, 7, 1.5, 2),
  ];
  return [
    sheet(ash, plate(-97, -37, 97, 37, 4, 3), at, { ...mesh, holes, lift: 0.3 }),
    solid("plug-grey", layer(roundRect(30, 15, 2.5, 3), 0.3, 0.6, [socketHole]), socket, mesh),
    sheet("hole", socketHole, facing.left(left + 7.9, 24, 39), mesh),
    bar("plug-grey", 20, 2, 1.5, 0, facing.left(left + 7.8, 24, 39), mesh),
    solid("plastic-mid-grey", layer(roundRect(25, 22, 10, 4), 0.3, 0.8, [catchHole]), seat, mesh),
    sheet("plug-grey", catchHole, facing.left(left + 5.2, 42, 56), mesh),
    sheet("hole", roundRect(8, 14, 1.5, 2), facing.left(left + 7.9, 42, -121), mesh),
    ...[29, 55].flatMap(y => [
      bar("pad-dove", 21, 5.4, 0.9, 0, facing.left(left, y, 57), mesh),
      bar("plug-grey", 19, 1.4, 1.4, 0, facing.left(left, y, 57), mesh),
    ]),
  ];
}
