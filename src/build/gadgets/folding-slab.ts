// The folding phones with a screen inside: two thin halves with rounded edges, drawn open and flat in one builder. How they shut is phone-moving.ts (SLAB_FOLDS).
// The inner screens are lit: one picture across a book or a flip, one on each half of a Duo. Screens are their published diagonals and pixels. The covers, lenses and keys are measured by eye on photographs (data/drawn-from.json) and are estimates.
import * as THREE from "three";
import type { DeviceState } from "../../moving.ts";
import { drawCamera } from "../camera.ts";
import { SLAB_FOLDS, slabHinge } from "../../phone-moving.ts";
import { type Door, doorOf, type Doored } from "../doors.ts";
import type { Material } from "../kit.ts";
import type { SlabBody } from "../slab-body.ts";
import { bar, circle, facing, lit, moveAll, type Piece, place, type Point, pushed, sheet, solid, stood } from "../solid.ts";
import type { SlabAdd } from "../tablets.ts";
import { plate } from "./flat-shell.ts";
import { outside } from "./folding.ts";

/** A thing on an outer face, in millimetres from its top left corner as it is seen: a cover or a window, its corners' radius and how far it stands out. */
type Cover = readonly [mat: Material, x: number, y: number, w: number, h: number, r: number, out?: number];
interface Face {
  covers?: readonly Cover[];
  /** A camera's raised plate and, on it, its glass. */
  bump?: readonly Cover[];
  /** Lenses and a light: the middle and the radius, and how far out they stand. */
  lenses?: readonly (readonly [x: number, y: number, r: number])[];
  flash?: readonly [x: number, y: number, r: number];
  out?: number;
  /** How far the surface the lenses stand on is out from the back glass. */
  sits?: number;
}

export interface SlabLook {
  /** One half's thickness. */
  half: number;
  /** The back glass, the metal band round each half and the radius of the outer corners. */
  back: Material;
  band: Material;
  r: number;
  /** The inner screen of one half: its width, its height and how far it starts from the hinge. */
  screen: readonly [w: number, h: number, from: number];
  /** A hole for the inner camera, from the outer edge and the top of the half that stays (of a flip, the half that moves). */
  eye: readonly [x: number, y: number];
  /** The shut phone's front (the outside of the half that moves) and its back. */
  front?: Face;
  rear?: Face;
  /** Keys on the right edge: each a name, its middle from the top of its half and its length. */
  keys: readonly (readonly [name: string, at: number, long: number])[];
  /** Two round hinge pins that show, in place of a spine. */
  pins?: true;
}

const fine = { weight: 0.5, plain: true };
const KEYS = [["volume-up", 30, 11], ["volume-down", 43, 11], ["power", 64, 13]] as const;
const rear3 = (bump: Cover, x: number, ys: readonly number[], r: number, flash: readonly [number, number, number]): Face => ({ bump: [bump], lenses: ys.map((y) => [x, y, r] as const), flash, out: bump[6] });
const cover = (wide: number, tall: number, w: number, h: number, r: number): Face => ({ covers: [["front-glass", 0.7, 0.7, wide - 1.4, tall - 1.4, r, 0.1], ["screen-glass", (wide - w) / 2, (tall - h) / 2, w, h, r - 1, 0.18]], lenses: [[wide / 2, (tall - h) / 2 + 4.5, 1.6]] });

export const SLAB_LOOKS: Readonly<Record<string, SlabLook>> = {
  // 2020. Two 5.6-inch screens, a white glass outside with nothing on it, two pins for a hinge. The camera is inside, above the right screen.
  "surface-duo": { half: 4.8, back: "glass-white", band: "shell-silver", r: 11, screen: [85.3, 113.8, 3.4], eye: [30, 9], keys: KEYS, pins: true },
  // 2021. Two 5.8-inch screens, black glass, a camera bump with three lenses on one back.
  "surface-duo-2": { half: 5.5, back: "black-glass", band: "matt-black", r: 11, screen: [86, 120.2, 1.2], eye: [28, 6], rear: rear3(["black-glass", 12, 9, 24, 53, 9, 2.4], 24, [21, 36, 51], 4.6, [40, 21, 2]), keys: KEYS, pins: true },
  // 2023. A camera bar across the back, a 5.8-inch screen outside and a 7.6-inch one inside.
  "google-pixel-fold": { half: 5.8, back: "shell-graphite", band: "hub-metal", r: 9, screen: [74.2, 123.6, 0], eye: [9, 4.5], front: cover(79.3, 139.7, 67.6, 130.9, 8), rear: { bump: [["hub-metal", 5, 9, 72, 22, 7, 2.6], ["black-glass", 24, 14, 30, 12, 6, 2.75]], lenses: [[31, 20, 3.6], [45, 20, 3.6], [63, 20, 4.4]], flash: [12, 20, 2], out: 2.6 }, keys: [["power", 40, 13], ["volume-up", 58, 11], ["volume-down", 70, 11]] },
  // 2024. A square camera block with its two lenses and light high on the back, an 8-inch screen inside.
  "google-pixel-9-pro-fold": { half: 5.1, back: "plastic-char", band: "shell-graphite", r: 10, screen: [70.6, 147, 0], eye: [10, 9.5], front: cover(77.1, 155.2, 66, 147, 9), rear: { bump: [["shell-graphite", 4.1, 4.1, 47.4, 35.3, 10, 2.4], ["black-glass", 6.6, 6.6, 28.5, 30.4, 7, 2.55]], lenses: [[27, 13.7, 3.4], [14.5, 29.9, 3.4], [27, 29.9, 3.4]], flash: [42.3, 13.7, 2.4], out: 2.4 }, keys: [["power", 53, 13], ["volume-up", 75, 10], ["volume-down", 86, 10]] },
  // 2020. A 6.2-inch screen outside, a 7.6-inch one inside, three lenses in an upright bump.
  "samsung-galaxy-z-fold2": { half: 6.9, back: "glass-bronze", band: "glass-bronze", r: 9, screen: [60.3, 150.6, 0], eye: [14, 5], front: cover(64, 159.2, 53.5, 148.2, 8), rear: rear3(["glass-bronze", 9, 8, 20, 43, 6, 2], 16, [16.5, 29.5, 42.5], 4.2, [27.5, 16.5, 1.7]), keys: KEYS },
  // 2022. Three ringed lenses in a narrow upright bump.
  "samsung-galaxy-z-fold4": { half: 6.3, back: "glass-cream", band: "shell-silver", r: 7, screen: [61.7, 148.2, 0], eye: [15, 5], front: cover(65, 155.1, 57.3, 146.7, 6), rear: rear3(["shell-silver", 6.5, 4, 16, 52, 8, 2.2], 14.5, [13, 27, 41], 5.6, [14.5, 50, 1.6]), keys: KEYS },
  // 2025. Thin halves and three deep lenses.
  "samsung-galaxy-z-fold7": { half: 4.2, back: "glass-navy", band: "shell-dark-blue", r: 6, screen: [68.3, 151.7, 0], eye: [20, 6], front: cover(71.5, 158.4, 65, 151.7, 5.5), rear: rear3(["glass-navy", 5, 4, 19, 55, 9, 3], 14.5, [14, 31, 48], 7, [29, 31, 1.7]), keys: KEYS },
  // 2022. A flip: a small screen and two lenses in a black glass strip on the lower part of the shut phone.
  "samsung-galaxy-z-flip4": { half: 6.9, back: "glass-cream", band: "shell-silver", r: 9, screen: [64.4, 78.7, 0], eye: [36, 5], front: { covers: [["front-glass", 0.8, 50, 70.3, 34, 7, 0.2], ["screen-glass", 6, 56, 42.8, 21.7, 4, 0.3]], lenses: [[60, 60, 5.2], [60, 73, 5.2]], flash: [60, 45, 1.4], out: 0.3, sits: 0.3 }, keys: [["volume-up", 22, 9], ["volume-down", 33, 9], ["power", 50, 11]] },
  // 2025. A square screen outside round its two lenses, over a textured band.
  "motorola-razr-2025": { half: 7.2, back: "plastic-blue-grey", band: "hub-metal", r: 12, screen: [67.6, 78, 0], eye: [37, 4], front: { covers: [["front-glass", 0.8, 0.8, 72.4, 73, 11, 0.2], ["screen-glass", 4, 4, 66, 66.5, 8, 0.3]], lenses: [[13.5, 13, 5.6], [28, 13, 5.6]], flash: [39, 13, 1.4], out: 0.3, sits: 0.3 }, keys: [["volume-up", 22, 9], ["volume-down", 33, 9], ["power", 52, 11]] },
  // 2025. The plus: the outer screen covers the whole shut face, the lenses low in it.
  "motorola-razr-plus-2025": { half: 7, back: "glass-bronze", band: "glass-bronze", r: 12, screen: [67.6, 78, 0], eye: [37, 4], front: { covers: [["front-glass", 0.8, 0.8, 72.4, 86, 11, 0.2], ["screen-glass", 3, 3, 68, 82, 9, 0.3]], lenses: [[49, 74, 6], [63.5, 74, 6]], flash: [37, 74, 1.4], out: 0.3, sits: 0.3 }, keys: [["volume-up", 22, 9], ["volume-down", 33, 9], ["power", 52, 11]] },
};

/** A quarter of an ellipse from the axis: `a` out from it, `b` to one side. */
const quarter = (a: number, b: number): Point[] => [[0, 0], ...Array.from({ length: 9 }, (_, i): Point => [a * Math.sin((i * Math.PI) / 16), b * Math.cos((i * Math.PI) / 16)])];
const wound = (points: Point[]): Point[] => (points.reduce((sum, [x, y], i) => sum + x * points[(i + 1) % points.length][1] - points[(i + 1) % points.length][0] * y, 0) < 0 ? [...points].reverse() : points);

/** A lit face of this outline about its middle, showing the part of the whole picture from u0 to u1 across and v0 to v1 up. */
function picture(outline: readonly Point[], [u0, u1, v0, v1]: readonly [number, number, number, number]): THREE.BufferGeometry {
  const face = new THREE.ShapeGeometry(new THREE.Shape(outline.map(([x, y]) => new THREE.Vector2(x, y))));
  face.computeBoundingBox();
  const { min, max } = face.boundingBox as THREE.Box3;
  const [at, uv] = [face.getAttribute("position"), face.getAttribute("uv")];
  for (let i = 0; i < at.count; i++) uv.setXY(i, u0 + ((u1 - u0) * (at.getX(i) - min.x)) / (max.x - min.x), v0 + ((v1 - v0) * (at.getY(i) - min.y)) / (max.y - min.y));
  return face;
}

/** What an outer face carries, standing on the plane z = 0 and looking forward, the face's middle at x = 0 and its foot at y = 0. */
function features(face: Face, body: Material, wide: number, tall: number): Piece[] {
  const from = [wide / 2, 0, tall, wide] as const;
  const cover = ([mat, x, y, w, h, r, deep = 0.3]: Cover): Piece =>
    pushed(mat, plate(x - wide / 2, tall - y - h, x - wide / 2 + w, tall - y, r, 6), deep, Math.min(0.8, deep / 3), place(), { weight: 0.55, plain: true }, 2);
  const z = face.out ?? 0.25;
  const eyes: Piece[] = (face.bump ?? []).map(cover);
  for (const lens of face.lenses ?? []) eyes.push(...outside({ from, camera: lens }, wide, 0, tall, z + 0.05));
  if (face.flash) eyes.push(...outside({ from, flash: face.flash }, wide, 0, tall, z + 0.05));
  const covers = (face.covers ?? []).map(cover);
  if (!face.lenses) return [...covers, ...eyes];
  // the drawing keeps its flat plate and rounds; the model has the camera builder's
  const drawn = eyes.flatMap((piece): Piece[] => (piece.is === "solid" && piece.only !== "mesh" ? [{ ...piece, only: "drawing" }] : []));
  return [...covers, ...drawn, ...camera(face, body, wide, tall)];
}

/** The bump and lenses of a face as the camera builder makes them, turned to look forward. */
function camera(face: Face, body: Material, wide: number, tall: number): Piece[] {
  const [base, glass] = face.bump ?? [];
  const up = base?.[6] ?? 0;
  const back: SlabBody["back"] = {
    ...(base ? { plateau: [base[1], base[2], base[3], base[4], base[5], up, base[0], glass && [glass[1], glass[2], glass[3], glass[4]]] } : {}),
    rise: up + 0.7,
    // a lens's ring is wider than the glass in it
    lenses: (face.lenses ?? []).map(([x, y, r]) => [x, y, r * 1.2] as const),
    flash: face.flash ? [face.flash] : [],
  };
  const made: Piece[] = [];
  const add: SlabAdd = (mat, geometry, [x, y, z], [rx, ry, rz] = [0, 0, 0]) => made.push(solid(mat, geometry, place(x, y, z, rx, ry, rz), { weight: 0, only: "mesh" }));
  drawCamera(add, back, body, 0, (x, y) => [wide / 2 - x, tall - y]);
  return moveAll(place(0, 0, face.sits ?? 0.07, 0, 180), made);
}

export function slabFolding(key: string, look: SlabLook, state?: DeviceState): Doored {
  const fold = SLAB_FOLDS[key];
  const { spine, at } = slabHinge(fold);
  const { flip, wide, d, h } = fold;
  const t = Math.min(d / 2 - 0.1, look.half);
  // one half: across from x0 to x1, up from y0 to y1
  const [x0, x1, y0, y1] = flip ? [-wide / 2, wide / 2, 0, h - spine] : [at[0] + 0.1, wide / 2, 0, h];
  const [W, H] = [x1 - x0, y1 - y0];
  const r = look.r;
  const radii = flip ? [r, 1, 1, r] as const : [r, r, 1, 1] as const;
  // the half that stays is behind, its screen forward; the one that moves is in front, its screen back
  const half = (moving: boolean): Piece[] => {
    const z0 = moving ? d / 2 - t : -d / 2;
    const inner = moving ? z0 : z0 + t;
    const look2 = moving ? facing.back : facing.front;
    const [sw, sh, off] = look.screen;
    // the rectangle of the screen: from the hinge outwards, or for a flip from the hinge down
    // where the two halves of one sheet meet: the hinge's axis, with no edge between them
    const fold0 = look.pins ? x0 : at[0];
    const [sx0, sx1, sy0, sy1] = flip ? [-sw / 2, sw / 2, y1 - off - sh, y1 - off] : [look.pins ? x0 + off : fold0, Math.min(x1 - 1.6, fold0 + off + sw), (h - sh) / 2, (h + sh) / 2];
    const corner = Math.max(1, r - 2.5);
    const screen = plate(-(sx1 - sx0) / 2, -(sy1 - sy0) / 2, (sx1 - sx0) / 2, (sy1 - sy0) / 2, look.pins ? corner : flip ? (moving ? [0, corner, corner, 0] : [corner, 0, 0, corner]) : moving ? [0, 0, corner, corner] : [corner, corner, 0, 0], 5);
    const [cx, cy] = [(sx0 + sx1) / 2, (sy0 + sy1) / 2];
    const step = moving ? -1 : 1;
    // the upper half of a flip turns about an axis across, so it is turned over that way to stand upright once open
    const lies = (x: number, y: number, z: number) => (flip && moving ? place(x, y, z, 180) : look2(x, y, z));
    // the glass goes as far as the hinge, where the other half's glass takes over
    const [gx0, gy1] = look.pins ? [x0 + 0.7, y1 - 0.7] : flip ? [x0 + 0.7, y1] : [at[0], y1 - 0.7];
    const glassRadii = radii.map((q, i) => (look.pins || (flip ? i === 0 || i === 3 : i < 2) ? Math.max(0.3, q - 0.7) : 0)) as [number, number, number, number];
    const [across, up] = [look.pins || flip ? sx1 - sx0 : 2 * (sx1 - sx0), flip ? 2 * (sy1 - sy0) : sy1 - sy0];
    const wide0 = look.pins || flip ? 390 : 780;
    const part = look.pins ? [0, 1, 0, 1] as const : flip ? [0, 1, moving ? 0.5 : 0, moving ? 1 : 0.5] as const : [moving ? 0 : 0.5, moving ? 0.5 : 1, 0, 1] as const;
    const glass = 0.3;
    const out: Piece[] = [
      pushed(look.band, plate(x0, y0, x1, y1, radii, 6), t, 0.65, place(0, 0, z0), { weight: 1.3 }),
      pushed("front-glass", plate(gx0, y0 + 0.7, x1 - 0.7, gy1, glassRadii, 6), glass, 0.1, place(0, 0, moving ? inner - 0.12 : inner - 0.18), fine, 2),
      sheet("screen-glass", screen, lies(cx, cy, inner + step * 0.14), { weight: 0.6, tint: true, lift: 0 }),
      lit(sx1 - sx0, sy1 - sy0, lies(cx, cy, inner + step * 0.26), { kind: "phone", pixels: [wide0, Math.round((wide0 * up) / across)], face: picture(screen, part) }),
      // the back glass, inside the band
      pushed(look.back, plate(x0 + 0.9, y0 + 0.9, x1 - 0.9, y1 - 0.9, radii.map((q) => Math.max(0.3, q - 0.9)) as [number, number, number, number], 6), glass, 0.1, place(0, 0, moving ? d / 2 - 0.12 : -d / 2 - 0.18), fine, 2),
    ];
    const holds = flip ? moving : !moving;
    if (holds) {
      const [ex, ey] = look.eye;
      const [px, py] = flip ? [x0 + ex, y1 - ey] : [x1 - ex, sh > h - 2 * ey ? sy1 - 3.5 : h - ey];
      out.push(sheet("plastic-graphite", circle(2, 16), look2(px, py, inner + step * 0.32), fine), sheet("black-glass", circle(1.3, 12), look2(px, py, inner + step * 0.36), fine));
    }
    // the hinge: a quarter of the round spine on each half, behind its screen, so that it goes inside the other half when the phone is open
    const side = moving ? 1 : -1;
    const gap = d / 2 - t;
    if (flip) out.push(pushed(look.band, wound(quarter(spine, t).map(([a, b]): Point => [side * (gap + b), at[1] + a])), W - 2 * r, 0.6, place((W - 2 * r) / 2, 0, 0, 0, -90), { weight: 1 }));
    else if (!look.pins) out.push(stood(look.band, wound(quarter(spine, t).map(([a, b]): Point => [at[0] - a, -side * (gap + b)])), H - 3, 0.6, place(0, 1.5, 0), { weight: 1 }));
    else if (!moving) out.push(...[5, H - 19].map((y) => stood("brushed-silver", circle(Math.min(2.4, d * 0.24), 20, at[0], 0), 14, 0.6, place(0, y, 0), { weight: 0.8 })));
    // keys on the right edge, those of a flip on its upper half
    if (moving === Boolean(flip)) for (const [name, from, long] of look.keys) out.push(bar(look.band, 1.3, long, t * 0.55, 0.55, place(x1 + 0.3, y1 - from, z0 + t / 2), { weight: 0.7, plain: true, press: { names: [name], travel: 0.6 } }));
    const face = moving ? look.front : look.rear;
    if (face) {
      // a flip's front is measured on the shut phone, from the foot of its upper half
      const made = features(face, look.back, W, flip ? h : H);
      out.push(...moveAll(moving ? place((x0 + x1) / 2, 0, d / 2 + 0.1) : place((x0 + x1) / 2, 0, -d / 2 - 0.1, 0, 180), made));
    }
    return out;
  };
  const pressed = state?.pressed ?? (state?.live ? [] : undefined);
  if (!look.pins) return { pieces: half(false), doors: [{ ...doorOf(key, "lid", state, { pieces: half(true) }), pressed }] };
  // a Duo turns right round: two half turns at once, about axes a quarter of the thickness behind and before its middle. Halfway it lies flat, at the end back to back.
  const turning = (z: number, pieces: Piece[]): Door => {
    const door = doorOf(key, "lid", state, { pieces });
    return { ...door, opening: { ...door.opening, hinge: { ...door.opening.hinge, at: [at[0] + d / 4, 0, z] } } };
  };
  const first = turning(-d / 4, []);
  return { pieces: half(false), doors: [first, { ...turning(d / 4, half(true)), on: first, pressed }] };
}
