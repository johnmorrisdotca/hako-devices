import * as THREE from "three";
import { type ArcadePicture, sizes } from "../../screen/arcade.ts";
import type { Material } from "../kit.ts";
import { atDepth, bar, circle, lit, moveAll, type Piece, place, pushed, roundRect, sheet, skin, solid } from "../solid.ts";

/** The tube faces +Z. Its picture bows out of the rounded bezel. */
export function tube(kind: ArcadePicture, width: number, frame: THREE.Matrix4): Piece[] {
  const pixels = sizes[kind];
  const height = width * pixels[1] / pixels[0];
  const ring = (extra: number, z: number) => atDepth(roundRect(width + extra, height + extra, 21 + extra / 2, 6), z);
  const face = new THREE.PlaneGeometry(width, height, 16, 16);
  const p = face.getAttribute("position");
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i);
    const y = p.getY(i);
    const dx = Math.max(0, Math.abs(x) - width / 2 + 21);
    const dy = Math.max(0, Math.abs(y) - height / 2 + 21);
    const trim = 1 - 21 / Math.max(21, Math.hypot(dx, dy));
    p.setXYZ(i, x - Math.sign(x) * dx * trim, y - Math.sign(y) * dy * trim,
      11 * (1 - (2 * x / width) ** 2) * (1 - (2 * y / height) ** 2));
  }
  face.computeVertexNormals();
  return moveAll(frame, [
    solid("console-coal", skin([ring(12, -65), ring(40, -20), ring(36, -7), ring(22, -2), ring(-2, -1)]), place(), { plain: true }),
    lit(width, height, place(), { face, pixels, kind }),
  ]);
}

// Button travel and well depths are estimates.
export function button(name: string, mat: Material, x: number, y: number, round = false): Piece[] {
  const outline = (r: number) => round ? circle(r, 16) : roundRect(r * 2, r * 1.8, 3, 2);
  return [
    pushed("hole", outline(16), 2, 0, place(x, y), { plain: true, weight: 0.6 }),
    pushed(mat, outline(13), 7, 1.6, place(x, y, 1), { press: { names: [name], travel: 3 }, plain: true, weight: 0.6 }, 1),
  ];
}

export function coinSlot(frame: THREE.Matrix4): Piece[] {
  return moveAll(frame, [
    bar("steel", 11, 39, 2, 0.8, place(), { plain: true }, 1),
    sheet("hole", roundRect(4, 33, 2, 3), place(0, 0, 1), { tint: true }),
  ]);
}
