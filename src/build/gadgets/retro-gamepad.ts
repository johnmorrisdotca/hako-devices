// 2022 THEA500 Mini pad. The centre is narrow, with a notch for the
// lead. The grips bow out at the palm ends. The unseen underside is plain.
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { filleted } from "../forms.ts";
import type { Lay } from "../placing.ts";
import { atHeight, circle, facing, type Gadget, type Piece, place, type Point, pushed, roundRect, sheet, skin, solid } from "../solid.ts";
import { arms, button } from "./controllers.ts";
import { miniLead } from "./retro-lead.ts";

const shell = "plastic-stone";
const trim = "key-pebble";
const fine = { only: "mesh", weight: 0 } as const;

// The two halves of the case share the same rim. Round the ends more
// deeply underneath than on top, around the two shoulders and cable notch.
function grips(fitted: boolean): Piece[] {
  const rim = (y: number, inset: number, steps: number) => {
    const half = filleted([
      [0, -16 + inset], [19 + inset, -16 + inset, 3], [14.5 + inset, -31 + inset, 5],
      [14.5 + inset, -33 + inset, 4], [55 - inset, -33 + inset, 6],
      [68 - inset, -29 + inset, 12], [74 - inset, -15, 15],
      [74 - inset, 10, 19], [66 - inset, 24 - inset, 15],
      [48 - inset, 31 - inset, 16], [18, 34 - inset, 18], [0, 34.5 - inset],
      [-18, 34 - inset, 18], [-48 + inset, 31 - inset, 16], [-66 + inset, 24 - inset, 15],
      [-74 + inset, 10, 19], [-74 + inset, -15, 15], [-68 + inset, -29 + inset, 12],
      [-55 + inset, -33 + inset, 6], [-14.5 - inset, -33 + inset, 4], [-14.5 - inset, -31 + inset, 5],
      [-19 - inset, -16 + inset, 3],
    ], steps);
    return atHeight(half, y);
  };
  const body = (s: number) => skin([
    rim(0, 4, s), rim(1, 2.3, s), rim(4.5, 0.4, s), rim(8.5, 0, s),
    ...(s > 1 ? [rim(10.1, 0, s), rim(10.35, 0.3, s), rim(10.6, 0, s)] : []),
    rim(18.5, 0, s), rim(20.5, 0.45, s), rim(21.6, 1.6, s),
  ], 42);
  const face = facing.top(0, 21.6, 0);
  return [
    solid(shell, body(fitted ? 1 : 4), place(), { weight: 1.15, line: body(1), plain: true, crease: 42 }),
    ...[-1, 1].map((s) => sheet("putty-shade", [
      [s * 18, 15], [s * 23, 1], [s * 27, -14], [s * 29, -32],
      [s * 29.5, -32], [s * 27.5, -14], [s * 23.5, 1], [s * 18.5, 15],
    ], face, { weight: 0.35, lift: 0.08, group: "panels", only: fitted ? 'mesh' : undefined })),
    sheet("putty", [[-25, -9], [0, -11], [25, -9], [26, -13], [0, -15], [-26, -13]], face, { weight: 0.3, lift: 0.09, only: fitted ? 'mesh' : undefined }),
    ...[-1, 1].map((s) => pushed(trim, roundRect(11, 4.6, 2.3, fitted ? 2 : 3), 2.45, fitted ? 0 : 0.65,
      facing.top(15 * s, 21.6, 11.8), { weight: 0.5, plain: true, press: { names: [s < 0 ? "menu" : "home"], travel: 0.95 } }, 1)),
  ];
}

function direction(fitted: boolean): Piece[] {
  const pivot = facing.top(-47, 21.6, -1);
  const head: Point[] = filleted([[-5.2, 5.4, 1.9], [-4.2, 1.1, 1.6], [0, -3.5, 2.2], [4.2, 1.1, 1.6], [5.2, 5.4, 1.9], [0, 6.3, 6]], fitted ? 1 : 3);
  const tiles = [0, 90, 180, 270].map((angle) => {
    const at = place(0, 0, 0, 0, 0, angle).multiply(place(0, 7.3, 0));
    const key = pushed(trim, head, 3.4, fitted ? 0 : 0.65, place(), {}, 1);
    return { key, at };
  });
  return [
    ...tiles.map(({ at }) => sheet("hole", head, pivot.clone().multiply(at), fine)),
    solid(trim, mergeGeometries(tiles.map(({ key, at }) => key.mesh.applyMatrix4(at))), pivot, {
      press: { ...arms(1.2), tilt: true }, weight: 0.7, plain: true,
      line: mergeGeometries(tiles.map(({ key, at }) => (key.line ?? key.mesh).applyMatrix4(at))),
    }),
  ];
}

function action(fitted: boolean): Piece[] {
  const buttons = [
    ["x", "button-jade", -11.2, 0], ["y", "button-yellow", 0, -11.2],
    ["a", "button-red", 0, 11.2], ["b", "button-blue", 11.2, 0],
  ] as const;
  return [
    ...buttons.flatMap(([name, mat, x, z]) => {
      const at = facing.top(47 + x, 21.6, -1 + z);
      if (!fitted) return button(name, 1.35, mat, 5.6, 3.35, at, { dome: 0.5, edge: 0.7, seg: 16 });
      return [pushed(mat, circle(5.6, 10), 3.35, 0, at, { weight: 0.55, plain: true, tint: true, press: { names: [name], travel: 1.35 } })];
    }),
    ...[-1, 1].flatMap((s): Piece[] => {
      const at = facing.back(s * 41, 11, -33);
      return [
        sheet("hole", roundRect(28.4, 8.8, 2.7, 3), at, { ...fine, lift: 0.08 }),
        pushed(trim, roundRect(27.8, 8.2, 2.8, fitted ? 2 : 3), 2.3, fitted ? 0 : 0.65, at,
          { weight: 0.65, plain: true, press: { names: [s < 0 ? "l" : "r"], travel: 1.15 } }, 1),
      ];
    }),
  ];
}

export function miniGamepad(lay?: Lay): Gadget {
  const fitted = !!lay?.plug;
  return { pieces: [
    ...grips(fitted), ...direction(fitted), ...action(fitted),
    ...miniLead("thea500-mini-gamepad", [0, 12, -16], lay, "key-chalk", 2.5, 22),
  ] };
}
