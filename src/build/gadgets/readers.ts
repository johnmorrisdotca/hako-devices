// Machines for reading books.
import { earphones } from "../bore.ts";
import { port } from "../ports.ts";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { type DeviceState, placesOf } from "../../moving.ts";
import { capGeometry } from "../caps.ts";
import { type Doored, doorOf, opens } from "../doors.ts";
import { inkOn, legendGeometry } from "../legends.ts";
import { cyl, type Vec3 } from "../kit.ts";
import type { Lay } from "../placing.ts";
import { bar, circle, facing, type Gadget, lit, moveAll, place, type Point, pushed, roundRect, sheet, skin, solid, surface, wire } from "../solid.ts";
import { fitted } from "./organiser-parts.ts";

const { cos, PI, sin } = Math;

/** Outline of the first Kindle's front, seen straight on: from its top edge down, where its left side, the fold of its right side and its right edge are (followed on a photograph of its front). */
const KINDLE_EDGES: readonly (readonly [number, number, number, number])[] = [
  [0, 1.2, 125, 129.4],
  [8, 0.7, 126, 132],
  [40, 0.2, 127, 134],
  [134, 0, 128, 135],
  [150.5, 0.3, 128.6, 134.9],
  [191, 4.4, 131, 132.6],
];

/** The first reader's pack, with its leads tucked into the notch beside it. */
export function kindleBattery(): Gadget {
  return { pieces: [
    bar("console-ash", 68, 5.6, 39, 0.6, place(0, 2.8, 0), { weight: 1 }, 1),
    sheet("plastic-grey", roundRect(65.8, 36.6, 0.8, 2), facing.bottom(0, 0, 0), { weight: 0.5 }),
    ...[-13, 13].map(z => bar("plastic-char", 1.2, 2.6, 3, 0.2, place(-34, 3, z), { weight: 0.4 }, 1)),
    bar("plastic-white", 3.2, 2.2, 5.4, 0.3, place(35.9, 3, -5), { weight: 0.4 }, 1),
    ...(["wire-red", "plastic-white"] as const).map((mat, i) => wire(mat, [[34, 2, 2 + i], [36, 2, 1 + i], [36.4, 2, -1 + i], [36, 3, -3 + i]], 0.4, { weight: 0.4 })),
  ] };
}

/**
 * The first Kindle: 135 by 191 by 18 mm. A white slab that thins from its rounded back at the left to its right edge, page keys along both sides, a screen of electronic paper with a silver strip for
 * the cursor beside it, a wheel, and two fans of small tilted keys. Lies on its back.
 */
export function kindle(_lay?: Lay, state?: DeviceState): Doored {
  const key = "amazon-kindle";
  const [W, D, THIN] = [135, 191, 7.4];
  const at = (t: number): readonly [number, number, number] => {
    const i = Math.max(0, Math.min(KINDLE_EDGES.length - 2, KINDLE_EDGES.findIndex(([y], k) => k > 0 && t <= y) - 1));
    const [p, q] = [KINDLE_EDGES[i], KINDLE_EDGES[i + 1]];
    const u = (t - p[0]) / (q[0] - p[0]);
    return [p[1] + (q[1] - p[1]) * u, p[2] + (q[2] - p[2]) * u, p[3] + (q[3] - p[3]) * u];
  };
  // from the face down: its right edge is half as thick as its left
  const under = (x: number) => -(THIN + (W - x) * 0.072);
  const ROLL = 17;
  const roll = (left: number, a: number): Point => [left + ROLL * (1 - sin(a)), under(left + ROLL) + (-under(left + ROLL) - 5) * (1 - cos(a))];
  const v = (x: number, t: number, z: number): Vec3 => [x - W / 2, D / 2 - t, z];
  // one slice across the body, going round it from the face's left edge
  const slice = (t: number, by: number, pocket = 0): Vec3[] => {
    const [left, fold, right] = at(t);
    const y = by > 0 ? (t < D / 2 ? 0 : D) : t;
    const round = Array.from({ length: 8 }, (_, k) => roll(left, (PI / 2) * (k / 7)));
    const edge = Math.max(17.5, left + ROLL + 0.01);
    const run: Point[] = [[left + 0.8, 0], [fold, 0], [right, under(right) + 1], [right - 0.6, under(right)],
      [92, under(92)], [92, under(92) + pocket], [edge, under(edge) + pocket], [edge, under(edge)], ...round, [left, -1]];
    return run.map(([x, z]) => v(Math.min(right - by, Math.max(left + by, x)), y, Math.min(-by, Math.max(under(x) + by, z))));
  };
  const body = skin([slice(1, 1), ...[1, 8, 24, 40, 80, 95].map((t) => slice(t, 0)),
    slice(95, 0, 6.6), slice(138, 0, 6.6), ...[138, 150.5, 190].map((t) => slice(t, 0)), slice(190, 1)], 24);
  const face = (x: number, t: number, z = 0) => place(...v(x, t, z));
  const plate = (points: readonly Point[]) => points.map(([x, t]): Point => [x - W / 2, D / 2 - t]);

  // the page keys at the left, let into the face and round its side
  const leftKey = (t0: number, t1: number) => {
    const points = plate([[15, t1], [15, t0], [at(t0)[0] - 0.5, t0], [at(t1)[0] - 0.5, t1]]);
    const gap = plate([[15.5, t1 + 0.4], [15.5, t0 - 0.4], [at(t0)[0] - 0.1, t0 - 0.4], [at(t1)[0] - 0.1, t1 + 0.4]]);
    return [pushed("hole", gap, 5, 0, place(0, 0, -4.92), { weight: 0 }), pushed("plastic-white", points, 5.4, 0.5, place(0, 0, -5), { weight: 0.7 })];
  };
  // and those in the slope at the right
  const slope = (t0: number, t1: number, out: number, by: number) =>
    skin(
      [t0 + by, ...[24, 40, 80].filter((t) => t > t0 && t < t1), t1 - by].map((t) => {
        const [, fold, right] = at(t);
        const deep = under(right) + 1;
        const run = (u: number, o: number) => v(fold + (right - fold) * u + o * 0.8, t, deep * u + o * 0.6);
        return [run(0.04 + by * 0.06, -0.6), run(0.98 - by * 0.06, -0.6), run(0.98 - by * 0.06, out), run(0.04 + by * 0.06, out)];
      }),
      20,
    );
  const rightKey = (t0: number, t1: number) => [solid("hole", slope(t0, t1, 0.08, -0.35), place(), { weight: 0 }), solid("plastic-white", slope(t0, t1, 0.45, 0.1), place(), { weight: 0.7, crease: 60 })];

  // two fans of keys: each letter turned a little more than the one outside it
  const cap = { high: 1.5, side: 0.4, front: 0.4, back: 0.4, round: 0.9 };
  const [near, far] = [[18.7, 28.4, 38.1, 47.8, 57.5], [77.7, 87.3, 97, 106.6, 116.3]];
  const spots: { x: number; t: number; w: number; h: number; turn: number }[] = [
    ...[...near, ...far].map((x) => ({ x, t: 154, w: 7.6, h: 2.9, turn: 0 })),
    ...[161.8, 170, 178.1].flatMap((t) => [...near.map((x, i) => ({ x, t, w: 7.4, h: 4.6, turn: -10 - 10 * i })), ...far.map((x, i) => ({ x, t, w: 7.4, h: 4.6, turn: 50 - 10 * i }))]),
    ...[[18.7, 7.6], [33.3, 17.2], [47.8, 7.6], [57.5, 7.6], [77.7, 7.6], [87.3, 7.6], [101.8, 17.2], [116.3, 7.6]].map(([x, w]) => ({ x, t: 186, w, h: 4, turn: 0 })),
  ];
  const keys = (list: typeof spots, plain: boolean, grow = 0) =>
    mergeGeometries(list.map(({ x, t, w, h, turn }) => capGeometry(w + grow, h + grow, grow ? { high: 0.12, side: 0, front: 0, back: 0 } : cap, plain).rotateZ((turn * PI) / 180).translate(...v(x, t, 0))));

  // what is written on them stands upright, however the key is turned
  const names = [..."1234567890", ..."qwertyuiop", ..."asdfghjkl", "delete", "shift", ..."zxcvbnm", "period", "enter", "alt", "space", "at", "slash", "home", "sym", "search", "size"];
  const writing = mergeGeometries(spots.flatMap(({ x, t, w, h }, i) => legendGeometry(names[i], w, h, "reader", { pad: 0.5, scale: 0.55 })?.translate(...v(x, t, cap.high + 0.05)) ?? []));

  // the grey rubber lid on its back follows the round of its left side
  const lid = (x0: number, x1: number, t0: number, t1: number, r: number, out: number) => {
    const flat = Array.from({ length: 9 }, (_, k) => x1 + (ROLL + 0.4 - x1) * (k / 8));
    const rows: Vec3[][] = [];
    const add = (x: number, z: number, nx: number, nz: number) => {
      const near_ = Math.min(x - x0, x1 - x);
      const pull = near_ >= r ? 0 : r - Math.sqrt(Math.max(0, r * r - (r - near_) ** 2));
      rows.push(Array.from({ length: 9 }, (_, k) => {
        const t = t0 + pull + (t1 - t0 - 2 * pull) * (k / 8);
        const left = at(t)[0];
        return v(x + left * (1 - x / W) + nx * out, t, z + nz * out);
      }));
    };
    for (const x of [x1, x1 - r * 0.13, x1 - r * 0.5, ...flat.slice(1)]) add(x, under(x), 0, -1);
    for (let k = 1; k <= 7; k++) {
      const a = (PI / 2) * (k / 7);
      const [x, z] = roll(0, a);
      if (x > x0) add(x, z, -sin(a), -cos(a));
    }
    add(x0, roll(0, PI / 2 - 0.34)[1], -0.9, -0.3);
    return surface(rows, 50);
  };
  const back = (x: number, t: number) => place(...v(x, t, under(x)), 0, 180 - 4.1, 0);
  const lift = Math.atan(0.072);
  // it rests on the flat of its back, so its face leans a little to the right
  const frame = place(0, 0, 0, 0, 0, (-lift * 180) / PI).multiply(place(0, THIN + (W / 2) * 0.072, 0)).multiply(place(0, 0, 0, -90, 0, 0));
  const foot = (x: number) => place(...v(x, D, under(x) / 2 + 0.2)).multiply(place(0, 0, 0, 90, 0, 0));
  const model: Doored = {
    pieces: moveAll(frame, [
      solid("plastic-white", body, place(), { weight: 1.8, crease: 26 }),
      ...leftKey(8, 91.6),
      ...leftKey(92.4, 134),
      ...rightKey(8.4, 134),
      ...rightKey(134.8, 150),
      // the frame let in round the screen and the strip
      sheet("band-grey", plate([[120.2, 134.4], [120.2, 8], [15.6, 8], [15.6, 134.4]]), place(), { weight: 0, lift: 0.05, holes: [plate([[119.9, 134.1], [119.9, 8.3], [15.9, 8.3], [15.9, 134.1]])] }),
      sheet("plastic-char", roundRect(92.6, 124.6, 0.6, 1), face(62, 71), { weight: 0.7 }),
      lit(91.4, 123.4, face(62, 71, 0.12), { kind: "paper", pixels: [600, 800] }),
      sheet("band-grey", roundRect(3.9, 121.6, 0.3, 1), face(116.2, 70.8), { weight: 0.5 }),
      sheet("pale-glass", roundRect(2.9, 120.6, 0.2, 1), face(116.2, 70.8, 0.05), { weight: 0 }),
      sheet("steel", roundRect(2.3, 2.6, 0.2, 1), face(116.2, 128, 0.1), { weight: 0 }),
      sheet("hole", roundRect(8.6, 10.6, 0.8, 2), face(118, 141.8), { weight: 0.5 }),
      solid("plastic-platinum", cyl(5.4, 7.6, 28).rotateZ(PI / 2), face(118, 141.8, -3.2), { weight: 0.7 }),
      solid("plastic-grey", keys(spots, false, 0.8), place(), { weight: 0, only: "mesh" }),
      ...[spots.slice(0, 10), spots.slice(10, 20), spots.slice(20, 30), spots.slice(30, 40), spots.slice(40)].map((row) => solid("plastic-platinum", keys(row, false), place(), { line: keys(row, true), weight: 0.6, crease: 180 })),
      solid(inkOn("plastic-platinum"), writing, place(), { weight: 0, only: "mesh" }),
      // its foot: the sockets at the left, the two wings of the volume key in the middle
      sheet("plastic-char", roundRect(33, 7.4, 1.6, 3), foot(29.5), { weight: 0.6 }),
      earphones(sheet("hole", circle(1.8, 24), foot(17.6), { weight: 0.5, lift: 0.1 })),
      ...port("micro-usb", foot(29)),
      sheet("hole", roundRect(4.6, 4.6, 2.3, 5), foot(41), { weight: 0.5, lift: 0.1 }),
      pushed("plastic-platinum", plate([[63, 190.9], [73.6, 193.2], [75, 192.2], [76.4, 193.2], [87, 190.9]]), 4.4, 0, place(0, 0, -9), { weight: 0.6 }),
      // its back: the lid, the groove the cover clips into, two switches and the speaker
      ...[31, 173].flatMap(t => [18, 110].map(x => sheet("hole", circle(1.8, 12), back(x, t), { only: "mesh" }))),
      ...[41, 102, 162].map(t => sheet("hole", roundRect(5, 8, 0.5, 1), back(111, t), { only: "mesh" })),
      sheet("band-grey", roundRect(3.6, 42, 1.8, 4), back(120, 75), { weight: 0.5 }),
      ...[109, 97.4].flatMap((x) => [sheet("hole", roundRect(3.6, 8.4, 1.7, 4), back(x, 15.6), { weight: 0.5 }), sheet("plastic-platinum", roundRect(2.8, 2, 0.6, 1), back(x, 18), { weight: 0, lift: 0.14 })]),
      ...[-5, 0, 5].flatMap((dx) => [-4.2, -1.4, 1.4, 4.2].map((dt) => sheet("hole", roundRect(4.4, 1, 0.5, 2), back(78 + dx, 15 + dt).multiply(place(0, 0, 0, 0, 0, 36)), { weight: 0 }))),
    ]),
  };
  const cover = moveAll(frame, [
    solid("rubber-ash", lid(1.6, 113.5, 28.5, 176.5, 5, 0.35), place(), { weight: 0.8, crease: 60 }),
    solid("rubber-ash", lid(1.6, 113.5, 28.5, 176.5, 5, 0.05), place(), { only: "mesh" }),
    ...[41, 102, 162].map(t => bar("rubber-ash", 6, 6, 0.7, 0.2, back(114, t), { only: "mesh" }, 1)),
    ...[30, 175].flatMap(t => [46, 86].map(x => bar("rubber-ash", 4, 2, 0.7, 0.2, back(x, t), { only: "mesh" }, 1))),
  ]);
  if (opens(state, "battery")) model.doors = [{ ...doorOf(key, "battery", state, { pieces: cover }), behind: true }];
  else model.pieces = [...model.pieces, ...cover];
  fitted(model, place(...placesOf(key).pack.at), kindleBattery(), "pack", state, key);
  for (const part of model.doors ?? []) part.behind = true;
  return model;
}
