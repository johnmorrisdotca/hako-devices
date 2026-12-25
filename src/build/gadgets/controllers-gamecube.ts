// The controller of the cube-shaped console of 2001 (DOL-003): 139.7 mm across and 101.6 mm long, and 63.5 mm tall as it lies (the Computer History Museum's record, in inches).
// Its outline and the places of its keys are followed on a public domain photograph taken straight at its face (Wikimedia Commons, Gamecube-controller-breakdown, by Evan-Amos), in that photograph's pixels, and
// its heights on the view from the side in the same picture. No name on any side: only the letters that say which key is which, in plain strokes of our own.
import * as THREE from "three";
import { WIRES } from "../../moving.ts";
import { roundButton } from "../buttons.ts";
import type { Material, Vec3 } from "../kit.ts";
import type { Lay } from "../placing.ts";
import { type Inside, padGeometry, reach, swell } from "../shell.ts";
import { cable, circle, facing, type Gadget, inset, moveAll, type Piece, type Point, type Press, place, pushed, roundRect, sheet, skin, solid, stud, trailing, turned } from "../solid.ts";
import { layWire } from "../wire.ts";
import { crossOf } from "./consoles-early.ts";
import { arms, button, dpad, letter } from "./controllers.ts";
import { seam } from "./parts.ts";

/** The photograph: its pixels to a millimetre, and the pixel that is the middle of the controller. */
const PX = 7.91;
const mm = ([px, py]: Point): Point => [(px - 637.5) / PX, (py - 460) / PX];
/** The left half of the outline, from the middle of the far edge round the left grip to where the grip meets the drum of the direction pad, and from where the arch between the two drums leaves that drum to the middle of the arch. The right half is the same. */
const GRIP: readonly Point[] = [
  [637.5, 45], [590, 47], [550, 52], [500, 60], [450, 69], [400, 83], [350, 93], [300, 110], [247, 130], [199, 152], [165, 177], [141, 200], [125, 225], [117, 250], [108, 300], [104, 350],
  [99, 400], [96, 450], [91, 500], [88, 550], [86, 600], [85, 650], [85, 700], [90, 750], [99, 800], [112, 832], [130, 855], [152, 868], [176, 872], [200, 868], [220, 856], [238, 835],
  [251, 800], [262, 750], [270, 700], [279, 650], [290, 600], [301, 556],
];
const ARCH: readonly Point[] = [[514, 414], [540, 408], [590, 401], [637.5, 399]];
/** Between the two the body ends inside the drum, on a circle 3.5 mm in from the drum's wall: the drum hides the edge above its flat bottom, and under it the body's rounded edge laps over the rim of that bottom, as on the real one. */
const hug: Point[] = Array.from({ length: 9 }, (_, k): Point => [-22.9 + 14.8 * Math.cos(((185 + 13.25 * k) * Math.PI) / 180), 13 + 14.8 * Math.sin(((185 + 13.25 * k) * Math.PI) / 180)]);
const left = [...GRIP.map(mm), ...hug, ...ARCH.map(mm)];
const PLAN: Point[] = [...left, ...left.slice(1, -1).reverse().map(([x, z]): Point => [-x, z])];

/** The middles of the round parts of the face, [x, z]: the lobe of the stick (the lobe of the keys is its mirror), the lobe of the direction pad (the yellow stick's is its mirror) and the large key. */
const STICK: Point = [-42.8, -18.3];
const PAD: Point = [-22.9, 13];
const A: Point = [42.2, -17.7];
/** The level of the middle panel, and of the lobes and the grips' shoulders, which stand a little over it. */
const [PANEL, FACE, DRUM] = [52.5, 55, 55.6];
export const part = (k: number) => Math.min(1, Math.max(0, k));
export const ease = (k: number) => k * k * (3 - 2 * k);
/** How much a place lies inside one of the two drums, which are solids of their own and hide the body there (it fades out over the neck beside a drum), and how much it belongs to the upright wall of the arch between them. */
const drum = (x: number, z: number) => ease(part((24 - Math.hypot(Math.abs(x) - 22.9, z - 13)) / 8));
const arch = (x: number, z: number) => Math.max(drum(x, z), part((30 - Math.abs(x)) / 8) * part((z + 25) / 6));
/** The rim where the two shells meet: it falls from the far edge to the tips of the grips, as the seam does in the view from the side, and is level round the drums. */
const rim = (x: number, z: number) => 29.8 - 0.25 * z + (44 - 29.8 + 0.25 * z) * arch(x, z);
/** A height along a run of [place, height], through its points in one smooth curve and never under the table. */
export const curveAt = (run: readonly Point[], along: number): number => {
  const i = Math.min(run.length - 2, Math.max(0, run.findIndex(([a]) => a > along) - 1));
  const [p0, p1, p2, p3] = [run[Math.max(0, i - 1)], run[i], run[i + 1], run[Math.min(run.length - 1, i + 2)]];
  const t = part((along - p1[0]) / (p2[0] - p1[0]));
  const [m1, m2] = [((p2[1] - p0[1]) / (p2[0] - p0[0])) * (p2[0] - p1[0]), ((p3[1] - p1[1]) / (p3[0] - p1[0])) * (p2[0] - p1[0])];
  return Math.max(0, (2 * t ** 3 - 3 * t * t + 1) * p1[1] + (t ** 3 - 2 * t * t + t) * m1 + (3 * t * t - 2 * t ** 3) * p2[1] + (t ** 3 - t * t) * m2);
};
/** The underside from the far edge to the tips of the grips, as the view from the side has it: the hump behind the triggers, the waist, and the backs of the grips, which it lies on. */
const BACK: readonly Point[] = [[-60, 12], [-45, 5], [-36, 1], [-30, 0], [-24, 1.5], [-11, 14], [-1, 10.6], [5, 6.6], [11.4, 4], [17.7, 1.7], [24, 0.4], [30.3, 0], [36.7, 0.4], [43, 1.5], [49.3, 3], [60, 6]];
/** The underside between the grips: the same hump, a little less deep, then a rise to the arch, where the body is hardly thicker than the two drums. No photograph shows this from the side: an estimate from the shading of the view of the back. */
const MIDDLE: readonly Point[] = [[-60, 14], [-50, 9], [-42, 4.5], [-34, 2], [-28, 2.5], [-22, 7], [-16, 15], [-10, 24.5], [-6, 29], [0, 31], [10, 33], [60, 33]];
/** The underside: the grips' run at the sides and the middle's between them. */
const belly = (x: number, z: number) => curveAt(MIDDLE, z) + (curveAt(BACK, z) - curveAt(MIDDLE, z)) * ease(part((Math.abs(x) - 22) / 18));
/** The top of the body before its edge is rounded: the panel, the lobes over it, the far edge falling away, and the grips falling towards their tips. */
const crown = (x: number, z: number) => {
  const lobe = ease(part((27 - Math.hypot(Math.abs(x) + STICK[0], z - STICK[1])) / 7));
  const shoulder = ease(part((Math.abs(x) - 38) / 8)) * ease(part((z + 22) / 8));
  const t = Math.max(0, z - 14);
  const fall = part((Math.abs(x) - 40) / 5) * (1 - drum(x, z)) * (0.012 * t * t + 0.38 * t);
  return PANEL + (FACE - PANEL) * Math.max(lobe, drum(x, z), shoulder) - 4 * part((-30 - z) / 22) ** 2 - fall;
};
const over: Inside = (x, z, d) => rim(x, z) + (crown(x, z) - rim(x, z)) * swell(d, 9 - 5.5 * arch(x, z));
const under: Inside = (x, z, d) => rim(x, z) - (rim(x, z) - belly(x, z)) * swell(d, 10 - 4 * drum(x, z));

/** The hollow a trigger goes down into, cut out of the lower shell under the rim, as the views of the back and of the side have it. From above it takes the trigger's width (the right one's; the left is its mirror) from the far edge towards the player,
 * on the lines of the 2.5 mm grid the body is cut from, so that its walls stand upright; it is open between the height of its floor and that of its roof. How deep it goes behind the trigger is an estimate. */
const [HOLLOW, DEEP, CHIN, ROOF] = [[33.75, 58.75], -28.75, 13.7, 33.5] as const;
const hollow = (x: number, z: number) => Math.abs(x) > HOLLOW[0] && Math.abs(x) < HOLLOW[1] && z < DEEP;
/** The underside of the mesh: over a hollow only the upper shell is left, down to the hollow's roof, which is level as far as the last points of the grid before the rim: its edge is then one straight line from behind. */
const cut: Inside = (x, z, d) => (hollow(x, z) ? ROOF : under(x, z, d));
/** The far edge of the body at a place across it, on the side of a hollow. */
const farEdge = (x: number) => {
  let z = -60;
  while (reach(PLAN, x, z) <= 0) z += 0.1;
  return z;
};
const across = (side: 1 | -1) => Array.from({ length: 12 }, (_, k) => side * (32.5 + 2.5 * k));
/** What is left of the lower shell under a hollow: the hump as it was, as high as the hollow's floor, cut across at each line of the grid. */
const chin = (side: 1 | -1): THREE.BufferGeometry => {
  const low = (x: number, z: number) => under(x, z, reach(PLAN, x, z));
  return skin(
    across(side).map((x) => {
      let [far, near] = [farEdge(x), DEEP + 1.25];
      // where the far wall is as high as the floor
      for (let i = 0; i < 24; i++) [far, near] = low(x, (far + near) / 2) > CHIN ? [(far + near) / 2, near] : [far, (far + near) / 2];
      return [[x, CHIN, DEEP + 1.25] as Vec3, [x, CHIN, far] as Vec3, ...Array.from({ length: 9 }, (_, i): Vec3 => [x, Math.min(CHIN, low(x, far + ((DEEP + 1.25 - far) * (i + 1)) / 9)), far + ((DEEP + 1.25 - far) * (i + 1)) / 9])];
    }),
    40,
  );
};
/** The edge of the upper shell over a hollow: a band along the far edge from the rim down to the roof, so that the hollow's upper edge follows the outline and not the grid. */
const lip = (side: 1 | -1): THREE.BufferGeometry =>
  skin(
    across(side).map((x) => {
      const z = farEdge(x);
      return [[x, rim(x, z), z], [x, ROOF, z], [x, ROOF, z + 3], [x, rim(x, z), z + 3]] as Vec3[];
    }),
    40,
  );

type Frame = ReturnType<typeof place>;
const top = (x: number, z: number, y = FACE) => facing.top(x, y, z);

/** A key bent round the large one like a bean: a band between two circles about the large key's middle, from one angle to another (degrees, clockwise from straight away from the player), with round ends. */
const bean = (from: number, to: number, r = 15, half = 4): Point[] => {
  const at = (radius: number, a: number): Point => [radius * Math.sin((a * Math.PI) / 180), radius * Math.cos((a * Math.PI) / 180)];
  const cap = (a: number, start: number): Point[] => [1, 2, 3, 4, 5].map((k): Point => {
    const [cx, cy] = at(r, a);
    const b = ((start + k * 30) * Math.PI) / 180;
    return [cx + half * Math.sin(b), cy + half * Math.cos(b)];
  });
  const steps = Array.from({ length: 7 }, (_, k) => from + ((to - from) * k) / 6);
  return [...steps.map((a) => at(r + half, a)), ...cap(to, to), ...steps.reverse().map((a) => at(r - half, a)), ...cap(from, from + 180)];
};

/** A trigger, seen from behind the controller, its foot inside the body: an arch from side to side whose top is hollow for the finger, between a low lip towards the underside and a tall flared one beside the face. Followed on the views from the side and of the back. */
const LIPS: readonly Point[] = [[-10, 13.2], [-9.2, 14.5], [-7, 13.6], [-3.5, 11.6], [0, 10.6], [3.5, 11.4], [6, 14.2], [7.6, 17.6], [8.2, 18]];
const scoop = (cuts: number, round: number) =>
  skin(Array.from({ length: cuts }, (_, k) => (LIPS[0][0] * (cuts - 1 - k) + LIPS[LIPS.length - 1][0] * k) / (cuts - 1)).map((y) => Array.from({ length: round + 1 }, (_, i): Vec3 => [-11.5 * Math.cos((Math.PI * i) / round), y, curveAt(LIPS, y) * Math.sin((Math.PI * i) / round) ** 0.6])), 40);

/** A screw down in its hole in the underside, lying on the body there. */
const screw = (x: number, z: number): Piece[] => {
  const low = (px: number, pz: number) => under(px, pz, reach(PLAN, px, pz));
  const out = new THREE.Vector3((low(x + 0.5, z) - low(x - 0.5, z)), -1, (low(x, z + 0.5) - low(x, z - 0.5))).normalize();
  const at = new THREE.Matrix4().compose(new THREE.Vector3(x, low(x, z), z), new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 0, 1), out), new THREE.Vector3(1, 1, 1));
  return [sheet("hole", circle(2.4, 12), at, { weight: 0, lift: 0.12, only: "mesh" }), sheet("contact-copper", circle(1.3, 8), at, { weight: 0, lift: 0.2, only: "mesh" })];
};

/** A stick in its eight-sided opening: the collar round the opening, the dark hollow, the ball it turns on, its stem and its cap. It leans towards the way it is pushed. */
const stick = (name: string, mat: Material, at: Frame, collar: number, [ball, stem, cap, high]: readonly number[], rings: boolean): Piece[] => {
  const press: Press = { names: ["up", "down", "left", "right"].map((way) => `${name}-${way}`), travel: 2.2 };
  const upright = at.clone().multiply(place(0, 0, 0, 90, 0, 0));
  return [
    turned("plastic-indigo", [[collar + 2.6, 0], [collar + 1.4, 1.6], [collar, 1.6]], upright, { only: "mesh" }, 8, 8),
    sheet("hole", circle(collar, 8), at, { weight: 0, lift: 0.1, only: "mesh" }),
    sheet("plastic-indigo", circle(collar + 2.2, 8), at.clone().multiply(place(0, 0, 1.6)), { weight: 0.4, lift: 0, only: "drawing" }),
    sheet("hole", circle(collar, 8), at.clone().multiply(place(0, 0, 1.6)), { weight: 0.4, lift: 0, only: "drawing" }),
    solid(mat, roundButton(cap, 2.6, { dome: rings ? -0.5 : 0.6, edge: 1 }), at.clone().multiply(place(0, 0, high - 2.6)), { weight: 0.8, press, line: roundButton(cap, 2.6, { edge: 0.01, seg: 18 }) }),
    // the cap's underside, which shows when the stick leans
    sheet(mat, circle(cap, 28), at.clone().multiply(place(0, 0, high - 2.6, 180, 0, 0)), { weight: 0, lift: 0, only: "mesh", press }),
    turned(mat, [[ball, 0.2], [ball * 0.86, 2], [stem + 1.2, 3.2], [stem, 4]], upright, { only: "mesh", press }, 24, 14),
    stud(mat, stem, high - 2.6, 0, at, { weight: 0, only: "mesh", press }, 14),
    ...(rings ? [2.6, 4.6, 6.4].map((r) => seam([...circle(r, 20), [r, 0]], 0.3, at.clone().multiply(place(0, 0, high - 0.35)), { mat: "pad-ash", weight: 0, only: "mesh", press })) : []),
  ];
};

/** The round plug, its shoulder at z = 0 and its nose towards +Z: a barrel with one flat, a round grip in the body's colour and the sleeve the cord leaves through. Its sizes are judged from photographs: nobody states them. */
const roundPlug = (at: Frame): Piece[] =>
  moveAll(at, [
    turned("plastic-indigo", [[2.7, 0], [3.4, 1], [4, 9], [7.3, 12], [7.6, 14], [7.6, 35], [6.9, 36]], place(0, 0, -36, 90, 0, 0), { weight: 0.8, plain: true }, 24, 12),
    turned("plug-grey", [[6.4, 0], [6.4, 10.6], [5.7, 11.4], [4.6, 11.4]], place(0, 0, 0, 90, 0, 0), { weight: 0.6, plain: true }, 24, 12),
    sheet("hole", circle(4.6, 16), place(0, 0, 11.4), { weight: 0, lift: 0.05, only: "mesh" }),
  ]);

/** The controller as it lies on a table, on the backs of its grips and on the hump behind its triggers, its face level. Its whole cord lies behind it in a coil with the plug beside it, or runs to where `lay` says the plug is. */
export function gamecubeController(lay?: Lay): Gadget {
  const run = WIRES["nintendo-gamecube-controller"];
  const [body, key]: Material[] = ["plastic-indigo", "pad-grey"];
  const sign = (word: string, mat: Material, x: number, z: number, y: number, name: string, travel: number) => letter(mat, word, 4.2, 0.6, top(x, z, y), { only: "mesh", press: { names: [name], travel } });
  const beans = (["y", "x"] as const).flatMap((name, i): Piece[] => {
    const shape = bean(i ? 68 : -33, i ? 90 : -3);
    const middle = ((i ? 79 : -18) * Math.PI) / 180;
    return [
      sheet("hole", inset(shape, -0.4), top(A[0], A[1]), { weight: 0, lift: 0.08, only: "mesh" }),
      pushed(key, shape, 3, 1, top(A[0], A[1]), { weight: 0.6, crease: 180, press: { names: [name], travel: 1.2 } }, 2),
      sign(name.toUpperCase(), "pad-ash", A[0] + 15 * Math.sin(middle), A[1] - 15 * Math.cos(middle), FACE + 3, name, 1.2),
    ];
  });
  const press = (side: 1 | -1): Press => ({ names: [side < 0 ? "l" : "r"], travel: 5 });
  const trigger = (side: 1 | -1): Piece => solid(key, scoop(9, 10), facing.back(side * 46.5, 24.5, -34), { weight: 0.8, crease: 180, press: press(side), line: scoop(4, 5) });
  const pieces: Piece[] = [
    trigger(-1),
    trigger(1),
    // the sleeve the cord leaves through, in the middle of the far edge
    stud("rubber", 3.2, 4.5, 0.6, facing.back(0, 38, -50), { weight: 0.3, plain: true }, 14),
    solid(body, padGeometry(PLAN, over, cut, 2.5), place(), { weight: 1.5, crease: 180, line: padGeometry(PLAN, over, under, 9) }),
    ...([-1, 1] as const).flatMap((side) => [chin(side), lip(side)].map((shape) => solid(body, shape, place(), { weight: 0, only: "mesh" }))),
    // the two drums before the grips, and for the drawing their faces and those of the two upper lobes; the dish round the stick
    ...[-1, 1].map((side) => turned(body, [[17.2, 35.5], [18.3, 36.8], [18.3, DRUM - 1.2], [17.1, DRUM]], place(side * PAD[0], 0, PAD[1]), { weight: 1.2, crease: 180 }, 44, 18)),
    ...[STICK, PAD].flatMap(([x, z], i) => [-1, 1].map((side) => sheet(body, circle(i ? 17.1 : 19.5, 16), top(side * x, z, i ? DRUM : FACE), { weight: 0.6, lift: 0, only: "drawing" }))),
    // six screws hold the underside: two behind the triggers, one in the flat bottom of each drum and one near the tip of each grip
    ...[-1, 1].flatMap((side) => [
      ...screw(side * 26, -43.1),
      ...screw(side * 60, 44.7),
      sheet("hole", circle(2.4, 12), facing.bottom(side * 34.8, 35.5, 6), { weight: 0, lift: 0.12, only: "mesh" }),
      sheet("contact-copper", circle(1.3, 8), facing.bottom(side * 34.8, 35.5, 6), { weight: 0, lift: 0.2, only: "mesh" }),
    ]),
    seam([...circle(16.5, 40), [16.5, 0]], 0.4, top(STICK[0], STICK[1], FACE + 0.04), { mat: "indigo-shade", weight: 0, only: "mesh" }),
    ...stick("stick", key, top(STICK[0], STICK[1]), 11.9, [10, 4.4, 8.3, 11], true),
    seam([...circle(10.6, 32), [10.6, 0]], 0.35, top(PAD[0], PAD[1], DRUM + 0.04), { mat: "indigo-shade", weight: 0, only: "mesh" }),
    ...dpad(key, 17.9, 6.4, 2.2, top(PAD[0], PAD[1], DRUM)),
    // the cross's underside, which shows under the arm that comes up when it leans
    sheet(key, crossOf(17.9, 6.4), top(PAD[0], PAD[1], DRUM).multiply(place(0, 0, 0, 180, 0, 0)), { weight: 0, lift: 0, only: "mesh", press: arms() }),
    ...stick("c", "pad-yellow", top(-PAD[0], PAD[1], DRUM), 10.8, [9.6, 3.6, 5.6, 8.2], false),
    ...button("start", 0.8, key, 3.2, 1.6, top(-0.4, -16.9, PANEL), { dome: 0.4 }),
    ...button("a", 1.5, "button-jade", 8.2, 3, top(A[0], A[1]), { dome: 0.8, edge: 0.9 }),
    sign("A", "jade-shade", A[0], A[1], FACE + 3.8, "a", 1.5),
    ...button("b", 1.2, "button-scarlet", 5.2, 2.6, top(26.4, -9.7), { dome: 0.6, edge: 0.8 }),
    sign("B", "red-shade", 26.4, -9.7, FACE + 3.2, "b", 1.2),
    ...beans,
    // the blue key on the right shoulder, before the trigger
    pushed("pad-blue", roundRect(24, 5, 2.4, 3), 2.6, 1, place(46.3, 44.6, -40.9, 0, -24, 0).multiply(place(0, 0, 0, -135, 0, 0)), { weight: 0.6, crease: 180, press: { names: ["z"], travel: 1 } }, 2),
  ];
  const plugAt = lay?.plug ?? place(98, 7.6, -108, 0, 65, 0);
  const nose = new THREE.Vector3(0, 0, 1).transformDirection(plugAt);
  const to = new THREE.Vector3(0, 0, -36).applyMatrix4(plugAt).toArray() as Vec3;
  return {
    pieces: [cable("rubber", layWire({ from: [0, 38, -54.5], out: [0, -1], to, into: [nose.x, nose.z], length: run.length, thick: run.thick, coil: lay?.coil ?? [-48, -132] }), run.thick), ...trailing(roundPlug(plugAt)), ...pieces],
    prints: [{ id: "front", at: [0, PANEL + 0.1, -36], turn: [-90, 0, 0], w: 44, h: 9 }],
  };
}
