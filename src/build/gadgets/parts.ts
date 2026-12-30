// Small parts several of these machines share: seams, sockets, jacks and the frames of sloping faces.
import { outline, port } from "../ports.ts";
import * as THREE from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import type { Material, Vec3 } from "../kit.ts";
import { circle, facing, type Piece, place, type Point, roundRect, sheet, solid, type Solid, type SolidOptions, stud } from "../solid.ts";
import { earphones } from "../bore.ts";

/** A thin line drawn on a face through points: the gap between two parts of a case. */
export function seam(points: readonly Point[], width: number, at: ReturnType<typeof place>, more: SolidOptions & { mat?: Material } = {}): Solid {
  const { mat = "hole", ...rest } = more;
  const side = (sign: number) =>
    points.map((p, i): Point => {
      const [a, b] = [points[Math.max(0, i - 1)], points[Math.min(points.length - 1, i + 1)]];
      const unit = (q: Point, r: Point): Point => {
        const l = Math.hypot(r[0] - q[0], r[1] - q[1]) || 1;
        return [(r[0] - q[0]) / l, (r[1] - q[1]) / l];
      };
      const [u, v] = [unit(i === 0 ? p : a, i === 0 ? b : p), unit(i === points.length - 1 ? a : p, i === points.length - 1 ? p : b)];
      const [nx, ny] = [-(u[1] + v[1]), u[0] + v[0]];
      const l = Math.hypot(nx, ny) || 1;
      const reach = Math.max(0.4, (nx / l) * -u[1] + (ny / l) * u[0]);
      return [p[0] + ((nx / l) * sign * width) / 2 / reach, p[1] + ((ny / l) * sign * width) / 2 / reach];
    });
  return sheet(mat, [...side(-1), ...side(1).reverse()], at, { weight: 0.3, ...rest });
}

/** A round pin jack: its collar, its colour and its hole, which for `ear` is a headphone socket's. */
export const pinJack = (colour: Material, r: number, high: number, at: ReturnType<typeof place>, ear = false): Piece[] => {
  const hole = sheet("hole", circle(ear ? 1.75 : r * 0.36, 14), at.clone().multiply(place(0, 0, high + 0.05)), { weight: 0 });
  return [stud(colour, r, high, 0.3, at, { weight: 0.6 }, 20), sheet("steel", circle(r * 0.72, 18), at.clone().multiply(place(0, 0, high)), { weight: 0 }), ear ? earphones(hole) : hole];
};

/** A face of the right side that leans under by `lean` degrees, or outwards at its top when below nothing. */
export const rightSlope = (x: number, y: number, z: number, lean: number) => facing.right(x, y, z).multiply(place(0, 0, 0, lean, 0, 0));
export const leftSlope = (x: number, y: number, z: number, lean: number) => facing.left(x, y, z).multiply(place(0, 0, 0, lean, 0, 0));

/** A run of slats side by side, each leaning `lean` across its height, about the middle of a face: one flat solid. `cut` trims a slat's lower end at its place along the run. */
export function slats(mat: Material, count: number, pitch: number, wide: number, high: number, lean: number, at: ReturnType<typeof place>, more: SolidOptions & { lift?: number; cut?: (x: number) => number } = {}): Solid {
  const { cut = () => 0, ...rest } = more;
  const all = Array.from({ length: count }, (_, i): Solid => {
    const x = (i - (count - 1) / 2) * pitch;
    const from = -high / 2 + cut(x);
    const off = (y: number) => (lean * y) / high;
    return sheet(mat, [[x - wide / 2 + off(from), from], [x + wide / 2 + off(from), from], [x + wide / 2 + off(high / 2), high / 2], [x - wide / 2 + off(high / 2), high / 2]], at, { lift: 0.14, ...rest });
  });
  return { ...all[0], mesh: mergeGeometries(all.map((s) => s.mesh)) };
}

export const hdmiSocket = (at: ReturnType<typeof place>): Piece[] => port("hdmi", at);
export const usbSocket = (at: ReturnType<typeof place>, tongue: Material = "plastic-black"): Piece[] => port("usb-a", at, tongue);
export const netSocket = (at: ReturnType<typeof place>): Piece[] => port("ethernet", at);
/** The mains socket of a small machine, a figure of eight lying on its side. */
export const mainsSocket = (at: ReturnType<typeof place>, sides = 24): Piece[] => [
  // a device near its size limit (`sides` under 24) goes without the moulding round the mouth
  ...(sides < 24 ? [] : [sheet("plastic-black", outline({ w: 19, h: 10.4, deep: 0, shape: "eight" }, 0), at, { weight: 0.6, lift: 0.1 })]),
  ...port("mains-c8", at.clone().multiply(place(0, 0, 0.2)), "plastic-black", false, sides),
];

/** Thin flat lines lying on a rounded surface, each strip facing the way `outwards` says at its points: two triangles a step. */
export function ribbons(mat: Material, lines: readonly (readonly Vec3[])[], width: number, outwards: (point: Vec3) => THREE.Vector3, more: SolidOptions = {}): Solid {
  const strips: number[] = [];
  const normals: number[] = [];
  for (const line of lines) {
    const sides = line.map((at, i) => {
      const along = new THREE.Vector3(...line[Math.min(i + 1, line.length - 1)]).sub(new THREE.Vector3(...line[Math.max(i - 1, 0)]));
      const across = outwards(at).cross(along).setLength(width / 2);
      return [-1, 1].map((side) => new THREE.Vector3(...at).addScaledVector(across, side));
    });
    for (let i = 0; i + 1 < line.length; i++)
      for (const [n, side] of [[i, 0], [i + 1, 0], [i + 1, 1], [i, 0], [i + 1, 1], [i, 1]]) {
        strips.push(...sides[n][side].toArray());
        normals.push(...outwards(line[n]).toArray());
      }
  }
  const mesh = new THREE.BufferGeometry();
  mesh.setAttribute("position", new THREE.Float32BufferAttribute(strips, 3));
  mesh.setAttribute("normal", new THREE.Float32BufferAttribute(normals, 3));
  return solid(mat, mesh, place(), { weight: 0, line: mesh, ...more });
}
