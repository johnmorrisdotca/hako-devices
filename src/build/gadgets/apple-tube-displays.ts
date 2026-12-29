import { Float32BufferAttribute } from "three";
import type { DeviceState } from "../../moving.ts";
import { doorOf, type Making } from "../doors.ts";
import type { Material, Vec3 } from "../kit.ts";
import { bar, lit, moveAll, type Piece, place, type Point, roundRect, skin, solid, stud, surface, turned } from "../solid.ts";
import { controls, rearFittings } from "./apple-display-parts.ts";
import { printed } from "./printed.ts";

type Case = "high" | "portrait" | "pages" | "mono" | "rgb" | "wide" | "color" | "performa" | "audio" | "plus" | "scan14" | "scan15" | "scan20" | "vision" | "sync";

type Row = readonly [
  Case, number, number, number, Material, number, number, number,
  number, number, number, number, number, number, number,
];

// Width, depth, height, finish, stand, lower panel, shoulder depth,
// glass width and height, bow of the face, crown of the tube,
// rear width and height fractions, side louvres.
const rows: Readonly<Record<string, Row>> = {
  "applecolor-high-resolution-rgb-monitor": ["high", 342.9, 406.4, 279.4, "tube-ivory", 19, 0, 68, 246, 185, 0, 6, 0.84, 0.87, 21],
  "macintosh-portrait-display": ["portrait", 292.1, 378.5, 332.7, "tube-putty", 6, 0, 59, 210, 261, 0, 5, 0.78, 0.8, 0],
  "two-page-monochrome-display": ["pages", 497.8, 472.4, 485.1, "tube-putty", 103, 0, 86, 405, 304, 0, 7, 0.79, 0.8, 0],
  "macintosh-12-inch-monochrome-display": ["mono", 309.9, 365.8, 259.1, "tube-sand", 5, 0, 47, 225, 169, 0, 6, 0.82, 0.81, 18],
  "macintosh-12-inch-rgb-display": ["rgb", 309.9, 365.8, 259.1, "tube-sand", 5, 0, 47, 225, 169, 0, 6, 0.82, 0.81, 18],
  "macintosh-16-inch-color-display": ["wide", 406.4, 447, 419.1, "tube-putty", 44, 20, 81, 335, 251, 0, 9, 0.76, 0.75, 0],
  "macintosh-color-display": ["color", 340.4, 355.6, 330.2, "tube-putty", 48, 18, 60, 249, 187, 0, 6, 0.8, 0.74, 18],
  "performa-display": ["performa", 353.1, 374.6, 323.8, "tube-pearl", 57, 28, 76, 274, 205, 0, 13, 0.69, 0.58, 0],
  "apple-audiovision-14-display": ["audio", 340.4, 421.6, 386.1, "plastic-light-grey", 45, 70, 52, 271, 203, 4, 7, 0.68, 0.64, 0],
  "apple-color-plus-14-display": ["plus", 360.7, 406.4, 360.7, "tube-warm", 33, 17, 78, 274, 206, 0, 11, 0.78, 0.71, 0],
  "apple-multiple-scan-14-display": ["scan14", 365.8, 386.1, 378.5, "tube-mist", 56, 45, 87, 270, 203, 6, 12, 0.75, 0.74, 6],
  "apple-multiple-scan-15-display": ["scan15", 403.9, 452.1, 424.2, "tube-grey", 46, 56, 80, 312, 234, 7, 13, 0.78, 0.78, 10],
  "apple-multiple-scan-20-display": ["scan20", 475, 500.4, 475, "tube-putty", 62, 17, 89, 395, 296, 7, 10, 0.8, 0.76, 0],
  "applevision-1710-display": ["vision", 411.5, 447, 426.7, "tube-frost", 63, 14, 85, 342, 257, 6, 9, 0.78, 0.77, 0],
  "apple-colorsync-applevision-750-display": ["sync", 411.5, 447, 426.7, "tube-ivory", 63, 14, 85, 342, 257, 6, 9, 0.78, 0.77, 6],
  "apple-high-resolution-monochrome-monitor": ["mono", 309.9, 365.8, 254, "tube-sand", 5, 0, 47, 222, 166, 0, 6, 0.82, 0.81, 18],
  "macintosh-21-inch-color-display": ["wide", 497.8, 530.9, 469.9, "tube-putty", 50, 22, 92, 406, 302, 0, 9, 0.76, 0.75, 0],
  "apple-basic-color-monitor": ["plus", 368.3, 386.1, 327.7, "tube-warm", 26, 14, 72, 262, 196, 0, 11, 0.78, 0.71, 0],
  "apple-multiple-scan-17-display": ["scan15", 403.9, 452.1, 424.2, "tube-grey", 46, 40, 76, 328, 248, 7, 13, 0.78, 0.78, 10],
  "apple-multiple-scan-15av-display": ["scan15", 375.9, 401.3, 388.6, "tube-grey", 42, 62, 72, 290, 216, 6, 12, 0.78, 0.78, 10],
  "apple-multiple-scan-1705-display": ["vision", 419.1, 477.5, 436.9, "tube-frost", 63, 18, 85, 342, 257, 6, 9, 0.78, 0.77, 0],
  "apple-multiple-scan-720-display": ["sync", 411.5, 429.3, 431.8, "tube-ivory", 63, 18, 85, 342, 257, 6, 9, 0.78, 0.77, 6],
  "applevision-1710av-display": ["vision", 401.3, 447, 500.4, "tube-frost", 63, 86, 85, 336, 252, 6, 9, 0.78, 0.77, 0],
  "apple-colorsync-av-applevision-750av-display": ["sync", 401.3, 447, 500.4, "tube-ivory", 63, 86, 85, 336, 252, 6, 9, 0.78, 0.77, 6],
};

// The ones with built-in speakers, a panel of slits at each end of the face under the picture.
const spoken = new Set(["apple-multiple-scan-15av-display", "applevision-1710av-display", "apple-colorsync-av-applevision-750av-display"]);

const fine = { only: "mesh", weight: 0 } as const;
const plain = { weight: 0.65, plain: true };
const closed = (ring: Vec3[]) => [...ring, ring[0]];

function dimensions(row: Row) {
  const [kind, w, d, h, mat, foot, chin, shoulder, sw, sh, bow, crown, narrow, low, vents] = row;
  const vision = kind === "vision" || kind === "sync";
  const bottom = foot + chin;
  const height = h - bottom;
  const front = d / 2 - (kind === "audio" ? 43 : 1);
  const back = front + d / 2;
  const recess = kind === "scan15" ? 17 : kind === "high" || kind === "color" ? 8 : 11;
  const glassY = bottom + height / 2 + (vision ? 4 : kind === "audio" ? 2 : 0);
  const radius = vision || kind === "scan14" ? 13 : kind === "performa" ? 5 : 8;
  const curve = (x: number) => -bow * (2 * x / w) ** 2;
  const face = (x: number, y: number, z = 0) =>
    place(x, y, curve(x) + z, 0, Math.atan(8 * bow * x / (w * w)) * 180 / Math.PI);
  return { kind, w, h, mat, foot, chin, shoulder, sw, sh, bow, crown, narrow, low, vents,
    vision, bottom, height, front, back, recess, glassY, radius, curve, face };
}

export type Display = ReturnType<typeof dimensions>;

// Matching subdivisions across the long edges let the rim and the glass
// meet at a curved edge, including the four corners.
function outline(w: number, h: number, radius: number, count: number): Point[] {
  const points = roundRect(w, h, radius, 4);
  const out: Point[] = [];
  for (let i = 0; i < points.length; i++) {
    const [x, y] = points[i];
    const [u, v] = points[(i + 1) % points.length];
    out.push([x, y]);
    const steps = i % 5 === 4 ? count : 1;
    for (let j = 1; j < steps; j++) {
      const t = j / steps;
      out.push([x + (u - x) * t, y + (v - y) * t]);
    }
  }
  return out;
}

function front(c: Display): Piece[] {
  const { w, height, bottom, mat, shoulder, sw, sh, glassY, radius, curve, crown, recess, kind } = c;
  const mid = bottom + height / 2;
  const lip = kind === "scan15" ? 13 : kind === "scan14" || c.vision ? 9 : 6;
  const round = kind === "scan15" ? 6 : 4;
  const edge = (inset: number, z: number, bend = 1) =>
    outline(w - 2 * inset, height - 2 * inset, radius - inset, 6)
      .map(([x, y]): Vec3 => [x, mid + y, z + bend * curve(x)]);
  const rim = (inset: number, z: number) =>
    outline(sw + 2 * inset, sh + 2 * inset, round + inset, 6)
      .map(([x, y]): Vec3 => [x, glassY + y, z + curve(x)]);
  const glass = (scale: number) => outline(sw, sh, round, 6).map(([u, v]): Vec3 => {
    const x = u * scale;
    const y = v * scale;
    return [x, glassY + y, curve(x) - recess - crown * ((2 * x / sw) ** 2 + (2 * y / sh) ** 2) / 2];
  });
  const outer = edge(1.5, -shoulder, 0);
  const face = edge(1.6, 0);
  const opening = rim(lip, 0);
  const throat = rim(1, -recess + 1);
  const body = [outer, edge(0.5, -shoulder + 0.5, 0), edge(0, -shoulder + 1.5, 0), edge(0, -2), edge(0.45, -0.75), face];
  if (kind === "performa") {
    const seam = (d: number, z: number) => outline(w - 18 - d, height - 18 - d, 4, 6)
      .map(([x, y]): Vec3 => [x, y + mid, z]);
    body.push(seam(0, 0), seam(0.6, -0.8), seam(1.2, 0));
  }
  body.push(opening,
    rim(lip - 0.7, -0.35), rim(lip - 1.3, -1), throat);
  const faceMesh = surface(body.map(closed), 38);
  const screen = surface([1, 0.86, 0.7, 0.52, 0.34, 0.17, 0].map((t) => closed(glass(t))), 55);
  const pos = screen.getAttribute("position");
  const uv: number[] = [];
  for (let i = 0; i < pos.count; i++) uv.push(0.5 + pos.getX(i) / sw, 0.5 + (pos.getY(i) - glassY) / sh);
  screen.setAttribute("uv", new Float32BufferAttribute(uv, 2));
  screen.translate(0, -glassY, recess + 0.5);
  const simple = (a: Vec3[]) => closed(a.filter((_, i) => i % 10 === 0 || i % 10 === 4 || i % 10 === 7));
  return [
    solid(mat, faceMesh, place(), {
      weight: 1.65, crease: 35, line: surface([outer, face, opening, throat].map(simple)),
    }),
    solid("plastic-black", surface([throat, glass(1)].map(closed)), place(), { ...plain, line: surface([throat, glass(1)].map(simple)) }),
    lit(sw, sh, place(0, glassY, -recess - 0.5), { radius: round, face: screen }),
  ];
}

function casing(c: Display): Piece[] {
  const { w, h, mat, kind, bottom, foot, chin, height, shoulder, back, narrow, low, vents } = c;
  const early = ["rgb", "mono", "high", "color"].includes(kind);
  const rw = w * narrow;
  const rh = height * low;
  const base = kind === "scan15" ? foot + 6 : bottom + (height - rh) * 0.22;
  const top = base + rh;
  const start = shoulder + (early ? 9 : 24);
  const end = back - 4;
  const frontW = early ? rw + 6 : w - 12;
  const frontTop = early ? top + 4 : h - 9;
  const frontBase = early ? base - 2 : bottom + 3;
  const ring = (wide: number, lo: number, hi: number, depth: number, r: number) =>
    roundRect(wide, hi - lo, r, 4).map(([x, y]): Vec3 => [x, y + (hi + lo) / 2, -depth]);
  const shoulderEdge = ring(w - 3, bottom + 1.5, h - 1.5, shoulder, c.radius - 1.5);
  const step = ring(w - 3, bottom + 1.5, h - 1.5, shoulder + 1, c.radius - 1.5);
  const startEdge = ring(frontW, frontBase, frontTop, start, 9);
  const tail = ring(rw, base, top, end - 2, 7);
  const shell = [shoulderEdge, step, ring(w - 6, bottom + 3, h - 3, shoulder + 3, c.radius - 1),
    startEdge, tail, ring(rw - 1, base + 0.5, top - 0.5, end - 0.7, 6.5),
    ring(rw - 4, base + 2, top - 2, end, 5)];
  const parts: Piece[] = [
    solid(mat, skin(shell, 36, [false, true]), place(), {
      weight: 1.4, line: skin([shoulderEdge, step, startEdge, tail], 35, [false, true]),
    }),
    ...rearFittings(c, rw, rh, base, -end),
  ];
  if (kind === "scan15") {
    parts.push(bar(mat, rw + 5, chin, back - shoulder - 26, 1.8,
      place(0, foot + chin / 2, -(back + shoulder) / 2), fine, 1));
  }
  const run = end - 2 - start;
  const slope = (frontW - rw) / 2 / run;
  const tilt = Math.atan(slope) * 180 / Math.PI;
  const side = (sign: number, distance: number, y: number) =>
    place(sign * (frontW / 2 - distance * slope), y, -start - distance, 0, sign * (90 + tilt));
  for (const sign of [-1, 1]) {
    if (vents) {
      const length = run * (early ? 0.9 : c.vision ? 0.54 : 0.73);
      const high = early ? rh - 33 : c.vision ? 41 : kind === "scan14" ? 47 : 100;
      const y = early ? base + rh / 2 : base + (kind === "scan15" ? 132 : 64);
      const at = side(sign, run - length / 2 - 13, y);
      parts.push(...louvers(mat, at, length, high, vents));
    }
    if (kind === "performa") {
      const at = place(sign * (w / 2 - 0.3), bottom + height * 0.49, -shoulder / 2, 0, sign * 90);
      parts.push(...louvers(mat, at, shoulder - 18, height * 0.84, 39));
      parts.push(bar("plastic-char", 21, 35, 2, 0.8, at.clone().multiply(place(sign * 13, -height * 0.32, 1.9)), fine, 1));
    }
    if (kind === "sync" || kind === "scan14") {
      for (const y of [bottom + 36, h - 68]) {
        const at = place(sign * (w / 2 - 0.6), y, -shoulder + 13, 0, sign * 90);
        parts.push(bar("grey-shade", 20, 9, 1.6, 0.7, at, fine, 1));
        parts.push(bar(mat, 17, 7, 2, 0.7, at.clone().multiply(place(-sign, 0, 0.8)), fine, 1));
      }
    }
  }
  if (kind === "rgb" || kind === "mono") {
    const drop = (frontTop - top) / run;
    const at = place(0, top + drop * run / 2, -start - run / 2, -90 - Math.atan(drop) * 180 / Math.PI, 0, 90);
    parts.push(...louvers(mat, at, run - 30, rw - 30, 28));
  }
  return parts;
}

function louvers(mat: Material, at: ReturnType<typeof place>, width: number, height: number, count: number): Piece[] {
  const pitch = height / count;
  const gap = Math.min(1.2, pitch * 0.25);
  const rows: Vec3[][] = [];
  const add = (y: number, z: number) => {
    const x = width / 2;
    rows.push([[-x, y, z], [x, y, z]]);
  };
  for (let i = 0; i < count; i++) {
    const y = -height / 2 + i * pitch;
    add(y, 0.4);
    add(y + 0.45, 1.35);
    add(y + pitch - gap - 0.4, 1.35);
    add(y + pitch - gap, 0.4);
  }
  const lines = rows.filter((_, i) => i % 4 === 1);
  return [
    bar("grey-shade", width, height, 0.8, 0.35, at, fine, 1),
    solid(mat, surface(rows), at, { weight: 0.45, line: surface(lines), crease: 50 }),
  ];
}

function stand(c: Display): Piece[] {
  const { foot, w, kind, mat, back } = c;
  const z = -back * 0.45;
  const base = (width: number, h: number, depth: number, y: number, offset: number, radius: number) =>
    bar(mat, width, h, depth, radius, place(0, y, offset), { weight: 1.1 }, 2);
  if (kind === "high" || kind === "portrait" || kind === "rgb" || kind === "mono") {
    return [base(w * 0.85, foot, back - 49, foot / 2, z - 16, 1.6)];
  }
  if (kind === "pages") {
    return [
      base(w * 0.74, 20, back * 0.75, 10, z + 18, 2),
      base(w * 0.46, 26, 155, 33, z + 45, 5),
      ...[-1, 1].map((s) => bar(mat, 52, 70, 100, 2, place(s * 79, 70, z + 45, 8, 0, s * -8))),
    ];
  }
  if (kind === "performa") {
    return [
      base(w * 0.53, foot, back * 0.63, foot / 2, z - 44, 1.8),
      base(w * 0.72, 9, 87, foot - 4, -94, 1.5),
      ...[-1, 1].map((s) => stud("grey-shade", 6.5, 19, 0.9, place(s * 105, 49, -78, 0, s * 90), fine, 12)),
    ];
  }
  const round = kind === "scan15";
  const r = w * (round ? 0.34 : 0.25);
  const bearing: Point[] = [[r - 2, 12], [r, 14], [r, 19], [r + 3, 21],
    [r + 4, 25], [r + 7, foot - 8], [r + 11, foot - 2], [r + 10, foot]];
  return [
    round
      ? turned(mat, [[r + 14, 0], [r + 17, 2], [r + 17, 12], [r + 15, 14]], place(0, 0, z), {}, 40, 12)
      : base(w * (kind === "scan20" ? 0.68 : 0.78), 15, back * 0.66, 7.5, z, 2),
    turned(mat, bearing, place(0, 0, z), { weight: 0.9 }, 32, 10),
  ];
}

function support(c: Display, state: DeviceState | undefined) {
  const pieces = moveAll(place(0, 49, c.front - 78), [
    ...[-1, 1].map((s) => bar(c.mat, 16, 12, 69, 1.8, place(s * 113, 0, 34))),
    bar(c.mat, 242, 12, 15, 1.9, place(0, 0, 68)),
    ...[-3, 0, 3].map((y) => bar("grey-shade", 230, 0.85, 0.8, 0.35, place(0, y, 75.5), fine, 1)),
  ]);
  return doorOf("performa-display", "stand", state, { pieces });
}

function speakers(c: Display): Piece[] {
  const x = c.w * 0.32;
  const y = c.foot + c.chin * 0.55;
  return [-1, 1].flatMap((s) => louvers(c.mat, place(s * x, y, c.curve(x) + 0.2, 0, -s * Math.atan(8 * c.bow * x / (c.w * c.w)) * 180 / Math.PI), c.w * 0.22, Math.min(34, c.chin * 0.6), 8));
}

/** The model's name as it is printed on the lower frame. */
const NAMES: Readonly<Record<string, string>> = {
  "applecolor-high-resolution-rgb-monitor": "AppleColor RGB Monitor", "macintosh-portrait-display": "Macintosh Portrait Display", "two-page-monochrome-display": "Two-Page Monochrome Display",
  "macintosh-12-inch-monochrome-display": "Macintosh 12\" Monochrome Display", "macintosh-12-inch-rgb-display": "Macintosh 12\" RGB Display", "macintosh-16-inch-color-display": "Macintosh 16\" Color Display",
  "macintosh-color-display": "Macintosh Color Display", "performa-display": "Performa", "apple-audiovision-14-display": "AudioVision", "apple-color-plus-14-display": "Color Plus 14\" Display",
  "apple-multiple-scan-14-display": "Multiple Scan 14 Display", "apple-multiple-scan-15-display": "Multiple Scan 15 Display", "apple-multiple-scan-20-display": "Multiple Scan 20 Display",
  "applevision-1710-display": "AppleVision 1710", "apple-colorsync-applevision-750-display": "AppleVision 750",
  "apple-high-resolution-monochrome-monitor": "Apple High-Resolution Monochrome Monitor", "macintosh-21-inch-color-display": "Macintosh 21\" Color Display", "apple-basic-color-monitor": "Apple Basic Color Monitor",
  "apple-multiple-scan-17-display": "Multiple Scan 17 Display", "apple-multiple-scan-15av-display": "Multiple Scan 15AV", "apple-multiple-scan-1705-display": "Multiple Scan 1705",
  "apple-multiple-scan-720-display": "Multiple Scan 720", "applevision-1710av-display": "AppleVision 1710AV", "apple-colorsync-av-applevision-750av-display": "AppleVision 750AV",
};

function name(key: string, c: Display): Piece[] {
  const y = (c.bottom + c.glassY - c.sh / 2) / 2;
  return printed("grey-shade", NAMES[key], 5, c.face(0, y, 0.15));
}

function build(key: string, row: Row, state: DeviceState | undefined) {
  const c = dimensions(row);
  const pieces = moveAll(place(0, 0, c.front), [
    ...stand(c), ...casing(c), ...front(c), ...controls(c), ...name(key, c), ...(spoken.has(key) ? speakers(c) : []),
  ]);
  return c.kind === "performa" ? { pieces, doors: [support(c, state)] } : { pieces };
}

export const APPLE_DISPLAYS: Readonly<Record<string, Making>> = Object.fromEntries(
  Object.entries(rows).map(([key, row]): [string, Making] => [key, (_, state) => build(key, row, state)]),
);
