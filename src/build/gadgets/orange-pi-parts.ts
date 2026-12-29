import type { Material, Vec3 } from "../kit.ts";
import { atDepth, circle, type Piece, place, type Point, roundRect, sheet, skin, solid, type Solid } from "../solid.ts";
import { layer } from "./flat-shell.ts";
import { batch, can, chip, detail, part, type Part, pitch, printBox, silk, socket } from "./sbc-parts.ts";

export type Face = ReturnType<typeof place>;
export type Mount = readonly [number, number, number, number];
export const mount = (x: number, y: number): Mount => [x, y, 1.45, 2.55];
export const at = (face: Face, x: number, y: number, z = 0, turn = 0) =>
  face.clone().multiply(place(x, y, z, 0, 0, turn));

export const mouth = (face: Face, x: number, y: number, h: number, turn: number) =>
  at(face, x, y, h, turn).multiply(place(0, 0, 0, 90));

export function markings(face: Face, words: readonly (readonly [string, number, number, number?])[]) {
  return words.map(([word, x, y, turn]) => silk(face, word, x, y, 0.78, turn));
}

export function packages(face: Face, sizes: readonly Part[]): Piece[] {
  return sizes.flatMap(size => [...chip(face, size), printBox(face, [size[0], size[1], size[2] + 0.55, size[3] + 0.55])]);
}

export function lid(face: Face, x: number, y: number, size: number): Piece[] {
  return [
    part(face, "chip", [x, y, size, size], 0.55, 0, 0.4, detail),
    ...can(at(face, x, y, 0.55), [0, 0, size - 0.4, size - 0.4], 0.85, "lid-pearl"),
    part(face, "lid-pearl", [x, y, size - 4, size - 4], 0.35, 1.4, 1.1, detail),
    sheet("hole", circle(0.42, 8), at(face, x + size / 2 - 1.25, y + size / 2 - 1.25, 1.4), detail),
    printBox(face, [x, y, size + 0.75, size + 0.75]),
  ];
}

export function coils(face: Face, sizes: readonly Part[]) {
  return sizes.map(size => part(face, "plastic-grey", size, 1.9, 0, 0.55));
}

export function capacitor(face: Face, x: number, y: number, r: number, h: number): Piece[] {
  const centre = at(face, x, y);
  const ring = circle(r, 14);
  return [
    part(face, "plastic-black", [x, y, 2 * r, 2 * r], 0.6, 0, 0.5, detail),
    solid("alu", layer(ring, 0.6, h, [], [0.2, 0.3]), centre, { line: layer(circle(r, 8), 0, h) }),
    sheet("alu-dark", circle(r - 0.45, 12), centre, { lift: h + 0.01, ...detail }),
    sheet("alu", [[0, -r + 0.5], [r - 0.5, 0], [0, r - 0.5]], centre, { lift: h + 0.03, ...detail }),
  ];
}

export function leds(face: Face, x: number, y: number, count: number, dx: number, dy: number) {
  return pitch(0, count, 1).map(i => part(face, "plastic-white", [x + i * dx, y + i * dy, 1.65, 0.82], 0.6, 0, 0.18, detail));
}

export function aerial(face: Face, x: number, y: number): Piece[] {
  const centre = at(face, x, y);
  return [
    part(centre, "steel", [0, 0, 3, 2.6], 0.3, 0, 0.3, detail),
    solid("contact-gold", layer(circle(1.16, 10), 0.3, 1.3, [circle(0.84, 10)], [0, 0.12]), centre, {
      line: layer(circle(1.16, 6), 0, 1.3),
    }),
    sheet("hole", circle(0.84, 10), centre, { lift: 0.31, ...detail }),
    solid("gold", layer(circle(0.19, 6), 0.3, 1.05), centre, detail),
  ];
}

export function jack(face: Face, x: number, y: number, turn: number, dc = false): Piece[] {
  const [w, h, depth, r, lip] = dc ? [9, 10, 13, 2.8, 2] : [6.5, 6, 13, 1.82, 2.4];
  const front = mouth(face, x, y, h / 2, turn);
  const bore = circle(r, 16);
  const outline = roundRect(w, h, 0.55, 2);
  const pieces: Piece[] = [
    solid("plastic-black", layer(outline, -depth, -lip, [bore], [0.25, 0.25]), front, {
      line: layer(roundRect(w, h, 0), -depth, -lip, [circle(r, 8)]),
    }),
    solid(dc ? "steel" : "plastic-char", layer(circle(r + 0.78, 16), -lip, 0, [bore], [0, 0.24]), front, {
      line: layer(circle(r + 0.78, 8), -lip, 0, [circle(r, 8)]),
    }),
    sheet("hole", bore, front, { lift: -depth + 0.03, ...detail }),
  ];
  if (dc) pieces.push(solid("steel", layer(circle(0.96, 10), -depth, -1, [], [0, 0.25]), front, detail));
  return pieces;
}

export function key(face: Face, name: string, x: number, y: number, turn?: number): Piece[] {
  const side = turn !== undefined;
  const frame = side ? mouth(face, x, y, 1.65, turn) : at(face, x, y);
  const base = side ? -3.1 : 0;
  const rim = side ? -0.85 : 1.45;
  const well = circle(1.12, 10);
  return [
    part(frame, "plastic-black", [0, 0, 3.3, 3.3], rim - base - 0.4, base, 0.35, detail),
    solid("steel", layer(roundRect(3.3, 3.3, 0.36, 1), rim - 0.4, rim, [well], [0, 0.12]), frame, {
      line: layer(roundRect(3.3, 3.3, 0), base, rim),
    }),
    solid("plastic-char", layer(circle(0.94, 10), rim - 0.35, rim + 0.65, [], [0, 0.16]), frame, {
      press: { names: [name], travel: 0.2 }, line: layer(circle(0.94, 6), rim, rim + 0.65),
    }),
  ];
}

export function port(face: Face, x: number, y: number, turn: number, kind: "usb" | "stack" | "blue" | "c" | "mini" | "micro-hdmi" | "hdmi" | "net" | "card" | "micro", upright = false): Piece[] {
  const sizes = {
    usb: [14, 7, 14, 12, 5.4], stack: [14, 14.8, 17, 12, 5.4], blue: [14, 14.8, 17, 12, 5.4],
    c: [9.2, 3.6, 7.6, 8.4, 2.65], mini: [8.4, 4, 9, 6.9, 3], "micro-hdmi": [7.4, 3.5, 8.6, 6.4, 2.5],
    hdmi: [15, 6, 11.5, 13.6, 4.4], net: [16, 13.5, 21, 12, 8.2],
    card: [14, 1.8, 12, 11.4, 1.2], micro: [7.4, 2.7, 6.6, 5.6, 1.8],
  };
  const [w, h, depth, gap, slot] = sizes[kind];
  const frame = mouth(face, x, y, (upright ? w : h) / 2, turn);
  if (upright) frame.multiply(place(0, 0, 0, 0, 0, 90));
  if (kind === "net") {
    const contacts = pitch(-3.5, 8, 1).map(a =>
      sheet("contact-gold", roundRect(0.4, 8, 0), place(a, -4.7, -8.5, 90), { lift: 0.02 }));
    return [
      ...socket(frame, "ethernet"),
      batch("contact-gold", contacts, frame),
      ...[-5.7, 5.7].map(a => part(frame, "plastic-white", [a, 5.1, 2.2, 1.3], 0.2, 0, 0.25, detail)),
    ];
  }
  if (kind === "micro") return socket(frame, "micro-usb");
  if (kind === "card") return socket(frame, "card");
  const stacked = kind === "stack" || kind === "blue";
  const rows = stacked ? [-3.65, 3.65] : [0];
  const holes = rows.map(v => roundRect(gap, slot, kind === "c" ? 1.28 : 0.35, 1).map(([a, b]): Point => [a, b + v]));
  if (kind === "hdmi" || kind === "micro-hdmi") {
    const a = gap / 2;
    const b = slot / 2;
    holes[0] = [[-a + 1, -b], [a - 1, -b], [a, -b + 1], [a, b], [-a, b], [-a, -b + 1]];
  }
  const pieces: Piece[] = [
    solid("steel", layer(roundRect(w, h, kind === "c" ? 1.55 : 0.45, 2), -depth, 0, holes, [0.16, 0.16]), frame, {
      line: layer(roundRect(w, h, 0), -depth, 0, rows.map(v => roundRect(gap, slot, 0).map(([a, b]): Point => [a, b + v]))),
    }),
  ];
  for (const [i, v] of rows.entries()) {
    const tongue = kind === "c" ? 0 : -slot * 0.18;
    pieces.push(
      sheet("hole", holes[i], frame, { lift: -depth + 0.02, ...detail }),
      solid(kind === "blue" ? "usb-blue" : "plastic-black", layer(roundRect(gap * 0.86, slot * 0.28, 0), -depth, -1.2, [], [0, 0.12]), at(frame, 0, v + tongue), detail),
    );
  }
  if (w >= 14 && !upright) {
    const cap = frame.clone().multiply(place(0, h / 2, -3.6, -90));
    for (const a of [-w * 0.25, w * 0.25]) {
      pieces.push(
        sheet("alu-dark", roundRect(1.75, 4.3, 0.3, 1), at(cap, a, 0), { lift: 0.01, ...detail }),
        solid("alu", layer(roundRect(1.25, 2.8, 0.25, 1), -0.1, 0.12, [], [0, 0.08]), at(cap, a, 0.55), detail),
      );
    }
  }
  return pieces;
}

export function ribbon(face: Face, x: number, y: number, turn: number, w: number, count: number): Piece[] {
  const frame = at(face, x, y, 0, turn);
  const pads = pitch(-w / 2 + 1.5, count, (w - 3) / (count - 1)).map(a =>
    sheet("alu", roundRect(0.24, 1, 0), place(a, 2.75), { lift: 0.04 }));
  return [
    ...socket(mouth(frame, 0, -2.3, 1.5, 0), "ribbon", w),
    batch("alu", pads, frame),
  ];
}

export function pins(face: Face, x: number, y: number, columns: number, rows: number, turn = 0, coloured = false, step = 2.54, height = 8.4): Piece[] {
  const frame = at(face, x, y, 0, turn);
  const contacts: Solid[] = [];
  const colours: Record<number, Material> = { 1: "usb-amber", 2: "lid-red", 4: "lid-red", 17: "usb-amber", 27: "pin-green", 28: "pin-green" };
  const grounds = [6, 9, 14, 20, 25, 30, 34, 39];
  const bases: Solid[] = [];
  const collar = skin([atDepth(roundRect(2.35, 2.35, 0), 1.75), atDepth(roundRect(2.06, 2.06, 0), 2.4)], 35, [false, true]);
  for (let i = 0; i < columns; i++) {
    for (let j = 0; j < rows; j++) {
      const point = place(i * step, j * step);
      const number = (columns - i) * 2 - j;
      const mat = coloured && !grounds.includes(number) ? colours[number] ?? "pin-blue" : "plastic-black";
      if (coloured) bases.push(solid(mat, collar, point, detail));
      const square = roundRect(0.64, 0.64, 0);
      contacts.push(solid("steel", skin([atDepth(square, 2.4), atDepth(square, height - 0.3), atDepth(roundRect(0.4, 0.4, 0), height)], 35, [false, true]), point));
    }
  }
  return [
    part(frame, "plastic-black", [(columns - 1) * step / 2, (rows - 1) * step / 2, columns * step, rows * step], coloured ? 1.75 : 2.4),
    ...bases.map(base => ({ ...base, at: frame.clone().multiply(base.at) })),
    batch("steel", contacts, frame),
  ];
}

export function female(face: Face, x: number, y: number, columns: number, rows: number, height: number, mat: Material = "plastic-black"): Piece[] {
  const w = columns * 2.54;
  const d = rows * 2.54;
  const frame = at(face, x, y);
  const holes = pitch(1.27 - d / 2, rows, 2.54).flatMap(v =>
    pitch(1.27 - w / 2, columns, 2.54).map(u => roundRect(1.25, 1.25, 0).map(([a, b]): Point => [u + a, v + b])));
  return [
    solid(mat, layer(roundRect(w, d, 0.42, 2), 0, height, holes, [0.18, 0.25]), frame, {
      line: layer(roundRect(w, d, 0), 0, height),
    }),
    batch("hole", holes.map(hole => sheet("hole", hole, place(), { lift: 0.04 })), frame),
  ];
}

export function solder(face: Face, x: number, y: number, count: number, dx: number, dy: number, r = 0.58) {
  const dome = skin([atDepth(circle(r, 6), 0), atDepth(circle(r * 0.6, 6), 0.36)], 65, [false, true]);
  return batch("alu", pitch(0, count, 1).map(i =>
    solid("alu", dome, place(x + i * dx, y + i * dy))), face);
}

export function small(face: Face, runs: readonly (readonly [number, number, number, number?, number?])[], singles: readonly Part[] = []) {
  const sizes: Part[] = [...singles];
  for (const [x, y, n, dx = 1.24, dy = 0] of runs) {
    for (let i = 0; i < n; i++) sizes.push([x + i * dx, y + i * dy, dy ? 1.1 : 0.6, dy ? 0.6 : 1.1]);
  }
  const ends: Solid[] = [];
  const bodies: Solid[] = [];
  for (const [x, y, w, d] of sizes) {
    const frame = place(x, y, 0, 0, 0, w < d ? 90 : 0);
    const wide = Math.max(w, d);
    const thin = Math.min(w, d);
    const h = Math.min(0.72, thin * 0.75);
    const lower = roundRect(wide, thin, 0);
    const upper = roundRect(wide - 0.16, thin - 0.16, 0);
    bodies.push(solid("smd", skin([atDepth(lower, 0), atDepth(upper, h)], 55, [false, true]), frame));
    ends.push(sheet("alu", roundRect(wide + 0.32, thin, 0), frame, { lift: 0.025 }));
  }
  return [batch("smd", bodies, face), batch("alu", ends, face)];
}

export function leads(face: Face, x: number, y: number, count: number, step: number, reach: number, turn = 0) {
  const pads = pitch(-(count - 1) * step / 2, count, step).flatMap(u => [-1, 1].map(s =>
    sheet("alu", roundRect(step * 0.52, 1.2, 0), place(u, s * reach), { lift: 0.1 })));
  return batch("alu", pads, at(face, x, y, 0, turn));
}

export function stitch(face: Face, points: readonly Vec3[], radius: number, mat: Material) {
  const rings = points.map(([x, y, z], i) => {
    const [a, b] = points[Math.max(0, i - 1)];
    const [c, d] = points[Math.min(i + 1, points.length - 1)];
    const length = Math.hypot(c - a, d - b);
    return circle(radius, 8).map(([u, v]): Vec3 => [x - (d - b) * u / length, y + (c - a) * u / length, z + v]);
  });
  return solid(mat, skin(rings, 55), face, detail);
}
