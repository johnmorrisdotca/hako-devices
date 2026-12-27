// The original pad's lead, including the cylindrical breakaway. The
// measurements of the mouldings and the short lead are photographic estimates.
import { Vector3 } from "three";
import { type DeviceState, WIRES } from "../../moving.ts";
import { bays, BREAKAWAY, DUKE, tailLength } from "../../xbox-original-moving.ts";
import type { Vec3 } from "../kit.ts";
import type { Lay } from "../placing.ts";
import { atDepth, bar, cable, circle, facing, type Gadget, moveAll, type Piece, place, type Point, roundRect, sheet, skin, solid, trailing, turned } from "../solid.ts";
import { layWire } from "../wire.ts";
import { layer } from "./flat-shell.ts";

const mesh = { only: "mesh", weight: 0 } as const;
const shell = "plastic-black";
const sides = [-1, 1] as const;
const plugLength = 45;

export const plugFace = roundRect(19.6, 9.8, 4.4, 4);
const pinRow = [-6, -3, 0, 3, 6];

function plug(at: ReturnType<typeof place>, exposed: boolean): Piece[] {
  const grip = roundRect(23, 14, 6, 3);
  const end = roundRect(13, 11, 4.5, 3);
  const pieces: Piece[] = [
    solid(shell, skin([atDepth(end, -33), atDepth(grip, -24), atDepth(grip, -11),
      atDepth(roundRect(20.8, 12.2, 5, 3), -10), atDepth(roundRect(20.8, 12.2, 5, 3), 0)], 38), place(), { plain: true }),
    turned("rubber", [[2.3, 0], [3, 1], [3.3, 3.5], [3.9, 4.1], [3.8, 6], [4.7, 6.8],
      [4.5, 8.4], [5.4, 9.5], [5.7, 12.5]], place(0, 0, -plugLength, 90), { plain: true, weight: 0.5 }, 10, 8),
    sheet("plastic-gloss", circle(5.1, 14), facing.top(0, 7.1, -18), mesh),
    solid("plastic-light-grey", layer(plugFace, 0, 12, [roundRect(16.8, 7.4, 3.3, 3)]), place(), { plain: true, weight: 0.45, line: layer(plugFace, 0, 12) }),
    sheet("hole", roundRect(17.1, 7.6, 3.4, 3), place(), mesh),
    bar("plastic-char", 15.6, 1.5, 10.5, 0, place(), mesh),
    ...pinRow.map(x => bar("pad-gold", 1.2, 0.2, 10.2, 0, place(x, 0.75, 0.1), mesh)),
    ...sides.map(side => bar("steel", 3.2, 0.25, 10, 0, place(side * 3.3, 4.8, 1), mesh)),
  ];
  return moveAll(at, exposed ? pieces : pieces.slice(0, 2));
}

// The male shell has an index tab at the foot. Its tongue enters the
// pair of guides in the socket. The two black shoulders meet at z = 0.
function pinEnd(seated: boolean): Piece[] {
  const barrel = turned(shell, [[2.3,-25],[4,-24],[4.5,-20],[6.8,-18],[7,-16],[7,-1],[6.2,0]], place(0,0,0,90),
    { plain: true, weight: 0.5 }, 12, 10);
  if (seated) return [barrel];
  const rim: Point[] = circle(5.1, 20).map(([x, y]) => [x, y < -4 ? y - 0.65 : y]);
  return [
    barrel,
    solid("steel", layer(rim, 0, 8.8, [circle(4.5, 18)]), place(), { weight: 0.45, plain: true }),
    sheet("hole", circle(4.6, 18), place(), mesh),
    bar("plastic-char", 7.8, 1.3, 7, 0, place(0, 0.5, 0), mesh),
    ...[-3,-1.5,0,1.5,3].map(x => bar("pad-gold", 0.6, 0.15, 6.8, 0, place(x, 1.1, 0.1), mesh)),
  ];
}

function socketEnd(seated: boolean): Piece[] {
  const body = turned(shell, [[7.3, 0], [7.6, 1], [7.6, 18], [7, 21], [4.3, 22], [4.2, 25], [2.3, 26]],
    place(0, 0, 0, 90), { plain: true, weight: 0.55 }, 12, 10);
  if (seated) return [body];
  return [
    solid(shell, layer(circle(7.5, 20), 0, 12, [circle(5.9, 20)]), place(), { plain: true, weight: 0.55, line: layer(circle(7.5, 16), 0, 12) }),
    turned(shell, [[7.6, 11.9], [7.6, 18], [7, 21], [4.3, 22], [4.2, 25], [2.3, 26]], place(0, 0, 0, 90), { plain: true }, 14),
    sheet("hole", circle(6.1, 16), place(0, 0, 12, 0, 180), mesh),
    solid("steel", layer(circle(5.8, 16), 1, 12, [circle(5.5, 16)]), place(), mesh),
    ...sides.map(side => bar("plastic-char", 8, 1.8, 9.8, 0, place(0, side * 1.65, 2.2), mesh)),
    ...[-3,-1.5,0,1.5,3].map(x => bar("pad-gold", 0.6, 0.2, 9.6, 0, place(x, 0.7, 2.3), mesh)),
  ];
}

const point = (at: ReturnType<typeof place>, z: number) => new Vector3(0, 0, z).applyMatrix4(at).toArray();
const joint = (at: ReturnType<typeof place>) => at.clone().multiply(place(0, 0, -plugLength - tailLength - 26));

export function breakaway(lay?: Lay): Gadget {
  const plugAt = lay?.plug ?? place(0, 7.6, 105);
  const end = joint(plugAt);
  const run = { points: [point(end, 26), point(plugAt, -plugLength)], coil: null };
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
  const free = place(106, 7.3, -99, 0, 133);
  const root = separated ? free : end;
  const nose = new Vector3(0, 0, 1).transformDirection(root);
  const from: Vec3 = [0, sleeve, edge - 16];
  const to = point(root, -25);
  const run = layWire({ from, to, out: [0,-1], into: [nose.x,nose.z], thick, length: length - tailLength - 51,
    coil: lay?.coil ?? [-41, -157], radius: 68 });
  // The straight section through the two mouldings is part of the run.
  if (!separated) run.points.push(point(root, 26), point(plugAt, -plugLength));
  return [
    cable(key === DUKE ? "console-pitch" : "wire-black", run, thick),
    ...trailing(moveAll(root, pinEnd(!separated))),
    ...separated ? [] : trailing([...moveAll(root, socketEnd(true)), ...plug(plugAt, !lay?.plug)]),
  ];
}
