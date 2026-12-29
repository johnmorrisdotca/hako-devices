import { filleted } from "../forms.ts";
import type { Material, Vec3 } from "../kit.ts";
import { bar, circle, facing, type Piece, place, type Point, pushed, sheet, skin, solid } from "../solid.ts";
import { layer, plate } from "./flat-shell.ts";
import { seam } from "./parts.ts";

export interface Case {
  model: "blue" | "graphite" | "silver" | "mirror";
  width: number;
  depth: number;
  height: number;
  panel: Material;
  grip: Material;
  rim: Material;
  face: Material;
  trim: Material;
  ring: Material;
}

export const mesh = { only: "mesh", weight: 0 } as const;
export const plain = { plain: true, weight: 0.55 };
export const BACK = -198;

// The grip is a single bowed moulding across the entire width. Its long
// section flares towards each side panel, where the end webs meet the screws.
// The foot has the same opening with a flat bearing surface across the middle.
function grip(c: Case, end: number, top: boolean): Piece {
  if (c.model !== "blue") return arch(c, end, top);
  const w = c.width / 2 - 1;
  const edge = c.depth / 2;
  const section = (u: number): Vec3[] => {
    const t = Math.abs(u);
    const flare = t ** 6;
    const deck = top ? 46 * t ** 2.5 : 36 * Math.max(0, (t - 0.47) / 0.53) ** 2;
    const reach = 10 * flare;
    const profile: Point[] = [
      [8, 1 + deck], [3, 5 + deck], [0, 12 + deck], [1, 16 + deck],
      [5, 21 + deck], [11, 23 + deck], [23, 23 + deck + 4 * flare],
      [31 + reach, 20 + deck + 3 * flare], [35 + reach, 16 + deck],
      [36 + reach, 10 + deck], [31 + reach, 4 + deck], [22, deck], [15, deck],
    ];
    return profile.map(([inset, drop]) => [u * w, top ? c.height - drop : drop, end * (edge - inset - 8 * flare)] as Vec3);
  };
  const sections = Array.from({ length: 15 }, (_, i) => section(i / 7 - 1));
  const simple = sections.filter((_, i) => i % 2 === 0 || i === 7);
  return solid(c.grip, skin(sections, 54), place(), { line: skin(simple, 54), weight: 1.3, plain: true });
}

// The clear G4 grips turn through a quarter circle into the side webs.
// Sections run across the arch, with a flat sole on the lower pair.
function arch(c: Case, end: number, top: boolean): Piece {
  const w = c.width / 2;
  const span = c.depth / 2;
  const late = c.model === "silver" || c.model === "mirror";
  const points: Point[] = c.model === "mirror" ? [
    [0, 8], [3, 2], [8, 0], [37, 0], [43, 4], [44, 16],
    [39, 21], [7, 21], [2, 17],
  ] : [
    [0, 7], [1, 2], [5, 0], [36, 0], [41, 2], [44, 6],
    [44, 19], [39, 23], [33, 24], [6, 24], [2, 22], [0, 17],
  ];
  const section = (t: number): Vec3[] => {
    const angle = t * Math.PI / 2;
    const slope = Math.sin(angle);
    const rise = Math.cos(angle);
    const drop = top ? (c.model === "mirror" ? 49 : 61) * (1 - rise) : 58 * Math.max(0, 1 - rise - 0.14) ** 1.42;
    const offset = c.model === "mirror" ? 2 * t ** 4 : late ? 7 * t ** 4 : 4 * t ** 4;
    return points.map(([z, inset]) => [
      slope * (w - inset * Math.abs(slope)),
      (top ? c.height : 0) + (top ? -1 : 1) * (drop + inset * rise),
      end * (span - z - offset),
    ]);
  };
  const sections = (half: number) => Array.from({ length: 2 * half + 1 }, (_, i) => section((i - half) / half));
  return solid(c.grip, skin(sections(7), 52), place(), { line: skin(sections(9).filter((_, i) => i % (late ? 2 : 3) === 0 || i === 9), 52), weight: 1.25, plain: true });
}

// The upper and lower edges of the side panel dip between the handles.
// Dimensions are estimates from the level side and high corner views.
function sideOutline(h: number): Point[] {
  const edge = (s: number): Point[] => [
    [s * 205, 37], [s * 199, 54], [s * 195, 87], [s * 193, 151],
    [s * 193, h - 151], [s * 195, h - 87], [s * 199, h - 54], [s * 205, h - 37],
  ];
  return [
    ...edge(1), [174, h - 29], [121, h - 24], [0, h - 23], [-121, h - 24], [-174, h - 29],
    ...edge(-1).reverse(), [-174, 29], [-121, 24], [0, 23], [121, 24], [174, 29],
  ];
}

export function screw(at: ReturnType<typeof place>, r = 3): Piece[] {
  return [
    pushed("steel", circle(r, 8), 0.8, 0, at, { ...plain, weight: 0.35 }),
    sheet("hole", circle(r * 0.3, 6), at, { ...mesh, lift: 0.85 }),
  ];
}

function endWeb(c: Case, s: number, top: boolean, side: number): Piece[] {
  const Z = c.depth / 2;
  const outline = filleted([
    [Z - 56, 26, 6], [Z - 27, 9, 11], [Z - 12, 9, 9], [Z, 26, 9],
    [Z - 6, 49, 6], [Z - 12, 65, 6], [Z - 34, 52, 5],
  ], 2);
  const web = c.model === "mirror" ? filleted([
    [Z - 69, 27, 4], [Z - 36, 17, 7], [Z - 16, 21, 8], [Z, 35, 10],
    [Z - 5, 53, 6], [Z - 17, 75, 9], [Z - 50, 53, 8],
  ], 2) : c.model === "blue" ? outline : filleted([
    [Z - 56, 27, 3], [Z - 22, 9, 9], [Z - 10, 13, 6], [Z, 28, 6],
    [Z - 7, 49, 8], [Z - 16, 66, 3], [Z - 36, 54, 6],
  ], 2);
  const points = web.map(([z, y]): Point => [-z * s * side, top ? c.height - y : y]);
  const at = place(side * (c.width / 2 - 16), 0, 0, 0, side * 90);
  const outer = place(side * (c.width / 2 - 1), 0, 0, 0, side * 90);
  return [
    pushed(c.model === "mirror" ? "frosted" : c.grip, points, 15, 0, at, { weight: 0.65, plain: true, ...(c.model === "blue" ? {} : { group: "webs" }) }),
    ...screw(outer.clone().multiply(place(-side * s * (Z - 26), top ? c.height - 39 : 39, -0.5)), c.model === "blue" ? 2.9 : 4.2),
    seam([[-side * s * (Z - 52), top ? c.height - 29 : 29], [-side * s * (Z - 39), top ? c.height - 48 : 48], [-side * s * (Z - 13), top ? c.height - 64 : 64]], 0.65, outer, { mat: c.rim, ...mesh }),
  ];
}

function latch(c: Case): Piece[] {
  const x = c.width / 2;
  const y = c.height - 106;
  const late = c.model === "silver" || c.model === "mirror";
  const at = facing.right(x - (late ? 5 : 8), y, 0);
  const tab = plate(-27, -27, 27, 53, [26, 3, 3, 26], 4);
  const opening = circle(14.5, 16);
  return [
    solid(c.model === "mirror" ? "frosted" : late ? "steel" : c.grip, layer(tab, 0, 5, [opening]), at, { weight: 0.8, plain: true }),
    solid(c.ring, layer(circle(18, 16), 4, late ? 5 : 8, [opening]), at, { weight: 0.7, plain: true }),
    sheet(late && c.model !== "mirror" ? c.trim : c.panel, circle(14, 18), at, { lift: 3.2, weight: 0.4 }),
    ...(c.model === "mirror" ? [
      bar("alu", 4, 5, 44, 0, place(x - 3, y + 43, 0), mesh),
      bar("alu", 5, 6, 19, 0, place(x - 3, y + 26, 0), mesh),
    ] : []),
    ...[-22, 22].map((z) => bar(c.trim, 4, 22, 3, 0, place(x - 4, y + 39, z), mesh, 1)),
  ];
}

export function panel(c: Case, side: number): Piece[] {
  const x = side * (c.width / 2 - 1);
  const outer = place(x - 10 * side, 0, 0, 0, side * 90);
  return [
    pushed(c.panel, sideOutline(c.height), 10, 2, outer, { weight: 1.5, plain: true }, 1),

    ...[-152, 152].flatMap((z) => [70, c.height - 70].flatMap((y) => [
      sheet(c.model === "blue" ? c.grip : c.trim, circle(7, 16), place(x, y, z, 0, side * 90), { weight: 0.45 }),
      ...screw(place(x, y, z, 0, side * 90), c.model === "blue" ? 3.5 : 4.5),
    ])),
    ...(side > 0 ? latch(c) : []),
  ];
}

export function frame(c: Case): Piece[] {
  const h = c.height;
  const deck = (y: number) => bar(c.rim, 205, 9, 390, 0, place(0, y, 0), { weight: 1.1, plain: true });
  return [
    ...panel(c, -1),
    ...[-1, 1].flatMap((side) => [-1, 1].flatMap((s) => [false, true].flatMap((top) => endWeb(c, s, top, side)))),
    ...[-1, 1].flatMap((s) => [grip(c, s, true), grip(c, s, false)]),
    deck(29), deck(h - 29),
    bar("steel", 5, h - 66, 390, 0, place(-95, h / 2, 0), mesh, 1),
    ...[-137, 137].map((z) => bar("alu-dark", 12, 11, 29, 0, place(93, 26, z), mesh, 1)),
    ...[-212, 212].map((z) => bar("rubber", 96, 1, 6, 0, place(0, 0.5, z), mesh, 1)),
  ];
}
