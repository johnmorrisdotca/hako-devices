// Handheld consoles held with both hands, wider than they are tall, standing up.
import { port } from "../ports.ts";
import { own } from "../ports-own.ts";
import { printed } from "./printed.ts";
import type { Material, Vec3 } from "../kit.ts";
import { atDepth, circle, dots, facing, type Gadget, inset, type Piece, place, type Point, pushed, roundRect, sheet, skin, solid, stood, stud } from "../solid.ts";
import { corners, key } from "./handhelds.ts";
import { seam } from "./parts.ts";
import { earphones } from "../bore.ts";

/** An outline with more points along its long edges, so that they can bow. */
const dense = (points: readonly Point[], gap: number): Point[] =>
  points.flatMap(([x, y], i) => {
    const [u, v] = points[(i + 1) % points.length];
    const parts = Math.max(1, Math.round(Math.hypot(u - x, v - y) / gap));
    return Array.from({ length: parts }, (_, k): Point => [x + ((u - x) * k) / parts, y + ((v - y) * k) / parts]);
  });
export const ease = (t: number) => {
  const q = Math.min(1, Math.max(0, t));
  return q * q * (3 - 2 * q);
};
/** A right half, from the bottom up, made whole. */
export const both = (half: readonly Point[]): Point[] => [...half, ...half.filter(([x]) => x > 0).map(([x, y]): Point => [-x, y]).reverse()];

/** Every corner cut once, so that a line of few points turns softly. */
export const eased = (points: readonly Point[]): Point[] =>
  points.flatMap(([x, y], i): Point[] => {
    const [u, v] = points[(i + 1) % points.length];
    return [[x * 0.75 + u * 0.25, y * 0.75 + v * 0.25], [x * 0.25 + u * 0.75, y * 0.25 + v * 0.75]];
  });

/** The round pad and the arms moulded on it lean together. */
const ARMS = { names: ["up", "down", "left", "right"], travel: 1.6 };
/** The black one of 1990: 210 by 113 by 38 mm, its face a thick roll that sinks round the pad and the two keys. */
export function gameGear(): Gadget {
  const shell: Material = "case-dusk";
  const [F, B, MID] = [17.4, -18.4, -1];
  const face = (x: number, y: number, out = 0) => facing.front(x, y, F + out);
  const bowed = ([x, y]: Point): Point => [x * (1 - 0.068 * Math.max(0, (y - 35) / 78) ** 2), y > 60 ? y - 2.2 * (x / 95) ** 2 : y < 40 ? y + 2.4 * (x / 85) ** 2 : y];
  const outline = dense(corners(-105, 105, 0, 113, [10, 10, 26, 26], 7), 9).map(bowed);
  // the two dishes under the thumbs
  const hollow = (x: number, y: number) => 3 * ease((1 - Math.hypot((Math.abs(x) - 80) / 27, (y - 73) / 37)) * 3);
  const level = (x: number, y: number, from = 13) => F - hollow(x, y) * ease((from - 3) / 10);
  const rounded = (deep: number, radius: number) => (deep >= radius ? 0 : radius - Math.sqrt(radius ** 2 - (radius - deep) ** 2));
  const front = [0, 0.6, 1.8, 3.6, 6, 9, 13].map((by) => inset(outline, by).map(([x, y]): Vec3 => [x, y, level(x, y, by) - rounded(by, 13 - 7 * ease((y - 80) / 26))]));
  const core = inset(outline, 13);
  const inside = [0.94, 0.88, 0.82, 0.76, 0.7, 0.64, 0.58, 0.44, 0.2].map((s) => core.map(([x, y]): Vec3 => [x * s, 58 + (y - 58) * s, level(x * s, 58 + (y - 58) * s)]));
  const plate = both([[0, 31.4], [30, 31.4], [38, 32.4], [44.5, 35.4], [49.8, 39.9], [53.6, 45], [56.4, 51], [71.3, 98], [73.6, 107.6]]);
  const window = eased(both([[0, 34], [30, 34.2], [37, 35.4], [43.5, 38.8], [48.2, 43.8], [52, 52], [63.6, 88], [65, 94.5], [63.4, 100.5], [58, 104.4], [40, 105.4], [0, 105.6]]));
  const frame = (by: number, z: number, r: number) => atDepth(roundRect(78.6 - 2 * by, 61.4 - 2 * by, r, 2).map(([x, y]): Point => [x, y + 72.6]), F + 0.8 + z);
  const sunk = (x: number, y: number) => facing.front(x, y, level(x, y));
  const lobe = (s: number) => {
    const mine = ([x, y]: Point) => s * x > (y > 60 ? 36 : 47);
    // the outline runs anticlockwise from its upper right corner, so the left lobe is one run and the right one is two
    const at = s > 0 ? outline.findIndex(([x], i) => i > outline.length / 2 && x > 47) : 0;
    const run = s > 0 ? [...outline.slice(at), ...outline.slice(0, at)].filter(mine) : outline.filter(mine);
    const inner: Point[] = s > 0 ? [[33.5, 111], [33.5, 88], [36, 82], [45, 76], [46, 40], [44, 0.4]] : [[-44, 0.4], [-46, 40], [-45, 76], [-36, 82], [-33.5, 88], [-33.5, 111]];
    const whole = [...run, ...inner];
    const edge = (p: Point) => (Math.abs(p[0]) < 47 && p[1] < 80 && p[1] > 3 ? 1.6 : Math.abs(p[0]) < 40 ? 0.3 : 1);
    return solid(shell, skin([[0, -7], [1, -12], [3.4, -16], [6.4, -17.8], [10, B]].map(([by, z]) => atDepth(inset(whole, (p) => by * edge(p)), z)), 45), place(), { weight: 1, line: skin([atDepth(whole, -7), atDepth(inset(whole, (p) => 5 * edge(p)), B)], 30) });
  };
  const holes = [0, 1, 2, 3, 4].map((j) => Array.from({ length: j % 2 ? 8 : 6 }, (_, i): Point => [(i - (j % 2 ? 3.5 : 2.5)) * 3.4, (2 - j) * 3.5]));
  const rear = (x: number, y: number, z = B) => facing.back(x, y, z);
  const pieces: Piece[] = [
    lobe(1),
    lobe(-1),
    solid(shell, skin([[0, -7], [1, -10.6], [4, -13.2], [8, -14]].map(([by, z]) => atDepth(inset(corners(-47, 47, 0.8, 88, [0.5, 0.5, 0.5, 0.5], 1), (p) => (p[1] < 40 ? by : 0.1)), z)), 45), place(), { weight: 0.5 }),
    solid(shell, skin([atDepth(inset(outline, 0.6), -9), atDepth(inset(outline, 0.2), -7), atDepth(inset(outline, 0.2), MID - 0.3), atDepth(inset(outline, 0.9), MID - 0.3), atDepth(inset(outline, 0.9), MID + 0.3), ...front.map((ring, i) => (i ? ring : outline.map(([x, y]): Vec3 => [x, y, MID + 0.3]))), ...inside], 50), place(), { weight: 1.6, line: skin([atDepth(outline, -9), atDepth(outline, 8), atDepth(inset(outline, 5), F - 0.5)], 30) }),
    // the plate, the window in it and the grey frame that slopes to the picture
    pushed(shell, plate, 4.4, 0.4, face(0, 0, -3.6), { weight: 0.7 }),
    ...[-1, 1].map((s) => seam([[0, -6], [0, 0.6]], 0.5, facing.top(s * 74.2, 111.4, 0), { weight: 0.5 })),
    sheet("bezel", window, face(0, 0, 0.8), { weight: 0.8 }),
    solid("plastic-char", skin([frame(0, 0, 1.6), frame(0, 1.5, 1.6), frame(0.6, 1.9, 1.3), frame(5.4, 0.3, 0.6)], 25), place(), { weight: 0.7 }),
    sheet("lcd-dark", roundRect(66.8, 49.6, 0.5, 2), face(0, 72.6, 1.1), { weight: 0.6 }),
    sheet("lid-red", circle(1.1, 14), face(-49, 80.4, 0.8), { weight: 0.3 }),
    ...printed("plastic-white", "GAME", 4.4, face(-50.5, 96, 0.9), { lean: 0.2, weight: 0.22 }),
    ...printed("plastic-white", "GEAR", 4.4, face(-49.5, 90.4, 0.9), { lean: 0.2, weight: 0.22 }),
    ...printed("plastic-white", "POWER", 1.7, face(-49, 76.6, 0.9)),
    ...printed("plastic-white", "SEGA", 5, face(50, 91, 0.9), { wide: 16, lean: 0.2, weight: 0.2 }),
    ...["PORTABLE", "VIDEO GAME", "SYSTEM"].flatMap((word, i) => printed("pcb-cyan", word, 1.7, face(49.5 - i * 0.7, 85.4 - i * 2.8, 0.9))),
    ...printed("plastic-white", "START", 2.6, sunk(85, 91.5).multiply(place(0, 0, 0.1))),
    // the round pad with its four arms, the blue key half under the plate, the two black keys, the speaker
    sheet("hole", circle(13.9, 36), sunk(-78.5, 69), { weight: 0, lift: 0.3, only: "mesh" }),
    stud("plastic-gloss", 13.1, 3, 1.2, sunk(-78.5, 69), { weight: 0.8, press: ARMS }, 36),
    ...[0, 90, 180, 270].map((a) => pushed("plastic-gloss", [[-3.8, 6.2], [0, 2.2], [3.8, 6.2], [3.8, 11.4], [-3.8, 11.4]], 0.7, 0.3, sunk(-78.5, 69).multiply(place(0, 0, 3, 0, 0, a)), { weight: 0.5, press: ARMS })),
    ...key("1", "plastic-gloss", 6.8, sunk(70.8, 61.4), 2.8),
    ...key("2", "plastic-gloss", 6.8, sunk(86, 73.6), 2.8),
    pushed("console-blue", Array.from({ length: 15 }, (_, i): Point => [6.4 * Math.sin((Math.PI * (i + 0.5)) / 15) - 0.6, -6.4 * Math.cos((Math.PI * (i + 0.5)) / 15)]).concat([[0.6, 6.2], [-3.4, -6]]), 2.6, 0.8, sunk(71.6, 91), { weight: 0.7, press: { names: ["start"], travel: 1.6 } }),
    dots("hole", 0.95, holes, sunk(-72, 26.4).multiply(place(0, 0, 0.06)), { seg: 10, only: "mesh" }),
    dots("hole", 0.7, [6, 0, -6].map((y) => [-8.4, -2.8, 2.8, 8.4].map((x): Point => [x, y])), sunk(-72, 26.4).multiply(place(0, 0, 0.06)), { only: "drawing" }),
    // along the top: the red switch, the sockets and the wheel; along the bottom: the eyes for a strap
    sheet("hole", roundRect(9, 4.4, 0.4, 1), facing.top(86, 110.3, -8), { weight: 0.4 }),
    pushed("wire-red", roundRect(4, 3.6, 0.4, 1), 1.6, 0.4, facing.top(86, 110.3, -8), { weight: 0.5, press: { names: ["power"], travel: 0.8 } }),
    ...port("barrel", facing.top(70, 111.4, -8)),
    sheet("steel", roundRect(15, 5, 0.4, 1), facing.top(-46, 112.1, -8), { weight: 0.4 }),
    ...own(roundRect(13.4, 3.4, 0.3, 1), facing.top(-46, 112.1, -8), { pins: [10], weight: 0, lift: 0.12 }),
    sheet("steel", circle(2.9, 20), facing.top(-67, 111.6, -8), { weight: 0.4, lift: 0.3 }),
    earphones(sheet("hole", circle(1.9, 16), facing.top(-67, 111.6, -8), { weight: 0, lift: 0.36 })),
    pushed("plastic-grey", roundRect(11, 3.6, 0.4, 1), 1, 0.4, facing.top(-84, 110.4, -8), { weight: 0.4 }),
    ...[-64, -56, 56, 64].map((x) => sheet("hole", roundRect(5.4, 7, 0.5, 1), facing.bottom(x, 1.1, -1), { weight: 0.4 })),
    // the back: the bay of the cartridge, open above, two battery doors, the labels, the brass thread, hooks and screws
    sheet("hole", roundRect(66, 3, 0.4, 1), rear(0, 90.2, -9), { weight: 0.5 }),
    ...[-1, 1].map((s) => seam([[s * 52, 5.6], [s * 52, 48], [s * 96, 48], [s * 98, 26]].map(([x, y]): Point => [-x, y]), 0.5, rear(0, 0), { weight: 0.5 })),
    sheet("console-mist", roundRect(56, 17, 0.6, 1), rear(0, 33, -14), { weight: 0.4 }),
    sheet("console-mist", roundRect(26, 6, 0.4, 1), rear(0, 56, -14), { weight: 0.4 }),
    sheet("gold", circle(2.4, 18), rear(0, 15.6, -14), { weight: 0.4 }),
    sheet("hole", circle(1.5, 14), rear(0, 15.6, -14), { weight: 0, lift: 0.12 }),
    ...[-1, 1].flatMap((s) => [sheet("hole", roundRect(2.6, 10, 0.4, 1), rear(s * 38, 58, -14), { weight: 0.4 }), sheet("hole", roundRect(6, 3, 0.4, 1), rear(s * 36.4, 62, -14), { weight: 0.4 })]),
    ...[[93, 88], [-93, 88]].map(([x, y]) => sheet("hole", circle(2.4, 18), rear(x, y), { weight: 0.4 })),
    ...[[38, 8], [-38, 8]].map(([x, y]) => sheet("hole", circle(2.4, 18), rear(x, y + 2, -14), { weight: 0.4 })),
    stood("console-mist", circle(2.6, 16), 0.3, 0.1, facing.back(0, 103, -9).multiply(place(0, 0, 0, 90)), { weight: 0.3 }),
  ];
  return { pieces, prints: [{ id: "front", at: [0, 38.4, F + 1.1], turn: [0, 0, 0], w: 60, h: 5 }] };
}
