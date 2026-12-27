// The original pad's lead, including the cylindrical breakaway. The
// measurements of the mouldings and the short lead are photographic estimates.
import { Vector3 } from "three";
import { type DeviceState, WIRES } from "../../moving.ts";
import { bays, BREAKAWAY, DUKE, tailLength } from "../../xbox-original-moving.ts";
import type { Vec3 } from "../kit.ts";
import type { Lay } from "../placing.ts";
import { atDepth, bar, cable, circle, facing, type Gadget, moveAll, type Piece, place, type Point, roundRect, sheet, skin, solid, trailing, turned } from "../solid.ts";
import { layWire, wireLength } from "../wire.ts";
import { layer } from "./flat-shell.ts";

const mesh = { only: "mesh", weight: 0 } as const;
const shell = "plastic-black";
const sides = [-1, 1] as const;
const plugLength = 45;

export const plugFace = roundRect(19.6, 9.8, 4.4, 4);
const pinRow = [-6, -3, 0, 3, 6];

function plug(at: ReturnType<typeof place>, exposed: boolean): Piece[] {
  const seg = exposed ? 3 : 1;
  const grip = roundRect(23, 14, 6, seg);
  const end = roundRect(13, 11, 4.5, seg);
  const pieces: Piece[] = [
    solid(shell, skin([atDepth(end, -33), atDepth(grip, -24), atDepth(grip, -11),
      ...exposed ? [atDepth(roundRect(20.8, 12.2, 5, seg), -10)] : [], atDepth(roundRect(20.8, 12.2, 5, seg), 0)], 38), place(), exposed ? { plain: true } : mesh),
    turned("rubber", exposed ? [[2.3, 0], [3, 1], [3.3, 3.5], [3.9, 4.1], [3.8, 6], [4.7, 6.8],
      [4.5, 8.4], [5.4, 9.5], [5.7, 12.5]] : [[2.3,0],[5.7,12.5]], place(0, 0, -plugLength, 90),
      exposed ? { plain: true, weight: 0.5 } : mesh, exposed ? 10 : 6, 8),
    sheet("plastic-gloss", circle(5.1, 14), facing.top(0, 7.1, -18), mesh),
    solid("plastic-light-grey", layer(plugFace, 0, 12, [roundRect(16.8, 7.4, 3.3, 3)]), place(), { plain: true, weight: 0.45, line: layer(plugFace, 0, 12) }),
    sheet("hole", roundRect(17.1, 7.6, 3.4, 3), place(), mesh),
    sheet("hole", roundRect(16.5, 7.1, 3.1, 3), place(0,0,12), { only:"drawing", weight:0.3 }),
    sheet("steel", roundRect(15.4, 1.4, 0.45, 1), place(0,0,12.1), { only:"drawing", weight:0 }),
    bar("plastic-char", 15.6, 1.5, 10.5, 0, place(), mesh),
    ...pinRow.map(x => bar("pad-gold", 1.2, 0.2, 10.2, 0, place(x, 0.75, 0.1), mesh)),
    ...sides.map(side => bar("steel", 3.2, 0.25, 10, 0, place(side * 3.3, 4.8, 1), mesh)),
  ];
  if (exposed) return moveAll(at, pieces);
  // The drawing includes the tapered strain relief right back to the
  // wire endpoint, which is lower than the top of the grip.
  const outline: Point[] = [[-10,0],[10,0],[11.5,11],[11.5,24],[5.6,33],[2.3,45],
    [-2.3,45],[-5.6,33],[-11.5,24],[-11.5,11]];
  return moveAll(at, [...pieces.slice(0, 2), sheet(shell,outline,facing.top(0,0,0),
    { only: "drawing", plain: true, weight: 0.55, group:"plug" })]);
}

// The guide at the foot of the pin end runs in a matching groove
// through the lip, metal liner and bore of the other half.
const keyed = (radius: number): Point[] => circle(radius,20).map(([x,y]) =>
  [x,y < -0.8*radius ? y-0.65 : y]);

// The male shell has an index tab at the foot. Its tongue enters the
// pair of guides in the socket. The two black shoulders meet at z = 0.
function pinEnd(seated: boolean): Piece[] {
  const barrel = turned(shell, [[2.3,-25],[4,-24],[4.5,-20],[6.8,-18],[7,-16],[7,-1],[6.2,0]], place(0,0,0,90),
    { plain: true, weight: 0.5 }, 12, 10);
  if (seated) return [barrel];
  return [
    barrel,
    solid("steel", layer(keyed(5.1), 0, 8.8, [circle(4.5, 18)]), place(), { weight: 0.45, plain: true, line:layer(keyed(5.1),0,8.8) }),
    sheet("hole", circle(4.6, 18), place(), mesh),
    sheet("hole", circle(4.45,16),place(0,0,8.8),{only:"drawing",weight:0.3}),
    bar("plastic-char", 7.8, 1.1, 7, 0, place(), mesh),
    ...[-3,-1.5,0,1.5,3].map(x => bar("pad-gold", 0.6, 0.15, 6.8, 0, place(x, 0.55, 0.1), mesh)),
  ];
}

function socketEnd(seated: boolean): Piece[] {
  const body = turned(shell, [[7.3, 0], [7.6, 1], [7.6, 18], [7, 21], [4.3, 22], [4.2, 25], [2.3, 26]],
    place(0, 0, 0, 90), { plain: true, weight: 0.55 }, 12, 10);
  if (seated) return [body];
  return [
    solid(shell, layer(circle(7.5, 20), 0, 12, [keyed(5.9)]), place(), mesh),
    turned(shell, [[7.6, 11.9], [7.6, 18], [7, 21], [4.3, 22], [4.2, 25], [2.3, 26]], place(0, 0, 0, 90), mesh, 14),
    { ...body, only:"drawing", weight:0.4 },
    sheet("hole", keyed(5.5), place(0,0,-0.05,0,180), { only:"drawing", weight:0.3 }),
    sheet("hole", keyed(5.9), place(0, 0, 12, 0, 180), mesh),
    solid("steel", layer(keyed(5.85), 1, 12, [keyed(5.5)]), place(), mesh),
    ...sides.map(side => bar("plastic-char", 8, 1.7, 9.8, 0, place(0, side * 1.75, 2.2), mesh)),
    ...[-3,-1.5,0,1.5,3].map(x => bar("pad-gold", 0.6, 0.2, 9.6, 0, place(x, 0.8, 2.3), mesh)),
  ];
}

const point = (at: ReturnType<typeof place>, z: number) => new Vector3(0, 0, z).applyMatrix4(at).toArray();
const joint = (at: ReturnType<typeof place>) => at.clone().multiply(place(0, 0, -plugLength - tailLength - 26));

// Let the barrel rest on the table. The lead rises to the back of the
// plug when it is connected, and lies level when the whole lead is loose.
function tail(plugAt: ReturnType<typeof place>, end: ReturnType<typeof place>): Vec3[] {
  end.elements[13] = 7.6;
  const points = [point(end, 26)];
  if (plugAt.elements[13] > 7.6) {
    for (const t of [0.25, 0.5, 0.75]) {
      const mid = point(end, 26 + t * tailLength);
      mid[1] += (plugAt.elements[13] - mid[1]) * t * t * (3 - 2*t);
      points.push(mid);
    }
  }
  points.push(point(plugAt, -plugLength));
  return points;
}

export function breakaway(lay?: Lay): Gadget {
  const plugAt = lay?.plug ?? place(0, 7.6, 105);
  const end = joint(plugAt);
  const run = { points: tail(plugAt, end), coil: null };
  return { pieces: [
    ...moveAll(end, socketEnd(false)), ...plug(plugAt, true),
    cable("wire-black", run, WIRES[BREAKAWAY].thick),
  ] };
}

export function lead(key: keyof typeof bays, lay?: Lay, state?: DeviceState): Piece[] {
  const { edge, sleeve } = bays[key];
  const { thick, length } = WIRES[key];
  const separated = state?.with?.breakaway === "none";
  const plugAt = lay?.plug ?? place(124, 7.6, -49, 0, 10);
  const end = joint(plugAt);
  const short = tail(plugAt,end);
  const free = place(106, 7.3, -99, 0, 133);
  const root = separated ? free : end;
  const nose = new Vector3(0, 0, 1).transformDirection(root);
  const from: Vec3 = [0, sleeve, edge - 16];
  const to = point(root, -25);
  // Short chords through the coil take up slightly less wire than the
  // arcs. Allow for that difference before choosing the coil radius.
  const span = length - tailLength - 51;
  const run = layWire({ from, to, out: [0,-1], into: [nose.x,nose.z], thick, length: lay?.plug ? span * 1.014 : span,
    coil: lay?.coil ?? [-41, -157], radius: lay?.plug ? 86 : 68, way: lay?.plug && plugAt.elements[12] > 0 ? -1 : 1 });
  // On the table in front of the console the lead is a smaller part of
  // the picture. Keep the ends and tangent points, taking the
  // available point nearest each turn division, within the length tolerance.
  if (lay?.plug && run.coil) {
    const { from: start, to: finish, per, step } = run.coil;
    const half = 5;
    const steps = (finish - start) * half / per;
    const coil = Array.from({length: steps}, (_, i) => run.points[start + Math.round(i * per / half)]);
    const reduced = [...run.points.slice(0,start), ...coil, ...run.points.slice(finish)];
    if (wireLength(reduced) > span * 0.982) {
      run.points = reduced;
      run.coil = { from: start, to: start + steps, per: half, step: step * per / half };
    }
  }
  // The section through the two mouldings is part of the run.
  if (!separated) run.points.push(...short);
  const jointPieces = lay?.plug && !separated ? [
    turned(shell, [[2.3,-25],[6.8,-18],[7.6,18],[2.3,26]],
      root.clone().multiply(place(0,0,0,90)), mesh, 6),
    sheet(shell, roundRect(14,51,0),root.clone().multiply(facing.top(0,1,0.5)), { only:"drawing", plain:true, weight:0.55, group:"plug" }),
  ] : moveAll(root, pinEnd(!separated));
  return [
    cable(key === DUKE ? "console-pitch" : "wire-black", run, thick),
    ...trailing(jointPieces),
    ...separated ? [] : trailing([...lay?.plug ? [] : moveAll(root, socketEnd(true)), ...plug(plugAt, !lay?.plug)]),
  ];
}
