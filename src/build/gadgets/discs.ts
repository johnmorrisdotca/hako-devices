// Optical discs, standing on their rim with the printed side to the front: one body for all of them, from the rings each kind is made of. The side that is read is at the back.
import * as THREE from "three";
import type { Material, Vec3 } from "../kit.ts";
import type { Lay } from "../placing.ts";
import { circle, facing, type Gadget, type Piece, type Point, place, type Solid, type SolidOptions, sheet, skin, softNormals, solid } from "../solid.ts";
import type { Label } from "../sticker.ts";
import type { Laying } from "./label-art.ts";
import * as art from "./label-art-discs.ts";

const RIM = 72;
const HOLE = 36;
/** A ray of colour on the side that is read: the direction of its middle in degrees, half its width in degrees, and its colours from one edge to the other. */
export type Ray = readonly [number, number, readonly Material[]];

export interface Disc {
  /** Radii in millimetres: the rim, the hole, and how thick it is. */
  r: number;
  hole: number;
  thick: number;
  /** The rings of the side that is read, from the hole out to the rim: how far out each goes and what it is of. The first is the clear hub, which goes through to the front. */
  rings: readonly (readonly [number, Material])[];
  /** From where to where the printing goes, and the picture on it. */
  print: readonly [number, number];
  picture: (r: number, lay: Laying) => Label;
  rays: readonly Ray[];
  /** From where to where the rays go. */
  shine: readonly [number, number];
  /** The edge is round, not square with its corners taken off. */
  round?: boolean;
  /** Both sides are read: the front shows what the back shows round its paper label. */
  both?: boolean;
}

/** A ring turned about the upright axis from its outline, [out from the axis, up], anticlockwise. */
export const ring = (outline: readonly Point[], seg: number): THREE.BufferGeometry => skin([...outline, outline[0]].map(([r, y]) => circle(r, seg).map(([x, z]): Vec3 => [x, y, z])), 32, [false, false]);

/** What of flat pieces lies between two circles about the middle: the hole is cut out of whatever is drawn over it, and nothing goes past the edge. */
export function ringed(pieces: readonly Solid[], r0: number, r1: number): Solid[] {
  type Corner = readonly [number, number, number];
  const sides = (r: number, count: number) => Array.from({ length: count }, (_, k): readonly [number, number, number] => [Math.cos((2 * Math.PI * (k + 0.5)) / count), Math.sin((2 * Math.PI * (k + 0.5)) / count), r * Math.cos(Math.PI / count)]);
  const [inner, outer] = [sides(r0, HOLE), sides(r1, RIM)];
  const split = (face: readonly Corner[], [u, v, d]: readonly [number, number, number]) => {
    const over = face.map(([x, y]) => x * u + y * v - d);
    const part = (sign: number) => face.flatMap((a, k): Corner[] => {
      const [b, s, t] = [face[(k + 1) % face.length], over[k] * sign, over[(k + 1) % face.length] * sign];
      // the point on an edge is found from the same end whichever face asks
      const [p, q, m, n] = a[0] < b[0] || (a[0] === b[0] && a[1] < b[1]) ? [a, b, s, t] : [b, a, t, s];
      const cross: Corner[] = s > 1e-7 !== t > 1e-7 && Math.abs(s - t) > 1e-7 ? [[p[0] + ((q[0] - p[0]) * m) / (m - n), p[1] + ((q[1] - p[1]) * m) / (m - n), p[2]]] : [];
      return s > 1e-7 ? [a, ...cross] : cross;
    });
    return [part(1), part(-1)];
  };
  const cut = (g: THREE.BufferGeometry) => {
    const flat = g.index ? g.toNonIndexed() : g;
    const p = flat.getAttribute("position");
    const out: number[] = [];
    const keep = (face: readonly Corner[]) => {
      for (let k = 2; k < face.length; k++) out.push(...face[0], ...face[k - 1], ...face[k]);
    };
    for (let i = 0; i < p.count; i += 3) {
      let face: readonly Corner[] = [0, 1, 2].map((k): Corner => [p.getX(i + k), p.getY(i + k), p.getZ(i + k)]);
      for (const side of outer) if (face.length > 2) face = split(face, side)[1];
      for (const side of inner) {
        if (face.length < 3) break;
        const [outside, inside] = split(face, side);
        keep(outside);
        face = inside;
      }
    }
    const made = new THREE.BufferGeometry();
    made.setAttribute("position", new THREE.Float32BufferAttribute(out, 3));
    return softNormals(made, 0.7);
  };
  // the paper itself is one ring, with no cuts across it
  const paper = (count: number, whole: number) => sheet("ink-paper", circle(r1, whole), place(), { holes: [circle(r0, count)], lift: 0 }).mesh;
  return pieces.map((piece) => (piece.mat === "ink-paper" ? { ...piece, mesh: paper(HOLE, RIM), line: paper(32, 48) } : { ...piece, mesh: cut(piece.mesh), line: piece.line && cut(piece.line) }));
}

export function disc({ r, hole, thick, rings, print, picture, rays, shine, round = false, both = false }: Disc): Gadget {
  // turned about its axis, which points to the front
  const lying = place(0, r, 0, 90, 0, 0);
  const half = thick / 2;
  const [[hub, clear], ...read] = rings;
  const bevel = round ? half : 0.15;
  const rim = (from: number, front: boolean): Point[] => {
    const corner = Array.from({ length: 5 }, (_, k): Point => [r - bevel + bevel * Math.sin((Math.PI * k) / 8), thick - bevel + bevel * Math.cos((Math.PI * k) / 8)]);
    const outside: Point[] = bevel === half ? [] : [[r, half]];
    return front ? [[from, half], ...outside, ...[...corner].reverse(), [from, thick]] : [[from, 0], ...corner.map(([x, z]): Point => [x, thick - z]), ...outside, [from, half]];
  };
  const whole: Point[] = [[hub, 0], [r - bevel, 0], [r, bevel], [r, thick - bevel], [r - bevel, thick], [hub, thick]];
  const front = facing.front(0, r, thick);
  const back = facing.back(0, r, 0);
  const only = { only: "mesh", weight: 0 } as const;
  const turned = (mat: Material, outline: readonly Point[], seg: number, more: SolidOptions = {}) => solid(mat, ring(outline, seg), lying, more);
  const glass: Point[] = [[hole, 0], [hub, 0], [hub, thick], [hole, thick]];
  const pieces: Piece[] = [
    turned(clear, glass, RIM, { weight: 0.6, line: ring(glass, 32) }),
    turned(both ? read[read.length - 1][1] : "disc-silver", rim(hub, true), RIM, { weight: 1.2, line: ring(whole, 48), ...(both ? { only: "drawing" } : {}) }),
  ];
  let from = hub;
  for (const [i, [to, mat]] of read.entries()) {
    const last = i === read.length - 1;
    // read on both sides, a ring goes right through, so the face is level under a label on either side
    const upper = both ? thick : half;
    pieces.push(turned(mat, last ? (both ? [[from, 0], ...whole.slice(1, -1), [from, thick]] : rim(from, false)) : [[from, 0], [to, 0], [to, upper], [from, upper]], RIM, only));
    if (both && !last) pieces.push(sheet(mat, circle(to, 32), front, { holes: [circle(from, 32)], weight: to - from < 2 ? 0 : 0.5, lift: 0.05, only: "drawing" }));
    from = to;
  }
  // the raised ring that keeps a stack of them apart, on the clear plastic of the side that is read, with its groove on the front
  if (!both && hub > 17) {
    const raised: Point[] = [[16.2, -0.25], [17, -0.25], [17.3, 0.02], [15.9, 0.02]];
    pieces.push(turned(clear, raised, HOLE, only), sheet("alu", circle(17, HOLE), front, { holes: [circle(16.5, HOLE)], weight: 0.3 }));
  }
  const wedge = (angle: number, wide: number): Point[] => {
    const [a, b] = [angle - wide, angle + wide].map((v) => (v * Math.PI) / 180);
    const arc = (q: number, count: number) => Array.from({ length: count + 1 }, (_, k): Point => [q * Math.cos(a + ((b - a) * k) / count), q * Math.sin(a + ((b - a) * k) / count)]);
    return [...arc(shine[1], 3), ...arc(shine[0], 2).reverse()];
  };
  for (const [angle, wide, colours] of rays) {
    for (const [i, mat] of colours.entries()) {
      const step = (2 * wide) / colours.length;
      const points = wedge(angle - wide + step * (i + 0.5), step / 2);
      pieces.push(sheet(mat, points, back, { ...only, lift: 0.07 }));
      if (both) pieces.push(sheet(mat, points, front, { weight: 0, lift: 0.07 }));
    }
  }
  // the inks lie closer together than a paper label's: a disc is thin
  const thin = (g: THREE.BufferGeometry) => g.clone().scale(1, 1, both ? 0.2 : 0.4).translate(0, 0, both ? 0.05 : 0.06);
  const printed = (at: THREE.Matrix4, more: Partial<Solid> = {}) =>
    picture(print[1], (all) => ringed(all, ...print).map((piece) => ({ ...piece, mesh: thin(piece.mesh), line: piece.line && thin(piece.line), at, ...more })));
  const label = printed(front);
  // a disc that is read on both sides has a label on both
  const other = both ? printed(back, { only: "mesh" }) : undefined;
  const sticker = other ? { art: [...label.art, ...other.art], plain: [...label.plain, ...other.plain] } : label;
  const [mid, room] = [(print[0] + print[1]) / 2, print[1] - print[0]];
  return { pieces, sticker, prints: [{ id: "sticker", at: [0, r + mid, thick], turn: [0, 0, 0], w: mid * 0.9, h: room * 0.55 }] };
}

const SOFT: readonly Ray[] = [
  [74, 26, ["disc-warm", "sheen-rose", "sheen-gold", "sheen-mint", "sheen-sky", "sheen-violet", "disc-cool"]],
  [252, 28, ["disc-cool", "sheen-violet", "sheen-sky", "sheen-mint", "sheen-gold", "sheen-rose", "disc-warm"]],
];
const NARROW: readonly Ray[] = [
  [112, 4, ["sheen-violet", "sheen-sky", "sheen-mint"]],
  [294, 4, ["sheen-rose", "sheen-gold", "sheen-mint"]],
  [60, 7, ["disc-warm", "disc-cool"]],
  [240, 8, ["disc-cool", "disc-warm"]],
];
const STREAKS: readonly Ray[] = [
  [104, 3, ["sheen-rose", "sheen-gold", "sheen-mint", "sheen-sky", "sheen-violet"]],
  [80, 2.4, ["sheen-violet", "sheen-sky", "sheen-mint", "sheen-gold", "sheen-rose"]],
  [256, 2.4, ["sheen-rose", "sheen-gold", "sheen-mint", "sheen-sky", "sheen-violet"]],
  [282, 3, ["sheen-violet", "sheen-sky", "sheen-mint", "sheen-gold", "sheen-rose"]],
];
const CD: Disc = { r: 60, hole: 7.5, thick: 1.2, rings: [[19, "clear"], [22, "disc-band"], [58.6, "disc-mirror"], [60, "disc-silver"]], print: [23, 58], picture: art.orangeSlice, rays: SOFT, shine: [22, 58.6] };
const DVD: Disc = { ...CD, rings: [[19.8, "clear"], [23.2, "disc-band"], [59.4, "disc-dusk"], [60, "disc-silver"]], print: [21, 59], picture: art.whale, rays: NARROW, shine: [23.2, 59.4] };

/** Sizes of the rings: from photographs taken square on, at the 120 mm that every one of these is across. */
export const DISCS: Readonly<Record<string, (lay?: Lay) => Gadget>> = {
  "compact-disc": () => disc(CD),
  "cd-r": () => disc({ ...CD, rings: [[19, "clear"], [22, "disc-band"], [58.4, "disc-dye"], [60, "disc-silver"]], print: [20, 58.6], picture: art.paperPlane, rays: [[60, 9, ["dye-green", "dye-light"]], [120, 9, ["dye-light", "dye-green"]], [240, 9, ["dye-green", "dye-light"]], [300, 9, ["dye-light", "dye-green"]], [0, 12, ["disc-band"]], [180, 12, ["disc-band"]]], shine: [22, 58.4] }),
  "mini-cd": () => disc({ ...CD, r: 40, rings: [[19, "clear"], [22, "disc-band"], [38.6, "disc-mirror"], [40, "disc-silver"]], print: [20, 38.6], picture: art.bloom, shine: [22, 38.6] }),
  "video-cd": () => disc({ ...CD, print: [22, 58.4], picture: art.umbrella }),
  dvd: () => disc(DVD),
  "hd-dvd": () => disc({ ...DVD, rings: [[11.3, "clear"], [22.8, "disc-band"], [59.2, "disc-navy"], [60, "disc-silver"]], print: [21.6, 59], picture: art.tortoise, rays: [[205, 9, ["disc-blue"]], [25, 7, ["disc-blue"]]], shine: [22.8, 59.2] }),
  "blu-ray-disc": (lay) => {
    // Inside a slot loader the rim and spindle hole still occupy their full
    // size. The hidden face needs no label inks or reflected light.
    if (lay?.enclosed) {
      const profile: Point[] = [[7.5, 0], [60, 0], [60, 1.2], [7.5, 1.2]];
      return { pieces: [solid("disc-silver", ring(profile, RIM), place(0, 60, 0, 90), { only: "mesh" })] };
    }
    return disc({ ...DVD, rings: [[11.3, "clear"], [19.4, "disc-band"], [20.6, "sheen-sky"], [59.2, "disc-plum"], [60, "disc-silver"]], print: [11.5, 59.2], picture: art.snowyPeak, rays: [[70, 8, ["disc-blue"]], [250, 8, ["disc-blue"]]], shine: [20.6, 59.2] });
  },
  "gd-rom": () => disc({ ...CD, rings: [[10.2, "clear"], [12.3, "disc-silver"], [21.4, "disc-band"], [27.4, "disc-mirror"], [29.2, "disc-band"], [58.8, "disc-mirror"], [60, "disc-silver"]], print: [21.6, 58.6], picture: art.kites, rays: [[74, 9, ["sheen-rose", "sheen-mint"]], [250, 10, ["sheen-mint", "sheen-sky"]], [30, 9, ["disc-warm"]], [120, 9, ["disc-warm"]]], shine: [29.2, 58.8] }),
  "gamecube-game-disc": () => disc({ ...DVD, r: 40, rings: [[12.5, "clear"], [22.2, "disc-band"], [39.2, "disc-dusk"], [40, "disc-silver"]], print: [14, 39], picture: art.oakLeaves, shine: [22.2, 39.2] }),
  "wii-u-optical-disc": () => disc({ ...DVD, rings: [[11.3, "clear"], [19.6, "disc-silver"], [22.4, "disc-band"], [59.2, "disc-slate"], [60, "disc-silver"]], print: [13, 58.8], picture: art.honeycomb, rays: [], round: true }),
  laserdisc: () => disc({ r: 150, hole: 17.5, thick: 2.5, rings: [[18, "clear"], [55, "disc-smoke"], [149, "disc-bronze"], [150, "disc-silver"]], print: [18.4, 43], picture: art.sailingBoat, rays: STREAKS, shine: [55, 146], both: true }),
};
