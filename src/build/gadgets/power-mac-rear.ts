import { outline, port, type PortKind, PORTS } from "../ports.ts";
import { filleted } from "../forms.ts";
import type { Material } from "../kit.ts";
import { bar, circle, dots, facing, grid, type Piece, place, type Point, pushed, roundRect, sheet, stud } from "../solid.ts";
import { plate } from "./flat-shell.ts";
import { BACK, type Case, mesh, plain, screw } from "./power-mac-frame.ts";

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

// The plates of a rear are drawn with their holes already in them, so each socket is told where its own is.
type Hole = { x: number; y: number; points: Point[] };

function sockets() {
  const holes: Hole[] = [];
  const pieces: Piece[] = [];
  return {
    pieces,
    // the holes that fall on a plate whose middle is at x and y, in the plate's own terms
    on: (x: number, y: number, width: number, height: number): Point[][] => holes
      .filter((h) => Math.abs(h.x - x) < width / 2 && Math.abs(h.y - y) < height / 2)
      .map((h) => h.points.map(([u, v]): Point => [u - x, v - y])),
    put(kind: PortKind, x: number, y: number, off: number, turn = 0, colour: Material = "plastic-black") {
      const sound = kind === "audio";
      const [cos, sin] = [Math.cos(turn * Math.PI / 180), Math.sin(turn * Math.PI / 180)];
      const rim = sound ? circle(2, 12) : outline(PORTS[kind], 12).map(([u, v]): Point => [u * 1.02, v * 1.03]);
      holes.push({ x, y, points: rim.map(([u, v]): Point => [x + u * cos - v * sin, y + u * sin + v * cos]) });
      const made = port(kind, back(x, y, off).multiply(place(0, 0, 0, 0, 0, turn)), colour, false, 12);
      made[0].mesh.userData.open = true;
      if (sound) pieces.push(sheet("alu", circle(4.5, 12), back(x, y, off + 0.05), { ...mesh, holes: [circle(2, 12)] }));
      pieces.push(...made);
    },
  };
}

type Sockets = ReturnType<typeof sockets>;

// a card's monitor sockets, each on its own steel plate
function video(s: Sockets, x: number, y: number, colour: Material) {
  s.put("vga", x, y, 2.1, 0, colour);
  s.pieces.push(sheet("steel", roundRect(34, 12, 1, 1), back(x, y, 2), { holes: s.on(x, y, 34, 12), ...plain }));
}

function dvi(s: Sockets, x: number, y: number) {
  s.put("dvi-i", x, y, 2.1, 0, "plastic-white");
  s.pieces.push(sheet("alu", roundRect(36, 12, 1, 1), back(x, y, 2), { holes: s.on(x, y, 36, 12), ...plain }));
}

// The 2002 supply takes the upper right corner. The card bank and
// connector shield at left fold down, along with the perforated lower sheet.
export function mirrorSupply(c: Case): Piece[] {
  const guard = filleted([[27, 35, 4], [98, 35, 20], [98, 394, 20], [-98, 394, 20], [-98, 362, 4], [27, 362, 4]], 3);
  const s = sockets();
  s.put("mains-c14", 61, 255, 2.1, -90);
  return [
    sheet("console-silver", guard, back(0, 0), { holes: s.on(0, 0, 300, 900), plain: true, weight: 1.2 }),
    sheet("plastic-char", roundRect(25, 31, 5, 3), back(61, 255), { holes: s.on(61, 255, 25, 31), lift: 2, plain: true }),
    ...s.pieces,
    ...[310, 334, 358, 286].map((y) => dots("hole", 7.5, grid(3, 1, 22, 20), back(61, y, 0.4), { seg: 7, only: "mesh" })),
    dots("hole", 7.5, grid(3, 8, 22, 23), back(61, 149, 0.4), { seg: 6, only: "mesh" }),
    pushed(c.panel, roundRect(33, 9, 4, 2), 2, 0, back(-43, 374), plain),
  ];
}

// a card's bracket, holed where its monitor sockets come through
const bracket = (s: Sockets, y: number, off: number, width = 91): Piece => sheet("steel", roundRect(width, 15, 1, 1), back(-41, y, off), { holes: s.on(-41, y, width, 15), ...plain });

export function mirrorPorts(c: Case): Piece[] {
  const cover = filleted([[-98, 36, 20], [26, 36, 3], [26, 361, 3], [-98, 361, 3]], 3);
  const vent = back(-7, 147, 0.4);
  const s = sockets();
  dvi(s, -62, 265);
  s.put("adc", -23, 265, 2, 0, "plastic-white");
  s.put("ethernet", -72, 214, 0.4);
  for (const y of [195, 183]) s.put("usb-a", -72, y, 0.5, 0, "plastic-white");
  for (const y of [168, 155]) s.put("firewire-400", -72, y, 0.4, 180);
  s.put("rj-11", -49, 117, 0.5);
  for (const [x, y] of [[-72, 117], [-72, 97], [-55, 97]]) s.put("audio", x, y, 0.4);
  return [
    sheet("console-silver", cover, back(0, 0), { holes: s.on(0, 0, 300, 900), plain: true, weight: 1.15 }),
    sheet("hole", plate(-92, 247, 17, 354, 3, 2), back(0, 0), { holes: s.on(-37.5, 300.5, 109, 107), weight: 0.65 }),
    bar("alu", 105, 3, 17, 0, back(-38, 247, 8.5), mesh),
    bar("steel", 5, 108, 18, 0, back(16, 300, 9), mesh),
    ...[260, 282, 304, 326, 348].flatMap((y) => screw(back(16, y, 18), 1.6)),
    ...[341, 322, 303, 284].map((y) => bar("steel", 89, 15, 2, 0, back(-41, y, 1), plain)),
    bracket(s, 265, 2, 89),
    ...[341, 322, 303, 284].map((y) => dots("hole", 2.2, grid(14, 2, 5.6, 5.6, { stagger: true }), back(-42, y, 2.2), { seg: 4, only: "mesh" })),
    dots("hole", 7.5, grid(3, 8, 20, 23), vent, { seg: 6, only: "mesh" }),
    ...s.pieces,
    ...screw(back(-17, 235)), ...screw(back(-17, 69)),
    stud(c.trim, 10, 0.8, 0, back(0, 54), plain, 12),
    sheet("hole", roundRect(8, 2.6, 0.4, 2), back(0, 54, 1), { weight: 0.4, lift: 0.05 }),
  ];
}

export function supply(c: Case): Piece[] {
  const fixed = filleted([
    [-98, 36, 21], [98, 36, 21], [98, 394, 22], [-98, 394, 22],
    [-98, 377, 3], [-16, 367, 8], [-16, 223, 10], [31, 180, 8], [31, 75, 7], [-98, 75, 4],
  ], 4);
  // the sockets lie on their sides, the earth to the right
  const s = sockets();
  const inlets: (readonly [number, PortKind])[] = c.model === "silver" ? [[28, "mains-c14"]] : [[16, "mains-c14"], [54, "mains-c13"]];
  for (const [x, kind] of inlets) s.put(kind, x, 250, 2.1, -90);
  return [
    sheet(c.model === "blue" ? c.trim : c.rim, fixed, back(0, 0), { holes: s.on(0, 0, 300, 900), plain: true, weight: 1.25 }),
    ...fan(c, 33, 318),
    ...inlets.map(([x]) => sheet("plastic-char", roundRect(25, 31, 5, 3), back(x, 250), { holes: s.on(x, 250, 25, 31), lift: 2, plain: true })),
    ...s.pieces,
    ...(c.model === "silver" ? [] : [bar("button-red", 9, 12, 1, 0, back(35, 250, 1), mesh)]),
    ...screw(back(1, 365)), ...screw(back(64, 222)),
    dots("hole", 2.8, grid(10, 17, 7.6, 7.6, { stagger: true, keep: (x, y) => x > -12 || y > 52 || x + y > 28 }), back(50, 136, 0.4), { seg: 4, only: "mesh" }),
    stud(c.trim, 10, 0.8, 0, back(0, 58), plain, 16),
    sheet("hole", roundRect(8, 2.6, 0.4, 2), back(0, 58, 1), { weight: 0.4, lift: 0.05 }),
    pushed(c.panel, roundRect(34, 10, 4, 2), 2.5, 0, back(-46, 365), plain, 1),
  ];
}

export function ports(c: Case): Piece[] {
  const cover = filleted([
    [-98, 76, 4], [30, 76, 7], [30, 179, 6], [-17, 222, 8], [-17, 366, 7], [-98, 376, 4],
  ], 4);
  if (c.model === "silver") return silverPorts(c, cover);
  const blue = c.model === "blue";
  const s = sockets();
  for (const y of [330, 315]) s.put("firewire-400", -72, y, blue ? 0 : 1, 180);
  if (blue) s.put("adb", -73, 296, 1);
  s.put("ethernet", -72, 277, 1);
  s.put("rj-11", -36, blue ? 292 : 219, 1);
  for (const x of [-75, -67]) s.put("usb-a", x, 240, 1, 90, "plastic-white");
  for (const [x, y] of blue ? [[-72, 219], [-57, 219]] : [[-72, 219], [-72, 204]]) s.put("audio", x, y, 1);
  video(s, -59, 158, blue ? "plastic-char" : "plastic-blue");
  if (!blue) dvi(s, -22, 158);
  return [
    sheet(blue ? c.trim : c.rim, cover, back(0, 0), { holes: s.on(0, 0, 300, 900), plain: true, weight: 1 }),
    sheet(blue ? c.grip : "steel", roundRect(63, 174, 4, 2), back(-55, 257, 1), { holes: s.on(-55, 257, 63, 174), plain: true }),
    ...screw(back(-34, 332, 1), 3), ...screw(back(-34, 184, 1), 3),
    sheet("hole", plate(-90, 91, 7, 168, 3, 2), back(0, 0), { holes: s.on(-41.5, 129.5, 97, 77), weight: 0.55 }),
    bracket(s, 158, 1.6),
    ...[139, 120, 101].map((y) => bar("steel", 91, 15, 1.5, 0, back(-41, y, 0.9), plain)),
    ...[139, 120, 101].map((y) => sheet("alu-dark", roundRect(74, 3, 1, 1), back(-39, y, 2), { ...mesh, lift: 0.1 })),
    ...s.pieces,
  ];
}

// The Quicksilver has five brackets. The audio sockets are above the
// Ethernet jack and the stacked FireWire pair, with the USB pair below.
function silverPorts(c: Case, cover: Point[]): Piece[] {
  const s = sockets();
  for (const y of [330, 315]) s.put("audio", -73, y, 1);
  s.put("rj-11", -42, 320, 1);
  s.put("ethernet", -72, 259, 1);
  for (const y of [239, 224]) s.put("firewire-400", -72, y, 1, 180);
  for (const x of [-76, -67]) s.put("usb-a", x, 202, 1, 90, "plastic-white");
  video(s, -23, 166, "plastic-char");
  dvi(s, -62, 166);
  return [
    sheet(c.rim, cover, back(0, 0), { holes: s.on(0, 0, 300, 900), plain: true, weight: 1 }),
    sheet("steel", roundRect(63, 181, 4, 2), back(-55, 257, 1), { holes: s.on(-55, 257, 63, 181), plain: true }),
    dots("hole", 1.8, grid(5, 13, 5.2, 5.2, { stagger: true }), back(-40, 265, 1.4), { seg: 4, only: "mesh" }),
    sheet("hole", plate(-90, 81, 11, 176, 3, 2), back(0, 0), { holes: s.on(-39.5, 128.5, 101, 95), weight: 0.55 }),
    bracket(s, 166, 1.6),
    ...[147, 128, 109, 90].map((y) => bar("steel", 91, 15, 1.5, 0, back(-41, y, 0.9), plain)),
    ...[147, 128, 109, 90].map((y) => sheet("alu-dark", roundRect(74, 3, 1, 1), back(-39, y, 2), { ...mesh, lift: 0.1 })),
    ...s.pieces,
  ];
}
