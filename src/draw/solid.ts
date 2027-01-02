// The drawings of the machines described as solids (build/solid.ts), worked out from the solids themselves. Each solid gives its outline as the drawing's camera sees it, its faces in three tones by
// how they catch the light, and a line along each sharp edge. A small depth picture says which solid stands in front of which and which are hidden, so a hidden part costs no bytes.
import * as THREE from "three";
import { MATERIALS, type Material, type Vec3 } from "../build/kit.ts";
import type { Cable, Dots, Gadget, Lit, Piece, Solid } from "../build/solid.ts";
import { arcadePicture, isArcade, sizes } from "../screen/arcade.ts";
import { curled, springLine } from "../build/wire.ts";
import { type Drawing, H, W } from "./drawing.ts";
import { areaOf, type Cover, coverOf, type Flat, inFront, outlineOf, PH, PW, type Seen, thinned, thinnedLoop, type Tone } from "./outline.ts";
import { homePicture, phonePicture } from "./pictures.ts";

const LINE = "#8fa1b8";
const TONES: readonly Tone[] = ["side", "front", "top"];
/** The drawings' own dark blues, which a material's colour is stirred into. */
const NIGHT: Readonly<Record<Tone, readonly [number, number, number]>> = { top: [0x22, 0x2f, 0x45], front: [0x14, 0x1d, 0x2f], side: [0x0b, 0x11, 0x1c] };
const SHARE: Readonly<Record<Tone, number>> = { top: 0.32, front: 0.25, side: 0.17 };

const hex = (v: number) => Math.round(Math.min(255, Math.max(0, v))).toString(16).padStart(2, "0");

/** A material's three tones in a drawing: its own colour gone deep, and the darker it is the more of the drawings' blue in it. A light keeps its colour. */
function tonesOf(mat: Material, own?: string): Record<Tone, string> {
  const spec = MATERIALS[mat] as { color: string; glow?: string };
  const colour = [1, 3, 5].map((i) => Number.parseInt((own ?? spec.glow ?? spec.color).slice(i, i + 2), 16));
  const bright = (0.3 * colour[0] + 0.59 * colour[1] + 0.11 * colour[2]) / 255;
  const mix = (tone: Tone) => `#${NIGHT[tone].map((night, i) => hex(spec.glow ? colour[i] : night * (0.95 - 0.75 * bright) + colour[i] * SHARE[tone])).join("")}`;
  return { top: mix("top"), front: mix("front"), side: mix("side") };
}

/** How much a clear material covers. One that is merely milky is drawn as if nothing showed through. */
function clearness(mat: Material): number | undefined {
  const { alpha } = MATERIALS[mat] as { alpha?: number };
  return alpha !== undefined && alpha < 0.7 ? alpha : undefined;
}

// ------------------------------------------------------------------------------------------------------------------- writing

/** Runs of points as one path, each step from the last in tenths of a pixel. */
function pathOf(runs: readonly (readonly Flat[])[], closed: boolean, slack = 0.2, following = false, least = 0.25): string {
  const short = (tenths: number) => (tenths / 10).toString().replace(/^(-?)0\./, "$1.");
  let out = "";
  let last: Flat | null = null;
  for (const run of runs) {
    const thin = closed ? thinnedLoop(run, slack) : thinned(run, slack);
    if (closed && Math.abs(areaOf(thin)) < least) continue;
    let [px, py] = [Math.round(thin[0][0] * 10), Math.round(thin[0][1] * 10)];
    const [mx, my] = [px, py];
    let steps = "";
    for (const [x, y] of thin.slice(1)) {
      const [qx, qy] = [Math.round(x * 10), Math.round(y * 10)];
      if (qx === px && qy === py) continue;
      const [dx, dy] = [short(qx - px), short(qy - py)];
      steps += `${steps && !dx.startsWith("-") ? " " : ""}${dx}${dy.startsWith("-") ? "" : " "}${dy}`;
      [px, py] = [qx, qy];
    }
    // a stroke that starts where the last one ended (a letter parted at its shoulder for the mesh) goes on without a new move
    if (steps && !closed && last && mx === last[0] && my === last[1]) out += `${steps.startsWith("-") ? "" : " "}${steps}`;
    else if (steps && following && last) out += `m${short(mx - last[0])} ${short(my - last[1])} ${steps}${closed ? "z" : ""}`;
    else if (steps) out += `M${short(Math.round(thin[0][0] * 10))} ${short(Math.round(thin[0][1] * 10))}l${steps}${closed ? "z" : ""}`;
    if (steps) last = closed ? [mx, my] : [px, py];
  }
  return out;
}

interface Unit {
  cover: Cover | null;
  draw: (layer: number) => void;
}

/** Lines that leave the same corner one after another, joined two by two through it. */
const joined = (runs: readonly (readonly Flat[])[]): (readonly Flat[])[] => {
  const out: (readonly Flat[])[] = [];
  for (const run of runs) {
    const before = out[out.length - 1];
    if (before && before[0][0] === run[0][0] && before[0][1] === run[0][1]) out[out.length - 1] = [...[...before].reverse(), ...run.slice(1)];
    else out.push(run);
  }
  return out;
};

/** The solids of one group, or one solid alone, as one set of paths. */
function solidUnit(d: Drawing, solids: readonly Solid[]): Unit {
  if (solids[0].pen) return penUnit(d, solids);
  const outlines = solids.map((solid) => outlineOf(d, solid));
  const [{ mat, weight, inner, tops, plain, tint, colour }] = solids;
  return {
    cover: coverOf(outlines.flatMap((o) => o.triangles)),
    draw: (layer) => {
      const tones = tonesOf(mat, colour);
      const alpha = clearness(mat);
      const area = (tone: Tone) => outlines.reduce((sum, o) => sum + o.areas[tone], 0);
      const main = TONES.reduce((best, tone) => (area(tone) > area(best) ? tone : best));
      // small caps in their own colour with fine lines inside: each is written from the last, which is shorter
      const caps = tint === true && inner !== undefined;
      const whole = pathOf(outlines.flatMap((o) => o.whole), true, 0.2, caps, solids[0].lettering ? 0.02 : 0.25);
      if (!whole) return;
      const parts: string[] = [];
      // a small part's outline goes with its fill, which saves writing it twice
      const fine = weight > 0 && weight < 1.4 ? ` stroke="${LINE}" stroke-width="${weight}"` : "";
      const see = alpha !== undefined ? ` fill-opacity="${Math.min(0.6, alpha + 0.12)}"` : "";
      parts.push(`<path d="${whole}" fill="${tint ? (colour ?? MATERIALS[mat].color) : tones[main]}"${see}${fine}/>`);
      if (alpha === undefined && !plain && !tint)
        for (const tone of TONES) {
          // a sliver of another tone costs more than it shows
          if (tone === main || area(tone) < 5) continue;
          const path = pathOf(outlines.flatMap((o) => o.tones[tone]), true);
          if (path) parts.push(`<path d="${path}" fill="${tones[tone]}"${tone === "top" && tops ? ` stroke="${LINE}" stroke-width="${tops}"` : ""}/>`);
        }
      const inside = outlines.flatMap((o) => o.creases);
      const creases = pathOf(caps ? joined(inside) : inside, false, 0.2, caps);
      if (creases && weight > 0 && !plain) parts.push(`<path d="${creases}" stroke="${LINE}" stroke-width="${inner ?? (weight >= 1.6 ? 1 : 0.5)}"/>`);
      if (weight > 0 && !fine) parts.push(`<path d="${whole}" stroke="${LINE}" stroke-width="${weight}"/>`);
      d.ink(parts.join(""), layer);
    },
  };
}

/** The runs of a stroke that face the reader: all of it, unless it lies round a body. */
function facingRuns(d: Drawing, line: readonly Vec3[], solid: Solid): (readonly Vec3[])[] {
  const from = solid.pen?.from;
  if (!from) return [line];
  const world = d.placement().multiply(solid.at);
  const middle = new THREE.Vector3(...from).applyMatrix4(world);
  const runs: Vec3[][] = [[]];
  for (const point of line) {
    const at = new THREE.Vector3(...point).applyMatrix4(world);
    if (at.clone().sub(middle).normalize().dot(d.eye.clone().sub(at).normalize()) > 0.2) runs[runs.length - 1].push(point);
    else runs.push([]);
  }
  return runs.filter((run) => run.length > 1);
}

/** Writing, one path for all of it: each stroke a line in its material's own colour. */
function penUnit(d: Drawing, solids: readonly Solid[]): Unit {
  const [{ mat, colour, pen, at }] = solids;
  const spec = MATERIALS[mat] as { color: string; glow?: string };
  const see = (point: Vec3, place: THREE.Matrix4): Flat => {
    const q = new THREE.Vector3(...point).applyMatrix4(d.placement().multiply(place)).project(d.camera);
    return [((q.x + 1) / 2) * W, ((1 - q.y) / 2) * H];
  };
  return {
    cover: coverOf(solids.flatMap((solid) => outlineOf(d, solid).triangles)),
    draw: (layer) => {
      const path = pathOf(solids.flatMap((solid) => (solid.pen?.lines ?? []).flatMap((line) => facingRuns(d, line, solid)).map((line) => line.map((point) => see(point, solid.at)))), false, 0.25, true);
      const [a, b] = [see([0, 0, 0], at), see([10, 0, 0], at)];
      const wide = Math.max(0.3, Math.round(((pen?.thick ?? 0) / 10) * Math.hypot(b[0] - a[0], b[1] - a[1]) * 20) / 20);
      if (path) d.ink(`<path d="${path}" stroke="${colour ?? spec.glow ?? spec.color}" stroke-width="${wide}"/>`, layer);
    },
  };
}

/** A field of holes: one dotted line a row. */
function dotsUnit(d: Drawing, dots: Dots): Unit {
  const world = d.placement().multiply(dots.at);
  const see = ([x, y]: readonly [number, number], out = 0.1): Seen => {
    const p = new THREE.Vector3(x, y, out).applyMatrix4(world);
    const view = p.clone().applyMatrix4(d.camera.matrixWorldInverse);
    const q = p.project(d.camera);
    return [((q.x + 1) / 2) * W, ((1 - q.y) / 2) * H, 1 / -view.z];
  };
  const normal = new THREE.Vector3(0, 0, 1).transformDirection(world);
  const middle = new THREE.Vector3().applyMatrix4(world);
  if (normal.dot(d.eye.clone().sub(middle)) <= 0) return { cover: null, draw: () => undefined };
  const { r } = dots;
  const triangles = dots.rows.flat().flatMap(([x, y]): [Seen, Seen, Seen][] => {
    const [a, b, c, e] = [see([x - r, y - r]), see([x + r, y - r]), see([x + r, y + r]), see([x - r, y + r])];
    return [
      [a, b, c],
      [a, c, e],
    ];
  });
  return {
    cover: coverOf(triangles),
    draw: (layer) => {
      const [a, b, c] = [see([0, 0]), see([r, 0]), see([0, r])];
      const across = Math.sqrt(Math.max(0.01, Math.abs((b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]))));
      const fill = tonesOf(dots.mat).front;
      const width = Math.max(0.5, Math.round(across * 20) / 10);
      const n = (v: number) => (Math.round(v * 10) / 10).toString();
      const runs = dots.rows
        .map((row) => {
          const [from, to] = [see(row[0]), see(row[row.length - 1])];
          return { from, to, gap: row.length > 1 ? Math.hypot(to[0] - from[0], to[1] - from[1]) / (row.length - 1) : 0 };
        });
      const byGap = new Map<string, string>();
      for (const { from, to, gap } of runs) {
        const key = gap === 0 ? "" : (Math.round(gap * 100) / 100).toString();
        byGap.set(key, `${byGap.get(key) ?? ""}M${n(from[0])} ${n(from[1])}L${n(to[0])} ${n(gap === 0 ? to[1] + 0.1 : to[1])}`);
      }
      const diameter = dots.fixed ? `${width}px` : width;
      d.ink([...byGap].map(([gap, path]) => `<path d="${path}" stroke="${fill}" stroke-width="${diameter}"${gap ? ` stroke-dasharray="0 ${gap}"` : ""}/>`).join(""), layer);
    },
  };
}

function litUnit(d: Drawing, piece: Lit): Unit {
  const { w, h } = piece;
  const world = d.placement().multiply(piece.at);
  const point = (x: number, y: number): Vec3 => new THREE.Vector3(x, y, 0.1).applyMatrix4(piece.at).toArray();
  const see = (x: number, y: number): Seen => {
    const p = new THREE.Vector3(x, y, 0.1).applyMatrix4(world);
    const view = p.clone().applyMatrix4(d.camera.matrixWorldInverse);
    const q = p.project(d.camera);
    return [((q.x + 1) / 2) * W, ((1 - q.y) / 2) * H, 1 / -view.z];
  };
  const [a, b, c, e] = [see(-w / 2, -h / 2), see(w / 2, -h / 2), see(w / 2, h / 2), see(-w / 2, h / 2)];
  const normal = new THREE.Vector3(0, 0, 1).transformDirection(piece.at).toArray() as Vec3;
  return {
    cover: coverOf([
      [a, b, c],
      [a, c, e],
    ]),
    draw: (layer) => {
      if (isArcade(piece.kind)) {
        const [pw, ph] = sizes[piece.kind];
        const pixel = (u: number, v: number): Flat => {
          const [x, y] = see(w * (u / pw - 0.5), h * (0.5 - v / ph));
          return [x, y];
        };
        const paths = new Map<string, Flat[][]>();
        const lines = new Map<string, Flat[][]>();
        for (const step of arcadePicture(piece.kind, true)) {
          if (step.kind === "line") {
            const width = Math.max(0.45, Math.hypot(b[0] - a[0], b[1] - a[1]) * step.width / pw);
            const style = `stroke="${step.stroke}" stroke-width="${width.toFixed(2)}"`;
            const runs = lines.get(style) ?? [];
            runs.push(step.points.map(([x, y]) => pixel(x, y)));
            lines.set(style, runs);
            continue;
          }
          const { box: [x, y, dx, dy], fill } = step;
          const runs = paths.get(fill) ?? [];
          runs.push([pixel(x, y), pixel(x + dx, y), pixel(x + dx, y + dy), pixel(x, y + dy)]);
          paths.set(fill, runs);
        }
        d.ink([...paths].map(([fill, runs]) => `<path d="${pathOf(runs, true, 0.03, true, 0.01)}" fill="${fill}"/>`).join(""), layer);
        for (const [style, runs] of lines) d.ink(`<path d="${pathOf(runs, false, 0.03, true)}" ${style}/>`, layer);
        return;
      }
      if (piece.kind === "paper") {
        // a page of plain lines, on the grey of the paper
        const run = (points: readonly Seen[]) => pathOf([points.map(([x, y]): Flat => [x, y])], true);
        const line = (v: number, long: number) => run([see(-w * 0.42, h / 2 - h * v), see(-w * 0.42 + w * 0.84 * long, h / 2 - h * v), see(-w * 0.42 + w * 0.84 * long, h / 2 - h * (v + 0.022)), see(-w * 0.42, h / 2 - h * (v + 0.022))]);
        const lines = Array.from({ length: 14 }, (_, i) => line(0.1 + i * 0.058, i % 5 === 4 ? 0.55 : 0.94 + (i % 3) * 0.03)).join("");
        d.ink(`<path d="${run([a, b, c, e])}" fill="#7c8580"/><path d="${lines}" fill="#3b4341"/>`, layer);
        return;
      }
      if (piece.kind === "recording" || piece.kind === "finder" || piece.kind === "status") {
        const panel = (top: number, bottom: number, fill: string) => {
          const path = pathOf([[[0, top], [1, top], [1, bottom], [0, bottom]].map(([u, v]): Flat => {
            const [x, y] = see((u - 0.5) * w, (0.5 - v) * h);
            return [x, y];
          })], true);
          d.ink(`<path d="${path}" fill="${fill}"/>`, layer);
        };
        panel(0, 1, piece.kind === "status" ? "#a0afa5" : "#0c1926");
        if (piece.kind === "finder") {
          panel(0.16, 0.5, "#82b3ce");
          panel(0.5, 0.84, "#206689");
        }
        return;
      }
      const picture = piece.kind === "phone" ? phonePicture : homePicture;
      picture(d, (u, v) => point(-w / 2 + u * w, h / 2 - v * h), normal, layer);
    },
  };
}

/** The order the pieces are painted in, given what stands behind each: the farthest first, and in the order they are listed where nothing decides. */
export function paintOrder(behind: readonly ReadonlySet<number>[]): number[] {
  const left = new Set(behind.keys());
  const order: number[] = [];
  /** A piece and everything that still has to be painted before it, directly or by way of others. */
  const before = (i: number): Set<number> => {
    const all = new Set([i]);
    const next = [i];
    for (let at = next.pop(); at !== undefined; at = next.pop())
      for (const j of behind[at])
        if (left.has(j) && !all.has(j)) {
          all.add(j);
          next.push(j);
        }
    return all;
  };
  while (left.size) {
    let next = -1;
    let fewest = Infinity;
    for (const i of left) {
      const waiting = [...behind[i]].filter((j) => left.has(j)).length;
      if (waiting < fewest) [next, fewest] = [i, waiting];
      if (waiting === 0) break;
    }
    // some stand behind each other in a ring: one of the ring goes first, and never a piece that only lies on the ring, which would be painted over
    if (fewest > 0) {
      const waits = new Map([...left].map((i) => [i, before(i).size]));
      const least = Math.min(...waits.values());
      fewest = Infinity;
      for (const i of left) {
        const waiting = waits.get(i) === least ? [...behind[i]].filter((j) => left.has(j)).length : Infinity;
        if (waiting < fewest) [next, fewest] = [i, waiting];
      }
    }
    left.delete(next);
    order.push(next);
  }
  return order;
}

/** One machine's drawing from its solids. */
export function gadgetDrawing(d: Drawing, gadget: Gadget): Drawing {
  const units: Unit[] = [];
  const groups = new Map<string, Solid[]>();
  const drawn: (Exclude<Piece, Cable> | Solid[])[] = [];
  for (const piece of gadget.pieces) {
    if (piece.is !== "lit" && piece.only === "mesh") continue;
    if (piece.is === "cable") {
      // it lies on the table behind the device: under everything
      const line = piece.curls?.samples ? springLine(piece.points, piece.curls, 2 * piece.r)
        : piece.curls ? { points: curled(piece.points, piece.curls, 2 * piece.r, 2), coil: null }
        : { points: [...piece.points] as Vec3[], coil: piece.coil };
      d.within(piece.at, () => d.cord(line.points, piece.r, "#1b2433", -1, line.coil));
      continue;
    }
    if (piece.is === "solid" && piece.group) {
      const group = groups.get(piece.group);
      if (group) group.push(piece);
      else {
        const list = [piece];
        groups.set(piece.group, list);
        drawn.push(list);
      }
    } else drawn.push(piece);
  }
  for (const piece of drawn) units.push(Array.isArray(piece) ? solidUnit(d, piece) : piece.is === "solid" ? solidUnit(d, [piece]) : piece.is === "dots" ? dotsUnit(d, piece) : litUnit(d, piece));

  // what stands behind what, then the pieces from the farthest to the nearest, in the order they are listed where nothing decides
  const size = d.bounds.getSize(new THREE.Vector3()).length();
  const behind: Set<number>[] = units.map(() => new Set());
  for (let j = 0; j < units.length; j++)
    for (let i = 0; i < j; i++) {
      const [a, b] = [units[i].cover, units[j].cover];
      if (!a || !b) continue;
      const order = inFront(a, b, size * 0.002);
      if (order > 0) behind[j].add(i);
      else if (order < 0) behind[i].add(j);
    }
  const order = paintOrder(behind);

  // a piece no part of which is left to see is not written
  const owner = new Int32Array(PW * PH).fill(-1);
  for (const i of order) {
    const cover = units[i].cover;
    if (!cover) continue;
    const through = isSeeThrough(drawn[i]);
    for (let y = 0; y < cover.h; y++) for (let x = 0; x < cover.w; x++) if (cover.near[y * cover.w + x] > 0 && !through) owner[(cover.y0 + y) * PW + cover.x0 + x] = i;
  }
  const shown = new Map<number, number>();
  for (const i of owner) if (i >= 0) shown.set(i, (shown.get(i) ?? 0) + 1);
  order.forEach((i, at) => {
    const { cover } = units[i];
    // a single thin stroke of writing may pass between the points that are looked at
    if (cover && ((shown.get(i) ?? 0) > 1 || isSeeThrough(drawn[i]) || (isWriting(drawn[i]) && cover.near.filter((near) => near > 0).length < 2))) units[i].draw(at);
  });
  return d;
}

function isWriting(piece: Exclude<Piece, Cable> | Solid[]): boolean {
  const first = Array.isArray(piece) ? piece[0] : piece.is === "solid" ? piece : null;
  return Boolean(first?.pen ?? first?.lettering);
}

function isSeeThrough(piece: Exclude<Piece, Cable> | Solid[]): boolean {
  const mat = Array.isArray(piece) ? piece[0].mat : piece.is === "lit" ? null : piece.mat;
  return mat !== null && clearness(mat) !== undefined;
}
