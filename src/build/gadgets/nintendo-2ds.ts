// The 2DS of 2013: one slab that does not fold, both screens in its black face, blue sides and blue L and R keys round its back corners.
// The face is traced from a photograph of it, corrected by the four corners of the upper screen; the edges and the underside follow close photographs. The wedge of its profile is left flat.
import { own } from "../ports-own.ts";
import type { Making } from "../doors.ts";
import { atHeight, circle, facing, inset, type Piece, place, type Point, pushed, roundRect, sheet, skin, solid, stood } from "../solid.ts";
import { facingOut } from "./controllers.ts";
import { circlePad, crossPad, faceKey, press, word } from "./folding-handhelds.ts";
import { corners } from "./handhelds.ts";
import { seam } from "./parts.ts";

// the published 20.3 is over the pad, so the face stands a pad's height below it
const [W, D, H] = [144, 127, 18.4];
const [BACK_R, FRONT_R] = [28, 15];
const top = (x: number, z: number, out = 0) => facing.top(x, H + out, z);

function face(): Piece[] {
  return [
    // the upper screen in its glossy black surround, and the lower one in the face itself
    sheet("plastic-gloss", roundRect(88, 57, 4, 4), top(0, -25), { weight: 0.8, lift: 0.04 }),
    sheet("front-glass", roundRect(76.8, 46.1, 0.5, 1), top(0, -25, 0.08), { weight: 0.6 }),
    sheet("hole", roundRect(63, 47.7, 0.8, 2), top(0, 26.7), { weight: 0.6, lift: 0.05 }),
    sheet("front-glass", roundRect(61.4, 46.1, 0.4, 1), top(0, 26.7, 0.1), { weight: 0.5 }),
    // the camera over the upper screen and the light at the right
    sheet("plastic-gloss", circle(2.8, 20), top(-0.4, -58), { weight: 0.5 }),
    sheet("console-mist", circle(1.1, 12), top(-0.4, -58, 0.05), { weight: 0.3 }),
    sheet("console-mist", roundRect(4, 2.6, 1.2, 4), top(55.4, -45.3), { weight: 0.3 }),
    ...[[0, 0], [-3.6, 1.4], [3.6, -1.4], [-1.4, 3.6], [1.4, -3.6], [2.8, 2.9], [-2.8, -2.9]].map(([x, z]) => sheet("hole", circle(0.8, 10), top(-55.5 + x, -45.3 + z, 0.02), { weight: 0.3 })),
    ...circlePad(10.8, top(-55.8, -18.9)),
    ...crossPad("console-night", top(-55.7, 5.6)),
    ...(([["x", 0, -1], ["y", -1, 0], ["a", 1, 0], ["b", 0, 1]] as const).flatMap(([name, u, v]) => faceKey("console-night", "console-pale", name, 4, top(54.8 + u * 7.7, -18.7 + v * 7.7)))),
    ...(["start", "select"] as const).flatMap((name, i) => {
      const z = [10.2, 19.9][i];
      return [
        sheet("hole", circle(2.75, 22), top(48.3, z), { weight: 0, lift: 0.04, only: "mesh" }),
        pushed("console-night", circle(2.4, 22), 1, 0.45, top(48.3, z), press(name, 0.5)),
        word("console-pale", name.toUpperCase(), 1.8, top(57, z, 0.05)),
      ];
    }),
    // HOME under the lower screen, and the power key at the right
    sheet("hole", roundRect(13.6, 9, 4.5, 8), top(-0.5, 55.7), { weight: 0.5, lift: 0.04 }),
    pushed("console-night", roundRect(12.2, 7.8, 3.9, 8), 1, 0.4, top(-0.5, 55.7), press("home", 0.5)),
    sheet("hole", circle(4.2, 24), top(48.4, 46.4), { weight: 0.5, lift: 0.04 }),
    pushed("console-night", circle(3.6, 24), 0.9, 0.4, top(48.4, 46.4), press("power", 0.5)),
    sheet("console-pale", circle(1.6, 18), top(48.4, 46.4, 0.92), { holes: [circle(1.15, 14)], weight: 0, press: { names: ["power"], travel: 0.5 } }),
    ...[[55.5, 43.5], [54, 50]].map(([x, z]) => sheet("hole", circle(0.7, 10), top(x, z, 0.02), { weight: 0.3 })),
    sheet("hole", circle(0.7, 10), top(-49.5, 42), { weight: 0.3, lift: 0.04 }),
    word("console-pale", "MIC", 1.7, top(-49.5, 46, 0.05)),
  ];
}

/** A blue L or R round a back corner: a band of the corner itself, standing a little proud of it. */
function shoulder(side: -1 | 1): Piece {
  const [cx, cz] = [side * (W / 2 - BACK_R), -D / 2 + BACK_R];
  const arc = (r: number): Point[] => Array.from({ length: 13 }, (_, i): Point => {
    const a = ((8 + (74 * i) / 12) * Math.PI) / 180;
    return [cx + side * r * Math.cos(a), -(cz - r * Math.sin(a))];
  });
  const outline = [...arc(BACK_R + 1), ...arc(BACK_R - 4).reverse()];
  const band = stood("console-blue", side > 0 ? outline : [...outline].reverse(), 11, 1.6, place(0, 4, 0), press(side < 0 ? "l" : "r", 0.7));
  return facingOut(band, place(cx + side * BACK_R * 0.7, 9.5, cz - BACK_R * 0.7, 0, side * 135, 0));
}

function edges(): Piece[] {
  const side = (s: -1 | 1, z: number, y = 8.6, out = 0) => (s < 0 ? facing.left(-W / 2 - out, y, z) : facing.right(W / 2 + out, y, z));
  const rear = (x: number, y = 9, out = 0) => facing.back(x, y, -D / 2 - out);
  const front = (x: number, y = 9, out = 0) => facing.front(x, y, D / 2 + out);
  const under = (x: number, z: number, out = 0) => facing.bottom(x, -out, z);
  const hole = (at: ReturnType<typeof rear>, w: number, h: number, r = 0.6) => sheet("hole", roundRect(w, h, r, 2), at, { weight: 0.4, lift: 0.08 });
  return [
    // the blue bands down the two long sides
    ...([-1, 1] as const).map((s) => pushed("console-blue", roundRect(D - BACK_R - FRONT_R, 10, 2, 3), 0.8, 0.4, side(s, (BACK_R - FRONT_R) / 2, 9, -0.3), { weight: 0.8 })),
    shoulder(-1),
    shoulder(1),
    // the left side: the loudness slide
    hole(side(-1, -12, 9, 0.52), 14, 3.2, 1.4),
    pushed("console-mist", roundRect(4, 2.4, 0.8, 2), 1, 0.3, side(-1, -14, 9, 0.4), { weight: 0.4 }),
    // the right side: the door of the memory card, the pen's end and the strap's slot
    seam([[-12, -3.6], [12, -3.6], [12, 3.6], [-12, 3.6], [-12, -3.6]], 0.4, side(1, 16, 9, 0.53), { weight: 0.4 }),
    hole(side(1, 34, 9, 0.52), 6, 5.6, 2.4),
    pushed("console-blue", roundRect(5, 4.6, 2, 4), 0.8, 0.3, side(1, 34, 9, 0.3), { weight: 0.4 }),
    ...[45.5, 49].map((z) => hole(side(1, z, 9, 0.52), 2, 4, 0.8)),
    // the back edge: the game card's slot, the light link and the socket to charge it
    ...own(roundRect(37, 4.6, 0.6, 2), rear(-14), { pins: [17], weight: 0.4, lift: 0.08 }),
    hole(rear(-14, 15), 12, 2.4, 0.8),
    ...own(roundRect(7.6, 4.6, 0.8, 2), rear(22), { pins: [6], weight: 0.4, lift: 0.08 }),
    ...[15.6, 28.4].map((x) => sheet("pad-gold", roundRect(2.6, 4.2, 0.6, 2), rear(x, 9, 0.06), { weight: 0.4 })),
    // the front edge: the headphone socket and the switch that sends it to sleep
    sheet("hole", circle(1.9, 20), front(-54.5), { weight: 0.5, lift: 0.08 }),
    seam([...circle(3.2, 24), [3.2, 0]], 0.6, front(-54.5, 9, 0.08), { mat: "console-grey", weight: 0.4 }),
    hole(front(50, 11), 15, 5, 2),
    pushed("console-night", roundRect(11, 3.6, 1, 2), 1.2, 0.4, front(49, 11), { weight: 0.5 }),
    ...[-3, -1, 1, 3].map((x) => sheet("hole", roundRect(0.5, 3.2, 0.2, 1), front(49 + x, 11, 1.25), { weight: 0, only: "mesh" })),
    // the underside: the blue bar across it, the two outer cameras, the label and six screws
    sheet("console-blue", roundRect(W - 1, 9, 0.6, 1), under(0, -6, 0.02), { weight: 0.7 }),
    ...[-18, 18].flatMap((x) => [sheet("steel", circle(3.2, 24), under(x, -52, 0.05), { holes: [circle(2.4, 20)], weight: 0.5 }), sheet("hole", circle(2.4, 20), under(x, -52, 0.08), { weight: 0 }), sheet("console-mist", circle(0.8, 10), under(x, -52, 0.12), { weight: 0, only: "mesh" })]),
    sheet("plastic-white", roundRect(34, 6, 0.6, 2), under(0, 42, 0.05), { weight: 0.5 }),
    ...[[-58, -46], [58, -46], [-62, 43], [62, 43], [-48, 54], [48, 54]].flatMap(([x, z]) => [sheet("hole", circle(2, 14), under(x, z, 0.05), { weight: 0.5 }), sheet("steel", circle(1.3, 12), under(x, z, 0.12), { weight: 0 })]),
  ];
}

const slab: Making = () => {
  const plan = corners(-W / 2, W / 2, -D / 2, D / 2, [BACK_R, BACK_R, FRONT_R, FRONT_R], 10);
  const ring = (y: number, by: number) => atHeight(inset(plan, by), y);
  return {
    pieces: [
      solid("console-night", skin([ring(0, 5), ring(0.8, 2.6), ring(2.6, 0.8), ring(5, 0), ring(H - 4.4, 0), ring(H - 2, 0.7), ring(H - 0.6, 2), ring(H, 3.6)], 45), place(), { weight: 1.7, line: skin([ring(0, 1.4), ring(H, 1.4)], 30) }),
      ...face(),
      ...edges(),
    ],
    prints: [{ id: "back", at: [0, -0.4, 14], turn: [90, 0, 0], w: 56, h: 10 }],
  };
};

export const SLAB_2DS_GADGETS: Readonly<Record<string, Making>> = { "nintendo-2ds-ftr-001": slab };
