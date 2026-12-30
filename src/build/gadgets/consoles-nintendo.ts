// Home consoles with rounded cases whose tops slope to the front. Places are read off photographs of all four corners, set against each machine's own published size.
import { port } from "../ports.ts";
import { own } from "../ports-own.ts";
import type { Vec3 } from "../kit.ts";
import { atDepth, atHeight, bar, circle, facing, type Gadget, inset, moveAll, type Piece, place, type Point, pushed, roundRect, sheet, skin, type Solid, solid, stud, surface } from "../solid.ts";
import { type DeviceState, openOf } from "../../moving.ts";
import { doorOf, type Doored, opens } from "../doors.ts";
import type { Lay } from "../placing.ts";
import { fascia } from "./cartridge-shell.ts";
import { seam, usbSocket } from "./parts.ts";
import { printed } from "./printed.ts";

/**
 * Japan's 16-bit console: 200 by 242 by 72 mm. A grey case that bulges round its sides and falls towards the front, a paler lid with a darker panel let into it, a sliding switch, a wide eject key and
 * a square reset key, two round-ended sockets in front and a row of vents over the back edge.
 */
export function superFamicom(_lay?: Lay, state?: DeviceState): Doored {
  const plan = roundRect(200, 242, 20, 6);
  // the lid falls 30 mm from back to front
  const lid = (z: number) => 52.6 - z * 0.133;
  const low = (z: number) => 8 - z * 0.045;
  const level = (t: number, by: number): Vec3[] => inset(plan, by).map(([x, away]) => [x, low(-away) + t * (lid(-away) - low(-away)), -away]);
  // how far in the wall stands, from its foot up
  const WALL: readonly Point[] = [[0, 4], [0.05, 1.8], [0.2, 0.5], [0.42, 0], [0.62, 0.5], [0.8, 2.2], [0.93, 5], [1, 9]];
  const inAt = (t: number) => {
    const i = Math.max(1, WALL.findIndex(([u]) => t <= u));
    const [[t0, a], [t1, b]] = [WALL[i - 1], WALL[i]];
    return a + ((b - a) * (t - t0)) / (t1 - t0);
  };
  const SLOPE = (Math.atan(0.133) * 180) / Math.PI;
  const deck = (x: number, z: number, out = 0) => place(x, lid(z) + 2.4 + out, z, -90 + SLOPE, 0, 0);
  const raised = (by: number, up: number): Vec3[] => inset(plan, by).map(([x, away]) => [x, lid(-away) + up, -away]);
  const front = (x: number, y: number, out = 0) => facing.front(x, y, 121 + out);
  const socket = (side: 1 | -1) => {
    const [w, h] = [37, 11.4];
    const r = h / 2;
    const end = Array.from({ length: 9 }, (_, k): Point => [side * (w / 2 - r + r * Math.sin((Math.PI * k) / 8)), -r * Math.cos((Math.PI * k) / 8)]);
    const hole: Point[] = [...end, [-side * (w / 2), r], [-side * (w / 2), -r]];
    const at = front(side * 33, 21, 0.7);
    return [
      ...own(side > 0 ? hole : [...hole].reverse(), at, { pins: [7], weight: 0.7 }),
    ];
  };
  const vent = (x: number) => {
    const ts = [0.34, 0.42, 0.62, 0.8, 0.93, 0.985];
    return surface([x - 1.5, x + 1.5].map((u) => ts.map((t): Vec3 => [u, low(-121) + t * (lid(-121) - low(-121)) + 0.15, -121 + inAt(t) - 0.2])), 60);
  };
  const back = (x: number, y: number, out = 0) => facing.back(x, y, -120.8 - out);
  // the door over the slot: a strip hinged along its back edge, which a cartridge pushes down against the back wall of the well under it. The case, the lid and the panel are open round the well
  const live = opens(state, "door");
  const SLOT = { w: 137.6, z: -18.2, d: 21.4, deep: 27 };
  const mouth = (z: number): Point[] => roundRect(SLOT.w, SLOT.d, 2.4, 3).map(([x, y]) => [x, y + z - SLOT.z]);
  const well = (): Solid[] => {
    const down = Math.min(1, openOf(state, "door"));
    return [
      sheet("console-silver", inset(plan, 11).map(([x, y]): Point => [x, y * 1.009]), deck(0, 0), { holes: [roundRect(SLOT.w + 6, SLOT.d + 6, 2, 1).map(([x, y]) => [x, y - SLOT.z])], lift: 0, only: "mesh" }),
      sheet("console-stone", roundRect(164, 156, 9, 4), deck(0, -2.5), { holes: [mouth(-2.5)], lift: 0.3, only: "mesh" }),
      // the walls of the well
      ...fascia("plastic-char", mouth(-2.5), [mouth(-2.5)], SLOT.deep).slice(1).map((piece) => ({ ...piece, at: deck(0, -2.5, 0.3) })),
      sheet("console-stone", roundRect(164, 156, 9, 4), deck(0, -2.5), { weight: 0.9, lift: 0.3, only: "drawing" }),
      sheet("hole", mouth(SLOT.z), deck(0, SLOT.z, 0.36), { weight: 0.8, only: "drawing" }),
      sheet("hole", mouth(SLOT.z), deck(0, SLOT.z, 0.3 - SLOT.deep), { only: "mesh" }),
      bar("bezel", 98, 9, 8, 0.6, deck(0, SLOT.z, 0.3 - SLOT.deep).multiply(place(0, 0, 4)), { only: "mesh" }),
      // pushed down, the door is seen as the upper part of the back wall
      ...(down > 0.5 ? [sheet("console-slate", roundRect(SLOT.w - 5, 5, 0.6, 1), deck(0, SLOT.z - SLOT.d / 2 + 3.4, 0.42), { weight: 0.4, only: "drawing" })] : []),
    ];
  };
  const warning = (z: number, out: number, lift: number) => printed("console-white", "USE CASSETTE WITH SUPER FAMICOM MARK ONLY", 1.9, deck(0, z, out).multiply(place(0, 3.5, lift)), { wide: 89 });
  const flap = (): Piece[] => moveAll(place(0, 2, 0), [
    pushed("console-slate", mouth(SLOT.z).map(([x, y]): Point => [x * 0.996, y * 0.976]), 1.6, 0.4, deck(0, SLOT.z, -1.1), { weight: 0.8, ...(openOf(state, "door") > 0.5 ? { only: "mesh" } : {}) }, 1),
    ...warning(SLOT.z, -1.1, 1.6),
    ...[-57.6, 57.6].map((x) => seam([[x, -7], [x, 7]], 1, deck(0, SLOT.z, 0.5), openOf(state, "door") > 0.5 ? { only: "mesh" } : {})),
  ]);
  return {
    ...(live ? { doors: [doorOf("super-famicom", "door", state, { pieces: flap() })] } : {}),
    pieces: moveAll(place(0, 2, 0), [
      solid("console-mist", skin([atHeight(roundRect(176, 222, 16, 4), 0), atHeight(roundRect(178, 224, 16, 4), 18)], 30), place(), { weight: 1 }),
      solid("console-mist", skin(WALL.map(([t, by]) => level(t, by)), 50, [true, !live]), place(), { weight: 1.8, line: skin(WALL.filter((_, i) => i !== 1 && i !== 4).map(([t, by]) => level(t, by)), 50), crease: 60 }),
      solid("console-silver", skin([raised(8.6, -0.6), raised(8, 0.8), raised(8.4, 1.7), raised(9.6, 2.2), raised(11, 2.4)], 40, [!live, !live]), place(), { weight: 1, line: skin([raised(8, -0.6), raised(8, 2.4)], 40) }),
      ...[-71, 71].flatMap((x) => [seam([[x, -112], [x, -76]], 0.5, deck(0, 0)), seam([[x, 80], [x, 112]], 0.5, deck(0, 0))]),
      // the panel, the two doors over the cartridge, the keys
      ...(live ? well() : [
        sheet("console-stone", roundRect(164, 156, 9, 4), deck(0, -2.5), { weight: 0.9, lift: 0.3 }),
        sheet("console-slate", roundRect(137, 17, 4.6, 4), deck(0, -16, 0.4), { weight: 0.8 }),
        ...warning(-16, 0.4, 0.06),
        seam([[-66, 0], [66, 0]], 0.5, deck(0, -16, 0.5), { only: "mesh" }),
        ...[-57.6, 57.6].map((x) => seam([[x, -6], [x, 6]], 1, deck(0, -16, 0.5))),
      ]),
      sheet("console-silver", roundRect(34, 25, 5, 4), deck(-52, 46.5, 0.35), { weight: 0.7 }),
      sheet("console-key", roundRect(30, 21, 3.4, 4), deck(-52, 46.5, 0.45), { weight: 0.5 }),
      sheet("hole", roundRect(28, 7, 1, 1), deck(-52, 41, 0.52), { weight: 0 }),
      ...[0, 1, 2].map((i) => solid("console-key", skin([atDepth(roundRect(25, 3.2 - i * 0.2, 0.6, 1), 0), atDepth(roundRect(24.4, 1.6, 0.6, 1), 3.4)], 24), deck(-52, 40 + i * 2.7, 0.5), { weight: 0.5, plain: true })),
      sheet("console-silver", roundRect(34, 25, 5, 4), deck(52, 46.5, 0.35), { weight: 0.7 }),
      solid("console-key", skin([atDepth(roundRect(29, 20, 3.4, 4), 0), atDepth(roundRect(29, 20, 3.4, 4), 0.7), atDepth(roundRect(27.4, 18.4, 3, 4), 1.2)], 40), deck(52, 46.5, 0.4), { weight: 0.6, plain: true }),
      sheet("hole", roundRect(62.6, 27.4, 5.4, 4), deck(0, 51, 0.36), { weight: 0 }),
      solid("console-lead", skin([atDepth(roundRect(61, 26, 5, 4), 0), atDepth(roundRect(61, 26, 5, 4), 2.2), atDepth(roundRect(58, 23, 5, 4), 3.8), atDepth(roundRect(50, 15, 4, 4), 4.6)], 50), deck(0, 51, 0.3), { weight: 0.9, line: skin([atDepth(roundRect(61, 26, 5, 4), 0), atDepth(roundRect(61, 26, 5, 4), 2.2), atDepth(roundRect(56, 21, 5, 4), 4.4)], 30) }),
      sheet("led-red", roundRect(7, 2.6, 0.9, 2), deck(59, 98, 0.1), { weight: 0.5 }),
      ...printed("pad-grey", "ON", 1.9, deck(-76, 42, 0.3), { wide: 4 }),
      ...printed("pad-grey", "OFF", 1.9, deck(-76, 46, 0.3), { wide: 6 }),
      ...printed("console-white", "POWER", 3, deck(-52, 53, 0.51), { wide: 17, weight: 0.15 }),
      ...printed("console-white", "RESET", 3, deck(52, 46.5, 0.4).multiply(place(0, -5, 1.2)), { wide: 16, weight: 0.15 }),
      ...printed("console-white", "EJECT", 3.2, deck(0, 51, 0.3).multiply(place(0, -4.5, 4.6)), { wide: 15 }),
      ...printed("pad-dove", "POWER", 1.9, deck(59, 91), { wide: 11 }),
      ...printed("plastic-charcoal", "Nintendo", 6.9, deck(-44, 90), { wide: 43, weight: 0.17 }),
      ...printed("plastic-charcoal", "SUPER FAMICOM", 4.5, deck(-33, 98), { wide: 65, weight: 0.16 }),
      // the front: a round-ended plate with the two sockets
      pushed("console-mist", roundRect(146, 27, 13.4, 6), 2.6, 0.8, front(0, 21, -2), { weight: 0.8, plain: true }),
      ...socket(-1),
      ...socket(1),
      ...printed("console-grey", "1", 4.7, front(-63, 21, 0.6)),
      ...printed("console-grey", "2", 4.7, front(63, 21, 0.6)),
      // the back: vents that run over the edge, and the bay with the sockets
      ...Array.from({ length: 20 }, (_, i) => solid("hole", vent((i - 9.5) * 6.7), place(), { weight: 0, group: "vents" })),
      sheet("console-stone", roundRect(82, 10, 1, 1), back(-38, 19), { weight: 0.6 }),
      ...own(roundRect(21, 5.4, 0.6, 1), back(-12, 19), { pins: [12], weight: 0.5, lift: 0.12 }),
      ...port("rca", back(-40, 19)),
      sheet("hole", roundRect(9, 3.4, 0.4, 1), back(-55, 19), { weight: 0.5, lift: 0.12 }),
      ...port("barrel", back(-70, 19)),
      ...[[-74, 96], [74, 96], [-74, -96], [74, -96]].map(([x, z]) => stud("rubber", 7, 2, 0.4, facing.bottom(x, 0, z), { only: "mesh" })),
      // the underside: the door of the expansion socket
      sheet("hole", roundRect(92, 24, 2, 2), facing.bottom(0, 0, -30), { weight: 0, only: "mesh" }),
      sheet("console-mist", roundRect(90, 22, 2, 2), facing.bottom(0, 0, -30), { weight: 0, lift: 0.1, only: "mesh" }),
    ]),
    prints: [{ id: "front", at: [-42, lid(97) + 4.6, 97], turn: [-90 + SLOPE, 0, 0], w: 50, h: 16 }],
  };
}

/**
 * The slim white console of 2006, upright in its grey stand, which leans it back by 11.5 degrees: a body 42 mm wide, 157 tall and 197 deep, the disc slot down the right half of its front, its keys and
 * the card's door wrapped round the left edge.
 */
export function wii(): Gadget {
  const [w, H, L] = [21, 157, 197];
  const LEAN = 11.5;
  const lean = Math.tan((LEAN * Math.PI) / 180);
  const body = place(0, 48.5, 106, -LEAN);
  const front = (x: number, y: number, out = 0) => body.clone().multiply(facing.front(x, y, out));
  const back = (x: number, y: number, out = 0) => body.clone().multiply(facing.back(x, y, -L - out));
  const right = (z: number, y: number) => body.clone().multiply(facing.right(w, y, z));
  const left = (z: number, y: number) => body.clone().multiply(facing.left(-w, y, z));
  // the stand's outline at a height, leaning as the body does
  const [FOOT, NOTCH, RIM] = [2, 21, 45];
  const shift = (y: number) => 106 + 12 - (y - FOOT) * lean;
  const ring = (points: readonly Point[], y: number, dy = 0): Vec3[] => points.map(([x, away]) => [x, y + dy, shift(y) - away]);
  const DEEP = 205;
  const foot = (by: number): Point[] => roundRect(58 - 2 * by, DEEP - 2 * by, 1.4, 2).map(([x, a]) => [x, a + DEEP / 2]);
  // the walls above the notch, open at the back
  const walls = (by: number): Point[] => [[29 - by, by], [29 - by, DEEP - by], [23 + by, DEEP - by], [23 + by, 5 + by], [-23 - by, 5 + by], [-23 - by, DEEP - by], [-29 + by, DEEP - by], [-29 + by, by]];
  const plate = (x0: number, x1: number, high: number, y: number, more = {}) => solid("console-white", skin([atDepth(roundRect(x1 - x0, high, 0.8, 2), 0), atDepth(roundRect(x1 - x0, high, 0.8, 2), 0.5), atDepth(roundRect(x1 - x0 - 0.8, high - 0.8, 0.6, 2), 0.9)], 40), front((x0 + x1) / 2, y), { weight: 0.6, plain: true, ...more });
  const gap = (x0: number, x1: number, high: number, y: number) => sheet("hole", roundRect(x1 - x0 + 0.9, high + 0.9, 1, 2), front((x0 + x1) / 2, y), { weight: 0, lift: 0.08, only: "mesh" });
  // drawn, the body ends where the stand hides it
  const cut = (z: number, low: number): Vec3[] => [[w, low, z], [w, H / 2, z], [-w, H / 2, z], [-w, low, z]];
  return {
    pieces: [
      // the clear round plate the stand clips on, then the stand: its back wall is cut low for the sockets
      stud("clear", 70, 1.8, 0.5, place(0, 0, 42, -90), { weight: 0.7 }, 64),
      solid("console-slate", skin([ring(foot(0.8), FOOT), ring(foot(0), FOOT, 1), ring(foot(0), NOTCH)], 30), place(), { weight: 1.2, line: skin([ring(foot(0), FOOT), ring(foot(0), RIM)]) }),
      solid("console-slate", skin([ring(walls(0), NOTCH), ring(walls(0), RIM - 0.8), ring(walls(0.6), RIM)], 30), place(), { only: "mesh" }),
      solid("plastic-black", skin([ring(foot(0).map(([x, a]): Point => [x * 0.8, a * 0.96 + 5]), NOTCH), ring(foot(0).map(([x, a]): Point => [x * 0.8, a * 0.96 + 5]), NOTCH, 0.3)]), place(), { only: "mesh" }),
      sheet("hole", roundRect(46, 6, 0, 1), place(0, RIM, shift(RIM) - 8, -90), { weight: 0, only: "drawing" }),
      ...[-20, 20].flatMap((x) => [14, 190].map((a) => stud("rubber", 6, 2, 0.4, facing.bottom(x, FOOT, 118 - a), { weight: 0, only: "mesh" }))),
      solid("console-white", skin([atDepth(roundRect(2 * w, H, 1.6, 3), -L), atDepth(roundRect(2 * w, H, 1.6, 3), -0.8), atDepth(roundRect(2 * w - 1.6, H - 1.6, 1, 3), 0)], 30), body.clone().multiply(place(0, H / 2, 0)), {
        weight: 1.6,
        line: skin([cut(-L, 37 - H / 2), cut(0, -3 - H / 2)]),
      }),
      // the front: a long slot in a shallow groove, keys and a door that begin at the left edge
      seam([[-19.4, 1], [-19.4, 156]], 0.3, front(0, 0), { weight: 0.4 }),
      sheet("console-silver", roundRect(11, 134, 5.4, 6), front(10.2, 78.5), { weight: 0.6 }),
      sheet("hole", roundRect(6.6, 130, 3.2, 6), front(10.6, 78.5), { weight: 0.5, lift: 0.12 }),
      ...([[-20.5, -7.4, 7, 139.5], [-20.5, -7.8, 6.4, 125], [-20.5, -7.6, 61, 79], [-20.5, -8, 6.6, 16.2]] as const).flatMap(([a, b, high, y]) => [gap(a, b, high, y), plate(a, b, high, y)]),
      sheet("led-power", circle(0.9, 12), front(-18.6, 139.5, 0.9), { weight: 0 }),
      ...printed("plastic-grey", "POWER", 1.7, front(-13.5, 133.8), { wide: 8.5 }),
      ...printed("plastic-grey", "RESET", 1.7, front(-13.5, 119.8), { wide: 7.3 }),
      ...printed("plastic-grey", "EJECT", 1.7, front(-13.5, 21.8), { wide: 7.3 }),
      ...printed("plastic-grey", "Wii", 5.2, front(0, 7), { wide: 12, weight: 0.17 }),
      // the sides: a panel let into each, and the doors along the top's edge
      seam([[10, 1], [10, 156]], 0.4, right(0, 0), { weight: 0.5 }),
      seam([[10, 152.5], [192, 152.5], [192, 38]], 0.4, right(0, 0), { weight: 0.4 }),
      ...printed("pad-ash", "ATI", 3.6, right(-22, 144), { wide: 8 }),
      ...printed("pad-grey", "Nintendo", 2.8, right(-173, 142), { wide: 20 }),
      seam([[-10, 0.5], [-10, 156]], 0.4, left(0, 0), { weight: 0.4 }),
      seam([[-10, 152.5], [-190, 152.5], [-190, 0.5]], 0.4, left(0, 0), { weight: 0.4 }),
      ...[-60, -150].map((z) => sheet("console-silver", roundRect(18, 1.6, 0.6, 1), right(z, 153.4), { weight: 0 })),
      seam([[14.5, 0], [14.5, L]], 0.4, body.clone().multiply(facing.top(0, H, 0)), { weight: 0.4 }),
      // the back: two sockets on end, a square grille, the red and black sockets, the mains
      ...[-13, -4].flatMap((x) => usbSocket(back(x, 128.6).multiply(place(0, 0, 0, 0, 0, 90)))),
      ...Array.from({ length: 5 }, (_, i) => Array.from({ length: 5 }, (_, j) => sheet("hole", roundRect(5.4, 5.4, 0, 1), back((i - 2) * 7, 81.4 + (j - 2) * 7), { weight: 0.3 }))).flat(),
      sheet("lid-red", [[-3.2, -4.4], [3.2, -4.4], [3.2, 4.4], [-1.4, 4.4], [-3.2, 2.6]], back(2.3, 41), { weight: 0.5 }),
      ...own(roundRect(3, 4.6, 0.3, 1), back(2.8, 41), { pins: [2], weight: 0, lift: 0.12 }),
      ...own([[-5.4, -9], [-2.6, -12], [5.4, -12], [5.4, 12], [-2.6, 12], [-5.4, 9]], back(-13, 41), { pins: [2], weight: 0.5 }),
      ...own([[-7.5, -2.4], [-4.8, -5.2], [7.5, -5.2], [7.5, 5.2], [-4.8, 5.2], [-7.5, 2.4]], back(-10.4, 17), { pins: [6], weight: 0.5 }),
    ],
    prints: [{ id: "side", at: [w + 0.2, 130, 0], turn: [0, 90, 0], w: 110, h: 30 }],
  };
}
