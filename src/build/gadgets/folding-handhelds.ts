// The folding handhelds of the 3DS family, built from a row (handheld-rows.ts): a lower half with its keys and a lid with a screen, drawn shut; the lid opens about its hinge.
import { own } from "../ports-own.ts";
import { CARD_HIGH, type Fold, FOLDS, type Spot } from "../../handheld-rows.ts";
import type { Making } from "../doors.ts";
import { doorOf, opens } from "../doors.ts";
import type { Material } from "../kit.ts";
import { atHeight, circle, facing, type Gadget, inset, type Piece, place, pushed, rod, roundRect, sheet, skin, solid } from "../solid.ts";
import { dpad, letter } from "./controllers.ts";
import { corners } from "./handhelds.ts";
import { seam } from "./parts.ts";

type Frame = ReturnType<typeof place>;
export const press = (name: string, travel = 0.7) => ({ weight: 0.8, group: "buttons", press: { names: [name], travel } });
export const word = (mat: Material, text: string, high: number, at: Frame): Piece => letter(mat, text, high, high * 0.16, at, { step: high * 0.84 });

/** A round key in its well, its letter on it. */
export function faceKey(mat: Material, ink: Material, name: string, r: number, at: Frame): Piece[] {
  const travel = { names: [name], travel: 0.7 };
  return [
    sheet("hole", circle(r + 0.45, 28), at, { weight: 0, lift: 0.04, only: "mesh" }),
    pushed(mat, circle(r, 28), 1.6, 0.6, at, { weight: 0.8, group: "buttons", press: travel }),
    letter(ink, name.toUpperCase(), r * 0.85, r * 0.15, at.clone().multiply(place(0, 0, 1.62)), { step: r * 0.8, press: travel }),
  ];
}

/** The round pad in its ring: it leans four ways. */
export function circlePad(r: number, at: Frame): Piece[] {
  const lean = { names: ["pad-up", "pad-down", "pad-left", "pad-right"], travel: 1.1 };
  return [
    sheet("hole", circle(r, 40), at, { weight: 0.7, lift: 0.04 }),
    sheet("console-night", circle(r - 1.3, 36), at, { weight: 0.3, lift: 0.08 }),
    pushed("console-mist", circle(r * 0.69, 36), 2.3, 0.9, at, { weight: 0.9, press: lean }),
    seam([...circle(r * 0.5, 28), [r * 0.5, 0]], 0.3, at.clone().multiply(place(0, 0, 2.3)), { mat: "console-grey", weight: 0.4, only: "mesh", press: lean }),
  ];
}

/** The direction pad with its four white marks. */
export function crossPad(mat: Material, at: Frame, wide = 18): Piece[] {
  const arms = { names: ["up", "down", "left", "right"], travel: 0.8 };
  return [
    ...dpad(mat, wide, wide * 0.33, 1.6, at, { gap: 0.35, travel: 0.8 }),
    ...[[0, 6], [0, -6]].map(([x, y]) => sheet("plastic-light-grey", roundRect(0.55, 3.4, 0.2, 1), at.clone().multiply(place(x, y, 1.85)), { weight: 0, only: "mesh", press: arms })),
    ...[-6, 6].map((x) => sheet("plastic-light-grey", roundRect(3.4, 0.55, 0.2, 1), at.clone().multiply(place(x, 0, 1.85)), { weight: 0, only: "mesh", press: arms })),
  ];
}

/** The lid's height and how far in from the body's side it stands. */
const lidWide = (m: Fold) => m.w - 4;

function deck(m: Fold): Piece[] {
  const on = ([x, z]: Spot, out = 0) => facing.top(x, m.base + out, z);
  const [half, back, front] = m.plate;
  const [fx, fz] = m.faces;
  const strip = "strip" in m.menu ? m.menu.strip : null;
  const plate = corners(-half, half, -front, -back, [1.2, 1.2, 4.5, 4.5], 4);
  return [
    // the plate round the lower screen, which stands a little proud of the deck, and the screen flush in it
    pushed(m.shell, plate, 0.45, 0.25, facing.top(0, m.base, 0), { weight: 0.8 }),
    sheet("hole", roundRect(m.lower[0] + 1.4, m.lower[1] + 1.4, 0.8, 2), on([0, m.lowerAt], 0.45), { weight: 0.6 }),
    sheet("front-glass", roundRect(m.lower[0], m.lower[1], 0.4, 1), on([0, m.lowerAt], 0.52), { weight: 0.5 }),
    ...circlePad(m.padRing, on(m.pad)),
    ...crossPad(m.crossMat, on(m.cross)),
    ...(m.nub ? [sheet("hole", circle(4.2, 24), on(m.nub), { weight: 0.5, lift: 0.04 }), pushed("console-mist", circle(3.5, 24), 1.5, 0.7, on(m.nub), { weight: 0.7, press: { names: ["c-up", "c-down", "c-left", "c-right"], travel: 0.4 } })] : []),
    ...(([["x", 0, -1], ["y", -1, 0], ["a", 1, 0], ["b", 0, 1]] as const).flatMap(([name, u, v], i) => faceKey(m.faceMats?.[i] ?? m.faceMat, m.letters[i], name, m.faceR, on([fx + u * m.spread, fz + v * m.spread])))),
    ...("round" in m.menu
      ? m.menu.round.flatMap((spot, i) => [
          sheet("hole", circle(2.75, 22), on(spot), { weight: 0, lift: 0.04, only: "mesh" }),
          pushed(m.faceMats ? "console-night" : m.faceMat, circle(2.4, 22), 1, 0.45, on(spot), press(["start", "select"][i], 0.5)),
          word("console-pale", ["START", "SELECT"][i], 1.7, on([spot[0] + 8.6, spot[1]], 0.05)),
        ])
      : []),
    ...(strip === null ? [] : (["select", "home", "start"] as const).flatMap((name, i) => {
      const x = [-27.2, 0, 27.2][i];
      return [
        sheet("hole", roundRect(27.2, 6.6, 0.8, 1), on([x, strip], 0.46), { weight: 0.5 }),
        pushed(m.shell, roundRect(26.4, 5.8, 0.7, 2), 0.6, 0.2, on([x, strip], 0.3), press(name, 0.5)),
        word("console-pale", name.toUpperCase(), 1.9, on([x, strip], 0.96)),
      ];
    })),
    ...(m.home
      ? [sheet("hole", roundRect(11.4, 6.2, 3.1, 6), on(m.home, 0.46), { weight: 0.4 }), pushed(m.shell, roundRect(10.4, 5.2, 2.6, 6), 0.8, 0.35, on(m.home, 0.3), press("home", 0.5))]
      : []),
    ...("deck" in m.power
      ? [sheet("hole", circle(3.9, 24), on(m.power.deck), { weight: 0.5, lift: 0.04 }), pushed(m.shell, circle(3.3, 24), 0.9, 0.4, on(m.power.deck), press("power", 0.5)), sheet("console-pale", circle(1.5, 18), on(m.power.deck, 0.92), { holes: [circle(1.05, 14)], weight: 0, press: { names: ["power"], travel: 0.5 } })]
      : []),
    // the microphone and the two lights by the front edge
    sheet("hole", circle(0.7, 10), on([half - 8, front - 2.6], 0.46), { weight: 0, only: "mesh" }),
    word("console-pale", "MIC", 1.5, on([half - 8, front - 5.6], 0.47)),
    ...[half + 7, half + 15].map((x) => sheet("console-mist", roundRect(1.3, 4, 0.6, 2), on([x, m.d / 2 - 3.4]), { weight: 0.3, lift: 0.05 })),
  ];
}

/** The two long edges and the underside of the lower half. */
function edges(m: Fold): Piece[] {
  const front = (x: number, out = 0, y = CARD_HIGH) => facing.front(x, y, m.d / 2 + out);
  const rear = (x: number, out = 0, y = CARD_HIGH + 0.8) => facing.back(x, y, -m.d / 2 - out);
  const hole = (at: Frame, w: number, h: number, r = 0.5) => sheet("hole", roundRect(w, h, r, 2), at, { weight: 0.4, lift: 0.08 });
  const slot = "front" in m.card ? front(m.card.front) : rear(m.card.back, 0, CARD_HIGH);
  const under = (x: number, z: number, out = 0) => facing.bottom(x, -out, z);
  const half = m.w / 2;
  return [
    ...own(roundRect(36, 4.2, 0.6, 2), slot, { pins: [17], weight: 0.4, lift: 0.08 }),
    sheet("hole", circle(1.8, 20), front(m.jack), { weight: 0.5, lift: 0.08 }),
    seam([...circle(2.9, 24), [2.9, 0]], 0.5, front(m.jack, 0.08), { mat: "console-grey", weight: 0.4 }),
    ...(m.pen === undefined ? [] : [hole(front(m.pen), 6.4, 5.4, 2.2), pushed(m.shell, roundRect(5.2, 4.2, 1.8, 4), 1, 0.4, front(m.pen), { weight: 0.5 })]),
    ...("front" in m.power ? [hole(front(m.power.front), 7, 4.4, 2), pushed("console-mist", roundRect(5.8, 3.4, 1.6, 4), 0.8, 0.3, front(m.power.front), press("power", 0.5))] : []),
    // behind: the socket to charge it, its two contacts, the light link and the strap's two holes
    ...own(roundRect(7.6, 4.6, 0.8, 2), rear(0), { pins: [6], weight: 0.4, lift: 0.08 }),
    ...[-6.4, 6.4].map((x) => sheet("pad-gold", roundRect(2.6, 4.2, 0.6, 2), rear(x, 0.06), { weight: 0.4 })),
    hole(rear(-24.4), 11, 3.8, 1.2),
    ...[22, 27.4].map((x) => hole(rear(x), 2.8, 2.8, 0.8)),
    // the underside: its cover, four screws and two feet
    seam([...corners(-half + 4, half - 4, -m.d / 2 + 6, m.d / 2 - 13, [6, 6, 4, 4], 4), [half - 4, m.d / 2 - 19]], 0.45, under(0, 0, 0.02), { weight: 0.5 }),
    ...[[-half * 0.65, -m.d / 2 + 13], [half * 0.65, -m.d / 2 + 13], [-half + 9, m.d / 2 - 8], [half - 9, m.d / 2 - 8]].flatMap(([x, z]) => [
      sheet("hole", circle(2.1, 14), under(x, z, 0.05), { weight: 0.5 }),
      sheet("steel", circle(1.35, 12), under(x, z, 0.12), { weight: 0 }),
    ]),
    ...[-18.5, 18.5].flatMap((x) => [sheet("rubber", circle(3, 20), under(x, -m.d / 2 + 7.5, 0.05), { weight: 0.5 }), sheet("hole", circle(1, 10), under(x, -m.d / 2 + 7.5, 0.1), { weight: 0, only: "mesh" })]),
    ...(m.volume === "base"
      ? [hole(facing.left(-half, 6, 2), 14, 2.6), pushed("console-mist", roundRect(3.6, 1.9, 0.5, 1), 1, 0.3, facing.left(-half, 6, -1), { weight: 0.4 })]
      : []),
    ...(m.second ? [] : [hole(facing.right(half, 6, -4), 9, 2.4), pushed("console-mist", roundRect(3.8, 1.8, 0.4, 1), 0.9, 0.3, facing.right(half, 6, -2), { weight: 0.4 })]),
  ];
}

/** The lower half: its body with rounded corners and edges, the shoulder keys at its back corners and the ends of the hinge. */
function lower(m: Fold): Piece[] {
  const half = m.w / 2;
  const [rr, fr] = m.round;
  const plan = corners(-half, half, -m.d / 2, m.d / 2 - 0.9, [rr, rr, fr, fr], 6);
  const ring = (y: number, by: number) => atHeight(inset(plan, by), y);
  const rh = Math.min(5.2, m.high - m.base - 4);
  const barrel = lidWide(m) * 0.4;
  return [
    solid(m.shell, skin([ring(0, 3), ring(0.5, 1.6), ring(1.6, 0.5), ring(3.2, 0), ring(m.base - 1.6, 0), ring(m.base - 0.5, 0.45), ring(m.base, 1.3)], 45), place(), { weight: 1.7, line: skin([ring(0, 0.6), ring(m.base, 0.3)], 30) }),
    ...deck(m),
    ...edges(m),
    ...[-1, 1].flatMap((s) => {
      const name = s < 0 ? "l" : "r";
      const out = half - 8.5;
      return [
        // L and R at the corners, and ZL and ZR inside them on the newer ones
        pushed(m.shoulders[0], roundRect(16, 6, 1.6, 3), 2, 0.7, facing.back(s * out, m.base - 3.4, -m.d / 2 + 1.1), press(name, 0.6)),
        ...(m.second ? [pushed(m.shoulders[0], roundRect(9, 6, 1.6, 3), 1.6, 0.6, facing.back(s * (half - 24), m.base - 3.4, -m.d / 2 + 0.7), press(`z${name}`, 0.5))] : []),
        // the knuckles of the hinge at its two ends
        rod(m.shell, rh, half - barrel - 0.6, place(s * ((half + barrel) / 2 + 0.1), m.base + 0.15, -m.hinge, 0, 0, 90), { weight: 0.8 }, 24),
      ];
    }),
  ];
}

/** The lid as it lies shut: its outside on top, and on the inside its screen, its camera, its speakers and its two sliders. */
function upper(m: Fold): Piece[] {
  const w = lidWide(m);
  const under = m.base + 0.3;
  const thick = m.high - under;
  const [z0, z1] = [-m.hinge + 4.2, -m.hinge + m.reach];
  const [rr, fr] = [1.6, m.round[1] - 1];
  const plan = corners(-w / 2, w / 2, -z1, -z0, [rr, rr, fr, fr], 6);
  const ring = (y: number, by: number) => atHeight(inset(plan, by), y);
  const inner = (x: number, up: number, out = 0) => facing.bottom(x, under - out, -m.hinge + up);
  const outer = (x: number, up: number, out = 0) => facing.top(x, m.high + out, -m.hinge + up);
  const barrel = w * 0.4;
  const rh = Math.min(5.2, m.high - m.base - 4);
  const [uw, uh] = m.upper;
  const dots = (s: number): Spot[] => (m.speaker === "five" ? [[0, 0], [-4.2, 0], [4.2, 0], [0, 4], [0, -4]] : [[0, 0], [-4.4, 1.6], [4.4, -1.6], [-1.6, 4.4], [1.6, -4.4], [3, 3.2], [-3, -3.2]]).map(([x, y]) => [x * s, y]);
  return [
    solid(m.crown ?? m.shell, skin([ring(under, 1), ring(under + 0.4, 0.3), ring(under + 1.4, 0), ring(m.high - 2.2, 0), ring(m.high - 0.7, 0.6), ring(m.high, 1.9)], 45), place(), { weight: 1.7, line: skin([ring(under, 0.4), ring(m.high, 0.7)], 30) }),
    // the middle of the hinge turns with the lid
    rod(m.shell, rh - 0.15, barrel * 2, place(0, m.base + 0.15, -m.hinge, 0, 0, 90), { weight: 0.8 }, 24),
    pushed(m.shell, roundRect(barrel * 2, 4.6, 0.6, 1), thick - 1.4, 0.5, facing.top(0, under + 0.3, -m.hinge + 3.4), { weight: 0, only: "mesh" }),
    // outside: a seam round its face, or the band of colour, and the two cameras
    ...(m.rim
      ? [sheet(m.rim, roundRect(w - 4, z1 - z0 - 4, fr - 2, 5), facing.top(0, m.high, (z0 + z1) / 2), { holes: [roundRect(w - 11, z1 - z0 - 11, fr - 5, 5)], weight: 0.7, lift: 0.04 })]
      : [seam([...roundRect(w - 6, z1 - z0 - 6, fr - 3, 5), [(w - 6) / 2, -6]], 0.4, facing.top(0, m.high, (z0 + z1) / 2), { mat: "console-grey", weight: 0.4 })]),
    ...[-1, 1].flatMap((s) => {
      if (!m.outer) return [];
      const at = outer(s * m.outer[0], m.outer[1]);
      return [sheet("steel", circle(3.1, 24), at, { holes: [circle(2.3, 20)], weight: 0.5 }), sheet("hole", circle(2.3, 20), at, { weight: 0, lift: 0.08 }), sheet("console-mist", circle(0.8, 10), at, { weight: 0, lift: 0.12, only: "mesh" })];
    }),
    // inside: the glossy surround and the screen flush in it
    sheet("plastic-gloss", roundRect(uw + 6, uh + 6, 2.4, 4), inner(0, m.upperAt, 0.04), { weight: 0.8, lift: 0.02 }),
    sheet("front-glass", roundRect(uw, uh, 0.4, 1), inner(0, m.upperAt, 0.1), { weight: 0.6 }),
    ...(m.speaker === "none" ? [] : [
      // the camera over the screen, its light and two rubber stops
      sheet("plastic-gloss", circle(2.9, 24), inner(0, m.reach - 4.2, 0.08), { weight: 0.5 }),
      sheet("console-mist", circle(1.1, 12), inner(0, m.reach - 4.2, 0.12), { weight: 0.3 }),
      sheet("hole", circle(1, 12), inner(5.6, m.reach - 4.2, 0.08), { weight: 0.3 }),
      ...[-1, 1].map((s) => pushed("rubber", circle(2, 18), 0.6, 0.25, inner(s * m.upper[0] * 0.35, m.reach - 4.2), { weight: 0.5 })),
      ...[-1, 1].flatMap((s) => dots(s).map(([x, y]) => sheet("hole", circle(0.75, 10), inner(s * (m.speakers?.[0] ?? 0) + x, (m.speakers?.[1] ?? 0) + y, 0.05), { weight: 0.3 }))),
    ]),
    ...(m.slider3d ? [
      sheet("hole", roundRect(13, 2.4, 0.8, 2), facing.right(w / 2, under + thick / 2, -m.hinge + m.upperAt - 8), { weight: 0.4, lift: 0.08 }),
      pushed("console-white", roundRect(4.4, 2.6, 0.6, 2), 1.1, 0.3, facing.right(w / 2 - 0.2, under + thick / 2, -m.hinge + m.upperAt - 6), { weight: 0.5 }),
      word("console-pale", "3D", 2.4, inner(w / 2 - 8, m.upperAt - 5, 0.05)),
      word("console-pale", "OFF", 1.6, inner(w / 2 - 8, m.upperAt - 14, 0.05)),
    ] : []),
    ...(m.volume === "lid" ? [
      sheet("hole", roundRect(13, 2.4, 0.8, 2), facing.left(-w / 2, under + thick / 2, -m.hinge + m.upperAt - 8), { weight: 0.4, lift: 0.08 }),
      pushed("console-night", roundRect(4.4, 2.6, 0.6, 2), 1.1, 0.3, facing.left(-w / 2 + 0.2, under + thick / 2, -m.hinge + m.upperAt - 6), { weight: 0.5 }),
      word("console-pale", "VOL", 1.9, inner(-w / 2 + 8, m.upperAt - 5, 0.05)),
      word("console-pale", "OFF", 1.6, inner(-w / 2 + 8, m.upperAt - 14, 0.05)),
    ] : []),
  ];
}

const foldBody = (m: Fold): Making => (_lay, state) => {
  const pieces = lower(m);
  const cover = upper(m);
  const prints: Gadget["prints"] = [{ id: "back", at: [0, -0.3, 8], turn: [90, 0, 0], w: m.w * 0.4, h: 9 }];
  if (!opens(state, "lid")) return { pieces: [...pieces, ...cover], prints };
  return { pieces, prints, doors: [doorOf(m.key, "lid", state, { pieces: cover })] };
};

export const FOLD_GADGETS: Readonly<Record<string, Making>> = Object.fromEntries(FOLDS.map((m) => [m.key, foldBody(m)]));
