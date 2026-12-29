import type { DeviceState } from "../../moving.ts";
import { placesOf, plugOf } from "../../moving.ts";
import { type Doored, doorOf, opens } from "../doors.ts";
import type { Vec3 } from "../kit.ts";
import { type Lay, seated } from "../placing.ts";
import { across, bar, circle, facing, type Gadget, inset, moveAll, type Piece, place, type Point, pushed, roundRect, sheet, skin, solid, turned, wire } from "../solid.ts";
import { facingOut, letter } from "./controllers.ts";
import { corners } from "./handhelds.ts";
import { eased } from "./handhelds-wide.ts";
import { fitted, pen } from "./organiser-parts.ts";
import { body, crossScrew } from "./pocket-parts.ts";
import { display } from "./switch.ts";
import { faceKeys, fine, type Side, sides, smallKey, sync, thumb } from "./wii-u-controls.ts";
import { earphones } from "../bore.ts";

const key = "wii-u-gamepad";
const black = "matte-black";
const gloss = "plastic-gloss";
const front = place(0, 37.64, 0, -87);
const face = (x: number, z: number, h = 0) => front.clone().multiply(place(x, -z, h));

// The face is slightly narrower at the shoulders. The large corner arcs
// sweep into the long edges without a straight bevel across the corners.
const plan = corners(-127.7, 127.7, -66.7, 66.7, [36, 36, 42, 42], 9);
const outline = plan.map(([x, y]): Point => [x * (1 - 0.012 * (1 + y / 66.7)), y]);

function housing(): Piece[] {
  const rim = (insetBy: number, y: number, tilt: number): Vec3[] =>
    inset(outline, insetBy).map(([x, z]) => [x, y - z * tilt, z]);
  const lid = skin([
    rim(0.2, 26, 0.03), rim(0, 27, 0.03), rim(0, 33.5, 0.05),
    rim(0.65, 35.5, 0.0524), rim(2.2, 37, 0.0524), rim(4.6, 37.5, 0.0524),
  ], 67);
  const back = skin([rim(3, 24.8, 0), rim(0.4, 25, 0.02), rim(0, 25.7, 0.03)], 55);
  const bay = roundRect(109.8, 65, 3, 5);
  const lower = body(black, outline, 0, 10.8, { holes: [bay.map(([x, y]): Point => [x, y + 12])], front: 2, steps: 2 },
    facing.bottom(0, 26, 0), fine);
  const ridge = eased([[-65, 17], [-65, 10], [-61, 5], [-52, 3.6], [-31, 3.6], [-25, 5], [-21, 10], [-20, 16]]);
  const rearBar = skin([-107, -105, -95, 95, 105, 107].map(x => across(
    ridge.map(([z, y]): Point => [z + 0.27 * Math.max(0, Math.abs(x) - 95), y + 0.28 * Math.max(0, Math.abs(x) - 95)]), x,
  )), 60);
  const grip = (s: Side) => {
    const contour = corners(-19, 19, -40, 40, [17, 17, 16, 16], 6);
    const run = (r: number, y: number) => inset(contour, r).map(([x, z]): Vec3 => [s * 102 + x, y, 14 + z]);
    return solid(black, skin([run(10, 0), run(7, 0.6), run(4, 2.3), run(1.5, 6), run(0, 11), run(0, 17.5)], 65), place(), fine);
  };
  return [
    solid(gloss, lid, place(), { crease: 70, plain: true, weight: 1.2 }),
    solid(black, back, place(), { ...fine, crease: 60 }),
    lower,
    solid(black, rearBar, place(), { ...fine, crease: 60 }),
    ...sides.map(grip),
    ...sides.flatMap(s => [
      sheet("plastic-char", roundRect(6, 6, 1, 2), facing.bottom(s * 116, 15.1, -17), fine),
      ...[-61, -31].map(x => sheet("plastic-char", roundRect(6, 5, 0.6, 2), facing.bottom(s * x, 3.56, -44), fine)),
    ]),
    ...[-28, 0, 28].map(x => sheet("hole", roundRect(x ? 23 : 9, 5.4, 1.3, 2), facing.bottom(x, 5.1, -25.8).multiply(place(0, 0, 0, 44)), fine)),
  ];
}

function controls(): Piece[] {
  const camera = face(0, -57, 0.1);
  return [
    ...moveAll(front, display(148, 88, 0, 0, 137.25, "plastic-black")),
    sheet("screen-glass", roundRect(137.25, 77.2, 0.4, 1), face(0, 0, 0.74), fine),
    pushed("plastic-char", roundRect(72, 9.2, 4.5, 6), 0.55, 0.22, camera, { weight: 0.45, plain: true }, 1),
    ...[0, -28, 28].map(x => sheet("hole", circle(x === 0 ? 3.2 : 2.5, 16), face(x, -57, 0.68), fine)),
    sheet("steel", circle(2.1, 16), face(0, -57, 0.75), fine),
    sheet("screen-glass", circle(1.58, 14), face(0, -57, 0.82), fine),
    ...sides.flatMap(s => thumb(face(s * 104, -39), s)),
    ...faceKeys(face(-95, -8), face(95, -8), 10.9).map(part => {
      // Keep the four marks inside the moulding through the full rocker travel.
      if (part.is !== "solid" || part.press?.names.length !== 4 || part.mat !== "plastic-white") return part;
      return { ...part, at: part.at.clone().multiply(place(0, 0, -0.14)) };
    }),
    ...smallKey(face(85, 18), "plus", 3.15), ...smallKey(face(85, 31), "minus", 3.15),
    ...smallKey(face(68, 55), "power", 3.35),
    ...smallKey(face(0, 55), "home", 5.2),
    turned("plastic-dove-grey", [[6.4, 0.08], [6, 0.55], [5.4, 0.55], [5.2, 0.1]], face(0, 55).multiply(place(0, 0, 0, 90)), fine, 24),
    pushed(black, roundRect(6.9, 6.9, 1.6, 3), 1.7, 0.4, face(55, 55), { press: { names: ["tv"], travel: 0.7 }, weight: 0.5 }, 1),
    letter("plastic-blue", "TV", 2.7, 0.4, face(55, 55, 1.78), { ...fine, press: { names: ["tv"], travel: 0.7 } }),
    sheet("button-red", circle(0.95, 12), face(42, 55), fine),
    sheet("hole", circle(0.68, 10), face(-15.5, 55), fine),
    ...sides.map(s => sheet("hole", roundRect(5.7, 2.5, 1.2, 3), face(s * 86, 55), fine)),
    sheet("plastic-grey", roundRect(11, 7.2, 1, 2), face(-95, 26), { ...fine, holes: [roundRect(10, 6.2, 0.7, 2)] }),
  ];
}

function shoulder(s: Side): Piece[] {
  const name = s < 0 ? "l" : "r";
  const arc = (x: number) => -66.7 + 0.021 * Math.max(0, x - 89) ** 2;
  const sections = [91, 92, 99, 105, 110, 115, 117, 118].map((x, i): Vec3[] => {
    const end = i === 0 || i === 7;
    const profile: Point[] = [[-6, -3], [0.5, -3], [1.5, -2], [1.5, 3], [0.3, 4], [-6, 4]];
    return profile.map(([z, y]) => [s * x, 27 + y * (end ? 0.78 : 1), arc(x) - z]);
  });
  const shoulder = solid(black, skin(sections, 54), place(), { ...fine });
  const trigger = facing.bottom(s * 104, 5.8, -46).multiply(place(0, 0, 0, 4));
  const press = { names: [`z${name}`], travel: 1 };
  return [
    { ...facingOut(shoulder, facing.back(105 * s, 27, -64)), press: { names: [name], travel: 0.65 } },
    sheet("hole", roundRect(21, 16, 4, 3), trigger, fine),
    pushed(black, roundRect(19.5, 14.7, 3, 3), 5.5, 1.5, trigger, { ...fine, press }, 2),
    letter("plastic-white", `Z${name.toUpperCase()}`, 3.3, 0.42, trigger.clone().multiply(place(0, 0, 5.55, 0, 0, 180)), { ...fine, press }),
  ];
}

export function gamePen(): Gadget {
  const stylus = pen(91, 2.5, 12, black, "plastic-char", 9);
  return { pieces: [...stylus.pieces, bar(black, 5.5, 11, 3, 0.85, place(0, 86, 2.3), { plain: true }, 1)] };
}

export function gameDoor(): Gadget {
  const profile = roundRect(109.2, 64.6, 2.5, 4);
  return { pieces: [
    body(black, profile, 0, 1.9, { front: 0.45, steps: 1 }, facing.bottom(0, 1.9, 0), { plain: true }),
    ...sides.flatMap(s => [
      ...crossScrew(facing.bottom(s * 32, 0, 28), 1.55),
      bar(black, 6, 1.9, 3, 0.4, place(s * 22, 2.2, -32.7), fine, 1),
    ]),
    sheet("plastic-charcoal", roundRect(34, 42, 1.3, 2), facing.bottom(0, 0, 0), fine),
    bar("rubber", 40, 1, 34, 0.35, place(0, 2.4, 0), fine, 1),
  ] };
}

export function gameCell(): Gadget {
  const profile: Point[] = [[-28, -29], [17, -29], [17, -26], [21, -26], [21, -14], [27, -14], [27, 1], [21, 1], [21, 29], [-28, 29]];
  const paths = [-1, 0, 1].map((s): Vec3[] => [[27, 4, 6 + s], [33, 4, 7 + s], [39 + s, 4, 4], [41 + s, 4, -4], [40 + s, 4, -12]]);
  return { pieces: [
    body("plastic-grey", profile, 0, 9, { front: 0.55, back: 0.5, steps: 1 }, facing.top(0, 0, 0), { plain: true }),
    sheet("plastic-black", roundRect(42, 52, 1.5, 3), facing.bottom(-3, 0, 0), fine),
    ...paths.map((path, i) => wire((["wire-red", "plastic-white", "plastic-black"] as const)[i], path, 0.46, fine, 10, 6)),
    bar("plastic-black", 9, 6.2, 8, 0.4, place(40, 4, -16), { plain: true }, 1),
    ...[-2.5, 0, 2.5].map(x => bar("gold", 1.2, 2.5, 1.5, 0, place(40 + x, 4, -20.5), fine)),
  ] };
}

function edges(): Piece[] {
  const top = (x: number, y: number) => facing.back(x, y, -66.7);
  const foot = (x: number, y: number) => facing.front(x, y, 66.7);
  return [
    ...sides.flatMap(shoulder),
    sheet("hole", roundRect(20, 5.4, 1.5, 3), top(58, 26), fine),
    sheet("hole", roundRect(12, 14, 2, 2), top(0, 22), fine),
    sheet("hole", circle(3.25, 18), top(-45, 26), fine),
    sheet("steel", circle(2.45, 15), top(-45, 26), { ...fine, lift: 0.12 }),
    earphones(sheet("hole", circle(1.85, 15), top(-45, 26), { ...fine, lift: 0.18 })),
    ...chargeSocket(top(-60, 26)),
    sheet("hole", circle(3.25, 16), facing.back(82, 13.8, -65.1), fine),
    sheet("hole", roundRect(7, 15, 3.4, 4), facing.bottom(82, 3.45, -50), fine),
    sheet("hole", roundRect(21, 6, 1.6, 2), foot(0, 25), fine),
    ...[-8, -6, -4, -2, 0, 2, 4, 6, 8].map(x => bar("steel", 0.8, 1.6, 0.35, 0, place(x, 25, 66.9), fine)),
    ...sides.flatMap(s => [
      sheet("gold", roundRect(6, 5, 0.5, 2), foot(s * 16, 25), fine),
      sheet("hole", roundRect(20, 7, 2.5, 2), foot(s * 37, 24), fine),
    ]),
    ...sync(19, 16.6, 52),
    ...sides.map(s => sheet("hole", roundRect(24, 6, 1.2, 2), facing.bottom(s * 37, 15, 57), fine)),
    sheet("hole", roundRect(110, 65.5, 2, 4), facing.bottom(0, 15.1, 12), { ...fine, holes: [roundRect(106, 61, 2, 3)] }),
    bar("pcb-black", 106, 1.2, 62, 0.5, place(0, 25.6, 12), fine, 1),
    bar("plastic-char", 12, 7.5, 10, 0.3, place(40, 22.2, -12), fine, 1),
    ...[-2.5, 0, 2.5].map(x => bar("gold", 1, 1.5, 1.5, 0, place(40 + x, 20.8, -8), fine)),
  ];
}

export function chargeSocket(at: ReturnType<typeof place>): Piece[] {
  return [
    sheet("hole", roundRect(12.6, 6.5, 1.2, 2), at, fine),
    sheet("steel", roundRect(9.4, 4.5, 0.65, 2), at, { ...fine, lift: 0.15 }),
    sheet("hole", roundRect(8.4, 3.7, 0.5, 2), at, { ...fine, lift: 0.22 }),
    ...sides.map(s => sheet("gold", roundRect(1.4, 1, 0.25, 1), at.clone().multiply(place(s * 2.2, 0)), { ...fine, lift: 0.27 })),
  ];
}

export function gamePad(_lay?: Lay, state?: DeviceState): Doored {
  const model: Doored = { pieces: [...housing(), ...controls(), ...edges()] };
  const volume = [pushed(black, roundRect(6, 3.6, 0.7, 2), 1.1, 0.3, facing.back(52, 26, -66.7), fine, 1)];
  if (opens(state, "volume")) model.doors = [doorOf(key, "volume", state, { pieces: volume })];
  else model.pieces = [...model.pieces, ...volume];
  for (const [name, make] of [["pen", gamePen], ["battery", gameCell], ["door", gameDoor]] as const) {
    const slot = placesOf(key)[name];
    const plug = plugOf(slot.takes[0]);
    if (plug) fitted(model, seated(slot, plug), make(), name, state, key);
  }
  if (model.doors) model.doors = model.doors.map(door => ({ ...door, behind: true }));
  return model;
}
