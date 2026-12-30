// Pocket cassette players, standing up with their face on z = 0 and their back behind it. The door is a part of its own, and in the bay behind it are the two hubs a cassette turns on.
import { printed } from "./printed.ts";
import { port } from "../ports.ts";
import type { DeviceState } from "../../moving.ts";
import { doorOf, type Doored, opens } from "../doors.ts";
import { filleted } from "../forms.ts";
import type { Material } from "../kit.ts";
import type { Lay } from "../placing.ts";
import { bar, circle, dots, facing, grid, type Piece, place, type Point, pushed, roundRect, sheet, solid, type Solid, stud, turned } from "../solid.ts";
import { flats, spot, words } from "./calculator-parts.ts";
import { plate } from "./flat-shell.ts";
import { seam, slats } from "./parts.ts";
import { body, crossScrew, onLeft, onRight, upright } from "./pocket-parts.ts";
import { earphones } from "../bore.ts";

type Frame = ReturnType<typeof place>;
const mesh = { weight: 0, only: "mesh" } as const;

/** A hub on the floor of the bay, on the frame of its place there: its foot and its cone, with the three white fins that hold the cassette's teeth. */
const spindle = (at: Frame, foot: Material, cone: Material, high: number): Piece[] => {
  const up = at.clone().multiply(place(0, 0, 0, 90, 0, 0));
  return [
    turned(foot, [[5, 0], [5, 1.2], [4.4, 1.6], [3.4, 1.6]], up, { weight: 0.5, crease: 180, plain: true }, 32, 14),
    turned(cone, [[3.3, 1.5], [3.3, high - 3.4], [2.9, high - 2.6], [1.3, high - 0.2], [0.8, high]], up, { weight: 0.5, crease: 180, plain: true }, 24, 12),
    ...[90, 210, 330].map((turn) => bar("plastic-white", 0.5, 2, 0.5, 0, at.clone().multiply(place(0, 0, high - 1.5, 0, 0, turn - 90)).multiply(place(0, 1.75, 0.35, -52, 0, 0)), { weight: 0, only: "mesh" })),
  ];
};

/** A metal key with a face of small raised points, standing out of a side: `w` along the side, `h` up it. */
const checkered = (name: string, w: number, h: number, high: number, at: Frame): Solid[] => {
  const press = { names: [name], travel: 2.2 };
  const cap: Point[] = [[0, -h / 2], [high, -h / 2], [high, h / 2 - 2], [high - 0.9, h / 2], [0, h / 2]];
  const [across, up] = [Math.round(w / 0.85), Math.round((h - 2.4) / 0.85)];
  const face = at.clone().multiply(place(0, -1, high));
  return [
    // its side view runs along the side it stands on
    solid("player-key", body("player-key", cap.map(([u, v]): Point => [u, v]), -w / 2, w / 2, { front: 0.4, back: 0.4 }, place()).mesh.rotateY(-Math.PI / 2), at, { weight: 0.6, press, line: body("player-key", cap, -w / 2, w / 2).mesh.rotateY(-Math.PI / 2) }),
    slats("player-key-shade", across, 0.85, 0.22, h - 2.6, 0, face, { ...mesh, press, lift: 0.03 }),
    slats("player-key-shade", up, 0.85, 0.22, w - 0.8, 0, face.clone().multiply(place(0, 0, 0, 0, 0, 90)), { ...mesh, press, lift: 0.03 }),
  ];
};

/** The first pocket player of 1979: 89 by 28 by 136 mm with its keys. The front and the right side follow photographs; the other sides are placed from pictures that were looked at only. */
export function tpsL2(_lay?: Lay, state?: DeviceState): Doored {
  const live = opens(state, "door");
  // the left and the right side, the line where the blue meets the silver, the height, the depth, and the gap over the door
  const [L, J, R, H, D, SEAM] = [-42.5, 26.5, 42.5, 133.5, 28, 112.8];
  const [FLOOR, WELL, LIP] = [-12.6, -14.8, -6];
  const front = (x: number, y: number, out = 0) => facing.front(x, y, out);
  const back = (x: number, y: number, out = 0) => facing.back(x, y, -D - out);
  const top = (x: number, z: number, out = 0) => facing.top(x, H + out, z);
  const side = (y: number, z: number, x: number = R) => onRight(x, y, z);
  const [HX, HY] = [-10.5, 55.5];

  const atJoint = ([x]: Point) => x > J - 0.01;
  const blue = plate(L, 0, J, H, [0, 0, 1.6, 1.6], 4);
  const walls: Point[] = [[J, 0], [J, 1.4], [L + 1.4, 1.4], [L + 1.4, SEAM - 1.2], [J, SEAM - 1.2], [J, H], ...plate(L, 0, J, H, [0, 0, 1.6, 1.6], 4).slice(2)];
  // the black floor, with the room for the heads cut out of it
  const floor: Point[] = [[J, 1.4], [J, HY - 37], [11, HY - 35], [8.6, HY - 32], [8.6, HY + 32], [11, HY + 35], [J, HY + 37], [J, SEAM - 1.2], [L + 1.4, SEAM - 1.2], [L + 1.4, 1.4]];

  const window = plate(-27.4, 24.2, 0, 92.3, 2.6, 4);
  const pane = plate(-26.6, 25, -0.8, 91.5, 2, 4);
  const DOOR = SEAM - 0.4;
  const doorEdge = plate(L, 0, J - 0.3, DOOR, [0, 0, 0, 1.6], 4);
  const shut = ([x, y]: Point) => x > J - 0.4 || y > DOOR - 0.01;
  const arrow: Point[] = [[7, 49.8], [12.2, 49.8], [12.2, 59.9], [15.6, 59.9], [9.6, 66.8], [3.6, 59.9], [7, 59.9]];
  const door: Piece[] = [
    body("player-blue", doorEdge, -1.6, 0, { holes: [window], front: 1.2, square: shut }, place(), { weight: 1 }),
    body("player-blue", plate(L, 0, L + 1.2, DOOR, [0, 0, 0, 0.6], 2), LIP, -1.6, {}, place(), { weight: 0.5 }),
    body("player-blue", plate(L + 1.2, 0, J - 0.3, 1.2, 0), LIP, -1.6, {}, place(), { weight: 0.5 }),
    // the frame of the window, the dark pane in it, and the inside of the door
    body("player-bay", window, -1.7, -0.5, { holes: [pane] }, place(), { weight: 0, crease: 180 }),
    sheet("player-smoke", pane, front(0, 0, -0.9), { lift: 0, weight: 0.5 }),
    sheet("player-smoke", pane.map(([x, y]): Point => [-x, y]).reverse(), facing.back(0, 0, -0.95), { ...mesh, lift: 0 }),
    sheet("player-bay", plate(-J + 1, 2, -L - 2, DOOR - 1, 1, 2), facing.back(0, 0, -1.6), { ...mesh, lift: 0.04, holes: [window.map(([x, y]): Point => [-x, y]).reverse()] }),
    seam([...arrow, arrow[0], arrow[1]], 0.5, front(0, 0), { mat: "disc-silver", weight: 0, tint: true }),
  ];
  const bay: Piece[] = [
    body("player-bay", floor, WELL, FLOOR, {}, place(), { weight: 0, crease: 180 }),
    sheet("player-bay-rib", plate(L + 3, 4, 7, SEAM - 4, 2, 2), front(0, 0, FLOOR), { ...mesh, lift: 0.02 }),
    // the plate that heads and pins stand on, the head, the rubber roller and the pins
    sheet("disc-dusk", [[J, HY - 36.8], [J, HY + 36.8], [9, HY + 31.8], [9, HY - 31.8]], front(0, 0, WELL), { weight: 0.4, lift: 0.1 }),
    bar("disc-silver", 5, 13, 8, 0.6, place(J - 1.4, HY, WELL + 4.2), { weight: 0.4 }),
    turned("rubber", [[5.6, 0], [5.6, 7], [5, 7.4], [1, 7.4]], place(J + 1.2, HY + 24, WELL, 90, 0, 0), mesh, 24, 16),
    ...([[20.8, 24, 1], [19, 14, 1.3], [19, -14, 1.3]] as const).map(([x, y, r]) => turned("disc-silver", [[r * 2, 0], [r * 2, 1], [r, 1.2], [r, 7], [0.2, 9]], place(x, HY + y, WELL, 90, 0, 0), { weight: 0.3, crease: 180, plain: true }, 14, 8)),
    ...spindle(front(HX, HY + 21.25, FLOOR), "player-brass", "plastic-black", 9.4),
    ...spindle(front(HX, HY - 21.25, FLOOR), "player-brass", "plastic-black", 9.4),
    seam([...spot(HX, HY, 21, 29, 1.6), spot(HX, HY, 21, 29, 1.6)[0]], 0.4, front(0, 0, FLOOR), { mat: "hole", ...mesh }),
    pushed("plastic-white", spot(HX, HY, 15.4, 24.6, 1.6), 0.4, 0.1, front(0, 0, FLOOR), { weight: 0.4 }),
    // the two flaps and the brass spring that hold the cassette against the hinge
    ...[[73.4, 20], [42.4, 21]].map(([y, h]) => bar("player-bay", 0.9, h, 7, 0.2, place(L + 2, y, FLOOR + 3.4), { weight: 0.4 })),
    bar("player-brass", 0.9, 8.6, 6.4, 0.2, place(L + 2.1, 58, FLOOR + 3.2), { weight: 0.4 }),
    ...[[-31, 14], [-31, 98], [3, HY + 42]].flatMap(([x, y]) => crossScrew(front(x, y, FLOOR), 1.5)),
    sheet("player-bay", plate(WELL, 1.4, -0.3, SEAM - 1.2, 0), onLeft(J - 0.05, 0, 0), { ...mesh, lift: 0 }),
    sheet("player-bay", plate(7, HY - 38, J, HY + 38, 0), front(0, 0, WELL), { ...mesh, lift: 0.05 }),
  ];

  // the silver side: a strip along the front, and behind it a block that stands out, and gives way at its upper end to the three keys
  const low = filleted([[J, -D, 0], [R + 1, -D, 1.2], [R + 1, -11.4, 0.3], [R, -11.4, 0], [R, 0, 1.2], [J, 0, 0]], 3);
  const high = filleted([[J, -D, 0], [R - 2.7, -D, 1], [R - 2.7, -14.2, 0], [R + 0.8, -14.2, 0.3], [R + 0.8, -11.4, 0.3], [R, -11.4, 0], [R, 0, 1.2], [J, 0, 0]], 3);
  const joint = ([x]: Point) => x < J + 0.01;
  const BAY = 85;
  const slider = (z: number): Piece[] => [
    bar("player-silver", 3.9, 19, 2.6, 0.5, side(H - 72.5, z, R + 0.4), { weight: 0.4 }),
    slats("player-silver-shade", 15, 0.95, 0.4, 3.7, 0, side(H - 72.5, z, R + 1.7).multiply(place(0, 0, 0, 0, 0, 90)), { ...mesh, lift: 0.03 }),
  ];
  const say = (word: string, x: number, y: number, h = 1.7) => ({ word, high: h, thick: 0.26, ink: "calc-print" as const, x, y, fine: true });
  const silver: Piece[] = [
    upright("player-silver", low, 0, BAY, { back: 1, square: joint, ends: [true, true] }),
    upright("player-silver", high, BAY, H, { front: 1, square: joint, ends: [false, true] }),
    // the slope the block ends in
    solid("player-silver", body("player-silver", [[R - 2.7, BAY], [R + 1, BAY], [R - 2.7, BAY + 2.4]], 14.3, D - 0.6).mesh.scale(1, 1, -1), place(), { weight: 0.3, only: "drawing" }),
    body("player-silver", [[R - 2.8, BAY - 0.2], [R + 1, BAY - 0.2], [R - 2.7, BAY + 2.4]], 0.6 - D, -14.3, {}, place(), { ...mesh }),
    stud("player-silver", 1.6, 0.25, 0.1, front(30.1, 49.3), { weight: 0.4 }, 18),
    seam([...circle(1.8, 18), circle(1.8, 18)[0]], 0.25, front(30.1, 49.3), mesh),
    // the holes over the microphone
    pushed("player-key", spot(6, H - 8.4, 8.2, 8.4, 0.8), 0.3, 0.1, onRight(R, 0, 0), { weight: 0.4 }),
    dots("hole", 0.48, grid(5, 5, 1.5, 1.5), side(H - 8.4, -6, R + 0.32)),
    // the long key that stops and opens it, in its hollow
    sheet("hole", spot(6.9, H - 29.7, 8, 27.2, 0.6), onRight(R, 0, 0), { weight: 0.4 }),
    ...[
      pushed("player-key", spot(0, 0, 4.6, 25, 0.5), 3.3, 0.5, side(H - 29.7, -8.6), { weight: 0.6, press: { names: ["stop"], travel: 2 } }),
      slats("player-key-shade", 5, 0.8, 0.2, 24, 0, side(H - 29.7, -8.6, R + 3.3), { ...mesh, lift: 0.03, press: { names: ["stop"], travel: 2 } }),
      sheet("hole", roundRect(1.4, 1.5, 0.2, 1), side(H - 29.7, -8.6, R + 3.3), { ...mesh, lift: 0.06, press: { names: ["stop"], travel: 2 } }),
    ],
    ...([["forward", 8, 6], ["rewind", 18.9, 5.8], ["play", 37.4, 17]] as const).flatMap(([name, y, h]) => [sheet("hole", spot(21, H - y, 9.8, h + 1.2, 0.5), onRight(R - 2.7, 0, 0), { weight: 0.4 }), ...checkered(name, 8.6, h, 5.6, side(H - y, -21, R - 2.7))]),
    flats("calc-print", ([[7, 1], [8.7, 1], [18.2, -1], [19.9, -1], [36.6, 1]] as const).map(([y, s]): Point[] => (s > 0 ? [[-0.7, -0.75], [0.7, -0.75], [0, 0.75]] : [[0.7, 0.75], [-0.7, 0.75], [0, -0.75]]).map(([u, v]): Point => [u + 12.8, v + H - y])), onRight(R + 0.8, 0, 0), { only: "mesh", lift: 0.03 }),
    // the window with the two sliders for the volume, and its scale
    sheet("player-silver-shade", spot(19.6, H - 72.7, 9.8, 41, 0.4), onRight(R + 1, 0, 0), { weight: 0.5 }),
    flats("hole", Array.from({ length: 10 }, (_, i) => spot(i % 2 ? 21.9 : 17.3, H - 53.6 - Math.floor(i / 2) * 2, 3, 0.35)), onRight(R + 1, 0, 0), { only: "mesh", lift: 0.09 }),
    seam([[19.6, H - 92.8], [19.6, H - 52.6]], 0.35, onRight(R + 1.1, 0, 0), mesh),
    ...slider(-17.3),
    ...slider(-21.9),
    flats("calc-print", [13, 25.9].flatMap((z) => Array.from({ length: 9 }, (_, i) => spot(z, H - 55.2 - i * 2, 0.35, 0.35))), onRight(R + 1, 0, 0), { only: "mesh", lift: 0.03 }),
    ...words([say("10", 12.9, H - 53.2, 1.2), say("0", 12.9, H - 73.4, 1.2), say("10", 26, H - 53.2, 1.2), say("0", 26, H - 73.4, 1.2), say("VOLUME", 19.6, H - 98), say("LEFT", 16.4, H - 95.2, 1.3), say("RIGHT", 23, H - 95.2, 1.3)], onRight(R + 1, 0, 0).multiply(place(0, 0, 0.04))),
    ...words([say("MIC", 6, H - 14.3, 1.4), say("STOP", 7, H - 46.6), say("EJECT", 7, H - 49.4)], onRight(R, 0, 0).multiply(place(0, 0, 0.04))),
    // the socket for the power
    ...port("barrel", side(H - 120.5, -21.2, R + 1)),
  ];

  const orange = { names: ["talk"], travel: 1.2 };
  const upper: Piece[] = [
    pushed("player-orange", roundRect(12.2, 8.4, 0.9, 1), 1.3, 0, top(-17.2, -8), { weight: 0.5, press: orange }),
    pushed("player-orange", roundRect(11, 7.2, 0.8, 3), 2.5, 0.6, top(-17.2, -8), { weight: 0.7, press: orange }),
    ...[5.6, 17.6].flatMap((x): Piece[] => {
      const at = top(x, -7.6);
      return [stud("player-green", 4.6, 0.25, 0.1, at, { weight: 0.5 }, 28), turned("player-key", [[3.4, 0.2], [3.4, 0.6], [2.9, 0.8], [2, 0.8]], at.clone().multiply(place(0, 0, 0, 90, 0, 0)), { weight: 0.4, crease: 180 }, 24, 16), earphones(sheet("hole", circle(1.85, 16), at, { weight: 0, lift: 0.86 }))];
    }),
    stud("led-ruby", 1.1, 0.4, 0.2, top(20, -22.2), { weight: 0.3 }, 14),
    sheet("plastic-white", spot(-7.4, 18, 11, 3.2, 0.6), top(0, 0), { only: "mesh", weight: 0, lift: 0.03 }),
    ...words([{ ...say("HOT LINE", -7.4, 18, 1.5), narrow: 0.8 }], top(0, 0, 0.05)),
    ...words([{ ...say("A", 5.6, 14, 1.8), ink: "calc-print-white" as const }, { ...say("B", 17.6, 14, 1.8), ink: "calc-print-white" as const }], top(0, 0, 0.03)),
  ];

  // behind: a line under the top, fine ribs down one edge, the door of the cells with its catch; on the left a ribbed plate with the switch for the tone, and the hinge
  const BACKX = -L;
  const behind: Piece[] = [
    seam([[-J, H - 6.6], [BACKX, H - 6.6]], 0.45, back(0, 0), mesh),
    ...[0, 1, 2, 3, 4].map((i) => seam([[BACKX - 2.4 - i * 1.7, H - 6.8], [BACKX - 2.4 - i * 1.7, 8]], 0.3, back(0, 0), { ...mesh, mat: "player-blue-shade" })),
    seam([[-13.4, 0.8], [-13.4, 31.4], [-12.8, 32], [BACKX, 32]], 0.5, back(0, 0), mesh),
    bar("player-bay", 11.7, 7.6, 0.8, 0.2, back(12.4, 36).multiply(place(0, 0, -0.1)), mesh),
    slats("player-bay-rib", 5, 0.9, 0.35, 10, 0, back(12.4, 37.4, 0.32).multiply(place(0, 0, 0, 0, 0, 90)), { ...mesh, lift: 0.03 }),
    ...[H - 15.5, 27].flatMap((y) => crossScrew(back(-23.4, y))),
    slats("player-blue-shade", 1, 1, 14.2, H - 11, 0, onLeft(L, H / 2, -14.4), { ...mesh, lift: 0.02 }),
    slats("player-blue", 17, 0.84, 0.36, H - 11.4, 0, onLeft(L, H / 2, -14.4), { ...mesh, lift: 0.04 }),
    ...[H - 14.9, H - 31.6, H - 110].flatMap((y) => crossScrew(onLeft(L - 0.03, y, -14.3), 1.3)),
    pushed("player-blue-shade", roundRect(11, 22, 0.4, 1), 0.12, 0.02, onLeft(L, H - 81, -16.6), mesh),
    sheet("hole", roundRect(3, 17.6, 0.3, 1), onLeft(L - 0.12, H - 81.4, -19.2), { ...mesh, lift: 0.03 }),
    bar("player-bay-rib", 2.2, 11, 1, 0.2, onLeft(L - 0.2, H - 80, -19.2), mesh),
    ...[SEAM - 5, SEAM - 17.6, 14, 1.8].map((y) => seam([[LIP, y], [LIP - 1.8, y]].map(([z, v]): Point => [z, v]), 0.3, onLeft(L, 0, 0), mesh)),
  ];
  const pieces: Piece[] = [
    body("player-blue", blue, -D, WELL, { back: 1.3, square: atJoint }, place(), { weight: 1.6 }),
    body("player-blue", walls, WELL, LIP, {}, place(), { weight: 1 }),
    ...bay,
    body("player-blue", plate(L, SEAM, J, H, [0, 0, 1.6, 0], 4), LIP, 0, { front: 1.2, square: (p) => atJoint(p) || p[1] < SEAM + 0.01 }, place(), { weight: 1.6 }),
    seam([[L, SEAM - 0.2], [J, SEAM - 0.2]], 0.4, front(0, 0, -0.3), mesh),
    ...silver,
    ...upper,
    ...behind,
  ];
  return live ? { pieces, doors: [doorOf("sony-tps-l2", "door", state, { pieces: door })] } : { pieces: [...pieces, ...door] };
}

/** The flat one of 1981: 80 by 30 by 109 mm with its keys, its keys on the whole face and the door of the cassette behind. It has the proportions of photographs; how far the keys stand out is judged. */
export function wm2(_lay?: Lay, state?: DeviceState): Doored {
  const live = opens(state, "door");
  // half its width, its height, its depth; where the door's sides begin; the floor of the bay, and the deeper one before the heads
  const [R, H, D, SIDE, FLOOR, WELL] = [40, 109, 28.2, -18, -15.8, -13.7];
  const front = (x: number, y: number, out = 0) => facing.front(x, y, out);
  const back = (x: number, y: number, z: number) => facing.back(x, y, z);
  // the keys lie in three channels that run at 40 degrees up to the black corner: along it, and across it
  const [U, V] = [Math.cos((40 * Math.PI) / 180), Math.sin((40 * Math.PI) / 180)];
  const on = (across: number, along: number): Point => [across * V + along * U, -across * U + along * V];
  const EDGE = 76.4;
  const channel = (middle: number, r: number, from: number): Point[] => [on(middle + r, EDGE), ...Array.from({ length: 13 }, (_, i) => (Math.PI * i) / 12).map((a) => on(middle + r * Math.cos(a), from - r * Math.sin(a))), on(middle - r, EDGE)];
  const [CORNER, SHOULDER]: [Point, Point] = [[37.5, 74], [8, H]];
  const outer: Point[] = [[SHOULDER[0], H], ...plate(-R, 0, R, H, 1.6, 4).filter(([x]) => x < 0), [CORNER[0], 0], CORNER];
  const joint = ([x, y]: Point) => x > 0 || (y > 1.7 && x > -R + 3 && y < H - 1.7);
  const face: Point[] = [...outer, ...channel(-38.2, 4.6, 57.1), ...channel(-49.7, 4.9, 41.2), ...channel(-61.2, 4.7, 56.2)];
  const DEEP = -1.1;
  const turn = (across: number, along: number, z = DEEP) => front(...on(across, along), z).multiply(place(0, 0, 0, 0, 0, 40));
  const pin = (name: string, along: number): Piece[] => [
    stud("hole", 3.1, 0.06, 0, turn(-61.2, along), { weight: 0.4 }, 20),
    stud("player-key", 2, 3, 0.5, turn(-61.2, along), { weight: 0.6, press: { names: [name], travel: 1.6 } }, 20),
  ];
  const key = (name: string, across: number, along: number, w: number, h: number): Piece[] => [sheet("hole", roundRect(w + 1.6, h + 1.6, 9, 6), turn(across, along), { weight: 0.4, lift: 0.05 }), pushed("player-key", roundRect(w, h, 9, 6), 2.7, 0.5, turn(across, along), { weight: 0.6, press: { names: [name], travel: 1.6 } })];
  const say = (word: string, x: number, y: number, h = 1.7, ink: Material = "calc-print") => ({ word, high: h, thick: 0.26, ink, x, y, fine: true });
  const white = "calc-print-white";
  const keys: Piece[] = [
    ...pin("forward", 61.7),
    ...pin("rewind", 73),
    ...key("play", -49.7, 47.8, 18.6, 5.8),
    stud("player-green", 2.1, 0.08, 0, turn(-49.7, 41.6, DEEP + 2.7), { weight: 0.3, press: { names: ["play"], travel: 1.6 } }, 18),
    ...words([say("FWD", 0, 0, 2.2)], turn(-49.7, 49.4, DEEP + 2.76)).map((piece) => ({ ...piece, press: { names: ["play"], travel: 1.6 } })),
    ...key("stop", -38.2, 67.2, 15.6, 4.6),
    ...words([say("STOP", 0, 0, 2.2)], turn(-38.2, 67.2, DEEP + 2.76)).map((piece) => ({ ...piece, press: { names: ["stop"], travel: 1.6 } })),
    stud("led-ruby", 1.1, 0.3, 0.1, turn(-49.7, 71.6), { weight: 0.4 }, 14),
    ...words([say("BATTERY", 0, 0, 1.5)], turn(-49.7, 63.6, DEEP + 0.04)),
    flats(white, ([[-68, 58.4, -1], [-68, 60.2, -1], [-68, 73.2, 1], [-68, 75, 1]] as const).map(([s, u, way]): Point[] => (way > 0 ? [[-0.8, -0.9], [0.8, 0], [-0.8, 0.9]] : [[0.8, 0.9], [-0.8, 0], [0.8, -0.9]]).map(([a, b]): Point => on(s - b, u + a))), front(0, 0), { only: "mesh", lift: 0.03 }),
    ...words([say("FF", 0, 0, 1.6, white)], turn(-68, 63.2, 0.04)),
    ...words([say("REW", 0, 0, 1.6, white)], turn(-68, 70, 0.04)),
    flats(white, [[[-2.4, 72.4], [0.4, 72.4], [-1, 75]], [[27.9, 66], [29.3, 64.8], [30.5, 66.2], [29.1, 67.4]]], front(0, 0), { only: "mesh", lift: 0.03 }),
  ];
  const wall = 1.4;
  const black: Point[] = [[CORNER[0], 0], [R, 0], [R, H], SHOULDER, CORNER];
  const [WX, WY] = [29.5, 100.6];
  const corner: Piece[] = [
    body("player-black", black, WELL, 0, { front: 0.9, square: ([x]) => x < R - 0.1 && x !== SHOULDER[0] }, place(), { weight: 1.2, line: body("player-black", black, SIDE + 0.5, 0).mesh }),
    body("player-black", [[CORNER[0], 0], [R, 0], [R, H], SHOULDER, [SHOULDER[0], H - wall], [R - wall, H - wall], [R - wall, wall], [CORNER[0], wall]], SIDE + 0.5, WELL, {}, place(), mesh),
    slats("player-bay", 23, 1.3, 0.35, H - 1.2, 0, front(R - 1.9 - 14.3, H / 2), { ...mesh, lift: 0.03, cut: (x) => (x > 13 ? 0 : H + 0.4 - (x + R - 1.9 - 14.3 - SHOULDER[0]) * 1.186) }),
    slats("player-bay", 13, 1.3, 0.35, H - 1.2, 0, onRight(R, H / 2, -9.6), { ...mesh, lift: 0.02 }),
    stud("player-black", 1.5, 0.5, 0.3, front(13.6, H - 3.6), { weight: 0.3 }, 14),
    // the wheel for the volume in its hollow
    sheet("hole", circle(9.1, 40).map(([x, y]): Point => [Math.min(x + WX, R - 1), Math.min(y + WY, H - 0.9)]), front(0, 0), { weight: 0, lift: 0.05 }),
    turned("player-key", [[8.3, 0], [8.3, 1.3], [7.9, 1.7], [4.6, 1.7], [4.6, 1.45], [0.05, 1.45]], front(WX, WY).multiply(place(0, 0, 0, 90, 0, 0)), { weight: 0.8, crease: 40 }, 48, 24),
    ...[-1, 1].map((s) => stud("hole", 0.55, 0.05, 0, front(WX - s * 2.5, WY + s * 1.9, 1.45), mesh, 10)),
    seam([...circle(4.6, 32), circle(4.6, 32)[0]], 0.25, front(WX, WY, 1.6), mesh),
    ...words([say("VOLUME", 28, 13.4, 1.6, white)], facing.top(0, H + 0.03, 0)),
    flats(white, [[[22, 10.4], [34, 10.4], [34, 12]]], facing.top(0, H, 0), { only: "mesh", lift: 0.03 }),
    // the switch for the kind of tape
    sheet("hole", roundRect(3.4, 9.4, 0.4, 1), onRight(R, H - 50, -9.6), { weight: 0.4, lift: 0.05 }),
    bar("player-bay-rib", 2.6, 4.2, 0.8, 0.2, onRight(R + 0.1, H - 47.6, -9.6), { weight: 0.3 }),
    ...words([say("TAPE", 0, 0, 1.4, white)], onRight(R + 0.05, H - 40, -9.6)),
    ...words([say("NORM", 0, 0, 1.2, white)], onRight(R + 0.05, H - 43, -9.6)),
    ...words([say("METAL", 0, 0, 1.2, white)], onRight(R + 0.05, H - 57, -9.6)),
    ...[13, 97].flatMap((y) => crossScrew(onRight(R, H - y, -9.6), 1)),
  ];
  const INNER = -D + 1.5;
  const [HX, HY] = [-7, 54.5];
  // the fixed part of its three sides: all along the left, and a little way along the top and the bottom
  const rim: Point[] = [[-33.5, 0], [-33.5, wall], [-R + wall, wall], [-R + wall, H - wall], [-33.5, H - wall], [-33.5, H], ...plate(-R, 0, R, H, 1.6, 4).filter(([x]) => x < 0)];
  const bay: Piece[] = [
    body("player-bay", plate(-R + 1, 1, 18, H - 1, 0), FLOOR, WELL, {}, place(), { weight: 0, crease: 180 }),
    sheet("player-bay-rib", plate(-16, 2.5, R - 3, H - 2.5, 0.5, 1).map(([x, y]): Point => [x, y]), back(0, 0, FLOOR), { ...mesh, lift: 0.03 }),
    sheet("player-bay", plate(-R + 1, 1, -17, H - 1, 0), back(0, 0, WELL), { ...mesh, lift: 0.05 }),
    // the lid over the two cells, with its catch
    seam([[13, H - 3], [13, 59.5], [21.6, 59.5], [21.6, 48.5], [13, 48.5], [13, 3]], 0.4, back(0, 0, FLOOR), { ...mesh, mat: "hole" }),
    pushed("plastic-char", roundRect(4.4, 7, 0.4, 1), 0.5, 0.1, back(-17.4, 54, FLOOR), { weight: 0 }),
    ...[1, -1].flatMap((s) => spindle(back(HX, HY + s * 21.25, FLOOR), "plastic-char", "player-key", 9.2)),
    pushed("plastic-white", roundRect(7, 22, 0.4, 1), 0.4, 0.1, back(HX, HY, FLOOR), { weight: 0.4 }),
    // what closes the two openings at its ends
    ...[2.4, H - 3.4].map((y) => body("player-bay", plate(-R + wall, y, -15, y + 1, 0), INNER, FLOOR, {}, place(), { weight: 0, crease: 180 })),
    ...[2.4, H - 3.4].map((y) => body("player-bay", plate(-16, y, R - 3, y + 1, 0), SIDE - 2.4, WELL, {}, place(), { weight: 0, crease: 180 })),
    // the head, the roller and the pins, in the deeper part next to the hinge
    bar("disc-silver", 5, 13, 8, 0.6, place(33, HY, WELL - 4.2), { weight: 0 }),
    turned("rubber", [[5, 0], [5, 7], [4.4, 7.4], [1, 7.4]], back(31.5, HY - 24, WELL).multiply(place(0, 0, 0, 90, 0, 0)), mesh, 24, 16),
    ...([[24.4, -24, 1], [22.6, 14, 1.3], [22.6, -14, 1.3]] as const).map(([x, y, r]) => turned("disc-silver", [[r * 2, 0], [r * 2, 1], [r, 1.2], [r, 7], [0.2, 9]], back(x, HY + y, WELL).multiply(place(0, 0, 0, 90, 0, 0)), mesh, 14, 8)),
    ...[85, 24].map((y) => bar("steel", 0.6, 11, 5, 0.2, place(-R + wall + 0.4, y, -22), mesh)),
    ...[[22, 100], [22, 9]].flatMap(([x, y]) => crossScrew(back(x, y, WELL), 1.4)),
    body("player-bay", plate(R - 2.9, 0.4, R - 1.6, H - 0.4, 0), -23, WELL, {}, place(), { weight: 0, crease: 180 }),
  ];
  const window = plate(-27.5, 18.5, 1, 88.5, [7.4, 7.4, 1, 1], 6);
  const pane = plate(-26.8, 19.2, 0.3, 87.8, [6.8, 6.8, 0.6, 0.6], 6);
  const mirror = (points: readonly Point[]) => points.map(([x, y]): Point => [-x, y]).reverse();
  const arrow: Point[] = [[7, 62], [7, 53.5], [4.9, 53.5], [9, 44.4], [13.1, 53.5], [11, 53.5], [11, 62]];
  const leaf = plate(-R, 0, R, H, 1.6, 4);
  const EDGES = SIDE - 0.6;
  const flange: Point[] = [[R, 1.6], [R, H - 1.6], ...plate(-R, 0, R, H, 1.6, 4).filter(([x, y]) => x > 0 && y > H - 1.6), [-15.8, H], [-15.8, H - wall], [R - wall, H - wall], [R - wall, wall], [-15.8, wall], [-15.8, 0], ...plate(-R, 0, R, H, 1.6, 4).filter(([x, y]) => x > 0 && y < 1.6)];
  const door: Piece[] = [
    body("player-gunmetal", leaf, -D, INNER, { holes: [window], back: 1.2 }, place(), { weight: 1.2 }),
    body("player-gunmetal", flange, INNER, EDGES, {}, place(), { weight: 0.8 }),
    body("player-bay", window, INNER - 1, INNER + 0.1, { holes: [pane] }, place(), { weight: 0, crease: 180 }),
    sheet("player-smoke", mirror(pane), back(0, 0, -D + 0.7), { lift: 0, weight: 0.5 }),
    sheet("player-smoke", pane, front(0, 0, -D + 0.75), { ...mesh, lift: 0 }),
    sheet("player-bay", plate(-R + 1.5, 1.6, R - 1.6, H - 1.6, 1, 2), front(0, 0, INNER), { ...mesh, lift: 0.04, holes: [window] }),
    seam(mirror([...arrow, arrow[0], arrow[1]]), 0.5, back(0, 0, -D), { mat: "calc-print-white", weight: 0, tint: true }),
    slats("player-gunmetal-shade", 8, 1.15, 0.3, H - 4, 0, back(33.2, H / 2, -D), { ...mesh, lift: 0.02 }),
    stud("player-gunmetal", 1.3, 0.15, 0, back(32.3, 60.5, -D), mesh, 16),
    seam([...circle(1.4, 18), circle(1.4, 18)[0]], 0.25, back(32.3, 60.5, -D), mesh),
    ...crossScrew(facing.top(35.6, H, -22.7), 1.2),
    ...crossScrew(facing.bottom(35.6, 0, -22.7), 1.2),
  ];
  const pieces: Piece[] = [
    body("player-gunmetal", outer, WELL, DEEP, { square: joint }, place(), { weight: 1.6, line: body("player-gunmetal", outer, SIDE, 0).mesh }),
    body("player-gunmetal", [[CORNER[0], 0], [CORNER[0], wall], [-R + wall, wall], [-R + wall, H - wall], [SHOULDER[0], H - wall], SHOULDER, ...plate(-R, 0, R, H, 1.6, 4).filter(([x]) => x < 0)], SIDE, WELL, {}, place(), mesh),
    body("player-gunmetal", face, DEEP, 0, { front: 0.9, square: (p) => p[0] > -R + 1.7 && p[1] > 0.01 && p[1] < H - 0.01 }, place(), { weight: 0.6 }),
    body("player-gunmetal", rim, INNER - 0.4, SIDE, {}, place(), { weight: 0.4 }),
    ...bay,
    ...keys,
    ...corner,
    // the two sockets
    ...([[-9.8, "A"], [3, "B"]] as const).flatMap(([x, letter]): Piece[] => {
      const at = facing.top(x, H, -11.3);
      return [stud("player-green", 3.7, 0.12, 0, at, { weight: 0.5 }, 24), turned("player-key", [[3, 0.1], [3, 0.4], [2.6, 0.6], [1.9, 0.6]], at.clone().multiply(place(0, 0, 0, 90, 0, 0)), { weight: 0, crease: 180 }, 20, 12), earphones(sheet("hole", circle(1.85, 14), at, { weight: 0.3, lift: 0.66 })), ...words([say(letter, 0, 0, 1.5, white)], facing.top(x - 5, H + 0.03, -12))];
    }),
    // on the left the ribbed strip, the slide that opens the door, and the socket for the power
    slats("player-gunmetal-shade", 8, 1.1, 0.3, 47, 0, onLeft(-R, H - 33.5, -19), { ...mesh, lift: 0.02 }),
    sheet("hole", roundRect(6.4, 14, 0.4, 1), onLeft(-R, H - 64.5, -19), { ...mesh, lift: 0.03 }),
    bar("player-key", 5.4, 11, 1.2, 0.3, onLeft(-R - 0.2, H - 65.4, -19), mesh),
    slats("player-key-shade", 6, 1.05, 0.4, 5, 0, onLeft(-R - 0.8, H - 67.4, -19).multiply(place(0, 0, 0, 0, 0, 90)), { ...mesh, lift: 0.03 }),
    ...words([say("OPEN", 0, 0, 1.4)], onLeft(-R - 0.84, H - 62, -19)),
    ...port("barrel", onLeft(-R, H - 100.5, -13)),
    ...words([say("DC IN 3V", 0, 0, 1.4, white)], onLeft(-R - 0.03, H - 94, -13)),
    ...[24, 88].flatMap((y) => crossScrew(onLeft(-R, H - y, -13), 0.9)),
    // the plate underneath, without its words
    sheet("player-black", roundRect(26, 9, 0.5, 1), facing.bottom(16, 0, -9), { ...mesh, lift: 0.03 }),
    stud("hole", 1.1, 0.05, 0, facing.bottom(-2, 0, -9), mesh, 12),
  ];
  pieces.push(
    ...printed("console-mist", "SONY", 6, front(-10, 99, 0.05), { wide: 24, weight: 0.18 }),
    ...printed("plastic-white", "STEREO", 3.4, front(-11, 20, 0.05)),
    ...printed("plastic-white", "WALKMAN II", 7.4, front(5, 11.6, 0.05), { wide: 50, weight: 0.14 }),
  );
  return live ? { pieces, doors: [doorOf("sony-wm-2", "door", state, { pieces: door })] } : { pieces: [...pieces, ...door] };
}
