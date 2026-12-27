// The jet black 2013 pad. The 161 × 100 × 57 mm envelope is Sony's,
// excluding the largest projection. Heights, travels and the arc of each
// grip are estimates from the profile and the view of the underside.
import type { Vec3 } from "../kit.ts";
import { circle, dots, facing, type Gadget, type Piece, place, type Point, pushed, roundRect, sheet, skin, solid, surface, turned } from "../solid.ts";
import { centre, faceKeys, screw, shoulders, sticks, top, usb } from "./dualshock-controls.ts";
import { blend, fade, onTable, shell, sides } from "./dualshock-shell.ts";
import { detail, jack } from "./playstation-controls.ts";

const deck = blend(
  [[-45, 42], [-17, 42], [-12, 41], [-4, 39], [5, 36], [11, 34]],
  [[-45, 43], [-24, 44], [-10, 43], [0, 42], [15, 38], [30, 34], [41, 30], [55, 28]], 30, 12,
);
const back = blend(
  [[-45, 20], [-28, 16], [-12, 15], [0, 13], [11, 14]],
  [[-45, 17], [-33, 15], [-21, 17], [-12, 15], [0, 10], [14, 4], [29, 0.4], [36, 0], [44, 0.8], [55, 2]], 30, 18,
);
const rim = blend(
  [[-45, 31], [-30, 30], [-8, 28], [11, 24]],
  [[-45, 31], [-30, 30], [-18, 30], [0, 27], [20, 21], [37, 17], [55, 15]], 32, 16,
);
const body = () => shell({
  plan: [
    [0, -45, 0], [33, -45, 0], [46, -46, 0], [57, -44.5, 18], [64, -39, 55],
    [69, -26, 74], [77, 7, 78], [80.5, 30, 90], [77, 45, 123], [61, 55, 180],
    [49, 51, 222], [43, 42, 244], [34, 16, 248], [27, 11, 180], [0, 11, 180],
  ],
  top: deck, bottom: back, rim,
  roll: (x, z) => 3.5 + 4 * fade((Math.abs(x) - 30) / 15) + 9 * fade((z + 14) / 30),
  well: [37, 60, -27, 8],
});

/** The cover wraps around the far edge as a single moving part. A narrow
 * surround stays behind when the pad goes down. There is no light on top. */
function touchpad(): Piece[] {
  const press = { names: ["touchpad"], travel: 0.85 };
  const profile: Point[] = [[-17, 41], [-17, 43.5], [-17.5, 44.4], [-18.4, 44.7], [-41.9, 44.7], [-44.2, 44.3],
    [-45.8, 43.1], [-46.6, 41.5], [-46.6, 38.2], [-45.7, 36.8], [-43, 36.5], [-40, 41]];
  const sections = [-1, -0.98, -0.93, 0, 0.93, 0.98, 1].map((t) => {
    const lip = Math.max(0, (Math.abs(t) - 0.93) / 0.07) ** 2;
    return profile.map(([z, y]): Vec3 => [t * 25.6, y - 0.9 * lip, z + (z < -40 ? 0.8 : -1.8) * lip]);
  });
  return [
    pushed("hole", roundRect(52.8, 28.5, 2.4, 3), 1.5, 0.3, top(0, 41.2, -30.6), { weight: 0.5, plain: true }, 1),
    solid("console-night", skin(sections, 40).applyMatrix4(top(0, 41, -30).invert()), top(0, 41, -30), { press, weight: 0.65, crease: 180, plain: true }),
    ...sides.flatMap((side) => {
      const at = top(side * 29.8, 42, -39.5);
      const cap = roundRect(4.7, 8.1, 2, 3);
      return [
        sheet("hole", roundRect(5.6, 9, 2.45, 3), at, detail),
        pushed("plastic-gloss", cap, 1.6, 0.65, at, { weight: 0.5, plain: true, press: { names: [side < 0 ? "share" : "options"], travel: 0.85 } }, 2),
      ];
    }),
  ];
}

function face(): Piece[] {
  const speakers = [5, 4, 3].map((count, j) =>
    Array.from({ length: count }, (_, i): Point => [(i - (count - 1) / 2) * 2.8, (1 - j) * 2.3]));
  return [
    ...sides.flatMap((s) => [
      turned("matte-black", [[19.2, 40.6], [19, 43.7], [18.8, 44.4]], place(s * 48.5, 0, -23.5), { weight: 0.7, plain: true }, 32, 24),
      turned("plastic-black", [[13, 16], [15.8, 17.6], [17, 21], [17.3, 30], [17, 36], [16, 39], [13.3, 42.7], [11.8, 43.7]],
        place(s * 25.3, 0, 0.8), { weight: 0.8, crease: 180 }, 28, 18),
    ]),
    ...faceKeys(48.5, 44.4, -23.5, true),
    ...sticks(25.3, 43.7, 0.8, true),
    dots("hole", 0.88, speakers, top(0, 40.9, -11.3).multiply(place(0, 0, 0, 12)), { seg: 10 }),
    ...centre(37.7, 0.8, 4.5),
    ...touchpad(),
  ];
}

function ports(): Piece[] {
  const edge = facing.back(0, 31, -45);
  const window: Point[] = [[-22, 3.8], [-21, 5.1], [-19, 5.3], [19, 5.3], [21, 5.1], [22, 3.8], [21.6, 2.1], [20, 1.2], [4, -2.5], [0, -2.8], [-4, -2.5], [-20, 1.2], [-21.6, 2.1]];
  const sockets = facing.front(0, 24, 11);
  const extension = sockets.clone().multiply(place(-3.2, 0));
  return [
    pushed("matte-black", [[-31, 8], [31, 8], [31, -5], [20, -5.5], [5, -11.8], [0, -12.4], [-5, -11.8], [-20, -5.5], [-31, -5]], 2.3, 0.5, edge.clone().multiply(place(0, 0, -1.9)), detail, 2),
    sheet("usb-blue", window, edge, { weight: 0.45, lift: 0.54 }),
    ...usb(edge.clone().multiply(place(0, -8.2, 0.5)), true),
    sheet("hole", roundRect(20.6, 6.5, 2.7, 3), sockets, { weight: 0.5 }),
    sheet("steel", roundRect(11.3, 3.9, 1.2, 2), extension, { ...detail, lift: 0.12 }),
    sheet("hole", roundRect(10.1, 2.9, 1.1, 2), extension, { ...detail, lift: 0.22 }),
    ...[-3, -1, 1, 3].map((x) => sheet("pad-gold", roundRect(0.8, 1.2, 0.1, 1), extension.clone().multiply(place(x, 0, 0.25)), detail)),
    ...jack(sockets.clone().multiply(place(6.2, 0, 0.1))),
  ];
}

function underside(hull: ReturnType<typeof body>): Piece[] {
  const label = facing.bottom(0, 13.5, -6).multiply(place(0, 0, 0, 10));
  return [
    sheet("hole", roundRect(67, 13.8, 2.3, 3), label, detail),
    sheet("console-night", roundRect(65.7, 12.6, 2.1, 3), label, { ...detail, lift: 0.14 }),
    ...sides.flatMap((side) => {
      const x = side * 37;
      const seam = [0, 1].map((k) => Array.from({ length: 33 }, (_, i): Vec3 => {
        const a = 1.22 * i - 19.5;
        const px = side * (60.5 + a);
        const z = 34 + 0.24 * a + k * 0.52;
        return [px, hull.top(px, z) + 0.18, z];
      }));
      return [
        ...screw(x, hull.under(x, -29), -29, -12),
        ...screw(side * 66, hull.under(side * 66, 34), 34),
        solid("hole", surface(side > 0 ? seam.reverse() : seam), place(), detail),
      ];
    }),
    sheet("hole", circle(1.15, 12), facing.bottom(-31.4, hull.under(-31.4, -27), -27), detail),
  ];
}

export function dualshock4(): Gadget {
  const hull = body();
  return onTable([
    ...hull.pieces, ...face(), ...ports(), ...underside(hull),
    ...sides.flatMap((side) => shoulders(side, 48.5, -46, 27.5, true)),
  ]);
}
