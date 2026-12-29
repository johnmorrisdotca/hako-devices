// Two home consoles that take the same thin cards, so the bay for the card, the arch over it and the grooves beside it are one piece of code. Places from a photograph straight from above and from slanted ones.
import { printed } from "./printed.ts";
import { port } from "../ports.ts";
import type { Material, Vec3 } from "../kit.ts";
import { atDepth, atHeight, bar, circle, dots, facing, type Gadget, inset, moveAll, type Piece, place, type Point, roundRect, sheet, skin, solid, type Solid, type SolidOptions, stud, surface } from "../solid.ts";
import { corners } from "./handhelds.ts";
import { ease } from "./handhelds-wide.ts";
import { pinJack, rightSlope, seam } from "./parts.ts";

/** The deck round the bay, in the bay's own frame: x from its middle, z 67.5 at the machine's front. `right` and `left` are the deck's edges, `back` its far one, `rim` the height its walls start at, `mid` the middle of the arch's half circle. `round` eases its front edge too. */
interface Deck { right: number; left: number; back: number; r: number; rim: number; floor: number; mid: number; round?: boolean }
const FRONT = 67;
const BAY = 9.2;
const EDGE: readonly Point[] = [[0, 0], [0.3, 2.2], [1.2, 4.1], [3.4, 5.4]];

/** How high the arch stands over the deck, `d` in from its edge. */
const arch = (d: number, z: number) => ease(d / 10) * (2.3 + 2.1 * ease((58 - z) / 62));
const fromArch = (deck: Deck, x: number, z: number) => (z > deck.mid ? 39.5 - Math.abs(x) : 39.5 - Math.hypot(x, z - deck.mid));
const heightAt = (deck: Deck, x: number, z: number) => {
  const d = (x > 0 ? deck.right : deck.left) - Math.abs(x);
  const k = EDGE.findIndex(([by]) => by >= d);
  const [a, b] = [EDGE[Math.max(0, k - 1)], EDGE[Math.max(1, k)]];
  const wall = k < 0 ? 5.4 : a[1] + ((b[1] - a[1]) * Math.max(0, d - a[0])) / (b[0] - a[0]);
  return deck.rim + wall + arch(Math.max(0, fromArch(deck, x, z)), z);
};

/** The deck's top with the arch and the walls of the bay, one surface from the outer edge in: three stretches to a side, along the bay, round the corner and across the back. */
function deckTop(deck: Deck, fine = 1): ReturnType<typeof surface> {
  const stretch = (steps: number) => Array.from({ length: Math.round(steps * fine) + 1 }, (_, i) => i / Math.round(steps * fine));
  const start = deck.round ? 64.1 : FRONT;
  const columns = (side: number): { outer: Point; edge: Point; bay: Point; foot: Point; rise: number }[] => {
    const X = side > 0 ? deck.right : deck.left;
    const edgeAt = (z: number) => (deck.round ? X - 5 + Math.sqrt(25 - Math.max(0, z - 62.5) ** 2) : X);
    const straight = BAY - (deck.back + deck.r);
    const round = (deck.r * Math.PI) / 2;
    const corner = (u: number): Point => {
      const s = u * (straight + round);
      const a = Math.max(0, s - straight) / deck.r;
      return s < straight ? [X, BAY - s] : [X - deck.r * (1 - Math.cos(a)), deck.back + deck.r * (1 - Math.sin(a))];
    };
    const over = (u: number): Point => {
      const s = u * (BAY - deck.mid + (39.5 * Math.PI) / 4);
      const a = Math.max(0, s - BAY + deck.mid) / 39.5;
      return [39.5 * Math.cos(a), s < BAY - deck.mid ? BAY - s : deck.mid - 39.5 * Math.sin(a)];
    };
    const beside = (z: number, foot: number, rise = 1) => ({ outer: [edgeAt(z), z] as Point, edge: [39.5, z] as Point, bay: [30, z] as Point, foot: [28, foot] as Point, rise });
    const at = [
      ...(deck.round ? [[67.5, 0], [67.2, 0.41], [66.3, 0.76]] : []).map(([z, rise]) => beside(z, z, rise)),
      ...stretch(8).map((u) => beside(start - (start - BAY) * u, start - (start - 12.8) * u)),
      ...stretch(12).slice(1).map((u) => ({ outer: corner(u), edge: over(u), bay: [30 - 15 * u, BAY] as Point, foot: [28 - 14 * u, 12.8] as Point, rise: 1 })),
      ...stretch(8).slice(1).map((u) => ({ outer: [(X - deck.r) * (1 - u), deck.back] as Point, edge: [39.5 * Math.cos((Math.PI / 4) * (1 + u)), deck.mid - 39.5 * Math.sin((Math.PI / 4) * (1 + u))] as Point, bay: [15 * (1 - u), BAY] as Point, foot: [14 * (1 - u), 12.8] as Point, rise: 1 })),
    ];
    return at.map(({ outer, edge, bay, foot, rise }) => ({ rise, outer: [outer[0] * side, outer[1]], edge: [edge[0] * side, edge[1]], bay: [bay[0] * side, bay[1]], foot: [foot[0] * side, foot[1]] }));
  };
  const all = [...columns(1), ...columns(-1).reverse().slice(1)];
  const mix = (a: Point, b: Point, t: number): Point => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
  const inwards = (a: Point, b: Point, by: number) => mix(a, b, Math.min(1, by / Math.hypot(b[0] - a[0], b[1] - a[1])));
  const flat = deck.rim + 5.4;
  const on = (d: number, end: number) => (p: (typeof all)[number]): Vec3 => {
    const near = inwards(p.edge, p.bay, d);
    const q = end > 0 ? mix(near, p.bay, end) : near;
    return [q[0], flat + arch(fromArch(deck, ...q), q[1]), q[1]];
  };
  const eased = (row: readonly Vec3[]) => row.map(([x, y, z], i): Vec3 => [x, y > deck.rim ? deck.rim + (y - deck.rim) * all[i].rise : y, z]);
  return surface([
    ...EDGE.map(([by, y]) => all.map((p): Vec3 => { const q = inwards(p.outer, p.edge, by); return [q[0], deck.rim + y, q[1]]; })),
    ...[0.4, 1].map((t) => all.map((p): Vec3 => { const q = mix(inwards(p.outer, p.edge, 3.4), p.edge, t); return [q[0], flat, q[1]]; })),
    ...[1.6, 3.4, 5.4, 7.6].map((d) => all.map(on(d, 0))),
    ...[0.5, 0.9].map((t) => all.map(on(7.6, t))),
    all.map((p): Vec3 => { const y = on(0, 1)(p); return [p.bay[0], y[1] - 0.6, p.bay[1]]; }),
    all.map((p): Vec3 => [p.foot[0], deck.floor, p.foot[1]]),
  ].map(eased), 42);
}

/** The front of the machine above its seam, with the notch of the bay and the hollow for the thumb. */
function frontFace(deck: Deck, body: readonly [number, number], from: number): Point[] {
  const over = (side: number): Point[] => {
    const X = side > 0 ? deck.right : deck.left;
    return [...EDGE.map(([by]) => X - by - 0.01), 39.5, 38, 36.4, 34.8, 33, 31.4, 30.1].map((x): Point => [x * side, heightAt(deck, x * side, FRONT)]);
  };
  const hollow: readonly Point[] = [[15.4, deck.floor], [15, deck.floor - 4], [13.6, deck.floor - 7.4], [10.6, deck.floor - 10], [6.6, deck.floor - 11]];
  return [[body[1], from], [body[1], deck.rim], ...over(1), [28, deck.floor], ...hollow, ...[...hollow].reverse().map(([x, y]): Point => [-x, y]), [-28, deck.floor], ...over(-1).reverse(), [body[0], deck.rim], [body[0], from]];
}

/** What lies in the bay: the slot, the raised lines the card slides on, and the hollow for the thumb. */
function bayInside(shell: Material, floor: number, slot = 3.8, lock: SolidOptions = {}): Piece[] {
  const hollow = (r: number, y: number, n: number): Vec3[] => atHeight([[r, -FRONT - 0.3], ...Array.from({ length: n + 1 }, (_, i): Point => [r * Math.cos((Math.PI * i) / n), -52.9 + r * Math.sin((Math.PI * i) / n)]), [-r, -FRONT - 0.3]], y);
  const cup = (n: number, thin = 1) => surface([...[[15.4, 0], [15, 4], [13.6, 7.4], [10.6, 10], [6.6, 11]].filter((_, i) => i % thin === 0), [0, 11]].map(([r, down]) => hollow(r, floor - down, n)), 60);
  return [
    solid(shell, cup(16), place(), { weight: 0.6, crease: 200, line: cup(8, 4) }),
    ...[[-25, 47.5], [-20, 47.5], [-14.9, 34.5], [-9.9, 34.5], [-4.9, 34.5], [0.2, 34.5], [5.4, 34.5], [10.3, 34.5], [20.4, 47.5], [25.4, 47.5]].map(([x, z]) => bar(shell, 0.8, 0.5, z - 15, 0, place(x, floor + 0.2, (z + 15) / 2), { weight: 0.2, group: "ribs", crease: 200 })),
    bar("hole", 55.4, slot, 0.5, 0, place(0, floor + slot / 2 + 0.05, 12.6), { weight: 0.5, only: "mesh" }),
    bar("hole", 50, slot, 0.5, 0, place(-2.7, floor + slot / 2 + 0.05, 12.6), { weight: 0.5, only: "drawing" }),
    sheet("hole", roundRect(8.6, 3.2, 0.2, 1), facing.top(-22.8, floor, 62.6), { weight: 0.4, ...lock }),
    sheet("hole", roundRect(2.6, 7, 0.2, 1), rightSlope(-28.5, floor + 3.6, 62.4, -8.7), { weight: 0.4, lift: 0.16, ...lock }),
  ];
}

/** The five grooves beside the bay, from `x0` to the deck's edge and down over it, with the ribs that stand between them. */
const grooves = (shell: Material, mat: Material, deck: Deck, side: number, x0: number, first: number, pitch: number): Solid[] => {
  const X = side > 0 ? deck.right : deck.left;
  const xs = [x0, X - 3.4, X - 2.2, X - 1.2, X - 0.5, X - 0.1];
  const strip = (z: number, over: readonly Point[]) => {
    const rows = over.map(([off, up]) => xs.map((x, i) => [(x + (i > 1 ? up * 0.7 : 0)) * side, heightAt(deck, x * side, 90) + up, z + off] as Vec3));
    return surface(side > 0 ? rows : rows.reverse(), 30);
  };
  return [
    ...[0, 1, 2, 3, 4].map((i) => solid(mat, strip(first + i * pitch, [[0.95, 0.12], [-0.95, 0.12]]), place(), { weight: 0.3 })),
    ...[0.5, 1.5, 2.5, 3.5].map((i) => solid(shell, strip(first + i * pitch, [[pitch / 2 - 0.9, 0], [pitch / 2 - 1.1, 0.7], [1.1 - pitch / 2, 0.7], [0.9 - pitch / 2, 0]]), place(), { weight: 0, only: "mesh" })),
  ];
};

/** The white one of 1987, hardly wider than two hands: 140 by 135 by 40 mm. Its two later forms keep the case in other colours, with a round picture and sound socket where the aerial's was (`av`). */
export function pcEngine(_lay?: unknown, _state?: unknown, [shell, line, av]: readonly [Material, Material, boolean] = ["console-white", "console-silver", false]): Gadget {
  const deck: Deck = { right: 66, left: 66, back: -63, r: 6, rim: 30.6, floor: 24.7, mid: -19 };
  const plan = (by: number, r = 8.5) => corners(-70 + by, 70 - by, -FRONT + (by ? by - 0.4 : 0), 67.5 - by, [r, r, 1.4, 1.4], 6);
  const U = (by: number, r: number): Point[] => [[31 + by, -FRONT], [70 - by, -FRONT], ...corners(-70 + by, 70 - by, -60, 67.5 - by, [r, r, 0.1, 0.1], 6).slice(0, 14), [-70 + by, -FRONT], [-31 - by, -FRONT], [-31 - by, -7 + by], [31 + by, -7 + by]];
  const low = (n: number): Point[] => [[15.4, -FRONT], [70, -FRONT], ...corners(-70, 70, -60, 67.5, [8.5, 8.5, 0.1, 0.1], 6).slice(0, 14), [-70, -FRONT], [-15.4, -FRONT], ...Array.from({ length: n + 1 }, (_, i): Point => [-15.4 * Math.cos((Math.PI * i) / n), -52.9 + 15.4 * Math.sin((Math.PI * i) / n)])];
  const face = frontFace(deck, [-70, 70], 11.4);
  const top = (out = 0) => facing.top(0, deck.rim + 5.4 + out, 0);
  const front = (x: number, y: number, out = 0) => facing.front(x, y, 67.5 + out);
  const tab = (side: number): Point[] => [[side * 63, 30], [side * 49.4, 30], [side * 47.6, 28.2], [side * 47.6, 3], [side * 48.6, 0.8], [side * 50.7, 0], [side * 52.8, 0.8], [side * 53.8, 3], [side * 53.8, 23.6], [side * 63, 23.6]];
  const arrow = (x: number, wide: number, down: number): Point[] => [[x - wide, 35.6], [x - wide, down + 3], [x, down], [x + wide, down + 3], [x + wide, 35.6]];
  const ribs = Array.from({ length: 18 }, (_, i) => (i - 8.5) * 3.9);
  const pieces: Piece[] = [
    // the lower half, the dark line between the halves, the upper half round the bay and its front
    solid(shell, skin([[0, 4], [0.7, 2], [2, 0.8], [4, 0.2], [6, 0], [10.8, 0]].map(([y, by]) => atHeight(plan(by, 8.5 - by), y)), 50), place(), { weight: 1.2, line: skin([atHeight(plan(3, 6), 0), atHeight(plan(0), 4), atHeight(plan(0), 11)], 40) }),
    solid("hole", skin([atHeight(plan(0.3, 8), 10.7), atHeight(plan(0.3, 8), 11.5)], 40), place(), { weight: 0, only: "mesh" }),
    solid(shell, skin([atHeight(low(16), 11.4), atHeight(low(16), deck.floor)], 50), place(), { weight: 0.8, line: skin([atHeight(low(8), 11.4), atHeight(low(8), deck.floor)], 50), crease: 100 }),
    ...bayInside(shell, deck.floor),
    solid(shell, skin([atHeight(U(0, 8.5), 11.4), atHeight(U(0, 8.5), 29.4), atHeight(U(0.3, 8.2), 30.2), atHeight(U(1.1, 7.4), deck.rim)], 50), place(), { weight: 1, line: skin([atHeight(U(0, 8.5), 11.4), atHeight(U(0, 8.5), deck.rim)], 40) }),
    solid(shell, skin([atDepth(face, FRONT - 0.2), atDepth(face, FRONT + 0.1), atDepth(inset(face, 0.12), FRONT + 0.36), atDepth(inset(face, 0.4), FRONT + 0.5)], 60), place(), { weight: 1, line: sheet(shell, face, facing.front(0, 0, FRONT + 0.4)).mesh.translate(0, 0, FRONT + 0.4) }),
    solid(shell, deckTop(deck), place(), { weight: 1.2, line: deckTop(deck, 0.5) }),
    ...[1, -1].flatMap((side) => grooves(shell, line, deck, side, 39.6, 31.6, 4.15)),
    // the tabs that point at the sockets, pressed into the deck and the front
    ...[1, -1].map((side) => seam(tab(side), 0.4, top(), { mat: line, weight: 0.3 })),
    seam([[48, -66], [48, -55.4], [49, -53.4], [51, -52.6], [53, -53.4], [54, -55.4], [54, -66]], 0.4, top(), { mat: line, weight: 0.3 }),
    seam([[-57.9, -66], [-57.9, -57.2], [-53.7, -57.2], [-53.7, -54.4], [-50.7, -52.6], [-47.7, -54.4], [-47.7, -57.2], [-43.4, -57.2], [-43.4, -66]], 0.4, top(), { mat: line, weight: 0.3 }),
    seam(arrow(-50.6, 3, 21), 0.4, front(0, 0), { mat: line, weight: 0.3 }), seam(arrow(50.6, 3, 23.6), 0.4, front(0, 0), { mat: line, weight: 0.3 }),
    // the green switch and the round socket for the pad
    sheet("console-silver", roundRect(21.4, 13, 1.6, 2), front(-46, 12.4), { weight: 0.4, lift: 0.1 }),
    sheet("console-green", roundRect(19.4, 11, 0.8, 1), front(-46, 12.4), { weight: 0.5, lift: 0.16 }),
    bar("console-green", 9, 10.6, 3, 0.4, front(-50.6, 12.4, 1.5), { weight: 0.5 }),
    bar("console-green", 3, 10.6, 2.4, 0.4, front(-51, 12.4, 3.6), { weight: 0.5 }),
    stud(shell, 8.8, 0.9, 0.4, front(45, 12.8), { weight: 0.7, only: "mesh" }, 36),
    sheet(shell, circle(8.8, 20), front(45, 12.8), { weight: 0.7, only: "drawing" }),
    sheet("hole", circle(7, 24), front(45, 12.8, 0.9), { weight: 0.5 }),
    stud("console-slate", 5.4, 0.3, 0.1, front(45.4, 13.4, 0.96), { weight: 0.4, only: "mesh" }, 28),
    dots("hole", 0.7, [[[-1.8, 3], [1.8, 3]], [[-3.4, 0.4], [0, 0.4], [3.4, 0.4]], [[-2.6, -2.6], [0, -3.2], [2.6, -2.6]]], front(45.4, 13.4, 1.26), { only: "mesh" }),
    // the right side: the aerial's jack and the channel switch, or the later ones' round socket; the left side: the power socket
    ...(av
      ? [stud("console-slate", 7.6, 0.8, 0.3, facing.right(70, 17, -26), { weight: 0.6 }, 28), sheet("hole", circle(5.4, 24), facing.right(70.8, 17, -26), { weight: 0.4, lift: 0.08 }), dots("steel", 0.6, [[[-2.6, 0.6], [2.6, 0.6]], [[-1.8, -2], [1.8, -2]], [[0, 2.4]]], facing.right(70.9, 17, -26), { only: "mesh" })]
      : [sheet("hole", circle(7.4, 24), facing.right(70, 18, -26), { weight: 0.5, lift: 0.1 }), stud("console-slate", 5.4, 1, 0.3, facing.right(70, 18, -26), { weight: 0.4, only: "mesh" }, 24), stud("console-red", 2.6, 0.2, 0, facing.right(71, 18, -26), { weight: 0, only: "mesh" }, 16)]),
    ...(av ? [] : [seam([[14, 30.4], [14, 13], [3.4, 13], [3.4, 30.4]], 0.4, facing.right(70, 0, 0), { mat: line, weight: 0.3 }), sheet("hole", roundRect(8, 3, 0.2, 1), facing.right(70, 15.4, -8.7), { weight: 0.4 })]),
    sheet("console-coal", roundRect(8.4, 13, 0.3, 1), facing.left(-70, 14, -26.6), { weight: 0.5, lift: 0.12 }),
    ...port("barrel", facing.left(-70, 15, -26.6)),
    stud("steel", 0.9, 0.3, 0, facing.left(-70, 15, -26.6), { weight: 0, only: "mesh" }, 10),
    // behind: the long socket for the add-ons under its row of ribs
    ...ribs.map((x) => bar(shell, 2, 7, 1.8, 0.3, place(x, 27, -67.7), { weight: 0.3, only: "mesh" })),
    ...ribs.map((x) => bar(shell, 2, 1.6, 5, 0.3, place(x, 30.4, -66.1), { weight: 0.3, only: "mesh" })),
    sheet(line, roundRect(68, 6.4, 0, 1), facing.back(0, 26.6, -67.5), { weight: 0, only: "mesh" }),
    sheet(line, roundRect(68, 3.4, 0, 1), facing.top(0, deck.rim, -65), { weight: 0, only: "mesh" }),
    sheet("hole", roundRect(74, 14, 0.4, 1), facing.back(0, 16, -67.5), { weight: 0.6, lift: 0.1 }),
    ...[-34, 34].map((x) => bar("console-slate", 4.4, 5, 0.5, 0.4, facing.back(x, 15.6, -67.6), { weight: 0.3 })),
    bar("console-mist", 72, 1, 0.4, 0, facing.back(0, 11.6, -67.7), { weight: 0.3 }),
    dots("gold", 0.5, [18.4, 15.4].map((y) => Array.from({ length: 22 }, (_, i): Point => [(i - 10.5) * 2.7, y])), facing.back(0, 0, -67.6), { only: "mesh" }),
  ];
  // the name lies on the arch behind the bay
  const name = (word: string, x: number, back: number, setting: Parameters<typeof printed>[4]) =>
    printed("shell-orange", word, 9, top(0.15).multiply(place(x, back, 0)), { ...setting, on: (dx, dy) => arch(Math.max(0, fromArch(deck, x + dx, -back - dy)), -back - dy) });
  if (shell === "console-white") pieces.push(...name("PC", -3, 49, { lean: 0.3, weight: 0.2 }), ...name("Engine", 1, 39.5, { wide: 36, lean: 0.3, weight: 0.17 }));
  return { pieces, prints: [{ id: "front", at: [0, 40.5, -20], turn: [-90, 0, 0], w: 50, h: 16 }] };
}

export const coreGrafx = (): Gadget => pcEngine(undefined, undefined, ["console-night", "console-slate", true]);
export const coreGrafxTwo = (): Gadget => pcEngine(undefined, undefined, ["console-mist", "console-night", true]);

/** The black American one of 1989, as wide as a keyboard, with a broad stub behind for the add-ons: 305 by 178 by 45 mm. */
export function turboGrafx(): Gadget {
  const shell: Material = "console-night";
  const deck: Deck = { right: 85, left: 219, back: -54.5, r: 6, rim: 35.4, floor: 29.4, mid: 2.8, round: true };
  const bay = place(67, 0, 21.5);
  const over = (out = 0) => facing.top(0, deck.rim + 5.4 + out, 0);
  const front = (x: number, y: number, out = 0) => facing.front(x, y, 89 + out);
  const main = (by: number) => corners(-152 + by, 152 - by, -89 + by, 33 - by, [6 - by, 6 - by, 5 - by, 5 - by], 4);
  const panel = (by: number) => corners(-139.5 + by, 142.6 - by, 0, 37.7 - by, [5 - by, 5 - by, 0.5, 0.5], 4);
  const stub = (by: number) => corners(-66 + by, 69.4 - by, 20, 88.6 - by, [7 - by * 0.6, 7 - by * 0.6, 0.5, 0.5], 5);
  const foot: readonly Point[] = [[0, 3.4], [0.7, 1.8], [2, 0.8], [4, 0.2], [6, 0], [13.6, 0]];
  const half = (plan: (by: number) => Point[], weight: number, high = 13.6) => solid(shell, skin(foot.map(([y, by]) => atHeight(plan(by), Math.min(y, high))), 50), place(), { weight, line: skin([atHeight(plan(3), 0), atHeight(plan(0), 4), atHeight(plan(0), high)], 40) });
  const gap = (plan: (by: number) => Point[]) => solid("hole", skin([atHeight(plan(0.4), 13.4), atHeight(plan(0.4), 14.4)], 40), place(), { weight: 0, only: "mesh" });
  // the upper half round the bay, and under the bay's floor round the hollow
  const wide = main(0);
  const cut = (x0: number, x1: number, notch: readonly Point[]) => [...wide.slice(0, 15), [x0, -89] as Point, ...notch, [x1, -89] as Point, ...wide.slice(15)];
  const U = cut(36, 98, [[36, -28.7], [98, -28.7]]);
  const low = (n: number) => cut(51.6, 82.4, Array.from({ length: n + 1 }, (_, i): Point => [67 - 15.4 * Math.cos((Math.PI * i) / n), -74.4 + 15.4 * Math.sin((Math.PI * i) / n)]));
  const tab = (points: readonly Point[], at = over()) => seam(points, 0.7, at, { weight: 0.3 });
  const ribs = Array.from({ length: 27 }, (_, i) => 1.7 + (i - 13) * 3.2);
  const plate: readonly Point[] = [[42.6, 8.6], [-42.6, 8.6], [-42.6, -3], [-36, -3], [-32, -7], [32, -7], [36, -3], [42.6, -3]];
  const pieces: Piece[] = [
    // the stub behind: its two halves, its own low deck, the ribs over the long socket
    half(stub, 1), gap(stub),
    solid(shell, skin([[14.2, 0], [28.6, 0], [29.6, 0.4], [30, 1.4], [30.2, 4], [32, 4.4], [33.6, 5.4], [34.2, 7.4]].map(([y, by]) => atHeight(stub(by), y)), 40), place(), { weight: 1, line: skin([[14.2, 0], [30, 0], [30.2, 4.4], [34.2, 6]].map(([y, by]) => atHeight(stub(by), y)), 40) }),
    tab([[-59, 53], [-38, 53], [-36.6, 51.6], [-38, 50], [-59, 50]], facing.top(0, 34.2, 0)),
    ...ribs.flatMap((x) => [bar(shell, 1.8, 7.4, 1.8, 0, place(x, 26.6, -88.7), { weight: 0.3, only: "mesh" }), bar(shell, 1.8, 1.6, 5, 0, place(x, 29.8, -86.6), { weight: 0.3, only: "mesh" })]),
    // the main body: a panel at its back, the lower half, the upper one round the bay
    solid(shell, skin([[0.6, 2], [4, 0], [33, 0], [35, 0.6], [36, 2]].map(([y, by]) => atHeight(panel(by), y)), 50), place(), { weight: 0.8, line: skin([atHeight(panel(0), 0), atHeight(panel(0), 36)], 40) }),
    half(main, 1.4), gap(main),
    solid(shell, skin([atHeight(low(16), 14.2), atHeight(low(16), deck.floor)], 50), place(), { weight: 0.8, crease: 100, line: skin([atHeight(low(8), 14.2), atHeight(low(8), deck.floor)], 50) }),
    ...moveAll(bay, bayInside(shell, deck.floor, 7.6, { only: "mesh" })),
    solid(shell, skin([atHeight(U, 14.2), atHeight(U, deck.rim)], 50), place(), { weight: 1 }),
    ...[1, -1].map((s) => sheet(shell, s > 0 ? [[28, 0], [31.2, 0], [31.2, 6], [30, 6]] : [[-28, 0], [-30, 6], [-31.2, 6], [-31.2, 0]], front(67, deck.floor), { weight: 0, lift: 0, only: "mesh" })),
    sheet(shell, [[-15.4, -15.2], [15.4, -15.2], [15.4, 0], [15, -4], [13.6, -7.4], [10.6, -10], [6.6, -11], [-6.6, -11], [-10.6, -10], [-13.6, -7.4], [-15, -4], [-15.4, 0]], front(67, deck.floor), { weight: 0, lift: 0, only: "mesh" }),
    sheet(shell, [[-31.6, -14.6], [31.6, -14.6], [31.6, -0.5], [15.6, -0.5], [15, -4], [13.6, -7.4], [10.6, -10], [6.6, -11.4], [-6.6, -11.4], [-10.6, -10], [-13.6, -7.4], [-15, -4], [-15.6, -0.5], [-31.6, -0.5]], front(67, deck.floor), { weight: 0, only: "drawing" }),
    ...moveAll(bay, [solid(shell, deckTop(deck), place(), { weight: 1.4, line: deckTop(deck, 0.5) }), ...grooves(shell, "hole", deck, 1, 41.5, 28.2, 4.2), ...grooves(shell, "hole", deck, -1, 43.6, 28.2, 4.2)]),
    // the plate for the name, and the marks with a yellow spot that point at the sockets
    sheet("console-coal", roundRect(67, 15.4, 1, 2), over(0).multiply(place(-61, -29.6, 0)), { weight: 0.5 }),
    ...printed("calc-print-orange", "TURBOGRAFX", 7, over(0.15).multiply(place(-66, -29.6, 0)), { wide: 49, weight: 0.17, lean: 0.15 }),
    sheet("shell-orange", circle(4.4, 16), over(0.12).multiply(place(-34.5, -29.6, 0)), { weight: 0.3 }),
    ...printed("plastic-white", "16", 4, over(0.25).multiply(place(-34.5, -29.6, 0)), { weight: 0.18 }),
    tab([[-17, -70], [-15.6, -68.4], [2, -68.4], [4.4, -70.4], [4.4, -82]]), tab([[137, -70], [135.6, -68.4], [119.4, -68.4], [117, -70.4], [117, -82]]),
    ...[14, -3].map((up) => tab([[-147, up], [-144, up + 1.4], [-127, up + 1.4], [-125.6, up]])),
    ...[[4.4, -83.4], [117, -83.4], [-148, 14], [-148, -3]].map(([x, up]) => sheet("console-yellow", circle(1, 12), over().multiply(place(x, up, 0)), { weight: 0, lift: 0.2 })),
    // the power switch, and the round socket for the pad
    sheet("hole", roundRect(20, 16.4, 0.8, 1), front(2.4, 22), { weight: 0.6 }),
    bar("console-ash", 9, 15, 2.4, 0.5, front(-2.4, 22, 1.2), { weight: 0.5 }),
    bar("console-ash", 3, 15, 2.4, 0.6, front(-2.8, 22, 3.2), { weight: 0.5 }),
    sheet("hole", circle(10.4, 28), front(115.4, 16), { weight: 0.6, lift: 0.1 }),
    sheet("console-ash", circle(8.4, 28), front(115.4, 16, 0.1), { weight: 0, lift: 0.1, only: "mesh" }),
    stud("hole", 6.8, 0.4, 0.1, front(115.4, 16, 0.1), { weight: 0.4 }, 20),
    dots("console-pale", 0.6, [[[-2.2, 3.6], [2.2, 3.6]], [[-4, 0.4], [0, 0.4], [4, 0.4]], [[-3, -3], [0, -4], [3, -3]]], front(115.4, 16, 0.5), { only: "mesh" }),
    // the left side: the aerial's jack and the channel switch; the stub's side: the power socket
    sheet("hole", circle(7, 24), facing.left(-152, 21, -14), { weight: 0.5, lift: 0.1 }),
    ...pinJack("steel", 4.6, 1.4, facing.left(-152, 21, -14)),
    sheet("hole", roundRect(8, 7, 0.4, 1), facing.left(-152, 19, 3), { weight: 0.5, lift: 0.1 }),
    bar("console-ash", 3, 4.4, 1.2, 0.3, facing.left(-152.4, 19, 1.6), { weight: 0.3 }),
    ...port("barrel", facing.left(-66, 17, -52)),
    // behind: the long socket in its bright plate
    sheet("hole", roundRect(87, 19, 0.4, 1), facing.back(1.7, 13.4, -88.6), { weight: 0.6, lift: 0.1 }),
    sheet("steel", plate, facing.back(1.7, 14, -88.6), { weight: 0.5, lift: 0.2 }),
    sheet("hole", [[33, 4], [-33, 4], [-30, -5], [30, -5]], facing.back(1.7, 14, -88.6), { weight: 0.4, lift: 0.3 }),
    dots("gold", 0.55, [2, -1.6].map((y) => Array.from({ length: 25 }, (_, i): Point => [(i - 12) * 2.3, y])), facing.back(1.7, 14, -88.9), { only: "mesh" }),
    ...[-38.6, 38.6].map((x) => stud("steel", 2.4, 0.8, 0.3, facing.back(1.7 + x, 16.6, -88.8), { weight: 0.3 }, 14)),
  ];
  return { pieces, prints: [{ id: "front", at: [-61, deck.rim + 5.6, 29.6], turn: [-90, 0, 0], w: 60, h: 12 }] };
}
