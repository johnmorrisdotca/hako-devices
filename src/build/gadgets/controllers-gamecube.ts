// The controller of the cube-shaped console of 2001 (DOL-003): 139.7 mm across and 101.6 mm long, and 63.5 mm tall as it lies (the Computer History Museum's record, in inches).
// Its outline and the places of its keys are followed on a public domain photograph taken straight at its face (Wikimedia Commons, Gamecube-controller-breakdown, by Evan-Amos), in that photograph's pixels, and
// its heights on the view from the side in the same picture. No name on any side: only the letters that say which key is which, in plain strokes of our own.
import * as THREE from "three";
import { WIRES } from "../../moving.ts";
import { roundButton } from "../buttons.ts";
import { heightAt } from "../forms.ts";
import type { Material, Vec3 } from "../kit.ts";
import type { Lay } from "../placing.ts";
import { type Inside, padGeometry, swell } from "../shell.ts";
import { cable, circle, facing, type Gadget, inset, moveAll, type Piece, place, type Point, type Press, pushed, roundRect, sheet, solid, stud, trailing, turned } from "../solid.ts";
import { layWire } from "../wire.ts";
import { button, dpad, letter } from "./controllers.ts";
import { seam } from "./parts.ts";

/** The photograph: its pixels to a millimetre, and the pixel that is the middle of the controller. */
const PX = 7.91;
const mm = ([px, py]: Point): Point => [(px - 637.5) / PX, (py - 460) / PX];
/** The left half of the outline, from the middle of the far edge round the left grip, across under the drum of the direction pad (which hides that part of it) and up to the middle of the arch between the two drums. The right half is the same. */
const HALF: readonly Point[] = [
  [637.5, 45], [590, 47], [550, 52], [500, 60], [450, 69], [400, 83], [350, 93], [300, 110], [247, 130], [199, 152], [165, 177], [141, 200], [125, 225], [117, 250], [108, 300], [104, 350],
  [99, 400], [96, 450], [91, 500], [88, 550], [86, 600], [85, 650], [85, 700], [90, 750], [99, 800], [112, 832], [130, 855], [152, 868], [176, 872], [200, 868], [220, 856], [238, 835],
  [251, 800], [262, 750], [270, 700], [279, 650], [290, 600], [301, 556], [330, 575], [400, 620], [500, 600], [560, 520], [560, 460], [528, 427], [514, 414], [540, 408], [590, 401], [637.5, 399],
];
const left = HALF.map(mm);
const PLAN: Point[] = [...left, ...left.slice(1, -1).reverse().map(([x, z]): Point => [-x, z])];

/** The middles of the round parts of the face, [x, z]: the lobe of the stick (the lobe of the keys is its mirror), the lobe of the direction pad (the yellow stick's is its mirror) and the large key. */
const STICK: Point = [-42.8, -18.3];
const PAD: Point = [-22.9, 13];
const A: Point = [42.2, -17.7];
/** The level of the middle panel, and of the lobes and the grips' shoulders, which stand a little over it. */
const [PANEL, FACE, DRUM] = [52.5, 55, 55.6];
const part = (k: number) => Math.min(1, Math.max(0, k));
const ease = (k: number) => k * k * (3 - 2 * k);
/** How much a place lies inside one of the two drums, which are solids of their own and hide the body there (it fades out over the neck beside a drum), and how much it belongs to the upright wall of the arch between them. */
const drum = (x: number, z: number) => ease(part((24 - Math.hypot(Math.abs(x) - 22.9, z - 13)) / 8));
const arch = (x: number, z: number) => Math.max(drum(x, z), part((30 - Math.abs(x)) / 8) * part((z + 25) / 6));
/** The rim where the two shells meet: it falls from the far edge to the tips of the grips, as the seam does in the view from the side, and is level round the drums. */
const rim = (x: number, z: number) => 29.8 - 0.25 * z + (44 - 29.8 + 0.25 * z) * arch(x, z);
/** The underside from the far edge to the tips of the grips: the hump behind the triggers, the waist, and the backs of the grips, which it lies on. */
const BACK: readonly Point[] = [[-60, 12], [-45, 5], [-36, 1], [-30, 0], [-24, 1.5], [-11, 14], [-1, 10.6], [5, 6.6], [11.4, 4], [17.7, 1.7], [24, 0.4], [30.3, 0], [36.7, 0.4], [43, 1.5], [49.3, 3], [60, 6]];
const belly = (x: number, z: number) => heightAt(BACK, z) + (37 - heightAt(BACK, z)) * drum(x, z);
/** The top of the body before its edge is rounded: the panel, the lobes over it, the far edge falling away, and the grips falling towards their tips. */
const crown = (x: number, z: number) => {
  const lobe = ease(part((27 - Math.hypot(Math.abs(x) + STICK[0], z - STICK[1])) / 7));
  const shoulder = ease(part((Math.abs(x) - 38) / 8)) * ease(part((z + 22) / 8));
  const t = Math.max(0, z - 14);
  const fall = part((Math.abs(x) - 40) / 5) * (1 - drum(x, z)) * (0.012 * t * t + 0.38 * t);
  return PANEL + (FACE - PANEL) * Math.max(lobe, drum(x, z), shoulder) - 4 * part((-30 - z) / 22) ** 2 - fall;
};
const over: Inside = (x, z, d) => rim(x, z) + (crown(x, z) - rim(x, z)) * swell(d, 9 - 5.5 * arch(x, z));
const under: Inside = (x, z, d) => rim(x, z) - (rim(x, z) - belly(x, z)) * swell(d, 10 - 6.5 * drum(x, z));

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
  const trigger = (side: 1 | -1): Piece => pushed(key, roundRect(19, 18, 5, 4), 14, 4, facing.back(side * 46.5, 24.5, -34), { weight: 0.8, crease: 180, press: { names: [side < 0 ? "l" : "r"], travel: 5 } }, 3);
  const pieces: Piece[] = [
    trigger(-1),
    trigger(1),
    // the sleeve the cord leaves through, in the middle of the far edge
    stud("rubber", 3.2, 4.5, 0.6, facing.back(0, 38, -50), { weight: 0.3, plain: true }, 14),
    solid(body, padGeometry(PLAN, over, under, 2.5), place(), { weight: 1.5, crease: 180, line: padGeometry(PLAN, over, under, 9) }),
    // the two drums before the grips, and for the drawing their faces and those of the two upper lobes; the dish round the stick
    ...[-1, 1].map((side) => turned(body, [[17.2, 35.5], [18.3, 36.8], [18.3, DRUM - 1.2], [17.1, DRUM]], place(side * PAD[0], 0, PAD[1]), { weight: 1.2, crease: 180 }, 44, 18)),
    ...[STICK, PAD].flatMap(([x, z], i) => [-1, 1].map((side) => sheet(body, circle(i ? 17.1 : 19.5, 16), top(side * x, z, i ? DRUM : FACE), { weight: 0.6, lift: 0, only: "drawing" }))),
    seam([...circle(16.5, 40), [16.5, 0]], 0.4, top(STICK[0], STICK[1], FACE + 0.04), { mat: "indigo-shade", weight: 0, only: "mesh" }),
    ...stick("stick", key, top(STICK[0], STICK[1]), 11.9, [10, 4.4, 8.3, 11], true),
    seam([...circle(10.6, 32), [10.6, 0]], 0.35, top(PAD[0], PAD[1], DRUM + 0.04), { mat: "indigo-shade", weight: 0, only: "mesh" }),
    ...dpad(key, 17.9, 6.4, 2.2, top(PAD[0], PAD[1], DRUM)),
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
