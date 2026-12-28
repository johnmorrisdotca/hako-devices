// The jet black 2013 pad. The 161 × 100 × 57 mm envelope is Sony's,
// excluding the largest projection. Heights, travels and the arc of each
// grip are estimates from the profile and the view of the underside.
import { filleted } from "../forms.ts";
import type { Vec3 } from "../kit.ts";
import { onRelief } from "../shell.ts";
import { circle, dots, facing, type Gadget, inset, type Piece, place, type Point, pushed, roundRect, sheet, skin, solid, turned } from "../solid.ts";
import { centre, faceKeys, microMouth, shoulders, sticks, top, usb } from "./dualshock-controls.ts";
import { blend, fade, onTable, shell, sides } from "./dualshock-shell.ts";
import { detail, jack } from "./playstation-controls.ts";
import { crossScrew, eased } from "./pocket-parts.ts";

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
const buttonRadius = (x: number, z: number) => Math.hypot(Math.abs(x) - 48.5, z + 23.5);

/** The underside sweeps up around each trigger, then rolls back towards
 * the grip. The deepest part of the well is under the upper shoulder. */
function belly(x: number, z: number) {
  const across = Math.abs(x) - 48.5;
  const distance = Math.hypot(across, Math.max(0, z + 39) * 0.8);
  return back(x, z) + 9 * fade((14 - distance) / 6.5);
}

const body = () => shell({
  plan: [
    [0, -38.6, 0], [14, -38.6, 0], [28, -45, 0], [46, -46, 0], [57, -44.5, 18], [64, -39, 55],
    [69, -26, 74], [77, 7, 78], [80.5, 30, 90], [77, 45, 123], [61, 55, 180],
    [49, 51, 222], [43, 42, 244], [36, 21, 249], [22, 11, 180], [0, 11, 180],
  ],
  top: (x, z) => 44.35 + (deck(x, z) - 44.35) * fade((buttonRadius(x, z) - 18.5) / 10),
  bottom: belly, rim,
  roll: (x, z) => 2.4 + (1.1 + 4 * fade((Math.abs(x) - 30) / 15) + 9 * fade((z + 14) / 30)) * fade((buttonRadius(x, z) - 17.5) / 9),
  tip: (x) => 34 + 0.24 * (Math.abs(x) - 60.5),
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
      sheet("matte-black", circle(18.85, 36), top(s * 48.5, 44.35, -23.5), { weight: 0.7, plain: true }),
      turned("plastic-black", [[9.7, 23.9], [13.6, 24.7], [15.7, 26.3], [16.8, 29], [17.1, 32], [16.7, 37.4], [15.8, 40.6], [13.3, 42.9], [11.8, 43.7]],
        place(s * 25.3, 0, 0.8), { weight: 0.8, crease: 180, plain: true }, 32, 22),
    ]),
    ...faceKeys(48.5, 44.4, -23.5, true),
    ...sticks(25.3, 43.7, 0.8, true),
    dots("hole", 0.88, speakers, top(0, 40.9, -11.3).multiply(place(0, 0, 0, 12)), { seg: 10 }),
    ...centre(37.7, 0.8, 4.5),
    ...touchpad(),
  ];
}

function ports(): Piece[] {
  const edge = facing.back(0, 31, -45.5);
  const window = filleted([[-22, 5.3, 2.3], [22, 5.3, 2.3], [22, 1.5, 2.2], [5, -2.4, 5], [0, -3, 11], [-5, -2.4, 5], [-22, 1.5, 2.2]], 5);
  const panel = filleted([[-31, 8, 2], [31, 8, 2], [31, -5, 2], [20, -5.5, 5], [5, -11.8, 5], [0, -12.4, 8], [-5, -11.8, 5], [-20, -5.5, 5], [-31, -5, 2]], 2).reverse();
  const cutout = inset(microMouth, -0.26).map(([x, y]): Point => [x, y - 8.2]);
  const sockets = facing.front(0, 24, 11);
  const extension = sockets.clone().multiply(place(-3.2, 0));
  return [
    solid("matte-black", eased(panel, -7.8, 0, { holes: [cutout], front: 0.65, steps: 2 }), edge, detail),
    sheet("usb-blue", window, edge, { weight: 0.45 }),
    ...usb(edge.clone().multiply(place(0, -8.2)), true),
    sheet("hole", roundRect(20.6, 6.5, 2.7, 3), sockets, { weight: 0.5 }),
    sheet("steel", roundRect(11.3, 3.9, 1.2, 2), extension, { ...detail, lift: 0.12 }),
    sheet("hole", roundRect(10.1, 2.9, 1.1, 2), extension, { ...detail, lift: 0.22 }),
    ...[-3, -1, 1, 3].map((x) => sheet("pad-gold", roundRect(0.8, 1.2, 0.1, 1), extension.clone().multiply(place(x, 0, 0.25)), detail)),
    ...jack(sockets.clone().multiply(place(6.2, 0, 0.1))),
  ];
}

function underside(hull: ReturnType<typeof body>): Piece[] {
  const label = facing.bottom(0, 13.5, -6).multiply(place(0, 0, 0, 10));
  const screw = (x: number, z: number) => {
    const at = onRelief(hull.under, x, z).multiply(place(0, -0.45, 0, 90));
    return [
      pushed("hole", circle(2.4, 14), 1.5, 0, at.clone().multiply(place(0, 0, -1.5)), detail),
      ...crossScrew(at, 2.2),
    ];
  };
  return [
    sheet("hole", roundRect(67, 13.8, 2.3, 3), label, detail),
    sheet("console-night", roundRect(65.7, 12.6, 2.1, 3), label, { ...detail, lift: 0.14 }),
    ...sides.flatMap((side) => [...screw(side * 36, -26), ...screw(side * 66, 34)]),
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
