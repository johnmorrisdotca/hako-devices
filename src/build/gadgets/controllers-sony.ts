// The controllers of the grey console of 1994. Their faces are measured on photographs taken straight at them, and what stands under the face (the grips, the housings of the shoulder keys) on slanted ones.
import * as THREE from "three";
import { WIRES } from "../../moving.ts";
import { filleted } from "../forms.ts";
import type { Material, Vec3 } from "../kit.ts";
import type { Lay } from "../placing.ts";
import { atDepth, bar, cable, circle, facing, type Gadget, inset, moveAll, type Piece, place, type Point, pushed, roundRect, sheet, skin, solid, stud, trailing, turned } from "../solid.ts";
import { layWire } from "../wire.ts";
import { button, letter, roundCross } from "./controllers.ts";
import { seam } from "./parts.ts";

type Frame = ReturnType<typeof place>;

/** The flat plug, its shoulder at z = 0 and its nose towards +Z: a wide nose with two round lower corners and three windows in a row, a grip with ribbed sides, and the sleeve the cord leaves through. Its sizes are measured on photographs: nobody states them. */
const flatPlug = (mat: Material, at: Frame): Piece[] => {
  const nose = filleted([[18.5, -4.25, 3], [18.5, 4.25, 0.8], [-18.5, 4.25, 0.8], [-18.5, -4.25, 3]], 3);
  return moveAll(at, [
    turned(mat, [[3.3, 0], [3.9, 0.5], [3.9, 2], [3.4, 2.4], [3.4, 4], [4.3, 4.4], [5.4, 9]], place(0, 0, -33, 90, 0, 0), { weight: 0.5, plain: true, line: skin([[3.3, 0], [5.4, 9]].map(([r, y]) => circle(r, 8).map(([x, z]): Vec3 => [x, y, z]))) }, 20),
    pushed(mat, roundRect(41, 12, 2.6, 3), 24, 1, place(0, 0, -24), { weight: 0.9 }, 2),
    ...[1, -1].flatMap((side) => Array.from({ length: 6 }, (_, i) => bar(mat, 0.9, 8.4, 1.3, 0, place(side * 20.6, 0, -4.6 - i * 2.4), { weight: 0, group: `ribs${side}`, only: "mesh" }))),
    seam([[-15, 0], [15, 0]], 0.5, facing.top(0, 6, -19), { mat: "stone-shade", weight: 0, only: "mesh" }),
    pushed(mat, nose, 12, 0.5, place(), { weight: 0.8 }, 1),
    ...[-11.6, 0, 11.6].map((x) => sheet("hole", roundRect(10.6, 5, 0.8, 2), place(x, -0.2, 12), { weight: 0.25, lift: 0.08 })),
    ...[-11.6, 0, 11.6].flatMap((x) => [-3, 0, 3].map((dx) => bar("pad-gold", 1.1, 0.5, 4, 0, place(x + dx, -2.2, 9.8), { weight: 0, group: "pins", only: "mesh" }))),
  ]);
};

/** A lobe's body and the grip it runs out into, as one tube cut across at steps along the grip's own way, which is splayed `splay` degrees out from straight towards the player. Seen from above, its sides are the lobe's circle, then straight lines, then the circle of
 * its round end (`nose` its radius, `tip` how far it reaches from the lobe's middle). Seen from the side, its top is the face as far as the lobe's rim and then a straight line down to the round of the end (`thick` its radius, `low` its middle under the
 * face); its underside is `belly` under the lobe and then a straight line down to that round, sinking by `rise` for each millimetre. Outside the rim the top falls away round, and `round` is how high the round of the top and of the underside may be. */
const grip = (side: 1 | -1, lobe: number, r: number, [splay, tip, nose, thick, low, rise, belly, round]: readonly number[], fine = true): THREE.BufferGeometry => {
  const [m, sx, sz, across, down] = [fine ? 6 : 5, Math.sin((splay * Math.PI) / 180), Math.cos((splay * Math.PI) / 180), tip - nose, tip - thick];
  const lean = Math.asin((r - nose) / across);
  const fall = Math.atan2(-low - 1.3, down - r) - Math.asin(thick / Math.hypot(down - r, low + 1.3));
  const [sideEnd, topEnd, underEnd] = [across + nose * Math.sin(lean), down + thick * Math.sin(fall), down - thick * Math.sin(Math.atan(rise))];
  const cutAt = (s: number): number[] => {
    const chord = Math.sqrt(Math.max(0, r * r - s * s));
    const w = s < r * Math.sin(lean) ? chord : s < sideEnd ? r / Math.cos(lean) - Math.tan(lean) * s : Math.sqrt(Math.max(0, nose * nose - (s - across) ** 2));
    const arc = Math.sqrt(Math.max(0, thick * thick - (s - down) ** 2));
    const y1 = s < topEnd ? -1.3 - Math.tan(fall) * Math.max(0, s - r) : low + arc;
    const y0 = s < underEnd ? Math.min(belly, low - thick * Math.cos(Math.atan(rise)) + rise * (underEnd - s)) : low - arc;
    return [s, w, y1, y0, Math.asin(Math.min(1, chord / Math.max(w, 0.001))), Math.min(round, (y1 - y0) / 2)];
  };
  const from = Math.min(sideEnd, topEnd, underEnd);
  const steps = Math.ceil((from - r) / 6);
  const cuts = [
    ...(fine ? [-0.988, -0.94, -0.82, -0.6, -0.3, 0, 0.3, 0.52, 0.7, 0.85, 0.95, 1] : [-0.98, -0.8, -0.5, -0.2, 0.24, 0.6, 0.88, 1]).map((k) => k * r),
    ...Array.from({ length: steps }, (_, i) => r + ((from - r) * (i + 1)) / steps),
    ...(fine ? [12, 24, 36, 48, 60, 72, 82, 88] : [15, 30, 45, 60, 75, 87]).map((a) => from + (tip - from) * Math.sin((a * Math.PI) / 180)),
  ];
  return skin(
    cuts.map(cutAt).map(([s, w, y1, y0, start, high]) => {
      const half = [
        ...Array.from({ length: m + 1 }, (_, i): Point => [w * (0.15 + 0.85 * Math.sin((i * Math.PI) / 2 / m)), y0 + high * (1 - Math.cos((i * Math.PI) / 2 / m))]),
        ...Array.from({ length: m + 1 }, (_, i): Point => {
          const t = Math.PI / 2 - (i / m) * (Math.PI / 2 - start);
          return [w * Math.sin(t), y1 - high * (Math.cos(start) - Math.cos(t))];
        }),
      ];
      return [...half, ...half.map(([u, v]): Point => [-u, v]).reverse()].map(([u, v]): Vec3 => [side * (lobe + s * sx + u * sz), v, s * sz - u * sx]);
    }),
    60,
  );
};

/** The four keys of a direction pad that is not one piece: each a block with a point towards the middle, standing in its own opening. */
const arrowKeys = (mat: Material, at: Frame, high: number): Piece[] =>
  (["up", "left", "down", "right"] as const).flatMap((name, i) => {
    const frame = at.clone().multiply(place(0, 0, 0, 0, 0, i * 90));
    const key = filleted([[4.7, 12.2, 1.2], [-4.7, 12.2, 1.2], [-4.7, 7.4, 1], [-0.8, 3.5, 0.6], [0.8, 3.5, 0.6], [4.7, 7.4, 1]], 2);
    return [sheet("hole", inset(key, -0.4), frame, { weight: 0, lift: 0.08, only: "mesh" }), pushed(mat, key, high, 0.7, frame, { weight: 0.6, press: { names: [name], travel: 1.2 } }, 2)];
  });

/** The four round keys with their plain shapes, each drawn as a thin line in its own colour on the key's top. */
const shapeKeys = (mat: Material, at: Frame, away: number, r: number, high: number): Piece[] => {
  const marks: Readonly<Record<string, readonly [Material, readonly (readonly Point[])[]]>> = {
    triangle: ["sign-teal", [[[0, 3.5], [-3.2, -2], [3.2, -2], [0, 3.5]]]],
    circle: ["sign-coral", [[...circle(3.1, 16), [3.1, 0]]]],
    cross: ["sign-sky", [[[-2.7, -2.7], [2.7, 2.7]], [[-2.7, 2.7], [-0.21, 0.21]], [[0.21, -0.21], [2.7, -2.7]]]],
    square: ["sign-pink", [[[-2.7, -2.7], [2.7, -2.7], [2.7, 2.7], [-2.7, 2.7], [-2.7, -2.7]]]],
  };
  return Object.entries(marks).flatMap(([name, [colour, lines]], i) => {
    const frame = at.clone().multiply(place(away * Math.sin((i * Math.PI) / 2), away * Math.cos((i * Math.PI) / 2), 0));
    return [...button(name, 1.5, mat, r, high, frame, { dome: 0.3, edge: 0.8 }), ...lines.map((line) => seam(line, 0.6, frame.clone().multiply(place(0, 0, high + 0.32)), { mat: colour, weight: 0, tint: true, press: { names: [name], travel: 1.5 } }))];
  });
};

/** The first controller of 1994 (SCPH-1010), with no sticks: two round lobes joined by a lower middle part, a grip under each lobe, and behind each a housing with two shoulder keys one over the other. 145 mm across; it lies on the ends of its grips and
 * on its housings, its face leaning up towards the player. Its whole cord lies behind it in a coil with the plug beside it, or runs to where `lay` says the plug is. */
export function playstationController(lay?: Lay): Gadget {
  const run = WIRES["playstation-controller"];
  const body: Material = "plastic-stone-grey";
  const dark: Material = "plastic-charcoal";
  const [LOBE, R, MID] = [41.5, 24.5, -2.5];
  // the pad is described with its face level at height 0 and the player towards +z, and then leant as it lies on a table
  const lean = place(0, 42, 0, -8.5, 0, 0);
  const top = (x: number, z: number, out = 0) => facing.top(x, out, z);
  const cuts = [23, 54, 16, 13.5, -34.4, 0.4, -31, 18];
  const housing = (w: number, by: number, z: number, seg = 4) => atDepth(inset(roundRect(w, 36.5, 7, seg), by), z).map(([x, y, at]): Vec3 => [x, y - 19.75, at]);
  const start = filleted([[-4.3, 2.65, 0.8], [-4.3, -2.65, 0.8], [4.3, 0, 0.8]], 3);
  // in the drawing the middle part ends just inside the lobes and the grips, so that it is painted over them where it stands before them and not where it is buried
  const hollow: Point[] = [[26.9, 18.25], ...[12.15, 5, -2.25, -11, -18.25].map((z): Point => [LOBE - Math.sqrt((R - 0.8) ** 2 - (z + 2.25) ** 2), z])];
  const between = [...hollow, ...hollow.map(([x, z]): Point => [-x, z]).reverse()];
  const pad: Piece[] = [
    // the middle part, with the collar and the sleeve its cord leaves through
    bar(body, 2 * LOBE - 10, 25.5, 36.5, 4, place(0, MID - 12.75, 2.25), { weight: 1.5, line: skin([-12.75, 12.75].map((y) => between.map(([x, z]): Vec3 => [x, y, z]))) }, 3),
    seam([[-LOBE + 14, 0], [LOBE - 14, 0]], 0.4, facing.back(0, MID - 12.5, -16), { mat: "stone-shade", weight: 0, only: "mesh" }),
    stud(body, 4.6, 1.2, 0.3, facing.back(0, MID - 12.5, -16), { weight: 0.3 }, 20),
    stud("rubber", 2.9, 5, 0.6, facing.back(0, MID - 12.5, -17), { weight: 0.3 }, 14),
    ...([-1, 1] as const).flatMap((side): Piece[] => [
      // a housing behind the lobe, a little narrower at the back, with its two keys
      solid(body, skin([housing(26, 1.2, -28.5), housing(27, 0, -27.3), housing(31, 0, -6)], 40), place(side * 40, 0, 0), { weight: 1.5, line: skin([housing(27, 0, -28.5, 2), housing(31, 0, -6, 2)]) }),
      ...[-9.5, -27].flatMap((y, i): Piece[] => [
        sheet("hole", roundRect(23, 11.5, 3, 3), facing.back(side * 40, y, -28.5), { weight: 0, lift: 0.08, only: "mesh" }),
        pushed(dark, roundRect(22, 10.5, 2.6, 3), 2.2, 0.8, facing.back(side * 40, y, -28.3), { weight: 0.5, press: { names: [`${side < 0 ? "l" : "r"}${i + 1}`], travel: 1.5 } }, 2),
      ]),
      { ...letter("stone-shade", side < 0 ? "L" : "R", 2.6, 0.45, top(side * 40, -19, -1.5)), only: "mesh" },
      // the lobe's body with its grip, and the lobe's face with its sharp rim
      solid(body, grip(side, LOBE, R, cuts), place(), { weight: 1.5, crease: 180, line: grip(side, LOBE, R, cuts, false) }),
      turned(body, [[R, -1.3], [R - 0.3, -0.45], [R - 1.2, 0]], place(side * LOBE, 0, 0), { only: "mesh" }, 44),
      sheet(body, circle(R - 0.8, 28), top(side * LOBE, 0), { weight: 0.9, lift: 0, only: "drawing" }),
      sheet(body, roundCross(37, 13, 1.4), top(side * LOBE, 0), { weight: 0.3, lift: 0.05, line: sheet(body, roundCross(37, 13, 1.4, 1), place()).mesh }),
      seam([...roundCross(37, 13, 1.4), roundCross(37, 13, 1.4)[0]], 0.35, top(side * LOBE, 0, 0.03), { mat: "stone-shade", weight: 0, only: "mesh" }),
    ]),
    ...arrowKeys(dark, top(-LOBE, 0), 2.6),
    ...[0, 90, 180, 270].map((a) => seam([[-1.6, 0], [0, 1.5], [1.6, 0]], 0.3, top(-LOBE, 0, 0.06).multiply(place(0, 0, 0, 0, 0, a)).multiply(place(0, 15.6, 0)), { mat: "rubber-grey", weight: 0, only: "mesh" })),
    ...shapeKeys(dark, top(LOBE, 0), 13, 5.5, 2.4),
    // select, start and the two plain words
    pushed(dark, roundRect(7.4, 4.4, 0.9, 2), 1.3, 0.4, top(-8.3, 9, MID), { weight: 0.5, press: { names: ["select"], travel: 1 } }, 2),
    pushed(dark, start, 1.3, 0.4, top(9.8, 9, MID), { weight: 0.5, press: { names: ["start"], travel: 1 } }, 2),
    { ...letter(dark, "SELECT", 2.1, 0.4, top(-8.3, 15, MID), { step: 1.9 }), only: "mesh" },
    { ...letter(dark, "START", 2.1, 0.4, top(9.8, 15, MID), { step: 1.9 }), only: "mesh" },
  ];
  const plugAt = lay?.plug ?? place(74, 6, -92, 0, 62, 0);
  const nose = new THREE.Vector3(0, 0, 1).transformDirection(plugAt);
  const from = new THREE.Vector3(0, MID - 12.5, -22).applyMatrix4(lean);
  return {
    pieces: [
      cable("rubber", layWire({ from: from.toArray(), out: [0, -1], to: new THREE.Vector3(0, 0, -33).applyMatrix4(plugAt).toArray(), into: [nose.x, nose.z], length: run.length, thick: run.thick, coil: lay?.coil ?? [-30, -120] }), run.thick),
      ...trailing(flatPlug(body, plugAt)),
      ...moveAll(lean, pad),
    ],
    prints: [{ id: "front", at: new THREE.Vector3(0, MID + 0.15, -6).applyMatrix4(lean).toArray(), turn: [-98.5, 0, 0], w: 30, h: 9 }],
  };
}
