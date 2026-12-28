// Visor Deluxe, green and ice. 76.2 × 17.8 × 121.9 mm, Visor Central.
// The front follows Yuri Litvinenko's CC BY 2.0 photograph. The rear uses the
// measured proportions of the ice housing. Depths, lid travel and key travel are estimates.
import type { DeviceState } from "../../moving.ts";
import type { Doored } from "../doors.ts";
import { loadCells } from "./bays.ts";
import { box } from "../kit.ts";
import type { Lay } from "../placing.ts";
import { bar, circle, facing, type Gadget, type Piece, place, type Point, roundRect, sheet, solid, stud } from "../solid.ts";
import { flats, spot, strokes } from "./calculator-parts.ts";
import { plate } from "./flat-shell.ts";
import { buttons, cap, cells, contacts, detail, digitizer, fitted, halfDisc, pen } from "./organiser-parts.ts";
import { body, crossScrew, eased } from "./pocket-parts.ts";

const key = "visor-deluxe";
const H = 121.9;
const W = 38.1;
const back = -17.8;
const green = "visor-green";
const ice = "visor-ice";
const cheek = (y: number) => W - 4.4 * (Math.max(0, 1 - y / 29) ** 2);
const foot = Array.from({ length: 9 }, (_, i): Point => [cheek(i * 3 + 2), i * 3 + 2]);
const outline: Point[] = [
  ...foot, [W, 29], [W, H - 2], ...circle(2, 24, W - 2, H - 2).slice(1, 7),
  ...circle(2, 24, 2 - W, H - 2).slice(6, 13),
  ...foot.slice().reverse().map(([x, y]): Point => [-x, y]), [-32.6, 0.5], [-31.2, 0], [31.2, 0], [32.6, 0.5],
];

const screen = plate(-28.7, 30, 32.1, 110.6, 0.7, 2);
const wells = [-17, 19.8].map((x) => spot(x, 16.7, 24, 11.6, 5.6, 6));
const rocker = [-1, 1].map((s) => spot(1.4, 16.7 + 4 * s, 9.8, 5.4, 2.6, 4));
const power = spot(-34.2, 19.6, 5.6, 9.6, 2.6, 3);
const controls = [power, ...wells, ...rocker];

export const visorStylus = () => pen(106, 2.3, 23, "steel", "frosted", 14);

export function visorDoor(): Gadget {
  return { pieces: [
    body("frosted", plate(-27, 0, 27, 24.5, 1, 3), 0, 1.4, { back: 0.5 }, place(), { plain: true }),
    bar("console-mist", 9, 3, 1.7, 0.5, place(0, 24, 0.8), detail, 1),
    ...[-1, 1].map((s) => bar(ice, 6, 1.2, 0.8, 0.2, place(s * 15, -0.4, 0.9), detail, 1)),
  ] };
}

export function visorProtector(): Gadget {
  const grip = halfDisc(12).map(([x, y]): Point => [x, 30 + y]);
  return { pieces: [
    body("frosted", plate(-27, 0, 27, 45.8, 0.8, 2), 0, 2.4, { back: 0.4 }, place(), { plain: true }),
    sheet("console-mist", grip, facing.back(0, 0, 0), { weight: 0.5, lift: 0.13 }),
    flats("console-silver", Array.from({ length: 7 }, (_, i) => spot(0, 31 + i * 1.5, 2 * Math.sqrt(144 - (1 + i * 1.5) ** 2), 0.65)), facing.back(0, 0, -0.2), detail),
    ...[-1, 1].map((s) => bar(ice, 1.8, 42, 1.5, 0.35, place(s * 26.5, 23, 2.7), detail, 1)),
  ] };
}

/** The removable shield hooks over the foot and snaps onto the top. */
export function visorCover(): Gadget {
  return { pieces: [
    body(ice, outline, 0, 1.8, { front: 0.8 }, place(), { plain: true }),
    ...[-1, 1].flatMap((s) => [
      stud("console-mist", 1.7, 0.6, 0.2, place(29 * s, 8, 1.8), { weight: 0.45 }, 16),
      stud("console-mist", 1.7, 0.6, 0.2, place(31 * s, 114, 1.8), { weight: 0.45 }, 16),
      bar(ice, 4, 2.5, 5.5, 0.6, place(s * 25, -0.7, -2.3), detail, 1),
      bar(ice, 4, 2.5, 5.5, 0.6, place(s * 25, H + 0.7, -2.3), detail, 1),
    ]),
  ] };
}

function front(): Piece[] {
  const silver = cap("visor-silver", 2, 0.55, 4);
  const scroll = { ...silver, made: ({ y }: { y: number }, plain: boolean) => {
    const s = y > 16.7 ? 1 : -1;
    return eased(halfDisc(4.35).map(([x, v]): Point => [s * x, s * (v - 2.1)]), 0, 2, { front: plain ? 0 : 0.65 });
  } };
  const on = { ...cap("plastic-gloss", 1.7, 0.5, 3.5), made: (_: unknown, plain: boolean) => eased(halfDisc(4.1).map(([x, y]): Point => [y - 2, -x]), 0, 1.7, { front: plain ? 0 : 0.6 }) };
  const keys = buttons(place(0, 0, -0.95), [-23.2, -10.6, 13.4, 26.1].map((x) => [x, 16.7]), 8.25, silver, [
    { name: "up", x: 1.4, y: 20.3, w: 8.7, h: 4.35, kind: "scroll" },
    { name: "down", x: 1.4, y: 13.1, w: 8.7, h: 4.35, kind: "scroll" },
    { name: "power", x: -34.2, y: 19.6, w: 4.1, h: 8.2, kind: "power" },
  ], { scroll, power: on });
  return [
    body(green, outline, -6.9, 0, { front: 1.6, holes: [screen, ...controls], steps: 4 }, place(), { line: eased(outline, -6.9, 0, { holes: [screen] }), plain: true, weight: 0.55 }),
    body("console-aqua", outline, -8.3, -6.9, { }, place(), detail),
    ...controls.map((well) => sheet("frosted-teal", well, place(0, 0, -1.05), detail)),
    ...digitizer(place(1.7, 30, -0.6), 60.8, 20.3, "visor-lcd", "visor-pad"),
    ...keys,
    ...[-1, 1].map((s) => strokes("console-aqua", Array.from({ length: 28 }, (_, i) => [[s * 36.5, 31.3 + i * 2.9], [s * (s < 0 ? 29.5 : 32.7), 31.3 + i * 2.9]]), 0.35, place(0, 0, 0.45), { only: "drawing", tint: true })),
    sheet("console-green", circle(0.85, 12), place(-34, 19.6, 0.8), { ...detail, press: { names: ["power"], travel: 0.5 } }),
    sheet("hole", circle(0.7, 12), place(-29, 5.6, 0.08), detail),
    ...[-1, 1].flatMap((s) => [
      ...Array.from({ length: 55 }, (_, i) => solid(green, box(s < 0 ? 8 : 5, 0.56, 0.55), place(s * (s < 0 ? 33.1 : 34.8), 31.3 + i * 1.45, 0.02), detail)),
      sheet("console-aqua", circle(1.7, 16), place(s * 31, 117.9, -1), detail),
      sheet("console-lagoon", circle(2.2, 18), place(s * 31, 117.9, -1.1), detail),
    ]),
  ];
}

function rear(): Piece[] {
  const battery = plate(-27.3, 4.8, 27.3, 29.8, 1, 2);
  const bay = plate(-27.3, 75.7, 27.3, H);
  // The rails run right out to the top end. Cut the two mouths out of the edge
  // itself so neither crosses the rounded rim of the case.
  const rim: Point[] = [
    ...outline.slice(0, 11), ...circle(2, 24, W - 2, H - 2).slice(1, 5),
    [36.6, H], [36.6, 15], [30.6, 15], [30.6, H],
    [27.3, H], [27.3, 75.7], [-27.3, 75.7], [-27.3, H],
    ...outline.slice(17),
  ];
  return [
    body(ice, rim, back, -8.3, { back: 1.2, square: ([, y]) => y > 74, holes: [battery] }, place(), { line: eased(outline, back, -6.9), plain: true, weight: 0.7 }),
    ...cells(0, 17.3, -9, 54.6, 25),
    sheet("case-silver", roundRect(54, 34, 1.5, 3), facing.back(0, 55, back), detail),
    sheet("console-slate", bay, facing.back(0, 0, -9.2), detail),
    sheet("case-ink", plate(-27.3, 75.7, 27.3, 76.2), facing.back(0, 0, back), detail),
    ...[-1, 1].map((s) => body("console-mist", spot(s * 26.2, 98, 1.2, 43, 0.4, 1), -15, -9.2, {}, place(), detail)),
    sheet("console-slate", plate(-36.6, 15, -30.6, H), facing.back(0, 0, -9.2), detail),
    body("case-ink", plate(-21, 75.8, 21, 79, 0.4, 1), -14, -9.1, {}, place(), detail),
    flats("gold", Array.from({ length: 32 }, (_, i) => spot((i - 15.5) * 1.2, 77.5, 0.45, 2)), facing.back(0, 0, -14.1), detail),
    sheet("console-slate", circle(0.8, 14), facing.back(-33, 54, back), detail),
    sheet("case-ink", roundRect(3.5, 3, 0.5, 2), facing.back(0, 39, back), detail),
    ...[-1, 1].flatMap((s) => [
      ...crossScrew(facing.back(s * 30, 12, back)),
      ...crossScrew(facing.back(s * 22, 118, -9.2)),
      ...Array.from({ length: 30 }, (_, i) => solid(ice, box(3.2, 0.62, 0.45), place(s * 29, 77 + i * 1.45, back), detail)),
    ]),
    sheet("black-glass", roundRect(4, 14, 0.6, 2), facing.left(-W, 102, -14.6), { weight: 0.4 }),
    ...contacts(facing.bottom(0, 0, -10.6), 8, 2.75, 5.3),
  ];
}

export function visorDeluxe(_lay?: Lay, state?: DeviceState): Doored {
  const model: Doored = { pieces: [...front(), ...rear()] };
  fitted(model, place(33.6, 16, -12.9), visorStylus(), "stylus", state);
  fitted(model, place(0, 5, -17.8), visorDoor(), "battery", state, key);
  loadCells(model, key, state);
  fitted(model, place(0, 76, -17.8), visorProtector(), "springboard", state, key);
  return model;
}
