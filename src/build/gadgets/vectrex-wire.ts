import { CatmullRomCurve3, type Matrix4, Vector3 } from "three";
import { VECTREX_OPENINGS, VECTREX_PLACES, VECTREX_PLUGS, VECTREX_WIRES } from "../../vectrex-moving.ts";
import { turnedOpen } from "../doors.ts";
import type { Vec3 } from "../kit.ts";
import { type Lay, seated } from "../placing.ts";
import { cable, type Cable, type Piece, place, trailing } from "../solid.ts";
import { type Laid, layWire, wireLength } from "../wire.ts";
import { plug } from "./vectrex-ports.ts";

const run = VECTREX_WIRES["vectrex-controller"];
const sleeve: Vec3 = [0, 25, -26];
// Estimated outside diameter and spacing of the spring in its slack state.
const curls = { across: 17.5, pitch: 6.4, ends: 72, samples: 10, sides: 4 };
const tip = (at: Matrix4) => new Vector3(20, 0, -13).applyMatrix4(at).toArray();

export function lead(lay?: Lay): Piece[] {
  const at = lay?.plug ?? place(-60, 8, -104, 0, 45);
  const dir = new Vector3(-1, 0, 0).transformDirection(at);
  const wire = lay ? fitted(at) : layWire({
    ...run, from: sleeve, out: [1.5, -1], to: tip(at), into: [dir.x, dir.z],
    coil: [30, -92], radius: 28, spring: true,
  });
  return [cable("rubber", wire, run.thick, lay ? curls : { ...curls, samples: 20, sides: 7 }), ...trailing(plug(at, !!lay))];
}

/** Feed the slack out to each side of the bay. The two tails rise in
 * front of the controls and finish along the axis of the plug sleeve. */
function fitted(at: Matrix4): Laid {
  const side = at.elements[12] < 0 ? 1 : -1;
  const width = side > 0 ? 74 : 124;
  const point = (x: number, y: number, z: number) => new Vector3(x, y, z).applyMatrix4(at).toArray();
  return withSlack((slack) => [
    sleeve, [side * 5, 28, -36], [side * 22, 15, -56],
    point(-side * (width + slack), -52, -94), point(-side * (width - 34 + slack), -53, -68),
    point(side > 0 ? 29 : 56, -44, -73), point(43, -23, -44), point(36, -2, -16), point(30, 0, -13), tip(at),
  ], -20, 60);
}

function withSlack(path: (slack: number) => Vec3[], low: number, high: number): Laid {
  const curve = (slack: number) => new CatmullRomCurve3(path(slack).map((p) => new Vector3(...p))).getPoints(36).map((p) => p.toArray());
  for (let i = 0; i < 18; i++) {
    const middle = (low + high) / 2;
    if (wireLength(curve(middle)) < run.length) low = middle;
    else high = middle;
  }
  return { points: curve((low + high) / 2), coil: null };
}

/** The coiled lead wraps once around the stick and crosses the buttons.
 * Lay it in panel coordinates, keeping the last bend at the fixed socket
 * as the panel swings away. The slack runs out of the loop as it opens. */
function wound(frame: Matrix4, at: Matrix4): Laid {
  const back = frame.clone().invert();
  const end = new Vector3(...tip(at)).applyMatrix4(back);
  const elbow = end.clone().add(new Vector3(-12, 0, 0));
  return withSlack((slack) => [
    sleeve, [0, 29, -30], [-18, 27, -22], [-53, 27, -22],
    [-70 - slack, 27, -8], [-67 - slack, 27, 12], [-47, 27, 16 + slack],
    [10, 27, 16 + slack], [37, 27, 3 + slack], [27, 29, -12], elbow.toArray(), end.toArray(),
  ], -7, 22);
}

export const storedPanel = place(...VECTREX_PLACES.vectrex.storage.at, -90);
const socket = seated(VECTREX_PLACES.vectrex["controller-1"], VECTREX_PLUGS["vectrex-controller"]);

export function storedCable(open: number): Cable {
  const at = turnedOpen(VECTREX_OPENINGS.vectrex.storage, open).multiply(storedPanel);
  return { ...cable("rubber", wound(at, socket), run.thick, curls), at };
}

export function storedLead(open: number): Piece[] {
  return [storedCable(open), ...trailing(plug(socket, true))];
}
