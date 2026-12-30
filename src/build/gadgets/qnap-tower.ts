import type { QnapRow } from "../../qnap-rows.ts";
import type { Making } from "../doors.ts";
import type { Material } from "../kit.ts";
import { atDepth, facing, type Piece, place, type Point, pushed, roundRect, sheet, skin, solid, surface } from "../solid.ts";
import { plate } from "./flat-shell.ts";
import { front } from "./qnap-front.ts";
import { cuts, face, fine, label, panel, shift, socket } from "./qnap-parts.ts";
import { rear } from "./qnap-rear.ts";
import { fanless } from "./qnap-fanless.ts";

function finish(row: QnapRow): [Material, Material, Material] {
  if (row.variant === "champagne") {
    if (row.white) return ["nas-porcelain", "nas-gold", "nas-porcelain"];
    return ["nas-charcoal", row.size[0] === 105 ? "nas-pale-gold" : "nas-champagne", "nas-smoke"];
  }
  if (row.variant === "locks") return row.white ? ["nas-pearl", "nas-slate", "nas-pearl"] : ["nas-charcoal", "nas-charcoal", "nas-charcoal"];
  if (row.variant === "lcd") return ["nas-iron", "nas-iron", "nas-door"];
  if (row.variant === "xt") return ["nas-xt", "nas-xt", "nas-xt-door"];
  if (row.kind === "ribs") return ["nas-frost", "nas-frost", "nas-frost"];
  switch (row.finish) {
    case "black": return ["nas-rim", "nas-sage", row.size[0] > 110 ? "nas-onyx" : "nas-gloss"];
    case "ice": return row.kind === "white" ? ["nas-white", "nas-teal", "nas-white"] : ["nas-ivory", "nas-ice", "nas-ivory"];
    case "gold": return ["nas-white", "nas-gold", "nas-white"];
    case "snow": return ["nas-snow", "nas-rim", "nas-snow"];
    case "blue": return ["nas-blue", "nas-aqua", "nas-blue"];
    case "brown": return ["nas-rim", "nas-rim", "nas-bronze"];
    case "graphite": return ["nas-graphite", row.kind === "hybrid" && !row.sfp ? "nas-warm" : "nas-graphite", "nas-graphite"];
  }
}

function feet(row: QnapRow, height: number): Piece[] {
  const [w, d] = row.size;
  const wide = row.kind === "wide";
  const slim = row.kind === "slim";
  const pad = wide ? 28 : row.kind === "hybrid" ? 19 : row.variant === "locks" ? 13 : 11;
  const span = slim ? d * 0.78 : pad;
  const shape = row.display ? roundRect(pad, pad, pad / 2 - 0.01, 4) : roundRect(pad, span, wide ? 6 : 2, 2);
  return [-1, 1].flatMap((sign) => (slim ? [0] : [-1, 1]).map((z) =>
    pushed("rubber", shape, height + 0.5, 0.45, facing.top(sign * (w / 2 - pad * 0.85), 0, z * (d / 2 - pad)), { weight: 0.5 }, 1),
  ));
}

function bookTop(row: QnapRow, foot: number): Piece[] {
  const [w, d, h] = row.size;
  const top = facing.top(0, h, -0.5);
  const lip = roundRect(w - 6, d - 7, 0);
  const recess = roundRect(w - 11, d - 12, 4, 4);
  const pieces = [
    sheet("nas-rim", lip, top, { holes: [recess], lift: 0, weight: 0.7 }),
    pushed("nas-bronze", roundRect(w - 12, d - 13, 4, 4), 2.5, 1.2, shift(top, 0, 0, -2.6), { weight: 0.65 }, 2),
  ];
  for (const [i, [x]] of row.lights.entries()) {
    const offset = (x - 500) * w / 940;
    pieces.push(
      sheet("led-disk", roundRect(1.85, 1.6, 0.4, 1), shift(top, offset, -d / 2 + 5.5), fine),
      label(shift(top, offset, -d / 2 + 10, -0.1), String(i + 1), 2, "gold"),
    );
  }
  const floor = facing.bottom(0, foot, -0.5);
  pieces.push(sheet("nas-rim", lip, floor, { lift: 0 }));
  return pieces;
}

function shell(row: QnapRow, outline: Point[], foot: number, body: Material): Piece[] {
  const [w, d, h] = row.size;
  const book = row.kind === "book";
  const start = -d / 2 + 3;
  const end = d / 2 - (row.kind === "rounded" ? 5 : 4);
  const split = face(row, false, place()).x(row.face ?? row.front[2]);
  const join = row.kind === "rounded" || row.kind === "slim" || row.kind === "hybrid" || row.kind === "white" || row.kind === "ribs" || !!row.display;
  const seam = (y: number, direction: number): Point[] => join
    ? [[split - 0.32, y], [split - 0.15, y - 0.48 * direction], [split + 0.15, y - 0.48 * direction], [split + 0.32, y]]
    : [];
  const top = seam(h, 1).reverse();
  const bottom = seam(foot, -1);
  const profile = [...outline.slice(0, 12), ...top, ...outline.slice(12), ...bottom];
  const pieces = feet(row, foot);
  const wall = (points: Point[]) => solid(body, surface([atDepth(points, start), atDepth(points, end)]), place(), { weight: 1.1 });
  if (book) {
    pieces.push(wall(outline.slice(0, 12)), wall(outline.slice(12)), ...bookTop(row, foot));
    return pieces;
  }
  if (row.kind !== "rounded" && row.kind !== "slim") {
    pieces.push(solid(body, skin([atDepth(profile, start), atDepth(profile, end)], 40, [false, false]), place(), {
      line: skin([atDepth(outline, start), atDepth(outline, end)], 40, [false, false]), weight: 1.1,
    }));
    return pieces;
  }
  const side = facing.right(w / 2, 0, 0);
  const opening = cuts();
  if (row.kind === "rounded") {
    const at = socket(opening, side, [19 - d / 2, h * 0.53], roundRect(6, 21, 1.2, 2), 2.5, "nas-rim", 0.4);
    pieces.push(pushed(body, roundRect(5, 17, 0.9, 1), 2, 0.5, shift(at, 0, 0, -2.5), fine, 1));
  } else {
    socket(opening, side, [d * 0.22, foot + 10], roundRect(29, 9, 1.7, 2), 2, body, 0.45);
  }
  const outer = plate(-end, outline[5][1], -start, outline[6][1]);
  pieces.push(wall([...profile.slice(6), ...profile.slice(0, 6)]),
    sheet(body, outer, side, { holes: opening.holes, lift: 0 }), ...opening.pieces);
  return pieces;
}

function window(row: QnapRow): Piece[] {
  if (!row.lcd) return [];
  const s = face(row, false, facing.front(0, 0, row.size[1] / 2));
  const [left, top, right, bottom] = row.lcd;
  const at = s.at([(left + right) / 2, (top + bottom) / 2], 0.35);
  const [w, h] = [s.x(right) - s.x(left), Math.abs(s.y(top) - s.y(bottom))];
  return [sheet("black-glass", roundRect(w + 18, h + 7, 2, 3), at, { weight: 0.6 }), sheet("nas-lcd", roundRect(w, h, 1.2, 2), at, { weight: 0.4, lift: 0.2 })];
}

export const qnapTower = (row: QnapRow): Making => (_lay, state) => {
  if (row.kind === "fanless") return fanless(row);
  const [w, d, h] = row.size;
  const [own, column, cover] = finish(row);
  const body = row.shell ?? own;
  const foot = row.variant === "champagne" ? 1 : row.kind === "ribs" ? 1.6 : row.kind === "wide" ? 6 : row.kind === "hybrid" ? 4 : row.kind === "book" || row.kind === "slim" ? 1.5 : 2.7;
  const radius = row.kind === "ribs" ? 8 : row.kind === "rounded" ? 13.7 : row.kind === "hybrid" || row.kind === "white" ? 5.5 : row.kind === "book" ? 3 : 1.8;
  const outline = plate(-w / 2, foot, w / 2, h, radius, 5);
  const f = front(row, face(row, false, facing.front(0, 0, d / 2)), foot, radius, body, column, cover, state);
  const back = rear(row, face(row, true, facing.back(0, 0, -d / 2)), outline, body);
  return {
    pieces: [...shell(row, outline, foot, body), ...f.pieces, ...window(row), ...back],
    ...(f.doors.length ? { doors: f.doors } : {}),
    prints: [{ id: "top", at: [0, h + 0.1, 0], turn: [-90, 0, 0], w: w * 0.7, h: Math.min(40, d * 0.2) }],
  };
};
