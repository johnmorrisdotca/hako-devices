// The controller of the white console of 1998 (HKT-7700): 140 mm across (two museums' records), about 146 mm long, and 80 mm tall as it lies (the Science Museum Group's record).
// Its outline and the places of its keys are taken from a public domain photograph taken at its face (Wikimedia Commons, Sega-Dreamcast-Cont-n-VMU, by Evan-Amos): the two halves of that outline are laid over each other,
// because the photograph looks a little from the right, and a few smooth curves are fitted to their mean. The body is built along those curves, so its edge, its silhouette and the light on it run smoothly.
// The open end with its two slots and the triggers are measured on photographs that may only be looked at. Heights are estimates.
import * as THREE from "three";
import { WIRES } from "../../moving.ts";
import { roundButton } from "../buttons.ts";
import { filleted } from "../forms.ts";
import type { Material, Vec3 } from "../kit.ts";
import type { Lay } from "../placing.ts";
import { padGeometry, reach, swell } from "../shell.ts";
import { cable, circle, facing, type Gadget, inset, moveAll, type Piece, type Point, type Press, place, pushed, roundRect, sheet, solid, surface, trailing, turned } from "../solid.ts";
import { layWire } from "../wire.ts";
import { crossOf } from "./consoles-early.ts";
import { chain, cut, mended, outlineOf, type Post, posts, type Ring, type Shell, type Strip, worked } from "./controller-shell.ts";
import { arms, button, buttonCrown, dpad } from "./controllers.ts";
import { curveAt, ease, part } from "./controllers-gamecube.ts";
import { layer } from "./flat-shell.ts";
import { seam } from "./parts.ts";
import { printed } from "./printed.ts";

/** The round middle part: its middle, the radius of the line round it on the face, and the radius of its far edge, which is the outline there. */
const DISC = [-18.5, 50, 54.8] as const;
const rad = (degrees: number) => (degrees * Math.PI) / 180;
/**
 * The right half of the outline as a few curves, from the middle of the far edge round the wing and the grip to the middle of the arch between the grips: the places it passes [x, z] and the way it heads
 * there in degrees (0 is across to the right, 90 towards the player). Between two places it is one curve that leaves and arrives along those ways; a place given twice is a corner. The far edge is a circle
 * about the middle of the round part, the end of the grip a circle of 4.6 mm. The left half is the same. A fourth number sets the posts that many times closer on the way to that place: under the
 * end of the arch the underside falls steeply to the grip, within 10 mm.
 */
const HALF: readonly (readonly [number, number, number, number?])[] = [
  [0, DISC[0] - DISC[2], 0], [42.59, -52.99, 51], [42.59, -52.99, 17.2], [59.3, -47.8, 17.2], [63.9, -43.6, 68], [70, -6, 90], [64.8, 40, 102.5],
  [51.37, 70.94, 125], [47.12, 72.87, 186], [43.37, 70.1, 247], [37.9, 53.2, 262], [33.5, 48.9, 193], [24, 47.01, 189.4], [0, 45, 180],
];
const flip = ([x, z]: Point): Point => [-x, z];
/** The posts all the way round, the left half mirrored, and the outline through them. Their number can be divided by four, so that every second and every fourth of them are the same on both halves. */
const round = (step: number, turn: number): Post[] => {
  const half = posts(HALF, step, turn, posts(HALF, step, turn).length % 2 ? 0 : 1);
  return [...half, ...half.slice(1, -1).reverse().map(({ at, way }) => ({ at: flip(at), way: flip(way) }))];
};
const PLAN: Point[] = outlineOf(round(1.5, 5));
/** The bay the two memory units go into: open at the far end and under the window, 47.8 mm wide. */
const [BAY, END] = [23.9, -0.1];
const MOUTH = DISC[0] - Math.sqrt(DISC[2] ** 2 - BAY ** 2);
/** The far edge under the raised part, which is 48.8 mm wide, and the floor of the bay from above, which is a part of its own. */
const FAR: Point[] = Array.from({ length: 13 }, (_, k): Point => [DISC[2] * Math.sin(((k - 6) / 6) * Math.asin(24.4 / DISC[2])), DISC[0] - DISC[2] * Math.cos(((k - 6) / 6) * Math.asin(24.4 / DISC[2]))]);
const FLOOR: Point[] = [[-BAY - 0.3, END + 0.3], [-BAY - 0.3, MOUTH + 0.2], ...FAR.slice(1, -1), [BAY + 0.3, MOUTH + 0.2], [BAY + 0.3, END + 0.3]];

/** The levels: the face at the line round the middle part, the underside of the raised part with the window, the floor of the bay and the shelf between its two slots. */
const [FACE, DECK, LOW, SHELF] = [66.5, 67, 30, 48.5];
/**
 * Where a grip begins to fall away from the level tongue with the start key: a soft fold from the line round the middle part to the corner of the arch, seen on the photograph, drawn here on the right.
 * A grip falls by how far a place is from that fold and from the level wing behind it, a step across the grip counting for a third of a step along it: so the face has no step in it anywhere.
 * The two distances are joined softly, so no crease runs where they are the same. The fold runs outwards on its way to the arch, towards the places beside it: those count as a little farther
 * (`ALONG`: by how much at most, and from where to where along the grip), so the top of a grip never rises again on its way to the tip. How far the grips fall is an estimate.
 */
const FOLD: readonly Point[] = [[27.5, 10], [27.5, 24], [37, 50.5]];
const ACROSS = 0.35;
const ALONG = [6.5, 24, 86] as const;
const fall = (x: number, z: number) => {
  const across = Math.abs(x);
  const beside = ACROSS * (across - FOLD[1][0] - part((z - FOLD[1][1]) / (FOLD[2][1] - FOLD[1][1])) * (FOLD[2][0] - FOLD[1][0]));
  if (z <= 16 || (z <= FOLD[2][1] && beside <= 0)) return 0;
  let d = 99;
  for (let i = 0; i + 1 < FOLD.length; i++) {
    const [ax, az, bx, bz] = [FOLD[i][0] * ACROSS, FOLD[i][1], FOLD[i + 1][0] * ACROSS, FOLD[i + 1][1]];
    const t = part(((across * ACROSS - ax) * (bx - ax) + (z - az) * (bz - az)) / ((bx - ax) ** 2 + (bz - az) ** 2));
    d = Math.min(d, Math.hypot(across * ACROSS - ax - t * (bx - ax), z - az - t * (bz - az)));
  }
  d += ALONG[0] * (Math.max(0, beside) / (Math.max(0, beside) + 3)) * Math.sin(Math.PI * part((z - ALONG[1]) / (ALONG[2] - ALONG[1]))) ** 2;
  const soft = part(1 - Math.abs(z - 16 - d) / 12);
  d = Math.max(0, Math.min(d, z - 16) - 3 * soft * soft);
  return (1.6 * d * d) / (d + 12);
};
/** The top of the body before its edge is rounded: the middle part a low dome, the wings falling a little outwards, the far edge falling away a little, and the grips falling towards their tips. */
const crown = (x: number, z: number) => {
  const out = Math.hypot(x, z - DISC[0]) / DISC[1];
  return FACE + 1.8 * (1 - Math.min(1, out) ** 2) - 1.5 * part((out - 1) / 0.4) ** 2 - 2.5 * part((-52 - z) / 22) ** 2 - fall(x, z);
};
/** The underside along the middle, from the far edge to the arch: the housing of the bay, which it lies on, and the rise to the arch. The far edge is a bow, and the housing follows it. */
const MIDDLE: readonly Point[] = [[-74, 27], [-66, 20], [-56, 10], [-46, 3], [-36, 0], [-20, 0], [-6, 4], [8, 14], [22, 27], [34, 37], [45, 42], [75, 42]];
/** The underside under a wing and its grip: the thin wing, and the grip coming down to the table near its tip. */
const BACK: readonly Point[] = [[-75, 41], [-50, 40], [-34, 37], [-20, 30], [-4, 19], [14, 9], [32, 3], [48, 0], [62, 0], [75, 1.5]];
/**
 * How much a place of the underside belongs to a grip: the inner wall of a grip is 9 mm across and stands beside the housing of the bay. On its way to the player it leans outwards by 7 mm (`LEAN`: from
 * where to where), as the grips do, so that it runs into the inner corner of the grip, where the outline turns: the lip of the arch stays thin up to that corner.
 */
const LEAN = [7, 10, 48] as const;
const grip = (x: number, z: number) => part((Math.abs(x) - 27 - LEAN[0] * ease(part((z - LEAN[1]) / (LEAN[2] - LEAN[1])))) / 9);
const belly = (x: number, z: number) => {
  const middle = curveAt(MIDDLE, z - 0.011 * Math.min(Math.abs(x), 45) ** 2);
  return middle + (curveAt(BACK, z) - middle) * ease(grip(x, z));
};
/** The hollow a trigger hangs in and turns into, under each wing beside the housing of the bay: its walls are upright. How far it goes is an estimate. */
const ROOF = 49;
const HOLLOW = [31.5, 52.5, -31.5] as const;
/** The rim where the two shells meet, 9 mm under the top all the way round; over a hollow it is just above the hollow's roof, so that the roof ends in one straight edge. */
const rim = (x: number, z: number) => {
  const level = crown(x, z) - 9;
  return level + (ROOF + 0.4 - level) * ease(part((Math.abs(x) - 26) / 5)) * ease(part((58 - Math.abs(x)) / 5)) * part((-28 - z) / 3);
};
/** The two shells, by how far in from the outline a place is: each is rounded into the rim, the top of a grip widely and the lip of the arch between them tightly. The roof of a hollow is flat, and comes up to the rim at the far edge. */
const over: Shell = (x, z, d = reach(PLAN, x, z)) => {
  const wide = ease(part((Math.abs(x) - 30) / 8));
  return rim(x, z) + (crown(x, z) - rim(x, z)) * swell(d, 5 + part((z - 10) / 30) * (7.5 * wide - 1.5));
};
const under: Shell = (x, z, d = reach(PLAN, x, z)) => rim(x, z) - (rim(x, z) - belly(x, z)) * swell(d, 2 + 10 * grip(x, z));
const roof: Shell = (x, z, d = reach(PLAN, x, z)) => ROOF + (rim(x, z) - ROOF) * (1 - part(d / 0.5));

const TOPS: readonly Ring[] = [[0, 0, 1], [0.35, 0.05, 1], [1.1, 0.1, 1], [2.4, 0.15, 1], [4.2, 0.25, 1], [6.5, 0.4, 1], [10, 0.55, 1]];
const UNDERS: readonly Ring[] = [[0, 0, 1], [0.5, 0.06, 1], [1.5, 0.14, 1], [3.2, 0.25, 1], [6, 0.4, 1], [8, 0.47, 1], [10, 0.55, 1]];
/**
 * The underside for the drawing. A drawing shows a face whole or not at all, by whether its middle is hidden, so a tall face that is half hidden leaves a tooth as tall as itself in the outline.
 * The side of a grip is 54 mm tall: here it is cut into steps of 2.4 mm.
 */
const DRAWN: readonly Ring[] = [...Array.from({ length: 22 }, (_, k): Ring => [12 * (1 - Math.sqrt(1 - (k / 22.5) ** 2)), (12 * (1 - Math.sqrt(1 - (k / 22.5) ** 2))) / 18, 1]), [10, 0.55, 1]];
/**
 * The strip of the underside where a grip and its wing come down steeply from the housing of the bay, from above: from where to where across, and how far apart the points stand there, across the fall
 * and along it. They stand closer for the drawing, for the same reason. The strip leans outwards with the inner wall of the grip.
 */
const STEEP: Strip = [25.5, 37.5, 1.5, 4, LEAN[0] / (LEAN[2] - LEAN[1]), LEAN[1]];
const STEEP_DRAWN: Strip = [25.5, 37.5, 0.75, 3, LEAN[0] / (LEAN[2] - LEAN[1]), LEAN[1]];

/**
 * The body, drawn from above. Rings of points follow the outline at set depths inside it, each point straight in from its post, so the rounded edge, the silhouette and the bands of light all run along
 * the outline. The middle of a part is where the nearest edge becomes another one, and no ring goes more than its share of the way there. Inside the last ring the shell is nearly level: points every
 * few millimetres fill it, joined into even triangles. For the mesh the bay and the two hollows are then cut out along straight lines, and their upright walls stand on the cuts. A drawing gets the
 * body whole, without the bay and the hollows: what is seen through the window is then the body, and no wall inside it is drawn. It gets the two shells apart, as two solids that meet at the rim: a
 * drawing strokes the edge of what it sees of a solid, so where a grip hides a part of the underside, one solid would get a second stroke beside the grip's own edge. As two, the upper shell is drawn
 * over the lower one, and the rim between them is a line, as the seam is on the real one. Each shell's stroke is written with its fill (a weight under 1.4), which halves what the two outlines cost.
 */
function hullOf(step: number, turn: number): { mesh: THREE.BufferGeometry; upper: THREE.BufferGeometry; lower: THREE.BufferGeometry } {
  const { flat, lift, wall, depth, done } = worked(round(step, turn));
  const made: Point[] = [];
  /** A shell with the bay cut out of it: its two sides, and the part before the end of the bay. */
  const bayed = (shapes: readonly Point[][]) => {
    const [left, rest] = cut(shapes, 0, -BAY, made);
    const [strip, right] = cut(rest, 0, BAY, made);
    return { left, right, near: cut(strip, 1, END, made)[1] };
  };
  const face = flat(TOPS, 6);
  lift(flat(TOPS, 3), over, 1);
  const upper = done();
  lift(flat(DRAWN, 8, STEEP_DRAWN), under, -1);
  const lower = done();
  const top = bayed(face);
  const low = bayed(flat(UNDERS, 8, STEEP));
  /** The underside of a wing with its hollow cut out of it: the roof of the hollow, and the rest. */
  const hollowed = (shapes: readonly Point[][], side: 1 | -1) => {
    const across = (those: readonly Point[][], x: number) => {
      const [before, after] = cut(those, 0, side * x, made);
      return side > 0 ? [before, after] : [after, before];
    };
    const [far, near] = cut(shapes, 1, HOLLOW[2], made);
    const [inner, rest] = across(far, HOLLOW[0]);
    const [roofed, outer] = across(rest, HOLLOW[1]);
    return { roofed, rest: [...near, ...inner, ...outer] };
  };
  const wings = { left: hollowed(low.left, -1), right: hollowed(low.right, 1) };
  // a cut that ends inside a shell, or at the rim the two shells share, leaves a point on the side of a shape that was not cut: every shape gets those points
  const loose = [
    ...made.filter(([x, z]) => Math.abs(depth(x, z)) < 1e-6),
    ...[-1, 1].flatMap((side): Point[] => [[side * BAY, END], [side * HOLLOW[0], HOLLOW[2]], [side * HOLLOW[1], HOLLOW[2]]]),
  ].filter((p, i, all) => all.findIndex((q) => q[0] === p[0] && q[1] === p[1]) === i);
  const [roofs, tops, lows] = [[wings.left.roofed, wings.right.roofed], [top.left, top.right, top.near], [wings.left.rest, wings.right.rest, low.near]].map((parts) => parts.map((part) => mended(part, loose)));
  lift(tops.flat(), over, 1);
  lift(lows.flat(), under, -1);
  lift(roofs.flat(), roof, -1);
  for (const [k, side] of ([-1, 1] as const).entries()) {
    wall(chain(lows[k], 0, side * BAY, -99, END), under, chain(tops[k], 0, side * BAY, -99, END), over, [-side, 0]);
    wall(chain(lows[k], 0, side * HOLLOW[0], -99, HOLLOW[2]), under, chain(roofs[k], 0, side * HOLLOW[0], -99, HOLLOW[2]), roof, [side, 0]);
    wall(chain(lows[k], 0, side * HOLLOW[1], -99, HOLLOW[2]), under, chain(roofs[k], 0, side * HOLLOW[1], -99, HOLLOW[2]), roof, [-side, 0]);
    const [from, to] = side > 0 ? [HOLLOW[0], HOLLOW[1]] : [-HOLLOW[1], -HOLLOW[0]];
    wall(chain(lows[k], 1, HOLLOW[2], from, to), under, chain(roofs[k], 1, HOLLOW[2], from, to), roof, [0, -1]);
  }
  wall(chain(lows[2], 1, END, -BAY, BAY), under, chain(tops[2], 1, END, -BAY, BAY), over, [0, -1]);
  return { mesh: done(), upper, lower };
}

type Frame = ReturnType<typeof place>;
const top = (x: number, z: number, lift = 0) => facing.top(x, crown(x, z) + lift, z);
/** A shape drawn from above, [x, z], as a shape on a face that looks up. */
const above = (points: readonly Point[]): Point[] => points.map(([x, z]): Point => [x, -z]);
/** The line round the middle part on the face: a circle, which widens over the last 25 degrees towards the corners of the outline beside the wings. It ends where the top turns down to its edge, 5 mm in from the outline. */
const ROUND: Point[] = Array.from({ length: 87 }, (_, k): Point => {
  const a = 51 + 3 * k;
  const r = DISC[1] + (DISC[2] - DISC[1]) * ease(part((76 - Math.min(a, 360 - a)) / 25));
  return [r * Math.sin(rad(a)), DISC[0] - r * Math.cos(rad(a))];
}).filter(([x, z]) => reach(PLAN, x, z) > 5);
/** A thin line lying on the top of the body through places [x, z], `wide` across. */
const lineOn = (points: readonly Point[], wide: number): THREE.BufferGeometry =>
  surface(
    [1, -1].map((side) =>
      points.map(([x, z], i): Vec3 => {
        const [a, b] = [points[Math.max(0, i - 1)], points[Math.min(points.length - 1, i + 1)]];
        const half = (side * wide) / 2 / Math.hypot(b[0] - a[0], b[1] - a[1]);
        const [px, pz] = [x - half * (b[1] - a[1]), z + half * (b[0] - a[0])];
        return [px, over(px, pz) + 0.25, pz];
      }),
    ),
  );
/** The body is worked out once: every state of the controller has the same one. */
const made: { hull?: ReturnType<typeof hullOf> } = {};
const hull = () => {
  made.hull ??= hullOf(3, 8);
  return { mesh: made.hull.mesh.clone(), upper: made.hull.upper.clone(), lower: made.hull.lower.clone() };
};

/** The raised part with the window, from above: it runs to the far edge, and its other end is half an oval. Its top, and the thin wall that carries the walls of the bay up to it, which is open at the far end. */
const oval = (half: number, deep: number) => Array.from({ length: 21 }, (_, k): Point => [-half * Math.cos((Math.PI * k) / 20), -22 + deep * Math.sin((Math.PI * k) / 20)]);
const ISLAND: Point[] = [...[...FAR].reverse(), ...oval(24.4, 23.5)];
const WALL: Point[] = [FAR[0], ...oval(24.4, 23.5), FAR[12], [BAY + 0.05, MOUTH], ...oval(BAY + 0.05, 23.05).reverse(), [-BAY - 0.05, MOUTH]];
/** The raised part is a wedge: 2.5 mm thick, it stands hardly over the face at the player's end and 4.5 mm higher at the far end. This leans a flat part of it so. */
const wedge = (shape: THREE.BufferGeometry) => shape.applyMatrix4(new THREE.Matrix4().set(1, 0, 0, 0, 0, 1, 0, 0, 0, 0.06, 1, 0, 0, 0, 0, 1));
/** The window, 34 mm from the end of the bay: the screen of a memory unit in the upper slot lies under it. */
const WINDOW: Point[] = roundRect(31, 27.4, 2, 3).map(([x, y]): Point => [x, y + 34]);

/** The stick: a low cone with a bowl in it, and in the bowl a ball with a stem and a round cap, which lean together about the ball the way the cap is pushed. */
const stick = (body: Material, key: Material, at: Frame): Piece[] => {
  const press: Press = { names: ["up", "down", "left", "right"].map((way) => `stick-${way}`), travel: 1.1 };
  const upright = at.clone().multiply(place(0, 0, 0, 90, 0, 0));
  return [
    turned(body, [[14.7, -1], [14.7, 0], [12.4, 5.4], [11.4, 6.3], [10.4, 5.8], [9.9, 2.2]], upright, { weight: 0.8, crease: 180 }, 36, 18),
    sheet("hole", circle(9.9, 24), at.clone().multiply(place(0, 0, 2.2)), { weight: 0, lift: 0, only: "mesh" }),
    solid(key, roundButton(4.6, 3, { dome: 2, edge: 1 }), at, { weight: 0, only: "mesh", press }),
    solid(key, roundButton(9.7, 4.5, { dome: 1.5, edge: 1.4 }), at.clone().multiply(place(0, 0, 9.2)), { weight: 0.8, press, line: roundButton(9.7, 4.5, { edge: 0.01, seg: 18 }) }),
    sheet(key, circle(9.7, 28), at.clone().multiply(place(0, 0, 9.2, 180, 0, 0)), { weight: 0, lift: 0, only: "mesh", press }),
    turned(key, [[8.4, 2.4], [7.6, 4.6], [5.2, 7], [4.6, 9.2]], upright, { only: "mesh", press }, 20, 12),
  ];
};

/** The plug, its shoulder at z = 0 and its nose towards +Z: a flat grey grip, a metal nose and the sleeve the cord leaves through. Its sizes are judged from photographs: nobody states them. */
const plug = (mat: Material, at: Frame): Piece[] =>
  moveAll(at, [
    turned(mat, [[2.6, 0], [3.6, 1], [4.2, 9], [5, 10]], place(0, 0, -36, 90, 0, 0), { weight: 0.5, plain: true }, 16, 10),
    pushed(mat, roundRect(23, 11, 2, 3), 26, 1, place(0, 0, -26), { weight: 0.9 }, 2),
    pushed("stick-steel", roundRect(13.2, 8.6, 2, 2), 9, 0.4, place(), { weight: 0.6, plain: true }, 1),
    sheet("hole", roundRect(11.2, 6.4, 1.2, 2), place(0, 0, 9), { weight: 0.25, lift: 0.06 }),
  ]);

/** The controller as it lies on a table, on the housing of its bay and on its two grips, its face level. Its whole cord leaves at the player's end, as on the real one, and lies before it in a coil with the plug beside it, or runs to where `lay` says the plug is. */
export function dreamcastController(lay?: Lay): Gadget {
  const run = WIRES["dreamcast-controller"];
  const [body, deck, key]: Material[] = ["unit-white", "unit-shade", "pad-grey"];
  const round4 = (name: string, mat: Material, shade: Material, x: number, z: number): Piece[] => [
    ...button(name, 1.2, mat, 5.4, 3, top(x, z), { dome: 0.8, edge: 0.9 }),
    ...printed(shade, name.toUpperCase(), 4.2, top(x, z, 3), { weight: 0.14, on: buttonCrown(4.5, 0.8), only: "mesh", press: { names: [name], travel: 1.2 } }),
  ];
  const start = filleted([[0, 8, 1.4], [-7.5, -4.5, 1.4], [7.5, -4.5, 1.4]], 3);
  const trigger = (side: 1 | -1): Piece =>
    pushed(key, roundRect(15, 27, 3, 3), 5, 1.5, facing.back(side * 42, 36, -45), { weight: 0.8, crease: 180, press: { names: [side < 0 ? "l" : "r"], travel: 9, tips: { at: [0, 13.5], towards: [0, -1], reach: 27 } } }, 2);
  const socket = (y: number): Piece[] => [
    solid("plug-grey", layer(roundRect(33, 11.5, 1, 2), 0, 4.6, [roundRect(30.6, 9, 0.6, 2)]), facing.back(0, y, END), { weight: 0, only: "mesh" }),
    sheet("hole", roundRect(30.6, 9, 0.6, 2), facing.back(0, y, END), { weight: 0, lift: 0.05, only: "mesh" }),
  ];
  const pieces: Piece[] = [
    trigger(-1),
    trigger(1),
    // the dark housing a trigger hangs from, on the roof of its hollow
    ...([-1, 1] as const).map((side) => sheet("pad-ash", ([[33.4, -33.4], [50.6, -33.4], [50.6, -50], [43.3, -51.2], [36, -58.2], [33.4, -60.4]] as Point[]).map(([x, z]): Point => [side * x, z]), facing.bottom(0, ROOF, 0), { weight: 0, lift: 0.12, only: "mesh" })),
    ...((shell) => [
      solid(body, shell.mesh, place(), { weight: 0, crease: 180, only: "mesh" }),
      solid(body, shell.lower, place(), { weight: 1.3, crease: 180, only: "drawing" }),
      solid(body, shell.upper, place(), { weight: 1.3, crease: 180, only: "drawing" }),
    ])(hull()),
    // the floor of the bay, the shelf between the two slots and the socket at the end of each
    solid(body, padGeometry(FLOOR, (x, z, d) => (d < 0.05 ? belly(x, z) : LOW), belly, 6), place(), { weight: 0, only: "mesh" }),
    solid(body, layer(above([[-BAY - 0.2, END + 0.2], [BAY + 0.2, END + 0.2], [BAY + 0.2, -64], [-BAY - 0.2, -64]]), 0, 1.5), facing.top(0, SHELF, 0), { weight: 0, only: "mesh" }),
    // the face over the end of the bay, where the raised part is round and the bay is not
    solid(body, layer(above([[-BAY - 0.3, END + 0.4], [BAY + 0.3, END + 0.4], [BAY + 0.3, -20.1], [-BAY - 0.3, -20.1]]), 0, 1.5), facing.top(0, FACE - 0.2, 0), { weight: 0, only: "mesh" }),
    ...socket(59),
    ...socket(38.6),
    // the raised part: the wall it stands on, and its top with the window
    solid(deck, wedge(layer(above(WALL), -15, 0)), facing.top(0, DECK, 0), { weight: 0, only: "mesh" }),
    solid(deck, wedge(layer(above(ISLAND), 0, 2.5, [WINDOW], [0, 0.8])), facing.top(0, DECK, 0), { weight: 1, line: wedge(layer(above(ISLAND), 0, 2.5, [WINDOW])) }),
    ...printed("plug-grey", "Dreamcast", 2.9, facing.top(0, DECK + 2.5, -56.5), { wide: 18.5, on: (_, y) => 0.06 * (56.5 + y) }),
    ((line) => ({ ...line, mesh: wedge(line.mesh) }))(seam([...roundRect(34.4, 31.9, 3.5, 3), roundRect(34.4, 31.9, 3.5, 3)[0]].map(([x, y]): Point => [x, y + 34]), 0.4, facing.top(0, DECK + 2.54, 0), { mat: "usb-white-shade", weight: 0, only: "mesh" })),
    // the line round the middle part, from the corner beside the right wing round the player's side to the corner beside the left wing
    solid("unit-shade", lineOn(ROUND, 0.7), place(), { weight: 0.4, line: lineOn(ROUND, 0.16) }),
    ...stick(body, key, top(-51, -26.5, -1.5)),
    ...dpad(key, 22.5, 8.6, 3.6, top(-41.7, 4)),
    sheet(key, crossOf(22.5, 8.6), top(-41.7, 4).multiply(place(0, 0, 0, 180, 0, 0)), { weight: 0, lift: 0, only: "mesh", press: arms() }),
    ...round4("y", "pad-mint", "pad-green", 45.7, -26.4),
    ...round4("x", "pad-yellow", "buttercup-shade", 32.7, -14.1),
    ...round4("b", "pad-azure", "pad-blue", 59.1, -14.4),
    ...round4("a", "button-scarlet", "red-shade", 45.8, -2.2),
    sheet("hole", inset(start, -0.5), top(0, 33), { weight: 0, lift: 0.08, only: "mesh" }),
    pushed(key, start, 2.6, 0.8, top(0, 33), { weight: 0.6, crease: 180, press: { names: ["start"], travel: 0.8 } }, 2),
    ...printed("console-stone", "START", 2.1, facing.top(0, 0, 40.4), { wide: 8.6, on: (x, y) => over(x, 40.4 - y) }),
    // the ribbed sleeve the cord leaves through, in the middle of the arch at the player's end
    turned("pad-grey", [[4.6, 0], [4.6, 3], [4, 3.4], [4, 5], [4.4, 5.4], [4.4, 7], [3.8, 7.4], [3.8, 9], [4.2, 9.4], [4.2, 11], [3.4, 13], [2.6, 18]], place(0, 52, 44.3, 90, 0, 0), { weight: 0, plain: true, only: "mesh" }, 16, 10),
    turned("pad-grey", [[4.6, 0], [4.2, 11], [3.4, 13], [2.6, 18]], place(0, 52, 44.3, 90, 0, 0), { weight: 0.4, crease: 180, plain: true, only: "drawing" }, 16, 10),
  ];
  const plugAt = lay?.plug ?? place(100, 5.5, 128, 0, 115, 0);
  const nose = new THREE.Vector3(0, 0, 1).transformDirection(plugAt);
  const to = new THREE.Vector3(0, 0, -36).applyMatrix4(plugAt).toArray() as Vec3;
  return {
    pieces: [cable("pad-dove", layWire({ from: [0, 52, 62.3], out: [0, 1], to, into: [nose.x, nose.z], length: run.length, thick: run.thick, coil: lay?.coil ?? [0, 160] }), run.thick), ...trailing(plug(key, plugAt)), ...pieces],
    prints: [],
  };
}
