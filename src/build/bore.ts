// Sockets that are holes: where a part of the material `hole` is drawn as a flat round mouth the size of a 3.5 mm socket, the surface under it is cut open and the hole gets walls and a floor.
// A mouth marked as a sound socket (`phones`) is opened whatever its size, and a socket of another shape when its mouth is marked (`mouth`). Everything is done on the finished parts of a node, so a device only draws where its holes are.
import * as THREE from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import type { Material } from "./materials.ts";
import type { PortKind } from "./ports.ts";

type Parts = ReadonlyMap<Material, THREE.BufferGeometry[]>;
type P2 = readonly [number, number];

/** A round mouth of about this radius is a 3.5 mm socket. A marked sound socket's plug goes 14 mm in; an unmarked one is only a well. */
const JACK: readonly [number, number] = [1.55, 2.75];
const JACK_DEEP = 14;
const WELL_DEEP = 3.5;
/** A marked sound socket wider than a mouth has a collar, up to this radius, with the 3.5 mm hole in the middle of it. */
const COLLARED = 5.6;
/** The sides of a sound socket's ring, and of any other round well's. */
const SIDES = 24;
const FEW_SIDES = 12;
/** More unmarked dots of one size than this are screws, a speaker or a vent, and stay as they are drawn. */
const ALIKE = 3;

/** Marks a flat, convex shape of the material `hole` as the mouth of a socket `deep` millimetres deep. */
export function mouth(geometry: THREE.BufferGeometry, deep: number): THREE.BufferGeometry {
  geometry.userData.mouth = deep;
  return geometry;
}
/** Marks the mouth (or the shape of a 3.5 mm socket) that earphones go into, or with `audio` one of a machine's row of sound sockets. */
export function phones(geometry: THREE.BufferGeometry, kind: "phones" | "audio" = "phones"): THREE.BufferGeometry {
  geometry.userData.phones = kind;
  return geometry;
}
/** The same piece of a drawing, its mesh marked as the socket earphones go into. */
export function earphones<Piece extends { mesh: THREE.BufferGeometry }>(piece: Piece, sides?: number): Piece {
  phones(piece.mesh).userData.sides = sides;
  return piece;
}
/** Marks what stands inside a socket, which is not cut away with the surface over it. */
export function inside(geometry: THREE.BufferGeometry): THREE.BufferGeometry {
  geometry.userData.inside = true;
  return geometry;
}

/** The middle of the opening and the way in, in the node's millimetres. */
export interface Socket {
  at: THREE.Vector3;
  into: THREE.Vector3;
  /** For a port, the way its own up looks. */
  up?: THREE.Vector3;
  /** The radius of the mouth as it was drawn. */
  r: number;
  /** What the drawing said it is for. */
  kind: PortKind;
}
/** Nothing is cut into glass or into a light: a dot there is a lens's pupil or a lamp, not a hole. */
const UNCUT = /^(black-glass|pale-glass|front-glass|lens-|led-|lcd)/;

interface Mouth {
  source: THREE.BufferGeometry;
  /** From the mouth's own plane (z out of the surface) to the node. */
  frame: THREE.Matrix4;
  outline: P2[];
  r: number;
  deep: number;
  round: boolean;
}

const at = (g: THREE.BufferGeometry, i: number, to = new THREE.Vector3()) => to.fromBufferAttribute(g.getAttribute("position"), i);

/** The mouth a flat piece makes, or null when it is not one: its middle, its way out and its rim. */
function mouthOf(g: THREE.BufferGeometry): Mouth | null {
  // the dark floor of a pin hole is a part of its socket, not another opening
  if (g.userData.inside) return null;
  const count = g.getAttribute("position").count;
  const marked = g.userData.mouth as number | undefined;
  if ((count < 18 && marked === undefined && !g.userData.port) || count > 600) return null;
  const [a, b, c] = [at(g, 0), at(g, 1), at(g, 2)];
  const out = b.clone().sub(a).cross(c.clone().sub(a)).normalize();
  if (out.lengthSq() < 0.5) return null;
  if (g.userData.port && marked !== undefined) {
    // The fan starts at the plug axis, even when a notch shifts the centre of the rim.
    const x = b.clone().sub(a).normalize();
    const y = out.clone().cross(x);
    const outline: P2[] = [];
    for (let i = 1; i < count; i += 3) {
      const p = at(g, i).sub(a);
      outline.push([p.dot(x), p.dot(y)]);
    }
    return { source: g, frame: new THREE.Matrix4().makeBasis(x, y, out).setPosition(a), outline, r: g.userData.width / 2, deep: marked, round: false };
  }
  const unique = new Map<string, THREE.Vector3>();
  for (let i = 0; i < count; i++) {
    const p = at(g, i);
    if (Math.abs(p.clone().sub(a).dot(out)) > 0.004) return null;
    unique.set(p.toArray().map((v) => Math.round(v * 200)).join(), p);
  }
  const points = [...unique.values()];
  const middle = points.reduce((sum, p) => sum.add(p), new THREE.Vector3()).divideScalar(points.length);
  const across = Math.abs(out.y) > 0.9 ? new THREE.Vector3(1, 0, 0) : new THREE.Vector3(0, 1, 0);
  const x = across.cross(out).normalize();
  const y = out.clone().cross(x);
  let flat = points.map((p): P2 => [p.clone().sub(middle).dot(x), p.clone().sub(middle).dot(y)]);
  const far = Math.max(...flat.map(([u, v]) => Math.hypot(u, v)));
  const rim = flat.filter(([u, v]) => Math.hypot(u, v) > far * 0.05);
  const round = rim.length >= 8 && rim.every(([u, v]) => Math.abs(Math.hypot(u, v) - far) < far * 0.03);
  const sound = g.userData.phones !== undefined;
  if (marked === undefined && (!round || far > (sound ? COLLARED : JACK[1]) || far < (sound ? 1.1 : JACK[0]))) return null;
  // a device close to its size limit gives its own socket fewer sides
  const sides = (g.userData.sides as number | undefined) ?? (sound ? SIDES : FEW_SIDES);
  flat = round ? Array.from({ length: sides }, (_, i): P2 => {
        const turn = (2 * Math.PI * i) / sides;
        return [far * Math.cos(turn), far * Math.sin(turn)];
      }) : [...rim].sort((p, q) => Math.atan2(p[1], p[0]) - Math.atan2(q[1], q[0]));
  return { source: g, frame: new THREE.Matrix4().makeBasis(x, y, out).setPosition(middle), outline: flat, r: far, deep: marked ?? (sound ? JACK_DEEP : WELL_DEEP), round };
}

/** A sliver of metal standing a little in from the wall of a sound socket, facing its axis. */
function spring(radius: number, below: number, side: number): THREE.BufferGeometry {
  const turn = 0.6 + side * Math.PI;
  const strip = new THREE.PlaneGeometry(radius * 0.35, 2).rotateX(Math.PI / 2).rotateZ(turn - Math.PI / 2).translate(Math.cos(turn) * radius * 0.86, Math.sin(turn) * radius * 0.86, below - 1.6 - side);
  strip.deleteAttribute("uv");
  return strip.toNonIndexed();
}

const middleOf = (ring: readonly THREE.Vector3[]) => ring.reduce((sum, p) => sum.add(p), new THREE.Vector3()).divideScalar(ring.length);

interface Corner {
  p: THREE.Vector3;
  n: THREE.Vector3;
}
const between = (a: Corner, b: Corner, k: number): Corner => ({ p: a.p.clone().lerp(b.p, k), n: a.n.clone().lerp(b.n, k) });

/** The part of a polygon on one side of the line through `a` and `b`: to its left, or to its right. `born` hears of each new point. */
function side(polygon: readonly Corner[], a: P2, b: P2, left: boolean, born: Map<string, THREE.Vector3>): Corner[] {
  const off = (c: Corner) => ((b[0] - a[0]) * (c.p.y - a[1]) - (b[1] - a[1]) * (c.p.x - a[0])) * (left ? 1 : -1);
  const kept: Corner[] = [];
  polygon.forEach((from, i) => {
    const to = polygon[(i + 1) % polygon.length];
    const [d0, d1] = [off(from), off(to)];
    if (d0 >= 0) kept.push(from);
    if (d0 * d1 >= 0) return;
    const cross = between(from, to, d0 / (d0 - d1));
    born.set(cross.p.toArray().map((v) => Math.round(v * 2000)).join(), cross.p);
    kept.push(cross);
  });
  return kept;
}

/** Splits each triangle that has a new point of a cut part way along an edge, so that no hairline opens between it and its neighbour; slivers with no area go. */
function mend(corners: readonly Corner[], born: readonly THREE.Vector3[]): Corner[] {
  const made: Corner[] = [];
  const flat = (a: Corner, b: Corner, c: Corner) => b.p.clone().sub(a.p).cross(c.p.clone().sub(a.p)).lengthSq() <= 1e-12;
  const keep = (a: Corner, b: Corner, c: Corner) => {
    if (!flat(a, b, c)) made.push(a, b, c);
  };
  for (let t = 0; t < corners.length; t += 3) {
    const three = [corners[t], corners[t + 1], corners[t + 2]];
    const rim: Corner[] = [];
    three.forEach((from, i) => {
      const to = three[(i + 1) % 3];
      rim.push(from);
      const [x, y, z] = [to.p.x - from.p.x, to.p.y - from.p.y, to.p.z - from.p.z];
      const long = x * x + y * y + z * z;
      const on: number[] = [];
      for (const p of born) {
        const [u, v, w] = [p.x - from.p.x, p.y - from.p.y, p.z - from.p.z];
        const k = (u * x + v * y + w * z) / long;
        if (k > 1e-4 && k < 1 - 1e-4 && u * u + v * v + w * w - k * k * long < 1e-7) on.push(k);
      }
      for (const k of on.sort((a, b) => a - b)) rim.push(between(from, to, k));
    });
    // corners cut off one by one, with no new point in the middle: each cut leaves a shape that still has an area
    while (rim.length > 3) {
      const near = (i: number) => [rim[(i + rim.length - 1) % rim.length], rim[i], rim[(i + 1) % rim.length]] as const;
      const found = rim.findIndex((_, i) => {
        const [a, b, c] = near(i);
        return !flat(a, b, c) && rim.some((d) => d !== a && d !== b && d !== c && !flat(a, c, d));
      });
      if (found < 0) break;
      keep(...near(found));
      rim.splice(found, 1);
    }
    keep(rim[0], rim[1], rim[2]);
  }
  return made;
}

/** How high the triangles of `parts` stand over a point of the mouth's plane, with which way each faces there: above nothing. */
function heights(triangles: readonly (readonly THREE.Vector3[])[], x: number, y: number): { z: number; out: boolean }[] {
  const found: { z: number; out: boolean }[] = [];
  for (const [a, b, c] of triangles) {
    const whole = (b.x - a.x) * (c.y - a.y) - (c.x - a.x) * (b.y - a.y);
    if (Math.abs(whole) < 1e-9) continue;
    const v = ((x - a.x) * (c.y - a.y) - (c.x - a.x) * (y - a.y)) / whole;
    const w = ((b.x - a.x) * (y - a.y) - (x - a.x) * (b.y - a.y)) / whole;
    if (v < -1e-6 || w < -1e-6 || v + w > 1 + 1e-6) continue;
    found.push({ z: a.z + v * (b.z - a.z) + w * (c.z - a.z), out: whole > 0 });
  }
  return found;
}

/** Triangles from corners and the way each faces. */
function faces(corners: readonly (readonly [THREE.Vector3, THREE.Vector3])[]): THREE.BufferGeometry {
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(corners.flatMap(([p]) => p.toArray()), 3));
  g.setAttribute("normal", new THREE.Float32BufferAttribute(corners.flatMap(([, n]) => n.toArray()), 3));
  return g;
}
const UP = new THREE.Vector3(0, 0, 1);

/** A band from one ring down to another of the same number of points, seen from within the hole; rings at one depth make a flat shelf seen from the mouth. */
function wall(from: readonly THREE.Vector3[], to: readonly THREE.Vector3[], shell = false): THREE.BufferGeometry {
  const middle = middleOf(from);
  const flat = from.every((p, i) => Math.abs(p.z - to[i].z) < 1e-6);
  const inward = (p: THREE.Vector3) => (flat ? UP : new THREE.Vector3(middle.x - p.x, middle.y - p.y, 0).normalize());
  return faces(
    from.flatMap((a, i) => {
      const j = (i + 1) % from.length;
      if (shell) {
        const edge = from[j].clone().sub(a);
        const n = new THREE.Vector3(-edge.y, edge.x, 0).normalize();
        const lip = n.clone().addScaledVector(UP, 0.65).normalize();
        return [[a, lip], [to[j], n], [to[i], n], [a, lip], [from[j], lip], [to[j], n]] as const;
      }
      const [here, next] = [inward(a), inward(from[j])];
      return [[a, here], [to[j], next], [to[i], here], [a, here], [from[j], next], [to[j], next]] as const;
    }),
  );
}
/** The way a port's own up looks, from the first face of its fan: the axis, then two points of the outline as drawn. */
function upOf(g: THREE.BufferGeometry): THREE.Vector3 {
  const [a, b] = [1, 2].map((i) => at(g, i).sub(at(g, 0)));
  const [ax, ay, bx, by] = g.userData.rim as number[];
  return b.multiplyScalar(ax).addScaledVector(a, -bx).divideScalar(ax * by - ay * bx).normalize();
}
const floor = (ring: readonly THREE.Vector3[], middle = middleOf(ring)): THREE.BufferGeometry => {
  return faces(ring.flatMap((a, i) => [[middle, UP], [a, UP], [ring[(i + 1) % ring.length], UP]] as const));
};

interface Near {
  material: Material;
  geometry: THREE.BufferGeometry;
  /** The triangles that pass over or under the mouth, in its own frame, and where each starts in the geometry. */
  triangles: THREE.Vector3[][];
  from: number[];
}

/** The triangles of a part that reach the square `reach` mm about a mouth, seen along its axis; the rest are left alone. */
function nearby(material: Material, geometry: THREE.BufferGeometry, back: THREE.Matrix4, reach: number): Near | null {
  const near: Near = { material, geometry, triangles: [], from: [] };
  const within = (values: number[]) => Math.min(...values) <= reach && Math.max(...values) >= -reach;
  for (let i = 0; i < geometry.getAttribute("position").count; i += 3) {
    const three = [0, 1, 2].map((k) => at(geometry, i + k).applyMatrix4(back));
    if (!within(three.map((p) => p.x)) || !within(three.map((p) => p.y))) continue;
    near.triangles.push(three);
    near.from.push(i);
  }
  return near.from.length ? near : null;
}

/** A part with the triangles at `from` taken out and `corners`, in the mouth's frame, put in their place. */
function patched(geometry: THREE.BufferGeometry, from: readonly number[], corners: readonly Corner[], frame: THREE.Matrix4): THREE.BufferGeometry | null {
  const gone = new Set(from);
  const added = faces(corners.map(({ p, n }) => [p, n.clone().normalize()] as const)).applyMatrix4(frame);
  const [position, normal] = ["position", "normal"].map((name) => {
    const old = geometry.getAttribute(name);
    const values: number[] = [];
    for (let i = 0; i < old.count; i += 3) if (!gone.has(i)) for (let k = i; k < i + 3; k++) values.push(old.getX(k), old.getY(k), old.getZ(k));
    return values.concat(Array.from(added.getAttribute(name).array));
  });
  if (position.length === 0) return null;
  const made = new THREE.BufferGeometry();
  made.setAttribute("position", new THREE.Float32BufferAttribute(position, 3));
  made.setAttribute("normal", new THREE.Float32BufferAttribute(normal, 3));
  made.userData = geometry.userData;
  return made;
}

/** The parts of a node with every mouth cut open. The parts themselves are left as they are. */
export function bored(parts: Parts, sockets?: (socket: Socket) => void): Parts {
  const found = (parts.get("hole") ?? []).flatMap((g) => mouthOf(g) ?? []);
  const size = (each: Mouth) => (each.source.userData.mouth === undefined && each.source.userData.phones === undefined ? Math.round(each.r * 20) : -1);
  const counted = new Map<number, number>();
  for (const each of found) counted.set(size(each), (counted.get(size(each)) ?? 0) + 1);
  const all = found.filter((each) => size(each) < 0 || (counted.get(size(each)) as number) <= ALIKE);
  if (all.length === 0) return parts;
  const made = new Map<Material, THREE.BufferGeometry[]>([...parts].map(([material, list]) => [material, [...list]]));
  const put = (material: Material, geometry: THREE.BufferGeometry) => {
    const list = made.get(material);
    if (list) list.push(geometry);
    else made.set(material, [geometry]);
  };
  // the smallest mouth of several drawn one in another is the hole; the others are rings round it
  for (const mouthAt of [...all].sort((a, b) => a.r - b.r)) {
    // the same shape may have been opened already by a smaller mouth inside it, and then it is a ring
    if (!made.get("hole")?.includes(mouthAt.source)) continue;
    const { frame, outline, r, deep: wanted, round } = mouthAt;
    const port = mouthAt.source.userData.port as PortKind | undefined;
    // a socket whose face was drawn with its hole already is as deep as asked, with nothing to find or cut
    const given = !!port || !!mouthAt.source.userData.open;
    const split = port === "ethernet" || port === "rj-11" ? 4 : port === "micro-usb-3" ? 3 : 0;
    // a clip, a step and the waist of a figure of eight are each cut as two shapes that bulge all round
    const cuts = port === "mains-c8" ? [outline.slice(0, 7), [...outline.slice(6), outline[0]]] : split ? [outline.slice(0, 4), outline.slice(split)] : [outline];
    const back = frame.clone().invert();
    const near: Near[] = [];
    const reach = Math.max(...outline.map(([u, v]) => Math.hypot(u, v)));
    for (const [material, list] of mouthAt.source.userData.open ? [] : made)
      for (const geometry of list) {
        if (geometry === mouthAt.source || geometry.userData.inside || geometry.userData.port) continue;
        if (!geometry.boundingBox) geometry.computeBoundingBox();
        const room = (geometry.boundingBox as THREE.Box3).clone().applyMatrix4(back);
        if (room.min.x > reach || room.max.x < -reach || room.min.y > reach || room.max.y < -reach || room.min.z > 1 || room.max.z < -wanted) continue;
        const found = nearby(material, geometry, back, reach + 0.05);
        if (found) near.push(found);
      }
    const solid = near.flatMap(({ triangles }) => triangles);
    const crossed = near.flatMap(({ material, triangles }) => heights(triangles, 0.013, 0.007).map((hit) => ({ ...hit, material }))).sort((a, b) => b.z - a.z);
    // something stands in front of it, or there is nothing under it to cut
    const under = crossed.find(({ z, out }) => out && z <= 0.3 && z > -3);
    if (!given && (!under || UNCUT.test(under.material) || crossed.some(({ z, out }) => out && z > 0.3 && z < 6))) continue;
    // the far side: the first face looking away with no other solid beginning there, as the bottom of a shape stacked on another has
    const exit = crossed.find(({ z, out }) => !out && z < -0.6 && !crossed.some((next) => next !== under && next.out && next.z > z - 1 && next.z < z + 0.6));
    const deep = given ? wanted : Math.min(wanted, exit ? -exit.z - 0.4 : Number.POSITIVE_INFINITY);
    if (deep < 0.8) continue;
    const rim = outline.map(([u, v]) => {
      const over = heights(solid, u * 0.999, v * 0.999).filter(({ z, out }) => out && z <= 0.6 && z > -3);
      return over.length ? Math.max(...over.map(({ z }) => z)) : Number.NaN;
    });
    const known = rim.filter((z) => !Number.isNaN(z));
    if (!given && known.length < outline.length / 2) continue;
    const low = known.length ? Math.min(...known) : 0;
    const top = outline.map(([u, v], i) => new THREE.Vector3(u, v, Number.isNaN(rim[i]) ? low : rim[i]));
    const born = new Map<string, THREE.Vector3>();
    const opened = near.map(({ material, geometry, triangles, from }) => {
      const normals = geometry.getAttribute("normal");
      const turn = new THREE.Matrix3().getNormalMatrix(back);
      const kept: Corner[] = [];
      let cut = false;
      triangles.forEach((points, t) => {
        const corners = points.map((p, k): Corner => ({ p, n: new THREE.Vector3().fromBufferAttribute(normals, from[t] + k).applyMatrix3(turn) }));
        const span = (get: (p: THREE.Vector3) => number) => [Math.min(...points.map(get)), Math.max(...points.map(get))];
        const [[x0, x1], [y0, y1], [z0, z1]] = [span((p) => p.x), span((p) => p.y), span((p) => p.z)];
        let pieces: Corner[][] = [corners];
        const points2 = new Map<string, THREE.Vector3>();
        let clipped = false;
        if (x0 < reach && x1 > -reach && y0 < reach && y1 > -reach && z0 < 0.6 && z1 > -deep) {
          for (const shape of cuts) {
            pieces = pieces.flatMap((piece) => {
              let within = piece;
              const outside: Corner[][] = [];
              for (let i = 0; i < shape.length && within.length > 2; i++) {
                const [a, b] = [shape[i], shape[(i + 1) % shape.length]];
                const outer = side(within, a, b, false, points2);
                if (outer.length > 2) outside.push(outer);
                within = side(within, a, b, true, points2);
              }
              const middle = within.reduce((sum, c) => sum + c.p.z, 0) / (within.length || 1);
              if (within.length < 3 || middle > 0.6 || middle < -deep) return [piece];
              clipped = true;
              return outside;
            });
          }
        }
        if (!clipped) {
          kept.push(...corners);
          return;
        }
        cut = true;
        for (const [key, p] of points2) born.set(key, p);
        for (const piece of pieces) for (let i = 1; i + 1 < piece.length; i++) kept.push(piece[0], piece[i], piece[i + 1]);
      });
      return { material, geometry, from, kept, cut };
    });
    const points = [...born.values()];
    for (const { material, geometry, from, kept, cut } of opened) {
      const whole = mend(kept, points);
      if (!cut && whole.length === kept.length) continue;
      const list = made.get(material) as THREE.BufferGeometry[];
      const left = patched(geometry, from, whole, frame);
      if (left) list.splice(list.indexOf(geometry), 1, left);
      else list.splice(list.indexOf(geometry), 1);
    }
    const holes = made.get("hole") as THREE.BufferGeometry[];
    holes.splice(holes.indexOf(mouthAt.source), 1);
    const ring = (radius: number, z: number) => outline.map(([u, v]) => new THREE.Vector3((u * radius) / r, (v * radius) / r, z));
    const add = (material: Material, ...bands: THREE.BufferGeometry[]) => {
      const geometry = mergeGeometries(bands).applyMatrix4(frame);
      put(material, port ? inside(geometry) : geometry);
    };
    const kind = mouthAt.source.userData.phones as Socket["kind"];
    let [bore, from] = [r, top];
    if (kind && r > JACK[1]) {
      // the collar of a wide socket, a little way in, with the hole in its middle
      const shelf = Math.min(low - 0.6, -0.6);
      bore = 1.8;
      add("plastic-black", wall(top, ring(r, shelf)), wall(ring(r, shelf), ring(bore, shelf)));
      from = ring(bore, shelf);
    }
    const base = -deep;
    // a metal lip round a sound socket and round every socket of another shape, and dark walls below it
    if (!round || (kind && bore >= JACK[0])) {
      const lip = Math.max(base + 0.1, Math.min(...from.map((p) => p.z)) - (round ? 1 : 0.5));
      add((mouthAt.source.userData.lip as Material | undefined) ?? "steel", wall(from, ring(bore, lip), !!port && !mouthAt.source.userData.smooth));
      add((mouthAt.source.userData.wall as Material | undefined) ?? "plastic-gloss", wall(ring(bore, lip), ring(bore, base)));
      // the springs that close on the plug's sleeve and tip, just in sight
      if (kind) add("steel", ...[0, 1].map((side) => spring(bore, lip, side)));
      if (port || kind) sockets?.({ at: new THREE.Vector3(0, 0, under?.z ?? 0).applyMatrix4(frame), into: new THREE.Vector3(0, 0, -1).transformDirection(frame), r, kind: port ?? kind, ...(port ? { up: upOf(mouthAt.source) } : {}) });
    } else add("plastic-gloss", wall(from, ring(bore, base)));
    add("hole", floor(ring(bore, base), port ? new THREE.Vector3(0, 0, base) : undefined));
  }
  for (const [material, list] of made) if (list.length === 0) made.delete(material);
  return made;
}
