// The black 2007 controller, CECHZC2. The 160 × 97 × 55 mm size is
// for the wireless pad. The grip sections and key travels are estimates.
// The two lobes flank a lower bridge with its port and status lights.
import { filleted } from "../forms.ts";
import type { Vec3 } from "../kit.ts";
import { circle, facing, type Gadget, inset, type Piece, place, type Point, pushed, roundRect, sheet, skin, solid, turned } from "../solid.ts";
import { roundCross } from "./controllers.ts";
import { centre, faceKeys, screw, shoulders, sticks, top, usb } from "./dualshock-controls.ts";
import { blend, fade, onTable, shell, sides } from "./dualshock-shell.ts";
import { detail } from "./playstation-controls.ts";

const lobe = 46.5;
const faceZ = -15;
const deck = blend(
  [[-35, 43], [-30, 44.4], [8, 44.4], [12, 43]],
  [[-35, 43], [-20, 46], [-6, 46], [3, 44], [15, 39], [28, 34], [39, 31], [48, 29]],
  34, 12,
);
const back = blend(
  [[-35, 21], [-30, 16], [-12, 15.5], [8, 15.5], [12, 17]],
  [[-35, 18], [-25, 14], [-15, 12.5], [-5, 13.5], [12, 7], [23, 2], [34, 0], [48, 2]],
  29, 17,
);
const seam = blend(
  [[-35, 29], [-17, 29], [12, 29]],
  [[-35, 29], [-21, 29], [-4, 29], [16, 24], [31, 19], [48, 15]],
  30, 17,
);
const body = () => shell({
  plan: [
    [0, -35, 0], [29, -35, 0], [36, -37, -26], [47, -40.1, 0], [62, -35, 39],
    [71, -20, 78], [76, -1, 81], [80, 25, 90], [76, 40, 128], [64, 48, 180],
    [53, 44.4, 216], [46, 35, 241], [35, 16, 236], [30, 12, 184], [0, 12, 180],
  ],
  top: deck, bottom: back, rim: seam,
  splitDrawing: true,
  roll: (x, z) => 3 + 4 * fade((Math.abs(x) - 34) / 18) + 9 * fade((z + 9) / 22),
  well: [33, 59, -21, 9],
});

function keys(): Piece[] {
  const select = roundRect(7.8, 4.7, 0.7, 2);
  const start = filleted([[-4.4, 3.2, 0.8], [-4.4, -3.2, 0.8], [4.4, 0, 1]], 2);
  const small = (name: string, x: number, cap: Point[]): Piece[] => {
    const at = top(x, 44.4, -17.4);
    return [
      sheet("hole", inset(cap, -0.45), at, detail),
      pushed("plastic-charcoal", cap, 1.75, 0.42, at, { press: { names: [name], travel: 0.95 }, weight: 0.55, plain: true }, 2),
    ];
  };
  return [
    ...sides.flatMap((s) => {
      const at = top(s * lobe, 47, faceZ);
      const cross = roundCross(37.8, 13.2, 1.3, 2);
      return [
        turned("plastic-black", [[24.2, 38], [24.8, 43], [25.3, 45.7], [24.9, 46.6], [24.2, 47]],
          place(s * lobe, 0, faceZ), { weight: 0.85, plain: true }, 40, 24),
        sheet("hole", inset(cross, -0.4), at, detail),
        sheet("matte-black", cross, at, { ...detail, lift: 0.12 }),
        turned("plastic-black", [[14.5, 16.2], [16.2, 17.2], [17.4, 19], [17.4, 41], [17.2, 43.2], [16, 44.3]],
          place(s * 24.6, 0, 10), { weight: 0.85, crease: 180 }, 32, 18),
        sheet("plastic-gloss", circle(15.8, 28), top(s * 24.6, 44.3, 10), detail),
        turned("hole", [[17.42, 24.2], [17.42, 24.55]], place(s * 24.6, 0, 10), detail, 28),
      ];
    }),
    ...faceKeys(lobe, 47.15, faceZ, false),
    ...sticks(24.6, 44.4, 10, false),
    ...centre(44.4, -4.9, 5.4),
    ...small("select", -14.8, select),
    ...small("start", 14.3, start),
  ];
}

/** The shoulder casing stands behind each round lobe. Its upper and
 * lower controls sit in separate openings and have different travel. */
function rear(): Piece[] {
  const edge = facing.back(0, 29, -35);
  return [
    ...sides.flatMap((s) => {
      const rim = (w: number, h: number, z: number) => roundRect(w, h, 5.6, 3)
        .map(([x, y]): Vec3 => [s * 46 + x, 29 + y, z]);
      return [
        solid("plastic-black", skin([rim(24, 20, -45), rim(26, 22, -43.5), rim(27, 25, -38), rim(29, 28, -33), rim(30, 30, -26)], 42),
          place(), { weight: 0.75, plain: true }),
        pushed("hole", roundRect(22, 13.7, 4.4, 2), 2.5, 0.35, facing.back(s * 46, 21.8, -42.6), detail, 1),
        ...shoulders(s, 46, -45, 27, false),
      ];
    }),
    pushed("plastic-black", roundRect(63.5, 23.5, 2.8, 2), 4.8, 1, edge.clone().multiply(place(0, 0, -4.5)), detail, 2),
    sheet("hole", roundRect(62, 0.48, 0.2, 1), edge.clone().multiply(place(0, 0, 0.3)), detail),
    ...usb(edge.clone().multiply(place(0, -3.7, 0.4)), false),
    ...[0, 1, 2, 3].map((n) => sheet(n === 0 ? "led-red" : "hole", roundRect(1.9, 1.7, 0.3, 1),
      edge.clone().multiply(place(11 + n * 4.8, 3.5, 0.35)), { weight: 0.3 })),
  ];
}

function underside(hull: ReturnType<typeof body>): Piece[] {
  const label = facing.bottom(0, 15.25, -12);
  return [
    sheet("hole", roundRect(38, 26.6, 1.3, 2), label, detail),
    sheet("plastic-charcoal", roundRect(37, 25.5, 1.2, 2), label, { ...detail, lift: 0.16 }),
    ...screw(-7.8, hull.under(-7.8, -29), -29, 17),
    sheet("hole", circle(1.05, 14), facing.bottom(-17.5, hull.under(-17.5, -27), -27), detail),
    sheet("hole", roundRect(3.2, 1.6, 0.2, 1), facing.bottom(0, hull.under(0, -26), -26), detail),
    ...sides.flatMap((s) => [
      ...screw(s * 56.5, hull.under(s * 56.5, -16), -16),
      ...screw(s * 64, hull.under(s * 64, 32), 32),
    ]),
  ];
}

export function dualshock3(): Gadget {
  const hull = body();
  return onTable([...hull.pieces, ...keys(), ...rear(), ...underside(hull)]);
}
