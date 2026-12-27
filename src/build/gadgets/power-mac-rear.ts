import { filleted } from "../forms.ts";
import type { Material } from "../kit.ts";
import { bar, circle, dots, facing, grid, type Piece, place, type Point, pushed, roundRect, sheet, stud } from "../solid.ts";
import { plate } from "./flat-shell.ts";
import { netSocket, usbSocket } from "./parts.ts";
import { BACK, type Case, mesh, plain, screw } from "./power-mac-frame.ts";
import { cardSlot } from "./usb-parts.ts";

// Coordinates on the rear are read as seen from behind. The stepped seam
// runs below the supply and around the four card brackets.
const back = (x: number, y: number, off = 0) => facing.back(-x, y, BACK - off);

function fan(c: Case, x: number, y: number): Piece[] {
  const at = back(x, y, 0.5);
  const slots = (radius: number) => Array.from({ length: 8 }, (_, i): Point[] => {
    const arc = (r: number, j: number): Point => {
      const a = (i * 45 + 3 + j * 19.5) * Math.PI / 180;
      return [r * Math.cos(a), r * Math.sin(a)];
    };
    const edge = Array.from({ length: 3 }, (_, j) => j);
    return [...edge.map((j) => arc(radius, j)), ...edge.reverse().map((j) => arc(radius - 4, j))];
  });
  return [
    sheet("hole", circle(40, 32), at, { weight: 0.7 }),
    sheet(c.model === "blue" ? c.trim : c.rim, circle(41, 32), at, { holes: [22, 28, 34, 40].flatMap(slots), ...mesh, lift: 0.2 }),
    stud(c.face, 15, 1.4, 0, at, { ...mesh, plain: true }, 18),
  ];
}

function mains(x: number, y: number, outlet: boolean): Piece[] {
  const at = back(x, y);
  const face = roundRect(25, 31, 5, 3);
  const opening = filleted([[-9, -11, 2], [9, -11, 2], [9, 7, 1], [6, 11, 1], [-6, 11, 1], [-9, 7, 1]], 2);
  return [
    pushed("plastic-char", face, 2, 0, at, plain, 1),
    sheet("hole", opening, at, { weight: 0.45, lift: 2.1 }),
    ...[[-5, -5], [5, -5], [0, 6]].map(([u, v]) => bar(outlet ? "plastic-char" : "steel", 4, 1.4, 0.8, 0, back(x + u, y + v, 2.4), mesh)),
  ];
}

function firewire(x: number, y: number, off = 0): Piece[] {
  const at = back(x, y, off);
  const rim: Point[] = [[-6, -3], [3.5, -3], [6, -1], [6, 1], [3.5, 3], [-6, 3]];
  return [
    sheet("steel", roundRect(16, 9, 0.5, 1), at, { lift: 0.3, weight: 0.45 }),
    sheet("hole", rim, at, { lift: 0.5, weight: 0.3 }),
    bar("plastic-char", 7, 1, 1, 0, back(x, y, 0.7), mesh),
  ];
}

function video(x: number, y: number, mat: Material): Piece[] {
  const at = back(x, y, 1);
  return [
    bar("steel", 34, 12, 2, 0, back(x, y, 1), plain),
    sheet(mat, [[-10, 4], [10, 4], [8, -4], [-8, -4]], at, { lift: 1.1, weight: 0.45 }),
    dots("hole", 0.63, grid(5, 3, 3.1, 2.1), back(x, y, 2.3), { seg: 5, only: "mesh" }),
    ...[-14, 14].map((u) => stud("alu-dark", 2.2, 1.1, 0, back(x + u, y, 2), mesh, 6)),
  ];
}

function dvi(x: number, y: number): Piece[] {
  return [
    bar("alu", 36, 12, 2, 0, back(x, y, 1), plain),
    sheet("plastic-white", roundRect(25, 8, 1, 1), back(x, y, 2), { weight: 0.4 }),
    dots("hole", 0.6, grid(8, 3, 2.3, 2.1), back(x - 2, y, 2.2), { seg: 4, only: "mesh" }),
    sheet("hole", roundRect(1.3, 5, 0, 1), back(x + 9, y, 2.2), mesh),
  ];
}

// The 2002 supply takes the upper right corner. The card bank and
// connector shield at left fold down, along with the perforated lower sheet.
export function mirrorSupply(c: Case): Piece[] {
  const guard = filleted([[27, 35, 4], [98, 35, 20], [98, 394, 20], [-98, 394, 20], [-98, 362, 4], [27, 362, 4]], 3);
  return [
    pushed("console-silver", guard, 6, 0, back(0, 0, -6), { plain: true, weight: 1.2 }),
    ...mains(61, 255, false),
    ...[310, 334, 358, 286].map((y) => dots("hole", 7.5, grid(3, 1, 22, 20), back(61, y, 0.4), { seg: 7, only: "mesh" })),
    dots("hole", 7.5, grid(3, 8, 22, 23), back(61, 149, 0.4), { seg: 7, only: "mesh" }),
    pushed(c.panel, roundRect(33, 9, 4, 2), 2, 0, back(-43, 374), plain),
  ];
}

export function mirrorPorts(c: Case): Piece[] {
  const cover = filleted([[-98, 36, 20], [26, 36, 3], [26, 361, 3], [-98, 361, 3]], 3);
  const vent = back(-7, 147, 0.4);
  return [
    pushed("console-silver", cover, 6, 0, back(0, 0, -6), { weight: 1.15, plain: true }),
    sheet("hole", plate(-92, 247, 17, 354, 3, 2), back(0, 0), { weight: 0.65 }),
    bar("alu", 105, 3, 17, 0, back(-38, 247, 8.5), mesh),
    bar("steel", 5, 108, 18, 0, back(16, 300, 9), mesh),
    ...[260, 282, 304, 326, 348].flatMap((y) => screw(back(16, y, 18), 1.6)),
    ...[341, 322, 303, 284, 265].map((y) => bar("steel", 89, 15, 2, 0, back(-41, y, 1), plain)),
    ...[341, 322, 303, 284].map((y) => dots("hole", 2.2, grid(14, 2, 5.6, 5.6, { stagger: true }), back(-42, y, 2.2), { seg: 4, only: "mesh" })),
    ...dvi(-62, 265),
    sheet("hole", roundRect(33, 8, 1, 1), back(-23, 265, 2), { weight: 0.4 }),
    dots("steel", 0.6, grid(10, 3, 2.4, 2), back(-23, 265, 2.2), { seg: 4, only: "mesh" }),
    dots("hole", 7.5, grid(3, 8, 20, 23), vent, { seg: 7, only: "mesh" }),
    ...netSocket(back(-72, 214, 0.4)),
    ...[195, 183].flatMap((y) => usbSocket(back(-72, y, 0.5), "plastic-white")),
    ...firewire(-72, 168, 0.4), ...firewire(-72, 155, 0.4),
    sheet("hole", roundRect(12, 12, 1, 1), back(-49, 117, 0.5), { weight: 0.45 }),
    ...[[-72, 117], [-72, 97], [-55, 97]].flatMap(([x, y]) => [
      sheet("alu", circle(6.4, 12), back(x, y, 0.4), mesh),
      sheet("hole", circle(4.3, 12), back(x, y, 0.5), { weight: 0.45 }),
    ]),
    ...screw(back(-17, 235)), ...screw(back(-17, 69)),
    stud(c.trim, 10, 0.8, 0, back(0, 54), plain, 12),
    cardSlot(back(0, 54, 1), 8, 2.6),
  ];
}

export function supply(c: Case): Piece[] {
  const fixed = filleted([
    [-98, 36, 21], [98, 36, 21], [98, 394, 22], [-98, 394, 22],
    [-98, 377, 3], [-16, 367, 8], [-16, 223, 10], [31, 180, 8], [31, 75, 7], [-98, 75, 4],
  ], 4);
  return [
    pushed(c.model === "blue" ? c.trim : c.rim, fixed, 6, 0, back(0, 0, -6), { weight: 1.25, plain: true }, 1),
    ...fan(c, 33, 318),
    ...(c.model === "silver" ? mains(28, 250, false) : [
      ...mains(16, 250, false), ...mains(54, 250, true),
      bar("button-red", 9, 12, 1, 0, back(35, 250, 1), mesh),
    ]),
    ...screw(back(1, 365)), ...screw(back(64, 222)),
    dots("hole", 2.8, grid(10, 17, 7.6, 7.6, { stagger: true, keep: (x, y) => x > -12 || y > 52 || x + y > 28 }), back(50, 136, 0.4), { seg: 4, only: "mesh" }),
    stud(c.trim, 10, 0.8, 0, back(0, 58), plain, 16),
    cardSlot(back(0, 58, 1), 8, 2.6),
    pushed(c.panel, roundRect(34, 10, 4, 2), 2.5, 0, back(-46, 365), plain, 1),
  ];
}

export function ports(c: Case): Piece[] {
  const cover = filleted([
    [-98, 76, 4], [30, 76, 7], [30, 179, 6], [-17, 222, 8], [-17, 366, 7], [-98, 376, 4],
  ], 4);
  if (c.model === "silver") return silverPorts(c, cover);
  const io = back(-55, 257);
  const blue = c.model === "blue";
  return [
    pushed(blue ? c.trim : c.rim, cover, 6, 0, back(0, 0, -6), { plain: true, weight: 1 }, 1),
    pushed(blue ? c.grip : "steel", roundRect(63, 174, 4, 2), 1, 0, io, plain, 1),
    ...firewire(-72, 330, blue ? 0 : 1), ...firewire(-72, 315, blue ? 0 : 1),
    ...(blue ? [sheet("hole", circle(6.4, 16), back(-73, 296, 1), { weight: 0.45 })] : []),
    ...netSocket(back(-72, 277, 1)),
    sheet("hole", roundRect(12, 12, 0.5, 1), back(-36, blue ? 292 : 219, 1), { weight: 0.4 }),
    ...[-75, -67].flatMap((x) => usbSocket(back(x, 240, 1).multiply(place(0, 0, 0, 0, 0, 90)), "plastic-white")),
    ...(blue ? [[-72, 219], [-57, 219]] : [[-72, 219], [-72, 204]]).map(([x, y]) => sheet("hole", circle(4.5, 12), back(x, y, 1), { weight: 0.45 })),
    ...screw(back(-34, 332, 1), 3), ...screw(back(-34, 184, 1), 3),
    sheet("hole", plate(-90, 91, 7, 168, 3, 2), back(0, 0), { weight: 0.55 }),
    ...[158, 139, 120, 101].map((y) => bar("steel", 91, 15, 1.5, 0, back(-41, y, 0.9), plain)),
    ...video(-59, 158, blue ? "plastic-char" : "plastic-blue"),
    ...(blue ? [] : dvi(-22, 158)),
    ...[139, 120, 101].map((y) => sheet("alu-dark", roundRect(74, 3, 1, 1), back(-39, y, 2), { ...mesh, lift: 0.1 })),
  ];
}

// The Quicksilver has five brackets. The audio sockets are above the
// Ethernet jack and the stacked FireWire pair, with the USB pair below.
function silverPorts(c: Case, cover: Point[]): Piece[] {
  return [
    pushed(c.rim, cover, 6, 0, back(0, 0, -6), { plain: true, weight: 1 }),
    pushed("steel", roundRect(63, 181, 4, 2), 1, 0, back(-55, 257), plain),
    ...[330, 315].map((y) => sheet("hole", circle(4, 12), back(-73, y, 1), { weight: 0.45 })),
    sheet("hole", roundRect(12, 12, 0.5, 1), back(-42, 320, 1), { weight: 0.4 }),
    ...netSocket(back(-72, 259, 1)),
    ...firewire(-72, 239, 1), ...firewire(-72, 224, 1),
    ...[-76, -67].flatMap((x) => usbSocket(back(x, 202, 1).multiply(place(0, 0, 0, 0, 0, 90)), "plastic-white")),
    dots("hole", 1.8, grid(5, 13, 5.2, 5.2, { stagger: true }), back(-40, 265, 1.4), { seg: 4, only: "mesh" }),
    sheet("hole", plate(-90, 81, 11, 176, 3, 2), back(0, 0), { weight: 0.55 }),
    ...[166, 147, 128, 109, 90].map((y) => bar("steel", 91, 15, 1.5, 0, back(-41, y, 0.9), plain)),
    ...video(-23, 166, "plastic-char"),
    ...dvi(-62, 166),
    ...[147, 128, 109, 90].map((y) => sheet("alu-dark", roundRect(74, 3, 1, 1), back(-39, y, 2), { ...mesh, lift: 0.1 })),
  ];
}
