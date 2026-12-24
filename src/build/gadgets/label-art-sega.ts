// Pictures of our own for the labels of the cartridges in cartridges-sega.ts, in the manner of label-art.ts.
import { inset, type Point, roundRect } from "../solid.ts";
import type { Label } from "../sticker.ts";
import { disc, label, type Laying, oval, under } from "./label-art.ts";
import { notice, type Pair, pair, type Size } from "./label-art-western.ts";

const box = (x0: number, y0: number, x1: number, y1: number): Point[] => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];

/** A windmill over its tulip fields in the evening: the Western cartridge of the Mega Drive. Its foot is at the bottom of the paper. */
export function windmill(w: number, h: number, r: number, back: Size, lay: Laying, layBack: Laying): Pair {
  const inks = ["#f0c288", "#e88f5c", "#6f3529", "#f1e9d8", "#3f7a4b", "#cf3a3c", "#efc33c", "#332f48", "#7db0c6"];
  const [R, L, B] = [w / 2, -w / 2, -h / 2];
  const LAND = -5;
  // the beds of the field run to one point on the horizon
  const far = -9;
  const bed = (x0: number, x1: number): Point[] => [[far - 0.4 + x0 * 0.03, LAND], [x0, B + 0.6], [x1, B + 0.6], [far + 0.4 + x1 * 0.03, LAND]];
  const mill = { x: 19, y: 11.6 };
  const sail = (turn: number): Point[][] => {
    const [c, s] = [Math.cos((turn * Math.PI) / 180), Math.sin((turn * Math.PI) / 180)];
    const at = (u: number, v: number): Point => [mill.x + u * c - v * s, mill.y + u * s + v * c];
    return [[at(3, 0.3), at(14.6, 0.3), at(14.6, 3), at(3, 2.4)]];
  };
  const arm = (turn: number): Point[] => {
    const [c, s] = [Math.cos((turn * Math.PI) / 180), Math.sin((turn * Math.PI) / 180)];
    return ([[-15, -0.35], [15, -0.35], [15, 0.35], [-15, 0.35]] as const).map(([u, v]): Point => [mill.x + u * c - v * s, mill.y + u * s + v * c]);
  };
  const TURN = 24;
  const bird = (x: number, y: number, size: number): Point[] => [[x - size, y + size * 0.5], [x, y], [x + size, y + size * 0.5], [x, y - size * 0.22]];
  const front = label(roundRect(w, h, r, 4), inks, [
    { ink: 1, of: [disc(-20, LAND + 3, 10.4, 40)] },
    { ink: 3, of: [[[-39, 12.6], [-27, 12.6], [-29, 13.6], [-33, 14.6], [-37, 13.8]], [[-14, 17.4], [0, 17.4], [-3, 18.6], [-8, 19.4], [-12, 18.4]]] },
    { ink: 4, of: [under(w, h, r, [[R, LAND + 2.4], [30, LAND + 3], [20, LAND + 2.2], [8, LAND + 0.4], [-14, LAND], [-30, LAND + 1.4], [L, LAND + 1]])] },
    { ink: 5, of: [bed(-36, -25), bed(-3, 8), bed(30, 40)] },
    { ink: 6, of: [bed(-20, -8), bed(13, 25)] },
    { ink: 8, of: [[[L, LAND - 1.6], [L, LAND - 3], [-14, LAND - 0.5], [-14, LAND]]] },
    { ink: 2, of: [[[13.4, LAND + 1.6], [24.6, LAND + 1.6], [22, mill.y + 1.4], [16, mill.y + 1.4]]] },
    { ink: 7, of: [[[15, mill.y + 1.2], [23, mill.y + 1.2], [22, mill.y + 4], [19, mill.y + 5.4], [16, mill.y + 4]], box(17.8, LAND + 1.6, 20.2, LAND + 6), arm(TURN), arm(TURN + 90), bird(-28, 18.6, 1.8), bird(-23.4, 20.6, 1.4)] },
    { ink: 3, of: [...[0, 90, 180, 270].flatMap((turn) => sail(TURN + turn)), box(18.2, 2.2, 19.8, 4.6)] },
    { ink: 7, of: [disc(mill.x, mill.y, 0.9, 14)] },
  ], lay);
  return pair(front, notice(back, inks, 7, 3, layBack), inks, 7);
}

/** A street of houses by night with their windows lit, as long and low as the paper is: the cartridge of the Master System. */
export function streetAtNight(w: number, h: number, r: number, back: Size, lay: Laying, layBack: Laying): Pair {
  const inks = ["#22305c", "#3c4c82", "#b8503a", "#efb544", "#ece3cd", "#3f7f7c", "#141829", "#8b6a9c", "#cf9a62"];
  const [R, L, B] = [w / 2, -w / 2, -h / 2];
  const FOOT = B + 2;
  // each house: its left edge, its width, its height, the shape of its roof and its colour
  const houses = ([[-50, 9.4, 6.2, "gable", 2], [-40.2, 7.6, 7.6, "flat", 5], [-32.2, 10.4, 5.2, "gable", 7], [-21.4, 7.4, 8, "step", 2], [-13.6, 9.2, 6.4, "gable", 8], [-4, 6.8, 8.6, "flat", 5], [3.2, 10.6, 5.6, "gable", 2], [14.2, 7.6, 7.6, "step", 7], [32.4, 8.8, 7, "gable", 5], [41.6, 8.4, 5.6, "step", 8]] as const).map(([x, wide, high, roof, ink]) => ({ x, wide, high, roof, ink }));
  const walls = (ink: number) => houses.filter((house) => house.ink === ink).flatMap(({ x, wide, high, roof }): Point[][] => {
    const top = FOOT + high;
    const steps: Point[][] = roof === "step" ? [box(x + wide * 0.18, top, x + wide * 0.82, top + 1.1), box(x + wide * 0.36, top + 1.1, x + wide * 0.64, top + 2.1)] : [];
    return [box(x, FOOT, x + wide, top), ...steps];
  });
  const roofs = houses.flatMap(({ x, wide, high, roof }): Point[][] => (roof === "gable" ? [[[x - 0.5, FOOT + high], [x + wide + 0.5, FOOT + high], [x + wide / 2, FOOT + high + 3]]] : roof === "flat" ? [box(x - 0.3, FOOT + high, x + wide + 0.3, FOOT + high + 0.7), box(x + wide * 0.6, FOOT + high + 0.7, x + wide * 0.78, FOOT + high + 2)] : []));
  const doors = houses.map(({ x, wide }, i) => box(x + wide * (i % 2 ? 0.14 : 0.66), FOOT, x + wide * (i % 2 ? 0.14 : 0.66) + 1.7, FOOT + 2.6));
  const windows = (lit: boolean) => houses.flatMap(({ x, wide, high }, i) => [0, 1, 2].flatMap((across) => [0, 1].flatMap((up): Point[][] => {
    const [u, v] = [x + wide * (0.16 + across * 0.28), FOOT + 0.9 + up * 2.9];
    const door = up === 0 && across === (i % 2 ? 0 : 2);
    return door || v + 1.6 > FOOT + high - 0.4 || ((i * 3 + across + up * 2) % 4 !== 0) !== lit ? [] : [box(u, v, u + 1.4, v + 1.6)];
  })));
  const front = label(roundRect(w, h, r, 4), inks, [
    { ink: 1, of: [under(w, h, r, [[R, -1], [44, 1.4], [35, 0.2], [25, 3], [12, 1], [-3, 3.4], [-18, 1.6], [-30, 3], [-44, 1.4], [L, 2.4]])] },
    { ink: 4, of: [disc(25.6, 3.4, 2.7, 30), ...[[-46, 6], [-29, 5.8], [-10, 6.2], [10.6, 5], [19, 5.8], [48.6, 5.2]].map(([x, y], i) => disc(x, y, i % 2 ? 0.24 : 0.36, 8))] },
    { ink: 6, of: [under(w, h, r, [[R, FOOT + 0.05], [L, FOOT + 0.05]]), ...roofs, box(24.2, FOOT, 24.8, FOOT + 5.4), box(28.4, FOOT, 28.9, FOOT + 3)] },
    { ink: 2, of: walls(2) },
    { ink: 5, of: [...walls(5), disc(28.65, FOOT + 4.2, 1.9, 18)] },
    { ink: 7, of: walls(7) },
    { ink: 8, of: walls(8) },
    { ink: 6, of: [...doors, ...windows(false)] },
    { ink: 3, of: [...windows(true), disc(24.5, FOOT + 5.6, 0.8, 14)] },
  ], lay);
  return pair(front, notice(back, inks, 6, 4, layBack), inks, 6);
}

/** Tea for one on a checked cloth: the cartridge of the Game Gear. */
export function teapot(paper: readonly Point[], lay: Laying): Label {
  const right = Math.max(...paper.map(([x]) => x));
  const [L, B] = [-right, Math.min(...paper.map(([, y]) => y))];
  const TABLE = -6;
  // the cloth is a board of squares, cut by the edge of the paper a little inside its round corners
  const step = (2 * right) / 11;
  const squares = Array.from({ length: 33 }, (_, i) => ({ col: i % 11, row: Math.floor(i / 11) })).filter(({ col, row }) => (col + row) % 2 === 0).map(({ col, row }) => {
    const high = (TABLE - B) / 3;
    const [x, y] = [L + col * step, TABLE - (row + 1) * high];
    return box(Math.max(x, L + 0.8), Math.max(y, B + 0.8), Math.min(x + step, right - 0.8), y + high);
  });
  const pot = oval(-6, -0.6, 11.4, 8.6, 0, 36);
  const spout: Point[] = [[3, -4], [5.6, -3.4], [9, 0.6], [12, 6], [10, 6.6], [7.4, 3.6], [3.4, 2.4]];
  const curl = (x: number, y: number, size: number): Point[] => {
    const side = (by: number) => Array.from({ length: 13 }, (_, k): Point => [x + size * 1.3 * Math.sin((k / 12) * 2 * Math.PI) + by * Math.sin((Math.PI * (k + 0.6)) / 13.2), y + (k / 12) * size * 7]);
    return [...side(0.5), ...side(-0.5).reverse()];
  };
  return label(paper, ["#f3d9b8", "#e2563f", "#2f6d8c", "#f7f1e2", "#1f4a63", "#f2bd3d", "#5f9a55", "#c8853f", "#e9b98f"], [
    { ink: 8, of: [disc(-6, 3, 15.4, 44)] },
    { ink: 3, of: [[...paper.filter(([, y]) => y < B + 4), [right, TABLE] as Point, [L, TABLE] as Point].sort((a, b) => Math.atan2(a[1] - (B + TABLE) / 2, a[0]) - Math.atan2(b[1] - (B + TABLE) / 2, b[0])), curl(12.6, 7.6, 1.1), curl(19.4, -0.4, 0.8)] },
    { ink: 1, of: squares },
    { ink: 4, of: [oval(-6, -9, 10.6, 1.4, 0, 24), oval(17.6, -9.6, 8, 1.2, 0, 24), [[-15.4, 3.4], [-18.6, 4.6], [-22, 2.4], [-22.4, -2], [-19.4, -5.6], [-14.6, -5.4], [-14.4, -3.6], [-18.2, -3.8], [-20.2, -1.4], [-20, 1.6], [-18.2, 2.8], [-15.4, 1.6]]] },
    { ink: 2, of: [pot, spout, [[-11.6, 6.6], [-0.4, 6.6], [-1.6, 8.6], [-10.4, 8.6]], disc(-6, 9.8, 1.5, 18)] },
    { ink: 3, of: [oval(17.6, -8.8, 7.2, 1, 0, 24), [[11.8, -2], [23.4, -2], [22.4, -6], [20.4, -8.6], [14.8, -8.6], [12.8, -6]], oval(-10.6, 2.4, 1, 2.6, -28, 14)] },
    { ink: 7, of: [oval(17.6, -2, 5.2, 0.8, 0, 22)] },
    { ink: 5, of: [disc(-6, -1, 2.1, 20), ...[0, 60, 120, 180, 240, 300].map((turn) => disc(-6 + 4 * Math.cos((turn * Math.PI) / 180), -1 + 4 * Math.sin((turn * Math.PI) / 180), 1.5, 14))] },
    { ink: 6, of: [oval(-13, -3.4, 1.9, 0.8, 40, 12), oval(1, -3.4, 1.9, 0.8, -40, 12)] },
    { ink: 1, of: [inset(disc(-6, -1, 1.2, 14), 0.05), oval(17.6, -5.2, 1, 1, 0, 14)] },
  ], lay);
}
