import * as THREE from "three";
import { type ArcadePicture, sizes } from "../../screen/arcade.ts";
import { type Corner, filleted } from "../forms.ts";
import { body } from "./pocket-parts.ts";
import type { Material } from "../kit.ts";
import { atDepth, bar, circle, facing, inset, lit, moveAll, type Piece, place, type Point, pushed, roundRect, sheet, skin, softNormals, solid, surface } from "../solid.ts";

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
export function button(name: string, mat: Material, x: number, y: number, round = false, group?: string): Piece[] {
  const outline = (r: number) => round ? circle(r, 16) : roundRect(r * 2, r * 1.8, 3, 2);
  return [
    pushed("hole", outline(16), 2, 0, place(x, y), { plain: true, weight: 0.6, group }),
    pushed(mat, outline(13), 7, 1.6, place(x, y, 1), { press: { names: [name], travel: 3 }, plain: true, weight: 0.6, ...(group ? { tint: true, group: mat } : {}) }, 1),
  ];
}

export function coinSlot(frame: THREE.Matrix4, recessed = false): Piece[] {
  if (recessed) {
    const slot = roundRect(4, 33, 2, 3);
    return moveAll(frame, [
      body("steel", roundRect(11, 39, 2, 2), -1, 1, { holes: [slot], front: 0.8 }, place(), { plain: true }),
      sheet("hole", slot, place(0, 0, -1), { tint: true }),
    ]);
  }
  return moveAll(frame, [
    bar("steel", 11, 39, 2, 0.8, place(), { plain: true }, 1),
    sheet("hole", roundRect(4, 33, 2, 3), place(0, 0, 1), { tint: true }),
  ]);
}

// Vertical lengths of grain on the four veneered faces, narrowing to a point at each end.
export function veneer(width: number, half = 82, top?: (x: number) => number): Piece[] {
  const grain: Piece[] = [];
  let index = 0;
  for (let x = -width / 2 + 8; x < width / 2 - 6; x += 7 + Math.abs(Math.sin(x)) * 10) {
    const bend = 4 * Math.cos(x);
    const end = top?.(x) ?? half;
    const y = (end - half) / 2 + (half + end) / 164 * 47 * Math.sin(2 * x);
    const streak: Point[] = [[x, -half], [x + bend, y], [x, end], [x + bend - 1.4 - Math.cos(x), y + 6]];
    grain.push(sheet("wood-rose", streak, place(), { only: "mesh" }));
    index++;
    if (half > 100 && index % 4 === 0) {
      grain.push(sheet("wood-rose", streak.map(([u, v], i): Point => [u + (i === 1 ? 4 : 0), v]), place(),
        { only: "drawing", tint: true, plain: true, group: "grain", weight: 0 }));
    }
  }
  return grain;
}

// Each side is one closed run of [depth towards the player, height, radius].
// The two offsets give the mitres on the outside and inside of each board.
export function upright(width: number, outline: readonly Corner[], finish: Material) {
  const side = filleted(outline, 3);
  const inside = inset(side, 4);
  const half = width / 2 - 22;
  const sides: Piece[] = [];
  for (const x of [-width / 2, half]) {
    const frame = facing.left(x + 22, 0, 0);
    sides.push(
      body(finish, inside, 0, 22, {}, frame, { plain: true, tint: finish === "walnut-veneer" }),
      body("plastic-gloss", side, 0, 22, { holes: [inside], front: 2.8, back: 2.8, steps: 2 },
        frame, { weight: 1.3, plain: true }),
    );
  }
  const corners = outline.map(([z, y]): Point => [z, y]);
  const outer = inset(corners, 6);
  const inner = inset(corners, 18);
  const faces = outer.map(([z, y], i) => {
    const j = (i + 1) % outer.length;
    const [endZ, endY] = outer[j];
    const length = Math.hypot(endZ - z, endY - y);
    const turn = Math.atan2(endZ - z, endY - y);
    const frame = place(0, (endY + y) / 2, (endZ + z) / 2, turn * 180 / Math.PI);
    const board = (mat: Material, holes: Point[][] = []) => {
      const panel = body(mat, roundRect(half * 2, length - 1.4, 0), -12, 0,
        { holes, front: 1.2, steps: 2 }, frame, { weight: 1, plain: true, tint: mat === "arcade-ochre" || mat === "walnut-veneer" });
      const shift = (k: number) => (inner[k][0] - outer[k][0]) * Math.sin(turn) + (inner[k][1] - outer[k][1]) * Math.cos(turn);
      for (const geometry of [panel.mesh, panel.line]) {
        if (!geometry) continue;
        const pos = geometry.getAttribute("position");
        for (let k = 0; k < pos.count; k++) {
          const h = pos.getY(k);
          if (Math.abs(h) > length / 2 - 2) pos.setY(k, h - shift(h > 0 ? j : i) * pos.getZ(k) / 12);
        }
        softNormals(geometry, 0.8);
      }
      return panel;
    };
    return { frame, board, length };
  });
  return { sides, faces };
}

// Fold the four reveals from the cut edge of the panel to the tube surround.
export function recess(mat: Material, window: Point[], width: number, depth: number): Piece[] {
  const end = roundRect(width + 40, width * 0.75 + 40, 0);
  const loop = (points: Point[], z: number) => atDepth([...points, points[0]], z);
  return [
    solid(mat, surface([loop(window, -12), loop(end, -depth)]), place(), { weight: 0.65, tint: mat === "arcade-brass" }),
    sheet("hole", end, place(0, 0, -depth), { holes: [roundRect(width + 36, width * 0.75 + 36, 39, 6)], plain: true }),
  ];
}
