import { CatmullRomCurve3, type Matrix4, Vector3 } from "three";
import { VECTREX_PLACES, VECTREX_WIRES } from "../../vectrex-moving.ts";
import type { Vec3 } from "../kit.ts";
import { type Lay, seated } from "../placing.ts";
import { cable, type Piece, place, trailing } from "../solid.ts";
import { type Laid, layWire, wireLength } from "../wire.ts";
import { plug } from "./vectrex-ports.ts";
import { VECTREX_PLUGS } from "../../vectrex-moving.ts";

const run = VECTREX_WIRES["vectrex-controller"];
const sleeve: Vec3 = [0, 23, -26];
const curls = { across: 17.5, pitch: 5.7, ends: 43 };
const tip = (at: Matrix4) => new Vector3(20, 0, -13).applyMatrix4(at).toArray();

export function lead(lay?: Lay): Piece[] {
  const at = lay?.plug ?? place(-52, 8, -105, 0, 180);
  const dir = new Vector3(-1, 0, 0).transformDirection(at);
  const wire = layWire({
    ...run, from: sleeve, out: [0, -1], to: tip(at), into: [dir.x, dir.z],
    coil: lay?.coil ?? [30, -92], radius: 28,
  });
  return [cable("rubber", wire, run.thick, curls), ...trailing(plug(at))];
}

/** The coiled lead wraps once around the stick and crosses the buttons.
 * Lay it in panel coordinates, keeping the last bend at the fixed socket
 * as the panel swings away. The slack runs out of the loop as it opens. */
function wound(frame: Matrix4, at: Matrix4): Laid {
  const back = frame.clone().invert();
  const end = new Vector3(...tip(at)).applyMatrix4(back);
  const elbow = end.clone().add(new Vector3(-12, 0, 0));
  const path = (slack: number) => {
    const loop: Vec3[] = [
      sleeve, [0, 30, -33], [-18, 30, -23], [-53, 30, -22],
      [-69 - slack, 30, -8], [-67 - slack, 30, 12], [-47, 30, 16 + slack],
      [10, 30, 16 + slack], [42, 30, 3 + slack], [28, 30, -10], elbow.toArray(), end.toArray(),
    ];
    return new CatmullRomCurve3(loop.map((p) => new Vector3(...p))).getPoints(48).map((p) => p.toArray());
  };
  let low = 0;
  let high = 25;
  for (let i = 0; i < 14; i++) {
    const middle = (low + high) / 2;
    if (wireLength(path(middle)) < run.length) low = middle;
    else high = middle;
  }
  return { points: path((low + high) / 2), coil: null };
}

export function storedLead(frame: Matrix4): Piece[] {
  const at = seated(VECTREX_PLACES.vectrex["controller-1"], VECTREX_PLUGS["vectrex-controller"]);
  return [
    { ...cable("rubber", wound(frame, at), run.thick, curls), at: frame },
    ...trailing(plug(at)),
  ];
}
