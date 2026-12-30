// The cube-shaped console of 2001 (DOL-001): 150 mm wide, 161 mm deep with its handle and 110 mm tall (the size the list already has).
// Its parts are measured on public domain photographs (Wikimedia Commons, Nintendo-GameCube-Console-FL, -BR and -FL-Open, by Evan-Amos): no view is straight on, so no outline is followed.
// The case alone comes out 140 mm deep on them, which leaves 21 mm for the handle. The underside is measured on a fourth one (Nintendo-GameCube-Console-Bottom-FR). The back's sockets and slits are placed by eye.
import { own } from "../ports-own.ts";
import * as THREE from "three";
import type { DeviceState } from "../../moving.ts";
import { type Doored, doorOf, opens } from "../doors.ts";
import { filleted } from "../forms.ts";
import type { Material, Vec3 } from "../kit.ts";
import type { Lay } from "../placing.ts";
import { bar, circle, facing, inset, type Piece, type Point, place, pushed, roundRect, sheet, skin, softNormals, solid, stud, turned } from "../solid.ts";
import { button } from "./controllers.ts";
import { seam, slats } from "./parts.ts";
import { printed } from "./printed.ts";

/** The case from the back wall to the front wall, and its middle; the front plate stands 1.5 mm before it and the handle 21 mm behind. */
const [BACK, FRONT] = [-59.5, 79];
const MID = (BACK + FRONT) / 2;
/** The seam over the base, the floor of the well under the lid (about 20 mm under the top: an estimate from the photograph of the open lid), the ledge the lid's rim rests on, and the top. */
const [SEAM, WELL, DECK, TOP] = [23, 88.4, 102.4, 108.4];
/** The round well of the drive, from above: 44 mm about the hub. */
const ROUND: readonly Point[] = circle(44, 40, 0, 5.5);
/** The three round keys on the top, [x, z]: reset and power at the front, the grey one that opens the lid at the back on the left. */
const KEYS = { reset: [-59, 57], power: [59, 57], open: [-59, -30] } as const;
/** The sockets of the four controllers across the front plate, and the middles of the two slots for memory cards under them. */
export const SOCKETS = [-48.5, -20.5, 7.5, 35.5] as const;
const SLOTS = [-34.5, 21.5] as const;

/** The lid from above, [x, z]: a square with a round bite out of three corners, where the keys are. Each bite runs round the inner side of its key, from one edge of the square to the next. */
const bite = ([cx, cz]: readonly [number, number], from: number, to: number, r = 13): Point[] =>
  Array.from({ length: 10 }, (_, k): Point => {
    const a = ((from + ((to - from) * k) / 9) * Math.PI) / 180;
    return [cx + r * Math.cos(a), cz + r * Math.sin(a)];
  });
const LID: readonly Point[] = [[60, -39], [63.5, -37.5], [65, -34], ...bite(KEYS.power, -62.4, -247.4), ...bite(KEYS.reset, 67.4, -117.6), ...bite(KEYS.open, 117.6, -43.8)];
const flat = (plan: readonly Point[]): Point[] => plan.map(([x, z]): Point => [x, -z]);
const top = (x: number, z: number, y = TOP) => facing.top(x, y, z);
const front = (x: number, y: number, out = 0) => facing.front(x, y, FRONT + out);
const back = (x: number, y: number, out = 0) => facing.back(x, y, BACK - out);

const ring = (points: readonly Point[], y: number): Vec3[] => points.map(([x, z]): Vec3 => [x, y, z]);
/** Faces from one closed outline to the next, all turned the same way, `inward` or not. (A skin left open is turned by the sign of its volume, which comes out wrong for a wall this far from the table: one then looks through it from the side it should be seen from.) */
const faces = (rings: readonly (readonly Vec3[])[], inward: boolean, smooth = 40): THREE.BufferGeometry => {
  const out: number[] = [];
  for (let s = 0; s + 1 < rings.length; s++)
    rings[s].forEach((a, k) => {
      const [b, c, d] = [rings[s][(k + 1) % rings[s].length], rings[s + 1][(k + 1) % rings[s].length], rings[s + 1][k]];
      out.push(...(inward ? [a, b, c, a, c, d] : [a, c, b, a, d, c]).flat());
    });
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(out, 3));
  return softNormals(g, (smooth * Math.PI) / 180);
};

/** The lid, which turns up about its back edge: a plate with the round black one in its middle, a rim that goes down into the opening all round, and inside it the round clamp that holds the disc, a ring round it and a blank plate where the warnings are. */
const lid = (): Piece[] => {
  const outer = flat(inset(flat(LID), 0.4));
  // the rim's inner wall, 2 mm in: each bite is the same circle 2 mm larger, between the places where it meets the edges moved in (moved in point by point, or made smaller about the middle, it crosses the outer wall at the bites' corners)
  const inner: Point[] = [[59.2, -37], [62.1, -36.1], [63, -33.2], ...bite(KEYS.power, -74.5, -221.8, 15), ...bite(KEYS.reset, 41.8, -105.5, 15), ...bite(KEYS.open, 105.5, -27.8, 15)];
  return [
    pushed("plastic-indigo", inset(flat(LID), 0.4), 2.4, 0.6, top(0, 0, TOP - 2.4), { weight: 1, crease: 180 }, 2),
    solid("plastic-indigo", faces([ring(outer, TOP - 2.4), ring(outer, DECK + 0.4), ring(inner, DECK + 0.4), ring(inner, TOP - 2.4)], true), place(), { weight: 0.5 }),
    stud("console-soot", 38, 0.7, 0.3, top(0, 5.5), { weight: 0.7 }, 40),
    ...printed("pad-grey", "NINTENDO", 2.7, top(0, 3, TOP + 0.7), { wide: 37 }),
    ...printed("console-white", "GAMECUBE", 3.8, top(0, 7.4, TOP + 0.7), { wide: 37, weight: 0.18 }),
    ...printed("glass-purple", "POWER", 2.4, top(-41.5, -30), { wide: 13, turn: -55 }),
    ...printed("glass-purple", "RESET", 2.4, top(-47, 45), { wide: 14, turn: -45 }),
    ...printed("glass-purple", "OPEN", 2.4, top(47, 45), { wide: 11, turn: 45 }),
    turned("plastic-indigo", [[5, TOP - 4], [5, TOP - 6.4], [13, TOP - 6.4], [15, TOP - 5.2], [15, TOP - 2.4]], place(0, 0, 5.5), { weight: 0.5, crease: 180 }, 28, 14),
    stud("disc-silver", 5, 0.4, 0.1, facing.bottom(0, TOP - 4, 5.5), { weight: 0, only: "mesh" }, 14),
    turned("plastic-indigo", [[40, TOP - 2.4], [40, TOP - 4], [42, TOP - 4], [42, TOP - 2.4]], place(0, 0, 5.5), { weight: 0, only: "mesh" }, 40),
    sheet("pad-ash", roundRect(34, 11, 1, 2), facing.bottom(-28, TOP - 2.4, -29), { weight: 0, lift: 0.05, only: "mesh" }),
  ];
};

/** What is under the lid: the ledge with the round well in it, and down in the well the drive's black plate, the hub a disc lies on, and the lens in its slot. */
const drive = (): Piece[] => [
  sheet("plastic-indigo", flat(LID), top(0, 0, DECK), { holes: [flat(ROUND)], weight: 0.5, lift: 0 }),
  solid("plastic-indigo", faces([ring(ROUND, DECK), ring(ROUND, WELL)], false), place(), { weight: 0 }),
  turned("console-soot", [[43, WELL], [43, WELL + 1.2], [42, WELL + 1.6], [10, WELL + 1.6]], place(0, 0, 5.5), { weight: 0.7, crease: 180 }, 48, 28),
  turned("console-cinder", [[9.5, WELL + 1.6], [9.5, WELL + 4], [7.4, WELL + 4.6], [7.2, WELL + 6.6], [5.6, WELL + 7]], place(0, 0, 5.5), { weight: 0.4, crease: 180 }, 28, 14),
  stud("disc-silver", 3.4, 0.5, 0.1, top(0, 5.5, WELL + 7), { weight: 0.3 }, 14),
  sheet("hole", roundRect(11, 27, 2, 3), top(17, -8, WELL + 1.6).multiply(place(0, 0, 0, 0, 0, 52)), { weight: 0.3, lift: 0.06 }),
  stud("screen-glass", 2.6, 0.5, 0.2, top(14.5, -6, WELL + 1.2), { weight: 0, only: "mesh" }, 12),
];

/** The handle: a black band bowed out behind the back wall, standing clear of it on a block at each end. */
const handle = (): Piece[] => {
  const R = 144.3;
  const half = Math.asin(62 / R);
  const sections = Array.from({ length: 15 }, (_, k): Vec3[] => {
    const a = -half + (2 * half * k) / 14;
    const at = (r: number, y: number): Vec3 => [r * Math.sin(a), y, BACK - 4.5 + R * Math.cos(half) - r * Math.cos(a)];
    return [at(R - 2.5, 52.8), at(R - 2.5, 75.2), at(R - 1.7, 76), at(R + 1.7, 76), at(R + 2.5, 75.2), at(R + 2.5, 52.8), at(R + 1.7, 52), at(R - 1.7, 52)];
  });
  return [solid("console-soot", skin(sections, 40), place(), { weight: 1, crease: 60 }), ...[-1, 1].map((side) => bar("plastic-indigo", 8, 20, 6, 1, place(side * 61, 64, BACK - 2.4), { weight: 0.5 }))];
};

/** The underside, as the photograph of it has it: three doors over the ports, each with a hollow for a finger, a round hollow near each corner, the blank plate and the blank sticker where the words are, and three small holes. In the mesh only: no drawing looks from below. */
const under = (): Piece[] => {
  const at = (x: number, z: number, out = 0) => facing.bottom(x, 3 - out, z);
  const more = { weight: 0, only: "mesh" } as const;
  const door = (x: number, z: number, w: number, d: number, [fx, fz]: Point): Piece[] => [
    pushed("plastic-indigo", roundRect(w, d, 2.5, 3), 0.8, 0.3, at(x, z), { ...more, crease: 180 }, 1),
    sheet("indigo-shade", circle(7, 16).filter(([, y]) => y >= -0.01), at(fx, fz, -0.8), { ...more, lift: 0.05 }),
  ];
  return [
    ...door(42, -19, 52, 62, [61, -19]),
    ...door(24, 57, 70, 34, [4, 66]),
    ...door(-51, 36, 36, 40, [-42, 24]),
    ...[-1, 1].flatMap((x) => [71, -52].flatMap((z) => [sheet("indigo-shade", circle(5.5, 20), at(x * 66, z), { ...more, lift: 0.05 }), sheet("hole", circle(2.2, 10), at(x * 66, z), { ...more, lift: 0.1 })])),
    sheet("plug-grey", roundRect(64, 48, 1.5, 2), at(-26, -14), { ...more, lift: 0.05 }),
    sheet("pad-ash", roundRect(44, 11, 0.5, 1), at(-19, -47), { ...more, lift: 0.05 }),
    ...([[70, 14], [-60, -26], [-66, 56]] as const).map(([x, z]) => sheet("hole", circle(1.6, 8), at(x, z), { ...more, lift: 0.05 })),
  ];
};

/** A side's grille: nine rows of eight square holes, under it the ledge that is bowed down in the middle and stands out of the side, and on the base the edges of two panels (placed by eye on two slanted photographs). */
const grille = (side: 1 | -1): Piece[] => {
  const at = (side > 0 ? facing.right : facing.left)(side * 75, 59, 4.5);
  const lip: Point[] = [...Array.from({ length: 9 }, (_, k): Point => [-30 + k * 7.5, -31 + 1.2 * (1 - ((k - 4) / 4) ** 2)]), ...Array.from({ length: 9 }, (_, k): Point => [30 - k * 7.5, -31 - 5.5 * (1 - ((k - 4) / 4) ** 2)])];
  return [
    sheet("hole", roundRect(49, 58, 0.5, 1), at, { weight: 0.5, lift: 0.05 }),
    slats("plastic-indigo", 7, 6.1, 1.5, 58, 0, at, { weight: 0, group: `bars${side}`, only: "mesh" }),
    slats("plastic-indigo", 8, 6.45, 1.5, 49, 0, at.clone().multiply(place(0, 0, 0, 0, 0, 90)), { weight: 0, group: `rows${side}` }),
    pushed("plastic-indigo", lip, 2.4, 0.8, at, { weight: 0.5, crease: 180 }, 2),
    ...([[-13, 5, 8, 22], [-64, -27, 4, 14]] as const).map(([from, to, low, high]) => seam([[from, low], [from, high], [to, high], [to, low]], 0.4, (side > 0 ? facing.right : facing.left)(side * 74.5, 0, 4.5), { mat: "indigo-shade", weight: 0, only: "mesh" })),
  ];
};

export function gamecube(_lay?: Lay, state?: DeviceState): Doored {
  const live = opens(state, "lid");
  const body: Material = "plastic-indigo";
  const plan = (grow = 0) => roundRect(150 + 2 * grow, FRONT - BACK + 2 * grow, 3, 3).map(([x, z]): Point => [x, z + MID]);
  const floor = live ? WELL : DECK;
  const prints = [{ id: "front", at: [0, TOP + 0.8, 5.5] as Vec3, turn: [-90, 0, 0] as Vec3, w: 50, h: 12 }];
  const pieces: Piece[] = [
    // two black feet under the front edge and two of the body's own under the back, the base, and the case up to the ledge under the lid, or to the floor of the well when the lid can open
    ...[-1, 1].flatMap((x) => [bar("console-soot", 10, 3.4, 12, 0.8, place(x * 49, 1.7, FRONT - 7), { weight: 0.4, group: "feet" }), bar(body, 12, 3.4, 8, 0.8, place(x * 42, 1.7, BACK + 6), { weight: 0.4, group: "feet" })]),
    bar(body, 149, SEAM - 3.3, FRONT - BACK - 1, 2.5, place(0, (SEAM + 2.7) / 2, MID), { weight: 1.5 }),
    ...under(),
    bar(body, 150, floor - SEAM, FRONT - BACK, 3, place(0, (floor + SEAM) / 2, MID), { weight: 1.6 }),
    // the rim round the lid: its outer wall, its top with the lid's opening, and the wall of the opening
    solid(body, skin([ring(plan(), floor - 1), ring(plan(), TOP - 0.8), ring(plan(-0.8), TOP)], 40, [false, false]), place(), { weight: 1.6 }),
    sheet(body, flat(plan(-0.8)), top(0, 0), { holes: [flat(LID), ...Object.values(KEYS).map(([x, z]) => circle(9.35, 28, x, -z))], weight: 0, lift: 0, only: "mesh" }),
    sheet(body, flat(plan(-0.8)), top(0, 0), { holes: [flat(LID)], weight: 0, lift: 0, only: "drawing" }),
    solid(body, faces([ring(LID, TOP), ring(LID, DECK)], false), place(), { weight: 0, only: live ? undefined : "mesh" }),
    ...(live ? drive() : []),
    ...(live ? [] : lid()),
    ...printed("indigo-shade", "Nintendo", 3.2, top(34, -51), { wide: 27, weight: 0.16 }),
    seam([...flat(LID), flat(LID)[0]], 0.5, top(0, 0, TOP + 0.03), { mat: "indigo-shade", weight: 0, only: "mesh" }),
    // the three round keys in their rings
    ...(["reset", "power", "open"] as const).flatMap((name): Piece[] => [
      seam([...circle(11.6, 32), [11.6, 0]], 0.4, top(KEYS[name][0], KEYS[name][1], TOP + 0.04), { mat: "indigo-shade", weight: 0, only: "mesh" }),
      // each stands in a well of its own, 2 mm deep, and goes down into it
      turned("hole", [[10.4, TOP - 2.6], [10.4, TOP - 0.1], [9.35, TOP - 0.1], [9.35, TOP - 2]], place(KEYS[name][0], 0, KEYS[name][1]), { weight: 0, only: "mesh" }, 28),
      ...button(name, 1.5, name === "open" ? "pad-grey" : body, 9, 1.3, top(KEYS[name][0], KEYS[name][1]), { dome: 0.5, edge: 0.6 }).slice(1),
    ]),
    // the grey plate on the front: four sockets with the dots that number them, and two slots for memory cards, each behind its flap
    pushed("pad-grey", filleted([[-59, 24, 13], [56, 24, 3], [56, 85, 3], [-59, 85, 13]], 5), 1.5, 0.5, front(0, 0), { weight: 1, crease: 180 }, 2),
    ...SOCKETS.flatMap((x, i): Piece[] => [
      sheet("pad-ash", circle(8.7, 24), front(x, 61.5, 1.5), { weight: 0.4, lift: 0.05 }),
      ...own(circle(6.5, 20), front(x, 61.5, 1.5), { pins: [3, 3], weight: 0.3, lift: 0.1 }),
      ...Array.from({ length: i + 1 }, (_, k) => sheet("pad-ash", circle(0.7, 8), front(x + (k - i / 2) * 2.4, 76, 1.5), { weight: 0, lift: 0.05, only: "mesh" })),
    ]),
    ...SLOTS.flatMap((x, i): Piece[] => [
      sheet("pad-ash", roundRect(38, 14, 1.5, 2), front(x, 35.5, 1.5), { weight: 0.4, lift: 0.05 }),
      pushed("pad-grey", roundRect(35.5, 7.5, 0.8, 2), 0.7, 0.2, front(x, 33, 1.5), { weight: 0.3, crease: 180 }, 1),
      ...printed("pad-ash", i === 0 ? "SLOT A" : "SLOT B", 1.8, front(x, 26.3, 1.5), { wide: 11 }),
    ]),
    ...grille(1),
    ...grille(-1),
    // the back: a raised frame round its upper part, and on the base a row of slits and the three sockets (two for the picture, one for the power), placed by eye; the handle stands behind them
    ...[27, 98].map((y) => bar(body, 137, 3, 1.6, 0.4, place(0, y, BACK - 0.8), { weight: 0.4 })),
    ...[-1, 1].map((x) => bar(body, 3, 74, 1.6, 0.4, place(x * 67, 62.5, BACK - 0.8), { weight: 0.4 })),
    slats("hole", 9, 3, 1.4, 14, 0, back(-50, 13, -0.4), { weight: 0, group: "slits" }),
    ...own(roundRect(17, 9, 2, 2), back(-27, 14, -0.4), { pins: [6], weight: 0.3, lift: 0.05 }),
    ...own(roundRect(15, 9, 2, 2), back(-7, 14, -0.4), { pins: [6], weight: 0.3, lift: 0.05 }),
    ...own(circle(3.4, 12), back(16, 14, -0.4), { pins: [2], weight: 0.3, lift: 0.05 }),
    ...handle(),
  ];
  return live ? { pieces, doors: [doorOf("nintendo-gamecube", "lid", state, { pieces: lid(), prints })] } : { pieces, prints };
}
