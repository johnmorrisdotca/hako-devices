// The cube-shaped console of 2001 (DOL-001): 150 mm wide, 161 mm deep with its handle and 110 mm tall (the size the list already has).
// Its parts are measured on public domain photographs (Wikimedia Commons, Nintendo-GameCube-Console-FL, -BR and -FL-Open, by Evan-Amos): no view is straight on, so no outline is followed.
// The case alone comes out 140 mm deep on them, which leaves 21 mm for the handle. The back's sockets and slits are placed by eye. No name, mark or printed word on any side.
import type { DeviceState } from "../../moving.ts";
import { doorOf, type Doored, opens } from "../doors.ts";
import { filleted } from "../forms.ts";
import type { Material, Vec3 } from "../kit.ts";
import type { Lay } from "../placing.ts";
import { bar, circle, facing, type Piece, place, type Point, inset, pushed, roundRect, sheet, skin, solid, stud, turned } from "../solid.ts";
import { button } from "./controllers.ts";
import { seam, slats } from "./parts.ts";

/** The case from the back wall to the front wall, and its middle; the front plate stands 1.5 mm before it and the handle 21 mm behind. */
const [BACK, FRONT] = [-59.5, 79];
const MID = (BACK + FRONT) / 2;
/** The seam over the base, the deck under the lid, and the top. */
const [SEAM, DECK, TOP] = [23, 102.4, 108.4];
/** The three round keys on the top, [x, z]: reset and power at the front, the grey one that opens the lid at the back on the left. */
const KEYS = { reset: [-59, 57], power: [59, 57], open: [-59, -30] } as const;
/** The sockets of the four controllers across the front plate, and the middles of the two slots for memory cards under them. */
export const SOCKETS = [-48.5, -20.5, 7.5, 35.5] as const;
const SLOTS = [-34.5, 21.5] as const;

/** The lid from above, [x, z]: a square with a round bite out of three corners, where the keys are. Each bite runs round the inner side of its key, from one edge of the square to the next. */
const bite = ([cx, cz]: readonly [number, number], from: number, to: number): Point[] =>
  Array.from({ length: 10 }, (_, k): Point => {
    const a = ((from + ((to - from) * k) / 9) * Math.PI) / 180;
    return [cx + 13 * Math.cos(a), cz + 13 * Math.sin(a)];
  });
const LID: readonly Point[] = [[60, -39], [63.5, -37.5], [65, -34], ...bite(KEYS.power, -62.4, -247.4), ...bite(KEYS.reset, 67.4, -117.6), ...bite(KEYS.open, 117.6, -43.8)];
const flat = (plan: readonly Point[]): Point[] => plan.map(([x, z]): Point => [x, -z]);
const top = (x: number, z: number, y = TOP) => facing.top(x, y, z);
const front = (x: number, y: number, out = 0) => facing.front(x, y, FRONT + out);
const back = (x: number, y: number, out = 0) => facing.back(x, y, BACK - out);

/** The lid, which turns up about its back edge: a thin shell with the round black plate in its middle. */
const lid = (): Piece[] => [
  pushed("plastic-indigo", inset(flat(LID), 0.4), 2.4, 0.6, top(0, 0, TOP - 2.4), { weight: 1, crease: 180 }, 2),
  stud("console-soot", 38, 0.7, 0.3, top(0, 5.5), { weight: 0.7 }, 40),
];

/** What is under the lid: the drive's round black plate on the deck, the hub a disc lies on, and the lens in its slot. */
const drive = (): Piece[] => [
  turned("console-soot", [[45.5, DECK], [45.5, DECK + 1.2], [44.5, DECK + 1.6], [10, DECK + 1.6]], place(0, 0, 5.5), { weight: 0.7, crease: 180 }, 48, 28),
  turned("console-cinder", [[9.5, DECK + 1.6], [9.5, DECK + 2], [7.4, DECK + 2], [7.2, DECK + 3.2], [5.6, DECK + 3.4]], place(0, 0, 5.5), { weight: 0.4, crease: 180 }, 28, 14),
  stud("disc-silver", 3.4, 0.5, 0.1, top(0, 5.5, DECK + 3.4), { weight: 0.3 }, 14),
  sheet("hole", roundRect(11, 27, 2, 3), top(17, -8, DECK + 1.6).multiply(place(0, 0, 0, 0, 0, 52)), { weight: 0.3, lift: 0.06 }),
  stud("screen-glass", 2.6, 0.5, 0.2, top(14.5, -6, DECK + 1.2), { weight: 0, only: "mesh" }, 12),
];

/** The handle: a black band bowed out behind the back wall, from one side of it to the other. */
const handle = (): Piece => {
  const R = 113;
  const half = Math.asin(62 / R);
  const sections = Array.from({ length: 15 }, (_, k): Vec3[] => {
    const a = -half + (2 * half * k) / 14;
    const at = (r: number, y: number): Vec3 => [r * Math.sin(a), y, BACK + 2 + R * Math.cos(half) - r * Math.cos(a)];
    return [at(R - 2.5, 52.8), at(R - 2.5, 75.2), at(R - 1.7, 76), at(R + 1.7, 76), at(R + 2.5, 75.2), at(R + 2.5, 52.8), at(R + 1.7, 52), at(R - 1.7, 52)];
  });
  return solid("console-soot", skin(sections, 40), place(), { weight: 1, crease: 60 });
};

/** A side's grille: nine rows of eight square holes, and under it the lip that is bowed down in the middle. */
const grille = (side: 1 | -1): Piece[] => {
  const at = (side > 0 ? facing.right : facing.left)(side * 75, 59, 4.5);
  const lip: Point[] = [...Array.from({ length: 9 }, (_, k): Point => [-30 + k * 7.5, -31 + 1.2 * (1 - ((k - 4) / 4) ** 2)]), ...Array.from({ length: 9 }, (_, k): Point => [30 - k * 7.5, -31 - 5.5 * (1 - ((k - 4) / 4) ** 2)])];
  return [
    sheet("hole", roundRect(49, 58, 0.5, 1), at, { weight: 0.5, lift: 0.05 }),
    slats("plastic-indigo", 7, 6.1, 1.5, 58, 0, at, { weight: 0, group: `bars${side}`, only: "mesh" }),
    slats("plastic-indigo", 8, 6.45, 1.5, 49, 0, at.clone().multiply(place(0, 0, 0, 0, 0, 90)), { weight: 0, group: `rows${side}` }),
    pushed("plastic-indigo", lip, 1.2, 0.5, at, { weight: 0.5, crease: 180 }, 2),
  ];
};

export function gamecube(_lay?: Lay, state?: DeviceState): Doored {
  const live = opens(state, "lid");
  const body: Material = "plastic-indigo";
  const plan = (grow = 0) => roundRect(150 + 2 * grow, FRONT - BACK + 2 * grow, 3, 3).map(([x, z]): Point => [x, z + MID]);
  const ring = (points: readonly Point[], y: number): Vec3[] => points.map(([x, z]): Vec3 => [x, y, z]);
  const prints = [{ id: "front", at: [0, TOP + 0.8, 5.5] as Vec3, turn: [-90, 0, 0] as Vec3, w: 50, h: 12 }];
  const pieces: Piece[] = [
    // four feet, the base, and the case up to the deck under the lid
    ...[-1, 1].flatMap((x) => [-1, 1].map((z) => bar("console-soot", 9, 3.4, 9, 0.8, place(x * 62, 1.7, MID + z * 58), { weight: 0.4, group: "feet" }))),
    bar(body, 149, SEAM - 3.3, FRONT - BACK - 1, 2.5, place(0, (SEAM + 2.7) / 2, MID), { weight: 1.5 }),
    bar(body, 150, DECK - SEAM, FRONT - BACK, 3, place(0, (DECK + SEAM) / 2, MID), { weight: 1.6 }),
    // the rim round the lid: its outer wall, its top with the lid's opening, and the wall of the opening
    solid(body, skin([ring(plan(), DECK - 1), ring(plan(), TOP - 0.8), ring(plan(-0.8), TOP)], 40, [false, false]), place(), { weight: 1.6 }),
    sheet(body, flat(plan(-0.8)), top(0, 0), { holes: [flat(LID)], weight: 0, lift: 0 }),
    solid(body, skin([ring(LID, DECK), ring(LID, TOP)], 40, [false, false]), place(), { weight: 0, only: "mesh" }),
    ...(live ? drive() : []),
    ...(live ? [] : lid()),
    seam([...flat(LID), flat(LID)[0]], 0.5, top(0, 0, TOP + 0.03), { mat: "indigo-shade", weight: 0, only: "mesh" }),
    // the three round keys in their rings
    ...(["reset", "power", "open"] as const).flatMap((name): Piece[] => [
      seam([...circle(11.6, 32), [11.6, 0]], 0.4, top(KEYS[name][0], KEYS[name][1], TOP + 0.04), { mat: "indigo-shade", weight: 0, only: "mesh" }),
      ...button(name, 1.5, name === "open" ? "pad-grey" : body, 9, 1.3, top(KEYS[name][0], KEYS[name][1]), { dome: 0.5, edge: 0.6 }),
    ]),
    // the grey plate on the front: four sockets with the dots that number them, and two slots for memory cards, each behind its flap
    pushed("pad-grey", filleted([[-59, 24, 13], [56, 24, 3], [56, 85, 3], [-59, 85, 13]], 5), 1.5, 0.5, front(0, 0), { weight: 1, crease: 180 }, 2),
    ...SOCKETS.flatMap((x, i): Piece[] => [
      sheet("pad-ash", circle(8.7, 24), front(x, 61.5, 1.5), { weight: 0.4, lift: 0.05 }),
      sheet("hole", circle(6.5, 20), front(x, 61.5, 1.5), { weight: 0.3, lift: 0.1 }),
      ...Array.from({ length: i + 1 }, (_, k) => sheet("pad-ash", circle(0.7, 8), front(x + (k - i / 2) * 2.4, 76, 1.5), { weight: 0, lift: 0.05, only: "mesh" })),
    ]),
    ...SLOTS.flatMap((x): Piece[] => [
      sheet("pad-ash", roundRect(38, 14, 1.5, 2), front(x, 35.5, 1.5), { weight: 0.4, lift: 0.05 }),
      pushed("pad-grey", roundRect(35.5, 7.5, 0.8, 2), 0.7, 0.2, front(x, 33, 1.5), { weight: 0.3, crease: 180 }, 1),
    ]),
    ...grille(1),
    ...grille(-1),
    // the back: a darker field with a row of slits and the sockets for the picture and the power, placed by eye, and the handle over them
    sheet("indigo-shade", roundRect(118, 40, 3, 2), back(0, 34), { weight: 0.4, lift: 0.05 }),
    slats("hole", 9, 5, 2, 15, 0, back(18, 30, 0.1), { weight: 0, group: "slits" }),
    sheet("hole", roundRect(17, 9, 2, 2), back(-22, 32, 0.1), { weight: 0.3, lift: 0.05 }),
    sheet("hole", roundRect(13, 9, 2, 2), back(-41, 32, 0.1), { weight: 0.3, lift: 0.05 }),
    sheet("hole", circle(3.4, 12), back(46, 44, 0.1), { weight: 0.3, lift: 0.05 }),
    handle(),
  ];
  return live ? { pieces, doors: [doorOf("nintendo-gamecube", "lid", state, { pieces: lid(), prints })] } : { pieces, prints };
}
