import type { QnapRow } from "../../qnap-rows.ts";
import type { Material } from "../kit.ts";
import { atDepth, circle, inset, type Piece, type Point, pushed, roundRect, sheet, skin, solid, surface } from "../solid.ts";
import { plate } from "./flat-shell.ts";
import { seam } from "./parts.ts";
import { cuts, type Face, fine, type Frame, label, offset, panel, shift, socket } from "./qnap-parts.ts";

function latch(at: Frame, white: boolean, flat: boolean, radius: number): Piece[] {
  const c = cuts();
  const f = socket(c, at, [0, 0], circle(radius, 12), 2.1, white ? "steel" : "nas-rim", 0.4);
  const key = roundRect(3.1, 3.1, 0.35, 1);
  const ring = circle(radius - 0.35, 12);
  c.pieces.push(
    sheet(white ? "nas-snow" : "nas-graphite", ring, shift(f, 0, 0, -0.7), { holes: [key], ...fine }),
    sheet("hole", key, shift(f, 0, 0, -1.8), fine),
    solid("nas-rim", surface([atDepth([...key, key[0]], -0.7), atDepth([...key, key[0]], -1.8)]), f, fine),
  );
  const ink = white ? "grey-shade" : "plastic-black";
  for (const sign of [-1, 1]) {
    const lock = shift(f, sign * 3.5, -radius - 2.5, 0, flat ? 90 : 0);
    c.pieces.push(
      sheet(ink, roundRect(1.6, 1.3, 0.2, 1), lock, fine),
      seam([[-0.6, 0.8], [-0.6, 1.6], [0, 2], [0.6, 1.6], [0.6, sign > 0 ? 0.8 : 1.3]], 0.22, lock, { mat: ink, ...fine }),
    );
  }
  return c.pieces;
}

function rails(width: number, height: number, depth: number, at: Frame): Piece[] {
  const w = width / 2 - 0.6;
  const h = height / 2 - 0.6;
  const channel: Point[] = [[-w, h], [-w, -h], [w, -h], [w, h], [w - 1.4, h], [w - 1.4, -h + 1.5], [-w + 1.4, -h + 1.5], [-w + 1.4, h]];
  return [solid("nas-rim", skin([atDepth(channel, -depth), atDepth(channel, -5)]), at, { weight: 0.6 })];
}

export function tray(row: QnapRow, s: Face, box: readonly [number, number, number, number], open: boolean): Piece[] {
  const [x0, x1, y0, y1] = box;
  const w = s.wide(x1 - x0);
  const h = s.high(y1 - y0);
  const flat = w > h;
  const white = row.kind === "white";
  const pale = white && (row.variant !== "locks" || row.white);
  const colour: Material = row.variant === "locks" ? (pale ? "nas-pearl" : "nas-charcoal") :
    row.variant === "lcd" ? "nas-door" : row.variant === "xt" ? "nas-xt-door" :
    white || (row.variant === "champagne" && row.white) ? "nas-white" : row.kind === "hybrid" && !row.sfp ? "nas-warm" : "nas-tray";
  const at = s.at([(x0 + x1) / 2, (y0 + y1) / 2], row.kind === "rounded" ? -6 : -1.2);
  const pieces = open ? rails(w, h, row.size[1] * 0.66, at) : [];
  const top = h / 2;
  const bottom = -top;
  const lock: [number, number] = flat ? [w / 2 - 16, 0] : [0, bottom + h * (white ? 0.4 : 0.32)];
  const radius = flat ? 3.5 : 4.45;
  const hole = offset(circle(radius + 0.4, 12), lock[0], lock[1]);
  const slab = (x: number, y: number, width: number, height: number, z: number, depth: number, mat: Material = colour) => {
    const shape = plate(x, y, x + width, y + height, row.variant ? Math.min(0.6, height * 0.42) : 0.6, 1);
    const edge = height < 2 ? 0.3 : 0.5;
    const rim = inset(shape, edge);
    const f = shift(at, 0, 0, z + depth);
    const shell = skin([atDepth(shape, -depth), atDepth(shape, -edge), atDepth(rim, 0)], 55, [false, false]);
    pieces.push(solid(mat, shell, f, fine), sheet(mat, rim, f, { lift: 0, ...fine }));
  };
  if (flat) {
    pieces.push(...panel(colour, roundRect(w, h - 3.8, 1, 2), [hole], 4, 0.6, at));
    for (const y of [bottom, top - 1.4]) {
      slab(-w / 2 + 2, y, w - 5, 1.4, -4, 2, "nas-rim");
      slab(-w / 2 + 8, y, w - 27, 1.4, -1.5, 1.6);
    }
  } else if (row.variant === "xt") {
    const split = bottom + h * 0.23;
    pieces.push(...panel(colour, plate(-w / 2, split, w / 2, top, 0.75, 1), [], 5, 0.7, at));
    slab(-w / 2, bottom, w, split - bottom, -5, 1, "nas-rim");
    const lip = plate(-w / 2, bottom + 2, w / 2, split - 0.7, 0.65, 1);
    const notch = plate(-w / 2 + 4, split - 4.4, w / 2 - 1, split - 1.4, 0.5, 1);
    pieces.push(...panel(colour, lip, [notch], 4.5, 0.45, at),
      sheet("nas-slate", [[-1.6, 0], [0, -1.4], [1.6, 0]], shift(at, 0, bottom + 10), fine));
    slab(-w / 2 + 4, bottom + 5.5, w - 8, 1.2, 0, 0.8, "nas-slate");
    return pieces;
  } else {
    const split = bottom + h * (white ? 0.24 : 0.21);
    const handle = plate(-w / 2, split, w / 2, top, 1, 2);
    pieces.push(...panel(colour, handle, [hole], 5, 0.7, at));
    if (white) {
      slab(-w / 2, bottom, w, split - bottom, -6, 1.2, pale ? "nas-snow" : "nas-rim");
      for (const x of [-w / 2, w / 2 - 2]) slab(x, bottom, 2, split - bottom, -5, 5);
      slab(-w / 2 + 2, bottom, w - 4, 2.5, -5, 5);
    } else {
      const band = bottom + h * 0.135;
      slab(-w / 2, bottom, w, band - bottom, -5, 4.6);
      slab(-w / 2, band, w, split - band, -5, 2.6, "nas-rim");
      for (const y of [band + 1, split - 2.5]) slab(-w / 2 + 0.3, y, w - 0.6, 1.1, -2.3, 1.3);
    }
  }
  pieces.push(...latch(shift(at, ...lock), !!pale, flat, radius));
  return pieces;
}

export function bay(row: QnapRow, s: Face, pieces: Piece[], holes: Point[][]) {
  const trays = row.trays ?? [];
  const left = s.x(Math.min(...trays.map(([x]) => x))) - (row.variant === "locks" ? 0.2 : row.kind === "hybrid" || row.kind === "white" ? 0.45 : 1.1);
  const right = s.x(Math.max(...trays.map(([, x]) => x))) + (row.kind === "wide" ? 0.6 : 1.1);
  const top = s.y(trays[0][2]) + (row.kind === "hybrid" ? 0.7 : 1.5);
  // the bay of a wide box stays inside the edges of its front
  const bottom = Math.max(s.y(Math.max(...trays.map(([, , , y]) => y))) - 1.5, row.kind === "wide" ? 7 : 0);
  const shape = plate(left, bottom, right, top, 1, 2);
  const at = shift(s.frame, 0, 0, row.kind === "rounded" ? -5 : 0);
  holes.push(shape);
  pieces.push(
    sheet("hole", shape, shift(at, 0, 0, -12), fine),
    solid("hole", surface([atDepth([...shape, shape[0]], -3), atDepth([...shape, shape[0]], -12)]), at, fine),
    sheet("hole", shape, shift(at, 0, 0, -12), { only: "drawing", weight: 0.65 }),
  );
  if (row.kind === "wide") {
    for (const [l, r] of trays) {
      pieces.push(sheet("led-disk", roundRect(4.7, 1.3, 0.48, 2), shift(s.frame, s.x((l + r) / 2), top + 2.5), fine));
    }
  }
  if (row.kind === "hybrid") {
    for (const [i, [l, r]] of trays.slice(0, 5).entries()) {
      pieces.push(label(shift(s.frame, s.x((l + r) / 2), top + 1.35), String(i + 1), 1.8, "steel"));
    }
    const x = (s.x(trays[5][1]) + s.x(trays[7][0])) / 2;
    const y = s.y(trays[5][2]);
    const h = y - s.y(trays[6][3]);
    pieces.push(pushed("nas-graphite", roundRect(13, h, 0.9, 2), 3, 0.6, shift(s.frame, x, y - h / 2, -4), { weight: 0.5 }, 1));
    for (const [i, name] of (row.sfp ? ["S1", "S3", "S2", "S4"] : ["S1", "S2", "S3", "S4"]).entries()) {
      pieces.push(label(shift(s.frame, x + (i % 2 ? 3.1 : -3.1), y - (i < 2 ? 4 : h - 4), -1), name, 2, "steel"));
    }
  }
}
