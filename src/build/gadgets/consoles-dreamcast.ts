// The white console of 1998: 190 mm wide, 195.8 mm deep and 75.5 mm tall (the size the list already has).
// No photograph of it is taken straight on, so no outline is followed. Its parts are measured on public domain photographs (Wikimedia Commons, Sega-Dreamcast-Console-FL, -FR, -BL and -BR, by Evan-Amos) and on one given to the public domain that has the lid open (Dreamcast VA0 VA1, by A7N8X); the round of the lid, its tail, the width of the groove round it and the bow of the front are measured on one from above that may only be looked at. How far the lid's tail folds down the back (22 mm) is measured on -BR.
// How far the top falls towards the front is judged from how far the two round keys lean in those photographs. Nothing shows the underside: it is drawn flat, and its four feet are an estimate.
// The three-cornered window at the front of the lid is the lamp's.
import { own } from "../ports-own.ts";
import type { DeviceState } from "../../moving.ts";
import { type Doored, doorOf, opens } from "../doors.ts";
import type { Material, Vec3 } from "../kit.ts";
import type { Lay } from "../placing.ts";
import { bar, circle, facing, type Piece, type Point, place, pushed, roundRect, sheet, solid, stud, surface, turned } from "../solid.ts";
import { button } from "./controllers.ts";
import { ease, part } from "./controllers-gamecube.ts";
import { slats } from "./parts.ts";
import { printed } from "./printed.ts";

/** Half the width and half the depth. */
const [W, D] = [95, 97.9];
/** The table under the feet, the seam over the base, the top of the band across the back, the floor of the well, the ledge the lid rests on, and the top without the low dome on the lid. */
const [FOOT, SEAM, BAND, WELL, DECK, TOP] = [3, 20, 40, 61.5, 64.5, 74.8];
/** The front is bowed: 7.6 mm further out in the middle than at its ends. */
const edge = (x: number) => D - (x * x) / 946;
const turn = (a: number) => (a * Math.PI) / 180;
const arc = (cx: number, cz: number, r: number, from: number, to: number, n: number): Point[] =>
  Array.from({ length: n + 1 }, (_, k): Point => [cx + r * Math.cos(turn(from + ((to - from) * k) / n)), cz + r * Math.sin(turn(from + ((to - from) * k) / n))]);
/** Where the bowed front turns into a side, a round of 10 mm that touches both: where the round leaves the front (x), the round's middle (z), and the direction of that place from its middle. */
const BEND = Array.from({ length: 20 }).reduce((x: number) => W - 10 + (10 * x) / 473 / Math.hypot(1, x / 473), W - 8);
const BEND_Z = edge(BEND) - 10 / Math.hypot(1, BEND / 473);
const LEAVES = Math.atan2(473, BEND);
/** The case from above, [x, z], z towards the player: from the back on the right, round the front. */
const PLAN: readonly Point[] = [
  ...arc(W - 6, 6 - D, 6, -90, 0, 4),
  ...arc(W - 10, BEND_Z, 10, 0, (LEAVES * 180) / Math.PI, 6),
  ...Array.from({ length: 19 }, (_, k): Point => [76.5 - k * 8.5, edge(76.5 - k * 8.5)]),
  ...arc(10 - W, BEND_Z, 10, 180 - (LEAVES * 180) / Math.PI, 180, 6),
  ...arc(6 - W, 6 - D, 6, 180, 270, 4),
];
/** The lid: a round of 81 mm about the middle with a tail that widens to the back edge. `back` is half its width there. Round it a groove, 1.4 mm wide at the round and wider along the tail (measured on the photograph from above): `GAP` is the lid's side of that groove. */
const JOINT = -37.16;
const lidPlan = (r: number, back: number): Point[] => [[back, -D], ...arc(0, 0, r, JOINT, 180 - JOINT, 60), [-back, -D]];
const [OPENING, GAP, LID] = [lidPlan(82.6, 88.5), lidPlan(81.25, 86.05), lidPlan(81.2, 86)];
/** Half the width of the part of the lid that folds down over the back, and how far down it goes (22 mm, measured on the photograph from behind on the right). */
const [FOLD, APRON] = [61, 53.8];
/** The two round keys, [x, z], and the middles of the four sockets on the grey plate. */
const KEYS = { power: [-74.5, 74], open: [74.5, 74] } as const;
export const SOCKETS = [-49.5, -19.5, 10.5, 40.5] as const;
/** The grey plate on the front: from x, to x, its top, and how far forward its face is. */
const PLATE = [-67, 58, 38, 96.8] as const;

/** How far from the middle an outline is, along a direction. (Every outline here can be seen whole from the middle.) */
const reach = (outline: readonly Point[], a: number): number => {
  const [c, s] = [Math.cos(a), Math.sin(a)];
  let best = Number.POSITIVE_INFINITY;
  outline.forEach(([x1, z1], i) => {
    const [x2, z2] = outline[(i + 1) % outline.length];
    const across = c * (z2 - z1) - s * (x2 - x1);
    if (Math.abs(across) < 1e-9) return;
    const [far, along] = [(x1 * (z2 - z1) - z1 * (x2 - x1)) / across, (x1 * s - z1 * c) / across];
    if (far > 0 && along > -1e-7 && along < 1 + 1e-7) best = Math.min(best, far);
  });
  return best;
};
/** Whether a place is in the case's true outline from above: the bowed front, the straight sides and back, the rounds at the four corners. */
const within = (x: number, z: number): boolean => {
  const from = Math.abs(x);
  if (from > W || z < -D || z > edge(from)) return false;
  if (from > W - 6 && z < 6 - D) return Math.hypot(from - W + 6, z - 6 + D) <= 6;
  if (from > W - 10 && z > BEND_Z && Math.atan2(z - BEND_Z, from - W + 10) < LEAVES) return Math.hypot(from - W + 10, z - BEND_Z) <= 10;
  return true;
};
/** How far from the middle that outline is, along a direction: the last place still in it. (Found on the true curve and not on a row of straight pieces: the top comes down upright at its edge, so a hair's breadth short of the edge is a millimetre too high, and the edge would wave.) */
const rim = (a: number): number => {
  let [near, far] = [60, 150];
  for (let k = 0; k < 50; k++) {
    const mid = (near + far) / 2;
    if (within(mid * Math.cos(a), mid * Math.sin(a))) near = mid;
    else far = mid;
  }
  return near;
};
const angle = ([x, z]: Point) => (Math.atan2(z, x) < -Math.PI / 2 ? Math.atan2(z, x) + 2 * Math.PI : Math.atan2(z, x));
const sorted = (angles: readonly number[]) => [...angles].sort((a, b) => a - b).filter((a, i, all) => i === 0 || a - all[i - 1] > 1e-5);

/** The top falls towards the front over its last 48 mm, by 24 mm in all, and is rounded off along the sides and the back. */
const fall = (x: number, z: number) => 24 * (1 - Math.sqrt(1 - part((48 - edge(x) + z) / 48) ** 2));
const round = (from: number, r: number) => (from >= r ? 0 : r - Math.sqrt(r * r - (r - Math.max(0, from)) ** 2));
/** How much the top falls per millimetre at the keys, and the lean that gives them. */
const SLOPE = fall(74.5, 74.5) - fall(74.5, 73.5);
const LEAN = (Math.atan(SLOPE) * 180) / Math.PI;
const seat = (z: number) => TOP - fall(74.5, 74) - 1.6 - SLOPE * (z - 74);
/** The case's top: each key lies in a flat hollow that leans as the top does there. */
const roof = (x: number, z: number): number => {
  const plain = TOP - fall(x, z) - round(W - Math.abs(x), 5) - round(z + D, 2);
  const far = Math.hypot(Math.abs(x) - 74.5, z - 74);
  return far > 16.5 ? plain : plain + (seat(z) - plain) * ease(part((16.5 - far) / 6));
};
/** The lid's top: the same fall, and a dome 0.7 mm high over the disc. */
const cover = (x: number, z: number) => TOP - fall(x, z) + 0.7 * ease(part((66 - Math.hypot(x, z)) / 4)) - round(z + D, 2);
const up = (r: number, a: number, y: (x: number, z: number) => number): Vec3 => [r * Math.cos(a), y(r * Math.cos(a), r * Math.sin(a)), r * Math.sin(a)];
const flat = (plan: readonly Point[]): Point[] => plan.map(([x, z]): Point => [x, -z]);

/** The directions the case's top is made along, from one corner of the tail round the front to the other: to every corner of the opening and of the case's four rounds, closer together at the keys, and one each side of both ends of the grey plate. */
const FROM = angle([88.5, -D]);
const ROUND: readonly number[] = sorted([
  FROM,
  Math.PI - FROM,
  ...[...PLAN.filter(([x]) => Math.abs(x) > 80), ...OPENING].map(angle).filter((a) => a > FROM && a < Math.PI - FROM),
  ...[-1, 1].flatMap((side) => Array.from({ length: 13 }, (_, k) => angle([side * 74.5, 74]) + turn(k * 1.5 - 9))),
  ...[PLATE[0] - 0.05, PLATE[0] + 0.05, PLATE[1] - 0.05, PLATE[1] + 0.05].map((x) => angle([x, edge(x)])),
]);
/** The rows of the top: the inner ones at shares of the way out from the opening, the outer ones at set distances from the edge and so alongside it, closer together the nearer they are, since the top turns down there. Where the top is narrow they move up together. */
const [INNER, OUTER] = [[0, 0.15, 0.32, 0.5, 0.68, 0.85], [14, 9.5, 6, 3.8, 2.4, 1.4, 0.7, 0.3, 0.1, 0]];
/** The case above the seam: its top from the lid's opening out to the edge, the wall under that edge (which stops at the grey plate's top, and at the ledge under the lid's tail), and its underside. */
const shell = (body: Material): Piece[] => {
  const spans = ROUND.map((a) => [reach(OPENING, a), rim(a)] as const);
  const band = spans.map(([from, to]) => 14 * Math.min(1, Math.max(0, (0.85 * (to - from)) / 14)));
  const rows = [...INNER.map((s) => ROUND.map((a, i) => up(spans[i][0] + (spans[i][1] - band[i] - spans[i][0]) * s, a, roof))), ...OUTER.map((d) => ROUND.map((a, i) => up(spans[i][1] - (d * band[i]) / 14, a, roof)))];
  const edging: Vec3[] = [...rows[rows.length - 1], [-88.5, DECK, -D], [88.5, DECK, -D]];
  const foot = edging.map(([x, , z]): Vec3 => [x, z > 80 && x > PLATE[0] && x < PLATE[1] ? PLATE[2] : SEAM, z]);
  const soffit: Point[] = [...Array.from({ length: 9 }, (_, k): Point => [-42.6 + k * 10.65, edge(-42.6 + k * 10.65)]), [42.6, PLATE[3] - 1], [-42.6, PLATE[3] - 1]];
  return [
    solid(body, surface(rows, 40), place(), { weight: 1.6, crease: 50 }),
    solid(body, surface([[...edging, edging[0]], [...foot, foot[0]]], 40), place(), { weight: 1.6, crease: 50 }),
    sheet(body, edging.map(([x, , z]): Point => [x, z > 80 ? Math.min(z, PLATE[3] - 1) : z]), facing.bottom(0, SEAM, 0), { weight: 0, lift: 0, only: "mesh" }),
    sheet(body, soffit, facing.bottom(0, PLATE[2], 0), { weight: 0, lift: 0, only: "mesh" }),
  ];
};

/** The groove round the lid, half a millimetre deep, with a darker floor and a darker wall on the case's side, so that the round and the two slanting lines of the tail stay the clearest lines of the top. Under the floor the wall of the opening goes down to the ledge. */
const groove = (body: Material): Piece[] => {
  const end = angle(GAP[0]);
  const all = sorted([end, Math.PI - end, ...ROUND]);
  const floor = (x: number, z: number) => roof(x, z) - 0.5;
  const inner = all.map((a) => up(reach(GAP, a), a, floor));
  return [
    solid("pad-ash", surface([inner, all.map((a) => up(reach(OPENING, a), a, floor))], 40), place(), { weight: 0, only: "mesh" }),
    solid("pad-ash", surface([ROUND.map((a) => up(reach(OPENING, a), a, floor)), ROUND.map((a) => up(reach(OPENING, a), a, roof))], 40), place(), { weight: 0, only: "mesh" }),
    solid(body, surface([inner.map(([x, , z]): Vec3 => [x, DECK, z]), inner], 40), place(), { weight: 0.5 }),
  ];
};

/** The directions the lid is made along, all the way round. */
const ALL: readonly number[] = sorted([...Array.from({ length: 80 }, (_, k) => -Math.PI / 2 + turn(k * 4.5)), ...LID.map(angle)]);
const ring = (far: (edge: number) => number, y: (x: number, z: number) => number): Vec3[] => [...ALL, ALL[0] + 2 * Math.PI].map((a) => up(far(reach(LID, a)), a, y));
/** Rings out from the middle: the first at set distances, so that the dome keeps its round edge, the last ones spread from there to the lid's own edge. */
const rings = (y: (x: number, z: number) => number, to = 0): Vec3[][] => [...[0, 20, 41, 58, 62, 66, 74].map((r) => ring(() => r, y)), ...[1 / 3, 2 / 3, 1].map((u) => ring((far) => 74 + (far - to - 74) * u, y))];
/** A three-cornered piece that lies on a top: `wide` across where it starts, at z = `from`, and a point at z = 95. */
const wedge = (mat: Material, from: number, to: number, y: (x: number, z: number) => number): Piece => {
  const rows = Array.from({ length: 6 }, (_, j) => {
    const z = from + ((to - from) * j) / 5;
    return Array.from({ length: 5 }, (_, i): Vec3 => [(((i - 2) / 2) * 15.8 * (95 - z)) / 31, y((((i - 2) / 2) * 15.8 * (95 - z)) / 31, z) + 0.12, z]);
  });
  return solid(mat, surface([...rows].reverse(), 40), place(), { weight: 0.4 });
};
/** The lid, which turns up about its back edge: its top with the grey of the lamp's window on it, its edge, and from below a rim all round, the inside and the block that the photograph has near the hinge. */
const lid = (body: Material): Piece[] => {
  const low = () => DECK + 0.3;
  const under = (x: number, z: number) => Math.max(low(), cover(x, z) - 2);
  return [
    solid(body, surface(rings(cover), 40), place(), { weight: 1.4, crease: 50 }),
    ...printed("plastic-blue-grey", "Dreamcast", 4.2, facing.top(0, cover(0, -20), -20), { wide: 27, weight: 0.11 }),
    solid(body, surface([ring((far) => far, cover), ring((far) => far, low)], 40), place(), { weight: 1.4, crease: 50 }),
    solid(body, surface([ring((far) => far, low), ring((far) => far - 2, low), ...rings(under, 2).filter((_, i) => [0, 2, 4, 6, 9].includes(i)).reverse()], 30), place(), { weight: 0.4 }),
    wedge("pad-grey", 64, 81.8, cover),
    bar(body, 22, 1.6, 15, 0.4, place(6, cover(6, -22) - 2.8, -22), { weight: 0, only: "mesh" }),
    // the middle of the tail folds down over the back, standing a little out of it; beside the fold the lid's rim is level with the case's wall under it, so the wall reads as one up to the top
    bar(body, 2 * FOLD, TOP - 2 - APRON, 1.5, 0.4, place(0, (TOP - 2 + APRON) / 2, -D - 0.15), { weight: 0.5 }),
  ];
};

/** What is under the lid: the ledge with the round well in it, the tray a disc lies over with its two hollows for a finger, the black plate of the drive, the hub and the lens in its slot. (The hollows, the plate and the slot are placed by eye, flat on the tray.) */
const drive = (body: Material): Piece[] => {
  const hollow = (side: number): Point[] => [...arc(0, 0, 66, 90 - side * 28, 90 - side * 66, 8), ...arc(0, 0, 50, 90 - side * 62, 90 - side * 32, 6)].map(([x, z]): Point => [x, -z]);
  return [
    solid(body, surface([circle(74, 48, 0, 0), circle(72, 48, 0, 0)].map((c, k) => [...c, c[0]].map(([x, z]): Vec3 => [x, k ? WELL : DECK, -z])), 40), place(), { weight: 0.5 }),
    turned(body, [[72.2, WELL - 1], [72.2, WELL], [9, WELL]], place(), { weight: 0.5, crease: 180 }, 48, 28),
    ...[-1, 1].map((side) => sheet("unit-shade", hollow(side), facing.top(0, WELL, 0), { weight: 0.3, lift: 0.05 })),
    sheet("console-soot", flat([[-29, -3], [-16, 16], [20, 24], [58, -12], [60, -36], [40, -50], [-17, -48]]), facing.top(0, WELL, 0), { weight: 0.5, lift: 0.08 }),
    turned("console-cinder", [[14.5, WELL], [14.5, WELL + 2.6], [13.6, WELL + 3.2], [7.4, WELL + 3.2], [7.4, WELL + 6], [6.4, WELL + 7], [5, WELL + 7]], place(), { weight: 0.4, crease: 180 }, 28, 14),
    stud("disc-silver", 3.4, 0.5, 0.1, facing.top(0, WELL + 7, 0), { weight: 0.3 }, 14),
    sheet("hole", roundRect(10, 26, 2, 3), facing.top(13, WELL, -30).multiply(place(0, 0, 0, 0, 0, -22)), { weight: 0.3, lift: 0.14 }),
    stud("screen-glass", 2.6, 0.6, 0.2, facing.top(11, WELL + 0.14, -26), { weight: 0, only: "mesh" }, 12),
  ];
};

/** One socket for a controller: a hollow in the plate, the hole in it, and the tongue the plug closes round. */
const socket = (x: number): Piece[] => [
  sheet("pad-dove", circle(11.5, 28), facing.front(x, 22, PLATE[3]), { weight: 0.4, lift: 0.05 }),
  ...own([[-7, -2.6], [-4.8, -4.8], [4.8, -4.8], [7, -2.6], [7, 4.8], [-7, 4.8]], facing.front(x, 24.5, PLATE[3]), { tongue: [8, 3, 0, 0], weight: 0.3, lift: 0.1 }),
];

/** The back: the middle of the lid's tail folds over it, with the slot its hinge works in under that; the base stands a little out as a band, taller round the socket for the power cord; under the band a row of slits and the two sockets for the picture and for a cable to another machine. (Heights placed by eye on two slanted photographs.) */
const back = (body: Material): Piece[] => {
  const at = (x: number, y: number, out = 0) => facing.back(x, y, -D - out);
  return [
    sheet("hole", roundRect(2 * FOLD, 4.6, 0.5, 1), at(0, APRON - 2.4), { weight: 0.5, lift: 0.05 }),
    // the end of the groove at each back corner is closed under its floor
    ...[-1, 1].map((x) => bar(body, 2.45, TOP - 2.55 - DECK, 2, 0, place(x * 87.275, (TOP - 2.55 + DECK) / 2, 1 - D), { weight: 0, only: "mesh" })),
    bar(body, 163, BAND - SEAM + 1, 2, 0.4, place(-8.5, (BAND + SEAM - 1) / 2, -D + 0.5), { weight: 0.5 }),
    bar(body, 42, 23, 2.6, 0.4, place(-67, 37.5, -D + 0.5), { weight: 0.5 }),
    sheet("hole", roundRect(23, 13, 1, 2), at(-67, 37, 0.8), { weight: 0.4, lift: 0.05 }),
    slats("hole", 11, 5, 1.8, 9, 0, at(24.5, 13, -1.5), { weight: 0, group: "slits" }),
    ...own([[-8.4, 0], [-5.4, -4], [5.4, -4], [8.4, 0], [5.4, 4], [-5.4, 4]], at(-67, 37, 0.8), { pins: [2], deep: 4, weight: 0.3, lift: 0.1 }),
    ...own([[-10, -4.5], [10, -4.5], [12, 4.5], [-12, 4.5]], at(-30, 14, -1.5), { pins: [2], deep: 3, weight: 0.3, lift: 0.05 }),
    ...own([[-6, -4.5], [6, -4.5], [8, 4.5], [-8, 4.5]], at(-60, 14, -1.5), { pins: [1], deep: 3, weight: 0.3, lift: 0.05 }),
  ];
};

/** The modem: a block that fills the lower back of the right side and can be taken off, with the socket for the telephone line on its back. On the same side, near the front, six slits. */
const side = (body: Material): Piece[] => [
  bar(body, 22, BAND - FOOT - 0.5, 126.5, 1.5, place(W - 10.5, (BAND + FOOT + 0.5) / 2, -D + 62.75), { weight: 0.8 }),
  ...own([[-5, -3.5], [5, -3.5], [5, 3.5], [-5, 3.5]], facing.back(W - 10.5, 23, -D - 0.5), { weight: 0.4, lift: 0.05 }),
  slats("hole", 6, 5, 1.8, 24, 0, facing.right(W, 40, 66), { weight: 0, group: "vents" }),
];

export function dreamcast(_lay?: Lay, state?: DeviceState): Doored {
  const live = opens(state, "lid");
  const body: Material = "unit-white";
  const pieces: Piece[] = [
    ...shell(body),
    ...groove(body),
    // the ledge under the lid, whole while the lid cannot open; drawn where it can be seen, or the background shows between the top and the tray
    sheet(body, flat(OPENING), facing.top(0, DECK, 0), { holes: live ? [circle(74, 48)] : [], weight: 0, lift: 0, only: live ? undefined : "mesh" }),
    // a low sill along the back of that ledge, which the open lid comes up behind: its line closes the drawing there
    bar(body, 172, 3.2, 1.5, 0, place(0, DECK - 0.4, 0.75 - D), { weight: 2.4, only: live ? undefined : "mesh" }),
    ...(live ? drive(body) : lid(body)),
    // the lamp's window, in the case before the lid, and the five small studs along each side of the lid
    wedge("screen-glass", 82.6, 95, roof),
    ...[-1, 1].flatMap((x) => [-25, -13, -1, 11, 23].map((a) => bar(body, 2.3, 1, 2.3, 0.3, place(x * 89.5 * Math.cos(turn(a)), TOP, 89.5 * Math.sin(turn(a))), { weight: 0, only: "mesh" }))),
    // the two round keys, each leaning as the top does under it
    ...(["power", "open"] as const).flatMap((name) => {
      const at = facing.top(KEYS[name][0], seat(74), KEYS[name][1]).multiply(place(0, 0, 0, LEAN));
      return [
        ...button(name, 1.5, "pad-grey", 9.6, 2.6, at, { dome: 0.5, edge: 0.6 }),
        ...printed("pad-ash", name === "power" ? "POWER" : "OPEN", 3.2, at.clone().multiply(place(0, 0, 3.05)), { wide: name === "power" ? 13 : 10, press: { names: [name], travel: 1.5 } }),
      ];
    }),
    // the base, set in a little under the seam, and the four feet (an estimate: no photograph has the underside)
    pushed(body, PLAN.map(([x, z]): Point => [x * (1 - 1.5 / W), z * (1 - 1.5 / D)]), SEAM + 0.5 - FOOT, 2, facing.bottom(0, SEAM + 0.5, 0), { weight: 1.4, crease: 180 }, 2),
    ...[-1, 1].flatMap((x) => [-1, 1].map((z) => bar("pad-ash", 16, FOOT + 0.4, 8, 0.8, place(x * 66, (FOOT + 0.4) / 2, z * 80), { weight: 0.4, group: "feet" }))),
    // the grey plate with the four sockets
    bar("pad-grey", PLATE[1] - PLATE[0], PLATE[2] - 2, 12, 0.6, place((PLATE[0] + PLATE[1]) / 2, PLATE[2] / 2 + 1.5, PLATE[3] - 6), { weight: 1 }),
    ...SOCKETS.flatMap(socket),
    ...SOCKETS.flatMap((x, i) => printed("pad-ash", "ABCD"[i], 3.4, facing.front(x, 35.3, PLATE[3]))),
    ...printed("pad-ash", "SEGA", 5.6, facing.front(0, 44.4, 0), { wide: 19, weight: 0.17, on: edge }),
    ...side(body),
    ...back(body),
  ];
  return live ? { pieces, doors: [doorOf("dreamcast", "lid", state, { pieces: lid(body) })] } : { pieces };
}
