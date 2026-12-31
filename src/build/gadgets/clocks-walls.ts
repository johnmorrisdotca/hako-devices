// More clocks with hands: a cuckoo clock, a carriage clock, a wall clock with a pendulum, a station's clock with two dials, a sunburst and a cat whose eyes follow its tail. Our own designs of
// ordinary kinds, for no maker in particular. Sizes are in millimetres: x across from the middle, y up, z towards the reader; the ones for a wall have it at z = 0.
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import * as THREE from "three";
import { cut, type Frame, glass, grain, hours, marks, on, pendulum, ring, timeOf, upTo } from "../clock/parts.ts";
import type { Making } from "../doors.ts";
import type { Material, Vec3 } from "../kit.ts";
import { bar, circle, facing, type Piece, place, type Point, pushed, rod, roundRect, sheet, type Solid, solid, stud, turned, wire } from "../solid.ts";
import { dialAt, HAND, hands, spade, taper } from "./clocks-hands.ts";
import { chip, hoop, lying, quiet } from "./projector-parts.ts";

/** Many copies of one shape as one solid. */
const many = (mat: Material, shapes: readonly THREE.BufferGeometry[], at: Frame = place()): Solid => {
  const flat = shapes.map((g) => { const one = g.index ? g.toNonIndexed() : g; one.deleteAttribute("uv"); return one; });
  return solid(mat, mergeGeometries(flat), at, { only: "mesh" });
};
/** A carved leaf with its point up: five lobes, `long` tall. */
const leaf = (long: number, wide: number): Point[] => {
  const side: Point[] = [[0.06, 0], [0.34, 0.1], [0.5, 0.26], [0.36, 0.34], [0.48, 0.52], [0.3, 0.58], [0.32, 0.74], [0.15, 0.8], [0, 1]];
  return [...side.map(([x, y]): Point => [x * wide, y * long]), ...side.slice(0, -1).reverse().map(([x, y]): Point => [-x * wide, y * long])];
};
const carved = (long: number, wide: number, at: Frame, mat: Material = "cuckoo-leaf"): Piece[] => [chip(mat, leaf(long, wide), 5, 2, at, { weight: 0.7 }), bar("cuckoo-dark", 0.9, long * 0.8, 0.6, 0, on(at, 0, long * 0.46, 5.2), { only: "mesh" })];

/** A chain down from a point and the pine cone on it. */
function cone(x: number, from: number, to: number, z: number): Piece[] {
  const links = Math.floor((from - to - 56) / 5.4);
  const scale = (row: number, k: number) => {
    const t = row / 7;
    const r = 13.5 * Math.sin(Math.PI * (0.2 + 0.72 * t)) ** 0.8;
    const a = (2 * Math.PI * (k + (row % 2) / 2)) / 8;
    return new THREE.OctahedronGeometry(4.6, 0).scale(0.9, 1.25, 0.6).rotateX(0.5).translate(0, 4 + 46 * t, r).rotateY(a);
  };
  return [
    wire("clock-brass-old", [[x, from, z], [x, to + 54, z]], 0.8, { only: "drawing", weight: 0.5 }, 2, 6), many("clock-brass-old", upTo(links).map((k) => new THREE.TorusGeometry(2, 0.5, 3, 6).scale(0.8, 1.55, 1).rotateY((k % 2) * 1.4 + 0.1).translate(x, from - 2 - 5.4 * k, z))),
    turned("cuckoo-cone", [[0.1, 0], [6, 2], [12, 12], [14, 24], [11, 40], [5, 50], [1.6, 56], [0.1, 56]], place(x, to, z), { weight: 1 }, 14, 14), many("cuckoo-cone", upTo(8).flatMap((row) => upTo(8).map((k) => scale(row, k))), place(x, to, z)),
  ];
}

export const cuckooClock: Making = (_lay, state) => {
  const time = timeOf(state);
  const [base, eaves, top, half, deep] = [262, 388, 470, 86, 104];
  const face = dialAt(326, deep + 3);
  const slope = (Math.atan2(top - eaves, half) * 180) / Math.PI;
  const roof = (side: -1 | 1) => {
    const at = place(side * 54, 430, 58, 0, 0, side * -slope);
    return [bar("cuckoo-dark", 146, 9, 126, 1.6, at, { weight: 1.6 }), ...upTo(6).map((k) => bar("cuckoo-wood", 26, 3, 128, 0, on(at, side * (-58 + 23 * k), 5.6, 0, side * 3), { weight: 0.5, plain: true, only: k % 2 ? "mesh" : undefined }))];
  };
  return {
    pieces: quiet([
      // the little house, its boards, its roof of shingles
      pushed("cuckoo-wood", [[-half, base], [half, base], [half, eaves], [0, top], [-half, eaves]], deep, 1.6, place(), { weight: 1.8 }), ...[-1, 1].flatMap((i) => upTo(3).map((k) => bar("cuckoo-dark", 0.8, eaves - base, 1, 0, place(i * (half - 14 - 13 * k), (base + eaves) / 2, deep), { only: "mesh" }))),
      ...roof(-1), ...roof(1), bar("cuckoo-dark", 2 * half + 22, 9, deep + 14, 2, place(0, base, (deep + 14) / 2), { weight: 1.2 }),
      grain("cuckoo-dark", 150, 120, 40, place(0, 326, deep + 0.1), { seed: 5, thick: 0.8 }),
      // the bird's door under the gable, on its hinges
      cut("cuckoo-dark", [[-24, 392], [24, 392], [24, 424], [14, 440], [-14, 440], [-24, 424]], [[[-18, 397], [18, 397], [18, 421], [10, 434], [-10, 434], [-18, 421]]], 5, place(0, 0, deep), { weight: 0.8 }), sheet("cuckoo-leaf", [[-18, 397], [18, 397], [18, 421], [10, 434], [-10, 434], [-18, 421]], place(0, 0, deep + 1.6), { weight: 0.5 }), stud("clock-brass", 1.8, 3.4, 0.8, place(13, 413, deep + 1.6), { weight: 0.4 }, 12), ...[402, 424].map((y) => bar("clock-brass-old", 6, 2.4, 1, 0.3, place(-17, y, deep + 2.4), { only: "mesh" })),
      // the dial: a dark ring with bone figures
      lying("cuckoo-dark", [[52, -3], [53, 1], [51, 4], [47, 4.4], [44, 1], [0.1, 1]], face, { weight: 1 }, 56, 28), hours("cuckoo-bone", 36, 11.4, { thick: 0.15, thin: 0.05, serif: true, nib: 24, wide: 0.72, gap: 0.04 }, on(face, 0, 0, 1), { roman: true }), sheet("cuckoo-leaf", circle(25, 36), face, { weight: 0.4, lift: 1.1 }),
      ...hands(time, face, 3, {
        hour: (at) => [cut("cuckoo-bone", spade(25, 9, 2.4), [circle(1.8, 10, 0, 17.6)], 0.8, at, HAND), stud("cuckoo-bone", 4, 0.9, 0.1, at, HAND)],
        minute: (at) => [cut("cuckoo-bone", spade(41, 8, 2.2), [circle(1.6, 10, 0, 29)], 0.8, at, HAND), stud("cuckoo-bone", 3.4, 0.9, 0.1, at, HAND)],
      }, stud("clock-brass", 1.8, 6.4, 0.6, on(face), { weight: 0.3 }, 14)),
      // carved leaves: along the sill, at the corners and in a crown on the gable, with a bird over all
      ...[-66, -33, 0, 33, 66].flatMap((x, k) => carved(44 - 5 * Math.abs(k - 2), 34, place(x, base + 6, deep + 5, 0, 0, 180 + (k - 2) * 9))), ...([-1, 1] as const).flatMap((i) => [...carved(52, 34, place(i * 66, 292, deep + 1, 0, 0, i * -14)), ...carved(44, 30, place(i * 74, 338, deep + 1, 0, 0, i * 8)), ...carved(58, 38, place(i * 12, 462, deep + 16, 0, 0, i * -66)), ...carved(46, 32, place(i * 8, 466, deep + 19, 0, 0, i * -34))]), ...carved(26, 24, place(0, 466, deep + 21, 0, 0, 180)),
      turned("cuckoo-leaf", [[0.1, -26], [3, -22], [9, -8], [11, 4], [8, 14], [5, 18], [0.1, 20]], place(0, 492, deep + 4, 0, 0, -52), { weight: 1 }, 20, 16), solid("cuckoo-leaf", new THREE.SphereGeometry(8, 12, 9).toNonIndexed(), place(19, 510, deep + 4), { weight: 0.7 }), turned("cuckoo-dark", [[2.4, 0], [0.1, 9]], place(26, 511, deep + 4, 0, 0, -84), { weight: 0.5 }, 10, 8), ...[-1, 1].map((k) => solid("hole", new THREE.SphereGeometry(1.2, 8, 6).toNonIndexed(), place(22, 513, deep + 4 + k * 6.6), { only: "mesh" })), ...[-1, 1].map((k) => chip("cuckoo-dark", leaf(30, 12), 2, 0.8, place(6, 498, deep + 4 + k * 10 - 1, 0, 0, 128), { weight: 0.5 })),
      // the pendulum with its leaf, and the weights
      ...pendulum(8, 1, place(0, 300, 44), [rod("cuckoo-leaf", 2, 190, place(0, 205, 44), { weight: 0.6 }, 10), stud("cuckoo-leaf", 24, 6, 2, place(0, 118, 41), { weight: 1 }, 26), chip("cuckoo-dark", leaf(40, 32), 3, 1, place(0, 98, 47), { weight: 0.6 })]),
      ...cone(-34, base, 58, 62), ...cone(34, base, 2, 62),
    ], 0.95, 0.45),
  };
};

export const carriageClock: Making = (_lay, state) => {
  const time = timeOf(state);
  const [w, d, low, high] = [84, 72, 15, 118];
  const face = dialAt(74, d / 2 - 7);
  const mid = (low + high) / 2;
  const wheel = (r: number, x: number, y: number, z: number): THREE.BufferGeometry[] => [new THREE.CylinderGeometry(r, r, 1.6, 40).rotateX(Math.PI / 2).translate(x, y, z), ...upTo(Math.round(r * 2)).map((k) => new THREE.BoxGeometry(1, 1.8, 1.6).translate(0, r + 0.6, 0).rotateZ((2 * Math.PI * k) / Math.round(r * 2)).translate(x, y, z))];
  const step = (wide: number, deep: number, tall: number, y: number, ease: number) => bar("clock-brass", wide, tall, deep, ease, place(0, y, 0), { weight: 1.2 });
  return {
    pieces: quiet([
      // the stepped foot and roof, and the four pillars that hold the glass between them
      ...[-1, 1].flatMap((i) => [-1, 1].map((k) => bar("clock-brass", 14, 4, 14, 1, place(i * (w / 2 - 6), 2, k * (d / 2 - 6)), { weight: 0.7 }))), step(w + 8, d + 8, 6, 7, 2), step(w + 2, d + 2, 5, 12, 1.4), step(w + 2, d + 2, 5, high + 2.5, 1.4), step(w + 8, d + 8, 5, high + 7.4, 2), step(w - 14, d - 14, 3, high + 11, 1),
      ...[-1, 1].flatMap((i) => [-1, 1].map((k) => turned("clock-brass", [[4.4, 0], [4.4, 4], [3, 6], [3, high - low - 6], [4.4, high - low - 4], [4.4, high - low]], place(i * (w / 2 - 4.4), low, k * (d / 2 - 4.4)), { weight: 0.9 }, 20, 12))),
      ...[facing.left(-w / 2 + 4.4, mid, 0), facing.right(w / 2 - 4.4, mid, 0)].map((at) => sheet("clock-glass", roundRect(d - 16, high - low, 0.5), at, { only: "mesh" })), sheet("clock-glass", roundRect(w - 16, high - low, 0.5), facing.front(0, mid, d / 2 - 3), { only: "mesh" }), sheet("clock-glass", roundRect(w - 16, high - low, 0.5), facing.back(0, mid, -d / 2 + 4.4), { only: "mesh" }),
      // the mask with the white enamel dial in it
      cut("clock-brass-old", roundRect(w - 14, high - low - 1, 1), [circle(27, 48, 0, 74 - mid)], 2, place(0, mid, d / 2 - 11), { weight: 0.8 }), hoop("clock-brass", [[26.6, 1], [29.4, 1], [29, 3], [27.4, 3.4], [26.6, 1]], place(0, 74, d / 2 - 9), { weight: 0.6 }, 56, 28), sheet("dial-white", circle(27.4, 56), on(face, 0, 0, -3), { weight: 0.3, tint: true }),
      ring("dial-ink", 25.6, 0.25, on(face, 0, 0, -3)), ring("dial-ink", 23.6, 0.2, on(face, 0, 0, -3), { only: "mesh" }), marks("dial-ink", 60, 23.6, 25.5, 0.25, on(face, 0, 0, -3), { only: "mesh" }), hours("dial-ink", 19, 6.8, { thick: 0.15, thin: 0.035, serif: true, nib: 24, wide: 0.7, gap: 0.03 }, on(face, 0, 0, -3), { roman: true }),
      ...hands(time, on(face, 0, 0, -3), 1, {
        hour: (at) => [cut("hand-black", spade(14.6, 4.6, 1), [circle(1.1, 10, 0, 10.4)], 0.4, at, HAND), stud("hand-black", 1.9, 0.5, 0.1, at, HAND, 14)],
        minute: (at) => [cut("hand-black", spade(23.4, 3.6, 0.9), [circle(0.9, 10, 0, 16.6)], 0.4, at, HAND), stud("hand-black", 1.7, 0.5, 0.1, at, HAND, 14)],
      }, stud("clock-brass", 1, 3.6, 0.3, on(face, 0, 0, -3), { weight: 0.3 }, 12)),
      // engraved blossoms about the dial, kept to a few leaves
      ...[-1, 1].flatMap((i) => [[24, 31, 40], [24, 48, 130]].map(([x, y, turn]) => chip("clock-brass", leaf(11, 6), 0.6, 0.2, place(i * x, y - 6 + 6, d / 2 - 9, 0, 0, i * -turn), { weight: 0.3 }))),
      // the movement seen through the sides: two plates on pillars, the wheels between them and the platform on top
      ...[14, -18].map((z) => bar("clock-brass", 56, 66, 2, 0.4, place(0, 62, z), { weight: 0.6 })), ...[-1, 1].flatMap((i) => [-1, 1].map((k) => rod("clock-steel", 2, 32, place(i * 23, 62 + k * 27, -2, 90, 0, 0), { only: "mesh" }, 10))), many("clock-brass-old", [...wheel(17, -8, 48, -8), ...wheel(12, 13, 66, -4), ...wheel(9, -6, 80, 3), ...wheel(15, 6, 46, 6)]), rod("clock-steel", 1.4, 30, place(-8, 48, -2, 90, 0, 0), { only: "mesh" }, 8), bar("clock-steel", 40, 2, 30, 0.4, place(0, 99, -4), { weight: 0.5 }), solid("clock-brass", new THREE.TorusGeometry(8, 0.9, 6, 32).rotateX(Math.PI / 2).toNonIndexed(), place(0, 104, -4), { weight: 0.4 }), many("clock-brass", [new THREE.BoxGeometry(16, 0.8, 1.2), new THREE.BoxGeometry(1.2, 0.8, 16)], place(0, 104, -4)),
      // the handle that folds down, and the keyhole behind
      ...[-1, 1].map((i) => turned("clock-brass", [[4, 0], [4, 3], [2.6, 5], [3.4, 8], [0.1, 10]], place(i * 25, high + 10, 0), { weight: 0.6 }, 16, 10)), wire("clock-brass", [[-25, high + 17, 0], [-28, high + 26, 0], [-24, high + 37, 0], [-12, high + 41, 0], [0, high + 40, 0], [12, high + 41, 0], [24, high + 37, 0], [28, high + 26, 0], [25, high + 17, 0]], 2.6, { weight: 1 }, 40, 10),
    ], 0.95, 0.45),
  };
};

export const wallPendulum: Making = (_lay, state) => {
  const time = timeOf(state);
  const y = 520;
  const deep = 104;
  const face = dialAt(y, deep + 2);
  const [low, high, wide] = [74, 420, 150];
  const mid = (low + high) / 2;
  const scroll = (side: -1 | 1): Point[] => [[0, 0], [30, 0], [26, 18], [34, 34], [22, 58], [8, 74], [0, 96]].map(([x, up]): Point => [side * (wide / 2 + x), up + 372]).sort(() => 0);
  return {
    pieces: quiet([
      // the long case: a back, two sides and a floor about the room the pendulum swings in
      bar("clock-oak", wide, high - low, 10, 1, place(0, mid, 5), { weight: 1.2 }), ...[-1, 1].map((i) => bar("clock-oak", 12, high - low, deep - 4, 1.6, place(i * (wide / 2 - 6), mid, deep / 2 - 2), { weight: 1.4 })), ...upTo(4).map((k) => bar(k % 2 ? "clock-oak" : "clock-mahogany-edge", wide + 26 - 30 * k, 12, deep + 10 - 18 * k, 3, place(0, low - 4 - 13 * k, (deep + 10 - 18 * k) / 2), { weight: 1 })), turned("clock-mahogany-edge", [[0.1, 0], [7, 4], [9, 11], [5, 18], [12, 22], [12, 26]], place(0, 5, 28), { weight: 0.9 }, 24, 16), sheet("clock-mahogany-edge", roundRect(wide - 24, high - low - 4, 1), place(0, mid, 10.2), { weight: 0.3 }),
      ...([-1, 1] as const).map((side) => chip("clock-oak", side < 0 ? scroll(side).reverse() : scroll(side), 40, 3, place(0, 0, 20), { weight: 1 })),
      // the door with its glass, a gold line round it and its small knob
      cut("clock-oak", roundRect(wide - 4, high - low - 30, 2), [roundRect(wide - 40, high - low - 70, 3)], 9, place(0, mid - 14, deep - 6), { weight: 1.2 }), cut("clock-brass-old", roundRect(wide - 38, high - low - 68, 3), [roundRect(wide - 42, high - low - 72, 3)], 1, place(0, mid - 14, deep + 2.6), { weight: 0, tint: true }), sheet("clock-glass", roundRect(wide - 40, high - low - 70, 3), place(0, mid - 14, deep), { only: "mesh" }), stud("clock-brass", 5, 9, 2, place(wide / 2 - 12, mid - 14, deep + 3), { weight: 0.5 }, 20),
      // the round head, turned, with a brass bezel
      lying("clock-oak", [[0.1, 0], [128, 0], [132, 6], [132, deep - 20], [126, deep - 8], [120, deep - 6], [116, deep + 4], [108, deep + 7], [103, deep + 1]], dialAt(y, 0), { weight: 2 }, 80, 40), hoop("clock-brass", [[96, deep + 1], [104, deep + 1], [104, deep + 7], [101, deep + 10], [97, deep + 8], [96, deep + 1]], dialAt(y, 0), { weight: 1 }, 80, 40),
      grain("clock-oak-grain", wide - 10, 26, 16, place(0, high - 32, deep + 3.1), { seed: 11, thick: 0.9 }), ...[-1, 1].map((i) => grain("clock-oak-grain", high - low - 20, deep - 14, 40, (i < 0 ? facing.left(-wide / 2, mid, deep / 2 - 2) : facing.right(wide / 2, mid, deep / 2 - 2)).multiply(place(0, 0, 0, 0, 0, 90)), { seed: 13 + i, thick: 0.9 })),
      sheet("dial-cream", circle(97, 80), face, { weight: 0.3, tint: true }), ring("dial-ink", 91, 0.5, face), ring("dial-ink", 85, 0.4, face, { only: "mesh" }), marks("dial-ink", 60, 85, 90.8, 0.6, face, { only: "mesh" }), marks("dial-ink", 12, 84, 90.8, 2.2, face), hours("dial-ink", 69, 24, { thick: 0.16, thin: 0.035, serif: true, nib: 24, wide: 0.72, gap: 0.03 }, face, { roman: true }), ...[-30, 30].flatMap((x) => [stud("clock-brass", 5, 0.8, 0.3, on(face, x, -30), { weight: 0.3 }, 18), stud("hole", 3, 0.1, 0, on(face, x, -30, 0.8), { weight: 0 }, 12)]),
      ...hands(time, face, 2.4, {
        hour: (at) => [cut("hand-black", spade(52, 14, 3), [circle(3.4, 14, 0, 37)], 0.8, at, HAND), stud("hand-black", 6, 0.9, 0.1, at, HAND)],
        minute: (at) => [cut("hand-black", spade(84, 11, 2.6), [circle(2.6, 14, 0, 59.6)], 0.8, at, HAND), stud("hand-black", 5, 0.9, 0.1, at, HAND)],
      }, stud("clock-brass", 2.8, 6, 0.8, on(face), { weight: 0.3 }, 16)), glass(97, 7, on(face, 0, 0, 4)),
      ...pendulum(3.6, 1.2, place(0, 440, 52), [rod("clock-oak", 3, 250, place(0, 315, 52), { weight: 0.7 }, 12), lying("clock-brass", [[0.1, -5], [20, -4], [30, -1], [31, 0], [30, 1], [20, 4], [0.1, 5]], place(0, 172, 56), { weight: 1.1 }, 56, 28), hoop("clock-brass-old", [[22, 3.4], [24, 3.2], [24, 4], [22, 4.2], [22, 3.4]], place(0, 172, 56), { only: "mesh" }, 48), rod("clock-brass", 1.6, 22, place(0, 134, 52), { weight: 0.5 }, 10), stud("clock-brass", 4, 5, 1, place(0, 137, 50), { weight: 0.4 }, 16)]),
    ], 1.05, 0.45),
  };
};

export const stationClock: Making = (_lay, state) => {
  const time = timeOf(state);
  const y = 206;
  const [r, half] = [186, 48];
  const side = (at: Frame, name: string): Piece[] => {
    const face = on(at, 0, 0, half - 8);
    return [
      hoop("board-black", [[r - 6, half - 9], [r + 12, half - 9], [r + 16, half - 2], [r + 14, half + 6], [r + 6, half + 9], [r - 4, half + 6], [r - 6, half - 9]], at, { weight: 1.8 }, 96, 44), sheet("dial-bright", circle(r - 5, 96), face, { weight: 0.3, tint: true }), marks("dial-ink", 60, 152, 168, 3.6, face, { only: "mesh", keep: (k) => k % 5 !== 0 }), marks("dial-ink", 12, 122, 168, 11, face),
      ...hands(time, face, 5, {
        hour: (to) => [chip("hand-black", [[-8.6, -34], [8.6, -34], [6.4, 104], [-6.4, 104]], 1.6, 0.4, to, HAND), stud("hand-black", 12, 1.7, 0.3, to, HAND)],
        minute: (to) => [chip("hand-black", [[-6.6, -38], [6.6, -38], [4.6, 160], [-4.6, 160]], 1.4, 0.3, to, HAND), stud("hand-black", 10, 1.5, 0.3, to, HAND)],
        second: (to) => [chip("dial-red", [[-2.6, -52], [2.6, -52], [1.2, 158], [-1.2, 158]], 1, 0.2, to, HAND), stud("dial-red", 6.4, 1.6, 0.3, to, HAND)],
      }, stud("clock-steel", 3, 10, 0.8, on(face), { weight: 0.3 }, 16), name), glass(r - 5, 13, on(face, 0, 0, 6)),
    ];
  };
  return {
    pieces: [
      lying("board-black", [[0.1, -half + 6], [r + 4, -half + 6], [r + 7, -half + 12], [r + 7, half - 12], [r + 4, half - 10], [0.1, half - 10]], dialAt(y, 0), { weight: 1.6 }, 96, 44), ...side(dialAt(y, 0), ""), ...side(place(0, y, 0, 0, 180, 0), "-back"),
      // the arm from the wall, its brace and its plate with four bolts
      rod("board-black", 13, 116, place(-r - 58, y, 0, 0, 0, 90), { weight: 1.2 }, 28), lying("board-black", [[24, 0], [24, 6], [18, 10], [13, 12]], place(-r - 14, y, 0, 0, -90, 0), { weight: 0.8 }, 32, 18), wire("board-black", [[-r - 112, y - 62, 0], [-r - 92, y - 54, 0], [-r - 62, y - 26, 0], [-r - 40, y - 8, 0]], 5, { weight: 0.9 }, 20, 10), bar("board-black", 9, 190, 96, 3, place(-r - 116, y, 0), { weight: 1.4 }), ...[-1, 1].flatMap((i) => [-1, 1].map((k) => chip("clock-steel", upTo(6).map((n): Point => [6 * Math.cos((n * Math.PI) / 3), 6 * Math.sin((n * Math.PI) / 3)]), 4, 0.8, place(-r - 111.6, y + i * 78, k * 34, 0, 90, 0), { weight: 0.5 }))),
    ],
  };
};

export const sunburstClock: Making = (_lay, state) => {
  const time = timeOf(state);
  const y = 302;
  const face = dialAt(y, 27);
  return {
    pieces: quiet([
      // the rays: long gilt blades, shorter ones of walnut between them, and fine rods with a ball at the end
      ...upTo(12).map((k) => chip("clock-brass", [[-5, 60], [5, 60], [8, 170], [0, 300], [-8, 170]], 3, 1.2, on(dialAt(y, 11), 0, 0, 0, 30 * k), { weight: 0.9 })), ...upTo(12).map((k) => chip("clock-walnut", [[-7, 60], [7, 60], [10, 160], [0, 234], [-10, 160]], 5, 1.6, on(dialAt(y, 8), 0, 0, 0, 30 * k + 15), { weight: 0.9 })),
      ...upTo(24).flatMap((k) => { const at = on(dialAt(y, 9), 0, 0, 0, 15 * k + 7.5); return [bar("clock-brass", 1.8, 150, 1.8, 0, on(at, 0, 134), { weight: 0.4, plain: true }), solid("clock-brass", new THREE.IcosahedronGeometry(5.2, 1).toNonIndexed(), on(at, 0, 212), { weight: 0.5, plain: true })]; }),
      // the dial in its dished rim
      lying("clock-walnut", [[0.1, 0], [84, 0], [88, 4], [88, 16], [82, 22], [76, 24]], dialAt(y, 0), { weight: 1.4 }, 72, 36), hoop("clock-brass", [[72, 20], [84, 20], [85, 25], [80, 31], [74, 32], [71, 28], [72, 20]], dialAt(y, 0), { weight: 1.2 }, 80, 40), sheet("dial-cream", circle(73, 72), face, { weight: 0.3, tint: true }), marks("hand-bronze", 60, 64, 67, 0.7, face, { only: "mesh", keep: (k) => k % 5 !== 0 }),
      ...upTo(12).map((k) => chip("clock-brass", k % 3 ? [[-1.4, 52], [1.4, 52], [1.8, 67], [-1.8, 67]] : [[-2.4, 45], [2.4, 45], [3.4, 67], [-3.4, 67]], 1, 0.3, on(face, 0, 0, 0, -30 * k), { weight: 0.3, plain: true })),
      ...hands(time, face, 2, {
        hour: (at) => [chip("hand-bronze", [[-2.6, -10], [2.6, -10], [3.6, 24], [0, 42], [-3.6, 24]], 0.8, 0.2, at, HAND), stud("hand-bronze", 5, 0.9, 0.1, at, HAND)],
        minute: (at) => [chip("hand-bronze", [[-2, -12], [2, -12], [2.8, 38], [0, 62], [-2.8, 38]], 0.8, 0.2, at, HAND), stud("hand-bronze", 4.4, 0.9, 0.1, at, HAND)],
        second: (at) => [chip("dial-red", taper(16, 62, 1, 0.5), 0.4, 0, at, HAND)],
      }, stud("clock-brass", 3, 6, 0.8, on(face), { weight: 0.3 }, 18)), glass(73, 5, on(face, 0, 0, 3)),
    ], 0.95, 0.45),
  };
};

/** A line through points, closed when it comes back: straight where three meet at a corner in `sharp`. */
const smooth = (points: readonly Point[], fine = 5): Point[] => new THREE.CatmullRomCurve3(points.map(([x, y]) => new THREE.Vector3(x, y, 0)), false, "centripetal").getPoints((points.length - 1) * fine).map((p): Point => [p.x, p.y]);

export const catClock: Making = (_lay, state) => {
  const time = timeOf(state);
  const up = 132;
  const [eyes, belly] = [up + 214, up + 74];
  const face = dialAt(belly, 38);
  const half = [...smooth([[0, 6], [44, 4], [72, 14], [82, 42], [78, 80], [62, 122], [50, 146], [48, 158], [66, 174], [76, 200], [72, 226], [66, 240]]), [70, 286] as Point, ...smooth([[36, 262], [18, 259], [0, 258]])].map(([x, y]): Point => [x, y + up]);
  const outline = [...half, ...half.slice(1, -1).reverse().map(([x, y]): Point => [-x, y])];
  const eye = (side: -1 | 1): Piece[] => {
    const pivot = place(side * 28, eyes, 27, -90, 0, 0);
    const pupil = new THREE.SphereGeometry(17.4, 16, 12, Math.PI / 2 - 0.2, 0.4, Math.PI / 2 - 0.62, 1.24).toNonIndexed();
    return [solid("cat-eye", new THREE.SphereGeometry(17, 24, 16).toNonIndexed(), place(side * 28, eyes, 27), { weight: 0.8 }), hoop("cat-stripe", [[15.6, 0], [19, 0], [18.4, 3.4], [16.4, 4.6], [15, 3]], place(side * 28, eyes, 31), { weight: 0.6 }, 40, 22), ...pendulum(24, 2, pivot, [solid("hole", pupil, place(side * 28, eyes, 27), { weight: 0.3, tint: true })], side < 0 ? "eye-left" : "eye-right")];
  };
  const strip = (points: readonly Vec3[], thick: number, mat: Material = "cat-stripe") => wire(mat, points.map(([x, y, z]): Vec3 => [x, y + up, z]), thick, { weight: 0.4 }, 8, 5);
  const tail: Vec3[] = [[0, 26, 14], [4, 0, 12], [16, -34, 12], [14, -68, 12], [-6, -92, 12], [-28, -98, 12], [-40, -86, 12]];
  return {
    pieces: quiet([
      pushed("cat-ginger", outline, 36, 9, place(), { weight: 2 }, 4),
      // the pink of the ears, the pale muzzle and bib, the paws
      ...[-1, 1].map((i) => chip("cat-nose", i < 0 ? [[-64, 246], [-44, 258], [-66, 274]] : [[64, 246], [66, 274], [44, 258]], 1.4, 0.5, place(0, up, 35.4), { weight: 0.5 })), ...[-1, 1].map((i) => solid("cat-cream", new THREE.SphereGeometry(17, 20, 12).scale(1, 0.76, 0.62).toNonIndexed(), place(i * 13, up + 180, 36), { weight: 0.7 })), solid("cat-nose", new THREE.SphereGeometry(6.4, 14, 9).scale(1.15, 0.78, 0.8).toNonIndexed(), place(0, up + 192, 46), { weight: 0.6 }), ...[-1, 1].flatMap((i) => [solid("cat-cream", new THREE.SphereGeometry(22, 20, 12).scale(1.1, 0.62, 0.8).toNonIndexed(), place(i * 32, up + 14, 34), { weight: 0.9 }), ...[-7, 7].map((x) => strip([[i * 32 + x, 20, 51], [i * 32 + x, 12, 52.4], [i * 32 + x, 6, 50]], 0.8))]),
      // whiskers, a smile and the stripes on the brow, the cheeks and the flanks
      ...[-1, 1].flatMap((i) => [[6, 8], [0, 0], [-6, -9]].map(([y, end]) => strip([[i * 24, 182 + y / 2, 44], [i * 52, 184 + y, 46], [i * 88, 182 + end, 40]], 0.55, "cat-cream"))), strip([[0, 186, 47.4], [0, 178, 47]], 0.8), ...[-1, 1].map((i) => strip([[0, 178, 46.6], [i * 6, 173, 46.4], [i * 13, 174, 46]], 0.8)),
      ...[[0, 246, 5, 26], [-15, 247, 4, 18], [15, 247, 4, 18]].map(([x, y, sw, sh]) => chip("cat-stripe", roundRect(sw, sh, sw / 2, 4), 1, 0.4, place(x, up + y, 35.6), { weight: 0.4 })), ...[-1, 1].flatMap((i) => [[70, 206, 16], [68, 194, 14], [72, 74, 14], [73, 58, 15], [72, 42, 14]].map(([x, y, sw]) => chip("cat-stripe", roundRect(sw, 5, 2.5, 4), 1, 0.4, place(i * (x - sw / 2 - 1), up + y, 35.2, 0, 0, i * 8), { weight: 0.4, only: y === 58 ? "mesh" : undefined }))),
      ...eye(-1), ...eye(1),
      // the dial on its belly
      hoop("cat-cream", [[44, -3], [51, -3], [50, 2], [47, 3.4], [44, 2], [44, -3]], face, { weight: 0.9 }, 64, 32), sheet("dial-white", circle(45, 60), face, { weight: 0.3, tint: true, lift: -0.4 }), marks("dial-ink", 60, 40.6, 42.4, 0.4, on(face, 0, 0, -0.4), { only: "mesh", keep: (k) => k % 5 !== 0 }), hours("dial-ink", 33, 11.5, { thick: 0.16, thin: 0.12, wide: 0.9, gap: 0.05 }, on(face, 0, 0, -0.4)),
      ...hands(time, face, 1, {
        hour: (at) => [chip("hand-black", taper(6, 21, 4, 2.4), 0.6, 0.1, at, HAND), stud("hand-black", 3.6, 0.7, 0.1, at, HAND)], minute: (at) => [chip("hand-black", taper(8, 36, 3, 1.6), 0.6, 0.1, at, HAND), stud("hand-black", 3, 0.7, 0.1, at, HAND)], second: (at) => [chip("dial-red", taper(10, 39, 0.9, 0.5), 0.4, 0, at, HAND)],
      }, stud("clock-brass", 1.8, 5, 0.6, on(face), { weight: 0.3 }, 14)), glass(45, 4, on(face, 0, 0, 1)),
      // the tail that swings, ringed
      ...pendulum(12, 2, place(0, up + 22, 12), [wire("cat-ginger", tail.map(([x, y, z]): Vec3 => [x, y + up, z]), 7.4, { weight: 1.2 }, 48, 14), ...[[14.6, -66, 12, 4], [15.8, -40, 12, -8]].map(([x, y, z, turn]) => solid("cat-stripe", new THREE.CylinderGeometry(7.7, 7.7, 7, 18, 1, true).toNonIndexed(), place(x, y + up, z, 0, 0, turn), { weight: 0.4, plain: true })), solid("cat-stripe", new THREE.SphereGeometry(7.8, 16, 12).toNonIndexed(), place(-40, up - 86, 12), { weight: 0.5 })]),
    ], 0.85, 0.45),
  };
};
