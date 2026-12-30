// The PS one (SCPH-100) and the slim PlayStation 2. Outlines and places follow photographs from the front and back corners,
// scaled to the published sizes. Heights, travels and what no photograph shows are estimated.
import { port } from "../ports.ts";
import { own } from "../ports-own.ts";
import type { DeviceState } from "../../moving.ts";
import { type Doored, doorOf } from "../doors.ts";
import { filleted } from "../forms.ts";
import type { Material } from "../kit.ts";
import type { Lay } from "../placing.ts";
import { circle, facing, inset, type Piece, place, type Point, pushed, roundRect, sheet, skin, solid, stood, stud, turned } from "../solid.ts";
import { letter } from "./controllers.ts";
import { layer } from "./flat-shell.ts";
import { seam } from "./parts.ts";
import { printed } from "./printed.ts";

/** A flat part of a top deck: an outline seen from above ([x, away from the viewer]) from one height to another, its upper edge rounded. */
const deck = (mat: Material, outline: readonly Point[], y0: number, y1: number, edge: number, holes: readonly (readonly Point[])[] = [], weight = 1.2) =>
  solid(mat, layer(outline, 0, y1 - y0, holes, [0, edge]), place(0, y0, 0, -90), { weight, crease: 40 });

const ONE_WHITE = "psone-grey";

// the lid from above: a circle round the spindle and the flat tongue that runs back to its hinge
const LID: Point[] = [[40, 69.5], [-40, 69.5], ...Array.from({ length: 37 }, (_, k): Point => {
  const a = ((130.2 + (279.6 * k) / 36) * Math.PI) / 180;
  return [62 * Math.cos(a), -4 + 62 * Math.sin(a)];
})];

/** A controller socket: its frame proud of the face, the deep mouth and the three groups of contacts. `s` sizes it: 1 is 48 mm wide. */
function padSocket(at: ReturnType<typeof place>, mat: Material, s = 1): Piece[] {
  const sized = (points: readonly Point[]) => points.map(([u, v]): Point => [u * s, v * s]);
  const mouth = filleted([[-22, -4.6, 3], [22, -4.6, 3], [22, 5, 1.2], [-22, 5, 1.2]], 3);
  return [
    pushed(mat, sized(roundRect(48, 13.6, 2.4, 3)), 1.6, 0.5, at, { weight: 0.6 }, 2),
    sheet("hole", sized(mouth), at.clone().multiply(place(0, 0, 1.6)), { weight: 0.5 }),
    ...[-13.6, 0, 13.6].flatMap((x) => [
      pushed("console-mist", sized(roundRect(11.4, 6.2, 2.4, 3).map(([u, v]): Point => [u + x, v - 0.3])), 1.2, 0.35, at.clone().multiply(place(0, 0, 1)), { only: "mesh", weight: 0 }, 1),
      ...[-3.4, 0, 3.4].map((u) => sheet("hole", circle(0.95 * s, 10, (x + u) * s, -0.3 * s), at.clone().multiply(place(0, 0, 2.26)), { weight: 0, only: "mesh" })),
    ]),
  ];
}

export function psOne(_lay?: Lay, state?: DeviceState): Doored {
  const plan = filleted([[-96.5, -72, 30], [96.5, -72, 30], [96.5, 72, 24], [-96.5, 72, 24]], 8);
  const row = (by: number, y: number) => inset(plan, by).map(([x, v]): [number, number, number] => [x, y, -v]);
  const top = (x: number, z: number, lift = 0) => facing.top(x, 36.6 + lift, z);
  const front = (x: number, y: number, out = 0) => facing.front(x, y, 72 + out);
  const back = (x: number, y: number, out = 0) => facing.back(x, y, -72 - out);
  const round = (name: string, x: number, z: number): Piece[] => [
    sheet("grey-shade", circle(14.3, 40), top(x, z), { only: "mesh", weight: 0 }),
    pushed(ONE_WHITE, circle(13.5, 40), 1.5, 0.9, top(x, z, -0.1), { weight: 0.6, press: { names: [name], travel: 0.8 } }, 3),
  ];
  const eject = { names: ["eject"], travel: 0.8 };
  const power = { names: ["power"], travel: 0.8 };
  return {
    pieces: [
      solid(ONE_WHITE, skin([row(9, 0), row(5, 1.6), row(2, 5.5), row(0.3, 13), row(0, 20), row(0.2, 25), row(0.8, 28)], 45), place(), { weight: 1.4, plain: true, line: skin([row(9, 0), row(0.3, 13), row(0.8, 28)], 45) }),
      deck(ONE_WHITE, inset(plan, 0.8), 28, 36.6, 4.2, [inset(LID, -0.6)]),
      // the well under the lid: the drive's plate, the spindle and the lens on its rail
      sheet("grey-shade", circle(61, 48), facing.top(0, 28.05, 4), { only: "mesh", weight: 0.3 }),
      sheet("console-slate", roundRect(34, 46, 12, 4), facing.top(0, 28.15, 27), { only: "mesh", weight: 0.4 }),
      sheet("hole", roundRect(13, 34, 5, 3), facing.top(0, 28.25, 34), { only: "mesh", weight: 0.4 }),
      ...[-4.4, 4.4].map((x) => stood("steel", roundRect(1.4, 32, 0.6, 2), 0.9, 0.3, place(x, 28.3, 34), { only: "mesh", weight: 0 }, 1)),
      stood("chip", roundRect(9.6, 11, 2, 2), 2.2, 0.5, place(0, 28.3, 30), { only: "mesh", weight: 0 }, 1),
      turned("black-glass", [[3, 0], [3, 0.5], [2, 1.1], [0, 1.3]], place(0, 30.5, 30), { only: "mesh", weight: 0 }, 24),
      turned("console-ash", [[14, 0], [14, 0.6], [12.5, 1.2], [7.5, 1.4], [7.5, 3.2], [6.6, 4], [3.6, 4.2], [3.4, 5.4], [0, 5.6]], place(0, 28.1, 4), { weight: 0.5 }, 36),
      ...[0, 120, 240].map((a) => stud("steel", 0.9, 0.5, 0.2, facing.top(5.4 * Math.cos((a * Math.PI) / 180), 32.3, 4 + 5.4 * Math.sin((a * Math.PI) / 180)), { only: "mesh", weight: 0 }, 10)),
      ...round("power", -77, 13),
      ...round("eject", 60, 51),
      // the sign for power and its word; the sign for eject
      sheet("console-green", circle(2.6, 24), top(-73.6, 10.4, 1.45), { holes: [circle(1.8, 24)], weight: 0, press: power }),
      seam([[0, 0.8], [0, 3.8]], 0.8, top(-73.6, 10.4, 1.47), { mat: "console-green", weight: 0, press: power }),
      seam([[0, -3], [0, 3]], 0.8, top(-80.5, 10.4, 1.45), { mat: "console-green", weight: 0, press: power }),
      { ...letter("console-mist", "RESET", 2.4, 0.4, top(-77, 17.6, 1.45), { press: power, step: 2.5 }), only: "mesh" },
      sheet("console-blue", [[-4, -0.4], [4, -0.4], [0, 4.4]], top(60, 51.6, 1.45), { holes: [[[-1.7, 0.6], [0, 2.7], [1.7, 0.6]]], weight: 0, press: eject }),
      sheet("console-blue", roundRect(8.4, 1.5, 0.5, 2), top(60, 53.7, 1.45), { weight: 0, press: eject }),
      seam([[-4, 0], [4, 0]], 1.3, top(-74, 30, 0.05), { mat: "hole" }),
      // the front: two sockets for pads, and over each the flap of a memory card
      ...[-36, 36].flatMap((x) => [
        ...padSocket(front(x, 13, -0.9), "plastic-light-grey"),
        ...printed("band-grey", x < 0 ? "1" : "2", 3.6, top(x, 63)),
        sheet("grey-shade", roundRect(50, 8.6, 1.4, 2), front(x, 24.6, -0.1), { weight: 0.4 }),
        pushed("plastic-light-grey", roundRect(48.4, 7.2, 1, 2), 0.8, 0.3, front(x, 24.6, -0.3), { weight: 0.45 }, 1),
        ...printed("plastic-grey", "MEMORY CARD", 2.1, front(x, 24.6, 0.5), { wide: 25 }),
      ]),
      // the back: the picture and sound socket, the low voltage socket and two screws
      pushed("plastic-light-grey", roundRect(28, 13, 1, 2), 0.8, 0.3, back(16, 16, -0.5), { weight: 0.55 }, 1),
      sheet("steel", roundRect(23, 8.6, 1, 2), back(16, 15, 0.34), { weight: 0.4 }),
      sheet("hole", roundRect(20.4, 6, 0.6, 2), back(16, 15, 0.42), { weight: 0.4 }),
      sheet("steel", roundRect(16, 1.4, 0.4, 1), back(16, 15, 0.5), { weight: 0, only: "mesh" }),
      pushed("plastic-light-grey", roundRect(13, 13, 2, 2), 0.8, 0.3, back(-22, 14, -0.5), { weight: 0.5 }, 1),
      pushed("button-yellow", circle(4.4, 28), 1.2, 0.4, back(-22, 14, 0), { weight: 0.45 }, 2),
      sheet("hole", circle(2.7, 24), back(-22, 14, 1.24), { weight: 0.35 }),
      stud("steel", 0.9, 0.9, 0.3, back(-22, 14, 0.3), { weight: 0 }, 12),
      ...[-53, 53].map((x) => sheet("hole", circle(2, 18), back(x, 15, -0.1), { weight: 0.35 })),
    ],
    doors: [doorOf("ps-one-scph-100", "lid", state, {
      pieces: [
        deck(ONE_WHITE, LID, 34, 38, 2.6, [], 0.9),
        ...printed("plastic-dove-grey", "SONY", 4.4, facing.top(0, 38, -35), { wide: 24, weight: 0.17 }),
        ...printed("plastic-dove-grey", "PS one", 3.3, facing.top(0, 38, 42), { wide: 14 }),
        stood("plastic-light-grey", roundRect(76, 3.4, 1.2, 2), 2.6, 1, place(0, 34.6, -70), { weight: 0.5 }, 2),
        // inside the lid: the raised rim that shuts over the disc, its ribs and the clamp over the spindle
        sheet("grey-shade", circle(58, 48), facing.bottom(0, 34, 4), { weight: 0.3, lift: 0.04, only: "mesh" }),
        sheet("psone-grey", circle(55.6, 48), facing.bottom(0, 34, 4), { weight: 0.4, lift: 0.08 }),
        pushed("psone-grey", circle(61, 48), 1.6, 0.5, facing.bottom(0, 34, 4), { weight: 0.5, only: "mesh" }, 1),
        sheet("grey-shade", circle(58.5, 48), facing.bottom(0, 34, 4), { lift: 1.66, weight: 0.4 }),
        sheet("psone-grey", circle(56.5, 48), facing.bottom(0, 34, 4), { lift: 1.74, weight: 0.4 }),
        ...[30, 90, 150, 210, 270, 330].map((a) => seam([[18, 0], [54, 0]], 1.2, facing.bottom(0, 34, 4).multiply(place(0, 0, 1.8, 0, 0, a)), { mat: "grey-shade", weight: 0, only: "mesh" })),
        turned("console-slate", [[17, 0], [16.4, 1.6], [13, 2.4], [6, 2.6], [5.4, 4.2], [0, 4.4]], place(0, 34, 4, 180), { weight: 0.55 }, 36),
      ],
    })],
  };
}

export function ps2Slim(_lay?: Lay, state?: DeviceState): Doored {
  const [W, D] = [230, 152];
  // three slabs with a dark gap between them: the lower one stands back at the front, the back and the ends
  const slab = (mat: Material, w: number, d: number, y0: number, y1: number, edge: number, z = 0, weight = 1.2) => stood(mat, roundRect(w, d, 2.5, 4), y1 - y0, edge, place(0, y0, z), { weight, crease: 45 }, 2);
  const front = (x: number, y: number, out = 0) => facing.front(x, y, 74 + out);
  const lip = (x: number, y: number, out = 0) => facing.front(x, y, D / 2 + out);
  const back = (x: number, y: number, out = 0) => facing.back(x, y, -74 - out);
  const stripe: Point[] = [[-31, -76], [-16, -76], [-16, 76], [-31, 76]];
  const slot = (x: number, y: number, w: number, h: number, at: (x: number, y: number, out?: number) => ReturnType<typeof place>) => [
    sheet("hole", roundRect(w, h, Math.min(w, h) / 2 - 0.1, 3), at(x, y, 0.06), { weight: 0.3 }),
    pushed("console-night", roundRect(w, 0.7, 0.3, 1), 0.7, 0.2, at(x, y - h / 2 - 0.2, -0.3), { weight: 0, only: "mesh" }, 1),
  ];
  return {
    pieces: [
      slab("console-night", 224, 148, 0.8, 9.4, 1.6, 0),
      slab("hole", 221, 143, 9.4, 10.6, 0.2, -1, 0),
      slab("console-night", W, D, 10.6, 17.6, 1),
      slab("hole", 224, 146, 17.6, 19, 0.2, -1, 0),
      // the top slab: whole to the left of the stripe, and on the right a tray under the disc cover
      stood("console-ash", roundRect(99.4, D, 2, 4), 9, 2, place(-65.3, 19, 0), { weight: 1.2, crease: 45 }, 2),
      stood("console-night", roundRect(130.4, D, 2, 4), 2, 0.4, place(49.8, 19, 0), { weight: 0.8, crease: 45 }, 1),
      deck("console-night", roundRect(130.4, D, 2, 4).map(([x, v]): Point => [x + 49.8, v]), 21, 23, 0.3, [circle(62, 56, 45, -5)], 0.8),
      // the well: the spindle and the lens on its rail
      turned("console-ash", [[14, 0], [14, 0.4], [12.5, 0.8], [7.5, 0.9], [7.5, 2], [6.6, 2.5], [3.6, 2.6], [3.4, 3.2], [0, 3.3]], place(45, 21, 5), { weight: 0.5 }, 36),
      sheet("hole", roundRect(15, 36, 6, 3), facing.top(45, 21.1, 42), { weight: 0.45 }),
      stud("black-glass", 3.2, 0.9, 0.5, facing.top(45, 21.15, 36), { weight: 0.35 }, 20),
      // the raised band across the top
      deck("console-night", stripe, 27.6, 28.5, 0.6, [], 0.6),
      ...[-1, 1].map((s) => seam([[s < 0 ? -31.6 : -15.4, -73], [s < 0 ? -31.6 : -15.4, 73]], 0.7, facing.top(0, 28.05, 0), { mat: "hole", weight: 0.3 })),
      // the front: two sockets for pads with a memory card slot over each, two USB sockets, the vents and the window for a remote
      ...[-85, -42].flatMap((x) => [
        ...padSocket(front(x, 5.4, -1.2), "console-night", 0.76),
        ...own(roundRect(34, 3.4, 1, 2), lip(x, 14.2), { pins: [8], weight: 0.45 }),
        sheet("console-slate", roundRect(28, 1.2, 0.4, 1), lip(x, 13.4, 0.05), { weight: 0, only: "mesh" }),
      ]),
      ...[-3, 18].flatMap((x) => [
        sheet("steel", roundRect(14.4, 6.4, 0.6, 1), front(x, 5, 0.1), { weight: 0.4 }),
        ...port("usb-a", front(x, 5, 0.18)),
      ]),
      ...[46, 57, 68, 79].flatMap((x) => slot(x, 4.8, 8, 4.6, front)),
      sheet("black-glass", roundRect(9, 6.4, 1.4, 2), front(98, 5, 0.1), { weight: 0.45 }),
      // eject beside the stripe and the one key for power and reset at the far end, on the face of the middle slab
      ...[["eject", -4, 14], ["power", 94, 28]].flatMap(([name, x, w]) => [
        sheet("hole", roundRect((w as number) + 1.4, 5.4, 2.4, 3), lip(x as number, 14, 0.04), { weight: 0.3 }),
        pushed("console-ash", roundRect(w as number, 4, 1.9, 3), 1.2, 0.5, lip(x as number, 14, -0.3), { weight: 0.5, press: { names: [name as string], travel: 0.6 } }, 2),
      ]),
      sheet("led-red", circle(1.1, 12), lip(104, 14, 0.96), { weight: 0, press: { names: ["power"], travel: 0.6 } }),
      seam([[-2.6, 0], [2.6, 0]], 0.7, lip(-4, 13.4, 0.96), { mat: "console-blue", weight: 0, press: { names: ["eject"], travel: 0.6 } }),
      sheet("console-blue", [[-2, 0], [2, 0], [0, 2]], lip(-4, 14.1, 0.96), { weight: 0, press: { names: ["eject"], travel: 0.6 } }),
      // the back, from the low voltage socket to the network socket, and the vents beside them
      ...port("barrel", back(-97, 5.6, 0.2)),
      stud("steel", 0.9, 0.8, 0.3, back(-97, 5.6, -0.4), { weight: 0 }, 12),
      sheet("steel", roundRect(24, 7.6, 1, 2), back(-70, 5.6, 0.1), { weight: 0.4 }),
      ...own(roundRect(21.6, 5.4, 0.6, 2), back(-70, 5.6, 0.18), { pins: [12], weight: 0.35 }),
      sheet("console-slate", roundRect(10.6, 8.6, 1, 2), back(-46, 5.6, 0.1), { weight: 0.45 }),
      ...port("toslink", back(-46, 5.6, 0.18)),
      sheet("steel", roundRect(14, 9, 0.6, 1), back(-24, 5.4, 0.1), { weight: 0.4 }),
      ...port("ethernet", back(-24, 5.4, 0.18)),
      ...[-90, -72, -54].flatMap((x) => [0, 1].flatMap((j) => slot(x, 21.6 + j * 3.6, 14, 2, (u, v, out = 0) => facing.back(u, v, -76 - out)))),
      ...[55, 69, 83, 97].flatMap((x) => slot(x, 5.4, 11, 4, back)),
      ...[18, 106].map((x) => sheet("hole", circle(2.2, 16), back(x, 5.4, 0.1), { weight: 0.3 })),
      // feet
      ...[-96, 96].flatMap((x) => [-60, 60].map((z) => stud("rubber", 5, 0.8, 0.3, facing.bottom(x, 0.8, z), { weight: 0.3 }, 18))),
    ],
    doors: [doorOf("playstation-2-slim", "lid", state, {
      pieces: [
        stood("console-ash", roundRect(130, D, 2, 4), 5, 2, place(50, 23, 0), { weight: 1.1, crease: 45 }, 2),
        // inside the cover: the rim that shuts over the disc and the clamp over the spindle
        sheet("console-night", circle(59, 56), facing.bottom(45, 23, 5), { holes: [circle(55, 56)], lift: 0.06, weight: 0.4 }),
        turned("console-slate", [[15, 0], [14.4, 0.8], [11, 1.2], [5.5, 1.3], [5, 2.2], [0, 2.4]], place(45, 23, 5, 180), { weight: 0.55 }, 36),
      ],
    })],
  };
}
