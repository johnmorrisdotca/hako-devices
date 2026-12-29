import { Vector2 } from "three";
import { disc, MATERIALS, type Material, type Vec3 } from "./kit.ts";
import type { SlabBody, Spot } from "./slab-body.ts";
import { skin, type Step } from "./slab-shell.ts";
import type { SlabAdd } from "./tablets.ts";

type Place = (x: number, y: number) => [number, number];
type Area = readonly [number, number, number, number, ...unknown[]];
const inside = ([x, y, w, h]: Area, u: number, v: number) => u >= x && u <= x + w && v >= y && v <= y + h;
const diagonal = Math.SQRT1_2;
const circle = (r: number) => ({ w: 2 * r, h: 2 * r, r });

// The first arc rolls out onto the back, the second turns in onto the face.
function profile(height: number, radius: number): Step[] {
  const foot = Math.min(height * 0.32, radius * 0.16, 0.65);
  const lip = Math.min(height * 0.42, radius * 0.25, 0.65);
  return [
    [0, -0.06, 0, 1],
    [foot * diagonal, foot * (1 - diagonal), diagonal, diagonal],
    [foot, foot, 1, 0],
    [foot, height - lip, 1, 0],
    [foot + lip * (1 - diagonal), height - lip * (1 - diagonal), diagonal, diagonal],
    [foot + lip, height, 0, 1],
  ];
}

const detail = (r: number) => r >= 5 ? 8 : 5;
const rimWidth = 0.14;

function aperture(x: number, y: number, r: number, segments: number) {
  return Array.from({ length: segments }, (_, i) => {
    const a = i * 2 * Math.PI / segments;
    return new Vector2(x + r * Math.cos(a), y + r * Math.sin(a));
  });
}

function lens(add: SlabAdd, x: number, y: number, z: number, r: number, height: number, metal: Material, square: boolean) {
  const shape = circle(r);
  const segments = detail(r);
  const lip = Math.min(r * 0.07, height * 0.48, 0.32);
  const depth = Math.min(height * 0.7, 0.23);
  const rim = r * rimWidth;
  const foot = Math.min(height * 0.12, 0.14);
  const steps: Step[] = [
    [0, -0.06, 0, 1],
    [foot * diagonal, foot * (1 - diagonal), diagonal, diagonal],
    [foot, foot, 1, 0],
    [foot, height - lip, 1, 0],
    [foot + lip * (1 - diagonal), height - lip * (1 - diagonal), diagonal, diagonal],
    [foot + lip, height, 0, 1],
    [rim - lip * 0.5, height, 0, 1],
    [rim, height - lip * 0.5, -diagonal, diagonal],
    [rim, height - depth, -1, 0],
  ];
  const turn: Vec3 = [0, 180, 0];
  add(metal, skin(shape, steps, "none", segments), [x, y, z], turn);
  const step = depth / 4;
  const glass = height - step;
  const layer = (material: Material, outer: number, inner: number, level: number) => {
    const edge = r * (1 - inner);
    const rings: Step[] = [
      [r * (1 - outer), level, 0, 1],
      [edge - step, level, 0, 1],
      [edge, level - step, -diagonal, diagonal],
    ];
    add(material, skin(shape, rings, "none", segments), [x, y, z], turn);
  };
  layer("black-glass", 1 - rimWidth, 0.68, glass);
  layer("bezel", 0.68, 0.54, glass - step);
  const core = z - glass + 2 * step;
  if (square) {
    const window = { w: r * 1.08, h: r * 1.08, r: r * 0.15 };
    add("front-glass", disc(r * 0.54, 4 * segments), [x, y, core], turn);
    add("screen-glass", skin(window, [[0, 0, 0, 1]], "last", 4), [x, y, core - 0.01], turn);
  } else {
    layer("screen-glass", 0.54, 0.29, glass - 2 * step);
    // of glass, not of the socket material: a dark round of that material and this size is cut as a socket
    add("front-glass", disc(r * 0.29, 4 * segments), [x, y, core + step], turn);
  }
  add("glass-sky", disc(r * 0.065, 8), [x + r * 0.13, y + r * 0.14, core - 0.015], turn);
}

/** All positions are from the upper left as seen from behind. Heights start at the back, including the plate. */
export function drawCamera(add: SlabAdd, back: SlabBody["back"], shell: Material, z: number, place: Place, landscape = false, edge = 0.6) {
  const { plateau, rise, lenses, flash, flashPill, lidar, sensors, mics, telephoto } = back;
  const glass = plateau?.[7];
  const up = plateau?.[5] ?? 0;
  // A window with no measured ring height has a shallow lip. A bare lens with no rise sits flush.
  const stand = Math.max(0.05, rise === undefined ? (plateau ? 0.2 : 0.05) : rise - up);
  const frame = plateau?.[6];
  const metal = frame && MATERIALS[frame].metal >= 0.5 ? frame : MATERIALS[shell].metal >= 0.35 ? shell : "steel";
  const turn: Vec3 = [0, 180, 0];
  const onPlate = (x: number, y: number) => plateau && inside(plateau, x, y);
  const inGlass = (x: number, y: number) => glass && inside(glass, x, y);
  const surface = (x: number, y: number) => z - (onPlate(x, y) ? up : 0);
  const plate = (area: Area, radius: number, height: number, bottom: number, material: Material) => {
    const [x, y, w, h] = area;
    const [cx, cy] = place(x + w / 2, y + h / 2);
    const shape = { w: landscape ? h : w, h: landscape ? w : h, r: Math.min(radius, w / 2, h / 2) };
    const holes = (mics ?? []).filter(([u, v]) => inside(area, u, v)).map(([u, v, r]) => {
      const [mx, my] = place(u, v);
      return aperture(cx - mx, my - cy, r, 12);
    });
    if (rise === up) {
      for (const [u, v, r] of lenses) {
        if (!inside(area, u, v)) continue;
        const [lx, ly] = place(u, v);
        holes.push(aperture(cx - lx, ly - cy, r * (1 - rimWidth), 4 * detail(r)));
      }
    }
    const steps = profile(height, shape.r);
    // A bar that reaches both rails continues down to the straight part of the sides.
    if (area === plateau && x === 0) steps[0] = [0, -edge, 1, 0];
    add(material, skin(shape, steps, "last", 8, holes), [cx, cy, bottom], turn);
  };
  if (plateau) {
    plate(plateau, plateau[4], up, z, plateau[6] ?? shell);
    if (glass) plate(glass, Math.min(glass[2], glass[3]) / 2, 0.04, z - up, "black-glass");
  }
  for (const [i, [x, y, r]] of lenses.entries()) {
    const base = surface(x, y);
    const flush = onPlate(x, y) && rise === up;
    const ring = inGlass(x, y) || frame === "black-glass" ? "alu-dark" : metal;
    const height = onPlate(x, y) ? stand : back.separateRise ?? stand;
    lens(add, ...place(x, y), base + (flush ? height : 0), r, height, ring, telephoto === i);
  }
  const lamp = (x: number, y: number, r: number, length: number) => {
    const [cx, cy] = place(x, y);
    const base = surface(x, y);
    const shape = { w: landscape ? length : 2 * r, h: landscape ? 2 * r : length, r };
    const rim = profile(0.12, r);
    rim.push([r * 0.13, 0.12, 0, 1], [r * 0.16, 0.08, -diagonal, diagonal]);
    add("steel", skin(shape, rim, "none", 5), [cx, cy, base], turn);
    add("pale-glass", skin(shape, [[r * 0.16, 0, 0, 1]], "last", 5), [cx, cy, base - 0.08], turn);
    add("glass-cream", disc(r * 0.45, 12), [cx, cy, base - 0.09], turn);
  };
  for (const [x, y, r] of flash ?? []) lamp(x, y, r, r * 2);
  if (flashPill) lamp(flashPill[0], flashPill[1], flashPill[3] / 2, flashPill[2]);
  const sensor = ([x, y, r]: Spot, material: Material) => {
    const [cx, cy] = place(x, y);
    const base = surface(x, y);
    if (!onPlate(x, y) && rise) {
      const height = back.separateRise ?? rise;
      add(metal, skin(circle(r), profile(height, r), "last", 8), [cx, cy, base], turn);
      add(material, disc(r * 0.84, 32), [cx, cy, base - height - 0.01], turn);
    } else {
      add(material, skin(circle(r), profile(0.08, r), "last", 5), [cx, cy, base], turn);
    }
  };
  if (lidar) sensor(lidar, "front-glass");
  for (const spot of sensors ?? []) sensor(spot, "black-glass");
  for (const [x, y, r] of mics ?? []) {
    const [cx, cy] = place(x, y);
    const inset = onPlate(x, y);
    const depth = inset ? Math.min(0.25, up * 0.65) : Math.min(0.18, r * 0.26);
    const base = surface(x, y) - (inGlass(x, y) ? 0.04 : inset ? 0 : depth);
    if (!inset) {
      const lip: Step[] = [[0, -0.06, 1, 0], [0, depth * 0.5, 1, 0], [r * 0.08, depth, diagonal, diagonal], [r * 0.18, depth, 0, 1]];
      add(metal, skin(circle(r * 1.18), lip, "none", 3), [cx, cy, base + depth], turn);
    }
    const steps: Step[] = [[0, 0, -diagonal, diagonal], [r * 0.12, -depth, -1, 0]];
    add("hole", skin(circle(r), steps, "none", 3), [cx, cy, base], turn);
    add("hole", disc(r * 0.88, 12), [cx, cy, base + depth - 0.01], turn);
  }
  return surface;
}
