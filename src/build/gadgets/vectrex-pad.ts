import { filleted } from "../forms.ts";
import type { Material } from "../kit.ts";
import { across, circle, facing, type Piece, place, type Point, type Press, roundRect, sheet, skin, solid, stud, turned } from "../solid.ts";
import { button, letter } from "./controllers.ts";
import { layer } from "./flat-shell.ts";
import { seam, slats } from "./parts.ts";

// The face and the U cut in it are followed by hand on Evan-Amos's
// front views. Its slim bottom plate continues beneath the two rails.
const half = 95.25;
const near = 31.75;
const slope = 5.2;
const body = "console-night";
const deck = place(0, 20.65, 0, -90 + slope);
const mesh = { weight: 0, only: "mesh" } as const;
const onFace = (x: number, y: number, h = 0) => deck.clone().multiply(place(x, y, h));

function casing(): Piece[] {
  const side = (back: number) => filleted([
    [back, 5.5], [near, 5.5], [near, 17.8, 5], [back, 20.65 - 0.091 * back, 1],
  ], 3);
  const plan = roundRect(190.5, 63.5, 3.4, 2);
  const cut = roundRect(187, 63.5, 2.2, 2);
  const inset = roundRect(181, 54.8, 3.6, 3);
  const shell = (x: number, back: number) => across(side(back), x);
  const mouth = filleted([[-9, 27.4], [-9, 24], [-8, 21, 2], [-5, 18, 2], [0, 16.7, 4], [5, 18, 2], [8, 21, 2], [9, 24], [9, 27.4]], 3);
  const field: Point[] = [...inset.slice(0, 4), ...mouth.reverse(), ...inset.slice(4)];
  const plate = facing.top(0, 1.1, 0);
  const bottom = facing.bottom(0, 1.1, 0);
  return [
    solid(body, layer(plan, 0, 2, [], [0.7, 0.3]), plate, mesh),
    solid("case-matte", layer(cut, 0, 2.5), facing.top(0, 3, 0), mesh),
    solid(body, skin([
      shell(-half, -near), shell(-9, -near), shell(-9, -21),
      shell(-6, -18.5), shell(0, -16.7), shell(6, -18.5),
      shell(9, -21), shell(9, -near), shell(half, -near),
    ], 48), place(), {
      weight: 0.95, plain: true,
      line: skin([-half, half].map((x) => across([[-near, 1], [near, 1], [near, 15], [28, 18], [-near, 23.6]], x))),
    }),
    sheet("case-matte", field, deck, { weight: 0.55, plain: true }),
    // The lower face of the storage catch and the pads on which it rests.
    ...[-1, 1].flatMap((s) => [
      ...[-24, 21].map((z) => stud("rubber", 3.5, 1.1, 0, facing.bottom(s * 85.5, 1.1, z), { weight: 0.4, plain: true }, 8)),
      seam([[-30, 0], [30, 0]], 0.5, (s > 0 ? facing.right : facing.left)(s * half, 3.1, 0), mesh),
    ]),
    sheet("hole", roundRect(18, 3.5, 0.5, 2), facing.bottom(0, 1.1, -29.9), mesh),
    sheet("case-matte", roundRect(176, 17.5, 1, 2), facing.bottom(0, 1.1, 4), { weight: 0.4, lift: 0.1 }),
    slats("console-mist", 2, 3.5, 3.4, 109, 0, bottom.clone().multiply(place(32, 6.5, 0.12, 0, 0, 90)), { weight: 0 }),
    // The channel for the strain relief is open to the far edge.
    sheet("hole", roundRect(14, 14, 1, 2), facing.back(0, 12.6, -16.7), mesh),
    turned("rubber", [[4.5, 0], [4.5, 4], [3.6, 5], [3.6, 8], [2.6, 11]], place(0, 12, -26), { weight: 0.4, plain: true }, 10, 6),
  ];
}

function stick(): Piece[] {
  const at = onFace(-49, 0, -0.3);
  const press: Press = { names: ["up", "down", "left", "right"], travel: 6.5, tilt: 0.33 };
  const upright = at.clone().multiply(place(0, 0, 0, 90));
  return [
    // A circular, bevelled collar rather than the octagonal gate of the
    // later pads. The whole metal handle pivots about the centre of its foot.
    turned("plastic-gloss", [[15.7, 0], [15.7, 2.3], [15.2, 2.8], [10.6, 2.8], [7.8, 0]], upright, { weight: 0.65, plain: true }, 20, 12),
    sheet("hole", circle(7.8, 16), at, { weight: 0.45, lift: 0.15, plain: true }),
    turned("plastic-black", [[6.1, 0], [5, 1.8], [3.1, 2.4]], upright, { ...mesh, press }, 10, 8),
    turned("steel", [[2.4, 0], [3.3, 4], [4.1, 16.6], [3.2, 17.9], [0.1, 18]], upright, { weight: 0.65, plain: true, press }, 14, 8),
  ];
}

function keys(): Piece[] {
  // The markings are our own plain digits. Neither the maker's plate
  // nor the words along the two bands are reproduced.
  const ink: Material = "visor-silver";
  return [
    slats(ink, 2, 1.9, 1.7, 180, 0, onFace(0, -12.5, 0.14).multiply(place(0, 0, 0, 0, 0, 90)), { weight: 0, tint: true }),
    slats(ink, 2, 1.9, 1.7, 28, 0, onFace(76, 16, 0.14).multiply(place(0, 0, 0, 0, 0, 90)), { weight: 0, tint: true }),
    ...[-6, 17, 40, 63].flatMap((x, i): Piece[] => {
      const name = String(i + 1);
      const at = onFace(x, 0);
      return [
        stud("plastic-gloss", 8.8, 1.15, 0, at, mesh, 12),
        ...button(name, 1.5, "plastic-gloss", 7.5, 3.15, at.clone().multiply(place(0, 0, 0.7)), { seg: 12, edge: 0.85, dome: 0.6 }).map((piece) => ({
          ...piece, weight: 0.6, plain: true, group: "buttons", line: sheet("plastic-gloss", circle(7.5, 12), place(0, 0, 3.15)).mesh,
        })),
        letter("plastic-white", name, 5.5, 1, onFace(x, -14.1, 0.32), mesh),
      ];
    }),
  ];
}

export function panel(): Piece[] {
  return [...casing(), ...stick(), ...keys()];
}
