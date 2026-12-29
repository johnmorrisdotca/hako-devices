// Home consoles of the eighties and nineties from one maker, their corners solved from four slanted photographs each.
import { printed } from "./printed.ts";
import type { Material, Vec3 } from "../kit.ts";
import { across, atHeight, bar, circle, dots, facing, type Gadget, inset, type Piece, place, type Point, pushed, roundRect, sheet, skin, solid, stood, stud, surface } from "../solid.ts";
import { corners } from "./handhelds.ts";
import { both, eased } from "./handhelds-wide.ts";
import { leftSlope, mainsSocket, pinJack, rightSlope, seam, slats } from "./parts.ts";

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

/** The first Saturn of 1994, as sold in Japan: grey with blue oval keys on a black band, 260 by 230 by 83 mm. */
export function saturn(): Gadget {
  const shell: Material = "console-stone";
  const T = 81.5;
  const top = (x: number, z: number, out = 0) => facing.top(x, T + out, z);
  // how the upper half rounds over: its height for each step inwards from the widest line
  const over: readonly Point[] = [[0, 57], [0, 60], [0.4, 66], [1.5, 72], [3.5, 77], [7, 80], [12, T]];
  const ring = ([by, y]: Point) => {
    const r = 8 - by * 0.45;
    return atHeight(corners(-130 + by, 130 - by, -115 + by, 115 - by, [r, r, r, r], 4), y);
  };
  // the lower half: how wide it is and how far it comes forward at each height
  const under: readonly Vec3[] = [[124, 0, 98], [125.2, 7.4, 103.6], [126.8, 16, 108.4], [128.2, 28, 111.6], [129.2, 42, 113.6], [129.6, 56, 114.4]];
  // the black band: along the top from its bowed back edge, over the rounded edge and a little down the front
  const track = [...over].reverse().map(([by, y]): Point => [115 - by, y]);
  const along = (s: number, x: number): Vec3 => {
    if (s <= track[0][0]) return [x, T + 0.2, s];
    let left = s - track[0][0];
    for (let i = 0; i + 1 < track.length; i++) {
      const [[a, b], [c, d]] = [track[i], track[i + 1]];
      const long = Math.hypot(c - a, d - b);
      if (left <= long) return [x, b + ((d - b) * left) / long + 0.3, a + ((c - a) * left) / long + 0.3];
      left -= long;
    }
    return [x, 57, 115.3];
  };
  const back = (x: number) => 92 - 18 * (x / 95) ** 2;
  const ahead = (x: number) => (Math.abs(x) < 86 ? 126 - 6 * (x / 86) ** 2 : 101 + 19 * Math.sqrt(Math.max(0, 1 - ((Math.abs(x) - 86) / 10.4) ** 2)));
  // its rows run along the bends of the edge, so that it lies on it
  const bends = track.map((_, i) => track[0][0] + track.slice(0, i).reduce((sum, [a, b], k) => sum + Math.hypot(track[k + 1][0] - a, track[k + 1][1] - b), 0));
  const strip = (columns: number, thin = 1) => {
    const xs = Array.from({ length: columns + 1 }, (_, i) => 96 * Math.sin((Math.PI / 2) * (-1 + (2 * i) / columns)));
    return surface([200, ...bends.filter((_, i) => i % thin === 0).reverse(), 98, 0].map((s) => xs.map((x) => along(Math.min(ahead(x), Math.max(back(x), s)), x))), 50);
  };
  const lid = eased(both([[0, -82.8], [26, -80.6], [46, -74], [61, -63], [70.4, -47], [75, -21], [76.4, 20], [74.4, 42], [69.6, 50], [59, 54.6], [0, 57.4]]));
  const oval = Array.from({ length: 24 }, (_, i): Point => [11.4 * Math.cos((Math.PI * i) / 12), 5 * Math.sin((Math.PI * i) / 12)]);
  const apron = both([[0, 28], [55.6, 28], [55.6, 30.6], [73, 35], [91, 43], [111, 52.4], [121.4, 55.8], [121.4, 57.4]]);
  const vents = (at: ReturnType<typeof place>) => [-83, -62.6, -42.2, -21.8, -1.4].map((z) => slats("hole", 4, 4, 1.8, 10.6, 0, at.clone().multiply(place(z, 0, 0)), { weight: 0.3, lift: 0.2 }));
  const pieces: Piece[] = [
    // four feet, the lower half, and at its back the battery's door and a post
    ...[-1, 1].map((s) => solid(shell, skin([atHeight(corners(s > 0 ? 58 : -124, s > 0 ? 124 : -58, 60, 101, [2, 2, 2, 2], 2), 0), atHeight(corners(s > 0 ? 58 : -125.4, s > 0 ? 125.4 : -58, 56, 101, [2, 2, 2, 2], 2), 9)], 40), place(), { weight: 0.4 })),
    solid(shell, skin(under.slice(1).map(([x, y]) => atHeight(corners(-x, x, -103, 101, [2, 2, 2, 2], 2), y)), 45), place(), { weight: 1 }),
    ...[-1, 1].map((s) => {
      const block = (rows: readonly Vec3[]) => skin(rows.map(([x, y, z]) => atHeight(corners(s > 0 ? 57 : -x, s > 0 ? x : -57, -z, -58, [1, 1, s > 0 ? 2 : 9, s > 0 ? 9 : 2], 4), y)), 45);
      return solid(shell, block(under), place(), { weight: 1.2, line: block([under[0], under[3], under[5]]) });
    }),
    solid("hole", skin([atHeight(corners(-129.2, 129.2, -114, 114, [7, 7, 7, 7], 3), 55.8), atHeight(corners(-129.2, 129.2, -114, 114, [7, 7, 7, 7], 3), 57.2)], 40), place(), { weight: 0, only: "mesh" }),
    bar(shell, 71, 53, 14, 1, place(92.6, 27.6, -106), { weight: 0.6 }),
    bar(shell, 8, 53, 15, 1, place(-124.6, 27.6, -106.6), { weight: 0.6 }),
    // the front below: the plate with the two sockets between the feet, and the apron of the upper half that comes down in a curve
    ...[-55.6, 55.6].map((x) => sheet("hole", roundRect(3.4, 20, 0, 1), facing.front(x, 17.4, 103.2), { weight: 0.4 })),
    bar(shell, 108.6, 21.4, 12, 0.6, place(0, 17.7, 107), { weight: 0.7 }),
    pushed("hole", apron.map(([x, y]): Point => [x, y < 57 ? y - 1 : y]), 13, 0.1, facing.front(0, 0, 101.2), { weight: 0, only: "mesh" }),
    pushed(shell, apron, 13.6, 0.7, facing.front(0, 0, 101.4), { weight: 0.9 }),
    ...[-25, 21].flatMap((x) => [
      sheet("hole", [[-13.4, -2.6], [-11, -5], [11, -5], [13.4, -2.6], [13.4, 4.6], [-13.4, 4.6]], facing.front(x, 19.4, 113.1), { weight: 0.6 }),
      bar("console-coal", 20, 2.4, 0.8, 0, facing.front(x, 18.4, 113.3), { weight: 0, only: "mesh" }),
      dots("gold", 0.6, [Array.from({ length: 9 }, (_, i): Point => [(i - 4) * 2.1, 2.4])], facing.front(x, 19.4, 113.3), { only: "mesh" }),
    ]),
    // the sides below: fine upright ribs between the feet
    ...[1, -1].flatMap((s) => {
      const wall = (z: number) => (s > 0 ? rightSlope(128, 31, z, 5) : leftSlope(-128, 31, z, 5));
      return [slats("console-slate", 29, 4, 0.7, 45, 0, wall(-1), { weight: 0, lift: 0.7, only: "mesh" }), slats("console-slate", 8, 14, 0.7, 45, 0, wall(-1), { weight: 0.2, only: "drawing" }), ...[-60, 58].map((z) => slats("hole", 1, 1, 0.9, 46, 0, wall(z), { weight: 0.4, lift: 0.7 }))];
    }),
    // the upper half
    solid(shell, skin(over.map(ring), 50), place(), { weight: 1.1, line: skin([ring([0, 57]), ring([0.6, 70]), ring([6, T])], 40) }),
    ...[1, -1].flatMap((s) => vents((s > 0 ? facing.right(129.4, 66, 0) : facing.left(-129.4, 66, 0)).multiply(place(0, 0, 0, -8)))),
    ...[1, -1].flatMap((s) => [seam([[s * 94, -74], [s * 94, 103]], 0.5, top(0, 0), { weight: 0.4 }), seam([[s * 94, -17.6], [s * 118, -17.6]], 0.5, top(0, 0), { weight: 0.4 })]),
    solid("bezel", strip(28), place(), { weight: 0.9, line: strip(12, 3) }),
    // the lid with its black slit
    sheet("hole", inset(lid, -1.4), top(0, 0), { weight: 0.6 }),
    pushed(shell, lid, 1.6, 0.9, top(0, 0), { weight: 0.9 }),
    seam([[-66, -0.6], [-44, 5], [-22, 9], [4, 12], [22, 13.2]], 0.5, top(0, 0, 1.6), { mat: "console-slate", weight: 0.3 }),
    ...printed("console-coal", "SEGA", 8, top(0, -28, 1.65), { wide: 30, weight: 0.2 }),
    ...printed("plastic-white", "SEGA SATURN", 6, top(2, 29, 1.65), { wide: 62 }),
    sheet("bezel", [[-9, -2.3], [27, -2.6], [62, -1.4], [54, 3.6], [44, 8], [34, 11.4], [24, 13], [15, 12.8], [6, 8.6]], top(0, 0, 1.6), { weight: 0.6 }),
    ...[-14, -4.6, 4.8].map((x) => sheet("console-slate", [[-1.6, -4.4], [1.4, 0], [1.8, 4.4], [-1.2, 0]], top(x, 72.6, 1.6).multiply(place(0, 0, 0, 0, 0, -22)), { weight: 0.3 })),
    // the blue keys
    ...[-70, 69.6].flatMap((x) => [
      sheet("hole", oval.map(([u, v]): Point => [u * 1.1, v * 1.2]), top(x, 101.4, 0.34).multiply(place(0, 0, 0, 0, 0, 27)), { weight: 0, only: "mesh" as const }),
      pushed("console-blue", oval, 2, 0.9, top(x, 101.4, 0.2).multiply(place(0, 0, 0, 0, 0, 27)), { weight: 0.7 }),
    ]),
    pushed("console-blue", [[-22, -3], [-11, -4.2], [0, -4.6], [11, -4.2], [22, -3], [20, 4.4], [0, 3.4], [-20, 4.4]], 2.4, 0.8, facing.top(0, T - 0.4, 102.4).multiply(place(0, 0, 0, 6)), { weight: 0.7 }),
    // the flap over the cartridge
    seam([[-70, 107], [-62, 73], [0, 70.6], [62, 73], [70, 107]], 0.5, top(0, 0), { mat: "console-slate", weight: 0.4 }),
    sheet("hole", roundRect(117, 17, 1, 2), top(0, -94), { weight: 0.4 }),
    pushed("console-coal", roundRect(115, 13.4, 1, 2), 0.8, 0.4, top(0, -93.4), { weight: 0.6 }),
    pushed("console-coal", roundRect(95, 16, 0.8, 2), 1.4, 0.5, top(0, -94), { weight: 0.6 }),
    pushed("console-ash", roundRect(66, 4.2, 2, 3), 1.7, 0.2, top(0, -94), { weight: 0.4 }),
    // behind: slots under the rim, the label, the sockets, the battery's door
    ...[[41.7, 2], [18.2, 5], [-13.8, 4], [-47.3, 5]].map(([x, n]) => slats("hole", n, 5.8, 2.8, 8.4, 0, facing.back(x, 63.4, -114.6), { weight: 0.3, lift: 0.2 })),
    sheet("plastic-char", roundRect(90, 26, 0.6, 1), facing.back(-1, 26.6, -101), { weight: 0.5 }),
    ...mainsSocket(facing.back(-88, 40, -101)),
    sheet("hole", roundRect(21, 7.4, 0.4, 1), facing.back(-67, 19.6, -101), { weight: 0.5 }),
    stud("steel", 6, 0.8, 0.3, facing.back(-93, 20, -101), { weight: 0.5 }, 24),
    sheet("hole", circle(5, 24), facing.back(-93, 20, -101.8), { weight: 0 }),
    seam([[-60.6, 46], [-60.6, 10], [-126, 10], [-126, 46], [-60.6, 46]], 0.5, facing.back(0, 0, -113), { weight: 0.5 }),
    pushed(shell, roundRect(22, 3, 0.4, 1), 1.4, 0.4, facing.back(100, 52, -113), { weight: 0.5 }),
    // the underside: slots, the label and the pads of the feet
    ...[[-82, 30], [-82, 6], [-82, -18], [70, 30], [70, 6], [70, -18]].map(([x, z]) => slats("hole", 6, 3.6, 1.6, 20, 0, facing.bottom(x, 7.4, z), { weight: 0.3 })),
    sheet("plastic-char", roundRect(58, 40, 0.6, 1), facing.bottom(-4, 7.4, 6), { weight: 0.4 }),
    ...[[-104, 80], [104, 80], [-104, -82], [104, -82]].map(([x, z]) => sheet("rubber", roundRect(18, 11, 0.6, 1), facing.bottom(x, 0, z), { weight: 0.4 })),
  ];
  return { pieces, prints: [{ id: "front", at: [0, T + 1.9, 34], turn: [-90, 0, 0], w: 80, h: 10 }] };
}
