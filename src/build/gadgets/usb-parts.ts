// What sticks and adapters for USB share: the two plugs, the sockets and slots of a card reader, and a short cable that comes round beside the device with its plug.
import type * as THREE from "three";
import type { Material, Vec3 } from "../kit.ts";
import { atDepth, bar, circle, facing, inset, type Piece, type Point, place, roundRect, sheet, skin, type Solid, solid } from "../solid.ts";

type Frame = THREE.Matrix4;
const PLAIN = { only: "mesh", weight: 0 } as const;

/** A hollow shell facing +Z: closed at 0, where its rim is eased by `round`, open at `long`, and `deep` inside. */
export function tub(outer: readonly Point[], inner: readonly Point[], long: number, deep: number, round = 0, lip = 0): THREE.BufferGeometry {
  const rims = round > 0 ? [0, 1, 2, 3].map((k) => atDepth(inset(outer, round * (1 - Math.sin((Math.PI * k) / 6))), round * (1 - Math.cos((Math.PI * k) / 6)))) : [atDepth(outer, 0)];
  if (lip) {
    const edge = (points: readonly Point[], side: number) => [0, 1, 2, 3].map(k => {
      const a = k * Math.PI / 6;
      return atDepth(inset(points, side * lip * (1 - Math.cos(a))), long - lip * (1 - Math.sin(a)));
    });
    return skin([...rims, ...edge(outer, 1), ...edge(inner, -1).reverse(), atDepth(inner, long - deep)], 40);
  }
  return skin([...rims, atDepth(outer, long), atDepth(inner, long), atDepth(inner, long - deep)], 32);
}
/** The same for a drawing: a full body, and its opening as a dark sheet. */
const drawnTub = (outer: readonly Point[], long: number) => skin([atDepth(outer, 0), atDepth(outer, long)]);

interface PlugLook {
  size?: readonly [number, number];
  /** The metal of its shell, how much of it stands out, and the plastic inside. */
  mat?: Material;
  long?: number;
  tongue?: Material;
  /** What is seen through its square windows. */
  window?: Material;
}
/** The flat plug of USB, normally 12 by 4.5 mm: `at` is where its shell leaves the device, +Z the way it goes in, its upper side up. */
export function plugA(at: Frame, { mat = "steel", long = 12, tongue = "plastic-white", window = "hole", size }: PlugLook = {}): Piece[] {
  const on = (x: number, y: number, z: number) => at.clone().multiply(place(x, y, z));
  const [w, h] = size ?? [12, 4.5];
  const [outer, inner] = [roundRect(w, h, 0.5, 2), roundRect(w - 0.6, h - 0.6, 0.3, 2)];
  const y = size ? 1.2 - h / 2 : -0.98;
  const block = long - 1;
  const contact = Math.min(8, block - 1);
  return [
    solid(mat, tub(outer, inner, long, long - 0.6, 0, size ? 0.09 : 0), at, { weight: 1, line: drawnTub(outer, long) }),
    sheet("hole", inner, on(0, 0, long), { only: "drawing", weight: 0 }),
    sheet(tongue, roundRect(11, 1.8, 0, 1), on(0, y + 0.03, long), { only: "drawing", weight: 0.3, lift: 0.12 }),
    sheet("hole", inner, on(0, 0, 0.7), PLAIN),
    bar(tongue, 11.2, 1.9, block, 0.1, on(0, y, block / 2), PLAIN),
    ...[-3.5, -1, 1, 3.5].map((x) => bar("gold", 1.1, 0.12, contact, size ? 0.04 : 0, on(x, size ? y + 1 : 0.02, block - contact / 2 - 0.4), PLAIN, size ? 1 : 2)),
    ...([1, -1] as const).flatMap((side) => [-2.85, 2.85].map((x) => sheet(window, roundRect(2.4, 1.9, 0.2, 1), at.clone().multiply((side > 0 ? facing.top : facing.bottom)(x, side * h / 2, long - 5.5)), { weight: 0.3, lift: 0.03 }))),
  ];
}
/** The small oval plug of USB-C. */
export function plugC(at: Frame, long = 6.6, size?: readonly [number, number]): Piece[] {
  const [outer, inner] = size
    ? [roundRect(size[0], size[1], size[1] / 2 - 0.01, 6), roundRect(size[0] - 0.5, size[1] - 0.5, size[1] / 2 - 0.26, 6)]
    : [roundRect(8.3, 2.5, 1.25, 6), roundRect(7.6, 1.8, 0.9, 6)];
  const on = (z: number) => at.clone().multiply(place(0, 0, z));
  return [solid("steel", tub(outer, inner, long, long - 0.6, 0, size ? 0.08 : 0), at, { weight: 0.8, line: drawnTub(outer, long) }), sheet("hole", inner, on(long), { only: "drawing", weight: 0 }), sheet("hole", inner, on(1.2), PLAIN)];
}
/** The socket for that plug. */
export const socketC = (at: Frame): Piece[] => [
  sheet("steel", roundRect(9.4, 3.6, 1.8, 6), at, { weight: 0.4, lift: 0.05 }),
  sheet("hole", roundRect(8.6, 2.8, 1.4, 6), at, { weight: 0, lift: 0.1 }),
  sheet("plastic-char", roundRect(6.6, 0.8, 0.3, 2), at, { weight: 0, lift: 0.14, only: "mesh" }),
];
/** A slot for a card: `wide` and `high`, its corners round. */
export const cardSlot = (at: Frame, wide: number, high: number, more: Partial<Solid> = {}): Piece => sheet("hole", roundRect(wide, high, Math.min(0.4, high / 3), 2), at, { weight: 0.4, lift: 0.05, ...more });

/** The middle line of a short cable that leaves the left end of a device, turns round towards the viewer and runs along the device's front: `length` long, from `from` to where the plug's sleeve begins, `ahead` in front and `high` up. */
export function comesRound(from: Vec3, ahead: number, high: number, length: number, straight = 5): Vec3[] {
  const [x, y, z] = from;
  const r = (ahead - z) / 2;
  const back = length - straight - Math.PI * r;
  if (back < 0) throw new Error(`A cable of ${length} mm does not come round to ${ahead}.`);
  const plan: Point[] = [[x, z], ...Array.from({ length: 25 }, (_, k): Point => [x - straight - r * Math.sin((Math.PI * k) / 24), z + r - r * Math.cos((Math.PI * k) / 24)]), [x - straight + back, ahead]];
  let gone = 0;
  return plan.map(([px, pz], i): Vec3 => {
    if (i > 0) gone += Math.hypot(px - plan[i - 1][0], pz - plan[i - 1][1]);
    return [px, y + ((high - y) * (1 - Math.cos((Math.PI * gone) / length))) / 2, pz];
  });
}
/** A flat cable along such a line, `wide` across the table and `thick` high, its edges round. */
export function ribbon(mat: Material, points: readonly Vec3[], wide: number, thick: number): Solid {
  const body = (seg: number) =>
    skin(points.map((p, i) => {
      const [a, b] = [points[Math.max(0, i - 1)], points[Math.min(points.length - 1, i + 1)]];
      const long = Math.hypot(b[0] - a[0], b[2] - a[2]);
      const [sx, sz] = [-(b[2] - a[2]) / long, (b[0] - a[0]) / long];
      return roundRect(wide, thick, thick / 2, seg).map(([u, v]): Vec3 => [p[0] + sx * u, p[1] + v, p[2] + sz * u]);
    }), 50);
  return solid(mat, body(4), place(), { weight: 0.8, line: body(1), plain: true });
}

/** A D-shaped connector of 25 contacts, its face to +Z: the plug with its pins, or the socket. The metal plate behind it is 53 mm wide, with a screw at each side. */
export function dSub(at: Frame, pins: boolean): Piece[] {
  const on = (x: number, y: number, z: number) => at.clone().multiply(place(x, y, z));
  const d = (w: number, h: number): Point[] => [[w / 2 - 2.6, -h / 2], [w / 2 - 1.7, -h / 2 + 0.7], [w / 2, h / 2 - 1.2], [w / 2 - 1, h / 2], [-w / 2 + 1, h / 2], [-w / 2, h / 2 - 1.2], [-w / 2 + 1.7, -h / 2 + 0.7], [-w / 2 + 2.6, -h / 2]];
  const [outer, long] = [pins ? d(39.2, 8.6) : d(38.2, 7.8), 6];
  const inner = inset(outer, 0.5);
  const spots = [Array.from({ length: 13 }, (_, k): Point => [(k - 6) * 2.77, 1.42]), Array.from({ length: 12 }, (_, k): Point => [(k - 5.5) * 2.77, -1.42])];
  return [
    bar("steel", 53, 12.4, 1, 0.2, on(0, 0, 0.5), { weight: 0.8 }),
    solid("steel", pins ? tub(outer, inner, long, 5) : drawnTub(outer, long), on(0, 0, 1), { weight: 0.8, line: drawnTub(outer, long) }),
    sheet(pins ? "hole" : "plastic-char", inner, on(0, 0, 1 + long), { weight: 0.3, lift: 0.04, ...(pins ? { only: "drawing" as const } : {}) }),
    ...(pins ? [sheet("plastic-char", inner, on(0, 0, 2.1), PLAIN), ...spots.flat().map(([x, y]) => bar("gold", 1, 1, 4.6, 0.3, on(x, y, 4.3), PLAIN))] : []),
    { is: "dots", mat: pins ? "gold" : "hole", r: 0.55, rows: spots, at: on(0, 0, 1 + long + 0.06), seg: 8, ...(pins ? { only: "drawing" as const } : {}) },
    // the bumps along the plug's shell that hold it in the socket
    ...(pins ? Array.from({ length: 9 }, (_, k) => sheet("alu-dark", roundRect(1.5, 2.6, 0.5, 3), at.clone().multiply(facing.top((k - 4) * 3.6, 4.3, 4.4)), { weight: 0.3, lift: 0.03 })) : []),
    ...[-23.5, 23.5].map((x) => solid("steel", skin([atDepth(circle(2.5, 6), 0), atDepth(circle(2.5, 6), 4.4)]), on(x, 0, 1), { weight: 0.5 })),
    ...[-23.5, 23.5].map((x) => sheet("hole", circle(1.2, 14), on(x, 0, 5.4), { weight: 0, lift: 0.03 })),
  ];
}
