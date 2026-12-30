// Hand-set sections in mm from Evan-Amos's front and two front corners.
// Each [x,z,heading] follows the right outline, with the shoulder levelled
// and the two oblique views compared about the centre of the round window.
import { Mesh, Quaternion, Raycaster, Vector3 } from "three";
import { bays, cardDepth, DUKE, SMALL } from "../../xbox-original-moving.ts";
import type { Vec3 } from "../kit.ts";
import { swell } from "../shell.ts";
import { facing, type Piece, place, type Point, skin, solid, surface } from "../solid.ts";
import { chain, cut, mended, type Post, posts, type Ring, type Shell, worked } from "./controller-shell.ts";
import { facingOut } from "./controllers.ts";
import { curveAt, ease, part } from "./controllers-gamecube.ts";
import { crossScrew } from "./pocket-parts.ts";
import { printed } from "./printed.ts";

type Outline = readonly (readonly [number, number, number])[];
export interface Pad {
  key: keyof typeof bays;
  outline: Outline;
  top: Point[];
  side: Point[];
  underside: Point[];
  middle: Point[];
  screws: Point[];
  trigger: readonly [number, number, number];
  fall: number;
  dome: number;
}

export const duke: Pad = {
  key: DUKE,
  outline: [
    [0, -54, 0], [24, -54, 0], [31, -55, -12], [43, -55.8, 6],
    [60, -50, 30], [72, -40, 49], [81, -24, 69], [87, -4, 80],
    [88.9, 17, 90], [86, 43, 103], [81, 58, 117], [73, 67, 146],
    [65, 69.7, 180], [56, 67, 209], [48, 59, 239], [38, 38, 244],
    [35, 32, 220], [31, 31, 161], [18, 35.4, 169], [0, 37.2, 180],
  ],
  top: [[-56, 46], [-45, 48], [-31, 49], [-15, 49.5], [5, 49], [20, 46], [32, 41], [40, 36], [57, 26], [70, 19]],
  side: [[-56, 32], [-39, 32], [-20, 31], [0, 28], [20, 23], [40, 17], [60, 12], [70, 11]],
  underside: [[-56, 16], [-45, 9], [-32, 4], [-20, 5], [-8, 4], [8, 2], [27, 0.5], [37, 0], [48, 0.7], [60, 3], [70, 6]],
  middle: [[-56, 6], [-30, 6], [-18, 7], [-6, 9], [9, 11], [24, 15], [37, 20], [70, 20]],
  screws: [[33, -42], [72, -7], [68, 54], [0, 24]],
  trigger: [41, 59, -28],
  fall: 6, dome: 4,
};

// The 2002 pad has a narrower waist and a shorter, rounder grip. Its
// inner edge turns out much earlier than the Duke's.
export const smaller: Pad = {
  key: SMALL,
  outline: [
    [0,-41,0], [23,-41,0], [32,-43,-16], [40,-44,3], [54,-40,29],
    [64,-33,45], [71,-20,69], [77,0,80], [80,27,90], [78,45,109],
    [72,57,140], [63,62.8,180], [54,60,215], [46,51,238], [41,38,257],
    [39,29,239], [34,23,207], [22,19.5,191], [0,18,180],
  ],
  top: [[-44,45],[-35,48],[-19,50.5],[-6,51],[6,50.5],[15,49],[23,45],[32,37],[50,26],[65,17]],
  side: [[-44,31],[-24,31],[0,28],[14,24],[25,20],[45,15],[65,11]],
  underside: [[-44,13],[-35,8],[-20,4],[-5,5],[5,4],[19,1],[34,0],[45,0.9],[55,3],[65,7]],
  middle: [[-44,7],[-22,6],[-12,7],[0,12],[15,21],[20,22],[65,22]],
  screws: [[31,-31],[69,12],[65,49],[0,10]],
  trigger: [38,55,-18],
  fall: 4.5, dome: 4.8,
};

const sides = [-1, 1] as const;
const mesh = { weight: 0, only: "mesh" } as const;
const draw = { weight: 1.2, only: "drawing", crease: 180 } as const;
const rings: Ring[] = [[0, 0, 1], [0.9, 0.08, 1], [3.8, 0.3, 1], [9.8, 0.55, 1]];

export function face(pad: Pad, x: number, z: number) {
  const outside = ease(part((Math.abs(x) - 58) / 29));
  const fall = ease(part((z - 12) / 47)) * ease(part((Math.abs(x) - 29) / 23));
  return curveAt(pad.top, z) - pad.dome * outside - pad.fall * fall;
}

function mould(pad: Pad) {
  const right = posts(pad.outline, 5.9, 15);
  const contour: Post[] = [...right, ...right.slice(1, -1).reverse().map(({ at, way }): Post =>
    ({ at: [-at[0], at[1]], way: [-way[0], way[1]] }))];
  const { flat, lift, wall, depth, done } = worked(contour);
  const { edge } = bays[pad.key];
  const [inner, outer, end] = pad.trigger;
  const grip = (x: number, z: number) => ease(part((Math.abs(x) - 24 - 0.23 * Math.max(0, z - 5)) / 21));
  const rim = (x: number, z: number) => {
    const mid = 31 - 0.15 * Math.max(0, z);
    return mid + (curveAt(pad.side, z) - mid) * grip(x, z);
  };
  const belly = (x: number, z: number) => {
    const h = curveAt(pad.middle, z);
    return h + (curveAt(pad.underside, z) - h) * grip(x, z);
  };
  const over: Shell = (x, z, d = 0) => {
    return rim(x, z) + (face(pad, x, z) - rim(x, z)) * swell(d, 5 + 7 * grip(x, z) * ease(part((z + 16) / 34)));
  };
  const under: Shell = (x, z, d = 0) => {
    return rim(x, z) - (rim(x, z) - belly(x, z)) * swell(d, 5 + 8 * grip(x, z));
  };
  const roof: Shell = (x: number, z: number, d = 0) => 28 + (rim(x, z) - 28) * (1 - part(d / 0.9));

  // Cut the space for the housing out of both halves of the shell.
  // The housing itself supplies the arch, the floor and the slot walls.
  const plan = flat(rings, pad.key === DUKE ? 8.5 : 7.1);
  const recess = edge + cardDepth;
  const half = 19.6;
  const corners: Point[] = [];
  const [back,front] = cut(plan,1,recess,corners);
  const [west,restOfBack] = cut(back,0,-half,corners);
  const [,east] = cut(restOfBack,0,half,corners);
  const outside = mended([...west,...east,...front],corners.filter(([,z]) => z === recess));
  lift(outside, over, 1);
  const top = done();
  lift(plan, under, -1);
  const bottom = done();

  // Cut the underside at the trigger pivots. The lips at the back edge
  // and the walls inside each well use the same points as the shell.
  const marks: Point[] = [];
  const [far, near] = cut(outside, 1, end, marks);
  const [left, middle] = cut(far, 0, -outer, marks);
  const [leftWell, centre] = cut(middle, 0, -inner, marks);
  const [body, rest] = cut(centre, 0, inner, marks);
  const [rightWell, rightSide] = cut(rest, 0, outer, marks);
  const loose = marks.filter(([x, z]) => Math.abs(depth(x, z)) < 1e-6 || z === end);
  const ground = mended([...left, ...body, ...rightSide, ...near], loose);
  lift(ground, under, -1);
  for (const side of sides) {
    const points = chain(ground,0,side*half,edge-1,recess);
    wall(points,under,points,over,[-side,0]);
  }
  const points = chain(ground,1,recess,-half,half);
  wall(points,under,points,over,[0,-1]);
  const base = done();
  for (const [side, well] of [[-1, leftWell], [1, rightWell]] as const) {
    const hollow = mended(well, loose);
    lift(hollow, roof, -1);
    for (const [x, normal] of [[inner, side], [outer, -side]]) {
      wall(chain(ground, 0, side * x, -80, end), under, chain(hollow, 0, side * x, -80, end), roof, [normal, 0]);
    }
    const [a, b] = side < 0 ? [-outer, -inner] : [inner, outer];
    wall(chain(ground, 1, end, a, b), under, chain(hollow, 1, end, a, b), roof, [0, -1]);
  }
  const wells = done();
  
  // The seam runs into the vertical side of the accessory housing.
  const seam = surface([-0.36, 0.36].map(h => contour.filter(({at:[x,z]}) => Math.abs(x) >= half || z > recess).map(({ at: [x, z], way: [u, v] }): Vec3 =>
    [x - u * 0.28, rim(x, z) + h, z - v * 0.28])));
  // Follow the actual triangles, including the steep return at each
  // grip. Sampling the nominal face here leaves gaps across the bevel.
  const moulding = new Mesh(top);
  const ray = new Raycaster(new Vector3(),new Vector3(0,-1,0));
  const surfaceAt = (x: number, z: number) => {
    ray.ray.origin.set(x,75,z);
    return ray.intersectObject(moulding,false)[0]?.point.y ?? over(x,z,depth(x,z));
  };
  const trim = (side: number): Piece => {
    const path = posts(pad.key === DUKE
      ? [[34,23,66],[40,36,60],[48,49,58],[55,60,56],[61,68,52]]
      : [[39,27,-21],[49,23,-24],[61,17,-34],[69,9,-58],[73,-2,-83],[72,-12,-104]], 1.2, 8);
    const follow = (offset: number, lift: number) => path.map(({ at:[x,z],way:[u,v] }): Vec3 => {
      const px = side*(x-offset*u);
      const pz = z-offset*v;
      return [px,surfaceAt(px,pz)+lift,pz];
    });
    const ridge = surface([follow(-0.38*side,0.32),follow(0.38*side,0.32)]);
    return solid("hole",ridge,place(),{ weight:0, pen:{ lines:[follow(0,0.65)], thick:0.55 }, colour:"#8fa1b8" });
  };
  const screw = (x: number, z: number): Piece[] => {
    const low = (a: number, b: number) => under(a, b, depth(a, b));
    const out = new Vector3(low(x + 0.5, z) - low(x - 0.5, z), -1, low(x, z + 0.5) - low(x, z - 0.5)).normalize();
    const at = place(x, low(x, z), z).multiply(place().makeRotationFromQuaternion(new Quaternion().setFromUnitVectors(new Vector3(0, 0, 1), out)));
    return crossScrew(at.multiply(place(0,0,0.22)),2.65,
      { radius:1.35, mat:"steel", rise:0.08, span:2, width:0.36 });
  };
  return [
    solid("console-cinder", base, place(), mesh),
    solid("console-soot", wells, place(), mesh),
    solid("console-cinder", bottom, place(), draw),
    solid("console-cinder", top, place(), { weight: 1.2, crease: 180, plain: true }),
    ...pad.key === SMALL ? [
      ...printed("pad-ash", "BACK", 1.55, facing.top(-63,0,7.2), { wide: 6, on: (x,y) => surfaceAt(x-63,7.2-y) }),
      ...printed("pad-ash", "START", 1.55, facing.top(-52,0,18.2), { wide: 7, on: (x,y) => surfaceAt(x-52,18.2-y) }),
    ] : [],
    solid("hole", seam, place(), mesh),
    // Fill the short return on either side of the central housing.
    ...pad.key === SMALL ? sides.map(side => solid("console-cinder", skin([
      [[side*21,10.4,-41.2],[side*21,41.5,-41.2],[side*26,36,-41.2],[side*26,16,-41.2]],
      [[side*21,10.4,-35],[side*21,41.5,-35],[side*28,37,-35],[side*28,15,-35]],
    ]), place(), mesh)) : [],
    ...sides.map(trim),
    ...pad.screws.flatMap(([x, z]) => x ? sides.flatMap(side => screw(side * x, z)) : screw(x, z)),
  ];
}

const shells = new Map<Pad, Piece[]>();
export function shell(pad: Pad): Piece[] {
  const made = shells.get(pad) ?? mould(pad);
  shells.set(pad, made);
  return made;
}

// The trigger pivots under the outer lip. The narrow neck disappears
// into the recess as the radiused end moves towards the fingers.
export function triggers(pad: Pad): Piece[] {
  const [inner, outer, end] = pad.trigger;
  const x = (inner + outer) / 2;
  const back = end - 16;
  const profile: Point[] = [[4, 30], [0, 28], [-2, 24], [-3, 18], [-5, 10], [-5, 6], [-4, 4], [-2, 3], [3, 3], [6, 5], [8, 9], [10, 22], [10, 29]];
  return sides.map(side => {
    const sections = [-1, -0.76, 0, 0.76, 1].map(f => {
      const round = f ** 6;
      return profile.map(([z, y]): Vec3 => [side * (x + f * 6.2), y + (14 - y) * round * 0.13, back + z + 1.7 * round]);
    });
    return facingOut(solid("plastic-gloss", skin(sections, 58), place(), { crease: 180, plain: true,
      press: { names: [side < 0 ? "lt" : "rt"], travel: 6.5, tips: { at: [0, 0], towards: [0, -1], reach: 24 } },
    }), facing.back(side * x, 27, back));
  });
}
