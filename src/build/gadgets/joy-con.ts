// The 2017 controls, seen upright. Both shoulder profiles turn around the outer corner.
// The loose pad includes its rail. The rail projects 2.9 mm into the host channel.
import type { DeviceState } from "../../moving.ts";
import { placesOf, plugOf } from "../../moving.ts";
import { roundButton } from "../buttons.ts";
import type { Doored } from "../doors.ts";
import type { Material } from "../kit.ts";
import { seated } from "../placing.ts";
import { atDepth, bar, circle, facing, type Gadget, inset, type Piece, place, type Press, pushed, roundRect, sheet, skin, solid, turned } from "../solid.ts";
import { button, letter, roundCross } from "./controllers.ts";
import { corners } from "./handhelds.ts";
import { fitted } from "./organiser-parts.ts";
import { seam, slats } from "./parts.ts";
import { shoulder } from "./switch-shoulders.ts";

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
      ...button(name, press.travel, mat, 3.75, 1.8, key, { edge: 0.55, seg: 16 }).map((part) =>
        part.is === "solid" ? { ...part, plain: true } : part),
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
    bar(black, 2.5, 86.4, 8.6, 0, place(-side * 17.65, 53, 0), { weight: 0.55, plain: true }),
    bar(black, 0.65, 85.6, 9.4, 0, place(-side * 18.35, 53, 0), fine),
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
    bar("plastic-char", 0.55, 3.6, 2.4, 0, place(-side * 19.1, 90, 0), fine),
  ];
}

function joyCon(side: Side): Gadget {
  const mat = shell(side);
  const left = side < 0;
  // Keep the inner rail edge square while rolling the front and back into
  // the outer grip. Each section has its own corner radii.
  const ring = (z: number, by: number) => {
    const inner = 1.25;
    const top = 19 - Math.max(1.55, by);
    const bottom = 19 - by;
    const outline = corners(-16.5 + by, 16.5 - by, by, 101.5 - Math.max(1.55, by),
      left ? [inner, top, bottom, inner] : [top, inner, inner, bottom], 9)
      .filter(([x], i) => side * x > 0 || (i % 10) % 3 === 0);
    return atDepth(outline, z);
  };
  const back = (x: number, y: number) => facing.back(side * x, y, -6.95);
  return { pieces: [
    solid(mat, skin([ring(-6.95, 3.1), ring(-6.4, 1.45), ring(-4.5, 0), ring(3.4, 0), ring(5.6, 0.45), ring(6.95, 2.2)], 48), place(), {
      weight: 1.4, line: skin([ring(-6.95, 1.5), ring(6.95, 0.8)]),
    }),
    ...controls(side),
    ...shoulder(side, 0, 101.5, mat, black),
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
