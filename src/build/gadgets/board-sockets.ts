import { mouth as setDepth } from "../bore.ts";
import type { Material } from "../kit.ts";
import { port } from "../ports.ts";
import { atDepth, circle, type Piece, place, type Point, roundRect, sheet, skin, solid } from "../solid.ts";
import { layer } from "./flat-shell.ts";
import { at, type Face, mouth } from "./sbc-connectors.ts";
import { batch, detail, part, pitch, printBox } from "./sbc-parts.ts";

const shells = {
  "usb-a": [14.4, 7.2, 14], "usb-c": [10.2, 4.1, 8], "micro-usb": [8.1, 3.1, 6.8],
  hdmi: [15.4, 6, 11.5], "mini-dp": [9.5, 6.2, 9], microsd: [14, 1.85, 13.5], sd: [26, 3.3, 21],
} as const;

export function socket(face: Face, kind: keyof typeof shells, x: number, y: number, turn = 0,
  tongue: Material = "plastic-black", upright = false, stacked = false): Piece[] {
  const [w, h, depth] = shells[kind];
  const high = stacked ? 15 : upright ? w : h;
  const length = stacked ? 17 : depth;
  const frame = mouth(face, x, y, high, turn);
  if (upright) frame.multiply(place(0, 0, 0, 0, 0, 90));
  const radius = kind === "usb-c" ? 1.8 : 0.45;
  const body = roundRect(w, stacked ? high : h, radius, 1);
  const card = kind === "sd" || kind === "microsd";
  const pieces: Piece[] = [
    solid("pcb-shield", layer(body, -length, 0, [], [0, 0.23]), frame, {
      line: layer(roundRect(w, stacked ? high : h, 0), -length, 0),
    }),
  ];
  for (const v of stacked ? [-3.9, 3.9] : [0]) {
    const opening = port(kind, at(frame, 0, v, 0, stacked ? 180 : 0), tongue);
    if (card) setDepth(opening[0].mesh, length - 0.25);
    pieces.push(...opening);
  }
  const lid = frame.clone().multiply(place(0, (stacked ? high : h) / 2, 0, -90));
  if (kind === "hdmi" || (kind === "usb-a" && !upright)) {
    for (const s of [-1, 1]) {
      const tab = at(lid, s * 3.7, 3.9);
      pieces.push(
        sheet("alu-dark", roundRect(1.9, 4.5, 0.3, 1), tab, { lift: 0.01, ...detail }),
        solid("steel", layer(roundRect(1.4, 3.6, 0.24, 1), 0, 0.22, [], [0, 0.09]), tab, detail),
      );
    }
  }
  if (card) {
    const full = kind === "sd";
    const pads = full ? 9 : 8;
    const step = full ? 2.1 : 1.1;
    const window = roundRect(pads * step + 0.6, 3.8, 0.32, 1);
    const panel = at(lid, 0, length - 3.9);
    pieces.push(
      sheet("plastic-char", window, panel, { lift: 0.02, ...detail }),
      batch("alu", pitch(-(pads - 1) * step / 2, pads, step).map(u =>
        sheet("alu", roundRect(step * 0.56, 3.4, 0), place(u, 0), { lift: 0.04 })), panel),
    );
  }
  return pieces;
}

export function network(face: Face, x: number, y: number, turn = 0, count = 1, height = 14): Piece[] {
  const frame = mouth(face, x, y, height, turn);
  const width = count * 16;
  const pieces: Piece[] = [
    solid("pcb-shield", layer(roundRect(width, height, 0.55, 2), -20.5, 0, [], [0.2, 0.25]), frame, {
      line: layer(roundRect(width, height, 0), -20.5, 0),
    }),
    part(frame, "plastic-black", [0, -0.2, width - 1.2, height - 0.6], 2, -22.5, 0.38, detail),
  ];
  for (const u of pitch(8 - width / 2, count, 16)) {
    pieces.push(...port("ethernet", at(frame, u, 0.3)));
    for (const s of [-1, 1]) {
      pieces.push(part(frame, s === 1 ? "usb-amber" : "rainbow-green", [u + s * 5.1, -5.5, 2.1, 1.55],
        0.24, 0, 0.25, detail));
    }
    if (count > 1 && u < width / 2 - 8) {
      pieces.push(sheet("alu-dark", roundRect(0.3, 13.3, 0.1, 1), at(frame, u + 8, 0, 0.01), detail));
    }
  }
  return pieces;
}

export function power(face: Face, x: number, y: number, turn = 0): Piece[] {
  const frame = mouth(face, x, y, 10.6, turn);
  return [
    part(frame, "plastic-black", [0, 0, 10.6, 10.6], 13, -13, 0.65),
    ...port("barrel", frame),
  ];
}

export function audio(face: Face, x: number, y: number, turn: number): Piece[] {
  const frame = mouth(face, x, y, 6.8, turn);
  return [
    part(frame, "plastic-black", [0, 0, 7.2, 6.8], 14.5, -14.5, 0.52),
    ...port("audio", frame),
  ];
}

export function pins(face: Face, x: number, y: number, columns: number, rows = 2, turn = 0, height = 8.6): Piece[] {
  const frame = at(face, x, y, 0, turn);
  const pin = skin([atDepth(roundRect(0.64, 0.64, 0), 2.3), atDepth(roundRect(0.45, 0.45, 0), height)], 65, [false, true]);
  const contacts = pitch(1.27 * (1 - columns), columns, 2.54).flatMap(u =>
    pitch(1.27 * (1 - rows), rows, 2.54).map(v => solid("gold", pin, place(u, v))));
  return [
    part(frame, "plastic-black", [0, 0, columns * 2.54, rows * 2.54], 2.3),
    batch("gold", contacts, frame),
  ];
}

export function sockets(face: Face, x: number, y: number, columns: number, rows: number, height: number): Piece[] {
  const frame = at(face, x, y);
  const w = columns * 2.54;
  const d = rows * 2.54;
  const gaps = pitch(1.27 - w / 2, columns, 2.54).flatMap(u =>
    pitch(1.27 - d / 2, rows, 2.54).map(v => roundRect(1.36, 1.36, 0).map(([a, b]): Point => [a + u, b + v])));
  const box = roundRect(w, d, 0.42, 2);
  return [
    solid("plastic-black", layer(box, 0, height, [], [0, 0.24]), frame, {
      line: layer(roundRect(w, d, 0), 0, height),
    }),
    batch("hole", gaps.map(gap => sheet("hole", gap, place(), { lift: height + 0.02 })), frame),
  ];
}

export function drive(face: Face, x: number, y: number, upright = false): Piece[] {
  const front = upright ? at(face, x, y, 11, 90) : mouth(face, x, y, 6.4, 90);
  const gaps = [-10, 7].map((u, i) => roundRect(i ? 19 : 12, 3.4, 0.23, 1).map(([a, b]): Point => [a + u, b]));
  const pieces: Piece[] = [
    solid("plastic-char", layer(roundRect(38, 6.4, 0.52, 2), -11, 0, gaps, [0, 0.23]), front, {
      line: layer(roundRect(38, 6.4, 0), -11, 0),
    }),
  ];
  for (const [i, gap] of gaps.entries()) {
    const u = i ? 7 : -10;
    const span = i ? 17 : 10;
    const tongue = at(front, u, -0.46);
    const pads = i ? 15 : 7;
    pieces.push(sheet("hole", gap, front, { lift: -10.96, ...detail }),
      part(tongue, "plastic-grey", [0, 0, span, 0.9], 10, -11, 0.2, detail),
      part(tongue, "plastic-grey", [span / 2 - 0.45, 0.74, 0.9, 1.1], 10, -11, 0.2, detail),
      batch("contact-gold", pitch(-span / 2 + 0.4, pads, (span - 1.9) / (pads - 1)).map(v =>
        sheet("contact-gold", roundRect(0.55, 5, 0), place(v, 0.47, -4, -90))), tongue));
  }
  return pieces;
}

export function pads(face: Face, x: number, y: number, count: number, rows = 1, turn = 0): Piece[] {
  const frame = at(face, x, y, 0, turn);
  const contacts = pitch(1.27 * (1 - count), count, 2.54).flatMap(u =>
    pitch(1.27 * (1 - rows), rows, 2.54).map(v => sheet("alu", circle(0.74, 4), place(u, v), { lift: 0.025 })));
  return [batch("alu", contacts, frame)];
}

export function standoff(face: Face, x: number, y: number, height = 2.5): Piece[] {
  const frame = at(face, x, y);
  const bore = circle(1.06, 6);
  return [
    solid("steel", layer(circle(2.35, 8), 0, height, [bore], [0, 0.24]), frame, {
      line: layer(circle(2.35, 6), 0, height),
    }),
    sheet("hole", bore, frame, { lift: 0.05, ...detail }),
  ];
}

/** Choke coils: low blocks with their top edges eased. */
export function blocks(face: Face, points: readonly Point[]): Piece[] {
  const block = layer(roundRect(4, 4, 0.5, 1), 0, 2.1, [], [0, 0.3]);
  return [solid("plastic-grey", block, at(face, points[0][0], points[0][1]), detail),
    ...points.slice(1).map(([x, y]) => solid("plastic-grey", block, at(face, x, y), detail))];
}

/** Every other one of a run of small parts, twice as far apart: they keep their places and cost half. */
export const sparse = (runs: readonly (readonly [number, number, number, number?, number?])[]) =>
  runs.map(([x, y, n, dx = 1.24, dy = 0]) => [x, y, Math.ceil(n / 2), dx * 2, dy * 2] as const);

/** Small fittings are left out of the line drawing. */
export const quiet = (pieces: readonly Piece[]): Piece[] => pieces.map(piece => ({ ...piece, ...detail }));

export function cardBay(face: Face, x: number, y: number, turn: number, span: number, mini = false): Piece[] {
  const frame = at(face, x, y, 0, turn);
  const width = mini ? 31 : 23;
  const gap = mini ? 28.5 : 21.6;
  const front = mouth(frame, 0, 0, 3.8);
  const opening = roundRect(gap, 1.1, 0.16, 1);
  const pieces: Piece[] = [
    solid("plastic-char", layer(roundRect(width, 3.8, 0.43, 1), -7, 0, [opening], [0, 0.19]), front, {
      line: layer(roundRect(width, 3.8, 0), -7, 0, [roundRect(gap, 1.1, 0)]),
    }),
    sheet("hole", opening, front, { lift: -6.96, ...detail }),
    printBox(frame, [0, -span / 2, width + 1, span + 1]),
  ];
  const count = mini ? 26 : 37;
  const step = mini ? 0.8 : 0.5;
  const cut = mini ? 5 : 8;
  const contacts = pitch((1 - count) * step / 2, count, step).map((u, i) =>
    sheet("contact-gold", roundRect(step * 0.64, 3.4, 0), place(u + (i < cut ? -0.85 : 0.85), 0, 0), { lift: 0.02 }));
  pieces.push(
    batch("contact-gold", contacts, at(frame, 0, 2.2, 1.35)),
    part(front, "plastic-black", [(cut - count / 2) * step, 0, 1.5, 1.1], 7, -7, 0.14, detail),
  );
  if (mini) {
    pieces.push(part(frame, "steel", [0, -span, width, 2.8], 2.2, 0, 0.42));
    for (const s of [-1, 1]) {
      pieces.push(part(frame, "steel", [s * 13.6, -span + 1.9, 3.3, 5.6], 3.8, 0, 0.48),
        part(frame, "plastic-char", [s * 13.6, -span + 3.5, 2.2, 2.3], 0.8, 3.8, 0.28, detail));
    }
  } else {
    pieces.push(...standoff(frame, 0, -span, 1.5));
  }
  return pieces;
}

export function sim(face: Face, x: number, y: number, turn: number): Piece[] {
  const frame = at(face, x, y, 0, turn);
  const front = mouth(frame, 0, 0, 2.1);
  const opening = roundRect(12.5, 1.05, 0.18, 1);
  const windows = [-3, 3].map(u => roundRect(3.4, 6, 0.32, 1).map(([a, b]): Point => [u + a, b]));
  return [
    solid("plastic-char", layer(roundRect(15, 2.1, 0.36, 1), -16, 0, [opening], [0, 0.15]), front, {
      line: layer(roundRect(15, 2.1, 0), -16, 0),
    }),
    sheet("hole", opening, front, { lift: -15.98, ...detail }),
    solid("steel", layer(roundRect(15, 15.8, 0.5, 1), 0, 0.3, windows, [0, 0.1]), at(frame, 0, 8, 2.1), detail),
    ...[-3, 3].flatMap(u => pitch(6, 3, 2).map(v =>
      sheet("gold", roundRect(2.6, 1.1, 0.15, 1), at(frame, u, v, 2.1), { lift: 0.01, ...detail }))),
  ];
}
