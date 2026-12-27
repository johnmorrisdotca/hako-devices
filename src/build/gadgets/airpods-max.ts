// First over-ear model. The 2024 body has the same joints and envelope
// with a different charging port. Dimensions from Apple's two spec pages.
// The cup angle, button throw and range of the sliding stems are estimates.
import { APPLE_PLACES } from "../../apple-moving.ts";
import type { DeviceState } from "../../moving.ts";
import type { Doored } from "../doors.ts";
import type { Vec3 } from "../kit.ts";
import { bandPoints } from "../machines/spec.ts";
import { type Lay, seated } from "../placing.ts";
import { atDepth, circle, dots, facing, type Gadget, grid, moveAll, type Piece, place, rod, roundRect, sheet, skin, solid, stud } from "../solid.ts";
import { spot } from "./calculator-parts.ts";
import { detail, fitted } from "./organiser-parts.ts";
import { body, crossScrew } from "./pocket-parts.ts";
import { socketC } from "./usb-parts.ts";
import { crown, topButton } from "./wearable-parts.ts";

const host = "airpods-max";
const sides = [-1, 1] as const;
const band = "plastic-charcoal";
const fabric = "rubber-grey";
const cup = (width: number, height: number, radius: number, steps = 6) => roundRect(width, height, radius, steps);
const centre = { at: [0, 0, 0], into: [0, 0, 1], up: [0, 1, 0] } as const;

// Sections along the ear axis. The metal rolls in under the lip on the
// inner side and has a broad, low dome on the outside.
function casing(usb: boolean): Piece {
  const section = (z: number, w: number, h: number, r: number, steps = 7) => atDepth(cup(w, h, r, steps), z);
  const profile = [
    section(0, 76, 91, 30), section(1.5, 79, 94, 31), section(4, 81.5, 97, 33),
    section(8, 83.4, 99, 35), section(12, 83.4, 99, 35), section(16, 81.8, 97, 34),
    section(19, 77, 92, 33), section(21, 69, 84, 29), section(22.5, 54, 69, 24),
    section(23.8, 29, 42, 13), section(24.1, 8, 10, 3.9),
  ];
  return solid(usb ? "shell-dark-blue" : "alu-dark", skin(profile, 72), place(), {
    plain: true, weight: 1.6, line: skin([section(0, 76, 91, 30, 6), section(11, 83.4, 99, 35, 6), section(19, 77, 92, 33, 6), section(23, 59, 74, 26, 6)]),
  });
}

export function earCushion(): Gadget {
  const ring = (z: number, width: number, height: number, radius: number, steps = 5) => atDepth(cup(width, height, radius, steps), z);
  const outside = [
    ring(0, 72, 89, 30), ring(-2, 77, 94, 32), ring(-6, 80, 97, 34),
    ring(-11, 80.5, 97.5, 34), ring(-15, 79, 96, 34), ring(-18, 74, 91, 32),
    ring(-20.3, 64, 81, 28), ring(-20.5, 55, 72, 24), ring(-18, 48, 65, 21),
    ring(-14, 44, 60, 19), ring(-10, 42, 59, 18), ring(-4, 41, 58, 18), ring(0, 41, 58, 18),
  ];
  const mesh = skin(outside, 75, [false, false]);
  const line = skin([ring(0, 74, 91, 31), ring(-11, 80.5, 97.5, 34), ring(-20.5, 61, 78, 26)]);
  const back = facing.back(0, 0, -0.1);
  return { pieces: [
    solid(fabric, mesh, place(), { weight: 1.25, plain: true, line }),
    body("plastic-char", cup(73, 90, 29), -0.2, 1.2, { front: 0.55 }, place(), detail),
    body("plastic-grey", cup(60, 76, 25), 1.2, 3.4, { front: 1.3 }, place(), detail),
    sheet("rubber-ash", cup(47, 63, 20), facing.front(0, 0, 3.4), { ...detail, lift: 0.1 }),
    sheet("plastic-char", cup(41, 58, 18), back, { ...detail, lift: 0.15 }),
    sheet("plastic-char", cup(44, 61, 19), facing.back(0, 0, -20.6), { only: "drawing", weight: 0.8 }),
    dots("rubber-ash", 0.65, grid(14, 19, 2.55, 2.55, { stagger: true, keep: (x, y) => (x / 17) ** 2 + (y / 25) ** 2 < 1 }), facing.back(0, 0, -0.35), { seg: 4, only: "mesh" }),
    ...sides.map((s) => sheet("hole", spot(s * 26, 0, 4, 19, 2), facing.front(0, 0, 3.4), { ...detail, lift: 0.05 })),
  ] };
}

// The rim of the driver well is thicker than the retaining ring. The
// pill-shaped sensor lies on the inner edge, beside the screw heads.
function inside(covered: boolean): Piece[] {
  const rim = facing.back(0, 0, 0);
  const opening = cup(55, 72, 24);
  const well = cup(44, 60, 19);
  const sensor = facing.back(0, 0, -0.65);
  const trim = covered ? detail : { weight: 0.7, plain: true };
  return [
    body("case-black", cup(76, 92, 31), -1.8, 0.05, { holes: [opening], back: 0.7 }, place(), trim),
    body("plastic-grey", cup(70, 86, 29), -2, -0.15, { holes: [well] }, place(), trim),
    sheet("rubber-ash", well, sensor, { ...trim, lift: 0.15 }),
    dots("hole", 2.5, grid(7, 9, 6.1, 6.1, { stagger: true, keep: (x, y) => (x / 18) ** 2 + (y / 27) ** 2 < 1 }), facing.back(0, 0, -0.9), { seg: 8, only: covered ? "mesh" : undefined }),
    sheet("hole", spot(25, 0, 5.8, 10, 2.5), rim, { ...trim, lift: 2.2 }),
    sheet("hole", circle(0.6, 8, 0, 38), rim, { ...detail, lift: 2.1 }),
    ...sides.flatMap((s) => sides.flatMap((t) => crossScrew(facing.back(s * 23, t * 26, -2.1), 1.4))),
  ];
}

function controls(model: Doored, usb: boolean, state?: DeviceState): void {
  const at = (z: number) => place(-74.5, 93.5, z, 0, 0, 20);
  crown(model, usb ? "apple-airpods-max-usb-c" : host, state, at(17), 5, 2.6);
  model.pieces = [...model.pieces, ...topButton(at(-17).multiply(facing.top(0, 0, 0)), "noise", 13.5, 5.4, 1.45)];
}

function fittings(s: number, usb: boolean): Piece[] {
  const top = facing.top(0, 49.5, 10);
  const heel = facing.bottom(0, -49.5, 10);
  const lower = (x: number, y: number, w: number, h: number) => sheet("hole", spot(x, y, w, h, 0.6), heel, { ...detail, lift: 0.08 });
  return [
    stud("case-black", 4.2, 0.5, 0.1, top, { weight: 0.5 }, 16),
    stud("steel", 3.4, 2.4, 0.75, top, { plain: true, weight: 0.5 }, 16),
    ...sides.map((i) => sheet("hole", spot(0, 0, 5, 1.6, 0.75), place(i * 28.5, 41.9, 10, 0, 0, -i * 38).multiply(facing.top(0, 0, 0)), { ...detail, lift: 0.06 })),
    lower(0, 5.5, 3, 1.6), lower(14, 0, 3.3, 1.2),
    sheet("hole", spot(0, 0, 10.5, 1.2, 0.6), place(23, -45.5, 10, 0, 0, 27).multiply(facing.bottom(0, 0, 0)), detail),
    ...(s < 0 ? [
      ...(usb ? socketC(heel) : [sheet("steel", roundRect(9, 3, 1.45, 4), heel, { weight: 0.4, lift: 0.08 }), lower(0, 0, 7.7, 1.8)]),
      sheet("console-mist", circle(0.65, 10, -7, 0), heel, { weight: 0.4, lift: 0.08 }),
    ] : [lower(-6, 0, 35, 1.2)]),
  ];
}

// The rail is a single length. Its cross-section divides in two near
// each end, leaving the mesh under the arch between the rails.
function rail(t: number, s: number): Vec3[] {
  const a = Math.PI * t;
  const z = s * (2.5 + 16.5 * Math.min(1, Math.sin(a) ** 1.5 * 1.8));
  const x = 65 * Math.cos(a);
  const y = 101 + 81.3 * Math.sin(a);
  return circle(5, 10).map(([r, d]) => [x + r * Math.cos(a), y + r * Math.sin(a), z + d]);
}

function net(): Piece[] {
  const section = (t: number, fine: boolean): Vec3[] => {
    const a = Math.PI * t;
    const width = 3 + 16.5 * Math.min(1, Math.sin(a) ** 1.5 * 1.8);
    const step = fine ? 4 : 2;
    const strip = (lift: number) => Array.from({ length: step + 1 }, (_, i): Vec3 => {
      const u = 2 * i / step - 1;
      const r = lift + 0.65 * u * u - 2.9;
      return [(65 + r) * Math.cos(a), 101 + (81.3 + r) * Math.sin(a), width * u];
    });
    return [...strip(0), ...strip(0.85).reverse()];
  };
  const span = (n: number, fine: boolean) => Array.from({ length: n + 1 }, (_, i) => section(i / n, fine));
  const pieces: Piece[] = [solid("plastic-grey", skin(span(36, true), 55), place(), { weight: 0.5, plain: true, line: skin(span(18, false)) })];
  for (let i = 5; i < 32; i++) {
    const a = Math.PI * i / 36;
    const width = 3 + 16.5 * Math.min(1, Math.sin(a) ** 1.5 * 1.8);
    const frame = place(63.3 * Math.cos(a), 101 + 79.6 * Math.sin(a), 0, 0, 0, i * 5).multiply(facing.right(0, 0, 0));
    pieces.push(dots("hole", 0.8, grid(13, 1, 2.5, 1, { keep: (x) => Math.abs(x) < width - 4 }), frame, { seg: 4, only: "mesh" }));
  }
  return pieces;
}

function arch(): Gadget {
  const guide = bandPoints("headphones", 168.6, 83.4, 187.3);
  const pieces: Piece[] = net();
  for (const s of sides) {
    const arc = (count: number) => Array.from({ length: count + 1 }, (_, i) => rail(i / count, s));
    pieces.push(solid(band, skin(arc(28), 60), place(), { plain: true, weight: 1.15, line: skin(arc(guide.length - 1)) }));
    pieces.push(
      stud("steel", 5.1, 2.2, 0.4, facing.bottom(s * 65, 102, 0), { weight: 0.6, plain: true }, 16),
    );
  }
  return { pieces };
}

function stems(): Piece[] {
  return sides.flatMap((s) => [
    rod("steel", 2.4, 33, place(s * 65, 113, 0), { weight: 0.65, plain: true }, 12),
    stud("case-black", 2.35, 2, 0.2, facing.bottom(s * 65, 97, 0), detail, 12),
  ]);
}

export function canopy(): Gadget {
  return { pieces: [...arch().pieces, ...stems()] };
}

function headphones(usb: boolean, state?: DeviceState): Doored {
  const key = usb ? "apple-airpods-max-usb-c" : host;
  const model: Doored = { pieces: [] };
  for (const s of sides) {
    const name = s > 0 ? "left" : "right";
    const at = seated(APPLE_PLACES[key][name], centre);
    const cup: Gadget = { pieces: [casing(usb), ...inside(state?.with?.[name] !== "none"), ...fittings(s, usb)] };
    model.pieces = [...model.pieces, ...moveAll(at, cup.pieces)];
    fitted(model, at, earCushion(), name, state);
  }
  controls(model, usb, state);
  fitted(model, place(), arch(), "band", state, key);
  fitted(model, place(), { pieces: stems() }, "band", state);
  return model;
}

export const airPodsMax = (_lay?: Lay, state?: DeviceState) => headphones(false, state);
export const airPodsMaxUSB = (_lay?: Lay, state?: DeviceState) => headphones(true, state);
