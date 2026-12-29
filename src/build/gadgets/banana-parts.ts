import type { Material } from "../kit.ts";
import { atDepth, circle, type Piece, place, type Point, roundRect, sheet, solid, surface } from "../solid.ts";
import { layer, plate } from "./flat-shell.ts";
import { at, type Face, mouth } from "./sbc-connectors.ts";
import { batch, board, can, chip, detail, part, type Part, pitch, printBox, silk } from "./sbc-parts.ts";
import { seam } from "./parts.ts";

type Pins = readonly [x: number, y: number, columns: number, rows: number, turn?: number];
type Label = readonly [word: string, x: number, y: number, turn?: number];
type Row = readonly [x: number, y: number, count: number, vertical?: boolean];

export function pcb(mat: Material, w: number, d: number, radius: number, mounts: Point[], headers: Pins[], bare: Point[] = []) {
  const holes = mounts.map(([x, y]) => [x, y, 1.45, 2.35] as const);
  const pads = bare.map(([x, y]) => [x, y, 0.49, 0] as const);
  const { pieces, top, back } = board(mat, w, d, 1.6, plate(0, 0, w, d, radius, 4),
    [...holes, ...pads], plate(0, 0, w, d, radius, 1), 0.13);
  const pins = [];
  const solder: Point[] = [];
  for (const [x, y, columns, rows, turn = 0] of headers) {
    const base = at(top, x, y, 0, turn);
    const dx = (columns - 1) * 1.27;
    const dy = (rows - 1) * 1.27;
    const high = columns === 20 || columns === 13 ? 8.6 : 6;
    pieces.push(part(base, "plastic-black", [0, 0, columns * 2.54, rows * 2.54], 2.4));
    for (const u of pitch(-dx, columns, 2.54)) {
      for (const v of pitch(-dy, rows, 2.54)) {
        pins.push(solid("gold", layer(roundRect(0.64, 0.64, 0), 2.4, high), at(base, u, v)));
        solder.push([w - x - (turn ? -v : u), y + (turn ? u : v)]);
      }
    }
  }
  if (pins.length) pieces.push(batch("gold", pins, place()));
  if (solder.length) pieces.push(batch("steel", solder.map(([x, y]) =>
    sheet("steel", circle(0.76, 4), place(x, y), { lift: 0.02, ...detail })), back));
  if (bare.length) {
    const bore = circle(0.49, 6);
    const wall = [...bore, bore[0]].reverse();
    const lining = surface([atDepth(wall, -1.6), atDepth(wall, 0)], 65);
    pieces.push(batch("contact-gold", bare.map(([x, y]) =>
      solid("contact-gold", lining, place(x, y))), top));
    for (const face of [top, back]) {
      pieces.push(batch("contact-gold", bare.map(([x, y]) =>
        sheet("contact-gold", circle(0.91, 6), place(face === top ? x : w - x, y), { holes: [bore], lift: 0.015 })), face));
    }
  }
  return { pieces, top, back };
}

export function pads(x: number, y: number, count: number, rows = 1, vertical = false): Point[] {
  return pitch(0, rows, 2.54).flatMap(v => pitch(0, count, 2.54).map((u): Point =>
    vertical ? [x + v, y + u] : [x + u, y + v]));
}

export function marks(face: Face, words: Label[]) {
  return words.map(([word, x, y, angle]) => silk(face, word, x, y, 0.8, angle));
}

export function chips(face: Face, parts: Part[]) {
  return parts.flatMap(size => {
    const pieces = chip(face, size, size[2] > 9 ? 1.15 : 0.85, 1, size[2] > 9 ? "pcb-oxide" : "chip");
    return size[2] < 7 ? pieces.map(piece => ({ ...piece, ...detail })) : pieces;
  });
}

export function coils(face: Face, points: Point[]) {
  return points.map(([x, y]) => part(face, "plastic-grey", [x, y, 4, 4], 2.1, 0, 0.52, detail));
}

export function rows(face: Face, runs: Row[]): Piece[] {
  const bodies = [];
  const ends = [];
  const body = layer(roundRect(0.72, 1.22, 0), 0, 0.5);
  const end = roundRect(0.7, 0.24, 0);
  for (const [x, y, count, vertical] of runs) {
    for (const u of pitch(0, count, 1.3)) {
      const frame = place(x + (vertical ? 0 : u), y + (vertical ? u : 0), 0, 0, 0, vertical ? 90 : 0);
      bodies.push(solid("smd", body, frame));
      for (const s of [-1, 1]) {
        ends.push(sheet("alu", end, at(frame, 0, s * 0.45, 0.5), { lift: 0.01 }));
      }
    }
  }
  return [batch("smd", bodies, face), batch("alu", ends, face)];
}

export function traces(face: Face, x: number, y: number, dx: number, dy: number, count = 5) {
  const bend = Math.sign(dx) * Math.min(Math.abs(dx) / 2, Math.abs(dy));
  return batch("pcb-trace", pitch(0, count, 0.42).map(v => seam([
    [x, y + v], [x + dx - bend, y + v], [x + dx, y + v + dy],
  ], 0.13, place(0, 0, 0.017))), face);
}

export function posts(face: Face, x: number, y: number, double = false) {
  const points = double ? pads(x, y, 4, 2) : pads(x, y, 4, 2, true);
  return batch("alu", points.map(([u, v]) =>
    solid("alu", layer(circle(0.72, 4), 0, 0.65), place(u, v))), face);
}

export function radio(face: Face, x: number, y: number, w = 12) {
  const size: Part = [x, y, w, w];
  return [
    ...can(face, size, 1.55, "lid-silver"),
    printBox(face, [x, y, w + 1.3, w + 1.3]),
    sheet("alu-dark", circle(0.26, 8), at(face, x - w / 2 + 1, y - w / 2 + 1, 1.55), detail),
  ];
}

export function aerial(face: Face, x: number, y: number) {
  const frame = at(face, x, y);
  return [
    part(frame, "steel", [0, 0, 3.1, 3.1], 0.24, 0, 0.32, detail),
    solid("gold", layer(circle(1.18, 12), 0.24, 1.3, [circle(0.8, 12)], [0, 0.14]), frame, {
      line: layer(circle(1.18, 6), 0.24, 1.3),
    }),
    sheet("hole", circle(0.8, 12), frame, { lift: 0.26, ...detail }),
    solid("gold", layer(circle(0.18, 6), 0.26, 1), frame, detail),
  ];
}

export function cylinder(face: Face, x: number, y: number, r: number, h: number, mic = false) {
  const frame = at(face, x, y);
  const opening = circle(0.58, 8);
  return [
    solid(mic ? "steel" : "alu", layer(circle(r, 16), 0, h, mic ? [opening] : [], [0, 0.25]), frame, {
      line: layer(circle(r, 6), 0, h),
    }),
    mic ? sheet("hole", opening, frame, { lift: h - 0.85, ...detail }) :
      sheet("plastic-char", roundRect(0.32, r * 1.7, 0.1, 1), frame, { lift: h + 0.01, ...detail }),
  ];
}

export function leds(face: Face, x: number, y: number, count: number, vertical = false) {
  return pitch(0, count, 1.7).map(v => part(face, "plastic-white", [x + (vertical ? 0 : v), y + (vertical ? v : 0), 1.1, 1.3],
    0.78, 0, 0.22, detail));
}

export function key(face: Face, name: string, x: number, y: number, turn?: number) {
  const side = turn !== undefined;
  const frame = side ? mouth(face, x, y, 3.5, turn) : at(face, x, y);
  const start = side ? -3.3 : 0;
  const rim = roundRect(3.8, 3.5, 0.38, 1);
  const well = circle(1.15, 10);
  return [
    solid(side ? "plastic-black" : "steel", layer(rim, start, start + 1.4, [well], [0, 0.19]), frame, {
      line: layer(roundRect(3.8, 3.5, 0), start, start + 1.4),
    }),
    sheet("hole", well, frame, { lift: start + 0.1, ...detail }),
    solid("plastic-black", layer(circle(0.92, 10), start + 0.35, start + (side ? 3.3 : 1.95), [], [0, 0.19]), frame, {
      press: { names: [name], travel: 0.22 }, line: layer(circle(0.92, 6), start + 0.35, start + (side ? 3.3 : 1.95)),
    }),
  ];
}

export function ir(face: Face, x: number, y: number) {
  return part(face, "plastic-gloss", [x, y, 5, 3.1], 5.4, 0, 0.7, detail);
}
