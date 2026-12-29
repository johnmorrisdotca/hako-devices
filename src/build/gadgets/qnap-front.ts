import type { DeviceState } from "../../moving.ts";
import type { QnapRow } from "../../qnap-rows.ts";
import { type Door, doorOf, opens } from "../doors.ts";
import type { Material } from "../kit.ts";
import { circle, dots, inset, type Piece, type Point, pushed, roundRect, sheet, type SolidOptions } from "../solid.ts";
import { plate } from "./flat-shell.ts";
import { seam } from "./parts.ts";
import { type Cutouts, cuts, type Face, fine, type Frame, label, offset, panel, shift, socket, usb } from "./qnap-parts.ts";
import { bay, tray } from "./qnap-trays.ts";

function glyph(at: Frame, power: boolean, ink: Material, size: number, more: SolidOptions = {}): Piece[] {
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
  const ink = wide || hybrid ? "silk" : "grey-shade";
  const colour = row.finish === "gold" || wide ? "lid-red" : "usb-blue";
  for (const p of [row.power, row.copy]) {
    if (!p) continue;
    const power = p === row.power;
    const name = power ? "power" : "copy";
    const press = { names: [name], travel: 0.65 };
    const pair = !power && (wide || hybrid);
    const [x, y] = pair && row.usb ? [(row.usb[0] + p[0]) / 2, p[1] + (hybrid ? 9 : 0)] : p;
    const w = slim ? 5.3 : wide ? 27 : hybrid ? 20 : 12.2;
    const h = slim ? 15.2 : pair ? (wide ? 19.5 : 21.5) : 13;
    const shape = round ? circle(6.25, 20) : roundRect(w, h, slim ? 1.8 : 1.35, 2);
    const f = socket(c, s.frame, [s.x(x) - (slim ? 0.9 : 0), s.y(y)], shape, 3.1, "nas-rim", 0.36);
    const face = shift(f, 0, 0, -0.22);
    const button = inset(shape, 0.32);
    const keyMat = slim ? (row.finish === "blue" ? "nas-blue" : "nas-snow") : mat;
    if (pair && row.usb) {
      const well = cuts();
      usb(well, face, [s.x(row.usb[0]) - s.x(x), s.y(row.usb[1]) - s.y(y)], wide, colour, { press });
      c.pieces.push(...well.pieces, ...panel(keyMat, button, well.holes, 2, 0.55, face).map((piece) => ({ ...piece, press })));
    } else {
      c.pieces.push(pushed(keyMat, button, 2.4, 0.55, shift(face, 0, 0, -2.4), { press, weight: 0.65 }, 1));
    }
    const sign = shift(face, s.x(p[0]) - s.x(x), pair && hybrid ? 4 : 0);
    c.pieces.push(...glyph(sign, power, ink, slim ? 1.25 : 2.14, { press }));
  }
  if (row.usb && !wide && !hybrid) {
    usb(c, s.frame, [s.x(row.usb[0]) - (slim ? 0.9 : 0), s.y(row.usb[1])], !book, colour);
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

function lights(row: QnapRow, s: Face, out: Piece[]) {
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
    if (round || white) out.push(sheet(led, circle(1.06, 10), at, fine));
    if (white) {
      out.push(label(shift(at, 0, -4), i < 3 ? names[i] : "HDD" + (i - 2), 1.9, "nas-rim"));
      return;
    }
    const f = round ? shift(at, -5) : at;
    const ink: Material = round ? (row.white ? "nas-graphite" : "silk") : led;
    if (i === 0) {
      out.push(sheet(ink, roundRect(0.88, 2.35, 0.2, 1), shift(f, 0, -0.6), fine), sheet(ink, circle(0.56, 8), shift(f, 0, 1.6), fine));
    } else if (i === 1) {
      out.push(dots(ink, 0.75, [[[0, 1]], [[-1.05, -0.8], [1.05, -0.8]]], shift(f, 0, 0, 0.08), { seg: 6, only: "mesh" }));
    } else if (i === 2 && row.copy) out.push(...glyph(f, false, ink, 1.45));
    else {
      const name = hybrid && i > 7 ? "S" + (i - 7) : String(i - (row.copy ? 2 : 1));
      if (round) out.push(sheet(ink, roundRect(3, 3.8, 0.45, 1), f, fine));
      out.push(label(shift(f, 0, 0, 0.08), name, 2.15, round ? (row.white ? "silk" : "nas-rim") : ink));
    }
  });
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
    lights(row, s, buttons.pieces);
  }
  if (row.kind === "book") {
    const full = plate(lo, foot, hi, h, radius, 4);
    pieces.push(...panel(body, full, buttons.holes, 4, 1, s.frame), ...buttons.pieces);
    return { pieces, doors };
  }
  pieces.push(...panel(slim ? body : column, control, buttons.holes, 4, 1, s.frame), ...buttons.pieces);
  if (rounded) {
    const grip = [row.front[0] + 51, 360] as const;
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
    const glass = plate(lo, top, split - 0.22, h, [0.6, 1, radius, 0.6], 5);
    const base = plate(lo, foot, split - 0.22, top - 0.35, [0.6, 0.6, 0.6, radius], 5);
    pieces.push(...panel("black-glass", glass, [], 4, 0.8, s.frame), ...panel(body, base, bays.holes, 4, 0.8, s.frame, bays.holes));
  } else {
    pieces.push(...panel(face, cover, bays.holes, 4, 1, shift(s.frame, 0, 0, rounded ? -5 : 0), bays.holes));
  }
  pieces.push(...bays.pieces);
  return { pieces, doors };
}
