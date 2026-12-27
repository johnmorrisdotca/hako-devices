import { lathe, type Vec3 } from "../kit.ts";
import { circle, facing, type Piece, place, type Point, type Press, roundRect, sheet, skin, solid, turned } from "../solid.ts";
import { strokes } from "./calculator-parts.ts";
import { facingOut } from "./controllers.ts";
import { layer } from "./flat-shell.ts";
import { STROKES } from "./letters.ts";
import { seam, slats } from "./parts.ts";

// The face and the U cut in it are followed by hand on Evan-Amos's
// front views. Its slim bottom plate continues beneath the two rails.
const half = 95.25;
const near = 31.75;
const slope = 5.2;
const angle = slope * Math.PI / 180;
const lip = 1.65;
const radius = 3.25;
const body = "console-night";
const deck = place(0, 20.65, 0, -90 + slope);
const mesh = { weight: 0, only: "mesh" } as const;
const onFace = (x: number, y: number, h = 0) => deck.clone().multiply(place(x, y, h));

// The same cut runs through the back wall, the roll of the lip and the
// inset face. The lower plate forms the floor under the relief.
function outline(width: number, depth: number, corner: number, steps = 3): Point[] {
  const rim = roundRect(width, depth, corner, steps);
  const mouth = circle(9, 16, 0, 25.7).slice(8).reverse();
  return [...rim.slice(0, steps + 1), [9, depth / 2], ...mouth, [-9, 25.7], [-9, depth / 2], ...rim.slice(steps + 1)];
}

function casing(): Piece[] {
  const plan = roundRect(190.5, 63.5, 3.4, 2);
  const cut = roundRect(187, 63.5, 2.2, 1);
  const field = outline(181, 54.8, 3.6);
  const floor = outline(2 * half, 2 * near, 3.4).map(([x, y]): Vec3 => [x, 5.5, -y]);
  const roll = [0, 30, 60, 90].map((degrees) => {
    const a = degrees * Math.PI / 180;
    const inset = radius * (1 - Math.cos(a));
    const rise = lip - radius * (1 - Math.sin(a));
    return outline(2 * (half - inset), 2 * (near - inset), 3.4 - inset).map(([x, y]): Vec3 =>
      [x, 20.65 + y * Math.tan(angle) + rise / Math.cos(angle), -y]);
  });
  const edge = (h: number, ring = field) => ring.map(([x, y]): Vec3 =>
    [x, 20.65 + y * Math.sin(angle) + h * Math.cos(angle), -y * Math.cos(angle) + h * Math.sin(angle)]);
  const plate = facing.top(0, 1.1, 0);
  const bottom = facing.bottom(0, 1.1, 0);
  const lower = outline(2 * half, 2 * near, 3.4).map(([x, y]): Vec3 => [x, 1, -y]);
  const upper = outline(2 * half - 2, 2 * near - 2, 2.4);
  return [
    solid(body, layer(plan, 0, 2, [], [0.7, 0]), plate, mesh),
    solid("case-matte", layer(cut, 0, 2.5), facing.top(0, 3, 0), mesh),
    solid(body, skin([floor, ...roll, edge(lip), edge(0)], 50, [true, false]), place(), {
      weight: 0.95, plain: true,
      line: skin([lower, edge(0, upper)]),
    }),
    sheet("case-matte", field, deck, { weight: 0.55, plain: true, lift: 0 }),
    // The lower face of the storage catch and the pads on which it rests.
    ...[-1, 1].flatMap((s) => [
      ...[-24, 21].map((z) => solid("rubber", lathe([[0, 0], [3.5, 0], [3.5, 1.1]], 8), place(s * 85.5, 0, z), { weight: 0.4, plain: true })),
      seam([[-30, 0], [30, 0]], 0.5, (s > 0 ? facing.right : facing.left)(s * half, 3.1, 0), mesh),
    ]),
    sheet("hole", roundRect(18, 3.5, 0.5, 2), facing.bottom(0, 1.1, -29.9), mesh),
    sheet("case-matte", roundRect(176, 17.5, 1, 2), facing.bottom(0, 1.1, 4), { weight: 0.4, lift: 0.1 }),
    slats("ink-1", 2, 3.5, 3.4, 109, 0, bottom.clone().multiply(place(32, 6.5, 0.12, 0, 0, 90)), { weight: 0, colour: "#68838a", tint: true }),
    // The channel for the strain relief is open to the far edge.
    sheet("hole", roundRect(14, 14, 1, 2), facing.back(0, 12.6, -16.7), mesh),
    solid("rubber", lathe([[4.5, 0], [4.5, 4], [3.6, 5], [3.6, 16], [2.6, 19], [0, 19]], 12), place(0, 6, -26), {
      weight: 0.5, plain: true, line: lathe([[3.6, 16.5], [3.6, 18], [2.6, 19], [0, 19]], 10),
    }),
  ];
}

function stick(): Piece[] {
  const at = onFace(-49, 0, -0.3);
  const press: Press = { names: ["up", "down", "left", "right"], travel: 6.5, tilt: 0.33 };
  const upright = at.clone().multiply(place(0, 0, 0, 90));
  return [
    // A circular, bevelled collar rather than the octagonal gate of the
    // later pads. The whole metal handle pivots about the centre of its foot.
    solid("plastic-gloss", lathe([[15.7, 0], [15.7, 2.3], [15.2, 2.8], [10.6, 2.8], [7.8, 0]], 24), upright, {
      weight: 0.65, plain: true, line: lathe([[15.7, 0], [15.7, 2.8], [10.6, 2.8], [7.8, 0]], 20),
    }),
    sheet("hole", circle(7.8, 12), at, { weight: 0.45, lift: 0.15, plain: true }),
    facingOut(solid("plastic-black", lathe([[6.1, 0], [5, 1.8], [3.1, 2.4], [0, 2.4]], 10), upright, { ...mesh, press }), at),
    facingOut(turned("steel", [[2.4, 0], [3.3, 4], [4.1, 16.6], [3.2, 17.9], [0.1, 18]], upright, { weight: 0.65, plain: true, press }, 14, 8), at),
  ];
}

function keys(): Piece[] {
  // The markings are our own plain digits. Neither the maker's plate
  // nor the words along the two bands are reproduced.
  const bands = { weight: 0, tint: true, colour: "#82a5ab" };
  return [
    slats("ink-2", 2, 1.9, 1.7, 180, 0, onFace(0, -12.5, 0.14).multiply(place(0, 0, 0, 0, 0, 90)), bands),
    slats("ink-2", 2, 1.9, 1.7, 28, 0, onFace(76, 16, 0.14).multiply(place(0, 0, 0, 0, 0, 90)), bands),
    ...[-6, 17, 40, 63].flatMap((x, i): Piece[] => {
      const name = String(i + 1);
      const at = onFace(x, 0);
      const cap = lathe([[7.5, 0], [7.5, 2.3], [7.15, 3], [6.6, 3.15], [3.3, 3.6], [0, 3.75]], 16).rotateX(Math.PI / 2);
      const digit = STROKES[name].map((line) => line.map(([u, v]): Point => [5.5 * u, 5.5 * v]));
      return [
        solid("plastic-gloss", lathe([[8.8, 0], [8.8, 1.15], [0, 1.15]], 14).rotateX(Math.PI / 2), at, mesh),
        solid("plastic-gloss", cap, onFace(x, 0, 0.7), {
          press: { names: [name], travel: 1.5 }, weight: 0.6, plain: true, group: "buttons",
          line: sheet("plastic-gloss", circle(7.5, 18), place(0, 0, 3.15)).mesh,
        }),
        strokes("plastic-white", digit, 0.98, onFace(x, -14.1, 0.32), { group: "digits" }),
      ];
    }),
  ];
}

export function panel(): Piece[] {
  return [...casing(), ...stick(), ...keys()];
}
