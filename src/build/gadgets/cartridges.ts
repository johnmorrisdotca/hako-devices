// Game cartridges, standing on their edge with the label to the front: one way of making a shell, open at the foot round the edge of its board, and a label of our own in the real recess.
import * as THREE from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import type { Material, Vec3 } from "../kit.ts";
import type { Lay } from "../placing.ts";
import { bar, circle, facing, type Gadget, inset, type Piece, type Point, place, pushed, roundRect, sheet, shapeOf, skin, softNormals, type Solid, solid, type SolidOptions, stud } from "../solid.ts";
import { craneOverSea, frogOnALeaf, trainOnABridge, trainTicket } from "./label-art.ts";
import { seam } from "./parts.ts";

/** One round end of a long slot, from `from` out to `to` across, on the right (1) or the left (-1). */
const stadiumEnd = (side: number, from: number, to: number, r: number): Point[] => {
  const right: Point[] = [[from, -r], ...Array.from({ length: 9 }, (_, k): Point => [to - r + r * Math.sin((Math.PI * k) / 8), -r * Math.cos((Math.PI * k) / 8)]), [from, r]];
  return side > 0 ? right : right.map(([x, y]): Point => [-x, y]).reverse();
};

const inMesh: SolidOptions = { only: "mesh", weight: 0 };

/** A shell seen from above at one height: its outline, [across, towards the viewer], anticlockwise. */
type Plan = readonly Point[];
export interface Level {
  y: number;
  plan: Plan;
}

/** The outline of a flat shell seen from above between two sides: bevelled `wide` by `deep` at the front, eased at the back, and its front `dip` lower between the bevels, where the skin with the recesses lies. */
const slabPlan = (x0: number, x1: number, back: number, front: number, [wide, deep]: readonly [number, number], dip: number): Plan => [
  [x1 - 0.8, back], [x1, back + 0.8], [x1, front - deep], [x1 - wide, front], [x1 - wide - 0.2, front - dip], [x0 + wide + 0.2, front - dip], [x0 + wide, front], [x0, front - deep], [x0, back + 0.8], [x0 + 0.8, back],
];
const at = (plan: Plan, y: number): Vec3[] => plan.map(([x, z]) => [x, y, z]);

/** Edges softer than this, in radians, are smoothed: the same over a whole shell, so that its foot and the rest meet in one shade. */
const SOFT = 0.6;

/** The foot of a shell round its open mouth, from the ground up to y1: its rim and its outside, and the inside of the mouth. */
function mouthOf(plan: Plan, hole: Plan, y1: number): readonly [THREE.BufferGeometry, THREE.BufferGeometry] {
  const rim = new THREE.ShapeGeometry(shapeOf(plan, [hole]));
  rim.deleteAttribute("uv");
  // drawn on [across, towards the viewer], seen from below
  rim.applyMatrix4(new THREE.Matrix4().set(1, 0, 0, 0, 0, 0, -1, 0, 0, 1, 0, 0, 0, 0, 0, 1));
  const walls = (points: Plan, inward: boolean) => {
    const g = skin([at(points, 0), at(points, y1)], 40, [false, false]);
    const p = g.getAttribute("position");
    // turned so that the outside faces out and the inside faces in, whatever way the open skin was turned
    const [a, b, c] = [0, 1, 2].map((i) => new THREE.Vector3().fromBufferAttribute(p, i));
    const normal = b.sub(a).cross(c.sub(a));
    const middle = points.reduce(([x, z], [u, v]) => [x + u / points.length, z + v / points.length], [0, 0]);
    const out = normal.x * (p.getX(0) - middle[0]) + normal.z * (p.getZ(0) - middle[1]) > 0;
    if (out === inward) for (let i = 0; i < p.count; i += 3) {
      const [u, v] = [1, 2].map((k) => new THREE.Vector3().fromBufferAttribute(p, i + k));
      p.setXYZ(i + 1, v.x, v.y, v.z);
      p.setXYZ(i + 2, u.x, u.y, u.z);
    }
    return softNormals(g, SOFT);
  };
  return [mergeGeometries([softNormals(rim.toNonIndexed(), 0.7), walls(plan, false)]), walls(hole, true)];
}

/** A shell from its levels, the first two of one plan and at least as far apart as its mouth is deep. In the mesh its front lies `dip` lower, under the skin with the recesses. `hole` is the open mouth of its foot, `deep` millimetres up. `sunk` millimetres of its foot are inside
 * the machine it stands in, and are left out. */
function shell(mat: Material, dark: Material, made: (dip: number) => readonly Level[], dip: number, hole: Plan, deep: number, sunk: number): Piece[] {
  const over = (levels: readonly Level[]) => {
    const from = levels.findIndex((level) => level.y > sunk);
    return [{ ...levels[from - 1], y: sunk }, ...levels.slice(from)];
  };
  const body = (list: readonly Level[]) => skin(list.map(({ y, plan }) => at(plan, y)), (SOFT * 180) / Math.PI);
  const levels = made(dip);
  if (sunk > 0) return [solid(mat, body(over(levels)), place(), { weight: 1.8, line: body(over(made(0))) })];
  const [foot, inside] = mouthOf(levels[0].plan, hole, deep);
  return [
    solid(mat, mergeGeometries([foot, body([{ ...levels[0], y: deep }, ...levels.slice(1)])]), place(), { weight: 1.8, line: body(made(0)) }),
    solid(dark, inside, place(), { ...inMesh }),
    sheet("hole", hole, facing.bottom(0, deep, 0), { ...inMesh }),
  ];
}

/** A mouth with straight sides. */
const straight = (half: number, z0: number, z1: number): Plan => [[half, z0], [half, z1], [-half, z1], [-half, z0]];

/** The edge of the board in the mouth: its card, `z` the middle of it, and its gold contacts on its `faces`. */
const board = (parts: readonly (readonly [number, number])[], z: number, from: number, to: number, pitch: number, sunk: number, faces: readonly (1 | -1)[] = [1, -1]): Piece[] =>
  sunk > 0
    ? []
    : parts.flatMap(([x0, x1]): Piece[] => {
        const count = Math.round((x1 - x0) / pitch);
        const strips = Array.from({ length: count }, (_, i): Solid[] => faces.map((s) => sheet("gold", roundRect(pitch * 0.62, to - from - 0.8, 0, 1), (s > 0 ? facing.front : facing.back)((x0 + x1) / 2 + (i - (count - 1) / 2) * pitch, (from + to) / 2 + 0.2, z + s * 0.6), { lift: 0.08 }))).flat();
        return [
          bar("pcb-green", x1 - x0, to - from, 1.2, 0, place((x0 + x1) / 2, (from + to) / 2, z), { only: "mesh" }),
          solid("gold", mergeGeometries(strips.map((strip) => strip.mesh.clone().applyMatrix4(strip.at))), place(), { only: "mesh" }),
        ];
      });

/** Flat pieces drawn on the front laid over a face that bends across: each point goes to the face's own depth there, and an edge longer than 6 mm across is cut so that it can. */
function draped(pieces: readonly Solid[], depth: (x: number) => number): Solid[] {
  const bend = (flat: THREE.BufferGeometry, frame: THREE.Matrix4) => {
    const g = flat.clone().applyMatrix4(frame);
    const p = g.getAttribute("position");
    const index = g.index ? [...g.index.array] : Array.from({ length: p.count }, (_, i) => i);
    let faces: Vec3[][] = [];
    for (let i = 0; i < index.length; i += 3) faces.push([0, 1, 2].map((k) => new THREE.Vector3().fromBufferAttribute(p, index[i + k]).toArray()));
    const long = (a: Vec3, b: Vec3) => Math.abs(a[0] - b[0]) > 6;
    const mid = (a: Vec3, b: Vec3): Vec3 => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2];
    // an edge is cut or not by its own length alone, so two faces that share one are cut alike
    for (let more = true; more; ) {
      more = false;
      faces = faces.flatMap((face) => {
        const k = [0, 1, 2].filter((i) => long(face[i], face[(i + 1) % 3]));
        if (k.length === 0) return [face];
        more = true;
        const turn = (i: number) => [face[i], face[(i + 1) % 3], face[(i + 2) % 3]];
        if (k.length === 1) {
          const [a, b, c] = turn(k[0]);
          return [[a, mid(a, b), c], [mid(a, b), b, c]];
        }
        if (k.length === 2) {
          const [a, b, c] = turn([0, 1, 2].find((i) => !k.includes((i + 2) % 3)) ?? 0);
          return [[mid(a, b), b, mid(b, c)], [a, mid(a, b), mid(b, c)], [a, mid(b, c), c]];
        }
        const [a, b, c] = face;
        return [[a, mid(a, b), mid(c, a)], [mid(a, b), b, mid(b, c)], [mid(c, a), mid(b, c), c], [mid(a, b), mid(b, c), mid(c, a)]];
      });
    }
    const bent = new THREE.BufferGeometry();
    bent.setAttribute("position", new THREE.Float32BufferAttribute(faces.flat().flatMap(([x, y, z]) => [x, y, z + depth(x)]), 3));
    return softNormals(bent, 0.7);
  };
  return pieces.map((piece) => ({ ...piece, mesh: bend(piece.mesh, piece.at), line: piece.line && bend(piece.line, piece.at), at: place() }));
}

/** The skin of a front with holes cut in it, `thick` over what is behind, in the mesh only: the recesses are real, and the drawing has the floor of each as a shape on the face. */
function fascia(mat: Material, outline: readonly Point[], holes: readonly (readonly Point[])[], thick: number): Solid[] {
  const wall = (hole: readonly Point[]): Solid => {
    const out = hole.flatMap(([x, y], i) => {
      const [u, v] = hole[(i + 1) % hole.length];
      return [x, y, 0, u, v, -thick, x, y, -thick, x, y, 0, u, v, 0, u, v, -thick];
    });
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(out, 3));
    return solid(mat, softNormals(g, 0.7), place(), { only: "mesh", weight: 0 });
  };
  return [sheet(mat, outline, place(), { holes, lift: 0, only: "mesh", weight: 0 }), ...holes.map(wall)];
}

/** What lies on the floor of a recess: `low` under the face in the mesh, and on the face itself in the drawing, whose front has no recess for it to lie in. */
const sunkIn = (pieces: readonly Solid[], low: number): Solid[] => pieces.map((piece) => ({ ...piece, mesh: piece.mesh.clone().translate(0, 0, -low), line: (piece.line ?? piece.mesh).clone().translate(0, 0, 0.1) }));
/** How far a label's paper stands off the floor of its recess, so that the two never fight in the depth of a picture taken from far away. */
const PAPER = 0.25;

/**
 * The Japanese cartridge of 1990: 130 mm wide, 86 high and 20 thick. Its front bows over the middle and rounds off at the ends, two grooves run down it, a long hollow under the label is ribbed for the finger, and
 * each end has five notches near the top. Traced from a public-domain scan of the front, the foot from a photograph of it.
 */
export function superFamicomCartridge(lay?: Lay): Gadget {
  const [H, B, SEAM] = [86, -10, 0];
  const sunk = lay?.sunk ?? 0;
  const face = (x: number) => 10 - (x * x) / 1210;
  const DIP = 3;
  const FLOOR = 0.95;
  const half = (y: number) => 65 - Math.max(0, (y - 45) / 41);
  const XS = [57, 50, 44, 30, 15, 0, -15, -30, -44, -50, -57];
  const plan = (y: number, dip: number, by = 0, notch = 0): Plan => {
    const w = half(y);
    const end: Point[] = [[w - 3.2, B], [w - 1, B + 1], [w, B + 3.4], [w, SEAM], [w - 0.8, 3.2], [w - 2.8, 5.6]];
    const outline: Point[] = [...end, ...XS.map((x): Point => [x, face(x) - (Math.abs(x) < 57 ? dip : 0)]), ...[...end].reverse().map(([x, z]): Point => [-x, z])];
    const most = w - notch;
    return (by ? inset(outline, by) : outline).map(([x, z]) => [Math.min(most, Math.max(-most, x)), z]);
  };
  const made = (dip: number): Level[] => [
    // round the mouth the front has its full thickness
    { y: 0, plan: plan(0, 0) },
    { y: 21, plan: plan(21, 0) },
    { y: 21.01, plan: plan(21, dip) },
    { y: 45, plan: plan(45, dip) },
    ...[61.6, 65.6, 69.6, 73.6, 77.6].flatMap((y) => ([[0, 0], [0.4, 1.4], [1.7, 1.4], [2.1, 0]] as const).map(([up, notch]) => ({ y: y + up, plan: plan(y + up, dip, 0, notch) }))),
    { y: H - 1.6, plan: plan(H - 1.6, dip) },
    { y: H - 1.59, plan: plan(H - 1.59, 0) },
    { y: H - 0.5, plan: plan(H - 0.5, 0, 0.5) },
    { y: H, plan: plan(H, 0, 1.7) },
  ];
  const mouth: Plan = [[51, B + 1.6], ...[51, 44, 30, 15, 0, -15, -30, -44, -51].map((x): Point => [x, face(x) - 1.6]), [-51, B + 1.6]];
  const LABEL = { y: 62.2, w: 108.8, h: 37, r: 3.4 };
  const recess = roundRect(LABEL.w, LABEL.h, LABEL.r, 5).map(([x, y]): Point => [x, y + LABEL.y]);
  const grip = roundRect(74.6, 7.9, 3.9, 6).map(([x, y]): Point => [x, y + 29.3]);
  const front = (pieces: readonly Solid[]) => draped(pieces, face);
  const line = (x: number, y0: number, y1: number, more: SolidOptions = {}) => seam([[x, Math.max(y0, sunk)], [x, y1]], 0.6, place(), { weight: 0.5, mat: "pewter-shade", ...more });
  const tall = grip[0][1] > sunk;
  return {
    pieces: [
      ...shell("plastic-pewter", "pewter-shade", made, DIP, mouth, 20, sunk),
      ...board([[-49, -36.4], [-34.6, 34.6], [36.4, 49]], 1, 3, 20, 2.5, sunk),
      ...front([
        ...fascia("plastic-pewter", [[57, sunk], [57, H - 1.6], [-57, H - 1.6], [-57, sunk]], tall ? [recess, grip] : [recess], DIP).map((piece, i) => (i === 2 ? { ...piece, mat: "pewter-shade" as const } : piece)),
        // the floor of the label's recess, and the finger's hollow: its two ends on a step, its middle deeper, all with fine ribs
        ...sunkIn([sheet("plastic-pewter", recess, place(), { lift: 0, ...inMesh }), sheet("pewter-shade", recess, place(), { lift: 0, weight: 0.8, only: "drawing" })], FLOOR),
        ...(tall
          ? [
              ...sunkIn([sheet("pewter-shade", grip, place(), { lift: 0, weight: 0.8, only: "drawing" }), sheet("hole", roundRect(26.4, 7.7, 0, 1), place(0, 29.3, 0), { lift: 0.1, weight: 0.5, only: "drawing" })], 0),
              ...[-1, 1].map((s) => pushed("pewter-dusk", stadiumEnd(s, 13.2, 37.2, 3.9).map(([x, y]): Point => [x, y + 29.3]), DIP - 1.4, 0, place(0, 0, -DIP), { ...inMesh })),
              sheet("pewter-shade", roundRect(26.4, 7.8, 0, 1), place(0, 29.3, -DIP), { ...inMesh, lift: 0.1 }),
              ...[[-24.4, 21, 1.4], [0, 25.6, DIP], [24.4, 21, 1.4]].flatMap(([x, long, low]) => [-2.3, -0.8, 0.7, 2.2].map((dy) => seam([[x - long / 2, 29.3 + dy], [x + long / 2, 29.3 + dy]], 0.5, place(0, 0, 0.1 - low), { ...inMesh, mat: low === DIP ? "hole" : "pewter-shade" }))),
            ]
          : []),
        ...[-44, 44].flatMap((x) => [line(x, 0, LABEL.y - LABEL.h / 2 - 0.6), line(x, LABEL.y + LABEL.h / 2 + 0.6, H - 1.4)]),
      ]),
      // the screws in their wells, the groove round the middle
      ...(sunk > 0 ? [] : [-57, 57].flatMap((x): Piece[] => [sheet("hole", circle(2.7, 24), facing.front(x, 6.2, face(57)), { weight: 0.5, lift: 0.14 }), stud("steel", 1.9, 0.4, 0.1, facing.front(x, 6.2, face(57)), { weight: 0 }, 12)])),
      ...[1, -1].map((s) => seam([[0, Math.max(0.4, sunk)], [0, 45], [0, 61]], 0.4, (s > 0 ? facing.right : facing.left)(s * 65, 0, SEAM), { weight: 0.3 })),
      sheet("pewter-shade", roundRect(126, 0.4, 0, 1), facing.top(0, H, SEAM), { weight: 0.3 }),
      // the back: its two grooves and the two pads by the foot
      ...[-44, 44].map((x) => seam([[x, sunk], [x, H - 1]], 0.6, facing.back(0, 0, B), { weight: 0.4, mat: "pewter-shade" })),
    ],
    sticker: craneOverSea(LABEL.w - 1.4, LABEL.h - 1.4, LABEL.r - 0.6, (pieces) => front(sunkIn(pieces, FLOOR - PAPER).map((piece) => ({ ...piece, at: place(0, LABEL.y, 0) })))),
    prints: [{ id: "sticker", at: [0, LABEL.y, 9.5], turn: [0, 0, 0], w: LABEL.w - 8, h: LABEL.h - 8 }],
  };
}

/**
 * The hand-held's cartridge of 1989: 57 mm wide, 65.5 high and 7.5 thick, with the corner cut that the machine's power switch slides past, five notches on each side, a round-ended field across the top and an arrow
 * that shows the way in. Traced from two public-domain photographs of it, one set of places on its face.
 */
export function gameBoyCartridge(lay?: Lay): Gadget {
  const [H, W, F, B] = [65.5, 28.5, 3.75, -3.75];
  const sunk = lay?.sunk ?? 0;
  const DIP = 0.8;
  const NOTCHES = [51, 53.1, 55.2, 57.3, 59.4];
  const low = W - 0.5;
  const made = (dip: number): Level[] => {
    const plan = (x0: number, x1: number, own = dip): Plan => slabPlan(x0, x1, B, F, [0.8, 0.8], own);
    const levels: Level[] = [{ y: 0, plan: plan(-low, low) }, { y: 38.4, plan: plan(-low, low) }, { y: 38.41, plan: plan(-W, W) }];
    for (const y of NOTCHES) for (const [up, notch] of [[0, 0], [0.3, 0.9], [0.95, 0.9], [1.25, 0]] as const) levels.push({ y: y + up, plan: plan(-W + notch, W - notch) });
    levels.push({ y: 62.4, plan: plan(-W, W) }, { y: 62.7, plan: plan(-W, W - 0.4) }, { y: 62.71, plan: plan(-W, 23.1) }, { y: H - 0.7, plan: plan(-W, 23) }, { y: H - 0.69, plan: plan(-W, 23, 0) }, { y: H, plan: inset(plan(-W, 23, 0), 0.6) });
    return levels;
  };
  const LABEL = { y: 27.9, w: 44.4, h: 39.2, r: 1.8 };
  const recess = roundRect(LABEL.w, LABEL.h, LABEL.r, 4).map(([x, y]): Point => [x, y + LABEL.y]);
  const field = roundRect(46.4, 11.8, 5.9, 8);
  const onFace = (x: number, y: number, z = 0) => facing.front(x, y, F + z);
  const rib = (s: 1 | -1, y: number): Solid => {
    // each notch runs in from the edge to the round end of the field
    const reach = 23.2 - 5.9 + Math.sqrt(Math.max(0, 5.9 ** 2 - (y - 55.85) ** 2)) + 1;
    return sheet("moth-shade", s > 0 ? [[reach, y - 0.4], [W - 0.9, y - 0.4], [W - 0.9, y + 0.4], [reach, y + 0.4]] : [[-W + 0.9, y - 0.4], [-reach, y - 0.4], [-reach, y + 0.4], [-W + 0.9, y + 0.4]], onFace(0, 0), { weight: 0.3, group: `notches${s}` });
  };
  const arrow: Point[] = [[4.2, 6.6], [3.6, 7], [-3.6, 7], [-4.2, 6.6], [-0.5, 2.4], [0.5, 2.4]];
  const outline = made(0).filter(({ y }) => y > sunk && y < H - 0.65);
  const flat: Point[] = [[low - 0.8, sunk], ...outline.map(({ y, plan: p }): Point => [Math.max(...p.map(([x]) => x)) - 0.8, y]), ...[...outline].reverse().map(({ y, plan: p }): Point => [Math.min(...p.map(([x]) => x)) + 0.8, y]), [-low + 0.8, sunk]];
  const open = sunk < LABEL.y - LABEL.h / 2;
  return {
    pieces: [
      ...shell("plastic-moth", "moth-shade", made, DIP, straight(26, B + 1.4, F - 1.6), 8, sunk),
      ...board([[-24, 24]], -0.4, 1.6, 8, 1.5, sunk, [1]),
      ...fascia("plastic-moth", flat, open ? [recess] : [], DIP).map((piece) => ({ ...piece, at: onFace(0, 0) })),
      ...(open ? [sheet("moth-shade", recess, onFace(0, 0), { weight: 0.8, only: "drawing" })] : []),
      // the round-ended field that carries the name on the real one, left without words; the notches beside it; the arrow
      sheet("moth-shade", roundRect(47.2, 12.6, 6.3, 8), onFace(0, 55.85), { weight: 0.6 }),
      solid("plastic-moth", skin([field, inset(field, 0.5)].map((points, i) => points.map(([x, y]): Vec3 => [x, y, i ? 0.35 : 0])), 40), onFace(0, 55.85, 0.06), { weight: 0, line: sheet("plastic-moth", field, place(), { lift: 0.3 }).mesh }),
      ...NOTCHES.flatMap((y) => [rib(1, y + 0.6), rib(-1, y + 0.6)]),
      ...(sunk > 0 ? [] : [sheet("moth-shade", inset(arrow, -0.3), onFace(0, 0), { weight: 0.5 }), sheet("plastic-moth", arrow, onFace(0, 0), { weight: 0, lift: 0.12 })]),
      // the two halves meet round the middle
      ...[1, -1].map((s) => seam([[0, Math.max(0.3, sunk)], [0, 50.6]], 0.3, (s > 0 ? facing.right : facing.left)(s * (W - 0.4), 0, 0), { ...inMesh })),
      sheet("moth-shade", roundRect(50, 0.3, 0, 1), facing.top(-2.6, H, 0), { ...inMesh }),
      // the back: the screw in its well, the small dimple over it, the thinner end
      ...(sunk > 18 ? [] : [sheet("hole", circle(2.4, 24), facing.back(0, 17.2, B), { weight: 0.5, lift: 0.08 }), stud("steel", 1.7, 0.3, 0.1, facing.back(0, 17.2, B), { weight: 0 }, 12)]),
      ...(sunk > 33 ? [] : [sheet("moth-shade", circle(1.5, 20), facing.back(0, 33.4, B), { weight: 0.4 }), sheet("plastic-moth", circle(1.2, 18), facing.back(0, 33.4, B), { weight: 0, lift: 0.1 })]),
      ...(sunk > 11 ? [] : [seam([[-low + 1, 11.4], [low - 1, 11.4]], 0.4, facing.back(0, 0, B), { mat: "moth-shade", weight: 0.4 })]),
    ],
    sticker: open ? frogOnALeaf(LABEL.w - 2.2, LABEL.h - 2.2, 1.6, (pieces) => sunkIn(pieces, DIP - PAPER).map((piece) => ({ ...piece, at: onFace(0, LABEL.y) }))) : undefined,
    prints: open ? [{ id: "sticker", at: [0, LABEL.y, F], turn: [0, 0, 0], w: LABEL.w - 6, h: LABEL.h - 6 }] : [],
  };
}

/**
 * The Japanese cartridge of 1983: 108 mm wide, 69 high and 17 thick, a slab with round edges and a narrower foot. A raised rim runs up both sides of its front and over the top, and the label lies in a hollow inside it.
 * It came in many colours; this is the orange yellow of one from 1985, whose public-domain photograph the front is traced from. The foot, the sides and the back are measured from other photographs.
 */
export function famicomCartridge(lay?: Lay): Gadget {
  const [H, W, F, B] = [69, 53.6, 8.5, -8.5];
  const sunk = lay?.sunk ?? 0;
  const [RIM, DIP, FOOT, STEP, SEAM] = [0.45, 0.9, 47.4, 9.6, -2];
  const [FLAT, INNER, TOP] = [W - 4, W - 6.4, H - 2.2];
  // a side eased into the front and the back, and the front between the rims: `low` under them
  const plan = (w: number, front: number, low: number): Plan => {
    const end: Point[] = [[w - 1.6, B], [w - 0.4, B + 0.5], [w, B + 1.6], [w, front - 4.2], [w - 0.35, front - 2.4], [w - 1.2, front - 1.1], [w - 2.6, front - 0.25], [w - 4, front], [w - 5.6, front - low]];
    return [...end, ...[...end].reverse().map(([x, z]): Point => [-x, z])];
  };
  const foot = (low: number): Plan => {
    const end: Point[] = [[FOOT - 1.6, B], [FOOT - 0.4, B + 0.5], [FOOT, B + 1.6], [FOOT, 5], [FOOT, F - RIM - 1.3], [FOOT - 0.25, F - RIM - 0.6], [FOOT - 0.8, F - RIM - 0.1], [FOOT - 1.4, F - RIM], [FOOT - 1.8, F - low]];
    return [...end, ...[...end].reverse().map(([x, z]): Point => [-x, z])];
  };
  const made = (dip: number): Level[] => {
    const low = RIM + dip;
    const round = (y: number) => W - (4.4 - Math.sqrt(Math.max(0, 4.4 ** 2 - Math.max(0, y - (H - 4.4)) ** 2)));
    const front = (y: number) => F - (2.2 - Math.sqrt(Math.max(0, 2.2 ** 2 - Math.max(0, y - TOP) ** 2)));
    return [
      { y: 0, plan: foot(low) },
      { y: STEP, plan: foot(low) },
      ...([[0.01, 1.3], [0.35, 0.5], [1.3, 0]] as const).map(([up, by]) => ({ y: STEP + up, plan: plan(W - by, F, low) })),
      ...[H - 4.4, TOP - 0.7, TOP].map((y) => ({ y, plan: plan(round(y), F, low) })),
      ...[TOP + 0.01, TOP + 0.9, TOP + 1.6, H - 0.15].map((y) => ({ y, plan: plan(round(y), front(y), 0) })),
      { y: H, plan: plan(round(H - 0.15) - 0.5, front(H - 0.15) - 0.6, 0) },
    ];
  };
  const LABEL = { y: 41.1, w: 94, h: 45.4, r: 1.6 };
  const recess = roundRect(LABEL.w, LABEL.h, LABEL.r, 4).map(([x, y]): Point => [x, y + LABEL.y]);
  const onFace = (x: number, y: number, z = 0) => facing.front(x, y, F + z);
  const flat = ([[FOOT - 1.4, 0], [FOOT - 1.4, STEP], [FLAT - 1, STEP], [FLAT - 1, TOP], [1 - FLAT, TOP], [1 - FLAT, STEP], [1.4 - FOOT, STEP], [1.4 - FOOT, 0]] as const).map(([x, y]): Point => [x, Math.max(y, sunk)]);
  // the rim: up one side, over the top and down the other, its two outer corners rounder than its inner ones
  const low = Math.max(STEP + 0.1, sunk);
  const arc = (x: number, y: number, r: number, from: number): Point[] => [0, 1, 2, 3, 4].map((k) => [x + r * Math.cos(((from + k * 22.5) * Math.PI) / 180), y + r * Math.sin(((from + k * 22.5) * Math.PI) / 180)]);
  const inner = LABEL.y + LABEL.h / 2 + 0.3;
  const rim: Point[] = [[FLAT, low], ...arc(FLAT - 2.6, TOP - 2.6, 2.6, 0), ...arc(2.6 - FLAT, TOP - 2.6, 2.6, 90), [-FLAT, low], [-INNER, low], ...arc(1.4 - INNER, inner - 1.4, 1.4, 90).reverse(), ...arc(INNER - 1.4, inner - 1.4, 1.4, 0).reverse(), [INNER, low]];
  const rib = (s: 1 | -1, i: number) => bar("plastic-persimmon", 0.7, 0.9, 8, 0, place(s * (W + 0.05), 17 + i * 1.8, B + 6.2), { ...inMesh });
  const ribs = Array.from({ length: 25 }, (_, i) => [rib(1, i), rib(-1, i)]).flat().filter((each) => each.at.elements[13] > sunk + 1);
  const BACK = { y: 41, w: 98, h: 44 };
  const onBack = (y: number, z = 0) => facing.back(0, y, B - z);
  const front = trainOnABridge(LABEL.w - 0.8, LABEL.h - 0.8, 1.2, (pieces) => sunkIn(pieces, RIM + DIP - PAPER).map((piece) => ({ ...piece, at: onFace(0, LABEL.y) })));
  const back = trainTicket(BACK.w - 1, BACK.h - 1, 1.2, (pieces) => pieces.map((piece) => ({ ...piece, at: onBack(BACK.y, 0.12) })));
  return {
    pieces: [
      ...shell("plastic-persimmon", "persimmon-shade", made, DIP, straight(43.6, B + 2, F - 2.4), 9, sunk),
      // thirty contacts on each side of the board
      ...board([[-39.3, 39.3]], 1.4, 1.6, 9, 2.54, sunk),
      ...fascia("plastic-persimmon", flat, [recess], DIP).map((piece) => ({ ...piece, at: onFace(0, 0, -RIM) })),
      pushed("plastic-persimmon", rim, RIM + 0.5, 0.3, onFace(0, 0, -RIM - 0.5), { weight: 0.7 }, 2),
      sheet("persimmon-shade", recess, onFace(0, 0, -RIM), { weight: 0.8, only: "drawing" }),
      // the fine ribs of the two sides, and where the two halves meet
      solid("plastic-persimmon", mergeGeometries(ribs.map((each) => each.mesh.clone().applyMatrix4(each.at).toNonIndexed())), place(), { ...inMesh }),
      ...[1, -1].map((s) => seam([[0, Math.max(11, sunk)], [0, H - 4.6]], 0.4, (s > 0 ? facing.right : facing.left)(s * (W + 0.4), 0, SEAM), { mat: "persimmon-shade", weight: 0.3 })),
      sheet("persimmon-shade", roundRect(98, 0.4, 0, 1), facing.top(0, H, SEAM), { weight: 0.3 }),
      ...(sunk > 0 ? [] : [1, -1].map((s) => seam([[0, 0.3], [0, STEP - 0.2]], 0.4, (s > 0 ? facing.right : facing.left)(s * FOOT, 0, SEAM), { mat: "persimmon-shade", ...inMesh }))),
      // the back: the place of its own label, and the small raised plate under it
      sheet("persimmon-shade", roundRect(BACK.w + 0.6, BACK.h + 0.6, 1.4, 4), onBack(BACK.y), { weight: 0.5 }),
      sheet("plastic-persimmon", roundRect(BACK.w, BACK.h, 1.2, 4), onBack(BACK.y, 0.05), { weight: 0 }),
      ...(sunk > 11 ? [] : [pushed("plastic-persimmon", roundRect(22, 3.4, 0.5, 2), 0.3, 0.1, onBack(13.2), { weight: 0.4 })]),
    ],
    sticker: { art: [...front.art, ...back.art], plain: [...front.plain, ...back.plain] },
    prints: [{ id: "sticker", at: [0, LABEL.y, F], turn: [0, 0, 0], w: LABEL.w - 8, h: LABEL.h - 8 }],
  };
}
