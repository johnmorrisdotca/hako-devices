import type { DeviceState } from "../../moving.ts";
import { doorOf, type Doored, type Making, opens } from "../doors.ts";
import { filleted } from "../forms.ts";
import type { Material } from "../kit.ts";
import {
  atDepth,
  bar,
  circle,
  dots,
  facing,
  inset,
  type Piece,
  place,
  type Point,
  pushed,
  roundRect,
  sheet,
  skin,
  solid,
} from "../solid.ts";
import { button, facingOut, letter, roundCross } from "./controllers.ts";
import { layer, plate } from "./flat-shell.ts";
import { faceKeys, stick } from "./joy-con.ts";
import { slats } from "./parts.ts";

const key = "nintendo-switch-2";
const body = "joy-graphite";
const trim = "matte-black";
const fine = { weight: 0, only: "mesh" } as const;
const unlined = { ...fine, only: "mesh" as const };
const sides = [-1, 1] as const;
type Side = (typeof sides)[number];
const frame = plate(-100.4, 1.4, 100.4, 114.6, 2.3, 2);
const edge = roundRect(200.8, 13.9, 2.2, 2);

function panel(model: Doored, name: string, state: DeviceState | undefined, pieces: Piece[]) {
  if (opens(state, name)) {
    const door = doorOf(key, name, state, { pieces });
    if (state?.pressed) door.pressed = state.pressed;
    model.doors = [...(model.doors ?? []), door];
  } else {
    model.pieces = [...model.pieces, ...pieces];
  }
}

function screen(): Piece[] {
  const glass = plate(-98.4, 3, 98.4, 112.8, 3, 3);
  const speakers = sides.map((s) => plate(s * 76 - 7, 4.15, s * 76 + 7, 5.25, 0.52, 3));
  return [
    solid(body, layer(frame, 2.15, 6.1, [], [0, 0.52]), place(), { weight: 1.3, plain: true }),
    solid(body, layer(inset(frame, 0.52), 6.1, 6.95, [glass], [0, 0.65]), place(), { weight: 0.7, plain: true }),
    solid("bezel", layer(inset(glass, 0.16), 6.1, 6.95, speakers, [0, 0.3]), place(), { weight: 0.7 }),
    sheet("black-glass", roundRect(174.8, 98.3, 0.65, 2), facing.front(0, 58, 6.95), { weight: 0.55, lift: 0.015 }),
    ...speakers.map((shape) => sheet("hole", shape, facing.front(0, 0, 6.1), fine)),
  ];
}

function stand(model: Doored, state?: DeviceState) {
  const u = (by: number) => filleted([
    [-94 + by, 4 + by, 7], [94 - by, 4 + by, 7], [94 - by, 55 - by, 1.5],
    [83 + by, 55 - by, 1.5], [83 + by, 15 - by, 5], [-83 - by, 15 - by, 5],
    [-83 - by, 55 - by, 1.5], [-94 + by, 55 - by, 1.5],
  ], 3);
  const well = u(0);
  const foot = u(0.42);
  const back = facing.back(0, 0, -4.9);
  model.pieces = [
    ...model.pieces,
    solid(body, layer(frame, -4.9, -2.15), place(), fine),
    solid(body, layer(frame, -6.95, -4.9, [well], [1.3, 0]), place(), { weight: 0.9, plain: true }),
    sheet("hole", well, back, { weight: 0.45, lift: 0.04 }),
    ...sides.flatMap((s) => [
      bar("plastic-black", 9.7, 4.8, 0.6, 0.3, place(s * 88.5, 52.6, -4.9), fine, 1),
      ...[8, 106].map((y) => sheet("hole", circle(1.25, 12), facing.back(s * 97, y, -6.95), fine)),
    ]),
    sheet("hole", roundRect(13, 3.2, 1.5, 3), facing.back(0, 10, -4.9), { ...fine, lift: 0.1 }),
  ];
  panel(model, "stand", state, [
    solid("plastic-charcoal", layer(foot, -6.95, -5.1, [], [0.55, 0.35]), place(), { weight: 0.9, plain: true }),
    ...sides.map((s) => bar(trim, 8.5, 2.5, 1.7, 0.6, place(s * 88.5, 54, -6), fine, 1)),
  ]);
}

function usb(at: ReturnType<typeof place>): Piece[] {
  const socket = roundRect(9.5, 3.7, 1.8, 3);
  return [
    solid("alu-dark", layer(socket, -1.3, 0.1, [inset(socket, 0.45)], [0, 0.16]), at, { weight: 0.5 }),
    sheet("hole", inset(socket, 0.45), at.clone().multiply(place(0, 0, -1.2)), fine),
    bar("plastic-black", 6.6, 0.9, 1.1, 0.35, at.clone().multiply(place(0, 0, -0.7)), unlined, 1),
    slats("gold", 8, 0.69, 0.24, 0.5, 0, at.clone().multiply(place(0, 0, -0.25)), unlined),
  ];
}

function sockets(model: Doored, state?: DeviceState) {
  const top = (x: number, z = 0) => facing.top(x, 116, z);
  const vent = roundRect(16.2, 5.2, 2.55, 3);
  const vents = [-18, -0.6, 16.8];
  const lid = roundRect(27, 10.3, 1.9, 3);
  const slot = roundRect(22.2, 4.1, 0.7, 2);
  const holes = [
    ...vents.map((x) => vent.map(([u, v]): Point => [u + x, v])),
    circle(2.2, 11, -81),
    plate(-71.2, -2.1, -55.2, 2.1, 2, 4),
    circle(1.3, 12, -38),
    circle(1.45, 12, -28.4),
    plate(31.7, -2.2, 42.3, 2.2, 2.1, 3),
    circle(2.6, 14, 50),
    inset(lid, -0.35).map(([u, v]): Point => [70 + u, v]),
    plate(88.5, -1.25, 89.5, 1.25, 0.46, 2),
  ];
  const reader = [
    ...frame.slice(0, 8),
    [81.2, 114.6], [81.2, 83.5], [58.8, 83.5], [58.8, 114.6],
    ...frame.slice(8),
  ] as const;
  model.pieces = [
    ...model.pieces,
    solid(body, layer(reader, -2.15, 2.15), place(), fine),
    solid(body, layer(edge, 0, 1.4, holes, [0, 0.85]), facing.top(0, 114.6, 0), { weight: 0.75, plain: true }),
    sheet("hole", inset(edge, 1.1), facing.top(0, 114.6, 0), { ...fine, holes: [plate(58.8, -2.1, 81.2, 2.1, 0.4, 2)] }),
    solid(body, layer(edge, 0, 1.4, [roundRect(10.2, 4.4, 2, 3)], [0, 0.85]), facing.bottom(0, 1.4, 0), { weight: 0.6, plain: true }),
    ...button("power", 0.42, trim, 1.88, 1.75, facing.top(-81, 114.6, 0), { edge: 0.42, seg: 10 }),
    ...sides.map((s) => pushed(trim, roundRect(7.45, 3.5, 1.45, 3), 1.65, 0.45, facing.top(-63.2 + s * 3.85, 114.6, 0), {
      weight: 0.5,
      press: { names: [s < 0 ? "volume-down" : "volume-up"], travel: 0.4 },
    }, 1)),
    ...vents.map((x) => slats("plastic-grey", 14, 1.05, 0.25, 4.2, 0, facing.top(x, 115.3, 0), { ...unlined, cut: (u) => Math.abs(u) > 6 ? 0.6 : 0 })),
    ...usb(top(37)),
    solid("plastic-black", layer(circle(2.45, 14), -1.3, 0.05, [circle(1.82, 11)], [0, 0.3]), top(50), { weight: 0.5 }),
    sheet("hole", circle(1.82, 11), facing.top(50, 114.65, 0), { weight: 0.4 }),
    ...[-38, -28.4].flatMap((x) => {
      const at = facing.top(x, 115.1, 0);
      return [
        pushed("plug-grey", circle(1.08, 12), 0.42, 0.2, at, { weight: 0.4 }, 1),
        sheet("hole", roundCross(1.6, 0.35, 0.12, 1), at.clone().multiply(place(0, 0, 0.42)), unlined),
      ];
    }),
    solid("plastic-black", layer(inset(lid, -0.32), -1.4, -0.88, [slot], [0, 0.25]), top(70), { weight: 0.5 }),
    solid("alu-dark", layer(inset(slot, -0.6), -1.04, -0.78, [slot], [0, 0.1]), top(70), fine),
    sheet("hole", slot, facing.top(70, 83.5, 0), fine),
    sheet("hole", roundRect(22.2, 31, 0.4, 1), facing.front(70, 99, -2.15), fine),
    sheet("hole", roundRect(22.2, 31, 0.4, 1), facing.back(70, 99, 2.15), fine),
    slats("gold", 10, 1.6, 0.65, 2.3, 0, facing.front(70, 85.5, -2.14), unlined),
    sheet("hole", slot, facing.top(70, 114.9, 0), { only: "drawing", weight: 0.45 }),
    ...usb(facing.bottom(0, 0, 0)),
  ];
  panel(model, "card", state, [
    pushed(body, lid, 0.9, 0.39, facing.top(70, 115.1, 0), { weight: 0.7, plain: true }, 1),
    bar(body, 20, 1.1, 1, 0.35, place(70, 115.5, -5.1), fine, 1),
  ]);
}

function shoulders(side: Side, x: number): Piece[] {
  const name = side < 0 ? "l" : "r";
  const arc = (r: number, z: number, end: number, sweep: number) => [
    [side * end, 97 + r, z],
    ...Array.from({ length: 8 }, (_, i) => {
      const a = (sweep * i) / 7;
      return [side * (r * Math.sin(a) - 1.4), 97 + r * Math.cos(a), z];
    }),
  ] as [number, number, number][];
  const band = (z: number, r: number, end: number, sweep: number) => [
    ...arc(r, z, end, sweep),
    ...arc(14.8, z, end, sweep).reverse(),
  ];
  const bumper = (z: number, r: number) => band(z, r, -11.8, 1.22);
  const trigger = (z: number, r: number, end: number) => band(z, r, end, 1.18);
  const front = solid(trim, skin([
    bumper(1.05, 18.4), bumper(1.65, 19), bumper(5.25, 19), bumper(5.9, 18.35),
  ], 24), place(x, 0, 0), { weight: 0.7, plain: true });
  const rear = solid(trim, skin([
    trigger(-12.5, 15.5, -7), trigger(-12, 16.8, -8), trigger(-10, 18.6, -10),
    trigger(-7, 19, -11.8), trigger(-1.1, 19, -11.8), trigger(-0.5, 18.4, -11.8),
  ], 26), place(x, 0, 0), { weight: 0.65, plain: true });
  return [
    { ...facingOut(front, facing.top(x, 109, 3)), press: { names: [name], travel: 0.65 } },
    { ...facingOut(rear, facing.top(x, 109, -6)), press: { names: [`z${name}`], travel: 0.85 } },
    letter("pad-grey", name.toUpperCase(), 2.6, 0.35, facing.top(x, 116, 3.4), { ...unlined, press: { names: [name], travel: 0.65 } }),
    letter("pad-grey", `Z${name.toUpperCase()}`, 2.5, 0.35, facing.top(x, 116, -5), { ...unlined, press: { names: [`z${name}`], travel: 0.85 } }),
  ];
}

function controller(side: Side): Piece[] {
  const left = side < 0;
  const x = side * 118.35;
  const accent: Material = left ? "joy-ice" : "joy-coral";
  const front = (u: number, y: number, z = 6.95) => facing.front(x + side * u, y, z);
  const edge = left ? facing.right : facing.left;
  const sideFace = (y: number) => edge(side * 101.6, y, 0);
  const small = left ? roundRect(6.4, 2.1, 0.65, 2) : roundCross(6.4, 2.1, 0.35, 2);
  const extra = left ? roundRect(6.4, 6.4, 0.9, 2) : circle(3.6, 11);
  const padY = left ? 55 : 86;
  const stickY = left ? 85 : 52;
  const plan = left
    ? plate(-17.65, 0, 16.75, 111.4, [2.4, 2.4, 14.4, 19], 3)
    : plate(-16.75, 0, 17.65, 111.4, [19, 14.4, 2.4, 2.4], 3);
  const rim = (z: number, by: number) => atDepth(inset(plan, by), z);
  const holes = [
    circle(9.5, 12, 0, stickY),
    ...[[0, 7.7], [-8, 0], [0, -7.7], [8, 0]].map(([u, v]) => circle(4.15, 10, u, padY + v)),
    inset(small, -0.38).map(([u, v]): Point => [u - 10.5 * side, v + 101]),
    inset(extra, -0.45).map(([u, v]): Point => [u - 6 * side, v + 32]),
    ...(left ? [] : [circle(3.9, 11, -6, 21)]),
  ];
  const at = place(x, 0, 0);
  const stickAt = front(0, stickY);
  const smallAt = front(-10.5, 101);
  const extraAt = front(-6, 32);
  return [
    solid(body, skin([rim(-6.95, 2.1), rim(-6.45, 0.85), rim(-5.2, 0), rim(4.6, 0), rim(6.1, 0.65)], 30), at, {
      weight: 1.4,
      line: skin([rim(-6.95, 1.5), rim(6.1, 0.65)]),
    }),
    solid(body, layer(inset(plan, 0.65), 6.1, 6.95, holes, [0, 0.55]), at, { weight: 0.55, plain: true }),
    sheet("hole", inset(plan, 1.3), facing.front(x, 0, 6.1), fine),
    solid(accent, layer(circle(9.45, 12), -0.76, 0.08, [circle(8.18, 12)], [0, 0.3]), stickAt, fine),
    ...stick(stickAt, side, "rubber", 9.4, trim),
    ...faceKeys(front(0, padY), side, trim, "pad-grey"),
    pushed(trim, small, 1.45, 0.38, smallAt, { weight: 0.55, press: { names: [left ? "minus" : "plus"], travel: 0.65 } }, 1),
    ...(left ? [
      pushed(trim, extra, 1.45, 0.42, extraAt, { weight: 0.55, press: { names: ["capture"], travel: 0.6 } }, 1),
      sheet("pad-grey", circle(2.1, 11), front(-6, 32, 8.4), { ...fine, press: { names: ["capture"], travel: 0.6 } }),
    ] : [
      ...button("home", 0.6, trim, 3.6, 1.5, extraAt, { edge: 0.42, seg: 10 }),
      ...button("c", 0.6, trim, 3.45, 1.5, front(-6, 21), { edge: 0.42, seg: 10 }),
      letter("pad-grey", "C", 3.1, 0.4, front(-6, 21, 8.45), { ...fine, press: { names: ["c"], travel: 0.6 } }),
    ]),
    ...shoulders(side, x),
    ...button(left ? "left-release" : "right-release", 0.85, trim, 2.6, 1.5, facing.back(x - side * 10, 101, -6.95), { edge: 0.55, seg: 10 }),
    solid(accent, layer(plate(-3.9, 8, 3.9, 104, 3.8, 4), 0, 0.7, [
      ...[32, 81].map((y) => plate(-2.4, y - 6.8, 2.4, y + 6.8, 1.9, 2)),
      plate(-1.7, 52.4, 1.7, 71.6, 1.5, 3),
    ], [0, 0.31]), sideFace(0), { weight: 0.6, plain: true }),
    ...[32, 81].map((y, i) => pushed(trim, roundRect(4.2, 13, 1.7, 2), 0.85, 0.35, sideFace(y), {
      ...fine,
      press: { names: [`${left ? "left" : "right"}-${i ? "sl" : "sr"}`], travel: 0.45 },
    }, 1)),
    dots("hole", 0.6, [[[-1.8, 0], [-0.6, 0], [0.6, 0], [1.8, 0]]], sideFace(48).multiply(place(0, 0, 0.7)), { only: "mesh", seg: 8 }),
    sheet("black-glass", roundRect(3.4, 19.2, 1.5, 3), sideFace(62), fine),
  ];
}

function handheld(_lay?: Parameters<Making>[0], state?: DeviceState): Doored {
  const model: Doored = { pieces: screen() };
  stand(model, state);
  sockets(model, state);
  for (const side of sides) {
    const name = side < 0 ? "controller-1" : "controller-2";
    const face = side < 0 ? facing.left : facing.right;
    const mount = face(side * 100.4, 0, 0);
    model.pieces = [
      ...model.pieces,
      sheet("hole", plate(-4.7, 8, 4.7, 106, 4.6, 4), mount, { weight: 0.5 }),
      ...[30, 83].map((y) => bar("plug-grey", 0.6, 15, 4.8, 0.3, place(side * 100.52, y, 0), unlined, 1)),
      slats("gold", 10, 1.25, 0.54, 2.4, 0, mount.clone().multiply(place(0, 62, 0.1, 0, 0, 90)), unlined),
    ];
    panel(model, name, state, controller(side));
  }
  return model;
}

export const SWITCH_2: Record<string, Making> = { [key]: handheld };
