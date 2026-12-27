import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { keyPlacements } from "../keys.ts";
import { circle, facing, type Piece, place, type Press, roundRect, sheet, solid, turned } from "../solid.ts";
import { arms, button, dpad, letter, roundCross } from "./controllers.ts";
import { seam } from "./parts.ts";

export const fine = { only: "mesh", weight: 0 } as const;
export const sides = [-1, 1] as const;
export type Side = typeof sides[number];
type Frame = ReturnType<typeof place>;

// Both controllers have a round well, a broad boot and a shallow dish
// surrounded by a rolled lip. The whole stick turns at the foot of the boot.
export function thumb(at: Frame, side: Side): Piece[] {
  const name = side < 0 ? "l" : "r";
  const press: Press = {
    names: ["up", "down", "left", "right"].map(way => `${name}-${way}`).concat(`${name}3`),
    travel: 2.6, tilt: 0.21, click: 0.85,
  };
  const profile = (points: [number, number][]) => turned("rubber", points, place(), {}, 24).mesh.rotateX(Math.PI / 2);
  const cap = profile([
    [4.1, 8], [7, 8.2], [8.5, 9.3], [8.9, 10.4], [8.8, 11.6], [8.1, 12.4],
    [7.1, 12.6], [6.3, 12.5], [6, 12.1], [5.4, 12.05], [0, 11.7],
  ]);
  const boot = profile([[9.6, -3], [9.8, 0], [9.5, 2.5], [8.3, 4.6], [5.2, 5.9], [4, 6.3], [4, 8.2]]);
  const pivot = at.clone().multiply(place(0, 0, -1.2));
  return [
    turned("plastic-gloss", [[13.4, 0], [12.4, 0.55], [11.4, 1.25], [10.6, 1.4], [10.2, 0]],
      at.clone().multiply(place(0, 0, 0, 90)), fine, 32),
    sheet("hole", circle(10.8, 26), at, { weight: 0.45, lift: 0.12 }),
    solid("rubber", mergeGeometries([boot, cap]), pivot, {
      press, plain: true, weight: 0.75, line: profile([[8.8, 8], [8.8, 12.6]]),
    }),
  ];
}

export function faceKeys(left: Frame, right: Frame, pitch: number): Piece[] {
  const pad = arms(1.1);
  const rows = keyPlacements({ u: 10, rows: [
    { y: pitch, h: 10, gap: 0, keys: [1] },
    { y: 0, h: 10, gap: pitch * 2 - 10, keys: [1, 1] },
    { y: -pitch, h: 10, gap: 0, keys: [1] },
  ] });
  return [
    ...dpad("matte-black", 21.6, 7, 3.1, left, { gap: 0.7, edge: 0.8, travel: pad.travel }),
    ...[0, 90, 180, 270].map(angle => sheet("plastic-white", roundRect(0.75, 4.2, 0.26, 1),
      left.clone().multiply(place(0, 0, 3.28, 0, 0, angle)).multiply(place(0, 6.4)), { ...fine, press: pad })),
    ...rows.flatMap(({ x, y }, i) => {
      const name = ["x", "y", "a", "b"][i];
      const at = right.clone().multiply(place(x, y));
      const press = { names: [name], travel: 1 };
      return [
        ...button(name, 1, "matte-black", 4.9, 3, at, { edge: 0.85, seg: 18, gap: 0.5 }),
        letter("plastic-white", name.toUpperCase(), 3.65, 0.48, at.clone().multiply(place(0, 0, 3.03)), { ...fine, press }),
      ];
    }),
  ];
}

export function smallKey(at: Frame, name: string, radius = 3.2): Piece[] {
  const press = { names: [name], travel: 0.65 };
  const cap = at.clone().multiply(place(0, 0, 1.85));
  const mark = name === "plus" ? roundCross(2.8, 0.58, 0.1, 1) : roundRect(2.8, 0.58, 0.14, 1);
  return [
    ...button(name, press.travel, "matte-black", radius, 1.8, at, { edge: 0.45, seg: 14, gap: 0.5 }),
    ...(["plus", "minus"].includes(name) ? [sheet("plastic-white", mark, cap, { ...fine, press })] : []),
    ...(name === "power" ? [
      seam(circle(1.15, 16).slice(6, 15), 0.3, cap, { ...fine, press, mat: "wire-red" }),
      sheet("wire-red", roundRect(0.32, 1.35, 0.1, 1), cap.clone().multiply(place(0, 0.95)), { ...fine, press }),
    ] : []),
  ];
}

export const sync = (x: number, y: number, z: number) =>
  button("sync", 0.5, "wire-red", 1.55, 1.7, facing.bottom(x, y, z), { seg: 12, edge: 0.35 });
