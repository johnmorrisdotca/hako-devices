import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import type { Material } from "../kit.ts";
import { atDepth, circle, facing, inset, type Piece, place, type Point, roundRect, sheet, solid, type Solid, type SolidOptions, surface } from "../solid.ts";
import { letter } from "./controllers.ts";
import { layer } from "./flat-shell.ts";
import { seam } from "./parts.ts";

type Frame = ReturnType<typeof place>;
type Bore = readonly [x: number, y: number, radius: number, rim: number];
export type Part = readonly [x: number, y: number, width: number, depth: number];
export const detail = { weight: 0, only: "mesh" } as const;
export const pitch = (first: number, count: number, step: number) =>
  Array.from({ length: count }, (_, i) => first + i * step);

const at = (face: Frame, x: number, y: number, z = 0, angle = 0) =>
  face.clone().multiply(place(x, y, z, 0, 0, angle));

export function batch(mat: Material, parts: readonly Solid[], face: Frame): Solid {
  return solid(mat, mergeGeometries(parts.map(({ mesh, at }) => (mesh.index ? mesh.toNonIndexed() : mesh.clone()).applyMatrix4(at))), face, detail);
}

/** Millimetres from the lower left of each face, looking at it. Turn the board over about its short axis for the back. */
export function board(mat: Material, w: number, d: number, t: number, outline: Point[], holes: readonly Bore[], line = outline, edge = 0) {
  const top = facing.top(-w / 2, t / 2, d / 2);
  const back = facing.bottom(w / 2, -t / 2, d / 2).multiply(place(0, 0, 0, 0, 0, 180));
  const cuts = holes.map(([x, y, r, rim]) => circle(r, rim ? 12 : 6, x, y));
  const pieces: Piece[] = [
    solid(mat, layer(outline, -t, 0, cuts, [edge, edge]), top, {
      weight: 1.5, line: layer(line, -t, 0, holes.filter(([, , , rim]) => rim).map(([x, y, r]) => circle(r, 8, x, y))),
    }),
  ];
  for (const [x, y, r, rim] of holes) {
    if (!rim) continue;
    const inner = circle(r - 0.045, 12);
    pieces.push(solid("contact-gold", layer(circle(r, 12), -t, 0, [inner]), at(top, x, y), detail));
    for (const face of [at(top, x, y), at(back, w - x, y)]) {
      pieces.push(sheet("contact-gold", circle(rim, 12), face, { holes: [inner], lift: 0.012, ...detail }));
    }
  }
  return { pieces, top, back };
}

/** A run along an edge, in the direction that keeps the board to the left. */
export function castellations(x: number, y: number, angle: number, centres: number[], t: number) {
  const radians = angle * Math.PI / 180;
  const point = (u: number, v: number): Point => [
    x + u * Math.cos(radians) - v * Math.sin(radians),
    y + u * Math.sin(radians) + v * Math.cos(radians),
  ];
  const notch = (c: number, radius = 0.45) =>
    pitch(0, 4, Math.PI / 3).map(a => point(c - radius * Math.cos(a), radius * Math.sin(a)));
  const outline = centres.flatMap(c => notch(c));
  const holes = centres.map((c): Bore => [...point(c, 1.48), 0.5, 0]);
  const pads = centres.flatMap(c => {
    const bite = notch(c, 0.44);
    const pad = [point(c - 0.76, 0.12), ...bite, point(c + 0.76, 0.12), point(c + 0.76, 1.8),
      point(c + 0.54, 2.12), point(c - 0.54, 2.12), point(c - 0.76, 1.8)];
    const cut = circle(0.48, 6, ...point(c, 1.48));
    const face = sheet("contact-gold", pad, place(), { holes: [cut], lift: 0.015 }).mesh.toNonIndexed();
    const mirror = (points: Point[]) => points.map(([u, v]): Point => [u, -v]);
    const back = sheet("contact-gold", mirror(pad), place(), { holes: [mirror(cut)], lift: 0.015 })
      .mesh.toNonIndexed().rotateX(Math.PI).translate(0, 0, -t);
    const lip = surface([atDepth(bite, -t - 0.01), atDepth(bite, 0.01)], 48);
    const wall = [...cut, cut[0]].reverse();
    return [face, back, lip, surface([atDepth(wall, -t - 0.015), atDepth(wall, 0.015)])];
  });
  const line = centres.map(c => sheet("contact-gold", [
    point(c - 0.75, 0.45), point(c + 0.75, 0.45), point(c + 0.75, 2), point(c - 0.75, 2),
  ], place(), { lift: 0.02 }).mesh);
  return {
    outline, holes,
    gold: (top: Frame) => solid("contact-gold", mergeGeometries(pads), top, { line: mergeGeometries(line), tint: true, weight: 0.3 }),
  };
}

export function header(face: Frame, x: number, y: number, columns: number, rows: number, spacing = 2.54, height = 6): Piece[] {
  const pins = pitch(0, rows, spacing).flatMap(dy => pitch(0, columns, spacing).map(dx =>
    solid("gold", layer(roundRect(0.64, 0.64, 0.06, 1), 0, height, [], [0, 0.1]), place(dx, dy, 2.4))));
  return [
    part(face, "plastic-black", [x + (columns - 1) * spacing / 2, y + (rows - 1) * spacing / 2, columns * spacing, rows * spacing], 2.4),
    batch("gold", pins, at(face, x, y)),
  ];
}

export function part(face: Frame, mat: Material, [x, y, w, d]: Part, h: number, z = 0, radius = 0.3, more: SolidOptions = {}): Solid {
  const edge = Math.min(h * 0.35, radius * 0.65);
  const box = roundRect(w, d, Math.min(radius, w * 0.45, d * 0.45), 2);
  return solid(mat, layer(box, 0, h, [], [0, edge]), at(face, x, y, z), {
    line: layer(roundRect(w, d, 0), 0, h), ...more,
  });
}

export function chip(face: Frame, size: Part, h = 1, dots = 1, mat: Material = "chip"): Piece[] {
  const [x, y, w, d] = size;
  return [
    part(face, mat, size, h),
    ...pitch(0, dots, 0.58).map(dx => sheet("plastic-grey", circle(0.19, 8), at(face, x - w / 2 + 0.6 + dx, y + d / 2 - 0.6, h), detail)),
  ];
}

export function can(face: Frame, size: Part, h: number, mat: Material = "steel"): Piece[] {
  const [x, y, w, d] = size;
  return [
    part(face, "alu-dark", size, h - 0.25, 0, 0.35, detail),
    part(face, mat, [x, y, w - 0.25, d - 0.25], 0.25, h - 0.25, 0.35),
  ];
}

/** Small components with a raised centre and a soldered end at either side. */
export function passives(face: Frame, parts: readonly Part[], mat: Material = "smd"): Piece[] {
  const bodies: Solid[] = [];
  const ends: Solid[] = [];
  for (const [x, y, w, d] of parts) {
    const across = w >= d;
    const length = Math.max(w, d);
    const width = Math.min(w, d);
    const frame = place(x, y, 0, 0, 0, across ? 0 : 90);
    const h = Math.min(0.65, width * 0.8);
    bodies.push(solid(mat, layer(roundRect(length, width, 0), 0, h, [], [0, h * 0.22]), frame));
    for (const side of [-1, 1]) {
      const tip = side * length * 0.4;
      ends.push(sheet("alu", roundRect(length * 0.2, width * 0.9, 0), at(frame, tip, 0, h), { lift: 0.01 }));
    }
  }
  return [batch(mat, bodies, face), batch("alu", ends, face)];
}

export const silk = (face: Frame, word: string, x: number, y: number, height = 0.7, angle = 0) =>
  letter("silk", word, height, height * 0.11, at(face, x, y, 0, angle), { ...detail, step: height * 0.85 });

export function printBox(face: Frame, [x, y, w, d]: Part) {
  const rim = roundRect(w, d, 0.15, 1);
  return sheet("silk", rim, at(face, x, y), { ...detail, holes: [roundRect(w - 0.16, d - 0.16, 0.07, 1)], lift: 0.025 });
}

export function tracks(face: Frame, paths: readonly (readonly Point[])[]) {
  return batch("rainbow-green", paths.map(points => seam(points, 0.09, place(0, 0, 0.018))), face);
}

/** The frame is at the centre of the mouth, +Z pointing out of the socket. */
export function socket(mouth: Frame, kind: "usb" | "micro-usb" | "hdmi" | "ethernet" | "card" | "ribbon", width?: number): Piece[] {
  const [w, h, depth, gap, slot] = {
    usb: [14, 7, 14, 12, 5.4],
    "micro-usb": [7.4, 2.7, 6.6, 5.6, 1.8],
    hdmi: [15, 6, 11.5, 13.6, 4.4],
    ethernet: [16, 13.5, 21, 12, 8.2],
    card: [14, 1.8, 12, 11.4, 1.2],
    ribbon: [width ?? 15, 3, 4.6, (width ?? 15) - 1.5, 0.65],
  }[kind];
  const mat = kind === "ribbon" ? "plastic-white" : "steel";
  const shell = roundRect(w, h, Math.min(0.45, h / 4), 2);
  let opening = roundRect(gap, slot, Math.min(0.38, slot / 4), 2);
  if (kind === "ethernet") {
    opening = [[-6, -5], [6, -5], [6, 3.2], [3, 3.2], [3, 5.2], [-3, 5.2], [-3, 3.2], [-6, 3.2]];
  }
  if (kind === "micro-usb") {
    opening = [[-2.3, -0.9], [2.3, -0.9], [2.8, -0.36], [2.8, 0.72], [2.62, 0.9], [-2.62, 0.9], [-2.8, 0.72], [-2.8, -0.36]];
  }
  const pieces: Piece[] = [
    solid(mat, layer(shell, -depth, 0, [opening], [0.18, 0.18]), mouth, {
      line: layer(roundRect(w, h, 0), -depth, 0, kind === "ribbon" ? [] : [kind === "ethernet" ? opening : roundRect(gap, slot, 0)]),
    }),
    sheet("hole", opening, mouth, { lift: -depth + 0.05, ...detail }),
  ];
  if (kind === "ribbon") {
    pieces.push(part(mouth, "plastic-black", [0, h / 2 + 0.25, w - 1, 0.5], 1.6, -1.6, 0.2, detail));
  } else if (kind !== "card" && kind !== "ethernet") {
    pieces.push(part(mouth, "plastic-black", [0, -slot * 0.14, gap * 0.84, slot * 0.28], depth - 0.65, -depth, 0.14, detail));
  }
  return pieces;
}
