// The 1980 four-switch case. Corners and controls from the four Woody views by Evan-Amos.
// The underside uses the counts and proportions of a CX-2600A. The aerial lead ends at its exit.
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import type { Vec3 } from "../kit.ts";
import { across, atDepth, bar, circle, dots, facing, type Gadget, inset, moveAll, type Piece, place, type Point, pushed, roundRect, sheet, skin, solid, stud, surface, turned, wire } from "../solid.ts";
import { fascia } from "./cartridge-shell.ts";
import { wood } from "./consoles-american.ts";
import { pinJack, seam } from "./parts.ts";

const face = place(0, 66, -43, -60, 0, 0);
const onPanel = (x: number, y: number, out = 0) => face.clone().multiply(place(x, y, out));
const back = (x: number) => place(x, 73, -94.35, 34, 180, 0);
const dark = "atari-grain";
const fine = { only: "mesh", weight: 0 } as const;

// The rim is higher than the valleys of the deck. Its bottom turns in at each end.
function casework(): Piece[] {


  const lower: Point[] = [[-173, 44], [-165, 19], [-163, 15], [-159, 12], [-154, 11], [154, 11], [159, 12], [163, 15], [165, 19], [173, 44]];
  const rim: Point[] = [...lower, [166, 44], [160, 18], [156, 15], [-156, 15], [-160, 18], [-166, 44]];
  const edge: Point[] = [[-114, 44], [-84, 88.9], [-76, 86.4], [-13, 48.68], [104, 42], [104, 12], [-114, 12]];
  const hood = (profile: Point[], x0: number, x1: number) => skin([across(profile, x0), across(profile, x1)], 25);
  const rib: Point[] = [[-4.2, 0], [-3.4, 5], [-2.9, 5.6], [2.9, 5.6], [3.4, 5], [4.2, 0]];
  const ribs = Array.from({ length: 12 }, (_, i) => {
    const z = -7 + i * 9.5;
    const section = rib.map(([u, v]): Point => [z + u, 42.5 - z * 0.056 + v]);
    return skin([across(section, -166), across(section, 166)], 35);
  });
  const slats = mergeGeometries(ribs);
  const front = place(0, 31, 115.8);
  return [
    // The front is open between the rails. The lip below the wood runs round the base.
    solid(dark, skin([atDepth(lower, -116), atDepth(lower, 116)], 32), place(), { weight: 1.5, only: "drawing" }),
    solid(dark, skin([atDepth(rim, -116), atDepth(rim, 116)], 32), place(), fine),
    bar(dark, 332, 30, 2, 0, place(0, 29, -115), fine),
    // The hood is divided at the two walls of the cartridge well.
    solid(dark, hood(edge, -166, 166), place(), { only: "drawing", weight: 1.2 }),
    solid(dark, hood(edge, -166, -43), place(), fine),
    solid(dark, hood(edge, 43, 166), place(), fine),
    solid(dark, hood([[-114, 44], [-84, 88.9], [-76, 86.4], [-54.26, 72.5], [-75.26, 36.13], [-75.26, 12], [-114, 12]], -43, 43), place(), fine),
    solid(dark, hood([[-31.74, 59.5], [-13, 48.68], [104, 42], [104, 12], [-52.74, 12], [-52.74, 23.13]], -43, 43), place(), fine),
    solid("atari-black", slats, place(), { weight: 0.52, crease: 60, group: "ribs" }),
    // The veneer folds over the lip at the front.
    bar("wood-rose", 321, 32, 12, 0.8, place(0, 30.5, 109.8), { weight: 0.9, tint: true }, 1),
    ...wood(324, 30, 5, front).map((part) => ({ ...part, tint: true })),
    ...wood(322, 11.8, 0, facing.top(0, 46.5, 110)).map((part) => ({ ...part, tint: true })),
  ];
}

// Each toggle pivots through the long axis of its recess. Travel is estimated at the tip.
function toggle(name: string, x: number): Piece[] {
  const at = onPanel(x, -8);
  const well = roundRect(10.8, 26, 5.4, 5);
  const press = { names: [name], travel: 13, tips: { at: [0, 0] as Point, towards: [0, 1] as Point, reach: 21 } };
  const lever = at.clone().multiply(place(0, 0, -1, 72, 0, 0));
  return [
    sheet("hole", well, at, { only: "drawing", weight: 0.6 }),
    sheet("hole", inset(well, 0.4), at, { ...fine, lift: 0.24 }),
    turned("brushed-silver", [[2.7, 0], [2.7, 20.5], [2.3, 21.4]], lever, { weight: 0.7, press }, 16, 10),
  ];
}

function controls(): Piece[] {
  const outline = roundRect(304, 60, 1, 2);
  const throat = roundRect(86, 26, 4.5, 4);
  const switches = [["power", -93], ["colour", -62], ["select", 63], ["reset", 94]] as const;
  const holes = [throat, ...switches.map(([, x]) => roundRect(10.8, 26, 5.4, 5).map(([u, v]): Point => [x + u, v - 8]))];
  const well = (w: number, h: number, z: number): Vec3[] => {
    const corners = roundRect(w, h, 2, 4);
    return atDepth([...corners, corners[0]], z);
  };
  return [
    // The black surround stands proud of the face and carries the orange hairline.
    ...moveAll(onPanel(0, 0, 0.15), fascia("atari-black", outline, holes, 0.3)),
    sheet("atari-black", outline, face, { weight: 0.9, only: "drawing" }),
    solid("atari-smooth", skin([atDepth(outline, -1), atDepth(outline, 3.5), atDepth(inset(outline, 2), 3.5), atDepth(inset(outline, 2), -0.2)], 30, [false, false]), face, { weight: 0.6, plain: true, tint: true }),
    sheet("rainbow-orange", outline, onPanel(0, 0, 3.5), { holes: [inset(outline, 0.8)], tint: true, weight: 0 }),
    sheet("hole", throat, face, { only: "drawing", weight: 0.8, tint: true }),
    solid("hole", surface([well(86, 26, 0), well(83.6, 21.6, -7), well(83.6, 21.6, -21)]), face, fine),
    sheet("hole", roundRect(84, 22, 2, 4), onPanel(0, 0, -21.3), fine),
    // The two guides and the contact slit show at the bottom of the empty well.
    bar("console-slab", 76, 15, 6, 0.8, onPanel(0, 0, -24.2), fine, 1),
    sheet("hole", roundRect(36, 2.8, 0.5, 1), onPanel(0, 0, -21.2), fine),
    ...[-24, 24].map((x) => bar("atari-smooth", 7, 3, 16, 0.3, onPanel(x, 0, -29), fine, 1)),
    ...switches.flatMap(([name, x]) => toggle(name, x)),
    ...[63, 94].flatMap((x) => [
      sheet("rainbow-orange", [[-1.5, 2], [1.5, 2], [0, -2]], onPanel(x + 10, -18), { tint: true, weight: 0 }),
      ...Array.from({ length: 5 }, (_, i) => sheet("rainbow-orange", roundRect(3.3, 0.7, 0), onPanel(x + 10, -14 + i * 2), fine)),
    ]),
  ];
}

function rear(): Piece[] {
  const socket = (x: number): Piece[] => {
    const at = back(x);
    const rim: Point[] = [[-10, 5.8], [10, 5.8], [9, -5.8], [-9, -5.8]];
    return [
      sheet("hole", rim, at, { weight: 0.6, lift: 0.4 }),
      sheet("console-slab", inset(rim, 1.2), at, { ...fine, lift: 0.5 }),
      dots("console-mist", 0.7, [[-5.6, -2.8, 0, 2.8, 5.6].map((u): Point => [u, 1.5]), [-4.2, -1.4, 1.4, 4.2].map((u): Point => [u, -1.5])], at.clone().multiply(place(0, 0, 0.7))),
    ];
  };
  const sliders = [["channel", 118, 18], ["right-difficulty", 28, 14], ["left-difficulty", -34, 14]] as const;
  return [
    ...socket(79), ...socket(-83),
    ...pinJack("console-disc", 3.4, 2, back(-3)),
    ...sliders.flatMap(([name, x, w]) => {
      const at = back(x);
      return [
        sheet("hole", roundRect(w, 8, 0.6, 1), at, { weight: 0.4 }),
        pushed("console-rib", roundRect(3, 6, 0.5, 1), 5, 0.4, at.clone().multiply(place(-0.5, 0, 1.6, 0, -90, 0)), { weight: 0.5, press: { names: [name], travel: 6 } }, 1),
      ];
    }),
    sheet("hole", roundRect(8, 10, 3, 3), facing.back(127, 16, -116), fine),
    { ...wire("rubber", [[127, 16, -115], [127, 16, -118], [127, 13, -122]], 2.2, { weight: 0.5 }, 6, 8), trails: true },
  ];
}

function underside(): Piece[] {
  const base = facing.bottom(0, 5, 0);
  return [
    bar(dark, 290, 7, 194, 1.6, place(0, 8.5, 0), { weight: 1 }, 1),
    ...[-1, 1].flatMap((s) => [-1, 1].flatMap((t) => [
      bar("atari-black", 20, 3, 20, 0.6, place(s * 134, 3.5, t * 86), fine, 1),
      stud("rubber", 7.5, 3, 0.6, facing.bottom(s * 134, 2, t * 86), { weight: 0.4 }, 16),
    ])),
    ...[-90, 90].map((x) => sheet("hole", roundRect(15, 38, 7.5, 4), facing.bottom(x, 5, -78), { weight: 0.4 })),
    sheet("hole", circle(10), facing.bottom(131, 5, 45), { weight: 0.4 }),
    seam([[-70, -82], [70, -82], [70, -20], [-70, -20], [-70, -82]], 0.6, base, fine),
    ...[0, 1, 2, 3].map((i) => sheet("hole", roundRect(16, 3, 1, 2), facing.bottom(-153, 11, -34 + i * 6), fine)),
  ];
}

export function atari2600(): Gadget {
  return { pieces: [...casework(), ...controls(), ...rear(), ...underside()] };
}
