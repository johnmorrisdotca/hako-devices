import { DRIVE, FRONT } from "../../power-mac-moving.ts";
import type { Material } from "../kit.ts";
import { bar, circle, dots, facing, type Gadget, grid, type Piece, place, pushed, roundRect, sheet, solid, stud, turned } from "../solid.ts";
import { layer } from "./flat-shell.ts";
import { slats } from "./parts.ts";
import { type Case, mesh, plain } from "./power-mac-frame.ts";

const half = 78;
const aperture = roundRect(2 * half, 17, 2, 1);
const face = (x: number, y: number) => facing.front(x, y, FRONT);

export function button(mat: Material, name: string, x: number, y: number, r: number, z = FRONT): Piece[] {
  const at = facing.front(x, y, z);
  // The switch shoulders stay above the bezel throughout their estimated travel.
  return [
    stud("plastic-char", r + 1.6, 1.1, 0, at, plain, 14),
    turned(mat, [[0, 0], [r, 0], [r, 2.5], [r - 0.7, 3.4], [0, 3.9]], at.clone().multiply(place(0, 0, 1, 90)), {
      ...plain, press: { names: [name], travel: 1.35 },
    }, 12, 16),
  ];
}

export function speaker(c: Case, y: number, r: number): Piece[] {
  const at = face(0, y);
  return [
    stud(c.trim, r + 1.6, 1.5, 0, at, plain, 20),
    sheet("plastic-char", circle(r, 24), at, { weight: 0.45, lift: 1.6 }),
    sheet(c.face, circle(r - 1, 24), at, { ...mesh, lift: 1.7 }),
    dots("hole", 0.9, grid(11, 11, 3, 3, { stagger: true, keep: (x, h) => Math.hypot(x, h) < r - 2 }), facing.front(0, y, FRONT + 1.85), { seg: 4, only: "mesh" }),
  ];
}

// A real opening in the front, with a dark channel between the metal guides.
export function fascia(c: Case, holes: readonly (readonly [number, number])[]): Piece[] {
  const h = c.height - 64;
  const front = roundRect(201, h, 30, 4);
  const apertures = holes.map(([y, height]) => roundRect(156, height, 2, 1).map(([x, t]) => [x, y + t - c.height / 2] as const));
  return [
    solid(c.rim, layer(front, -11, 0, apertures), facing.front(0, c.height / 2, FRONT - 4), { weight: 1.45, plain: true }),
    ...holes.flatMap(([y, height]) => [
      bar("tray", 155.5, height, 1, 0, place(0, y, FRONT - 160), mesh),
      bar("alu-dark", 154, 1, 154, 0, place(0, y - height / 2, FRONT - 80), mesh),
      ...[-1, 1].map((s) => bar("tray", 2, height, 148, 0, place(s * 77, y, FRONT - 81), mesh)),
    ]),
  ];
}

export function tray(c: Case, y: number): Gadget {
  const well = facing.top(0, y, FRONT - 69);
  const rail = roundRect(148, 149, 6, 3);
  const outer = circle(61, 28);
  return { pieces: [
    solid("tray", layer(rail, -4, 0, [outer]), well, { weight: 0.9, plain: true }),
    stud("plastic-char", 61, 3.6, 0, facing.top(0, y - 4, FRONT - 69), plain, 24),
    sheet("hole", circle(40, 20), well, { ...mesh, lift: -0.3 }),
    sheet("alu-dark", roundRect(13, 62, 2, 2), well, { ...mesh, lift: -0.2 }),
    sheet("black-glass", circle(4, 14), well, { ...mesh, lift: -0.1 }),
    stud("steel", 11, 0.5, 0, facing.top(0, y - 0.4, FRONT - 69), mesh, 14),
    stud("plastic-char", 7.25, 1.45, 0, facing.top(0, y - 0.3, FRONT - 69), mesh, 16),
    ...[-1, 1].map((s) => bar("alu-dark", 3, 4, 162, 0, place(s * 74, y - 3, FRONT - 80), mesh)),
    bar(c.face, 153, 14, 5, 0, facing.front(0, y, FRONT - 2.5), { weight: 0.8, plain: true }, 1),
    slats(c.trim, 51, 2.9, 0.42, 12, 0, facing.front(0, y, FRONT + 0.25), mesh),
  ] };
}

export function ribbedFront(c: Case): Piece[] {
  const upper = DRIVE + 21;
  const ribs = (y: number, height: number) => slats(c.trim, 53, 2.9, 0.42, height, 0, facing.front(0, y, FRONT + 0.15), mesh);
  const box = roundRect(176, 224, 7, 2);
  const faceAt = facing.front(0, upper - 112, FRONT);
  return [
    ...fascia(c, [[DRIVE, 17]]),
    solid(c.trim, layer(box, -4, -1, [aperture.map(([x, y]) => [x, y + 91] as const)]), faceAt, { weight: 0.8, plain: true }),
    ...[[DRIVE + 13, 7], [DRIVE - 14, 9], [DRIVE - 40, 39], [DRIVE - 132, 140]].flatMap(([y, h]) => [
      pushed(c.face, roundRect(162, h, 1.8, 1), 2, 0, facing.front(0, y, FRONT - 2), { weight: 0.6, plain: true, group: "bezel" }, 1),
      ribs(y, h - 2),
    ]),
    ...[-1, 1].map((s) => bar(c.face, 4, 17, 2, 0, place(s * 80, DRIVE, FRONT - 1), mesh)),
    
    ...speaker(c, 202, 19),
    ...button("plastic-white", "power", 0, 152, 7.5),
    ...button("plastic-white", "reset", -7, 120, 3.4),
    ...button("plastic-white", "programmer", 7, 120, 3.4),
    ...button("plastic-white", "eject", 0, DRIVE - 13, 2.8),
  ];
}
