import type { Material } from "../kit.ts";
import { across, atDepth, atHeight, circle, dots, facing, grid, inset, moveAll, type Piece, place, type Point, roundRect, sheet, skin, solid, type SolidOptions, stud, surface } from "../solid.ts";
import { spot } from "./calculator-parts.ts";
import { fascia } from "./cartridge-shell.ts";
import { letter } from "./controllers.ts";

export const fine = { only: "mesh", weight: 0 } as const;
type Frame = ReturnType<typeof place>;
export const offset = (at: Frame, x: number, y: number, z = 0) => at.clone().multiply(place(x, y, z));

// Small inset parts have a single bevel on the exposed face.
export function mould(mat: Material, w: number, h: number, d: number, edge: number, at: Frame, more: SolidOptions = {}) {
  const rim = roundRect(w, h, edge * 1.4, 1);
  const shape = skin([atDepth(rim, -d / 2), atDepth(rim, d / 2 - edge), atDepth(inset(rim, edge), d / 2)]);
  const plain = roundRect(w, h, 0);
  return solid(mat, shape, at, { line: skin([atDepth(plain, -d / 2), atDepth(plain, d / 2)]), ...more });
}

// The two ends of a sloping panel, in depth and height, from back to front.
export function slope([back, high]: Point, [front, low]: Point) {
  const angle = Math.atan2(high - low, front - back);
  return {
    at: place(0, (high + low) / 2, (back + front) / 2, -90 + angle * 180 / Math.PI),
    length: Math.hypot(front - back, high - low),
  };
}

// The drawing uses a single face. The mesh has a separate wall all round each cutout.
export function face(mat: Material, at: Frame, outline: Point[], holes: Point[][], depth: number): Piece[] {
  return [
    sheet(mat, outline, at, { only: "drawing", lift: 0, weight: 1.2 }),
    ...moveAll(at, fascia(mat, outline, holes, depth)),
  ];
}

export function vents(mat: Material, at: Frame, outline: Point[], slots: Point[][]): Piece[] {
  return [
    ...face(mat, at, outline, slots, 3),
    ...slots.map((slot) => sheet("hole", slot, at, { ...fine, lift: -3 })),
  ];
}

export function slits(count: number, pitch: number, height: number, x = 0, y = 0, skew = 0): Point[][] {
  return Array.from({ length: count }, (_, i) =>
    spot(x + (i - (count - 1) / 2) * pitch, y, pitch * 0.42, height).map(([u, v]): Point => [u + (v - y) * skew, v]));
}

// The lower moulding turns under the machine. The narrow return at the joint
// leaves room for the upper shell to turn in along the same perimeter.
export function base(mat: Material, w: number, d: number, seam: number, foot: number): Piece[] {
  const plan = roundRect(w, d, 1.6, 1);
  const ring = (y: number, by: number) => atHeight(by > 1 ? roundRect(w - 2 * by, d - 2 * by, 1.6, 1) : inset(plan, by), y);
  return [
    solid(mat, skin([ring(0, foot + 1), ring(1, foot), ring(seam - 2, 0), ring(seam - 0.6, 0), ring(seam, 0.65)])),
    solid(mat, skin([ring(seam, 0.65), ring(seam + 0.65, 0)], 35, [false, false])),
  ];
}

// The side walls share their top edge with the decks. Roll that edge in
// towards the centre and soften the change from each deck to the end wall.
export function sides(mat: Material, half: number, bottom: number, profile: Point[], left: Port[] = [], right: Port[] = [], slots: Point[][] = [], deck = mat): Piece[] {
  const pieces: Piece[] = [];
  const end = profile.length - 1;
  const rim = profile.map(([z, y], i): Point => [z, y - (i === 0 || i === end ? 0 : 1)]);
  const side: Point[] = [[profile[0][0], bottom], [profile[end][0], bottom], ...rim.slice().reverse()];
  for (const sign of [-1, 1]) {
    const at = sign < 0 ? facing.left(-half, 0, 0) : facing.right(half, 0, 0);
    const orient = (points: Point[]) => sign < 0 ? points : points.map(([z, y]): Point => [-z, y]).reverse();
    const cuts = sign > 0 ? slots : slots.map((slot) => slot.map(([x, y]): Point => [-x, y]).reverse());
    const sockets = sign < 0 ? left : right;
    if (deck === mat) {
      pieces.push(...ports(mat, at, orient(side), sockets, cuts));
    } else {
      const [z, y] = rim[end - 2];
      const lip = y - 6;
      const band: Point[] = [[z, lip], [rim[end][0], rim[end][1] - 6], ...rim.slice(end - 2).reverse()];
      const lower: Point[] = [...side.slice(0, 2), band[1], band[0], ...rim.slice(0, end - 1).reverse()];
      pieces.push(...ports(mat, at, orient(lower), sockets, cuts));
      pieces.push(sheet(deck, orient(band), at, { lift: 0 }));
    }
    const edge = (from: number, to: number, colour: Material) => {
      const rows = [across(rim.slice(from, to), sign * half), across(profile.slice(from, to), sign * (half - 1))];
      pieces.push(solid(colour, surface(sign > 0 ? rows.reverse() : rows), place(), { weight: 0.6 }));
    };
    edge(0, end - 1, mat);
    edge(end - 2, end + 1, deck);
  }
  for (const i of [0, end - 1]) {
    const edge = profile.slice(i, i + 2);
    pieces.push(solid(i === 0 ? mat : deck, surface([across(edge, 1 - half), across(edge, half - 1)]), place(), { weight: 0.6 }));
  }
  return pieces;
}

export type Port = readonly [number, number, "joy" | "serial" | "din" | "midi" | "monitor" | "tv" | "power" | "jack" | "switch" | "reset" | "db25" | "db19" | "bus" | "channel" | "slot", string?];

function mouth([x, y, kind]: Port): Point[] {
  if (kind === "din" || kind === "midi" || kind === "monitor" || kind === "power" || kind === "tv" || kind === "channel")
    return circle(kind === "tv" ? 5.3 : kind === "channel" ? 3 : 8.6, 16, x, y);
  if (kind === "jack") return circle(5.4, 16, x, y);
  if (kind === "joy") return [[x + 12, y - 5], [x + 14, y + 5], [x - 14, y + 5], [x - 12, y - 5]];
  if (kind === "serial") return spot(x, y, 33, 15, 1.4, 1);
  if (kind === "bus") return spot(x, y, 87, 14, 1, 1);
  if (kind === "slot") return spot(x, y, 67, 9, 1, 1);
  if (kind === "switch" || kind === "reset") return spot(x, y, 10, kind === "reset" ? 9 : 16, 0.8, 1);
  return spot(x, y, kind === "db25" ? 49 : 41, 12, 0.8, 1);
}

function contacts(at: Frame, kind: Port[2]): Piece[] {
  if (kind === "reset") return [mould("atari-grey", 8.5, 7, 8, 0.7, at, { press: { names: ["reset"], travel: 1.7 } })];
  if (kind === "switch") return [
    mould("atari-grain", 14, 8.5, 8, 0.7, at.clone().multiply(place(0, 0, 0, 0, 12, 90)),
      { press: { names: ["power"], travel: 2.8, rock: -24 } }),
  ];
  if (kind === "jack") return [
    sheet("atari-silver", circle(4.6, 12), offset(at, 0, 0, -3), { ...fine, holes: [circle(3.3, 12)] }),
    stud("atari-silver", 1.1, 4, 0.25, offset(at, 0, 0, -5), fine, 8),
  ];
  if (kind === "tv") return [
    stud("atari-silver", 4.7, 4, 0.4, offset(at, 0, 0, -5), fine, 12),
    sheet("console-red", circle(3.6, 12), offset(at, 0, 0, -1), fine),
    sheet("hole", circle(2.1, 12), offset(at, 0, 0, -0.9), fine),
  ];
  if (kind === "channel" || kind === "slot") return [];
  if (kind === "din" || kind === "power" || kind === "midi" || kind === "monitor") {
    const pins = kind === "monitor" ? grid(5, 3, 2.35, 2.8, { keep: (x, y) => !y || Math.abs(x) < 4 }) :
      kind === "midi" ? [circle(4.7, 8).slice(0, 5)] : [circle(4.8, 6), [[0, 0] as Point]];
    return [
      sheet("atari-grain", circle(7.7, 16), offset(at, 0, 0, -3), fine),
      dots("hole", 0.95, pins, offset(at, 0, 0, -2.95), { seg: 6, only: "mesh" }),
      sheet("hole", spot(0, 6.8, 3, 2), offset(at, 0, 0, -2.95), fine),
    ];
  }
  if (kind === "bus") return [
    mould("atari-silver", 80, 8, 4, 0.6, offset(at, 0, 0, -3), fine),
    mould("hole", 74, 2.4, 2, 0.4, offset(at, 0, 0, -1), fine),
    dots("atari-silver", 0.44, grid(25, 2, 2.9, 1.4), offset(at, 0, 0, -0.1), { seg: 4, only: "mesh" }),
  ];
  const count = kind === "joy" ? 5 : kind === "serial" ? 7 : kind === "db25" ? 13 : 10;
  const pins = grid(count, 2, kind === "serial" ? 3.6 : 2.75, 2.9, { stagger: true });
  pins[1].pop();
  const pieces: Piece[] = [];
  if (kind === "db25" || kind === "db19") {
    const width = kind === "db25" ? 35 : 28;
    pieces.push(sheet("atari-silver", roundRect(width + 4, 9, 1.3, 1), offset(at, 0, 0, -2), { ...fine, holes: [roundRect(width, 7, 1, 1)] }));
    pieces.push(dots("atari-silver", 2.2, [[[-width / 2 - 4, 0], [width / 2 + 4, 0]]], offset(at, 0, 0, -2), { seg: 8, only: "mesh" }));
  }
  pieces.push(dots("atari-silver", 0.62, pins, offset(at, 0, 0, -2.5), { seg: 5, only: "mesh" }));
  return pieces;
}

export function ports(mat: Material, at: Frame, outline: Point[], list: Port[], slots: Point[][] = []): Piece[] {
  const holes = list.map(mouth);
  const pieces = face(mat, at, outline, [...holes, ...slots], 5);
  for (const slot of slots) pieces.push(sheet("hole", slot, at, { ...fine, lift: -5 }));
  for (const [i, [x, y, kind, label]] of list.entries()) {
    const hole = holes[i];
    pieces.push(sheet("hole", hole, at, { ...fine, lift: -5 }));
    pieces.push(sheet("hole", hole, at, { only: "drawing", lift: 0.1, weight: 0.65, plain: true }));
    pieces.push(...contacts(offset(at, x, y), kind));
    if (label) pieces.push(letter("atari-panel", label, 2.1, 0.32, offset(at, x, y - 11.5, 0.1), fine));
  }
  return pieces;
}
