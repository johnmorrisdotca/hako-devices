// What the projectors share: bodies turned about a lying axis, a lens with its light deep inside, slats over a dark opening, and film as a ribbon.
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import * as THREE from "three";
import { cut, type Frame, on, upTo } from "../clock/parts.ts";
import type { Material } from "../kit.ts";
import { circle, type Piece, place, type Point, pushed, roundRect, sheet, skin, solid, type Solid, type SolidOptions, turned } from "../solid.ts";

/** A turned body whose axis is the frame's +Z: its profile is [radius, how far forward]. */
export const lying = (mat: Material, profile: readonly Point[], at: Frame, more: SolidOptions = {}, seg = 48, drawn = 22): Solid =>
  turned(mat, profile, at.clone().multiply(place(0, 0, 0, 90, 0, 0)), { weight: 1.2, crease: 50, ...more }, seg, drawn);

/** A ring about the frame's +Z, open in the middle: its profile, [radius, how far forward], goes all the way round the ring's own thickness. */
export function hoop(mat: Material, profile: readonly Point[], at: Frame, more: SolidOptions = {}, seg = 72, drawn = 30): Solid {
  const body = (count: number) => skin([...profile, profile[0]].map(([r, z]) => circle(r, count).map(([x, y]): [number, number, number] => [x, y, z])), 32, [false, false]);
  return solid(mat, body(seg), at, { weight: 1.2, crease: 50, line: body(drawn), ...more });
}

/** `pushed` for a small part: one step round its edges. */
export const chip = (mat: Material, points: readonly Point[], depth: number, edge: number, at: Frame = place(), more: SolidOptions = {}): Solid => pushed(mat, points, depth, edge, at, more, 1);

/** The same pieces with a quieter drawing: a part with a line finer than `flat` is one plain shape, and one finer than `out` is in the model only. */
export const quiet = (pieces: readonly Piece[], flat: number, out = 0): Piece[] =>
  pieces.map((piece) => (piece.is !== "solid" || piece.only || (piece.tint && piece.weight >= out) ? piece : piece.weight > 0 && piece.weight < out ? { ...piece, only: "mesh" } : piece.weight < flat ? { ...piece, plain: true } : piece));

/** An outline the other way round. */
export const back = (points: readonly Point[]): Point[] => [...points].reverse();

/** A lens facing the frame's +Z: a ribbed barrel `long` from the face it stands on, its dark throat, the light down in it and the coated glass. `r` is the barrel's. */
export function lens(at: Frame, r: number, long: number, { barrel = "plastic-black", light = "lens-light", ribs = 0, seg = 48 }: { barrel?: Material; light?: Material; ribs?: number; seg?: number } = {}): Piece[] {
  const [bore, deep] = [r * 0.8, Math.min(long * 0.75, r * 0.9)];
  const rise = r * 0.16;
  const ball = (bore ** 2 + rise ** 2) / (2 * rise);
  return [
    lying(barrel, [[r * 0.94, 0], [r * 0.94, long * 0.3], [r, long * 0.34], [r, long - r * 0.05], [r * 0.95, long], [bore * 1.02, long], [bore, long - r * 0.06], [bore * 0.92, long - deep * 0.5], [bore * 0.72, long - deep]], at, {}, seg),
    ...(ribs ? [solid(barrel, mergeGeometries(upTo(ribs).map((k) => new THREE.BoxGeometry(r * 0.05, r * 0.05, long * 0.34).translate(0, r * 1.01, long * 0.62).rotateZ((2 * Math.PI * k) / ribs))), at, { only: "mesh" })] : []),
    ...[0.9, 0.82].map((k, i) => sheet("projector-grey", circle(bore * k, 40), on(at, 0, 0, long - deep * (0.42 + 0.3 * i)), { holes: [circle(bore * k - r * 0.02, 40)], only: "mesh" })),
    sheet(light, circle(bore * 0.56, 36), on(at, 0, 0, long - deep), { weight: 0.5, lift: 0.4, tint: true }),
    solid("lens-coat", new THREE.SphereGeometry(ball, Math.min(seg, 28), 4, 0, 2 * Math.PI, 0, Math.asin(bore / ball)).rotateX(Math.PI / 2).translate(0, 0, long - ball).toNonIndexed(), at, { only: "mesh" }),
  ];
}

/** Slats over a dark opening on a face, w by h about the frame: `count` bars across it, each standing `out`. In the drawing they are lines. */
export function louvres(mat: Material, w: number, h: number, count: number, at: Frame, { out = 3, wide = 0.42, upright = false, dark = "hole" }: { out?: number; wide?: number; upright?: boolean; dark?: Material } = {}): Piece[] {
  const [span, long] = upright ? [w, h] : [h, w];
  const step = span / count;
  const bars = upTo(count + 1).map((k) => {
    const g = new THREE.BoxGeometry(...(upright ? [step * wide, long, out] : [long, step * wide, out]) as [number, number, number]).toNonIndexed();
    g.rotateX(upright ? 0 : 0.35);
    return upright ? g.translate(-span / 2 + step * k, 0, out * 0.4) : g.translate(0, -span / 2 + step * k, out * 0.4);
  });
  return [
    sheet(dark, roundRect(w, h, 1.5), at, { weight: 0.7, lift: 0.2 }),
    solid(mat, mergeGeometries(bars), at, { only: "mesh" }),
    ...upTo(Math.min(count, 8) - 1).map((k) => {
      const each = -span / 2 + (span * (k + 1)) / Math.min(count, 8);
      const line = roundRect(upright ? step * 0.4 : long, upright ? long : step * 0.4, 0);
      return sheet(mat, line, on(at, upright ? each : 0, upright ? 0 : each), { only: "drawing", weight: 0, tint: true, lift: 0.4 });
    }),
  ];
}

/** Film run along a path on the frame's face: a ribbon `wide` deep and `thick` through. */
export function film(mat: Material, path: readonly Point[], wide: number, at: Frame, thick = 0.5): Solid {
  const curve = new THREE.CatmullRomCurve3(path.map(([x, y]) => new THREE.Vector3(x, y, 0)), false, "centripetal").getPoints(path.length * 3);
  const side = (s: number): Point[] => curve.map((p, i) => {
    const [a, b] = [curve[Math.max(0, i - 1)], curve[Math.min(curve.length - 1, i + 1)]];
    const l = Math.hypot(b.x - a.x, b.y - a.y) || 1;
    return [p.x + (s * thick * (b.y - a.y)) / l / 2, p.y - (s * thick * (b.x - a.x)) / l / 2];
  });
  return cut(mat, [...side(1), ...side(-1).reverse()], [], wide, at, { weight: 0.5, plain: true });
}

/** A film reel about the frame's +Z, its back flange on the face: two flanges with openings, the hub and the film wound on it out to `wound`. */
export function reel(r: number, wound: number, wide: number, at: Frame): Solid[] {
  const holes = upTo(5).map((k): Point[] => {
    const middle = (2 * Math.PI * k) / 5 + Math.PI / 2;
    const arc = (radius: number, half: number, back = false) => upTo(5).map((i): Point => { const a = middle + half * (back ? 1 - i / 2 : i / 2 - 1); return [radius * Math.cos(a), radius * Math.sin(a)]; });
    return [...arc(r * 0.84, 0.42), ...arc(r * 0.4, 0.26, true)];
  });
  const flange = (z: number, more: SolidOptions = {}) => cut("film-reel", circle(r, 44), [...holes, circle(4, 10)], 1, on(at, 0, 0, z), { weight: 1.2, plain: true, ...more });
  return [
    flange(0, { only: "mesh" }), flange(wide + 1),
    // the rolled rim, the spool and the film
    solid("film-reel", new THREE.TorusGeometry(r, 1.2, 4, 44).toNonIndexed(), on(at, 0, 0, wide + 1.5), { only: "mesh" }),
    lying("film-reel", [[r * 0.24, 1], [r * 0.24, wide + 1]], at, { only: "mesh" }, 24), lying("film-wound", [[wound, 1.6], [wound, wide + 0.4]], at, { weight: 0.5, plain: true }, 36),
    ...upTo(2).map((k) => solid("film-strip", new THREE.TorusGeometry(wound * (0.6 + 0.22 * k), 0.35, 3, 40).toNonIndexed(), on(at, 0, 0, wide + 0.4), { only: "mesh" })),
    lying("film-reel", [[r * 0.13, wide + 1.6], [r * 0.12, wide + 4], [4.2, wide + 4]], at, { weight: 0.6 }, 24, 14),
    pushed("film-reel", roundRect(6, 6, 0.5), 5, 0.4, on(at, 0, 0, wide + 3), { weight: 0.4 }),
  ];
}
