// Positions and travel estimated from the front, side and underside views. The open HERO10
// supplies the bay and mounting details shared by the two larger bodies.
import { bar, circle, facing, type Piece, place, roundRect, sheet, stud } from "../solid.ts";
import { actionCamera, legend, type Packs } from "./action-camera.ts";
import { strokes } from "./calculator-parts.ts";
import { detail, fine, gridOf } from "./camera-parts.ts";
import { socket } from "./console-wells.ts";
import { plate } from "./flat-shell.ts";
import { body } from "./pocket-parts.ts";
import { printed } from "./printed.ts";

const bottom = facing.bottom(0, 0, -3.85);

function fingers(): Record<string, Piece[]> {
  const tabs: Record<string, Piece[]> = {};
  for (const sign of [-1, 1]) {
    const tab = sign < 0 ? plate(-21.7, -5.6, -2.2, 5.6, [1, 1, 5.5, 5.5]) : plate(2.2, -5.6, 21.7, 5.6, [5.5, 5.5, 1, 1]);
    tabs[sign < 0 ? "finger-left" : "finger-right"] = [
      body("alu-dark", tab, -3, -0.3, { holes: [circle(2.55, 20, sign * 16, 0)], front: 0.32, back: 0.32, steps: 1 }, bottom, fine),
      stud("case-black", 1.15, 11.8, 0.16, place(3.4 * sign, 1.65, -9.75), detail, 12),
    ];
  }
  return tabs;
}

function modern(n: 11 | 13): Piece[] {
  const z = 10.5;
  const fins = n === 13;
  return [
    ...legend("pin-blue", "GoPro", 3.1, place(-14.8, 8.4, z + 0.1), 17.4),
    ...printed("pin-blue", String(n), 6.1, facing.right(35.9, 37, -3.8), { wide: 12.2, weight: 0.18, tint: true }),
    ...legend("pin-blue", "BLACK", 1.45, facing.right(35.9, 32, -3.8), 10.5),
    ...socket(facing.top(1.8, 50.8, -2.2), circle(0.58, 10), 2.2),
    ...socket(facing.right(35.9, 7, -3.8), roundRect(16, 4.5, 0.95, 3), 2.3),
    bar("case-matte", 1.15, 6.9, 17, 0.45, place(35.88, 9, -3.8), fine),
    ...(fins ? [
      sheet("hole", roundRect(21, 13.4, 2.2, 4), place(18.9, 10.7, z), { ...fine, lift: 0.07 }),
      ...Array.from({ length: 8 }, (_, i) => bar("matt-black", 1.3, 12, 1.2, 0.3, place(10.15 + i * 2.5, 10.8, z + 0.1), fine, 1)),
      ...[-4, 0, 4].map((x) => sheet("pad-gold", circle(0.92, 12), facing.bottom(x, 0, -12.3), detail)),
    ] : gridOf(3, 3, 2.35).flatMap(([x, y]) => socket(place(19 + x, 10.2 + y, z), circle(0.67, 10), 2.6))),
    body("plastic-black", plate(-24, -9.95, 24, 10.55), -3.5, 0, { holes: [roundRect(45.8, 12.8, 6, 6)] }, bottom, detail),
    sheet("rubber", roundRect(46, 13, 6), facing.bottom(0, 3.5, -3.85), detail),
    bar("case-black", 3.8, 3.4, 12.7, 0.46, place(0, 1.8, -3.85), detail),
  ];
}

function early(): Piece[] {
  const ribs = (length: number) => roundRect(0.38, length, 0.18, 1);
  return [
    ...legend("band-grey", "GoPro", 3, place(15.7, 7.6, 8.5), 16.4),
    ...socket(facing.top(-4.5, 44.6, -4), circle(0.6, 10), 2.3),
    ...Array.from({ length: 7 }, (_, i) => socket(facing.bottom(12 + 1.6 * i, 0, -4).multiply(place(0, 0, 0, 0, 0, -24)), roundRect(0.8, 6.4, 0.39, 2), 2.2)).flat(),
    strokes("plastic-dove-grey", Array.from({ length: 18 }, (_, i) => [[-2 + i * 1.35, -7.5], [2.8 + i * 1.35, 7.5]]), 0.15, facing.top(0, 44.6, -4), { only: "drawing", tint: true }, 0.15),
    ...Array.from({ length: 18 }, (_, i) => body("rubber-ash", ribs(16), 0, 0.16, { front: 0.12, steps: 1 }, facing.top(0.4 + 1.35 * i, 44.6, -4).multiply(place(0, 0, 0, 0, 0, -18)), detail)),
    ...Array.from({ length: 14 }, (_, i) => body("rubber-ash", ribs(16), 0, 0.16, { front: 0.12, steps: 1 }, facing.left(-31, 21.6 + i * 1.28, -4).multiply(place(0, 0, 0, 0, 0, 71)), detail)),
  ];
}

export function black(n: 5 | 11 | 13, packs: Packs) {
  const key = `gopro-hero${n}-black`;
  if (n === 5) return actionCamera({
    key, style: "bottom", w: 62, h: 44.6, tip: 16.5, front: 8.5, skin: "rubber-ash",
    lens: [16.2, 29.6, 29.4], screen: [-14, 26.2, 18.5, 18.7, 26.2, 17.1], trim: early,
  }, packs);
  return actionCamera({
    key, style: "folding", w: 71.8, h: 50.8, tip: 16.8, front: 10.5, skin: "matt-black",
    lens: [19, 33.6, 33.4], screen: n === 13 ? [-14.8, 25, 31.4, 41.4, 29.5, 27.4] : [-14.8, 29.6, 31.4, 31.4, 29.6, 27.4],
    trim: () => modern(n), fingers,
  }, packs);
}
