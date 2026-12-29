import { type Door, doorOf, opens } from "../doors.ts";
import type { Material } from "../kit.ts";
import { atDepth, circle, facing, inset, type Piece, place, type Point, pushed, roundRect, sheet, skin, solid, surface } from "../solid.ts";
import type { DeviceState } from "../../moving.ts";
import { arms, button, dpad, facingOut, letter, roundCross } from "./controllers.ts";
import { press } from "./folding-handhelds.ts";
import { corners } from "./handhelds.ts";

type Frame = ReturnType<typeof place>;
type Outline = readonly Point[];
const mesh = { only: "mesh", weight: 0 } as const;
const drawing = { only: "drawing" } as const;

export interface Well {
  shape: Outline;
  depth: number;
  floor?: Material;
  lip?: number;
  detail?: boolean;
  through?: boolean;
}

export const offset = (plan: Outline, x: number, y: number): Point[] => plan.map(([u, v]) => [u + x, v + y]);

export function slot(x: number, y: number, w: number, h: number, depth = 1.6, r = 0.7): Well {
  return { shape: offset(roundRect(w, h, r, 2), x, y), depth };
}

export function bore(x: number, y: number, r: number, depth = 1.3): Well {
  return { shape: circle(r, 16, x, y), depth };
}

export function vents(points: readonly Point[], r: number): Well[] {
  return points.map(([x, y]) => ({ shape: circle(r, 8, x, y), depth: 0.65, lip: 0.08, detail: true }));
}

function recess(mat: Material, at: Frame, well: Well): Piece[] {
  const { shape, depth, floor = "hole", lip = 0.3, detail } = well;
  const ring = (by: number, z: number) => {
    const contour = inset(shape, by);
    return atDepth([...contour, contour[0]], z);
  };
  const walls = detail
    ? [ring(-lip, 0), ring(0, -depth)]
    : [ring(-lip, 0), ring(0, -lip), ring(0, -depth)];
  return [
    solid(detail ? "hole" : mat, surface(walls, 50), at, mesh),
    ...(well.through ? [] : [sheet(floor, shape, at, { ...mesh, lift: -depth })]),
    ...(detail ? [] : [sheet(floor, shape, at, { ...drawing, weight: 0.4, lift: 0.03 })]),
  ];
}

function face(mat: Material, at: Frame, plan: Outline, wells: readonly Well[]): Piece[] {
  return [
    sheet(mat, plan, at, { ...mesh, lift: 0, holes: wells.map(({ shape, lip }) => inset(shape, -(lip ?? 0.3))) }),
    ...wells.flatMap((well) => recess(mat, at, well)),
  ];
}

/** The flat face and the rolled rim of a panel. Its local origin is on the outer face. */
export function panel(mat: Material, at: Frame, plan: Outline, thick: number, edge: number, wells: readonly Well[]): Piece[] {
  const ring = (z: number, by: number) => atDepth(inset(plan, by), z);
  const rings = [
    ring(-thick, edge), ring(-thick + edge * 0.3, edge * 0.3), ring(-thick + edge, 0),
    ring(-edge, 0), ring(-edge * 0.3, edge * 0.3), ring(0, edge),
  ];
  return [
    solid(mat, skin(rings, 50, [!wells.some((well) => well.through), false]), at, {
      weight: 1.5, line: skin([ring(-thick, 0), ring(0, 0)]),
    }),
    ...(wells.some((well) => well.through) ? [
      sheet(mat, inset(plan, edge), at, { ...mesh, lift: -thick, holes: wells.filter((well) => well.through).map((well) => well.shape) }),
    ] : []),
    ...face(mat, at, inset(plan, edge), wells),
  ];
}

interface Housing {
  w: number;
  d: number;
  low: number;
  high: number;
  back: number;
  front: number;
  lowerRight?: number;
  edge: number;
  mat: Material;
  top?: readonly Well[];
  bottom?: readonly Well[];
  right?: readonly Well[];
  left?: readonly Well[];
  rear?: readonly Well[];
  nose?: readonly Well[];
}

/** A case with openings through its straight sides. The four corner arcs run between the two rolled edges. */
export function housing(m: Housing): Piece[] {
  const { w, d, low, high, back, front, edge, mat } = m;
  const half = w / 2;
  const end = d / 2;
  const lowerRight = m.lowerRight ?? front;
  const steps = lowerRight > 10 ? 6 : 4;
  const plan = corners(-half, half, -end, end, [back, back, front, lowerRight], steps);
  const at = facing.top(0, low, 0);
  const h = high - low;
  const ring = (z: number, by: number) => atDepth(inset(plan, by), z);
  const rings = [
    ring(0, edge), ring(edge * 0.3, edge * 0.3), ring(edge, 0),
    ring(h - edge, 0), ring(h - edge * 0.3, edge * 0.3), ring(h, edge),
  ];
  const sides = [
    [facing.back(0, 0, -end), -half + back, half - back, m.rear],
    [facing.left(-half, 0, 0), -end + front, end - back, m.left],
    [facing.front(0, 0, end), -half + front, half - lowerRight, m.nose],
    [facing.right(half, 0, 0), -end + back, end - lowerRight, m.right],
  ] as const;
  const count = steps + 1;
  const side = (i: number) => {
    const endIndex = (i + 1) * count;
    const rows = rings.map((row) => [...row.slice(i * count, endIndex), row[endIndex % row.length]]);
    return [
      solid(mat, surface(rows.slice(0, 3), 50), at, mesh),
      solid(mat, surface(rows.slice(2, 4).map((row) => row.slice(0, count)), 50), at, mesh),
      solid(mat, surface(rows.slice(3), 50), at, mesh),
    ];
  };
  const cap = inset(plan, edge);
  return [
    solid(mat, skin([ring(0, 0), ring(h, 0)]), at, { ...drawing, weight: 1.5 }),
    ...face(mat, facing.top(0, high, 0), cap, m.top ?? []),
    ...face(mat, facing.bottom(0, low, 0), cap.map(([x, y]): Point => [x, -y]).reverse(), m.bottom ?? []),
    ...sides.flatMap(([frame, x0, x1, wells], i) => [
      ...side(i),
      ...face(mat, frame, [[x0, low + edge], [x1, low + edge], [x1, high - edge], [x0, high - edge]], wells ?? []),
    ]),
  ];
}

export function glass(at: Frame, w: number, h: number, rim: number, mat: Material = "handheld-glass"): Piece[] {
  const window = roundRect(w, h, 0.65, 2);
  return [
    sheet(mat, roundRect(w + 2 * rim, h + 2 * rim, 1.8, 3), at, { holes: [window], weight: 0.7, lift: 0.04 }),
    sheet("front-glass", window, at, { weight: 0.5, lift: 0.025 }),
  ];
}

export function keyWell(x: number, y: number, r: number): Well {
  return { ...bore(x, y, r + 0.34, 0.95), lip: 0.18 };
}

export function roundKey(at: Frame, name: string, mat: Material, r: number, ink?: Material, high = 1.4): Piece[] {
  const travel = high < 1 ? 0.45 : 0.7;
  const key = button(name, travel, mat, r, high + 0.95, at.clone().multiply(place(0, 0, -0.95)), {
    edge: 0.45, dome: 0.12, seg: r > 3 ? 16 : 12, group: "buttons",
  });
  if (ink) {
    key.push(letter(ink, name.toUpperCase(), r * 0.95, r * 0.16, at.clone().multiply(place(0, 0, high + 0.1)), {
      press: { names: [name], travel },
    }));
  }
  return key.slice(1);
}

export function padWell(x: number, y: number, w: number): Well {
  return { shape: offset(roundCross(w + 0.8, w * 0.34 + 0.8, 0.85, 2), x, y), depth: 1, lip: 0.16 };
}

export function cross(at: Frame, mat: Material, w: number, marks = true, high = 1.25): Piece[] {
  const pad = dpad(mat, w, w * 0.34, high + 1, at.clone().multiply(place(0, 0, -1)), {
    gap: 0.4, travel: 0.8, edge: 0.55, rise: 0.25, dip: 0.45,
  });
  const lines = marks ? [0, 90, 180, 270].map((angle) => {
    const frame = at.clone().multiply(place(0, 0, 0, 0, 0, angle)).multiply(place(0, w * 0.34, high + 0.14));
    return sheet("console-pale", roundRect(0.55, w * 0.17, 0.22, 1), frame, { ...mesh, press: arms(0.8) });
  }) : [];
  return [...pad.slice(1), ...lines];
}

export function screw(at: Frame): Piece[] {
  return [
    sheet("steel", circle(1.38, 12), at, { ...mesh, lift: -0.45 }),
    letter("hole", "X", 1.7, 0.3, at.clone().multiply(place(0, 0, -0.45)), mesh),
  ];
}

export function barrel(mat: Material, x: number, y: number, z: number, radius: number, length: number): Piece {
  return pushed(mat, circle(radius, 18), length, 0.55, facing.right(x - length / 2, y, z), { weight: 0.75 }, 2);
}

export function socket(at: Frame, w: number): Piece[] {
  return [
    pushed("console-slate", roundRect(w - 1.6, 1.1, 0.4, 2), 1.65, 0.3, at.clone().multiply(place(0, 0, -2.2)), mesh, 1),
    ...[-1, 1].map((s) => sheet("contact-gold", roundRect(0.8, 0.6, 0.2, 1), at.clone().multiply(place(s * w * 0.27, 0, -0.55)), mesh)),
  ];
}

export function slider(at: Frame, mat: Material, name: string, travel = 3): Piece[] {
  const motion = press(name, Math.abs(travel));
  const slide = at.clone().multiply(place(0, 0, 0, 0, travel > 0 ? -90 : 90));
  return [
    pushed(mat, roundRect(4.8, 2.7, 0.65, 2), 1.7, 0.45, at.clone().multiply(place(0, 0, -1.1)), motion, 2),
    ...[-1, 0, 1].map((x) => pushed("console-mist", roundRect(0.42, 1.7, 0.2, 1), 0.35, 0.16,
      at.clone().multiply(place(x, 0, 0.51)), { ...mesh, press: motion.press }, 1)),
  ].map((piece) => facingOut(piece, slide));
}

export function cover(pieces: Piece[], doors: Door[], key: string, name: string, state: DeviceState | undefined, part: Piece[]): void {
  if (opens(state, name)) doors.push(doorOf(key, name, state, { pieces: part }));
  else pieces.push(...part);
}
