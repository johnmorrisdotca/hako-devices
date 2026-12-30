// The controllers of the grey console of 1994. Their faces are measured on photographs taken straight at them, and what stands under the face (the grips, the housings of the shoulder keys) on slanted ones.
import * as THREE from "three";
import { WIRES } from "../../moving.ts";
import { roundButton } from "../buttons.ts";
import { filleted } from "../forms.ts";
import type { Material, Vec3 } from "../kit.ts";
import type { Lay } from "../placing.ts";
import { atDepth, bar, cable, circle, facing, type Gadget, inset, moveAll, type Piece, place, type Point, pushed, roundRect, sheet, skin, solid, stud, trailing, turned } from "../solid.ts";
import { layWire } from "../wire.ts";
import { button, letter, roundCross } from "./controllers.ts";
import { seam } from "./parts.ts";
import { printed } from "./printed.ts";

type Frame = ReturnType<typeof place>;

/** The flat plug, its shoulder at z = 0 and its nose towards +Z: a wide nose with two round lower corners and three windows in a row, a grip with ribbed sides, and the sleeve the cord leaves through. Its sizes are measured on photographs: nobody states them. `plain` draws it in one tone with no lines inside. */
const flatPlug = (mat: Material, at: Frame, plain = false): Piece[] => {
  const nose = filleted([[18.5, -4.25, 3], [18.5, 4.25, 0.8], [-18.5, 4.25, 0.8], [-18.5, -4.25, 3]], 3);
  return moveAll(at, [
    turned(mat, [[3.3, 0], [3.9, 0.5], [3.9, 2], [3.4, 2.4], [3.4, 4], [4.3, 4.4], [5.4, 9]], place(0, 0, -33, 90, 0, 0), { weight: 0.5, plain: true, line: skin([[3.3, 0], [5.4, 9]].map(([r, y]) => circle(r, 8).map(([x, z]): Vec3 => [x, y, z]))) }, 20),
    pushed(mat, roundRect(41, 12, 2.6, 3), 24, 1, place(0, 0, -24), { weight: 0.9, plain }, 2),
    ...[1, -1].flatMap((side) => Array.from({ length: 6 }, (_, i) => bar(mat, 0.9, 8.4, 1.3, 0, place(side * 20.6, 0, -4.6 - i * 2.4), { weight: 0, group: `ribs${side}`, only: "mesh" }))),
    seam([[-15, 0], [15, 0]], 0.5, facing.top(0, 6, -19), { mat: "stone-shade", weight: 0, only: "mesh" }),
    pushed(mat, nose, 12, 0.5, place(), { weight: 0.8, plain }, 1),
    ...[-11.6, 0, 11.6].map((x) => sheet("hole", roundRect(10.6, 5, 0.8, 2), place(x, -0.2, 12), { weight: 0.25, lift: 0.08 })),
    ...[-11.6, 0, 11.6].flatMap((x) => [-3, 0, 3].map((dx) => bar("pad-gold", 1.1, 0.5, 4, 0, place(x + dx, -2.2, 9.8), { weight: 0, group: "pins", only: "mesh" }))),
  ]);
};

/** A lobe's body and the grip it runs out into, as one tube cut across at steps along the grip's own way, which is splayed `splay` degrees out from straight towards the player. Seen from above, its sides are the lobe's circle, then straight lines, then the circle of
 * its round end (`nose` its radius, `tip` how far it reaches from the lobe's middle). Seen from the side, its top is the face as far as the lobe's rim and then a straight line down to the round of the end (`thick` its radius, `low` its middle under the
 * face); its underside is `belly` under the lobe and then a straight line down to that round, sinking by `rise` for each millimetre. Outside the rim the top falls away round, and `round` is how high the round of the top and of the underside may be. `m` is how many points a quarter of a cut has: fewer than 6 is the plainer form the drawing uses. */
const grip = (side: 1 | -1, lobe: number, r: number, [splay, tip, nose, thick, low, rise, belly, round]: readonly number[], m = 6): THREE.BufferGeometry => {
  const fine = m > 5;
  const [sx, sz, across, down] = [Math.sin((splay * Math.PI) / 180), Math.cos((splay * Math.PI) / 180), tip - nose, tip - thick];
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
    ...(fine ? [12, 24, 36, 48, 60, 72, 82, 88] : Array.from({ length: m + 1 }, (_, i) => Math.min(87, (90 * (i + 1)) / (m + 1)))).map((a) => from + (tip - from) * Math.sin((a * Math.PI) / 180)),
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

/** The four keys of a direction pad that is not one piece: each a block with a point towards the middle, standing in its own opening. `crease` is the angle from which an edge is drawn as a line. */
const arrowKeys = (mat: Material, at: Frame, high: number, crease = 30): Piece[] =>
  (["up", "left", "down", "right"] as const).flatMap((name, i) => {
    const frame = at.clone().multiply(place(0, 0, 0, 0, 0, i * 90));
    const key = filleted([[4.7, 12.2, 1.2], [-4.7, 12.2, 1.2], [-4.7, 7.4, 1], [-0.8, 3.5, 0.6], [0.8, 3.5, 0.6], [4.7, 7.4, 1]], 2);
    return [sheet("hole", inset(key, -0.4), frame, { weight: 0, lift: 0.08, only: "mesh" }), pushed(mat, key, high, 0.7, frame, { weight: 0.6, crease, press: { names: [name], travel: 1.2 } }, 2)];
  });

/** The four round keys with their plain shapes, each drawn as a thin line in its own colour on the key's top, or all in `ink`. `plain` draws the keys without the line round their tops. */
export const shapeKeys = (mat: Material, at: Frame, away: number, r: number, high: number, plain = false, ink?: Material): Piece[] => {
  const marks: Readonly<Record<string, readonly [Material, readonly (readonly Point[])[]]>> = {
    triangle: ["sign-teal", [[[0, 3.5], [-3.2, -2], [3.2, -2], [0, 3.5]]]],
    circle: ["sign-coral", [[...circle(3.1, 16), [3.1, 0]]]],
    cross: ["sign-sky", [[[-2.7, -2.7], [2.7, 2.7]], [[-2.7, 2.7], [-0.21, 0.21]], [[0.21, -0.21], [2.7, -2.7]]]],
    square: ["sign-pink", [[[-2.7, -2.7], [2.7, -2.7], [2.7, 2.7], [-2.7, 2.7], [-2.7, -2.7]]]],
  };
  return Object.entries(marks).flatMap(([name, [colour, lines]], i) => {
    const frame = at.clone().multiply(place(away * Math.sin((i * Math.PI) / 2), away * Math.cos((i * Math.PI) / 2), 0));
    const key = button(name, 1.5, mat, r, high, frame, { dome: 0.3, edge: 0.8 }).map((piece) => (plain && piece.is === "solid" && piece.line ? { ...piece, crease: 180 } : piece));
    return [...key, ...lines.map((line) => seam(line, 0.6, frame.clone().multiply(place(0, 0, high + 0.32)), { mat: ink ?? colour, weight: 0, tint: true, press: { names: [name], travel: 1.5 } }))];
  });
};

/** What tells one of these pads from another. Places are [x, z] on the face, the player towards +z. */
interface Pad {
  wire: keyof typeof WIRES;
  /** How far each lobe's middle is from the pad's, the lobe's radius, and how high the face's level stands over the table before the pad is leant. */
  lobe: number;
  r: number;
  lift: number;
  grip: readonly number[];
  /** The middle part: how deep it is and where its middle is; in the drawing, where its front corner ends at the grip and the places along the lobe's circle where its end is cut. */
  middle: readonly [number, number];
  flank: readonly [number, readonly number[]];
  /** The housings of the shoulder keys: how far out their middles are, how high they are, where their backs are, and how far under the face the two keys' middles are. */
  shoulder: readonly [number, number, number, number, number];
  /** The round keys: how far from the lobe's middle, and their radius. */
  keys: readonly [number, number];
  select: readonly [number, number];
  start: readonly [number, number];
  plug: Frame;
  coil: [number, number];
  /** How far behind the plug's shoulder the cord begins, and what stands on it before that. */
  tail: number;
  more: readonly Piece[];
  /** A pad with more on it is drawn with fewer points and fewer lines inside its parts, so that its drawing stays small. */
  plain?: boolean;
}

/** One of the grey console's pads: two round lobes joined by a lower middle part, a grip under each lobe, and behind each a housing with two shoulder keys one over the other. It lies on the ends of its grips and on its housings, its face leaning up
 * towards the player. Its whole cord lies behind it in a coil with the plug beside it, or runs to where `lay` says the plug is. */
const pad = (p: Pad, lay?: Lay): Gadget => {
  const run = WIRES[p.wire];
  const body: Material = "plastic-stone-grey";
  const dark: Material = "plastic-charcoal";
  const [LOBE, R, MID] = [p.lobe, p.r, -2.5];
  const [deep, at] = p.middle;
  const dual = p.wire === "dualshock";
  const ink = dual ? "shell-navy" : dark;
  const makerZ = dual ? -11.5 : -9.7;
  const flatFrom = at - deep / 2 + 4;
  const [out, high, back, upper, lower] = p.shoulder;
  // the pad is described with its face level at height 0 and the player towards +z, and then leant as it lies on a table
  const lean = place(0, p.lift, 0, -8.5, 0, 0);
  const top = (x: number, z: number, up = 0) => facing.top(x, up, z);
  const housing = (w: number, by: number, z: number, seg = 4) => atDepth(inset(roundRect(w, high, 7, seg), by), z).map(([x, y, far]): Vec3 => [x, y - 1.5 - high / 2, far]);
  const start = filleted([[-4.3, 2.65, 0.8], [-4.3, -2.65, 0.8], [4.3, 0, 0.8]], 3);
  // in the drawing the middle part ends just inside the lobes and the grips, so that it is painted over them where it stands before them and not where it is buried
  const hollow: Point[] = [[p.flank[0], deep / 2], ...p.flank[1].map((z): Point => [LOBE - Math.sqrt((R - 0.8) ** 2 - z ** 2), z - at])];
  const between = [...hollow, ...hollow.map(([x, z]): Point => [-x, z]).reverse()];
  const pieces: Piece[] = [
    // the middle part, with the collar and the sleeve its cord leaves through
    bar(body, 2 * LOBE - 10, 25.5, deep, 4, place(0, MID - 12.75, at), { weight: 1.5, line: skin([-12.75, 12.75].map((y) => between.map(([x, z]): Vec3 => [x, y, z]))) }, 3),
    seam([[-LOBE + 14, 0], [LOBE - 14, 0]], 0.4, facing.back(0, MID - 12.5, at - deep / 2), { mat: "stone-shade", weight: 0, only: "mesh" }),
    stud(body, 4.6, 1.2, 0.3, facing.back(0, MID - 12.5, at - deep / 2), { weight: 0.3 }, 20),
    stud("rubber", 2.9, 5, 0.6, facing.back(0, MID - 12.5, at - deep / 2 - 1), { weight: 0.3 }, 14),
    ...([-1, 1] as const).flatMap((side): Piece[] => [
      // a housing behind the lobe, a little narrower at the back, with its two keys
      solid(body, skin([housing(26, 1.2, back), housing(27, 0, back + 1.2), housing(31, 0, -6)], 40), place(side * out, 0, 0), { weight: p.plain ? 1.3 : 1.5, crease: p.plain ? 180 : 30, line: skin([housing(27, 0, back, p.plain ? 1 : 2), housing(31, 0, -6, p.plain ? 1 : 2)]) }),
      ...[upper, lower].flatMap((y, i): Piece[] => [
        sheet("hole", roundRect(23, 11.5, 3, 3), facing.back(side * out, y, back), { weight: 0, lift: 0.08, only: "mesh" }),
        pushed(dark, roundRect(22, 10.5, 2.6, 3), 2.2, 0.8, facing.back(side * out, y, back + 0.2), { weight: 0.5, press: { names: [`${side < 0 ? "l" : "r"}${i + 1}`], travel: 1.5 } }, 2),
      ]),
      ...printed("plug-grey", side < 0 ? "L" : "R", 2.35, top(side * out, back + 2.7, -1.5), { weight: 0.16 }),
      // the lobe's body with its grip, and the lobe's face with its sharp rim
      solid(body, grip(side, LOBE, R, p.grip), place(), { weight: 1.5, crease: 180, line: grip(side, LOBE, R, p.grip, p.plain ? 5 : 5) }),
      turned(body, [[R, -1.3], [R - 0.3, -0.45], [R - 1.2, 0]], place(side * LOBE, 0, 0), { only: "mesh" }, 44),
      sheet(body, circle(R - 0.8, p.plain ? 20 : 28), top(side * LOBE, 0), { weight: 0.9, lift: 0, only: "drawing" }),
      sheet(body, roundCross(37, 13, 1.4), top(side * LOBE, 0), { weight: 0.3, lift: 0.05, line: sheet(body, roundCross(37, 13, p.plain ? 0 : 1.4, 1), place()).mesh }),
      seam([...roundCross(37, 13, 1.4), roundCross(37, 13, 1.4)[0]], 0.35, top(side * LOBE, 0, 0.03), { mat: "stone-shade", weight: 0, only: "mesh" }),
    ]),
    ...arrowKeys(dark, top(-LOBE, 0), 2.6, p.plain ? 180 : 30),
    ...[0, 90, 180, 270].map((a) => seam([[-1.6, 0], [0, 1.5], [1.6, 0]], 0.3, top(-LOBE, 0, 0.06).multiply(place(0, 0, 0, 0, 0, a)).multiply(place(0, 15.6, 0)), { mat: "rubber-grey", weight: 0, only: "mesh" })),
    ...shapeKeys(dark, top(LOBE, 0), p.keys[0], p.keys[1], 2.4, p.plain),
    ...printed(ink, "SONY", dual ? 4.3 : 3.8, top(0, makerZ, MID), {
      wide: 26, weight: 0.19, on: (_, y) => Math.sqrt(16 - Math.max(0, flatFrom - makerZ + y) ** 2) - 4,
    }),
    ...printed(ink, "PlayStation", 2.25, top(0, dual ? 0.5 : 3.7, MID), { wide: 15, weight: 0.14 }),
    pushed(dark, roundRect(7.4, 4.4, 0.9, 2), 1.3, 0.4, top(p.select[0], p.select[1], MID), { weight: 0.5, crease: p.plain ? 180 : 30, press: { names: ["select"], travel: 1 } }, 2),
    pushed(dark, start, 1.3, 0.4, top(p.start[0], p.start[1], MID), { weight: 0.5, crease: p.plain ? 180 : 30, press: { names: ["start"], travel: 1 } }, 2),
    { ...letter(dark, "SELECT", 2.1, 0.4, top(p.select[0], p.select[1] + 6, MID), { step: 1.9 }), only: "mesh" },
    { ...letter(dark, "START", 2.1, 0.4, top(p.start[0], p.start[1] + 6, MID), { step: 1.9 }), only: "mesh" },
    ...p.more,
  ];
  const plugAt = lay?.plug ?? p.plug;
  const nose = new THREE.Vector3(0, 0, 1).transformDirection(plugAt);
  const from = new THREE.Vector3(0, MID - 12.5, at - deep / 2 - 6).applyMatrix4(lean);
  return {
    pieces: [
      cable("rubber", layWire({ from: from.toArray(), out: [0, -1], to: new THREE.Vector3(0, 0, -p.tail).applyMatrix4(plugAt).toArray(), into: [nose.x, nose.z], length: run.length, thick: run.thick, coil: lay?.coil ?? p.coil }), run.thick),
      ...trailing([...flatPlug(body, plugAt, p.plain), ...(p.tail > 33 ? moveAll(plugAt, [stud("rubber", run.thick / 2, 46, 0, place(0, 0, -79), { weight: 0.3, plain: true }, 10), turned(body, [[4.5, 0], [6.8, 1.6], [6.8, 26.4], [4.5, 28]], place(0, 0, -p.tail, 90, 0, 0), { weight: 0.6, plain: true, line: skin([0, 28].map((y) => circle(6.8, 8).map(([x, z]): Vec3 => [x, y, z]))) }, 20)]) : [])]),
      ...moveAll(lean, pieces),
    ],
    prints: [{ id: "front", at: new THREE.Vector3(0, MID + 0.15, -6).applyMatrix4(lean).toArray(), turn: [-98.5, 0, 0], w: 30, h: 9 }],
  };
};

/** The first controller of 1994 (SCPH-1010), with no sticks, 145 mm across. */
export const playstationController = (lay?: Lay): Gadget =>
  pad({ wire: "playstation-controller", lobe: 41.5, r: 24.5, lift: 42, grip: [23, 54, 16, 13.5, -34.4, 0.4, -31, 18], middle: [36.5, 2.25], flank: [26.9, [14.4, 7.25, 0, -8.75, -16]], shoulder: [40, 36.5, -28.5, -9.5, -27], keys: [13, 5.5], select: [-8.3, 9], start: [9.8, 9], plug: place(74, 6, -92, 0, 62, 0), coil: [-30, -120], tail: 33, more: [] }, lay);

/** The pad of 1997 with two sticks (SCPH-1200), 152 mm across: the same face on longer grips, and before the middle part two round housings, each with a stick that can be pressed. Between them are the key that turns the sticks on and its lamp. Its
 * cord carries a bead near the plug. */
export function dualshock(lay?: Lay): Gadget {
  const top = (x: number, z: number, up = 0) => facing.top(x, up, z);
  const sticks = ([-1, 1] as const).flatMap((side): Piece[] => {
    const press = { names: [side < 0 ? "l3" : "r3"], travel: 1 };
    return [
      turned("plastic-stone-grey", [[17.6, -31], [17.6, -4.2], [17.1, -3], [15.6, -2.5]], place(side * 24.6, 0, 22.4), { weight: 1.3, crease: 180, line: skin([-31, -2.5].map((y) => circle(17.6, 14).map(([x, z]): Vec3 => [x, y, z]))) }, 36),
      sheet("hole", circle(13.2, 28), top(side * 24.6, 22.4, -2.5), { weight: 0.4, lift: 0.08, line: sheet("hole", circle(13.2, 14), place()).mesh }),
      stud("plastic-charcoal", 5.4, 8, 0.4, top(side * 24.6, 22.4, -2.5), { weight: 0, only: "mesh", press }, 16),
      solid("plastic-charcoal", roundButton(11.9, 5.3, { dome: 1.6, edge: 2.4 }), top(side * 24.6, 22.4, 2.6), { weight: 0.9, press, plain: true, line: skin([atDepth(circle(11.9, 18), 0), atDepth(circle(11.9, 18), 5.3)], 50) }),
    ];
  });
  const more: Piece[] = [
    ...sticks,
    pushed("plastic-charcoal", roundRect(7.2, 4.6, 0.9, 2), 1.3, 0.4, top(0, 14.4, -2.5), { weight: 0.5, crease: 180, press: { names: ["analog"], travel: 1 } }, 2),
    { ...letter("plastic-charcoal", "ANALOG", 2.1, 0.4, top(0, 8.6, -2.5), { step: 1.9 }), only: "mesh" },
    sheet("hole", roundRect(5.8, 2, 0.5, 2), top(0, 21.3, -2.5), { weight: 0.25, lift: 0.08 }),
  ];
  return pad({ wire: "dualshock", lobe: 47, r: 25.2, lift: 44.4, grip: [15, 64.4, 17, 14, -38, 0.4, -31, 18], middle: [42, 5.1], flank: [32.1, [10.6, 5.3, 0, -8, -15.9]], shoulder: [45.5, 39, -29.3, -10.2, -28.9], keys: [13, 5.8], select: [-14.4, 0.4], start: [14.4, 0.4], plug: place(110, 6, -130, 0, 70, 0), coil: [-50, -120], tail: 105, more, plain: true }, lay);
}
