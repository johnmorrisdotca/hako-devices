// The DiskStation boxes, built from a row (nas-rows.ts): the body and its feet, the face of its kind with trays, lights and keys, and behind it the fans and sockets where the row has them.
import { type DeviceState } from "../../moving.ts";
import { NAS_ROWS, type NasBox, type NasRow } from "../../nas-rows.ts";
import { type Door, doorOf, type Doored, type Making, opens } from "../doors.ts";
import type { Material } from "../kit.ts";
import type { Lay } from "../placing.ts";
import { atDepth, bar, circle, dots, facing, grid, inset, type Piece, place, type Point, pushed, roundRect, sheet, skin, solid } from "../solid.ts";
import { netSocket, usbSocket } from "./parts.ts";

interface Skin {
  body: Material;
  face: Material;
  column: Material;
  back: Material;
}
const DARK: Skin = { body: "matte-black", face: "plastic-char", column: "plastic-char", back: "tray" };
const PALE: Skin = { body: "plastic-white", face: "plastic-white", column: "plastic-mid-grey", back: "plastic-light-grey" };

/** From a picture's units to millimetres on a face: across from its middle, up from its foot. */
const scale = ([x0, y0, x1, y1]: NasBox, w: number, h: number) => ({
  x: (px: number) => ((px - (x0 + x1) / 2) / (x1 - x0)) * w,
  y: (py: number) => ((y1 - py) / (y1 - y0)) * h,
  wide: (by: number) => (by / (x1 - x0)) * w,
  high: (by: number) => (by / (y1 - y0)) * h,
});

function body(row: NasRow, look: Skin): Piece[] {
  const [w, d, h] = row.size;
  const foot = h * 0.03;
  const r = row.style === "band" ? 7 : 4.5;
  const ring = (z: number, by: number) => atDepth(inset(roundRect(w, h - foot, r, 4).map(([x, y]): Point => [x, y + foot + (h - foot) / 2]), by), z);
  const closed = row.style === "closed";
  return [
    solid(look.body, skin([ring(-d / 2, 1.6), ring(-d / 2 + 1.6, 0), ring(d / 2 - 1.6, 0), ring(d / 2, 1.6)], 40), place(), { weight: 1.7 }),
    // the closed ones stand on two long feet that flare out, the rest on four pads
    ...(closed ? [-1, 1] : [-1, -1, 1, 1]).map((s, i) =>
      bar("rubber", closed ? w * 0.2 : w * 0.11, foot + 1, closed ? d * 0.9 : d * 0.1, 1.4, place(s * (w / 2 - (closed ? w * 0.09 : w * 0.12)), (foot + 1) / 2, closed ? 0 : (i % 2 ? 1 : -1) * d * 0.38), { weight: 0.7 }),
    ),
  ];
}

/** One tray's face, with its lock and its light; drawn out, it has its sides and floor behind it. */
function tray(row: NasRow, [x0, x1, y0, y1]: readonly [number, number, number, number], out: boolean, deep: number, look: Skin): Piece[] {
  const [w, d, h] = row.size;
  const s = scale(row.front, w, h);
  const [left, right, top, foot] = [s.x(x0), s.x(x1), s.y(y0), s.y(y1)];
  const [tw, th, cx, cy] = [right - left, top - foot, (left + right) / 2, (top + foot) / 2];
  const flat = tw > th;
  const z = d / 2 - deep;
  const lock: Point = flat ? [right - th * 0.55, cy] : [cx, foot + th * 0.14];
  const lamp: Point = flat ? [left + th * 0.3, cy] : [cx, top - th * 0.035];
  const face: Piece[] = [
    pushed(look.column, roundRect(tw - 0.6, th - 0.6, 1.4, 2), 2.6, 0.7, facing.front(cx, cy, z), { weight: 1 }),
    sheet("hole", circle(Math.min(tw, th) * 0.15, 18), facing.front(...lock, z + 2.7), { weight: 0.6 }),
    sheet("plastic-gloss", circle(Math.min(tw, th) * 0.09, 14), facing.front(...lock, z + 2.8), { weight: 0 }),
    sheet("led-power", roundRect(2.6, 1.4, 0.6, 2), facing.front(...lamp, z + 2.7), { weight: 0.3 }),
  ];
  if (!out) return face;
  const long = Math.min(d * 0.7, 150);
  return [
    ...face,
    ...[left + 1, right - 1].map((x) => bar("plastic-black", 1.6, th - 3, long, 0.4, place(x, cy, z - long / 2), { weight: 0.6 })),
    bar("plastic-black", tw - 2, 1.6, long, 0.4, place(cx, foot + 1.6, z - long / 2), { weight: 0.6 }),
  ];
}

function front(row: NasRow, look: Skin, state: DeviceState | undefined): { pieces: Piece[]; doors: Door[] } {
  const [w, d, h] = row.size;
  const s = scale(row.front, w, h);
  const F = d / 2;
  const at = ([px, py]: readonly [number, number], out = 0) => facing.front(s.x(px), s.y(py), F + out);
  const press = (name: string) => ({ weight: 0.7, group: "buttons", press: { names: [name], travel: 0.8 } });
  const pieces: Piece[] = [];
  const doors: Door[] = [];
  const part = (name: string, made: (out: boolean) => Piece[]) => {
    if (opens(state, name)) doors.push(doorOf(row.key, name, state, { pieces: made(true) }));
    else pieces.push(...made(false));
  };
  const sheetBox = (mat: Material, x0: number, x1: number, y0: number, y1: number, r: number, lift: number, weight = 0.6): Piece =>
    sheet(mat, roundRect(s.wide(x1 - x0), s.high(y1 - y0), r, 3), at([(x0 + x1) / 2, (y0 + y1) / 2]), { lift, weight });

  if (row.style === "closed" || row.style === "cover") {
    const [x0, y0, x1, y1] = row.front;
    const edge = row.face ?? x1;
    pieces.push(sheetBox(look.column, edge - 6, x1 - 4, y0 + 8, y1 - 16, 2, 0.1));
    const panel = (): Piece => pushed(look.face, roundRect(s.wide(edge - x0 - 6), s.high(y1 - y0 - 34), 3, 3), 2.4, 0.9, at([(x0 + edge) / 2, (y0 + y1) / 2 - 1]), { weight: 1.2 });
    const name = (out: number): Piece => sheet("plastic-grey", roundRect(s.wide((edge - x0) * 0.22), 3, 0.8, 1), at([x0 + (edge - x0) * 0.28, y1 - 36], out), { weight: 0.3 });
    if (row.style === "closed") pieces.push(panel(), name(2.5));
    else {
      part("cover", () => [panel(), name(2.5)]);
      // behind the cover: the two trays in their bay
      if (opens(state, "cover")) pieces.push(sheetBox("hole", x0 + 8, edge - 12, y0 + 30, y1 - 30, 2, 0.12));
      for (const [i, rect] of (row.trays ?? []).entries()) {
        if (opens(state, `tray-${i + 1}`)) part(`tray-${i + 1}`, (out) => tray(row, rect, out, 1.8, look));
        else if (opens(state, "cover")) pieces.push(...tray(row, rect, false, 1.8, look));
      }
    }
  } else if (row.style === "band") {
    const [x0, y0, x1, y1] = row.front;
    const band = row.power[1];
    // the ribs above and below the band of lights
    const ribs = (from: number, to: number, count: number) => Array.from({ length: count }, (_, i) => sheetBox("plastic-gloss", x0 + 8, x1 - 8, from + ((to - from) * i) / count, from + ((to - from) * (i + 0.45)) / count, 0.6, 0.2, 0.25));
    pieces.push(...ribs(y0 + 22, band - 66, 6), ...ribs(band + 30, y1 - 44, 14), sheetBox("plastic-gloss", x0 + 3, x1 - 3, band - 17, band + 13, 1, 0.3));
    pieces.push(sheetBox("plastic-grey", x1 - (x1 - x0) * 0.2, x1 - 14, y1 - 32, y1 - 14, 1.4, 0.3, 0.4));
  } else {
    const rects = row.trays ?? [];
    const [left, right] = [Math.min(...rects.map((r) => r[0])), Math.max(...rects.map((r) => r[1]))];
    const [top, foot] = [Math.min(...rects.map((r) => r[2])), Math.max(...rects.map((r) => r[3]))];
    // the bay: a recess round the trays, with a lip below them
    pieces.push(sheetBox("plastic-gloss", left - 14, right + 14, top - 10, foot + 20, 4, 0.08, 0.9), sheetBox("hole", left - 2, right + 2, top - 2, foot + 2, 1.2, 0.16));
    for (const [i, rect] of rects.entries()) part(`tray-${i + 1}`, (out) => tray(row, rect, out, 0, look));
  }

  // the lights with their names as short bars, and the keys
  row.lights.forEach((light, i) => {
    const led: Material = i === 0 ? "led-power" : "led-disk";
    pieces.push(sheet(led, roundRect(2.6, 1.3, 0.6, 2), at(light, row.style === "band" ? 0.5 : 0.3), { weight: 0.3 }));
    if (row.style === "trays" || row.style === "closed" || row.style === "cover") pieces.push(sheet("plastic-grey", roundRect(5, 1, 0.4, 1), at(light, 0.25).multiply(place(-6, 0, 0)), { weight: 0, only: "mesh" }));
  });
  const wide = row.style === "band";
  const flat = row.style === "strip";
  pieces.push(
    pushed(wide ? "plastic-light-grey" : "plastic-gloss", roundRect(wide ? s.wide(54) : flat ? 13 : 8.6, wide ? s.high(22) : flat ? 6 : 8.6, 1.4, 3), 2, 0.6, at(row.power, wide || flat ? 0.4 : 0), press("power")),
    sheet("led-blue", wide || flat ? circle(1.7, 16) : roundRect(1.3, 7, 0.6, 2), at(row.power, wide || flat ? 2.5 : 2.1).multiply(place(wide || flat ? 0 : 3.2, 0, 0)), { weight: 0.4 }),
  );
  if (row.copy) pieces.push(pushed("plastic-gloss", roundRect(8.6, 6, 1.2, 3), 2, 0.6, at(row.copy), press("copy")), sheet("led-power", roundRect(1.2, 4.6, 0.5, 2), at(row.copy, 2.1).multiply(place(3.2, 0, 0)), { weight: 0.3 }));
  if (row.usb && row.style !== "strip") pieces.push(...usbSocket(at(row.usb, 0.1).multiply(place(0, 0, 0, 0, 0, 90)), "usb-blue"));
  if (row.usb && row.style === "strip") pieces.push(bar("usb-blue", 12, 3, 4, 0.6, place(s.x(row.usb[0]), s.y(row.usb[1]) + 1, F - 1), { weight: 0.5 }));
  return { pieces, doors };
}

function fan(row: NasRow, look: Skin, x: number, y: number, r: number): Piece[] {
  const B = -row.size[1] / 2;
  const on = (out: number) => facing.back(0, 0, B - out).multiply(place(x, y, 0));
  const rim = row.white && r > 40 ? look.body : look.back;
  const only = { only: "mesh" as const };
  if (row.grille === "hex") {
    const holes = grid(Math.ceil((2 * r) / 6), Math.ceil((2 * r) / 5.2), 6, 5.2, { stagger: true, keep: (u, v) => u * u + v * v < (r - 2.6) ** 2 });
    return [sheet("plastic-black", circle(r, 40), on(0.1), { weight: 0.8 }), dots("hole", 2.7, holes, on(0.2))];
  }
  const ring = (at: number): Piece => sheet(rim, circle(at + 1.1, 40), on(0.3), { holes: [circle(at - 1.1, 40)], weight: 0.3, ...(at < r * 0.6 ? only : {}) });
  return [
    sheet("hole", circle(r, 40), on(0.1), { weight: 0.9 }),
    ...[0.44, 0.64, 0.84].map((k) => ring(r * k)),
    ...[45, 135].map((turn) => sheet(rim, roundRect(2 * r * 0.98, 2, 0, 1), on(0.35).multiply(place(0, 0, 0, 0, 0, turn)), { weight: 0, ...only })),
    sheet(rim, circle(r * 0.26, 28), on(0.45), { weight: 0.6 }),
    ...[[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([a, b]) => sheet("steel", circle(1.7, 10), on(0.3).multiply(place(a * r * 0.8, b * r * 0.8, 0)), { weight: 0, ...only })),
  ];
}

function back(row: NasRow, look: Skin): Piece[] {
  const [w, d, h] = row.size;
  const s = scale(row.rear, w, h);
  const B = -d / 2;
  const at = ([px, py]: readonly [number, number], out = 0) => facing.back(0, 0, B - out).multiply(place(s.x(px), s.y(py), 0));
  const black: Material = "plastic-black";
  return [
    // the plate the fans and sockets are let into
    sheet(look.back, roundRect(w - 9, h - h * 0.03 - 9, 3, 3), facing.back(0, h * 0.515, B), { lift: 0.06, weight: 0.8 }),
    ...row.fans.flatMap(([px, py, r]) => fan(row, look, s.x(px), s.y(py), s.wide(r))),
    ...row.lan.flatMap((p) => netSocket(at(p, 0.1))),
    ...row.ports.flatMap(([px, py, upright]) => usbSocket(at([px, py], 0.1).multiply(place(0, 0, 0, 0, 0, upright ? 90 : 0)), row.usbBlack ? black : "usb-blue")),
    ...(row.esata ?? []).flatMap((p) => [sheet("steel", roundRect(16, 6, 1, 2), at(p, 0.1), { weight: 0.5, lift: 0.1 }), sheet("band-red", roundRect(12, 2.6, 0.4, 1), at(p, 0.1), { weight: 0, lift: 0.2 })]),
    ...(row.expansion ?? []).flatMap((p) => [sheet("steel", roundRect(22, 7, 1, 2), at(p, 0.1), { weight: 0.5, lift: 0.1 }), sheet("hole", roundRect(19, 4.6, 0.6, 1), at(p, 0.1), { weight: 0, lift: 0.18 })]),
    ...(row.dc ? [sheet(black, circle(5.4, 24), at(row.dc, 0.2), { weight: 0.6 }), sheet("hole", circle(3.6, 20), at(row.dc, 0.3), { weight: 0.3 }), sheet("steel", circle(1.1, 10), at(row.dc, 0.4), { weight: 0 })] : []),
    ...(row.mains
      ? [
          sheet(black, roundRect(32, 25, 3, 3), at(row.mains, 0.2), { weight: 0.8 }),
          sheet("hole", [[-13, -9], [13, -9], [13, 4], [8, 9], [-8, 9], [-13, 4]], at(row.mains, 0.3), { weight: 0.5 }),
          ...[[-6, -2], [0, 2.6], [6, -2]].map(([u, v]) => sheet("steel", roundRect(2.2, 5, 0.6, 1), at(row.mains as readonly [number, number], 0.4).multiply(place(u, v, 0)), { weight: 0 })),
        ]
      : []),
    ...(row.serial ? [sheet("usb-blue", roundRect(10, 24, 3, 3), at(row.serial, 0.2), { weight: 0.6 }), dots("steel", 0.7, [[-7, -3.5, 0, 3.5, 7].map((v): Point => [1.6, v]), [-5.2, -1.7, 1.7, 5.2].map((v): Point => [-1.6, v])], at(row.serial, 0.3), { only: "mesh" })] : []),
    sheet("hole", roundRect(3.6, 8, 1, 2), at(row.lock, 0.3), { weight: 0.5 }),
    ...(row.reset ? [sheet("hole", circle(1.2, 10), at(row.reset, 0.3), { weight: 0.3 })] : []),
  ];
}

const nasTower = (row: NasRow): Making => (_lay?: Lay, state?: DeviceState): Doored => {
  const look = row.white ? PALE : DARK;
  const face = front(row, look, state);
  const pieces = [...body(row, look), ...face.pieces, ...back(row, look)];
  const [, d, h] = row.size;
  return { pieces, ...(face.doors.length ? { doors: face.doors } : {}), prints: [{ id: "top", at: [0, h + 0.1, 0], turn: [-90, 0, 0], w: row.size[0] * 0.7, h: Math.min(40, d * 0.2) }] };
};

export const NAS_GADGETS: Readonly<Record<string, Making>> = Object.fromEntries(NAS_ROWS.map((row) => [row.key, nasTower(row)]));
