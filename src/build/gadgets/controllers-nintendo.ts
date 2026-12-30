// The controllers of the Japanese and American consoles of the eighties and the early nineties. Faces are traced from photographs taken straight from above, heights measured from slanted ones.
import * as THREE from "three";
import { WIRES } from "../../moving.ts";
import type { Material, Vec3 } from "../kit.ts";
import type { Lay } from "../placing.ts";
import { atDepth, atHeight, bar, cable, circle, dots, facing, type Gadget, inset, moveAll, type Piece, place, type Point, pushed, roundRect, sheet, skin, solid, stud, trailing, turned } from "../solid.ts";
import { layWire } from "../wire.ts";
import { arms, button, cord, dpad, facingOut, letter, roundCross } from "./controllers.ts";
import { seam } from "./parts.ts";
import { printed } from "./printed.ts";

/** The plug of the first American console, its shoulder at z = 0, its nose towards +Z: seven round sockets in a nose with two cut corners, a ribbed grip and a neck. */
const nesPlug = (at: ReturnType<typeof place>): Piece[] => {
  const nose: Point[] = [[4.8, -8.2], [4.8, 8.2], [-1.4, 8.2], [-5, 4.6], [-5, -4.6], [-1.4, -8.2]];
  const rib = (side: number, i: number) => bar("rubber", 11.6, 0.8, 1.3, 0, place(0, side * 10.5, -3.6 - i * 2.2), { weight: 0.2, group: `ribs${side}`, only: side > 0 ? undefined : "mesh" });
  return moveAll(at, [
    solid("rubber", skin([atDepth(roundRect(10.4, 12, 1.4, 2), -32), atDepth(roundRect(10.4, 12, 1.4, 2), -19), atDepth(roundRect(14.6, 21, 1.6, 2), -15.4), atDepth(roundRect(14.6, 21, 1.6, 2), -0.6), atDepth(roundRect(13.4, 19.8, 1.2, 2), 0)], 30), place(), { weight: 0.9 }),
    pushed("rubber", roundRect(12.6, 14.6, 2, 2), 2, 0.5, place(0, 0, -33), { weight: 0.6 }, 1),
    ...[1, -1].flatMap((side) => Array.from({ length: 6 }, (_, i) => rib(side, i))),
    ...[1, -1].map((side) => sheet("hole", roundRect(5.4, 7, 0, 1).map(([x, y]): Point => [x, y]), (side > 0 ? facing.right : facing.left)(side * 5.2, 0, -25.6), { weight: 0, only: "mesh" })),
    pushed("rubber", nose, 11, 0.5, place(), { weight: 0.8 }, 1),
    sheet("hole", inset(nose, 1), place(0, 0, 11), { weight: 0 }),
    ...[[2.2, [-5.4, -1.8, 1.8, 5.4]], [-2.2, [-3.6, 0, 3.6]]].flatMap(([x, ys]) => (ys as number[]).map((y) => stud("plastic-char", 1.5, 0.4, 0.1, place(x as number, y, 11), { weight: 0, only: "mesh" }, 14))),
    dots("hole", 0.8, [[-5.4, -1.8, 1.8, 5.4].map((y): Point => [2.2, y]), [-3.6, 0, 3.6].map((y): Point => [-2.2, y])], place(0, 0, 11.45), { seg: 10, only: "mesh" }),
  ]);
};

/** The flat brick of 1985: 123.4 by 53.2 by 17.5 mm, a dark plate with four grey stripes, the cross at the left, two red buttons in white squares at the right. */
export function nesController(): Gadget {
  const [W, D, H, PART] = [123.4, 53.2, 17.5, 6.6];
  const ring = ([y, by]: readonly [number, number]) => atHeight(inset(roundRect(W, D, 2.2, 3), by), y);
  const top = (x: number, y: number, out = 0) => facing.top(x, H + out, -y);
  const under = (x: number, y: number) => facing.bottom(x, 0, y);
  const strip = (y0: number, y1: number, r: readonly [number, number]) => {
    const outline: Point[] = [...roundRect(34.6, 2 * r[0] + 1, r[0], 3).slice(0, 8).map(([x, y]): Point => [x, y - r[0] - 0.5 + y1]), ...roundRect(34.6, 2 * r[1] + 1, r[1], 3).slice(8).map(([x, y]): Point => [x, y + r[1] + 0.5 + y0])];
    return sheet("console-mist", outline, top(-4.7, 0), { weight: 0.3, lift: 0.1 });
  };
  const arrow: Point[] = [[-1.4, 0], [-1.4, 2.2], [-2.6, 2.2], [0, 4.8], [2.6, 2.2], [1.4, 2.2], [1.4, 0], [-1.4, 0]];
  const [px, py] = [-39.9, -4.9];
  const pieces: Piece[] = [
    ...trailing([...nesPlug(place(-24, 11, -76, 0, 180, 0)), cord("rubber", [[-26.2, 9, -20], [-26.2, 9, -29], [-25.4, 9.6, -35], [-24, 10.9, -42], [-24, 11, -45]], 2.1)]),
    solid("console-silver", skin([[0, 0.9], [0.3, 0.25], [0.9, 0], [PART - 0.15, 0]].map((r) => ring(r as [number, number])), 45), place(), { weight: 1.4, line: skin([ring([0, 0]), ring([PART - 0.15, 0])]) }),
    solid("hole", skin([ring([PART - 0.3, 0.35]), ring([PART + 0.3, 0.35])], 30, [false, false]), place(), { weight: 0, only: "mesh" }),
    solid("console-silver", skin([[PART + 0.15, 0], [H - 1.3, 0], [H - 0.4, 0.4], [H, 1.3]].map((r) => ring(r as [number, number])), 45), place(), { weight: 1.4, line: skin([ring([PART + 0.15, 0]), ring([H, 0])]) }),
    // the plate with its stripes
    sheet("plate-ink", roundRect(116, 40.7, 1, 3), top(0, -2.55), { weight: 0.6 }),
    seam([...roundRect(116, 40.7, 1, 3), [58, -19.35]], 0.35, top(0, -2.55, 0.02), { mat: "console-stone", weight: 0, only: "mesh" }),
    strip(12, 17.8, [0.01, 1.2]),
    strip(4.4, 10.2, [1.2, 1.2]),
    strip(-3.2, 2.6, [1.2, 1.2]),
    strip(-22.9, -19.6, [1.2, 0.01]),
    letter("button-scarlet", "SELECT", 1.9, 0.42, top(-12.4, -0.3, 0.1), { step: 2.5 }),
    letter("button-scarlet", "START", 1.9, 0.42, top(4.8, -0.3, 0.1), { step: 2.6 }),
    // the cross
    pushed("console-silver", roundCross(24.6, 10.7, 1.3), 0.6, 0.25, top(px, py), { weight: 0.5 }, 1),
    ...dpad("bezel", 20.2, 6.9, 2.9, top(px, py, 0.6), { dimple: 2.3, dip: 1 }),
    ...[0, 90, 180, 270].map((a) => seam(arrow, 0.25, top(px, py, 3.95).multiply(place(0, 0, 0, 0, 0, a)).multiply(place(0, 4.4, 0)), { mat: "plastic-grey", weight: 0, only: "mesh", press: arms() })),
    // select and start in their tray
    pushed("console-silver", roundRect(34.2, 12.4, 1.6, 3), 0.6, 0.25, top(-4.4, -10.9), { weight: 0.5 }, 1),
    seam([...roundRect(30.4, 9.2, 0.6, 1), [15.2, 4]], 0.5, top(-4.3, -10.9, 0.6), { mat: "console-stone", weight: 0.2 }),
    ...[-12.5, 3.45].flatMap((x, i) => [
      sheet("hole", roundRect(10.6, 4.7, 2.35, 4), top(x, -11, 0.6), { weight: 0, lift: 0.08, only: "mesh" }),
      pushed("console-ash", roundRect(9.8, 3.9, 1.95, 5), 1.5, 0.5, top(x, -11, 0.6), { weight: 0.6, press: { names: [i ? "start" : "select"], travel: 1 } }, 2),
    ]),
    // the two round buttons and their letters
    ...[24.95, 41.05].flatMap((x, i) => [
      pushed("console-silver", roundRect(13.7, 13.7, 1.1, 3), 0.6, 0.25, top(x + 0.1, -10.95), { weight: 0.5 }, 1),
      ...button(i ? "a" : "b", 1.6, "button-scarlet", 5.35, 3.2, top(x, -11.1, 0.6), { dome: -0.4, edge: 0.6 }),
      letter("button-scarlet", i ? "A" : "B", 2.5, 0.62, top(i ? 46.6 : 30.7, -20.75, 0.12), { weight: 0.35 }),
    ]),
    // behind: the ring the cord comes out of, and the notch over it
    stud("console-silver", 4.6, 0.3, 0.1, facing.back(-26.2, 9.4, -D / 2), { weight: 0.4 }, 24),
    sheet("hole", circle(3, 20), facing.back(-26.2, 9.2, -D / 2 - 0.3), { weight: 0, only: "mesh" }),
    seam([[-2.6, 0.2], [-2.6, -1.8], [2.6, -1.8], [2.6, 0.2]], 0.3, top(-26.4, D / 2 - 0.4), { mat: "console-stone", weight: 0.2, only: "mesh" }),
    // underneath: six screws, a sunk field and a round mark
    ...[-53.6, 0, 53.6].flatMap((x) => [19, -17.4].flatMap((y) => [sheet("hole", circle(2.7, 20), under(x, -y), { weight: 0, only: "mesh" }), sheet("steel", circle(1.5, 12), under(x, -y), { weight: 0, lift: 0.1, only: "mesh" })])),
    seam([...roundRect(54, 15.4, 0.4, 1), [27, 7]], 0.5, under(-31.4, -2), { mat: "console-stone", weight: 0, only: "mesh" }),
    seam([...circle(2.3, 20), [2.3, 0]], 0.4, under(0, -1.8), { mat: "console-stone", weight: 0, only: "mesh" }),
  ];
  return { pieces, prints: [{ id: "front", at: [35, H + 0.2, -7.8], turn: [-90, 0, 0], w: 36, h: 7 }] };
}

/** The plug of the second console, its shoulder at z = 0, its flat nose towards +Z: seven sockets in a row, three at the round end and four at the square one. */
const superPlug = (at: ReturnType<typeof place>): Piece[] => {
  const [w, h] = [35.4, 10.2];
  const nose: Point[] = [[w / 2, -h / 2], [w / 2, h / 2], ...Array.from({ length: 9 }, (_, k): Point => [-w / 2 + h / 2 - (h / 2) * Math.sin((Math.PI * k) / 8), (h / 2) * Math.cos((Math.PI * k) / 8)])];
  const pins = [-13.4, -9.2, -5, 1.8, 6, 10.2, 14.4];
  const plan = (y: number, by: number) => atHeight(inset([...roundRect(43, 24, 4.4, 4).map(([x, z]): Point => [x, z + 12])].map(([x, z]): Point => (z < 5 ? [Math.sign(x) * (z < 0.01 ? 21 : 21.5), Math.max(0, z)] : [x, z])), by), y);
  return moveAll(at, [
    turned("plug-grey", [[5.6, 0], [6.2, 0.4], [6.2, 2.4], [5.7, 2.8], [5.7, 5], [6.2, 5.4], [7.2, 9.4]], place(0, 0, -33, 90, 0, 0), { weight: 0.6, line: skin([[5.6, 0], [6.2, 2.6], [5.7, 5.2], [7.2, 9.4]].map(([r, y]) => circle(r, 10).map(([x, z]): Vec3 => [x, y, z]))) }, 24),
    // the grip, seen from its nose: lying on its broad side
    solid("plug-grey", skin([plan(-7.8, 1), plan(-7, 0), plan(7, 0), plan(7.8, 1)], 45), place(0, 0, -24, 0, 180, 0).multiply(place(0, 0, 0, 0, 180, 0)).multiply(place(0, 0, 24)), { weight: 0.9, line: skin([plan(-7.8, 0), plan(7.8, 0)]) }),
    pushed("plug-grey", roundRect(22, 2.4, 1.2, 4), 0.8, 0.4, facing.top(0, 7.8, -18.4), { weight: 0.4 }, 1),
    seam([...roundRect(24, 6.4, 3.2, 5), [12, 0]], 0.3, facing.top(0, 7.8, -7.4), { weight: 0.2 }),
    ...[-14, 14].map((x) => sheet("hole", roundRect(2.4, 2.4, 0, 1), facing.top(x, 7.8, -13), { weight: 0.2 })),
    pushed("plug-grey", nose, 12, 0.4, place(), { weight: 0.8 }, 1),
    sheet("hole", inset(nose, 1.1), place(0, 0, 12), { weight: 0 }),
    bar("plug-grey", 1, h - 1.6, 0.6, 0, place(-1.6, 0, 12), { weight: 0 }),
    ...pins.map((x) => stud("plug-grey", 1.7, 0.5, 0.15, place(x, 0, 12), { weight: 0, group: "pins", only: "mesh" }, 14)),
    dots("hole", 0.85, [pins.map((x): Point => [x, 0])], place(0, 0, 12.55), { seg: 6 }),
  ]);
};

/** The colours the two pads of one body come in: the disc under the four round buttons, the buttons themselves, their letters and the small words. */
interface PadColours {
  disc: Material;
  buttons: Readonly<Record<"a" | "b" | "x" | "y", Material>>;
  /** Two of the American buttons are hollowed; all four Japanese ones are domed. */
  hollow: readonly string[];
  letters: Material;
  words: Material;
}

/** The outline seen from above: two discs of 61.4 mm, a straight edge behind and a waist in front, joined by hollow curves. */
function dogbone(seg = 22): Point[] {
  const [r, half, waist, f] = [30.7, 41.35, 23.65, 9];
  const dx = Math.sqrt((r + f) ** 2 - (waist + f) ** 2);
  const join = Math.atan2(waist + f, dx);
  const arc = (cx: number, cy: number, by: number, from: number, to: number, n: number) => Array.from({ length: n + 1 }, (_, k): Point => [cx + by * Math.cos(from + ((to - from) * k) / n), cy + by * Math.sin(from + ((to - from) * k) / n)]);
  return [
    ...arc(half, 0, r, join - Math.PI, Math.PI / 2, seg),
    ...arc(-half, 0, r, Math.PI / 2, 2 * Math.PI - join, seg),
    ...arc(-half + dx, -waist - f, f, Math.PI - join, Math.PI / 2, 4).slice(1),
    ...arc(half - dx, -waist - f, f, Math.PI / 2, join, 4).slice(0, -1),
  ];
}

/** The pad of 1990 and 1991, one body in two sets of colours: 144 by 61.4 mm, 15 mm thick, the cross at the left, four round buttons on a disc at the right and two long buttons on its back edge. Its whole cord lies behind it in a coil with the plug
 * beside it, or runs to where `lay` says the plug is. */
function superPad(colours: PadColours, cordOf: keyof typeof WIRES, lay?: Lay): Gadget {
  const run = WIRES[cordOf];
  const plugAt = lay?.plug ?? place(64, 7.8, -90, 0, 62, 0);
  const nose = new THREE.Vector3(0, 0, 1).transformDirection(plugAt);
  const [H, PART] = [15, 5.6];
  const body: Material = "pad-grey";
  const plan = dogbone();
  const coarse = dogbone(19);
  const ring = ([y, by]: readonly number[]) => atHeight(inset(plan, by), y);
  const drawn = (...rings: readonly (readonly number[])[]) => skin(rings.map(([y, by]) => atHeight(inset(coarse, by), y)), 60);
  const top = (x: number, y: number, out = 0) => facing.top(x, H + out, -y);
  const under = (x: number, z: number) => facing.bottom(x, 0, z);
  const lozenge = (long: number, r: number, by = 0) => roundRect(long + 2 * r - 2 * by, 2 * r - 2 * by, r - by, 7);
  const tilt = (x: number, y: number, a: number, out = 0) => top(x, y, out).multiply(place(0, 0, 0, 0, 0, a));
  const label = roundRect(40.8, 17.4, 0.8, 2);
  // a long button round the back edge, over the seam: its own piece of the outline, standing 1.3 mm off it
  const shoulder = (side: 1 | -1): Piece => {
    const path = (k: number, out: number): Point => {
      const straight = 16;
      const round = 30.7 * 0.5;
      const s = (straight + round) * k;
      return s < straight ? [side * (25.3 + s), 30.7 + out] : [side * (41.35 + (30.7 + out) * Math.sin((s - straight) / 30.7)), (30.7 + out) * Math.cos((s - straight) / 30.7)];
    };
    const cut = (k: number, high: number, out: number): Vec3[] =>
      [[-1, -high], [out * 0.5, -high], [out, -high + 0.8], [out, high - 0.8], [out * 0.5, high], [-1, high]].map(([o, y]) => {
        const [x, away] = path(k, o);
        return [x, 7.3 + y, -away];
      });
    const cuts = [[0, 1.6, 0.4], [0.02, 3, 1], [0.05, 3.7, 1.3], [0.2, 4, 1.4], [0.4, 4, 1.4], [0.55, 4, 1.4], [0.7, 4, 1.3], [0.85, 4, 1.2], [0.95, 3.7, 1], [0.98, 3, 0.8], [1, 1.6, 0.3]].map(([k, high, out]) => cut(k, high, out));
    return { ...facingOut(solid(body, skin(cuts, 50), place(), { weight: 0.6, line: skin([cuts[1], cuts[4], cuts[6], cuts[9]]) }), facing.back(side * 41, 7.3, -30.7)), press: { names: [side > 0 ? "r" : "l"], travel: 1 } };
  };
  const spots = { y: [27.5, 0], x: [41.3, 10.5], b: [41.3, -10.8], a: [55.1, 0] } as const;
  const names = { y: [19.1, -6.1], x: [50.4, 17.4], b: [32.9, -17], a: [64, 6.3] } as const;
  const pieces: Piece[] = [
    cable("rubber", layWire({ from: [-0.5, 6.8, -33.2], out: [0, -1], to: new THREE.Vector3(0, 0, -33).applyMatrix4(plugAt).toArray(), into: [nose.x, nose.z], length: run.length, thick: run.thick, coil: lay?.coil ?? [-42, -106] }), run.thick),
    ...trailing(superPlug(plugAt)),
    shoulder(-1),
    shoulder(1),
    solid(body, skin([[0, 3], [0.3, 1.7], [1.1, 0.6], [2.6, 0], [PART - 0.15, 0]].map(ring), 50), place(), { weight: 1.4, line: drawn([0, 0], [PART - 0.15, 0]) }),
    solid("hole", skin([ring([PART - 0.3, 0.35]), ring([PART + 0.3, 0.35])], 30, [false, false]), place(), { weight: 0, only: "mesh" }),
    solid(body, skin([[PART + 0.15, 0], [H - 1.5, 0], [H - 0.45, 0.45], [H, 1.5]].map(ring), 50), place(), { weight: 1.4, line: drawn([PART + 0.15, 0], [H, 0.4]) }),
    // the ring round the cross, the cross and its four marks
    seam([...circle(17.05, 40), [17.05, 0]], 0.35, top(-41.7, -0.2), { mat: "pad-dove", weight: 0.2 }),
    ...dpad("plug-grey", 23.6, 8, 2.8, top(-41.8, -0.2), { dimple: 2.3, dip: 0.8, gap: 0.75 }),
    ...[0, 90, 180, 270].map((a) => seam([[-1.9, 0], [1.9, 0], [0, 3.6], [-1.9, 0]], 0.25, top(-41.8, -0.2, 3.2).multiply(place(0, 0, 0, 0, 0, a)).multiply(place(0, 6.2, 0)), { mat: "console-ash", weight: 0, only: "mesh", press: arms() })),
    ...(cordOf === "snes-controller" ? [
      ...printed("console-key", "SUPER NINTENDO", 5.6, top(-5.9, 21.2), { wide: 33.3, weight: 0.09, lean: 0.18, only: "mesh" }),
      ...printed("console-key", "ENTERTAINMENT SYSTEM", 1.5, top(-5.9, 16.5), { wide: 33.5, lean: 0.18 }),
    ] : [
      ...printed(colours.words, "Nintendo", 3.7, top(-9.6, 23), { wide: 22.7, weight: 0.19 }),
      ...printed(colours.words, "SUPER FAMICOM", 2.5, top(-3.9, 18.6), { wide: 34, weight: 0.17 }),
    ]),
    // select and start
    ...[-13.6, 2.1].flatMap((x, i) => [
      sheet("hole", lozenge(8.5, 2.05), tilt(x, -4.6, 38), { weight: 0.3, lift: 0.08 }),
      pushed("plug-grey", lozenge(8.5, 1.75), 1.9, 0.9, tilt(x, -4.6, 38), { weight: 0.5, press: { names: [i ? "start" : "select"], travel: 1 } }, 2),
    ]),
    { ...letter(colours.words, "SELECT", 2.4, 0.5, top(-14.2, -14.9), { step: 1.95 }), only: "mesh" },
    { ...letter(colours.words, "START", 2.4, 0.5, top(1.5, -14.9), { step: 1.95 }), only: "mesh" },
    // the disc, its two pale fields, the four buttons and their letters
    sheet(colours.disc, circle(27.1, 48), top(41.2, 0), { weight: 0.5, line: sheet(colours.disc, circle(27.1, 28), place()).mesh }),
    seam([...circle(27.1, 48), [27.1, 0]], 0.2, top(41.2, 0, 0.02), { weight: 0, only: "mesh" }),
    ...[[34.4, 5.25], [48.2, -5.4]].map(([x, y]) => sheet(body, lozenge(17.4, 6.7), tilt(x, y, 37.4), { weight: 0.4, lift: 0.12, line: sheet(body, roundRect(17.4 + 13.4, 13.4, 6.7, 5), place()).mesh })),
    ...(["x", "y", "a", "b"] as const).flatMap((name) => [
      ...button(name, 1.5, colours.buttons[name], 5.4, 2.5, top(spots[name][0], spots[name][1], 0.1), { dome: colours.hollow.includes(name) ? -0.6 : 0.5, edge: 0.6 }),
      letter(colours.letters, name.toUpperCase(), 3.4, 0.7, top(names[name][0], names[name][1], 0.1)),
    ]),
    // the notch over the cord and the ring it comes out of
    seam([[-2.4, 0.3], [-2.4, -1.4], [2.4, -1.4], [2.4, 0.3]], 0.3, top(-0.5, 30.7 - 1.1), { mat: "pad-dove", weight: 0.2, only: "mesh" }),
    stud(body, 4.4, 0.3, 0.1, facing.back(-0.5, 6.8, -30.7), { weight: 0.3 }, 24),
    stud("rubber", 2.9, 3, 0.5, facing.back(-0.5, 6.8, -30.7), { weight: 0.3 }, 14),
    sheet("hole", circle(2.9, 20), facing.back(-0.5, 6.8, -31), { weight: 0, only: "mesh" }),
    // underneath: five screws, a sunk field and a round mark
    ...[[-31.4, -19.6], [31.4, -19.6], [-63.5, 6.6], [63.5, 6.6], [0, 17]].flatMap(([x, z]) => [sheet("hole", circle(2.6, 20), under(x, z), { weight: 0, only: "mesh" }), sheet("steel", circle(1.5, 12), under(x, z), { weight: 0, lift: 0.1, only: "mesh" })]),
    seam([...label, label[0]], 0.4, under(0, -15), { mat: "pad-dove", weight: 0, only: "mesh" }),
    seam([...circle(1.9, 20), [1.9, 0]], 0.35, under(0, 1.8), { mat: "pad-dove", weight: 0, only: "mesh" }),
  ];
  return { pieces, prints: [{ id: "front", at: [-5.8, H + 0.2, -19.8], turn: [-90, 0, 0], w: 34, h: 9 }] };
}

/** The American pad of 1991: two hollowed buttons in lavender and two domed ones in violet. */
export const snesController = (lay?: Lay): Gadget =>
  superPad({ disc: "pad-dove", buttons: { x: "button-lavender", y: "button-lavender", a: "button-violet", b: "button-violet" }, hollow: ["x", "y"], letters: "console-white", words: "pad-dove" }, "snes-controller", lay);

/** The Japanese pad of 1990, the body the American one was made from: four domed buttons in four colours on a grey disc. */
export const superFamicomController = (lay?: Lay): Gadget =>
  superPad({ disc: "pad-ash", buttons: { x: "pad-blue", y: "pad-green", a: "button-scarlet", b: "pad-yellow" }, hollow: [], letters: "pad-grey", words: "console-key" }, "super-famicom-controller", lay);
