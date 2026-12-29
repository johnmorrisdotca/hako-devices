import { filleted } from "../forms.ts";
import type { Material, Vec3 } from "../kit.ts";
import {
  bar, cable, circle, dots, facing, grid, inset, moveAll, type Piece, place, type Point,
  roundRect, sheet, skin, solid, stud, surface, trailing, turned,
} from "../solid.ts";
import type { Display } from "./apple-tube-displays.ts";
import { strokes } from "./calculator-parts.ts";
import { powerSign } from "./camera-parts.ts";
import { layer } from "./flat-shell.ts";
import { tub } from "./usb-parts.ts";

type Frame = ReturnType<typeof place>;
const fine = { only: "mesh", weight: 0 } as const;
const plain = { weight: 0.55, plain: true };
const at = (frame: Frame, x: number, y: number, z = 0) => frame.clone().multiply(place(x, y, z));

function button(mat: Material, frame: Frame, name: string, w: number, h: number, sign: string): Piece[] {
  const press = { names: [name], travel: 0.85 };
  const r = Math.min(w, h) * 0.43;
  const cap = roundRect(w, h, r, 3);
  const well = roundRect(w + 0.65, h + 0.65, r + 0.33, 2);
  const bezel = roundRect(w + 1.5, h + 1.5, r + 0.75, 2);
  const mark: Point[][] = sign === "power" ? powerSign(0, 0, 2.2)
    : sign === "menu" ? [[[-2, 1.5], [2, 1.5]], [[-2, 0], [2, 0]], [[-2, -1.5], [2, -1.5]]]
    : sign === "select" ? [[[-2, 0], [2, 0]], [[0, 2], [2, 0], [0, -2]]]
    : sign === "+" ? [[[-2, 0], [2, 0]], [[0, -2], [0, 2]]]
    : [[[-2, 0], [2, 0]]];
  return [
    sheet("case-ink", well, frame, { ...fine, lift: 0.04 }),
    solid(mat, layer(bezel, -0.15, 0.35, [well], [0, 0.22]), frame, fine),
    solid(mat, layer(cap, -1.2, 1, [], [0, 0.55]), frame, { ...plain, press }),
    strokes("grey-shade", mark, 0.45, frame, { press }, 1.04),
  ];
}

function pair(mat: Material, frame: Frame, name: string, vertical = false): Piece[] {
  const w = vertical ? 8 : 11;
  const h = vertical ? 20 : 7;
  const pitch = w + 1.6;
  return [
    ...button(mat, at(frame, -pitch / 2, 0), name + "-", w, h, "-"),
    ...button(mat, at(frame, pitch / 2, 0), name + "+", w, h, "+"),
  ];
}

function lamp(frame: Frame): Piece[] {
  return [
    sheet("case-ink", roundRect(9, 2.6, 0.9, 2), frame, plain),
    bar("led-power", 8, 1.6, 0.7, 0.3, at(frame, 0, 0, 0.05), fine, 1),
  ];
}

function wheel(frame: Frame): Piece[] {
  const axis = frame.clone().multiply(place(0, -4, -7));
  return [
    sheet("hole", roundRect(24, 10, 3, 3), frame, plain),
    turned("grey-shade", [[8, 0], [9, 0.7], [9, 7.3], [8, 8]], axis, fine, 18, 8),
    ...[-2.5, 0, 2.5].map((x) => bar("plastic-char", 0.7, 6.6, 0.65, 0.3,
      at(frame, x, 0, 2 - x * x / 18), fine, 1)),
  ];
}

function speaker(frame: Frame, w: number, h: number, metal: boolean): Piece[] {
  const holes = grid(16, 7, (w - 7) / 15, (h - 6) / 6, { stagger: true });
  return [
    sheet("grey-shade", roundRect(w + 1, h + 1, 3, 3), frame, plain),
    bar(metal ? "tube-speaker" : "tube-mist", w, h, 1.4, 0.6, at(frame, 0, 0, 0.5), fine, 1),
    dots("hole", metal ? 1.5 : 1.2, holes, at(frame, 0, 0, 1.2), { only: "mesh", seg: 5 }),
  ];
}

function audioPanel(c: Display): Piece[] {
  const { w, mat, foot, chin } = c;
  const angle = Math.atan2(42, chin);
  const length = Math.hypot(42, chin);
  const frame = place(0, foot + chin / 2, 22, -angle * 180 / Math.PI);
  const rim = (depth: number, ease: number) => roundRect(w - 8 - ease, length - ease, 6, 4)
    .map(([x, y]): Vec3 => [x, y, depth]);
  const shell = skin([rim(-14, 2), rim(-13, 0), rim(-1.3, 0), rim(0, 2)]);
  const panel: Piece[] = [
    solid(mat, shell, frame, { weight: 1.3 }),
    solid(mat, skin([
      ...[-15, -13].map((z) => roundRect(w - 13, chin - 1, 5, 4)
        .map(([x, y]): Vec3 => [x, foot + chin / 2 + y, z])),
      roundRect(w - 10, chin - 2, 5, 4)
        .map(([x, y]): Vec3 => [x, foot + chin / 2 + y, 6 - 0.6 * y]),
    ]), place(), fine),
    ...pair(mat, at(frame, -43, -4), "volume", true),
    ...pair(mat, at(frame, 0, -4), "brightness", true),
    ...pair(mat, at(frame, 36, -4), "contrast", true),
    ...button(mat, at(frame, 64, -4), "power", 10, 10, "power"),
    ...lamp(at(frame, 0, 17)),
    ...speaker(at(frame, -113, 0), 72, 54, true),
    ...speaker(at(frame, 113, 0), 72, 54, true),
    sheet("hole", circle(2.1, 14), facing.right(w / 2 - 4, foot + 33, 18), plain),
    bar("grey-shade", 37, 7, 1.4, 0.6, c.face(0, c.h - 9, -0.3), plain, 1),
  ];
  return panel;
}

function visionPanel(c: Display): Piece[] {
  const { mat, w, bottom, h } = c;
  const y = bottom + 15;
  const panel = c.face(0, h - 10);
  return [
    bar("grey-shade", 91, 16, 1.4, 0.6, panel, fine, 1),
    bar(mat, 89, 14.5, 1.5, 0.65, at(panel, 0, 0, 0.15), plain, 1),
    ...pair(mat, c.face(-w * 0.38, y), "width"),
    ...button(mat, c.face(-w * 0.31, y), "select", 8, 8, "select"),
    ...pair(mat, c.face(-w * 0.24, y), "height"),
    ...pair(mat, c.face(w * 0.23, y), "contrast"),
    ...pair(mat, c.face(w * 0.31, y), "brightness"),
    ...button(mat, c.face(w * 0.415, y), "power", 10, 10, "power"),
    ...lamp(c.face(w * 0.415, y + 11)),
  ];
}

export function controls(c: Display): Piece[] {
  const { w, mat, kind, bottom, chin, foot, shoulder, face, back } = c;
  if (!chin) {
    const left = kind === "mono" || kind === "rgb";
    return lamp(face((left ? -1 : 1) * (w / 2 - 39), bottom + 17));
  }
  const y = foot + chin / 2;
  const width = w * (kind === "scan15" ? 0.8 : kind === "scan14" ? 0.96 : 0.87);
  const depth = back * 0.75;
  const setback = kind === "color" || kind === "wide" ? 9 : 17;
  const panel: Piece[] = [
    bar(mat, width, chin + 1, depth, 1.8, place(0, y, -setback - depth / 2), { weight: 1.1 }),
  ];
  if (kind === "audio") return [...panel, ...audioPanel(c)];
  if (c.vision) return [...panel, ...visionPanel(c)];
  const strip = place(0, y, -setback);
  if (kind === "scan14") {
    for (const s of [-1, 1]) panel.push(...speaker(at(strip, s * width * 0.347, 0), width * 0.28, chin - 4, false));
    panel.push(...wheel(at(strip, 35, 13)), ...wheel(at(strip, 63, 13)),
      ...lamp(face(82, bottom + 12)), ...button(mat, face(104, bottom + 12), "power", 12, 12, "power"));
  } else if (kind === "scan15") {
    panel.push(
      bar(mat, w * 0.71, 26, 21, 1.4, place(0, bottom - 14, -10.5), plain),
      ...button(mat, place(116, bottom - 14), "power", 18, 19, "power"),
      ...lamp(place(95, bottom - 14)),
      ...pair(mat, place(66, bottom - 14), "brightness"),
      ...pair(mat, place(36, bottom - 14), "contrast"),
      bar("grey-shade", 1.2, 25, 0.8, 0.3, place(-9, bottom - 14, 0.1), fine, 1),
    );
    for (const s of [-1, 1]) {
      const vent = place(s * (w * c.narrow + 5) / 2, y, -shoulder - 96, 0, s * 90);
      panel.push(dots("hole", 1.3, grid(21, 7, 5.5, 5.5), vent, { seg: 4, only: "mesh" }));
    }
  } else if (kind === "performa") {
    panel.push(
      bar(mat, w - 4, chin, shoulder, 1.6, place(0, y, -shoulder / 2)),
      ...button(mat, place(106, y), "power", 14, 14, "power"),
      ...lamp(place(106, y + 10)),
      ...button(mat, place(0, y), "menu", 12, 7, "menu"),
    );
    for (const x of [-116, 94, 118]) panel.push(bar("grey-shade", 1, chin - 2, 1, 0.4, place(x, y, 0), fine, 1));
  } else if (kind === "scan20" || kind === "plus") {
    panel.push(
      ...pair(mat, at(strip, 45, 0), "contrast"),
      ...pair(mat, at(strip, 78, 0), "brightness"),
      ...button(mat, at(strip, 108, 0), "power", 10, 10, "power"),
      ...lamp(at(strip, 126, 0)),
    );
    if (kind === "scan20") panel.push(...button(mat, at(strip, 12, 0), "menu", 11, 7, "menu"));
  } else {
    panel.push(...wheel(at(strip, -105, 0)), ...wheel(at(strip, -72, 0)),
      ...button(mat, at(strip, 113, 0), "power", 21, 13, "power"), ...lamp(face(113, bottom + 16)));
  }
  return panel;
}

function mains(frame: Frame): Piece[] {
  const shape = filleted([[-12, -8, 2], [12, -8, 2], [12, 4, 1], [8, 8, 1], [-8, 8, 1], [-12, 4, 1]], 2);
  return [
    solid("plastic-char", tub(roundRect(33, 22, 3, 3), shape, 3.6, 3.5, 0.5), frame, plain),
    sheet("hole", shape, frame, { ...fine, lift: 0.2 }),
    ...[[-6, -3], [6, -3], [0, 4]].map(([x, y]) => bar("steel", 1.4, 4, 2.8, 0.3, at(frame, x, y, 1.55), fine, 1)),
  ];
}

function video(frame: Frame, pins: boolean, wide = false): Piece[] {
  const w = wide ? 41 : 25;
  const outline = wide ? roundRect(w, 9, 1.5, 2) : filleted([[-w / 2 + 1.5, -4, 1.3], [w / 2 - 1.5, -4, 1.3], [w / 2, 4, 1.3], [-w / 2, 4, 1.3]], 2);
  const inside = inset(outline, 0.6);
  const spots: Point[][] = wide ? grid(15, 3, 2.4, 2.1) : [
    Array.from({ length: 8 }, (_, i): Point => [(i - 3.5) * 2.77, 1.42]),
    Array.from({ length: 7 }, (_, i): Point => [(i - 3) * 2.77, -1.42]),
  ];
  const depth = pins ? 6 : 2.8;
  return [
    bar("steel", w + 14, 12.5, 1, 0.4, at(frame, 0, 0, 0.5), plain, 1),
    solid("steel", tub(outline, inside, depth, depth - 0.3), at(frame, 0, 0, 1), plain),
    sheet("plastic-char", inside, at(frame, 0, 0, pins ? 1.3 : depth + 0.9), fine),
    ...(pins
      ? spots.flat().map(([x, y]) => solid("gold", skin([1.3, 6.4].map((z) =>
        circle(0.5, 5, x, y).map(([u, v]): Vec3 => [u, v, z]))), frame, fine))
      : [dots("hole", 0.56, spots, at(frame, 0, 0, depth + 0.96), { seg: 5, only: "mesh" })]),
    ...[-1, 1].flatMap((s): Piece[] => {
      const x = s * (w / 2 + 3.5);
      return [
        stud("steel", 2.3, depth, 0.35, at(frame, x, 0, 1), fine, 6),
        sheet("hole", circle(1.1, 8), at(frame, x, 0, depth + 1), fine),
      ];
    }),
  ];
}

function adb(frame: Frame): Piece[] {
  return [
    stud("steel", 6.5, 1.2, 0.4, frame, plain, 12),
    sheet("hole", circle(5.4, 16), at(frame, 0, 0, 1.2), plain),
    sheet("grey-shade", circle(4.1, 14), at(frame, 0, 0, 1.3), fine),
    dots("hole", 0.6, grid(2, 2, 4.5, 2.7), at(frame, 0, 0, 1.4), { seg: 6, only: "mesh" }),
    bar("hole", 2.5, 1.5, 0.4, 0.18, at(frame, 0, -2.5, 1.45), fine, 1),
  ];
}

function lead(c: Display, x: number, y: number, z: number, bus = false): Piece[] {
  const wide = c.kind === "audio";
  const r = bus ? 2.3 : 3.6;
  const side = c.w / 2 + (bus ? 40 : 68);
  const end = bus ? -119 : -42;
  const points: Vec3[] = [
    [x, y, z], [x, y, z - 16], [x + 4, y - 4, z - 32], [x + 16, y - 16, z - 46],
    [x + 40, y - 34, z - 54], [side - 60, 15, z - 51], [side - 30, 9, z - 39],
    [side - 10, 6, z - 21], [side, 6, z + 9], [side, 6, end - 70],
    [side - 5, 7, end - 35], [side - 12, 8, end],
  ];
  const plug = place(side - 12, 8, end, 0, -11);
  const body: Piece[] = bus ? [
    stud(c.mat, 6.4, 24, 0.9, plug, plain, 12),
    stud("steel", 4.5, 9, 0.4, at(plug, 0, 0, 24), fine, 12),
    dots("hole", 0.6, grid(2, 2, 4.5, 2.7), at(plug, 0, 0, 33), { seg: 5, only: "mesh" }),
  ] : [
    bar(c.mat, wide ? 57 : 42, 16, 34, 1.9, at(plug, 0, 0, 17), plain, 1),
    ...video(at(plug, 0, 0, 34), true, wide),
    stud(c.mat, 8, 21, 1.2, at(plug, 0, 0, -50), fine, 12),
  ];
  return [
    stud("rubber-grey", r + 2, 4, 0.8, facing.back(x, y, z), fine, 10),
    cable(c.mat, { points, coil: null }, r * 2),
    ...trailing(body),
  ];
}

function grille(mat: Material, frame: Frame, w: number, h: number, label: boolean): Piece[] {
  const cols = label ? 30 : 23;
  const rows = label ? 24 : 17;
  const pitch = w / cols;
  const gap = h / rows;
  const ribs = (count: number, step: number, length: number, start: number, turn: number) => {
    const bands: Vec3[][] = [];
    for (let i = 0; i < count; i++) {
      const x = (i - count / 2) * step;
      const edge = (dx: number, z: number): Vec3[] =>
        [[x + dx, length / 2, z], [x + dx, -length / 2, z]];
      bands.push(edge(0, start), edge(0.6, start + 1.1), edge(step * 0.55, start + 1.1),
        edge(step * 0.55 + 0.6, start));
    }
    return solid(mat, surface(bands), frame.clone().multiply(place(0, 0, 0, 0, 0, turn)), fine);
  };
  return [
    bar("plastic-char", w, h, 0.7, 0.3, at(frame, 0, 0, 0.35), plain, 1),
    ribs(rows, gap, w, 0.6, 90),
    ribs(cols, pitch, h, 1.7, 0),
    ...(label ? [bar(mat, w * 0.55, h * 0.43, 2, 0.8, at(frame, 0, -h * 0.05, 2.8), plain, 1)] : []),
  ];
}

export function rearFittings(c: Display, w: number, h: number, bottom: number, z: number): Piece[] {
  const { mat, kind } = c;
  const photo = kind === "scan15";
  const panel = facing.back(0, bottom + h / 2, z);
  const y = bottom + h * 0.15;
  const back = (x: number, offset = 0) => facing.back(-x, y + offset, z);
  const power = back(w * 0.32, 4);
  const parts: Piece[] = [
    ...[-1, 1].map((sign) => bar(mat, w * 0.07, h - 9, 4, 1.2,
      at(panel, sign * w * 0.453, 0, 2), fine, 1)),
    ...grille(mat, at(panel, 0, h * 0.14), w * 0.83, h * 0.68, photo),
    ...mains(back(-w * 0.31, 6)),
    sheet("case-ink", roundRect(16, 21, 1, 2), power, plain),
    ...moveAll(power.clone().multiply(place(0, 0, 1.6, 0, 0, 90)).multiply(place(0, 0, 0, 0, -6)), [
      bar(mat, 17, 13, 3, 0.7, place(), { ...plain, press: { names: ["mains"], travel: 1.8, rock: 12 } }, 1),
      strokes("grey-shade", [[[-4, -2], [-4, 2]], [...circle(1.9, 10, 4), [5.9, 0]]], 0.45, place(),
        { ...fine, press: { names: ["mains"], travel: 1.8, rock: 12 } }, 1.55),
    ]),
  ];
  if (photo) {
    parts.push(...video(back(0), false),
      sheet("hole", circle(6.5, 16), back(-w * 0.11, 13), plain),
      bar(mat, 11, 19, 2.4, 0.7, at(back(w * 0.32, -24), 0, 0, 1.2), fine, 1));
  } else {
    parts.push(...lead(c, 0, y, z));
  }
  if (kind === "audio") {
    const recess = roundRect(38, 18, 5, 3);
    parts.push(
      sheet("grey-shade", recess, back(29), fine),
      solid(mat, layer(roundRect(41, 21, 6, 3), 0, 2.6, [recess], [0, 0.65]), back(29), plain),
      ...adb(back(38)), bar(mat, 14, 14, 2, 1, at(back(20), 0, 0, 1), plain, 1),
      ...[-33, -20].map((x) => sheet("hole", circle(2.2, 12), back(x), plain)));
  }
  if (c.vision) parts.push(...lead(c, 23, y, z, true));
  return parts;
}
