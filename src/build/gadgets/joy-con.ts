// The 2017 controls, seen upright. Both shoulder profiles turn around the outer corner.
// The loose pad includes its rail. The rail projects 2.9 mm into the host channel.
import type { DeviceState } from "../../moving.ts";
import { placesOf, plugOf } from "../../moving.ts";
import { roundButton } from "../buttons.ts";
import type { Doored } from "../doors.ts";
import type { Material, Vec3 } from "../kit.ts";
import { seated } from "../placing.ts";
import { atDepth, bar, circle, facing, type Gadget, inset, type Piece, place, type Point, type Press, pushed, roundRect, sheet, skin, solid, turned } from "../solid.ts";
import { button, facingOut, letter, roundCross } from "./controllers.ts";
import { corners } from "./handhelds.ts";
import { fitted } from "./organiser-parts.ts";
import { seam, slats } from "./parts.ts";

type Side = -1 | 1;
type Frame = ReturnType<typeof place>;
const fine = { only: "mesh", weight: 0 } as const;
const black = "matte-black";
const shell = (side: Side) => side < 0 ? "joy-blue" : "joy-red";

export function stick(at: Frame, side: Side, mat: Material = "rubber", high = 9, boot: Material = mat): Piece[] {
  const name = side < 0 ? "l" : "r";
  const press: Press = { names: [`${name}-up`, `${name}-down`, `${name}-left`, `${name}-right`, `${name}3`], travel: 1.9, click: 0.8 };
  const upright = at.clone().multiply(place(0, 0, 0, 90));
  const cap = at.clone().multiply(place(0, 0, high - 3.6));
  return [
    // A lip, the well and the boot through which the stick tilts.
    turned(black, [[8.2, 0], [8, 0.45], [7.5, 0.45], [7.2, 0]], upright, fine, 22),
    sheet("hole", circle(7.6, 22), at, { weight: 0.6, lift: 0.09 }),
    // The cap comes first among the moving pieces so the arms use its radius.
    solid(mat, roundButton(7.55, 3.6, { edge: 1.1, dome: -0.55, seg: 18 }), cap, {
      weight: 0.8, press, line: skin([atDepth(circle(7.55, 16), 0), atDepth(circle(7.55, 16), 3.6)]),
    }),
    sheet(mat, circle(7.55, 18), cap.clone().multiply(place(0, 0, 0, 180)), { ...fine, press, lift: 0 }),
    turned(boot, [[5.8, -0.45], [5.6, 0.8], [4.3, 2.4], [2.9, 3.5], [2.9, high - 3.4]], upright, { ...fine, press }, 16),
    turned(mat, [[6.6, -0.16], [6.2, 0], [5.8, -0.03], [5.5, -0.22]], upright.clone().multiply(place(0, high, 0)), { ...fine, press }, 20),
    ...[0, 90, 180, 270].map((angle) => seam([[5.5, 0], [6.55, 0]], 0.32,
      at.clone().multiply(place(0, 0, high - 0.03, 0, 0, angle)), { ...fine, press, mat: "hole" })),
  ];
}

export function faceKeys(at: Frame, side: Side, mat: Material = black, ink: Material = "plastic-white"): Piece[] {
  const names = side < 0 ? ["up", "left", "down", "right"] : ["x", "y", "b", "a"];
  return names.flatMap((name, i) => {
    const key = at.clone().multiply(place([0, -8, 0, 8][i], [7.7, 0, -7.7, 0][i]));
    const press = { names: [name], travel: 0.75 };
    const mark = key.clone().multiply(place(0, 0, 1.85));
    return [
      ...button(name, press.travel, mat, 3.75, 1.8, key, { edge: 0.55, seg: 16 }),
      side < 0
        ? sheet("hole", [[-1.3, -1], [1.3, -1], [0, 1.35]], mark.multiply(place(0, 0, 0, 0, 0, i * 90)), { ...fine, press })
        : letter(ink, name.toUpperCase(), 3.25, 0.44, mark, { ...fine, press }),
    ];
  });
}

function controls(side: Side): Piece[] {
  const face = (x: number, y: number) => facing.front(x * side, y, 6.95);
  const left = side < 0;
  const key = left ? roundRect(5.5, 1.7, 0.35, 2) : roundCross(5.5, 1.8, 0.24, 1);
  const small = face(-11.2, 92.5);
  const extra = face(-5.6, 28.3);
  return [
    ...stick(face(0, left ? 76.4 : 48.2), side),
    ...faceKeys(face(0, left ? 48.2 : 78.4), side),
    sheet("hole", inset(key, -0.3), small, fine),
    pushed(black, key, 1.45, 0.28, small, { weight: 0.5, press: { names: [left ? "minus" : "plus"], travel: 0.6 } }, 1),
    ...(left ? [
      sheet("hole", roundRect(6.7, 6.7, 0.7, 2), extra, fine),
      pushed(black, roundRect(6, 6, 0.6, 2), 1.1, 0.28, extra, { weight: 0.55, press: { names: ["capture"], travel: 0.55 } }, 1),
      sheet("plastic-char", circle(2.1, 14), extra.clone().multiply(place(0, 0, 1.1)), { ...fine, press: { names: ["capture"], travel: 0.55 } }),
    ] : [
      sheet("plastic-dove-grey", circle(4.35, 18), extra, { weight: 0.45 }),
      ...button("home", 0.6, black, 3.4, 1.3, extra, { edge: 0.4, seg: 14 }),
    ]),
  ];
}

function rail(side: Side): Piece[] {
  const mat = shell(side);
  const sideFace = side < 0 ? facing.right : facing.left;
  const face = (y: number, out = 0) => sideFace(-side * (18.7 + out), y, 0);
  const tag = side < 0 ? "left" : "right";
  return [
    bar(black, 2.5, 86.4, 8.6, 0.35, place(-side * 17.65, 53, 0), fine, 1),
    bar(black, 0.65, 85.6, 9.4, 0.15, place(-side * 18.35, 53, 0), fine, 1),
    ...[33, 74.5].flatMap((y, i) => {
      const name = (i === 0) === (side < 0) ? "sr" : "sl";
      const press = { names: [`${tag}-${name}`], travel: 0.4 };
      return [
        sheet("hole", roundRect(4.4, 9.1, 1.4, 2), face(y), fine),
        pushed(mat, roundRect(3.6, 8.3, 1.3, 2), 0.55, 0.2, face(y), { ...fine, press }, 1),
        letter(black, name.toUpperCase(), 1.85, 0.27, face(y, 0.56).multiply(place(0, 0, 0, 0, 0, side * 90)), { ...fine, press }),
      ];
    }),
    ...button(`${tag}-sync`, 0.22, "plastic-char", 1.35, 0.7, face(44.6), { gap: 0.65, edge: 0.2, seg: 12 }).map((p) => ({ ...p, ...fine })),
    ...[51, 55, 59, 63].map((y) => sheet("hole", roundRect(1.3, 1.3, 0.2, 1), face(y), fine)),
    sheet("hole", roundRect(7.6, 15.6, 0.5, 1), face(18), fine),
    ...[14, 18, 22].map((y) => sheet("plastic-char", [[-2, 1.2], [2, 1.2], [0, -1.2]], face(y, 0.1), fine)),
    slats("gold", 10, 0.75, 0.36, 1.4, 0, facing.bottom(-side * 17.7, 9.8, 0).multiply(place(0, 0, 0, 0, 0, 90)), fine),
    bar("plastic-char", 0.55, 3.6, 2.4, 0.1, place(-side * 19.1, 90, 0), fine, 1),
  ];
}

/** A shoulder key following the top corner and a deeper, swept trigger behind it. */
export function shoulder(side: Side, x: number, y: number, mat: Material = black, broad = false): Piece[] {
  const edge: Point[] = Array.from({ length: 8 }, (_, i) => {
    const angle = 0.04 + i * 0.16;
    return [side * (19 * Math.sin(angle) - 2.5), 19 * Math.cos(angle) - 19];
  });
  const lip: Point[] = [...edge, ...edge.slice().reverse().map(([u, v]): Point => [u * 0.73, v - 4.8])];
  if (side > 0) lip.reverse();
  const key = side < 0 ? "l" : "r";
  const at = place(x, y, 0);
  const bumper = pushed(mat, lip, 6.8, 0.8, place(x, y + 0.5, -1.1), { weight: 0.55, plain: true }, 2);
  const back = (z: number, by: number) => atDepth(inset(lip, by), z);
  const trigger = solid(mat, skin([back(-12.45, broad ? 0.35 : 1.2), back(-11.7, broad ? -0.45 : 0.35), back(-7.2, -0.6), back(-4.1, 0.55)], 40), at, {
    weight: 0.6, only: "mesh",
  });
  return [
    { ...facingOut(bumper, facing.top(x, y, 2.4)), press: { names: [key], travel: 0.55 } },
    { ...facingOut(trigger, facing.top(x, y, -9)), press: { names: [`z${key}`], travel: 0.65 } },
  ];
}

function joyCon(side: Side): Gadget {
  const mat = shell(side);
  const outline = corners(-16.5, 16.5, 0, 101.5, side < 0 ? [1, 19, 19, 1] : [19, 1, 1, 19], 6);
  const ring = (z: number, by: number): Vec3[] => atDepth(inset(outline, ([x, y]) => {
    const shoulder = y > 91 && side * x > -2.5 ? 1.4 : 0;
    return shoulder + by * (side * x < -11 ? 0.24 : 1);
  }), z);
  const back = (x: number, y: number) => facing.back(side * x, y, -6.95);
  const left = side < 0;
  // The rear shoulder swells out behind the trigger and narrows towards the rail.
  const wing = corners(-11, 11, 0, 22, [9, 7, 9, 10], 5);
  const hood = (z: number, by: number) => {
    const points = inset(wing, by).map(([x, y]): Point => [side * x, y - 0.18 * x]);
    return atDepth(side < 0 ? points.reverse() : points, z);
  };
  return { pieces: [
    solid(mat, skin([ring(-6.95, 4.5), ring(-6.4, 2), ring(-5, 0.65), ring(-2.4, 0), ring(3.4, 0), ring(5.6, 0.55), ring(6.95, 2.5)], 48), place(), {
      weight: 1.4, line: skin([ring(-6.95, 2), ring(5.2, 0), ring(6.95, 1.5)]),
    }),
    solid(mat, skin([hood(-11.9, 3.8), hood(-11.3, 2.4), hood(-9.5, 1.1), hood(-6.4, 0)], 50), place(side * 4.6, 78, 0), { weight: 0.6, only: "mesh" }),
    ...controls(side),
    ...shoulder(side, 0, 101.5),
    ...rail(side),
    ...button(left ? "left-release" : "right-release", 0.75, black, 2.15, 1.25, back(-12, 92), { seg: 14, edge: 0.45 }).map((p) => ({ ...p, ...fine })),
    ...[[-13, 98], [11, 84], [10.5, 14], [-11, 4]].map(([x, y]) => sheet("hole", circle(1.2, 10), back(x, y), fine)),
    ...(left ? [] : [
      sheet("black-glass", roundRect(18.6, 8.6, 2.3, 3), facing.bottom(-5, 0, 0), { weight: 0.5 }),
      sheet("plastic-char", circle(2.5, 14), facing.bottom(-6.4, 0, 0), { ...fine, lift: 0.15 }),
    ]),
  ] };
}

export const leftJoyCon = () => joyCon(-1);
export const rightJoyCon = () => joyCon(1);

export function attachControls(host: string, model: Doored, state?: DeviceState): Doored {
  for (const [slot, make] of [["controller-1", leftJoyCon], ["controller-2", rightJoyCon]] as const) {
    const rail = placesOf(host)[slot];
    const plug = plugOf(rail.takes[0]);
    if (!plug) throw new Error(`No plug for ${rail.takes[0]}`);
    fitted(model, seated(rail, plug), make(), slot, state);
  }
  return model;
}
