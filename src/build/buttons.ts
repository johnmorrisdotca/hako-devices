// The shapes of buttons: a direction pad and a round button, for controllers and handheld consoles. Each stands on z = 0 of its frame and faces +Z.
import * as THREE from "three";
import { toCreasedNormals } from "three/addons/utils/BufferGeometryUtils.js";
import type { Vec3 } from "../framing.ts";

const deg = (d: number) => (d * Math.PI) / 180;

/**
 * A cross-shaped direction pad standing on z = 0 and facing +Z: `w` over all, its arms `arm` wide, `high` at the middle. The ends of the arms stand `rise` higher, its rims are eased by `edge`, and a
 * round dimple of radius `dimple` goes `dip` into the middle.
 */
export function crossPad(w: number, arm: number, high: number, { rise = 0.5, edge = 0.5, dimple = arm * 0.3, dip = dimple * 0.35 }: { rise?: number; edge?: number; dimple?: number; dip?: number } = {}): THREE.BufferGeometry {
  const [n, cut, out]: [number, number[], number[]] = [3, [-1, -Math.SQRT2 + 1, 0, Math.SQRT2 - 1, 1], []];
  const top = (x: number, y: number) => high + rise * ((2 * Math.max(Math.abs(x), Math.abs(y))) / w) ** 2;
  const quad = (a: Vec3, b: Vec3, c: Vec3, d: Vec3) => out.push(...a, ...b, ...c, ...a, ...c, ...d);
  const turned = (t: number, [x, y, z]: Vec3): Vec3 => (t === 0 ? [x, y, z] : t === 1 ? [-y, x, z] : t === 2 ? [-x, -y, z] : [y, -x, z]);
  /** The outline moved in by `by`, one arm after another, each point at its own height less `drop`. */
  const loop = (by: number, drop: number | null): Vec3[] => {
    const [q, h] = [arm / 2 - by, w / 2 - by];
    const along = (j: number) => q + ((h - q) * j) / n;
    const side: [number, number][] = [...[0, 1, 2].map((j): [number, number] => [along(j), -q]), ...cut.map((k): [number, number] => [h, k * q]), ...[2, 1].map((j): [number, number] => [along(j), q])];
    return [0, 1, 2, 3].flatMap((t) => side.map(([x, y]) => turned(t, [x, y, drop === null ? 0 : top(x, y) - drop])));
  };
  const loops = [loop(0, null), ...[0, 1, 2].map((k) => loop(edge * (1 - Math.cos((k * Math.PI) / 4)), edge * (1 - Math.sin((k * Math.PI) / 4))))];
  for (let l = 0; l + 1 < loops.length; l++) for (let i = 0; i < loops[l].length; i++) quad(loops[l][i], loops[l][(i + 1) % loops[l].length], loops[l + 1][(i + 1) % loops[l].length], loops[l + 1][i]);
  const [q, h] = [arm / 2 - edge, w / 2 - edge];
  const at = (t: number, x: number, y: number): Vec3 => turned(t, [x, y, top(x, y)]);
  const round = (t: number, k: number, r: number, z: number): Vec3 => turned(t, [r * Math.cos((k * Math.PI) / 8 - Math.PI / 4), r * Math.sin((k * Math.PI) / 8 - Math.PI / 4), z]);
  for (let t = 0; t < 4; t++)
    for (let k = 0; k < 4; k++) {
      for (let j = 0; j < n; j++) quad(at(t, q + ((h - q) * j) / n, cut[k] * q), at(t, q + ((h - q) * (j + 1)) / n, cut[k] * q), at(t, q + ((h - q) * (j + 1)) / n, cut[k + 1] * q), at(t, q + ((h - q) * j) / n, cut[k + 1] * q));
      quad(round(t, k, dimple, high), at(t, q, cut[k] * q), at(t, q, cut[k + 1] * q), round(t, k + 1, dimple, high));
      quad(round(t, k, dimple * 0.55, high - dip * 0.7), round(t, k, dimple, high), round(t, k + 1, dimple, high), round(t, k + 1, dimple * 0.55, high - dip * 0.7));
      out.push(...round(t, k, dimple * 0.55, high - dip * 0.7), ...round(t, k + 1, dimple * 0.55, high - dip * 0.7), 0, 0, high - dip);
    }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(out, 3));
  return toCreasedNormals(g, deg(40));
}

/** A round button standing on z = 0 and facing +Z, `high` at its rim, which is eased by `edge`. Its face is domed by `dome`, or dished when that is below nothing. */
export function roundButton(r: number, high: number, { dome = 0, edge = 0.5, seg = 28 }: { dome?: number; edge?: number; seg?: number } = {}): THREE.BufferGeometry {
  const face = [0.75, 0.5, 0.25, 0].map((k): [number, number] => [(r - edge) * k, high + dome * (1 - k * k)]);
  const profile: [number, number][] = [[r, 0], ...[0, 1, 2].map((k): [number, number] => [r - edge * (1 - Math.cos((k * Math.PI) / 4)), high - edge * (1 - Math.sin((k * Math.PI) / 4))]), ...face];
  const g = new THREE.LatheGeometry(profile.map(([x, y]) => new THREE.Vector2(x, y)), seg).toNonIndexed();
  g.deleteAttribute("uv");
  return toCreasedNormals(g.rotateX(Math.PI / 2), deg(40));
}
