import { filleted } from "../forms.ts";
import type { Material, Vec3 } from "../kit.ts";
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
const deck = place(0, 20.2, 0, -90 + slope);
const mesh = { weight: 0, only: "mesh" } as const;
const onFace = (x: number, y: number, h = 0) => deck.clone().multiply(place(x, y, h));

function casing(): Piece[] {
  const side = filleted([
    [-near, 2.2, 1], [near, 2.2, 1], [near, 17.8, 5], [-near, 23.6, 3.5],
  ], 4);
  const plan = roundRect(190.5, 63.5, 3.4, 3);
  const cut = roundRect(188.5, 63.5, 2.2, 3);
  const inset = roundRect(181, 54.8, 3.6, 4);
  const edge = (x: number): Vec3[] => across(side, x);
  const mouth = filleted([[-9, 32], [-9, 25], [-8, 21, 2], [-5, 18, 2], [0, 16.7, 4], [5, 18, 2], [8, 21, 2], [9, 25], [9, 32]], 3);
  const field: Point[] = [...inset.slice(0, 5), ...mouth.slice(1, -1).reverse(), ...inset.slice(5)];
  const plate = facing.top(0, 1.1, 0);
  const bottom = facing.bottom(0, 1.1, 0);
  return [
    solid(body, layer(plan, 0, 2, [], [0.7, 0.3]), plate, { weight: 0.8 }),
    solid("case-matte", layer(cut, 0, 2.5), facing.top(0, 3, 0), mesh),
    solid(body, skin([edge(-half), edge(half)], 48), place(), { weight: 1.3 }),
    sheet("console-ash", field, deck, { weight: 0.55 }),
    // The lower face of the storage catch and the pads on which it rests.
    ...[-1, 1].flatMap((s) => [
      ...[-24, 21].map((z) => stud("rubber", 3.5, 1.1, 0.2, facing.bottom(s * 85.5, 1.1, z), { weight: 0.4 }, 10)),
      seam([[-30, 0], [30, 0]], 0.5, (s > 0 ? facing.right : facing.left)(s * half, 3.1, 0), mesh),
    ]),
    sheet("hole", roundRect(18, 3.5, 0.5, 2), facing.bottom(0, 1.1, -29.9), mesh),
    sheet("case-matte", roundRect(176, 17.5, 1, 2), facing.bottom(0, 1.1, 4), { ...mesh, lift: 0.1 }),
    slats("console-mist", 2, 3.5, 3.4, 109, 0, bottom.clone().multiply(place(32, 6.5, 0.12, 0, 0, 90)), mesh),
    // The channel for the strain relief is open to the far edge.
    sheet("hole", roundRect(17, 17, 1, 2), facing.back(0, 14, -near), mesh),
    sheet("hole", circle(8.4, 24), onFace(0, 25, 0.12), { ...mesh, lift: 0.06 }),
    turned("rubber", [[4.5, 0], [4.5, 4], [3.6, 5], [3.6, 8], [2.6, 11]], place(0, 12, -26), { weight: 0.4, plain: true }, 12, 8),
  ];
}

function stick(): Piece[] {
  const at = onFace(-49, 0);
  const press: Press = { names: ["up", "down", "left", "right"], travel: 6.5, tilt: 0.33 };
  const upright = at.clone().multiply(place(0, 0, 0, 90));
  return [
    // A circular, bevelled collar rather than the octagonal gate of the
    // later pads. The whole metal handle pivots about the centre of its foot.
    turned("plastic-gloss", [[15.7, 0], [15.7, 2.3], [15.2, 2.8], [10.6, 2.8], [7.8, 0]], upright, { weight: 0.65 }, 28, 14),
    sheet("hole", circle(7.8, 20), at, { weight: 0.45, lift: 0.15 }),
    turned("plastic-black", [[6.1, 0], [5, 1.8], [3.1, 2.4]], upright, { ...mesh, press }, 16, 8),
    turned("steel", [[2.4, 0], [2.4, 3], [3.3, 4], [4.1, 16.6], [4, 17.4], [3.2, 17.9], [0, 18]], upright, { weight: 0.65, plain: true, press }, 18, 10),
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
        stud("plastic-gloss", 8.8, 1.15, 0.35, at, { weight: 0.4, plain: true }, 16),
        ...button(name, 1.5, "plastic-gloss", 7.5, 3.15, at.clone().multiply(place(0, 0, 0.7)), { seg: 16, edge: 0.85, dome: 0.6 }),
        letter("plastic-white", name, 5.5, 1, onFace(x, -14.1, 0.32), mesh),
      ];
    }),
  ];
}

export function panel(): Piece[] {
  return [...casing(), ...stick(), ...keys()];
}
