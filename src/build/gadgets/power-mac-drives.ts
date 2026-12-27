import { DRIVE, FRONT, SILVER_DRIVE, ZIP } from "../../power-mac-moving.ts";
import type { Material } from "../kit.ts";
import { bar, circle, dots, facing, type Gadget, grid, type Piece, place, pushed, roundRect, sheet, solid, stud, turned } from "../solid.ts";
import { layer, plate } from "./flat-shell.ts";
import { slats } from "./parts.ts";
import { type Case, mesh, plain } from "./power-mac-frame.ts";

const half = 78;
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
  const apertures = holes.map(([y, height]) => roundRect(y === ZIP ? 106 : 156, height, 2, 1).map(([x, t]) => [x, y + t - c.height / 2] as const));
  if (c.model === "silver") apertures.push(circle(21, 24, 0, 130 - c.height / 2) as (readonly [number, number])[]);
  if (c.model === "mirror") {
    for (const x of [-51, -17, 17, 51]) {
      apertures.push(roundRect(24, 42, 11, 4).map(([u, v]) => [u + x, v + 103 - c.height / 2] as const));
    }
  }
  return [
    solid(c.rim, layer(front, -11, 0, apertures), facing.front(0, c.height / 2, FRONT - 4), { weight: 1.45, plain: true }),
    ...holes.filter(([y]) => y !== ZIP).flatMap(([y, height]) => [
      bar("tray", 155.5, height, 1, 0, place(0, y, FRONT - 160), mesh),
      bar("alu-dark", 154, 1, 154, 0, place(0, y - height / 2, FRONT - 80), mesh),
      ...[-1, 1].map((s) => bar("tray", 2, height, 148, 0, place(s * 77, y, FRONT - 81), mesh)),
    ]),
  ];
}

export function tray(c: Case, y: number): Gadget {
  const well = facing.top(0, y, FRONT - 69);
  const rail = roundRect(148, 149, 6, c.model === "mirror" ? 1 : 3);
  const outer = circle(61, c.model === "blue" ? 28 : c.model === "mirror" ? 20 : 24);
  return { pieces: [
    solid("tray", layer(rail, -4, 0, [outer]), well, { weight: 0.9, plain: true }),
    stud("plastic-char", 61, 3.6, 0, facing.top(0, y - 4, FRONT - 69), c.model === "blue" ? plain : mesh, c.model === "mirror" ? 18 : 24),
    sheet("hole", circle(40, 20), well, { ...mesh, lift: -0.3 }),
    sheet("alu-dark", roundRect(13, 62, 2, 2), well, { ...mesh, lift: -0.2 }),
    sheet("black-glass", circle(4, 14), well, { ...mesh, lift: -0.1 }),
    stud("steel", 11, 0.5, 0, facing.top(0, y - 0.4, FRONT - 69), mesh, 14),
    stud("plastic-char", 7.25, 1.45, 0, facing.top(0, y - 0.3, FRONT - 69), mesh, 16),
    ...[-1, 1].map((s) => bar("alu-dark", 3, 4, 162, 0, place(s * 74, y - 3, FRONT - 80), mesh)),
    ...(c.model === "blue" ? [
      bar(c.face, 153, 14, 5, 0, facing.front(0, y, FRONT - 2.5), { weight: 0.8, plain: true }, 1),
      slats(c.trim, 51, 2.9, 0.42, 12, 0, facing.front(0, y, FRONT + 0.25), mesh),
    ] : c.model === "graphite" ? [
      pushed(c.face, roundRect(161, 38, 2, 2), 3, 0.45, facing.front(0, y, FRONT - 3), { weight: 0.85, plain: true }, 1),
      slats(c.trim, 53, 2.9, 0.6, 36, 0, facing.front(0, y, FRONT + 0.12), mesh),
    ] : [bar("tray", 153, 11, 3, 0, place(0, y, FRONT - 9), plain)]),
  ] };
}

// The Zip shutter swings inward. The central finger recess continues below
// the mouth and the eject button sits in the lip to the right.
export function shutter(): Gadget {
  return { pieces: [bar("plastic-char", 104, 8, 1, 0, place(0, ZIP, FRONT - 2.5), plain)] };
}

function zipDrive(c: Case): Piece[] {
  const mouth = roundRect(106, 9, 1, 1);
  const bezel = roundRect(162, 42, 2, 2);
  const surround = plate(-56, -7, 56, 7, 3, 2);
  const at = facing.front(0, ZIP, FRONT);
  return [
    solid(c.face, layer(bezel, -2, 0, [mouth]), at, { ...plain, weight: 0.8, group: "bezel" }),
    solid(c.trim, layer(surround, 0, 1, [mouth]), at, plain),
    ...[-1, 1].map((s) => slats(c.trim, 8, 2.9, 0.45, 39, 0, facing.front(s * 68, ZIP, FRONT + 0.1), mesh)),
    sheet("plastic-char", [[-15, -6], [-11, -10], [-5, -12], [5, -12], [11, -10], [15, -6]], at, { lift: 0.3, weight: 0.4 }),
    ...button("steel", "zip-eject", 36, ZIP - 9, 3.4),
    bar("plastic-char", 107, 10, 2, 0, place(0, ZIP, FRONT - 116), mesh),
    ...[-1, 1].map((s) => bar("steel", 105, 1, 116, 0, place(0, ZIP + 5 * s, FRONT - 58), mesh)),
  ];
}

export function ribbedFront(c: Case): Piece[] {
  const upper = DRIVE + 21;
  const zip = c.model === "graphite";
  const opening = roundRect(2 * half, 17, 2, 1).map(([x, y]) => [x, y + 91] as const);
  const slot = roundRect(106, 9, 1, 1).map(([x, y]) => [x, y + ZIP - upper + 112] as const);
  const bays = zip ? [[DRIVE, 17], [ZIP, 9]] as const : [[DRIVE, 17]] as const;
  const ribs = (y: number, height: number) => slats(c.trim, 53, 2.9, 0.42, height, 0, facing.front(0, y, FRONT + 0.15), mesh);
  const box = roundRect(176, 224, 7, 2);
  const faceAt = facing.front(0, upper - 112, FRONT);
  return [
    ...fascia(c, bays),
    solid(c.trim, layer(box, -4, -1, zip ? [opening, slot] : [opening]), faceAt, { weight: 0.8, plain: true }),
    ...[[DRIVE + 13, 7], [DRIVE - 14, 9], [DRIVE - 40, 39], [DRIVE - 132, 140]].filter(([y]) => !zip || y === DRIVE - 132).flatMap(([y, h]) => [
      pushed(c.face, roundRect(162, h, 1.8, 1), 2, 0, facing.front(0, y, FRONT - 2), { weight: 0.6, plain: true, group: "bezel" }, 1),
      ribs(y, h - 2),
    ]),
    ...(zip ? zipDrive(c) : [-1, 1].map((s) => bar(c.face, 4, 17, 2, 0, place(s * 80, DRIVE, FRONT - 1), mesh))),
    
    ...speaker(c, 202, 19),
    ...button(zip ? "steel" : "plastic-white", "power", 0, 152, 7.5),
    ...button(zip ? "steel" : "plastic-white", "reset", -7, 120, 3.4),
    ...button(zip ? "steel" : "plastic-white", "programmer", 7, 120, 3.4),
    ...button(zip ? "steel" : "plastic-white", "eject", 0, DRIVE - 13, 2.8, zip ? FRONT + 0.4 : FRONT),
  ];
}

// The upper cover is spring-loaded. The lower one is a blank in this model.
export function silverCover(c: Case, y: number): Gadget {
  const at = facing.front(0, y, FRONT + 0.3);
  const outline = roundRect(158, 31, 15, 4);
  return { pieces: [
    pushed(c.face, outline, 3.5, 0, at, { plain: true, weight: 0.8 }),
    pushed(c.trim, roundRect(154, 29, 14, 3), 1, 0, at.clone().multiply(place(0, 0, -0.5)), mesh),
  ] };
}

export function silverFront(c: Case): Piece[] {
  const frame = (y: number) => {
    const at = facing.front(0, y, FRONT - 4);
    return solid(c.trim, layer(roundRect(166, 38, 18, 4), 0, 2, [roundRect(160, 34, 16, 4)]), at, { plain: true, weight: 0.65 });
  };
  const speaker = facing.front(0, 130, FRONT - 4);
  return [
    ...fascia(c, [[SILVER_DRIVE, 19]]),
    frame(SILVER_DRIVE), frame(SILVER_DRIVE - 45),
    ...silverCover(c, SILVER_DRIVE - 45).pieces,
    solid("steel", layer(circle(25, 24), 0, 2.5, [circle(21, 24)]), speaker, plain),
    solid("alu-dark", layer(circle(21, 24), -14, 1, [circle(17, 24)]), speaker, { ...plain, weight: 0.7 }),
    stud("plastic-char", 20, 3, 0, facing.front(0, 130, FRONT - 20), mesh, 20),
    turned("steel", [[0, 0], [5, 0], [7, -1], [14, -5], [18, -5]], speaker.clone().multiply(place(0, 0, -10, 90)), mesh, 16),
    ...button(c.face, "power", 0, 204, 6.6, FRONT - 4),
    ...button(c.face, "reset", 0, 186, 3.5, FRONT - 4),
    ...button(c.face, "programmer", 0, 175, 1.7, FRONT - 4),
  ];
}
