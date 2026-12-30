// Pocket players without a tape, standing up with their face on z = 0 and their back behind it.
import { port } from "../ports.ts";
import type { Doored } from "../doors.ts";
import { bar, circle, facing, type Piece, place, type Point, pushed, roundRect, sheet, solid, } from "../solid.ts";
import { flats, words } from "./calculator-parts.ts";
import { plate } from "./flat-shell.ts";
import { seam } from "./parts.ts";
import { printed } from "./printed.ts";
import { body, eased } from "./pocket-parts.ts";
import { earphones } from "../bore.ts";

const mesh = { weight: 0, only: "mesh" } as const;

/** The small player of 2005: 41 by 6.9 by 89 mm, a white face over a back of polished steel. The front follows photographs; the two ends have the proportions of pictures that were looked at only. */
export function nano2005(): Doored {
  const [W, H, D, SPLIT] = [41, 89, 6.9, -2.8];
  const front = (x: number, y: number, out = 0) => facing.front(x, y, out);
  const outline = (by = 0, seg = 8) => plate(-W / 2 + by, by, W / 2 - by, H - by, 4.6 - by, seg);
  const [WY, OUT, MID] = [31, 15.5, 6.6];
  const shift = (points: readonly Point[], x: number, y: number) => points.map(([u, v]): Point => [u + x, v + y]);
  const wheel = { names: ["menu", "play", "previous", "next"], travel: 0.35 };
  const ring = { mesh: eased(circle(OUT - 0.12, 72), -0.6, -0.12, { holes: [circle(MID + 0.12, 40)], front: 0.15, steps: 1 }), line: eased(circle(OUT - 0.12, 64), -0.6, 0, { holes: [circle(MID + 0.12, 40)] }) };
  const arrow = (x: number, y: number, way: number, s = 0.85): Point[] => (way > 0 ? [[x - s, y - s], [x + s, y], [x - s, y + s]] : [[x + s, y + s], [x - s, y], [x + s, y - s]]);
  const strip = (x: number, y: number, w: number, h: number): Point[] => plate(x - w / 2, y - h / 2, x + w / 2, y + h / 2, 0);
  const signs = [arrow(11.6, 0, 1), arrow(13.1, 0, 1), strip(14.3, 0, 0.45, 1.8), arrow(-11.6, 0, -1), arrow(-13.1, 0, -1), strip(-14.3, 0, 0.45, 1.8), arrow(-0.9, -12.4, 1), strip(0.7, -12.4, 0.5, 1.7), strip(1.7, -12.4, 0.5, 1.7)];
  // the picture: a list of our own, its lines as plain bars
  const [SX, SY, SW, SH] = [0, H - 15.4, 30.2, 22.4];
  const row = (i: number) => SY + SH / 2 - 5.6 - i * 3.1;
  const pieces: Piece[] = [
    body("player-mirror", outline(0.25), -D, SPLIT, { back: 2.4, steps: 5 }, place(), { weight: 1 }),
    body("player-white", outline(), SPLIT, 0, { front: 1.1, back: 0.3, steps: 4, holes: [circle(OUT, 72).map(([x, y]): Point => [x, y + WY])] }, place(), { weight: 1.6, line: eased(outline(), SPLIT, 0) }),
    sheet("player-wheel", shift(circle(OUT + 0.05, 48), 0, WY), front(0, 0, -1.3), { ...mesh, lift: 0 }),
    solid("player-wheel", ring.mesh, front(0, WY), { weight: 0.6, press: wheel, line: ring.line }),
    ...words([{ word: "MENU", high: 1.9, thick: 0.26, gap: 0.32, ink: "calc-print-white", x: 0, y: 12.3 }], front(0, WY, -0.08)).map((piece) => ({ ...piece, press: wheel })),
    flats("calc-print-white", signs, front(0, WY, -0.1), { tint: true, lift: 0.03, press: wheel }),
    pushed("player-white", circle(MID, 40), 0.5, 0.15, front(0, WY, -0.6), { weight: 0.6, press: { names: ["select"], travel: 0.35 }, line: eased(circle(MID, 40), -0.6, 0) }),
    // the picture under the clear front
    pushed("player-glass", roundRect(32, 23.9, 0.7, 2), 0.05, 0, front(SX, SY), { weight: 0.6 }),
    sheet("player-picture", roundRect(SW, SH, 0.2, 1), front(SX, SY, 0.05), { weight: 0, lift: 0.03, tint: true }),
    sheet("player-picture-head", roundRect(SW, 3.4, 0), front(SX, SY + SH / 2 - 1.7, 0.05), { weight: 0, lift: 0.05, tint: true }),
    sheet("player-picture-row", roundRect(SW, 3.1, 0), front(SX, row(0), 0.05), { weight: 0, lift: 0.05, tint: true }),
    flats("player-picture-ink", [strip(0, SY + SH / 2 - 1.7, 7, 0.9), ...[13, 11, 8.4, 10.6].map((w, i) => strip(-13.4 + w / 2, row(i + 1), w, 0.9))], front(0, 0, 0.05), { lift: 0.08, weight: 0, tint: true }),
    flats("calc-print-white", [strip(-13.4 + 4.6, row(0), 9.2, 0.9), arrow(13.2, row(0), 1, 0.6)], front(0, 0, 0.05), { lift: 0.08, tint: true }),
    flats("player-picture-ink", [1, 2, 3, 4].map((i) => arrow(13.2, row(i), 1, 0.6)), front(0, 0, 0.05), { lift: 0.08, tint: true }),
    // the switch that locks the keys, in the steel on the upper end
    sheet("hole", roundRect(8.9, 2.5, 1.25, 6), facing.top(-11.2, H - 0.25, -4.3), { weight: 0.4, lift: 0.04 }),
    pushed("player-white", roundRect(6.6, 2.1, 1.05, 6), 0.35, 0.1, facing.top(-12.2, H - 0.25, -4.3), { weight: 0.4 }),
    ...words([{ word: "HOLD", high: 1.2, thick: 0.2, ink: "calc-print", x: 0, y: 0 }], facing.top(-3.6, H - 0.21, -4.3)),
    // on the steel back, as it reads on a photograph of this player
    ...printed("calc-print", "iPod", 4.6, facing.back(0, 45.3, -D - 0.03)),
    ...printed("calc-print", "4GB", 2.4, facing.back(0, 20.6, -D - 0.03), { framed: true }),
    ...printed("calc-print", "Designed by Apple in California  Assembled in China", 1, facing.back(0, 15.8, -D - 0.03), { wide: 30 }),
    // the lower end: a plate with the wide socket and the round one
    bar("player-plate", 35, 5, 0.3, 0.1, facing.bottom(0, 0.12, -3.6), { weight: 0.4 }),
    ...port("dock-30", facing.bottom(-4.6, -0.03, -3.6), "player-white"),
    earphones(sheet("hole", circle(1.85, 24), facing.bottom(14, -0.03, -3.6), { ...mesh, lift: 0.04 })),
    seam([...circle(2.1, 24), circle(2.1, 24)[0]], 0.25, facing.bottom(14, -0.03, -3.6), { ...mesh, mat: "steel" }),
  ];
  return { pieces };
}
