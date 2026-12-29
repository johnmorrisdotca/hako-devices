// The original LCD tablet. The back rim has a recess for the stand, the top
// a separate reader and a flexible cover. The console rails sit inside its width.
import { type DeviceState, openingsOf, placesOf } from "../../moving.ts";
import { doorOf, type Doored, opens } from "../doors.ts";
import type { Material } from "../kit.ts";
import type { Lay } from "../placing.ts";
import { atDepth, bar, circle, dots, facing, grid, inset, type Piece, place, pushed, roundRect, sheet, skin, solid, stud } from "../solid.ts";
import { layer } from "./flat-shell.ts";
import { roundCross } from "./controllers.ts";
import { corners } from "./handhelds.ts";
import { attachControls } from "./joy-con.ts";
import { slats } from "./parts.ts";
import { earphones } from "../bore.ts";

const tablet = "nintendo-switch";
const fine = { weight: 0, only: "mesh" } as const;
const body = "plastic-char";
const trim = "matte-black";

export function display(width: number, height: number, y: number, z: number, screen: number, surround?: Material): Piece[] {
  const face = facing.front(0, y, z);
  const h = screen * 9 / 16;
  const glass = roundRect(width, height, 3.5, 5);
  return [
    sheet("hole", inset(glass, -0.35), face, fine),
    pushed(surround ?? "bezel", glass, 0.55, 0.18, face, { weight: 0.8 }, 1),
    ...(surround ? [sheet("bezel", roundRect(screen + 2.6, h + 2.6, 0.7, 2), facing.front(0, y, z + 0.55), { weight: 0.4 })] : []),
    sheet("switch-lcd", roundRect(screen, h, 0.45, 1), facing.front(0, y, z + 0.55), { weight: 0.6, lift: surround ? 0.09 : 0.04 }),
    ...(surround ? [] : [-1, 1].map((s) => sheet("hole", roundRect(8, 1.75, 0.85, 3), facing.front(s * (width / 2 - 15.6), y - height / 2 + 1.2, z + 0.55), { weight: 0.35, lift: 0.09 }))),
  ];
}

export function ports(y: number, x: number, mat: Material, jackX = x + 2.2, screws = [20, 13]): Piece[] {
  const top = (u: number, z = 0) => facing.top(u, y, z);
  const jack = top(jackX, -0.8);
  const usb = facing.bottom(0, 0, 0);
  return [
    sheet("hole", circle(2.9, 18), top(-x - 7), fine),
    stud(mat, 2.5, 0.55, 0.25, top(-x - 7), { weight: 0.6, press: { names: ["power"], travel: 0.35 } }, 14),
    sheet("hole", roundRect(16, 5.1, 2.4, 3), top(-x + 6), fine),
    ...[-1, 1].map((s) => pushed(mat, roundRect(7.4, 4.2, 1.6, 2), 0.5, 0.22, top(-x + 6 + s * 3.8), {
      weight: 0.5, press: { names: [s < 0 ? "volume-down" : "volume-up"], travel: 0.35 },
    }, 1)),
    sheet(trim, circle(3.15, 18), jack, { weight: 0.45 }),
    earphones(sheet("hole", circle(1.9, 16), jack, { ...fine, lift: 0.12 })),
    sheet("steel", roundRect(9.4, 3.55, 1.7, 4), usb, { weight: 0.5 }),
    sheet("hole", roundRect(8.4, 2.65, 1.3, 3), usb, { ...fine, lift: 0.12 }),
    sheet("plastic-black", roundRect(6.4, 0.85, 0.35, 2), usb, { ...fine, lift: 0.18 }),
    slats("gold", 10, 0.5, 0.2, 0.5, 0, usb, { ...fine, lift: 0.24 }),
    ...[-1, 1].flatMap((s) => screws.map((d, i) =>
      sheet("hole", circle(i ? 1.2 : 1.9, i ? 12 : 14), facing.bottom(s * d, 0, 0), i ? fine : { weight: 0.35 }))),
  ];
}

export function reader(model: Doored, key: string, mat: Material, state?: DeviceState): void {
  const [x, y] = openingsOf(key).card.hinge.at;
  const top = (z: number, h = y) => facing.top(x, h, z);
  const slot = roundRect(22.1, 4, 0.65, 2);
  const rim = roundRect(25.2, 9.4, 1.8, 3);
  const cap = pushed(mat, roundRect(24.2, 8.6, 1.6, 3), 0.74, 0.3, top(-1, y - 0.26), { weight: 0.65, plain: true }, 2);
  const cover = [
    cap,
    bar(mat, 9, 0.65, 1.3, 0.2, place(x, y + 0.1, 3.5), fine, 1),
    bar(mat, 21, 1.1, 1.1, 0.3, place(x, y - 0.15, -5.45), fine, 1),
  ];
  model.pieces = [...model.pieces,
    solid("hole", layer(rim, -0.5, 0, [slot.map(([u, v]) => [u, v - 1])]), top(-1, y + 0.01), fine),
    sheet("steel", roundRect(23, 5.1, 0.7, 2), top(0, y + 0.02), { ...fine, lift: 0.02, holes: [slot] }),
    sheet(state?.with?.card === "nintendo-switch-game-card" ? "console-slate" : "hole", slot, top(0, y - 0.1), { weight: 0.45, only: "drawing" }),
    sheet("hole", roundRect(10, 1.7, 0.7, 2), top(3.9, y - 0.05), fine),
    bar("hole", 22.3, 0.5, 4.1, 0, place(x, y - 31.95, 0), fine),
    ...[-7.2, -3.7, -0.6, 2.7, 6.3].flatMap((u) => [-0.65, 0.65].map((v) =>
      bar("contact-gold", 0.55, 1.4, 0.55, 0, place(x + u + v, y - 30.8, -1.9), fine))),
  ];
  if (opens(state, "card")) model.doors = [...(model.doors ?? []), doorOf(key, "card", state, { pieces: cover })];
  else model.pieces = [...model.pieces, ...cover];
}

export function channels(x: number, h: number): Piece[] {
  return [-1, 1].flatMap((s) => {
    const side = s > 0 ? facing.right : facing.left;
    const face = (y: number) => side(s * (x - 2.5), y, 0);
    return [
      bar(trim, 0.8, h - 9, 9.6, 0, place(s * (x - 2.9), h / 2 + 1, 0), fine),
      ...[-1, 1].map((z) => bar(trim, 3.6, h - 9, 1.15, 0, place(s * (x - 1.8), h / 2 + 1, z * 5.35), fine)),
      bar(trim, 3.6, 8.8, 9.3, 0, place(s * (x - 1.8), 5.1, 0), fine),
      ...[15, 35, 49, 62, 92].flatMap((y) => [
        sheet("hole", circle(1.95, 10), face(y), fine),
        sheet("plastic-mid-grey", circle(1.5, 10), face(y), { ...fine, lift: 0.12 }),
        ...[0, 90].map((angle) => sheet("hole", roundRect(1.7, 0.44, 0), face(y).multiply(place(0, 0, 0, 0, 0, angle)), { ...fine, lift: 0.18 })),
      ]),
      ...[23, 70].flatMap((y) => [
        sheet("hole", roundRect(3.9, 7.2, 0.3, 1), face(y), fine),
        sheet("plastic-grey", roundRect(2.2, 3.6, 0.2, 1), face(y - 1.35), { ...fine, lift: 0.12 }),
      ]),
      slats("gold", 10, 0.75, 0.35, 1.35, 0, facing.top(s * (x - 1.6), 9.55, 0).multiply(place(0, 0, 0, 0, 0, 90)), fine),
    ];
  });
}

function shell(): Piece[] {
  const [x, y] = placesOf(tablet).card.at;
  const outline = corners(-83.6, 83.6, 0, 101.5, [2.4, 2.4, 2.4, 2.4], 4);
  const cut = [...outline.slice(0, 5), [x + 11.2, 101.5], [x + 11.2, y - 31.5], [x - 11.2, y - 31.5], [x - 11.2, 101.5], ...outline.slice(5)] as const;
  const front = (z: number, by: number) => atDepth(inset(outline, by), z);
  const [sd] = placesOf(tablet)["microsd-card"].at;
  const socket = [...outline.slice(0, 15), [sd - 6.1, 0], [sd - 6.1, 17.1], [sd + 6.1, 17.1], [sd + 6.1, 0], ...outline.slice(15)] as const;
  const well = corners(53.7, 74.3, 0.6, 51.5, [2.2, 2.2, 0.2, 0.2], 3);
  return [
    solid(body, skin([front(2.05, 0), front(3.8, 0), front(5.5, 0.55), front(6.5, 2.2)], 42), place(), {
      weight: 1.5, line: skin([front(2, 0), front(6.5, 1.2)]),
    }),
    solid(body, layer(cut, -2.1, 2.05), place(), { weight: 0.6, only: "mesh" }),
    solid(body, layer(socket, -4.5, -2.1), place(), fine),
    solid(body, layer(outline, -6.5, -4.5, [well], [0.45, 0]), place(), { weight: 0.65, plain: true, line: skin([front(-6.5, 0.45), front(2, 0)]) }),
    bar(trim, 22.5, 31.5, 0.6, 0, place(x, y - 15.75, -2.4), fine),
    ...channels(86.5, 101.5),
    ...display(162, 96.5, 50.75, 6.5, 137.25),
    sheet("plastic-grey", circle(1.65, 14), facing.front(-34, 3.6, 7.05), fine),
    ...ports(101.5, 43.5, trim),
    ...Array.from({ length: 5 }, (_, i) => {
      const at = facing.top(0.5 + i * 8.1, 101.5, -0.8);
      return [
        sheet("hole", roundRect(7.3, 5.3, i === 0 || i === 4 ? 2 : 0.85, 2), at, { weight: 0.4 }),
        slats("plastic-grey", 6, 1, 0.24, 4.4, 0, at, { ...fine, lift: 0.12 }),
      ];
    }).flat(),
    sheet("hole", circle(1.2, 12), facing.top(-8.2, 101.5, 0), fine),
    ...[-1, 1].flatMap((s) => {
      const at = facing.back(s * 24, 8.4, -6.5);
      return [
        sheet("hole", roundRect(37, 4.3, 2, 3), at, fine),
        dots("plastic-grey", 0.38, grid(22, 2, 1.6, 1.4, { stagger: true }), at.clone().multiply(place(0, 0, 0.12)), { seg: 5, only: "mesh" }),
        ...[6, 96].map((u) => sheet("hole", circle(1.4, 12), facing.back(s * 78, u, -6.5), fine)),
      ];
    }),
    sheet("hole", roundRect(8, 6, 0.5, 2), facing.back(0, 3.5, -6.5), fine),
    sheet("plastic-light-grey", roundRect(35.4, 3.6, 0.5, 1), facing.bottom(-63, 0, 0), fine),
  ];
}

export function nintendoSwitch(_lay?: Lay, state?: DeviceState): Doored {
  const model: Doored = { pieces: shell() };
  const back = (y: number, z: number) => facing.back(64, y, z);
  const [x, y, z] = placesOf(tablet)["microsd-card"].at;
  const slot = facing.bottom(x, 9.4, z);
  const foot = [
    pushed("case-dusk", roundRect(19.9, 50.5, 1.85, 4), 1.55, 0.48, back(25.85, -5.05), { weight: 0.7 }, 2),
    bar(trim, 18.6, 2.4, 2.1, 0.55, place(64, 1.45, -5.45), fine, 1),
  ];
  model.pieces = [...model.pieces,
    // Leave the lower edge open for the card's thumb lip. The mouth is
    // above the exposed part of the label, with its contacts facing down.
    sheet("hole", [[-10, 51], [-10, 0.6], [-6.1, 0.6], [-6.1, 17.1], [6.1, 17.1], [6.1, 0.6], [10, 0.6], [10, 51]], back(0, -4.5), fine),
    bar(trim, 17, 3.7, 2.3, 0, place(64, 49, -3.5), fine),
    sheet("hole", roundRect(12.1, 8.8, 0.3, 2), back(5, -2.1), fine),
    bar(trim, 12.3, 7.8, 0.5, 0, place(x, 13.3, -4.5), fine),
    bar(trim, 12.3, 0.8, 2.5, 0, place(x, 16.8, z), fine),
    sheet("plastic-mid-grey", roundRect(12, 2.4, 0.6, 2), slot, { ...fine, holes: [roundRect(11.5, 1.45, 0.4, 1)] }),
    sheet("hole", roundRect(11.4, 1.4, 0.35, 2), facing.bottom(x, 16.35, z), fine),
    sheet("plastic-grey", circle(1.5, 12), back(4.7, -2.1), { ...fine, lift: 0.12 }),
    sheet("hole", roundCross(1.4, 0.38, 0), back(4.7, -2.1), { ...fine, lift: 0.18 }),
    slats("gold", 8, 1.15, 0.5, 0.45, 0, facing.bottom(x, y + 10.8, z + 0.9), fine),
  ];
  if (opens(state, "stand")) model.doors = [doorOf(tablet, "stand", state, { pieces: foot })];
  else model.pieces = [...model.pieces, ...foot];
  reader(model, tablet, trim, state);
  return attachControls(tablet, model, state);
}
