// The first home consoles with cartridges. Places are read off photographs of all four corners, set against each machine's own published size.
import { own } from "../ports-own.ts";
import { printed } from "./printed.ts";
import { port } from "../ports.ts";
import type * as THREE from "three";
import { across, atDepth, atHeight, bar, circle, dots, facing, type Gadget, inset, place, type Point, pushed, roundRect, sheet, skin, type Solid, solid, wire } from "../solid.ts";
import { doorOf, type Doored, opens } from "../doors.ts";
import type { Lay } from "../placing.ts";
import type { DeviceState } from "../../moving.ts";
import { leftSlope, pinJack, rightSlope, seam } from "./parts.ts";

/**
 * The first front-loading console sold in America: 255 by 202 by 85 mm. A pale upper half on a darker lower one whose sides lean in, a flap across the front, a black band with a ribbed grille that
 * runs over the top, two buttons and two sockets.
 */
export function nes(_lay?: Lay, state?: DeviceState): Doored {
  const [W, D, H, PART] = [255, 202, 86, 43];
  const [w, d, foot] = [W / 2, D / 2, 114];
  const LEAN = (Math.atan((w - foot) / PART) * 180) / Math.PI;
  const plan = roundRect(W, D, 1.2, 2);
  const front = (x = 0, y = 0, out = 0) => facing.front(x, y, d + out);
  const top = (x = 0, z = 0, out = 0) => facing.top(x, H + out, z);
  const back = (x = 0, y = 0, out = 0) => facing.back(x, y, -d - out);
  const [b0, b1] = [55, 97];
  const band = (points: Point[]) => solid("bezel", skin([across(points, b0), across(points, b1)], 30), place(), { weight: 1 });
  const padPort = (x: number) => {
    const at = front(x, 25.4, 1);
    const hole: Point[] = [[-5, -8.4], [1.6, -8.4], [5.2, -4.8], [5.2, 3.6], [0.4, 8.4], [-5, 8.4]];
    return [
      sheet("plastic-grey", roundRect(15.4, 21.4, 2, 2), at, { weight: 0.5 }),
      ...own(hole, at, { pins: [4, 3], weight: 0.5, lift: 0.12 }),
      dots("plastic-grey", 1.25, [...[-5.4, -1.8, 1.8, 5.4].map((y): Point[] => [[-2.4, y]]), ...[-3.6, 0, 3.6].map((y): Point[] => [[2, y]])], at.clone().multiply(place(0, 0, 0.12)), { seg: 10 }),
    ];
  };
  const button = (x: number) => [seam([[-12.6, -5.8], [12.6, -5.8], [12.6, 5.8], [-12.6, 5.8], [-12.6, -6.1]], 0.7, front(x, 20.4)), bar("console-grey", 24, 10.4, 9, 1.4, front(x, 20.4, 0.6), { weight: 0.8 })];
  // the words on the front of the flap, which go with it
  const names = () => [
    ...printed("famicom-red", "Nintendo", 6, front(-72, 70.5, 0.06), { wide: 30, weight: 0.19 }),
    ...printed("famicom-red", "ENTERTAINMENT SYSTEM", 3.4, front(-61, 63.6, 0.06), { wide: 56, weight: 0.17 }),
  ];
  // the flap over the bay a cartridge goes into, and the case without it: a corner cut out over the lower half, and in its back wall the opening
  const live = opens(state, "door");
  const FLAP = { x0: -94, x1: b0, back: 69, foot: 53.6 };
  const cut = (closed: boolean): Point[] => {
    const deep = closed ? -d : -FLAP.back;
    return [...plan.slice(0, 9), [FLAP.x0, -d], [FLAP.x0, deep], [FLAP.x1, deep], [FLAP.x1, -d], ...plan.slice(9)];
  };
  const middle = (FLAP.x0 + FLAP.x1) / 2;
  const bay = (): Solid[] => [
    solid("console-pale", skin([atHeight(cut(true), PART + 0.4), atHeight(cut(true), FLAP.foot), atHeight(cut(false), FLAP.foot), atHeight(cut(false), H - 0.9), atHeight(inset(cut(false), 0.9), H)], 40), place(), { weight: 1.8, line: skin([atHeight(cut(true), PART + 0.4), atHeight(cut(true), FLAP.foot), atHeight(cut(false), FLAP.foot), atHeight(cut(false), H)]) }),
    sheet("hole", roundRect(124, 23, 0.6, 1), facing.front(middle, 68, FLAP.back), { weight: 0.7 }),
    // the mouth of the tray that goes down with the cartridge
    bar("bezel", 122, 2.4, 5, 0.6, place(middle, 57.4, FLAP.back + 2.4), { weight: 0.6 }),
  ];
  const flap = (): Solid[] => {
    const outline: Point[] = [[FLAP.back + 0.5, H], [d - 0.9, H], [d, H - 0.9], [d, FLAP.foot + 0.5], [d - 2.2, FLAP.foot + 0.5], [d - 2.2, H - 2.2], [FLAP.back + 0.5, H - 2.2]];
    return [solid("console-pale", skin([across(outline, FLAP.x0 + 0.5), across(outline, FLAP.x1 - 0.5)], 20), place(), { weight: 1.2 }), ...names(), bar("console-pale", 27, 1.9, 3.4, 0.6, front(-20, FLAP.foot + 1.4, 0.6), { weight: 0.6 })];
  };
  const prints: Gadget["prints"] = [{ id: "front", at: [-58, 65, d + 0.2], turn: [0, 0, 0], w: 62, h: 12 }];
  const notch = (z: number, flip = 1): Point[] => [[z, 0], [z + 11 * flip, 0], [z, 22]];
  return {
    pieces: [
      pushed("console-grey", [[-foot, 0], [foot, 0], [w - 0.6, PART - 0.4], [-w + 0.6, PART - 0.4]], D - 0.6, 0.9, place(0, 0, -d + 0.3), { weight: 1.4 }),
      solid("hole", skin([atHeight(inset(plan, 0.9), PART - 0.6), atHeight(inset(plan, 0.9), PART + 0.6)], 35, [false, false]), place(), { weight: 0 }),
      ...(live ? bay() : [solid("console-pale", skin([atHeight(plan, PART + 0.4), atHeight(plan, H - 1.6), atHeight(inset(plan, 0.5), H - 0.5), atHeight(inset(plan, 1.6), H)], 40), place(), { weight: 1.8, line: skin([atHeight(plan, PART + 0.4), atHeight(plan, H)]) })]),
      // the band: black down the front and the back, a grille between
      band([[d + 1, 0], [d + 1, H + 0.6], [71, H + 0.6], [71, H - 1], [d - 1, H - 1], [d - 1, 0]]),
      band([[-d - 0.8, H - 1], [-d - 0.8, H + 0.6], [-60, H + 0.6], [-60, H - 1]]),
      band([[-d - 0.8, PART], [-d - 0.8, H - 1], [-d + 0.4, H - 1], [-d + 0.4, PART]]),
      ...[86, -79].map((z) => seam([[b0, 0], [b1, 0]], 0.8, top(0, z, 0.6))),
      ...[75.5, 50.5, 40, 10].map((y) => seam([[b0, y], [b1, y]], 0.8, front(0, 0, 1))),
      ...[75.5, 51].map((y) => seam([[-b1, y], [-b0, y]], 0.8, back(0, 0, 0.8))),
      sheet("console-grey", roundRect(b1 - b0, 131, 0, 1), top(76, 5.5), { weight: 0 }),
      ...Array.from({ length: 20 }, (_, i) => bar("console-pale", b1 - b0, 2, 4.7, 0.5, place(76, H - 0.2, 67 - i * 6.5), { weight: 0.5, group: "ribs", plain: true }, 1)),
      // the flap over the cartridge
      ...(live ? [] : [
        seam([[-94, -d], [-94, -69], [b0, -69]], 0.7, top()),
        seam([[-94, H], [-95.5, 53.6], [b0, 53.6]], 0.7, front()),
        bar("console-pale", 27, 1.9, 3.4, 0.6, front(-20, 53, 0.6), { weight: 0.6 }),
        ...names(),
      ]),
      // light, buttons and sockets
      seam([[-101, 28], [-101, 10.6], [-37, 10.6], [-37, 28], [-101, 28]], 0.4, front(), { only: "mesh" }),
      sheet("led-red", roundRect(3.6, 3.6, 0.2, 1), front(-95, 20.4), { weight: 0.5 }),
      ...button(-76.6),
      ...button(-49.6),
      ...printed("famicom-red", "POWER", 2.8, front(-76.6, 20.4, 5.16)),
      ...printed("famicom-red", "RESET", 2.8, front(-49.6, 20.4, 5.16)),
      ...padPort(66),
      ...padPort(84.6),
      // the back: a bay for the power socket, the channel switch and the aerial, and the slot under it
      sheet("shell-graphite", roundRect(56, 29, 0.5, 1), back(83, 21.6), { weight: 0.7 }),
      ...port("barrel", back(101, 29.4)),
      sheet("hole", roundRect(9, 6.6, 0.5, 1), back(84, 30), { weight: 0.5, lift: 0.1 }),
      ...pinJack("plastic-white", 4.4, 5, back(67, 28)),
      sheet("hole", [[10, 0], [28, 0], [28, 11], [23, 15], [10, 15]], back(), { weight: 0.5 }),
      // the right side: sound and picture, and the vents cut in both slopes
      ...[rightSlope, leftSlope].flatMap((slope, side) => {
        const at = slope((side ? -1 : 1) * foot, 0, 0, LEAN);
        const flip = side ? -1 : 1;
        return [-92, -78, 62].map((z) => sheet("hole", (side ? notch(z, flip) : notch(-z, -flip)).map(([x, y]): Point => [x, y + 12]), at, { weight: 0.5 }));
      }),
      sheet("shell-graphite", roundRect(48, 17, 1, 1), rightSlope(foot, 0, 0, LEAN).multiply(place(48, 25, 0)), { weight: 0.6 }),
      ...pinJack("wire-red", 4.6, 2.4, rightSlope(foot, 0, 0, LEAN).multiply(place(37, 27, 0.1))),
      ...pinJack("usb-amber", 4.6, 2.4, rightSlope(foot, 0, 0, LEAN).multiply(place(59, 27, 0.1))),
      // four feet and the ribs of the underside
      ...[[-100, 84], [100, 84], [-100, -84], [100, -84]].map(([x, z]) => sheet("rubber", circle(6, 18), facing.bottom(x, 0, z), { only: "mesh" })),
      ...Array.from({ length: 7 }, (_, i) => sheet("hole", roundRect(120, 3, 1, 1), facing.bottom(-10, 0, -40 + i * 12), { weight: 0, only: "mesh" })),
    ],
    ...(live ? { doors: [doorOf("nintendo-entertainment-system-nes-001", "door", state, { pieces: flap(), prints })] } : { prints }),
  };
}

/** A cross-shaped pad: its outline, `w` over all with arms `a` wide. */
export const crossOf = (w: number, a: number): Point[] => {
  const [h, q] = [w / 2, a / 2];
  return [[q, -h], [q, -q], [h, -q], [h, q], [q, q], [q, h], [-q, h], [-q, q], [-h, q], [-h, -q], [-q, -q], [-q, -h]];
};

/**
 * The red and white console the Japanese had first: 150 by 220 by 60 mm. A cream case on a red foot, a red strip and a red band over the cartridge door, an eject lever, and its two controllers, wired
 * on for good, standing in bays along the sides.
 */
export function famicom(_lay?: Lay, state?: DeviceState): Doored {
  const FOOT = 4;
  const corner = 9;
  const foot: Point[] = [[73, -110], [73, 110 - corner], [73 - corner, 110], [-73 + corner, 110], [-73, 110 - corner], [-73, -110]];
  const cream = (sections: readonly (readonly [number, readonly Point[]])[], weight = 1.4) => solid("console-cream", skin(sections.map(([x, side]) => across(side, x)), 24), place(), { weight, crease: 24 });
  const deck = (z: number) => 33.5 + ((74 - z) * 4.5) / 88;
  const onDeck = (x: number, z: number, out = 0) => place(x, deck(z) + out, z, -90 + 2.9, 0, 0);
  const SLOPE = (Math.atan(15.5 / 36) * 180) / Math.PI;
  const mirrored = (make: (side: 1 | -1) => ReturnType<typeof solid>[]) => [...make(1), ...make(-1)];
  // a controller in its bay: two shells, a gold plate, the cross towards its left, two round buttons
  const controller = (side: 1 | -1) => {
    const at = (out: number, x = 0, y = 0) => (side > 0 ? facing.right(62 + out, 34, -19) : facing.left(-62 - out, 34, -19)).multiply(place(x, y, 0));
    const pad = (x: number) => [sheet("famicom-red", circle(7.4, 24), at(13.7, x, -4), { weight: 0.4, lift: 0.1 }), solid("bezel", skin([atDepth(circle(5.4, 24), 0), atDepth(circle(5.4, 24), 2.4), atDepth(circle(4.6, 24), 3)], 30), at(13.7, x, -4), { weight: 0.7, plain: true })];
    return [
      pushed("famicom-red", roundRect(121, 51, 4.5, 3), 6.4, 1.4, at(0), { weight: 1, plain: true }),
      pushed("famicom-red", roundRect(122, 52.4, 5, 3), 7, 1.8, at(6.6), { weight: 1.2 }),
      sheet("plate-gold", side > 0 ? [[-54, -20], [54, -20], [54, 9], [12, 9], [12, 4], [-7, 4], [-7, 9], [-54, 9]] : [[-54, -20], [54, -20], [54, 9], [12, 9], [12, 18], [-54, 18]], at(13.6), { weight: 0.6 }),
      seam([[-54, -11.6], [54, -11.6]], 0.8, at(13.7)),
      seam([[-54, -14], [54, -14]], 0.8, at(13.7), { only: "mesh" }),
      sheet("famicom-red", crossOf(23, 9.4), at(13.7, -37, -4), { weight: 0.4, lift: 0.08 }),
      pushed("bezel", crossOf(20, 6.8), 3, 0.8, at(13.7, -37, -4), { weight: 0.7, inner: 0.4 }),
      ...pad(24),
      ...pad(41),
      ...(side > 0
        ? [
            pushed("famicom-red", roundRect(15, 19, 1, 1), 1, 0.3, at(13.6, 2.5, 12), { weight: 0.6 }),
            dots("hole", 0.75, [-6.4, -3.2, 0, 3.2, 6.4].map((y, j): Point[] => (j % 2 ? [-4, -0.6, 2.8] : [-5.4, -2, 1.4, 4.8]).map((x): Point => [x + 0.4, y])), at(14.6, 2.5, 12), { seg: 8 }),
            sheet("hole", roundRect(15, 2.6, 0.4, 1), at(13.6, -20, 14), { weight: 0.5, lift: 0.1 }),
            bar("bezel", 6, 4.4, 2.4, 0.4, at(14.4, -24, 13.6), { weight: 0.5 }),
          ]
        : [-14, -1].flatMap((x) => [sheet("famicom-red", roundRect(10.6, 6, 3, 4), at(13.6, x, -5), { weight: 0.4, lift: 0.1 }), pushed("bezel", roundRect(8.4, 3.4, 1.7, 3), 1.6, 0.4, at(13.7, x, -5), { weight: 0.6 })])),
    ] as ReturnType<typeof solid>[];
  };
  // the band over the slot is a door hinged along its back edge: it folds right over and lies in front of the vents. Under it is the well a cartridge stands in, with the long connector on its floor
  const live = opens(state, "door");
  const WELL = { half: 54.6, front: -21.5, back: -41, floor: 14 };
  const middle = (): Solid[] => {
    const side = (open: boolean): Point[] => {
      const down = (z: number): Point => [z, open ? WELL.floor : 38.1];
      return [[42.4, FOOT], [42.4, deck(42.4)], [-14, 38], [WELL.front, 38.1], down(WELL.front - 0.1), down(WELL.back), [WELL.back - 0.1, 38.3], [-62, 38.6], [-62, FOOT]];
    };
    const wall = (points: Point[], at: THREE.Matrix4) => sheet("bezel", points, at, { weight: 0, lift: 0.1 });
    const flat = (w: number, h: number) => roundRect(w, h, 0, 1);
    const high = 30 - WELL.floor;
    const mid = (WELL.front + WELL.back) / 2;
    return [
      cream([[-61.8, side(false)], [-WELL.half - 0.01, side(false)], [-WELL.half, side(true)], [WELL.half, side(true)], [WELL.half + 0.01, side(false)], [61.8, side(false)]]),
      // the dark guide that lines the well
      wall(flat(2 * WELL.half, high), facing.front(0, WELL.floor + high / 2, WELL.back)),
      wall(flat(2 * WELL.half, high), facing.back(0, WELL.floor + high / 2, WELL.front)),
      ...[1, -1].map((s) => wall(flat(WELL.front - WELL.back, high), (s > 0 ? facing.left : facing.right)(s * WELL.half, WELL.floor + high / 2, mid))),
      sheet("hole", flat(2 * WELL.half, WELL.front - WELL.back), facing.top(0, WELL.floor, mid), { weight: 0 }),
      bar("rubber-ash", 104, 9, 8, 0.6, place(0, WELL.floor + 4.5, mid), { weight: 0.6 }),
      sheet("hole", flat(98, 2.4), facing.top(0, WELL.floor + 9, mid), { weight: 0 }),
    ];
  };
  const band = (): Solid[] => [
    solid("famicom-red", skin([[-61.6, 0], [-60.6, 0.8], [60.6, 0.8], [61.6, 0]].map(([x, up]) => across([[-13.6, 38.6], [-15, 44 + up], [-40.6, 44.6 + up], [-42, 38.8]], x)), 30), place(), { weight: 1.2 }),
    // its inside, a shallow tray
    sheet("famicom-red", roundRect(115, 22, 0.6, 1), facing.bottom(0, 38.6, -27.8), { weight: 0.6 }),
  ];
  return {
    ...(live ? { doors: [doorOf("family-computer-famicom", "door", state, { pieces: band() })] } : {}),
    pieces: [
      stoodRed(foot, FOOT),
      // the front with its slope, wider at the foot; the middle; the back with a lower field for the vents
      cream([
        [-74.4, [[109.4, FOOT], [109.4, 15.6], [88, 21], [42, 23.5], [42, FOOT]]],
        [-68, [[110, FOOT], [110, 18], [74, 33.5], [42, deck(42)], [42, FOOT]]],
        [68, [[110, FOOT], [110, 18], [74, 33.5], [42, deck(42)], [42, FOOT]]],
        [74.4, [[109.4, FOOT], [109.4, 15.6], [88, 21], [42, 23.5], [42, FOOT]]],
      ]),
      ...(live ? middle() : [cream([
        [-61.8, [[42.4, FOOT], [42.4, deck(42.4)], [-14, 38], [-62, 38.6], [-62, FOOT]]],
        [61.8, [[42.4, FOOT], [42.4, deck(42.4)], [-14, 38], [-62, 38.6], [-62, FOOT]]],
      ])]),
      cream([
        [-46, [[-61, FOOT], [-61, 34.6], [-107, 21], [-109.6, 18], [-109.6, FOOT]]],
        [46, [[-61, FOOT], [-61, 34.6], [-107, 21], [-109.6, 18], [-109.6, FOOT]]],
      ], 1),
      ...mirrored((s) => [
        cream([
          [s * 45.8, [[-61.6, FOOT], [-61.6, 39.6], [-94, 39.6], [-110, 28], [-110, FOOT]]],
          [s * 61.8, [[-61.6, FOOT], [-61.6, 39.6], [-94, 39.6], [-110, 28], [-110, FOOT]]],
        ], 1),
        cream([
          [s * 61.8, [[-81, FOOT], [-81, 39.6], [-94, 39.6], [-110, 28], [-110, FOOT]]],
          [s * 71, [[-81, FOOT], [-81, 34], [-92, 34], [-106, 25], [-106, FOOT]]],
          [s * 74.4, [[-81, FOOT], [-81, 24], [-90, 24], [-101, 20], [-101, FOOT]]],
        ], 1),
        bar("console-cream", 11.4, 6, 124, 0.6, place(s * 68.7, FOOT + 3, -19.6), { weight: 0.8 }),
      ]),
      // the fins over the vents
      sheet("hole", roundRect(84, 38, 0.4, 1), place(0, 28.6, -81.5, -90 - 16.4, 0, 0), { weight: 0.5 }),
      ...Array.from({ length: 13 }, (_, i) => solid("console-cream", skin([-1.6, 1.6].map((dx) => across([[-61, 34], [-61, 38.4], [-84, 37.4], [-101, 27], [-104, 21.4]], (i - 6) * 7 + dx)), 20), place(), { weight: 0.5, group: "fins", plain: true })),
      // the band over the cartridge door, the strip at the front
      ...(live ? [] : [solid("famicom-red", skin([[-62.6, 0], [-61.4, 0.8], [61.4, 0.8], [62.6, 0]].map(([x, up]) => across([[-13.4, 37.6], [-15, 44 + up], [-40.6, 44.6 + up], [-42.4, 37.6]], x)), 30), place(), { weight: 1.2 })]),
      sheet("famicom-red", roundRect(134, 13.4, 0.5, 1), place(0, 25.9, 91.6, -90 + SLOPE, 0, 0), { weight: 0.8 }),
      seam([[-64, 5.2], [64, 5.2]], 0.5, place(0, 26, 91.6, -90 + SLOPE, 0, 0), { mat: "plate-gold", weight: 0 }),
      seam([[-64, -5], [64, -5]], 0.5, place(0, 26, 91.6, -90 + SLOPE, 0, 0), { mat: "plate-gold", weight: 0 }),
      // the lever that throws the cartridge out, in its track
      seam([[-23, -26], [-23, 20], [23, 20], [23, -26], [-23, -26]], 0.5, onDeck(0, 38)),
      sheet("hole", roundRect(2, 26, 0.4, 1), onDeck(-17, 34), { weight: 0.4 }),
      ...[-1.4, 2.6].map((x) => bar("console-cream", 1.3, 25, 1.6, 0.3, onDeck(x, 34, 0.6), { weight: 0.4, plain: true }, 1)),
      solid("famicom-red", skin([[33.4, 22.6, 60.4, 46], [35, 22, 60, 46.4], [48.6, 18.2, 52.6, 46], [49.6, 17.4, 51.4, 47]].map(([y, half, front, behind]): [number, number, number][] => [[-half, y, front], [half, y, front], [half, y, behind], [-half, y, behind]]), 24), place(), { weight: 1.2 }),
      // the power switch in its well and the square reset key
      seam([[-13, -9.4], [13, -9.4], [13, 9.4], [-13, 9.4], [-13, -9.4]], 0.4, onDeck(-43, 61), { only: "mesh" }),
      sheet("hole", roundRect(17.6, 13, 0.6, 1), onDeck(-41, 61), { weight: 0.6 }),
      solid("famicom-red", skin([[33.4, 6], [35, 6], [39, 2]].map(([y, half]): [number, number, number][] => [[-49.4, y, 60 + half], [-32.6, y, 60 + half], [-32.6, y, 60 - half], [-49.4, y, 60 - half]]), 24), place(), { weight: 0.8 }),
      seam([[-15, -9.4], [15, -9.4], [15, 9.4], [-15, 9.4], [-15, -9.4]], 0.4, onDeck(41, 62), { only: "mesh" }),
      bar("famicom-red", 16.4, 14, 5, 0.8, onDeck(37, 62.6, 0.2), { weight: 0.8 }),
      ...controller(1).map((piece) => ({ ...piece, gives: "controller-2" })),
      ...controller(-1).map((piece) => ({ ...piece, gives: "controller-1" })),
      // the cover of the expansion socket
      pushed("famicom-red", roundRect(36, 13, 3.4, 3), 4, 1, facing.front(19, 9.6, 109), { weight: 0.9 }),
      // the back: a dark strip, the sockets and the two cords
      sheet("bezel", roundRect(86, 7, 0.4, 1), facing.back(0, 15, -109.6), { weight: 0.5 }),
      ...port("barrel", facing.back(33, 7.4, -109.6)),
      ...[8, -12].map((x) => sheet("hole", roundRect(7, 3.6, 0.4, 1), facing.back(x, 6.6, -109.6), { weight: 0.4, lift: 0.14 })),
      ...pinJack("steel", 4.4, 5, facing.back(-32, 7.4, -109.6)),
      ...mirrored((s) => [
        solid("rubber-ash", skin([atDepth(circle(7, 20), 0), atDepth(circle(5.4, 20), 5)], 30), facing.back(s * 60, 17, -108), { weight: 0.7, plain: true }),
        wire("rubber", [[s * 67.4, 43.8, -78.4], [s * 67.4, 43.8, -87], [s * 70, 37, -108], [s * 69, 27, -124], [s * 65, 20, -124], [s * 60, 17, -120], [s * 60, 17, -113]], 2.6, { weight: 0.9, cordOf: s > 0 ? "controller-2" : "controller-1" }),
      ]),
      ...[[-60, 94], [60, 94], [-60, -94], [60, -94]].map(([x, z]) => sheet("rubber", circle(6, 18), facing.bottom(x, 0, z), { only: "mesh" })),
    ],
    prints: [{ id: "front", at: [0, 26.2, 91.6], turn: [-90 + SLOPE, 0, 0], w: 120, h: 8 }],
  };
}

const stoodRed = (plan: Point[], height: number) => solid("famicom-red", skin([atHeight(inset(plan, 1), 0), atHeight(plan, 1.4), atHeight(plan, height)], 24), place(), { weight: 1.4 });
