// The Neo Geo home consoles and three PC Engine machines (Duo-R, SuperGrafx, GT / TurboExpress), drawn from the photographs of each.
import type { Material } from "../kit.ts";
import { circle, facing, type Gadget, type Piece, place, sheet, skin, solid, type SolidOptions, stud } from "../solid.ts";
import { at, back, feet, front, knob, on, slab, slot, sockets, top, vents } from "./consoles-later.ts";
import { plate } from "./flat-shell.ts";
import { body } from "./pocket-parts.ts";
import { printed } from "./printed.ts";

/** A ridged cheek: upright ribs down a side face, `side` -1 for the left and 1 for the right. */
const ribs = (mat: Material, side: -1 | 1, x: number, y0: number, y1: number, from: number, count: number, pitch: number): Piece[] =>
  Array.from({ length: count }, (_, i) => slab(mat, at(side * x, from + i * pitch, 9, pitch * 0.55, 1.5), y0, y1, 1.5));

export function neoGeoAes(): Gadget {
  const black = "console-pitch";
  const [w, d] = [325, 237];
  // a wedge: low at the front, high at the back, where the cartridge goes in
  const ring = (wide: number, z0: number, z1: number, y0: number, y1: number): [number, number, number][] => [[-wide / 2, y0, z0], [wide / 2, y0, z0], [wide / 2, y1, z1], [-wide / 2, y1, z1]];
  const rows = [ring(w - 12, d / 2 - 4, -d / 2 + 4, 2, 2), ring(w, d / 2, -d / 2, 9, 9), ring(w, d / 2 - 9, -d / 2, 30, 48), ring(w - 10, d / 2 - 14, -d / 2 + 5, 36, 56)];
  const lean = Math.atan2(20, d - 19) * (180 / Math.PI);
  const deck = (x: number, z: number, lift = 0) => facing.top(x, 36 + ((d / 2 - 14 - z) * 20) / (d - 19) + lift, z).multiply(place(0, 0, 0, lean, 0, 0));
  // the front leans back from the foot to the deck, and what is set in it leans with it
  const sloped = (y: number) => d / 2 - ((y - 9) * 9) / 21;
  const face = (x: number, y: number, lift = 0.1) => front(x, y, sloped(y) + lift).multiply(place(0, 0, 0, -23.2, 0, 0));
  return {
    pieces: [
      solid(black, skin(rows, 30), place(), { plain: true }),
      // the raised hump with the cartridge slot, and the two cheeks beside it
      slab(black, at(14, -62, 206, 66, 24), 42, 60, 6),
      slot(14, 60, -62, 170, 15),
      ...[-134, 140].map((x) => slab(black, at(x, -58, 40, 104, 6), 40, 58, 3)),
      vents("console-coal", 12, 6, 2.6, 24, top(14, 57, -108)),
      // the reset button in its round dish
      sheet("console-night", circle(24, 28), deck(-108, -22), { lift: 0.3 }),
      sheet("console-ash", circle(18, 28), deck(-108, -22), { lift: 0.5 }),
      stud("console-slate", 12, 9, 3, deck(-108, -22), { press: { names: ["reset"], travel: 1.2 } }, 28),
      slab("console-slate", at(-146, 20, 12, 22, 2), 36, 45, 1.5, { press: { names: ["power"], travel: 1 } }),
      ...printed("console-gold", "NEO GEO", 13, deck(14, 24, 0.4)),
      ...printed("console-pale", "MAX 330 MEGA", 5, deck(14, 42, 0.4)),
      ...printed("console-pale", "ADVANCED ENTERTAINMENT SYSTEM", 4.4, deck(14, 54, 0.4)),
      ...printed("console-white", "SNK", 10, deck(-124, -100, 2)),
      ...printed("console-pale", "RESET", 4, deck(-130, -12, 0.4)),
      // the two sockets, the headphone jack and volume on the left, the memory card on the right
      ...sockets("da-15", [face(-52, 18), face(58, 18)]),
      ...sockets("phones", [face(-138, 18)]),
      sheet("hole", at(0, 0, 18, 3, 1), face(-108, 18, 0), { lift: 0.15 }),
      slab("console-slate", at(-108, sloped(18) + 0.5, 6, 3, 0.5), 15, 21, 0.6),
      sheet("hole", at(0, 0, 58, 5, 1), face(122, 16, 0), { lift: 0.15 }),
      ...printed("console-pale", "MEMORY CARD IN", 3.6, face(122, 26, 0.3)),
      ...sockets("din-8", [back(-100, 26, -d / 2 - 0.1)]),
      ...sockets("barrel", [back(-134, 26, -d / 2 - 0.1)]),
      ...sockets("rca", [back(-64, 26, -d / 2 - 0.1)]),
      vents("console-coal", 22, 7, 3, 26, back(50, 28, -d / 2 - 0.05)),
      ...feet(w - 30, d - 30),
    ],
  };
}

export function neoGeoCdz(): Gadget {
  const shell = "plastic-charcoal";
  const [w, d, h] = [300, 260, 70];
  return {
    pieces: [
      slab("console-ash", at(0, 0, w - 34, d - 6, 20), 2, 34, 3),
      slab(shell, at(0, 0, w - 26, d, 24), 30, h - 10, 6),
      ...ribs(shell, -1, w / 2 - 14, 10, h - 16, -d / 2 + 30, 9, 18),
      ...ribs(shell, 1, w / 2 - 14, 10, h - 16, -d / 2 + 30, 9, 18),
      // the round lid over the disc, pointed towards the front
      slab("console-ash", plate(-98, -79, 98, 111, [90, 90, 80, 80], 9), h - 12, h - 1, 2),
      slab(shell, plate(-89, -68, 89, 104, [82, 82, 62, 62], 9), h - 3, h + 5, 4),
      ...printed("console-pale", "SNK", 12, top(0, h + 5.1, -42)),
      ...printed("console-pale", "NEO GEO CDZ", 14, top(0, h + 5.1, -16)),
      // the two pale buttons at the front corners
      slab("plastic-mid-grey", at(-106, 86, 40, 24, [12, 4, 12, 4]), h - 11, h - 6, 1.5, { press: { names: ["power"], travel: 1 } }),
      slab("plastic-mid-grey", at(106, 86, 40, 24, [4, 12, 4, 12]), h - 11, h - 6, 1.5, { press: { names: ["reset"], travel: 1 } }),
      ...[-1, 1].map((i) => vents("console-night", 7, 7, 3, 26, top(i * 108, h - 9.9, -96))),
      ...sockets("da-15", [front(-42, 22, d / 2 + 0.1), front(42, 22, d / 2 + 0.1)]),
      ...sockets("barrel", [back(-96, 34, -d / 2 - 0.1)]),
      ...sockets("din-8", [back(-40, 34, -d / 2 - 0.1)]),
      ...sockets("s-video", [back(-10, 34, -d / 2 - 0.1)]),
      ...sockets("rca", [back(26, 34, -d / 2 - 0.1), back(46, 34, -d / 2 - 0.1), back(66, 34, -d / 2 - 0.1)]),
      ...feet(w - 60, d - 30),
    ],
  };
}

export function neoGeoCdTop(): Gadget {
  const black = "console-pitch";
  const [w, d, h] = [305, 280, 72];
  return {
    pieces: [
      slab("console-coal", at(0, 0, w - 34, d - 8, 26), 2, 32, 3),
      slab(black, at(0, 0, w - 26, d, [18, 18, 40, 40]), 28, h - 14, 7),
      ...ribs(black, -1, w / 2 - 14, 10, h - 18, -d / 2 + 40, 9, 20),
      ...ribs(black, 1, w / 2 - 14, 10, h - 18, -d / 2 + 40, 9, 20),
      // the raised back with its lid, narrowing towards the front
      slab(black, at(0, -46, 206, 176, [22, 22, 76, 76]), h - 16, h, 5),
      slab("console-ash", at(0, -48, 158, 132, [14, 14, 44, 44]), h - 2, h + 4, 2.5),
      ...printed("console-pale", "SNK", 11, top(0, h + 4.1, -68)),
      ...printed("console-white", "NEO GEO CD", 13, top(0, h + 4.1, -44)),
      vents("console-coal", 13, 9, 4, 22, top(0, h + 0.1, -126)),
      knob("console-mist", -108, h - 14, 92, 13, 4, "power"),
      knob("console-night", 108, h - 14, 92, 13, 4, "reset"),
      ...sockets("da-15", [front(-78, 24, d / 2 + 0.1), front(78, 24, d / 2 + 0.1)]),
      sheet("console-night", at(0, 0, 190, 36, 2), back(0, 30, -d / 2), { weight: 0.5, lift: 0.1 }),
      ...sockets("barrel", [back(-66, 28, -d / 2 - 0.2)]),
      ...sockets("din-8", [back(-28, 28, -d / 2 - 0.2)]),
      ...sockets("s-video", [back(-2, 28, -d / 2 - 0.2)]),
      ...sockets("rca", [back(30, 28, -d / 2 - 0.2), back(50, 28, -d / 2 - 0.2), back(70, 28, -d / 2 - 0.2)]),
      ...feet(w - 60, d - 34),
    ],
  };
}

export function neoGeoCdFront(): Gadget {
  const black = "console-pitch";
  const [w, d, h] = [330, 280, 106];
  const ring = (wide: number, deep: number, cut: number, y: number): [number, number, number][] => [
    [-wide / 2 + cut, y, deep / 2], [wide / 2 - cut, y, deep / 2], [wide / 2, y, deep / 2 - cut], [wide / 2, y, -deep / 2 + cut],
    [wide / 2 - cut, y, -deep / 2], [-wide / 2 + cut, y, -deep / 2], [-wide / 2, y, -deep / 2 + cut], [-wide / 2, y, deep / 2 - cut],
  ];
  return {
    pieces: [
      // the chest with its bevelled top, on four corner feet
      solid(black, skin([ring(w - 4, d - 4, 32, 24), ring(w, d, 34, 30), ring(w, d, 34, 58), ring(w - 46, d - 46, 26, h - 8)], 30), place(), { plain: true }),
      slab("console-coal", at(0, 0, w - 36, d - 30, 20), 14, 26, 2),
      ...[-1, 1].flatMap((i) => [-1, 1].map((k) => slab(black, at(i * (w / 2 - 34), k * (d / 2 - 34), 56, 56, 14), 0, 30, 3))),
      slab(black, at(0, -6, 204, 178, 14), h - 10, h - 1, 3),
      on("console-ash", at(0, -6, 188, 162, 10), h - 1, 0.1),
      // the disc tray in the front, with the name on it and the two sockets below
      sheet("console-ash", at(0, 0, 168, 42, 3), front(0, 46, d / 2), { weight: 0.5, lift: 0.3 }),
      ...printed("console-gold", "NEO GEO CD", 11, front(0, 53, d / 2 + 0.5)),
      ...printed("console-gold", "MAX 330 MEGA", 4, front(0, 41, d / 2 + 0.5)),
      ...sockets("da-15", [front(-42, 30, d / 2 + 0.6), front(42, 30, d / 2 + 0.6)]),
      stud("console-mist", 11, 5, 2, front(-126, 44, d / 2 - 0.5), { press: { names: ["power"], travel: 1 } }, 24),
      ...sockets("barrel", [back(-90, 44, -d / 2 - 0.1)]),
      ...sockets("din-8", [back(-50, 44, -d / 2 - 0.1)]),
      ...sockets("rca", [back(20, 44, -d / 2 - 0.1), back(40, 44, -d / 2 - 0.1), back(60, 44, -d / 2 - 0.1)]),
    ],
  };
}

export function duoR(): Gadget {
  const white = "console-pale";
  const [w, d, h] = [330, 232, 58];
  return {
    pieces: [
      slab(white, at(0, 0, w - 12, d - 6, 8), 3, 30, 3),
      slab(white, at(0, 0, w, d, 12), 26, h - 12, 5),
      // the two leaves of the lid with the seam between them, and the grey thumb piece
      slab(white, at(-68, -28, 134, 154, 8), h - 14, h, 3),
      slab(white, at(70, -28, 134, 154, 8), h - 14, h, 3),
      slab("console-mist", at(1, 44, 50, 12, 5), h - 13, h - 8, 1.5),
      ...[-1, 1].map((i) => vents("console-mist", 5, 9, 3, 60, top(i * 66 + 1, h + 0.1, -72))),
      sheet("console-mist", at(0, 0, 1.4, d - 10, 0.3), top(-92, h - 11.9, 0), { weight: 0.3, lift: 0.15 }),
      ...printed("console-blue", "DUO-R", 9, top(-34, h - 11.8, 88)),
      knob("console-white", 118, h - 12, 84, 13, 3, "run"),
      slab("console-mist", at(-134, 92, 18, 10, 1.5), h - 13, h - 9, 1, { press: { names: ["power"], travel: 1 } }),
      ...sockets("mini-din-8", [front(-36, 22, d / 2 + 0.1)]),
      ...sockets("din-8", [back(-6, 22, -d / 2 - 0.1)]),
      ...sockets("barrel", [back(-138, 20, -d / 2 - 0.1)]),
      sheet("console-mist", at(0, 0, 112, 8, 2), back(78, 34, -d / 2 - 0.05), { weight: 0.4, lift: 0.1 }),
      ...feet(w - 40, d - 30),
    ],
  };
}

export function superGrafx(): Gadget {
  const shell = "plastic-charcoal";
  const [w, d] = [372, 262];
  const wing = (side: -1 | 1): Piece[] => [
    slab(shell, at(side * 130, 20, 112, 172, 6), 4, 36, 3),
    // the three rods with their round caps
    ...[-24, 22, 68].flatMap((z) => [slab(shell, at(side * 122, z, 84, 22, 8), 34, 46, 4), stud("console-ash", 16, 6, 2, top(side * 160, 44, z), {}, 28)]),
    slab("console-ash", at(side * 130, -96, 104, 62, 4), 4, 66, 4),
  ];
  return {
    pieces: [
      ...wing(-1),
      ...wing(1),
      // the middle: the slot housing at the back and the ribbed cover over it
      slab(shell, at(0, -10, 156, d - 20, 8), 3, 56, 4),
      slab(shell, at(0, -100, 140, 62, 6), 50, 78, 4),
      slot(0, 78, -108, 92, 12),
      slab(shell, at(0, 4, 148, 186, 6), 52, 70, 4),
      ...[-58, -44, 44, 58].map((x) => slab(shell, at(x, 4, 6, 178, 2), 68, 74, 1.5)),
      ...[-1, 1].flatMap((i) => [-30, 54].map((z) => stud("console-coal", 9, 6, 1.5, top(i * 51, 71, z), {}, 24))),
      ...printed("console-aqua", "SUPER", 27, top(-8, 70.2, 4), { turn: 90 }),
      ...printed("console-aqua", "GRAFX", 13, top(20, 70.2, 4), { turn: 90 }),
      ...printed("console-aqua", "PC ENGINE", 8, top(0, 70.2, 82)),
      slab("console-green", at(-130, -92, 26, 14, 2), 65, 70, 1, { press: { names: ["power"], travel: 1 } }),
      slab("console-ash", at(0, d / 2 - 16, 150, 20, 4), 4, 30, 3),
      ...sockets("mini-din-8", [front(96, 18, 106.1)]),
      ...sockets("db-25", [back(0, 26, -131.2)]),
      ...sockets("din-8", [back(-130, 30, -127.2)]),
      ...sockets("barrel", [back(130, 30, -127.2)]),
      ...feet(w - 90, d - 70),
    ],
  };
}

/** A block of an upright handheld: its middle at (x, y) on the face, standing from z0 to z1 towards the viewer. */
const stand = (mat: Material, x: number, y: number, wide: number, high: number, r: number | readonly [number, number, number, number], z0: number, z1: number, more: SolidOptions = {}) =>
  body(mat, plate(x - wide / 2, y - high / 2, x + wide / 2, y + high / 2, r, 3), z0, z1, { front: 2, back: 2, steps: 2 }, facing.front(0, 0, 0), { plain: true, ...more });

export function turboExpress(): Gadget {
  const black = "nas-graphite";
  const [w, h, z] = [110, 185, 23];
  const f = (x: number, y: number, lift = 0) => facing.front(x, y, z + lift);
  return {
    pieces: [
      stand(black, 0, (h - 8) / 2, w, h - 8, [16, 16, 22, 22], -z + 4, z),
      // the two shoulders at the top
      ...[-32, 32].map((x) => stand(black, x, h - 11, 40, 22, 10, -z + 4, z - 4)),
      sheet("console-ash", at(0, 0, 92, 78, [8, 8, 12, 12]), f(0, 128), { weight: 0.5, lift: 0.3 }),
      sheet("black-glass", at(0, 0, 66, 54, 1.5), f(0, 133), { plain: true, lift: 0.5 }),
      ...printed("console-pale", "NEC", 5, f(30, 163, 0.7)),
      ...printed("console-white", "TurboExpress", 6, f(-18, 98, 0.7)),
      ...[0, 1, 2, 3, 4].map((i) => sheet("hole", at(0, 0, 36, 2, 0.8), f(0, 82 - i * 4.6), { weight: 0.3, lift: 0.2 })),
      stud("console-coal", 17, 1.5, 0.6, f(-30, 52), {}, 28),
      ...[[27, 9], [9, 27]].map(([a, b], i) => stand("console-pitch", -30, 52, a, b, 1.5, z, z + 5 - i * 0.3)),
      ...([["ii", 20, 46], ["i", 40, 55]] as const).map(([name, x, y]) => stud("console-night", 8.5, 5, 1.5, f(x, y), { press: { names: [name], travel: 0.8 } }, 24)),
      ...([["select", -10], ["run", 16]] as const).map(([name, x]) => stand("console-night", x, 20, 17, 8, 3.5, z - 1, z + 3, { press: { names: [name], travel: 0.6 } })),
      ...printed("console-pale", "SELECT", 3.2, f(-10, 11, 0.2)),
      ...printed("console-pale", "RUN", 3.2, f(16, 11, 0.2)),
      // the battery door and the label on the back
      sheet("console-slate", at(0, 0, 90, 66, 8), facing.back(0, 42, -z + 4), { weight: 0.5, lift: 0.2 }),
      sheet("console-coal", at(0, 0, 74, 46, 2), facing.back(0, 112, -z + 4), { weight: 0.5, lift: 0.2 }),
      ...printed("console-white", "NEC TurboExpress", 4.6, facing.back(0, 122, -z + 3.6)),
      ...sockets("barrel", [facing.left(-w / 2 - 0.1, 60, 4)]),
      ...sockets("phones", [facing.right(w / 2 + 0.1, 52, 4)]),
      knob("console-green", -30, h - 1, 4, 6, 3, "power"),
    ],
  };
}

export const SNK_NEC_CONSOLES = {
  "neo-geo-aes": neoGeoAes,
  "neo-geo-cdz": neoGeoCdz,
  "neo-geo-cd-top-loader": neoGeoCdTop,
  "neo-geo-cd-front-loader": neoGeoCdFront,
  "pc-engine-duo-r": duoR,
  "pc-engine-supergrafx": superGrafx,
  "pc-engine-gt-turboexpress": turboExpress,
};
