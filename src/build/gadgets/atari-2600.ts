// The 1980 four-switch case. Corners and controls from the four Woody views by Evan-Amos.
// The underside uses the counts and proportions of a CX-2600A. The aerial lead ends at its exit.
import { Vector3 } from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import type { Vec3 } from "../kit.ts";
import { across, atDepth, bar, circle, dots, facing, type Gadget, grid, inset, moveAll, type Piece, place, type Point, pushed, roundRect, sheet, skin, solid, stud, surface, turned, wire } from "../solid.ts";
import { fascia } from "./cartridge-shell.ts";
import { wood } from "./consoles-american.ts";
import { pinJack, seam } from "./parts.ts";
import { tub } from "./usb-parts.ts";

const face = place(0, 66, -43, -60, 0, 0);
const onPanel = (x: number, y: number, out = 0) => face.clone().multiply(place(x, y, out));
const rearHeight = Math.hypot(30, 44.9);
const back = place(0, 66.45, -99, Math.atan2(30, 44.9) * 180 / Math.PI, 180);
const onBack = (x: number, out = 0) => back.clone().multiply(place(x, 8.4, out));
const dark = "atari-grain";
const fine = { only: "mesh", weight: 0 } as const;

// The two sloping faces are separate plates so the shell leaves their openings clear.
function hood(): Piece[] {
  const crown: Point[] = [[-84, 88.9], [-76, 85.05]];
  const base: Point[] = [[-114, 44], [-114, 12], [104, 12], [104, 36.4]];
  const valleys: Point[] = [[104, 36.4], [-13, 42.95], [-13, 48.68]];
  const edge = [...crown, ...valleys.slice().reverse(), ...base.slice(0, -1).reverse()];
  const drawn = [...crown, valleys[2], [104, 42] as Point, ...base.slice(0, -1).reverse()];
  return [
    solid(dark, skin([across(drawn, -166), across(drawn, 166)], 25), place(), { only: "drawing", weight: 1.2 }),
    solid(dark, surface([across(crown, -166), across(crown, 166)]), place(), fine),
    solid(dark, surface([across(base, 166), across(base, -166)], 25), place(), fine),
    solid("hole", surface([across(valleys, 166), across(valleys, -166)], 25), place(), fine),
    sheet(dark, edge, facing.left(-166, 0, 0), { ...fine, lift: 0 }),
    sheet(dark, edge.map(([z, y]): Point => [-z, y]), facing.right(166, 0, 0), { ...fine, lift: 0 }),
  ];
}

// The rim is higher than the valleys of the deck. Its bottom turns in at each end.
function casework(): Piece[] {
  const lower: Point[] = [[-173, 44], [-165, 19], [-163, 15], [-159, 12], [-154, 11], [154, 11], [159, 12], [163, 15], [165, 19], [173, 44]];
  const rim: Point[] = [...lower, [166, 44], [160, 18], [156, 15], [-156, 15], [-160, 18], [-166, 44]];
  const rib: Point[] = [[-3.4, 0], [-3, 5], [-2.6, 5.6], [2.6, 5.6], [3, 5], [3.4, 0]];
  const ribs = Array.from({ length: 12 }, (_, i) => {
    const z = -7 + i * 9.5;
    const section = rib.map(([u, v]): Point => [z + u, 42.45 - (z + u) * 0.056 + v]);
    const crest = section.slice(2, 4);
    return {
      body: skin([across(section, -166), across(section, 166)], 35),
      top: surface([across(crest, -166), across(crest, 166)]).translate(0, 0.06, 0),
    };
  });
  const front = place(0, 31, 115.8).scale(new Vector3(1, 0.6, 1));
  const fold = facing.top(0, 46.5, 110).scale(new Vector3(1, 11.8 / 30, 1));
  return [
    // The front is open between the rails. The lip below the wood runs round the base.
    solid(dark, skin([atDepth(lower, -116), atDepth(lower, 116)], 32), place(), { weight: 1.5, only: "drawing" }),
    solid(dark, skin([atDepth(rim, -116), atDepth(rim, 116)], 32), place(), fine),
    bar(dark, 332, 30, 2, 0, place(0, 29, -115), fine),
    ...hood(),
    solid("hole", mergeGeometries(ribs.map((r) => r.body)), place(), fine),
    solid("console-rib", mergeGeometries(ribs.map((r) => r.top)), place(), { weight: 0.52, group: "ribs" }),
    // The veneer folds over the lip at the front.
    bar(dark, 332, 30, 3, 0, place(0, 29, 105.5), fine),
    bar("calc-brown", 321, 32, 12, 0.8, place(0, 30.5, 109.8), { weight: 0.9, tint: true }, 1),
    ...wood(324, 50, 5, front).map((part) => ({ ...part, tint: true, mat: part.mat === "wood-rose" ? "calc-brown" as const : part.mat })),
    ...wood(322, 30, 0, fold).map((part) => ({ ...part, tint: true, mat: part.mat === "wood-rose" ? "calc-amber" as const : "calc-brown" as const })),
  ];
}

const switchWell = roundRect(11.6, 26, 5.8, 5);

// The shaft leans 18° up the panel at rest. The press moves its tip along the panel
// through the same angle on the other side of the pivot, in both the mesh and the drawing.
function toggle(name: string, x: number): Piece[] {
  const at = onPanel(x, -8);
  const angle = Math.PI / 10;
  const length = 21.4;
  const press = {
    names: [name],
    travel: 2 * length * Math.sin(angle),
    tips: { at: [0, 0] as Point, towards: [0, 1] as Point, reach: length * Math.cos(angle) },
  };
  // Local Y is the panel normal. Local +Z points up the panel, so a press along -Z goes down.
  const pivot = at.clone().multiply(place(0, 0, -2.4, 90, 180));
  const lever = turned("brushed-silver", [[2.7, 0], [2.7, 20.5], [2.3, length]], pivot, { weight: 0.7, press }, 16, 10);
  lever.mesh.rotateX(angle);
  lever.line?.rotateX(angle);
  return [
    sheet("hole", switchWell, at, { only: "drawing", weight: 0.6, tint: true }),
    sheet("hole", switchWell, at, { ...fine, lift: -3.5 }),
    sheet("atari-smooth", roundRect(13.4, 27.8, 6.7, 5), at, { ...fine, holes: [switchWell], lift: 0.32 }),
    stud("atari-smooth", 3.6, 1.5, 0.5, onPanel(x, -8, -3.5), fine, 16),
    lever,
  ];
}

function controls(): Piece[] {
  const outline = roundRect(304, 60, 1, 2);
  const throat = roundRect(86, 26, 4.5, 4);
  const switches = [["power", -93], ["colour", -62], ["select", 63], ["reset", 94]] as const;
  const holes = [throat, ...switches.map(([, x]) => switchWell.map(([u, v]): Point => [x + u, v - 8]))];
  const well = (w: number, h: number, z: number): Vec3[] => {
    const corners = roundRect(w, h, 2, 4);
    return atDepth([...corners, corners[0]], z);
  };
  return [
    // The black surround stands proud of the face and carries the orange hairline.
    sheet(dark, [[-166, -34.65], [166, -34.65], [166, 38.12], [-166, 38.12]], face, { ...fine, holes: [outline], lift: 0 }),
    ...moveAll(onPanel(0, 0, 0.15), fascia("atari-black", outline, holes, 3.65)),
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
      sheet("rainbow-orange", [[-1.7, 2], [1.7, 2], [0, -2]], onPanel(x + 10, -18, 0.25), { tint: true, weight: 0 }),
      ...Array.from({ length: 5 }, (_, i) => sheet("rainbow-orange", roundRect(3.3, 0.85, 0), onPanel(x + 10, -14 + i * 2.2, 0.25), { group: "ticks", tint: true, weight: 0 })),
    ]),
  ];
}

function rear(): Piece[] {
  const sockets = [-79, 83];
  const sliders = [["channel", -118, 18], ["right-difficulty", -28, 14], ["left-difficulty", 34, 14]] as const;
  const rim = roundRect(21, 13.2, 2, 3).map(([u, v]): Point => [u * (0.94 + v * 0.009), v]);
  const slot = (w: number) => roundRect(w, 8, 0.8, 2);
  const holes = [
    ...sockets.map((x) => rim.map(([u, v]): Point => [u + x, v + 8.4])),
    ...sliders.map(([, x, w]) => slot(w).map(([u, v]): Point => [u + x, v + 8.4])),
  ];
  const pins = grid(5, 2, 2.8, 3, { stagger: true, keep: (x) => x <= 5.6 });
  const socket = (x: number): Piece[] => {
    const at = onBack(x, -4.5);
    const inside = inset(rim, 1.2);
    return [
      solid("hole", tub(rim, inside, 4.8, 4.8), at, { weight: 0.6, plain: true }),
      sheet("console-slab", inset(inside, 0.6), at, { ...fine, lift: 0.25 }),
      ...pins.flatMap((row) => row.map(([u, v]) => stud("console-mist", 0.55, 3.1, 0.15, at.clone().multiply(place(u, v, 0.25)), fine, 8))),
      dots("console-mist", 0.55, pins, onBack(x, 0.5), { only: "drawing" }),
    ];
  };
  return [
    ...moveAll(back, fascia("console-rib", roundRect(332, rearHeight, 0), holes, 4.5)),
    ...sockets.flatMap(socket),
    ...pinJack("console-disc", 3.4, 2, onBack(3)),
    ...sliders.flatMap(([name, x, w]) => {
      const at = onBack(x);
      const grip = pushed("console-rib", roundRect(5.4, 4.8, 0.5, 1), 6, 0.4, at.clone().multiply(place(0, 0, -1.6, 0, -90)), { weight: 0.5, press: { names: [name], travel: 6 } }, 1);
      const ridges = Array.from({ length: 4 }, (_, i) => pushed("console-rib", roundRect(0.5, 4, 0), 0.55, 0).mesh.translate(2.55, 0, 1.5 + i));
      grip.mesh = mergeGeometries([grip.mesh, ...ridges]);
      return [
        sheet("hole", slot(w), at, { ...fine, lift: -4.5 }),
        sheet("hole", slot(w), at, { only: "drawing", weight: 0.4 }),
        grip,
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
