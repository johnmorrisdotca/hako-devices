import * as THREE from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { roundButton } from "../buttons.ts";
import { filleted } from "../forms.ts";
import type { Vec3 } from "../kit.ts";
import { bar, circle, facing, inset, type Piece, place, type Point, type Press, pushed, roundRect, sheet, skin, solid, turned } from "../solid.ts";
import { facingOut } from "./controllers.ts";
import { shapeKeys } from "./controllers-sony.ts";
import { type Side, sides } from "./dualshock-shell.ts";
import { detail, directions } from "./playstation-controls.ts";
import { crossScrew } from "./pocket-parts.ts";
import { tub } from "./usb-parts.ts";

export const top = (x: number, y: number, z: number) => facing.top(x, y, z);
const key = "plastic-gloss";

/** The split pad and the four coloured marks share the same centres on
 * each face. Both the cap and its mark move with the same press. */
export function faceKeys(x: number, y: number, z: number, fourth: boolean): Piece[] {
  const keys = shapeKeys(key, top(x, y, z), fourth ? 12.2 : 12.8, fourth ? 5.35 : 5.7, fourth ? 2.6 : 2.8, true);
  const arrows = directions(top(-x, y, z), fourth ? 1.23 : 1.26);
  return [
    ...keys.map((piece) => piece.is === "solid" && piece.press ? { ...piece, plain: true, weight: piece.tint ? 0 : 0.55 } : piece),
    ...arrows.map((piece) => {
      if (piece.is !== "solid" || !piece.press) return piece;
      const high = fourth ? 2.6 : 2.8;
      const at = piece.at.clone();
      if (piece.only === "mesh") at.multiply(place(0, 0, high - 1.75));
      else at.scale(new THREE.Vector3(1, 1, high / 1.75));
      return { ...piece, at };
    }),
    ...[0, 90, 180, 270].map((turn) => sheet("console-slate", [[-1.85, 0], [1.85, 0], [0, 2.1]],
      top(-x, y, z).multiply(place(0, 0, 0, 0, 0, turn)).multiply(place(0, 14.4)), detail)),
  ];
}

export function centre(y: number, z: number, radius: number): Piece[] {
  const at = top(0, y, z);
  return [
    sheet("hole", circle(radius + 0.38, 22), at, detail),
    solid(key, mergeGeometries([
      roundButton(radius, 1.7, { edge: 0.65, dome: 0.42, seg: 20 }),
      sheet(key, circle(radius, 20), place(0, 0, 0, 180), { lift: 0 }).mesh.toNonIndexed().rotateX(Math.PI),
    ]), at, { weight: 0.55, plain: true, press: { names: ["home"], travel: 0.85 } }),
  ];
}

/** The cap, stem and boot move together. On the fourth pad the pivot lies
 * below the lip. The estimated travel is measured at the middle of the cap. */
export function sticks(x: number, y: number, z: number, fourth: boolean): Piece[] {
  const radius = fourth ? 9.4 : 11.6;
  const high = fourth ? 4.4 : 5.4;
  const stem = fourth ? 6.7 : 7.4;
  return sides.flatMap((side): Piece[] => {
    const name = side === -1 ? "l" : "r";
    const press: Press = { names: [`${name}-up`, `${name}-down`, `${name}-left`, `${name}-right`, `${name}3`], travel: 2.7, click: 0.95 };
    const cup = top(side * x, y, z);
    const pivot = fourth ? 3.6 : 0;
    if (fourth) press.tilt = Math.asin(press.travel / (pivot + stem + high / 2));
    const lip = fourth ? 11.7 : 13.3;
    const crown = fourth ? turned("rubber", [
      [5.1, 0], [8.3, 0.2], [9.2, 0.9], [9.5, 2.1], [9.4, 3.3], [8.8, 4.1],
      [7.8, high], [6.8, 4.2], [6.2, 3.6], [4.5, 3.2], [0.01, 3.04],
    ], place(), {}, 24).mesh.rotateX(Math.PI / 2) : mergeGeometries([
      roundButton(radius, high, { dome: 1.7, edge: 2.5, seg: 24 }),
      sheet("rubber", circle(radius, 24), place(), { lift: 0 }).mesh.toNonIndexed().rotateX(Math.PI),
    ]);
    const boot = turned("rubber", [[lip - 0.75, -1.5], [lip - 1.5, 0.2], [lip - 2.7, 1.3], [6.8, 2.1], [4.9, 2.6], [4.9, stem + 0.2]],
      place(), {}, 20).mesh.rotateX(Math.PI / 2);
    const line = turned("rubber", [[radius, stem], [radius, stem + high]], place(), {}, 18).mesh.rotateX(Math.PI / 2);
    const moving = mergeGeometries([boot, crown.translate(0, 0, stem)]);
    if (fourth) {
      moving.translate(0, 0, pivot);
      line.translate(0, 0, pivot);
    }
    return [
      sheet("hole", circle(lip, 28), cup, { weight: 0.45 }),
      solid("rubber", moving, top(side * x, y - pivot, z), {
        weight: 0.8, press, plain: true, line,
      }),
      turned("rubber", [[4.8, pivot], [4.8, pivot + stem + 0.5]], place(side * x, y - pivot, z), { weight: 0.4, only: "drawing", press, plain: true }, 12, 12),
    ];
  });
}

/** The two levels wrap around the shoulder. The upper key slides inwards.
 * The lower one pivots at its top, with the lip travelling the furthest. */
export function shoulders(side: Side, x: number, front: number, pivot: number, fourth: boolean): Piece[] {
  const name = side === -1 ? "l" : "r";
  const upper: Point[] = fourth
    ? [[2, 10], [0, 10], [-2.2, 9.1], [-3.5, 7.5], [-4, 5.4], [-4, 2.6], [-3.3, 1.1], [-2, 0.7], [2, 0.7]]
    : [[2, 11], [-1.4, 11], [-2.3, 10.2], [-2.7, 9.3], [-2.7, 3], [-2, 2.1], [2, 2.1]];
  const trigger: Point[] = fourth
    ? [[2, -0.5], [-2, -0.5], [-3.2, -1.2], [-3.1, -4.3], [-3.8, -8], [-5.7, -12], [-6, -14], [-5.1, -15.3], [-2.5, -15.4], [0.5, -13.4], [3.8, -8.1], [5, -2]]
    : [[2, -0.6], [-2, -0.6], [-3.2, -1.4], [-4.1, -4], [-4.3, -7.3], [-3.7, -10], [-2, -12.2], [0, -13], [3, -12], [4.8, -9], [5, -2]];
  const build = (profile: Point[], lower: boolean) => {
    const width = fourth ? (lower ? 9 : 10.7) : 10.2;
    const sections = [-1, -0.94, -0.8, -0.55, 0, 0.55, 0.8, 0.94, 1].map((t) => {
      const roll = 1 - Math.sqrt(1 - t * t);
      return profile.map(([z, y]): Vec3 => [
        side * (x + t * (width - (lower ? 1.9 : 2.5) * roll - (lower && fourth ? 2.8 : 0) * Math.max(0, -y / 15))),
        pivot + y * (1 - roll * (lower ? 0.36 : 0.24)),
        front + z + roll * (z < 0 ? 1.6 : -0.6) + (lower ? 0 : 0.45 * t * t),
      ]);
    });
    const press: Press = lower
      ? { names: [`${name}2`], travel: fourth ? 5.4 : 4.2, tips: { at: [0, 0], towards: [0, -1], reach: 16 } }
      : { names: [`${name}1`], travel: 1.25 };
    const frame = facing.back(side * x, pivot, front).multiply(place(0, 0, 0, lower ? 22 : -12));
    return facingOut(solid(fourth ? "plastic-black" : "plastic-charcoal", skin(sections, 54), place(), { weight: 0.55, crease: 180, press, plain: true }), frame);
  };
  const well = facing.back(side * x, pivot + 4, front);
  const opening = fourth ? roundRect(23.6, 14.7, 6.8, 4) : roundRect(22.7, 12.8, 4.5, 2);
  return [
    pushed("hole", opening, 2.1, 0.3, well.multiply(place(0, 0, -2)), detail, 1),
    build(upper, false), build(trigger, true),
  ];
}

export function screw(x: number, y: number, z: number, tilt = 0): Piece[] {
  const at = facing.bottom(x, y, z).multiply(place(0, 0, 0, tilt));
  return crossScrew(at, 2.45, { radius: 1.7, mat: "console-slate", rise: 0.25, span: 2.3, width: 0.55 });
}

/** The Micro-B socket sits behind a cutout. The six millimetre plug
 * slides under the tongue, with its contacts facing the five pads. */
export const microMouth = filleted([[-3.6, 1.1, 0.2], [-3.6, -0.45, 0.2], [-2.95, -1.1, 0.2], [2.95, -1.1, 0.2], [3.6, -0.45, 0.2], [3.6, 1.1, 0.2]], 1);

export function microSocket(at: ReturnType<typeof place>): Piece[] {
  const inside = (x: number, y: number, depth: number) => at.clone().multiply(place(x, y, -depth));
  return [
    solid("steel", tub(inset(microMouth, -0.25), microMouth, 6.8, 6.5), inside(0, 0, 6.8), detail),
    sheet("hole", microMouth, inside(0, 0, 6.46), detail),
    bar("plastic-char", 5.5, 0.45, 5.6, 0, inside(0, 0.43, 3.6), detail),
    ...[-2, -1, 0, 1, 2].map((x) => bar("pad-gold", 0.42, 0.08, 4.6, 0, inside(x, 0.17, 3.6), detail)),
  ];
}

/** The Mini-B opening on the earlier pad. */
export function usb(at: ReturnType<typeof place>, micro: boolean): Piece[] {
  if (micro) return microSocket(at);
  const shape: Point[] = [[-3.9, 1.5], [-3.9, -0.6], [-2.6, -1.5], [2.6, -1.5], [3.9, -0.6], [3.9, 1.5]];
  const mouth = filleted(shape.map(([x, y]) => [x, y, 0.25]), 1);
  return [
    sheet("hole", inset(mouth, -0.85), at, { weight: 0.4 }),
    sheet("steel", inset(mouth, -0.28), at, { ...detail, lift: 0.12 }),
    sheet("hole", mouth, at, { ...detail, lift: 0.2 }),
    sheet("console-slate", roundRect(5.7, 0.58, 0.12, 1), at, { ...detail, lift: 0.28 }),
  ];
}
