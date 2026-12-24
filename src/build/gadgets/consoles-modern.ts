// The black and white boxes of the last three console generations. Places are read off photographs of all four corners, set against each machine's own published size.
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
      sheet("hole", roundRect(15, 25, 0.6, 1), left(106, 23), { weight: 0.5, lift: 0.24 }),
      bar("shell-silver", 14, 12, 1.4, 0.4, left(128.6, 44.6, 0.3), { weight: 0.6 }),
      // the back: a band of slats, the bay with the sockets, the slot for a lock
      seam([[-w, 42], [w, 42]], 0.6, back(0, 0)),
      sheet("hole", roundRect(220, 17.6, 0.6, 1), back(49.4, 54.4), { weight: 0.7 }),
      slats("plastic-char", 38, 5.7, 2.9, 16, 5, back(49.4, 54.4), { weight: 0 }),
      sheet("plastic-char", roundRect(220, 34, 0.6, 1), back(49.4, 21.6), { weight: 0.7 }),
      ...mainsSocket(back(130, 21)),
      ...hdmiSocket(back(101, 21)),
      sheet("hole", roundRect(12, 13, 1, 1), back(77.6, 21), { weight: 0.5, lift: 0.12 }),
      sheet("plastic-grey", circle(3.6, 18), back(77.6, 21), { weight: 0.4, lift: 0.18 }),
      ...hdmiSocket(back(53, 21)),
      ...usbSocket(back(29, 27)),
      ...usbSocket(back(29, 14.6)),
      ...usbSocket(back(5, 21)),
      sheet("hole", roundRect(8, 8, 0.6, 1), back(-23.6, 21), { weight: 0.5, lift: 0.12 }),
      ...netSocket(back(-46, 21)),
      sheet("hole", roundRect(2.6, 7, 0.9, 2), back(-114, 20), { weight: 0.5 }),
      ...[[-140, 100], [140, 100], [-140, -110], [140, -110]].map(([x, z]) => sheet("rubber", circle(9, 20), facing.bottom(x, 0, z), { only: "mesh" })),
    ],
    prints: [{ id: "front", at: [-84, 60, d + 0.2], turn: [0, 0, 0], w: 100, h: 12 }],
  };
}

/** The tower of 2020: 151 mm square and 301 tall on a round foot. Its top is a hollow of 144 round holes with green deep inside, its front bare but for a round button and the disc slot low on the left. */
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
  const field = (x: number) => dots("hole", 3.6, grid(6, 11, 8.12, 8.02), back(x, 63), { seg: 14 });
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
      // the front
      stud("plastic-grey", 5.6, 0.7, 0.4, front(-59.4, 280), { weight: 0.8 }),
      sheet("led-white", circle(3.4, 24), front(-59.4, 280, 0.7), { weight: 0 }),
      sheet("hole", circle(3.7, 22), front(-59, 160), { weight: 0.6 }),
      stud("plastic-char", 3.1, 0.5, 0.2, front(-59, 160), { weight: 0 }),
      sheet("hole", [[-2.9, -145], [2.9, -145], [2.9, -3], [2, -0.8], [0, 0], [-2, -0.8], [-2.9, -3]], front(-58.8, 150.4), { weight: 0.7 }),
      sheet("hole", circle(3.7, 22), front(60.4, 40), { weight: 0.6 }),
      stud("plastic-char", 3.1, 0.5, 0.2, front(60.4, 40), { weight: 0 }),
      ...usbSocket(front(60.6, 21).multiply(place(0, 0, 0, 0, 0, 90))),
      // the back: two fields of holes with the sockets between them, a green vent near the top
      seam([[-74, FOOT + 1], [-74, H - 8], [74, H - 8], [74, FOOT + 1]], 0.6, back(0, 0)),
      field(43.6),
      field(-45),
      ...usbSocket(back(7.4, 99.6).multiply(place(0, 0, 0, 0, 0, 90)), "usb-blue"),
      ...usbSocket(back(7.4, 78.2).multiply(place(0, 0, 0, 0, 0, 90)), "usb-blue"),
      ...netSocket(back(5, 55).multiply(place(0, 0, 0, 0, 0, 90))),
      ...mainsSocket(back(7.2, 28.6).multiply(place(0, 0, 0, 0, 0, 90))),
      ...hdmiSocket(back(-8.6, 28).multiply(place(0, 0, 0, 0, 0, 90))),
      sheet("hole", roundRect(6, 31, 0.6, 1), back(-8.6, 63), { weight: 0.5 }),
      sheet("hole", roundRect(39, 6, 3, 4), back(0, 277), { weight: 0.5 }),
      ...[-15, -9, -3, 3, 9, 15].map((x) => sheet("pcb-green", roundRect(4.4, 4.4, 1.4, 2), back(x, 277), { weight: 0, lift: 0.12 })),
      sheet("plastic-black", roundRect(20, 7, 3.4, 4), back(0, 13), { weight: 0.5 }),
      // the four studs it lies on, on its right side
      ...[-64, 64].flatMap((z) => [16, 291].map((y) => stud("rubber", 6, 1.4, 0.5, facing.right(w, y, z), { weight: 0.6 }))),
    ],
    prints: [{ id: "front", at: [10, 280, w + 0.2], turn: [0, 0, 0], w: 100, h: 12 }],
  };
}

/** The small white one of the year: a slab 151 mm wide, 65 deep and 275 tall, with one big black round grille on its broad side. Its front, with the round button, is the narrow side on the right. */
export function xboxSlab(): Gadget {
  const [w, d, H] = [75.5, 32.5, 275];
  const R = 68;
  const PITCH = 5.05;
  const CENTRE = 187;
  const side = (z: number, y: number, out = 0) => facing.right(w + out, y, z);
  const back = (z: number, y: number) => facing.left(-w, y, z).multiply(place(0, 0, 0, 0, 0, -90));
  const under = (x: number, y: number, out = 0) => facing.back(x, y, -d - out);
  const rows = Array.from({ length: 27 }, (_, i) => (i - 13) * PITCH);
  const holes = rows.map((y) => rows.map((x): Point => [x, y]).filter(([x]) => Math.hypot(x, y) < R - 3.4));
  const pads = [-1, 1].flatMap((x) => [14.5, H - 9].map((y) => pushed("console-silver", roundRect(11, 3.6, 1.8, 3), 1, 0.3, under(x * 59, y), { weight: 0.4, plain: true })));
  return {
    pieces: [
      solid("console-white", skin([atDepth(roundRect(151, H, 0.8, 2), -d + 0.4), atDepth(roundRect(151, H, 0.8, 2), d - 0.4), atDepth(roundRect(150, H - 1, 0.6, 2), d)], 30), place(0, H / 2, 0), {
        weight: 1.8,
        line: skin([atDepth(roundRect(151, H, 0), -d), atDepth(roundRect(151, H, 0), d)]),
      }),
      // the grille: a round black plate, a little hollow, with a square field of holes
      sheet("hole", circle(R + 0.7, 64), facing.front(-0.5, CENTRE, d), { weight: 0.8 }),
      turned("plastic-black", [[R, 0.2], [R - 0.8, 0.7], [R - 2.4, 0.5], [0, 0.2]], facing.front(-0.5, CENTRE, d).multiply(place(0, 0, 0, 90)), { weight: 0, only: "mesh" }, 64),
      sheet("plastic-char", circle(R - 1, 48), facing.front(-0.5, CENTRE, d + 0.3), { weight: 0, only: "drawing" }),
      dots("hole", 1.75, holes, facing.front(-0.5, CENTRE, d + 0.62), { seg: 8, only: "mesh" }),
      ...holes.filter((_, i) => i % 2).map((row) => dots("console-mist", 1.5, [row.filter((_, i) => i % 2)], facing.front(-0.5, CENTRE, d + 0.62), { seg: 6, only: "drawing" })),
      // the front, on the right
      sheet("hole", circle(8.1, 32), side(14.5, 254), { weight: 0.7 }),
      sheet("plastic-char", circle(7.6, 32), side(14.5, 254), { weight: 0, lift: 0.2 }),
      sheet("led-white", circle(3.2, 20), side(14.5, 254), { weight: 0, lift: 0.3 }),
      stud("plastic-char", 3.6, 0.5, 0.2, side(-16.5, 42), { weight: 0.6 }),
      ...usbSocket(side(-16.5, 22).multiply(place(0, 0, 0, 0, 0, 90))),
      // the back, on the left: the sockets stand one under the other
      seam([[-28.5, 4], [-28.5, 271], [28.5, 271], [28.5, 4], [-28.5, 4]], 0.6, facing.left(-w, 0, 0), { weight: 0.6 }),
      seam([[-20.5, 4], [-20.5, 271]], 0.6, facing.left(-w, 0, 0), { weight: 0.4 }),
      ...netSocket(back(-13.5, 196.7)),
      ...usbSocket(back(-16, 169.5)),
      ...usbSocket(back(-16, 143.3)),
      ...hdmiSocket(back(-16, 116.5)),
      sheet("hole", roundRect(30.4, 5.7, 0.6, 1), back(-15.6, 81.2), { weight: 0.5 }),
      dots("hole", 1.35, grid(8, 2, 4, 4.2), back(-3.6, 81.2), { seg: 12 }),
      ...mainsSocket(back(-14, 36.6)),
      sheet("hole", roundRect(7, 3, 0.4, 1), back(-14, 14.6), { weight: 0.5 }),
      sheet("console-silver", roundRect(88, 19, 0.6, 1), back(14.8, 52), { weight: 0.3 }),
      // the broad side it lies on: a field of holes along the foot
      seam([[-73, 0.5], [-73, 268], [-70, 271], [70, 271], [73, 268], [73, 0.5]], 0.6, under(0, 0), { weight: 0.4 }),
      dots("hole", 1.55, [...grid(34, 5, 4.24, 4.4).map((row) => row.map(([x, y]): Point => [x, y + 2.2])), ...grid(28, 1, 4.24, 1).map((row) => row.map(([x]): Point => [x, -11]))], under(0, 25.5), { seg: 10 }),
      ...pads,
      ...[-1, 1].flatMap((x) => [-1, 1].map((z) => pushed("console-silver", roundRect(11, 3.6, 1.8, 3), 0.6, 0.2, facing.bottom(x * 62, 0, z * 24), { weight: 0, plain: true }))),
    ],
    prints: [{ id: "front", at: [0, 60, d + 0.2], turn: [0, 0, 0], w: 100, h: 20 }],
  };
}
