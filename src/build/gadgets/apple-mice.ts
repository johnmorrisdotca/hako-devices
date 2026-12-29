// Apple's mice, from the Lisa's box to the Magic Mouse.
import { port } from "../ports.ts";
import * as THREE from "three";
import type { Vec3 } from "../kit.ts";
import type { Material } from "../materials.ts";
import { circle, facing, type Gadget, type Piece, place, type Point, pushed, roundRect, sheet, skin, solid, wire } from "../solid.ts";
import { facingOut } from "./controllers.ts";

const { abs, atan2, cos, PI, sign, sin } = Math;

/** A place along the mouse, from its near end (+z) to its far end: where its underside, its parting line and its top stand. */
type Station = readonly [z: number, under: number, seam: number, top: number];

/** A shell cut square: across at its underside, at the parting line and on top. */
interface Box {
  body: Material;
  /** Half of the width underneath, at the parting line and on top. */
  half: readonly [number, number, number];
  stations: readonly Station[];
  /** How far the lower half stands out past the upper one. */
  ledge?: number;
}

function boxShell({ body, half: [under, waist, over], stations, ledge = 0 }: Box): Piece[] {
  const first = stations[0];
  const last = stations[stations.length - 1];
  // each end is eased by a millimetre
  const eased: [Station, number][] = [
    [first, -1],
    [[first[0] - 1, first[1], first[2], first[3]], 0],
    ...stations.slice(1, -1).map((s): [Station, number] => [s, 0]),
    [[last[0] + 1, last[1], last[2], last[3]], 0],
    [last, -1],
  ];
  const ring = (z: number, low: number, high: number, y0: number, y1: number): Vec3[] => [
    [-low + 1, y0, z], [low - 1, y0, z], [low, y0 + 1, z], [high, y1 - 1, z], [high - 1, y1, z], [-high + 1, y1, z], [-high, y1 - 1, z], [-low, y0 + 1, z],
  ];
  const lower = eased.map(([[z, y0, seam], by]) => ring(z, under + by, waist + by, y0 + (by ? 0.8 : 0), seam));
  const upper = eased.map(([[z, , seam, top], by]) => ring(z, waist - ledge + by, over + by, seam, top + by * 0.8));
  return [solid(body, skin(lower, 28), place(), { weight: 1.4, crease: 20 }), solid(body, skin(upper, 28), place(), { weight: 1.6, crease: 20 })];
}

/** A button let into a top that rises or falls: `w` by `d`, standing `high` off it, its middle at (y, z), the top falling `fall` degrees towards the far end. */
const cap = (mat: Material, w: number, d: number, high: number, y: number, z: number, fall = 0): Piece =>
  pushed(mat, roundRect(w, d, 1.6, 3), high + 1, 0.8, facing.top(0, y - 1, z).multiply(place(0, 0, 0, -fall, 0, 0)), { weight: 1.1, press: { names: ["left"], travel: 1.2 } });

/** The window of a ball in the underside: the ring that holds the ball in, and the ball. */
const ballUnder = (ring: Material, r: number, z: number, y = 0): Piece[] => [
  sheet(ring, circle(r, 32), facing.bottom(0, y, z), { holes: [circle(r * 0.46, 24)], weight: 0.6 }),
  sheet("plastic-grey", circle(r * 0.46, 24), facing.bottom(0, y, z), { weight: 0.5 }),
  ...[-1, 1].map((s) => sheet("hole", roundRect(r * 0.4, 0.8, 0.3, 1), facing.bottom(s * r * 0.72, y - 0.05, z), { weight: 0, only: "mesh" })),
];
const feet = (at: readonly Point[], y = 0): Piece[] => at.map(([x, z]) => sheet("plastic-grey", circle(3, 14), facing.bottom(x, y - 0.02, z), { weight: 0.4 }));

/** A cord out of the far end, in a moulded collar, lying on the table. */
const lead = (mat: Material, y: number, z: number): Piece[] => [
  wire(mat, [[0, y, z + 1], [0, y, z - 6]], 3, { weight: 0.9 }),
  wire(mat, [[0, y, z - 5], [0, y - 1, z - 14], [1, 2.4, z - 26], [6, 2, z - 38], [13, 2, z - 48], [23, 2, z - 54]], 1.8, { weight: 1 }),
];

/** The mouse of the Lisa: a box whose sides lean in, a step round its near end and one bar of a button across the far end. 63.5 by 101.6 by 38.1 mm (Smithsonian). */
export function lisaMouse(): Gadget {
  return {
    pieces: [
      ...boxShell({ body: "case-beige", half: [31.75, 30.6, 26], ledge: 1.6, stations: [[50.8, 1.5, 13, 34], [44, 0, 13, 36.5], [-40, 0, 13, 36.5], [-50.8, 0, 13, 35]] }),
      cap("key-taupe", 43, 14, 2.4, 36.5, -36),
      ...ballUnder("beige-shade", 14, 4),
      ...feet([[-25, 42], [25, 42], [-25, -42], [25, -42]]),
      ...lead("key-taupe", 9, -50.8),
    ],
    prints: [{ id: "top", at: [0, 36.8, 26], turn: [-90, 0, 0], w: 30, h: 8 }],
  };
}

/** The first Macintosh mouse, which the Apple II sold again with a cord of its own colour, and later in platinum: 63.5 by 108 by 38.1 mm (Smithsonian). */
function squareMouse(body: Material, button: Material, cord: Material): Gadget {
  return {
    pieces: [
      ...boxShell({ body, half: [31.75, 31, 27], stations: [[54, 3, 14, 25], [38, 0, 13, 36], [26, 0, 13, 37], [-46, 0, 13, 37], [-54, 0, 13, 35.5]] }),
      cap(button, 40, 28, 1.8, 37, -28),
      ...ballUnder(body, 15, 2),
      ...feet([[-25, 36], [25, 36], [-25, -46], [25, -46]]),
      ...lead(cord, 9, -54),
    ],
    prints: [{ id: "top", at: [0, 37.3, 14], turn: [-90, 0, 0], w: 32, h: 8 }],
  };
}
export const macintoshMouse = (): Gadget => squareMouse("case-beige", "key-taupe", "key-taupe");
export const mouseII = (): Gadget => squareMouse("case-beige", "key-taupe", "case-beige");
export const mouseIIe = (): Gadget => squareMouse("console-cream", "console-lead", "console-cream");

/** The first mouse of the Desktop Bus: low at both ends with a ridge across, and a square button set in flush near the cord. The footprint's shape and the profile are from photographs; its size is an estimate. */
export function desktopBusMouse(): Gadget {
  const [ridge, far] = [14, -47.5];
  const slope = (atan2(32 - 22, ridge - far) * 180) / PI;
  const topAt = (z: number) => 22 + (10 * (z - far)) / (ridge - far);
  return {
    pieces: [
      ...boxShell({ body: "console-cream", half: [32, 32, 30], stations: [[47.5, 4, 10, 23], [24, 0, 15, 29.5], [ridge, 0, 17, 32], [far, 0, 8, 22]] }),
      cap("console-cream", 37, 22, 0.4, topAt(-30), -30, slope),
      ...ballUnder("console-cream", 17, 10),
      sheet("plastic-light-grey", roundRect(40, 6, 1.5, 2), facing.bottom(0, -0.02, -38)),
      ...feet([[-25, -30], [25, -30]]),
      ...[[-26, 30], [26, 30]].map(([x, z]) => sheet("hole", circle(2.6, 12), facing.bottom(x, -0.05, z), { weight: 0.4 })),
      ...lead("console-cream", 9, far),
    ],
    prints: [{ id: "top", at: [0, topAt(4) + 0.3, 4], turn: [-90 - slope, 0, 0], w: 34, h: 8 }],
  };
}

/** A rounded mouse: its plan is a superellipse, its height runs through `profile`, and each slice across is rounded over. */
interface Round {
  w: number;
  d: number;
  /** How square the plan's ends are, and the slice across: 2 is an ellipse. */
  square: readonly [plan: number, slice: number];
  /** Height in mm by the place along it, from -1 at the far end to 1 at the near one. */
  profile: readonly Point[];
  /** How much narrower the far end is than the near one, from 0. */
  taper?: number;
}

const between = (table: readonly Point[], x: number): number => {
  const i = Math.max(0, Math.min(table.length - 2, table.findIndex(([at], k) => k > 0 && at >= x) - 1));
  const [[x0, y0], [x1, y1]] = [table[i], table[i + 1]];
  return y0 + ((y1 - y0) * (x - x0)) / (x1 - x0);
};

function rounded({ w, d, square: [plan, slice], profile, taper = 0 }: Round) {
  const half = (u: number) => (w / 2) * Math.max(0, 1 - abs(u) ** plan) ** (1 / plan) * (1 - (taper * (1 - u)) / 2);
  const height = (u: number) => between(profile, u);
  // closer together towards the ends, where the outline turns fast
  const along = (from: number, to: number, n = 22) => Array.from({ length: n + 1 }, (_, i) => (from + to) / 2 - ((to - from) / 2) * cos((PI * i) / n));
  const power = (v: number) => sign(v) * abs(v) ** (2 / slice);
  /** The slice over the parting line `seam`: from one side over to the other. */
  const over = (u: number, seam: number, lift = 0, n = 14): Vec3[] =>
    Array.from({ length: n + 1 }, (_, k): Vec3 => {
      const a = (PI * k) / n;
      return [half(u) * power(cos(a)), seam + Math.max(0.05, height(u) - seam) * power(abs(sin(a))) + lift, (u * d) / 2];
    });
  return {
    half,
    height,
    /** The top shell between two places along it. */
    top: (seam: number, from = -0.996, to = 0.996) => skin(along(from, to).map((u) => over(u, seam)), 50),
    /** The base under the parting line. */
    base: (seam: number, foot = 0.9) =>
      skin(along(-0.996, 0.996).map((u): Vec3[] => [[-half(u) * foot, 0, (u * d) / 2], [half(u) * foot, 0, (u * d) / 2], [half(u), seam, (u * d) / 2], [-half(u), seam, (u * d) / 2]]), 40),
    /** A line lying on the top, across it at `u`. */
    across: (u: number, seam: number): Vec3[] => over(u, seam, 0.15, 24).slice(1, -1),
  };
}

/** A top that is all one button: it bends down from a line near the near end. */
const wholeTop = (mat: Material, mesh: THREE.BufferGeometry, d: number): Piece => {
  const top = solid(mat, mesh, place(), { weight: 1.6 });
  return { ...top, split: (at) => [{ ...facingOut({ ...top, at }, at.clone().multiply(facing.top(0, 0, 0))), press: { names: ["left"], travel: 1, tips: { at: [0, -0.28 * d], towards: [0, 1], reach: 0.72 * d } } }] };
};
const opticalUnder = (ring: Material, z: number): Piece[] => [
  sheet(ring, circle(5.6, 24), facing.bottom(0, -0.02, z), { holes: [circle(3.4, 20)], weight: 0.5 }),
  sheet("black-glass", circle(3.4, 20), facing.bottom(0, -0.02, z), { weight: 0.6 }),
];

/** The second mouse of the Desktop Bus, shaped like a drop: its button is the far third of the top. The size is an estimate. */
export function desktopBusMouseII(): Gadget {
  const shape = rounded({ w: 67.3, d: 101, square: [2.5, 2.5], taper: 0.18, profile: [[-1, 17], [-0.6, 27], [-0.1, 34], [0.3, 35], [0.7, 29], [1, 15]] });
  return {
    pieces: [
      solid("console-cream", shape.base(9), place(), { weight: 1.3 }),
      solid("console-cream", shape.top(9, -0.42), place(), { weight: 1.6 }),
      { ...solid("console-cream", shape.top(9, -0.996, -0.44), place(), { weight: 1.4 }), press: { names: ["left"], travel: 1.2 } },
      wire("beige-shade", shape.across(-0.43, 9), 0.35, { weight: 0.7 }),
      ...ballUnder("console-cream", 15, 6),
      ...feet([[-14, 38], [14, 38], [0, -40]]),
      ...lead("console-cream", 9, -50),
    ],
    prints: [{ id: "top", at: [0, 35.2, 13], turn: [-90, 0, 0], w: 28, h: 7 }],
  };
}

/** The mouse of 2000: a black body inside a clear shell, the whole top of which is the button. The size is an estimate. */
export function proMouse(): Gadget {
  const shell = rounded({ w: 63, d: 108, square: [2.5, 2.6], profile: [[-1, 13], [-0.6, 29], [-0.1, 34], [0.4, 32], [0.75, 25], [1, 12]] });
  const core = rounded({ w: 48, d: 93, square: [2.3, 2.3], profile: [[-1, 11], [-0.6, 26.5], [-0.1, 31.5], [0.4, 29.5], [0.75, 23], [1, 10]] });
  return {
    pieces: [
      solid("clear-shell", shell.base(10), place(), { weight: 1.5 }),
      solid("plastic-gloss", core.top(10), place(), { weight: 1.1 }),
      wholeTop("clear-shell", shell.top(10), 108),
      ...opticalUnder("plastic-white", 8),
      sheet("plastic-gloss", roundRect(40, 74, 18, 8), facing.bottom(0, -0.01, 0), { holes: [circle(5.6, 24, 0, 8)], weight: 0.6 }),
      ...lead("plastic-white", 10, -54),
    ],
    prints: [{ id: "top", at: [0, 35, 12], turn: [-90, 0, 0], w: 26, h: 7 }],
  };
}

/** The Mighty Mouse: a white shell that clicks as a whole, a grey ball to scroll with and a squeeze button in each side. The size is an estimate. */
export function mightyMouse(): Gadget {
  const shape = rounded({ w: 60, d: 109, square: [2.4, 2.5], profile: [[-1, 14], [-0.6, 30], [-0.15, 36], [0.4, 33], [0.75, 26], [1, 13]] });
  const squeeze = (side: number): Piece => {
    const u = -0.04;
    const at = (side > 0 ? facing.right : facing.left)(side * (shape.half(u) - 1.1), 10, (u * 109) / 2);
    const half: Point[] = Array.from({ length: 17 }, (_, k): Point => [11 * cos((PI * k) / 16), 9 * sin((PI * k) / 16)]);
    return pushed("plastic-light-grey", half, 1.6, 0.5, at, { weight: 1, press: { names: [side > 0 ? "side-right" : "side-left"], travel: 0.8 } });
  };
  const ball = -0.45;
  return {
    pieces: [
      solid("console-white", shape.base(10), place(), { weight: 1.5 }),
      wholeTop("console-white", shape.top(10), 109),
      { ...solid("plastic-light-grey", new THREE.SphereGeometry(3.6, 16, 10), place(0, shape.height(ball) - 1.6, (ball * 109) / 2), { weight: 1 }), press: { names: ["scroll"], travel: 0.6 } },
      squeeze(1),
      squeeze(-1),
      ...opticalUnder("plastic-light-grey", -24),
      sheet("plastic-light-grey", roundRect(46, 88, 22, 8), facing.bottom(0, -0.01, 0), { holes: [circle(5.6, 24, 0, -24)], weight: 0.6 }),
      ...lead("plastic-white", 10, -54.5),
    ],
    prints: [{ id: "top", at: [0, 36.3, 6], turn: [-90, 0, 0], w: 26, h: 7 }],
  };
}

/** The Magic Mouse, 57.1 by 113.5 by 21.6 mm: a white top to touch over an aluminium base on two black runners. */
function magicMouse(under: (y: number) => Piece[]): Gadget {
  const shape = rounded({ w: 57.1, d: 113.5, square: [3.4, 2.3], profile: [[-1, 7], [-0.72, 15.5], [-0.3, 21], [0.05, 21.6], [0.45, 18.8], [0.8, 12.5], [1, 6]] });
  return {
    pieces: [
      solid("alu", shape.base(5, 0.84), place(0, 0.6, 0), { weight: 1.3 }),
      wholeTop("console-white", shape.top(5.6), 113.5),
      ...[-18, 18].map((x) => pushed("matte-black", roundRect(5, 82, 2.5, 4), 0.8, 0.3, place(x, 0.8, 2, 90, 0, 0), { weight: 0.8 })),
      ...opticalUnder("alu-dark", -32).map((p): Piece => ({ ...p, at: place(0, 0.6, 0).multiply(p.at) })),
      ...under(0.55),
    ],
    prints: [{ id: "top", at: [0, 21.9, 4], turn: [-90, 0, 0], w: 30, h: 8 }],
  };
}
/** The first one runs on two cells behind a door in its base, and has a switch. */
export const magicMouse1 = (): Gadget =>
  magicMouse((y) => [
    sheet("alu-dark", roundRect(29, 66, 3, 3), facing.bottom(0, y, 2), { holes: [roundRect(28, 65, 2.5, 3)], weight: 0.8 }),
    sheet("hole", roundRect(8, 14, 3, 3), facing.bottom(0, y - 0.05, 27), { weight: 0.7 }),
    pushed("plastic-grey", roundRect(5.6, 7, 1.6, 2), 0.7, 0.2, place(0, y, 29, 90, 0, 0), { weight: 0.6 }),
  ]);
/** The later two charge through a port in the base, so they cannot be used while they do. */
const charged = (wide: number, high: number) =>
  magicMouse((y) => [
    sheet("plastic-white", roundRect(30, 74, 4, 3), facing.bottom(0, y, 2), { holes: [roundRect(29.2, 73.2, 3.6, 3)], weight: 0.6 }),
    sheet("alu-dark", roundRect(wide + 1.8, high + 1.8, (high + 1.8) / 2, 4), facing.bottom(0, y - 0.03, 33), { weight: 0.7 }),
    ...port(wide > 8 ? "usb-c" : "lightning", facing.bottom(0, y - 0.06, 33)),
    sheet("matte-black", circle(2.6, 16), facing.bottom(0, y, 45), { weight: 0.5 }),
  ]);
export const magicMouse2 = (): Gadget => charged(7.7, 1.8);
export const magicMouse3 = (): Gadget => charged(8.9, 3.2);
