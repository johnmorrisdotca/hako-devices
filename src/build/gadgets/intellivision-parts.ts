// What goes with the Intellivision of 1979: its cartridge, standing on the end that goes in, and its hand controller with twelve keys, a gold disc and a wound cord.
import type { Material, Vec3 } from "../kit.ts";
import { atHeight, bar, cable, circle, facing, type Gadget, type Piece, place, type Point, pushed, roundRect, sheet, skin, solid, stud, surface, trailing } from "../solid.ts";
import { layWire } from "../wire.ts";
import { board, type Level, shell, straight } from "./cartridge-shell.ts";
import { letter } from "./controllers.ts";
import { disc, label, type Laying } from "./label-art.ts";
import { seam } from "./parts.ts";

const BLACK: Material = "plastic-charcoal";
const DARK: Material = "charcoal-shade";

// A label of our own for the strip at the outer end: stars and a comet on red.
function comet(lay: Laying) {
  const star = (x: number, y: number, r: number): Point[] => Array.from({ length: 10 }, (_, i): Point => {
    const [a, d] = [(i * Math.PI) / 5 + Math.PI / 2, i % 2 ? r * 0.45 : r];
    return [x + d * Math.cos(a), y + d * Math.sin(a)];
  });
  return label(roundRect(60, 8.6, 0.8, 3), ["#a3261f", "#f2d48a", "#f6f1e4"], [
    { ink: 1, of: [[[-24, -2.6], [2, 0.2], [2.4, 1.6], [-8, 0.8]], disc(3.4, 0.6, 2.2, 20)] },
    { ink: 2, of: [star(13, 1, 2), star(21, -1.6, 1.3), star(-17, 1.8, 1.1), star(26, 1.8, 0.9)] },
  ], lay);
}

/** 68 by 88 by 16 mm, thinner at the end that goes in. The front from photographs of many, the back with its door and two screws from a collector's picture that was only looked at. */
export function intellivisionCartridge(): Gadget {
  const made = (): Level[] => [
    { y: 0, plan: straight(33, -5.4, 6) },
    { y: 11, plan: straight(34, -8, 8) },
    { y: 87.2, plan: straight(34, -8, 8) },
    { y: 88, plan: straight(33.2, -7.2, 7.2) },
  ];
  const front = (x: number, y: number) => facing.front(x, y, 8);
  const behind = (x: number, y: number) => facing.back(x, y, -8);
  return {
    pieces: [
      ...shell(BLACK, DARK, made, 0, straight(28, -3, 3.4), 10, 0),
      ...board([[-23, 23]], 0, 2, 10, 2.54, 0),
      // the ribs for the fingers under the name, and the line it goes in to
      ...[58.5, 63, 67.5, 72].map((y) => bar(BLACK, 60, 1.7, 1, 0.4, place(0, y, 8.2), { weight: 0.6 }, 1)),
      seam([[-25, 25], [25, 25]], 0.6, facing.front(0, 0, 8), { mat: DARK, weight: 0.4 }),
      seam([[-9, 21], [9, 21]], 1.6, facing.front(0, 0, 8), { mat: DARK, weight: 0.3 }),
      ...[-15, 15].map((x) => sheet("hole", roundRect(5, 2.4, 0.4, 1), front(x, 13.5), { weight: 0.4 })),
      // behind: the door of the early shell with its two screws, and the maker's raised oval without its words
      seam([[-32.6, 5.8], [-32.6, 69.6], [32.6, 69.6], [32.6, 5.8]], 0.6, facing.back(0, 0, -8), { mat: DARK, weight: 0.5 }),
      ...[-22.7, 22.7].flatMap((x): Piece[] => [
        sheet("hole", circle(3, 18), behind(x, 24.6), { weight: 0.5, lift: 0.1 }),
        stud("steel", 2, 0.4, 0.15, behind(x, 24.6), { weight: 0 }, 12),
        sheet("hole", [[-1.4, -0.3], [1.4, -0.3], [1.4, 0.3], [-1.4, 0.3]], behind(x, 24.6).multiply(place(0, 0, 0.5, 0, 0, 45)), { weight: 0 }),
      ]),
      sheet(DARK, roundRect(34, 7, 3.4, 4), behind(0, 76), { weight: 0.6, lift: 0.14 }),
    ],
    sticker: comet((pieces) => pieces.map((piece) => ({ ...piece, at: facing.front(0, 81.4, 8.08) }))),
    prints: [{ id: "sticker", at: [0, 81.4, 8], turn: [0, 0, 0], w: 60, h: 8 }],
  };
}

/** The hand controller, lying flat with its cord at the far end: about 72 by 150 by 18 mm, as it is drawn lying in the machine. */
export function intellivisionController(): Gadget {
  const brown: Material = "console-brown";
  const top = (x: number, z: number, y = 18) => facing.top(x, y, z);
  const rim = (y: number, w: number, d: number, r: number) => atHeight(roundRect(w, d, r, 4), y);
  const frame = (w: number, d: number, r: number, y: number): Vec3[] => {
    const points = roundRect(w, d, r, 4).map(([x, up]): Vec3 => [x, y, -24 - up]);
    return [...points, points[0]];
  };
  const bezel = [frame(62, 70, 8, 18), frame(60, 68, 7, 20.6), frame(57, 65, 6, 21.6), frame(53, 61, 4.4, 21), frame(51, 59, 3.6, 19.4)];
  const names = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "clear", "0", "enter"];
  const keys = names.flatMap((name, i): Piece[] => {
    const [x, z] = [((i % 3) - 1) * 15.4, -24 + (Math.floor(i / 3) - 1.5) * 13.6];
    const press = { weight: 0.5, group: "keys", press: { names: [name], travel: 0.8 } };
    const word = name.length > 1 ? name.toUpperCase() : name;
    return [
      sheet("console-coal", roundRect(13.8, 11.8, 2.8, 2), top(x, z, 19.5), { weight: 0, only: "mesh" }),
      pushed("console-buff", roundRect(11.4, 9.6, 2.6, 3), 1.6, 0.6, top(x, z, 19.5), press),
      letter("console-coal", word, name.length > 1 ? 2.6 : 4.6, name.length > 1 ? 0.4 : 0.75, top(x, z, 21.2), { group: "keys", press: press.press, step: name.length > 1 ? 1.95 : undefined }),
    ];
  });
  // the wound cord from the far end to where it is cut off
  const wire = layWire({ from: [0, 9, -75], out: [0, -1], to: [54, 3, -170], into: [1, -0.3], length: 270, thick: 4.2, radius: 24, way: -1, coil: [26, -120], spring: true });
  return {
    pieces: [
      solid(brown, skin([rim(0, 69, 147, 4), rim(1.6, 72, 150, 5), rim(16.4, 72, 150, 5), rim(17.6, 71, 149, 4.4), rim(18, 69, 147, 3.6)], 34), place(), { weight: 1.2 }),
      // the raised end below the disc
      solid(brown, skin([atHeight(roundRect(72, 13, 4, 3).map(([x, y]): Point => [x, y + 68.5]), 17), atHeight(roundRect(70, 11, 3.4, 3).map(([x, y]): Point => [x, y + 68.5]), 20.4)], 34), place(), { weight: 0.8 }),
      // the raised frame round the gold plate of keys
      solid(brown, surface(bezel, 30), place(), { weight: 0.8, line: surface([bezel[0], bezel[2], bezel[4]], 20) }),
      sheet("console-gold", roundRect(51, 59, 3.6, 3), top(0, -24, 19.4), { weight: 0.4 }),
      ...keys,
      // the disc in its ring
      sheet("hole", circle(22.6, 40), top(0, 41, 18.06), { weight: 0.6 }),
      stud("console-disc", 20.4, 3.4, 1.1, top(0, 41, 17.4), { weight: 0.8, press: { names: ["up", "down", "left", "right"], travel: 1.4 }, group: "disc" }, 48),
      // two keys on each side
      ...[-1, 1].flatMap((s) => [-10, 6].map((z, i) => pushed("plastic-black", roundRect(10, 7, 1.2, 2), 2.6, 0.6, (s > 0 ? facing.right : facing.left)(s * 35.4, 11, z), { weight: 0.6, press: { names: [`${s > 0 ? "right" : "left"}-${i ? "lower" : "upper"}`], travel: 1.2 } }))),
      // where the two halves meet, and the four screws underneath
      ...[-1, 1].map((s) => seam([[-74, 8], [74, 8]], 0.5, (s > 0 ? facing.right : facing.left)(s * 36, 0, 0), { mat: "console-coal", weight: 0.4 })),
      ...[[-27, -64], [27, -64], [-27, 64], [27, 64]].map(([x, z]) => sheet("hole", circle(3, 16), facing.bottom(x, 0, z), { weight: 0.5, lift: 0.06 })),
      cable("rubber", wire, 4.2, { across: 13, pitch: 6.6, ends: 18, samples: 10, sides: 5 }),
      ...trailing([solid("rubber", skin([atHeight(circle(3.4, 10), 0), atHeight(circle(3, 10), 6)], 30), place(0, 9, -75, -90), { weight: 0.4 })]),
    ],
  };
}
