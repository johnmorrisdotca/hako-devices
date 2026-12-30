// The two controllers of the Japanese console of 1983, traced from photographs from three corners and one from underneath. They are wired to the console and stand in the bays at its sides.
import type { Vec3 } from "../kit.ts";
import { filleted } from "../forms.ts";
import type { Lay } from "../placing.ts";
import { atHeight, circle, dots, facing, type Gadget, inset, type Piece, place, type Point, pushed, roundRect, sheet, skin, solid, trailing } from "../solid.ts";
import { arms, button, cord, dpad, letter, roundCross } from "./controllers.ts";
import { seam } from "./parts.ts";

/** One of the pair, 124 by 51.4 mm and 13 mm thick: a red shell with a lip round it, a gold plate, the cross at the left and two black buttons at the right. The first has select and start; the second a microphone and its volume slide, and its cord on the other end. */
function famicomPad(second: boolean, lay?: Lay): Gadget {
  const H = 13;
  const end = second ? 1 : -1;
  // the lip, open at one end where the cord leaves
  const lip: Point[] = filleted([[-62, -25.7, 7.5], [62, -25.7, 7.5], [62, 25.7, 7.5], [-62, 25.7, 7.5], [-62, 15.9, 0.8], [-58.6, 15.9], [-58.6, 1.7], [-62, 1.7, 0.8]], 6);
  const turned = (points: readonly Point[]): Point[] => (second ? points.map(([x, y]): Point => [-x, y]).reverse() : [...points]);
  const at = (outline: readonly Point[]) => ([y, by]: readonly number[]) => atHeight(inset(outline, by), y);
  const body = roundRect(118.8, 45.8, 5.5, 6).map(([x, y]): Point => [x, y + 0.3]);
  const foot = roundRect(117, 44.4, 4.5, 5);
  const top = (x: number, y: number, out = 0) => facing.top(x, H + out, -y);
  const under = (x: number, z: number) => facing.bottom(x * -end, 0, z);
  const plate = filleted([[-56.2, -18, 2.4], [56.2, -18, 2.4], [56.2, 4, 2.4], [-11.6, 4, 1], [-11.6, 20.3, 2], ...((second ? [[-22.8, 20.3, 2], [-22.8, 14.4, 1], [-43.4, 14.4, 1], [-43.4, 20.3, 2]] : []) as [number, number, number][]), [-56.2, 20.3, 2.4]], 4);
  const arrow: Point[] = [[-1.4, 0], [-1.4, 2.2], [-2.6, 2.2], [0, 4.8], [2.6, 2.2], [1.4, 2.2], [1.4, 0], [-1.4, 0]];
  const numeral = second ? [-1.05, 1.05] : [0];
  const wide = second ? 2.5 : 1.5;
  const first = (): Piece[] => [
    sheet("famicom-red", roundRect(33, 10.4, 5.2, 8), top(-4.5, -9.6), { weight: 0.5, lift: 0.1 }),
    seam([...roundRect(29.6, 7.4, 3.7, 6), roundRect(29.6, 7.4, 3.7, 6)[0]], 0.4, top(-4.5, -9.6, 0.06), { mat: "red-shade", weight: 0, only: "mesh" }),
    ...[-12.5, 3.5].flatMap((x, i) => [
      sheet("hole", roundRect(10, 4.3, 2.1, 4), top(x, -9.6, 0.1), { weight: 0, lift: 0.08, only: "mesh" }),
      pushed("console-ash", roundRect(9.4, 3.8, 1.9, 5), 1.9, 0.5, top(x, -9.6), { weight: 0.6, press: { names: [i ? "start" : "select"], travel: 1 } }, 2),
    ]),
    { ...letter("plate-ink", "SELECT", 1.9, 0.42, top(-12, -0.9, 0.08), { step: 1.62 }), only: "mesh" },
    { ...letter("plate-ink", "START", 1.9, 0.42, top(3.4, -0.9, 0.08), { step: 1.62 }), only: "mesh" },
  ];
  const mic = roundRect(22.6, 13.4, 1.8, 4);
  const other = (): Piece[] => [
    // the slide for the volume in its slot, the wedge under it
    sheet("red-shade", roundRect(19.4, 3.4, 0.4, 1), top(-33, 16.4), { weight: 0.5 }),
    sheet("famicom-red", roundRect(18.4, 2.6, 0.3, 1), top(-32.7, 16.2), { weight: 0, lift: 0.1, only: "mesh" }),
    sheet("hole", roundRect(5, 0.5, 0, 1), top(-32.4, 16.2), { weight: 0, lift: 0.14, only: "mesh" }),
    pushed("bezel", roundRect(7.4, 3, 0.3, 1), 0.7, 0.2, top(-38.4, 16.4), { weight: 0.6 }, 1),
    ...Array.from({ length: 6 }, (_, i) => pushed("bezel", roundRect(0.7, 3, 0.1, 1), 0.6, 0.15, top(-41.4 + i * 1.2, 16.4, 0.7), { weight: 0, only: "mesh" }, 1)),
    sheet("plate-ink", [[-41.9, 10.8], [-26.2, 9.8], [-26.4, 12.1]], top(0, 0), { weight: 0, lift: 0.1 }),
    { ...letter("plate-ink", "VOLUME", 1.8, 0.42, top(-20.2, 11, 0.08), { step: 1.72 }), only: "mesh" },
    // the microphone behind its grille, the sign and the word under it
    pushed("famicom-red", mic, 0.7, 0.35, top(0.1, 11.7), { weight: 0.6 }, 2),
    dots("hole", 0.62, [...[5.1, 0.2, -4.7].map((y) => [-9.8, -5, -0.2, 4.6, 9.4].map((x): Point => [x, y])), ...[2.7, -2.2].map((y) => [-7.4, -2.6, 2.2, 7].map((x): Point => [x, y]))], top(0.1, 11.7, 0.7), { seg: 10 }),
    sheet("plate-ink", [...Array.from({ length: 13 }, (_, k): Point => [1.9 * Math.cos((Math.PI * k) / 12), 1.9 * Math.sin((Math.PI * k) / 12)])], top(0.1, -0.1), { weight: 0, lift: 0.1 }),
    seam(Array.from({ length: 13 }, (_, k): Point => [2.6 * Math.cos((Math.PI * k) / 12), 2.6 * Math.sin((Math.PI * k) / 12)]), 0.3, top(0.1, -0.1, 0.05), { mat: "plate-ink", weight: 0, only: "mesh" }),
    { ...letter("plate-ink", "MIC", 1.8, 0.42, top(0.2, -2.2, 0.08), { step: 1.6 }), only: "mesh" },
  ];
  const away = (x: number, y: number, z: number): Vec3 => [x * end, y, z];
  const pieces: Piece[] = [
    // in its bay the cord is the console's, which has it round its back
    ...(lay ? [] : trailing([cord("rubber", [away(59.4, 5.4, -9.8), away(66, 4.6, -9.8), away(76, 3.6, -11.5), away(88, 2.8, -16)], 2.6)])),
    // the lower shell with its lip, then the upper one
    solid("famicom-red", skin([[0, 0.8], [0.5, 0], [2.8, 0]].map(at(foot)), 45), place(), { weight: 0.8, line: skin([at(foot)([0, 0.4]), at(foot)([2.8, 0.4])]) }),
    solid("famicom-red", skin([[2.3, 1.2], [2.7, 0.3], [3.4, 0], [4.4, 0.2], [5.1, 1], [5.4, 2.2]].map(at(turned(lip))), 50), place(), { weight: 1.2, line: skin([[2.4, 0], [5, 0.4]].map(at(turned(lip)))) }),
    solid("famicom-red", skin([[4.6, 0], [H - 1.7, 0], [H - 0.7, 0.4], [H - 0.15, 1.1], [H, 2]].map(at(body)), 45), place(), { weight: 1.4, line: skin([[4.8, 0], [H, 0.7]].map(at(body))) }),
    // the gold plate, its two lines and the number
    sheet("pad-gold", plate, top(0, 0), { weight: 0.6 }),
    seam([...plate, plate[0]], 0.25, top(0, 0, 0.02), { mat: "plate-ink", weight: 0, only: "mesh" }),
    ...[-9.2, -11.2].map((y) => seam([[-56, y], [56, y]], 0.75, top(0, 0, 0.03), { mat: "plate-ink", weight: 0 })),
    sheet("plate-ink", roundRect(7.8, 7.8, 0.1, 1), top(-49.4, 14.9), { weight: 0, lift: 0.1 }),
    ...numeral.map((x) => seam([[x, -2.4], [x, 2.4]], 1.1, top(-49.4, 14.9, 0.12), { mat: "pad-gold", weight: 0 })),
    ...[-2.4, 2.4].map((y) => seam([[-wide, y], [wide, y]], 0.5, top(-49.4, 14.9, 0.12), { mat: "pad-gold", weight: 0 })),
    // the cross in its opening
    sheet("famicom-red", roundCross(24.6, 10.7, 1.3), top(-39.9, -3.4), { weight: 0.5, lift: 0.1 }),
    ...dpad("bezel", 20.2, 6.9, 2.9, top(-39.9, -3.4, 0.1), { dimple: 2.3, dip: 1 }),
    ...[0, 90, 180, 270].map((a) => seam(arrow, 0.25, top(-39.9, -3.4, 3.4).multiply(place(0, 0, 0, 0, 0, a)).multiply(place(0, 4.4, 0)), { mat: "plastic-grey", weight: 0, only: "mesh", press: arms() })),
    ...(second ? other() : first()),
    // the two round buttons, each with its letter in a dark lozenge
    ...[24.95, 41.05].flatMap((x, i) => [
      sheet("famicom-red", circle(6.5, 32), top(x, -9.6), { weight: 0.5, lift: 0.1, line: sheet("famicom-red", circle(6.5, 20), place()).mesh }),
      ...button(i ? "a" : "b", 1.6, "bezel", 5.35, 3.2, top(x, -9.6, 0.1), { dome: -0.3, edge: 0.5 }),
      sheet("plate-ink", roundRect(7.7, 3.7, 1.85, 5), top(x + 0.3, 0), { weight: 0, lift: 0.1 }),
      letter("pad-gold", i ? "A" : "B", 2.1, 0.6, top(x + 0.3, 0, 0.12)),
    ]),
    // the end the cord leaves by: its mouth and a small notch in the edge over it
    sheet("hole", roundRect(8.4, 6, 2.8, 4), (second ? facing.right : facing.left)(end * 59.4, 5.4, -9.8), { weight: 0, only: "mesh" }),
    seam([[-0.9, -2.2], [0.9, -2.2], [0.9, 2.2], [-0.9, 2.2], [-0.9, -2.2]], 0.3, top(end * 58, 11.2, -0.12), { mat: "red-shade", weight: 0, only: "mesh" }),
    // underneath: six screws and a round mark
    ...[[55, 17], [55, -17], [3.5, -17], [-3, 17], [-54, 17], [-54, -17]].flatMap(([x, z]) => [sheet("hole", circle(2.6, 20), under(x, z), { weight: 0, only: "mesh" }), sheet("steel", circle(1.5, 12), under(x, z), { weight: 0, lift: 0.1, only: "mesh" })]),
    seam([...circle(1.8, 20), [1.8, 0]], 0.35, under(3, 0), { mat: "red-shade", weight: 0, only: "mesh" }),
  ];
  return { pieces, prints: [{ id: "front", at: [23, H + 0.2, second ? -12.6 : -12.2], turn: [-90, 0, 0], w: second ? 20 : 62, h: 11 }] };
}

export const famicomControllerOne = (lay?: Lay): Gadget => famicomPad(false, lay);
export const famicomControllerTwo = (lay?: Lay): Gadget => famicomPad(true, lay);
