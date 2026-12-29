// A phone's or a tablet's body and front as one skin: the outline is carried from the back, round the back edge, up the side and round the front edge, and the glass or the
// face takes over at one line on that same curve, so that nothing lies over anything and nothing overhangs.
import * as THREE from "three";

export interface ShellShape {
  w: number;
  h: number;
  /** The radius of the corners seen from the front. */
  r: number;
  t: number;
  /** The radius the back edge is rounded to, and the front edge. */
  back: number;
  front: number;
  /** How deep below the front the front's material ends. */
  line: number;
}

/** One ring of the skin: how far inside the outline, how deep, and the way the skin faces there, out from the outline and towards the front. */
export type Step = readonly [inset: number, z: number, out: number, up: number];
type Outline = Pick<ShellShape, "w" | "h" | "r">;

/** The segments of each corner of the outline, and of each rounded edge. */
const CORNER = 16;
const BACK_STEPS = 7;
const FRONT_STEPS = 7;

function profile({ t, back, front }: ShellShape): Step[] {
  const round = (i: number, of: number) => (Math.PI / 2) * (i / of);
  const behind = Array.from({ length: BACK_STEPS + 1 }, (_, i): Step => {
    const a = round(i, BACK_STEPS);
    return [back * (1 - Math.sin(a)), -t + back * (1 - Math.cos(a)), Math.sin(a), -Math.cos(a)];
  });
  const before = Array.from({ length: FRONT_STEPS + 1 }, (_, i): Step => {
    const a = round(i, FRONT_STEPS);
    return [front * (1 - Math.cos(a)), -front * (1 - Math.sin(a)), Math.cos(a), Math.sin(a)];
  });
  return [...behind, ...before];
}

/** The points of the outline drawn `inset` inside itself, each with the way it faces: the same number at any inset, so that rings join. */
function outline({ w, h, r }: Outline, inset: number, segments: number): [number, number, number, number][] {
  const radius = Math.max(r - inset, 0.001);
  const [cx, cy] = [w / 2 - inset - radius, h / 2 - inset - radius];
  const corners = [
    [cx, cy],
    [-cx, cy],
    [-cx, -cy],
    [cx, -cy],
  ];
  return corners.flatMap(([x, y], corner) =>
    Array.from({ length: segments + 1 }, (_, i): [number, number, number, number] => {
      const a = (Math.PI / 2) * (corner + i / segments);
      return [x + radius * Math.cos(a), y + radius * Math.sin(a), Math.cos(a), Math.sin(a)];
    }),
  );
}

/** The skin over a run of rings, closed by a flat cap at its first or last ring. */
export function skin(shape: Outline, steps: readonly Step[], cap: "first" | "last" | "none", segments = CORNER, holes: THREE.Vector2[][] = []): THREE.BufferGeometry {
  const position: number[] = [];
  const normal: number[] = [];
  const rings = steps.map(([inset, z, out, up]) => outline(shape, inset, segments).map(([x, y, u, v]) => [x, y, z, u * out, v * out, up]));
  const put = (...corners: number[][]) => {
    for (const c of corners) {
      position.push(c[0], c[1], c[2]);
      normal.push(c[3], c[4], c[5]);
    }
  };
  for (let j = 0; j + 1 < rings.length; j++) {
    const [low, high] = [rings[j], rings[j + 1]];
    for (let i = 0; i < low.length; i++) {
      const next = (i + 1) % low.length;
      put(low[i], low[next], high[next]);
      put(low[i], high[next], high[i]);
    }
  }
  const lid = cap === "first" ? rings[0] : rings[rings.length - 1];
  if (cap === "last" && holes.length) {
    const rim = lid.map(([x, y]) => new THREE.Vector2(x, y));
    const faces = THREE.ShapeUtils.triangulateShape(rim, holes);
    const points = [...rim, ...holes.flat()].map(({ x, y }) => [x, y, lid[0][2], 0, 0, 1]);
    for (const [a, b, c] of faces) put(points[a], points[b], points[c]);
  } else if (cap !== "none") {
    const centre = [0, 0, lid[0][2], 0, 0, cap === "first" ? -1 : 1];
    for (let i = 0; i < lid.length; i++) {
      const [a, b] = [lid[i], lid[(i + 1) % lid.length]];
      if (cap === "first") put(centre, b, a);
      else put(centre, a, b);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(position, 3));
  g.setAttribute("normal", new THREE.Float32BufferAttribute(normal, 3));
  return g;
}

/** The body behind the line and the front before it, x across from the middle, y up from the middle, z from the front face back. */
export function slabShell(asked: ShellShape): { body: THREE.BufferGeometry; front: THREE.BufferGeometry } {
  // a corner tighter than an edge's own radius would pinch to a point there
  const shape = { ...asked, r: Math.max(asked.r, asked.back, asked.front) };
  const steps = profile(shape);
  const line = -Math.min(Math.max(shape.line, 0.02), shape.t - 0.05);
  const at = steps.findIndex(([, z]) => z >= line);
  const [a, b] = [steps[at - 1], steps[at]];
  const k = (line - a[1]) / (b[1] - a[1] || 1);
  const [inset, z, out, up] = a.map((v, i) => v + (b[i] - v) * k);
  const long = Math.hypot(out, up);
  const split: Step = [inset, z, out / long, up / long];
  return { body: skin(shape, [...steps.slice(0, at), split], "first"), front: skin(shape, [split, ...steps.slice(at)], "last") };
}
