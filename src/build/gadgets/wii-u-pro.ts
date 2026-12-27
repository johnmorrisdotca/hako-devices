import type { DeviceState } from "../../moving.ts";
import { placesOf, plugOf } from "../../moving.ts";
import type { Doored } from "../doors.ts";
import type { Vec3 } from "../kit.ts";
import { type Lay, seated } from "../placing.ts";
import { swell } from "../shell.ts";
import { bar, circle, facing, type Gadget, type Piece, place, type Point, roundRect, sheet, skin, solid, surface, } from "../solid.ts";
import { chain, cut, mended, outlineOf, posts, type Ring, type Shell, within, worked } from "./controller-shell.ts";
import { facingOut, letter } from "./controllers.ts";
import { usb } from "./dualshock-controls.ts";
import { ease } from "./handhelds-wide.ts";
import { fitted } from "./organiser-parts.ts";
import { body, crossScrew } from "./pocket-parts.ts";
import { faceKeys, fine, type Side, sides, smallKey, sync, thumb } from "./wii-u-controls.ts";

const key = "wii-u-pro-controller";
// Hand-set tangents of the face, from the centre of the far lip around
// the right grip. The centre of the near lip is set well back from the tips.
const half = posts([
  [0, -44.5, 0], [27, -48, -13], [43, -52.2, 0], [58, -48, 32],
  [68, -33, 70], [78.5, 11, 81], [80.5, 34, 90], [77, 46, 129],
  [68, 52.2, 180], [56, 47, 222], [39, 25, 228], [23, 17, 192], [0, 15.5, 180],
], 4.7, 12);
const plan = [...half, ...half.slice(1, -1).reverse().map(({ at, way }) => ({
  at: [-at[0], at[1]] as Point, way: [-way[0], way[1]] as Point,
}))];
const distance = within(outlineOf(plan));
const rings: Ring[] = [[0, 0, 1], [0.65, 0.08, 1], [3, 0.31, 1], [7, 0.6, 1], [12, 0.9, 1]];
const grip = (x: number, z: number) => ease((Math.abs(x) - 29) / 28) * ease((z + 29) / 72);
const middle = (x: number, z: number) => 26 - 14 * grip(x, z);
const face = (x: number, z: number) => 36 - 16 * grip(x, z) - 1.5 * ease((Math.abs(x) - 52) / 25);
const top: Shell = (x, z) => middle(x, z) + (face(x, z) - middle(x, z)) * swell(distance(x, z), 7 + 5 * grip(x, z));
const rear: Shell = (x, z) => {
  const shoulder = ease((Math.abs(x) - 27) / 15) * ease((-z - 19) / 20);
  const base = 15 - 15 * grip(x, z) - 7 * shoulder;
  if (Math.abs(x) <= 27 && z >= -34 && z <= 11) return 15;
  return middle(x, z) - (middle(x, z) - base) * swell(distance(x, z), 11);
};
const above = (x: number, z: number) => facing.top(x, top(x, z), z);

// The case is split at the joint, with the back cut down to the floor
// of the battery recess. The cover has its own screw and two locating tabs.
function shell(): Piece[] {
  const tool = worked(plan);
  const shapes = tool.flat(rings, 7);
  const seam = (x: number, z: number) => middle(x, z) + 0.22 * swell(distance(x, z), 2);
  tool.lift(shapes, top, 1);
  tool.lift(shapes, seam, -1);
  const face = tool.done();
  const cuts: Point[] = [];
  const [left, rest] = cut(shapes, 0, -22, cuts);
  const [centre, right] = cut(rest, 0, 22, cuts);
  const [far, other] = cut(centre, 1, -24, cuts);
  const [bay, near] = cut(other, 1, 11, cuts);
  const floor = () => 26.2;
  const outside = mended([...left, ...right, ...far, ...near], cuts);
  tool.lift(outside, rear, -1);
  tool.lift(bay, floor, -1);
  for (const s of sides) {
    const x = s * 22;
    tool.wall(chain(outside, 0, x, -24, 11), rear, chain(bay, 0, x, -24, 11), floor, [-s, 0]);
  }
  for (const z of [-24, 11]) {
    tool.wall(chain(outside, 1, z, -22, 22), rear, chain(bay, 1, z, -22, 22), floor, [0, z > 0 ? -1 : 1]);
  }
  const lower = tool.done();
  const rim = (offset: number): Vec3[] => plan.map(({ at: [x, z], way: [u, v] }) =>
    [x - u * 0.07, middle(x, z) + offset, z - v * 0.07]);
  const joint = surface([rim(0.25), rim(-0.25)]);
  const line = tool.flat(rings, 7);
  tool.lift(line, top, 1);
  tool.lift(line, rear, -1);
  return [
    solid("plastic-gloss", face, place(), { ...fine, crease: 180 }),
    solid("matt-black", lower, place(), { ...fine, crease: 180 }),
    solid("hole", joint, place(), fine),
    solid("plastic-black", tool.done(), place(), { only: "drawing", crease: 180, weight: 1.2, plain: true }),
    ...sides.flatMap(s => [[60, 3], [70, 36]].map(([x, z]) =>
      sheet("hole", circle(2.45, 16), facing.bottom(x * s, rear(x, z) - 0.9, z), fine))),
    ...usb(facing.back(0, 26, -44.5), false),
    sheet("hole", roundRect(52, 46, 7.5, 5), facing.bottom(0, 14.97, -11), {
      ...fine, holes: [roundRect(44, 35, 2, 2).map(([x, y]): Point => [x, y + 4.5])],
    }),
    ...[-10, -3.3, 3.3, 10].map(x =>
      sheet("plastic-blue", roundRect(1.7, 1.8, 0.26, 1), facing.top(x, 35.7, 10.7).multiply(place(0, 0, 0, 38)), fine)),
    sheet("plastic-charcoal", roundRect(1.6, 1.1, 0.3, 1), facing.top(0, 34.15, -42.3).multiply(place(0, 0, 0, -45)), fine),
  ];
}

export function proDoor(): Gadget {
  const at = facing.bottom(0, 1.6, 0);
  const holes = [circle(2.5, 16, 10, -19), circle(1.25, 10, -10, -19)];
  return { pieces: [
    body("matte-black", roundRect(51.6, 45.6, 7.2, 5), 0, 1.6, { holes, front: 0.35, steps: 1 }, at, { plain: true }),
    ...crossScrew(facing.bottom(0, 0, -19), 1.65),
    sheet("plastic-charcoal", roundRect(30, 26, 1.75, 3), facing.bottom(0, 0, -1.5), fine),
    ...sides.map(s => bar("matte-black", 5, 1.2, 3.5, 0.25, place(s * 10, 1.2, 22.8), fine, 1)),
  ] };
}

export function proCell(): Gadget {
  return { pieces: [
    bar("plastic-black", 42, 8.5, 34, 0.7, place(0, 4.25, 0), { plain: true }, 1),
    sheet("plastic-charcoal", roundRect(39, 31, 1, 2), facing.bottom(0, 0, 0), fine),
    ...[-4, 0, 4].map(z => bar("gold", 0.4, 3.2, 2.1, 0, place(20.95, 4.2, z), fine)),
  ] };
}

function compartment(): Piece[] {
  return [
    bar("plastic-char", 43, 9, 3, 0.3, place(0, 21.5, -24), fine, 1),
    ...sync(10, 15.3, -30),
    sheet("hole", circle(1.3, 12), facing.bottom(-10, 15, -30), fine),
    ...sides.flatMap(s => [
      ...crossScrew(facing.bottom(s * 16, 15, -30), 1.3),
      ...crossScrew(facing.bottom(s * 16, 23, 10.6), 1.3),
    ]),
    bar("pcb-black", 44, 0.5, 35, 0.2, place(0, 26, -6), fine, 1),
    ...[-10, -6, -2].map(z => bar("gold", 1.3, 3.5, 2.3, 0, place(21.6, 23.6, z), fine)),
  ];
}

// A broad curved shoulder above a narrow trigger which curls back
// into a recess in the underside. Both press along the front-to-back axis.
function shoulder(side: Side): Piece[] {
  const name = side < 0 ? "l" : "r";
  const arc = (x: number) => -52.2 + 0.017 * (x - 43) ** 2;
  const lip = [28, 29, 33, 39, 44, 49, 54, 57, 58].map((x, i): Vec3[] => {
    const end = i === 0 || i === 8;
    const r = end ? 1.1 : 2.7;
    const contour: Point[] = [[-6, 3.2], [r - 0.8, 3.2], [r, 2.3], [r, -2.7], [r - 0.8, -3.5], [-6, -3.5]];
    return contour.map(([v, h]) => [x * side, 27 + h * (end ? 0.78 : 1), arc(x) - v]);
  });
  const cap = solid("matte-black", skin(lip, 55), place(), {
    plain: true, weight: 0.55, line: skin([lip[0], lip[3], lip[6], lip[8]]),
  });
  const trigger = [38, 39, 43, 47, 48].map((x, i): Vec3[] => {
    const end = i === 0 || i === 4;
    const section: Point[] = [[-4, 4], [2, 4], [3, 3], [3, -2], [0, -6], [-8, -8], [-14, -7.6], [-15, -4]];
    return section.map(([v, h]) => [x * side, 17 + h * (end ? 0.8 : 1), arc(x) - v * (end ? 0.8 : 1)]);
  });
  const lower = solid("matte-black", skin(trigger, 65), place(), { ...fine, crease: 80 });
  const rearMark = facing.bottom(side * 43, 8.9, -43).multiply(place(0, 0, 0, -8, 0, 180));
  return [
    { ...facingOut(cap, facing.back(side * 43, 27, -50)), press: { names: [name], travel: 0.8 } },
    { ...facingOut(lower, facing.back(side * 43, 17, -50)), press: { names: [`z${name}`], travel: 1.15 } },
    letter("plastic-white", `Z${name.toUpperCase()}`, 3, 0.38, rearMark, { ...fine, press: { names: [`z${name}`], travel: 1.15 } }),
    letter("plastic-white", name.toUpperCase(), 3.2, 0.4, facing.back(side * 43, 27, -54.9), { ...fine, press: { names: [name], travel: 0.8 } }),
  ];
}

export function wiiPro(_lay?: Lay, state?: DeviceState): Doored {
  const model: Doored = { pieces: [
    ...shell(), ...compartment(), ...sides.flatMap(shoulder),
    ...sides.flatMap(s => thumb(above(s * 45, -28), s)),
    ...faceKeys(above(-29, -5), above(29, -5), 11.3),
    ...smallKey(above(-13, -21), "minus"),
    ...smallKey(above(0, -21), "home"),
    ...smallKey(above(13, -21), "plus"),
    ...smallKey(above(0, -5), "power"),
  ] };
  for (const [name, make] of [["battery", proCell], ["door", proDoor]] as const) {
    const slot = placesOf(key)[name];
    const plug = plugOf(slot.takes[0]);
    if (plug) fitted(model, seated(slot, plug), make(), name, state, key);
  }
  if (model.doors) model.doors = model.doors.map(door => ({ ...door, behind: true }));
  return model;
}
