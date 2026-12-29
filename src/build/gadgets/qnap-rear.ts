import type { QnapRow } from "../../qnap-rows.ts";
import type { Material } from "../kit.ts";
import { circle, inset, type Piece, place, type Point, pushed, roundRect, sheet } from "../solid.ts";
import { plate } from "./flat-shell.ts";
import { fans } from "./qnap-fans.ts";
import { glyph } from "./qnap-front.ts";
import { type Cutouts, cuts, type Face, fine, label, offset, panel, screw, shallow, shift, socket, usb } from "./qnap-parts.ts";

const centre = (s: Face, [x, y]: Point): Point => [s.x(x), s.y(y)];

function network(row: QnapRow, s: Face, c: Cutouts) {
  for (const [i, p] of row.lan.entries()) {
    const flat = row.kind === "book";
    const right = row.kind === "rounded" || row.kind === "slim" || (row.kind === "hybrid" && i === 2);
    const opening: Point[] = [[-6, -5.5], [-4, -5.5], [-4, -6.8], [4, -6.8], [4, -5.5], [6, -5.5],
      [6, 5.5], [3.1, 5.5], [3.1, 7.4], [-3.1, 7.4], [-3.1, 5.5], [-6, 5.5]];
    const dir = flat ? 0 : right || (row.variant === "xt" && i > 0) || (row.variant === "lcd" && i === 0) ? -90 : 90;
    const compact = !!row.display;
    const mouth = compact ? opening.map(([x, y]): Point => [x * 0.91, y * 0.84]) : opening;
    const f = socket(c, s.frame, centre(s, p), mouth, 15, "steel", 0.42, dir);
    for (const x of [-4.3, 4.3]) {
      c.pieces.push(sheet(x < 0 ? "led-power" : "led-amber", roundRect(1.6, 1.1, 0.35, 1), shift(f, x, compact ? 5.4 : 6.35), fine));
    }
    for (let j = 0; j < 8; j++) {
      c.pieces.push(sheet("gold", roundRect(0.46, 5, 0, 1), shift(f, (j - 3.5) * 1.1, compact ? -4.2 : -4.9, -6).multiply(place(0, 0, 0, 70)), fine));
    }
  }
  for (const p of row.sfp ?? []) {
    const f = socket(c, s.frame, centre(s, p), roundRect(9.1, 14, 0.45, 1), 19, "steel", 0.6);
    c.pieces.push(sheet("nas-rim", roundRect(7.3, 8, 0.7, 1), shift(f, 0, 1.8, -4), fine));
    for (const y of [-3, 3]) {
      const [x, v] = centre(s, p);
      socket(c, s.frame, [x - 9, v + y], circle(0.95, 8), 2, "steel", 0.25);
    }
  }
}

function power(row: QnapRow, s: Face, c: Cutouts) {
  if (row.mains) {
    const port: Point[] = [[-7.6, -11], [3.5, -11], [7.6, -7], [7.6, 7], [3.5, 11], [-7.6, 11]];
    const f = socket(c, s.frame, centre(s, row.mains), port, 16, "nas-rim", 3.6);
    for (const [x, y] of [[-2.5, 6.6], [1.8, 0], [-2.5, -6.6]]) {
      c.pieces.push(pushed("steel", roundRect(3.1, 1.15, 0.3, 1), 12, 0.28, shift(f, x, y, -16), fine, 1));
    }
  }
  if (!row.dc) return;
  const multi = row.kind === "hybrid" || (row.variant === "champagne" && row.size[0] === 235);
  const f = socket(c, s.frame, centre(s, row.dc), circle(multi ? 5.1 : 3.5, 16), 10, multi ? "nas-rim" : "steel", multi ? 1.2 : 1.35);
  if (multi) {
    if (row.variant === "champagne") {
      for (const x of [-1.6, 1.6]) for (const y of [-1.5, 1.5]) {
        c.pieces.push(pushed("steel", circle(0.5, 6), 6, 0.2, shift(f, x, y, -10), fine, 1));
      }
      return;
    }
    c.pieces.push(sheet("nas-rim", circle(4.7, 16), shift(f, 0, 0, -4), { holes: [-1.6, 1.6].flatMap((x) => [-1.5, 1.5].map((y) => circle(0.85, 8, x, y))), ...fine }));
  } else {
    c.pieces.push(pushed("steel", circle(0.97, 10), 8, 0.32, shift(f, 0, 0, -10), fine, 1));
  }
}

function ports(row: QnapRow, s: Face, c: Cutouts) {
  network(row, s, c);
  power(row, s, c);
  row.ports.forEach(([x, y, upright], i) => {
    const colour = row.red?.includes(i) ? "lid-red" : row.black?.includes(i) ? "plastic-black" : "usb-blue";
    usb(c, s.frame, centre(s, [x, y]), !!upright, colour);
  });
  if (row.usbC) typeC(c, s.frame, centre(s, row.usbC), row.usbC[1] < 150 ? 0 : 90);
  for (const p of row.extraC ?? []) {
    if (p[1] > 150) typeC(c, s.frame, centre(s, p), 90);
  }
  for (const p of row.hdmi ?? []) {
    const plug: Point[] = [[-7, -0.9], [-5.1, -2.6], [5.1, -2.6], [7, -0.9], [7, 2.6], [-7, 2.6]];
    const vertical = row.kind === "ribs" || row.variant === "locks";
    const f = socket(c, s.frame, centre(s, p), plug, 10, "steel", 0.65, vertical ? 90 : 0);
    c.pieces.push(pushed("nas-rim", roundRect(11.6, 0.9, 0.36, 1), 8, 0.32, shift(f, 0, 0, -10), fine, 1));
  }
  if (row.lock) {
    const f = socket(c, s.frame, centre(s, row.lock), roundRect(6.8, 3.1, 1.25, 3), 7, "nas-rim", 0.35, row.kind === "book" || row.kind === "fanless" ? 90 : 0);
    const y = row.kind === "hybrid" || row.kind === "wide" || row.kind === "fanless" || row.kind === "ribs" || row.variant === "locks" || (row.variant === "champagne" && row.lock[1] < 520) ? 6.5 : -6.5;
    c.pieces.push(label(shift(f, 0, y), "K", 2.4));
  }
  if (row.reset) {
    const f = socket(c, s.frame, centre(s, row.reset), circle(1.05, 10), 4, "nas-rim", 0.22);
    const dx = row.kind === "hybrid" || (row.kind === "slim" && row.copy) || row.kind === "white" || row.kind === "ribs" ? -7.4 : 7.4;
    const at = row.kind === "book" ? shift(f, 0, -9, 0, -90) : row.kind === "fanless" ? shift(f, 4, 0, 0, -90) : row.display ? shift(f, 0, -7) : shift(f, dx);
    c.pieces.push(label(at, "RESET", 1.86, row.kind === "fanless" ? "silk" : "grey-shade"));
    if (row.variant || row.kind === "fanless" || row.kind === "ribs") {
      c.pieces.push(pushed("nas-rim", circle(0.74, 8), 1.6, 0.25, shift(f, 0, 0, -4), { ...fine, press: { names: ["reset"], travel: 0.6 } }, 1));
    }
  }
  if (row.kind === "fanless") {
    const press = { names: ["power"], travel: 0.65 };
    const at = socket(c, s.frame, centre(s, row.power), circle(4.15, 16), 3.1, "nas-rim", 0.3);
    c.pieces.push(pushed("nas-coal", circle(3.85, 16), 2.3, 0.5, shift(at, 0, 0, -2.55), { press }, 1),
      ...glyph(shift(at, -9), true, "silk", 1.6));
  }
  const ink = row.kind === "book" ? "steel" : row.kind === "fanless" ? "silk" : "grey-shade";
  for (const [x, y, word, turn] of row.labels) c.pieces.push(label(s.at([x, y], 0, turn), word, word === "USB 3.2" ? 1.7 : 2.1, ink));
}

function typeC(c: Cutouts, at: Face["frame"], point: Point, turn: number) {
  const f = socket(c, at, point, roundRect(8.7, 3.3, 1.6, 4), 8, "steel", 0.35, turn);
  c.pieces.push(pushed("nas-rim", roundRect(7.1, 0.85, 0.32, 1), 7, 0.3, shift(f, 0, 0, -8), fine, 1));
}

function perforations(c: Cutouts, at: Face["frame"], cols: number, rows: number, pitch: number) {
  const height = pitch * Math.sqrt(3) / 2;
  for (let i = 0; i < rows; i++) {
    for (let j = 0; j < cols; j++) {
      const x = (j - (cols - 1) / 2 + (i % 2 ? 0.25 : -0.25)) * pitch;
      const y = (i - (rows - 1) / 2) * height;
      const cell = circle(pitch * 0.51, 6).map(([u, v]): Point => [x - v, y + u]);
      shallow.add(cell);
      c.holes.push(cell);
    }
  }
  c.pieces.push(sheet("hole", roundRect((cols + 1) * pitch, rows * height + pitch, 0.6, 1), shift(at, 0, 0, -4), fine));
}

function expansion(row: QnapRow, s: Face, c: Cutouts) {
  for (const p of row.expansion ?? []) {
    const wide = row.kind === "wide";
    const outline = roundRect(wide ? 86 : 53, wide ? 11.5 : 13.3, 2, 3);
    const at = s.at(p);
    c.holes.push(offset(outline, ...centre(s, p)));
    if (row.variant === "xt") {
      const card = cuts();
      const face = shift(at, 0, 0, -0.35);
      if (p === row.expansion?.[0]) {
        for (const port of row.extraC ?? []) {
          if (port[1] < 150) typeC(card, face, [s.x(port[0]) - s.x(p[0]), s.y(port[1]) - s.y(p[1])], 0);
        }
      } else perforations(card, face, 17, 2, 4.45);
      c.pieces.push(...panel("nas-steel", inset(outline, 0.4), card.holes, 2, 0.45, face), ...card.pieces);
      continue;
    }
    c.pieces.push(
      pushed("nas-steel", inset(outline, 0.4), 2, 0.55, shift(at, 0, 0, -2.3), { weight: 0.5 }, 1),
      sheet("steel", inset(outline, 1.4), shift(at, 0, 0, -0.3), fine),
    );
  }
  if (row.variant === "xt") {
    const vent = cuts();
    const at = s.at([104, 348]);
    perforations(vent, at, 4, 19, 5.1);
    for (const cell of vent.holes.map((p) => offset(p, s.x(104), s.y(348)))) {
      shallow.add(cell);
      c.holes.push(cell);
    }
    c.pieces.push(...vent.pieces);
  }
}

// The rear frame wraps around the screw bosses at the edge of the metal plate.
function recess(row: QnapRow, s: Face, plateFace: Face, outside: Cutouts, inside: Cutouts, low: number): Point[] {
  const [l, t, r, b] = row.panel!;
  const wide = row.kind === "wide";
  const hybrid = row.kind === "hybrid";
  const round = row.kind === "rounded";
  const x0 = s.x(l) - (wide ? 2 : 0);
  const x1 = s.x(r) + (wide ? 2 : 0);
  const y0 = Math.max(s.y(b), s.y(row.rear[3]) + 1.8, low);
  const y1 = s.y(t);
  const curve = round ? 7 : wide ? 1.6 : 3;
  const corner = wide ? 12 : round && row.size[0] > 110 && row.size[0] < 200 ? 18 : curve;
  const outline = plate(x0, y0, x1, y1, [curve, corner, curve, curve], 4);
  const top: Point[] = [];
  const bottom: Point[] = [];
  const left: Point[] = [];
  const right: Point[] = [];
  const screws = row.kind === "ribs" ? [...(row.screws ?? [])].sort((a, b) => a[1] - b[1]) : row.screws ?? [];
  for (const p of screws) {
    const [x, y] = centre(s, p);
    const slot = row.kind === "ribs" && (p[0] === 553 || p[0] === 552 || p[0] === 272);
    const drive = slot ? "slot" : row.variant || row.kind === "ribs" ? "cross" : undefined;
    const side = row.variant === "locks" || row.variant === "champagne" && row.size[0] === 105 ? 3.6 : 4;
    if (y > y1 - 4 || y < y0 + 4.5 || x < x0 + side || x > x1 - side) {
      const small = wide && y > y1 - 4;
      const halfHead = row.kind === "ribs" && !slot;
      const outsideRadius = halfHead ? 1.65 : slot ? 3.85 : row.display && (small || x < x0 + 4 || x > x1 - 4) ? 1.95 : 2.85;
      screw(outside, s, p, false, outsideRadius, drive);
      const scale = halfHead ? 0.45 : 1;
      const notch = (edge: number, inward: number, along: number): Point[] =>
        [[-7, 0], [-5, 4], [-3, 6], [3, 6], [5, 4], [7, 0]]
          .map(([u, v]): Point => [along + u * scale, edge + inward * v * scale]);
      if ((hybrid || slot || row.variant === "champagne" || row.display && x < x1 - 16) && y > y1 - 4) top.unshift(...notch(y1, -1, x).reverse());
      if ((hybrid || round || row.kind === "white" || slot) && y < y0 + 4 && x < x1 - 10) bottom.push(...notch(y0, 1, x));
      if ((hybrid || wide || row.kind === "ribs") && x < x0 + 4 && y < y1 - 8) left.push(...notch(x0, 1, y).reverse().map(([a, v]): Point => [v, a]));
      if (wide && x > x1 - 4 && y < y1 - 15) right.push(...notch(x1, -1, y).map(([a, v]): Point => [v, a]));
    } else screw(inside, plateFace, p, false, row.display ? 2.65 : 2.85, drive);
  }
  return [...outline.slice(0, 5), ...right, ...outline.slice(5, 10), ...top, ...outline.slice(10, 15), ...left, ...outline.slice(15), ...bottom];
}

export function rear(row: QnapRow, s: Face, outline: Point[], body: Material): Piece[] {
  const outside = cuts();
  const inside = cuts();
  const slim = row.kind === "slim";
  const depth = slim ? 0.9 : 1.55;
  const plateFace = { ...s, frame: shift(s.frame, 0, 0, -depth),
    at: (p: Point, z = 0, turn = 0) => s.at(p, z - depth, turn) };
  const border = row.panel ? recess(row, s, plateFace, outside, inside, Math.min(...outline.map(([, y]) => y)) + 1) : outline;
  const back = row.kind === "ribs" ? "nas-aluminium" : row.variant === "locks" || row.white && row.variant === "champagne" ? "nas-steel" :
    row.display || row.variant === "champagne" ? "nas-silver" : row.kind === "hybrid" ? "nas-silver" : row.kind === "white" ? "nas-grey" :
    row.kind === "rounded" ? "nas-zinc" : row.kind === "wide" ? "nas-steel" : body;
  fans(row, slim ? s : plateFace, slim ? outside : inside);
  for (const p of row.studs ?? []) screw(inside, plateFace, p, true, row.variant ? 1.7 : 2.15, row.variant ? "cross" : undefined);
  if (row.kind === "fanless") {
    for (const p of row.screws ?? []) screw(inside, s, p, false, 2.85, "cross");
  }
  ports(row, row.panel ? plateFace : s, inside);
  expansion(row, plateFace, inside);
  if (!row.panel) return [...panel(body, outline, inside.holes, 3, 1, s.frame), ...inside.pieces];
  outside.holes.push(border);
  return [
    ...panel(body, outline, outside.holes, 3, 1, s.frame, [border]),
    ...panel(back, border, inside.holes, 1.5, 0.34, plateFace.frame),
    ...outside.pieces, ...inside.pieces,
  ];
}
