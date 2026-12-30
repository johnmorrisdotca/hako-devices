// No printed word may lose a letter or a stroke: every word on every device is followed from the alphabet to the mesh and to the flat drawing.
import assert from "node:assert/strict";
import * as THREE from "three";
import { test, vi } from "vitest";
import type { Solid } from "../src/build/solid.ts";

const seen = vi.hoisted(() => ({
  seams: [] as (readonly (readonly [number, number])[])[],
  // the strokes of each word set by letter(), by its mesh
  lettered: new Map<object, (readonly (readonly [number, number])[])[]>(),
  words: [] as { by: "letter" | "written"; word: string; strokes: number }[],
  pieces: [] as unknown[],
  uncut: new Set<string>(),
  key: "",
}));

vi.mock("../src/build/gadgets/ink.ts", async (original) => {
  const real = await original<typeof import("../src/build/gadgets/ink.ts")>();
  return {
    ...real,
    ink: (...args: Parameters<typeof real.ink>) => {
      const out = real.ink(...args);
      const [lines, width, how] = args;
      const at = out.getAttribute("position");
      const index = out.getIndex();
      const corners = Array.from({ length: index ? index.count : at.count }, (_, i): [number, number] => {
        const v = index ? index.getX(i) : i;
        return [at.getX(v), at.getY(v)];
      });
      const inked = (x: number, y: number) => {
        for (let i = 0; i < corners.length; i += 3) {
          const [a, b, c] = [corners[i], corners[i + 1], corners[i + 2]];
          const s = (b[0] - a[0]) * (y - a[1]) - (b[1] - a[1]) * (x - a[0]);
          const t = (c[0] - b[0]) * (y - b[1]) - (c[1] - b[1]) * (x - b[0]);
          const u = (a[0] - c[0]) * (y - c[1]) - (a[1] - c[1]) * (x - c[0]);
          if ((s >= -1e-7 && t >= -1e-7 && u >= -1e-7) || (s <= 1e-7 && t <= 1e-7 && u <= 1e-7)) return true;
        }
        return false;
      };
      // the middle of every stretch of every stroke, and both sides of the middle, are inked
      for (const points of lines.map((line) => real.rounded(line, how?.turn ?? real.stepOf(width)))) {
        for (let i = 0; i + 1 < points.length; i++) {
          const [a, b] = [points[i], points[i + 1]];
          const long = Math.hypot(b[0] - a[0], b[1] - a[1]);
          if (long < 1e-6) continue;
          for (const t of [0.3, 0.5, 0.7])
            for (const off of [-0.2 * width, 0, 0.2 * width])
              if (!inked(a[0] + (b[0] - a[0]) * t - ((b[1] - a[1]) / long) * off, a[1] + (b[1] - a[1]) * t + ((b[0] - a[0]) / long) * off)) seen.uncut.add(`${seen.key}: ${points.map((p) => p.map((v) => +v.toFixed(2)).join(",")).join(" ")}`);
        }
      }
      seen.seams.push(...lines);
      return out;
    },
  };
});

vi.mock("../src/build/gadgets/controllers.ts", async (original) => {
  const real = await original<typeof import("../src/build/gadgets/controllers.ts")>();
  return {
    ...real,
    letter: (...args: Parameters<typeof real.letter>) => {
      const from = seen.seams.length;
      const out = real.letter(...args);
      const strokes = seen.seams.slice(from);
      seen.lettered.set(out.mesh, strokes);
      seen.words.push({ by: "letter", word: args[1], strokes: strokes.length });
      return out;
    },
  };
});

vi.mock("../src/build/gadgets/calculator-letters.ts", async (original) => {
  const real = await original<typeof import("../src/build/gadgets/calculator-letters.ts")>();
  return {
    ...real,
    written: (...args: Parameters<typeof real.written>) => {
      const out = real.written(...args);
      seen.words.push({ by: "written", word: args[0], strokes: out.length });
      return out;
    },
  };
});

vi.mock("../src/build/solid.ts", async (original) => {
  const real = await original<typeof import("../src/build/solid.ts")>();
  return {
    ...real,
    gadgetMesh: (...args: Parameters<typeof real.gadgetMesh>) => {
      seen.pieces.push(...args[1].pieces);
      return real.gadgetMesh(...args);
    },
  };
});

const { buildDevice } = await import("../src/build/index.ts");
const { written } = await import("../src/build/gadgets/calculator-letters.ts");
const { STROKES } = await import("../src/build/gadgets/letters.ts");
const { Drawing, H, W } = await import("../src/draw/drawing.ts");
const { gadgetDrawing } = await import("../src/draw/solid.ts");
const { DEVICES } = await import("../src/index.ts");

/** The closed and open runs of every path of a picture. */
function runsOf(svg: string): [number, number][][] {
  const out: [number, number][][] = [];
  for (const [, d] of svg.matchAll(/ d="([^"]*)"/g)) {
    let [x, y, mx, my] = [0, 0, 0, 0];
    let mode = "M";
    const tokens = d.match(/[MmLlz]|-?(?:\d+\.?\d*|\.\d+)/g) ?? [];
    for (let i = 0; i < tokens.length; ) {
      const t = tokens[i];
      if (t === "z") {
        out.at(-1)?.push([mx, my]);
        [x, y] = [mx, my];
        i++;
      } else if (/[MmLl]/.test(t)) {
        mode = t;
        i++;
      } else {
        const [a, b] = [Number(t), Number(tokens[i + 1])];
        i += 2;
        [x, y] = mode === "m" || mode === "l" ? [x + a, y + b] : [a, b];
        if (mode === "M" || mode === "m") {
          [mx, my] = [x, y];
          out.push([]);
          mode = mode === "m" ? "l" : "L";
        }
        out.at(-1)?.push([x, y]);
      }
    }
  }
  return out;
}

function near(runs: readonly (readonly [number, number])[][], [x, y]: [number, number], reach: number, filled: boolean): boolean {
  let inside = false;
  for (const run of runs)
    for (let i = 0; i + 1 < run.length; i++) {
      const [[ax, ay], [bx, by]] = [run[i], run[i + 1]];
      const t = Math.max(0, Math.min(1, ((x - ax) * (bx - ax) + (y - ay) * (by - ay)) / ((bx - ax) ** 2 + (by - ay) ** 2 || 1)));
      if (Math.hypot(x - ax - (bx - ax) * t, y - ay - (by - ay) * t) <= reach) return true;
      if (filled && ay > y !== by > y && x < ax + ((bx - ax) * (y - ay)) / (by - ay)) inside = !inside;
    }
  return inside;
}

test("every printed word of every device keeps all its strokes, in the mesh and in the flat drawing", { timeout: 600_000 }, () => {
  const lost = new Set<string>();
  let drawn = 0;
  for (const device of DEVICES) {
    seen.key = device.key;
    seen.pieces.length = 0;
    seen.seams.length = 0;
    const { model } = buildDevice(device.key);
    for (const piece of seen.pieces as Solid[]) {
      if (piece.is !== "solid" || piece.only === "mesh") continue;
      const strokes = piece.pen ? undefined : seen.lettered.get(piece.mesh);
      if (!piece.pen && !strokes) continue;
      const d = new Drawing(model);
      const world = d.placement().multiply(piece.at);
      // only what is turned towards the reader
      const out = new THREE.Vector3(0, 0, 1).transformDirection(world);
      const lines = piece.pen ? piece.pen.lines.map((line) => line.map((p) => new THREE.Vector3(...p))) : (strokes ?? []).map((line) => line.map(([x, y]) => new THREE.Vector3(x, y, 0.05)));
      const runs = runsOf(gadgetDrawing(d, { pieces: [piece] }).svg());
      const sheet = (p: THREE.Vector3): [number, number] => {
        const q = p.clone().project(d.camera);
        return [((q.x + 1) / 2) * W, ((1 - q.y) / 2) * H];
      };
      for (const line of lines)
        for (let i = 0; i + 1 < line.length; i++) {
          const middle = line[i].clone().add(line[i + 1]).multiplyScalar(0.5).applyMatrix4(world);
          const facing = piece.pen?.from ? middle.clone().sub(new THREE.Vector3(...piece.pen.from).applyMatrix4(world)).normalize() : out;
          if (facing.dot(d.eye.clone().sub(middle).normalize()) < 0.3) continue;
          drawn++;
          if (!near(runs, sheet(middle), 0.6, !piece.pen)) lost.add(`${device.key}: ${piece.mat}`);
        }
    }
  }
  assert.deepEqual([...seen.uncut].slice(0, 20), [], `${seen.uncut.size} strokes with a gap in the mesh`);
  assert.deepEqual([...lost].slice(0, 20), [], `${lost.size} words with a stroke missing from the drawing`);
  assert.ok(drawn > 1000);

  // every word has as many strokes as its letters have in the alphabet
  const plain = seen.words.filter(({ by, word }) => by === "written" && word.length === 1);
  const counts = new Map<string, number>(plain.map(({ word, strokes }) => [word, strokes]));
  const count = (sign: string) => {
    if (sign === " " || sign === "^" || sign === "|") return 0;
    if (!counts.has(sign)) counts.set(sign, written(sign, 1).length);
    return counts.get(sign) as number;
  };
  const short: string[] = [];
  for (const { by, word, strokes } of seen.words) {
    const even = by === "letter" && [...word].every((sign) => sign === " " || STROKES[sign]);
    // a root's sign, written alone, already has its bar
    const expected = [...word].reduce((sum, sign) => sum + (even ? (sign === " " ? 0 : STROKES[sign].length) : count(sign)), 0);
    if (strokes !== expected) short.push(`${by} ${word}: ${strokes} of ${expected}`);
  }
  assert.deepEqual(short, []);
  assert.ok(seen.words.length > 1000);
});

test("a sign with no strokes is refused, never left out", () => {
  assert.throws(() => written("a§b", 1), /no strokes for §/);
});
