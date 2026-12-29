import type { DeviceState } from "../../moving.ts";
import type { QnapRow } from "../../qnap-rows.ts";
import { type Door, doorOf, opens } from "../doors.ts";
import type { Material } from "../kit.ts";
import { circle, dots, inset, type Piece, type Point, pushed, roundRect, sheet, type SolidOptions } from "../solid.ts";
import { plate } from "./flat-shell.ts";
import { seam } from "./parts.ts";
import { type Cutouts, cuts, type Face, fine, type Frame, label, offset, panel, shift, socket, usb } from "./qnap-parts.ts";
import { bay, tray } from "./qnap-trays.ts";

export function glyph(at: Frame, power: boolean, ink: Material, size: number, more: SolidOptions = {}): Piece[] {
  const lines: Point[][] = power
    ? [circle(1, 16).slice(3, 14), [[0, 0.1], [0, 1.23]]]
    : [[[-0.95, 0.45], [-0.95, -1], [0.42, -1], [0.42, 0.45], [-0.95, 0.45]], [[-0.42, 0.75], [-0.42, 1], [0.95, 1], [0.95, -0.45], [0.7, -0.45]]];
  return lines.map((line) => seam(line.map(([x, y]): Point => [x * size, y * size]), 0.24 * size, at, { mat: ink, ...fine, ...more }));
}

function controls(row: QnapRow, s: Face, c: Cutouts, mat: Material) {
  const round = row.kind === "rounded";
  const slim = row.kind === "slim";
  const wide = row.kind === "wide";
  const hybrid = row.kind === "hybrid";
  const book = row.kind === "book";
  const ribs = row.kind === "ribs";
  const ink = wide || hybrid || row.variant === "locks" ? "silk" : row.variant === "champagne" ? "nas-graphite" : "grey-shade";
  const colour = row.finish === "gold" || wide ? "lid-red" : "usb-blue";
  for (const p of [row.power, row.copy]) {
    if (!p) continue;
    const power = p === row.power;
    const name = power ? "power" : "copy";
    const press = { names: [name], travel: 0.65 };
    const pair = !power && (wide || hybrid || ribs);
    const [x, y] = pair && row.usb && !ribs ? [(row.usb[0] + p[0]) / 2, p[1] + (hybrid ? 9 : 0)] : p;
    const w = slim ? 5.3 : wide ? 27 : ribs ? 23.4 : hybrid ? 20 : 12.2;
    const h = slim ? 15.2 : pair ? (wide ? 19.5 : ribs ? 22.8 : 21.5) : 13;
    const shape = round ? circle(6.25, 20) : roundRect(w, h, slim ? 1.8 : 1.35, 2);
    const f = socket(c, s.frame, [s.x(x) - (slim ? 0.9 : 0), s.y(y)], shape, 3.1, "nas-rim", 0.36);
    const face = shift(f, 0, 0, -0.22);
    const button = inset(shape, 0.32);
    const keyMat = ribs ? "nas-keys" : slim ? (row.finish === "blue" ? "nas-blue" : "nas-snow") : mat;
    if (pair && row.usb) {
      const well = cuts();
      usb(well, face, [s.x(row.usb[0]) - s.x(x), s.y(row.usb[1]) - s.y(y)], wide, colour, { press });
      c.pieces.push(...well.pieces, ...panel(keyMat, button, well.holes, 2, 0.55, face).map((piece) => ({ ...piece, press })));
    } else {
      c.pieces.push(pushed(keyMat, button, 2.4, 0.55, shift(face, 0, 0, -2.4), { press, weight: 0.65 }, 1));
    }
    const sign = shift(face, pair && ribs ? -4.3 : s.x(p[0]) - s.x(x), pair && ribs ? 5.2 : pair && hybrid ? 4 : 0);
    if (row.variant === "xt") c.pieces.push({ ...label(sign, power ? "POWER" : "COPY", 2.6, ink), press });
    else c.pieces.push(...glyph(sign, power, ink, slim ? 1.25 : 2.14, { press }));
  }
  if (row.usb && !wide && !hybrid && !ribs) {
    usb(c, s.frame, [s.x(row.usb[0]) - (slim ? 0.9 : 0), s.y(row.usb[1])], !book, colour);
    if (row.variant === "locks" && row.white) c.pieces.push(label(s.at([412, 505], 0, 90), "USB", 2.1, ink));
    if (book) {
      usb(c, s.frame, [s.x(230), s.y(393)], false, colour);
      for (const x of [165, 230]) c.pieces.push(label(s.at([x, 374]), "USB", 1.8, "steel"));
    }
  }
  if (wide) {
    const f = socket(c, s.frame, [s.x(row.power[0]), s.y(533)], roundRect(27, 18, 1.5, 2), 2, "nas-rim", 0.3);
    c.pieces.push(pushed(mat, roundRect(26.4, 17.4, 1.2, 2), 1.7, 0.5, shift(f, 0, 0, -2), fine, 1));
  }
}

function lights(row: QnapRow, s: Face, out: Piece[], wells?: Cutouts) {
  const round = row.kind === "rounded";
  const white = row.kind === "white";
  const hybrid = row.kind === "hybrid";
  const book = row.kind === "book";
  const names = ["STATUS", "LAN", "USB", "M.2"];
  row.lights.forEach((p, i) => {
    const at = s.at(p);
    const led: Material = i === 1 && !book ? "led-amber" : i === 2 && !book && row.copy ? "led-blue" : i === 0 ? "led-power" : "led-disk";
    if (row.kind === "wide") {
      out.push(label(at, i === 3 ? "M.2 1" : names[i], 2.2, led));
      if (i === 3) out.push(label(shift(at, 12), "M.2 2", 2.2, "led-disk"));
      return;
    }
    if (book) {
      out.push(sheet("led-disk", roundRect(1.8, 5.5, 0.45, 1), at, fine));
      return;
    }
    const ribs = row.kind === "ribs";
    const locks = row.variant === "locks";
    if (wells && (ribs || locks || row.variant === "champagne")) {
      const w = ribs ? 4 : 1.95;
      const h = ribs ? (i < 6 ? 2.75 : 1.6) : 1.95;
      const shape = round ? circle(1.16, 10) : roundRect(w, h, 0.32, 1);
      const lamp = socket(wells, s.frame, [s.x(p[0]), s.y(p[1])], shape, 1, "nas-rim", 0.17, 0, fine);
      out.push(sheet(led, inset(shape, 0.12), shift(lamp, 0, 0, -0.4), fine));
    } else if (round || white) out.push(sheet(led, circle(1.06, 10), at, fine));
    if (white && (!locks || !row.white)) {
      out.push(label(shift(at, 0, -4), i < 3 ? names[i] : "HDD" + (i - 2), 1.9, locks ? "silk" : "nas-rim"));
      return;
    }
    const f = ribs ? s.at([378, p[1]]) : locks ? shift(at, 0, -4.2) : round ? shift(at, -5) : at;
    const ink: Material = ribs ? "grey-shade" : locks ? "silk" : round ? (row.white || row.variant === "champagne" ? "nas-graphite" : "silk") : led;
    if (ribs && i >= 6) {
      out.push(label(shift(f, 4), String(i - 5) + " M.2", 1.8, ink));
      return;
    }
    if (i === 0) {
      out.push(sheet(ink, roundRect(0.88, 2.35, 0.2, 1), shift(f, 0, -0.6), fine), sheet(ink, circle(0.56, 8), shift(f, 0, 1.6), fine));
    } else if (i === 1) {
      out.push(dots(ink, 0.75, [[[0, 1]], [[-1.05, -0.8], [1.05, -0.8]]], shift(f, 0, 0, 0.08), { seg: 6, only: "mesh" }));
    } else if (i === 2 && row.copy) out.push(...glyph(f, false, ink, 1.45));
    else {
      const name = hybrid && i > 7 ? "S" + (i - 7) : String(i - (row.copy ? 2 : 1));
      if (round) out.push(sheet(ink, roundRect(3, 3.8, 0.45, 1), f, fine));
      out.push(label(shift(f, 0, 0, 0.08), name, 2.15, round ? (row.white || row.variant === "champagne" ? "silk" : "nas-rim") : ink));
    }
  });
}

function display(row: QnapRow, s: Face, c: Cutouts) {
  if (!row.display) return;
  const [x, y] = row.display;
  const screen = roundRect(67, 16.7, 1.3, 2);
  const well = socket(c, s.frame, [s.x(x), s.y(y)], screen, 1.5, "nas-rim", 0.5);
  const glass = shift(well, 0, 0, -0.58);
  c.pieces.push(sheet(row.variant === "xt" ? "nas-xt-lcd" : "nas-lcd", inset(screen, 0.2), glass, fine),
    label(shift(glass, -18, 3.6), "READY", 3.7, "silk"),
    label(shift(glass, -3, -3.6), "169.254.100.100", 3.7, "silk"));
  for (const sign of [-1, 1]) {
    const name = sign > 0 ? "enter" : "select";
    const press = { names: [name], travel: 0.6 };
    const shape = roundRect(6.4, 7.45, 0.7, 1);
    const at = socket(c, s.frame, [s.x(x + 143), s.y(y) + sign * 4.2], shape, 2.5, "nas-rim", 0.25);
    c.pieces.push(pushed("nas-iron", inset(shape, 0.27), 2, 0.38, shift(at, 0, 0, -2.2), { press }, 1),
      label(shift(at, 0, sign * 7.2), name.toUpperCase(), 1.65, "silk"));
  }
}

function ribs(s: Face, c: Cutouts) {
  for (let i = 0; i < 16; i++) {
    const y = i < 13 ? 90.25 + 18.5 * i : 327 + (i - 13) * 19;
    socket(c, s.frame, [s.x(308), s.y(y)], roundRect(28.5, 1.15, 0.4, 1), 2, "nas-keys", 0.18, 0, fine);
  }
}

function texture(row: QnapRow, s: Face, out: Piece[], x0: number, x1: number, low: number, high: number) {
  const blue = row.finish === "blue";
  const step = blue ? 3.6 : 8.4;
  for (let y = low + 1; y < high - step; y += step) {
    const span = blue ? x1 - x0 : step;
    if ([row.power, row.copy, row.usb].some((p) => p && Math.abs(s.y(p[1]) - y - span / 2) < 8.5 + span / 2)) continue;
    if (blue) {
      out.push(seam([[x0 + 0.6, y], [x1 - 0.6, y + x1 - x0 - 1.2]], 0.48, s.frame, { ...fine, mat: "nas-blue" }));
    } else {
      const dx = (x1 - x0) / 3;
      for (let j = 0; j < 3; j++) {
        const x = x0 + j * dx;
        const diamond: Point[] = [[x, y + step / 2], [x + dx / 2, y], [x + dx, y + step / 2], [x + dx / 2, y + step]];
        out.push(sheet("nas-graphite", diamond, s.frame, fine));
      }
    }
  }
}

export function front(row: QnapRow, s: Face, foot: number, radius: number, body: Material, column: Material, face: Material, state?: DeviceState) {
  const pieces: Piece[] = [];
  const doors: Door[] = [];
  const [w, , h] = row.size;
  const lo = -w / 2;
  const hi = w / 2;
  const split = s.x(row.face ?? row.front[2]);
  const rounded = row.kind === "rounded";
  const slim = row.kind === "slim";
  const wide = row.kind === "wide";
  const hybrid = row.kind === "hybrid";
  const buttons = cuts();
  const bays = cuts();
  const part = (name: string, contents: Piece[]) => {
    if (opens(state, name)) doors.push(doorOf(row.key, name, state, { pieces: contents }));
    else pieces.push(...contents);
  };
  const left = plate(lo, foot, split - 0.22, h, [1, 1, radius, radius], 5);
  const right = plate(split + 0.22, foot, hi, h, [radius, radius, 1, 1], 5);
  const control = rounded || wide ? right : left;
  const cover = rounded || wide ? left : right;
  if (row.variant || row.kind === "ribs") {
    pieces.push(sheet("hole", roundRect(1.6, h - foot - 1, 0.35, 1), shift(s.frame, split, (h + foot) / 2, -3.9), fine));
  }

  if (slim || hybrid) {
    const x = s.x(row.lights[0][0]);
    const a = hybrid ? x - 3.6 : s.x(row.front[0]) + (row.copy ? 4.9 : 11.2);
    const b = split - 1.38;
    const low = foot + (hybrid ? 9 : row.copy ? 4 : 12);
    const high = h - (hybrid ? 9 : row.copy ? 4 : 12);
    const opening = plate(a, low, b, high, 1.3, 3);
    const strip = cuts();
    const inner = { ...s, frame: shift(s.frame, 0, 0, -0.75), at: (p: Point, z = 0) => s.at(p, z - 0.75) };
    if (slim) {
      controls(row, inner, strip, column);
      texture(row, inner, strip.pieces, a, b, low, high - (row.finish === "blue" ? b - a : 0));
    } else {
      controls(row, s, buttons, column);
      for (let u = lo + 3; u < a - 1; u += 1.65) {
        buttons.pieces.push(seam([[u, foot + 2], [u, h - 2]], 0.32, s.frame, { ...fine, mat: "nas-rim" }));
      }
    }
    lights(row, inner, strip.pieces);
    buttons.holes.push(opening);
    buttons.pieces.push(...panel(column, opening, strip.holes, 2, 0.45, inner.frame), ...strip.pieces);
  } else {
    controls(row, s, buttons, column);
    lights(row, s, buttons.pieces, buttons);
    if (row.kind === "ribs") ribs(s, buttons);
  }
  if (row.kind === "book") {
    const full = plate(lo, foot, hi, h, radius, 4);
    pieces.push(...panel(body, full, buttons.holes, 4, 1, s.frame), ...buttons.pieces);
    return { pieces, doors };
  }
  pieces.push(...panel(slim ? body : column, control, buttons.holes, 4, 1, s.frame), ...buttons.pieces);
  if (rounded) {
    const grip = [row.front[0] + 51, row.variant === "champagne" ? (row.size[0] === 235 ? 316 : 355) : 360] as const;
    const dimples = cuts();
    for (const y of [-6, -2, 2, 6]) {
      for (const x of [-1.65, 1.65]) {
        socket(dimples, s.at(grip), [x, y], circle(0.62, 8), 0.45, face, 0.18, 0, fine);
      }
    }
    const holes = dimples.holes.map((p) => offset(p, s.x(grip[0]), s.y(grip[1])));
    part("cover", [...panel(face, cover, holes, 2.6, 1, s.frame), ...dimples.pieces,
      sheet(face, cover, shift(s.frame, 0, 0, -2.6), { lift: 0, ...fine })]);
    if (!opens(state, "cover")) {
      pieces.push(...panel(body, cover, [], 2, 0.5, shift(s.frame, 0, 0, -5)).map((piece) => ({ ...piece, ...fine })));
      return { pieces, doors };
    }
  }
  if (row.trays) {
    bay(row, s, bays.pieces, bays.holes);
    row.trays.forEach((box, i) => {
      const name = "tray-" + (i + 1);
      part(name, tray(row, s, box, opens(state, name)));
    });
  }
  if (wide) {
    const top = s.y(222);
    const edge = 1;
    const glass = plate(lo, top, split - 0.22, h, [edge, 1, radius, edge], 5);
    const base = plate(lo, foot, split - 0.22, top - 0.35, [edge, edge, edge, radius], 5);
    const screen = cuts();
    display(row, s, screen);
    pieces.push(...panel("black-glass", glass, screen.holes, 4, 0.8, s.frame), ...screen.pieces, ...panel(body, base, bays.holes, 4, 0.8, s.frame, bays.holes));
  } else if (row.kind === "ribs") {
    const vents = cuts();
    for (const x of [432, 519, 606, 693]) {
      socket(vents, s.frame, [s.x(x), s.y(556)], roundRect(20.5, 1.1, 0.36, 1), 1.3, "nas-keys", 0.25, 0, fine);
    }
    pieces.push(...panel(face, cover, vents.holes, 4, 1, s.frame), ...vents.pieces);
  } else {
    pieces.push(...panel(face, cover, bays.holes, 4, 1, shift(s.frame, 0, 0, rounded ? -5 : 0), bays.holes));
  }
  pieces.push(...bays.pieces);
  return { pieces, doors };
}
