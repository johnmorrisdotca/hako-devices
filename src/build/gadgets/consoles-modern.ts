// The black and white boxes of the last three console generations. Places are read off photographs of all four corners, set against each machine's own published size.
import { port } from "../ports.ts";
import { own } from "../ports-own.ts";
import { CylinderGeometry } from "three";
import { inside } from "../bore.ts";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { disc } from "../kit.ts";
import { across, atDepth, atHeight, bar, circle, dots, facing, type Gadget, grid, place, type Point, pushed, roundRect, sheet, skin, solid, stud, surface, turned } from "../solid.ts";
import { hdmiSocket, mainsSocket, netSocket, seam, slats, usbSocket } from "./parts.ts";

/**
 * The big black box of 2013: 333 by 274 by 79 mm. Its top is half gloss and half ribbed grille, its front half matt with the bright line of the disc slot and half gloss, its lower front edge cut
 * back, slanted slats along both sides and across the back.
 */
export function xboxOne(): Gadget {
  const [w, d, H] = [166.5, 137, 79];
  const side: Point[] = [[-d, 0], [118, 0], [d, 13], [d, 73], [131, H], [-d, H]];
  const top = (x: number, z: number, out = 0) => facing.top(x, H + out, z);
  const front = (x: number, y: number, out = 0) => facing.front(x, y, d + out);
  const back = (x: number, y: number, out = 0) => facing.back(x, y, -d - out);
  const right = (z: number, y: number, out = 0) => facing.right(w + out, y, z);
  const left = (z: number, y: number, out = 0) => facing.left(-w - out, y, z);
  const RIBS = 42;
  // the slats stop above the cut corner under the front
  const corner = (towards: 1 | -1) => (x: number) => Math.max(0, x * towards - 113) * 0.62;
  return {
    pieces: [
      solid("plastic-black", skin([across(side, -w), across(side, w)], 20), place(), { weight: 1.8, crease: 20 }),
      // the top: gloss on the left, ribs on the right
      sheet("bezel", [[-w + 0.6, -131], [-0.6, -131], [-0.6, d - 3], [-w + 0.6, d - 3]], top(0, 0), { weight: 0.7 }),
      sheet("hole", [[1.4, -128], [w - 5, -128], [w - 5, d - 6], [1.4, d - 6]], top(0, 0), { weight: 0.7 }),
      ...Array.from({ length: RIBS }, (_, i) => bar("plastic-char", w - 6.6, 1.3, 4, 0.4, place((w - 3.6) / 2, H + 0.3, 125 - i * 6.12), { weight: 0.45, group: "ribs", plain: true }, 1)),
      // the front: the slot in its bright line, the gloss half with its round button
      sheet("bezel", [[0.4, 13.4], [w - 0.4, 13.4], [w - 0.4, 72.6], [0.4, 72.6]], front(0, 0), { weight: 0.8 }),
      sheet("shell-silver", roundRect(w - 1, 5, 0, 1), front(-w / 2, 44.6), { weight: 0.6 }),
      sheet("hole", [[-146, -1.7], [-17, -1.7], [-20.6, 1.7], [-142.4, 1.7]], front(0, 44.6), { weight: 0.5, lift: 0.12 }),
      sheet("band-grey", circle(7.6, 32), front(131.4, 44.6), { weight: 0.5, lift: 0.12, holes: [circle(6.4, 32)] }),
      // the sides
      sheet("hole", [[-126, -20], [130, -20], [130, 26], [-134, 26], [-134, -14]], right(0, 27.6), { weight: 0.7 }),
      slats("plastic-char", 42, 6.16, 3.3, 44, 12, right(0, 30.6), { weight: 0, cut: corner(-1) }),
      sheet("hole", [[-130, -34], [122, -34], [134, -26], [134, 36], [-130, 36]], left(0, 39), { weight: 0.7 }),
      slats("plastic-char", 42, 6.16, 3.3, 68, 17, left(0, 40), { weight: 0, cut: corner(1) }),
      sheet("plastic-black", roundRect(21, 34, 1, 1), left(106, 23), { weight: 0.6, lift: 0.18 }),
      ...usbSocket(left(106, 23).multiply(place(0, 0, 0.24, 0, 0, 90))),
      bar("shell-silver", 14, 12, 1.4, 0.4, left(128.6, 44.6, 0.3), { weight: 0.6 }),
      // the back: a band of slats, the bay with the sockets, the slot for a lock
      seam([[-w, 42], [w, 42]], 0.6, back(0, 0)),
      sheet("hole", roundRect(220, 17.6, 0.6, 1), back(49.4, 54.4), { weight: 0.7 }),
      slats("plastic-char", 38, 5.7, 2.9, 16, 5, back(49.4, 54.4), { weight: 0 }),
      sheet("plastic-char", roundRect(220, 34, 0.6, 1), back(49.4, 21.6), { weight: 0.7 }),
      // the lead of the power brick: a long mouth with two round barrels in it
      ...own(roundRect(24, 12, 5.9, 4), back(130, 21), { deep: 9, weight: 0.5, lift: 0.12 }),
      ...[-5.5, 5.5].map((x) => solid("port-metal", inside(new CylinderGeometry(3.6, 3.6, 8, 14, 1, true).rotateX(Math.PI / 2).translate(x, 0, -5)), back(130, 21), { only: "mesh" })),
      ...hdmiSocket(back(101, 21)),
      ...own(roundRect(12, 13, 1, 1), back(77.6, 21), { pins: [5, 5], weight: 0.5, lift: 0.12 }),
      ...hdmiSocket(back(53, 21)),
      ...usbSocket(back(29, 27)),
      ...usbSocket(back(29, 14.6)),
      ...usbSocket(back(5, 21)),
      ...port("toslink", back(-23.6, 21)),
      ...netSocket(back(-46, 21)),
      ...port("kensington", back(-114, 20).multiply(place(0, 0, 0, 0, 0, 90))),
      ...[[-140, 100], [140, 100], [-140, -110], [140, -110]].map(([x, z]) => sheet("rubber", circle(9, 20), facing.bottom(x, 0, z), { only: "mesh" })),
    ],
    prints: [{ id: "front", at: [-84, 60, d + 0.2], turn: [0, 0, 0], w: 100, h: 12 }],
  };
}

/**
 * The tower of 2020: 151 mm square and 301 tall on a round foot. Its top is a hollow of 144 round holes with green deep inside, its front bare but for a round button and the disc slot low on the left.
 * The places on the front are followed on a photograph that is free to use (Wikimedia Commons, Xbox series X (50648118708), by Ian Hughes, CC BY 2.0), set straight for its slant. No photograph of the
 * back is free to follow: what is there, how many and in which order is looked up on other photographs, and the places are worked out here from the size of the case.
 */
export function xboxTower(): Gadget {
  const [w, H, FOOT] = [75.5, 301, 5];
  const front = (x: number, y: number, out = 0) => facing.front(x, y, w + out);
  // from behind: across is counted from the viewer's left
  const back = (x: number, y: number, out = 0) => facing.back(-x, y, -w - out);
  const lip = 71.6;
  const hollow = (x: number, z: number) => H - 0.4 - 6.4 * (1 - (x / lip) ** 2) * (1 - (z / lip) ** 2);
  const steps = Array.from({ length: 13 }, (_, i) => -lip + (2 * lip * i) / 12);
  const at = Array.from({ length: 12 }, (_, i) => (i - 5.5) * 11.55);
  const holes = (r: number, up: number, shift: number, keep: (x: number, z: number) => boolean) =>
    mergeGeometries(at.flatMap((z) => at.filter((x) => keep(x, z)).map((x) => disc(r, 16).rotateX(-Math.PI / 2).translate(x, hollow(x, z) + up, z + shift))));
  // the back, lowest third: two fields of 6 by 11 round holes with a strip of 30 mm between them, a margin of 11 mm at each side
  const [STRIP, HOLE] = [15, 8.25];
  const field = (side: 1 | -1) => dots("hole", 3.5, grid(6, 11, HOLE, HOLE), back(side * (STRIP + 3 * HOLE), 19 + 5 * HOLE));
  const upright = (at: ReturnType<typeof place>) => at.multiply(place(0, 0, 0, 0, 0, 90));
  // the four sockets of the right column, one over the other from 100 mm down to 22 mm, with the same gap between each two
  const column = ((lengths: readonly number[]) => {
    const gap = (78 - lengths.reduce((sum, length) => sum + length, 0)) / (lengths.length - 1);
    let from = 100;
    return lengths.map((length) => {
      from -= length + gap;
      return from + gap + length / 2;
    });
  })([14.4, 14.4, 15.6, 19]);
  return {
    pieces: [
      turned("plastic-black", [[66, 0], [69.4, 0.8], [70, FOOT + 0.4]], place(), { weight: 1, only: "mesh" }, 48),
      solid("plastic-black", skin([atHeight(roundRect(151, 151, 1, 2), FOOT), atHeight(roundRect(151, 151, 1, 2), H - 0.6), atHeight(roundRect(149.8, 149.8, 0.8, 2), H), atHeight(roundRect(2 * lip, 2 * lip, 0.6, 2), H), atHeight(roundRect(2 * lip, 2 * lip, 0.6, 2), H - 1)], 30, [true, false]), place(), {
        weight: 1.8,
        line: skin([atHeight(roundRect(151, 151, 0), FOOT), atHeight(roundRect(151, 151, 0), H)]),
      }),
      solid("plastic-black", surface(steps.map((z) => steps.map((x): [number, number, number] => [x, hollow(x, -z), -z])), 60), place(), { weight: 0.8, line: sheet("hole", roundRect(2 * lip, 2 * lip, 0), facing.top(0, 0, 0)).mesh.clone().rotateX(-Math.PI / 2).translate(0, H, 0) }),
      solid("hole", holes(4.3, 0.12, 0, () => true), place(), { only: "mesh" }),
      solid("pcb-green", holes(2.7, 0.2, 1.1, (x, z) => Math.hypot(x, z) < 46), place(), { only: "mesh" }),
      ...at.filter((z) => Math.abs(z) < 60).map((z) => dots("console-key", 3.3, [at.map((x): Point => [x * 0.93, 0])], facing.top(0, H + 0.2, z * 0.93), { only: "drawing" })),
      ...at.filter((z) => Math.abs(z) < 40).map((z) => dots("pcb-green", 2.4, [at.filter((x) => Math.hypot(x, z) < 46).map((x): Point => [x * 0.93, 0])], facing.top(0, H + 0.4, z * 0.93 + 1), { only: "drawing" })),
      // the front: the round button high on the left with its ring, the small round key and the disc slot under it, a small round key and a socket low on the right
      stud("plastic-black", 7, 0.5, 0.3, front(-58.5, 279.5), { weight: 0.6 }),
      sheet("led-white", circle(4.9, 32), front(-58.5, 279.5, 0.56), { weight: 0, holes: [circle(4.1, 32)] }),
      stud("plastic-char", 3.4, 0.4, 0.2, front(-58.5, 156.2), { weight: 0.5 }),
      sheet("plastic-char", roundRect(6, 139.5, 3, 4), front(-58, 76.75), { weight: 0.5, lift: 0.1 }),
      sheet("hole", roundRect(2.6, 136, 1.3, 3), front(-58, 76.75), { weight: 0, lift: 0.16 }),
      stud("plastic-char", 2.6, 0.4, 0.2, front(62, 41.3), { weight: 0.5 }),
      ...usbSocket(upright(front(62, 21.9))),
      // the back: the two fields of holes with the sockets between them, a plain plate over them where the label is, a green vent near the top
      field(-1),
      field(1),
      ...usbSocket(upright(back(7, column[0]))),
      ...usbSocket(upright(back(7, column[1]))),
      ...netSocket(upright(back(7, column[2]))),
      ...mainsSocket(upright(back(7, column[3]))),
      ...own(roundRect(6, 32, 0.6, 2), back(-7, (column[1] + column[2]) / 2), { pins: [10], deep: 8, weight: 0.5, lift: 0.12 }),
      ...hdmiSocket(upright(back(-7, column[3]))),
      sheet("hole", roundRect(20, 6.4, 3.2, 3), back(0, 12), { weight: 0.5, lift: 0.12 }),
      sheet("plastic-char", roundRect(138, 24, 1, 2), back(0, 128), { weight: 0.4, lift: 0.1 }),
      sheet("hole", roundRect(40, 6.4, 3.2, 3), back(0, 280), { weight: 0.5, lift: 0.12 }),
      dots("pcb-green", 2.2, [[-13.5, -4.5, 4.5, 13.5].map((x): Point => [x, 0])], back(0, 280, 0.2)),
      // the four studs it lies on, on its right side
      ...[-64, 64].flatMap((z) => [16, 291].map((y) => stud("rubber", 6, 1.4, 0.5, facing.right(w, y, z), { weight: 0.6 }))),
    ],
    prints: [{ id: "front", at: [10, 280, w + 0.2], turn: [0, 0, 0], w: 100, h: 12 }],
  };
}

/**
 * The small white one of the year: a slab 151 mm wide, 65 deep and 275 tall, with one big black round grille on its broad side. Its front, with the round button, is the narrow side on the right.
 * No photograph of it is free to follow, so nothing is followed: its three sizes are the maker's, what is on each side, how many and in which order is looked up on photographs, and the places are
 * worked out here. The grille is nine tenths of the width across with its middle two thirds of the way up, its holes 33 across on a square grid. The holes of the top end are an estimate.
 */
export function xboxSlab(): Gadget {
  const [w, d, H] = [75.5, 32.5, 275];
  const [R, UP, PITCH] = [68, 186, 4.1];
  const front = (z: number, y: number, out = 0) => facing.right(w + out, y, z);
  const back = (z: number, y: number, out = 0) => facing.left(-w - out, y, z);
  const under = (x: number, y: number, out = 0) => facing.back(x, y, -d - out);
  const upright = (at: ReturnType<typeof place>) => at.multiply(place(0, 0, 0, 0, 0, 90));
  const slab = (less: number, r: number) => roundRect(151 - less, H - less, r, 3).map(([x, y]): Point => [x, y + H / 2]);
  const holes = (every: number) => grid(33, 33, PITCH, PITCH, { keep: (x, y) => Math.hypot(x, y) < R - 2.4 && Math.round(x / PITCH) % every === 0 && Math.round(y / PITCH) % every === 0 });
  // the back: seven things one over the other on the upper three quarters, with the same gap between each two; how long each is, from the lowest up
  const LONG = [15.6, 14.4, 14.4, 15.2, 32, 19, 7] as const;
  const gap = (200 - LONG.reduce((sum, length) => sum + length, 0)) / (LONG.length - 1);
  const rise = LONG.map((length, i) => 65 + LONG.slice(0, i).reduce((sum, before) => sum + before + gap, 0) + length / 2);
  const socket = (i: number, z = -10) => upright(back(z, rise[i]));
  return {
    pieces: [
      solid("console-white", skin([atDepth(slab(1.6, 1.6), -d), atDepth(slab(0, 2.4), -d + 0.8), atDepth(slab(0, 2.4), d - 0.8), atDepth(slab(1.6, 1.6), d)], 30), place(), {
        weight: 1.8,
        line: skin([atDepth(slab(0, 0), -d), atDepth(slab(0, 0), d)]),
      }),
      // the grille: a round black plate with a square field of holes
      sheet("plastic-black", circle(R, 72), facing.front(0, UP, d), { weight: 0.9, lift: 0.1 }),
      dots("hole", 1.4, holes(1), facing.front(0, UP, d + 0.16), { only: "mesh", seg: 6 }),
      dots("console-key", 2.2, holes(2), facing.front(0, UP, d + 0.16), { only: "drawing" }),
      // the front, on the right: the round button with its ring near the top, a socket and a small round key near the foot
      stud("console-white", 6.2, 0.5, 0.3, front(2, H - 33), { weight: 0.6 }),
      sheet("console-mist", circle(4.4, 32), front(2, H - 33, 0.56), { weight: 0, holes: [circle(3.7, 32)] }),
      ...usbSocket(upright(front(-13, 27))),
      stud("console-mist", 2.4, 0.4, 0.2, front(-13, 44), { weight: 0.5 }),
      // the back, on the left: the network socket, two sockets, the screen socket, the slot for more storage with its small holes, the mains socket and the slot for a lock; a plain plate where the label is
      ...netSocket(socket(0)),
      ...usbSocket(socket(1)),
      ...usbSocket(socket(2)),
      ...hdmiSocket(socket(3)),
      ...own(roundRect(32, 6, 0.6, 2), socket(4), { pins: [10], weight: 0.5, lift: 0.12 }),
      dots("hole", 0.8, grid(8, 2, 2.6, 2.6), socket(4).multiply(place(0, -8.4, 0.1))),
      ...mainsSocket(socket(5)),
      ...port("kensington", socket(6)),
      sheet("console-silver", roundRect(22, 96, 1, 2), back(15, 222), { weight: 0.3, lift: 0.08 }),
      // the top end: a field of round holes
      dots("hole", 2.2, grid(19, 7, 7.2, 7.2), facing.top(0, H + 0.06, 0)),
      // the broad side it lies on: the line of its panel, a line across the middle, a field of holes along the foot with two pads in its last row, and two small pads at the other end
      seam([...slab(6, 3), slab(6, 3)[0]], 0.5, under(0, 0)),
      seam([[-72.5, 140], [72.5, 140]], 0.4, under(0, 0)),
      dots("hole", 1.35, grid(34, 6, 4.25, 4.25, { keep: (x, y) => y > -10 || Math.abs(x) < 51 }), under(0, 11 + 2.5 * 4.25, 0.06)),
      ...[-1, 1].map((x) => pushed("console-silver", roundRect(19, 6.5, 3.2, 3), 0.8, 0.3, under(x * 61.5, 11), { weight: 0.5 })),
      ...[-1, 1].map((x) => pushed("console-silver", roundRect(10, 3, 1.5, 3), 0.8, 0.3, under(x * 60, H - 6), { weight: 0.5 })),
    ],
    prints: [{ id: "front", at: [0, 60, d + 0.2], turn: [0, 0, 0], w: 100, h: 12 }],
  };
}
