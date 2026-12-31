// Clocks with hands: the alarm clock with two bells, a tambour clock for the mantelpiece, a school's wall clock and a ship's clock. Our own designs of ordinary kinds, for no maker in
// particular; data/drawn-from.json says which of them followed a photograph. Sizes are in millimetres: x across from the middle, y up from the table, z towards the reader.
import * as THREE from "three";
import type { ClockTime } from "../../clock.ts";
import { cut, type Frame, glass, grain, hand, hours, marks, on, ring, timeOf, upTo } from "../clock/parts.ts";
import type { Making } from "../doors.ts";
import type { Material } from "../kit.ts";
import { circle, facing, type Piece, place, type Point, pushed, rod, sheet, solid, type Solid, stood, stud, torusRing, turned, wire } from "../solid.ts";
import { printed } from "./printed.ts";

/** The frame of a dial `y` up and `z` forward, facing the reader. */
export const dialAt = (y: number, z: number): Frame => place(0, y, z);
/** A turned body whose axis runs towards the reader: its profile is [radius, how far forward]. */
const lying = (mat: Material, profile: readonly Point[], at: Frame, weight = 1.6, seg = 64): Solid => turned(mat, profile, at.clone().multiply(place(0, 0, 0, 90, 0, 0)), { weight, crease: 50 }, seg, 28);
/** A straight tapering hand from `tail` behind the arbor to `tip`, `wide` at its foot. */
export const taper = (tail: number, tip: number, wide: number, end: number): Point[] => [[-wide / 2, -tail], [wide / 2, -tail], [wide / 2, 0], [end / 2, tip], [-end / 2, tip], [-wide / 2, 0]];
/** A spade hand: a slim stem that swells to a leaf and ends in a point. */
export const spade = (long: number, wide: number, stem: number): Point[] => {
  const side: Point[] = [[stem / 2, 0], [stem / 2, long * 0.56], [stem * 0.9, long * 0.6], [wide * 0.42, long * 0.65], [wide / 2, long * 0.71], [wide * 0.4, long * 0.78], [stem * 0.7, long * 0.85], [stem * 0.35, long * 0.93], [0.12, long]];
  return [...side, ...[...side].reverse().map(([x, y]): Point => [-x, y])];
};
export const HAND = { weight: 0.4, plain: true } as const;

/** Three hands on one arbor over a dial. */
export function hands(time: ClockTime, face: Frame, z: number, made: { hour: (at: Frame) => readonly Solid[]; minute: (at: Frame) => readonly Solid[]; second?: (at: Frame) => readonly Solid[]; sweep?: boolean }, cap: Solid, side = ""): Piece[] {
  return [
    ...hand("hour", time, on(face, 0, 0, z), made.hour, side), ...hand("minute", time, on(face, 0, 0, z + 1.4), made.minute, side),
    ...(made.second ? hand(made.sweep ? "sweep" : "second", time, on(face, 0, 0, z + 2.8), made.second, side) : []), cap,
  ];
}

export const twinBell: Making = (_lay, state) => {
  const time = timeOf(state);
  const y = 72;
  const face = dialAt(y, 20);
  const chrome = "clock-chrome";
  const lamp = "dial-lume";
  const bell = (side: -1 | 1): Piece[] => {
    const at = place(side * 34, y + 56, -2, 0, 0, side * -32);
    return [
      rod(chrome, 2.4, 18, at.clone().multiply(place(0, 1, 0)), { weight: 0.6 }),
      turned(chrome, [[24, 9], [25, 9.4], [24.6, 13], [22.4, 18.4], [18, 23.4], [11, 27], [4, 28.4], [0.1, 28.6]], at, { weight: 1.4 }, 48, 18), turned("steel", [[24, 9.2], [21, 17], [12, 24], [0.1, 26]], at, { only: "mesh" }, 32),
      turned(chrome, [[3.6, 28], [3.6, 30], [2.6, 31], [2.6, 36], [1.8, 37], [0.1, 37]], at, { weight: 0.7, plain: true }, 18, 8),
    ];
  };
  return {
    pieces: [
      // the drum with its two polished hoops, on two splayed feet and a stud behind
      lying(chrome, [[50, -24], [55, -24], [57.6, -22], [57.6, -18], [55.4, -15.4], [55.4, 13], [57.8, 15.6], [57.8, 20], [56.2, 22.6], [53, 23.4], [51.6, 22.4], [51.6, 19]], dialAt(y, 0), 1.8, 72),
      sheet("steel", circle(50.5, 48), facing.back(0, y, -23.6), { weight: 0.6 }),
      ...[-1, 1].flatMap((side) => {
        const leg = place(side * 33, y - 46, 8, 0, 0, side * 30);
        return [turned(chrome, [[1.4, -30.4], [3, -29], [3.8, -14], [4.2, 0], [0.1, 1]], leg, { weight: 0.8 }, 18, 12)];
      }),
      rod(chrome, 2.6, 24, place(0, 11.6, -14), { weight: 0.6 }),
      sheet("dial-white", circle(52, 64), face, { weight: 0.5, tint: true }),
      marks("dial-ink", 60, 47.6, 50, 0.45, face, { only: "mesh", keep: (k) => k % 5 !== 0 }), marks("dial-ink", 12, 46.4, 50, 1, face),
      solid(lamp, new THREE.CircleGeometry(1.3, 12).toNonIndexed().translate(0, 0, 0.12), face, { only: "mesh" }),
      ...upTo(12).map((k) => sheet(lamp, circle(1.3, 12, 44.4 * Math.sin((k * Math.PI) / 6), 44.4 * Math.cos((k * Math.PI) / 6)), face, { only: "mesh", lift: 0.12 })),
      hours("dial-ink", 35.6, 14.6, { thick: 0.17, thin: 0.045, serif: true, wide: 0.95, gap: 0.03 }, face),
      // the little dial of the alarm, and its hand set to six
      ring("dial-ink", 9, 0.4, on(face, 0, 17.5), { only: "mesh" }), marks("dial-ink", 12, 6.6, 8.6, 0.4, on(face, 0, 17.5), { only: "mesh" }), sheet("dial-red", taper(2, 7, 1.4, 0.4), on(face, 0, 17.5, 0.6, 180), { weight: 0, tint: true }), stud("clock-brass", 1.3, 1.2, 0.3, on(face, 0, 17.5), { weight: 0.3 }, 12),
      ...hands(time, face, 1.6, {
        hour: (at) => [cut("hand-black", spade(27, 7.4, 2), [[[-1.6, 18.6], [0, 17], [1.6, 18.6], [0, 22]]], 0.6, at, HAND), sheet(lamp, [[-1.6, 18.6], [0, 17], [1.6, 18.6], [0, 22]], at, { only: "mesh", lift: 0.3 }), stud("hand-black", 3.6, 0.7, 0.1, at, HAND)],
        minute: (at) => [cut("hand-black", spade(43, 6.4, 1.8), [[[-1.4, 29], [0, 26.6], [1.4, 29], [0, 34]]], 0.6, at, HAND), sheet(lamp, [[-1.4, 29], [0, 26.6], [1.4, 29], [0, 34]], at, { only: "mesh", lift: 0.3 }), stud("hand-black", 3, 0.7, 0.1, at, HAND)],
        second: (at) => [pushed("dial-red", taper(14, 46, 1, 0.5), 0.4, 0, at, HAND), pushed("dial-red", [[-1.8, -16], [1.8, -16], [0.8, -8], [-0.8, -8]], 0.4, 0, at, HAND)],
      }, stud("clock-brass", 1.9, 5.6, 0.6, on(face, 0, 0, 0), { weight: 0.4 }, 16)),
      glass(51.8, 5, on(face, 0, 0, 1.4)),
      ...bell(-1), ...bell(1),
      // the hammer between the bells, and the handle over them
      wire(chrome, [[0, y + 55, -2], [0, y + 66, -2], [0, y + 76, -2]], 1.1, { weight: 0.5 }), pushed("clock-steel", [[-7, -2.6], [7, -2.6], [7, 2.6], [-7, 2.6]], 5, 1, place(0, y + 78, -4.5), { weight: 0.7 }),
      wire(chrome, [[-52.4, y + 86.4, -2], [-49, y + 97, -2], [-36, y + 109, -2], [-18, y + 113.6, -2], [0, y + 114.6, -2], [18, y + 113.6, -2], [36, y + 109, -2], [49, y + 97, -2], [52.4, y + 86.4, -2]], 2.2, { weight: 0.9 }, 60, 12),
      // the keys that wind it and set it, on the back
      ...[[-20, 16], [20, 16]].flatMap(([x, up]) => [rod("clock-brass", 2, 10, facing.back(x, y + up, -28).multiply(place(0, 0, 0, 90, 0, 0)), { weight: 0.5 }), pushed("clock-brass", [[-9, -4], [-3, -3], [3, -3], [9, -4], [10, 0], [9, 4], [3, 3], [-3, 3], [-9, 4], [-10, 0]], 1.6, 0.5, facing.back(x, y + up, -32), { weight: 0.6 })]),
      ...[-16, 16].map((x) => stud("clock-brass", 5, 7, 0.8, facing.back(x, y - 18, -23.6), { weight: 0.6 }, 24)),
    ],
  };
};

/** The outline of a tambour case: a round shoulder over long hollow wings. Half of it, from the foot of the right wing to the crown. */
function tambour(half: number, base: number, crown: number, r: number): Point[] {
  const cy = crown - r;
  const right: Point[] = [[half, base], [half, base + 15]];
  // the hollow of the wing, falling from the shoulder
  const [x0, y0, x1, y1] = [half - 4, base + 15, r * 0.985, cy + r * 0.02];
  for (let k = 0; k <= 16; k++) {
    const t = k / 16;
    const pull = 0.62;
    const [ax, ay, bx, by] = [x0 - (x0 - x1) * pull, y0 + (y1 - y0) * 0.1, x1 + (x0 - x1) * 0.06, y0 + (y1 - y0) * 0.42];
    const u = 1 - t;
    right.push([u ** 3 * x0 + 3 * u * u * t * ax + 3 * u * t * t * bx + t ** 3 * x1, u ** 3 * y0 + 3 * u * u * t * ay + 3 * u * t * t * by + t ** 3 * y1]);
  }
  right.push([r * 1.09, cy + r * 0.03], [r * 1.09, cy + r * 0.12], [r * 1.02, cy + r * 0.14]);
  for (let k = 1; k <= 12; k++) {
    const a = 0.14 + ((Math.PI / 2 - 0.14) * k) / 12;
    right.push([r * 1.02 * Math.cos(a), cy + r * Math.sin(a)]);
  }
  return [...right, ...right.slice(0, -1).reverse().map(([x, y]): Point => [-x, y])];
}

export const tambourClock: Making = (_lay, state) => {
  const time = timeOf(state);
  const [half, crown, r, z] = [254, 232, 98, 52];
  const outline = tambour(half, 17, crown, r);
  const cy = crown - r;
  const face = dialAt(cy, z + 4);
  /** How high the case is at x. */
  const roof = (x: number) => Math.max(...outline.map(([a, b], i) => {
    const [c, d] = outline[(i + 1) % outline.length];
    return (a - x) * (c - x) <= 0 && a !== c ? b + ((d - b) * (x - a)) / (c - a) : 0;
  }));
  const inlay = (side: -1 | 1): Point[] => [[side * 62, 42], [side * 158, 42], [side * 106, 86]];
  const board = place(0, 0, z);
  const inner = (points: Point[], by: number): Point[] => {
    const [mx, my] = [points.reduce((s, p) => s + p[0], 0) / 3, points.reduce((s, p) => s + p[1], 0) / 3];
    return points.map(([x, y]): Point => [mx + (x - mx) * by, my + (y - my) * by]);
  };
  const winding = (x: number): Piece[] => [stud("clock-brass", 4.6, 0.8, 0.3, on(face, x, -34), { weight: 0.4 }, 20), stud("hole", 2.8, 0.1, 0, on(face, x, -34, 0.8), { weight: 0 }, 14), pushed("clock-brass-old", [[-1.1, -1.1], [1.1, -1.1], [1.1, 1.1], [-1.1, 1.1]], 0.5, 0, on(face, x, -34, 0.8), { only: "mesh" })];
  return {
    pieces: [
      ...[-1, 1].flatMap((i) => [-1, 1].map((k) => turned("clock-mahogany-edge", [[6, 0], [9, 1.6], [9, 4.4], [6, 6]], place(i * 236, 0, k * 40), { weight: 0.6 }, 24, 14))),
      stood("clock-mahogany-edge", [[-268, -62], [268, -62], [268, 62], [-268, 62]], 7, 2.6, place(0, 5.6, 0), { weight: 1.4 }), stood("clock-mahogany-edge", [[-262, -58], [262, -58], [262, 58], [-262, 58]], 6, 2.8, place(0, 12, 0), { weight: 0.8 }),
      pushed("clock-mahogany", outline, 2 * z, 1.2, place(0, 0, -z), { weight: 2 }),
      grain("clock-mahogany-grain", 2 * half, crown - 24, 210, place(0, 17 + (crown - 24) / 2, z), { seed: 3, thick: 1.1, keep: (x, up) => up + 17 + (crown - 24) / 2 < roof(x) - 3 }),
      // the dark bead round the arch, and the strings let into the front
      wire("clock-mahogany-edge", outline.filter(([x, y]) => y > cy + r * 0.13 && Math.abs(x) <= r * 1.03).map(([x, y]): [number, number, number] => [x * 0.985, cy + (y - cy) * 0.985, z + 1]), 3, { weight: 0.6 }, 60, 8),
      ...([-1, 1] as const).map((side) => cut("clock-inlay", inlay(side), [inner(inlay(side), 0.88)], 0.12, on(board), { weight: 0, tint: true })), sheet("clock-inlay", [[-13, 34], [0, 24.6], [13, 34], [0, 43.4]], board, { weight: 0.4, lift: 0.1 }), sheet("clock-mahogany-edge", [[-6, 34], [0, 29.6], [6, 34], [0, 38.4]], board, { weight: 0.3, lift: 0.16 }),
      // the bezel, its hinge, the silvered dial
      lying("clock-brass", [[76, 1], [87, 1], [88, 3], [87, 6.6], [84, 9.4], [80, 10], [77, 8.4], [75.6, 4]], dialAt(cy, z), 1.2, 80),
      pushed("clock-brass", [[-3, -9], [3, -9], [3, 9], [-3, 9]], 5, 1, place(89, cy, z), { weight: 0.5 }), stud("clock-brass", 2.6, 5, 0.8, place(-90, cy, z), { weight: 0.5 }, 16),
      sheet("dial-silver", circle(77, 72), face, { weight: 0.4, tint: true }),
      ring("dial-ink", 73.4, 0.4, face), ring("dial-ink", 69.6, 0.4, face), marks("dial-ink", 60, 69.6, 73.2, 0.4, face, { only: "mesh" }), marks("dial-ink", 12, 69.4, 73.2, 1.4, face),
      hours("dial-ink", 58, 19, { thick: 0.13, thin: 0.05, serif: true, wide: 0.72, gap: 0.05 }, face),
      ...winding(-24), ...winding(24),
      ...hands(time, face, 2.2, {
        hour: (at) => [cut("hand-bronze", spade(43, 12, 2), [circle(2.9, 14, 0, 30)], 0.7, at, HAND), cut("hand-bronze", circle(4, 20, 0, 12), [circle(2.6, 16, 0, 12)], 0.7, at, HAND), stud("hand-bronze", 4.6, 0.8, 0.1, at, HAND)],
        minute: (at) => [cut("hand-bronze", spade(68, 9, 1.8), [circle(2.2, 14, 0, 48)], 0.7, at, HAND), cut("hand-bronze", circle(3.4, 20, 0, 20), [circle(2.2, 16, 0, 20)], 0.7, at, HAND), stud("hand-bronze", 4, 0.8, 0.1, at, HAND)],
      }, stud("clock-brass", 2.4, 5.4, 0.8, on(face), { weight: 0.4 }, 16)),
      glass(77, 7, on(face, 0, 0, 1.6)),
      // the door of the movement on the back
      sheet("clock-mahogany-edge", circle(70, 48), facing.back(0, cy, -z), { weight: 0.8, lift: 0.4 }), stud("clock-brass", 4, 6, 1, facing.back(58, cy, -z), { weight: 0.5 }, 18),
    ],
  };
};

export const schoolClock: Making = (_lay, state) => {
  const time = timeOf(state);
  const y = 165;
  const face = dialAt(y, 26);
  return {
    pieces: [
      // the pressed case and its rolled rim, hanging flat against the wall
      lying("plastic-char", [[0.1, 0], [140, 0], [146, 3], [150, 22]], dialAt(y, 0), 1.4, 72),
      lying("clock-steel", [[150, 14], [160, 14], [164.4, 18], [165, 25], [162, 33], [156, 38], [151, 38.6], [149, 35], [148.6, 26]], dialAt(y, 0), 2, 96),
      sheet("dial-white", circle(150, 96), face, { weight: 0.4, tint: true }),
      marks("dial-ink", 60, 134, 143, 1.5, face, { only: "mesh", keep: (k) => k % 5 !== 0 }), marks("dial-ink", 12, 130, 143, 4.6, face),
      hours("dial-ink", 106, 34, { thick: 0.15, thin: 0.135, wide: 0.86, gap: 0.05 }, face, { drawn: 0.6 }),
      ...hands(time, face, 4, {
        hour: (at) => [pushed("hand-black", taper(20, 84, 10, 7), 1, 0.2, at, HAND), stud("hand-black", 9, 1.1, 0.2, at, HAND)],
        minute: (at) => [pushed("hand-black", taper(24, 128, 7.6, 4.6), 1, 0.2, at, HAND), stud("hand-black", 8, 1.1, 0.2, at, HAND)],
        second: (at) => [pushed("dial-red", taper(34, 134, 2, 1.2), 0.7, 0, at, HAND), pushed("dial-red", [[-3.4, -44], [3.4, -44], [2, -16], [-2, -16]], 0.7, 0, at, HAND), stud("dial-red", 5.6, 1.4, 0.3, at, HAND)],
      }, stud("clock-steel", 2.4, 9.4, 0.6, on(face), { weight: 0.3 }, 16)),
      glass(150, 9, on(face, 0, 0, 5)),
      // the slot it hangs by, and the box of the battery movement
      stood("plastic-black", [[-32, -13], [32, -13], [32, 13], [-32, 13]], 64, 2, place(0, y - 32, -9), { weight: 1 }), sheet("hole", circle(6, 20), facing.back(0, y + 90, 0), { weight: 0.4 }),
    ],
  };
};

export const shipClock: Making = (_lay, state) => {
  const time = timeOf(state);
  const y = 104;
  const face = dialAt(y, 34);
  const brass = "clock-brass";
  const screws = upTo(6).map((k) => ({ a: ((k + 0.5) * Math.PI) / 3, k }));
  return {
    pieces: [
      // the flange screwed to the bulkhead, the drum and the heavy hinged bezel
      lying(brass, [[0.1, 0], [102, 0], [104, 1.6], [103, 5], [96, 7], [74, 8], [72, 12], [72, 28], [78, 30], [81, 34], [81, 41], [78, 46], [73, 49], [69, 48.6], [66, 45], [65.6, 34]], dialAt(y, 0), 1.9, 96),
      ...screws.flatMap(({ a, k }) => {
        const at = place(94 * Math.sin(a), y + 94 * Math.cos(a), 7);
        return [stud("clock-brass-old", 3.4, 2, 0.8, at, { weight: 0.5 }, 18), sheet("hole", [[-2.8, -0.4], [2.8, -0.4], [2.8, 0.4], [-2.8, 0.4]], on(at, 0, 0, 2, 25 * k), { weight: 0, tint: true })];
      }),
      // the hinge on the left and the milled nut that shuts it on the right
      solid(brass, new THREE.CylinderGeometry(4, 4, 26, 24).toNonIndexed(), place(-83, y, 32), { weight: 0.7 }), ...[-15, 15].map((up) => solid(brass, new THREE.SphereGeometry(4.2, 18, 12).toNonIndexed(), place(-83, y + up, 32), { weight: 0.5 })),
      pushed(brass, [[-6, -5], [6, -5], [6, 5], [-6, 5]], 12, 1, place(82, y, 26), { weight: 0.6 }), stud(brass, 5.4, 9, 1.2, place(87, y, 36), { weight: 0.6 }, 24),
      sheet("dial-silver", circle(66, 72), face, { weight: 0.4, tint: true }),
      ring("dial-ink", 63, 0.5, face), ring("dial-ink", 58.4, 0.4, face), marks("dial-ink", 60, 58.4, 62.8, 0.5, face, { only: "mesh" }), marks("dial-ink", 12, 58, 62.8, 1.7, face),
      hours("dial-ink", 48, 14, { thick: 0.16, thin: 0.035, serif: true, nib: 24, wide: 0.72, gap: 0.03 }, face, { roman: true }),
      // the small dial of the seconds
      ring("dial-ink", 14.4, 0.35, on(face, 0, -25), { only: "mesh" }), ring("dial-ink", 11.6, 0.3, on(face, 0, -25), { only: "mesh" }), marks("dial-ink", 60, 11.6, 14.2, 0.25, on(face, 0, -25), { only: "mesh" }), marks("dial-ink", 12, 10.6, 14.2, 0.55, on(face, 0, -25)),
      ...hand("second", time, on(face, 0, -25, 0.6), (at) => [pushed("hand-black", taper(5, 13, 0.9, 0.4), 0.3, 0, at, HAND), stud("hand-black", 1.6, 0.6, 0.1, at, HAND, 14)]),
      ...hands(time, face, 2, {
        hour: (at) => [pushed("hand-black", spade(36, 8, 2), 0.7, 0.1, at, HAND), stud("hand-black", 4.2, 0.8, 0.1, at, HAND)],
        minute: (at) => [pushed("hand-black", spade(56, 6, 1.7), 0.7, 0.1, at, HAND), stud("hand-black", 3.6, 0.8, 0.1, at, HAND)],
      }, stud(brass, 2, 5, 0.7, on(face), { weight: 0.4 }, 16)),
      ...printed("dial-ink", "8 DAYS", 3, on(face, 0, 24)),
      stud("clock-brass-old", 2.6, 0.5, 0.1, on(face, 20, -18), { weight: 0.3 }, 16), sheet("hole", circle(1.6, 12, 20, -18), face, { lift: 0.6, weight: 0 }),
      glass(66.4, 6, on(face, 0, 0, 5)),
    ],
  };
};
