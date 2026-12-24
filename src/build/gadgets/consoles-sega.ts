// Home consoles of the eighties and nineties from one maker, their corners solved from four slanted photographs each.
import type { Material, Vec3 } from "../kit.ts";
import { across, atHeight, bar, circle, dots, facing, type Gadget, type Piece, place, type Point, pushed, roundRect, sheet, skin, solid, stood } from "../solid.ts";
import { pinJack, seam, slats } from "./parts.ts";

/** The first one of 1986, black, a low roof of flat faces with a red plate: 365 by 170 by 70 mm. */
export function masterSystem(): Gadget {
  const shell: Material = "console-ash";
  // half widths, heights and depths of the roof's corners: the wall's back end, its front end, the band's edge, the ridge's back and front
  const roof = (...corner: readonly Vec3[]): Vec3[] => [...corner, ...[...corner].reverse().map(([x, y, z]): Vec3 => [-x, y, z])];
  const wall = roof([182.5, 11, -85], [182.5, 11, 53], [182.5, 11, 66]);
  const brow = roof([182.5, 43.2, -85], [182.5, 42.8, 53], [182.5, 39, 66]);
  const ridge = roof([133, 66, -54.3], [132, 66, -23.4], [132, 66, -23.4]);
  // places on the front slope and on the band below it, from their upper edges down; on the back slope from its ridge down
  const slope = (x: number, down: number, out = 0) => place(x, 66, -23.4, -73.2).multiply(place(0, -down, out));
  const band = (x: number, down: number) => place(x, 39, 66, -67.9).multiply(place(0, -down, 0));
  const behind = (x: number, down: number) => facing.back(x, 66, -54.3).multiply(place(0, 0, 0, -53.4)).multiply(place(0, -down, 0));
  const roofAt = (x: number, z: number, out = 0) => facing.top(x, 66 + out, z);
  const lip = (x0: number, x1: number) => {
    const profile: readonly Point[] = [[66, 39], [84.6, 31.5], [85, 31], [85, 11], [66, 11]];
    return solid(shell, skin([across(profile, x0), across(profile, x1)], 30), place(), { weight: 1.2 });
  };
  const foot = (x: number, z0: number, z1: number): Point[] => [[x, z0], [x, z1], [-x, z1], [-x, z0]];
  const plug = (x: number): Piece[] => [
    sheet("hole", [[8.6, 4.6], [-8.6, 4.6], [-7, -4.6], [7, -4.6]], facing.front(x, 20.4, 85), { weight: 0.6 }),
    dots("steel", 0.6, [[-4.8, -2.4, 0, 2.4, 4.8].map((u): Point => [u, 1.6]), [-3.6, -1.2, 1.2, 3.6].map((u): Point => [u, -1.6])], facing.front(x, 20.4, 85.2), { only: "mesh" }),
  ];
  const switchKey = (x: number): Piece[] => [
    sheet("console-pale", roundRect(56, 11.6, 0.3, 1), slope(x, 21.2, 0.34), { weight: 0, only: "mesh" }),
    sheet("plastic-black", roundRect(55, 10.6, 0.3, 1), slope(x, 21.2, 0.38), { weight: 0.5 }),
  ];
  const pieces: Piece[] = [
    // the tray below, then the roof, its front band in two parts with the card's bay between them
    solid("console-coal", skin([atHeight(foot(180, -83, 80), 0), atHeight(foot(181.4, -84, 82), 11)], 30), place(), { weight: 1 }),
    solid(shell, skin([wall, brow, ridge], 8), place(), { weight: 1.6 }),
    solid(shell, skin([across([[66, 14.6], [84, 14.6], [84, 11], [66, 11]], 54), across([[66, 14.6], [84, 14.6], [84, 11], [66, 11]], 113)], 30), place(), { weight: 0.8 }),
    sheet("hole", roundRect(57, 21, 0, 1), facing.front(83.5, 26.2, 66), { weight: 0.5 }),
    lip(-182.5, 55),
    lip(112, 182.5),
    // the front slope and its band are darker than the rest
    sheet("console-coal", [[-180.8, -92.6], [180.8, -92.6], [180.8, -80], [131.4, -0.4], [-131.4, -0.4], [-180.8, -80]], slope(0, 0), { weight: 0, lift: 0.1, only: "mesh" }),
    ...[[-182, 54.6], [112.4, 182]].map(([a, b]) => sheet("console-coal", [[a, -19.6], [b, -19.6], [b, -0.4], [a, -0.4]], band(0, 0), { weight: 0, lift: 0.1, only: "mesh" })),
    ...[[-17, 27], [17, 27], [147, 33]].map(([x, w]) => seam([...roundRect(w, 4.6, 0, 1), [w / 2, -2.3]], 0.6, band(x, 14).multiply(place(0, 0, 0.16)), { mat: "console-white", weight: 0.3 })),
    seam([[-181.6, 0], [181.6, 0]], 1.7, slope(0, 90.4, 0.2), { mat: "console-scarlet", weight: 0.6 }),
    // the red plate with its two keys, and the plan printed on it, without its words
    sheet("console-scarlet", [[5, -84], [123.6, -84], [123.6, -1.6], [5, -1.6]], slope(0, 0), { weight: 0.8, lift: 0.3 }),
    sheet("plastic-black", roundRect(118.6, 15, 0.2, 1), slope(64.3, 21.2), { weight: 0.6, lift: 0.34 }),
    ...switchKey(34.8),
    ...switchKey(93.6),
    ...[21.4, 107].map((x) => pushed("plastic-char", roundRect(22, 9.4, 0.6, 1), 4.4, 0.6, slope(x, 21, 0.3), { weight: 0.7 })),
    sheet("console-white", [[27.4, -63.4], [69, -53], [27.4, -43.6]], slope(0, 0), { weight: 0.5, lift: 0.36 }),
    sheet("plastic-black", [[29, -60.8], [63, -53.2], [29, -46]], slope(0, 0), { weight: 0, lift: 0.42 }),
    sheet("console-white", roundRect(23, 12, 0, 1), slope(102.4, 54), { weight: 0.5, lift: 0.36 }),
    sheet("plastic-black", roundRect(21, 10, 0, 1), slope(102.4, 54), { weight: 0, lift: 0.42 }),
    seam([[69, -53.2], [90.8, -53.2]], 0.5, slope(0, 0, 0.36), { mat: "console-white", weight: 0.3 }),
    sheet("plastic-black", roundRect(114, 4.4, 0, 1), slope(64.3, 77.2), { weight: 0.4, lift: 0.36 }),
    // the bay of the cartridge on the flat of the roof, its bright flap and its two corner blocks
    pushed("plastic-char", roundRect(120.6, 38, 0.6, 1), 1, 0.4, roofAt(65, -40.6, -0.4), { weight: 0.7 }),
    sheet("hole", roundRect(114, 27, 0.4, 1), roofAt(65, -38.4, 0.6), { weight: 0.5 }),
    bar("console-stone", 104, 1.4, 6, 0.4, place(65, 66.7, -43), { weight: 0.5 }),
    ...[12.4, 117.6].map((x) => bar("plastic-black", 7, 2.4, 9, 0.6, place(x, 67.2, -44), { weight: 0.4 })),
    // the front: the power key, the two plugs for the controllers
    pushed(shell, roundRect(30, 18.4, 0.8, 1), 3, 0.8, facing.front(-139, 19.4, 85), { weight: 0.8 }),
    sheet("console-white", roundRect(34.4, 8, 0, 1), band(-136, 13.6), { weight: 0, lift: 0.14, only: "mesh" }),
    sheet("console-scarlet", roundRect(33, 6.8, 0, 1), band(-136, 13.6), { weight: 0.4, lift: 0.2 }),
    seam([[-32, 11], [-32, 27.6], [29, 27.6], [29, 11]], 0.6, facing.front(0, 0, 85), { weight: 0.5 }),
    ...plug(-17),
    ...plug(15),
    // the vents: tall slots in both side walls, three rows of small ones along the back slope, a comb under the back
    ...[1, -1].map((s) => slats("hole", 25, 4.9, 2, 24, 0, s > 0 ? facing.right(182.5, 29.6, -15) : facing.left(-182.5, 29.6, -15), { weight: 0.3, lift: 0.3 })),
    ...[13.2, 19.5, 25.8].map((down) => slats("hole", 47, 5.7, 3.8, 4.8, 0, behind(0, down), { weight: 0, only: "mesh", lift: 0.24 })),
    dots("hole", 1.5, [13.2, 19.5, 25.8].map((down) => Array.from({ length: 47 }, (_, i): Point => [(i - 23) * 5.7, -down])), behind(0, 0), { only: "drawing" }),
    slats("hole", 22, 5.6, 2.8, 6, 0, facing.back(-69, 3.4, -83.4), { weight: 0.3 }),
    // the sockets behind
    sheet("plastic-black", roundRect(86, 24, 0.6, 1), facing.back(-104, 26.6, -85), { weight: 0.5 }),
    ...[[-77, 27.4, 7.4], [-138, 25.4, 4.2]].flatMap(([x, y, r]) => [sheet("steel", circle(r + 0.6, 26), facing.back(x, y, -85), { weight: 0.5, lift: 0.14 }), sheet("hole", circle(r, 26), facing.back(x, y, -85), { weight: 0, lift: 0.2 })]),
    sheet("hole", roundRect(7, 7, 0, 1), facing.back(-100, 25.4, -85), { weight: 0.4, lift: 0.14 }),
    ...pinJack("wire-red", 4.6, 1.6, facing.back(-118, 25.4, -85)),
    ...[[-150, 60], [150, 60], [-150, -64], [150, -64]].map(([x, z]) => stood("rubber", circle(6, 18), 0.6, 0.2, place(x, -0.4, z), { weight: 0.3 })),
  ];
  return { pieces, prints: [{ id: "front", at: [-80, 54, 17], turn: [-73.2, 0, 0], w: 100, h: 10 }] };
}
