// The Genesis Nomad, the CDX / Multi-Mega and the 32X. No page states the size of the first two: it is judged from photographs against the 118 mm cartridge and the 120 mm disc.
import { port } from "../ports.ts";
import { type DeviceState } from "../../moving.ts";
import { doorOf, type Doored, opens } from "../doors.ts";
import { filleted } from "../forms.ts";
import type { Material } from "../kit.ts";
import type { Lay } from "../placing.ts";
import { atDepth, atHeight, bar, circle, dots, facing, grid, inset, lit, type Piece, place, type Point, pushed, roundRect, sheet, skin, solid, stood, turned } from "../solid.ts";
import { dpad, letter } from "./controllers.ts";
import { slats } from "./parts.ts";
import { smooth } from "./phone-parts.ts";
import { earphones } from "../bore.ts";

const BODY: Material = "console-coal";
const press = (name: string, travel: number) => ({ weight: 0.7, group: "buttons", press: { names: [name], travel } });
const ninePin = (at: ReturnType<typeof place>): Piece[] => [
  sheet("plastic-gloss", [[-12, 5.8], [12, 5.8], [10, -5.8], [-10, -5.8]], at, { weight: 0.5, lift: 0.1 }),
  sheet("hole", [[-9.4, 4.4], [9.4, 4.4], [7.6, -4.4], [-7.6, -4.4]], at, { weight: 0.5, lift: 0.2 }),
  dots("steel", 0.55, [[-5.4, -2.7, 0, 2.7, 5.4].map((u): Point => [u, 1.5]), [-4.1, -1.4, 1.4, 4.1].map((u): Point => [u, -1.5])], at.clone().multiply(place(0, 0, 0.4)), { only: "mesh" }),
];
/** A round socket in its plastic ring, with a pin in its middle unless it is the one for the ears. */
const jack = (at: ReturnType<typeof place>, r = 5.6, ear = false): Piece[] => {
  const hole = sheet("hole", circle(r * 0.66, 20), at, { weight: 0.3, lift: 0.3 });
  const pin = sheet("steel", circle(r * 0.2, 10), at, { weight: 0, lift: 0.4 });
  return [sheet("plastic-gloss", circle(r, 24), at, { weight: 0.5, lift: 0.2 }), ...(ear ? [earphones(hole)] : [hole, pin])];
};

/** The Nomad: a wide handheld, the screen in the middle, the pad at the left, six keys at the right, the cartridge's way in along the top. About 190 by 52 by 102 mm. */
export function nomad(): Doored {
  const [hw, H, F, B] = [95, 102, 17, -17];
  const face = (x: number, y: number, out = 0) => facing.front(x, y, F + out);
  const back = (x: number, y: number) => facing.back(x, y, B);
  const outline: Point[] = filleted([[-hw, 0, 18], [hw, 0, 18], [hw, H, 14], [-hw, H, 14]], 8);
  const grip = (s: number): Piece => solid(BODY, skin([atDepth(roundRect(34, 90, 16, 6).map(([x, y]): Point => [s * 75 + x, 50 + y]), B), atDepth(roundRect(30, 84, 14, 6).map(([x, y]): Point => [s * 75 + x, 50 + y]), B - 7), atDepth(roundRect(20, 70, 10, 6).map(([x, y]): Point => [s * 75 + x, 50 + y]), B - 10)].reverse(), 34), place(), { weight: 1.1 });
  const key = (name: string, x: number, y: number, w: number, h: number, mat: Material): Piece => pushed(mat, roundRect(w, h, w / 2, 6), 3.4, 1, face(x, y).multiply(place(0, 0, -0.6, 0, 0, -12)), press(name, 1));
  const pieces: Piece[] = [
    solid(BODY, skin([atDepth(inset(outline, 3), B), atDepth(outline, B + 4), atDepth(outline, F - 4), atDepth(inset(outline, 2.4), F)], 34), place(), { weight: 1.7 }),
    solid("hole", skin([atDepth(inset(outline, -0.15), -0.4), atDepth(inset(outline, -0.15), 0.4)], 30, [false, false]), place(), { weight: 0 }),
    grip(-1),
    grip(1),
    // the window over the screen
    sheet("plastic-gloss", roundRect(80, 68, 4, 4), face(-3, 56), { weight: 0.8, lift: 0.15 }),
    lit(66, 50, face(-3, 56, 0.35), { pixels: [320, 224] }),
    // the pad on its round bed, and the speaker's holes under it
    sheet("plastic-gloss", circle(19, 36), face(-68, 66), { weight: 0.6, lift: 0.1 }),
    ...dpad("plastic-char", 25, 8.6, 3.6, face(-68, 66, 0.3), { edge: 0.6, rise: 0.4, dimple: 2.4, dip: 0.2, travel: 1.2 }),
    dots("hole", 1.1, grid(5, 5, 4.4, 4.4), face(-68, 27, 0.2)),
    // the six keys in two rows, the lamp, and the two small keys under the screen
    key("x", 53, 66, 8.4, 12, "plastic-char"),
    key("y", 66, 70, 8.4, 12, "plastic-char"),
    key("z", 79, 73, 8.4, 12, "plastic-char"),
    key("a", 52, 47, 10.4, 16, "plastic-dove-grey"),
    key("b", 66, 51, 10.4, 16, "plastic-dove-grey"),
    key("c", 80, 54, 10.4, 16, "plastic-dove-grey"),
    ...(["A", "B", "C"] as const).map((name, i) => letter("console-pale", name, 4, 0.7, face(50 + i * 14, 34 + i * 3.6, 0.1))),
    sheet("console-scarlet", circle(1.8, 14), face(54, 85), { weight: 0.4, lift: 0.2 }),
    ...(["mode", "start"] as const).map((name, i) => pushed("plastic-char", roundRect(12, 5.4, 2.7, 4), 2.6, 0.8, face(16 + i * 17, 11 + i * 2.6, -0.6).multiply(place(0, 0, 0, 0, 0, 22)), press(name, 0.8))),
    // the maker's words, as plain bars
    sheet("console-silver", roundRect(34, 5, 1, 1), face(-34, 12), { weight: 0.3, lift: 0.2 }),
    // on top: the cartridge's way in, the adapter's jack and the red power switch
    sheet("hole", roundRect(124, 17, 3, 3), facing.top(0, H, -4), { weight: 0.9, lift: 0.2 }),
    sheet("plastic-char", roundRect(116, 8, 2, 2), facing.top(0, H, -4), { weight: 0.4, lift: 0.3 }),
    ...port("barrel", facing.top(72, H, -4)),
    pushed("button-red", roundRect(12, 9, 1.4, 2), 2.6, 0.8, facing.top(85, H, -5), press("power", 1)),
    ...jack(facing.top(-78, H, -4), 6),
    // underneath: the socket for a second pad, the volume wheel and the ear socket
    ...ninePin(facing.bottom(-8, 0, -3)),
    bar("plastic-char", 20, 3.4, 9, 1.4, place(56, 1.6, -4), { weight: 0.6 }),
    ...jack(facing.bottom(36, 0, -4), 4, true),
    bar("plastic-char", 16, 2.4, 6, 0.6, place(-52, 1.4, -4), { weight: 0.5 }),
    // behind: the plate, the battery pack's catches and screws
    sheet("plastic-char", roundRect(62, 30, 1, 1), back(0, 66), { weight: 0.5, lift: 0.15 }),
    ...[-24, 24].map((x) => sheet("hole", roundRect(9, 6, 0.5, 1), back(x, 42), { weight: 0.5, lift: 0.2 })),
    dots("steel", 1.3, [[[-4, 6], [-4, -1]]], back(-2, 40), { only: "mesh" }),
    dots("hole", 2.6, [[[-52, 40], [52, 40]], [[-46, -40], [0, -36], [46, -40]]], back(0, 52)),
  ];
  return { pieces };
}

/** The CDX: a portable disc player's box that is a Genesis and a Mega-CD: the round lid with its window, the flap of the cartridge's way in behind, the player's keys and a small display in front. About 150 by 215 by 52 mm. */
export function cdx(_lay?: Lay, state?: DeviceState): Doored {
  const [hw, F, B, deck] = [75, 108, -108, 40];
  const top = (x: number, z: number, out = 0) => facing.top(x, deck + out, z);
  // plan as [x, back]: square behind, bowed in front
  const bow: Point[] = smooth([[hw, -72], [70, -92], [46, -104], [0, -108], [-46, -104], [-70, -92], [-hw, -72]], 8);
  // the closed curve runs on back to its start: only the half through the bow is the front, from the right side to the left
  const front = bow.filter(([, v]) => v <= -72).sort((a, b) => b[0] - a[0]);
  const plan: Point[] = [...filleted([[-hw, -74], [-hw, -B, 6], [hw, -B, 6], [hw, -74]], 5).slice(1, -1), ...front];
  const lidPieces: Piece[] = [
    solid(BODY, skin([[66, 1], [65.6, 6], [64.4, 8.4], [61.6, 10.2], [58, 11]].map(([r, y]) => atHeight(circle(r, 96, 0, -4), deck + y)), 45), place(), { weight: 1.3 }),
    sheet("plastic-gloss", circle(46, 48), top(0, 4, 11.1), { weight: 0.6 }),
    sheet("black-glass", [[-22, 24], [-14, 33], [14, 33], [22, 24], [14, 18], [-14, 18]], top(0, 4, 11.25), { weight: 0.5 }),
    // the maker's words, as two plain bars
    sheet("console-silver", roundRect(30, 6, 1, 1), top(0, 8, 11.3), { weight: 0.3 }),
    sheet("console-silver", roundRect(52, 3, 0.6, 1), top(0, 18, 11.3), { weight: 0.3 }),
  ];
  const playKey = (name: string, x: number, z: number, turn: number): Piece => pushed("plastic-char", roundRect(17, 7, 3, 4), 3.4, 0.8, facing.top(x, deck + 6, z).multiply(place(0, 0, -1, 0, 0, turn)), press(name, 0.9));
  const pieces: Piece[] = [
    solid(BODY, skin([atHeight(inset(plan, 3), 0), atHeight(plan, 3), atHeight(plan, deck - 3), atHeight(inset(plan, 2.4), deck)], 34), place(), { weight: 1.7 }),
    solid("hole", skin([atHeight(inset(plan, -0.15), 19.6), atHeight(inset(plan, -0.15), 20.4)], 30, [false, false]), place(), { weight: 0 }),
    // the well under the lid: the hub and the lens on its rail
    sheet("plastic-black", circle(62, 64), top(0, 4, 0.2), { weight: 0.6 }),
    turned("steel", [[0, deck], [7, deck], [6.4, deck + 2], [3, deck + 3.4], [0, deck + 3.6]], place(0, 0, 4), { weight: 0.5, plain: true }, 20, 16),
    sheet("hole", roundRect(16, 36, 7, 4), top(0, 32, 0.4), { weight: 0.4 }),
    sheet("black-glass", circle(4.6, 18), top(0, 28, 0.6), { weight: 0.4 }),
    // the band in front of the lid, with the keys of the player and the display
    stood(BODY, [[-70, -2], [70, -2], [62, 18], [34, 26], [-34, 26], [-62, 18]].map(([x, v]): Point => [x, v - 90]), 6, 1.4, place(0, deck - 0.4, 0), { weight: 1 }),
    sheet("lcd-olive", roundRect(30, 11, 1, 1), top(-20, 80, 5.8), { weight: 0.6 }),
    playKey("play", 14, 78, 0),
    playKey("stop", 36, 74, -14),
    playKey("previous", -52, 72, 18),
    playKey("next", 56, 62, -36),
    pushed("plastic-char", circle(5, 20), 3, 0.8, facing.top(-60, deck + 0.4, 56), press("reset", 0.9)),
    sheet("led-blue", circle(1.6, 12), top(10, 92, 5.8), { weight: 0.3 }),
    // the long flap behind, over the cartridge's way in, with its two corner catches
    stood(BODY, roundRect(150, 46, 3, 3).map(([x, v]): Point => [x, v + 83]), 9, 1.6, place(0, deck - 0.4, 0), { weight: 1.2 }),
    sheet("hole", roundRect(122, 17, 3, 3), top(0, -84, 8.8), { weight: 0.9 }),
    sheet("plastic-char", roundRect(114, 8, 2, 2), top(0, -84, 9), { weight: 0.4 }),
    sheet("console-silver", roundRect(26, 6, 1, 1), top(40, -67, 8.8), { weight: 0.3 }),
    ...[-66, 66].map((x) => sheet("plastic-gloss", [[-6, -8], [6, -8], [6, 8]], top(x, -76, 8.8), { weight: 0.5 })),
    // in front: the two pads' sockets
    ...ninePin(facing.front(-18, 17, F)),
    ...ninePin(facing.front(18, 17, F)),
    // behind: the television's round socket and the adapter's jack
    ...jack(facing.back(-20, 18, B), 7),
    ...port("barrel", facing.back(46, 18, B)),
    // the right side: the line out, the ear socket and the volume wheel
    ...jack(facing.right(hw, 20, 2), 4),
    ...jack(facing.right(hw + 0.9, 20, 34), 4, true),
    bar("plastic-char", 3, 6, 22, 1.2, place(hw, 20, -28), { weight: 0.6 }),
    bar("plastic-char", 3, 8, 16, 0.6, place(-hw, 20, -60), { weight: 0.5 }),
    // underneath: no photograph shows it, so it is plain but for four feet
    ...[[-60, -90], [60, -90], [-56, 76], [56, 76]].map(([x, z]) => stood("rubber", circle(7, 18), 1.6, 0.4, place(x, -1.4, z), { weight: 0.3 })),
  ];
  if (!opens(state, "lid")) return { pieces: [...pieces, ...lidPieces] };
  return { pieces, doors: [doorOf("multi-mega-genesis-cdx", "lid", state, { pieces: lidPieces })] };
}

/** The 32X: the mushroom that stands in a Genesis's cartridge slot and takes a cartridge of its own. 210 by 115 by 100 mm. */
export function thirtyTwoX(): Doored {
  const oval = (a: number, b: number, n: number): Point[] => Array.from({ length: 96 }, (_, k): Point => {
    const [c, s] = [Math.cos((2 * Math.PI * k) / 96), Math.sin((2 * Math.PI * k) / 96)];
    return [a * Math.sign(c) * Math.abs(c) ** (2 / n), b * Math.sign(s) * Math.abs(s) ** (2 / n)];
  });
  const at = (a: number, b: number, y: number, n = 3) => atHeight(oval(a, b, n), y);
  const top = (x: number, z: number, out = 0) => facing.top(x, 100 + out, z);
  const front = (x: number, y: number, z: number) => facing.front(x, y, z);
  const neck = roundRect(130, 30, 8, 4);
  const pieces: Piece[] = [
    // the neck that goes down into the console, with the edge of its board
    solid("plastic-char", skin([atHeight(neck, 8), atHeight(neck, 42)], 30), place(), { weight: 1.2 }),
    bar("pcb-green", 104, 8, 2.4, 0, place(0, 4, 0), { weight: 0.6 }),
    dots("gold", 0.8, [Array.from({ length: 32 }, (_, i): Point => [(i - 15.5) * 3, 3])], front(0, 0, 1.3), { only: "mesh" }),
    // the collar that sits on the console's deck, then the wide dome
    solid("console-slate", skin([at(76, 40, 34), at(80, 43, 40), at(84, 46, 48)], 30), place(), { weight: 1.2 }),
    solid(BODY, skin([at(88, 46, 46), at(97, 51.5, 51), at(103, 55, 58), at(105, 57.5, 70), at(103.4, 56, 76.5), at(100, 53, 82), at(94, 48, 87, 2.8), at(86, 42, 90, 2.6), at(70, 30, 93, 2.6)], 50), place(), { weight: 1.7 }),
    // the raised back of the dome with the slot, and the slot's two flaps
    solid(BODY, skin([at(76, 26, 89, 4).map(([x, y, z]): [number, number, number] => [x, y, z - 14]), at(68, 18, 100, 4).map(([x, y, z]): [number, number, number] => [x, y, z - 14])], 30), place(), { weight: 1.2 }),
    sheet("hole", roundRect(122, 17, 3, 3), top(0, -14, 0.2), { weight: 0.9 }),
    sheet("plastic-char", roundRect(114, 7, 2, 2), top(0, -14, 0.4), { weight: 0.4 }),
    // the maker's plate, as two plain bars
    sheet("plastic-gloss", [[-44, -10], [44, -10], [34, 12], [-34, 12]], facing.top(0, 93.2, 16), { weight: 0.6 }),
    sheet("console-silver", roundRect(22, 3.4, 0.6, 1), facing.top(0, 93.4, 10), { weight: 0.3 }),
    sheet("console-silver", roundRect(30, 8, 1, 1), facing.top(0, 93.4, 21), { weight: 0.3 }),
    // vents at both shoulders
    ...[-1, 1].map((s) => slats("hole", 5, 5, 2, 17, 0, place(s * 89, 89.7, 0, -90, s * 24, 0), { weight: 0.3 })),
    // behind: the three sockets
    sheet("plastic-black", roundRect(70, 20, 3, 3), facing.back(0, 66, -57.6), { weight: 0.6, lift: 0.2 }),
    ...jack(facing.back(-22, 66, -57.9), 7),
    ...jack(facing.back(2, 66, -57.9), 7),
    ...jack(facing.back(24, 66, -57.9), 6),
  ];
  return { pieces };
}
