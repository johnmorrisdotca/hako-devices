import type { DeviceState } from "../../moving.ts";
import { doorOf, type Doored, type Making, opens } from "../doors.ts";
import { filleted } from "../forms.ts";
import type { Material } from "../kit.ts";
import { own } from "../ports-own.ts";
import { circle, dots, facing, grid, inset, type Piece, place, type Point, pushed, roundRect, sheet, stud } from "../solid.ts";
import { flats, spot, strokes } from "./calculator-parts.ts";
import { arms } from "./controllers.ts";
import { plate } from "./flat-shell.ts";
import { detail, fitted, pen } from "./organiser-parts.ts";
import { body } from "./pocket-parts.ts";

type Face = ReturnType<typeof place>;
type Outline = readonly Point[];

// The small steps at the case joint and the travel of each control are estimates.
function backPlate(shape: Outline, depth: number, mat: Material, grille: number): Piece[] {
  const speaker = spot(-12, grille, 17, 7, 3, 3);
  const reset = circle(0.85, 12, 12, grille - 8);
  return [
    body(mat, shape, -depth, 0.85 - depth, { back: 0.65, front: 0.3, holes: [speaker, reset] }, place(), { weight: 0.8 }),
    body("case-ink", speaker, -0.35, 0.85, { front: 0.3 }, place(0, 0, -depth), detail),
    dots("hole", 0.48, grid(9, 3, 1.5, 1.6, { stagger: true }), facing.back(-12, grille, 0.35 - depth), { seg: 7 }),
    sheet("hole", circle(0.85, 12), facing.back(12, grille - 8, 0.85 - depth), detail),
  ];
}

export function palmBack(shape: Outline, depth: number, mat: Material, grille: number): Piece[] {
  return [
    body("case-dusk", inset(shape, 0.38), 0.85 - depth, -1.55, { back: 0.4 }, place(), { weight: 0.6 }),
    ...backPlate(shape, depth, mat, grille),
  ];
}

// A recessed socket in the lower edge, with a separate lip and a dark bore.
export function jackAt(x: number, z: number, radius: number): Piece[] {
  const bore = circle(radius, 16);
  return [
    body("alu-dark", circle(radius + 0.85, 16), -0.9, 0.65, { front: 0.38, holes: [bore] }, facing.bottom(x, 0, z), { weight: 0.45 }),
    ...own(bore, facing.bottom(x, 0, z), { pins: [1], deep: 4, weight: 0.45 }),
  ];
}

// The opening is cut into the face. The dark bezel returns into it, with the glass just below the lip.
export function windowAt(w: number, bottom: number, top: number, radius: number, strip = 0): Piece[] {
  const half = w / 2;
  const glass = plate(-half, bottom, half, top, radius, 4);
  const out: Piece[] = [
    body("plastic-gloss", inset(glass, -0.85), -1.5, -0.22, { front: 0.42 }, place(), { weight: 0.65 }),
    sheet("black-glass", glass, place(0, 0, -0.22), { tint: true, weight: 0.5 }),
  ];
  if (!strip) return out;
  const end = bottom + strip;
  const side = strip * 0.46;
  const edge = half - side;
  const middle = edge * 0.14;
  const at = place(0, bottom, -0.12);
  const icons = [-1, 1].flatMap((s) => [0.28, 0.72].map((v) => circle(strip * 0.17, 16, s * (half - side / 2), v * strip)));
  out.push(
    sheet("palm-writing", plate(-half, bottom, half, end, [radius, 0, 0, radius], 4), place(0, 0, -0.16), { tint: true, weight: 0.4 }),
    flats("palm-silver", icons, at, { tint: true, weight: 0.35 }),
    strokes("palm-silver", [
      [[-edge, 0.1], [-edge, strip]], [[edge, 0.1], [edge, strip]],
      [[middle, 0.1], [middle, 2.6]], [[middle, strip - 2.6], [middle, strip]],
    ], 0.19, at, { tint: true }, 0.08),
  );
  const sign = (s: number, v: number) => place(s * (half - side / 2), bottom + v * strip, -0.02);
  const r = strip * 0.11;
  out.push(
    sheet("case-ink", [[-r, 0], [0, r], [r, 0], [r, -r], [0.3, -r], [0.3, -0.3], [-0.3, -0.3], [-0.3, -r], [-r, -r]], sign(-1, 0.72), detail),
    sheet("case-ink", Array.from({ length: 10 }, (_, i): Point => {
      const a = Math.PI * i / 5;
      const size = i % 2 ? r * 0.48 : r;
      return [size * Math.sin(a), size * Math.cos(a)];
    }), sign(1, 0.72), detail),
    strokes("case-ink", [-1, 0, 1].map((i): Point[] => [[-r, i * 0.7], [r, i * 0.7]]), 0.38, sign(-1, 0.28), detail),
    strokes("case-ink", [[...circle(r * 0.57, 10, 0.35, 0.35), [0.35 + r * 0.57, 0.35]], [[-r, -r], [-0.45, -0.45]]], 0.38, sign(1, 0.28), detail),
  );
  return out;
}

export function palmKey(name: string, mat: Material, shape: Outline, at: Face, travel = 0.5, height = 1.65): Piece {
  return pushed(mat, shape, height, 0.54, at, { weight: 0.55, press: { names: [name], travel }, plain: true }, 2);
}

const signs: Record<string, Point[][]> = {
  date: [
    [[-0.4, 1.25], [1.6, 1.25], [1.6, -0.65]], [[0.3, 0.5], [1.1, 0.5]],
    [[0.3, -0.2], [1.1, -0.2]], [[-0.9, -0.2], [-0.9, -0.65], [-0.55, -0.65]],
    [[-0.9, 0.1], [-1.55, -0.35], [-1.45, -1.1], [-0.8, -1.45], [-0.15, -1], [-0.2, -0.3], [-0.9, 0.1]],
  ],
  address: [
    [[-1.6, -1.2], [-1.6, 0.95], [1.6, 1.4]], [[0.4, 0.6], [1.5, 0.8]],
    [[0.4, 0], [1.5, 0.2]], [[0.4, -0.6], [1.5, -0.4]],
    [[-0.9, -0.1], [-0.65, 0.35], [-0.35, 0], [-0.7, -0.2]], [[-1, -1], [-0.68, -0.6], [-0.3, -0.95]],
  ],
  todo: [[[-1.45, 0.5], [-0.8, 0], [-0.1, 1.25]], [[0.35, 0.35], [1.6, 0.55]],
    [[-1.25, -1.1], [-1.25, -0.6], [-0.65, -0.6], [-0.65, -1.1], [-1.25, -1.1]], [[0.35, -0.65], [1.6, -0.45]]],
  memo: [[[-1.2, 1.25], [-1.5, 0.25], [-1.1, -0.45], [-0.4, -0.6], [0.2, 0.15], [0, 0.8],
    [-0.6, 0.45], [-0.5, -0.45], [0.1, -1.1]], [[0.5, -0.75], [1.65, 0.55]]],
  photos: [[[-1.45, -1], [-1.45, 0.85], [1.6, 1.4]], [[-0.9, -0.7], [-0.15, 0.2], [0.2, -0.2], [0.8, 0.6], [1.5, -0.25], [-0.9, -0.7]]],
  music: [[[-0.75, -1.05], [-0.75, 1], [1.05, 1.45], [1.05, -0.6]], [[-0.75, 0.4], [1.05, 0.85]],
    [[-1.25, -1.05], [-0.75, -0.75]], [[0.55, -0.6], [1.05, -0.32]]],
  camera: [[[-1.45, -0.8], [-1.45, 0.9], [1.4, 1.45], [1.4, 0.6]], [[0.4, 0.15], [1.1, -0.1], [0.9, -0.8], [0.25, -0.8], [0.05, -0.2], [0.4, 0.15]]],
  home: [[[-1.6, 0], [0, 1.4], [1.6, 0]], [[-1.1, 0], [-1.1, -1.1], [1.1, -1.1], [1.1, 0]]],
  files: [[[-1.75, -1], [-1.75, 1.3], [-0.2, 1.3], [0.25, 0.8], [1.6, 0.8], [1.6, -1], [-1.75, -1]]],
  media: [[[-1.6, -1], [-1.6, 1], [1.6, 1], [1.6, -1], [-1.6, -1]], [[-0.4, -0.5], [0.55, 0], [-0.4, 0.5], [-0.4, -0.5]]],
  star: [[[-1.6, 0.5], [-0.5, 0.5], [0, 1.55], [0.5, 0.5], [1.6, 0.5], [0.75, -0.3], [1.05, -1.35],
    [0, -0.75], [-1.05, -1.35], [-0.75, -0.3], [-1.6, 0.5]]],
  mail: [[[-1.6, -1], [-1.6, 1], [1.6, 1], [1.6, -1], [-1.6, -1]], [[-1.6, 1], [0, 0], [1.6, 1]]],
  web: [[[-1.6, 0], [-1, 1.2], [0, 1.6], [1.1, 1.1], [1.6, 0], [1, -1.2], [0, -1.6],
    [-1.1, -1.1], [-1.6, 0]], [[-1.6, 0], [1.6, 0]], [[0, -1.6], [0.6, 0], [0, 1.6]]],
};

export function appKey(name: string, mat: Material, shape: Outline, at: Face, ink: Material = "case-ink", height = 1.65): Piece[] {
  const key = palmKey(name, mat, shape, at, 0.5, height);
  const mark = strokes(ink, signs[name], 0.33, at, { ...detail, press: { names: [name], travel: 0.5 } }, height + 0.04);
  return [key, mark];
}

export function navigator(y: number, w: number, h: number, radius: number, mat: Material, centre: Material): Piece[] {
  const pad = roundRect(w, h, Math.min(radius, h / 2 - 0.1), 5);
  const key = roundRect(w * 0.5, h * 0.47, radius * 0.5, 4);
  return [
    body(mat, pad, 0, 1.85, { front: 0.78, holes: [inset(key, -0.36)], steps: 2 }, place(0, y, -0.92), {
      weight: 0.65, press: arms(0.52),
    }),
    palmKey("select", centre, key, place(0, y, -0.92), 0.55, 2.05),
  ];
}

function bowed(w: number, h: number, foot: number, crown: number, corner: number, waist: number): Point[] {
  const a = w / 2;
  return filleted([
    [0, 0, 80], [a * 0.55, foot * 0.3, 65], [a, foot, corner],
    [a - waist, h * 0.44, 65], [a, h - crown, corner],
    [a * 0.55, h - crown * 0.3, 65], [0, h, 80],
    [-a * 0.55, h - crown * 0.3, 65], [-a, h - crown, corner],
    [waist - a, h * 0.44, 65], [-a, foot, corner], [-a * 0.55, foot * 0.3, 65],
  ], 4);
}

interface Slate {
  w: number;
  h: number;
  depth: number;
  shape: Outline;
  shell: Material;
  rim: Material;
  glass: readonly [number, number, number, number];
  row: number;
  nav: readonly [number, number, number];
  keys: readonly [number, number, number, number];
  names: readonly string[];
  stack?: boolean;
  stick?: boolean;
  insetFace?: boolean;
  ink?: Material;
  pad?: Material;
}

const tungsten: Slate = {
  w: 78.7, h: 114.3, depth: 12.7, shape: bowed(78.7, 114.3, 5.2, 2.1, 1.7, 0.8),
  shell: "palm-gunmetal", rim: "palm-silver", glass: [59, 24.5, 102, 21],
  row: 10.9, nav: [21.6, 14.3, 5.1], keys: [24.1, 8.7, 7.9, 6.5],
  names: ["date", "address", "todo", "memo"],
};

const zire: Slate = {
  w: 74, h: 114, depth: 17, shape: bowed(74, 114, 4.3, 2, 5, 0.35),
  shell: "palm-blue", rim: "palm-silver", glass: [57.5, 21.4, 102, 22.2],
  row: 10.4, nav: [6, 6, 3], keys: [19.9, 10.5, 9.2, 7.2],
  names: ["date", "address", "photos", "memo"], stick: true,
};

function slate(m: Slate, back = palmBack(m.shape, m.depth, m.rim, m.h - 24)): Piece[] {
  const [wide, bottom, top, strip] = m.glass;
  const [nw, nh, round] = m.nav;
  const [x, pitch, kw, kh] = m.keys;
  const holes: Point[][] = [spot(0, m.row, nw + 0.8, nh + 0.8, Math.min(round + 0.4, nh / 2 + 0.3), 5)];
  const controls: Piece[] = [];
  for (let i = 0; i < 4; i++) {
    const side = i < 2 ? -1 : 1;
    const outside = i === 0 || i === 3;
    const cx = side * (m.stack || outside ? x : x - pitch);
    const cy = m.row + (m.stack ? (i % 2 ? -1 : 1) * pitch / 2 : 0);
    const r = m.stack ? kh * 0.48 : m.stick ? 1.6 : 2.3;
    holes.push(spot(cx, cy, kw + 0.65, kh + 0.65, r + 0.32, 3));
    controls.push(...appKey(m.names[i], m.rim, roundRect(kw, kh, r, 4), place(cx, cy, -0.95), m.ink));
  }
  const glass = plate(-wide / 2 - 1.1, bottom - 1.1, wide / 2 + 1.1, top + 1.1, 3, 4);
  const face = m.insetFace ? plate(-wide / 2 - 3.1, 1.7, wide / 2 + 3.1, top + 3, [6, 3, 3, 6]) : m.shape;
  const band = m.insetFace ? m.rim : m.shell;
  const pieces: Piece[] = [
    ...back,
    body("hole", inset(face, 0.6), -1.55, -0.95, {}, place(), detail),
    body(band, face, -0.95, 0, { holes: [glass, ...holes], front: 0.44, steps: 2 }, place(), { weight: 1.1 }),
    ...windowAt(wide, bottom, top, 1.8, strip),
    ...controls,
  ];
  if (m.insetFace) {
    pieces.push(body(m.shell, m.shape, -1.55, -0.32, { front: 0.58, holes: [inset(face, -0.45)] }, place(), { weight: 1.2 }));
  } else {
    const trim = plate(-x - kw / 2 - 1.2, m.row - kh / 2 - 1.2, x + kw / 2 + 1.2, m.row + kh / 2 + 1.2, 3, 3);
    const surround = m.stick ? trim : inset(holes[0], -0.65);
    pieces.push(body(m.stick ? "case-cobalt" : m.rim, surround, 0, 0.55, {
      front: 0.26, holes: m.stick ? holes : [holes[0]], steps: 2,
    }, place(), { weight: 0.4 }));
  }
  if (m.stick) {
    pieces.push(stud("steel", 2.6, 2.9, 0.7, place(0, m.row, -0.95), {
      press: { ...arms(0.48), tilt: true, click: 0.5, names: ["up", "down", "left", "right", "select"] },
    }, 16));
  } else {
    pieces.push(...navigator(m.row, nw, nh, round, m.pad ?? "alu-dark", m.rim));
  }
  return pieces;
}

function zire71(_lay?: Parameters<Making>[0], state?: DeviceState): Doored {
  const pieces = slate(zire, [
    body("case-dusk", inset(zire.shape, 0.38), -13.8, -1.55, { back: 0.7 }),
    stud("case-ink", 5.1, 0.88, 0.34, facing.back(15, 106, -13.8), { weight: 0.45 }, 18),
    sheet("black-glass", circle(3.35, 18), facing.back(15, 106, -14.68), { tint: true }),
  ]);
  const camera: Piece[] = [
    ...backPlate(zire.shape, zire.depth, "case-silver", 90),
    body("alu-dark", inset(zire.shape, 0.45), -16.15, -14.9, { front: 0.45 }),
    palmKey("shutter", "steel", circle(3.9, 16), place(0, 8, -14.9), 0.42, 0.95),
  ];
  pieces.push(palmKey("power", "palm-blue", roundRect(12, 3.6, 1.6, 3), facing.top(23, 112.9, -4)));
  if (!opens(state, "camera")) return { pieces: [...pieces, ...camera] };
  return { pieces, doors: [{ ...doorOf("zire-71", "camera", state, { pieces: camera }), behind: true, pressed: state?.pressed }] };
}

function lifeDrive(_lay?: Parameters<Making>[0], state?: DeviceState): Doored {
  const shape = plate(-36.5, 0, 36.5, 121, 9.5, 6);
  const panel = plate(-28.7, 6.9, 28.7, 113.1, 3.2);
  const keys: Piece[] = [];
  for (const s of [-1, 1]) {
    for (const t of [-1, 1]) {
      const label = s < 0 ? (t > 0 ? "home" : "media") : (t > 0 ? "files" : "star");
      keys.push(...appKey(label, "palm-silver", roundRect(16.8, 10.5, 1.5, 3), place(s * 19.1, 19.1 + t * 5.6, -1.1)));
    }
  }
  const port = roundRect(21, 3.6, 0.9, 3);
  const model: Doored = { pieces: [
    ...palmBack(shape, 19, "alu-dark", 92),
    body("palm-silver", shape, -1.55, 0, { front: 0.78, holes: [inset(panel, -0.6)] }),
    body("case-ink", panel, -1.55, -1.1, {}, place(), detail),
    ...windowAt(54.6, 30.5, 112, 1.6),
    ...keys, ...navigator(19.1, 20.6, 16.3, 8, "alu-dark", "palm-silver"),
    ...jackAt(-21, -8.5, 1.85),
    body("alu-dark", inset(port, -0.75), -0.6, 0.62, { front: 0.32, holes: [port] }, facing.bottom(3, 0, -9), { weight: 0.45 }),
    ...own(port, facing.bottom(3, 0, -9), { pins: [10], deep: 4, weight: 0.5 }),
    sheet("case-ink", roundRect(4, 1.7, 0.6, 2), facing.top(0, 121, -1.9), { weight: 0.45 }),
    stud("case-ink", 2.7, 0.7, 0.3, facing.top(32, 120, -11), detail, 16),
  ] };
  fitted(model, place(32, 20, -11), lifePen(), "stylus", state);
  return model;
}

const lifePen = () => pen(101, 1.9, 14, "steel", "case-dusk", 14);
const radioPen = () => pen(103, 1.85, 16, "steel", "case-ink", 12);
const sliderPen = () => pen(97, 1.85, 14, "alu-dark", "case-dusk", 15);

function radio(_lay?: Parameters<Making>[0], state?: DeviceState): Doored {
  const shape = plate(-38.75, 0, 38.75, 113.5, [14, 4.5, 4.5, 14], 6);
  const crown = filleted([[-35, 108, 3], [35, 108, 3], [35, 117.4, 4], [23, 118, 12], [-35, 114.8, 4]], 4);
  const centres = [-24.5, -11.6, 11.6, 24.5];
  const names = ["date", "address", "web", "mail"];
  const holes = [
    plate(-28.8, 23, 28.8, 100.8, [5, 1.3, 1.3, 5]),
    ...centres.map((x) => circle(5.15, 18, x, 11.3)),
    spot(0, 9.9, 8.9, 18.6, 4.3, 4),
  ];
  const model: Doored = { pieces: [
    ...palmBack(shape, 15.5, "alu-dark", 87),
    body("hole", inset(shape, 0.85), -1.55, -1.3, {}, place(), detail),
    body("palm-silver", shape, -1.3, 0, { front: 0.85, holes }),
    body("console-silver", crown, -14.6, -2.1, { front: 0.85, back: 1.1 }),
    pushed("case-ink", roundRect(22, 5.8, 2.7, 3), 0.7, 0.32, facing.top(0, 115.8, -8.3), { weight: 0.5 }),
    sheet("hole", roundRect(9.7, 2.1, 0.8, 2), facing.left(-38.75, 97, -6.5), { weight: 0.4 }),
    ...windowAt(55.5, 24.1, 99.8, 1, 20),
    ...centres.flatMap((x, i) => appKey(names[i], "shell-dark-blue", circle(4.5, 18), place(x, 11.3, -1.5), "palm-silver", 2.15)),
    ...[-1, 1].map((s) => palmKey(s > 0 ? "up" : "down", "alu-dark", circle(3.6, 14), place(0, 9.9 + s * 4.65, -1.5), 0.55, 2.15)),
    palmKey("power", "case-ink", roundRect(5.8, 8, 2.6, 3), place(36.4, 19.5, -1.4, 0, 45), 0.5, 2.2),
    palmKey("wireless", "case-dusk", roundRect(6, 2.8, 1.2, 2), facing.right(37.8, 103, -8)),
    stud("case-ink", 2.55, 0.85, 0.32, facing.top(29, 116.35, -8.3), detail, 16),
  ] };
  fitted(model, place(29, 14.5, -8.3), radioPen(), "stylus", state);
  return model;
}

function slider(_lay?: Parameters<Making>[0], state?: DeviceState): Doored {
  const shell = bowed(70, 99, 2.6, 2.1, 2.6, 0);
  const top = filleted([
    [-34, 37.5, 1.2], [-27, 37.5, 0.8], [-27, 90.5, 2.6], [27, 90.5, 2.6],
    [27, 37.5, 0.8], [34, 37.5, 1.2], [34, 96.9, 2.2], [0, 99, 80], [-34, 96.9, 2.2],
  ], 4);
  const grille = grid(5, 3, 1.85, 1.25, { stagger: true });
  const main: Doored = { pieces: [
    ...palmBack(shell, 16, "shell-dark-blue", 82),
    body("alu-dark", inset(shell, 0.75), -1.55, -0.62, { front: 0.42 }),
    body("palm-silver", top, -0.62, 0.62, { front: 0.54, steps: 2 }),
    ...windowAt(51.7, 13, 89.4, 1.4, 23.7),
    ...[-1, 1].map((s) => pushed("steel", roundRect(2.1, 29.5, 0.95, 3), 0.7, 0.32, place(s * 30.5, 24, -0.62), { weight: 0.45 })),
    dots("hole", 0.37, grille, place(20.5, 94.1, 0.62), { seg: 8 }),
    palmKey("power", "case-ink", roundRect(1.6, 4.6, 0.76, 3), place(-31.3, 93.4, -0.58), 0.4, 1.5),
    stud("case-ink", 2.45, 0.7, 0.32, facing.top(30, 97.5, -8), detail, 16),
    ...own(roundRect(21, 3.2, 0.9, 3), facing.bottom(0, 0.3, -8.5), { pins: [10], deep: 4, weight: 0.5 }),
  ] };
  fitted(main, place(30, 1, -8), sliderPen(), "stylus", state);
  const foot = bowed(71, 37, 4.3, 0.3, 2.1, 0.1);
  const pad = spot(0, 18.6, 44.6, 22.4, 10.8, 6);
  const panel: Piece[] = [
    body("palm-gunmetal", foot, 0.12, 1.85, { front: 0.76, holes: [pad] }),
    body("case-ink", pad, 0.14, 0.65, {}, place(), { weight: 0.45 }),
    ...navigator(18.6, 25.3, 14.8, 7.2, "alu-dark", "palm-silver").map((piece) => ({
      ...piece, at: place(0, 0, 1.57).multiply(piece.at),
    })),
    ...[-1, 1].map((s) => pushed("palm-gunmetal", roundRect(4.5, 27, 1.5, 3), 3.4, 0.7, place(s * 33.3, 15, -3.2), detail)),
  ];
  const wing = filleted([
    [6.8, 8.8, 0.5], [10.5, 7.6, 2], [13.3, 5.1, 3], [14.7, 1.2, 0.8],
    [21.2, 1.2, 2.8], [19.3, 6.9, 5], [13.6, 9.7, 4], [6.8, 10.5, 0.7],
  ], 3);
  for (const s of [-1, 1]) {
    for (const t of [-1, 1]) {
      const name = s < 0 ? (t > 0 ? "date" : "address") : (t > 0 ? "memo" : "todo");
      const cap = wing.map(([x, y]): Point => [s * x, t * y]);
      panel.push(palmKey(name, "palm-silver", s === t ? cap : cap.reverse(), place(0, 18.6, 0.65), 0.55, 1.7));
      panel.push(strokes("case-ink", signs[name], 0.33, place(16.4 * s, 18.6 + 4.7 * t, 2.39), {
        ...detail, press: { names: [name], travel: 0.55 },
      }));
    }
  }
  if (!opens(state, "slider")) return { pieces: [...main.pieces, ...panel] };
  return { pieces: main.pieces, doors: [{ ...doorOf("tungsten-t3", "slider", state, { pieces: panel }), pressed: state?.pressed }] };
}

/** The wider connector in the lower edge of the T5 and the TX, as their manuals draw it. Its size and the number of contacts are estimates. */
const multiConnector = (): Piece[] => own(roundRect(27, 4.4, 0.8, 3), facing.bottom(0, 0.3, -8.5), { pins: [18], deep: 4.5, weight: 0.5 });

export const PALM_COLOUR_GADGETS: Record<string, Making> = {
  "zire-71": zire71,
  "zire-72": () => ({ pieces: slate({
    ...zire, w: 75, h: 115, depth: 17.5, shape: bowed(75, 115, 3.1, 1.4, 8.3, 0.3),
    glass: [57, 22, 105, 21.5], row: 10.6, nav: [19, 14, 5.8],
    keys: [19.4, 7.3, 14.1, 5.8], names: ["date", "address", "camera", "music"],
    stack: true, stick: false, insetFace: true,
  }) }),
  "tungsten-e": () => ({ pieces: slate(tungsten) }),
  "tungsten-e2": () => ({ pieces: slate({
    ...tungsten, w: 79, h: 115, depth: 15, shape: bowed(79, 115, 5.1, 2, 1.8, 1),
    shell: "palm-silver", glass: [57.7, 25.5, 103, 21.6], row: 11.4,
    keys: [24.5, 9.25, 8.1, 7], nav: [21.2, 14.8, 5.5],
  }) }),
  "tungsten-t3": slider,
  "tungsten-t5": () => ({ pieces: [...slate({
    ...tungsten, w: 79, h: 121, depth: 15.5, shape: bowed(79, 121, 3.6, 2.6, 4, 0.5),
    shell: "shell-graphite", rim: "case-dusk", glass: [57, 27, 110, 0], row: 12,
    keys: [28.5, 10, 8.2, 6], nav: [18, 12.5, 4.5], names: ["home", "date", "address", "files"], ink: "palm-silver", pad: "palm-silver",
  }), ...multiConnector()] }),
  "palm-tx": () => ({ pieces: [...slate({
    ...tungsten, w: 78.2, h: 120.9, depth: 15.5, shape: bowed(78.2, 120.9, 3.6, 2.6, 4, 0.5),
    shell: "plastic-charcoal", rim: "case-dusk", glass: [57, 27, 110, 0], row: 12,
    keys: [28.5, 10, 8.2, 6], nav: [18, 12.5, 4.5], names: ["home", "date", "address", "web"], ink: "palm-silver", pad: "palm-silver",
  }), ...multiConnector()] }),
  "palm-i705": radio,
  lifedrive: lifeDrive,
};

export const PALM_COLOUR_PARTS: Record<string, Making> = {
  "lifedrive-stylus": lifePen,
  "palm-i705-stylus": radioPen,
  "tungsten-t3-stylus": sliderPen,
};
