// 1997. The display, drive and speaker panels all lean together. The
// curved support is on the desk. The lid swings out on its lower edge.
// Ports and controls follow the setup guide, pp. 41–43 and 144–146.
import * as THREE from "three";
import { APPLE_WIRES, TAM_TILT } from "../../apple-moving.ts";
import type { DeviceState } from "../../moving.ts";
import { type Doored, doorOf, opens } from "../doors.ts";
import type { Material, Vec3 } from "../kit.ts";
import type { Lay } from "../placing.ts";
import { atDepth, atHeight, cable, circle, dots, facing, type Gadget, grid, lit, moveAll, type Piece, place, type Point, roundRect, sheet, skin, solid, stud, trailing, turned, wire } from "../solid.ts";
import { layWire } from "../wire.ts";
import { flats, spot } from "./calculator-parts.ts";
import { detail, fitted } from "./organiser-parts.ts";
import { body, crossScrew } from "./pocket-parts.ts";
import { dSub } from "./usb-parts.ts";
import { own } from "../ports-own.ts";

const host = "twentieth-anniversary-macintosh";
const panel = place(0, 32, 101, -TAM_TILT);
const sides = [-1, 1] as const;
const metal = "plastic-stone-grey";
const graphite = "shell-graphite";
const brown = "stone-shade";
const silver = "alu-dark";
const front = (x: number, y: number, z = 0) => facing.front(x, y, z);
const rear = (x: number, y: number, z: number) => facing.back(x, y, z);
const box = (mat: Material, w: number, h: number, r: number, d: number, at: ReturnType<typeof place>, weight = 0.7) =>
  body(mat, roundRect(w, h, r, 1), 0, d, {}, at, { weight, plain: true });

// The side brackets branch off a single curved foot. A small rubber pad
// sits under the middle of the arc, with two more at the forward tips.
function support(): Piece[] {
  const rail = (angle: number): Vec3[] => {
    const x = 195 * Math.cos(angle);
    const z = 37 - 158 * Math.sin(angle);
    return roundRect(12, 17, 3, 1).map(([d, y]) => [x + d * Math.cos(angle), y + 10, z - d * Math.sin(angle)]);
  };
  const arc = (n: number) => Array.from({ length: n + 1 }, (_, i) => rail(Math.PI * i / n));
  const out: Piece[] = [solid(silver, skin(arc(28), 54), place(), { weight: 1.25, plain: true, line: skin(arc(22)) })];
  for (const side of sides) {
    const x = 195 * side;
    const anchor = place(x, 0, 0, 0, 90);
    const section = (u: number, v: number, w: number, h: number): Vec3[] =>
      roundRect(w, h, Math.min(w, h) * 0.35, 1).map(([d, z]) => [x + d, v, u + z]);
    out.push(
      box(silver, 94, 17, 6, 12, anchor.clone().multiply(place(-80, 10, -6)), 1.25),
      solid(silver, skin([section(51, 10, 12, 28), section(52, 22, 13, 24), section(55, 54, 15, 21), section(55, 68, 16, 19), section(52, 80, 15, 14)], 50), place(), { weight: 1.1, plain: true }),
      stud("case-black", 9, 5, 0.6, place(x - side * 7, 65, 54, 0, -90 * side), detail, 16),
      box("rubber", 10, 21, 3, 2, facing.top(x, 0, 104), 0.4),
    );
  }
  out.push(box("rubber", 45, 11, 4, 2, facing.top(0, 0, -121), 0.45));
  return out;
}

// An inset black display and a four-piece bevel inside the speaker posts.
function display(): Piece[] {
  const frame = front(0, 296, -9);
  const outside = roundRect(280, 224, 4, 3);
  const opening = roundRect(250, 190, 2.5, 3);
  return [
    body(brown, outside, 0, 8.4, { holes: [opening], front: 1.5, steps: 1 }, frame, { weight: 1.15, plain: true }),
    body("case-black", roundRect(258, 198, 3, 3), -0.6, 0.6, { holes: [roundRect(244, 184, 2, 3)] }, frame, { weight: 0.6, plain: true }),
    lit(244, 184, front(0, 296, -8.3), { pixels: [800, 600], radius: 1 }),
    box(metal, 279, 6, 1.2, 3.5, front(0, 408, -4), 0.55),
  ];
}

export function speakerGrille(): Gadget {
  const cloth = roundRect(69.1, 410, 3, 3);
  const out: Piece[] = [
    body("plastic-mid-grey", cloth, -1, 8, { front: 2.3, back: 1, steps: 2 }, place(), { plain: true, weight: 1.3, colour: "#454546" }),
    box("plastic-dove-grey", 66, 406, 2, 1.4, facing.back(0, 0, -1), 0.65),
    ...sides.map((s) => box("case-black", 6, 11, 1, 5, facing.back(0, s * 110, -2.3), 0.4)),
  ];
  return { pieces: out };
}

function speaker(x: number): Piece[] {
  const rim = front(x, 65, -6);
  return [
    box(metal, 69, 410, 2, 2.8, front(x, 205, -10), 0.85),
    box(graphite, 55, 59, 2, 1.7, front(x, 65, -7.2), 0.65),
    stud("rubber", 23, 1.7, 0, rim, { weight: 0.55, plain: true }, 16),
    stud("plastic-char", 17, 2.4, 0, rim, { weight: 0.5 }, 16),
    stud("grey-shade", 9, 3, 1.4, rim, { weight: 0.4, plain: true }, 12),
    ...sides.flatMap((s) => sides.flatMap((t) => crossScrew(front(x + s * 21, 65 + t * 23, -5.5), 1.4))),
    ...sides.map((s) => sheet("hole", spot(0, 0, 7, 13, 1), front(x, 205 + 110 * s, -7.2), { weight: 0.4, lift: 0.2 })),
    ...[15, 204, 396].flatMap(y => crossScrew(front(x - Math.sign(x) * 23, y, -7.2), 1.6)),
    ...(x < 0 ? [sheet("hole", circle(3, 12), front(x, 363, -7.2), detail)] : []),
  ];
}

// Three pairs of split keys on the left, two round switches below and
// a four-key transport on the right. The eject key is separate.
function controls(): Piece[] {
  const key = (name: string, x: number, y: number, w: number, h: number, travel = 0.65): Piece[] => {
    const at = front(x, y, 0);
    return [
      sheet("hole", roundRect(w + 1, h + 1, 1.5, 1), at, { weight: 0.35, lift: 0.06 }),
      body(silver, roundRect(w, h, 1.4, 1), -0.4, 2, { front: 0.6, steps: 1 }, at, { weight: 0.6, plain: true, press: { names: [name], travel } }),
    ];
  };
  const pair = (name: string, x: number, y: number) => [
    ...key(name + "-up", x, y + 8, 4.5, 15.2), ...key(name + "-down", x, y - 8, 4.5, 15.2),
  ];
  const small = (name: string, x: number) => stud(silver, 3.4, 2, 0.7, front(x, 66), { plain: true, weight: 0.6, press: { names: [name], travel: 0.65 } }, 14);
  return [
    ...pair("brightness", -122, 149), ...pair("volume", -122, 98), ...pair("channel", -93, 98),
    small("mute", -122), small("tv", -93),
    sheet("black-glass", circle(4, 16), front(-122, 36), { weight: 0.6, lift: 0.24 }),
    stud("case-black", 4.8, 0.6, 0.15, front(-122, 15), { weight: 0.5 }, 16),
    sheet("hole", circle(2.1, 12), front(-122, 15, 0.6), { weight: 0.4, lift: 0.1 }),
    sheet("button-green", circle(2, 10), front(-98, 15), { weight: 0.35, lift: 0.1 }),
    ...key("eject", 93, 148, 8, 30, 1.1),
    ...["next", "play", "previous"].flatMap((name, i) => key(name, 105, 105 - i * 19, 4.4, 18)),
  ];
}

function drive(): Piece[] {
  const at = front(0, 82, -10);
  const pieces: Piece[] = [
    box("case-black", 151, 156, 2, 1, front(0, 80, -11)),
    body(graphite, roundRect(148, 150, 3, 3), 0, 7, { holes: [circle(66, 48)] }, at, { plain: true, weight: 0.8 }),
    stud("plastic-char", 65.5, 0.8, 0, at, { plain: true, weight: 0.7 }, 32),
    sheet("hole", spot(-35, 0, 49, 12, 3), at, { weight: 0.5, lift: 0.9 }),
    stud("screen-glass", 4, 1.7, 0.55, front(-37, 82, -9), { weight: 0.42, plain: true }, 18),
    stud("console-cinder", 14, 3.6, 0, at, { weight: 0.65, plain: true }, 16),
    stud("steel", 7.2, 6.4, 0, at, { weight: 0.5, plain: true }, 16),
    stud("case-black", 5.5, 6.8, 0, at, { weight: 0.45, plain: true }, 14),
    ...sides.map((s) => box(silver, 17, 5, 1, 7, front(s * 49, 4, -6), 0.55)),
  ];
  return pieces;
}

function lid(): Gadget {
  const outside = roundRect(151, 155, 2.4, 2);
  return { pieces: [
    body(metal, outside, -2, 2.8, { front: 1.2, back: 0.8, steps: 1 }, front(0, 80), { plain: true, weight: 1.2 }),
    sheet("hole", spot(0, 0, 23, 3, 1.1), front(47, 83, 2.8), { weight: 0.4, lift: 0.1 }),
    body(brown, roundRect(144, 148, 3, 3), 0, 1.2, { holes: [circle(64, 40)] }, rear(0, 80, -2), { plain: true, weight: 0.7 }),
    stud("case-black", 20, 1.6, 0, rear(0, 82, -2), { weight: 0.5, plain: true }, 18),
    stud("plastic-grey", 9, 2, 0, rear(0, 82, -2), { weight: 0.5 }, 16),
  ] };
}

function cabinet(state?: DeviceState): Doored {
  const out: Doored = { pieces: [
    box(metal, 419.1, 411, 4.5, 38, front(0, 205.5, -49), 1.6),
    ...display(), ...controls(), ...drive(),
    ...sides.flatMap((s) => [box(metal, 63, 179, 1, 11, front(s * 108, 89.5, -11)), ...speaker(s * 175)]),
    box(brown, 152, 20, 1, 10, front(0, 169, -11)),
    sheet("hole", roundRect(3.8, 92, 1, 3), facing.right(209.55, 93, -21), { weight: 0.45, lift: 0.1 }),
    flats("hole", Array.from({ length: 19 }, (_, i) => spot((i - 9) * 13, 0, 9, 1.5)), facing.bottom(0, 0, -32), { ...detail, lift: 0.1 }),
    ...sides.map(s => sheet("hole", spot(s * 60, 0, 10, 2), facing.bottom(0, 0, -15), { ...detail, lift: 0.1 })),
  ] };
  for (const s of sides) fitted(out, front(s * 175, 205), speakerGrille(), s < 0 ? "left" : "right", state);
  return out;
}

// The rear has a shallow full-width curve and a deeper removable
// service cover. There are two cover depths. This is the expanded one.
function rearShell(): Piece[] {
  const section = (z: number, width: number, height: number, radius: number) => atDepth(roundRect(width, height, radius, 4), z);
  const shape = skin([section(-87, 392, 396, 21), section(-81, 403, 401, 20), section(-64, 411, 408, 13), section(-46, 417, 410, 8)], 44);
  const out: Piece[] = [
    solid(brown, shape, front(0, 205, 0), { weight: 1.25, plain: true }),
    box(metal, 234, 305, 5, 33, rear(0, 233, -86), 1.15),
    box(silver, 372, 23, 3, 1, rear(0, 393, -87), 0.7),
    dots("hole", 1.55, grid(53, 4, 6.8, 4.8, { stagger: true }), rear(0, 393, -88.2), { only: "mesh", seg: 4 }),
    ...[-1, 0, 1].map(i => sheet("hole", spot(0, 0, 225, 2, 0.8), facing.top(0, 385.6, -102 + i * 7), detail)),
    stud(silver, 29, 4, 1, rear(-150, 324, -86), { weight: 0.65, plain: true }, 18),
    stud("case-black", 25, 4.6, 0, rear(-150, 324, -86), { weight: 0.6, plain: true }, 20),
    stud(metal, 11, 5.5, 1, rear(-150, 324, -86), { weight: 0.35, plain: true }, 16),
    ...Array.from({ length: 12 }, (_, i) => sheet(metal, spot(0, 17, 4, 16, 1), rear(-150, 324, -91).multiply(place(0, 0, 0, 0, 0, 30 * i)), detail)),
    box("plastic-charcoal", 69, 115, 4, 2, rear(-151, 169, -87), 0.7),
    box(brown, 69, 47, 2, 2, rear(-151, 136, -89), 0.45),
    box(brown, 69, 75, 4, 2, rear(151, 168, -87), 0.7),
    box(silver, 58, 17, 1.4, 6, rear(-150, 85, -87), 0.5),
    ...[-2, -1, 0, 1, 2].map(i => sheet("hole", circle(3, 8, i * 10), rear(-150, 85, -93), detail)),
    box(metal, 233, 35, 2, 5, rear(0, 62, -87), 0.8),
    ...dSub(rear(0, 62, -92), false),
    stud(silver, 6, 2, 0.6, rear(107, 62, -92), { weight: 0.6, press: { names: ["power"], travel: 0.85 } }, 14),
    stud("rubber", 10, 7, 1.3, rear(86, 62, -92), { weight: 0.7, plain: true }, 16),
    ...[43, 61].flatMap(x => own(circle(4, 8), rear(x, 62, -92), { deep: 8, pins: [1], weight: 0.45, lift: 0.12 })),
    ...[-43, -62].flatMap(x => [
      stud("steel", 6, 8, 0, rear(x, 62, -92), { weight: 0.5, plain: true }, 14),
      ...own(circle(4, 8), rear(x, 62, -100), { deep: 7, pins: [1], weight: 0.35, lift: 0.05 }),
    ]),
    stud(silver, 9, 5, 0.7, rear(-97, 62, -92), { weight: 0.5, plain: true }, 14),
    sheet("hole", roundRect(3, 8, 1, 2), rear(-97, 62, -97), detail),
  ];
  for (const y of [126, 145, 171, 192, 213]) {
    const port = place(-116, y, -102, 0, -90);
    out.push(stud("steel", 7, 2, 0, port, detail, 12), sheet("hole", circle(5, 14), port, { ...detail, lift: 2.1 }));
  }
  return out;
}

// Cable fixed to the computer. The loose round end fits the short lead
// in the recessed compartment of the bass unit.
function lead(state?: DeviceState): Piece[] {
  const from = new THREE.Vector3(86, 62, -99).applyMatrix4(panel).toArray();
  const attached = state?.with?.bass === "tam-bass-unit";
  const to: Vec3 = attached ? [550, 19, -139] : [305, 14, -160];
  const coil: [number, number] = attached ? [319, -164] : [181, -222];
  const run = layWire({ ...APPLE_WIRES[host], from, out: [0, -1], to, into: [0, -1], coil, radius: 84 });
  const at = facing.back(...to);
  return [
    cable("plastic-char", run, APPLE_WIRES[host].thick),
    ...trailing([
      stud("plastic-grey", 10, 24, 2, at, { weight: 0.65, plain: true }, 16),
      stud("steel", 11, 5, 0.6, facing.back(to[0], to[1], to[2] - 24), { weight: 0.6, plain: true }, 18),
      sheet("case-black", circle(9, 18), facing.back(to[0], to[1], to[2] - 29), { weight: 0.4, lift: 0.12 }),
      dots("gold", 0.7, grid(5, 5, 3.2, 3.2, { keep: (x, y) => Math.hypot(x, y) < 8 }), facing.back(to[0], to[1], to[2] - 29.2), { only: "mesh", seg: 5 }),
    ]),
  ];
}

export function anniversaryMac(_lay?: Lay, state?: DeviceState): Doored {
  const main = cabinet(state);
  const door = { pieces: moveAll(panel, lid().pieces) };
  const model: Doored = { pieces: [...support(), ...moveAll(panel, [...main.pieces, ...rearShell()]), ...lead(state)] };
  if (opens(state, "lid")) model.doors = [doorOf(host, "lid", state, door)];
  else model.pieces = [...model.pieces, ...door.pieces];
  return model;
}

// The bass enclosure is oval in plan. Its top slopes down into the
// offset round cap. The short cable stays in the well on the underside.
function bassCase(): Piece[] {
  const oval = (w: number, d: number, y: number): Vec3[] => atHeight(circle(1, 40).map(([x, z]): Point => [x * w / 2, z * d / 2]), y);
  const shape = skin([oval(209, 296, 6), oval(211, 298, 12), oval(209, 297, 55), oval(201, 288, 165), oval(188, 274, 226)], 65);
  const lid = skin([oval(188, 274, 226), oval(190, 276, 229), oval(187, 272, 248), oval(178, 260, 265), oval(171, 253, 268), oval(152, 229, 264), oval(137, 209, 254)], 60);
  return [
    solid(metal, shape, place(), { weight: 1.5, plain: true }),
    solid("case-matte", lid, place(), { plain: true, weight: 1.1 }),
    stud("case-black", 66, 13, 1.5, facing.top(0, 255, 36), { plain: true, weight: 0.8 }, 32),
    stud("plastic-charcoal", 69, 5, 1.4, facing.top(0, 265, 36), { plain: true, weight: 0.85 }, 32),
    solid("rubber", skin([0, 1].map(i => {
      const r = i ? 149.3 : 148.1;
      return roundRect(117, 25, 9, 5).map(([x, y]): Vec3 => [x, 19 + y, r * Math.sqrt(1 - (x / 105.5) ** 2)]);
    }), 60), place(), { weight: 0.65, plain: true }),
  ];
}

function bassBase(): Piece[] {
  const level = facing.bottom(-40, 18, 45);
  const well = facing.bottom(0, 6, 0);
  const plug = facing.front(0, 19, 4);
  return [
    body("case-black", circle(1, 40).map(([x, y]): Point => [102 * x, 145 * y]), 0, 5, { holes: [roundRect(150, 193, 34, 6)] }, well, { plain: true, weight: 0.9 }),
    box("plastic-charcoal", 124, 156, 9, 12, facing.bottom(0, 32, -17), 0.65),
    ...sides.map(s => box("rubber", 12, 128, 5, 2, facing.bottom(s * 89, 2, 0), 0.5)),
    ...sides.map(s => box("rubber", 88, 12, 5, 2, facing.bottom(0, 2, s * 129), 0.5)),
    stud("hole", 13, 2, 0.5, level, detail, 18),
    sheet("button-green", circle(3, 12), facing.bottom(-15, 18, 45), detail),
    box("hole", 24, 10, 1, 1, facing.bottom(29, 26, -54), 0.4),
    wire("rubber", [[-62, 17, -52], [-72, 18, 12], [-60, 19, 56], [-18, 19, 67], [0, 19, 45], [0, 19, 4]], 3.5, detail, 24, 8),
    stud("plastic-grey", 12, 22, 2.2, plug, { weight: 0.65, plain: true }, 20),
    stud("steel", 12, 4, 0.65, facing.front(0, 19, 26), { weight: 0.5, plain: true }, 20),
    sheet("case-black", circle(10.5, 20), facing.front(0, 19, 30), { weight: 0.5, lift: 0.1 }),
    dots("hole", 1.05, grid(5, 5, 3.4, 3.4, { stagger: true, keep: (x, y) => Math.hypot(x, y) < 9 }), facing.front(0, 19, 30.2), { only: "mesh", seg: 6 }),
  ];
}

export function bassUnit(_lay?: Lay, state?: DeviceState): Doored {
  const model: Doored = { pieces: [...bassCase(), ...bassBase()], doors: [] };
  const knob = facing.bottom(-40, 18, 45);
  const level = { pieces: [
    stud("plastic-char", 9, 10, 1, knob, { weight: 0.65, plain: true }, 18),
    sheet("console-mist", spot(0, 5, 1, 6), facing.bottom(-40, 8, 45), { weight: 0.3, lift: 0.06 }),
  ] };
  const voltage = { pieces: [box("plastic-grey", 8, 7, 1, 3, facing.bottom(24, 25, -54), 0.45)] };
  model.doors = [doorOf("tam-bass-unit", "level", state, level), doorOf("tam-bass-unit", "voltage", state, voltage)];
  return model;
}
